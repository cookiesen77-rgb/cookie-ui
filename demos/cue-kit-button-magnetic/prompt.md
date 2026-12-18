# Prompt · 磁吸按钮

> 技法来源：Cue Kit 仓库组件「Magnetic Button」（MIT）。借鉴的是「指针靠近按钮中心时按偏离量的 0.4 倍吸过去，弹簧回位」。

做一个单文件 HTML，不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`（`display=swap`，配 preconnect）。body `margin: 0; font: 16px/1.5 Inter, system-ui, sans-serif; color: #111827`；`html, body` 背景固定 `#0a0a0a`（原组件按深色文档站设计，深浅系统主题下都用深底，`color-scheme: dark`），组件在 `min-height: 100vh` 的容器里水平垂直居中。

## 按钮

- 原生 `<button>`：`inline-flex`、垂直居中、间距 8px，内边距 12px 24px，无边框，圆角 `calc(infinity * 1px)`，底色 `#000`，白字 14px / 20px / 500。悬停底色 `#262626`（仅 `hover: hover` 设备），background-color 150ms `cubic-bezier(.4, 0, .2, 1)`。
- 内容「Hover me」+ 空格 + 一个 `<span>→</span>`：箭头 `opacity: .7`、`font-family: Arial, sans-serif`（原作网页字体子集里没有 →，实际渲染就是 Arial）。
- `:focus-visible`：去掉默认轮廓，换 `box-shadow: 0 0 0 2px rgb(0 0 0/.4)`。

## 磁吸

- `mousemove`：算指针相对按钮中心的 `dx, dy`；只有 `hypot(dx, dy) < 60` 时才把目标设为 `(dx × 0.4, dy × 0.4)`，超出 60px 时不更新目标（保持上一次）。`mouseleave`：目标回到 `(0, 0)`。
- x、y 各一根弹簧：刚度 150、阻尼 15，结果写到 `transform: translate(x, y)`。弹簧用 requestAnimationFrame 自己实现：质量 1，`a = -k·(x - target) - c·v`，半隐式欧拉、每帧按 1/120s 细分；速度与位移都小于 0.001 时停在目标。`prefers-reduced-motion: reduce` 时直接跳到目标值。
- `prefers-reduced-motion: reduce` 时按钮始终 `transform: none`。
- URL 参数 `?state=hover`：直接把按钮放在 `translate(12px, 12px)`（截图用）。
