# 生命体征脉冲血管涟漪环（Vital Pulse Vein Ripple Rings）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Blood Oxygen Vein Animation`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0636/DESIGN.md`）的可见动效形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现任何原 App 品牌名、硬件名或手表外框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
- 含 `.sr-only` 四档字重预热节点与脚本启动 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须加 `/* tnum-checked: verified clean separator spacing */`。

## 2. 双主题色板与令牌

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`。Canvas 监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 与 `MutationObserver(html[data-theme])` 即时重绘。类名前缀 `.pvr-`。

**深色 (`dark`)**：
- `--bg: #080A0F`、`--surface: #12151D`、`--well-bg: #05070B`、`--well-border: rgba(255, 255, 255, 0.09)`、`--border: rgba(255, 255, 255, 0.10)`
- `--fg: #F4F6FA`、`--fg-muted: #94A0B4`、`--fg-subtle: #647084`
- `--accent-red: #F43F5E`、`--accent-blue: #38BDF8`
- `--btn-bg: #232836`、`--btn-bg-hover: #2D3345`、`--btn-fg: #F8FAFC`
- `--pill-bg: #1A1F2B`、`--pill-bg-hover: #232A3A`、`--pill-active-bg: rgba(56, 189, 248, 0.16)`、`--pill-active-fg: #7DD3FC`
- `--track-bg: #1E2330`、`--overlay-card: rgba(8, 11, 18, 0.76)`、`--focus-ring: rgba(56, 189, 248, 0.50)`
- `--shadow: 0 22px 48px -12px rgba(0, 0, 0, 0.68)`

**浅色 (`light`)**：
- `--bg: #EDF0F6`、`--surface: #FFFFFF`、`--well-bg: #F3F6FB`、`--well-border: rgba(15, 23, 42, 0.09)`、`--border: rgba(15, 23, 42, 0.10)`
- `--fg: #0F172A`、`--fg-muted: #475569`、`--fg-subtle: #64748B`
- `--accent-red: #DC2626`、`--accent-blue: #0284C7`
- `--btn-bg: #0F172A`、`--btn-bg-hover: #1E293B`、`--btn-fg: #FFFFFF`
- `--pill-bg: #EEF2F8`、`--pill-bg-hover: #E2E8F2`、`--pill-active-bg: rgba(2, 132, 199, 0.13)`、`--pill-active-fg: #0369A1`
- `--track-bg: #E2E8F0`、`--overlay-card: rgba(255, 255, 255, 0.84)`、`--focus-ring: rgba(2, 132, 199, 0.42)`
- `--shadow: 0 18px 40px -12px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.05)`

## 3. 页面布局与精确几何

- **居中舞台 `.pvr-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 14px; background: var(--bg); overflow-x: clip;`
- **主卡片 `.pvr-card`**：`width: 100%; max-width: 344px; border-radius: 28px; padding: 16px 18px 16px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 11px; user-select: none;`
- **顶栏 `.pvr-head`**（`height: 24px; display: flex; align-items: center; justify-content: space-between;`）：
  - 左：双同心红蓝微环 SVG（`16×16`）+ `Vital Pulse`（`13px`, `600`）+ 阶段胶囊 `.pvr-phase-badge`（`height: 21px; padding: 0 8px; border-radius: 9999px; font-size: 11px; font-weight: 600;`，按进度显示 `Idle` / `Scanning` / `Condensing` / `Complete`）。
  - 右：`.pvr-head-metric`（`12px`, `600`, `tabular-nums`，按进度显示 `Ready` / `N sec` / `99%`）。
- **光学传感器画布视口 `.pvr-stage-box`**（`position: relative; width: 100%; height: 216px; border-radius: 22px; background: var(--well-bg); border: 1px solid var(--well-border); overflow: hidden;`）：
  - HiDPI `<canvas class="pvr-canvas">`（按 `min(2.5, devicePixelRatio)` 缩放）。
  - 左下角倒计时 `.pvr-countdown`（`left: 16px; bottom: 13px; display: flex; align-items: baseline; gap: 4px;`，仅 `0 < p < 0.94` 显示）：大数字 `22px; font-weight: 700;`（`Math.max(1, Math.ceil((1 - p) * 15))`，在 `p = 0.88` 时为 `2`）+ `sec`（`13px`, `600`, `var(--fg-muted)`）。
  - 待机叠层（`p === 0` 显示）：毛玻璃小卡含 `98% · 2m ago` 与 `Start Scan` 按钮。
  - 结果叠层（`p >= 0.94` 显示）：毛玻璃小卡含 `VITAL OXYGENATION`（`10.5px` 大写）、`99%`（`40px`, `700`）、`Steady pulse · 64 bpm` 与 `Measure Again` 按钮。
- **底部控制区 `.pvr-controls`**（`display: flex; flex-direction: column; gap: 8px;`）：
  1. 擦洗行 `.pvr-scrub-row`（`display: flex; align-items: center; gap: 10px;`）：
     - 播放钮 `.pvr-play-btn`（`height: 30px; min-width: 74px; border-radius: 9999px;`，显示三角播放标 + `Play` / `Pause` / `Replay`）。
     - 滑块 `.pvr-scrubber`（`flex: 1; height: 26px; role="slider"`）：`6px` 轨道 `var(--track-bg)` + 红到蓝渐变填充 `linear-gradient(90deg, var(--accent-red), var(--accent-blue))` + `14×14` 圆形滑钮（`background: var(--surface); border: 2px solid var(--accent-blue);`）。
     - 百分比读数 `.pvr-pct`（`width: 34px; text-align: right; font-size: 11.5px; font-weight: 600; tabular-nums;` 如 `88%`）。
  2. 4 枚阶段预设按钮 `.pvr-anchors`（`grid-template-columns: repeat(4, 1fr); gap: 5px;`，每枚高 `24px`, `border-radius: 8px; font-size: 11px; font-weight: 600;`）：`Start`（`0`）、`Flow`（`0.35`）、`Rings`（`0.88`）、`Result`（`1`），当前命中的按钮 `aria-pressed="true"` 高亮 `var(--pill-active-bg)` / `var(--pill-active-fg)` + `rgba(56,189,248,0.24)` 描边。

## 4. 确定性 Canvas 血管涟漪渲染算法（`p ∈ [0, 1]`）

- 绘制 18 条交替动脉红（偶数 `k`）与静脉青蓝（奇数 `k`）的多谐波有机光丝，分两遍绘制（底层宽光晕 `lineWidth: 5.2` + 上层锐核心 `lineWidth: 1.35–2.05`）；深色模式用 `globalCompositeOperation = 'lighter'`、浅色模式用 `'source-over'`。
- 形态插值系数 `morph = smoothstep(0.50, 0.78, p)`、`flowPinch = 1 - smoothstep(0.12, 0.56, p) * 0.48`、`ringShrink = 1 - smoothstep(0.89, 1.0, p) * 0.32`、`rippleAmp = (1 - smoothstep(0.60, 0.86, p)) * 7.2 + 1.45`：
  - `xFlow` 水平贯穿画布，`yFlow` 由三阶正弦波叠加并随 `flowPinch` 向中轴聚拢。
  - `xRing, yRing` 以画布中心 `(cx, cy)` 为圆心，基础半径 `rBase = (25 + (Math.floor(k/2) / 8) * 57) * ringShrink`，叠加轻微 5 瓣/3 瓣有机径向起伏 `radMod`；最终 `(x, y)` 在 `(xFlow, yFlow)` 与 `(xRing, yRing)` 间按 `morph` 线性插值。
  - 在 `p = 0.88` 时 `morph = 1`，呈现清晰的 9 层红蓝交织同心脉冲涟漪环，中心留直径约 `50px` 深色空核。

## 5. 交互与零空转门禁

- 点击 `Play` / `Start Scan` 在 `5.6s` 内从当前进度播放至 `1.0`，抵达 `1.0` 立即停止 `rAF`；支持在画布上滚轮 `wheel` 擦洗进度、拖拽/点击进度条、点击 4 档阶段锚点及键盘 `ArrowLeft`/`ArrowRight`/`Home`/`End`/`Space`。
- 初始静止、`?static=1`、暂停态、播放完成后及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?progress=<0..1>`（默认 `0`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?theme=dark&progress=0.88&static=1`，深色模式。
