# Prompt

> 技法参考 Cue 组件 Cohort Retention Chart（https://www.cuedesign.space/?c=cue403），本文按公开预览实测数值重写，代码全部自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张曲线与三角热力矩阵联动的队列留存分析卡。上方为平滑三次贝塞尔留存曲线图（`20%–80%` 纵轴、`Average` 均值曲线与高亮选中队列曲线），下方为 11 个月队列（`Jan`–`Nov`）× 11 个留存月（`Month 1`–`11`）的下三角蓝阶热力矩阵，**上方曲线的 11 个月数据点横坐标与下方矩阵 11 列热力格的水平中心严格像素对齐**。支持悬停/点击热力格十字准星聚焦（选中行与同列保持全亮，其余格柔和淡至 `0.45`）、点击两个月份触发蓝/橙双队列曲线对比、切换 `Percent` / `Teams` 数值显示、内置 `Dark` / `Light` 主题、完整方向键网格导航与 `prefers-reduced-motion: reduce` 降级。

## 字体与颜色

- `<head>` 通过 Google Fonts `<link>`（含 `preconnect`、`display=swap`）加载 `Inter:wght@400;500`；字体栈 `Inter, ui-sans-serif, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- **浅色主题（默认）**：
  - 舞台背景 `#f3f3f1`；卡片背景 `#ffffff`（无边框、无外阴影）；
  - 主文字 `#17181a`；次文字 `#6b6b68`；
  - SVG 水平网格线 `#efefec`（`1px`）；纵向激活月标尺与未选背景曲线 `#d3d3ce`（未选曲线 `stroke-width: 1.25`，`opacity: 0.6`）；
  - `Average` 均值曲线 `#6b6b68`（`stroke-width: 1.5`）；
  - 主选中队列曲线与行首圆点 `#2a78d6`（`stroke-width: 2.5`，圆点 `r = 4.5` 带 `2px #ffffff` 描边）；第二对比队列 `#d96b27`；
  - 激活热力格内描边环 `inset 0 0 0 2px #17181a`；焦点环 `:focus-visible`：`2px solid #2a78d6; outline-offset: 2px; border-radius: 6px`。
- **深色主题（系统 `prefers-color-scheme: dark` 或点击 `Dark` / `?theme=dark`）**：
  - 舞台 `#111110`；卡片 `#191918`；主文字 `#f2f2ef`；次文字 `#a5a5a0`；
  - 水平网格线 `#272725`；标尺与未选曲线 `#464642`；均值曲线 `#a5a5a0`；
  - 主选中曲线 `#5b9df0`（圆点描边 `#191918`）；第二对比曲线 `#f09048`；激活格内环 `inset 0 0 0 2px #f2f2ef`。
- **热力格连续 5 档蓝阶色插值（映射 `25% → 73%`，底栏色带图例同此渐变）**：
  - 浅色：`#e6f0fc` (25%) → `#b7d3f6` (37%) → `#7fb0ee` (49%) → `#3f86dc` (61%) → `#1c5cab` (73%)；格内文字 `pct < 57` 用 `#101113`，`pct >= 57` 用 `#ffffff`。
  - 深色：`#1b2a3d` (25%) → `#1f416b` (37%) → `#285f9e` (49%) → `#4a8ddb` (61%) → `#9cc6f8` (73%)；格内文字 `pct < 64` 用 `#ffffff`，`pct >= 64` 用 `#101113`。

## 卡片骨架、对齐尺寸与响应式（1440×900 与 390×844）

- 舞台：`min-height: 100dvh; display: grid; place-items: center; padding: 14px 16px; background: var(--stage-bg);`（零横向溢出）。
- 主卡片 `<section aria-label="Workspace retention">`：
  - 桌面（`> 640px`）：`width: min(920px, 100%); padding: 28px 28px 24px; border-radius: 18px; background: var(--card-bg);`（总尺寸 `920 × 755px`，内容宽 `864px`）。
  - 手机（`≤ 640px`）：`padding: 22px 14px 18px; border-radius: 18px;`（内容宽 `330px`）。
- **顶栏**：`display: flex; justify-content: space-between; align-items: center; gap: 16px;`
  - 左标题 `Workspace retention`：`14px/normal 500`，`ls: -0.154px`，次文字色；
  - 右控制钮（`13px/15.34px`，`ls: -0.078px`，`padding: 14px 8px`）：`Percent`（默认激活，主文字色 `500`，左侧 `::before` 画 `4.5×4.5px` 实心圆点 `margin-right: 6px`）、`Teams`、`Dark`（`margin-left: 10px`，手机 `4px`）。
- **洞察标题区**（`margin-top: 12px`，默认选中 `Jan` 的 `Month 3`）：
  - 主标题 `<b>`：`38% of January teams stayed`（桌面 `28px/32.2px 400`，`ls: -0.616px`；手机 `21px/24.15px`，`ls: -0.462px`；主文字色）；
  - 副说明 `<p>`：`486 of 1,280 teams after 3 months, 10 points below average`（`14px/20.02px 400`，`ls: -0.154px`，`margin-top: 8px`，次文字色）。
- **SVG 留存曲线图**（桌面 `864 × 182px`，`margin-top: 16px`；手机 `330 × 158px`，`margin-top: 14px`）：
  - 4 条水平网格线分别位于 `80%`、`60%`、`40%`、`20%`（桌面 `y = 14, 67.37, 120.74, 174.11`，`x = 133..864`；左侧 `80%/60%/40%/20%` 标签右对齐于 `x = 125`，`12px`，次文字色）。
  - **列中心严格对齐**：11 个月的数据点横坐标 `cx[m]` 与下方矩阵第 `m` 列中心像素对齐（桌面 `cx[m] = 151 + m * 68`，即 `151, 219, 287, ..., 831`；手机按矩阵列宽实时计算）。
  - 绘制所有未选队列的淡灰平滑三次贝塞尔曲线（Catmull-Rom `dx/3`）、中灰 `Average` 均值曲线（右侧末端上方标 `Average`，`12px` 右对齐）、纵向激活月细标尺（位于 `cx[2] = 287`，贯穿 `y = 4..182`），以及最上层的蓝色 `Jan` 曲线与 `Month 3` 处蓝色白边圆点（`r = 4.5`）。
- **三角热力矩阵**：
  - 桌面列模板：`grid-template-columns: 52px 62px repeat(11, 66px); gap: 2px;`（宽正好 `864px`）；手机（`≤ 640px`）：`grid-template-columns: 38px 0px repeat(11, minmax(0, 1fr)); gap: 1px;`（隐藏 `Teams` 列，表头 `Month 1` 改为 `Mo 1`）。
  - 表头行（高 `25px`，`margin-bottom: 4px`，`11px`，`ls: -0.066px`，次文字色）：`Cohort`、`Teams`、`Month 1`、`2`、`3`（当前激活列头主文字色 `500`）、`4`..`11`。
  - 11 个队列行（每行高 `30px`，`margin-top: 2px`）：
    - 第 1 列为月份按钮（桌面 `16px`，手机 `12px`，激活行 `500` 且左侧带 `6×6px` 蓝色圆点）；
    - 第 2 列为团队规模（`12px`，右对齐，次文字色，`tabular-nums` + `/* tnum-checked: tabular digits align cohort sizes */`）；
    - 第 3..13 列为下三角热力格（第 `r` 行含 `11 - r` 格，`border-radius: 6px`，`12px` 居中数字）。
    - **十字准星高亮**：默认聚焦 `(Jan, Month 3)` 时，`Jan` 整行与所有行的第 `3` 列格保持 `opacity: 1`，其余未选行非第 `3` 列的格降为 `opacity: 0.45`；焦点格 `(Jan, 3)` 带 `inset 0 0 0 2px #17181a` 内描边框。
- **底栏（Footer）**（`margin-top: 16px; display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--muted)`）：
  - 左：`Select two months to compare`（手机隐藏）；
  - 右：`25%` + `96×6px` 圆角胶囊 5 档蓝阶渐变条 + `73% active`（`gap: 8px`）。

## 11 个月原创队列数据与交互

| 月份 | 团队数 | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 | M9 | M10 | M11 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Jan | 1,280 | 54 | 45 | 38 | 34 | 31 | 29 | 27 | 26 | 26 | 25 | 25 |
| Feb | 1,440 | 56 | 47 | 40 | 36 | 33 | 31 | 29 | 28 | 28 | 27 | — |
| Mar | 1,410 | 58 | 49 | 42 | 38 | 35 | 33 | 31 | 30 | 30 | — | — |
| Apr | 1,630 | 58 | 49 | 42 | 38 | 35 | 33 | 31 | 30 | — | — | — |
| May | 1,570 | 60 | 51 | 44 | 40 | 37 | 35 | 33 | — | — | — | — |
| Jun | 1,750 | 67 | 58 | 51 | 46 | 43 | 41 | — | — | — | — | — |
| Jul | 1,920 | 69 | 59 | 53 | 48 | 45 | — | — | — | — | — | — |
| Aug | 1,860 | 71 | 61 | 55 | 50 | — | — | — | — | — | — | — |
| Sep | 2,080 | 71 | 61 | 55 | — | — | — | — | — | — | — | — |
| Oct | 2,240 | 73 | 63 | — | — | — | — | — | — | — | — | — |
| Nov | 2,190 | 73 | — | — | — | — | — | — | — | — | — | — |

- **交互**：悬停/点击热力格实时同步曲线、纵向标尺、圆点、十字高亮与顶部洞察；点击两行首月份按钮触发蓝/橙双队列对比（底栏提供 Clear 按钮）；切换 `Percent` / `Teams` 显示百分比或绝对团队数（`Math.round(size * pct / 100)`）；方向键在三角矩阵内逐格移动、`Enter`/`Space` 锁定或对比、`Escape` 清除对比；`prefers-reduced-motion: reduce` 关闭过渡。
- **URL 冻结与截图**：支持 `?mode=percent|teams`、`?row=0..10|none`、`?col=0..10`、`?compare=0..10`、`?theme=light|dark`、`?static=1`。`preview.png` 使用默认 `1280×800` 视口 + `?mode=percent&row=0&col=2&static=1`。

English summary: a single-file HTML (`lang="en"`, Inter 400/500 via Google Fonts, zero dependencies) cohort retention card (`920×755px`, `padding: 28px 28px 24px`, `border-radius: 18px`, `#ffffff` on `#f3f3f1`; dark `#191918` on `#111110`). Top bar has `Workspace retention` (`14px/500`) on the left and `• Percent`, `Teams`, `Dark` controls (`13px`) on the right. Headline displays `38% of January teams stayed` (`28px/32.2px 400`, `ls: -0.616px`) and `486 of 1,280 teams after 3 months, 10 points below average` (`14px`). An `864×182` SVG curve chart (`20%–80%` gridlines `#efefec`) plots faint gray Catmull-Rom splines for all 11 cohorts (`Jan`–`Nov`), a `#6b6b68` `Average` curve, a vertical guide line at Month 3 (`x = 287`), and a bold `#2a78d6` curve + white-stroked dot for `Jan`—with all 11 monthly x-coordinates aligned pixel-for-pixel to the centers of the 11 columns below. Below sits an 11-row triangular heatmap (`52px 62px repeat(11, 66px)`, `gap: 2px`, `30px` rows, `6px` cell radius) using a 5-stop blue ramp (`#e6f0fc`→`#1c5cab` light; `#1b2a3d`→`#9cc6f8` dark) across `25%–73%`, crosshair emphasis (active row `Jan` and active column `3` at `opacity: 1`, other cells at `0.45`, active cell `38` with `inset 0 0 0 2px #17181a`), two-month blue/orange comparison, `Percent`/`Teams` toggle, keyboard arrow navigation, and footer legend (`Select two months to compare` + `25% [96×6 gradient pill] 73% active`). Capture at `1280×800` with `?mode=percent&row=0&col=2&static=1`.
