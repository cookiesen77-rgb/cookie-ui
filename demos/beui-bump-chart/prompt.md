# 交互式排名变化凹凸图（Bump Chart）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Bump Chart（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 4 个声明字重，确保字体加载完成。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本仅解析 `?theme=light|dark`）。全部样式类名统一使用 `.bmp-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--btn-hover: rgba(23, 23, 23, 0.05)`，`--btn-active: rgba(23, 23, 23, 0.08)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--btn-hover: rgba(255, 255, 255, 0.06)`，`--btn-active: rgba(255, 255, 255, 0.10)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 中性示例数据集

采用 5 款虚构产品在 6 个月内的排名变化（`1` 为最高排名）：
- `PERIODS = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"]`
- `INITIAL_SERIES`（严格保持顺序与颜色）：
  1. `{ id: "prism",  name: "Prism",  ranks: [4, 3, 2, 3, 2, 1], color: "#0285f7" }`（末期 `#1`，全期 `↑3`）
  2. `{ id: "slate",  name: "Slate",  ranks: [1, 1, 3, 2, 1, 2], color: "#0d9488" }`（末期 `#2`，全期 `↓1`）
  3. `{ id: "layers", name: "Layers", ranks: [3, 2, 1, 1, 3, 3], color: "#f59e0b" }`（末期 `#3`，全期 `–`）
  4. `{ id: "orbit",  name: "Orbit",  ranks: [2, 4, 5, 4, 5, 4], color: "#16a34a" }`（末期 `#4`，全期 `↓2`）
  5. `{ id: "frame",  name: "Frame",  ranks: [5, 5, 4, 5, 4, 5], color: "#f43f5e" }`（末期 `#5`，全期 `–`）
- 点击 `Shuffle rankings` 为每个月独立生成 `[1, 2, 3, 4, 5]` 的 Fisher-Yates 排列（若传 `?seed=<int>` 则用 Mulberry32 确定性洗牌），驱动全部曲线、节点与右侧标签以弹簧同步形变。

## 4. 页面布局与精确几何

- **居中舞台 `.bmp-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg);`
- **主容器 `.bmp-shell`**：`width: 100%; max-width: 672px; min-width: 0; display: flex; flex-direction: column; gap: 24px;`
- **顶部栏 `.bmp-header`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding: 0 8px;`
  - 左侧标题区：`<h1>The leaderboard</h1>`（`margin: 0; font-size: 14px; font-weight: 500; line-height: 20px; color: var(--fg);`），副标题 `<p>Five products. Six months. Every move.</p>`（`margin: 4px 0 0; font-size: 12px; font-weight: 400; line-height: 16px; color: var(--muted-fg);`）。
  - 右侧洗牌按钮 `.bmp-shuffle-btn`：`height: 32px; padding: 0 12px; border-radius: 8px; border: 0; font-size: 13px; line-height: 18px; font-weight: 500; display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--fg); cursor: pointer;` 悬停变 `var(--btn-hover)`、按下 `scale(0.97)`。内嵌 14×14px 几何 SVG 交叉箭头图标（`viewBox="0 0 24 24"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`）+ 文案 `Shuffle rankings`。
- **滚动绘图区**：
  - `.bmp-scroller`：`width: 100%; overflow-x: auto; overflow-y: visible; border-radius: 8px;`（`tabindex="0"`，保证窄屏 `390×844` 页面零横向溢出）。
  - `.bmp-plot-inner`：`position: relative; width: 100%; min-width: 560px;`（在 `1280×800` 下占满 `672px` 宽）。
- **SVG 坐标与图层（`viewBox="0 0 560 240"`, `display: block; width: 100%; height: auto; overflow: visible;`）**：
  - 绘图常量：`width = 560, left = 32, right = 100, top = 28, bottom = 36, rowHeight = 44`，`plotWidth = 428`，`plotHeight = 4 * 44 = 176`，`height = 240`。
  - 坐标映射：`x(i) = 32 + (i / 5) * 428`（`32, 117.6, 203.2, 288.8, 374.4, 460`）；`y(rank) = 28 + ((rank - 1) / 4) * 176`（`28, 72, 116, 160, 204`）。
  - 5 条水平参考虚线：`x1=32, x2=460, y=y(rank)`，`stroke: var(--border)`，`stroke-dasharray="2 5"`，`stroke-width="1"`。
  - 6 个底部月份文字：`x=x(i), y=232`，`text-anchor="middle"`，`fill: var(--muted-fg)`，`font-family: var(--font-mono)`，`font-size: 11px`。
  - 每条序列 `<g class="bmp-series-group">`：
    - `<clipPath>` 矩形控制初次挂载左→右裁切展开（`width: 0 → 600`，`280ms cubic-bezier(0.16, 1, 0.3, 1)`，延迟 `Math.min(index, 4) * 25ms`）。
    - 三次贝塞尔曲线 `bumpPath`：相邻两点 `prev → pt`，中点 `mid = (prev.x + pt.x) / 2`，`C mid prev.y, mid pt.y, pt.x pt.y`。
    - 三层路径：高亮光晕（`stroke=row.color, stroke-width="5"`, 高亮态 `opacity: 0.16` 否则 `0`）、主曲线（`stroke=row.color, stroke-width="2"`）、透明命中带（`stroke="transparent", stroke-width="16", cursor: pointer`）。
    - 右端标签 `<g transform="translate(lastX, lastY)">`：`<text x="18" y="0" dominant-baseline="central" fill=row.color font-size="11" font-weight="500">{name}</text>`。
    - 非高亮系列降透至 `opacity: 0.22`（`180ms cubic-bezier(0.16, 1, 0.3, 1)`）。
- **HTML 节点圆点叠加层 `.bmp-points`**（`position: absolute; inset: 0; pointer-events: none;`）：
  - 每个点容器 `.bmp-point-pos`：`position: absolute; left: (x / 560) * 100%; top: (y / 240) * 100%; transform: translate(-50%, -50%);`。
  - 节点按钮 `.bmp-point-btn`：`pointer-events: auto; width: 28px; height: 28px; border-radius: 9999px; display: flex; align-items: center; justify-content: center; position: relative; color: row.color; background: transparent; border: 0; padding: 0; cursor: pointer;`
    - 外柔光环 `.bmp-point-halo`：`position: absolute; inset: 0; border-radius: 9999px; background: currentColor; opacity: 0`（高亮态 `0.12`，`150ms`）。
    - 内排名徽章 `.bmp-point-core`：`position: relative; width: 20px; height: 20px; border-radius: 9999px; border: 1.5px solid currentColor; background: var(--bg); font-family: var(--font-mono); font-size: 11px; font-weight: 500; line-height: 1; font-variant-numeric: tabular-nums; display: flex; align-items: center; justify-content: center;` 显示排名数字（`1`–`5`）。
    - 悬停（`@media (hover: hover) and (pointer: fine)`）弹簧放大至 `scale(1.12)`；非高亮系列压至 `opacity: 0.22`。
- **节点悬浮信息卡 `.bmp-tooltip`**：
  - `position: fixed; z-index: 40; pointer-events: none; min-width: 156px; max-width: 240px; border-radius: 12px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 10px 12px; box-shadow: var(--tooltip-shadow);`
  - 锚定于圆点正上方 `8px`（顶部不足则自动向下翻转，左右钳位距视口边 `>= 8px`）。
  - 内容三段：
    1. 顶行（`11px`, `line-height: 15px`, `var(--muted-fg)`）：产品名（`font-weight: 500`）左对齐，月份（`var(--font-mono)`）右对齐。
    2. 中行（`margin-top: 8px; display: flex; align-items: baseline; justify-content: space-between; gap: 16px;`）：`#${rank}`（`font-family: var(--font-mono); font-size: 18px; font-weight: 500; line-height: 22px; color: row.color;`）+ 变动文案（`12px`, `line-height: 16px`, `var(--fg)`：`No previous rank` / `No change` / `Up 1 place` / `Up N places` / `Down 1 place` / `Down N places`）。
    3. 底行（存在上月时显示，`margin-top: 4px; font-size: 11px; line-height: 15px; color: var(--muted-fg);`）：`Previously #${prev} in ${prevPeriod}`。
- **底部图例网格 `.bmp-legend`**：
  - `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 20px; row-gap: 4px;`（`@media (max-width: 639px)` 切为 2 列）。
  - 5 枚胶囊按钮 `.bmp-legend-btn`：`display: flex; min-width: 0; align-items: center; gap: 8px; border-radius: 9999px; padding: 10px 12px; font-size: 12px; line-height: 16px; color: var(--fg); background: transparent; border: 0; cursor: pointer;`
  - 固定态（`aria-pressed="true"`）底色 `var(--muted)`；非高亮降透 `opacity: 0.35`。
  - 结构：`8×8px` 色点 + 名称（单行省略）+ 末期排名 `#1`（`margin-left: auto; font-family: var(--font-mono); font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums;`）+ 全期涨跌 `↑3` / `↓1` / `–`（`min-width: 20px; text-align: right; font-family: var(--font-mono); font-size: 11px; font-variant-numeric: tabular-nums; color: var(--muted-fg);`）。
- **底部提示 `.bmp-hint`**：居中 `Inspect a dot for details · Select to pin a product`（`margin: 0; font-size: 11px; line-height: 16px; color: var(--muted-fg);`）。
- **无障碍数据表 `.bmp-sr-only`**：隐藏 `<table>`，记录 5 款产品各月精确排名，洗牌时同步更新。

## 5. 弹簧物理与交互细节

1. **坐标形变弹簧（`SPRING_LAYOUT`）**：`stiffness = 360, damping = 32, mass = 0.6`（每帧 4 子步积分，收敛阈值 `|dx| < 0.01 && |v| < 0.01` 后停止 `requestAnimationFrame`），洗牌时同步驱动 30 个节点坐标、SVG 曲线与右端标签。
2. **微弹弹簧（`SPRING_PRESS`）**：`stiffness = 500, damping = 30, mass = 0.6`，用于初次挂载节点 `scale(0.85 → 1)` 错峰入场（延迟 `Math.min(col, 8) * 25 + Math.min(series, 4) * 15` ms）与指针悬停 `scale(1.12)` 反馈。
3. **高亮优先级与交互**：`hovered ?? focused ?? pinned ?? activePoint`；点击圆点、曲线或图例钮可切换固定（`pinned`）；`Escape` 一键清除固定、悬停与浮卡。
4. **二维键盘漫游**：圆点采用漫游 `tabindex="0"`，`ArrowLeft`/`ArrowRight` 沿同系列切换月份，`ArrowUp`/`ArrowDown` 在同月按排名上下切换产品，`Home`/`End` 跳首/末月，所有按钮带 `2px solid var(--focus-ring)` `:focus-visible`。
5. **`prefers-reduced-motion: reduce`**：跳过入场展开与错峰，洗牌直接落定目标坐标。

## 6. URL 定格参数与验证视口

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过入场裁切与弹簧，首帧静止落定。
- `?pin=<seriesId>`：预固定指定产品（如 `prism`）。
- `?point=<seriesId>,<periodIndex>`：预展开指定节点浮卡（如 `prism,2` 表示 Prism 的 Jun `#2` 节点）。
- `?seed=<int>`：可选确定性洗牌种子。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&pin=prism&point=prism,2`，浅色模式。
