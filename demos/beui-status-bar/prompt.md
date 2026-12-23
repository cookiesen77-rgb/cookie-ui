# 48 日服务状态历史条（Status Bar）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Status Bar（MIT License，`Copyright (c) 2026 Saurabh Chauhan`）。在 `<head>` 顶部保留简洁 MIT 改写注释与上游页面 `https://beui.dev/charts/status-bar`、`https://github.com/starc007/ui-components` 出处。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 初始化时调用 `document.fonts.load('400 14px Inter')` 与 `document.fonts.load('500 14px Inter')` 并放置隐藏预热节点，确保 `document.fonts` 全部 `loaded`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色。`<head>` 内联脚本**只读取 `?theme=light|dark`** 设置 `html[data-theme]`（严禁读 `?scheme=`）。所有类名统一使用 `.sbr-` 前缀（严禁 `--ink*`、`--toast*`）。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.10)`，`--bar-ring: rgba(23, 23, 23, 0.60)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`
- 状态色：`--st-operational: #059669`、`--st-degraded: #d97706`、`--st-outage: #e11d48`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted: #242424`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.10)`，`--bar-ring: rgba(242, 242, 242, 0.65)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`
- 状态色：`--st-operational: #059669`、`--st-degraded: #d97706`、`--st-outage: #e11d48`

## 3. 确定性 48 日数据集

- 48 天 UTC 日期序列：`i = 0..47`，`Date.UTC(2026, 7, 21 + i)`（`2026-08-21` 至 `2026-10-07`），`en-US` UTC 格式化为 `month: 'short', day: 'numeric'`（首日 `Aug 21`，第 8 项 `Aug 29`，第 23 项 `Sep 13`，末 3 日 `Oct 5 / Oct 6 / Oct 7`）。
- **API 状态序列**：
  - 正常态：`i === 8`（`Aug 29`）为 `degraded` / `"Elevated response times for 12 minutes."`；其余 47 天均为 `operational` / `"All checks passed."`。
  - 模拟故障态（`incident === true`）：保持所有日期 `id` 不变，仅覆盖末 3 天（通过双层颜色交叉淡换）：
    - `i === 45`（`Oct 5`）：`degraded` / `"Elevated response times."`
    - `i === 46`（`Oct 6`）：`outage` / `"Requests failed for 4 minutes."`
    - `i === 47`（`Oct 7`）：`degraded` / `"Elevated response times."`
  - 摘要文案：正常态 `Operational`，故障态 `Degraded`。
- **Website 状态序列**：全部 48 天均为 `operational` / `"All checks passed."`，摘要文案 `Operational`。
- **3 态图例**：`Operational (#059669)`、`Degraded (#d97706)`、`Outage (#e11d48)`。

## 4. 页面布局与精确几何

- **居中舞台 `.sbr-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 20px; background: var(--bg); color: var(--fg);`
- **主容器 `.sbr-shell`**：`width: 100%; max-width: 672px; min-width: 0; display: flex; flex-direction: column; gap: 24px;`
- **顶栏 `.sbr-toolbar`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;`
  - 左侧文案：`48 days of status`（`font-size: 14px; line-height: 20px; color: var(--muted-fg);`）。
  - 右侧按钮组（`display: flex; gap: 4px;`）：2 枚 ghost 小按钮 `.sbr-btn`（`height: 32px; padding: 0 12px; border-radius: 9999px; border: 0; background: transparent; font-size: 13px; line-height: 18px; font-weight: 500; color: var(--fg);`，悬停 `background: var(--muted);`，按压 `scale(0.96)`）：
    1. `Replay`（重播 48 格波浪入场）
    2. `Simulate incident` / `Resolve incident`（切换 API 末 3 日故障并交叉淡换色层）
- **状态区块 `.sbr-section`**（`display: flex; flex-direction: column; gap: 12px;`；第二块 `Website` 带 `border-top: 1px solid var(--border); padding-top: 24px;`）：
  - 标题行 `.sbr-row-head`：`display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 14px; line-height: 20px;`（左 `font-weight: 500; color: var(--fg);`，右 `color: var(--muted-fg);`）。
  - 绘图区 `.sbr-plot`：`display: flex; flex-direction: column; gap: 6px; min-width: 0;`
    - **44px 命中轨道 `.sbr-track`**：`position: relative; height: 44px; border-radius: 6px;`（`:has(:focus-visible)` 显 `outline: 2px solid var(--focus-ring); outline-offset: 4px;`）。
    - **48 根胶囊条 `.sbr-bars`**：`display: flex; height: 100%; align-items: center; gap: 4px;`（`@media (max-width: 639px)` 改 `gap: 2px;` 确保 `390×844` 零溢出）。
      - 单条 `.sbr-bar`：`position: relative; display: block; height: 32px; min-width: 0; flex: 1; border-radius: 9999px; transform-origin: center bottom;`（静止态**不设**持久 `will-change: transform, opacity`，避免 48 根窄柱各自独立合成层导致亚像素边缘偏移）。
      - 色彩层 `.sbr-bar-fill`：`position: absolute; inset: 0; border-radius: inherit;`，状态切换时旧层 `120ms` 淡出、新层 `160ms` 淡入（`cubic-bezier(0.16, 1, 0.3, 1)`）。
      - 激活外环 `.sbr-bar-ring`：`position: absolute; inset: -2px; border-radius: inherit; box-shadow: 0 0 0 1px var(--bar-ring); opacity: 0 → 1`（`100ms`）。
    - **隐藏交互滑轨 `<input type="range" min="0" max="47" step="1">`**（`position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: crosshair;`）：
      - 细指针悬停/滑移或触屏按住拖动按 `(clientX - rect.left) / rect.width` 映射 `0..47` 索引实时打开浮卡与激活环；键盘聚焦支持 `ArrowLeft/Right/Up/Down/Home/End` 巡检与 `Escape` 关闭，实时更新 `aria-valuetext`；双图浮卡全局互斥。
    - **首尾日期标注 `.sbr-ends`**：`display: flex; justify-content: space-between; gap: 16px; font-size: 12px; line-height: 16px; color: var(--muted-fg);`（`Aug 21` 与 `Oct 7`）。
- **底部图例 `.sbr-legend`**（位于 Website 区块底部，`padding-top: 8px; margin: 0; padding-left: 0; list-style: none; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; font-size: 12px; line-height: 16px; color: var(--muted-fg);`）：每项含 `width: 6px; height: 12px; border-radius: 9999px;` 竖胶囊色条与状态名称。
- **悬浮提示卡 `.sbr-tooltip`**（`role="tooltip"`, `position: fixed; z-index: 40; pointer-events: none;`）：
  - 锚定于激活柱水平中心 `anchorX = rect.left + ((activeBarIndex + 0.5) / 48) * rect.width`（水平钳位 `left = Math.max(8, Math.min(anchorX - tipW / 2, window.innerWidth - tipW - 8))`），纵向定位 `top = rect.top - 4 - tipH`（若 `< 8px` 自动翻至下方 `rect.bottom + 4`），直接设置 `style.left = Math.round(left) + 'px'` 与 `style.top = Math.round(top) + 'px'`（关闭态设 `[hidden] { display: none; }`，不用 `translate3d` 移出屏外）。
  - 样式：`max-width: 256px; border-radius: 13px; border: 1px solid var(--border); background: var(--tooltip-bg); padding: 6px 12px; font-size: 12px; line-height: 16px; color: var(--fg); box-shadow: var(--tooltip-shadow);`
  - 内部纵向 3 行（`gap: 4px`）：日期（`var(--muted-fg)`）、状态行（`6×6px` 状态圆点 + `gap: 8px` + `font-weight: 500` 状态名）、详情说明（`var(--muted-fg)`）。首次入场 `180ms`（`opacity 0→1, scale 0.97→1`），退场 `120ms`，连续滑移即时更新。
- **无障碍隐藏数据表 `.sbr-sr-only`**：每个区块用 `<div class="sbr-sr-only">` 包裹完整 48 行 `<table>`（Period / Status / Details），不可把 `.sbr-sr-only` 直接加在 `<table>` 上（否则 `display: table` 会忽略 `width: 1px` 并在 `390×844` 窄屏撑出横向溢出）；同时 `html, body` 设 `overflow-x: clip;`。

## 5. 物理波浪入场、性能与 URL 参数

- **波浪入场**：跨度 `ENTRANCE_SPAN = 180ms`，第 `i` 条延迟 `(i / 47) * 180ms`，透明度 `240ms cubic-bezier(0.16, 1, 0.3, 1)`，纵向形变 `translateY(4px) scaleY(0.9) → translateY(0px) scaleY(1)` 由 `SPRING_PRESS (k=500, d=30, m=0.6)` 物理弹簧驱动；收敛后立刻停 `rAF`（静止与 `?static=1` 严格 `0` 空转 `rAF`）；`prefers-reduced-motion: reduce` 跳过形变直接淡入或落定。
- URL 参数：`?theme=light|dark`、`?static=1`、`?incident=1`、`?inspect=<api|website>:<0..47>`。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?static=1&incident=1&inspect=api:23`，浅色模式（展示 `Simulate incident` 激活后的 3 态色彩、`Resolve incident` 按钮，以及居中无遮挡的 `Sep 13 · Operational · All checks passed.` 悬浮读数卡）。
