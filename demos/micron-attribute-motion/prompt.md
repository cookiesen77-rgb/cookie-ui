# Prompt · 属性驱动的一次性微交互（micron）

> 技法参考 micron（https://webkul.github.io/micron/ ，MIT）：核心技法是「在触发器上声明 `data-micron-play` 等属性触发一次性 CSS 动画，先摘属性再强制回流支持连点重放，并在 `animationend` 自动清状态」；12 段关键帧、默认时长 `.45s` 和四种缓动按原站实测，代码自写。

居中一张大舞台卡放着 148×148 蓝紫渐变方块，点击方块或底栏「播放」就按当前 `data-micron-play` 属性重播一次动效；底栏右侧紧凑收纳时长/缓动循环切钮，卡片下方是一条 12 效果小切换条，一次只看一个放大主角。

## 公共约定
- 单文件 HTML，除 Google Fonts `Inter:wght@500` 与 `JetBrains Mono:wght@400`（`display=swap`）外零依赖；正文 `14px/20px Inter, "PingFang SC", system-ui, sans-serif`，`-webkit-font-smoothing: antialiased`。
- 颜色：浅色 `--bg #f4f4f6 / --card #ffffff / --fg #17171c / --muted #61616b / --line rgb(0 0 0 / .08) / --seg rgb(0 0 0 / .05) / --focus #2a33ff`；深色 `#0e0e12 / #1a1a20 / #f3f3f6 / #a2a2ad / rgb(255 255 255 / .08) / rgb(255 255 255 / .06) / #9ea4ff`。跟随系统主题，`?theme=light|dark` 强制。

## 布局（单主角 + 边角小切换器）
- `body` 网格居中、`padding: 18px 16px`。外容器 `.showcase` 宽 `min(496px, 100%)`，纵向 flex、`gap: 10px`。
- **主舞台卡 `.hero`**：圆角 `20px`、`--card` 底、`0 0 0 1px var(--line)` 描边与轻投影、`min-height: 274px`（`≤480px` 为 `248px`），上方居中放 `148×148px`（窄屏 `128×128px`）目标方块 `<button class="tile">`（圆角 `16px`，`linear-gradient(135deg, var(--tile-a), var(--tile-b))`，双层光晕与投影）。
- **底栏 `.hero-bar`**：上分隔线 `1px solid var(--line)`、内边距 `10px 12px 10px 14px`；左侧单行等宽属性读数 `data-micron-play="jelly"`（JetBrains Mono `11.5px`），右侧依次为时长切钮（`.25s / .45s / .75s / 1.1s` 循环）、缓动切钮（`in-out / out / in / linear` 循环）与反色「播放」按钮（`height: 26px`）。
- **底部 12 效果切换条 `.effects`**（`role="radiogroup"`）：`--seg` 底槽、内边距 `4px`、圆角 `14px`，6 列 2 行（`≤480px` 为 4 列 3 行）、间距 `4px`；每项高 `28px`、圆角 `9px`、`11.5px/500`，选中项 `--card` 底 + 轻阴影；方向键支持跨行切换，点选立即预览。

## 技法：属性即状态
- 触发器是任何带 `data-micron-play="<效果>"` 的元素；可选 `data-micron-for="<id>"` 指向外部目标（播放按钮指向 `tile`，目标方块自身不写 `for` 直接播自己）。
- 全局 `click` 委托找到触发器 → 目标 `removeAttribute('data-micron')` → 读 `void target.offsetWidth` 强制回流 → 写入 `--micron-duration`、`data-micron-timing` 与 `data-micron`；全局 `animationend` 移除 `data-micron`。
- CSS：`[data-micron]` 统一用 `var(--micron-duration, .45s)` 与 `var(--micron-ease, cubic-bezier(.4, 0, .2, 1))`，12 个效果各设独立 `animation-name`（`swing` 另设 `transform-origin: center top`）。

## 12 段关键帧（0% 与 100% 均为原状）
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
- `prefers-reduced-motion: reduce`：所有效果统一改用 `m-fade` 仅做透明度微变，按钮去掉过渡。
- `?effect=<名>&freeze=<0–1>` 播放并定格在该进度。封面视口 `640×400`、DPR 2、`?effect=jelly&freeze=0.5`。
