# 工作室月度现金流交互图（Studio Cash Flow Graph）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标、零 emoji 图标），参考 `21ar/open-ui` 条目 `Cash Flow Graph Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0888/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，带 `&display=swap`，禁 `* Variable`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 页面含 `.sr-only` 四档字重预热节点（`400`/`500`/`600`/`700`），脚本启动调用 `document.fonts.load('400 16px Inter')` 等四档确保真实 `loaded`。
- 凡非等宽字体规则开启 `font-variant-numeric: tabular-nums;` 必须在规则体内加 `/* tnum-checked: verified clean separator spacing in Inter */`。

## 2. 颜色令牌（浅 / 深双主题）

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 设置 `dataset.theme`（严禁读取 `?scheme=`）及 `?static=1` 设置 `dataset.static = '1'`。类名前缀统一使用 `.cfg-`。

**浅色 (`light`)**：
- `--bg: #F3F4F8`、`--surface: #FFFFFF`、`--surface-sub: #F6F7FA`、`--surface-hover: #F0F2F7`
- `--border: rgba(15, 23, 42, 0.08)`、`--grid-line: rgba(15, 23, 42, 0.06)`
- `--fg: #111827`、`--fg-muted: #6B7280`、`--fg-subtle: #9CA3AF`
- `--guide: #94A3B8`、`--guide-dot: #64748B`、`--pill-tray: #E5E7EB`
- `--inc: #16A34A`、`--inc-cap: #86EFAC`、`--inc-cap-fg: #14532D`
- `--res: #3B82F6`、`--res-cap: #93C5FD`、`--res-cap-fg: #1E3A8A`
- `--exp: #EF4444`、`--exp-cap: #FCA5A5`、`--exp-cap-fg: #7F1D1D`
- `--focus-ring: rgba(59, 130, 246, 0.40)`、`--shadow: 0 2px 6px rgba(15, 23, 42, 0.04), 0 14px 32px -10px rgba(15, 23, 42, 0.09)`

**深色 (`dark`)**：
- `--bg: #0E1015`、`--surface: #171A21`、`--surface-sub: #1F232D`、`--surface-hover: #242936`
- `--border: rgba(248, 250, 252, 0.09)`、`--grid-line: rgba(248, 250, 252, 0.06)`
- `--fg: #F3F4F6`、`--fg-muted: #9CA3AF`、`--fg-subtle: #6B7280`
- `--guide: #64748B`、`--guide-dot: #94A3B8`、`--pill-tray: #262B36`
- `--inc: #22C55E`、`--inc-cap: #166534`、`--inc-cap-fg: #DCFCE7`
- `--res: #60A5FA`、`--res-cap: #1E40AF`、`--res-cap-fg: #DBEAFE`
- `--exp: #F87171`、`--exp-cap: #991B1B`、`--exp-cap-fg: #FEE2E2`
- `--focus-ring: rgba(96, 165, 250, 0.45)`、`--shadow: 0 2px 8px rgba(0, 0, 0, 0.35), 0 18px 36px -12px rgba(0, 0, 0, 0.55)`

## 3. 页面布局与精确几何

- **居中舞台 `.cfg-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **外容器 `.cfg-shell`**：`width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 10px;`
- **主图卡片 `.cfg-card`**：`background: var(--surface); border: 1px solid var(--border); border-radius: 22px; padding: 16px 18px 12px; box-shadow: var(--shadow);`
  1. **顶栏 `.cfg-head`**：左侧月份标题 `<h1>`（默认 `February 2025`，`18px; font-weight: 700; line-height: 1.25; letter-spacing: -0.02em;`），右侧两枚 `28×28` 圆形微按钮（`gap: 6px`，`background: var(--surface-sub); border: 1px solid var(--border);`，内含 14px SVG 左右箭头，边界月份禁用 `opacity: 0.36`）。
  2. **环比变化行 `.cfg-deltas`**：`margin-top: 6px; display: flex; align-items: center; flex-wrap: wrap; gap: 6px 13px; font-size: 11.5px; font-weight: 500; line-height: 1.3; color: var(--fg-muted); tabular-nums;`，三项前置 `7×7` 圆形语义色点（绿 `--inc`、蓝 `--res`、红 `--exp`）；下方小注 `.cfg-subnote`：`margin: 2px 0 0; font-size: 11px; color: var(--fg-subtle);`，文案 `Compared to prior month`。
  3. **三联指标胶囊托盘 `.cfg-dock-wrap` / `.cfg-dock`**：`margin: 10px auto 0; max-width: 384px; background: var(--pill-tray); border-radius: 14px; padding: 4px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px;`
     - 三枚可点击系列按钮（`Income` / `Reserve` / `Expenses`，`border-radius: 10px; overflow: hidden;`）：上方为浅色标签帽（`--inc-cap`/`--res-cap`/`--exp-cap`，`font-size: 10px; font-weight: 600; padding: 3px 6px 2px;`），下方为实色数值胶囊（`--inc`/`--res`/`--exp`，`border-radius: 9px; padding: 5px 6px; color: #FFFFFF; font-size: 13px; font-weight: 700; tabular-nums;`）。点击单枚胶囊可单独高亮对应折线并淡化其余两条（`opacity: 0.24`），再点恢复。
  4. **可拖拽折线图 `.cfg-chart-wrap`**（`margin-top: 3px; cursor: ew-resize; touch-action: pan-y; role="slider" tabindex="0" aria-valuemin="1" aria-valuemax="6"`）：
     - 内联 `<svg viewBox="0 0 396 134" width="100%" height="134">`：
       - 3 条水平参考线（`x: 16..380`，`y=24` 与 `y=72` 虚线 `stroke-dasharray="3 3"`，`y=120` 实线，`stroke: var(--grid-line)`）。
       - 6 列中心 X：`COL_X = [34, 99, 165, 231, 297, 362]`；Y 轴映射 `MAX_VAL = 52000`、`Y_TOP = 20`、`Y_BOT = 120`（`y = 120 - (v / 52000) * 100`）。
       - **垂直捕捉导引线**：`x1=x2=gx`（`y1=6..y2=124`，`stroke: var(--guide); stroke-width: 1.5`）+ 顶部圆帽 `<circle cx="gx" cy="6" r="4" fill="var(--guide-dot)" stroke="var(--surface)" stroke-width="2" />`。
       - **三条折线**：按 Reserve、Expenses、Income 顺序绘制 `<polyline fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />`。
       - **节点圆点**：未选中列为空心白心圆（`r=4.2`, `fill="var(--surface)"`, `stroke=<seriesColor>`, `stroke-width="2.3"`）；选中列经动画放大并填充实心（`r=6.0`, `fill=<seriesColor>`, `stroke="var(--surface)"`, `stroke-width="1.8"`）。
     - **6 月份选择行 `.cfg-months`**：`display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); margin-top: 2px; padding: 0 2px;`，`Jan`–`Jun`（`11.5px`），选中项 `font-weight: 700; color: var(--fg); background: var(--surface-sub); border-radius: 7px;`。
- **底部流水摘要卡 `.cfg-ledger`**：`background: var(--surface); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; box-shadow: var(--shadow);`，含 2 行可折叠摘要（`padding: 9px 16px`，`1px solid var(--border)` 分隔）：
  - 行 1：`Incoming invoices` + `<Month> · <incCount> entries` + 右侧绿字 `+$XX,XXX` + `14px` 右箭头；
  - 行 2：`Operating expenses` + `<Month> · <expCount> entries` + 右侧红字 `-$XX,XXX` + `14px` 右箭头。

## 4. 固定 6 月数据与物理动效

- **数据集**：
  - `0`: `January 2025` (`Jan`) — Inc `18420` (`18% less`, 9 entries), Res `3240` (`24% less`), Exp `14680` (`11% less`, 14 entries)
  - `1`（默认）: `February 2025` (`Feb`) — Inc `48260` (`162% more`, 16 entries), Res `6420` (`98% more`), Exp `31840` (`117% more`, 21 entries)
  - `2`: `March 2025` (`Mar`) — Inc `29150` (`40% less`, 12 entries), Res `4890` (`24% less`), Exp `19400` (`39% less`, 17 entries)
  - `3`: `April 2025` (`Apr`) — Inc `23800` (`18% less`, 11 entries), Res `5610` (`15% more`), Exp `28950` (`49% more`, 19 entries)
  - `4`: `May 2025` (`May`) — Inc `39640` (`67% more`, 15 entries), Res `7850` (`40% more`), Exp `33120` (`14% more`, 22 entries)
  - `5`: `June 2025` (`Jun`) — Inc `44910` (`13% more`, 17 entries), Res `8940` (`14% more`), Exp `26780` (`19% less`, 18 entries)
- **物理弹簧**：垂直导引线 `k=360, d=28, m=0.8`（2 子步积分，`dt <= 0.032s`）平滑吸附至目标列 `COL_X[idx]`，节点半径同步插值；收敛（`|x - targetX| < 0.05 && |vx| < 0.05` 且所有节点收敛）立刻停止 `rAF`。初始态、`?static=1` 及 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF`。
- **交互**：图表区 `pointerdown`/`pointermove` 横向拖拽擦洗吸附（`Esc` 取消回起始月）、月份按钮/左右切换钮、键盘 `ArrowLeft`/`ArrowRight`/`Home`/`End`、指标胶囊高亮与流水明细折叠。

## 5. URL 参数与封面验证

- `?month=<0..5>`（默认 `1`）、`?ledger=income|expenses`、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?month=1&static=1`，浅色模式。
