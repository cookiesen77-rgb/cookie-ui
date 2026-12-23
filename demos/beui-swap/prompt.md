# 多池算力积分兑换卡（Compute Unit Swap）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN / 外部图片），改写自 beUI Swap（MIT License，`Copyright (c) 2026 Saurabh Chauhan`）。在 `<head>` 顶部保留简洁 MIT 改写注释与上游仓库 `https://beui.dev/blocks/swap`、`https://github.com/starc007/ui-components` 出处。

**强制中性化**：全部资产与网络一律使用虚构工作室 / 算力积分单位（`ARC / VLT / NRD / SOLA` 等）与虚构算力池（`Helios / Solara / Vega / Orbit / Cinder / Prism / Kestrel / Nova`），零真实加密货币品牌、零钱包/券商词与 `0x`/`.eth`/`.sol` 格式；全部徽章与图标均用原创内联几何 SVG 自绘。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁 `* Variable`）：
- `Inter`：`wght@400;500;600`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 5 个字重并放置隐藏预热节点，确保 `document.fonts` 全部 `loaded`。
- 凡在非等宽字体规则内启用 `font-variant-numeric: tabular-nums;`，必须在规则体内写明 `/* tnum-checked: Inter tabular-nums verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色及 `html[data-theme="dark"]` 强制深色。`<head>` 内联脚本**只读取 `?theme=light|dark`** 设置 `html[data-theme]`（严禁读 `?scheme=`）。所有类名统一使用 `.swp-` 前缀（严禁 `--ink*`、`--toast*`）。

**浅色主题**：
- `--bg: #fcfcfc`，`--card: #f7f7f7`，`--field-bg: rgba(252, 252, 252, 0.72)`
- `--fg: #171717`，`--muted: #ececec`，`--muted-hover: rgba(236, 236, 236, 0.7)`，`--muted-fg: #6b6b6b`，`--muted-placeholder: rgba(107, 107, 107, 0.62)`
- `--primary: #171717`，`--primary-fg: #fcfcfc`，`--primary-hover: rgba(23, 23, 23, 0.9)`
- `--border: rgba(23, 23, 23, 0.10)`，`--border-soft: rgba(23, 23, 23, 0.08)`，`--border-card: rgba(23, 23, 23, 0.08)`，`--border-active: rgba(23, 23, 23, 0.22)`
- `--danger-border: rgba(225, 29, 72, 0.45)`，`--success: #059669`
- `--scrim: rgba(252, 252, 252, 0.55)`，`--sheet-shadow: 0 20px 50px -12px rgba(0, 0, 0, 0.22)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`
- `--pool-helios-bg: #171717`，`--pool-helios-fg: #fcfcfc`

**深色主题**：
- `--bg: #151515`，`--card: #1c1c1c`，`--field-bg: rgba(21, 21, 21, 0.55)`
- `--fg: #f2f2f2`，`--muted: #262626`，`--muted-hover: rgba(38, 38, 38, 0.8)`，`--muted-fg: #949494`，`--muted-placeholder: rgba(148, 148, 148, 0.62)`
- `--primary: #f2f2f2`，`--primary-fg: #151515`，`--primary-hover: rgba(242, 242, 242, 0.9)`
- `--border: rgba(255, 255, 255, 0.10)`，`--border-soft: rgba(255, 255, 255, 0.08)`，`--border-card: rgba(255, 255, 255, 0.08)`，`--border-active: rgba(242, 242, 242, 0.24)`
- `--danger-border: rgba(251, 113, 133, 0.48)`，`--success: #10b981`
- `--scrim: rgba(21, 21, 21, 0.55)`，`--sheet-shadow: 0 24px 60px -12px rgba(0, 0, 0, 0.65)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`
- `--pool-helios-bg: #f2f2f2`，`--pool-helios-fg: #151515`

## 3. 中性虚构数据与几何 SVG 徽章

**8 个算力池（`POOLS`）**：
1. `helios`（`Helios`，底 `var(--pool-helios-bg)`、前景色 `var(--pool-helios-fg)`，几何四角菱星 `viewBox="0 0 12 12"`）
2. `solara`（`Solara`，底 `#0284c7`，白，双斜杠 `M3.2 9.1 5.8 2.9M6.2 9.1 8.8 2.9`）
3. `vega`（`Vega`，底 `#059669`，白，倒 V 折线）
4. `orbit`（`Orbit`，底 `#4f46e5`，白，圆环+中心点）
5. `cinder`（`Cinder`，底 `#d97706`，白，缺口圆弧）
6. `prism`（`Prism`，底 `#7c3aed`，白，正三角形）
7. `kestrel`（`Kestrel`，底 `#0d9488`，白，菱形）
8. `nova`（`Nova`，底 `#e11d48`，白，八向十字星）

**20 个算力积分单位（`UNITS`）**，默认 `from = "helios-arc"`、`to = "solara-sola"`、`amount = "1"`：
- Popular（6）：`helios-arc` (`ARC` / `Arc Compute`, bal `1.245`, usd `3142`)、`helios-vlt` (`VLT` / `Volt Credits`, bal `0.5`, usd `3142`)、`helios-nrd` (`NRD` / `Nord Standard`, bal `4521`, usd `1`)、`helios-crx` (`CRX` / `Core Reserve`, bal `2100`, usd `1`)、`helios-flx` (`FLX` / `Flux Quota`, bal `800`, usd `1`)、`helios-qnt` (`QNT` / `Quanta Block`, bal `0.04`, usd `96000`)
- Trending（4，带 `routeId`）：`helios-lnk` (`LNK` / `Link Relay`, bal `120`, usd `22`, `pool:51...86ca`)、`helios-azr` (`AZR` / `Azura Mesh`, bal `0`, `pool:a2...62d2`)、`helios-cfg` (`CFG` / `Config Node`, bal `0`, `pool:cc...8a94`)、`helios-ond` (`OND` / `Onda Frame`, bal `0`, `pool:fa...9be3`)
- 其余池（10）：`solara-sola` (`SOLA` / `Sola Render`, bal `12.4`, usd `168`)、`solara-nrd` (`NRD`, bal `985.32`, usd `1`)、`vega-arc` (`ARC`, bal `0.65`, usd `3142`)、`vega-nrd` (`NRD`, bal `1200`, usd `1`)、`orbit-orb` (`ORB` / `Orbit Batch`, bal `800`, usd `0.95`)、`orbit-arc` (`ARC`, bal `0.32`, usd `3142`)、`cinder-cnd` (`CND` / `Cinder Pass`, bal `450`, usd `2.8`)、`prism-prs` (`PRS` / `Prism Cache`, bal `1500`, usd `0.75`)、`kestrel-kst` (`KST` / `Kestrel Burst`, bal `0`, usd `620`)、`nova-nva` (`NVA` / `Nova Queue`, bal `0`, usd `38`)

**组合徽章 `.swp-badge`**（字段按钮 `28×28`、Popular 胶囊 `22×22`、列表 `32×32`）：
- 主圆 `.swp-badge-main`：`position: absolute; inset: 0; border-radius: 50%; border: 1px solid var(--border); background: var(--bg); color: var(--fg);` 内嵌 `viewBox="0 0 20 20"` 原创几何 SVG：
  - `ARC`：双同心半圆弧 + 底部圆点（`M4.5 13.5a5.5 5.5 0 0 1 11 0`、`M7.2 13.5a2.8 2.8 0 0 1 5.6 0`、`circle cx=10 cy=13.5 r=1.35`）
  - `SOLA`：中心圆环（`cx=10 cy=10 r=3.1`）配 8 向放射短线
  - 其余单位各用简洁几何图形（闪电折线、北极星、双菱方框、三波纹、六边形等）。
- 右下角小池标 `.swp-badge-pool`：直径 `Math.round(size * 0.42)`（字段 `12×12`），`right: -2px; bottom: -2px; border-radius: 50%; border: 2px solid var(--card);`，填充对应池色并内嵌 `viewBox="0 0 12 12"` 池几何符号。

## 4. 页面布局与精确几何

- **居中舞台 `.swp-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg);`
- **主卡片 `.swp-card`**：`position: relative; isolation: isolate; width: 100%; max-width: 420px; overflow: hidden; border-radius: 24px; border: 1px solid var(--border-card); background: var(--card);`
- **顶栏 `.swp-header`**：`height: 48px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-soft); padding: 0 12px;`
  - 左标题：`Swap`（`padding: 0 8px; font-size: 14px; line-height: 20px; font-weight: 500; letter-spacing: -0.01em;`）。
  - 右设置钮：`32×32px` 圆形，内联 `16×16` 齿轮 SVG（`aria-label="Settings"`），点击用 `grid-template-rows: 0fr → 1fr` 展开/收起容差条（`0.10% / 0.50% / 1.00%`，默认收起且选中 `0.50%`）。
- **内容区 `.swp-body`**：`display: flex; flex-direction: column; gap: 6px; padding: 16px;`
- **兑换字段卡 `.swp-field`**：`position: relative; border-radius: 16px; border: 1px solid var(--border-soft); background: var(--field-bg); padding: 14px;`
  - 顶标签 `.swp-field-label`：`margin: 0 0 8px; font-size: 11px; line-height: 15px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted-fg);`（`YOU PAY` / `YOU GET`）。
  - 主行 `.swp-field-main`：`display: flex; align-items: center; justify-content: space-between; gap: 12px;`
    - 左侧数值区：`from` 为 `<input inputmode="decimal">`、`to` 为只读展示（均 `height: 36px; font-size: 24px; line-height: 32px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums;`）；默认 `1` → `18.702381`（数值格式化：`>=1000` 保留最多 2 位小数并千分位，否则最多 6 位小数）。报价中（450ms）输出值降透 `0.55` + `blur(2px)` 并在右侧显示 `16×16` 旋转加载圈。
    - 估值行 `.swp-usd`：`margin: 4px 0 0; font-size: 11px; line-height: 16px; color: var(--muted-fg);` 显示 `≈ $3,142`。
    - 右侧单位触发钮 `.swp-unit-btn`：`height: 40px; padding: 0 10px 0 5px; border-radius: 9999px; border: 1px solid var(--border); background: var(--card); display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500;` 含 `28px` 徽章 + symbol（`ARC` / `SOLA`）+ `14×14` `ChevronDown`。
  - 底行 `.swp-field-meta`：`margin-top: 8px; min-height: 20px; display: flex; align-items: center; justify-content: space-between; font-size: 11px; line-height: 16px; color: var(--muted-fg);`
    - 左侧：`12×12` 内联层叠仓 SVG + 余额 + `· {pool.name}`（如 `1.245 · Helios`、`12.4 · Solara`）。
    - 右侧（仅 `from` 且余额 > 0）：`MAX` 透明胶囊按钮（`padding: 2px 8px; font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;`）。
- **反转钮 `.swp-flip-wrap` / `.swp-flip-btn`**：
  - `.swp-flip-wrap`：`margin: -16px 0; display: flex; justify-content: center; z-index: 1;`
  - `.swp-flip-btn`：`width: 36px; height: 36px; border-radius: 9999px; border: 3px solid var(--card); background: var(--muted); color: var(--fg);` 内联 `14×14` `ArrowDownUp` SVG；点击由 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 累计旋转 `+180°`，按压 `scale(0.9)`；右侧配 `Reverse direction` 悬停/聚焦 Tooltip。
- **报价摘要卡 `.swp-quote`**：`margin-top: 12px; display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 16px; row-gap: 6px; border-radius: 16px; border: 1px solid var(--border-soft); background: var(--field-bg); padding: 10px 14px; font-size: 11px; line-height: 16px;`
  - 4 组键值：`Rate` → `1 ARC ≈ 18.702381 SOLA`；`Routing fee` → `$0.42`；`Tolerance` → `0.50%`；`ETA` → `≈ 24s`。
- **外部路由折叠区 `.swp-dest`**：`margin-top: 4px; overflow: hidden; border-radius: 16px; border: 1px solid var(--border-soft); background: var(--field-bg);`
  - 触发行：`padding: 10px 14px; font-size: 12px; line-height: 16px; color: var(--muted-fg);`，左 `14×14` `Send` 纸飞机 SVG + `Route to another workspace`，右 `14×14` `ChevronDown`（展开旋转 `180°`）。
  - 折叠内容用 `grid-template-rows: 0fr → 1fr`（`220ms cubic-bezier(0.16, 1, 0.3, 1)`）展开，内嵌 `JetBrains Mono 12px` 胶囊输入框（占位 `workspace.arc or pool:7f2a...9c1b`），合法规则 `/^pool:[0-9a-fA-F]{12,40}$/` 或 `/^[a-z0-9-]{2,24}\.(arc|sola|vlt|nrd)$/`；合法显 `Check`，非法红边 `--danger-border` 并显清空 `X`。
- **主动作钮 `.swp-action-btn`**：`margin-top: 12px; width: 100%; height: 48px; border-radius: 9999px; border: 0; background: var(--primary); color: var(--primary-fg); font-size: 14px; font-weight: 500;`
  - 文本随状态淡换（`140ms`）：`Swap ARC → SOLA` / `Enter an amount` / `Insufficient ARC` / `Swap + Route to {addr}`；禁用态 `background: var(--muted); color: var(--muted-fg);`。按压由 `SPRING_PRESS (k=500, d=30, m=0.6)` 缩至 `0.97`。点击执行 450ms 模拟换算并在 1400ms 内显示绿色 `--success` 完成态后复原。
- **底部滑出选择抽屉 `.swp-picker-backdrop` + `.swp-picker-sheet`**：
  - 绝对定位覆盖卡片内部（`max-height: 92%`，`border-radius: 16px 16px 0 0`，`background: var(--card)`，`box-shadow: var(--sheet-shadow)`），由 `SPRING_PANEL (k=420, d=40, m=0.5)` 驱动滑入/滑出。
  - 含拉手条、搜索框（`Search unit, pool or route ID` + `X`）、横向算力池筛选条（`All` + 8 个池圆钮）、未过滤时 `MOST POPULAR` 6 枚胶囊与 `TRENDING` 列表；支持焦点陷阱与 `Escape` 关闭并归还焦点。

## 5. 物理弹簧、性能与 URL 参数

- 所有弹簧（`SPRING_LAYOUT` 360/32/0.6、`SPRING_PRESS` 500/30/0.6、`SPRING_PANEL` 420/40/0.5）收敛后立即停止 `requestAnimationFrame`，静止与 `?static=1` 下严格 `0` 空转 `rAF`。
- 支持 `prefers-reduced-motion: reduce`、完整键盘导航与 `2px solid var(--focus-ring)` `:focus-visible`；4/4 视口（含 `390×844`）双主题零横向溢出。
- URL 参数：`?theme=light|dark`、`?static=1`、`?amount=<num>`、`?from=<id>`、`?to=<id>`、`?picker=from|to`、`?dest=<handle>`。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?static=1`，浅色模式。
