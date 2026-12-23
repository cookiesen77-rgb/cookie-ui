# 平滑贝塞尔转化漏斗图（Funnel Chart）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Funnel Chart（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `display=swap`，禁止 `* Variable` 及白名单外系统字体）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 在页面内提供不可见预热节点（覆盖 4 个字重）并调用 `document.fonts.load` 预热。若对 `Inter` 汇总文本开启 `tabular-nums`，规则内标注 `/* tnum-checked: Inter comma spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。全部样式类统一使用 `.fnl-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`，`--pill-bg: rgba(252, 252, 252, 0.85)`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--seg-thumb: #2a2a2a`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.35)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`，`--pill-bg: rgba(21, 21, 21, 0.85)`

## 3. 中性批次数据集与无缝贝塞尔漏斗公式

- 5 个阶段与色板（顺序固定）：
  - `LABELS = ["Visitors", "Signed up", "Activated", "Started trial", "Subscribed"]`
  - `COLORS = ["#1d4ed8", "#0285f7", "#0ea5e9", "#06b6d4", "#14b8a6"]`
- 3 组示例批次 `COHORTS`：
  - Cohort `0`：`[24000, 15600, 10800, 7200, 4320]`（Overall `18.0%`，`24,000 → 4,320 people`）
  - Cohort `1`：`[28000, 18200, 13650, 9100, 6370]`（Overall `22.8%`，`28,000 → 6,370 people`）
  - Cohort `2`：`[22000, 13200, 7920, 4752, 2376]`（Overall `10.8%`，`22,000 → 2,376 people`）
- 指标计算：
  - `proportion = value / max(values)`
  - `conversion = (value / first) * 100`（格式化 `toFixed(1) + "%"`）
  - `stepConversion = index > 0 ? (value / prev) * 100 : null`
  - `change = index > 0 ? value - prev : null`（数字格式化 `toLocaleString("en-US", { maximumFractionDigits: 2 })`）
- 精确无缝三次贝塞尔轮廓（`viewBox="0 0 1000 500"`, `preserveAspectRatio="none"`）：
  ```js
  function funnelPathPoints(proportions, index, direction) {
    const value = proportions[index];
    const top = index === 0 ? value : (proportions[index - 1] + value) / 2;
    const bottom = index === proportions.length - 1 ? value : (value + proportions[index + 1]) / 2;
    const start = index / proportions.length;
    const end = (index + 1) / proportions.length;
    const middle = (start + end) / 2;
    const quarter = (end - start) / 4;
    const pt = (cross, along) =>
      direction === "vertical" ? [cross * 1000, along * 500] : [along * 1000, cross * 500];
    const left = (w) => 0.5 - w * 0.46;
    const right = (w) => 0.5 + w * 0.46;
    return [
      pt(left(top), start), pt(right(top), start),
      pt(right(top), start + quarter), pt(right(value), middle - quarter), pt(right(value), middle),
      pt(right(value), middle + quarter), pt(right(bottom), end - quarter), pt(right(bottom), end),
      pt(left(bottom), end),
      pt(left(bottom), end - quarter), pt(left(value), middle + quarter), pt(left(value), middle),
      pt(left(value), middle - quarter), pt(left(top), start + quarter), pt(left(top), start),
    ];
  }
  // d = `M${p[0]} L${p[1]} C${p[2]} ${p[3]} ${p[4]} C${p[5]} ${p[6]} ${p[7]} L${p[8]} C${p[9]} ${p[10]} ${p[11]} C${p[12]} ${p[13]} ${p[14]} Z`
  ```

## 4. 页面布局与精确几何

- **居中舞台 `.fnl-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 479px)`：`padding: 24px 12px;`）。
- **主容器 `.fnl-shell`**：`width: 100%; max-width: 768px; min-width: 0; display: flex; flex-direction: column; gap: 24px;`
- **顶部栏 `.fnl-header`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;`
  - 左侧：`<h1 class="fnl-title">From first visit to first payment</h1>`（`margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--fg);`）、`<p class="fnl-subtitle">Product conversion · Sample cohorts</p>`（`margin: 4px 0 0; font-size: 12px; line-height: 16px; color: var(--muted-fg);`）。
  - 右侧：`Next cohort` 按钮 `.fnl-next-btn`（`height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--border); background: transparent; color: var(--fg); font-size: 12px; line-height: 16px; font-weight: 500; display: inline-flex; align-items: center; gap: 8px;`），左侧内嵌 `14×14px` 自绘双弧箭头 SVG（`viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`，点击时顺时针旋转 `360deg` `320ms EASE_OUT`）。
- **方向切换胶囊 `<fieldset aria-label="Funnel direction" class="fnl-dir">`**（`border: 0; margin: 0; padding: 0; align-self: flex-start;`）：
  - 轨道 `.fnl-dir-track`：`position: relative; display: inline-flex; align-items: center; gap: 4px; padding: 4px; border-radius: 9999px; background: var(--muted); border: 1px solid var(--border);`
  - 滑块 `.fnl-dir-thumb`：`position: absolute; top: 4px; bottom: 4px; left: 0; border-radius: 9999px; background: var(--seg-thumb); box-shadow: var(--seg-shadow); pointer-events: none;`，由 `SPRING_LAYOUT (360, 32, 0.6)` 驱动 `translateX` 与 `width`。
  - 选项按钮 `.fnl-dir-btn`：`Vertical` / `Horizontal`（`height: 28px; padding: 0 12px; border-radius: 9999px; border: 0; background: transparent; font-size: 12px; line-height: 16px; font-weight: 500;`，选中 `color: var(--fg)`，未选中 `color: var(--muted-fg)`）。
- **漏斗图区块 `<section aria-label="Conversion funnel" class="fnl-chart">`**（`display: flex; flex-direction: column; gap: 24px; width: 100%; min-width: 0;`）：
  - **绘图块 `.fnl-plot-block`**：`display: flex; flex-direction: column; gap: 20px; min-width: 0;`
    - 横向滚屏保护容器 `.fnl-scroll`：`overflow-x: auto; width: 100%; max-width: 100%;`
    - 绘图舞台 `.fnl-plot`：`position: relative; width: 100%;` — Vertical：`height: 360px; min-width: 240px;`；Horizontal（`.is-horizontal`）：`height: 300px; min-width: 550px;`。
    - `<svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true" class="fnl-svg">` 渲染 5 条阶段 `<path>`。
    - `<ol aria-label="Funnel stages" class="fnl-stages">`（`position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; display: grid;`，Vertical 为 `grid-template-rows: repeat(5, 1fr); grid-template-columns: 1fr;`，Horizontal 为 `grid-template-rows: 1fr; grid-template-columns: repeat(5, 1fr);`）：
      - 每格 `<button type="button" class="fnl-stage-btn">`：铺满格，`display: flex; align-items: center; justify-content: center; border: 0; padding: 0; background: transparent; cursor: pointer;`；悬停或激活态（`.is-active`）背景 `color-mix(in srgb, var(--fg) 5%, transparent)`；`:focus-visible` 内描边 `box-shadow: inset 0 0 0 2px var(--focus-ring);`。
      - 居中数值胶囊 `.fnl-badge`：`display: inline-flex; align-items: center; justify-content: center; border-radius: 9999px; background: var(--pill-bg); color: var(--fg); padding: 4px 8px; font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap;`（如 `24,000`、`15,600`、`10,800`、`7,200`、`4,320`）。
    - **图例条 `.fnl-legend`**：`display: flex; flex-wrap: wrap; justify-content: center; column-gap: 24px; row-gap: 12px;`，每项 `display: inline-flex; align-items: center; gap: 8px; font-size: 12px; line-height: 16px;`（`8×8px` 圆形色点 + 阶段名 `--fg` + 起始转化率 `JetBrains Mono 11px/16px --muted-fg`）。
  - **汇总底栏 `.fnl-summary`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid var(--border); padding-top: 16px; font-size: 12px; line-height: 16px;`
    - 左：`24,000 → 4,320 people`（`--muted-fg`）
    - 右：`Overall conversion`（`--muted-fg`）+ `margin-left: 8px` 总体转化率 `18.0%`（`JetBrains Mono`, `font-weight: 500`, `tabular-nums`, `--fg`）。
- **底部提示 `.fnl-hint`**：`<p>Inspect a stage to see conversion and drop-off</p>`（`margin: 0; text-align: center; font-size: 11px; line-height: 16px; color: var(--muted-fg);`）。
- **悬浮详情卡 `.fnl-tooltip`**（`role="tooltip"`, `position: fixed; top: 0; left: 0; z-index: 40; pointer-events: none;`）：
  - `max-width: min(260px, calc(100vw - 16px)); border-radius: 13px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 8px 12px; box-shadow: var(--tooltip-shadow);`
  - 锚定定位：以当前激活阶段胶囊 `.fnl-badge` 的外接矩形 `bRect` 为锚点，`x = bRect.left + bRect.width / 2 - ttW / 2`，`y = bRect.top - ttH - 8`（若 `y < 8` 则翻至胶囊下方 `bRect.bottom + 8`），横纵均夹紧在视口内留 `8px` 边距，以 `translate3d(Math.round(x)px, Math.round(y)px, 0)` 定位。
  - 内容 `.fnl-tt-body`（`display: flex; flex-direction: column; gap: 6px; font-size: 12px; line-height: 16px; white-space: nowrap;`）：
    1. 阶段名（`--muted-fg`），如 `Activated`
    2. 350ms 滚动计数（`JetBrains Mono`, `font-weight: 500`, `--fg`, `tabular-nums`），如 `10,800 people`
    3. （仅 `index > 0`）`69.2% from previous stage`（`--fg`）
    4. （仅 `index > 0`）`4,800 dropped`（若增量为正则 `gained`，`--muted-fg`）
    5. `45.0% of starting total`（`--muted-fg`）

## 5. 曲线形变、交互与降级

1. **无缝 15 点贝塞尔同步插值**：切换 Cohort 或 Vertical / Horizontal 时，在 `280ms` 内按 `EASE_OUT ([0.16, 1, 0.3, 1])` 同步插值全部 5 条路径的 15 组坐标，确保相邻共享边界严丝合缝，结束后立即停止 `rAF`（静止 500ms 内 `0` 空转）。
2. **`SPRING_LAYOUT (360, 32, 0.6)`**：驱动方向切换胶囊滑块；悬停/聚焦切换阶段时触发 `350ms` 计数平滑滚动。
3. **键盘与无障碍**：阶段列表按当前方向支持 `ArrowUp`/`ArrowDown`（垂直）或 `ArrowLeft`/`ArrowRight`（水平）及 `Home`/`End` 循环漫游，`Escape` 关闭浮卡；方向按钮支持左右键切换；窄屏水平模式通过 `.fnl-scroll` 内部横滚保证文档零横向溢出。
4. **`prefers-reduced-motion: reduce`**：跳过路径插值、图标旋转、弹簧与数字滚动，即时落定且零空转 `rAF`。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过所有形变、弹簧与滚动动画，首帧静止落定。
- `?direction=vertical|horizontal`（默认 `vertical`）。
- `?cohort=0|1|2`（默认 `0`）。
- `?active=<stageNameOrIndex>`（如 `Activated` 或 `2`，预高亮对应阶段格并展开悬浮详情卡）。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&direction=horizontal&cohort=0&active=Activated`，浅色模式。
