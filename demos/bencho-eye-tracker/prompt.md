# Prompt · 追光小方块（Eye-tracking buddy）

> 技法参考 Bencho Block「Eye tracker」（https://bencho.dev/blocks/eye-tracker）：只借鉴「眼睛贴球面转向 + 空闲眨眼 + 戳一下说话」的手感与数值，代码自写、台词自拟，MIT。

做一个单文件 HTML，页面正中一个会看鼠标的小方块。Google Fonts 加载 `Inter:wght@400`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；grid 居中一个 `500×336`（`max-width: calc(100vw - 24px)`）的相对定位容器（`≤ 520px` 收缩至 `344×240`）。
- 方块是 `<button>`（`aria-label="戳一下小方块"`），`left: 34px; top: 20px`、`268×268`（窄屏 `164×164`），里面一个 `viewBox="0 0 100 100"` 的 SVG：
  - 身体：`M30 6H70A24 24 0 0 1 94 30V70A24 24 0 0 1 70 94H30A24 24 0 0 1 6 70V30A24 24 0 0 1 30 6Z`（内接 88×88、圆角 24），浅色 `#fff`、深色 `#2a2b2f`，无阴影。
  - 两只眼：各一个 `<g transform="translate(x y) rotate(t)">` 包一个圆角矩形，正视时 `8.86×14.85`、`rx=4.43`，中心在 `(40.5, 50)` 与 `(59.5, 50)`；颜色浅色 `#17181a`、深色 `#f4f4f5`；两眼外包一层用身体路径做的 `clipPath`。
- 气泡：绝对定位 `left: 256px; top: 232px`（贴在方块右下角外），高 `60px`、`padding: 0 26px`、flex 居中、`gap: 3px`、白字 `23px / 32px`（窄屏高 `42px`、`16px`）；底色由 `--tint` 决定（`#3b5bff`、`#179c52`、`#e0307f` 轮换）；圆角 `10px 24px 24px`（左上小圆角指向方块）；`box-shadow: inset 0 -2px 0 rgb(0 0 0 / .1)`；末尾一个 `2.5×23px` 的白色光标，`1s steps(1)` 闪烁，气泡显示期间一直在（打完字也不隐藏）。

## 眼睛跟随
- 眼睛是半径 50（viewBox 单位）球面上的两点，方位角 φ = ±10.95°（正视时间距 19）。眼睛看向屏幕前方 240px 处的指针（dx、dy 为指针相对方块中心）：`yaw = atan2(dx, √(dy² + 240²))`、`pitch = atan2(−dy, √(dx² + 240²))`，不封顶。实测：右侧 200px 转 39.9°、300px 转 51.7°。
- 投影：`x = 50 + 50·sin(φ + yaw)`，`z0 = 50·cos(φ + yaw)`，`y = 50 − z0·sin(pitch)`，深度 `depth = z0·cos(pitch) / 50 / cos(10.95°)`（正视为 1）。
- 眼宽 = `8.86 × depth^0.78`，眼高 = `14.85 × depth^0.51`，`rx` = 宽高较小者的一半。实测：指针在右侧 200px 时两眼中心约 `x = 74.2 / 88.8`，尺寸 `8.07×13.97` 与 `6.38×11.96`。
- 歪头：两眼一起旋转 `−63.8° × sin(yaw) × sin(pitch)`；左上 (−150, −150) 约 14°，右下 (300, 250) 约 22.6°。
- 转向是欠阻尼弹簧（yaw、pitch 各一个，`k = 210/s²`、`c = 16/s`）：约 260ms 冲过头 12% 再回落；指针离开页面时回正。

## 眨眼
- 空闲时每 2.8–4.5s（随机）眨一次：眼高 82ms 缓出闭到 0.102（`1 − (1 − t)²`），再 84ms 加速睁开（`t^1.6`）。戳方块**不会**眨眼。

## 戳一下
- 按下（`pointerdown` 加类，`pointerup / cancel / leave` 去掉，不用 `:active`）：`scale: 0.96`，`150ms cubic-bezier(0.5, 1, 0.89, 1)`，按住一直保持；松开 `scale 420ms cubic-bezier(0.24, 1.34, 0.38, 1)` 回弹，约 0.15% 过冲。
- 点击：随机换一句（不与上一句相同）13–15 个字符的英文台词，例如 `Hey, over here.` `Oh, hi there!` `That tickles.` `Still watching.` `Do it again?` `Peekaboo, hi!` `Okay, you win.`，每 55ms 打出一个字。
- 气泡 `transform-origin: 0 0`，出现 `opacity 0→1 160ms ease` + `scale 0.85→1 220ms cubic-bezier(0.24, 1.34, 0.38, 1)`；打完字 1.5s 后按同样参数收回。`aria-live="polite"`。

## 可访问性与降级
- `:focus-visible`：`2px` 主色描边、`outline-offset: 2px`；Enter/Space 等同点击。
- `prefers-reduced-motion: reduce`：眼睛直接到位不追随动画，不眨眼，按压不缩放，气泡只淡入淡出、整句一次出现。

## 截图参数
- `?say`：眼睛按指针在右下 (60, 40) 的目标定格，绿色气泡显示 `Oh, hi there!`、光标停在亮的一帧；不排眨眼，免得截到闭眼。
