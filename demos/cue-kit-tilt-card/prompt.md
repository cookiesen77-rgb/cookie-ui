# Prompt · 3D 倾斜卡

> 技法来源：Cue Kit 仓库组件「Tilt Card」（MIT）。借鉴的是「指针位置映射成 ±8° 的 rotateX / rotateY 过弹簧 + 跟手的径向高光」。

做一个单文件 HTML，不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`（`display=swap`，配 preconnect）。body `margin: 0; font: 16px/1.5 Inter, system-ui, sans-serif; color: #111827`；`html, body` 背景固定 `#0a0a0a`（原组件按深色文档站设计，深浅系统主题下都用深底，`color-scheme: dark`），组件在 `min-height: 100vh` 的容器里水平垂直居中。

## 卡片

- 外层宽 240px；卡片 `aspect-ratio: 4 / 3`（240×180）、`overflow: hidden`、内边距 24px、1px `rgb(255 255 255/.1)` 描边、圆角 18px，背景 `linear-gradient(to bottom right, lab(7.78201 0 0), lab(2.75381 0 0))`，白字。
- 高光层：绝对定位铺满、不接指针，背景 `radial-gradient(circle at X% Y%, rgba(255,255,255,0.14), transparent 55%)`，默认在 50% 50%。
- 内容层 `position: relative; z-index: 10`：
  - 「Premium」12px / 16px、字距 .1em、大写、`rgb(255 255 255/.4)`、下距 8px；
  - 「Tilt me」`font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`、30px / 36px、斜体；
  - 段落「Move your cursor across the card to see 3D tilt + glare.」14px / 20px、`rgb(255 255 255/.6)`、上距 8px、`max-width: 220px`。

## 倾斜

- 指针相对卡片的位置 `mx, my ∈ [0, 1]`（离开卡片时回到 0.5, 0.5）。目标 `rotateX = 8 - my × 16`（上 8° 到下 -8°），`rotateY = -8 + mx × 16`。
- 两根弹簧：刚度 160、阻尼 18；结果写到 `transform: perspective(1000px) rotateX(..deg) rotateY(..deg)`。高光位置不过弹簧，直接跟手。弹簧用 requestAnimationFrame 自己实现：质量 1，`a = -k·(x - target) - c·v`，半隐式欧拉、每帧按 1/120s 细分；速度与位移都小于 0.001 时停在目标。`prefers-reduced-motion: reduce` 时直接跳到目标值。
- `prefers-reduced-motion: reduce` 时卡片 `transform: none`（高光照常）。
- URL 参数 `?x=0.85&y=0.2`：直接把指针位置定在该处并跳到对应角度（截图用）。
