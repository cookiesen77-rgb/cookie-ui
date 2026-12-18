# Prompt · 卡片球

> 技法来源：Cue Kit「Interactive Card Sphere」（MIT）。借鉴的是「扁平图形卡贴在透明椭球上，拖拽 / 甩动 / 滚轮 / 方向键转动，惯性滑行后用四元数球面插值把一张主卡吸到正前方」。

做一个单文件 HTML，原生 JS，不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@500;600;700`（`display=swap`，配 preconnect）。所有卡面用内联 SVG / HTML 画，不用照片、不用渐变。所有样式由一个 requestAnimationFrame 循环直接写到 DOM，不做框架渲染。

## 页面与容器

- `html, body { margin: 0; background: #fff; -webkit-font-smoothing: antialiased }`；外层 `100vw × 100vh`。
- 容器 `.csph`：`position: relative; width/height: 100%; min-height: 320px; overflow: hidden; background: #fff; contain: strict; user-select: none; outline: none; touch-action: none; cursor: grab`；`.dark` 时背景 `#111`；拖拽中 `cursor: grabbing`。`tabindex="0"`、`role="application"`、`aria-label="Cards. Drag, scroll or use the arrow keys to turn; double-click or press T to switch light and dark."`；`:focus-visible` 时 `box-shadow: inset 0 0 0 2px #3b82f6`。
- 每张卡 `.csph-c`：`position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform, opacity; overflow: hidden; backface-visibility: hidden; box-sizing: border-box`；宽高用卡片基准尺寸（px），圆角 `max(4, w × 0.03)` px。

## 色板

`LIME #d5fe4f`、`INK #0d0d0d`、`CARD #1d1d1d`、`PAPER #f2f2f0`、`GREY #d9d9d6`。品牌字统一写 `Orb.`。

## 卡面（w、h 为卡片基准宽高，尺寸都按 w 的比例写成 px）

公共标签样式 `lbl`：`position:absolute; font-family: Inter, system-ui, sans-serif; font-weight: 600; line-height: 1; letter-spacing: -.04em; color: #0d0d0d`。

| 类型 | 容器 | 内容 |
|---|---|---|
| lime | 底 LIME，grid 居中，`font: 700 1px/1 Inter`，`letter-spacing: -.05em`，字色 INK | `<div>` 字号 `w×0.3`：`Orb.` |
| icon | 底 CARD，grid 居中 | 图标 SVG（viewBox 100，宽高 `w×0.72`），path 无填充、描边 `#f2f2f2`、线宽 3.2、圆头圆角、`stroke-dasharray: 0.01 7`（成一串圆点） |
| chip | 底 `#151515`，grid 居中 | `<span>`：底 `#f4f4f4`、字 `#111`、`font: 600 1px/1 Inter`、字距 -.03em、block；字号 `w×0.17`、padding `w×0.07` / `w×0.1`、圆角 `w×0.04`：`Orb.` |
| box | 底 INK，grid 居中 | `<span>` flex 居中：底 `#fafafa`、字 `#111`、600、字距 -.05em；字号 `w×0.2`、padding `w×0.1` / `w×0.09`、圆角 `w×0.02`、`box-shadow: 0 0 (w×0.1)px rgba(255,255,255,.75), 0 0 (w×0.3)px rgba(255,255,255,.35)`；文字 `Orb.` 后接 SVG（viewBox 10，边长 `w×0.12`，左距 `w×0.05`），8 个 `#bdbdbd` 圆点 r=.9 在 (2,2)(5,2)(8,2)(2,5)(5,5)(2,8)(5,8)(8,8) |
| dots | 底 CARD（可被覆盖），grid 居中 | SVG viewBox `0 0 100 124`，宽 `w×0.82`、高 `h×0.82`；伪随机：`s = seed×9301+49297`，`r() = (s = (s×9301+49297) % 233280) / 233280`；5 行 × 4 列逐个取 `v = r()`，`v < .22` 跳过，否则圆心 `(16+x×23, 14+y×24)`、半径 `2.5 + v×8.5`，填色默认 LIME |
| type | 底 PAPER，grid 居中 | `Aa`：`font: 600 (w×0.46)px/1 Inter`、字距 -.06em、INK；左下 `Inter 600`、右下 `−6%`（lbl，距边 `w×0.07`、字号 `w×0.06`、500、`#6b6b6b`） |
| shape | 底由配色决定，grid 居中 | SVG viewBox 100，边长 `w×0.7`，填色 fg；6 种形状见下 |
| target | 底 LIME，grid 居中 | SVG viewBox 100，边长 `w×0.78`：INK 描边 1.6 的同心圆 r=44/30/16，中心实心圆 r=5，十字虚线 `M50 2V98M2 50H98`（圆头、`dasharray 0.01 4.5`） |
| swatch | 底 LIME | 绝对铺满的 grid，`grid-template-rows: 2fr 1fr 1fr`，三格底色取 cols；每格左下角 lbl（左 `w×0.08`、下 `w×0.06`、字号 `w×0.075`、500）写该色的大写 hex，INK 格用 PAPER 字，其余 INK 字 |
| stripe | 底 LIME（可被覆盖） | SVG viewBox `0 0 100 120` 铺满（`preserveAspectRatio="none"`），6 条 INK 横条：`y = 12 + i×17`、高 `3 + i×1.6` |
| poster | 底 GREY，grid 居中 | 内框 `w×0.8 × h×0.86`、圆角 `w×0.012`、底 `#fbfbfa`、`overflow: hidden`；左上 lbl（距边 `w×0.05`、字号 `w×0.05`、行高 1.12、500）`Where design<br>meets code`；SVG（left 14%、top 26%、宽 72%）INK 圆 r=38 + 右半 LIME 半圆 `M50 12a38 38 0 0 1 0 76z`；右下 lbl（距边 `w×0.05`、字号 `w×0.046`）`Orb.` |
| words | 底 CARD，`place-items: end start` | `font: 700 (w×0.15)px/1.02 Inter`、字距 -.05em、PAPER、padding `w×0.08`、`align-self: end`：`Copy.<br>Paste.<br>` + LIME 的 `Ship.` |

图标 path（viewBox 100）：
- x `M30 30 L48 48 M70 30 L52 48 M30 70 L48 52 M70 70 L52 52 M48 48 H52 M48 52 H52 M48 48 V52 M52 48 V52`
- ring `M50 22 A28 28 0 1 1 49.9 22`
- flower `M50 20 A10 10 0 1 1 49.9 20 M50 40 V82 M50 56 L38 46 M50 56 L62 46 M50 70 L40 62 M50 70 L60 62`
- layers `M50 24 L80 40 L50 56 L20 40 Z M20 52 L50 68 L80 52 M20 64 L50 80 L80 64`
- basket `M22 42 H78 L70 78 H30 Z M36 42 L44 24 M64 42 L56 24 M36 56 V66 M50 56 V66 M64 56 V66`
- person `M50 22 A12 12 0 1 1 49.9 22 M26 80 C26 58 74 58 74 80`
- search `M44 26 A18 18 0 1 1 43.9 26 M57 57 L76 76`

形状（viewBox 100）：circle `<circle cx=50 cy=50 r=30>`；arch `M22 80V48a28 28 0 0 1 56 0v32z`；quarter `M22 78V22a56 56 0 0 1 56 56z`；halves `M20 50a15 15 0 0 1 30 0zM50 50a15 15 0 0 0 30 0z`；plus `M42 20h16v22h22v16H58v22H42V58H20V42h22z`；stack 三根圆角条 `(22,22,56×14)`、`(22,43,40×14)`、`(22,64,50×14)`，rx 7。形状键顺序就是这里的书写顺序。

## 卡阵（固定种子，每次相同）

- 斐波那契球面：`fib(n, i, off)`：`y = 1 - 2(i+.5)/n`，`r = √(1-y²)`，`t = π(3-√5)·i + off`，点 `(cos t·r, y, sin t·r)`。
- 8 张主卡，位置 `fib(8, i, 1.1)`，依次：
  lime 412×515 rz -1.5；dots（LIME 点，seed 5）420×528 rz .5；type 390×495 rz -1；icon（search，会变形）415×516 rz 1；target 410×501 rz -.5；poster 420×525 rz 1.5；box 421×533 rz -1；words 420×525 rz .8。
- 64 个小卡槽：`seed = 7`，`rnd() = (seed = seed×16807 % 2147483647) / 2147483647`。第 i 个：`p = fib(64, i, .37)`，x、y、z 各加 `(rnd()-.5)×.08` 后归一化；与任一主卡点积 > .9 就跳过（不消耗后续随机数）。否则按顺序取：
  1. `type = TYPES[floor(rnd()×16)]`，TYPES = lime×3、icon×3、dots×2、shape×3、swatch、stripe、type、chip、target；
  2. `w = chip ? 130 + rnd()×60 : 110 + rnd()×120`；
  3. `h = chip ? w×.55 : w×(1.05 + rnd()×.3)`；
  4. `icon = ICK[floor(rnd()×7)]`（ICK = layers, basket, person, search, ring, x, flower）；
  5. `rz = (rnd()-.5)×8`；
  6. `seed = floor(rnd()×999)`。
  然后：shape 取配色 `[[PAPER,INK],[LIME,INK],[CARD,LIME],[CARD,PAPER]][floor(rnd()×4)]`（bg, fg）再取形状 `floor(rnd()×6)`；dots 有 `rnd() < .4` 时 bg LIME、点 INK；lime 改成 dots 类型、bg LIME、点 INK（不耗随机数）；stripe 有 `rnd() < .5` 时 bg PAPER；swatch 取 `[[LIME,INK,PAPER],[INK,LIME,GREY],[PAPER,GREY,INK]][floor(rnd()×3)]`。
- DOM 顺序：8 张主卡在前，小卡在后。

## 投影

- 尺寸：`u = min(W, H×.8) / 720`，`F = 502u`；椭球拉伸 `Ax = max(1, (W/2)/(F×.577)×.97)`，`Ay` 同理用 H。
- 相机距离 `P = 2`。旋转用四元数 rot，初始 `qbetween(主卡0, (0,0,1))`。
- 每帧对每张卡：`q = rot·p`，`d = 2 - q.z`，`s = 1/d`；屏幕点 `sx = W/2 + q.x·F·s·Ax`，`sy = H/2 - q.y·F·s·Ay`。
- `k = clamp((q.z - .2)/.55)`；主卡 `hf = lerp(.5, 1, smoothstep(k))`，小卡 `hf = .5`；`sc = s·u·hf`。
- 倾角 `ry = atan2(q.x, max(.2, q.z))×57.3×.35`，`rx = atan2(q.y, max(.2, q.z))×57.3×.35`。
- 悬停系数 hv：每帧向 `hover ? 1.04 : 1` 靠拢，`hv = lerp(hv, 目标, 1 - .001^dt)`。
- 卡片外接 `w·sc·hv × h·sc·hv` 离开画面 40px 以外就 `display: none`。
- `transform: translate(sx,sy) scale(sc·hv) perspective(w×2.6 px) rotateX(rx) rotateY(ry) rotate(rz) translate(-w/2, -h/2)`；`z-index = round((3-d)×1000)`；不透明度：主卡 `clamp((q.z+.9)/.3)`，小卡 `clamp((q.z+.8)/.35)`。
- 变形图标主卡：`q.z > .97` 画 flower，`> .6` 画 x（已经是 flower 就保持），否则 search；变了才重写 innerHTML。

## 运动

- 循环：`dt = min(.05, 帧间隔秒)`，页面隐藏时不渲染；启动时先 `render(0)`。
- 惯性：角速度向量 wv，未拖拽、未吸附且 `|wv| > .02` 时 `rot = axis(wv, |wv|·dt)·rot`，`wv ×= .88^(dt×30)`。
- `|wv| < 1.6` 且距上次输入 > 60ms 且未停稳 → 开始吸附：先按 `ahead = axis(wv, min(2.4, |wv|×.3))·rot` 预判，选 ahead 下 z 最大的主卡（点击主卡时直接用它），目标 `to = qbetween(rot·p, 前方)·rot`，转角 `ang = 2·acos(|rot·to|)`，时长 `420 + ang×260` ms，曲线 `cubic-bezier(.25,.75,.2,1)`（牛顿迭代 6 次求 t），用 slerp 插值；结束清零 wv、标记停稳。
- 拖拽：pointerdown 捕获指针、停掉吸附与惯性；pointermove 每次 `turn(dx, dy)`：`ang = hypot(dx/Ax, dy/Ay)/(F×.5)`，绕轴 `(dy/Ay, dx/Ax, 0)` 左乘；记录 90ms 内的位移样本。pointerup：总位移 < 6px 视为点击（点主卡就吸附到它，否则吸附到最近的）；否则用样本平均速度 `flick(vx, vy)`：`wv = ((vy/Ay)/(F×.5), (vx/Ax)/(F×.5), 0)`。
- 滚轮（非被动，preventDefault）：`dx = -(shift ? deltaY : deltaX)`、`dy = shift ? 0 : -deltaY`，`turn(dx×.6, dy×.6)` + `flick(dx×9, dy×9)`，上次输入时间记为 now + 90。
- 方向键：`flick(-mx×1500u, -my×1500u)`（← mx=-1，→ 1，↑ my=-1，↓ 1）。`T` 或双击切换 `.dark`。
- 悬停：非拖拽时 pointermove 命中的卡就是 hover，pointerleave 清空。
- `prefers-reduced-motion: reduce`：去掉 will-change；甩动和滚轮不产生惯性，吸附瞬时完成，方向键直接吸附到该方向上的下一张主卡（不含当前正前方那张，按 `q.x·mx - q.y·my + q.z` 取最大）。

## 截图参数

- `?hero=0..7`：开场停在该主卡；`?theme=dark`：开场深色。
