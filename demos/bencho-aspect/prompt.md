# Prompt · 画幅切换（Aspect ratio）

> 技法参考 Bencho Block「Aspect ratio」（https://bencho.dev/blocks/aspect）：只借鉴「一张图在三种画幅间平滑变形」的动作与实测数值；图片、文案自制，代码自写，MIT。

一张画和下面三颗画幅按钮，切换时取景框的宽高平滑变化，画面始终铺满、不变形。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500`；`-webkit-font-smoothing: antialiased`。
- 颜色只定三个量，其余都由墨色按比例混进表面：浅色 `--stage: #f3f3f4; --on: #17181a; --slab: #fff; --focus: #2231dd`，深色（`prefers-color-scheme: dark`）`--stage: #111113; --on: #fff; --slab: #1c1d20; --focus: #8f98ff`。次要文字是 `color-mix(in srgb, var(--on) 60%, var(--slab))`（原件 52%，浅色下不足 4.5:1，本库统一提到 60%）。
- 原件点击带合成音效，本 demo 不含声音。
- `prefers-reduced-motion: reduce` 时直接切换。

## 结构与尺寸
- 上方 276×276 的固定区域，图片居中，圆角 20：方形 239×239、横幅 276×207、竖幅 207×276（面积接近，切换时不显得忽大忽小）。`object-fit: cover`。
- 下距 16 是分段：三格各 40×32、内边距 2、全圆角，轨道 `--on` 6%；滑块底色 `--slab`、`0 1px 2px rgb(0 0 0 / .1)`，深色下改用 `--on` 18% 混进 `--stage`，否则和轨道分不开。
- 图标 18px、线宽 1.5、圆角 2 的空心矩形：横 15×11.25、方 13×13、竖 11.25×15。未选混 68%，选中和悬停 `--on`。

## 动作
- 图片的 `width`、`height` 同时过渡 0.52s `cubic-bezier(0.22, 1, 0.36, 1)`；滑块平移 0.286s 同一条曲线；按下 0.92。

## 图片
- 图片放在同目录 `assets/`，webp。没有这些图就按描述自己生成同尺寸的，文件名不变：
  - `whale-pasture.webp`（720×720）：厚涂油画，一群巨大的蓝鲸像牛一样在正午的黄色麦田里吃草，小个子农夫穿橙色外套踩着高梯用扫帚刷其中一头，垄沟里像南瓜那样长着发光的小月亮；细节铺满到四边。

## 无障碍
- `radiogroup` + `radio`，方向键循环切换并移动焦点；图片有 `alt`。

## 截图参数
- `?ratio=3:4` 直接落在该画幅。
