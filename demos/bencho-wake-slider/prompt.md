# Prompt · 尾迹滑杆（Wake slider）

> 技法参考 Bencho Block「Wake slider」（https://bencho.dev/blocks/wake-slider）：只借鉴「无滑块竖条 + 扫过速度决定尾迹高度」的手感与数值，代码自写，MIT。

做一个单文件 HTML，页面正中一个 0–100 的滑杆，右边跟着数值。Google Fonts 加载 `Inter:wght@500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` 用 grid 居中。
- 外层 `display: flex; align-items: center; gap: 16px; padding: 16px`。
- 轨道 `role="slider"`、`tabindex="0"`、`aria-valuemin/max/now`：`248×52px`，`display: flex; align-items: center; gap: 4px; border-radius: 6px; cursor: pointer; touch-action: none`。
- 36 根竖条：每根 `3×20px`、`border-radius: 3px`，竖直居中（所以升高时上下对称伸长）。
  - 激活：第 `i` 根在 `i ≤ round(value/100 × 35)` 时为激活色（浅色 `#17181a`、深色 `#f4f4f5`），否则为未激活色（浅色 `#b5b5b6`、深色 `#45464a`）；颜色切换 `background-color 160ms ease`。
- 数值：`14px / 21px`、字重 500、`letter-spacing: -0.14px`、`tabular-nums`、`min-width: 27px`（放得下 100），颜色浅色 `#58595a`、深色 `#a1a1aa`。

## 交互
- `pointerdown` 直接跳到按下位置的值（`round(x / 宽 × 100)`，夹在 0–100），并 `setPointerCapture`；拖动时持续更新。
- 尾迹：每次 `pointermove` 算速度 `|Δx| / Δt`（px/ms），与上次速度 1:1 平均做平滑；把上次 x 到本次 x 之间**途经的每根竖条**的抬升量设为 `max(当前抬升, min(20, 速度 × 24))`。
- rAF 每帧让所有抬升量乘 `e^(−dt/180ms)`，小于 0.3 归零，竖条高度 = `20 + 抬升`；全部归零后停 rAF。实测扫过约 0.9px/ms 时竖条从 20px 弹到 38–40px，约 1s 回平。
- 点按（不拖动）没有尾迹；悬停不改任何东西。
- 键盘：←↓ −1、→↑ +1，按住 Shift 为 ±10，PageUp/PageDown ±10，Home/End 到 0/100；`:focus-visible` 时轨道外加 `0 0 0 2px` 主色环。

## 降级
- `prefers-reduced-motion: reduce`：不产生尾迹，竖条颜色切换无过渡，值照常更新。

## 截图参数
- `?wake`：值设为 78，前 28 根竖条按 `0×7, 6×3, 8×3, 11×3, 14×4, 16×3, 19×5` 的抬升定格，呈现一道从左往右越来越高的尾迹。
