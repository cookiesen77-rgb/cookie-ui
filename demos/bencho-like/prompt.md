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
- 爆花层以心形中心为原点，`pointer-events: none`，在心形**下面**（心形压在圆环上）。
- 每个属性单独一条 WAAPI 动画，整体 `linear`，缓动只写在分段关键帧上（整体缓动会把关键帧时间点扭到前面，圆环会提前掏空）。
- 圆环：`34×34` 圆，`border: 17px solid`（实心圆），透明度 0 起，全长 580ms：
  - scale：`0.15 → 1`（0–220ms，`cubic-bezier(0.25, 1, 0.5, 1)`）→ `1.12`（220–580ms，`ease-out`）。
  - 颜色：`#e5484d → #cc8ef5`（0–220ms，同上缓动），之后保持。
  - 边框：17 保持到 220ms → 2（220–360ms，`cubic-bezier(0.5, 1, 0.89, 1)`）→ 保持到 430ms → 0（580ms）。
  - 透明度：1 保持到 430ms → 0（522ms，`cubic-bezier(0.2, 0.8, 0.4, 1)`）。
- 辐条：7 根，从正上方（−90°）起每 `360/7` 度一根；每根两颗点：A `5px`、B `4px`，颜色成对 `[#f48ea7,#91d2fa] [#cc8ef5,#f5a524] [#8ce8c3,#e5484d] [#91d2fa,#9fc7fa] [#f5a524,#f48ea7] [#e5484d,#cc8ef5] [#9fc7fa,#8ce8c3]`。延迟 200ms 后 600ms `cubic-bezier(0.22, 1, 0.36, 1)`：A 从 `translate(12px, −4px)` 飞到 `(25px, −6.4px)`，B 从 `(12px, 4px)` 到 `(20px, 6.4px)`，都从 scale 1 缩到 0；飞行动画**不带** `fill: backwards`，另用一条 200ms 起、60ms 的透明度 `0 → 1` 动画淡入，延迟期间点不可见。
- 实心心形：延迟 210ms 后 560ms 分段关键帧 `0 →(ease-out) 1.385(21.4%) →(ease-in-out) 1.25(44.6%) →(ease) 0.972(69.6%) →(ease-in-out) 1`。

## 计数
- `Intl.NumberFormat('en-US')` 格式化；每位数字放进 `height: 20px; overflow: hidden` 的小轮，逗号单独一个 span；`tabular-nums`，每位约 10.2px 宽。
- 位数不变时只转变化的位，像滚轮一样只朝一个方向转：旧数字 `translateY 0 → −20px` 淡出、新数字 `20px → 0` 淡入，点赞和取消都一样；420ms `cubic-bezier(0.25, 1, 0.5, 1)`。位数变化时整串重建。

## 可访问性与降级
- `:focus-visible`：`2px` 主色描边、`outline-offset: 2px`。
- `prefers-reduced-motion: reduce`：不放爆花、不过冲，数字直接替换，按钮不缩放。

## 截图参数
- `?burst`：已赞 1,301，把上面整组真实动画暂停并定格在点击后 320ms（`animation.pause(); animation.currentTime = 320`），不手摆样式：圆环已掏空成约 3px 的紫环，心形冲到约 1.38 倍，彩点飞到一半。
