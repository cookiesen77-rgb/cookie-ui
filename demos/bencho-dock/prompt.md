# Prompt · 放大坞栏（Magnifying dock）

> 技法参考 Bencho Block「Magnifying dock」（https://bencho.dev/blocks/dock）：只借鉴「按格位距离放大抬起 + 邻居联动 + 名字气泡跟随」的结构与实测数值；图标自绘、标签文案自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一条横向坞栏，5 个图标按钮，鼠标扫过时指着的那一个连同左右邻居一起放大抬起，上方浮出名字气泡。Google Fonts 加载 `Inter:wght@400`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 坞栏 `<nav>`：`position: relative; display: inline-flex; gap: 12px; padding: 12px 16px; border-radius: 28px`，底色浅色白 / 深色 `#1c1d20`，文字色浅色 `#17181a` / 深色白。总尺寸 `300×68`。
- 5 个按钮：`44×44`、无底色无边框、grid 居中、`cursor: pointer`，`opacity: 0.42`、`transition: opacity 0.22s`（默认 ease）。
- 图标容器 `.glyph`：`20×20`，`transform-origin: 50% 100%`（底边中点），`transform: translateY(var(--lift)) scale(var(--mag))`，`transition: transform 0.42s cubic-bezier(0.24, 1.34, 0.38, 1)`（带约 4% 过冲）。图标 24 网格、`stroke-width: 2`、圆头圆角，自绘（四宫格、指南针、收件托盘、心形、笑脸）；标签 Feed / Explore / Inbox / Likes / Me。
- 当前页小点：`3×3` 圆，`position: absolute; left: 50%; bottom: 3px; margin-left: -1.5px`，`background: currentColor`；当前页 `opacity: 0.55; transform: none`，其余 `opacity: 0; scale(0.4)`，`transition: opacity 0.22s, transform 0.42s` 同一条过冲曲线。
- 名字气泡：坞栏内 `position: absolute; left: 0; top: -40px`（气泡底边离坞栏 8px），`height: 32px`、全圆角、`overflow: hidden`、`z-index: 2`，浅色 `#17181a` 底白字 / 深色白底 `#17181a` 字，`400 12px/32px Inter`，文字 `padding: 0 12px`，宽度写成 `round(文字宽 + 24)`px，`pointer-events: none`。

## 放大规则
- 指针在坞栏上移动时，取**横坐标离得最近的那一项**为当前项（空隙、两端都算，纵向不影响），只在当前项改变时更新。
- 距当前项 `d` 个格位的权重 `w = (1 + cos(π·d / 3)) / 2`（Reach = 2），即 `d = 0, 1, 2` 时为 `1, 0.75, 0.25`，更远为 0。
- 每个图标 `--mag = 1 + 0.32·w`、`--lift = −8·w px`：当前项 1.32 倍抬 8px，邻居 1.24 / 抬 6，再外 1.08 / 抬 2。数值由 CSS 过渡追过去，扫得快时中途换目标会从当前值接着走，所以离开的那一个会略微过冲到 1 以下再回来。
- 不透明度：当前页和当前项 `1`，当前项左右邻居 `0.66`，其余 `0.42`。
- 离开坞栏：所有权重归 0、气泡淡出，不透明度回到默认。

## 气泡
- `transform: translateX(当前项中心 − 宽/2)`；`transition: transform 0.16s, width 0.16s, opacity 0.16s`，曲线 `cubic-bezier(0.22, 1, 0.36, 1)`。
- 气泡从隐藏状态出现时，先关掉 transform / width 的过渡把它直接放到位，再淡入；已经显示时换项就横滑并改宽度。

## 交互与无障碍
- 点按某项：它成为当前页（`aria-current="page"`），小点在两项之间交叉淡入、缩放。按下本身没有视觉反馈（原件如此）。
- 按钮写 `aria-label`；键盘 Tab 聚焦，回车 / 空格选中；`:focus-visible` 为 `outline: 1.5px solid currentColor; outline-offset: 3px`。键盘聚焦不触发放大和气泡（原件如此）。
- 只响应鼠标指针的悬停（`pointerType === 'mouse'`），触屏点按直接选中。

## 降级
- `prefers-reduced-motion: reduce`：按钮、图标、小点、气泡都去掉过渡，放大直接到位。

## 截图参数
- `?hover=i`：用同一个函数让指针停在第 `i` 项（缺省 2），等过渡结束。
- `&t=ms`：再把所有过渡暂停在 `ms` 毫秒，看放大中途。
