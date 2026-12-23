# 双模式变形浮层日期区间选择器（Date Range Picker）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Date Range Picker（MIT License，`Copyright (c) 2026 Saurabh Chauhan`）。在 `<head>` 顶部保留简洁 MIT 改写注释与上游页面 `https://beui.dev/motion/date-range-picker`、`https://github.com/starc007/ui-components` 出处。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 初始化时调用 `document.fonts.load('400 14px Inter')` 与 `document.fonts.load('500 14px Inter')` 并放置隐藏预热节点，确保 `document.fonts` 全部 `loaded`。
- 凡在非等宽字体规则里启用 `font-variant-numeric: tabular-nums;`，必须在规则体内加注 `/* tnum-checked: Inter tabular-nums verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色。`<head>` 内联脚本**只读取 `?theme=light|dark`** 设置 `html[data-theme]`（严禁读 `?scheme=`）。所有类名统一使用 `.drp-` 前缀（严禁 `--ink*`、`--toast*`）。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-hover: rgba(242, 242, 242, 0.7)`，`--muted-fg: #6b6b6b`
- `--primary: #171717`，`--primary-fg: #fcfcfc`，`--range-fill: rgba(23, 23, 23, 0.10)`
- `--border: rgba(23, 23, 23, 0.10)`
- `--popover-bg: #fcfcfc`，`--popover-shadow: 0 12px 32px -12px rgba(0, 0, 0, 0.14)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #6b6b6b`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted: #242424`，`--muted-hover: rgba(36, 36, 36, 0.8)`，`--muted-fg: #949494`
- `--primary: #f2f2f2`，`--primary-fg: #151515`，`--range-fill: rgba(242, 242, 242, 0.12)`
- `--border: rgba(255, 255, 255, 0.10)`
- `--popover-bg: #1a1a1a`，`--popover-shadow: 0 14px 36px -12px rgba(0, 0, 0, 0.55)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #949494`

## 3. 确定性日期基准与双选择器组合

- **固定 UTC 基准日**：`DEFAULT_TODAY = "2026-12-22"`（全 UTC 运算，`en-US` `Intl.DateTimeFormat` UTC 格式化；可用 `?today=YYYY-MM-DD` 覆盖），对应 `weekStart = "2026-12-16"`、`max = "2026-12-22"`。
- **并排双选择器（全局浮层互斥，同一时间至多打开 1 个浮层）**：
  1. 左侧 **单日选择器**（`mode="single"`, `defaultValue = { from: "2026-12-22", to: "2026-12-22" }`, `max = "2026-12-22"`, `closeOnSelect = true`）：
     - 触发钮文案：`Dec 22, 2026`（空态 `Select a date`）。
     - 底部仅显示右对齐 `Clear` 按钮（无选中天数文案）。
  2. 右侧 **区间选择器**（`mode="range"`, `label = "Reporting period"`, `defaultValue = { from: "2026-12-16", to: "2026-12-22" }`, `max = "2026-12-22"`）：
     - 触发钮文案：`Dec 16 – Dec 22, 2026`（同年起点省略年份，跨年两端带年；仅选起点时 `Dec 16 – Select end`；空态 `Select dates`）。
     - 底部左侧显示 `7 days selected`（单天 `1 day selected` / 未选终点 `Choose an end date` / 空态 `Choose a start date`），右侧显示 `Clear` 按钮。

## 4. 页面布局与精确几何

- **舞台 `.drp-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: flex-start; justify-content: center; padding: 96px 16px 40px; background: var(--bg); color: var(--fg);`（`@media (max-width: 639px)` 时 `padding-top: 48px`）。
- **触发钮行 `.drp-bar`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; max-width: 100%;`
- **胶囊触发钮 `.drp-trigger`**：`display: inline-flex; height: 40px; width: fit-content; max-width: 100%; align-items: center; gap: 8px; border-radius: 9999px; border: 1px solid var(--border); background: var(--bg); padding: 0 16px; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--fg); white-space: nowrap;`
  - 左侧内联 `15×15` `CalendarDays` SVG（`color: var(--muted-fg)`）、中间 `tabular-nums` 日期文案、右侧 `13×13` `ChevronDown` SVG（`aria-expanded="true"` 时旋转 `180°`）。文案长度变化时以 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 平滑过渡触发钮宽度/位置。
- **变形浮层 `.drp-popover`**（`position: fixed; z-index: 50;`）：
  - 锚定于对应触发钮左对齐（`align="start"`，水平钳位距视口边 `>= 12px`），优先下方 `8px`（下方不足且上方更宽裕时自动上翻至上方 `8px`）。
  - 面板：`width: 320px; max-width: calc(100vw - 24px); border-radius: 16px; border: 1px solid var(--border); background: var(--popover-bg); padding: 14px; box-shadow: var(--popover-shadow);`
  - **变形裁切动效**：从触发角以 `clip-path: inset(...)` 单进度展开（`inset = 92 * (1 - p)`，`round 16px`，`opacity = Math.min(1, p / 0.15)`），展开用无过冲临界阻尼弹簧（`k=420, d=41, m=0.5`，约 `260ms`），关闭用 `200ms cubic-bezier(0.16, 1, 0.3, 1)`；`< 640px` 窄屏禁用 `clip-path` 改为短淡入防裁切。
- **日历顶栏 `.drp-header`**：`margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between; gap: 4px;`
  - 左侧两枚胶囊钮（`gap: 2px; padding: 6px 12px; border-radius: 9999px; font-size: 14px; line-height: 20px; font-weight: 500;`）：
    - 月份钮（`December` + `12×12` `ChevronDown`，在 `years` 视图隐藏）
    - 年份钮（`2026` 或 `years` 视图显示 `2015–2026` + `12×12` `ChevronDown`，文字色 `var(--muted-fg)`）
  - 右侧两枚翻页圆钮（`32×32px`，`gap: 2px`，内联 `16×16` `ChevronLeft` / `ChevronRight`）：到达 `max` 月（`2026-12`）或末页年份时右侧按钮禁用（`opacity: 0.30`），悬停/聚焦显示上方轻量 Tooltip（`Previous month` / `Next month` 等）。
- **日历主体 `.drp-grid-wrap`**（`overflow: hidden;`）：切月/切视图按方向从 `±12px` 以 `180ms cubic-bezier(0.16, 1, 0.3, 1)` 滑入。
  - **日期表 `<table role="grid">`**（`width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0 4px; user-select: none;`）：
    - 星期头 `Sun`..`Sat`：`height: 24px; padding-bottom: 6px; text-align: center; font-size: 11px; line-height: 15px; font-weight: 500; color: var(--muted-fg);`
    - 固定 **6 行 × 7 列（42 格）** 稳定高度（2026 年 12 月：1 日为周二，第 5 行至 31 日，第 6 行为 7 个空单元格）。
    - 单元格 `<td role="gridcell">`：`position: relative; height: 32px; padding: 0; text-align: center;`
    - 连续区间底带 `.drp-band`：`position: absolute; inset-block: 0; background: var(--range-fill); pointer-events: none;`，行首或区间起点左圆角 `9999px`、行尾或区间终点右圆角 `9999px`；端点格底带内缩 `left: 50%` 或 `right: 50%` 使圆钮无缝衔接收口。
    - 日期钮 `.drp-day`：`width: 32px; height: 32px; margin: 0 auto; border-radius: 9999px; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums;`。起止端点态 `background: var(--primary); color: var(--primary-fg); font-weight: 500;`；今日非端点态底部中心有 `3×3px` 圆点；超过 `max`（`Dec 23–31`）禁用且 `opacity: 0.30`；按压时 `SPRING_PRESS (k=500, d=30, m=0.6)` 缩至 `0.9`。
    - 悬停预览：仅选起点未选终点时，细指针移过合法日实时预览区间底带，移出网格清除。
  - **月份 / 年份三列网格 `.drp-choices`**（`min-height: 244px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-content: start; gap: 8px; padding-top: 4px;`）：12 格（每格高 `52px`，内部胶囊 `height: 36px; min-width: 56px; border-radius: 9999px; padding: 0 12px; font-size: 14px;`），选中项实心 `--primary`，按压 `scale(0.96)`。
- **底栏 `.drp-footer`**：`margin-top: 10px; border-top: 1px solid var(--border); padding-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px;`
  - 左侧摘要 `.drp-selection`：`font-size: 12px; line-height: 16px; color: var(--muted-fg);`（如 `7 days selected`）。
  - 右侧清除钮 `.drp-clear`：`margin-left: auto; border-radius: 9999px; padding: 4px 10px; font-size: 12px; line-height: 16px; color: var(--muted-fg);`（空选时禁用 `opacity: 0.30`）。

## 5. 键盘无障碍、性能与 URL 参数

- 日历支持 `ArrowLeft/Right/Up/Down`（自动跳过不可用日并跨月翻页）、`Home/End`、`PageUp/PageDown`（翻月）、`Shift+PageUp/PageDown`（翻年）、`Enter/Space` 选择、`Escape`（先退月/年选择视图，再关浮层并归还焦点至触发钮）；支持再点触发钮收起、点外部关闭与双实例互斥。
- 所有物理弹簧收敛即停 `requestAnimationFrame`，静止与 `?static=1` 下严格 `0` 空转 `rAF`；支持 `prefers-reduced-motion: reduce` 与 4/4 视口（含 `390×844`）双主题零横向溢出。
- URL 参数：`?theme=light|dark`、`?static=1`、`?open=single|range`、`?view=days|months|years`、`?today=YYYY-MM-DD`。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?static=1&open=range`，浅色模式。
