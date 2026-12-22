# 交互式 K 线与成交量图表（Candlestick Chart）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Candlestick Chart（MIT License，Copyright (c) 2026 Saurabh Chauhan，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁止 `* Variable` 及禁用系统字体）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热上述 4 个字重，并在页面内提供隐藏字体预热节点确保 4 个字重完整加载。`font-variant-numeric: tabular-nums` 仅应用于 `var(--font-mono)` 元素。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本**仅解析 `?theme=light|dark`**，并监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 事件）。全部样式类统一使用 `.cnd-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--primary: #171717`，`--primary-fg: #fafafa`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--btn-hover: rgba(23, 23, 23, 0.05)`，`--btn-active: rgba(23, 23, 23, 0.08)`
- `--up-bar: #10b981`，`--down-bar: #f43f5e`，`--up-text: #059669`，`--down-text: #e11d48`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--primary: #f5f5f5`，`--primary-fg: #151515`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--btn-hover: rgba(255, 255, 255, 0.06)`，`--btn-active: rgba(255, 255, 255, 0.10)`
- `--up-bar: #10b981`，`--down-bar: #f43f5e`，`--up-text: #34d399`，`--down-text: #fb7185`，`--focus-ring: #f2f2f2`

## 3. 中性示例数据集与确定性公式

采用虚构交易对 `ARC / USD · 5m`（徽标 `Simulated`），常量 `STEP = 300`（5 分钟）、`START = 12 * 3600`（`12:00`）、`CANDLE_COUNT = 48`：
- 时间标签：`formatTimeLabel(seconds)` 输出 24 小时制 `HH:MM`（`12:00` .. `15:55`）。
- `seedCandles(48)`（严格按以下公式生成）：
  - 初始 `close = 2380`。
  - 对 `index = 0..47`：
    - `open = close`
    - `close = open * (1 + Math.sin(index * 0.7) * 0.004 + Math.cos(index * 0.23) * 0.003)`
    - `reach = Math.abs(close - open) * 0.6 + 1.5 + Math.abs(Math.sin(index * 1.9)) * 3`
    - `start = START + index * STEP`
    - `high = Math.max(open, close) + reach * Math.abs(Math.cos(index * 1.3))`
    - `low = Math.min(open, close) - reach * Math.abs(Math.sin(index * 0.9))`
    - `volume = 120 + Math.abs(Math.sin(index * 0.6)) * 420`
    - `id = String(start)`
- `stepCandles(list, tick)`（每次推进递增 `tick`）：
  - `last = list[list.length - 1]`
  - `price = last.close * (1 + Math.sin(tick * 1.7) * 0.0012 + Math.cos(tick * 0.6) * 0.0006)`
  - 更新末柱 `close = price`、`high = Math.max(last.high, price)`、`low = Math.min(last.low, price)`、`volume = last.volume + 12 + Math.abs(Math.sin(tick)) * 30`；
  - 若 `tick % 8 === 0` 则丢弃最旧柱并在尾部新增开盘柱（`id = String(Number(last.id) + STEP)`、`open = high = low = close = price`、`volume = 0`）。
- 格式化：
  - 价格：`Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })`
  - 成交量：`Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })`
  - 涨跌幅：`((close - open) / open) * 100`，符号用 `+` 或真负号 `\u2212`（`−`），保留 2 位小数加 `%`。

## 4. 页面布局与精确几何

- **居中舞台 `.cnd-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 480px)` 内边距收至 `24px 12px`）。
- **主容器 `.cnd-shell`**：`width: 100%; max-width: 768px; min-width: 0; display: flex; flex-direction: column; gap: 12px;`
- **顶部栏 `.cnd-header`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 0 4px;`
  - 左侧 `.cnd-title-row`：`display: flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 500;`，文案 `ARC / USD · 5m` + 胶囊 `.cnd-badge` `Simulated`（`border-radius: 9999px; border: 1px solid var(--border); padding: 2px 8px; font-size: 11px; line-height: 16px; font-weight: 400; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted-fg);`）。
  - 右侧 `.cnd-actions`：`display: flex; align-items: center; gap: 8px;`，两枚 Ghost 按钮 `.cnd-btn`：`Pause` / `Resume`（`?static=1` 或 `?paused=1` 时文案为 `Resume`）与 `Step`。按钮：`height: 32px; padding: 0 12px; border-radius: 8px; border: 0; background: transparent; color: var(--fg); font-size: 13px; line-height: 18px; font-weight: 500; cursor: pointer;` 细指针悬停 `var(--btn-hover)`，按下 `background: var(--btn-active); transform: scale(0.97);`。
- **OHLC 图例条 `.cnd-legend`**（`<dl>`）：
  - `margin: 0; padding: 0 4px; display: flex; flex-wrap: wrap; align-items: center; column-gap: 12px; row-gap: 4px; font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums;`
  - 显示当前十字线锚定柱（未锚定时显示最新柱）：时间标签（`var(--muted-fg)`）+ 5 组 `dt/dd`（`gap: 4px`：`O`/`H`/`L`/`C` 数值随涨跌取 `--up-text`/`--down-text`，`Vol` 取 `--fg`）+ 末尾涨跌幅（如 `+0.31%`）。
- **绘图容器 `.cnd-plot`**（`role="slider"`, `tabindex="0"`, `aria-label="Simulated ARC / USD, 5 minute candles"`）：
  - `position: relative; width: 100%; height: 320px; margin-top: 4px; cursor: crosshair; touch-action: pan-y; user-select: none; border-radius: 12px; outline: none;`（`:focus-visible` 呈现 `box-shadow: 0 0 0 2px var(--focus-ring)`）。
  - 常数：`AXIS = 64`、`HEIGHT = 320`、`VOLUME_SHARE = 0.18`、`GAP = 8`、`PRICE_HEIGHT = 320 * 0.82 - 8 = 254.4`。
  - 通过 `ResizeObserver` 读取容器宽度 `chartWidth`：`plotWidth = Math.max(0, chartWidth - 64)`、`slot = plotWidth / candles.length`、`bodyWidth = Math.max(1, slot * 0.62)`。
  - 纵轴范围：`min = min(所有 low, lastPrice)`、`max = max(所有 high, lastPrice)`、`pad = Math.max((max - min) * 0.08, max * 0.0005, 0.0001)`、`scaleMin = min - pad`、`scaleMax = max + pad`、`volumeMax = Math.max(1, ...volumes)`。
  - `yForPrice(p) = ((scaleMax - p) / (scaleMax - scaleMin || 1)) * PRICE_HEIGHT`；`priceAtY(py) = scaleMax - (py / PRICE_HEIGHT) * (scaleMax - scaleMin)`。
  - 5 条刻度：`tickPrice[i] = scaleMax - ((scaleMax - scaleMin) * (i + 0.5)) / 5`（`i = 0..4`）。
- **SVG 图层**（`position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible;`）：
  - 5 条水平虚线：`x1=0, x2=plotWidth, y1=y2=yForPrice(tickPrice), stroke: var(--border), stroke-dasharray="2 6", stroke-width="1"`。
  - 48 根蜡烛 `<g class="cnd-candle">`：上涨 `fill/stroke: var(--up-bar)`、下跌 `fill/stroke: var(--down-bar)`；存在十字线焦点且非当前柱时 `opacity: 0.45`（`180ms`）。每根柱由单位高度图元通过 `translate(0, y) scale(1, h)` 驱动：
    1. 影线：`<line x1=cx x2=cx y1=0 y2=1 stroke-width="1" vector-effect="non-scaling-stroke">` → `translate(0, y(high)) scale(1, Math.max(1, y(low) - y(high)))`
    2. 实体：`<rect x=cx-bodyWidth/2 y=0 width=bodyWidth height=1>` → `translate(0, y(Math.max(open, close))) scale(1, Math.max(1, |y(open) - y(close)|))`
    3. 成交量柱：`<rect x=cx-bodyWidth/2 y=0 width=bodyWidth height=1 opacity="0.28">` → `translate(0, 320 - volH) scale(1, volH)`（`volH = Math.max(0.5, (volume / volumeMax) * 320 * 0.18)`）
  - 最新价虚线：`x1=0, x2=plotWidth, stroke: var(--fg), stroke-opacity="0.45", stroke-dasharray="3 4", stroke-width="1"`，平移至 `yForPrice(lastPrice)`。
  - 十字线：垂直线（`x = activeIdx * slot + slot / 2`, `y = 0..320`, `stroke: var(--fg), stroke-opacity="0.3"`）与水平线（`x = 0..plotWidth`, `y = pointerY`, `stroke: var(--fg), stroke-opacity="0.3"`）。
- **右侧价格轴 HTML 叠加层**：
  - 5 枚刻度标签 `.cnd-tick-label`：`position: absolute; right: 0; top: y(tick)px; transform: translateY(-50%); padding-right: 4px; font-family: var(--font-mono); font-size: 12px; line-height: 16px; color: var(--muted-fg); font-variant-numeric: tabular-nums; pointer-events: none;`
  - 最新价胶囊 `.cnd-last-tag`：`position: absolute; top: 0; right: 0; transform: translateY(y(lastPrice)px);`，内层 `span` 设 `display: block; transform: translateY(-50%); border-radius: 9999px; background: var(--primary); color: var(--primary-fg); padding: 2px 8px; font-family: var(--font-mono); font-size: 12px; font-weight: 400; line-height: 16px; font-variant-numeric: tabular-nums;`
  - 指针价格标签 `.cnd-ptr-tag`（`pointerY !== null` 显示）：`position: absolute; right: 0; top: pointerYpx; transform: translateY(-50%); border-radius: 6px; background: var(--muted); color: var(--fg); padding: 2px 6px; font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums;`
- **隐藏读屏表 `.cnd-sr-only`**：输出近期可见蜡烛的 Time / Open / High / Low / Close / Volume。

## 5. 弹簧物理与交互细节

1. **形变弹簧（`SPRING_LAYOUT`）**：`stiffness = 360, damping = 32, mass = 0.6`（每帧 4 子步积分，收敛阈值 `|dx| < 0.05 && |v| < 0.5` 后停止 `requestAnimationFrame`），驱动每根蜡烛影线/实体/成交量与最新价虚线及胶囊位置平滑过渡。
2. **初次错峰淡入**：非 `?static=1` 且非减少动态时，48 根蜡烛以 `Math.min(index * 12, 600)ms` 错峰从 `opacity: 0 → 1`（`300ms cubic-bezier(0.16, 1, 0.3, 1)`）。
3. **节拍与控制**：播放态每 `900ms`（仅当 `!document.hidden`）步进一拍；`Pause`/`Resume` 切换播放，`Step` 暂停并步进 1 拍；暂停后无定时器且弹簧落定后 `0` 次 rAF。
4. **指针与键盘检视**：按蜡烛 `id` 锚定十字线（新柱滚动时跟随原蜡烛）；支持 `ArrowLeft`/`ArrowRight`/`Home`/`End`/`Escape`，更新 `aria-valuenow` 与 `aria-valuetext`。
5. **`prefers-reduced-motion: reduce`**：关闭入场淡入与弹簧，所有更新即时落定。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：暂停自动节拍、跳过入场淡入与弹簧，首帧静止落定（按钮显示 `Resume`）。
- `?paused=1`：初始暂停自动节拍。
- `?tick=<n>`：确定性推进 `n` 拍。
- `?active=<0..47>`：预锚定十字线蜡烛下标（如 `31` 对应 `14:35`，`O 2,428.47 H 2,443.11 L 2,425.47 C 2,436.08 Vol 223.7 +0.31%`）。
- `?py=<0..254>`：预置水平十字线纵坐标与右侧指针价格标签（如 `50`）。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&active=31&py=50`，浅色模式。
