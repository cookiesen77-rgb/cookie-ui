#!/usr/bin/env node
// demo 库索引：从 demos/<slug>/demo.json 生成 demos/INDEX.md、demos/index.json 和静态画廊 demos/index.html。
//   node scripts/build-index.mjs           重新生成
//   node scripts/build-index.mjs --check   只校验完整性和索引是否最新，不写（check.mjs 也调用这里）
//   node scripts/build-index.mjs --dir <目录>   对别的仓库的 demo 目录生成索引（如私有层的 templates/）
// 以 `_` 开头的目录（如 `_template`）照常校验完整性，但不进索引。
import fs from 'node:fs'
import path from 'node:path'

export const DEMO_FILES = ['index.html', 'prompt.md', 'demo.json', 'preview.png', 'oneshot.png']
const SLUG_RE = /^_?[a-z0-9]+(?:-[a-z0-9]+)*$/
const TAG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const ONESHOT_RESULTS = ['pass', 'partial', 'fail']
const ONESHOT_PENDING = 'pending'
const OUTPUTS = ['INDEX.md', 'index.json', 'index.html']
// 自带素材：只收自己用 AI 生成的原创图，体积和数量设上限，免得仓库被图片撑大
const ASSETS_DIR = 'assets'
const ASSET_REF = ASSETS_DIR + '/' // index.html 里的相对引用前缀
const ASSET_ORIGINS = ['ai-generated']
const ASSET_MAX_BYTES = 200 * 1024
const ASSET_MAX_EDGE = 1600
const ASSET_MAX_COUNT = 12
// preview.png 的默认像素尺寸，也是默认截图视口。仓库可在 skill-check.json 的 preview 覆盖（check.mjs 校验）
export const PREVIEW_SIZE = { w: 1280, h: 800 }
// capture：截 preview.png 用的 URL 参数与视口，写下来才能原样重截。
// 单个组件用 640×400 视口让它撑满画面，再按 preview 尺寸放大设备像素比；视口必须是 16:10
const CAPTURE_QUERY_RE = /^\?\S+$/
const isCaptureViewport = (v) => Array.isArray(v) && v.length === 2 && v.every(Number.isInteger) && v[0] * 10 === v[1] * 16

const isBilingual = (v) => v && typeof v.zh === 'string' && v.zh.trim() && typeof v.en === 'string' && v.en.trim()

function validate(slug, demo) {
  const errs = []
  const at = `demos/${slug}/demo.json`
  if (demo.slug !== slug) errs.push(`${at} slug 应为 ${slug}`)
  if (!isBilingual(demo.title)) errs.push(`${at} title 需要 zh 和 en`)
  if (!isBilingual(demo.summary)) errs.push(`${at} summary 需要 zh 和 en`)
  if (!Array.isArray(demo.tags) || !demo.tags.length || !demo.tags.every((t) => TAG_RE.test(t))) errs.push(`${at} tags 需要至少一个 kebab-case 标签`)
  if (!Array.isArray(demo.techniques) || !demo.techniques.length) errs.push(`${at} techniques 需要至少一条（用 vocabulary.md 的术语）`)
  if (!DATE_RE.test(demo.added ?? '')) errs.push(`${at} added 需要 YYYY-MM-DD`)
  // source 为 null 表示原创；技法复刻必须写出处，素材和文案已替换
  if (demo.source !== null) {
    const s = demo.source ?? {}
    if (!s.name || !/^https:\/\//.test(s.url ?? '')) errs.push(`${at} source 需要 name 和 https url，原创写 null`)
  }
  if (demo.capture !== undefined) {
    const { query, viewport, ...rest } = demo.capture ?? {}
    if (Object.keys(rest).length || (query === undefined && viewport === undefined)) errs.push(`${at} capture 只有 query、viewport 两个可选字段，都不需要就不写 capture`)
    if (query !== undefined && !CAPTURE_QUERY_RE.test(query)) errs.push(`${at} capture.query 需要以 ? 开头的 URL 参数，如 "?settled"`)
    if (viewport !== undefined && !isCaptureViewport(viewport)) errs.push(`${at} capture.viewport 需要 16:10 的 [宽, 高] 整数，如 [640, 400]`)
  }
  // "pending" = 已过自检、one-shot 待补跑；此时不要求 oneshot.png
  if (demo.oneshot !== ONESHOT_PENDING) {
    const o = demo.oneshot ?? {}
    if (!DATE_RE.test(o.date ?? '') || !o.agent || !ONESHOT_RESULTS.includes(o.result)) {
      errs.push(`${at} oneshot 需要 date、agent、result（${ONESHOT_RESULTS.join(' / ')}），或写 "${ONESHOT_PENDING}"`)
    }
  }
  return errs
}

export function pngSize(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47 || buf.toString('ascii', 12, 16) !== 'IHDR') return null
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }
}

// 读 WebP 头拿像素尺寸：VP8（有损）、VP8L（无损）、VP8X（扩展）三种块
function webpSize(buf) {
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null
  const chunk = buf.toString('ascii', 12, 16)
  if (chunk === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff }
  if (chunk === 'VP8L') {
    const b = buf.readUInt32LE(21)
    return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 }
  }
  if (chunk === 'VP8X') return { w: buf.readUIntLE(24, 3) + 1, h: buf.readUIntLE(27, 3) + 1 }
  return null
}

function htmlText(dir) {
  return fs.readdirSync(dir).filter((f) => /^index(\.[a-z-]+)?\.html$/.test(f)).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n')
}

// assets/ 存在 ⇔ demo.json 写了 assets 出处；文件须是 webp、在限额内、被页面引用，页面引用的也必须存在
function validateAssets(slug, dir, demo) {
  const errs = []
  const at = `demos/${slug}`
  const assetsDir = path.join(dir, ASSETS_DIR)
  const has = fs.existsSync(assetsDir)
  if (!has) {
    if (demo.assets !== undefined) errs.push(`${at}/demo.json 写了 assets，但没有 ` + ASSET_REF + ` 目录`)
    return errs
  }
  const a = demo.assets ?? {}
  if (!ASSET_ORIGINS.includes(a.origin) || !a.tool) errs.push(`${at}/demo.json 需要 assets: { origin: ${ASSET_ORIGINS.map((o) => `"${o}"`).join(' / ')}, tool: "<生成工具与模型>" }`)
  const files = fs.readdirSync(assetsDir).filter((f) => !f.startsWith('.'))
  if (files.length > ASSET_MAX_COUNT) errs.push(`${at}/` + ASSETS_DIR + ` 有 ${files.length} 个文件，上限 ${ASSET_MAX_COUNT}`)
  const html = htmlText(dir)
  for (const f of files) {
    const rel = `${at}/` + ASSET_REF + f
    const full = path.join(assetsDir, f)
    if (!fs.statSync(full).isFile() || path.extname(f) !== '.webp') {
      errs.push(`${rel} 只收 .webp 文件`)
      continue
    }
    const buf = fs.readFileSync(full)
    if (buf.length > ASSET_MAX_BYTES) errs.push(`${rel} ${Math.round(buf.length / 1024)}KB，上限 ${ASSET_MAX_BYTES / 1024}KB`)
    const size = webpSize(buf)
    if (!size) errs.push(`${rel} 不是合法的 WebP`)
    else if (Math.max(size.w, size.h) > ASSET_MAX_EDGE) errs.push(`${rel} ${size.w}×${size.h}，长边上限 ${ASSET_MAX_EDGE}px`)
    if (!html.includes(ASSET_REF + f)) errs.push(`${rel} 没有被 index.html 引用`)
  }
  for (const m of html.matchAll(new RegExp(ASSET_REF + '([\\w.-]+)', 'g'))) {
    if (!files.includes(m[1])) errs.push(`${at}/index.html 引用了不存在的 ` + ASSET_REF + m[1])
  }
  return [...new Set(errs)]
}

export function loadDemos(demosDir) {
  const errors = []
  const demos = []
  for (const slug of fs.readdirSync(demosDir).sort()) {
    const dir = path.join(demosDir, slug)
    if (!fs.statSync(dir).isDirectory()) continue
    if (!SLUG_RE.test(slug)) errors.push(`demos/${slug} 目录名需要 kebab-case`)
    let demo = null
    if (fs.existsSync(path.join(dir, 'demo.json'))) {
      try {
        demo = JSON.parse(fs.readFileSync(path.join(dir, 'demo.json'), 'utf8'))
      } catch (e) {
        errors.push(`demos/${slug}/demo.json 不是合法 JSON：${e.message}`)
      }
    }
    const required = demo?.oneshot === ONESHOT_PENDING ? DEMO_FILES.filter((f) => f !== 'oneshot.png') : DEMO_FILES
    const missing = required.filter((f) => !fs.existsSync(path.join(dir, f)))
    if (missing.length) errors.push(`demos/${slug} 缺少 ${missing.join('、')}`)
    if (!demo) continue
    errors.push(...validate(slug, demo), ...validateAssets(slug, dir, demo))
    if (!slug.startsWith('_')) demos.push(demo)
  }
  return { demos, errors }
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const cell = (s) => String(s).replace(/\|/g, '\\|')

// 「按界面找」：标签有几百个且近义词多，光看标签列很难缩小范围，按要做的界面把标签归组。一个 demo 可以出现在多组
const SURFACES = [
  ['AI 对话与智能体', 'ai-chat ai-agent ai-ui agent agent-status assistant streaming citations sources approval reasoning composer voice context-window compaction regenerate tokens mcp'],
  ['提示、通知与撤销', 'toast notification notifications announcement banner feedback status undo dynamic-island'],
  ['弹窗、抽屉与浮层', 'modal dialog drawer sheet popover tooltip menu dropdown context-menu overlays'],
  ['表单、选择与输入', 'form input textarea combobox listbox select picker date-picker time-picker color-picker calendar checkbox radio otp inline-edit number-input tag-input token-input autofill validation wizard multi-step-form upload dropzone'],
  ['按钮、开关与滑条', 'button switch toggle slider sliders segmented-control segmented scrubber range stepper hold-to-confirm checkout copy'],
  ['列表、表格与文件', 'table data-grid list todo checklist tree file-tree folder folders kanban board inbox mail drag-and-drop drag-drop reorder sort search filter filters virtual-scroll'],
  ['图片、视频与音频', 'image gallery lightbox carousel audio audio-recorder player media-player media waveform crop comparison aspect-ratio camera'],
  ['画布、时间线与编辑器', 'node-editor node-graph workflow timeline ruler inspector design-tool drawing toolbar diff file-diff selection-card resize'],
  ['图表、仪表盘与用量', 'chart charts data-viz dashboard analytics donut-chart line-chart bar-chart heatmap sparkline meter gauge usage storage billing'],
  ['导航与页面结构', 'navigation tabs sidebar dock command-palette command-bar toc scrollspy workspace footer accordion disclosure'],
  ['加载、进度与空态', 'loader loading preloader skeleton progress progress-ring shimmer empty-state'],
  ['营销与展示页', 'hero landing pricing faq features feature-grid bento bento-grid scroll-reveal sticky-scroll cta'],
].map(([name, tags]) => [name, new Set(tags.split(' '))])
// 小目录（如私有层的几张整页模板）一眼看得完，不分组
const SURFACES_MIN_DEMOS = 50

function renderSurfaces(demos) {
  if (demos.length < SURFACES_MIN_DEMOS) return []
  const rows = SURFACES.map(([name, tags]) => [name, demos.filter((d) => d.tags.some((t) => tags.has(t)))])
  return [
    '## 按界面找',
    '',
    '| 要做的界面 | demo |',
    '|---|---|',
    ...rows.filter(([, hit]) => hit.length).map(([name, hit]) => `| ${name}（${hit.length}） | ${hit.map((d) => `[${d.slug}](./${d.slug}/)`).join('、')} |`),
    '',
    '没列进来的多是材质、3D、粒子这类纯展示效果，直接看下面的全表。',
    '',
    '## 全部',
    '',
  ]
}

function renderIndexMd(demos) {
  const head = [
    '# Demo 索引 · Demo index',
    '',
    '> 由 `node scripts/build-index.mjs` 从各 demo 的 `demo.json` 生成，不要手改。',
    '> Generated from each `demo.json` by `node scripts/build-index.mjs`. Do not edit by hand.',
    '',
    '找 demo：按「标签」和「技法」列匹配任务；命中就从该目录的 `index.html` 起步，并读它的 `prompt.md`。',
    '',
  ]
  if (!demos.length) return [...head, '暂无 demo。No demos yet.', ''].join('\n')
  const rows = demos.map((d) => `| [${d.slug}](./${d.slug}/) | ${cell(d.title.zh)} / ${cell(d.title.en)} | ${cell(d.summary.zh)} | ${d.tags.join(', ')} | ${cell(d.techniques.join('、'))} | ${d.source ? `[${cell(d.source.name)}](${d.source.url})` : '原创'} |`)
  return [...head, ...renderSurfaces(demos), '| slug | 名称 / Title | 说明 | 标签 | 技法 | 出处 |', '|---|---|---|---|---|---|', ...rows, ''].join('\n')
}

function renderIndexJson(demos) {
  const entries = demos.map((d) => ({ ...d, path: `${d.slug}/index.html`, preview: `${d.slug}/preview.png` }))
  return `${JSON.stringify(entries, null, 2)}\n`
}

// 画廊页本身也要过本 skill 的规矩：深浅主题、语义变量、窄屏单列、无横向滚动。
function renderGallery(demos) {
  const cards = demos.map((d) => `      <li class="card" data-tags="${esc(d.tags.join(' '))}">
        <a href="./${esc(d.slug)}/index.html">
          <img src="./${esc(d.slug)}/preview.png" alt="" width="${PREVIEW_SIZE.w}" height="${PREVIEW_SIZE.h}" loading="lazy" decoding="async">
          <span class="t"><span lang="zh">${esc(d.title.zh)}</span><span lang="en">${esc(d.title.en)}</span></span>
          <span class="s"><span lang="zh">${esc(d.summary.zh)}</span><span lang="en">${esc(d.summary.en)}</span></span>
          <span class="tags">${d.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</span>
        </a>
      </li>`).join('\n')
  return `<!doctype html>
<html lang="zh">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>cookie-ui demos</title>
<style>
:root { color-scheme: light dark; --bg: #f7f7f7; --surface: #fff; --fg: #171717; --muted: #5c5c5c; --line: rgb(0 0 0 / .08); --field: rgb(0 0 0 / .05); }
@media (prefers-color-scheme: dark) { :root { --bg: #111; --surface: #1b1b1b; --fg: #f2f2f2; --muted: #a3a3a3; --line: rgb(255 255 255 / .08); --field: rgb(255 255 255 / .06); } }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 14px/1.6 Inter, "PingFang SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
main { max-width: 1200px; margin: 0 auto; padding: 40px 16px 64px; }
header { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
h1 { margin: 0; font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -.02em; }
.lang { display: inline-flex; gap: 2px; padding: 2px; border-radius: 8px; background: var(--field); }
.lang button { height: 28px; padding: 0 10px; border: 0; border-radius: 6px; background: none; color: var(--muted); font: inherit; font-weight: 500; cursor: pointer; }
.lang button[aria-pressed="true"] { background: var(--surface); color: var(--fg); box-shadow: 0 0 0 1px var(--line); }
.lang button:focus-visible, .card a:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 24px 16px; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
.card a { display: flex; flex-direction: column; gap: 6px; color: inherit; text-decoration: none; border-radius: 12px; }
.card img { width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 12px; background: var(--field); transition: transform .18s cubic-bezier(.23, 1, .32, 1); }
@media (hover: hover) and (pointer: fine) { .card a:hover img { transform: translateY(-2px); } }
.t { font-weight: 600; }
.s { color: var(--muted); }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tags span { padding: 0 8px; border-radius: 999px; background: var(--field); color: var(--muted); font-size: 12px; line-height: 22px; }
.empty { color: var(--muted); }
html[data-lang="zh"] [lang="en"], html[data-lang="en"] [lang="zh"] { display: none; }
@media (prefers-reduced-motion: reduce) { .card img { transition: none; } }
</style>
</head>
<body>
<main>
  <header>
    <h1><span lang="zh">Demo 库</span><span lang="en">Demo library</span></h1>
    <div class="lang" role="group" aria-label="Language">
      <button type="button" data-set="zh" aria-pressed="true">中文</button>
      <button type="button" data-set="en" aria-pressed="false">EN</button>
    </div>
  </header>
${demos.length ? `  <ul>\n${cards}\n  </ul>` : '  <p class="empty"><span lang="zh">暂无 demo。</span><span lang="en">No demos yet.</span></p>'}
</main>
<script>
const root = document.documentElement
const set = (lang) => {
  root.dataset.lang = lang
  root.lang = lang
  for (const b of document.querySelectorAll('[data-set]')) b.setAttribute('aria-pressed', String(b.dataset.set === lang))
}
set(navigator.language.startsWith('zh') ? 'zh' : 'en')
for (const b of document.querySelectorAll('[data-set]')) b.addEventListener('click', () => set(b.dataset.set))
</script>
</body>
</html>
`
}

export function renderOutputs(demos) {
  return { 'INDEX.md': renderIndexMd(demos), 'index.json': renderIndexJson(demos), 'index.html': renderGallery(demos) }
}

export function checkDemos(demosDir) {
  if (!fs.existsSync(demosDir)) return [`${path.basename(demosDir)}/ 不存在`]
  const { demos, errors } = loadDemos(demosDir)
  const outputs = renderOutputs(demos)
  for (const f of OUTPUTS) {
    const p = path.join(demosDir, f)
    if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== outputs[f]) errors.push(`demos/${f} 不是最新，跑 node scripts/build-index.mjs`)
  }
  return errors
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dirArg = process.argv.indexOf('--dir')
  const demosDir = dirArg === -1
    ? path.resolve(path.dirname(new URL(import.meta.url).pathname), '../demos')
    : path.resolve(process.argv[dirArg + 1])
  if (process.argv.includes('--check')) {
    const errors = checkDemos(demosDir)
    for (const e of errors) console.error(`  - ${e}`)
    process.exit(errors.length ? 1 : 0)
  }
  const { demos, errors } = loadDemos(demosDir)
  if (errors.length) {
    for (const e of errors) console.error(`  - ${e}`)
    process.exit(1)
  }
  for (const [f, content] of Object.entries(renderOutputs(demos))) fs.writeFileSync(path.join(demosDir, f), content)
  console.log(`${path.basename(demosDir)}: ${demos.length} 个 demo，已生成 ${OUTPUTS.join('、')}`)
}
