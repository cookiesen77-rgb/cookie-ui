# Prompt · 预算圆环（Budget donut）

> 技法参考 Bencho Block「Budget donut」（https://bencho.dev/blocks/budget-donut）：只借鉴「立体圆环与平面圆环互相变形、扇区抽出、总数逐位换字」的结构与实测数值；数据、文案、图标自拟，代码自写，MIT。

做一张 360 宽的花费卡：标题、3D / Flat 切换、五块扇区的圆环、正中总数、底部图例。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500`；`-webkit-font-smoothing: antialiased`。
- 颜色只定三个量，其余都由墨色按比例混进表面：浅色 `--stage: #f3f3f4; --on: #17181a; --slab: #fff; --focus: #2231dd`，深色（`prefers-color-scheme: dark`）`--stage: #111113; --on: #fff; --slab: #1c1d20; --focus: #8f98ff`。次要文字是 `color-mix(in srgb, var(--on) 60%, var(--slab))`（原件 52%，浅色下不足 4.5:1，本库统一提到 60%）。
- 弹簧写法 `a = k·(目标 − x) − c·v`，固定小步长积分，随时可改目标，从当前位置和速度接着走；`prefers-reduced-motion: reduce` 时直接落到终态。
- 原件点击带合成音效，本 demo 不含声音。

## 结构与尺寸
- 卡片 `360×374`，`padding: 20px; border-radius: 20px`，底色 `--slab`。
- 头部高 24px、两端对齐。标题「Trip cost」`500 16px/24px`、`letter-spacing: 0.08px`。
- 切换器：高 32px、`padding: 2px; gap: 2px; border-radius: 9px`，底色混 4%，`inset 0 0 0 1px` 描边混 9%；两个按钮高 28px、左右 12px、`500 13px`、圆角 7px，未选混 60%；滑块同圆角、同描边加 `0 1px 2px rgb(0 0 0 / .035)`，浅色 `#fff`、深色 `#3a3b3f`，位置和宽度用 k420 / c41 弹簧。
- 圆环 SVG `320×204`，上距头部 24px。总数绝对定位，中心在 `y = 102`，`500 30px/36px`，**数值始终带 `$` 前缀**（默认 `$372`，选中 `Stay` 时为 `$148`）。
- 图例：上距 20px，flex 换行居中，`gap: 6px 2px`；每项高 28px、左右 8px、内间距 6px、全圆角、`12px/18px`：8px 圆点、名称、百分比（`tabular-nums`、混 60%）。
- 数据：Stay 148、Meals 62、Rail 31、Tickets 34、Gifts 97（合计 372）。颜色依次 `#3d7bff #c86ff0 #ffb224 #34c759 #38bdf8`，深浅相同。

## 圆环几何
- 从 12 点方向顺时针排。每块先在盘面上算轮廓：外半径 R、内半径 0.68R，相邻两块之间是 5px 宽的**平行**缝（不是角度缝），四角圆角 0.085R。
- 投影：`x = 160 + px`，`y = 圆心y + py × 俯仰`。立着时 `R = 130`、俯仰 0.6、厚度 24px；躺平时 `R = 92`、俯仰 1、厚度 0。
- 圆心 y = 底面 − 厚度：底面立着时 114.2、躺平时 102.2（所以两种状态整体都居中在 102）。
- 顶面是投影后的轮廓；侧壁把轮廓里外法线朝下的边逐条往下拉「厚度」那么长，合成一条路径（统一绕向，避免重叠处挖空），颜色 `color-mix(in oklab, 原色 78%, #000)`。按中线角从远到近画，选中的最后画。

## 3D ↔ Flat
- 一根临界阻尼弹簧（k36 / c12，约 1s）同时驱动半径、俯仰、底面和**逆时针整整一圈**的旋转。
- 厚度是每块各一根弹簧（k360 / c38），按数据顺序每块晚 28ms。
- 去 Flat：厚度立刻开始逐块塌，主弹簧晚 110ms 起步；回 3D：主弹簧立刻走，厚度晚 360ms 起逐块长回来。中途反向点击从当前状态接着走。

## 悬停与选中
- 悬停扇区或图例：立着时该块抬起 3px（k780 / c56），躺平时外缘加宽 2px。
- 点选（再点一次或 Esc 取消）：立着时沿自己的中线方向外推 16px（纵向再乘俯仰）、抬起 12px，躺平时改成外缘加宽 7px；k324 / c22.7，约 8% 过冲。
- 未选中的其余扇区与图例**全部去彩改成中性灰**（用 `--on` 混进 `--slab`，不是把原色淡化成浅彩）：未选扇区顶面 `color-mix(in srgb, var(--on) 10%, var(--slab))`、侧壁 `color-mix(in srgb, var(--on) 20%, var(--slab))`；未选图例圆点 `color-mix(in srgb, var(--on) 20%, var(--slab))`、文字 `color-mix(in srgb, var(--on) 60%, var(--slab))`，`fill`/`background` 过渡 0.26s；选中项的图例胶囊底色 `color-mix(in srgb, var(--on) 6%, var(--slab))`。
- 总数换成该项金额（同样带 `$` 前缀，如 `$372` → `$148`）：位数不变时，没变的字符（含 `$`）不动；变了的旧字 150ms 模糊到 3px 淡出，新字从下方 9px 弹上来（480ms、约 6% 过冲，同时 210ms 去模糊淡入），第 i 位晚 26ms；位数变了整串都换。

## 无障碍
- 切换器是 `radiogroup`，方向键切换；图例是带 `aria-pressed` 的按钮；圆环 `aria-hidden`，选中结果写进 `aria-live`。

## 截图参数
- `?pick=0` 选中第 0 块的终态；`?flat=300` 切到平面并停在第 300ms。都用同一套弹簧同步推进。
