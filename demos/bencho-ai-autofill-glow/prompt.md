# AI 自动填充虹彩光波（AI Autofill Glow Wave）

参考采集模态卡中的 AI 自动填充视觉反馈微交互（技法参考 Bencho Finds · *AI autofill glow*，原设计 Noe，背景油画、预览组件与表单文案 100% 原创自写）：程序化印象派田园油画背景之上悬浮纯白圆角双栏参考卡；点击 `Replay` 或左上 `<` 切换预设时，卡片先进入柔焦骨架态，随即一道宽幅多光谱虹彩光波（青碧 → 柠檬黄 → 暖珊瑚 → 玫紫）自下而上掠过整张卡片，配合同步上升的线性柔边 `mask-image` 将骨架层无缝揭晓为已填充的预览组件、标题、描述、标签胶囊与集合下拉框，波前掠过底部 `Add ref` 按钮时为其染上瞬时翠绿高光并在顶缘柔散停帧。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下结构、双主题配色、印象派背景绘制、双层遮罩光波公式与 URL 确定性参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 并调用 `document.fonts.load`。
- 字体栈：`--afgl-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`。
- 所有类名用 `.afgl-*`，CSS 变量用 `--afgl-*`（严禁 `--ink*`、`--toast*`）。
- 顶部 HTML 注释署名 Bencho Finds「AI autofill glow」（Noe，`https://bencho.dev/finds/noechague-ai-autofill`）与原创 MIT 声明。
- 静止态、波前扫完与 URL 定格态严格 `0` 空转 `rAF`；`prefers-reduced-motion: reduce` 下直接展现清晰完成态。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件以重绘背景油画与同步主题。

- **浅色主题（默认，主封面使用浅色）**：
  - `--afgl-modal: #FFFFFF`、`--afgl-modal-border: rgba(255, 255, 255, 0.78)`、`--afgl-modal-shadow: 0 32px 80px rgba(15, 24, 18, 0.28), 0 6px 20px rgba(15, 24, 18, 0.14)`
  - `--afgl-fg: #151519`、`--afgl-muted: #6C6C77`、`--afgl-field: #ECECEF`、`--afgl-chip: #ECECEF`、`--afgl-chip-x: #686873`
  - `--afgl-corner-btn: #F1F1F4`、`--afgl-cta-bg: #141417`、`--afgl-cta-fg: #FFFFFF`
  - `--afgl-skel-bg: #FFFFFF`、`--afgl-skel-bar: #E2E3E8`、`--afgl-skel-soft: #ECEEF2`、`--afgl-skel-cloud: rgba(145, 148, 158, 0.34)`、`--afgl-focus: #2563EB`
- **深色主题**：
  - `--afgl-modal: #17171C`、`--afgl-modal-border: rgba(255, 255, 255, 0.11)`、`--afgl-fg: #F3F3F7`、`--afgl-muted: #9898A6`
  - `--afgl-field: #24242C`、`--afgl-chip: #25252E`、`--afgl-chip-x: #A2A2B0`、`--afgl-corner-btn: #25252E`、`--afgl-cta-bg: #F4F4F8`、`--afgl-cta-fg: #121216`
  - `--afgl-skel-bg: #17171C`、`--afgl-skel-bar: #2B2B35`、`--afgl-skel-soft: #22222A`、`--afgl-skel-cloud: rgba(92, 96, 114, 0.32)`、`--afgl-focus: #60A5FA`

---

## 3. 精确构图、油画背景与虹彩光波公式（基准 `1280×800`）

- **全屏程序化印象派油画背景 `.afgl-backdrop`**（`<canvas>` 固定铺满视口，单次静态绘制 `0 rAF`，Mulberry32 种子 `40917`）：
  - 浅色天际与草地纵向渐变：`#9DB9CB (0%) → #D9D8C7 (36%) → #4F744A (68%) → #3D6235 (100%)`（深色暮蓝渐变 `#142338 → #1F3349 → #162C27 → #10211B`）。
  - 用同色相零透明外缘径向渐变椭圆笔触叠加 3 层印象派油画：340 笔天空云霞（`#88ACC4 / #B9CEDB / #EAE4CE / #F0D596 / #A7C1D1`）、360 笔左右两侧构图树冠（`#1E452A / #2E5B36 / #447441 / #658D48 / #254D32`）、420 笔底部日照草坪光斑（`#547D3B / #769B46 / #A3AE52 / #3B6432 / #C5BE68`）。
- **居中模态卡 `.afgl-modal`**：`width: min(1040px, calc(100vw - 36px)); min-height: 556px; border-radius: 20px; background: var(--afgl-modal); border: 1px solid var(--afgl-modal-border); box-shadow: var(--afgl-modal-shadow); overflow: hidden; position: relative;`
  - 左上角 `18px` 放 `32×32px` 圆形 `<` 按钮（切换 3 套预设并重播光波），右上角 `18px` 放 `32×32px` 圆形 `×` 按钮（重播光波）。
- **双栏网格 `.afgl-grid`**（`padding: 46px 54px; grid-template-columns: 1.15fr 0.85fr; align-items: center; gap: 44px;`，`≤ 840px` 切单栏）：
  - **左栏（`.afgl-artboard-wrap`, `width: min(420px, 100%); aspect-ratio: 420 / 344; border-radius: 20px;`）**：外带柔焦暖灰光晕 `.afgl-artboard-aura`；框内用 Mulberry32(`8123`) 绘暖杏/藕粉/橄榄柔和油画底纹，左下贴边放置宽 `72%`、高 `79%`、右上圆角 `26px` 的白底面板 `.afgl-mini-panel`，面板右上配 `34×34px` 圆形 `⋯` 按钮（点击可真实展开/收起 4 项浮动菜单 `Select clips / View grid / Pin board / Share link`），左下浅色字幕 `Corner menu · interactive preview`。
  - **右栏（`.afgl-form-col`, `max-width: 356px; gap: 14px;`）**：
    - 作者行：`22×22px` 几何人像圆标 SVG + `Rami Haddad`（`13px / 600`）+ 蓝底白勾认证标 + 右对齐 `Replay ↻` 胶囊钮。
    - `Title`（`12.5px / 500`）+ 右侧三圆点彩色标记 `AI suggested`（渐变 `#1FB6A6 → #8A5CF5 → #D44499`）；输入框（`height: 38px; border-radius: 10px;`）预填 `Spring-morphed corner menu`。
    - `Description` + `AI suggested`；3 行文本域（`min-height: 82px`）预填 `A clean rounded surface over a painterly backdrop with a corner action button that unfolds smoothly into a contextual menu.`
    - `Tags`：4 枚可删除标签胶囊（`Motion ×`、`Menu ×`、`Morph ×`、`Glass ×`）+ `Add tag` 内联新增按钮。
    - `Collection`：下拉选择器（`Motion` / `Navigation` / `Overlays`）。
    - 底部满宽胶囊按钮 **`Add ref`**（`height: 40px; border-radius: 999px;`，内置 `.afgl-submit-sheen` 翠绿渐变光膜 `linear-gradient(90deg, #4AD886 0%, #72ED8E 52%, #59DA7C 100%)`，不透明度绑定 `--afgl-btn-tint`）。

### 自下而上虹彩光波与同步柔边骨架遮罩（严格按单参数 `p ∈ [0, 1]` 驱动）
- **Layer B — 模糊骨架覆盖层 `.afgl-skeleton-layer`**（绝对定位覆盖全模态卡，与 `.afgl-grid` 几何 1:1 对齐，左放柔灰云团占位框、右放对应行高骨架条）：
  - 用线性柔边遮罩随 `--afgl-front` 向上退去，波前以下直接露出真实填充表单：
    `mask-image: linear-gradient(180deg, #000 0%, #000 calc(var(--afgl-front) - 6%), rgba(0,0,0,0.55) calc(var(--afgl-front) + 2%), transparent calc(var(--afgl-front) + 12%));`
- **Layer C — 虹彩光波带 `.afgl-wave-layer`**（`left: -8%; right: -8%; top: calc(var(--afgl-front) - 18%); height: 58%; filter: blur(24px); opacity: var(--afgl-wave-alpha);`）：
  - 3 组径向霓虹光晕叠加：左下青碧 `rgba(72,252,232,0.86)`、右下柠檬黄/柔绿 `rgba(235,255,102,0.90)`、中上玫粉/紫罗兰 `rgba(255,162,214,0.62) → rgba(182,144,255,0.38)`。
- **精确进度映射（`p ∈ (0, 1)`）**：
  - `frontPct = 114 - p * 140`（`p = 0.48` 时 `--afgl-front: 46.80%`）
  - `waveAlpha = min(1, p / 0.12) * (p > 0.76 ? max(0, 1 - (p - 0.76) / 0.24) : 1)`（`p = 0.48` 时 `1.000`）
  - `btnTint = max(0, sin(clamp((p - 0.10) / 0.50, 0, 1) * PI)) * 0.88`（`p = 0.48` 时约 `0.602`，`Add ref` 按钮呈通透翠绿荧光！）
- 点击 `Replay` 经 `1480ms` `easeInOutSine` 完整扫过并停 `rAF`。

---

## 4. URL 确定性参数

- `?phase=skeleton|wave|done`（默认 `done`）
- `?progress=0..1`（当 `phase=wave` 时精确冻结在指定波前进度，零空转 `rAF`；默认 `0.48`）
- `?preset=0|1|2`（切换 3 套原创预设）
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?phase=wave&progress=0.48`，视口 **`1280×800`**（DPR 1，浅色默认主题）。
