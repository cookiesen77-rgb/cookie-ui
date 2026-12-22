# 100% 归一化构成堆叠图（Composition Chart）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Composition Chart（MIT License，Copyright (c) 2026 Saurabh Chauhan，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁止 `* Variable` 及禁用系统字体）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 4 个字重，并在页面内提供隐藏字体预热节点确保全部 4 个字重加载。`font-variant-numeric: tabular-nums` 仅应用于 `var(--font-mono)` 元素。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本**仅解析 `?theme=light|dark`**，并监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 事件）。全部样式类统一使用 `.cmp-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--seg-thumb: #2a2a2a`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.35)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 中性示例数据集与精确算法

- 36 期 UTC 日期（`Aug 1` .. `Sep 5`）：
  ```js
  const periods = Array.from({ length: 36 }, (_, index) =>
    new Date(Date.UTC(2026, 7, index + 1)).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    })
  );
  ```
- 6 条中性获客渠道序列（严格保持顺序、ID 与色值）：
  1. `{ id: "organic",  name: "Organic search", color: "#2563eb", base: 46, trend: -0.45 }`
  2. `{ id: "direct",   name: "Direct",         color: "#38bdf8", base: 24, trend:  0.12 }`
  3. `{ id: "referral", name: "Referrals",      color: "#0d9488", base: 10, trend:  0.32 }`
  4. `{ id: "social",   name: "Social",         color: "#fbbf24", base: 12, trend:  0.06 }`
  5. `{ id: "email",    name: "Email",          color: "#f472b6", base:  5, trend:  0.09 }`
  6. `{ id: "other",    name: "Other",          color: "#a1a1aa", base:  3, trend:  0.02 }`
- 逐日值公式（`i = 0..5`, `day = 0..35`）：
  `Math.round((base + day * trend + Math.sin(day * 1.7 + i * 2) * Math.min(base / 3, 5)) * 120)`
- 可选缺失期参数 `?gap=<0..35>` 将该期 `organic` 设为 `null`，对应列 `valid = false` 并留空档。
- 归一化构成算法 `buildComposition`：仅当全部序列该期值为有限非负数且总和 > 0 时 `valid = true`（缩放求和防溢出）；按序列顺序自下而上累加 `offset`，`share = (value / total) * 100`。
- 多边形面积算法 `compositionArea`：将连续 `valid` 期编为独立闭合多边形（遇缺失期断开不插值）；上边 `x = ((ci + 0.5) / 36) * 100, y = 100 - offset - share`，下边倒序 `y = 100 - offset`；孤立单期画列宽矩形 `left = (ci / 36) * 100` 到 `right = ((ci + 1) / 36) * 100`。
- 格式化：访问量 `${new Intl.NumberFormat('en-US').format(Math.round(val))} visits`，占比 `${share.toFixed(1)}%`。

## 4. 页面布局与精确几何

- **居中舞台 `.cmp-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 479px)` 内边距收至 `24px 12px`）。
- **主容器 `.cmp-shell`**（`<section aria-label="Illustrative acquisition channel shares">`）：
  - `width: 100%; max-width: 768px; min-width: 0; display: flex; flex-direction: column; gap: 20px;`
- **顶部栏 `.cmp-header`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;`
  - 左侧：`<h1 class="cmp-title">Acquisition mix</h1>`（`margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--fg);`）、`<p class="cmp-subtitle">Normalized 100% channel share across 36 days.</p>`（`margin: 4px 0 0; font-size: 12px; line-height: 16px; font-weight: 400; color: var(--muted-fg);`）。
  - 右侧分段切换器 `.cmp-seg`（`role="tablist"`, `aria-label="Chart view"`）：
    - `position: relative; display: inline-grid; grid-template-columns: repeat(2, 1fr); padding: 3px; border-radius: 9999px; background: var(--muted); border: 1px solid var(--border);`
    - 滑块 `.cmp-seg-thumb`：`position: absolute; top: 3px; bottom: 3px; left: 0; border-radius: 9999px; background: var(--seg-thumb); box-shadow: var(--seg-shadow); pointer-events: none;`，由 `SPRING_LAYOUT` 驱动 `translateX(activeTab.offsetLeft)` 与 `width(activeTab.offsetWidth)`。
    - 两枚选项 `<button role="tab" class="cmp-seg-btn">`：`Bars` 与 `Area`，`height: 28px; min-width: 64px; padding: 0 12px; border: 0; background: transparent; border-radius: 9999px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`，选中态 `color: var(--fg);`。
- **绘图区块 `.cmp-plot-wrap`**：`display: flex; flex-direction: column; gap: 12px; min-width: 0;`
  - **顶行 `.cmp-meta-top`**：`display: flex; justify-content: space-between; align-items: center; font-size: 11px; line-height: 16px; color: var(--muted-fg);`，左侧显示当前期（如 `Aug 22`，缺数显示 `Aug 22 · No data`），右侧显示 `100%`（`font-family: var(--font-mono); font-variant-numeric: tabular-nums;`）。
  - **绘图盒 `.cmp-plot-box`**：`position: relative; width: 100%; height: 320px; border-radius: 4px;`（`@media (max-width: 639px)` 高度 `256px`；内部滑块 `:focus-visible` 时显示 `outline: 2px solid var(--focus-ring); outline-offset: 4px;`）。
    - SVG：`viewBox="0 0 100 100"`, `preserveAspectRatio="none"`, `width: 100%; height: 100%; display: block; overflow: visible;`
    - 5 条水平网格线：`y = 0, 25, 50, 75, 100`，`x1="0" x2="100"`，`stroke: var(--border)`，`stroke-width="1"`，`vector-effect="non-scaling-stroke"`。
    - **柱状图层（`view === "bar"`）**：每有效列 `ci = 0..35`、每段 `seg` 绘制 `<rect x="(ci / 36) * 100 + 10 / 36" y="0" width="80 / 36" height="1" fill=seg.color transform="translate(0, 100 - offset - share) scale(1, share)">`，默认 `opacity: 0.9`，非高亮序列降透至 `opacity: 0.18`（`180ms`）。
    - **面积图层（`view === "area"`）**：6 条 `<path d=compositionArea(columns, r) fill=row.color>`，默认 `opacity: 0.9`，非高亮降透至 `opacity: 0.18`。
    - **垂直虚线准线**：`<line x1="0" x2="0" y1="0" y2="100" stroke="var(--fg)" stroke-opacity="0.7" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke">`，通过 `transform="translate(x, 0)"` 平移至 `((index + 0.5) / 36) * 100`。
    - **叠加范围滑块 `.cmp-range`**：`<input type="range" aria-label="Inspect period" min="0" max="35" step="1">` 铺满 `.cmp-plot-box`（`position: absolute; inset: 0; opacity: 0; cursor: crosshair;`）。
  - **底行 `.cmp-meta-bottom`**：`display: flex; justify-content: space-between; gap: 16px; font-size: 11px; line-height: 16px; color: var(--muted-fg);` 显示 `Aug 1` 与 `Sep 5`。
- **悬浮信息卡 `.cmp-tooltip`**（`role="tooltip"`, `position: fixed; top: 0; left: 0; z-index: 40; pointer-events: none;`）：
  - `width: 288px; max-width: calc(100vw - 16px); border-radius: 12px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 10px 12px; box-shadow: var(--tooltip-shadow);`
  - 精确锚定位置：水平以准线屏幕横坐标 `anchorX = boxRect.left + ((index + 0.5) / 36) * boxRect.width` 居中（`left = Math.max(8, Math.min(vw - tipRect.width - 8, anchorX - tipRect.width / 2))`）；垂直置于绘图盒顶上方 `8px`（`top = boxRect.top - 8 - tipRect.height`；若 `< 8px` 则翻至绘图盒下方 `boxRect.bottom + 8`，仍不足则置于准线旁），以 `translate3d(Math.round(left)px, Math.round(top)px, 0)` 定位。
  - 内容结构：
    - 标题 `.cmp-tip-title`：`column.id`（`display: block; margin-bottom: 8px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--fg);`）。
    - 有效数据时 `.cmp-tip-rows`（`display: grid; gap: 8px;`）包含 6 行 `.cmp-tip-row`（`display: flex; align-items: center; gap: 8px; font-size: 11px; line-height: 15px;`）：
      1. `6×6px` 圆形色点 `.cmp-tip-dot`
      2. 渠道名 `.cmp-tip-name`（`flex: 1; min-width: 0; truncate; font-weight: 400; color: var(--fg);`）
      3. 访问量 `.cmp-tip-visits`（`max-width: 112px; font-family: var(--font-mono); font-weight: 400; font-variant-numeric: tabular-nums; color: var(--muted-fg);`，内嵌 200ms 逐位垂直滚动 `NumberTicker`，如 `3,840 visits`）
      4. 占比 `.cmp-tip-share`（`width: 48px; text-align: right; font-family: var(--font-mono); font-weight: 400; font-variant-numeric: tabular-nums; color: var(--fg);`，内嵌 200ms 逐位垂直滚动 `NumberTicker`，如 `32.2%`）
    - 缺失期显示 `No complete data for this period.`。
- **底部图例网格 `.cmp-legend`**：
  - `display: grid; min-width: 0; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 16px; row-gap: 4px;`（`@media (max-width: 479px)` 切为 2 列）。
  - 6 枚图例按钮 `.cmp-legend-btn`：`display: flex; min-height: 48px; min-width: 0; align-items: center; gap: 10px; border-radius: 8px; padding: 6px 8px; border: 0; background: transparent; text-align: left; font-size: 12px; line-height: 16px; color: var(--fg); cursor: pointer;`
    - 左侧竖色条 `.cmp-legend-bar`：`width: 4px; height: 24px; border-radius: 9999px; background: row.color;`
    - 右侧两行栈 `.cmp-legend-stack`（`display: grid; gap: 2px;`）：渠道名（`color: var(--muted-fg);`）+ 占比（`font-family: var(--font-mono); font-weight: 400; font-variant-numeric: tabular-nums; color: var(--fg);`）。
    - 固定态（`aria-pressed="true"`）背景 `var(--muted)`；非高亮态 `opacity: 0.4`。
- **隐藏读屏数据表 `.cmp-sr-only`**：同步输出当前期各渠道访问量与占比。

## 5. 弹簧物理与交互细节

1. **`SPRING_LAYOUT`**：`stiffness = 360, damping = 32, mass = 0.6`（4 子步积分，收敛后停止 `requestAnimationFrame`），驱动垂直虚线准线平移与 `Bars`/`Area` 分段滑块位宽过渡。
2. **200ms `NumberTicker`**：浮卡访问量与占比采用按位键控的垂直数字滚轮（`height: 1.1em; width: 1ch; clip-path: inset(0); transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1)`），未变数位静止，`?static=1` 与减少动态下零过渡直达。
3. **高亮优先级与互动**：`hovered ?? focused ?? pinned`；悬停（细指针）、聚焦或点击图例钮高亮/固定渠道；`Bars`/`Area` 标签支持 `ArrowLeft`/`ArrowRight`/`Home`/`End`；绘图区支持指针拖扫与滑块全键盘漫游；`Escape` 清除固定与浮卡。
4. **`prefers-reduced-motion: reduce`**：关闭弹簧插值、透明度过渡与数字滚动，所有切换即时落定。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过所有动画与弹簧，首帧静止落定。
- `?view=bar|area`：初始视图模式（默认 `bar`）。
- `?period=<0..35>`：预选检视期下标（默认 `35`；`21` 对应 `Aug 22`，各渠道为 Organic search `3,840 visits` / `32.2%`、Direct `3,183 visits` / `26.7%`、Referrals `2,370 visits` / `19.9%`、Social `1,228 visits` / `10.3%`、Email `771 visits` / `6.5%`、Other `529 visits` / `4.4%`）。
- `?tooltip=1`：预展开悬浮信息卡并锚定于当前期准线上方。
- `?pin=<seriesId>`：预固定指定渠道。
- `?gap=<0..35>`：可选演示缺失期断档态。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&view=bar&period=21&tooltip=1`，浅色模式。
