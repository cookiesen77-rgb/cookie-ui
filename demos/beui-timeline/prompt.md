# 可拖拽里程碑时间轴（Draggable Milestone Timeline）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Timeline（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/timeline`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--tml-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--tml-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 Inter `400`/`500`/`600`/`700` 与 JetBrains Mono `400`/`500`）并调用 `document.fonts.load` 预热。
- 所有数字、日期、序号、年份标签开启 `font-variant-numeric: tabular-nums;` 时，同一 CSS 规则块内写 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌与浅/深双主题

全部类名统一 `.tml-` 前缀，全部 CSS 自定义属性统一 `--tml-` 前缀，并包含 `[hidden] { display: none !important; }`。采用三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（禁止 `?scheme=`），主脚本监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时同步卡片点色与指针强调色。

- **浅色**：`--tml-bg: #fafafa`，`--tml-fg: #141416`，`--tml-card: #ffffff`，`--tml-card-shadow: 0 1px 2px rgba(20, 20, 22, 0.04), 0 10px 28px -8px rgba(20, 20, 22, 0.09)`，`--tml-muted: #f2f2f4`，`--tml-muted-fg: #5c5c64`，`--tml-border: rgba(20, 20, 22, 0.09)`，`--tml-border-strong: rgba(20, 20, 22, 0.16)`，`--tml-media-border: rgba(20, 20, 22, 0.08)`，`--tml-cable: rgba(20, 20, 22, 0.14)`，`--tml-playhead: rgba(20, 20, 22, 0.62)`，`--tml-year-watermark: rgba(20, 20, 22, 0.055)`，`--tml-gap-tick: rgba(20, 20, 22, 0.24)`，`--tml-gap-tick-mid: rgba(20, 20, 22, 0.48)`，`--tml-ruler-line: rgba(20, 20, 22, 0.09)`，`--tml-ruler-tick: #141416`，`--tml-focus-solid: #141416`
- **深色**：`--tml-bg: #111113`，`--tml-fg: #f4f4f6`，`--tml-card: #19191d`，`--tml-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.34), 0 14px 32px -10px rgba(0, 0, 0, 0.55)`，`--tml-muted: #222227`，`--tml-muted-fg: #9a9aa6`，`--tml-border: rgba(255, 255, 255, 0.09)`，`--tml-border-strong: rgba(255, 255, 255, 0.18)`，`--tml-media-border: rgba(255, 255, 255, 0.1)`，`--tml-cable: rgba(255, 255, 255, 0.14)`，`--tml-playhead: rgba(255, 255, 255, 0.64)`，`--tml-year-watermark: rgba(255, 255, 255, 0.055)`，`--tml-gap-tick: rgba(255, 255, 255, 0.24)`，`--tml-gap-tick-mid: rgba(255, 255, 255, 0.5)`，`--tml-ruler-line: rgba(255, 255, 255, 0.1)`，`--tml-ruler-tick: #f4f4f6`，`--tml-focus-solid: #f4f4f6`
- **活动指针与状态点动态强调色**（随当前里程碑切换 `--tml-needle` 与 `--tml-needle-glow`）：见第 3 节每条里程碑的浅/深强调色。

## 3. 六个原创设计史 / 空间架构里程碑与几何封面 SVG

所有封面为内联 `<svg viewBox="0 0 320 200">` 原创珠宝质感建筑几何图（深色衬底渐变 + 精密发丝线 + 柔和径向光晕），每个 `<defs>` ID 按 `tml-g0-*` 至 `tml-g5-*` 隔离：

1. **Index `0` · `2021` · `Modular Grid`**
   - 日期 `Oct 12 ’21` | 序号 `01 / 06` | 规格 `12-col · 8px rhythm` | 水印 `’21`
   - 强调色：浅 `#2563eb` / 深 `#60a5fa`（光晕 `rgba(37,99,235,0.34)` / `rgba(96,165,250,0.44)`）
   - SVG 封面（钴蓝瑞士网格）：`#0f2040 → #17315e → #0a1428` 渐变底，12 列与基线发丝网，黄金比例嵌套高亮模块矩形（`#60a5fa`/`#93c5fd` 描边）、虚线对角比例弦与十字定位标。
2. **Index `1` · `2022` · `Optical Glass`**
   - 日期 `May 18 ’22` | 序号 `02 / 06` | 规格 `Refraction · 1.48 IOR` | 水印 `’22`
   - 强调色：浅 `#0d9488` / 深 `#2dd4bf`（光晕 `rgba(13,148,136,0.34)` / `rgba(45,212,191,0.44)`）
   - SVG 封面（祖母绿棱镜光学）：`#071e24 → #0c323b → #051318` 渐变底，两枚重叠半透明光学透镜（`r=54`，交叠双凸透镜区域高光提亮）、左上斜射准直光束经焦点色散分叉与内边缘镜面弧光。
3. **Index `2` · `2023` · `Kinetic Springs`**（默认焦点 `?index=2`）
   - 日期 `Sep 04 ’23` | 序号 `03 / 06` | 规格 `Physics · k=360 d=32` | 水印 `’23`
   - 强调色：浅 `#d97706` / 深 `#fbbf24`（光晕 `rgba(217,119,6,0.34)` / `rgba(251,191,36,0.44)`）
   - SVG 封面（黑曜琥珀阻尼振子）：`#1d1108 → #2e190b → #130a04` 渐变底配 `#f59e0b` 中心暖光晕；水平平衡轴与校准短刻度、上下虚线指数包络线、光滑采样阻尼正弦波（`y = 100 - 54·e^(-0.0115·dx)·cos(4.5π·dx/224)`，`#fef3c7 → #fbbf24 → #f59e0b → #fb923c` 双层辉光描边）、波峰波谷高亮节点及右端 `(266, 100)` 三重同心收敛靶环。
4. **Index `3` · `2024` · `Spatial Canvas`**
   - 日期 `Feb 21 ’24` | 序号 `04 / 06` | 规格 `Depth · 3 Z-planes` | 水印 `’24`
   - 强调色：浅 `#4f46e5` / 深 `#818cf8`（光晕 `rgba(79,70,229,0.34)` / `rgba(129,140,248,0.46)`）
   - SVG 封面（深靛等轴空间层）：`#110e2b → #1e1848 → #0b081d` 渐变底，沿 `x=160` 竖直 Z 轴悬浮三层等轴菱形玻璃平面，虚线垂直对齐投影线与顶层高亮视口内框及四角锚点。
5. **Index `4` · `2025` · `Adaptive Color`**
   - 日期 `Jul 11 ’25` | 序号 `05 / 06` | 规格 `Gamut · OKLCH L*C*h` | 水印 `’25`
   - 强调色：浅 `#db2777` / 深 `#f472b6`（光晕 `rgba(219,39,119,0.34)` / `rgba(244,114,182,0.44)`）
   - SVG 封面（深梅色域轮盘）：`#1e0c1a → #30142a → #130710` 渐变底，三重极坐标同心圆，三枚半透明感知色域圆盘（玫粉 `#f472b6`、暖杏 `#fb923c`、天青 `#38bdf8`）配白色细框色域三角与取样锚点。
6. **Index `5` · `2026` · `Tactile Synth`**
   - 日期 `Nov 03 ’26` | 序号 `06 / 06` | 规格 `Haptics · 120 Hz pulse` | 水印 `’26`
   - 强调色：浅 `#059669` / 深 `#34d399`（光晕 `rgba(5,150,105,0.34)` / `rgba(52,211,153,0.44)`）
   - SVG 封面（石墨松绿触觉共鸣器）：`#071a14 → #0e2f24 → #05110d` 渐变底，四重同心声学涟漪环、四向基准刻度与贯穿中央换能器核心的锐利触觉脉冲波形。

## 4. 布局架构与精确几何公式

- **外层舞台 `.tml-page`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px 0; overflow-x: clip;`
- **总容器 `.tml-shell`**：`width: 100%; max-width: 1080px; display: flex; flex-direction: column; align-items: center; gap: 10px;`
- **顶部/中央雕塑舞台 `.tml-stage`**：
  - `width: 100%; height: clamp(336px, 68vh, 412px); overflow: hidden; clip-path: inset(0);` 配左右 `6%` 边缘渐隐遮罩（`mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)`）。
  - **响应式几何**：
    - `cardWidth = Math.min(318, stageWidth * (stageWidth < 640 ? 0.62 : 0.36))`
    - `SIDE_SCALE = 0.74`，`SIDE_DIM = 0.44`
    - `gap = clamp(cardWidth * 0.18, 34, 60)`
    - `step = cardWidth * SIDE_SCALE + gap`，`near = (cardWidth * (1 + SIDE_SCALE)) / 2 + gap`
    - 卡片水平位置 `cardX(o)`：`sign(o) * (|o| <= 1 ? |o| * near : near + (|o| - 1) * step)`（保持焦点卡与相邻卡、以及外侧缩略卡之间的间隙完全等宽）。
    - 卡片缩放 `cardScale(o) = 1 - (1 - SIDE_SCALE) * Math.min(|o|, 1)`；堆叠层级 `zIndex = 100 - Math.round(|o| * 10)`；实色遮罩幕 `.tml-card-veil`（底色 `--tml-bg`）透明度 `SIDE_DIM * Math.min(|o|, 1)`，避免背后拉线透出。
  - **层次顺序**（自底向上）：
    1. **视差年份水印 `.tml-years-layer`**：字号 `Math.round(stageHeight * 0.19)`，顶距 `yearFontSize * 0.20`，水平位移 `(i - s) * step * 0.72`（`YEAR_PARALLAX = 0.72`）。
    2. **扇形拉线 `<svg class="tml-cables-svg">`**：自顶部中心 `(halfWidth, 0)` 与底部中心 `(halfWidth, stageHeight)` 分别连向中心卡及其左右两张邻居卡的近角（`CABLE_REACH = 0.8`，距中心 `≤ 1` 满不透明度、`1.6` 处淡出为 `0`），上下 `6%` 渐隐。
    3. **中央垂直基准发丝线 `.tml-playhead`**：`left: 50%; width: 1px;`，上下 `7%` 渐隐。
    4. **卡间刻度组 `.tml-gaps-layer`**：每对相邻卡片中点放 `5` 根竖线（跨度 `0.7 * gap`，中央一根高 `0.20 * cardWidth` 且加深，其余 `0.13 * cardWidth`）。
    5. **里程碑卡片列表 `.tml-list`**：外圆角 `22px`、内媒体框 `padding: 0 8px` + `aspect-ratio: 16 / 10` + 同心圆角 `14px`；顶区显示单行等宽日期与 `0X / 06` 序号 + `15px/600` 标题；底栏显示 `6px` 强调圆点 + 规格短文 + 等宽年份；整卡覆盖透明语义 `<button class="tml-card-btn">` 实现 roving `tabIndex` 与 `:focus-visible`。
- **底部精密水平日期标尺 `.tml-ruler-wrap` / `.tml-ruler`**：
  - 最大宽度 `680px`，高 `78px`，水平边缘 `10%` 渐隐，内部横向基线位于 `top: 40px`。
  - 刻度间距 `rulerStep = clamp(rulerWidth / 6.6, 68, 102)`；每两个里程碑之间细分 `SUB_TICKS = 10` 格，并在两端各延伸 `8` 根收尾细刻度（总计 `67` 根）。
  - 标尺轨道 `.tml-ruler-track` 随 `translate3d(-s * rulerStep, 0, 0)` 同步滑动，与舞台中轴严格对齐。
  - **高斯高度曲线**：每根刻度按距当前 `scroll` 的距离 `d = u - s` 计算权重 `g = Math.exp(-(d * d) / (2 * 0.42²))`，驱动 `scaleY` 与不透明度平滑拱起（主刻度峰值 `28px` / `width: 1.5px`，半刻度 `18px`，细刻度 `13px`）；位于中轴指针正下方（`|d| < 0.045`）的刻度按 `min(1, |d| / 0.045)` 柔和让位，避免黑线透出彩色活动指针。
  - **发光活动指针 `.tml-needle-wrap`**：固定于正中 `left: 50%`，由径向柔光晕 `.tml-needle-halo`、`5px` 顶部圆珠 `.tml-needle-cap` 与 `2px × 28px` 圆角指针干 `.tml-needle-stem` 组成，采用当前里程碑强调色。
  - **等宽年份按钮 `.tml-ruler-year`**：位于基线下方 `top: 46px`，`JetBrains Mono 11px`，支持悬停、点击跳转与方向键导航。

## 5. 物理弹簧、惯性甩动、边缘橡皮筋与无障碍

- **物理弹簧 `SPRING_LAYOUT`**：`stiffness = 360, damping = 32, mass = 0.6`，以 `4ms` 固定子步长积分，收敛阈值 `|target - pos| < 0.0005 && |vel| < 0.002` 后立即停止 `rAF`。
- **指针拖拽（舞台与标尺双向共享）**：移动超过 `DRAG_THRESHOLD = 4px` 才捕获指针进入拖拽（轻点直接触发卡片或刻度跳转）；两端超出 `[0, 5]` 时应用 `RUBBER_BAND = 0.3` 橡皮筋阻尼；松手按瞬时速度 `velEvents` 结合 `FLICK_MOMENTUM = 0.3`（上限 `MAX_FLICK_EVENTS = 4`）预测落点并无缝携带初速度交接给 `SPRING_LAYOUT`。
- **滚轮 / 触控板**：非被动 `wheel` 监听水平滚动（或 `Shift + 滚轮`），带橡皮筋限位，停止 `140ms` 后自动弹簧归位。
- **键盘导航**：在卡片或年份按钮上支持 `ArrowLeft`、`ArrowRight`、`Home`、`End` 切换焦点与里程碑，配 `aria-live="polite"` 播报。
- **零空转与降级**：首帧与 `ResizeObserver` 均为同步绘制；静止、收敛后、`?static=1`、`prefers-reduced-motion: reduce` 或收到 `cui:pause` 时严格 **`0` 空转 `rAF`**。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?index=0..5`（默认 `2`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&index=2`，浅色模式。
