# 交互式订单簿深度阶梯（Order Book Depth Ladder）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Order Book（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，并用 `:root[data-theme="dark"]` 覆盖（由 `<head>` 内联脚本解析 `?theme=light|dark`）。全部样式类名统一使用 `.ob-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #0b0b0b`，`--card: #fcfcfc`
- `--muted: #f5f5f5`，`--muted-hover: rgba(11, 11, 11, 0.05)`，`--spread-bg: rgba(245, 245, 245, 0.65)`
- `--muted-fg: #636363`，`--border: rgba(11, 11, 11, 0.08)`，`--border-strong: rgba(11, 11, 11, 0.14)`
- `--ask-fg: #e11d48`，`--bid-fg: #047857`
- `--ask-track: rgba(244, 63, 94, 0.25)`，`--bid-track: rgba(16, 185, 129, 0.60)`
- `--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #151515`
- `--muted: #1c1c1c`，`--muted-hover: rgba(255, 255, 255, 0.06)`，`--spread-bg: rgba(28, 28, 28, 0.72)`
- `--muted-fg: #8c8c8c`，`--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.16)`
- `--ask-fg: #fb7185`，`--bid-fg: #34d399`
- `--ask-track: rgba(244, 63, 94, 0.28)`，`--bid-track: rgba(16, 185, 129, 0.62)`
- `--focus-ring: #f5f5f5`

## 3. 中性数据集与快照模型

- 虚构交易对：`ARC / USD`（`BASE_SYMBOL = "ARC"`，`QUOTE_SYMBOL = "USD"`），默认每侧显示 `LEVELS = 7` 档（支持 `?levels=5..9`）。
- 基准参考价 `BASE_PRICE = 184.60`，档位步长 `PRICE_STEP = 0.15`。
- 基准挂单量数组（9 档）：
  - `ASK_SIZES = [260, 540, 380, 295, 1650, 2100, 1180, 1240, 810]`
  - `BID_SIZES = [210, 515, 340, 610, 740, 765, 815, 760, 1120]`
- 快照函数 `snapshot(tick)`（每拍仅更新约 1/3 档位，未变档位保持平静）：
  - 卖盘 `direction = +1`，买盘 `direction = -1`，对下标 `index = 0..8`：
    - `phase = (index + (direction === 1 ? 1 : 0)) % 3`
    - `lastUpdate = tick - ((tick + phase) % 3)`
    - `price = Number((184.60 + direction * (index + 1) * 0.15).toFixed(2))`
    - `size = lastUpdate <= 0 ? baseSizes[index] : Math.round(baseSizes[index] * (1 + Math.sin(lastUpdate * 1.3 + index * 2.1 + direction) * 0.32))`
- 聚合与累计模型 `buildOrderBook(bids, asks, levels)`：
  - 同价合并、过滤非正值，买盘按价格降序、卖盘按价格升序取前 `levels` 档；从最优价向外累计 `total`。
  - `bidTotal = bids.at(-1).total`，`askTotal = asks.at(-1).total`，`maxTotal = Math.max(bidTotal, askTotal)`。
  - `midpoint = (bestBid + bestAsk) / 2`，`spread = bestAsk - bestBid`。
  - 渲染顺序：卖盘倒序（最高卖价 `185.65` 在顶，最优卖价 `184.75` 紧邻价差带）；买盘正序（最优买价 `184.45` 紧邻价差带，最低买价 `183.55` 在底）。
- 格式化：
  - 价格与金额：`Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })`
  - 数量与累计：`Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })`
  - 价差百分比：`((spread / midpoint) * 100).toFixed(3)` → `Spread 0.30 · 0.163%`
  - 买卖深度占比：`(ratio * 100).toFixed(1)`%（`tick=0, levels=7` 时为 `Bids 38.4%`、`Asks 61.6%`）。

## 4. 页面布局与精确几何

- 居中舞台 `.ob-stage`：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg);`
- 外壳 `.ob-shell`：`width: 100%; max-width: 520px; min-width: 0; display: flex; flex-direction: column; gap: 12px;`
- **顶部工具栏 `.ob-toolbar`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 0 4px;`
  - 左侧 `.ob-pair`：`display: inline-flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 500;` 含 `ARC / USD` 与胶囊标签 `.ob-badge`（`Simulated`，`border-radius: 999px; border: 1px solid var(--border); padding: 2px 8px; font-size: 11px; line-height: 16px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted-fg);`）。
  - 右侧 `.ob-actions`：`gap: 6px`，两枚幽灵按钮 `.ob-btn`（`Pause` / `Resume` 与 `Step`，`height: 32px; padding: 0 12px; border-radius: 8px; font-size: 13px; line-height: 18px; font-weight: 500; background: transparent;`；细指针悬停 `background: var(--muted-hover)`，按下 `scale(0.96)`）。注意 `?static=1` 或 `?paused=1` 时按钮文字为 `Resume`。
- **订单簿主卡 `.ob-card`**（`<section aria-label="Simulated ARC / USD order book">`）：
  - `width: 100%; overflow: hidden; border-radius: 16px; border: 1px solid var(--border); background: var(--card); font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums;`
- **列标题 `.ob-colhead`**：`display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 12px 0; font-size: 11px; line-height: 16px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted-fg);`
  - 三列分别为 `Price (USD)`（左对齐）、`Size (ARC)`（右对齐）、`Total`（右对齐），每格 `padding: 0 16px`。
- **买卖盘表格 `.ob-table`**（卖盘 `aria-label="Asks · sell orders"`，买盘 `aria-label="Bids · buy orders"`）：
  - `width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0;`（含视觉隐藏 `.ob-sr-only` `<thead>`）。
  - 行 `.ob-row` 设 `color: var(--ask-fg)` 或 `var(--bid-fg)`；每格 `.ob-cell` 固定 `height: 32px; padding: 0 16px; position: relative; vertical-align: middle;`。
  - 首格内置跨整行背景层 `.ob-bar-layer`：`position: absolute; left: 4px; top: 1px; bottom: 1px; width: calc(300% - 8px); overflow: hidden; border-radius: 4px; pointer-events: none;`，内含三层叠放：
    1. 深度柱 `.ob-depth-fill`：`transform-origin: right center; border-radius: 4px;`，其 `::before` 铺 `background: currentColor; opacity: 0.12;`，由 `scaleX(row.total / maxTotal)` 驱动。
    2. 数量变更闪光层 `.ob-flash-tint`：`background: currentColor; opacity: 0;`。
    3. 区间检视高亮层 `.ob-range-tint`：`background: currentColor; opacity: 0; transition: opacity 150ms cubic-bezier(0.16, 1, 0.3, 1);`，细指针直接悬停行 `opacity: 0.05`，处于检视区间（`data-in-range="true"`）`opacity: 0.08`。
  - 首格价格按钮 `.ob-price-btn`：`position: relative; z-index: 1; min-height: 24px; padding: 2px 4px; margin-left: -4px; border: 0; border-radius: 4px; background: transparent; color: inherit; font-family: var(--font-mono); font-size: 12px; line-height: 16px; cursor: pointer;`，悬停下划线，`:focus-visible` 呈现 `2px` `--focus-ring`。
  - 第 2 列（数量）`text-align: right; color: var(--fg);`，第 3 列（累计）`text-align: right; color: var(--muted-fg);`，数值包裹于 `position: relative; z-index: 1;` 内。
- **价差带 `.ob-spread`**：`margin: 4px 0; padding: 12px 16px; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); background: var(--spread-bg); display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 16px;`
  - 左侧参考价：`16px / 22px`, `font-weight: 500`, `letter-spacing: -0.02em`, `color: var(--fg)`（`184.60`）。
  - 右侧价差：`11px / 16px`, `color: var(--muted-fg)`（`Spread 0.30 · 0.163%`）。
- **深度汇总条 `.ob-summary`**（`aria-live="polite"`）：`margin: 0; min-height: 40px; padding: 8px 16px; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 16px; color: var(--muted-fg);`
  - 空闲态：`Hover a level to see the cost of filling up to it`（`--font-sans`, `12px`）。
  - 检视态：左侧 `Avg <strong class="ob-strong">184.28</strong>`，右侧 `<strong class="ob-strong">1.1K ARC</strong> · 196,260.00 USD`（`strong` 字重 `500`、色值 `--fg`）。
- **可见深度比例条 `.ob-balance`**：`padding: 12px 16px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 8px;`
  - 顶行三栏 `11px / 16px`：`Bids 38.4%`（`--bid-fg`）、`Visible depth`（`--muted-fg`）、`Asks 61.6%`（`--ask-fg`）。
  - 轨道 `.ob-balance-track`：`height: 4px; border-radius: 999px; overflow: hidden; background: var(--ask-track);`，内部 `.ob-balance-fill` `transform-origin: left center; background: var(--bid-track); transform: scaleX(ratio);`。
- **卡片下方委托回执 `.ob-ticket`**（`aria-live="polite"`）：`margin: 0; padding: 0 4px; font-family: var(--font-sans); font-size: 12px; line-height: 16px; color: var(--muted-fg);`
  - 默认：`Click a price to use it, for example in an order ticket.`；点选某价后：`Selected <span class="ob-ticket-price">184.45</span> USD`。
- 窄屏响应式（`@media (max-width: 440px)`）：各列与区块左右内边距收至 `12px`，`390×844` 下零横向滚动。

## 5. 弹簧物理、变更闪烁与交互细节

使用 4 子步 `requestAnimationFrame` 积分循环：
1. **深度条与比例条弹簧（`SPRING_PANEL`）**：`stiffness = 420, damping = 40, mass = 0.5`。初次挂载（非 `?static=1` 且非减少动态）各行以 `Math.min(depthIndex, 8) * 25ms` 从价差带向外错峰入场，行透明度 `0 → 1`（`180ms cubic-bezier(0.16, 1, 0.3, 1)`），深度柱由 `scaleX(fraction * 0.85)` 弹入目标宽度。
2. **可打断数量变更闪烁**：当新拍中某档 `size` 改变时，`.ob-flash-tint` 从当前透明度经 `80ms`（`cubic-bezier(0.16, 1, 0.3, 1)`）升至 `0.10`，再经 `200ms` 衰减至 `0`；若衰减中途再次变更则无缝重定目标。
3. **实时节拍器**：播放态下每 `950ms`（仅当 `!document.hidden`）递增 `tick`；`Pause`/`Resume` 切换播放，`Step` 暂停并步进 `tick += 1`。
4. **悬停与键盘检视**：悬停行或聚焦 `.ob-price-btn` 高亮该侧最优价至当前档全部行并计算加权均价与总成交额；离开 `<tbody>` 或失焦恢复空闲态；点击价格写入下方委托回执并轻闪该行；`Escape` 清除检视或选中价。
5. **`prefers-reduced-motion: reduce`**：关闭入场错峰、弹簧与变更闪烁，直接落定目标 `scaleX`。

## 6. URL 截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?levels=5..9`：设置每侧显示档位（默认 `7`）。
- `?tick=<n>`：指定初始快照拍号（默认 `0`）。
- `?paused=1`：初始暂停。
- `?static=1`：暂停节拍并跳过入场动画，立即落定终态。
- `?inspect=bid,2` / `?inspect=ask,2`：预检视该侧从最优价起第 `idx` 档（0 基），点亮区间并填充深度汇总条。
- `?selected=184.45`：预填下方回执价。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&inspect=bid,2`，浅色模式。
