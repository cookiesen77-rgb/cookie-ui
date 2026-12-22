# 点阵直方图与年份流体时间轴（Dot Histogram & Timeline Pour）

原生单文件 HTML/CSS/JS + Canvas 2D 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Dot Histogram（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

使用 Google Fonts（带 `preconnect` 与 `display=swap`，**严禁**声明任何可变字重后缀的自托管字体名）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 所有数值读数均使用 `var(--font-mono)` + `font-variant-numeric: tabular-nums; /* tnum-checked: verified clean separator spacing */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)` 自动深色，并支持 `html[data-theme="light"|"dark"]`（由 URL `?theme=light|dark` 在 `<head>` 内联脚本设置）。禁止使用私有变量前缀。

**浅色主题**：
- `--bg`: `#fcfcfc`，`--fg`: `#0b0b0b`，`--surface`: `#f5f5f5`，`--muted`: `#efefef`，`--muted-fg`: `#636363`
- `--border`: `rgba(11, 11, 11, 0.08)`，`--border-strong`: `rgba(11, 11, 11, 0.16)`
- `--accent-dot`: `#ef4444`（选中点色），`--focus-ring`: `#171717`

**深色主题**：
- `--bg`: `#151515`，`--fg`: `#f2f2f2`，`--surface`: `#1c1c1c`，`--muted`: `#262626`，`--muted-fg`: `#8c8c8c`
- `--border`: `rgba(255, 255, 255, 0.08)`，`--border-strong`: `rgba(255, 255, 255, 0.16)`
- `--accent-dot`: `#ef4444`，`--focus-ring`: `#f5f5f5`

## 3. 页面布局与精确几何

- 居中舞台 `.stage`：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg);`
- 主卡片容器 `.histogram-card`：`width: 100%; max-width: 576px; min-width: 0; display: flex; flex-direction: column; gap: 16px;`
- **顶栏 `.header-row`**：`display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;`
  - 左侧 `.header-copy`（`gap: 4px`）：
    - 标题 `.chart-title`：`Daily signal drift, day by day`（`14px / 20px`, `font-weight: 500`, `color: var(--fg)`）
    - 副文状态行 `.status-line`（`12px / 16px`, `min-height: 16px` 桌面 / `32px` 移动端, `color: var(--muted-fg)`, `aria-live="polite"`，状态变化时 250ms `cubic-bezier(0.16, 1, 0.3, 1)` 淡入）：
      - 默认空闲：`Drag across the dots to pick a range`
      - 框选未释放：`Drag an edge or the whole box to change it`
      - 释放时间轴态：`perYear >= 1` 显示 `About {Math.round(perYear)} a year, {count} days in all`；否则 `About once every {Math.round(1/perYear)} years, {count} days in all`
  - 右侧胶囊按钮 `.action-btn`：`height: 32px; min-width: 104px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--border-strong); background: transparent; color: var(--fg); font-size: 12px; line-height: 16px; font-weight: 500; flex-shrink: 0;` 无选区时 `disabled`（`opacity: 0.45`）；未释放文案 `Show by year`，释放态文案 `Put back`。
- **画布区 `.plot-wrap`**（`padding-bottom: 24px;` 容纳 X 轴刻度）：
  - `.plot-area`：`position: relative; width: 100%; height: 288px; min-width: 0; border-radius: 4px;`（`@media (max-width: 639px)` 时 `height: 256px`）。
  - 内部 `<canvas>` 铺满（`color: var(--fg); font-family: var(--font-mono);`），上层 `.hit-layer` 处理指针拖拽与动态光标（`crosshair` / `ew-resize` / `grab` / `grabbing`）。
  - **框选顶部胶囊 `.range-chip`**（仅在有选区且未释放时显示）：`transform: translate3d(clampLabel((box.left+box.right)/2, chipW, width), max(-10, box.top - 32), 0)`；圆角 `999px`，`1px solid var(--border-strong)`，`background: var(--bg)`，`padding: 2px 2px 2px 8px`，`11px/16px` 等宽字，内容 `{range} · {count} days` + `20×20px` 圆形清除按钮（内含 `12×12` `×` SVG、`::before { inset: -8px }` 扩热区）。
  - **悬停浮卡 `.hover-card`**（无选区且非拖拽悬停某柱时显示）：`border-radius: 8px; border: 1px solid var(--border-strong); background: var(--bg); padding: 4px 8px; font-size: 11px; line-height: 1.35; gap: 2px;` 两行文字：`{low} to {high}`（`--muted-fg`）与 `{count} days · {share}%`（`--fg`），列间切换采用临界阻尼弹簧平滑滑移（`k=700, d=50, m=0.5`）。
  - **底部 X 轴刻度 `.axis-ticks`**：`position: absolute; left: 0; right: 0; top: 100%; margin-top: 8px; height: 16px; font-family: var(--font-mono); font-size: 11px; line-height: 16px; color: var(--muted-fg);` 显示 `-4%`、`-2%`、`0%`、`+2%`、`+4%`，各自按 `left: ((tick - (-5)) / 10) * 100%` 并 `translateX(-50%)` 定位。
- **底部四列统计 `<dl class="stats-grid">`**（移动端 `≤ 639px` 自动两列）：
  - `display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; border-top: 1px solid var(--border); padding-top: 16px; font-size: 12px; line-height: 16px;`
  - `<dt>` 颜色 `--muted-fg`，`margin-bottom: 6px`；`<dd>` 等宽 `font-weight: 500`：
    1. `Count`：`count.toLocaleString('en-US')`
    2. `Frequency`：无选区 `All`；`share >= 0.5` 显示 `{Math.round(share*100)}%`；否则 `1 in {Math.round(1/share)}`
    3. `Mean`：带符号百分比（`Intl.NumberFormat('en-US', { maximumFractionDigits: 2, signDisplay: 'exceptZero' })` + `%`）
    4. 无选区显示 `Span` / `2000 to 2026`；有选区显示 `Peak year` / `{year} · {count}`

## 4. 确定性数据生成与 50 柱装箱模型（务必精确一致）

- **Mulberry32 伪随机数（seed = `7`）**：
  ```js
  state = (state + 0x6d2b79f5) | 0;
  mix = Math.imul(state ^ (state >>> 15), 1 | state);
  mix = (mix + Math.imul(mix ^ (mix >>> 7), 61 | mix)) ^ mix;
  return ((mix ^ (mix >>> 14)) >>> 0) / 4294967296;
  ```
- **日期遍历**：从 `Date.UTC(2000, 0, 3)` 到 `Date.UTC(2026, 11, 18)` 逐日步进 `86400000ms`，跳过周六/周日（`getUTCDay() === 0 || 6`），共 **7,035** 个点（年份 `2000`–`2026`，共 27 年）。
- **波动率表 `STORMY`**：`{ 2000: 1.3, 2001: 1.4, 2002: 1.6, 2003: 1.1, 2008: 2.6, 2009: 1.7, 2010: 1.1, 2011: 1.4, 2015: 1.0, 2018: 1.1, 2020: 2.1, 2022: 1.5 }`，其余年份默认 `0.8`。
- 每个工作日按顺序抽取 3 次随机数：
  1. `u1 = random() || 1e-9`，`u2 = random()` → `normal = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)`
  2. `shock = random() < 0.04 ? 2.4 : 1`
  3. `value = 0.04 + normal * (STORMY[year] ?? 0.8) * shock`
- **固定值域 `[-5, 5]` 与 50 柱装箱**：
  - `targetBins = 48`，`span = 10`，`raw = 10 / 48 = 0.208333...`，按 `[1, 2, 2.5, 5, 10] * 10^floor(log10(raw))` 找首个 `>= raw * 0.8` 得 `step = 0.2`，于是共 **`50` 柱**（索引 `0..49`，每柱宽 `0.2%`，范围 `[-5, -4.8)` … `[4.8, 5]`；超界点归入首尾边缘柱）。
  - X 轴主刻度 `niceDomain(-5, 5, 6)` 得 `step = 2`，刻度为 `[-4, -2, 0, 2, 4]`。
  - 验证锚点：当 `?select=0,14&released=1&static=1`（即 `bin ∈ [0, 14)`，对应 `Below -2.2%`）：
    - `Count` = `272`，`Frequency` = `1 in 26`，`Mean` = `-3.2%`，`Peak year` = `2008 · 50`，副文 = `About 10 a year, 272 days in all`。

## 5. Canvas 2D 网格排布、流体弹簧与批量绘制

- `PAD = 6`，`DOT_FILL = 0.38`，`SHADES = 12`。
- **网格适配 `fitGrid(width, height, count, maxPitch = Infinity)`**：
  - `ideal = Math.min(maxPitch, Math.sqrt((width * height) / Math.max(1, count)))`
  - `perRow = Math.max(1, Math.ceil(width / Math.max(ideal, 0.5)))`
  - `pitch = width / perRow`，圆点半径 `r = Math.max(0.5, pitch * 0.38)`。
- **直方图排布 `histogramLayout(width, base = height - 1, availHeight = height - 12)`**：
  - `colW = width / 50`，按 `maxCount` 算统一 `pitch / perRow`，每点 `x = bin * colW + (slot % perRow + 0.5) * pitch`，`y = base - (floor(slot / perRow) + 0.5) * pitch`。
- **时间轴排布 `timelineLayout`（释放态）**：
  - 未选中点压缩至底部矮直方图（`base = height - 1`，`histHeight = height * 0.34`）。
  - 选中点按 27 个年份（`yearColW = width / 27`，`usable = yearColW * 0.84`）堆叠在中线 `timelineBase = height * 0.5` 之上（可用高 `timelineBase * 0.92`，`maxPitch = homePitch * 3`），列内居中：`left = yrIdx * yearColW + (yearColW - perRow * pitch) / 2`，`x = left + ((slot % perRow) + 0.5) * pitch`，`y = timelineBase - (floor(slot / perRow) + 0.5) * pitch`。
- **每点伪随机噪声**：`noise(n) = fract(Math.sin(n * 12.9898) * 43758.5453)`。
- **临界阻尼弹簧与旋涡流体**：
  - 入场雨落（`RAIN_SPREAD = 0.75`）；刷选命中瞬间上跳（`HOP = 260 px/s`）；倾倒时间轴（`POUR_OUT = [6.5, 10]`, `OUT_SPREAD = 0.65`）与回流（`POUR_BACK = [10, 7]`, `BACK_SPREAD = 0.35`）；跟随引导点（`FOLLOW_RATE = 18`）叠加正弦/余弦共享流场（`swell = height * 0.075`）。
- **12 档透明 `Path2D` 批量绘制**：
  - DPR 适配 `Math.min(window.devicePixelRatio || 1, 2)`。
  - `r < 1.1` 用 `path.rect(x - r, y - r, r * 2, r * 2)`，否则 `path.arc(x, y, r, 0, Math.PI * 2)`。
  - 未选中点（`fgColor`）：`baseAlpha = 0.5 - 0.32 * sim.dim`，`alpha = (baseAlpha + (0.92 - baseAlpha) * sim.lit[i]) * (1 - heat)`。
  - 选中红点（`#ef4444`）：`loose = (sim.away && sim.stream[i]) ? sim.travel[i] : 1`，`alpha = heat * (noise(i + 0.5) < 0.35 ? 1 - 0.42 * loose : 1)`（注意在 `?static=1` 直接落定态中 `sim.stream[i] === 0`，故 `loose = 1`，呈现 35% 浅红 + 65% 纯红的灵动双阶质感）。
  - 深色模式下流飞中的点叠加 `globalCompositeOperation = 'lighter'` 发光（`glow = travel * heat`，`alpha = glow * 0.4`，`1.5r` 方点）。
  - **时间轴中线与年份刻度**（`sim.axis > 0.01`）：`1px` 细线于 `timelineBase + 1`（`alpha = axis * 0.12`）；年份标签每 `5` 年一个（`2000`, `2005`, `2010`, `2015`, `2020`, `2025`，`minGap = 44px` 匹配 `[1,2,5,10,20,50,100]`），`11px` 等宽字于 `timelineBase + 6`（`alpha = axis * 0.6`，`textAlign = 'center'`, `textBaseline = 'top'`）。
  - **画布选区框**（有选区且未释放）：填充 `alpha * 0.04`，四角 L 形角标（臂长 `min(8, w/2, h/2)`，线宽 `1.5`，`alpha * 0.75`），左右中点圆头拖拽握柄（长 `min(18, h - arm*2 - 6)`，线宽 `3`）。

## 6. 指针拖拽、键盘与 URL 参数

- 指针拖拽：空白处按下拖出选区，松手自动倾倒至时间轴（`released = true`）；点 `Put back` 退回直方图框选态，可拖左右边缘调整（跨过对侧自动交换，边缘命中容差鼠标 8px / 触屏 18px）或拖框体平移，单击未移动清空选区。
- 键盘与无障碍：内置两枚 `.sr-only` `<input type="range" min="0" max="49">` 调整起止柱（聚焦时 `.plot-area` 显示 `2px solid var(--focus-ring)` `outline-offset: 4px`），`Escape` 清空选区；内置 `.sr-only` 数据汇总 `<table>`。
- `prefers-reduced-motion: reduce`：跳过雨落与流体飞散，直接落定。
- URL 参数：`?theme=light|dark`、`?select=lo,hi`、`?released=1`、`?hover=i`、`?static=1`（立即调用 `finishSim` 静止落定）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?select=0,14&released=1&static=1`，浅色模式。
