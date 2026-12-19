# Prompt · 点赞爆花（Like burst）

> 技法参考 Bencho Block「Like」（https://bencho.dev/blocks/like）：只借鉴「圆环掏空 + 辐条彩点 + 心形过冲 + 单位数滚动」的时间线与数值，代码自写，MIT。

做一个单文件 HTML，页面正中一个点赞按钮，初始 1,300 个赞。Google Fonts 加载 `Inter:wght@500`。

## 按钮
- 背景浅色 `#f3f3f4`、深色 `#111113`。按钮浅色白底、深色 `#232427`，文字浅色 `#17181a`、深色 `#f4f4f5`；无边框无阴影。
- `height: 44px; padding: 0 20px 0 16px; gap: 8px; border-radius: 22px`；`font: 500 16px/24px Inter; letter-spacing: -0.16px`；宽约 109px。
- `transition: scale 220ms cubic-bezier(0.22, 1, 0.36, 1)`，`:active` 时 `scale: 0.965`。悬停无变化。
- `aria-pressed` 表示是否已赞，`aria-label` 写「点赞，1,301 个赞」这类完整句。

## 心形
- `20×20` 的相对定位容器，里面叠两个 24 视图盒心形 SVG（圆头圆角、描边 2）：描边版（`fill: none`，文字色）和实心版（`fill` 与描边都是 `#e5484d`）。
- 未赞：只显示描边版。已赞：描边版隐藏，实心版 `scale: 1`。取消赞：直接切回描边版，不做动画。

## 爆花（只在点赞时，时间从点击算起）
- 爆花层以心形中心为原点，`pointer-events: none`。
- 圆环：`34×34` 圆，`border: 17px solid`（实心圆），透明度 0 起。WAAPI 540ms：`0%` scale 0.15、边框 17、颜色 `#e5484d`；`37%` scale 1、边框 17、颜色 `#cc8ef5`；`74%` scale 1.1、边框 2；`100%` scale 1.12、边框 0、透明度 0；整体 `cubic-bezier(0.22, 1, 0.36, 1)`。
- 辐条：7 根，从正上方（−90°）起每 `360/7` 度一根；每根两颗点：A `5px`、B `4px`，颜色成对 `[#f48ea7,#91d2fa] [#cc8ef5,#f5a524] [#8ce8c3,#e5484d] [#91d2fa,#9fc7fa] [#f5a524,#f48ea7] [#e5484d,#cc8ef5] [#9fc7fa,#8ce8c3]`。延迟 200ms 后 600ms `cubic-bezier(0.22, 1, 0.36, 1)`：A 从 `translate(12px, −4px)` 飞到 `(25px, −6.4px)`，B 从 `(12px, 4px)` 到 `(20px, 6.4px)`，都从 scale 1 缩到 0；动画前透明度 0（`fill: backwards`）。
- 实心心形：延迟 200ms 后 570ms 关键帧 `0 → 1.39(24%) → 1.25(47%) → 1.03(59%) → 0.97(71%) → 1`。

## 计数
- `Intl.NumberFormat('en-US')` 格式化；每位数字放进 `height: 20px; overflow: hidden` 的小轮，逗号单独一个 span；`tabular-nums`，每位约 10.2px 宽。
- 位数不变时只转变化的位：点赞时旧数字 `translateY 0 → 20px` 淡出、新数字 `20px → 0` 淡入（两者交错）；取消赞方向相反（±20 取反）；380ms `cubic-bezier(0.25, 1, 0.5, 1)`。位数变化时整串重建。

## 可访问性与降级
- `:focus-visible`：`2px` 主色描边、`outline-offset: 2px`。
- `prefers-reduced-motion: reduce`：不放爆花、不过冲，数字直接替换，按钮不缩放。

## 截图参数
- `?burst`：已赞 1,301，定格在约 400ms：圆环 `scale 1.07`、边框 4px 紫色；实心心形 `scale 1.34`；A 点在 `(19px, −5.3px)`、B 点在 `(16.3px, 5.3px)`，都是 `scale 0.6`。
