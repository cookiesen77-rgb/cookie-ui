# Prompt · 斜叠卡片换位（Skewed card stack swap）

> 技法参考 Bencho Block「Card swap」（https://bencho.dev/blocks/card-swap）：只借鉴「斜切透视叠放 + 最前一张沉底换位 + 阻尼拖动与甩出」的结构与实测数值；图片用 AI 生成的原创海报，标签文案自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一叠 4 张照片卡，最前一张可以点、拖、甩，送到最后。Google Fonts 加载 `Inter:wght@500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 外盒 `360×350`、`position: relative`；卡片舞台 `.deck` 绝对定位在 `(30, 80)`，`196×246`，`perspective: 1000px`（原点默认居中），`tabindex="0"`、`role="button"`、`touch-action: none`。
- 4 张 `.card` 都 `position: absolute; inset: 0`：`padding: 3px`、`border-radius: 20px`，底色浅色白 / 深色 `#1c1d20`，`box-shadow: 0 0 0 1px` 描边（浅色 `rgb(23 24 26 / .12)`，深色 `rgb(255 255 255 / .12)`），禁止选中文字。
- 照片位 `190×240`、`border-radius: 17px`、`overflow: hidden`，里面铺满图片（`object-fit: cover`），上面盖一层 `feTurbulence` 颗粒，`mix-blend-mode: soft-light`。
- 标签：绝对定位 `left: 14px; bottom: 14px`，`padding: 6px 12px`、全圆角，`500 13px/19.5px Inter`；浅色白底 `#17181a` 字，深色 `#1c1d20` 底白字。文案用短英文单词（如 Canyon / Petal / Coral / Feather）。

## 叠放
- 槽位 `n = 0…3`（0 在最前）：`transform: translate3d(34n px, −26n px, −70n px) skewY(6deg)`，`z-index: 4 − n`。最前一张在左下，后面三张往右上退、透视缩小。
- 卡片 `transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1)`；`z-index` 不过渡。
- 最前一张 `cursor: grab`，拖动中 `grabbing`；悬停、按下没有视觉变化（原件如此）。

## 送到最后
- 槽位顺序整体轮转一格：原最前一张**立刻**拿到 `z-index: 1`（沉到最底层），同时它和其余三张一起沿 600ms 曲线滑到新槽位——它从左下往右上穿到最后，其余三张各往前一格。

## 拖动
- `pointerdown` 只在最前一张上生效，`setPointerCapture`；移动超过 4px 才算拖动，期间 `transition: none`。
- 姿态：在槽位变换后面再叠 `translate(fx, fy) rotate(fx × 0.05deg)`，`fx = 160·tanh(dx/160)`、`fy = 160·tanh(dy/160)`（两轴各自阻尼；拖 100 → 88.7，拖 140 → 112.6）。
- 松手：去掉叠加的姿态，卡片从手指处沿同一条 600ms 曲线过渡。满足任一条件就送到最后，否则回原位：
  - 阻尼后位移 `hypot(fx, fy) > 70`（横拖约 76px 以上）；
  - 松手前 80ms 内的速度 `> 0.8 px/ms`（快甩 40px 就够）。
- 没拖动（移动 < 4px）就松手 = 点按，直接送到最后。
- 键盘：舞台聚焦时回车 / 空格送到最后；`:focus-visible` 给最前一张加 `0 0 0 3px 舞台色, 0 0 0 5px 主色` 双环。屏幕阅读器用 `aria-live` 播报当前最前一张的名字。

## 降级
- `prefers-reduced-motion: reduce`：卡片去掉过渡，换位直接到位；拖动照常跟手。

## 图片
- 放在同目录 `assets/`，webp。没有这些图就按描述自己生成同尺寸的，文件名不变。画面要荒诞但一本正经，同一组统一媒介和色调。
- 380×480，手剪纸质感的超现实海报，三四种平涂色加粗糙油墨：`mouth.webp`（标签 Full House）深蓝底，张开的红唇里是亮着灯的小剧场，牙齿是观众席；`owl.webp`（Night Shift）身体是夜里公寓楼的猫头鹰，有人在它两耳之间晾衣服；`snail.webp`（Snail Mail）粉色沙漠里，蜗牛从壳里拖出一整列火车；`fork.webp`（Long Lunch）芥末黄底，穿条纹裤的叉子牵着肉丸散步。

## 截图参数
- `?drag`：用同一个拖动函数把最前一张拖到 `(−96, 14)`，卡片按阻尼停在 `(−85.9, 14.0)` 并逆时针转 4.30°。
- `?swap=ms`：真的送一次，把 CSS 过渡暂停在 `ms` 毫秒。
