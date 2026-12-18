# Prompt · 胶囊标签页

> 技法来源：Cue Kit 仓库组件「Pill Tabs」（MIT）。借鉴的是「选中胶囊用弹簧从旧项滑到新项（等价 framer-motion 的 layoutId 共享布局过渡）」。

做一个单文件 HTML，不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`（`display=swap`，配 preconnect）。body `margin: 0; font: 16px/1.5 Inter, system-ui, sans-serif; color: #111827`；`html, body` 背景固定 `#0a0a0a`（原组件按深色文档站设计，深浅系统主题下都用深底，`color-scheme: dark`），组件在 `min-height: 100vh` 的容器里水平垂直居中。

## 结构

- 容器：`inline-flex`、垂直居中、项间距 4px、内边距 4px、1px `rgb(255 255 255/.1)` 描边、圆角 `calc(infinity * 1px)`、背景 `rgb(255 255 255/.03)`，`position: relative; isolation: isolate`，`role="tablist"`。
- 项：三项「Overview」「Activity」「Settings」，每项 `<button role="tab">`：内边距 6px 16px、无边框无背景、圆角 `calc(infinity * 1px)`、14px / 20px / 500；未选 `rgb(255 255 255/.5)`，悬停 `rgb(255 255 255/.7)`（仅 `hover: hover`），选中 `#fff`；color 150ms `cubic-bezier(.4, 0, .2, 1)`。`:focus-visible` 2px `rgb(255 255 255/.6)` 描边、偏移 2px。默认选中第 1 项。
- 选中胶囊：容器里单独一个 span，绝对定位 `top: 4px; left: 0; height: calc(100% - 8px)`，`z-index: -1`（容器有 isolation，所以胶囊在文字之下、容器背景之上），圆角同上，背景 `rgb(255 255 255/.1)`。

## 动效与交互

- 胶囊的 `translateX` 和 `width` 各一根弹簧（刚度 320、阻尼 24），目标是选中项的 `offsetLeft` 与 `offsetWidth`。首次渲染（以及字体加载完成后 `document.fonts.ready`）直接跳到位，点击切换时用弹簧滑过去。弹簧用 requestAnimationFrame 自己实现：质量 1，`a = -k·(x - target) - c·v`，半隐式欧拉、每帧按 1/120s 细分；速度与位移都小于 0.001 时停在目标。`prefers-reduced-motion: reduce` 时直接跳到目标值。
- 点击选中；方向键左右在项之间移动焦点并选中（循环），选中项 `tabindex=0`、其余 -1，同步 `aria-selected`。
- URL 参数 `?active=2`：预选第 3 项（从 0 计，截图用）。

> 注：原作把胶囊放在选中按钮里、用 `-z-10` 垫到下面，但容器不是层叠上下文，在原作应用外壳里胶囊会被祖先背景盖住看不见；这里给容器加 `isolation: isolate`，保留技法本意。
