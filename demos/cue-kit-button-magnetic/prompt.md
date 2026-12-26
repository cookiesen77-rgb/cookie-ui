# Prompt · 磁吸按钮

> 技法来源：Cue Kit 仓库组件「Magnetic Button」（MIT）。借鉴的是「指针靠近按钮中心时按偏离量的 0.4 倍吸过去，移出后经弹簧回位」。

做一个单文件 HTML，不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`（`display=swap`，配 preconnect）。支持浅/深双主题（跟随系统，并支持 `?theme=light|dark`）：浅色页面 `#f4f4f5` + 按钮 `#111113`（悬停 `#26262a`）；深色页面 `#0c0c0e` + 按钮 `#1e1e22`（悬停 `#2b2b31`，细描边 `rgba(255,255,255,0.14)`）。组件在 `min-height: 100dvh` 舞台中水平垂直居中。

## 按钮

- 原生 `<button>`：`inline-flex`、居中、间距 `16px`，`min-width: 396px; height: 108px; padding: 0 56px;`（`≤480px` 窄屏缩为 `width: min(320px, 100%); height: 80px; padding: 0 32px; font-size: 22px;`），全圆角 `calc(infinity * 1px)`，白字 `30px / 36px / 500`，字距 `-0.02em`，配柔和底部投影。悬停底色切换 `150ms cubic-bezier(.4, 0, .2, 1)`（仅 `hover: hover` 设备）。
- 内容「Hover me」+ `<span aria-hidden="true">→</span>`（`opacity: .7; font-family: Arial, sans-serif`）。
- `:focus-visible`：`2px solid var(--focus)` 外描边、偏移 `4px`。

## 磁吸

- `mousemove`：算指针相对按钮中心的 `dx, dy`；在 `Math.hypot(dx, dy) < Math.max(120, Math.max(r.width, r.height) * 0.65)` 时把目标设为 `(dx × 0.4, dy × 0.4)`；`mouseleave` 目标回到 `(0, 0)`。
- x、y 各一根弹簧：刚度 `150`、阻尼 `15`、质量 `1`，`a = -k·(x - target) - c·v`，半隐式欧拉按 `1/120s` 细分积分写入 `transform: translate(x, y)`，收敛（`|v| < 0.001 && |x - target| < 0.001`）即停止 `rAF`。
- `prefers-reduced-motion: reduce` 时按钮保持 `transform: none`、去掉过渡。
- URL 参数 `?state=hover`：直接跳至 `translate(16px, 12px)`（封面视口 `640×400`、DPR 2）。
