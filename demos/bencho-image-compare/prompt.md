# Prompt · 前后对比滑块（Before/after slider）

> 技法参考 Bencho Block「Image compare」（https://bencho.dev/blocks/image-compare）：只借鉴「贝塞尔分割线被拖弯 + 弹簧把手 + 靠近淡出的标签」的结构与实测数值；图片用 AI 生成的原创图，标签文案自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一张竖版对比卡，左边露出「处理前」、右边是「处理后」，中间一条可拖动的分割线。Google Fonts 加载 `Inter:wght@500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 卡片 `role="slider"`、`tabindex="0"`、`aria-valuemin/max/now`：`270×360`、`border-radius: 20px`、`overflow: hidden`、底色 `#17181a`、`cursor: pointer`、`touch-action: pan-y`、禁止选中；`:focus-visible` 用 `0 0 0 2px` 主色描边。
- 底层 `assets/edited.webp`、上层「处理前」`assets/raw.webp`，都是 `270×360`、`object-fit: cover`。两张必须同一机位、逐处对齐，分割线扫过时才像同一间屋子在变；上层用 `clip-path: path(...)` 裁出分割线左边。
- 标签：`top: 12px`，左 `left: 12px`（Raw）、右 `right: 12px`（Edited）；`padding: 4px 12px`、全圆角、`rgb(23 24 26 / .36)` 底、`backdrop-filter: blur(10px)`、白字 `500 12px/18px`，`transition: opacity 120ms`。
- 分割线：全尺寸 SVG 里一条 `path`，白色 `2px` 描边、无填充，整层 `filter: drop-shadow(0 0 6px rgb(255 255 255 / .5))`。
- 把手：宽 0 的竖条 `left: g px`，里面 `36×36` 白色圆，`top: 180px; translate: -50% -50%`，`box-shadow: 0 2px 12px rgb(23 24 26 / .25)`，墨色 `16×10` 左右箭头（1.8px 圆头描边）；`transition: scale 220ms cubic-bezier(0.24, 1.34, 0.38, 1)`，悬停卡片时 `scale: 1.08`，按下时 `0.9`。

## 分割线
- 两个量：把手位置 `g`，线的上下两端 `e`。路径 `M e 0 Q (2g − e) 180 e 360`——二次贝塞尔的中点正好是 `g`，所以线永远穿过把手，`e` 落后时线就弯向拖动的反方向。裁切路径同理：`M 0 0 L e 0 Q (2g − e) 180 e 360 L 0 360 Z`。
- 每帧 `e += (g − e)·(1 − e^(−33·dt))`（时间常数约 30ms）；以 320px/s 拖动时线中段比两端领先约 10px，停手后约 150ms 拉直。

## 交互
- 按下：把手用弹簧去按下的位置——`a = 354·(目标 − g) − 52·v`（过阻尼，约 110ms 走一半、600ms 到位）。
- 按下后横向移动超过 2px 就进入直接拖动：`g` 直接等于指针 x（夹在 0–270），`e` 照常追。松手不回弹。
- 标签：`g` 小于「左标签右边 + 12」时左标签淡出；`g` 大于「右标签左边 − 12」时右标签淡出。
- 键盘：←/↓ 减 10%、→/↑ 加 10%、Home / End 到两端，都用把手弹簧过去。`aria-valuenow` 与 `aria-valuetext` 跟着 `g` 更新。

## 降级
- `prefers-reduced-motion: reduce`：不做弹簧和线的滞后，`g`、`e` 直接到位；把手缩放与标签不做过渡。

## 图片
- 放在同目录 `assets/`，webp。没有这些图就按描述自己生成同尺寸的，文件名不变。画面要荒诞但一本正经，同一组统一媒介和色调。
- 540×720，两张同一机位：`raw.webp` 平淡的七十年代米色客厅，男人端坐在沙发上，左边一只小狗，右边落地灯；`edited.webp` 同一间客厅、同一个姿势，但地板成了海，沙发漂在水上，小狗变成海象，落地灯变成发光的巨型蒲公英，窗外贴着一只巨大的金鱼眼睛。先生成第一张，再以它为底图改第二张，才能逐处对齐。

## 截图参数
- `?drag`：用同一套更新逻辑模拟「从中间以 320px/s 往左拖 150ms」，定格在拖动途中，线被拖弯约 10px。
