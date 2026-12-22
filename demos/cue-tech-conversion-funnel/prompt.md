# Prompt

> 技法参考 Cue 组件 Stacked Conversion Funnel Flow（https://www.cuedesign.space/?c=cue404），本文按公开预览实测数值重写，代码全部自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张多渠道堆叠转化漏斗流卡片。5 条按渠道着色的渐变流带自下而上堆叠，采用**平方根高度映射**（`Math.sqrt(total / maxTotal)`，让尾部小转化阶段仍清晰可读）与**首尾平肩单调 Catmull-Rom 三次贝塞尔样条**平滑串联 5 个转化阶段。支持鼠标悬停/点击阶段实时查看分阶段人数、转化率、较上一步流失数及留存最佳渠道，支持 `7d` / `30d` / `90d` 时间窗切换与点击图例单独开关 5 个渠道（带 `360ms` 连续 SVG 路径形变动画），内置浅/深双主题、键盘方向键导航与 `prefers-reduced-motion: reduce` 降级。

## 字体与颜色

- `<head>` 通过 Google Fonts `<link>`（含 `preconnect`、`display=swap`）加载 `Inter:wght@400;500`；字体栈 `Inter, ui-sans-serif, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- **浅色主题（默认）**：
  - 页面舞台背景 `#f3f3f1`；卡片表面 `#ffffff` 配 `1px solid rgba(0, 0, 0, 0.05)`（无外阴影）；
  - 主文字 `#1d1d1f`；次文字 `#6e6e73`；弱文字（图例人数、右下提示）`#8a8a8e`；
  - 流失负色 `#d4462a`；环比正色 `#0f8a7e`；
  - 渠道带间分隔曲线 `rgba(255, 255, 255, 0.55)`（`1px`）；非激活阶段竖虚线 `rgba(255, 255, 255, 0.7)`（`stroke-dasharray: 2 3`）；激活阶段实心竖标尺 `#1d1d1f`（`1px`）；
  - 焦点环 `:focus-visible`：`2px solid #2f7fd8; outline-offset: 2px; border-radius: 8px`。
- **深色主题（系统 `prefers-color-scheme: dark` 或点击 `Dark` / `?theme=dark`）**：
  - 舞台 `#0b0b0b`；卡片 `linear-gradient(#181818, #121212)` 配 `1px solid rgba(255, 255, 255, 0.06)`；
  - 主文字 `#f2f2ef`；次文字 `#9a9a95`；弱文字 `#6f6f6a`；负色 `#f06a52`；正色 `#3fc2b2`；
  - 带间分隔线 `rgba(255, 255, 255, 0.22)`；非激活竖虚线 `#232322`；激活竖标尺 `#f2f2ef`。
- **5 条渠道水平渐变（`x1="0" x2="1"`，自下而上堆叠顺序 0→4）**：
  0. `Search`（最底）：浅 `#2f7fd8 → #4f5fe0` / 深 `#4ea3ef → #6c7ff2`
  1. `Paid`：浅 `#6c6ae6 → #a85ad6` / 深 `#8b8cf5 → #c27de9`
  2. `Partner`：浅 `#25a68f → #5aa94a` / 深 `#5ccbb6 → #8fd27c`
  3. `Digest`：浅 `#e08a1e → #d9a813` / 深 `#f0a03c → #f3cb4e`
  4. `Direct`（最顶）：浅 `#d4462a → #d23361` / 深 `#e4572e → #e9486f`

## 卡片骨架、排版与精确 SVG 几何（1440×900 与 390×844）

- 舞台：`min-height: 100dvh; display: grid; place-items: center; padding: 16px; background: var(--stage-bg);`（零横向溢出）。
- 主卡片 `<section aria-label="Visitors who billed">`：
  - 桌面（`> 640px`）：`width: min(920px, 100%); padding: 30px 32px 24px; border-radius: 32px; border: 1px solid var(--card-border);`（总尺寸 `920 × 593px`，内容宽 `854px`）。
  - 手机（`≤ 640px`）：`padding: 22px 16px 18px; border-radius: 22px;`（头部改为 `flex-direction: column-reverse; gap: 4px`，控制按钮置顶左对齐）。
- **头部区（Header）**：`display: flex; justify-content: space-between; align-items: flex-start; gap: 16px;`
  - 左侧三行读数（默认进入阶段 1 `Enrolled`）：
    1. 标签：`Enrolled`（`14px/normal 400`，`ls: -0.154px`，次文字色）；
    2. 大数：`12,220`（桌面 `44px/46.2px 400`，`ls: -1.496px`；手机 `34px/35.7px`，`ls: -1.156px`；`margin-top: 6px`，主文字色，`font-variant-numeric: tabular-nums; /* tnum-checked: tabular digits stabilize step scrub */`）；
    3. 副说明：`26% of arrivals · −35,280 left after arrived · Digest keeps the most`（`14px/normal 400`，`ls: -0.154px`，`margin-top: 8px`，次文字色，其中 `−35,280` 用真减号 U+2212 且着色 `#d4462a`）。
  - 右侧按钮组（`display: flex; align-items: center; gap: 2px; margin: -10px -9px 0 0`）：`7d`、`30d`（默认激活，文字主色 `font-weight: 500`，左侧 `::before` 画 `5×5px` 实心圆点 `margin-right: 6px`）、`90d`，以及 `margin-left: 12px` 的 `Dark` 钮；均 `13px`，`ls: -0.078px`，`padding: 12px 9px; height: 40px; border-radius: 10px`。
- **SVG 堆叠漏斗区**：`width: 100%; height: 340px; margin-top: 22px;`（桌面 `854 × 340`，手机 `324 × 340`，`tabindex="0"`）：
  - 坐标：`topPad = 34`，`bottomY = 340`，可用最大流高 `availH = 306`；5 个阶段横坐标中心 `cx[i] = W * (i + 0.5) / 5`（桌面 `85.4, 256.2, 427.0, 597.8, 768.6`），左右两端平直延展至 `x = 0` 与 `x = W`。
  - **平方根高度映射**：第 `i` 阶段总高度 `totalH[i] = 306 * Math.sqrt(T[i] / T[0])`，顶边 `topY[i] = 340 - totalH[i]`；每个启用渠道 `c` 自底向上按 `totalH[i] * (val[c][i] / T[i])` 分配厚度。
  - **平滑三次贝塞尔流带**：扩展节点 `xs = [0, cx[0], cx[1], cx[2], cx[3], cx[4], W]`、`ys = [y0, y0, y1, y2, y3, y4, y4]`，首尾水平段斜率为 `0`，中间节点采用光滑斜率 `m[k] = (ys[k+1]-ys[k-1])/(xs[k+1]-xs[k-1])`（首节点 `k=1` 与末节点 `k=5` 斜率取 `0`）与 `dx/3` 控制柄绘制上下沿闭合填充 `url(#grad-c)`，并在 4 条内部交界线描 `1px` 半透明白线。
  - **阶段竖标尺与数值标注**：每阶段在 `cx[i]` 从 `y1 = topY[i] - 6` 到 `340` 画竖线（非激活为虚线 `2 3`，激活阶段 `step=1` 为 `#1d1d1f` 实线）；总数位于 `(cx[i], topY[i] - 14)`（`13px`，居中），`i >= 1` 的百分比（`26%`、`10%`、`5%`、`3%`）位于 `(cx[i], topY[i] - 30)`（`12px`，次文字色）；有激活阶段时，其余 4 个非激活阶段的顶部数值与百分比透明度柔和降至 `0.42`。
- **底部 5 阶段名称行**：`display: grid; grid-template-columns: repeat(5, 1fr); margin-top: 12px; text-align: center;`（桌面 `12px`，`ls: -0.072px`；手机 `10.5px`，`ls: -0.063px`）：`Arrived`、`Enrolled`（激活主色）、`Started demo`、`Plan picked`、`Billed`。
- **底栏（Footer）**：`margin-top: 18px; display: flex; justify-content: space-between; align-items: center; gap: 16px;`
  - 左侧 5 个渠道切换钮（`gap: 4px 18px; flex-wrap: wrap`）：每项含 `8×8px` 渐变圆点 + 渠道名（`13px`，`#6e6e73`）+ 当前阶段人数（桌面显示 `#8a8a8e`，如 `Search 5,120`、`Paid 2,860`、`Partner 2,070`、`Digest 1,480`、`Direct 690`；总览态和手机端隐藏人数）；关闭渠道时 `opacity: 0.5` 且圆点变空心环。
  - 右侧弱提示 `Inspect a step`（`12px`，`#8a8a8e`，手机端隐藏）。

## 原创数据与交互规范

- `30d` 基准数据（`7d` 为 `round(v * 0.24)`，`90d` 为 `round(v * 2.9)`）：
  - `Search`: `[17600, 5120, 2120, 1060, 730]`
  - `Paid`: `[14000, 2860, 810, 325, 185]`
  - `Partner`: `[6000, 2070, 1000, 515, 325]`
  - `Digest`: `[4200, 1480, 550, 235, 150]`
  - `Direct`: `[5700, 690, 160, 70, 50]`
  - （全选合计 `47,500 → 12,220 (26%) → 4,640 (10%) → 2,205 (5%) → 1,440 (3%)`，总转化率 `3.03%`）
- **交互**：指针在 SVG 移动实时切阶段、点击锁定/解锁、移出（未锁定时）进入总览态（显示 `Visitors who billed`、`3.03%`（`%` 为次文字色）、`1,440 of 47,500 accounts · +0.36 pts vs prior period`）；点击 `7d`/`30d`/`90d` 或点击图例开关渠道（至少留 1 个）在 `360ms` 内平滑插值重绘 SVG；SVG 获焦支持 `ArrowLeft`/`ArrowRight` 切阶段、`Escape` 进总览态；`prefers-reduced-motion: reduce` 取消路径插值。
- **URL 冻结与截图**：支持 `?range=7d|30d|90d`、`?step=0..4|none`、`?hide=search,paid,...`、`?theme=light|dark`、`?static=1`。`preview.png` 使用默认 `1280×800` 视口 + `?range=30d&step=1&static=1`。

English summary: a single-file HTML (`lang="en"`, Inter 400/500 via Google Fonts, zero dependencies) stacked conversion funnel card (`920×593px`, `padding: 30px 32px 24px`, `border-radius: 32px`, `1px solid rgba(0,0,0,0.05)` on `#f3f3f1`; dark `linear-gradient(#181818,#121212)` on `#0b0b0b`). Header shows active step `Enrolled`, `12,220` (`44px/46.2px 400`, `ls: -1.496px`, `tabular-nums`), and `26% of arrivals · −35,280 left after arrived · Digest keeps the most` (`−35,280` in `#d4462a`) on the left, with `7d`, `• 30d`, `90d`, and `Dark` controls on the right. The `854×340` SVG stacks 5 horizontal-gradient channels bottom-to-top (`Search` blue, `Paid` purple, `Partner` teal-green, `Digest` amber, `Direct` coral-red) across 5 steps (`Arrived`, `Enrolled`, `Started demo`, `Plan picked`, `Billed`) using `Math.sqrt(T[i]/T[0])` height scaling (`availH=306`, `topPad=34`) and flat-shoulder monotone Catmull-Rom `dx/3` cubic splines with `1px rgba(255,255,255,0.55)` seams. Inactive steps show dashed white rules and dimmed `0.42` counts/percentages; the active step (`Enrolled`) shows a solid `#1d1d1f` vertical rule and crisp labels. Footer displays 5 toggleable gradient-dot channel legends with step counts (`5,120`, `2,860`, `2,070`, `1,480`, `690`) plus `Inspect a step`. Smooth `360ms` SVG path morphing on range/channel toggles, hover/click/keyboard step navigation, and `prefers-reduced-motion` support. Capture at `1280×800` with `?range=30d&step=1&static=1`.
