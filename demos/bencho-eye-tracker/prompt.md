# Prompt · 追光小方块（Eye-tracking buddy）

> 技法参考 Bencho Block「Eye tracker」（https://bencho.dev/blocks/eye-tracker）：只借鉴「眼睛贴球面转向 + 戳一下说话」的手感与数值，代码自写、台词自拟，MIT。

做一个单文件 HTML，页面正中一个会看鼠标的小方块。Google Fonts 加载 `Inter:wght@400`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；grid 居中一个 `200×200` 的相对定位容器。
- 方块是 `<button>`（`aria-label="戳一下小方块"`），`left/top: 50px`、`100×100`，里面一个 `viewBox="0 0 100 100"` 的 SVG：
  - 身体：`M30 6H70A24 24 0 0 1 94 30V70A24 24 0 0 1 70 94H30A24 24 0 0 1 6 70V30A24 24 0 0 1 30 6Z`（88×88、圆角 24），浅色 `#fff`、深色 `#2a2b2f`，无阴影。
  - 两只眼：各一个 `<g transform="translate(x y) rotate(t)">` 包一个圆角矩形，正视时 `8.86×14.85`、`rx=4.43`，中心在 `(40.5, 50)` 与 `(59.5, 50)`；颜色浅色 `#17181a`、深色 `#f4f4f5`；两眼外包一层用身体路径做的 `clipPath`。
- 气泡：绝对定位 `left: 136px; top: 130px`（贴在方块右下角外），高 `34px`、`padding: 0 16px`、flex 居中、`gap: 2px`、白字 `13px / 19.5px`；底色由 `--tint` 决定（`#3b5bff`、`#179c52`、`#e0307f` 轮换）；圆角 `6px 14px 14px`（左上小圆角指向方块）；`box-shadow: inset 0 -1.5px 0 rgb(0 0 0 / .1)`；末尾一个 `1.3×11px` 的白色光标，`1s steps(1)` 闪烁，打完字隐藏。

## 眼睛跟随
- 眼睛是半径 56（viewBox 单位）球面上的两点，方位角 ±9.77°。指针相对方块中心的距离 `d`，转角 `turn = min(46°, atan(d / 280))`，按方向分解为 `yaw = turn·dx/d`、`pitch = −turn·dy/d`。
- 投影：`x = 50 + 56·sin(φ + yaw)`，`z0 = 56·cos(φ + yaw)`，`y = 50 − z0·sin(pitch)`，深度 `depth = z0·cos(pitch) / 56`。
- 眼宽 = `8.86 × depth`，眼高 = `14.85 × depth^0.65`，`rx` = 宽高较小者的一半。实测：指针在右侧 300px 时两眼中心约 `x = 83 / 95`，尺寸 `7.2×13.0` 与 `5.3×10.5`。
- 歪头：每只眼都旋转 `−atan2(右眼y − 左眼y, 右眼x − 左眼x) × 1.36`（度），右下方 85px 处约 `3.4°`。
- 当前角度用 `1 − e^(−dt/120ms)` 指数追目标；指针离开页面时回正。

## 戳一下
- 方块 `transition: scale 420ms cubic-bezier(0.24, 1.34, 0.38, 1)`；`:active` 时 `scale: 0.96`（150ms），松开回弹带轻微过冲。
- 点击：眼高临时乘 `0.31` 眯眼 260ms；随机换一句（不与上一句相同）英文台词，例如 `Hey you.` `Oh, hello!` `Quit it.` `Still here.` `One more?` `I see you.` `Ha, gotcha.`，每 55ms 打出一个字。
- 气泡 `transform-origin: 0 0`，出现 `opacity 0→1 160ms ease` + `scale 0.85→1 220ms cubic-bezier(0.24, 1.34, 0.38, 1)`；打完字 1.6s 后按同样参数收回。`aria-live="polite"`。

## 可访问性与降级
- `:focus-visible`：`2px` 主色描边、`outline-offset: 2px`；Enter/Space 等同点击。
- `prefers-reduced-motion: reduce`：眼睛直接到位不追随动画，不眯眼，按压不缩放，气泡只淡入淡出、整句一次出现。

## 截图参数
- `?say`：眼睛定格在 `yaw = 0.2、pitch = −0.17`（看向右下），蓝色气泡显示 `Oh, hello!`、光标隐藏。
