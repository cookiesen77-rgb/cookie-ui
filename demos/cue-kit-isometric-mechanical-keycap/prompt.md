# Prompt · 等距机械键帽

> 技法来源：Cue Kit「Isometric Mechanical Keycap」（MIT）。借鉴的是「用几十层逐层缩小的切片叠出有斜面的实体按键，按下时整体 `scaleZ` 压扁」这一纯 CSS 3D 手法。

做一个单文件 HTML（不加载外部图片；页面其余文字用 Google Fonts 的 Inter 500/600，`display=swap`），页面正中一颗等距视角的大号机械键帽，按下时键帽被压进底座；顶部有一排配色色块切换键帽颜色。

## 页面

- 背景跟随系统主题：浅 `#f6f5f4`，深 `#161514`；整页 `overflow: hidden`，键帽在视口正中。
- body `font: 16px Inter, system-ui, sans-serif`，行高保持浏览器默认 normal（键帽所在行盒的高度依赖它，写成 1.5 会让键帽下移 1px）。
- 键帽所在的场景容器里垫一块 20×20px 的细网格（1px 线，浅色 `rgb(0 0 0/.03)`，深色 `rgb(255 255 255/.04)`）：网格绝对定位 `inset: -100px`（只比场景四周各大 100px，不铺满整页），不响应指针，在键帽之下。

## 键帽（核心）

- 原生 `<button>`，220×140px，`transform: rotateX(60deg) rotateZ(-45deg)`，`transform-style: preserve-3d`；外层容器 `perspective: 2000px`。按钮本身无背景无边框。
- **底座**（socket）：绝对定位 `inset: -20px`，圆角 24px，背景 `#e4e2e1`（深色 `#232120`），2px 白边（深色 `#34312f`）；阴影 `0 5px 15px rgb(0 0 0/.05)`、`inset 4px 4px 8px rgb(0 0 0/.12)`、`inset -4px -4px 8px rgb(255 255 255/.8)`、`inset 10px 10px 20px rgb(0 0 0/.04)`，做出凹进去的槽。
- **挤出体**（extrusion）：`inset: 0`、`preserve-3d`，`transition: transform 100ms cubic-bezier(.4, 0, .2, 1)`。
- 脚本用 `<script>` 放在 body 末尾；顶层变量不要取名 `top`、`name`、`status` 这类与 `window` 属性同名的标识符（`const top` 会与 `window.top` 冲突，整段脚本直接报错、切片一层都不生成）。
- 用 JS 往挤出体里生成 49 层切片（z = 1…49）：每层 `inset: 0`、圆角 16px，`transform: translateZ(${z}px) scale(${1 - z/50*0.2})`，背景 `linear-gradient(135deg, 左侧色 50%, 右侧色 50%)`（一刀切成两色，形成左暗右亮的两个侧面），`box-shadow: inset 0 0 0 1px 边缘色`。
- **顶面**：最后一层，`translateZ(50px) scale(.8)`，圆角 12px，2px 边框，文字居中 42px / 500 字重、字距 1px、`font-family: Arial, sans-serif`、行高 normal（原作文字在按钮里没继承页面字体，实际渲染为 Arial），文字「Launch」；阴影 `inset 0 0 20px rgb(0 0 0/.03), inset 2px 2px 5px #fff`。顶面的 background / border-color / color 各 300ms ease 过渡。
- **按下**：`:active`（以及键盘按住空格或回车时加的 `.is-down`）让挤出体 `scaleZ(.3)`，顶面换成按下色和按下边框色。松开即弹回，靠的就是 100ms 的过渡。

## 配色（键帽本身的颜色，不随页面主题翻转）

| 名称 | 顶面 | 按下顶面 | 文字 | 边框 | 按下边框 | 左侧面 | 右侧面 | 边缘 |
|---|---|---|---|---|---|---|---|---|
| 米白（默认） | #f4f2f1 | #ece9e8 | #4a423f | #ccc8c7 | #c4c0bf | #d8d4d3 | #eeeceb | rgb(0 0 0/.03) |
| 蓝 | #3b82f6 | #2563eb | #fff | #1d4ed8 | #1e3a8a | #1d4ed8 | #60a5fa | rgb(0 0 0/.1) |
| 红 | #ef4444 | #dc2626 | #fff | #b91c1c | #991b1b | #b91c1c | #f87171 | rgb(0 0 0/.1) |
| 绿 | #10b981 | #059669 | #fff | #047857 | #065f46 | #047857 | #34d399 | rgb(0 0 0/.1) |
| 黑 | #27272a | #18181b | #fff | #000 | #000 | #000 | #52525b | rgb(0 0 0/.4) |

切片的 background 也 300ms ease 过渡，换色时侧壁跟着渐变。

## 色块托盘

- 绝对定位在视口顶部 40px、水平居中；内边距 6px、间距 6px、圆角 8px，背景 `#e8e6e5`（深 `#232120`），2px 边框 `#d4d0cf`（深 `#3a3735`），`inset 2px 2px 5px rgb(0 0 0/.05)`。
- 5 个 36×36 色块按钮（圆角 4px、2px 透明边框、`aria-label` 写颜色名、`aria-pressed`），填充上表的顶面色；悬停上移 2px 并加深阴影 `0 6px 12px rgb(0 0 0/.1)`（仅 `hover: hover` 设备）；选中项 2px 深色边框（深色主题用浅色）、上移 1px。米白色块与托盘颜色太近，无论是否选中都常驻这圈深色边框。米白色块与托盘颜色太近，无论是否选中都常驻这圈深色边框。

## 状态与边界

- 键帽 `:focus-visible` 时底座边框换成前景色，作为焦点环。
- `prefers-reduced-motion: reduce`：去掉所有过渡，按下直接切换。
- URL 参数：`?color=blue|red|green|black` 预选配色；`?state=pressed` 停在按下态（截图用）。
