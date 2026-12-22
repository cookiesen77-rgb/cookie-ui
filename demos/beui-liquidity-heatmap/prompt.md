# 订单簿流动性热力图（Liquidity Heatmap）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Liquidity Heatmap（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 4 个声明字重。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 与 `html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本解析 `?theme=light|dark`）。全部样式类名统一使用 `.lqh-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-hover: rgba(23, 23, 23, 0.06)`
- `--muted-fg: #6b6b6b`，`--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--cell-empty: rgba(23, 23, 23, 0.06)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-hover: rgba(255, 255, 255, 0.08)`
- `--muted-fg: #949494`，`--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--cell-empty: rgba(255, 255, 255, 0.06)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

**6 阶热力色标（浅深主题共用）**：
- `HEAT_COLORS = ['#17233b', '#254f80', '#217c90', '#27af98', '#97d56b', '#f4df76']`
- 映射公式：`HEAT_COLORS[Math.min(5, Math.floor((ceiling > 0 ? value / ceiling : 0) * 6))]`

## 3. 中性数据集与确定性模型

- 中性虚构交易对：`ARC / USD`，挂单单位 `ARC`，固定色标上限 `ceiling = 2400`。
- 确定性历史快照生成器 `snapshots(phase)`（24 时间列 × 18 价格行）：
  - 对列 `time = 0..23`：
    - `id = 'minute-' + time`，`label = '14:' + String(time * 2).padStart(2, '0')`（`14:00` 至 `14:46`）
    - 市场价 `price = 245.5 + Math.sin(time * 0.27 + phase * 0.4) * 1.2 + time * 0.035`
    - 对行 `row = 0..17`：
      - 档位价 `price = 250 - row * 0.5`（`$250.00` 降序至 `$241.50`）
      - 双高斯挂单密集带 `shelf = Math.exp(-((row - 4 - Math.sin(time * 0.18 + phase) * 0.7) ** 2) / 0.8) + Math.exp(-((row - 13 + Math.cos(time * 0.15 + phase) * 0.8) ** 2) / 1.2)`
      - 确定性噪声 `noise = (Math.sin(row * 12.9 + time * 7.3 + phase * 2.1) + 1) / 2`
      - 挂单量 `size = Math.round(90 + noise * 350 + shelf * (1500 + Math.sin(time * 0.3 + phase) * 450))`
- 价格轨迹插值 `pricePosition(price, prices)`：在离散价格带中心之间线性插值，落在区间 `[prices[i+1], prices[i]]` 时返回 `i + 0.5 + (prices[i] - price) / (prices[i] - prices[i + 1])`，越界返回 `null`（断开路径段）。
- 格式化：
  - 价格：`'$' + price.toFixed(2)`（如 `$248.00`、`$245.80`）
  - 挂单量：`size.toLocaleString('en-US', { notation: 'compact', maximumFractionDigits: 1 })`（如 `1.3K`、`2.4K`）

## 4. 页面布局与精确几何

- **居中舞台 `.lqh-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg);`
- **主外壳 `.lqh-shell`**：`width: 100%; max-width: 820px; min-width: 0; display: flex; flex-direction: column; gap: 20px;`
- **顶部标题栏 `.lqh-header`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;`
  - 左侧：`h1.lqh-title`（`Where liquidity rests`，`14px / 20px`，`font-weight: 500`）与 `p.lqh-sub`（`ARC / USD · Simulated depth`，`margin-top: 4px; 12px / 16px; color: var(--muted-fg)`）。
  - 右侧幽灵按钮 `button.lqh-btn`：`display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 12px; border-radius: 8px; font-size: 13px; line-height: 18px; font-weight: 500; background: transparent;`，细指针悬停 `background: var(--muted-hover)`，按下 `scale(0.96)`；内含 `14×14px` 简洁内联 SVG 刷新箭头图标与文字 `Resimulate`（点击时图标旋转 360°，`420ms cubic-bezier(0.16, 1, 0.3, 1)`）。
- **热力区 `.lqh-section`**：`display: flex; flex-direction: column; gap: 16px; min-width: 0; width: 100%;`
- **横向滚动槽 `.lqh-scroller`**：`overflow-x: auto; overflow-y: visible; padding: 2px;`（保证 `390×844` 页面零横向溢出）。
- **内部画布 `.lqh-canvas`**：`position: relative; min-width: 576px; padding-right: 72px;`
- **矩阵包装 `.lqh-grid-wrap`**（`position: relative;`）：
  - 语义表格 `table.lqh-table`：`width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 2px;`（含 `.lqh-sr-only` 视觉隐藏 `<thead>`）。
  - 18 行 × 24 列，每格 `td.lqh-td`（`padding: 0`）含 `button.lqh-cell`：
    - `position: relative; display: block; width: 100%; height: 24px; border: 0; border-radius: 2px; background: var(--cell-empty); cursor: pointer;`
    - `:focus-visible`：`box-shadow: 0 0 0 2px var(--focus-ring); z-index: 10;`
    - 内部 `.lqh-fill`：`position: absolute; inset: 0; border-radius: 2px; transition: background-color 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms cubic-bezier(0.16, 1, 0.3, 1);`
    - 内部激活白框 `.lqh-ring`：`position: absolute; inset: 0; border-radius: 2px; box-shadow: inset 0 0 0 1px #ffffff; opacity: 0;`，激活格（`data-active="true"`）为 `opacity: 1`。
  - **右侧价格轴 `.lqh-price-axis`**：`position: absolute; right: -72px; top: 0; bottom: 0; width: 64px; display: flex; flex-direction: column; justify-content: space-around; text-align: right; font-family: var(--font-mono); font-size: 11px; line-height: 14px; font-variant-numeric: tabular-nums; color: var(--muted-fg);`（18 个 `$250.00` .. `$241.50` 标签）。
  - **叠加市场价格轨迹 SVG `.lqh-trace-svg`**：`position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none;`，`viewBox="0 0 24 18"`，`preserveAspectRatio="none"`，画两条同步 `<path>`（顶点 `(col + 0.5, pricePosition)`）：
    1. 底层暗色光晕：`fill="none"`、`stroke="#000000"`、`stroke-opacity="0.35"`、`stroke-width="4"`、`stroke-linejoin="round"`、`vector-effect="non-scaling-stroke"`。
    2. 顶层白色细线：`fill="none"`、`stroke="#ffffff"`、`stroke-opacity="0.9"`、`stroke-width="1.5"`、`stroke-linejoin="round"`、`vector-effect="non-scaling-stroke"`。
- **底部时间轴 `.lqh-time-axis`**：`margin-top: 12px; display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 11px; line-height: 14px; font-variant-numeric: tabular-nums; color: var(--muted-fg);`，显示满足 `index % 5 === 0 || index === 23` 的 6 个时间刻度（`14:00`、`14:10`、`14:20`、`14:30`、`14:40`、`14:46`）。
- **图例行 `.lqh-legend`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; font-size: 11px; line-height: 16px; color: var(--muted-fg);`
  - 左侧：`Resting liquidity · ARC`。
  - 右侧 `.lqh-legend-scale`（`gap: 8px`，mono `tabular-nums`）：`0` + `.lqh-swatches`（`gap: 2px`，6 枚 `20px × 8px`、`border-radius: 1px` 色块）+ `2.4K+`。
- **底部说明 `.lqh-caption`**：`margin: 0; text-align: center; font-size: 11px; line-height: 16px; color: var(--muted-fg);`，文案 `Brighter bands hold more liquidity · White line tracks price`。
- **浮动信息卡 `.lqh-tooltip`**：
  - `position: fixed; z-index: 40; pointer-events: none; width: max-content; border-radius: 13px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 8px 12px; font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; box-shadow: var(--tooltip-shadow);`
  - 锚定于激活格正上方居中（间距 `8px`：`left = clamp(rect.left + rect.width / 2 - tipW / 2, 8, vw - tipW - 8)`、`top = rect.top - tipH - 8`，顶部不足 `8px` 则翻至 `rect.bottom + 8`）。
  - 竖排 3 行（`gap: 4px`）：
    1. `{time} · {price}`（muted，如 `14:24 · $248.00`）
    2. `{size} ARC`（`color: var(--fg); font-weight: 500;`，如 `1.3K ARC`）
    3. `Market {marketPrice}`（muted，如 `Market $245.80`）

## 5. 动效、插值与键盘交互

1. **点击 `Resimulate`**：`phase += 1`，所有 432 格背景色在 `280ms cubic-bezier(0.16, 1, 0.3, 1)` 内平滑过渡；SVG 双层市场价轨迹通过 `requestAnimationFrame` 在 `280ms`（`cubic-bezier(0.16, 1, 0.3, 1)`）内逐顶点插值重绘（连续点击可随时打断并从当前帧续接）。
2. **浮卡数字滚动**：悬停或聚焦切换格子时，挂单量在 `350ms` 内按 `EASE_OUT` 滚至目标值并保留精确格式化终点（`?static=1` 或减少动态时立即显示终值）。
3. **矩阵键盘漫游**：单一漫游 `tabIndex`，`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End` 在 18×24 矩阵内移动焦点并同步刷新白框与浮卡；`Escape` 隐藏浮卡。每格具完整 `aria-label`（`"{time}, {price}: {size} ARC"`）。
4. **`prefers-reduced-motion: reduce`**：关闭格子变色过渡、轨迹插值、图标旋转与数字滚动，直接落定终态。

## 6. URL 截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?phase=<n>`：指定初始模拟相位（整数，默认 `0`）。
- `?static=1`：关闭过渡与数字滚动，立即落定终态。
- `?cell=<row>,<col>`：预激活 0 基 `(row, col)` 格并点亮 1px 白色内框及锚定浮卡（如 `?cell=4,12` 对应 `14:24 · $248.00`、`1.3K ARC`、`Market $245.80`）。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&phase=0&cell=4,12`，浅色模式。
