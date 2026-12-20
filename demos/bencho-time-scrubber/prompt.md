# Prompt · 时间刻度尺（Time scrubber）

> 技法参考 Bencho Block「Time scrubber」（https://bencho.dev/blocks/time-scrubber）：只借鉴「横向拖动刻度尺选时间 + 中心放大边缘衰减的刻度 + 惯性投掷后吸附到 15 分钟 + 读数逐位滚动」的结构与实测数值，代码自写，MIT。

做一个单文件 HTML，页面正中一张时间选择卡：上面是大号读数「9:30 AM」，下面是一条可以左右拖的刻度尺，中间一根红色指针。Google Fonts 加载 `Inter:wght@400;500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 卡片：`width: 300px; padding: 20px 20px 16px; border-radius: 20px`，底色浅色白 / 深色 `#1c1d20`。
- 读数行：flex 居中、`align-items: baseline`、`gap: 8px`。
  - 时间：`500 30px/30px Inter`、`letter-spacing: -0.9px`、`tabular-nums`。每一位数字是一个窗口 `height: 45px; margin: -7.5px 0; overflow: hidden`，里面一条 0–9 竖条（每格 45px），用 `translateY(−1.5em × 数字)` 显示，`transition: transform 0.22s cubic-bezier(0.24, 1.34, 0.38, 1)`（带过冲）。冒号 `padding: 0 0.6px`。12 小时制，小时一位或两位（两位时多一个窗口）。
  - AM / PM：`500 14px/21px Inter`、`letter-spacing: -0.14px`，弱化色 `#868788`。
- 刻度尺 `role="slider"`：`height: 58px; margin-top: 16px; cursor: grab`（拖动中 `grabbing`），`touch-action: none`，左右用 `mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent)` 淡出。
  - 每分钟 2px，每 5 分钟一根刻度（10px）：`width: 2px; border-radius: 1px; top: 8px`，`transform-origin: 50% 0`；整点高 25px、刻钟 17px、其余 10px，主文字色。
  - 离中心 d(px) 的刻度：`scaleY = max(0.55, 1 − 0.45·(d/132)²)`、`opacity = max(0.18, 1 − (d/145.8)²)`，中心两侧各画到 155px。
  - 整点标签「9 AM」：`400 11px/16.5px Inter`、弱化色、`top: 38px`，以整点刻度为中心，透明度同上。
  - 中心指针：`3×32`、`top: 2px`、`border-radius: 2px`，红色 `#e5484d`。

## 拖动与惯性
- 连续状态 `pos`（分钟，0–1439）。按下后往左拖时间变晚：`pos = 起点 − Δx / 2`，夹在范围内；拖动中读数显示 `round(pos)`，数字条随之滚动。
- 松手：取最近 100ms 的速度 `v`（分钟/秒），目标 = 把 `pos + v × 0.35s` 吸附到最近的 15 分钟（Momentum 50、Step 15），再用弹簧 `a = 80·(目标 − pos) − 16·速度` 带着初速度 `v` 滑过去（接近临界阻尼，约 0.6s 停稳，几乎不过冲）。拖住不动再松手就是直接吸附到最近的刻钟。
- 键盘：←/→ ±15 分钟、↑/↓ ±60、Home / End 到两端，同一根弹簧过去；`aria-valuenow`、`aria-valuetext` 跟随，停稳后 `aria-live` 播报。`:focus-visible` 在尺子内侧画 2px 主色描边并取消渐隐遮罩。原件只有左右键，↑/↓、Home / End 是补的。

## 降级
- `prefers-reduced-motion: reduce`：数字条不滚动直接换，松手 / 按键直接跳到目标。

## 截图参数
- `?fling=ms`：用同一套物理从 9:30 往左拖 48px、以 0.32px/ms 松手，再滑行 `ms` 毫秒（缺省 140），停在惯性途中。
