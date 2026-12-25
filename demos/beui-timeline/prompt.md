# 可拖拽展品时间轴（Exhibition Archive Timeline）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Timeline（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/timeline`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--btl-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--btl-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 Inter `400`/`500`/`600`/`700` 与 JetBrains Mono `400`/`500`）并调用 `document.fonts.load` 预热。
- 所有数字、日期、序号、年份标签开启 `font-variant-numeric: tabular-nums;` 时，同一 CSS 规则块内写 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌与浅/深双主题

全部类名统一 `.btl-` 前缀，全部 CSS 自定义属性统一 `--btl-` 前缀，并包含 `[hidden] { display: none !important; }`。采用三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本仅读取 `?theme=light|dark` 与 `?static=1`。

- **浅色**：`--btl-bg: #fafafa`，`--btl-fg: #141416`，`--btl-card: #ffffff`，`--btl-card-shadow: 0 1px 2px rgba(20, 20, 22, 0.04), 0 12px 30px -10px rgba(20, 20, 22, 0.09)`，`--btl-muted: #f1f1f3`，`--btl-muted-fg: #5c5c64`，`--btl-border: rgba(20, 20, 22, 0.09)`，`--btl-border-strong: rgba(20, 20, 22, 0.16)`，`--btl-media-bg: #eeede9`，`--btl-media-border: rgba(20, 20, 22, 0.07)`，`--btl-cable: rgba(20, 20, 22, 0.13)`，`--btl-playhead: rgba(20, 20, 22, 0.56)`，`--btl-year-watermark: rgba(20, 20, 22, 0.055)`，`--btl-gap-tick: rgba(20, 20, 22, 0.22)`，`--btl-gap-tick-mid: rgba(20, 20, 22, 0.46)`，`--btl-ruler-line: rgba(20, 20, 22, 0.09)`，`--btl-ruler-tick: #141416`，`--btl-needle: #141416`，`--btl-focus-solid: #141416`
- **深色**：`--btl-bg: #111113`，`--btl-fg: #f4f4f6`，`--btl-card: #19191d`，`--btl-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.34), 0 16px 36px -12px rgba(0, 0, 0, 0.58)`，`--btl-muted: #222227`，`--btl-muted-fg: #9a9aa6`，`--btl-border: rgba(255, 255, 255, 0.09)`，`--btl-border-strong: rgba(255, 255, 255, 0.18)`，`--btl-media-bg: #1e1e22`，`--btl-media-border: rgba(255, 255, 255, 0.09)`，`--btl-cable: rgba(255, 255, 255, 0.13)`，`--btl-playhead: rgba(255, 255, 255, 0.6)`，`--btl-year-watermark: rgba(255, 255, 255, 0.055)`，`--btl-gap-tick: rgba(255, 255, 255, 0.24)`，`--btl-gap-tick-mid: rgba(255, 255, 255, 0.5)`，`--btl-ruler-line: rgba(255, 255, 255, 0.1)`，`--btl-ruler-tick: #f4f4f6`，`--btl-needle: #f4f4f6`，`--btl-focus-solid: #f4f4f6`

## 3. 四幅展馆静物摄影图版（2022–2025）

所有卡片直接渲染本地实拍质感 WebP 摄影作品（`assets/event-1.webp` 至 `assets/event-4.webp`，`aspect-ratio: 4 / 3`、`object-fit: cover`、`border-radius: 10px`，无任何发光叠加层、彩色圆点或参数读数），配克制的画册图版标注与完整 `alt` 描述：

1. **Index `0` · `2022` · `Refraction Study`**
   - 日期 `May 18 ’22` | 序号 `01 / 04` | 图注 `Prism & silk · Plate I` | 年份 `2022` | 水印 `’22`
   - 素材：`assets/event-1.webp`（洞石上的复古光学三棱镜将日光折射为彩色丝线）
2. **Index `1` · `2023` · `Suspended Tension`**（默认焦点 `?index=1`）
   - 日期 `Sep 04 ’23` | 序号 `02 / 04` | 图注 `Brass coil · Plate II` | 年份 `2023` | 水印 `’23`
   - 素材：`assets/event-2.webp`（悬浮于透明方形水体块内的哑光黄铜发条）
3. **Index `2` · `2024` · `Three Lenses`**
   - 日期 `Feb 21 ’24` | 序号 `03 / 04` | 图注 `Frosted glass · Plate III` | 年份 `2024` | 水印 `’24`
   - 素材：`assets/event-3.webp`（悬浮于暖灰石灰岩台面上方的三片磨砂光学透镜与折射焦散）
4. **Index `3` · `2025` · `Still Frequency`**
   - 日期 `Nov 12 ’25` | 序号 `04 / 04` | 图注 `Porcelain & stone · Plate IV` | 年份 `2025` | 水印 `’25`
   - 素材：`assets/event-4.webp`（竖直立于黑色鹅卵石上的哑光白瓷音叉）

## 4. 布局架构与精确几何公式

- **外层舞台 `.btl-page`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px 0; overflow-x: clip;`
- **总容器 `.btl-shell`**：`width: 100%; max-width: 1200px; display: flex; flex-direction: column; align-items: center; gap: 16px;`
- **画廊舞台 `.btl-stage`**：
  - `width: 100%; height: clamp(400px, 64vh, 520px);`（移动端 `<640px` 收紧至 `clamp(340px, 50vh, 410px)`），`overflow: hidden; clip-path: inset(0);` 配左右 `5%` 边缘渐隐遮罩。
  - **响应式几何**：
    - `maxByHeight = Math.max(220, (stageHeight - 178) * (4 / 3) + 16)`
    - `cardWidth = Math.min(380, maxByHeight, stageWidth * (stageWidth < 640 ? 0.68 : 0.34))`
    - `SIDE_SCALE = 0.72`，`SIDE_DIM = 0.44`
    - `gap = clamp(cardWidth * 0.16, 30, 60)`
    - `step = cardWidth * SIDE_SCALE + gap`，`near = (cardWidth * (1 + SIDE_SCALE)) / 2 + gap`
    - 卡片水平位置 `cardX(o)`：`sign(o) * (|o| <= 1 ? |o| * near : near + (|o| - 1) * step)`；卡片缩放 `cardScale(o) = 1 - (1 - SIDE_SCALE) * Math.min(|o|, 1)`；堆叠层级 `zIndex = 100 - Math.round(|o| * 10)`；实色遮幕 `.btl-card-veil` 透明度 `SIDE_DIM * Math.min(|o|, 1)`。
  - **层次顺序**（自底向上）：
    1. **视差年份水印 `.btl-years-layer`**：字号 `Math.round(stageHeight * 0.21)`，顶距 `yearFontSize * 0.14`，水平位移 `(i - s) * step * 0.72`（`YEAR_PARALLAX = 0.72`）。
    2. **扇形拉线 `<svg class="btl-cables-svg">`**：自顶部中心 `(halfWidth, 0)` 与底部中心 `(halfWidth, stageHeight)` 连向中心卡及左右相邻卡（`CABLE_REACH = 0.8`），上下 `6%` 渐隐。
    3. **中央垂直基准发丝线 `.btl-playhead`**：`left: 50%; width: 1px;`，上下 `7%` 渐隐。
    4. **卡间刻度组 `.btl-gaps-layer`**：每对相邻卡片中点放 `5` 根竖线（跨度 `0.7 * gap`，中央一根高 `0.19 * cardWidth` 且加深，其余 `0.12 * cardWidth`）。
    5. **展品图版卡片 `.btl-list`**：外圆角 `18px`，内媒体框 `padding: 0 8px` + `aspect-ratio: 4 / 3` + 同心圆角 `10px`（`10 + 8 = 18`）；顶区为单行等宽日期、`0X / 04` 序号与 `16px/600` 标题；底栏为克制的图版说明与等宽年份（无状态圆点）；整卡覆盖透明语义 `<button class="btl-card-btn">` 实现 roving `tabIndex` 与 `:focus-visible`。
- **底部精密水平日期标尺 `.btl-ruler-wrap` / `.btl-ruler`**：
  - 最大宽度 `720px`，高 `80px`，水平边缘 `10%` 渐隐，横向基线位于 `top: 40px`。
  - 刻度间距 `rulerStep = clamp(rulerWidth / (stageWidth < 640 ? 4.4 : 5.4), 76, 126)`；相邻年份细分 `SUB_TICKS = 10` 格，两端各延伸 `12` 根细刻度（总计 `55` 根）。
  - **高斯高度曲线**：每根刻度按 `g = Math.exp(-(d * d) / (2 * 0.42²))` 驱动 `scaleY` 与不透明度柔和拱起；正中固定 `2px` 精密垂直指针 `.btl-needle-wrap`（实色无光晕）。
  - **等宽年份按钮 `.btl-ruler-year`**：位于基线下方 `top: 47px`，`JetBrains Mono 11px`，支持悬停、点击跳转与方向键导航。

## 5. 物理弹簧、惯性甩动、边缘橡皮筋与无障碍

- **物理弹簧 `SPRING_LAYOUT`**：`stiffness = 360, damping = 32, mass = 0.6`，以 `4ms` 固定子步长积分，收敛阈值 `|target - pos| < 0.0005 && |vel| < 0.002` 后立即停止 `rAF`。
- **指针拖拽（舞台与标尺双向共享）**：移动超过 `DRAG_THRESHOLD = 4px` 进入拖拽；超出 `[0, 3]` 应用 `RUBBER_BAND = 0.3` 橡皮筋阻尼；松手结合瞬时速度与 `FLICK_MOMENTUM = 0.3` 预测落点并无缝携带初速度交接给弹簧。
- **滚轮 / 触控板**：非被动 `wheel` 监听水平滚动（或 `Shift + 滚轮`），停止 `140ms` 后自动弹簧归位。
- **键盘导航**：支持 `ArrowLeft`、`ArrowRight`、`Home`、`End` 切换焦点与展品，配 `aria-live="polite"` 播报。
- **零空转与降级**：首帧与 `ResizeObserver` 均为同步绘制；静止、收敛后、`?static=1`、`prefers-reduced-motion: reduce` 或收到 `cui:pause` 时严格 **`0` 空转 `rAF`**。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?index=0..3`（默认 `1`）。
- **封面验证参数**：视口 `1280×800`，URL `?index=1&static=1`，浅色模式（居中展示 `Suspended Tension`，左侧为 `Refraction Study`，右侧为 `Three Lenses`）。
