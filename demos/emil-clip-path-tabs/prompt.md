# Prompt · 裁切换色标签（clip-path tabs）

> 技法来源：Emil Kowalski《The magic of clip-path》一文的「Tabs transition」示例。借鉴的是「把标签列表复制一份、改成选中配色叠在上面，用 `clip-path: inset()` 只露出选中项，切换时只动画 clip-path」。
>
> 和弹簧滑块式胶囊标签（一个独立的高亮块在文字下面滑动、文字颜色另行过渡）的区别：这里没有独立滑块，也不过渡文字颜色。高亮块和白字属于同一层，被同一个 clip 裁出来，所以切换途中一个词可以半白半黑，颜色边界就是裁切边界，永远对齐；时长和曲线就是 clip-path 的一条 CSS transition。

做一个单文件 HTML（除 Google Fonts 外零依赖）：页面正中一张演示卡，卡里一排 4 个带图标的标签，右上角两个小控件，底部一块显示当前 clip-path 值的代码条。

## 字体与页面

- Google Fonts 一条 `<link>`（两条 preconnect、`display=swap`）：`Inter` 400/500、`JetBrains Mono` 400。
- body：`min-height: 100dvh; display: grid; place-items: center; padding: 16px`，`font: 400 16px/24px Inter`。
- 颜色变量（浅 / 深）：页面 `#fdfdfc` / `#0a0a09`；卡片 `#fff` / `#11110e`；线 `#e9e8e6` / `#2a2a28`；正文 `#21201c` / `#eeeeec`；次要 `#82827c` / `#8f8f8a`；代码底 `#f9f9f8` / `#191917`；强调蓝两套都是 `#2090ff`，强调上的字 `#fdfdfc`。跟随 `prefers-color-scheme`，`?theme=light|dark` 强制（`<head>` 同步脚本写 `html[data-theme]`）。

## 演示卡（`<main>`）

- `position: relative; width: min(644px, 100%); height: 256px; display: grid; place-items: center; border: 1px solid 线色; border-radius: 12px`。
- 右上角（`top: 16px; right: 16px`，flex）两个文字按钮，12px/20px 400、高 20px、次要色、无边框无底，悬停与按下态变正文色（.15s）：
  - 「Toggle clip path」（左右内边距 16px，`aria-pressed`）：切换后去掉上层的 clip-path（`clip-path: none`），整条蓝色列表都露出来，再点恢复。
  - 「1x」（左右内边距 8px）：点一下变「0.2x」，切换时长从 0.25s 改成 1.5s；再点回到 1x。
- 底部代码条：`position: absolute; left: 50%; bottom: 20px; translateX(-50%)`，`padding: 4px 8px`、1px 线色边、圆角 6px、代码底色，`JetBrains Mono` 12px/20px，单行、溢出省略号；内容是当前选中项的目标值，如 `clip-path: inset(0 24.28% 0 49.22% round 17px);`（`.00%` 省成 `%`）。

## 两层标签

- 外层 `.tabs`：`position: relative`，宽度由内容撑开（卡片 grid 居中）。
- 底层 `<ul>`：`display: flex; justify-content: center`、无列表样式。4 个 `<li><button>`：Invoices / Payouts / Accounts / Reports，每个按钮 `display: flex; align-items: center; gap: 8px; height: 34px; padding: 0 16px; border-radius: 9999px`，Inter 500 14px/20px、正文色、不折行；前面一个 16×16 线性图标（`currentColor` 描边 1.4、圆头圆角，自绘：票据、银行卡、人像、柱状图）。底层按钮有 `aria-pressed`，是唯一可聚焦的一套；`:focus-visible` 2px 强调蓝描边、偏移 2px。
- 上层：一个 `div`（`position: absolute; inset: 0; z-index: 1; overflow: hidden; aria-hidden="true"`）里放同样结构的第二份 `<ul>`，`<ul>` 背景强调蓝，按钮文字和图标为强调上的字色，按钮 `tabindex="-1"`。
- 上层 `div` 的 `clip-path: inset(0 R% 0 L% round 17px)`，`transition: clip-path var(--dur, .25s) ease`。L = 选中项 `<li>` 的 `offsetLeft / ul.offsetWidth × 100`，R = `100 − (offsetLeft + offsetWidth) / ul.offsetWidth × 100`，保留两位小数；圆角 17px = 按钮高的一半，所以裁出来的就是一颗胶囊。初始选中第 1 项，首帧直接到位不动画。
- 点击：在外层 `.tabs` 上委托（被裁掉的区域不参与命中，点上层只能点到当前选中项），按 `data-i` 选中。键盘：焦点在底层时 ←/→ 循环、Home/End 首尾，选中并移焦；选中项 `tabindex=0`、其余 −1。
- 布局宽度变化（字体加载完成、窗口缩放）用 `ResizeObserver` 监听底层 `<ul>`：宽度真的变了才重算，并临时关掉 transition 直接到位。
- `max-width: 520px`：卡片高 240px；两层列表都隐藏第 3 个 `<li>`（Accounts），一行放下；若选中项被隐藏，落到右侧下一个可见项（没有就最后一个）；右上控件左右内边距 10px；代码条 11px。
- `prefers-reduced-motion: reduce`：上层 transition 设为 none（直接切换）。

## 截图参数

- `?tab=N`（0–3）预选；`?from=M&at=0.5`：停在从第 M 项切到第 N 项的半途，L 与 R 各自按 `at` 线性插值，关掉 transition（字体加载导致重算时也要保持这一帧）。任何真实点击都清掉这个停帧。
- 截图：`640×400` 视口、缩放 2，`?tab=2&from=1&at=0.5`——蓝色胶囊横跨 Payouts 右半与 Accounts 左半，两个词都是一半白一半黑。
