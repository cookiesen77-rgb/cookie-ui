# Prompt · 横向折叠卡片

> 技法来源：Cue Kit「Collapsing Cards Accordion」（MIT）。借鉴的是「flex 比例过渡做横向手风琴 + 内容错峰浮现 + 竖排标题让位」。

做一个单文件 HTML（图片只用同目录下自己生成的 5 张原创画，不加载外链图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`，`display=swap`，配 preconnect（原作所在站点只加载了 Inter 400/500 两档：声明 300 的文字实际回落到 400 字形，声明 600 的由浏览器从 500 合成加粗；照此只加载这两档才能逐像素一致）），一行 5 张图片卡，悬停或点击的那张展开，其余收窄。

## 字体基线

- body `font: 16px/1.5 Inter, system-ui, sans-serif`，正文色 `#111827`；组件内未写行高的文字都继承 1.5。

## 页面与容器

- 背景固定深色 `#0a0a0b`（原作是固定深色画廊，两种系统主题下都不变，`color-scheme: dark`）。`html, body` 高 100%，body 不做居中、无内边距、`overflow: hidden`：卡片行贴视口左上角，宽屏时只有右侧留空（原作在站点预览里就是这样渲染的）。
- 卡片行：`display: flex; gap: 10px; width: 100%; max-width: 1280px; height: 100%`。

## 卡片

- 每张：`position: relative; flex: .7; min-width: 92px; border-radius: 14px; overflow: hidden; cursor: pointer`，底色 `#1a1a1c`，`transition: flex 750ms cubic-bezier(.2, 1, .3, 1)`。激活卡 `flex: 2.6`。
- **图片层**：`<img>` 绝对定位铺满、`object-fit: cover`、写 `alt`。5 张是一个系列的原创油画：1910 年代意大利形而上学派的梦境广场——空无一人的拱廊、拉得很长的午后斜影、赭石 / 陶土红 / 深青绿天空、哑光画布和笔触；每张一件不合常理的东西（从地砖里伸出握着油灯的巨大石膏手、影子朝向太阳的白马、通向悬空窗框的楼梯、比拱廊还高的石膏蛋、钟面头的人台）。窄条状态下也要能读出竖向的一条构图。静止 `transform: scale(1.04); filter: grayscale(30%) brightness(.75)`；激活 `scale(1); grayscale(0) brightness(.92)`；transform 900ms、filter 750ms，曲线同上。
- **压暗层**（`::after`）：`linear-gradient(to top, rgb(0 0 0/.65) 0%, rgb(0 0 0/.28) 35%, rgb(0 0 0/.1) 60%, rgb(0 0 0/.4) 100%)`，不随主题变。
- **内容层**：z-index 2，内边距 22px，纵向 flex，白字。
  - 左上编号 `01 / 05`：11px、500、字距 .14em、`rgb(255 255 255/.72)`、`tabular-nums`。
  - 底部一行（`margin-top: auto`，两端对齐，底对齐，间距 12px）：左边标题 22px / 500 / 字距 -.015em（行高继承 1.5）；右边「View ↗」链接 11px / 500 / 字距 .14em / 大写 / `rgb(255 255 255/.85)`，带 12px 斜箭头图标（`M7 17 17 7M8 7h9v9`）。
  - 标题与链接静止 `opacity: 0; translateY(6px)`，激活后归位：标题 opacity 350ms ease **延迟 150ms**、transform 500ms 同曲线延迟 150ms；链接两项都延迟 **200ms**。
  - 竖排词标：绝对定位 `left: 22px; bottom: 22px`，`writing-mode: vertical-rl; transform: rotate(180deg)`（从下往上读），13px / 500 / 字距 .12em / 大写 / `rgb(255 255 255/.85)`；激活卡上淡出（opacity 300ms ease）。
- 5 张卡的词标与标题，与画同一世界观：Vigil「Vigil — the hand that keeps a lamp」、Gnomon「Gnomon — a shadow facing the sun」、Sill「Sill — a window with no wall」、Ovum「Ovum — someone lives inside」、Hour「Hour — two guests who never arrive」。

## 交互

- `mouseenter`、`click`、键盘 `focus` 都把该卡设为激活；默认第 1 张激活。卡片 `tabindex="0"`，左右（及上下）方向键在卡片间移焦；只有激活卡里的链接可 Tab 到。
- 焦点环：`box-shadow: 0 0 0 2px 背景色, 0 0 0 4px 前景色`。

## 响应式与降级

- ≤ 900px：标题 18px。
- ≤ 640px：卡片改纵向排列、间距 6px；卡 `flex: .8`、激活 `flex: 3`、`min-width: 0`；竖排词标改横排放左下（left 16px、bottom 14px）；内容内边距 14px。
- `prefers-reduced-motion: reduce`：所有过渡时长压到 150ms、去掉延迟。
- URL 参数 `?active=3` 预选第 3 张（截图用）。
