# Prompt · 尾迹滑杆（Wake slider）

> 技法参考 Bencho Block「Wake slider」（https://bencho.dev/blocks/wake-slider）：只借鉴「无滑块竖条 + 扫过速度决定尾迹高度」的手感与数值，代码自写，MIT。

做一个单文件 HTML，页面正中一个 0–100 的滑杆，右边跟着数值。Google Fonts 加载 `Inter:wght@500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` 用 grid 居中。
- 外层 `display: flex; align-items: center; gap: 24px; padding: 20px`（`≤ 520px` 窄屏收缩为 `gap: 14px; padding: 14px`）。
- 轨道 `role="slider"`、`tabindex="0"`、`aria-valuemin/max/now`：桌面 `390×92px`、`gap: 6px`（窄屏 `248×52px`、`gap: 4px`），`display: flex; align-items: center; border-radius: 8px; cursor: pointer; touch-action: none`。
- 36 根竖条：桌面每根 `5×36px`、`border-radius: 5px`（窄屏 `3×20px`、`border-radius: 3px`），竖直居中；升高只改 `transform: scaleY(…)`（`transform-origin: 50% 50%`），所以上下对称伸长、不触发布局。
  - 激活：第 `i` 根在 `i ≤ round(value/100 × 35)` 时为激活色（浅色 `#17181a`、深色 `#f4f4f5`），否则为未激活色（浅色 `#b5b5b6`、深色 `#45464a`）；颜色切换 `background-color 160ms ease`。
- 数值：桌面 `24px / 32px`、`min-width: 48px`（窄屏 `15px / 22px`、`min-width: 28px`），字重 500、`tabular-nums`，颜色浅色 `#58595a`、深色 `#a1a1aa`。

## 交互
- `pointerdown` 直接跳到按下位置的值（`round(x / 宽 × 100)`，夹在 0–100），并 `setPointerCapture`；拖动时持续更新。
- 尾迹：浏览器把 `pointermove` 合并到每帧一次，按「每 16ms 走了多少 px」算速度 `v = |Δx| / 16`（不用事件时间戳，抖动不影响高度），再 `speed = speed × 0.15 + v × 0.85` 轻平滑；把上次 x 到本次 x 之间**途经的每根竖条**（取离指针最近的竖条，中心在 `7i + 1.5`）的抬升量设为 `max(当前抬升, 20 × (1 − e^(−speed / 0.8)))`。实测每帧走 5px 时抬约 6px，走 21px 时抬约 16px 后趋于饱和。
- rAF 每帧让所有抬升量乘 `e^(−dt/150ms)`，小于 0.3 归零，竖条 `scaleY = (20 + 抬升) / 20`；全部归零后停 rAF，约 0.8s 回平。
- 点按（不拖动）没有尾迹；悬停不改任何东西。
- 键盘：←↓ −1、→↑ +1，按住 Shift 为 ±10，PageUp/PageDown ±10，Home/End 到 0/100；`:focus-visible` 时轨道外加 `0 0 0 2px` 主色环。

## 降级
- `prefers-reduced-motion: reduce`：不产生尾迹，竖条颜色切换无过渡，值照常更新。

## 截图参数
- `?wake`：用上面同一套尾迹逻辑模拟一次快速扫动——从 x=20 起 8 次移动、每次 21.75px，每次之间按 16ms 衰减，停在最后一次移动的下一帧；值设为 78。不手摆竖条高度。
