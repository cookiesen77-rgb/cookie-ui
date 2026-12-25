# Prompt · 属性驱动的一次性微交互（micron）

> 技法参考 micron（https://webkul.github.io/micron/ ，MIT）：只借鉴「在元素上写一个 data 属性就触发一段一次性 CSS 动画，可绑定到别的元素」的做法；12 段关键帧、默认时长 .45s 和四种缓动按原站实测；代码自写，状态清理方式和原库不同（原库克隆替换节点，这里用 `animationend` 摘属性）。

左边是目标方块和当前触发器的属性代码，右边是面板：选效果、调时长、选缓动、点播放。

## 公共约定
- 单文件 HTML，除 Google Fonts `Inter:wght@500` 与 `JetBrains Mono:wght@400`（`display=swap`）外零依赖；正文 `14px/20px Inter, "PingFang SC", system-ui, sans-serif`，`-webkit-font-smoothing: antialiased`。
- 颜色：浅色 `--bg #f4f4f6 / --card #fff / --fg #17171c / --muted #61616b / --line rgb(0 0 0 / .08) / --seg rgb(0 0 0 / .05) / --focus #2a33ff`；深色 `#0e0e12 / #1a1a20 / #f3f3f6 / #a2a2ad / rgb(255 255 255 / .08) / rgb(255 255 255 / .06) / #9ea4ff`。跟随系统主题，`?theme=light|dark` 强制。
- 布局：`body` 内边距 20px、内容居中，最大宽 880px；两栏 `1fr 248px`、间距 12px。两张卡片都是 `--card` 底、圆角 16px、`0 0 0 1px var(--line)` 描边。宽度 ≤ 620px 时单栏、顶部对齐、内边距 16px，舞台最小高 280px。

## 舞台（左卡）
- 最小高 360px，`overflow: hidden`；上方区域居中放目标，下方是代码块。
- 目标是 120×120 的 `<button>`，圆角 10px，无边框，背景 `linear-gradient(135deg, A 0%, B 100%)`，阴影 `0 15px 23px 光晕色, 0 5px 15px 投影色`。浅色 A `#202aff`、B `#bcc5ff`、光晕 `rgb(91 80 255 / .35)`、投影 `rgb(90 41 179 / .2)`（原站实测值，原站方块 75px）；深色 A `#3a42ff`、B `#a9b3ff`、光晕 `rgb(110 100 255 / .4)`、投影 `rgb(0 0 0 / .5)`。
- 代码块：上边一条 `--line` 发丝线，内边距 `12px 16px 14px`，`12px/18px JetBrains Mono`，可折行。内容是播放按钮的开标签，每个属性单独一行缩进两格：`<button data-micron-play="…" data-micron-for="tile" data-micron-duration="…" data-micron-timing="…">`；属性名用强调色（浅 `#2a33ff`、深 `#9ea4ff`），属性值连引号用暖色（浅 `#b4410f`、深 `#ffad7a`），其余 `#3c3c46` / `#c9c9d3`。随面板实时更新。

## 面板（右卡）
- 内边距 14px，纵向 flex、间距 14px；播放按钮 `margin-top: auto` 贴底。
- 每组上方 12px/16px/500 `--muted` 标签：「效果」「时长」「缓动」；时长标签右侧显示当前值（如 `.45s`，去掉前导 0，`tabular-nums`，`--fg` 色）。
- 效果：4 列网格、间距 4px，12 个按钮依次 `shake fade jelly bounce tada groove swing squeeze flicker jerk blink pop`；按钮高 30px、圆角 8px、`--seg` 底、`--muted` 字 12px/500，选中项 `--fg` 底 `--card` 字。默认 `jelly`。点选效果立即预览一次。
- 时长：`range` 0.2–1.5、步长 .05、默认 .45，`accent-color: var(--fg)`。
- 缓动：4 列分段，`linear / in / out / in-out`，样式同效果按钮，默认 `in-out`。
- 播放：高 36px、圆角 10px、`--fg` 底 `--card` 字 500，按下 `scale(.97)` 100ms。
- 效果、缓动是 `role="radiogroup"`，只有选中项可 Tab 到；方向键移动并选中（效果组 ↑↓ 跨 4 格）。所有按钮 `:focus-visible` 2px `--focus` 描边、偏移 2px（目标方块偏移 4px）。

## 技法：属性即状态
- 触发器是任何带 `data-micron-play="<效果>"` 的元素；可选 `data-micron-for="<id>"` 把效果播到另一个元素上（绑定），不写就播到自己。`data-micron-duration`（秒）、`data-micron-timing` 一起写在触发器上。面板只改写触发器上的这些属性，播放逻辑只读属性。
- 播放按钮绑定到目标；目标自己也是触发器（不写 for），点它播同样的效果。
- 全局一个 `click` 委托：找到触发器 → 目标先移除 `data-micron` → 读一次 `offsetWidth` 强制回流（否则同一效果连点不会重放）→ 写 `--micron-duration` 和 `data-micron-timing` → 写 `data-micron="<效果>"`。全局 `animationend` 时摘掉 `data-micron`，下次可重复触发。
- CSS：`[data-micron]` 上 `animation-duration: var(--micron-duration, .45s)`、`animation-timing-function: var(--micron-ease, cubic-bezier(.4, 0, .2, 1))`；`[data-micron-timing="linear|ease-in|ease-out"]` 分别把 `--micron-ease` 设为 `cubic-bezier(0,0,1,1)`、`(.4,0,1,1)`、`(0,0,.2,1)`。每个 `[data-micron="x"]` 只设 `animation-name`；swing 另设 `transform-origin: center top`。

## 12 段关键帧（0% 与 100% 都是原状）
- shake：15% `translateX(-3px)`，25%/65% `3px`，45%/85% `-2px`
- fade：33% 透明度 .65，67% .85
- jelly：20% `scaleX(.9)`，50% `1.25`，85% `.8`
- bounce：10% `translateY(2px)`，50% `-7px`，90% `4px`
- tada：20% `scale(1.1) rotate(3deg)`，40% `scale(.97)`，60% `scale(.99) rotate(-3deg)`，80% `scale(1.05)`
- groove：15% `skewY(-10deg) rotate(8deg)`，35% `skewY(10deg) rotate(-8deg)`，55% `skewY(-6deg) rotate(-4deg)`，85% `skewY(6deg) rotate(4deg)`
- swing：20% `rotate(15deg)`，40% `-15deg`，60% `7deg`，80% `-7deg`
- squeeze：15%/85% `scaleY(.95)`，30% `.9`，55% `.75`，70% `1.3`
- flicker：20% `skewX(8deg)`，40% `-8deg`，60% `4deg`，80% `-4deg`
- jerk：20% `translateX(-5px) rotate(-15deg)`，40% `5px, 15deg`，60% `-3px, 5deg`，80% `3px, -5deg`
- blink：25% `scale(.95)`，50% `.97`，75% `.93`
- pop：20%/45% `scale(1.35, .1)`，65% `scale(.8, 1.7)`，80% `scale(.6, .85)`

## 降级与截图
- `prefers-reduced-motion: reduce`：所有效果一律换成 fade 关键帧（只动透明度），按钮去掉过渡。
- `?effect=<名>` 设初始效果；`?freeze=<0–1>` 播放后把目标的动画暂停在该进度（`currentTime = 进度 × 时长`）。截图用 `?effect=jelly&freeze=0.5`。
