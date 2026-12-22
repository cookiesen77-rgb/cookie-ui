# 交互式桑基流向图（Sankey Flow Chart）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Sankey Chart（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 4 个声明字重，确保加载完成。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 与 `html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本解析 `?theme=light|dark`）。全部样式类名统一使用 `.snk-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--seg-bg: #f2f2f2`，`--seg-active-bg: #ffffff`，`--seg-active-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(23, 23, 23, 0.05)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--seg-bg: #1e1e1e`，`--seg-active-bg: #2c2c2c`，`--seg-active-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.08)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 中性示例数据集与布局算法

采用虚构企业季度损益表数据（单位 `$M`，格式化函数 `formatValue = v => '$' + v.toLocaleString('en-US') + 'M'`）：
- **10 个节点（严格保持数组顺序）**：
  1. `subscriptions` — `Subscriptions`（`#2563eb`）
  2. `services` — `Services`（`#38bdf8`）
  3. `marketplace` — `Marketplace`（`#06b6d4`）
  4. `revenue` — `Revenue`（`#64748b`）
  5. `cost` — `Cost of revenue`（`#e11d48`）
  6. `gross` — `Gross profit`（`#0d9488`）
  7. `rnd` — `R&D`（`#f59e0b`）
  8. `sales` — `Sales & marketing`（`#fb923c`）
  9. `admin` — `G&A`（`#fbbf24`）
  10. `operating` — `Operating profit`（`#16a34a`）
- **9 条有向流向**（默认连接 ID 为 `source:target`）：
  - `subscriptions -> revenue`、`services -> revenue`、`marketplace -> revenue`
  - `revenue -> cost`、`revenue -> gross`（`= subscriptions + services + marketplace - cost`）
  - `gross -> rnd`、`gross -> sales`、`gross -> admin`、`gross -> operating`（`= gross - rnd - sales - admin`）
- **双季度数据（默认 `q3`）**：
  - `q2`：`{ subscriptions: 62, services: 18, marketplace: 10, cost: 34, rnd: 20, sales: 16, admin: 7 }`（Revenue `$90M`、Gross profit `$56M`、Operating profit `$13M`）
  - `q3`：`{ subscriptions: 70, services: 17, marketplace: 14, cost: 36, rnd: 22, sales: 17, admin: 7 }`（Revenue `$101M`、Gross profit `$65M`、Operating profit `$19M`）
- **精确桑基布局算法（`cleanSankey` + `layoutSankey`）**：
  - `cleanSankey`：节点按首现去重、丢弃无效/自环/非正流向、合并同起止匿名流向、用迭代 DFS 丢弃成环回边。
  - `layoutSankey`（`nodeWidth = 12`，`nodePadding = 16`，`ITERATIONS = 6`）：
    - 拓扑最长路径计算列深 `depth`，并将无出边汇点（sinks）全部对齐到最右列 `maxDepth`（共 4 列，`step = (width - 12) / 3`），列横坐标 `x0 = depth * step`、`x1 = x0 + 12`。
    - 全图统一纵比例 `ky`：`padding = Math.min(16, ...byColumn.map(c => c.length > 1 ? (height * 0.5) / (c.length - 1) : 16))`，`ky = Math.min(...byColumn.map(c => (height - (c.length - 1) * padding) / sum(c.value)))`。
    - 各列自 `y = 0` 排布后垂直居中（`offset = (height - (y - padding)) / 2`）。
    - 执行 6 轮松弛（`alpha = 0.99 ** i`）：先由左向右（`d = 1..columns-1`）向入边源节点加权中心拉近并调用 `resolve` 防重叠（自顶向下推离 `0`，再自底向上推离 `height` 保持 `padding`）；再由右向左（`d = columns-2..0`）向出边目标节点拉近并 `resolve`。各列节点维持输入顺序不互换。
    - 流带无交叉堆叠：每个节点的出边按 `target.y0` 升序排列、入边按 `source.y0` 升序排列；带宽 `width = value * ky`，中心三次贝塞尔路径 `M x0 y0 C xm y0 xm y1 x1 y1`（`xm = (x0 + x1) / 2`），流带占比 `share = value / source.value`。

## 4. 页面布局与精确几何

- **居中舞台 `.snk-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg);`
- **主容器 `.snk-shell`**：`width: 100%; max-width: 768px; min-width: 0; display: flex; flex-direction: column; gap: 16px;`
- **顶部栏 `.snk-header`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;`
  - 左侧分段器 `.snk-seg`（`role="tablist"`，`aria-label="Reporting period"`）：`position: relative; display: inline-flex; align-items: center; padding: 3px; border-radius: 10px; background: var(--seg-bg); border: 1px solid var(--border);`
    - 滑动指示胶囊 `.snk-seg-pill`：`position: absolute; top: 3px; left: 0; height: calc(100% - 6px); border-radius: 7px; background: var(--seg-active-bg); box-shadow: var(--seg-active-shadow); pointer-events: none;`，由弹簧 `k=245, d=36, m=1.2` 驱动 `translateX` 与 `width`（无过冲）。
    - 两枚按钮 `.snk-seg-btn`（`Q2` / `Q3`）：`height: 28px; padding: 0 14px; border-radius: 7px; font-size: 13px; line-height: 18px; font-weight: 500; color: var(--muted-fg);`，选中态 `color: var(--fg)`。
  - 右侧摘要 `.snk-meta`：`Income statement · Q3 ($M)`（切换为 `Q2` 时同步更新），`font-size: 12px; line-height: 16px; color: var(--muted-fg);`。
- **滚动与绘图容器**：
  - `.snk-scroller`：`margin: -8px; padding: 8px; overflow-x: auto; overflow-y: hidden;`（保证窄屏 `390×844` 页面零横向溢出且不裁切节点热区与焦点环）。
  - `.snk-plot`：`position: relative; width: 100%; min-width: 512px; height: 340px; outline: none;`（经 `ResizeObserver` 实测宽高传入 `layoutSankey`；在 `1280×800` 下实测宽 `768px`、高 `340px`）。
- **SVG 图层 `.snk-svg`**（`position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible;`）：
  - `<defs>` 为每条流向建 `linearGradient`（`gradientUnits="userSpaceOnUse"`，`x1=x0` 到 `x2=x1`，`0%` 源节点色 → `100%` 目标节点色）。
  - 可见流带层：`fill="none"`、`stroke="url(#...)"`、`stroke-width="Math.max(1, width)"`。
  - 静态透明命中层：按 `width` 降序绘制（细流带在上防被粗流带遮挡），`stroke="transparent"`、`stroke-width="Math.max(8, width)"`、`cursor: pointer`。
  - 节点矩形层：`width="12"`、`rx="2"`、`fill=node.color`。
  - 节点文本标签层（`font-size: 12px`）：
    - 节点高 `< 12px` 不画文字；`labelRoom = step - 12 - 16`；按平均字符宽 `6.6px` 截断加省略号（`< 4` 字不显示）。
    - 最右列（`depth === columns - 1`）：`x = node.x0 - 8`，`text-anchor="end"`；其余列：`x = node.x1 + 8`，`text-anchor="start"`。
    - `dominant-baseline="middle"`，描边光晕 `paint-order: stroke; stroke: var(--bg); stroke-width: 3.5px; stroke-linejoin: round;`（双主题下压在流带上均清晰可读）。
    - 节点高 `>= 28.8px` 且数值宽度 `<= labelRoom` 时双行显示：首行节点名（`dy="-0.6em"`、`font-weight: 500`、`fill: var(--fg)`），次行数值（`dy="1.2em"`、`--font-mono`、`11px`、`fill: var(--muted-fg)`）。
- **节点热区按钮 `.snk-node-btn`**：覆盖在每个节点柱上（`HIT_SLOP = 4`，`MIN_HIT = 24`：`left = x0 - 4`、`width = 20`、`height = Math.max(24, h + 8)`、`top = y0 + h / 2 - height / 2`），带漫游 `tabIndex`、`aria-label` 与 `:focus-visible` 2px 焦点环。
- **浮动信息卡 `.snk-tooltip`**：
  - `position: fixed; z-index: 40; pointer-events: none; width: max-content; max-width: 256px; border-radius: 13px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 8px 12px; font-size: 12px; line-height: 16px; box-shadow: var(--tooltip-shadow);`
  - 锚定定位（无指针坐标或初始 URL 参数激活时）：节点锚点 `anchorX = plotRect.left + (x0 + x1) / 2`、`anchorYTop = plotRect.top + y0 - 8`、`anchorYBottom = plotRect.top + y1 + 8`；流向锚点取中点 `((x0+x1)/2, (y0+y1)/2)` 偏上 `8px`。`left = clamp(anchorX - tipW / 2, 8, vw - tipW - 8)`，`top = anchorYTop - tipH`，若 `top < 8` 则向下翻转至 `anchorYBottom`。
  - 节点内容（`gap: 6px`）：8px 色点 + 节点名（500）→ 等宽主值（`$65M`）→ 若同时有入/出流则显示 `In $65M · Out $65M`（11px mono muted）→ `From`（最多 4 条最大入流，名称左对齐 + 等宽金额右对齐）与 `To`（最多 4 条最大出流，按值降序：`$22M` R&D、`$19M` Operating profit、`$17M` Sales & marketing、`$7M` G&A）。
  - 流向内容：标题 `{source} → {target}`（500）+ 等宽详情 `$56M · 62.2% of Revenue`。
- **读屏数据表 `.snk-sr-only`**：隐藏 `<table>`，列出全部流向的 Flow / Value / Share of source，随季度同步更新。

## 5. 动效、弹簧与交互细节

1. **初次挂载入场**（`?static=1` 或减少动态时跳过）：流带按列错峰（`delay = source.depth * 120ms`）以 `stroke-dashoffset` 左→右描边绘制（`700ms cubic-bezier(0.16, 1, 0.3, 1)`）；节点柱延迟 `100 + depth * 120ms` 淡入（`300ms`）；标签延迟 `200 + depth * 120ms` 淡入（`200ms`）。
2. **季度切换弹簧（`SPRING_LAYOUT`）**：`stiffness = 360, damping = 32, mass = 0.6`（每帧 4 子步积分），同步驱动所有节点 `y0/y1`、流带 `y0/y1/width` 与三次贝塞尔路径丝滑形变；窗口缩放立即重排（`0ms`）。
3. **邻接高亮与淡出**：空闲态流带透明度 `0.32`、节点 `1.0`；激活节点时，该节点及其直接相连流带（`0.60`）与直接相邻节点（`1.0`）点亮，其余流带压至 `0.08`、非相邻节点压至 `0.30`、非相邻标签压至 `0.35`（`160ms`/`200ms EASE_OUT`）；激活流带时仅点亮该流带（`0.60`）与两端节点（`1.0`）。
4. **二维键盘漫游**：`ArrowUp`/`ArrowDown` 同列上下切换，`ArrowLeft`/`ArrowRight` 跳至相邻列纵中心最接近节点，`Home`/`End` 跳首尾节点，`Escape` 关闭浮卡与高亮；分段器支持左右方向键切换 `Q2`/`Q3`。
5. **`prefers-reduced-motion: reduce`**：跳过入场描边，季度切换与滑块立即落定终态。

## 6. URL 截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?quarter=q2|q3`：初始季度（默认 `q3`）。
- `?static=1`：跳过入场描边与弹簧，立即落定终态。
- `?active=<nodeId|source:target>`：预设高亮节点（如 `?active=gross`）或流向（如 `?active=revenue:gross`）并显示锚定浮卡。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&quarter=q3&active=gross`，浅色模式。
