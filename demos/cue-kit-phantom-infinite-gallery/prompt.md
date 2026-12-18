# Prompt · 幻影无限画廊

> 技法来源：Cue Kit「Phantom Infinite Gallery」（MIT）。借鉴的是「暗场无限网格 + 水平弧面透视 + 跟手聚光 + 拖拽惯性 + 点击飞入聚焦卡并打字机写说明」。

做一个单文件 HTML，原生 JS，不加载外链图片；唯一外部依赖是 Google Fonts 的 `JetBrains+Mono:wght@400;700`（`display=swap`，配 preconnect）。图片是同目录下自己生成的 12 张原创照片，以 `background-image: url(...)` 铺在缩略图和聚焦卡上。

## 层级（都是 body 的直接子元素，依次）

1. `#pg-stage`（`tabindex="0"`、`role="application"`、`aria-label="Infinite gallery. Drag to pan, click a card to open it. Arrow keys pan, Enter opens the centre card, Escape closes."`）：`position: fixed; inset: 0; z-index: 1; background: #000; overflow: hidden; touch-action: none; cursor: grab; user-select: none; perspective: 1000px; transform-style: preserve-3d`；拖拽中 `cursor: grabbing`；`:focus { outline: none }`。里面 `#pg-grid`：`position: absolute; width/height: 100%; transform-style: preserve-3d`。
2. `#pg-dim`：fixed 铺满、不接指针、z 8、`rgba(0,0,0,.38)`。
3. `#pg-spotlight`：fixed 铺满、不接指针、z 9、`mix-blend-mode: overlay`、`transition: background .05s linear`，背景 `radial-gradient(circle 340px at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.55) 0%, rgba(255,255,255,.30) 25%, rgba(255,255,255,.08) 50%, rgba(0,0,0,0) 65%, rgba(0,0,0,.30) 100%)`。
4. `#pg-vignette`：fixed 铺满、不接指针、z 10，`radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,.2) 60%, rgba(0,0,0,.8) 90%, rgba(0,0,0,1) 100%)`。舞台 `:focus-visible` 时它加 `box-shadow: inset 0 0 0 2px #3b82f6`（用 `#pg-stage:focus-visible ~ #pg-vignette`）。
5. `#pg-focus-dim`：fixed 铺满、z 11、`rgba(0,0,0,.72)`、`opacity: 0`、不接指针，`transition: opacity .45s cubic-bezier(.22,1,.36,1)`；`.on` 时不透明、接指针、`cursor: pointer`。
6. `#pg-focus-card`（`role="dialog"`、`aria-live="polite"`）：fixed、z 12、圆角 10px、`overflow: hidden`、底 `#222`、`opacity: 0`、不接指针、`box-shadow: 0 30px 80px -20px rgba(0,0,0,.85)`、`transform-style: preserve-3d`；`.on` 时接指针、`cursor: pointer`。里面：
   - `#pg-focus-img`：100% × 100%，`background-size: cover; background-position: center; transform: translateZ(0)`；
   - `.pg-cap`：`position: absolute; left: 20px; right: 20px; bottom: 18px; display: flex; flex-direction: column; gap: 6px`；JetBrains Mono 12px / 1.5、400、字距 .02em、`rgba(255,255,255,.95)`、`text-shadow: 0 2px 12px rgba(0,0,0,.75)`；
   - `.pg-cap-head`（两个 span：标题、年份）：flex 两端对齐、`align-items: baseline`、大写；
   - `.pg-cap-desc`：11px、行高 1.55、`rgba(255,255,255,.78)`；里面说明 span + 光标 span `.pg-caret`（inline-block 6×12、`rgba(255,255,255,.85)`、`vertical-align: middle`、左距 2px、`steps(1)` 0.8s 无限闪烁，50% 时透明；带 `hidden` 属性时 `display: none`）。
- `html, body { margin: 0; -webkit-font-smoothing: antialiased }`，`body { min-height: 100vh; background: #fff }`（聚焦时 body 带 perspective，会成为 fixed 子元素的包含块，所以必须撑满视口）。`body.pg-focused`：`perspective: 1400px`；聚光 `opacity: 0`（`.4s ease`）；`#pg-dim` 背景变 `rgba(0,0,0,.72)`（`.45s ease`）。

## 格子

- `.pg-cell`：`position: absolute; background-color: rgba(0,0,0,.1); cursor: pointer; transition: background-color .3s ease; display: flex; flex-direction: column; box-sizing: border-box; transform-style: preserve-3d; will-change: transform, opacity`。mouseenter 设背景 `#FF5588`，mouseleave 设回 `rgba(0,0,0,0.1)`。
- 结构：`.pg-thumb`（`flex: 1`、圆角 4px、`background-size: cover`、居中、`margin-bottom: 12px`）+ `.pg-meta`（flex 两端对齐、垂直居中、`#808080`、JetBrains Mono 12px / 1.5；第一个 span 700 大写写标题，第二个写年份）。
- 12 项内容（标题、年份、说明、图），按 `ITEMS[|(x + y×3) % 12|]` 分配给格子 (x, y)。
- 图是一个系列：「不可能标本」的博物馆档案照——单件物体居中摆在纯色无缝背景纸上，机顶硬闪光、清晰投影、1990 年代反转片色彩；每件东西违反一条常识（长满羽毛的砖、打成蝴蝶结的银勺、装着小雷雨云的果酱瓶、像布一样垂软的钥匙、剥开是月亮的橙子、种在花盆里长根的楼梯）。背景纸每张换一种低饱和色（鼠尾草绿、芥末黄、灰蓝、陶土橙、淡紫、赭石……），网格整体才有色彩节奏。不要商业产品图的精修感。
- 标题用标本名（如 Featherbrick 2024、Bow Spoon 2023、Pocket Storm 2024），说明是一两句一本正经的档案口吻，写这件东西的怪习性（如「Molted every spring. Weighs exactly what a brick should, which is the unsettling part.」），长度 50～90 字符。
- 聚焦卡的图层加 `role="img"`，打开时把当前项的图片描述写进 `aria-label`。

## 布局与弧面（每帧）

- 格距 size（默认 200，含内边距 10px）。`startX = floor(-offset.x / size) - 5`，startY 同理，铺 20×20 格；不在本帧集合里的格子移除，格子按 `x,y` 缓存复用。
- 格子左上：`left = x·size + offset.x + mouseOffset.x + inertia.x`，top 同理；宽高 size，padding 10px。
- 弧面：`maxAngle = 28° × 0.6`；`dx = (left + size/2 - vw/2)/(vw/2)`，`angle = dx·maxAngle`，`radius = vw / (2·sin maxAngle)`，`z = -radius·(cos angle - 1)`，`yaw = -angle`（度），`edge = min(1, |dx|)`。
- `transform: translate3d(0,0,z px) rotateY(yaw deg) rotateX(0deg) scale(1 - .25·edge²)`；`opacity = 1 - .4·edge·.6`。

## 运动（requestAnimationFrame，`dt = min(.05, 帧间隔秒)`）

- 格距 `size += (target - size)×.15`，差 < .05 时吸到目标。
- 非拖拽时 `offset += (targetOffset - offset)×.15`，每轴差 < .1 吸到目标。
- 惯性：`v ×= .92^(dt×60)`；速度 < 1 时保留方向、长度设为 1e-4；`inertia += v·dt`。
- 视差：非拖拽时 `mouseOffset += (targetMouseOff - mouseOffset)×.12`，拖拽时朝 0 收。
- 聚光：pointermove 时把 `--mx/--my` 设为指针坐标（启动时设为视口中心）。

## 指针

- pointerdown：有惯性就先把 inertia 并入 offset（targetOffset 同步，惯性清零）；捕获指针；记录起点、`velocity = 0`；120ms 后仍按着且没拖动：以视口中心为不动点把格距缩到 140（`offset' = pivot - (pivot - 可见偏移)/旧格距 × 新格距`）。
- pointermove：按着时 `v = clamp(位移/dt, ±2500)`，`velocity = v×.6 + velocity×.4`；没按着时视差目标 `targetMouseOff = (中心 - 指针)×.1`。按着且离起点 > 4px 进入拖拽（offset = 拖拽起点 offset + 位移，targetOffset 同步）。
- pointerup / pointercancel：速度 ≥ 80 开启惯性，否则清零；以视口中心为不动点把格距回到 200；视差目标归零；没拖动过的 pointerup 当作点击：聚焦中则关闭，否则用 `elementFromPoint` 找到 `.pg-cell` 打开；落在格子间的缝里（弧面缩放露出的）就打开包围盒离点击点最近的格子。pointerleave：视差目标归零。

## 聚焦卡

- 打开：终尺寸 `w = min(当前格距×1.5, 视口宽×.45)`、`h = w×1.25`；先无过渡地把卡放在格子中心（`translate(-50%,-50%) scale(格子宽/w)`、透明），强制重排，再设过渡 `left .55s cubic-bezier(.22,1,.36,1), top .55s 同曲线, transform .6s cubic-bezier(.34,1.25,.64,1), opacity .3s ease`，移到视口中心、`scale(1)`、不透明；遮罩 `.on`、卡 `.on`、body 加 `pg-focused`。550ms 后开始打字机。
- 打字机：清空三段并显示光标；标题每字 60ms、年份 45ms、说明 22ms，每字再加 0–20ms 随机；段间 180ms；写完 400ms 后隐藏光标。
- 倾斜：打开后每帧 `rx += (tx - rx)×.14`、`ry` 同理，写 `translate(-50%,-50%) rotateX(rx) rotateY(ry) scale(1)`；window mousemove 时 `ty = clamp((x - 卡心x)/(宽/2), ±1.4)×10`、`tx = -clamp((y - 卡心y)/(高/2), ±1.4)×10`。
- 关闭（点卡、点遮罩、Esc，或聚焦时再点舞台）：停打字机；回到原格子中心并缩到格子宽 / w（格子已被回收就回视口中心、缩到 .3），透明；遮罩去 `.on`、body 去 `pg-focused`，450ms 后卡去 `.on`；焦点还给舞台。

## 键盘（舞台聚焦时）

- 方向键：先并入惯性，再把 targetOffset 朝反方向移一个格距（← +200、→ -200、↑ +200、↓ -200 在对应轴上）。
- Enter / 空格：打开视口中心落在的那一格（`floor((中心 - offset - inertia)/格距)`）。Esc：关闭聚焦卡。

## 减少动态（`prefers-reduced-motion: reduce`）

格子无背景过渡；无视差、无甩动惯性；方向键直接跳到目标；聚焦卡、遮罩、聚光无过渡，打开时直接写完文字、不倾斜、光标不闪。

## 截图参数

`?focus=x,y`：开场直接打开格子 (x, y) 的聚焦卡并写完文字。
