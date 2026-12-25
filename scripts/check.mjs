#!/usr/bin/env node
// 设计 skill 仓库的结构门禁，pre-commit 调用，失败即拒绝提交。
//   node scripts/check.mjs                 检查本仓库（工作树）
//   node scripts/check.mjs --staged        检查暂存区快照（pre-commit 用）
//   node scripts/check.mjs --tree <rev>    检查指定提交树下的全部文件（默认严格模式）
//   node scripts/check.mjs --strict        严格模式（或 COOKIE_UI_STRICT=1）：缺私有词表直接失败
//   node scripts/check.mjs --repo <dir>    检查别的 skill 仓库（如私有项目层），复用同一套规则
//   node scripts/check.mjs --messages <range>     只查提交说明的泄漏（pre-push 用，如 origin/main..HEAD）
//   node scripts/check.mjs --message-file <path>  只查一条待提交说明的泄漏（commit-msg 用）
// 各仓库根目录的 skill-check.json 决定额外检查哪些项，字段见 AGENTS.md「门禁」。
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { checkDemos, pngSize, PREVIEW_SIZE } from './build-index.mjs'

const SKILL_MAX_LINES = 120
const REFERENCE_MAX_LINES = 400
const DESCRIPTION_MAX_CHARS = 1024
const TEXT_PROBE_BYTES = 8192
const GIT_MAX_BUFFER = 100 * 1024 * 1024

const selfRepo = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
let repo = selfRepo
let stagedMode = false
let treeRev = null
let strictFlag = false
// 提交说明和文件一样会公开：只跑泄漏规则，不跑结构检查
let messageRange = null
let messageFile = null
for (let i = 2; i < process.argv.length; i++) {
  const arg = process.argv[i]
  if (arg === '--repo') {
    const val = process.argv[++i]
    if (!val) {
      console.error('用法错误：--repo 需要目录参数')
      process.exit(1)
    }
    repo = path.resolve(val)
  } else if (arg === '--staged' || arg === '--cached') {
    stagedMode = true
  } else if (arg === '--tree') {
    const val = process.argv[++i]
    if (!val) {
      console.error('用法错误：--tree 需要 <rev> 参数')
      process.exit(1)
    }
    treeRev = val
  } else if (arg === '--strict') {
    strictFlag = true
  } else if (arg === '--messages' || arg === '--message-file') {
    const val = process.argv[++i]
    if (!val) {
      console.error(`用法错误：${arg} 需要参数`)
      process.exit(1)
    }
    if (arg === '--messages') messageRange = val
    else messageFile = val
  } else {
    console.error(`未知参数：${arg}`)
    process.exit(1)
  }
}
if (stagedMode && treeRev !== null) {
  console.error('用法错误：--staged 与 --tree 不能同时使用')
  process.exit(1)
}
const messageMode = messageRange !== null || messageFile !== null
const strict = strictFlag || process.env.COOKIE_UI_STRICT === '1' || treeRev !== null || messageRange !== null
const configPath = path.join(repo, 'skill-check.json')
const config = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : {}

const gitBuf = (...args) => execFileSync('git', args, { cwd: repo, maxBuffer: GIT_MAX_BUFFER })
const git = (...args) => gitBuf(...args).toString('utf8').trim()
const gitPaths = (...args) => gitBuf(...args).toString('utf8').split('\0').filter(Boolean)
const errors = new Set()
const read = (p) => fs.readFileSync(p, 'utf8')
const lineCount = (s) => s.split('\n').length

// ---------- skill 结构 ----------
const skillsRoot = path.join(repo, 'skills')
const skillNames = fs.existsSync(skillsRoot)
  ? fs.readdirSync(skillsRoot).filter((d) => fs.existsSync(path.join(skillsRoot, d, 'SKILL.md')))
  : []
if (!skillNames.length) errors.add('skills/ 下没有任何含 SKILL.md 的 skill')

const docs = [] // [label, text]，供后面的路径校验复用
const refCounts = {}
for (const name of skillNames) {
  const dir = path.join(skillsRoot, name)
  const skill = read(path.join(dir, 'SKILL.md'))
  const label = `skills/${name}/SKILL.md`
  const fm = skill.match(/^---\n([\s\S]*?)\n---\n/)
  if (!fm) {
    errors.add(`${label} 缺少 frontmatter`)
  } else {
    const fmName = fm[1].match(/^name:\s*(.+)$/m)?.[1].trim()
    const description = fm[1].match(/^description:\s*(.+)$/m)?.[1].trim() ?? ''
    if (fmName !== name) errors.add(`${label} frontmatter name 应为 ${name}，实际 ${fmName}`)
    if (!description) errors.add(`${label} frontmatter 缺 description`)
    if (description.length > DESCRIPTION_MAX_CHARS) errors.add(`${label} description ${description.length} 字符，超过 ${DESCRIPTION_MAX_CHARS}`)
  }
  if (lineCount(skill) > SKILL_MAX_LINES) errors.add(`${label} ${lineCount(skill)} 行，超过 ${SKILL_MAX_LINES}`)

  const refDir = path.join(dir, 'references')
  const refs = fs.existsSync(refDir) ? fs.readdirSync(refDir).filter((f) => f.endsWith('.md')) : []
  refCounts[name] = refs.length
  const skillDocs = [[label, skill], ...refs.map((f) => [`skills/${name}/references/${f}`, read(path.join(refDir, f))])]
  for (const f of refs) {
    const n = lineCount(read(path.join(refDir, f)))
    if (n > REFERENCE_MAX_LINES) errors.add(`skills/${name}/references/${f} ${n} 行，超过 ${REFERENCE_MAX_LINES}`)
    if (!skill.includes(`references/${f}`)) errors.add(`skills/${name}/references/${f} 没有在 SKILL.md 路由表里出现（孤儿文件）`)
  }
  // 只校验本 skill 内的引用；`other-skill/references/x.md` 这种跨 skill 引用前面带 `/`，不在此列
  for (const [docLabel, text] of skillDocs) {
    for (const m of text.matchAll(/(?<![\w$/])references\/([\w.-]+\.md)/g)) {
      if (!refs.includes(m[1])) errors.add(`${docLabel} 引用了不存在的 references/${m[1]}`)
    }
  }
  docs.push(...skillDocs)
}

// ---------- 跨 skill 引用 ----------
// 项目层引用通用层写 `cookie-ui/references/x.md`；被引用的 skill 在本仓库或 check.mjs 所在仓库里找
const skillDirOf = (name) => [repo, selfRepo].map((r) => path.join(r, 'skills', name)).find((d) => fs.existsSync(path.join(d, 'SKILL.md')))
for (const [label, text] of docs) {
  for (const m of text.matchAll(/\b([a-z0-9]+(?:-[a-z0-9]+)*)\/references\/([\w.-]+\.md)/g)) {
    const dir = skillDirOf(m[1])
    if (dir && !fs.existsSync(path.join(dir, 'references', m[2]))) errors.add(`${label} 引用了不存在的 ${m[1]}/references/${m[2]}`)
  }
}

// ---------- 章节引用 ----------
// `x.md` §3、`x.md` §1–§6、`skill/references/x.md` §2 这类引用，被引文件里要有对应的 `## 3.` 标题；改章节编号后由它拦住漂移
const headingCache = new Map()
const sectionsOf = (file) => {
  if (!headingCache.has(file)) headingCache.set(file, new Set([...read(file).matchAll(/^## (\d+)\./gm)].map((m) => m[1])))
  return headingCache.get(file)
}
for (const name of skillNames) {
  const refDir = path.join(skillsRoot, name, 'references')
  for (const [label, text] of docs.filter(([l]) => l.startsWith(`skills/${name}/`))) {
    for (const m of text.matchAll(/`(?:([a-z0-9-]+)\/references\/)?([\w.-]+\.md)` §(\d+)(?:–§(\d+))?/g)) {
      const file = m[1] ? path.join(skillDirOf(m[1]) ?? '', 'references', m[2]) : path.join(refDir, m[2])
      if (!fs.existsSync(file)) continue
      for (const n of [m[3], m[4]].filter(Boolean)) {
        if (!sectionsOf(file).has(n)) errors.add(`${label} 引用的 ${m[2]} §${n} 不存在`)
      }
    }
  }
}

// ---------- 工作区路径（私有项目层用）----------
// workspace.var 设置后，文中 `$<var>/<路径>` 相对工作区根校验存在；工作区根默认是主检出的上一级目录，可用同名环境变量覆盖。
if (config.workspace) {
  const { var: varName, bareCode } = config.workspace
  const commonGitDir = git('rev-parse', '--path-format=absolute', '--git-common-dir')
  const root = process.env[varName] ?? path.dirname(path.dirname(commonGitDir))
  const varRe = new RegExp(`\\$${varName}\\/([^\\s\`'"()<>|，。；、）]+)`, 'g')
  const prefixes = bareCode?.prefixes.map((p) => p.replace(/\//g, '\\/')).join('|')
  const bareRe = bareCode ? new RegExp(`\`((?:${prefixes})[^\`\\s*<>{}]+)\``, 'g') : null
  for (const [label, text] of docs) {
    for (const m of text.matchAll(varRe)) {
      let p = m[1].replace(/[.:,;]+$/, '').split('#')[0]
      if (/[*{}]/.test(p)) continue
      // `bot-<成员>.png` 这类占位路径只校验到所在目录
      if (text[m.index + m[0].length] === '<') p = path.dirname(p)
      if (!fs.existsSync(path.join(root, p))) errors.add(`${label} 引用的 $${varName}/${p} 不存在`)
    }
    if (!bareRe) continue
    // 细则里裸写的代码路径（如 `web/src/...`）默认相对 bareCode.root 这个产品仓库
    for (const m of text.matchAll(bareRe)) {
      const p = m[1].replace(/[.:,;]+$/, '')
      if (!fs.existsSync(path.join(root, bareCode.root, p))) errors.add(`${label} 引用的 ${bareCode.root} 路径 ${p} 不存在`)
    }
  }
}

// ---------- 泄漏门禁（公开仓库）----------
// 通用规则写在这里；项目专属词表不能进公开仓库，放 <git-common-dir>/info/leak-denylist（不入库，由项目层仓库安装），
// 或用环境变量 SKILL_LEAK_DENYLIST 指向它。每行一条：字面量条目统一做 NFKC + 小写 + 忽略空白/连字符/下划线差异；`re:` 开头按原正则并加 `i` 标志；`#` 开头是注释。
const foldIdent = (s) => s.normalize('NFKC').toLowerCase().replace(/[\s_\-\u2010-\u2015\u2212]+/g, '')
const makeGenericRule = (re, why) => ({
  why,
  match: (s) => re.test(s) || re.test(s.normalize('NFKC')),
})
const makeDenylistRule = (raw) => {
  const why = `私有词表命中「${raw}」`
  if (raw.startsWith('re:')) {
    const re = new RegExp(raw.slice(3), 'i')
    return { why, match: (s) => re.test(s) || re.test(s.normalize('NFKC')) }
  }
  const norm = raw.normalize('NFKC').toLowerCase()
  // `--foo-bar` 这类 CSS 自定义属性保留前导 `--` 记号，词干仍按空白/连字符/下划线等价折叠
  if (norm.startsWith('--')) {
    const stem = foldIdent(norm.slice(2))
    return {
      why,
      match: (s) => {
        const ns = s.normalize('NFKC').toLowerCase()
        if (!ns.includes('--')) return false
        for (const m of ns.matchAll(/(?<![\p{L}\p{N}_-])--([\p{L}\p{N}_\s\-\u2010-\u2015\u2212]+)/gu)) {
          if (foldIdent(m[1]).startsWith(stem)) return true
        }
        return false
      },
    }
  }
  const needle = foldIdent(norm)
  return {
    why,
    match: needle ? (s) => foldIdent(s).includes(needle) : (s) => s.normalize('NFKC').toLowerCase().includes(norm),
  }
}

const GENERIC_LEAKS = [
  makeGenericRule(
    /(?<![A-Za-z0-9])(?:\/(?:private\/)?Users\/[A-Za-z0-9._-]+|\/home\/[A-Za-z0-9._-]+\/|\/root\/[A-Za-z0-9._-]+|\/mnt\/[a-z]\/Users\/|\/private\/(?:var|tmp)\/|\/var\/folders\/[A-Za-z0-9._-]+\/|[A-Za-z]:(?:\\{1,2}|\/)Users(?:\\{1,2}|\/))|(?<![\w/])~\/(?:[A-Za-z0-9_][A-Za-z0-9._-]*|\.(?:ssh|aws|gnupg|kube|npmrc|netrc)\b)/i, // leak-rule
    '本机路径',
  ),
  // 文档与脚本里常见的标准环境变量（PWD、HOME、TMPDIR）不算
  makeGenericRule(
    /\$(?:(?!(?:PWD|HOME|TMPDIR)\b)[A-Z][A-Z0-9_]*|\{(?!(?:PWD|HOME|TMPDIR)\})[A-Z][A-Z0-9_]*\})\/(?!\$)/, // leak-rule
    '工作区路径变量，只属于私有项目层',
  ),
  makeGenericRule(
    /\b(?:sk-(?:proj-|ant-)?[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16})\b/, // leak-rule
    '疑似密钥',
  ),
]

/** sink：严格模式下缺词表的错误记到哪个集合 */
function loadLeakRules(sink) {
  const commonGitDir = git('rev-parse', '--path-format=absolute', '--git-common-dir')
  const denylistPath = process.env.SKILL_LEAK_DENYLIST ?? path.join(commonGitDir, 'info/leak-denylist')
  const hasDenylistFile = fs.existsSync(denylistPath)
  const denylist = hasDenylistFile
    ? read(denylistPath)
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#'))
        .map(makeDenylistRule)
    : []
  if (!hasDenylistFile || !denylist.length) {
    const reason = !hasDenylistFile ? `没有找到私有词表 ${denylistPath}` : `私有词表为空 ${denylistPath}`
    if (strict) {
      sink.add(`严格模式：${reason}`)
    } else {
      console.warn(`提示：${reason}，只跑了通用泄漏规则`)
    }
  }
  return [...GENERIC_LEAKS, ...denylist]
}

// 提交说明的泄漏检查（上面的结构检查结果不算在内），查完即退出
if (messageMode) {
  if (!config.public) process.exit(0)
  const found = new Set()
  const rules = loadLeakRules(found)
  const messages = messageFile !== null
    ? [{ label: '待提交说明', text: read(messageFile).replace(/^#.*$/gm, '') }]
    : git('rev-list', messageRange).split('\n').filter(Boolean).map((sha) => ({ label: sha.slice(0, 7), text: git('log', '-1', '--format=%B', sha) }))
  for (const { label, text } of messages) {
    const lines = text.split(/\r?\n/)
    for (const rule of rules) {
      const i = lines.findIndex((l) => rule.match(l))
      if (i >= 0) found.add(`提交说明泄漏：${label} 第 ${i + 1} 行 ${rule.why}`)
    }
  }
  if (found.size) {
    console.error(`提交说明检查：${found.size} 个问题（改写说明后再提交 / 推送）`)
    for (const e of found) console.error(`  - ${e}`)
    process.exit(1)
  }
  process.exit(0)
}

const isTextBuffer = (buf) => !buf.subarray(0, TEXT_PROBE_BYTES).includes(0)
const LEAK_RULE_EXEMPT_RE = /\/\/\s*leak-rule\s*$/

function listLeakTargets() {
  if (treeRev !== null) {
    try {
      git('rev-parse', '--verify', `${treeRev}^{tree}`)
    } catch {
      console.error(`无效的提交或树：${treeRev}`)
      process.exit(1)
    }
    return gitPaths('ls-tree', '-r', '--name-only', '-z', treeRev).map((f) => ({
      path: f,
      readBuf: () => gitBuf('show', `${treeRev}:${f}`),
    }))
  }
  if (stagedMode) {
    return gitPaths('diff', '--cached', '--name-only', '-z', '--diff-filter=ACMR').map((f) => ({
      path: f,
      readBuf: () => gitBuf('show', `:${f}`),
    }))
  }
  return gitPaths('ls-files', '-co', '--exclude-standard', '-z').map((f) => ({
    path: f,
    readBuf: () => {
      const full = path.join(repo, f)
      const st = fs.lstatSync(full, { throwIfNoEntry: false })
      if (!st) return null
      if (st.isSymbolicLink()) return Buffer.from(fs.readlinkSync(full), 'utf8')
      return st.isFile() ? fs.readFileSync(full) : null
    },
  }))
}

if (config.public) {
  const allRules = loadLeakRules(errors)
  for (const { path: f, readBuf } of listLeakTargets()) {
    for (const { match, why } of allRules) {
      if (match(f)) errors.add(`泄漏：${f}（路径） ${why}`)
    }
    const buf = readBuf()
    if (!buf || !isTextBuffer(buf)) continue
    const lines = buf.toString('utf8').split(/\r?\n/)
    const allowLineExempt = f === 'scripts/check.mjs'
    for (const rule of allRules) {
      const isGeneric = GENERIC_LEAKS.includes(rule)
      const i = lines.findIndex((l) => !(allowLineExempt && isGeneric && LEAK_RULE_EXEMPT_RE.test(l)) && rule.match(l))
      if (i >= 0) errors.add(`泄漏：${f}:${i + 1} ${rule.why}`)
    }
  }
}

// ---------- CSS 空值与残缺 calc() ----------
// 只扫 references 的 ```css 代码块，以及 demos 下的 CSS / <style> / 内联 style / ```css 代码块。
function checkCssSnippet(rawCss, label, baseLine = 1) {
  const clean = rawCss
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(["'])(?:\\[\s\S]|(?!\1)[^\\])*\1/g, (m) => `"${m.slice(1, -1).replace(/[^\n]/g, 'x')}"`)
    .replace(/\burl\(\s*[^)"']+\s*\)/gi, (m) => `url(${m.slice(4, -1).replace(/[^\n]/g, 'x')})`)
  const lineAt = (idx) => baseLine + clean.slice(0, idx).split('\n').length - 1
  for (const m of clean.matchAll(/(?:^|[;{])\s*(--?[a-zA-Z_][\w-]*|[a-zA-Z][\w-]*)\s*:\s*(?=;|!important\b|\}|$)/g)) {
    const propIdx = m.index + m[0].indexOf(m[1])
    errors.add(`CSS 空声明：${label}:${lineAt(propIdx)} ${m[1]}: ;`)
  }
  for (const m of clean.matchAll(/\bcalc\(\s*(?:[*/]|[+-](?:\s|\))|\))/gi)) {
    errors.add(`CSS 残缺 calc()：${label}:${lineAt(m.index)} ${m[0].replace(/\s+/g, ' ').trim()}`)
  }
}

function checkMarkdownCssFences(text, label) {
  for (const m of text.matchAll(/^[ \t]*```css(?![a-z0-9_-])[^\n]*\n([\s\S]*?)^[ \t]*```/gim)) {
    const bodyOffset = m.index + m[0].indexOf('\n') + 1
    const baseLine = text.slice(0, bodyOffset).split('\n').length
    checkCssSnippet(m[1], label, baseLine)
  }
}

function checkHtmlCss(html, label) {
  const withoutScripts = html.replace(
    /<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>([\s\S]*?)<\/style>/gi,
    (full, styleBody, offset) => {
      if (styleBody !== undefined) {
        const bodyOffset = offset + full.indexOf('>') + 1
        const baseLine = html.slice(0, bodyOffset).split('\n').length
        checkCssSnippet(styleBody, label, baseLine)
      }
      return full.replace(/[^\n]/g, ' ')
    },
  )
  for (const m of withoutScripts.matchAll(/\bstyle=(["'])([\s\S]*?)\1/gi)) {
    const bodyOffset = m.index + m[0].indexOf(m[1]) + 1
    const baseLine = withoutScripts.slice(0, bodyOffset).split('\n').length
    checkCssSnippet(m[2], label, baseLine)
  }
}

function walkDemoCss(dir) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkDemoCss(full)
      continue
    }
    if (!entry.isFile()) continue
    const rel = path.relative(repo, full).split(path.sep).join('/')
    const ext = path.extname(entry.name).toLowerCase()
    if (ext === '.css') checkCssSnippet(read(full), rel, 1)
    else if (ext === '.html') checkHtmlCss(read(full), rel)
    else if (ext === '.md') checkMarkdownCssFences(read(full), rel)
  }
}

for (const [label, text] of docs) {
  if (/^skills\/[^/]+\/references\/.+\.md$/.test(label)) checkMarkdownCssFences(text, label)
}

// ---------- demo 库 ----------
const SYSTEM_OR_GENERIC_FONTS = new Set([
  'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy',
  'system-ui', 'ui-sans-serif', 'ui-serif', 'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong',
  'inherit', 'initial', 'unset', 'revert', 'revert-layer',
  '-apple-system', 'blinkmacsystemfont', 'segoe ui', 'roboto', 'helvetica', 'helvetica neue', 'arial',
  'pingfang sc', 'hiragino sans gb', 'microsoft yahei', 'noto sans cjk sc',
  'sf pro', 'sf pro display', 'sf pro text', 'sfmono-regular', 'sf mono',
  'menlo', 'monaco', 'consolas', 'liberation mono', 'courier new', 'courier',
  'georgia', 'times new roman', 'times', 'cambria', 'ubuntu', 'cantarell', 'oxygen', 'fira sans', 'droid sans', 'dejavu sans',
])

const unquote = (s) => s.replace(/!important\s*$/i, '').trim().replace(/^(['"])(.*)\1$/, '$2').trim()

function extractGoogleFontFamilies(urlStr) {
  const out = []
  try {
    const u = new URL(urlStr.replace(/&amp;/g, '&'))
    if (u.hostname !== 'fonts.googleapis.com') return out
    for (const raw of u.searchParams.getAll('family')) {
      for (const part of raw.split('|')) {
        const name = part.split(':')[0].replace(/\+/g, ' ').trim()
        if (name) out.push(name.toLowerCase())
      }
    }
  } catch {}
  return out
}

function checkDemoFonts(demosDir) {
  const errs = []
  if (!fs.existsSync(demosDir)) return errs
  for (const slug of fs.readdirSync(demosDir).sort()) {
    if (!fs.statSync(path.join(demosDir, slug)).isDirectory()) continue
    for (const htmlPath of demoHtmlFiles(path.join(demosDir, slug))) {
      const html = read(htmlPath)

      // 1. 收集已加载的字体（Google Fonts <link> / @import 与 @font-face）
      const loaded = new Set()
      for (const m of html.matchAll(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi)) {
        for (const f of extractGoogleFontFamilies(m[1])) loaded.add(f)
      }

      const styleBlocks = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1])
      const rawCss = styleBlocks.join('\n').replace(/\/\*[\s\S]*?\*\//g, '')
      for (const m of rawCss.matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s]+)["']?\s*\)?/gi)) {
        for (const f of extractGoogleFontFamilies(m[1])) loaded.add(f)
      }
      const cssWithoutFontFace = rawCss.replace(/@font-face\s*\{([\s\S]*?)\}/gi, (_, body) => {
        for (const m of body.matchAll(/font-family\s*:\s*([^;]+)/gi)) {
          const name = unquote(m[1]).toLowerCase()
          if (name) loaded.add(name)
        }
        return ''
      })

      // 2. 收集 CSS 自定义属性映射，用于展开 font-family: var(--xxx)
      const vars = new Map()
      for (const m of cssWithoutFontFace.matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;}{]+);/g)) {
        const prev = vars.get(m[1])
        vars.set(m[1], prev ? `${prev}, ${m[2].trim()}` : m[2].trim())
      }
      const resolveVars = (expr, depth = 0) => {
        if (depth > 5) return expr
        return expr.replace(/var\(\s*(--[a-zA-Z0-9_-]+)(?:\s*,\s*([^)]+))?\)/g, (_, name, fallback) => {
          const val = vars.get(name) ?? fallback ?? ''
          return resolveVars(val, depth + 1)
        })
      }

      // 3. 收集所有 font-family 与 font 简写（含内联 style 属性）
      const inlineStyles = [...html.matchAll(/\bstyle=["']([^"']+)["']/gi)].map((m) => m[1]).join(';')
      const allCss = `${cssWithoutFontFace}\n${inlineStyles}`
      const rawLists = []
      for (const m of allCss.matchAll(/font-family\s*:\s*([^;}{]+)/gi)) rawLists.push(m[1])
      for (const m of allCss.matchAll(/(?<![-\w])font\s*:\s*([^;}{]+)/gi)) {
        const rawVal = m[1].trim()
        const val = rawVal.replace(/!important\s*$/i, '').trim()
        if (/^(?:inherit|initial|unset|revert|revert-layer|caption|icon|menu|message-box|small-caption|status-bar)$/i.test(val)) continue
        const unquotedVal = val.replace(/(['"])(?:\\.|(?!\1).)*\1/g, '')
        if (/(?<![-\w])(?:inherit|initial|unset|revert|revert-layer)(?![-\w])/i.test(unquotedVal)) {
          errs.push(`${slug}: 非法 font 简写（关键字只能作为单独值，不能混在简写中）: font: ${rawVal}`)
          continue
        }
        // font 简写中字号（可带 /line-height）之后才是 font-family 列表
        const sizeMatch = val.match(/(?:^|\s)(?:\d*\.?\d+(?:px|rem|em|vw|vh|%|pt|ch|ex)|clamp\([^)]+\))(?:\s*\/\s*(?:normal|\d*\.?\d+(?:px|rem|em|%)?))?\s+(.+)$/i)
        if (sizeMatch) rawLists.push(sizeMatch[1])
      }

      // 4. 拆分字体名并校验非系统/泛型字体均已加载
      const reported = new Set()
      for (const list of rawLists) {
        const expanded = resolveVars(list)
        for (const token of expanded.split(',')) {
          const name = unquote(token)
          if (!name) continue
          const key = name.toLowerCase()
          if (SYSTEM_OR_GENERIC_FONTS.has(key)) continue
          if (!loaded.has(key) && !reported.has(key)) {
            reported.add(key)
            errs.push(`${slug}/${path.basename(htmlPath)}: 字体 ${name} 没有加载`)
          }
        }
      }
    }
  }
  return errs
}

// 等宽数字（tabular-nums / "tnum"）会把部分字体里的冒号、逗号也换成定宽字形，「02:05」被排成「02 : 05」。
// 只能靠肉眼发现，所以这里拦：非等宽字体的规则开了 tnum，而套用该规则的元素文字里有「数字+冒号/逗号+数字」。
// 在目标字体里看过确实没问题，就在规则体里写注释 /* tnum-checked: 原因 */ 放行。
const TNUM_RE = /tabular-nums|["']tnum["']/
const TNUM_SEPARATOR_RE = /\d\s?[:,]\s?\d/

function demoHtmlFiles(dir) {
  return fs.readdirSync(dir).filter((f) => /^index(\.[a-z-]+)?\.html$/.test(f)).sort().map((f) => path.join(dir, f))
}

function checkTabularSeparators(demosDir) {
  const errs = []
  if (!fs.existsSync(demosDir)) return errs
  for (const slug of fs.readdirSync(demosDir).sort()) {
    const dir = path.join(demosDir, slug)
    if (!fs.statSync(dir).isDirectory()) continue
    for (const htmlPath of demoHtmlFiles(dir)) {
      const html = read(htmlPath)
      const css = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n')
      const classes = new Set()
      for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        if (!TNUM_RE.test(body) || /tnum-checked/.test(body)) continue
        if (/font-family\s*:[^;]*mono/i.test(body)) continue
        for (const [, cls] of selector.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([a-zA-Z0-9_-]+)/g)) classes.add(cls)
      }
      if (!classes.size) continue
      const reported = new Set()
      for (const [, , classAttr, text] of html.matchAll(/<(\w+)\b[^>]*\bclass=["']([^"']*)["'][^>]*>([^<]*)</g)) {
        const hit = classAttr.split(/\s+/).find((c) => classes.has(c))
        if (!hit || reported.has(hit) || text.includes('${') || !TNUM_SEPARATOR_RE.test(text)) continue
        reported.add(hit)
        errs.push(`${slug}/${path.basename(htmlPath)}: .${hit} 开了等宽数字且文字含冒号或逗号（「${text.trim().slice(0, 24)}」），在目标字体里确认分隔符没被撑开后，在该规则里加 /* tnum-checked: 原因 */`)
      }
    }
  }
  return errs
}

// 截图尺寸写死在门禁里，免得新旧规格混着入库
function checkPreviewSizes(demosDir, [w, h]) {
  const errs = []
  for (const slug of fs.readdirSync(demosDir).sort()) {
    const file = path.join(demosDir, slug, 'preview.png')
    if (!fs.existsSync(file)) continue
    const size = pngSize(fs.readFileSync(file))
    if (!size) errs.push(`${slug}/preview.png 不是合法的 PNG`)
    else if (size.w !== w || size.h !== h) errs.push(`${slug}/preview.png 是 ${size.w}×${size.h}，应为 ${w}×${h}（截法见 demo-library.md §5）`)
  }
  return errs
}

if (config.demos) {
  const demosDir = path.join(repo, config.demos)
  for (const e of checkDemos(demosDir)) errors.add(e)
  for (const e of checkPreviewSizes(demosDir, config.preview ?? [PREVIEW_SIZE.w, PREVIEW_SIZE.h])) errors.add(e)
  for (const e of checkDemoFonts(demosDir)) errors.add(e)
  for (const e of checkTabularSeparators(demosDir)) errors.add(e)
  walkDemoCss(demosDir)
}

const tag = path.basename(git('rev-parse', '--show-toplevel'))
if (errors.size) {
  console.error(`${tag} check: ${errors.size} 个问题`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
console.log(`${tag} check: OK（${skillNames.map((n) => `${n} ${refCounts[n]} 份 references`).join('，')}）`)
