# Prompt · 弹性展开卖点卡

> 技法来源：Cue Kit「Flex-Grow Benefits Reveal」（MIT）。借鉴的是「四张卡一行，悬停那张 flex 变大并换底色，收起态与展开态两层内容上下交叉淡换」，纯 CSS 驱动。

做一个单文件 HTML（不加载外部图片；唯一外部依赖是 Google Fonts 的 `Geist:wght@400;600`，`display=swap`，配 preconnect），一个产品卖点区块：上方标题区，下方四张等宽卡片，悬停或键盘聚焦的卡片变宽并换成另一套内容。

## 字体（按原作实测）

- body `font: 16px/1.5 system-ui, sans-serif`；区块 `font-family: Geist, system-ui, sans-serif`（小标、段落、卡片描述用它，Geist 由 Google Fonts 加载 400/600）。
- 大标题、大号编号、卡片标题用 `font-family: sans-serif`（系统通用无衬线，macOS 上是 Helvetica），不要声明未加载的具名字体。
- 大标题不加字距（`letter-spacing: normal`）；右侧段落与卡片描述行高 1.2。

## 配色（深浅两套，跟随系统）

| 角色 | 浅色 | 深色 |
|---|---|---|
| 页面底（区块外） | #fff | #080b12 |
| 区块底 | #f2f5fb | #0d121c |
| 卡片（收起） | #e6ecf7 | #161d2b |
| 卡片（展开） | #ffffff | #1e2738 |
| 正文 / 标题 | #16233d | #e8edf7 |
| 次要文字 | #5e6472 | #9aa3b5 |
| 强调色 | #3358df | #7d97ff |
| 大号编号 | #c8d3e5 | #34405a |
| 散落方块 主 / 浅 / 小 | #5b9cf6 / #a5c8fb / #8ab8fa | #4d7fd6 / #2e4f8a / #3a64ad |
| 截图底 / 清单卡 / 清单分隔 / 清单字 | #e9ebef / #fff / #e5e7eb / #6b7280 | #111826 / #1b2433 / #2a3546 / #9aa3b5 |
| 展开阴影 | 0 12px 24px rgb(51 88 223/.1) | 0 12px 24px rgb(0 0 0/.4) |

## 结构

- 页面 `min-height: 100dvh`，区块在视口里垂直居中。
- 区块：`max-width: 1240px` 居中、自带区块底色（宽屏时两侧露出页面底），内边距 80px 20px，纵向 flex、间距 40px。
- 标题区：≥ 768px 时左右两端对齐、底对齐；窄屏纵向、间距 32px。
  - 左：强调色小标「Why us」（14px / 600 / 大写 / 字距 .02em），下方 12px 是两行大标题「Ship premium sites,」「not prompt scavenger hunts」：40px（≥ 768px 时 52px）/ 500 / 行高 1.05。
  - 右：一段 16px 次要文字，`max-width: 420px`，行高 1.2：「Most component libraries hand you generic building blocks. This one hands you finished sections — paste-ready, animation-perfect, and production-grade from the first render.」
- 卡片行：≥ 768px 横排、高 420px；窄屏纵排、高 500px；间距 12px。

## 卡片

- `<article tabindex="0">`，`flex: 1`，圆角 12px，`overflow: hidden`。悬停 / `:focus-within` / `.is-open` 时：`flex: 1.25`、底色换展开色、圆角变 20px、加展开阴影。四个属性一起过渡 500ms `cubic-bezier(.16, 1, .3, 1)`。
- 两层内容都绝对定位铺满，opacity 与 transform 各 400ms ease 过渡：
  - **收起层**（默认可见）：内边距 20px 20px 40px，纵向两端分布：上面大号编号 `01.`（52px / 500 / 行高 1 / 编号色），中间一块方块图（`flex: 1`、上下各 16px 外边距、`position: relative`）：一个铺满容器的 SVG，画散落的浅蓝小方块。方块用 `<rect>` 画，坐标与宽高是 viewBox 单位，颜色是叠在收起卡底色上的最终色；`preserveAspectRatio="xMidYMid slice"`、`shape-rendering="crispEdges"`（等价原作 `<img>` 的 object-fit: cover），深色主题整体 `opacity: .55`：
    - 第 1 张（viewBox 0 0 435 328）：(299.5, 34.7) 37.3×36.0 #6dacfb；(267.5, 101.3) 34.7×34.7 #bed7f9；(352.8, 136.0) 32.0×33.3 #c7ddf9；(283.5, 202.7) 36.0×36.0 #92c0fb；(351.5, 270.7) 33.3×36.0 #8abdfb
    - 第 2 张（viewBox 0 0 480 354）：(329.9, 37.4) 37.4×37.4 #61a8fe；(128.5, 112.3) 37.4×37.4 #63a9fe；(275.3, 129.5) 37.4×37.4 #64a9fe；(386.1, 146.8) 34.5×36.0 #c6ddf9；(73.8, 165.5) 37.4×37.4 #8ec0fc；(211.9, 220.2) 37.4×37.4 #c7ddf9；(311.2, 220.2) 37.4×37.4 #8dbefc；(157.3, 237.4) 73.4×73.4 #a0c9fb；(384.6, 292.1) 36.0×38.9 #89bdfc
    - 第 3 张（viewBox 0 0 480 354）：(329.9, 37.4) 37.4×37.4 #61a8fe；(128.5, 112.3) 37.4×37.4 #63a9fe；(275.3, 129.5) 37.4×37.4 #64a9fe；(386.1, 146.8) 34.5×36.0 #c6ddf9；(73.8, 165.5) 37.4×37.4 #8ec0fc；(211.9, 220.2) 37.4×37.4 #c7ddf9；(311.2, 220.2) 37.4×37.4 #8dbefc；(157.3, 237.4) 73.4×73.4 #a0c9fb；(384.6, 292.1) 36.0×38.9 #89bdfc
    - 第 4 张（viewBox 0 0 480 354）：(329.9, 37.4) 37.4×37.4 #61a8fe；(183.1, 92.1) 38.9×37.4 #88bdfc；(329.9, 109.4) 37.4×37.4 #8dbefc；(386.1, 146.8) 34.5×36.0 #c6ddf9；(239.3, 177.0) 37.4×38.9 #92c2fc；(314.1, 220.2) 37.4×37.4 #63a9fe；(92.5, 292.1) 37.4×38.9 #6aacfd；(384.6, 292.1) 36.0×38.9 #89bdfc；(258.0, 293.6) 37.4×37.4 #80b7fd
    下方是卡片标题（20px / 500，`font-family: sans-serif`）。卡片展开时收起层 `opacity: 0; transform: translateY(-10px); pointer-events: none`。
  - **展开层**（默认 `opacity: 0; transform: translateY(10px); pointer-events: none`，内边距 8px，纵向 flex；悬停 / `:focus-within` / `.is-open` 时归位可见）：
    - 上方「截图」占位：`flex: none; aspect-ratio: 1.56`、圆角 12px、截图底色、居中一张宽 64% 的任务清单卡（清单卡底色、圆角 6px、内边距 8px 0、阴影 `0 8px 20px rgb(0 0 0/.08)`、8px / 行高 12px / 清单字色）：首行「TODAY'S PLAN」（7px、字距 .08em、下分隔线 1px 清单分隔色、下内边距 6px 下外边距 3px），后四行内边距 3px 10px、间距 6px，左带 7×7px 圆角 2px 方点（前 3 项实心散落方块主色、第 4 项空心 1px 清单分隔色内描边），文案依次为「Draft personal notes」「Send email to Marek」「Booked meeting」「Update CRM」。
    - 下方文字区：`flex: 1`、纵向垂直居中、间距 8px、左右内边距 16px；标题 32px / 500 / 行高 1.1（`font-family: sans-serif`），描述 14px / 行高 1.2 / 次要文字色。
- 四张卡的编号、标题与描述：
  1. `01.` /「Award-tier craft」/「Every section is modelled on site-of-the-day winners — hyper-polished, spring-driven, and calibrated to feel premium out of the box.」
  2. `02.` /「Paste-ready prompts」/「Any AI builder — pixel-perfect prompts land the exact layout, motion, and copy on the first shot. No re-prompting.」
  3. `03.` /「Working code, always」/「HTML, CSS, JS, React — every component ships production-ready. Drop in, wire up, ship this weekend. No half-finished abstractions.」
  4. `04.` /「Grows with the web」/「Every new standout site adds fresh components. The library expands as the craft ceiling rises — you never fall behind trend.」

## 边界

- 焦点：卡片 `:focus-visible` 在展开阴影基础上叠 `0 0 0 2px` 强调色描边。
- `prefers-reduced-motion: reduce`：卡片与两层内容只保留 `opacity 200ms ease` 过渡，去掉位移与弹性缩放。
- URL 参数 `?open=2`：打开即给第 2 张卡（1 开始计）加上 `.is-open` 停在展开态（截图用）。
