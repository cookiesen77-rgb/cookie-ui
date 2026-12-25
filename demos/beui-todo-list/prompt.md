# 智能体折叠任务清单（Agent Todo List）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Todo List（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/todo-list`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--tdl-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--tdl-font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 页面内置隐藏字体预热容器 `.tdl-font-warm`（覆盖 Inter `400/500/600` 与 JetBrains Mono `400/500`）并调用 `document.fonts.load` 预热。
- 所有含 `font-variant-numeric: tabular-nums` 的 CSS 规则块内均写入 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌与前缀规矩（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 内的 `:root:not([data-theme="light"])`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（不读 `?scheme=`）并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件，同时读取 `?static=1` 写 `data-static="1"`。所有类名与 CSS 变量统一以 `.tdl-` / `--tdl-` 为前缀，并包含 `[hidden] { display: none !important; }`。

- **浅色**：
  - `--tdl-bg: #fcfcfc`，`--tdl-card: #ffffff`，`--tdl-card-hover: #f6f6f6`，`--tdl-muted: #f2f2f2`
  - `--tdl-fg: #171717`，`--tdl-muted-fg: #666666`，`--tdl-muted-fg-70: #737373`，`--tdl-completed-fg: #767676`
  - `--tdl-border: rgba(23, 23, 23, 0.09)`，`--tdl-border-subtle: rgba(23, 23, 23, 0.06)`，`--tdl-border-strong: rgba(23, 23, 23, 0.16)`
  - `--tdl-primary: #171717`，`--tdl-primary-fg: #fafafa`，`--tdl-primary-hover: #2c2c2c`
  - `--tdl-cobalt: #2563eb`，`--tdl-cobalt-shimmer: #93c5fd`，`--tdl-cobalt-tint: rgba(37, 99, 235, 0.065)`，`--tdl-cobalt-track: rgba(37, 99, 235, 0.22)`
  - `--tdl-emerald: #059669`，`--tdl-emerald-text: #047857`，`--tdl-emerald-tint: rgba(16, 185, 129, 0.12)`
  - `--tdl-pending-stroke: #a3a3a3`，`--tdl-ring-track: rgba(23, 23, 23, 0.10)`，`--tdl-card-shadow: 0 1px 2px rgba(23, 23, 23, 0.04), 0 8px 24px -10px rgba(23, 23, 23, 0.08)`，`--tdl-focus: #171717`
- **深色**：
  - `--tdl-bg: #151515`，`--tdl-card: #1c1c1c`，`--tdl-card-hover: #242424`，`--tdl-muted: #262626`
  - `--tdl-fg: #f2f2f2`，`--tdl-muted-fg: #9a9a9a`，`--tdl-muted-fg-70: #8e8e8e`，`--tdl-completed-fg: #878787`
  - `--tdl-border: rgba(255, 255, 255, 0.09)`，`--tdl-border-subtle: rgba(255, 255, 255, 0.06)`，`--tdl-border-strong: rgba(255, 255, 255, 0.16)`
  - `--tdl-primary: #f5f5f5`，`--tdl-primary-fg: #151515`，`--tdl-primary-hover: #e2e2e2`
  - `--tdl-cobalt: #60a5fa`，`--tdl-cobalt-shimmer: #dbeafe`，`--tdl-cobalt-tint: rgba(96, 165, 250, 0.09)`，`--tdl-cobalt-track: rgba(96, 165, 250, 0.24)`
  - `--tdl-emerald: #34d399`，`--tdl-emerald-text: #34d399`，`--tdl-emerald-tint: rgba(52, 211, 153, 0.14)`
  - `--tdl-pending-stroke: #666666`，`--tdl-ring-track: rgba(255, 255, 255, 0.12)`，`--tdl-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 12px 28px -12px rgba(0, 0, 0, 0.55)`，`--tdl-focus: #f2f2f2`

## 3. 五项中性工程任务数据

顺序固定为 5 项（索引 `0..4`）：
1. `Audit layout tokens`（完成耗时 `0.8s`）
2. `Extract spring curves`（完成耗时 `1.4s`）
3. `Refactor focus trap`（完成耗时 `2.1s`）
4. `Verify narrow viewports`（完成耗时 `1.1s`）
5. `Generate build report`（完成耗时 `0.6s`）

URL 参数 `?done=N`（默认 `2`，合法范围 `0..5`）决定初始态：索引 `< N` 为 `completed`，索引 `=== N`（当 `N < 5`）为 `in_progress`，其余为 `pending`。

## 4. 精确布局、几何与 SVG 规格

- **居中舞台 `.tdl-stage`**：`min-height: 100vh; min-height: 100dvh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px;`（`≤ 479px` 收缩至 `20px 14px`），`overflow-x: clip`。
- **容器壳 `.tdl-shell`**：`width: 100%; max-width: 448px; min-width: 0; display: flex; flex-direction: column; gap: 12px;`
- **任务卡 `.tdl-card`**：`border-radius: 16px; border: 1px solid var(--tdl-border); background: var(--tdl-card); box-shadow: var(--tdl-card-shadow); overflow: hidden;`
- **折叠头按钮 `.tdl-header`**（`aria-expanded`, `aria-controls="tdl-panel"`）：`height: 48px; padding: 0 14px; gap: 10px; display: flex; align-items: center;`
  - **环形进度 `.tdl-ring-svg`**（`22×22`, `viewBox="0 0 24 24"`）：
    - 轨圆 `cx="12" cy="12" r="9"`（周长 `C = 2π×9 = 56.5487`），`stroke-width="2"`，`stroke: var(--tdl-ring-track)`。
    - 进度弧同半径 `r="9"`，`transform="rotate(-90 12 12)"`，`stroke-dasharray="56.5487"`，`stroke-dashoffset = C × (1 - completed / 5)`，钴蓝 `--tdl-cobalt`（全部完成转 `--tdl-emerald`）。
    - 运行中中心圆点 `r="2.25"`（`--tdl-cobalt`）；全部完成时弹出 `r="9"` 实心翡翠圆与白色对勾 `d="M7.75 12.25 10.6 15.1 16.5 9"`（`stroke-width="2.25"`，`SPRING_SWAP` 缩放 `0.72 → 1`）。
  - **标题区 `.tdl-title-wrap`**：`"Plan"`（`14px/20px`, `font-weight: 600`, `letter-spacing: -0.01em`）+ `"·"` + `"{done} of 5 completed"`（`13px/20px`, `font-weight: 400`, `--tdl-muted-fg`, `tabular-nums` + `tnum-checked`）。
  - **实时状态微光 `.tdl-live-status`**：`12px/16px`, `font-weight: 500`；存在 `in_progress` 项时显示 `"Running"`（活态钴蓝扫光 `linear-gradient(110deg, var(--tdl-cobalt) 22%, var(--tdl-cobalt-shimmer) 50%, var(--tdl-cobalt) 78%)` `2s linear infinite`，静态/降级态退为纯色 `--tdl-cobalt`）；全完成显示 `"Done"`（`--tdl-emerald-text`）；无运行且未全完成时隐藏。
  - **滚动完成分数 `.tdl-fraction`**：`JetBrains Mono 12px/16px 500`，分子置于 `width: 1ch; height: 16px; overflow: hidden` 滚槽 `.tdl-roll-slot` 中随数值增减沿 Y 轴经 `SPRING_SWAP` 滚入滚出，后接 `/`（`margin: 0 2px; opacity: 0.6`）与 `5`；全部完成切 `--tdl-emerald-text`。
  - **折叠箭头 `.tdl-chevron`**：`14×14` SVG `d="m6 9 6 6 6-6"`（`stroke-width="2"`），展开旋转 `180deg`、收起 `0deg`（`SPRING_SWAP`）。
- **折叠列表面板 `.tdl-panel-wrap` / `.tdl-panel-inner`**：
  - 顶发丝线 `border-top: 1px solid var(--tdl-border-subtle)`，内边距 `6px 8px 8px`，`<ol class="tdl-list">` 行间距 `gap: 2px`。
  - 展开/收起时用 `SPRING_LAYOUT` 同步驱动容器 `height` 与 `clip-path: inset(0 0 <bottom>px 0)`，并配合列表透明度 `200ms EASE_OUT` 淡入 / `140ms EASE_OUT` 淡出；落定后恢复 `height: auto; clip-path: none`（收起设 `hidden`）。
- **任务行按钮 `.tdl-row`**：`min-height: 38px; padding: 6px 8px; border-radius: 10px; gap: 10px;`
  - **一体变形状态图标 `.tdl-icon-svg`**（`20×20`, `viewBox="0 0 24 24"`）：
    - `pending`：虚线空心圆 `r="8.5"`（`stroke-dasharray="2.2 2.8"`, `stroke-width="1.5"`, `--tdl-pending-stroke`）。
    - `in_progress`：淡钴蓝轨圆 `r="8.5"`（`stroke-width="1.75"`）+ 旋转钴蓝弧 `r="8.5"`（`pathLength="1"`, `stroke-dasharray="0.62 0.38"`, `stroke-width="2"`, CSS `1.1s linear infinite`，静态/降级固定 `-35deg`），整行铺 `--tdl-cobalt-tint`，文字加粗 `500` 且活态扫光，右端显示等宽 `"active"`（`--tdl-cobalt`）。
    - `completed`：淡翡翠填底+描边圆 `r="8.5"` + 翡翠对勾 `d="M8 12.25 10.65 14.9 16.25 9.25"`（`stroke-width="2.1"`, `240ms EASE_OUT` 描边绘出），文字切 `--tdl-completed-fg` 并从左展开细删除线 `.tdl-strike`（`280ms EASE_OUT` 延迟 `60ms`），右端显示等宽完成耗时。
- **底部控制栏 `.tdl-controls`**：左侧 `gap: 6px` 排三枚 `30px` 高胶囊钮：
  - `Step`（次级描边钮 + 右箭头 `12×12`）：完成当前 `in_progress` 并启动下一 `pending`（无运行项时启动首个 `pending`）；全完成或自动播放中禁用。
  - `Run plan`（主实心钮 + 光学右偏 `+0.5px` 的播放三角 `11×11`）：每 `720ms` 自动步进，全完成自动停止，运行中切为 `Stop` 方形图标；`?static=1` 永不自动运行。
  - `Reset`（幽灵钮 + 逆时针刷新 `12×12`）：停止播放、重置 5 项为 `pending` 并展开列表。
  - 右侧辅助提示 `.tdl-hint`：`"Click row to cycle"`（`12px`, `--tdl-muted-fg-70`）。

## 5. 弹簧常量、交互与性能约束

- `SPRING_LAYOUT`: `stiffness: 360, damping: 32, mass: 0.6`（折叠高度 `clip-path` 与圆环进度弧）。
- `SPRING_SWAP`: `stiffness: 460, damping: 30, mass: 0.55`（箭头旋转、滚动分数位与完成对勾弹入）。
- `EASE_OUT`: `cubic-bezier(0.16, 1, 0.3, 1)`。
- 点击任意任务行在 `pending → in_progress → completed → pending` 间循环切换并自动中止自动推进。
- `prefers-reduced-motion: reduce`、静止收敛后与 `?static=1` 严格保持 **0 空转 `rAF`**（旋转与扫光仅用 CSS `@keyframes` 并在静态与降级下关闭）。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=0|1`（默认 `1`）、`?done=0..5`（默认 `2`，索引 `2` 为 `in_progress`）。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&open=1&done=2`，浅色模式。
