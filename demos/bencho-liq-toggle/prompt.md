# Prompt · 液态开关（Liquid toggle）

> 技法参考 Bencho Block「Liquid toggle」（https://bencho.dev/blocks/liq-toggle）：只借鉴「弹簧推滑块 + 速度驱动的横向拉伸」的手感与实测数值，代码自写，MIT。

做一个单文件 HTML，页面正中一张极简设置行卡片（左文案 `Focus mode` / `Silence badges until morning`，右液态开关），仅从 Google Fonts 加载 `Inter:wght@400;500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` 用 grid 居中。
- 设置卡片 `.setting-card`：`width: min(460px, calc(100vw - 32px)); padding: 28px 30px; border-radius: 28px;`，浅色白底 `#fff` + 极淡边框与柔影、深色 `#1c1d21`；左列标题 `20px / 500`、副文 `14.5px / 400`。
- `<button role="switch" aria-checked aria-labelledby="sw-label">`：`116×58px`、`border-radius: 999px`、无边框、`touch-action: none`、`cursor: pointer`；底色关 浅色 `#e5e5e8` / 深色 `#2e3036`，开 浅色 `#17181a` / 深色 `#f4f4f5`；`transition: background-color 420ms ease`。
- 滑块 `<span>`：绝对定位 `left: 0; top: 6px`，`46×46`、全圆角、轻投影，`pointer-events: none`；颜色关 浅色白 / 深色 `#7a7c85`，开 浅色白 / 深色 `#111113`，同样 420ms 过渡。
- 位置只用 `transform: translateX(x) scale(1 + s, 1 / (1 + s))`，变换原点居中：关 `x = 6`，开 `x = 64`。
- 悬停、按下都没有视觉变化（实测原件如此）；`:focus-visible` 加 `2px` 主色 outline、`outline-offset: 3px`。

## 动画（rAF，每帧 dt 上限 32ms）
- 位置弹簧：`a = 220·(目标 − x) − 28·v`（单位 px、px/s）。从 6 到 64 约 100ms 走一半、400ms 到位，只有约 0.1px 过冲。
- 拉伸：目标 `min(|v| × 0.00048, 0.15)`；`s` 用第二个弹簧追随，`a = 400·(目标 − s) − 36·sv`。所以拉伸峰值比速度峰值晚约 110ms：点击后约 210ms 达到 `1.112 × 0.900`，600ms 左右回圆。
- 全部收敛（位置差 < 0.01、速度 < 0.5、`|s|` < 0.0005）后停 rAF。

## 交互
- 点击 / 空格 / 回车：切换 `aria-checked`，目标设为对应一端，启动 rAF。
- 拖动：`pointerdown` 时 `setPointerCapture`，记下起点；移动超过 3px 才算拖动。拖动中滑块按位移差跟手（`起始 x + Δx`，夹在 6–64），速度取本次与上次估计的平均；越过中线 35 立即切换状态（底色随之过渡）；手指停住超过 80ms 速度按 60ms 时间常数衰减，拉伸随之回落。
- 松手：按当前状态弹回对应一端，带着松手时的速度。拖动结束后 100ms 内浏览器补发的 click 忽略。

## 降级
- `prefers-reduced-motion: reduce`：不做弹簧和拉伸，滑块直接到位；底色、滑块色不做过渡。

## 截图参数
- `?mid`：开启途中定格——开启底色，滑块 `x = 51`、`scale(1.112, 0.9)`。
