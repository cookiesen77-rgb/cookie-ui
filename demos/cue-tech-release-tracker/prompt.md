# Prompt

> 技法参考 Cue 组件 Release Pipeline Tracker（https://www.cuedesign.space/?c=cue294），本文按公开预览实测数值重写，代码、数据与 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带时间轴与实时风险条的发布流水线追踪器卡片（`Releases` · `7 in flight · Q4 roadmap`）。深色默认卡片（`max-width: 720px`、`border-radius: 22px`、`#111112` 铺于 `#1c1c1d` 舞台，同时完整支持浅色主题 `#ffffff` / `#f1f1f3`）包含五层交互：
1. **顶部栏**：左侧 `34×34px` 圆形三横线图标 + 标题 `Releases` 与副标 `7 in flight · Q4 roadmap`，右侧高光金属白胶囊钮 `+ New release`（点击翻为 `× Close` 并以 `grid-template-rows: 0fr → 1fr` 展开内联 4 字段新建表单 `Feature` / `Team` / `Owner` / `Ships` + `Cancel` / `Add release`，提交后插入新行并闪烁高亮）。
2. **分段筛选与排序栏**：左侧带 `0.35s cubic-bezier(0.22, 1, 0.36, 1)` 滑动选中胶囊底（`.rlt-pick`）的 4 项 Tab（`All 9` / `This sprint 6` 默认激活 / `Blocked 2` / `Shipped 2`），右侧可点击排序钮 `Sorted by ship date`（可在按发布日期 / 按风险值间切换）。
3. **带时间轴、四态校验与五格风险条的发布表**：5 列网格（复选框 `40px`、特性名 `minmax(130px, 1.05fr)`、时间轴+发布日 `minmax(190px, 2fr)`、`Checks` `118px`、`Risk` `78px`），贯通整表的紫色虚线今日标尺（`Oct 25`，顶部带 `6×6px` 紫色圆点压在表头底缘）、行内已推进实灰段 + `-55deg` 斜纹剩余工期进度条（悬停显 `<N> days left`）、4 枚 `20×20px` 圆形校验徽标（绿勾/红叉/旋转紫菊花/虚线空圆，带悬停提示）、等宽风险分与 5 条竖杠风险条。
4. **底部悬浮批量操作条**：勾选任意行后表格底部平滑留出 `62px` 净距并浮出深灰圆角操作胶囊（`N selected | Ping owner | Move date | Open release | ×`），`Move date` 可将选中项顺延 7 天并重绘时间轴。
5. **右侧滑入详情抽屉**：点击特性名或 `Open release` 滑入 `340px` 宽详情面板，展示起止日期、紫色进度条、剩余天数、4 项可点击 `Mark done` 的校验清单（实时重算风险分、竖杠与 Blocked 计数）及大号 `SLIP RISK` 读数，支持 `Esc` 关闭。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600` 与 `JetBrains+Mono:wght@400;500`。
- 字体栈（禁止非允许回退名）：
  - `--rlt-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--rlt-mono: 'JetBrains Mono', ui-monospace, Menlo, Monaco, Consolas, monospace;`
- 全部类名用 `.rlt-` 前缀、变量用 `--rlt-*` 前缀；数字、日期、Tab 计数与风险分均用 `--rlt-mono` 等宽字体（若在非等宽规则开 `tabular-nums`，须注 `/* tnum-checked: ... */`）。
- **深色主题（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）**：
  - `--rlt-page: #1c1c1d`、`--rlt-card: #111112`、`--rlt-row: #141416`、`--rlt-sel: #1b1b1f`、`--rlt-text: #ececee`、`--rlt-soft: #a7a7ad`、`--rlt-dim: #8b8b92`、`--rlt-faint: #66666d`、`--rlt-line: rgba(255,255,255,0.055)`、`--rlt-edge: rgba(255,255,255,0.07)`、`--rlt-chip: #2a2a2d`、`--rlt-track: #2a2a2d`、`--rlt-worked: #56565c`、`--rlt-tick: #333338`、`--rlt-bright: #d4d4d8`、`--rlt-accent: #7b6cf6`、`--rlt-amber: #f0a529`、`--rlt-red: #f2555a`、`--rlt-green: #3ecf7a`、`--rlt-okbg: #163a26`、`--rlt-nobg: #43191b`、`--rlt-runbg: #211d4f`、`--rlt-run: #8f84ff`。
- **浅色主题（默认浅色系统及 `html[data-theme="light"]`）**：
  - `--rlt-page: #f1f1f3`、`--rlt-card: #ffffff`、`--rlt-row: #ffffff`、`--rlt-sel: #f5f4ff`、`--rlt-text: #1b1b1f`、`--rlt-soft: #55555c`、`--rlt-dim: #7b7b83`、`--rlt-faint: #a3a3aa`、`--rlt-line: rgba(0,0,0,0.06)`、`--rlt-edge: rgba(0,0,0,0.08)`、`--rlt-chip: #efeff2`、`--rlt-track: #e8e8ec`、`--rlt-worked: #b9b9c0`、`--rlt-tick: #e3e3e8`、`--rlt-bright: #2b2b30`、`--rlt-accent: #6556e8`、`--rlt-amber: #d98a0b`、`--rlt-red: #e0393f`、`--rlt-green: #1f9d55`、`--rlt-okbg: #dcf3e5`、`--rlt-nobg: #fde1e2`、`--rlt-runbg: #e9e6ff`、`--rlt-run: #5b4fe0`。浅色下高光按钮改深色金属渐变 `linear-gradient(#26262b, #141417)` 配白字保证对比度。

## 精确布局、几何与初始数据（`960×600` 封面、`1440×900` 与 `390×844` 零溢出）

- **舞台** `.rlt-stage`：`min-height: 100vh; min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 40px 16px; background: var(--rlt-page); font-family: var(--rlt-font); font-size: 13px;`
- **主卡片** `.rlt-card`：`position: relative; width: 100%; max-width: 720px; padding: 16px; border-radius: 22px; background: var(--rlt-card); box-shadow: inset 0 0 0 1px var(--rlt-edge);`（默认 `This sprint` 视图高 `484px`）。
- **顶栏** `.rlt-top`：`display: flex; align-items: center; gap: 12px; margin-bottom: 14px;`
  - 左图标圆 `.rlt-ic`：`34×34px; border-radius: 50%; background: var(--rlt-chip);`，内嵌 `15×15` 三条递减水平线 SVG（`M5 7h14M5 12h10M5 17h6`）。
  - 标题 `.rlt-title`：`Releases`（`14px 500`）；副标 `.rlt-sub`：`7 in flight · Q4 roadmap`（`12px var(--rlt-dim); margin-top: 1px`）。
  - 右钮 `.rlt-glossy`：`height: 34px; padding: 0 14px; border-radius: 999px; gap: 6px; font: 500 13px/1 var(--rlt-font); color: #111111; background: linear-gradient(#fafafa, #d9d9dc); box-shadow: inset 0 1px 0 #ffffff, inset 0 -1px 0 rgba(0,0,0,0.15), 0 0 0 0.5px rgba(0,0,0,0.2);`，内含 `13×13` `+` SVG 与 `New release`。
- **分段栏** `.rlt-bar`：`display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px;`
  - `.rlt-tabs`：`position: relative; display: flex; gap: 2px; padding: 3px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--rlt-edge);`，内含滑动背景 `.rlt-pick`（`top: 3px; bottom: 3px; border-radius: 999px; background: var(--rlt-chip)`）及 4 个 `.rlt-tab`（`height: 26px; padding: 0 11px; gap: 6px; font-size: 12.5px`，计数 `em` 用 `--rlt-mono` `11.5px`）：`All 9`、`This sprint 6`（默认选中）、`Blocked 2`、`Shipped 2`。
  - `.rlt-sort`：`Sorted by ship date`（`12px; color: var(--rlt-faint)`）。
- **表格** `.rlt-table`：`position: relative; border-radius: 14px; box-shadow: inset 0 0 0 1px var(--rlt-edge); overflow: hidden; padding-bottom: var(--rlt-pad, 0px);`
  - **网格列**：`.rlt-row` `display: grid; grid-template-columns: 40px minmax(130px, 1.05fr) minmax(190px, 2fr) 118px 78px; align-items: stretch; height: 54px; border-top: 1px solid var(--rlt-line); background: var(--rlt-row);`；表头 `.is-head` `height: 36px; border-top: 0; font-size: 12px; color: var(--rlt-dim); background: transparent;`；单元格 `.rlt-cell` `padding: 0 12px; display: flex; align-items: center;`，相邻单元格左描边 `1px solid var(--rlt-line)`。
  - **时间轴尺度（关键定位）**：今日 `TODAY = 2026-10-25`。
    - `This sprint` / `Blocked` 视图轴区间：`2026-10-01` → `2027-01-02`（共 93 天，故今日位于时间轴 `25.8%` 处）；表头月份标 `Oct`（`2026-10-15`）、`Nov`（`2026-11-15`）、`Dec`（`2026-12-15`）居中定位（`11.5px var(--rlt-mono) var(--rlt-faint)`）。
    - `All` / `Shipped` 视图轴区间：`2026-09-15` → `2027-01-15`；月份标 `Sep`/`Oct`/`Nov`/`Dec`/`Jan`。
    - `.rlt-today`：绝对定位在 `.rlt-table` 内，通过测量 `.rlt-lane` 实际 `offsetLeft + todayRatio * offsetWidth` 精确对齐今日虚线（`border-left: 1px dashed var(--rlt-accent)`），`::before` 在 `top: 33px; left: -3.5px` 画 `6×6px` 紫色圆点。
    - 车道内部 `.rlt-lane`（右侧固定 `58px` `.rlt-date` 与 `10px` gap）：基线 `.rlt-base`（`height: 2px; background: var(--rlt-track)`）、已推进段 `.rlt-worked`（`start → today`, `height: 3px; background: var(--rlt-worked)`）、剩余斜纹段 `.rlt-hatch`（`today → ships`, `height: 9px; border-right: 2px solid var(--h); background-image: repeating-linear-gradient(-55deg, var(--h) 0 1.6px, transparent 1.6px 4.2px); background-size: 9.4px 9px;`）。
  - **Checks 列**：4 枚 `20×20px` 圆形 `.rlt-ck`（`gap: 5px`）：`.is-done`（`var(--rlt-okbg)` + 绿勾）、`.is-failed`（`var(--rlt-nobg)` + 红叉）、`.is-running`（`var(--rlt-runbg)` + 8 瓣紫菊花）、`.is-todo`（`1.3px dashed var(--rlt-tick)`）。
  - **Risk 列**：`gap: 8px; font: 500 13px var(--rlt-mono)` 左数字 + 右 5 竖杠 `.rlt-ticks`（每杠 `3×13px; border-radius: 1px; gap: 2px`；点亮格数 `Math.max(1, Math.min(5, Math.ceil(risk / 20)))`，`risk >= 70` 红、`>= 40` 琥珀、其余亮灰）。
- **9 条原创初始数据（默认 `This sprint` 展示 #3–#8 共 6 行）**：
  1. `Workspace roles`（`Core · Elena`，Sep 24 → Oct 12，Shipped，4×done，risk `4`，green）
  2. `Activity stream`（`Trust · Marcus`，Sep 29 → Oct 20，Shipped，4×done，risk `5`，green）
  3. `Theme switcher`（`Web · Nadia`，Oct 5 → Oct 31，This sprint，done/done/done/todo，risk `24`，amber 日期+amber 斜纹，2 灰杠）
  4. `Billing engine v2`（`Commerce · Tariq`，Oct 8 → Nov 3，This sprint+Blocked，failed/done/failed/todo，risk `91`，amber 日期+amber 斜纹，5 红杠）
  5. `SAML single sign-on`（`Identity · Claire`，Oct 12 → Nov 18，This sprint，done/done/todo/todo，risk `36`，gray 日期+gray 斜纹，2 灰杠）
  6. `Event hooks v3`（`Platform · Mateo`，Oct 10 → Nov 25，This sprint+Blocked，done/running/todo/todo，risk `48`，red 日期+red 斜纹，3 琥珀杠）
  7. `Metered quotas`（`Growth · Rohan`，Oct 14 → Dec 9，This sprint，todo×4，risk `59`，red 日期+red 斜纹，3 琥珀杠）
  8. `Semantic search`（`Infra · Hannah`，Oct 17 → Dec 22，This sprint，done/todo/todo/todo，risk `32`，gray 日期+gray 斜纹，2 灰杠）
  9. `Home screen widgets`（`Mobile · Devon`，Oct 22 → Jan 6，All，4×done，risk `10`，gray）
- **窄屏响应式**：`<= 680px` 隐藏 `Checks` 列与 `.rlt-sort`；`<= 480px` 舞台内距 `20px 12px`、卡片内距 `12px`、隐藏时间轴车道与今日线、`+ New release` 缩为 `34×34px` 圆形 `+` 钮、列网格切 `32px minmax(0, 1fr) 62px 70px`，保证 `390×844` 零水平溢出。

## 交互、URL 参数与无障碍

- URL 参数：`?tab=all|sprint|blocked|shipped`、`?open=<id|index>`、`?add=1`、`?select=0,1`、`?theme=dark|light`、`?static=1`（冻结斜纹漂移与旋转动画）。
- 封面截图：`960×600`（`@1.333x` 输出 `1280×800` PNG）搭配 `?tab=sprint&theme=dark&static=1`。
- `@media (prefers-reduced-motion: reduce)` 关闭漂移、旋转与滑动动画；全部交互控件带 `:focus-visible`。

English summary: a single-file HTML Release Pipeline Tracker (`Inter` 400/500/600 + `JetBrains Mono` 400/500 via Google Fonts, `.rlt-*` / `--rlt-*`, dark `#1c1c1d`/`#111112` and light `#f1f1f3`/`#ffffff` themes). The `720px`-wide card (`padding: 16px`, `border-radius: 22px`, `484px` tall on default `This sprint` tab) includes a header (`Releases`, `7 in flight · Q4 roadmap`, glossy `+ New release` pill toggling an inline 4-field `grid-template-rows` drawer), a 4-tab sliding pill filter bar (`All 9`, `This sprint 6`, `Blocked 2`, `Shipped 2`) with `Sorted by ship date` toggle, and a 5-column table (`40px | minmax(130px, 1.05fr) | minmax(190px, 2fr) | 118px | 78px`) showing 6 original sprint releases (`Theme switcher`, `Billing engine v2`, `SAML single sign-on`, `Event hooks v3`, `Metered quotas`, `Semantic search`) with a pixel-aligned dashed purple `Today (Oct 25)` line (axis `2026-10-01` to `2027-01-02`), diagonal `-55deg` hatched remaining bars, 4 circular check badges (done/failed/running/todo), and a 5-bar monospace risk meter. Row selection reveals a floating bottom bulk-action pill (`Ping owner`, `Move date`, `Open release`), and clicking a row slides in a `340px` right detail drawer with live `Mark done` check toggles that recalculate risk. Captured at `960×600` (`1280×800` PNG) with `?tab=sprint&theme=dark&static=1`.
