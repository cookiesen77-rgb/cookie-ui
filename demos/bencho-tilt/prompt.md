# Prompt · 倾斜卡片（Tilt card）

> 技法参考 Bencho Block「Tilt card」（https://bencho.dev/blocks/tilt）：只借鉴「指针驱动的 3D 倾斜 + 悬停下沉 + 暗亮双光斑」的结构与实测数值；照片换成自绘 SVG 插画，代码自写，MIT。

做一个单文件 HTML，页面正中一张 `260×320` 的插画卡，指针在卡上移动时卡片朝指针方向往里倾、整体往里沉，阴影收紧，表面出现跟随指针的暗光斑和对称的亮光斑。无需外部字体。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 外框 `.tilt`：`260×320`、`position: relative`、`perspective: 800px`（原点居中）。
- 卡片 `.card`：`position: absolute; inset: 0; border-radius: 20px; overflow: hidden`，底色 `#f1f1f0`（深色 `#1c1d20`），`transform-origin` 居中。里面铺满一张自绘 SVG：深蓝径向渐变底、几团高斯模糊的花瓣与叶片，再用 `feTurbulence + feDisplacementMap` 做出毛边，叠一层细颗粒。
- 光斑层 `.sheen`：`position: absolute; inset: 0; border-radius: inherit; pointer-events: none`。

## 状态量与弹簧
- 三个量：`u, v`（指针在**未变换外框**里的归一化坐标，−1…1）和 `p`（悬停深度，0…1）。用外框而不是卡片自己的包围盒，免得卡片转动后坐标自激。
- 三者各一根弹簧 `a = 520·(目标 − x) − 20·v`（约 22% 过冲、约 140ms 到峰、0.5s 内停稳），固定 1/240s 步长积分，rAF 驱动，停稳就停循环。
- 指针移动：目标 `u, v` 取指针位置，`p = 1`；离开：三者目标都归 0（回弹时会略微反向过冲，原件如此）。

## 画面
- `transform: translateZ(−14·p px) rotateX(−10·v deg) rotateY(10·u deg)`：指针在右上角时右上角往里、左下往外。
- 阴影 `box-shadow: rgb(15 23 42 / A) 0 Y B −8px`：`A = 0.22 − 0.07·p`、`Y = 20 − 11·p`、`B = 44 − 20·p`（静止 `0.22 / 20 / 44`，悬停 `0.15 / 9 / 24`）。深色主题阴影改用纯黑、不透明度 ×2.2。
- 光斑（两层 `radial-gradient` 叠在一个 `background-image` 里）：
  - 暗斑：`radial-gradient(42% 34% at X% Y%, rgb(9 14 28 / 0.33·p) 0%, rgb(9 14 28 / 0) 100%)`，`X = 50 + 50u`、`Y = 50 + 50v`，即跟着指针。
  - 亮斑：`radial-gradient(52% 42% at (100−X)% (100−Y)%, rgb(255 255 255 / 0.204·p) 0%, 透明 100%)`，在中心对称点。
  - 光斑位置和透明度都用弹簧后的值，所以会跟着卡片一起过冲。
- 卡片没有按下态，光标保持默认（原件如此）。

## 键盘与无障碍
- 卡片 `tabindex="0"`、`role="img"`、写 `aria-label`。聚焦时 `p = 1`；方向键每次把 `u / v` 挪 0.25（夹在 −1…1）；失焦回到 0。原件没有键盘操作，这是补的。
- `:focus-visible`：`0 0 0 3px 舞台色, 0 0 0 5px 主色` 双环。

## 降级
- `prefers-reduced-motion: reduce`：不旋转、不下沉、不走弹簧，光斑直接跟手。

## 截图参数
- `?tilt=u,v`：把目标设成 `(u, v)`、`p = 1`（缺省 `0.62,-0.7`），用同一根弹簧推进 `&t=ms` 毫秒（缺省 1200，即停稳）；`t=140` 看过冲峰值。
