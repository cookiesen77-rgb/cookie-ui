# Prompt · 堆叠柱状图（Stacked bars）

> 技法参考 Bencho Block「Stacked bars」（https://bencho.dev/blocks/stacked-bars）：只借鉴「堆叠柱 + 基线下的负向柱 + 悬停描环与弹簧滑动的提示框 + Day / Week 切换时错峰重长和逐位落字」的结构与实测数值；标题、分类、日期、数据自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一张订单卡片：标题和 Day / Week 分段切换、总数、20 列堆叠柱状图、两端日期。Google Fonts 加载 `Inter:wght@400;500`。

## 颜色
- 卡片中性色全部是 `color-mix(in srgb, var(--on) N%, var(--slab))`：浅色 `--on: #17181a; --slab: #fff`，深色 `--on: #fff; --slab: #1c1d20`。舞台浅色 `#f3f3f4`、深色 `#111113`。原件深色表面 `#0e0f11` 比本库舞台还暗，改用 `#1c1d20`，比例照搬。
- 分类色（深浅相同，自下而上）：`#3d7bff`、`#d77bf2`、`#ff7a1a`、`#ffbe1a`；负向 `#e5484d`。焦点环浅色 `#2231dd`、深色 `#8f98ff`。

## 结构与尺寸
- 卡片：`width: 300px; padding: 16px; border-radius: 20px`，纵向 flex、`gap: 16px`，`400 13px/1.5 Inter`，`user-select: none`。总高 275px。
- 头部：flex、竖向居中、`gap: 12px`。标题「Orders」`flex: 1`，`500 16px/22px`、`letter-spacing: -0.16px`。
- 分段切换（`role="tablist"`）：`display: grid; grid-template-columns: 1fr 1fr; padding: 2px`、全圆角，底色 `on` 6% 透明叠加；两格等宽（按较宽的「Week」，各 58.92px，整体 121.84×34）。滑块绝对定位 `top/left: 2px`、宽一格、高 30px、全圆角、底色 `--slab`，选中 Week 时 `translateX(100%)`，`transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)`。按钮 `height: 30px; padding: 0 12px`、透明底、`500 13px/1.5`；未选中色混 52%、悬停混 72%、选中 `--on`；按下 `scale: 0.96`；`transition: color 0.16s, scale 0.16s` 同一条曲线；焦点 `outline: 2px solid; outline-offset: 0`。
- 总数行：flex、`align-items: baseline; gap: 8px; margin-bottom: -4px`。数字 `500 30px/32px`（比例数字），每个字符一个 `inline-block`；后跟「orders」，色混 52%。
- 绘图区：`268×127`、`position: relative`、`cursor: crosshair`。基线：离底 22px、高 1px、`on` 12% 透明叠加。
- 20 列，列宽 `(268 − 6·19) / 20 = 7.7px`，列距 6px（步距 13.7）。每列里 4 段正向柱 + 1 段负向柱，都绝对定位、宽同列、`border-radius: 2.5px`。
  - 正向柱从离底 25px 起往上叠，段间 2px；比例按当前模式里合计最大的一列定：那一列 4 段加 3 个间隔正好 100px（顶端离绘图区顶 2px）。
  - 负向柱顶固定在离底 20px，往下挂；最大值对应 18px。
  - `transition: height 0.6s, bottom 0.6s` 用 `cubic-bezier(0.22, 1, 0.36, 1)`，第 i 列延迟 `i × 14ms`；`background-color 0.16s` 不延迟。
- 底部日期：flex 两端对齐、`margin-top: -8px`，`11px/14px`，色混 32%，写第一列和最后一列的起始日。

## 数据
- Week：20 周，自 Mar 9 起；Day：20 天，自 Jun 24 起。分类 Web / App / Store / Partner，负向 Refunds。用固定种子的伪随机生成（每周四类分别取 2150–3500、1600–2600、880–1450、1050–1820，每天 180–380、150–300、70–150、80–180；Refunds 每周 30–74、每天 3–9），刷新不变。
- 总数 = 当前模式 20 列正向合计，`toLocaleString('en-US')` 加千分位。

## 悬停
- 指针在绘图区内任意高度移动：取 `floor(x / 13.7)` 那一列（夹到 0–19）为当前列；离开绘图区取消。
- 当前列以外所有柱的颜色变成 `color-mix(in srgb, 原色 38%, var(--slab))`（0.16s 过渡）。
- 描环：`border: 1.5px solid`（色混 52%）、`border-radius: 5.5px`，宽 `7.7 + 6`，从柱顶上方 3px 包到负向柱底下方 3px。
- 提示框：`top: 0`，至少 132px 宽（放不下时按内容撑宽），`padding: 8px 10px`、`border: 1px solid`（混 10%）、`border-radius: 10px`、底色 `--slab`，`12px/16px`，纵向 flex `gap: 4px`。
  - 首行：日期（色混 52%，不换行）和该列合计，`margin-bottom: 2px`，两端对齐。日期格式：Day 模式写单日（如 `Jul 2`）；Week 模式写 7 天区间，中间用空格加短破折号 ` – `（en-dash `U+2013`），同月省略终点月份（如 `May 4 – 10`），跨月两侧都带月份（如 `Apr 27 – May 3`）。
  - 下面是最大的两类、按数值降序，再加一行 Refunds：每行 8×8 圆角 2px 色块、`gap: 6px`、标签 `flex: 1`（色混 72%）。
  - 提示框内**所有数值**（含首行合计与下方明细行的 `<b>`）统一为 `font-weight: 500; font-variant-numeric: tabular-nums; color: var(--on)`，不要保留 `<b>` 默认的 `700` 粗体。
  - 横向位置：放在当前列右侧 8px；超出右边界就放左侧 8px；两边都放不下就把右侧位置夹进 `[0, 268 − 宽]`。
- 描环和提示框的 `opacity` 都是 `0.16s` 过渡。位置（环的 x、y、高，提示框的 x）由同一个弹簧追目标：`a = 360·(目标 − x) − 32.5·v`（ζ≈0.86，约 280ms 到位、几乎不过冲），换列时从当前位置和速度接着走；从隐藏状态（包括正在淡出时）重新出现则直接落到目标位置，不滑。

## Day / Week
- 切换时：滑块和按钮颜色过渡；各段按新数据和新比例走 0.6s 过渡（列错峰 14ms）；日期换成新模式的首尾日；悬停中的提示框内容和位置随之更新。
- 总数整串换新：旧字立即消失，每个新字从 `translateY(5.4px)`（下方）升起，位移 500ms、曲线 `linear(0, 0.193 5%, 0.364 10%, 0.519 15%, 0.651 20%, 0.766 25%, 0.852 30%, 0.929 35%, 0.979 40%, 1.019 45%, 1.045 50%, 1.06 55%, 1.066 60%, 1.064 65%, 1.057 70%, 1.046 75%, 1.034 80%, 1.021 85%, 1.011 90%, 1.003 95%, 1)`；同时 210ms `opacity 0 → 1`、`blur 2px → 0`，曲线 `cubic-bezier(0.03, 0.21, 0.64, 1)`。第 i 个字符延迟 `i × 70ms`，`fill: backwards`。无论变大变小都从下方升起（原件如此）。
- 真实点击切换时播一声短促的「嗒」：三角波 380Hz → 低通 1700Hz → 增益 0.0001 在 5ms 内指数升到 0.047、20ms 时降回，40ms 停。

## 首屏
- 所有柱先置为高度 0（正向柱 `bottom: 25px`、负向柱 `bottom: 20px`），强制一次布局后再写入真实高度，柱子按列错峰从 0 长出。总数不动画。

## 键盘与无障碍
- 分段切换用 roving tabindex：左右方向键切换并移动焦点。
- 绘图区 `tabindex="0"`、`role="group"`，带说明。键盘聚焦时显示第 0 列（或上次的列）；←/→ 逐列、Home/End 到两端、Esc 收起；失焦收起。键盘换列时把「日期，合计，两类数值，Refunds」写进 `aria-live="polite"` 的隐藏文本。原件绘图区不可聚焦，这是补上的。
- 焦点 `outline: 2px solid; outline-offset: 4px; border-radius: 6px`。

## 降级
- `prefers-reduced-motion: reduce`：滑块、按钮、柱子、描环、提示框都不做过渡，弹簧直接落位，数字直接换。音效照常。

## 截图参数
- `?hover=i`：首屏后用同一个函数让第 i 列处于悬停状态（缺省 8）。
- `?switch=ms`：直接落在 Week 终态，再真的切一次 Day（程序切换不出声），把柱子过渡和数字动画暂停在 `ms` 毫秒（缺省 300）。
