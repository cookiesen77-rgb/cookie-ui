# 径向圆弧选择器（Radial Arc Picker）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Arc Picker（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@300;400;500`（`300` 轻字重用于 24px 圆弧选项与方括号）
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
- 初始化时调用 `document.fonts.load` 预热 `300`、`400`、`500` 三个字重。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 与 `html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本解析 `?theme=light|dark`）。全部样式类名统一使用 `.arp-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--primary: #171717`，`--card: #f7f7f7`
- `--muted: #efefef`，`--secondary-bg: #efefef`，`--muted-hover: rgba(23, 23, 23, 0.06)`
- `--muted-fg: #737373`，`--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--primary: #f5f5f5`，`--card: #1c1c1c`
- `--muted: #262626`，`--secondary-bg: #262626`，`--muted-hover: rgba(255, 255, 255, 0.08)`
- `--muted-fg: #8c8c8c`，`--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.14)`，`--focus-ring: #f5f5f5`

## 3. 中性选项集与默认状态

22 个中性时段选项（默认选中下标 `10`：`golden-hour` / `Golden hour`）：
1. `first-light` — `First light`
2. `dawn` — `Dawn`
3. `daybreak` — `Daybreak`
4. `sunrise` — `Sunrise`
5. `early-morning` — `Early morning`
6. `morning` — `Morning`
7. `late-morning` — `Late morning`
8. `midday` — `Midday`
9. `noon` — `Noon`
10. `afternoon` — `Afternoon`
11. `golden-hour` — `Golden hour`（默认）
12. `sunset` — `Sunset`
13. `blue-hour` — `Blue hour`
14. `dusk` — `Dusk`
15. `twilight` — `Twilight`
16. `evening` — `Evening`
17. `nightfall` — `Nightfall`
18. `night` — `Night`
19. `late-night` — `Late night`
20. `midnight` — `Midnight`
21. `deep-night` — `Deep night`
22. `starlight` — `Starlight`

4 个弯曲方向：`top`、`bottom`、`left`、`right`（默认 `right`）。

## 4. 页面布局与精确径向圆弧几何

- **居中舞台 `.arp-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px 16px; background: var(--bg); color: var(--fg);`
- **主容器 `.arp-shell`**：`width: 100%; max-width: 576px; min-width: 0; display: flex; flex-direction: column; align-items: stretch; gap: 28px; padding: 8px 0;`
- **顶部弯曲方向切换栏 `.arp-sides`**（`<fieldset>` + `.arp-sr-only` `<legend>Curve side</legend>`）：
  - `border: 0; margin: 0; padding: 0 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px;`
  - 4 枚按钮 `.arp-side-btn`（`Top`、`Bottom`、`Left`、`Right`，CSS `text-transform: capitalize`）：`height: 32px; padding: 0 12px; border: 0; border-radius: 8px; background: transparent; color: var(--muted-fg); font-size: 13px; line-height: 18px; font-weight: 500; cursor: pointer;`
  - 激活态（`aria-pressed="true"`）：`background: var(--secondary-bg); color: var(--fg);`；细指针悬停 `background: var(--muted-hover); color: var(--fg);`；按下 `scale(0.96)`。
- **圆弧视口包装 `.arp-viewport`**：`display: flex; align-items: center; justify-content: center; min-height: 432px; width: 100%; min-width: 0;`（横向与纵向模式间保持稳定高度）。
- **选择器本体 `.arp-picker`**（`role="radiogroup"`，`aria-label="Time of day"`，`aria-orientation="vertical|horizontal"`）：
  - `position: relative; width: 100%; min-width: 0; overflow: hidden; user-select: none; cursor: grab;`（拖拽中 `cursor: grabbing`）。
  - 边缘渐隐遮罩：`mask-image: linear-gradient(to bottom|right, transparent, black 12%, black 88%, transparent)`（同步写 `-webkit-mask-image`）；`touch-action` 纵向 `pan-x pinch-zoom`、横向 `pan-y pinch-zoom`。
- **精确圆弧参数与自适应度量**（`BASE_RADIUS = 260`，`ITEM_HEIGHT = 48`，`VISIBLE_COUNT = 9`，`BRACKET_SPACE = 24`，`BRACKET_GAP = 4`，`BRACKET_EXPANSION = 6`）：
  - 用 `ResizeObserver`（及 `document.fonts.ready` 后）测量未变换的容器宽度 `rootWidth = pickerEl.clientWidth` 与最长选项按钮宽度 `maxLabelWidth = Math.max(...buttons.map(b => b.offsetWidth))`。
  - `horizontal = (side === 'top' || side === 'bottom')`
  - `spacing = horizontal ? Math.max(48, maxLabelWidth + 48) : 48`
  - `verticalInset = Math.max(24, Math.min(rootWidth * 0.42, rootWidth - maxLabelWidth - 24))`
  - `verticalAnchorPx = side === 'left' ? rootWidth - verticalInset : verticalInset`
  - `curveRadius = horizontal ? Math.max(260, spacing * 2) : 260`
  - `shownCount = horizontal ? Math.min(9, Math.max(1, (rootWidth || 9 * spacing) / spacing)) : 9`
  - 容器高度：纵向 `9 * 48 = 432px`；横向 `Math.ceil(Math.max(96, curveRadius * (1 - Math.cos(Math.min(1.35, (shownCount * spacing) / (2 * curveRadius)))) + 48 + 24))`。
- **选项按钮 `.arp-option`**（`role="radio"`、`aria-checked`、漫游 `tabIndex`）：
  - `position: absolute; border: 0; border-radius: 999px; background: transparent; padding: 4px 12px; font-family: var(--font-sans); font-size: 24px; line-height: 32px; font-weight: 300; letter-spacing: -0.01em; white-space: nowrap; color: var(--muted-fg); cursor: pointer;`
  - 选中态 `color: var(--primary)`；`:focus-visible` 呈现 `box-shadow: 0 0 0 2px var(--focus-ring)`。
  - `max-width`：横向 `calc(100% - 64px)`、纵向 `calc(100% - 48px)`；内部 `.arp-label` 溢出省略。
  - 定位原点：`top` 横向为 `side === 'top' ? '36px' : 'calc(100% - 36px)'`、纵向为 `'50%'`；`left` 横向为 `'50%'`、纵向为 `verticalAnchorPx + 'px'`；`transform-origin` 横向 `center`、`left` 为 `right center`、`right` 为 `left center`。
  - 每帧沿弧公式（相对连续浮标位置 `pos`）：
    - `angle = clamp(((index - pos) * spacing) / curveRadius, -1.5, 1.5)`
    - `bend = curveRadius * (1 - Math.cos(angle))`
    - `along = curveRadius * Math.sin(angle)`
    - `x = horizontal ? along : side === 'left' ? bend : -bend`
    - `y = horizontal ? (side === 'top' ? bend : -bend) : along`
    - `rotDeg = ((side === 'left' || side === 'bottom' ? -angle : angle) * 180) / Math.PI`
    - `anchorX = horizontal ? '-50%' : side === 'left' ? '-100%' : '0%'`
    - `transform = translate3d(x, y, 0) translate(anchorX, -50%) rotate(rotDeg)`
    - `opacity = clamp((shownCount / 2 + 0.5 - Math.abs(index - pos)) / 1.5, 0, 1)`
    - `pointerEvents = Math.abs(index - pos) < shownCount / 2 ? 'auto' : 'none'`
- **动态方括号选框 `.arp-frame`**：
  - 与选项共享同一 `top` / `left` 锚点，`width: 0; height: 0; pointer-events: none; font-size: 24px; line-height: 32px; font-weight: 300; color: var(--primary);`。
  - 左右两枚括号 `.arp-bracket`：`[`（`right: 0`）与 `]`（`left: 0`），`opacity: 0.85`。
  - 驱动公式（由弹簧 `frameWidth` 与 `expansion` 实时计算）：
    - `leadExtent = horizontal ? frameWidth / 2 : side === 'left' ? frameWidth : 0`
    - `trailExtent = horizontal ? frameWidth / 2 : side === 'right' ? frameWidth : 0`
    - `gap = 4 + clamp(expansion, 0, 1) * 6`
    - `scaleY = 1 - clamp(expansion, 0, 1) * 0.08`
    - 左括号 `[`：`translate3d(${-leadExtent - gap}px, -50%, 0) scaleY(${scaleY})`
    - 右括号 `]`：`translate3d(${trailExtent + gap}px, -50%, 0) scaleY(${scaleY})`
- **底部提示 `.arp-hint`**：`margin: 0; padding: 0 24px; text-align: center; font-size: 12px; line-height: 16px; color: var(--muted-fg);`，纵向为 `Drag vertically, scroll or use the arrow keys.`，横向为 `Drag horizontally, scroll or use the arrow keys.`。

## 5. 物理弹簧、拖拽惯性与无障碍

统一 4 子步 `requestAnimationFrame` 弹簧引擎：
1. **定位与括号宽度弹簧（`SPRING_LAYOUT`）**：`stiffness = 360, damping = 32, mass = 0.6`。点击选项或松手后将 `position` 弹至目标槽位；指针切换选中项时 `frameWidth` 保留速度平滑伸缩至新选项的 `offsetWidth`（首次挂载、键盘步进、切方向或减少动态时立即跳定）。
2. **括号呼吸展开弹簧（`SPRING_GLIDE`）**：`stiffness = 700, damping = 50, mass = 0.5`。拖拽与滚轮期间 `expansion` 设为 `1`（括号向外张开 `6px` 且 `scaleY` 压至 `0.92`），松手落位后回弹至 `0`。
3. **指针拖拽与动量滑行**：超 `6px` 阈值进入拖拽并捕获指针、抑制尾随 `click`，用指数平滑跟踪速度 `v = v * 0.35 + ((lastCoord - coord) / spacing / elapsed) * 1000 * 0.65`，松手后按 `COAST_SECONDS = 0.18` 预测落点并吸附至最近项；跨越每个档位实时更新选中态。
4. **滚轮滚动（`passive: false`）**：直接跟随滚轮增量，到两端时放行事件归还页面滚动；停止 `120ms`（`WHEEL_SETTLE_MS`）后由 `SPRING_LAYOUT` 吸附至最近槽位。
5. **键盘与减少动态**：`ArrowUp/Down/Left/Right`（`Shift` ±5）、`PageUp/PageDown`（±5）、`Home`/`End` 即时切换并保持焦点在当前选中单选钮；`prefers-reduced-motion: reduce` 关闭动量、括号呼吸与弹簧，滚轮按步长离散切项。

## 6. URL 截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?side=top|bottom|left|right`：初始弯曲方向（默认 `right`）。
- `?value=<optionValue>`：初始选中项（默认 `golden-hour`）。
- `?static=1`：跳过弹簧立即落定终态。
- `?expand=1`：静态预览括号展开态（`expansion = 1`）。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?static=1&side=right&value=golden-hour`，浅色模式。
