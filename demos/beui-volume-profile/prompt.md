# 筹码分布与成交量剖面图（Volume Profile）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion CDN），改写自 beUI Volume Profile（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 4 个声明字重，确保加载完成。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本仅解析 `?theme=light|dark`）。全部样式类名统一使用 `.vpr-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--grid-line: rgba(23, 23, 23, 0.06)`，`--row-hover: rgba(23, 23, 23, 0.05)`
- `--seg-bg: #f2f2f2`，`--seg-active-bg: #ffffff`，`--seg-active-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(23, 23, 23, 0.05)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`
- 图表色：`--bar-color: #0285f7`，`--poc-color: #f59e0b`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--grid-line: rgba(255, 255, 255, 0.06)`，`--row-hover: rgba(255, 255, 255, 0.06)`
- `--seg-bg: #1e1e1e`，`--seg-active-bg: #2c2c2c`，`--seg-active-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.08)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`
- 图表色：`--bar-color: #0285f7`，`--poc-color: #f59e0b`

## 3. 中性示例数据集与精确价值区算法

采用虚构交易对 `ARC / USD`（成交量单位 `ARC`），24 个连续 `$100` 价档（`$64,000` 至 `$66,400`，稳定 ID `price-${64000 + i * 100}`，`priceLow = 64000 + i * 100`，`priceHigh = 64100 + i * 100`）：
- **三时段成交量（按价格从低到高共 24 档）**：
  - `today`（`Today`，默认）：`[18, 27, 36, 52, 70, 96, 135, 172, 205, 241, 278, 225, 192, 146, 108, 79, 56, 42, 31, 22, 16, 11, 8, 5]`
  - `previous`（`Previous`）：`[6, 9, 13, 18, 27, 40, 56, 74, 95, 114, 146, 188, 242, 286, 253, 208, 165, 126, 92, 65, 42, 30, 21, 14]`
  - `week`（`Week`）：`[75, 104, 143, 214, 305, 382, 494, 626, 795, 902, 1028, 1182, 1097, 973, 825, 695, 589, 481, 372, 289, 195, 154, 119, 84]`
- **格式化**：
  - `formatPrice(p)`：`p.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })`
  - `formatVolume(v)`：`v.toLocaleString('en-US', { maximumFractionDigits: 2 })`
- **精确 POC 与 70% 价值区算法（`buildVolumeProfile`, `target = 0.7`）**：
  1. 按 `priceLow` 升序排列，求 `totalVolume`、`maxVolume` 与首个最大值下标 `pocIndex`（并列取较低价档）。
  2. 初始化 `lowIndex = highIndex = pocIndex`、`areaVolume = bins[pocIndex].volume`、`targetVolume = totalVolume * 0.7`。
  3. 循环比较 `below = bins[lowIndex - 1]` 与 `above = bins[highIndex + 1]`，选择成交量较大一侧（并列优先距 POC 更近一侧，仍并列取高价侧）；若 `areaVolume + candidate.volume > targetVolume` 则立即停止（绝不超过 70% 目标；POC 自身始终计入）。
  4. 纵坐标归一化（高价在上 `0`、低价在下 `1`，`span = maxPrice - minPrice`）：`top = (maxPrice - bin.priceHigh) / span`、`height = (bin.priceHigh - bin.priceLow) / span`、`center = (maxPrice - priceMid) / span`、`proportion = volume / maxVolume`、`share = volume / totalVolume`。
- **`Today` 精确校验结果**：Total `2,271 ARC`；POC 为下标 10 `price-65000`（`$65,000 – $65,100`，中位价 `$65,050`，`278 ARC`，占比 `12.2%`）；70% Value Area 覆盖下标 7..13（`$64,700 – $65,400`，合计 `1,459 ARC`，精确占比 **`64.2% of volume`**）。

## 4. 页面布局与精确几何

- **居中舞台 `.vpr-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg);`
- **主容器 `.vpr-shell`**：`width: 100%; max-width: 576px; min-width: 0; display: flex; flex-direction: column;`
- **顶部栏 `.vpr-header`**：`margin-bottom: 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;`
  - 左侧标题：`<h1>ARC / USD</h1>`（`margin: 0; font-size: 14px; font-weight: 500; line-height: 20px; color: var(--fg);`），副标题 `<p>Volume by price · Demo data</p>`（`margin: 4px 0 0; font-size: 12px; font-weight: 400; line-height: 16px; color: var(--muted-fg);`）。
  - 右侧分段切换 `.vpr-tabs`（`role="tablist"`, `aria-label="Profile session"`）：`position: relative; display: inline-flex; align-items: center; padding: 3px; border-radius: 10px; background: var(--seg-bg); border: 1px solid var(--border);`
    - 滑动胶囊 `.vpr-tab-pill`：`position: absolute; top: 3px; left: 0; height: calc(100% - 6px); border-radius: 7px; background: var(--seg-active-bg); box-shadow: var(--seg-active-shadow); pointer-events: none;`，由无过冲弹簧 `k=245, d=36, m=1.2` 驱动。
    - 3 枚按钮（`Today` / `Previous` / `Week`）：`height: 32px; padding: 0 12px; border: 0; border-radius: 7px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`，选中态 `color: var(--fg);`。
- **绘图区 `.vpr-plot-wrap`**（`padding-bottom: 24px;`）：
  - 横向行 `.vpr-plot-row`：`display: flex; height: 320px; min-width: 0; gap: 12px;`（`@media (max-width: 639px)` 高度 `288px`）。
  - **左价格 Y 轴 `.vpr-yaxis`**：`position: relative; flex-shrink: 0; text-align: right; font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--muted-fg);`（`<640px` 为 `11px`）。内置隐藏占位 `$66,400` 固定宽度，5 个价格刻度（`$66,400` / `$65,800` / `$65,200` / `$64,600` / `$64,000`）定位于 `top: 0%, 25%, 50%, 75%, 100%; right: 0; transform: translateY(-50%);`。
  - **主直方图区 `.vpr-plot`**：`position: relative; flex: 1; min-width: 0; border-radius: 4px;`（键盘聚焦内部滑块时显示 `outline: 2px solid var(--focus-ring); outline-offset: 4px;`）。
    - 5 条竖向参考线：`left: 0%, 25%, 50%, 75%, 100%; top: 0; bottom: 0; border-left: 1px solid var(--grid-line);`。
    - 24 行价档 `.vpr-bin`：`position: absolute; left: 0; right: 0; top: top*100%; height: height*100%; padding: 1px 0;`
      - 激活行底纹 `.vpr-row-hi`：`position: absolute; inset: 0; background: var(--row-hover); opacity: 0`（激活时 `1`，`100ms`）。
      - 成交量水平柱 `.vpr-bar`：`width: 100%; height: 100%; border-radius: 0 3px 3px 0; transform-origin: left center; transform: scaleX(proportion);`，常规色 `#0285f7`，POC 行用 `#f59e0b`；不透明度：POC 或价值区内 `0.9`，价值区外 `0.3`（`180ms`）。
      - POC 水平虚线标记（仅 POC 行显露）：`position: absolute; left: 0; right: 0; top: 50%; border-top: 1px dashed #f59e0b;`，右端 `POC` 徽章（`position: absolute; right: -1px; top: -0.5px; transform: translateY(-50%); border-radius: 9999px; background: var(--bg); box-shadow: 0 0 0 1.5px var(--bg); padding: 2px 6px; font-family: var(--font-mono); font-size: 11px; line-height: 1; font-weight: 500; color: var(--fg);`）。
    - 透明垂直滑块 `<input type="range" min="0" max="23" step="1" aria-orientation="vertical">`：`position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: crosshair; writing-mode: vertical-lr; direction: rtl; touch-action: pan-x;`。
    - **底成交量 X 轴 `.vpr-xaxis`**：`position: absolute; left: 0; right: 0; top: 100%; margin-top: 8px; display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--muted-fg);`（`<640px` 为 `11px`），依次显示 `0`、`formatVolume(maxVolume / 2)`（Today 为 `139`）、`formatVolume(maxVolume)`（Today 为 `278`）。
- **底部三列摘要 `.vpr-summary`**（`<dl>`）：
  - `margin: 20px 0 0; border-top: 1px solid var(--border); padding-top: 16px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; font-size: 12px; line-height: 16px;`（`<640px` 切为 2 列，第 3 项 `grid-column: span 2`）。
  - 第 1 列：`Total volume` → `2,271 ARC`（`margin-top: 4px; font-family: var(--font-mono); font-weight: 500; font-variant-numeric: tabular-nums;`）
  - 第 2 列：`[6px #f59e0b 圆点] Point of control` → `$65,050`
  - 第 3 列：`[6px #0285f7 圆点] Value area · 70% target` → `$64,700 – $65,400` + 次行 `64.2% of volume`（`margin-top: 2px; font-family: var(--font-mono); font-weight: 400; color: var(--muted-fg);`）
- **浮动信息卡 `.vpr-tooltip`**：
  - `position: fixed; z-index: 40; pointer-events: none; width: max-content; max-width: 256px; border-radius: 12px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 10px 12px; box-shadow: var(--tooltip-shadow); font-size: 12px; line-height: 16px;`
  - 锚定定位（键盘聚焦或 `?active=` 初始化时）：`anchorX = plotRect.left + plotRect.width * Math.max(0.1, bin.proportion / 2)`，`anchorY = plotRect.top + plotRect.height * bin.center`；`left = clamp(anchorX - tipW / 2, 8, vw - tipW - 8)`，`top = anchorY - 8 - tipH`（越顶翻转至 `anchorY + 8`）；指针悬停时跟随指针并在视口内钳位。
  - 内容（`display: flex; flex-direction: column; gap: 6px;`）：
    1. 价档区间：`$65,000 – $65,100`（`font-family: var(--font-mono); font-weight: 500; font-variant-numeric: tabular-nums;`，切行时 `200ms` 逐位垂直滚动）
    2. 成交量与占比：`278 ARC · 12.2%`（`font-family: var(--font-mono); font-variant-numeric: tabular-nums; display: inline-flex; align-items: center; gap: 6px;`，`·` 与 `12.2%` 为 `var(--muted-fg)`，同步滚动）
    3. 层级状态（仅 POC 或价值区内显示）：`Point of control` 或 `Inside value area`（`var(--muted-fg)`）。
- **读屏数据表 `.vpr-sr-only`**：隐藏 `<table>`，列 `Price range` / `Volume (ARC)` / `Share` / `Level`，按高价到低价列出 24 档数据。

## 5. 弹簧物理与交互细节

1. **柱宽形变弹簧（`SPRING_LAYOUT`）**：`stiffness = 360, damping = 32, mass = 0.6`（每帧 4 子步积分，收敛即停 `rAF`），切换 `Today` / `Previous` / `Week` 时驱动 24 根水平柱 `scaleX(proportion)` 平滑伸缩，POC 虚线与价值区透明度同步过渡。
2. **分段胶囊弹簧（`SPRING_TABS`）**：`stiffness = 245, damping = 36, mass = 1.2`（无过冲滑动）。
3. **指针与键盘检视**：指针移动按 `clientY` 相对绘区高度反查真实价档；垂直 `<input type="range">` 支持 `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End` 逐档检视与 `Escape` 关闭浮卡，实时更新 `aria-valuetext`；分段器支持左右方向键与 `Home`/`End`。
4. **`prefers-reduced-motion: reduce`**：跳过弹簧、透明过渡与数字滚动，直接落定终态。

## 6. URL 定格参数与验证视口

- `?theme=light|dark`：强制浅/深主题。
- `?session=today|previous|week`：初始交易时段（默认 `today`）。
- `?active=<binId>`：预激活指定价档（如 `price-65000`）并展示锚定浮卡。
- `?static=1`：跳过弹簧与滚动动效，首帧静止落定。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&session=today&active=price-65000`，浅色模式。
