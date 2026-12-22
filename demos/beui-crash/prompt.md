# 纸飞机倍率曲线模拟器（Paper Plane Exponential Multiplier Curve）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Motion CDN，零外链图片与图标包），改写自 beUI Crash（MIT License，Copyright (c) 2026 Saurabh Chauhan，原项目地址 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留简洁 MIT 改写注释，全部文案中性化为积分/倍率娱乐演示（不出现真钱赌博引导或货币符号）。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，以及 `display=swap`）：
- `Inter`：`wght@400;500;600`（禁用 `* Variable` 与任何未加载字体名）
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有非等宽规则中使用 `font-variant-numeric: tabular-nums` 时，均在规则体内保留 `/* tnum-checked: Inter tabular-nums verified clean */`。

## 2. 颜色令牌与双主题

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，并以 `:root[data-theme="dark"]` / `:root[data-theme="light"]` 显式覆盖；`<head>` 内联脚本仅解析 `?theme=light|dark`（不读取其他主题查询参数），同时监听 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。全部样式类名统一使用 `.cr-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--card: #ffffff`，`--fg: #0b0b0b`
- `--muted: #f2f2f2`，`--muted-stage: rgba(242, 242, 242, 0.55)`，`--muted-fg: #636363`
- `--primary: #171717`，`--primary-fg: #fafafa`，`--primary-text: #111111`
- `--border: rgba(11, 11, 11, 0.09)`，`--border-strong: rgba(11, 11, 11, 0.16)`
- `--grid-line: rgba(11, 11, 11, 0.07)`，`--speed-dot: rgba(11, 11, 11, 0.15)`，`--speed-streak: rgba(11, 11, 11, 0.10)`
- `--pill-cool-bg: rgba(11, 11, 11, 0.06)`，`--pill-cool-fg: #636363`
- `--warm-text: #047857`，`--warm-pill-bg: rgba(16, 185, 129, 0.14)`
- `--hot-text: #b45309`，`--hot-pill-bg: rgba(245, 158, 11, 0.16)`
- `--loss: #f43f5e`，`--loss-text: #be123c`，`--loss-tint: rgba(244, 63, 94, 0.10)`，`--win-tint: rgba(23, 23, 23, 0.08)`
- `--scrim: rgba(252, 252, 252, 0.62)`，`--tooltip-bg: #171717`，`--tooltip-fg: #fafafa`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--card: #1c1c1c`，`--fg: #f2f2f2`
- `--muted: #242424`，`--muted-stage: rgba(38, 38, 38, 0.55)`，`--muted-fg: #909090`
- `--primary: #f5f5f5`，`--primary-fg: #151515`，`--primary-text: #fafafa`
- `--border: rgba(255, 255, 255, 0.10)`，`--border-strong: rgba(255, 255, 255, 0.18)`
- `--grid-line: rgba(255, 255, 255, 0.07)`，`--speed-dot: rgba(255, 255, 255, 0.16)`，`--speed-streak: rgba(255, 255, 255, 0.11)`
- `--pill-cool-bg: rgba(255, 255, 255, 0.07)`，`--pill-cool-fg: #9a9a9a`
- `--warm-text: #34d399`，`--warm-pill-bg: rgba(16, 185, 129, 0.16)`
- `--hot-text: #fbbf24`，`--hot-pill-bg: rgba(245, 158, 11, 0.16)`
- `--loss: #f43f5e`，`--loss-text: #fb7185`，`--loss-tint: rgba(244, 63, 94, 0.14)`，`--win-tint: rgba(245, 245, 245, 0.10)`
- `--scrim: rgba(21, 21, 21, 0.62)`，`--tooltip-bg: #f5f5f5`，`--tooltip-fg: #151515`，`--focus-ring: #f5f5f5`

## 3. 页面布局与精确几何

- **居中舞台 `.cr-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px 16px; background: var(--bg); color: var(--fg); font-family: var(--font-sans);`
- **主容器 `.cr-shell`**：`width: 100%; max-width: 448px; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 12px;`
- **顶部最高纪录 `.cr-best`**：`margin: 0; font-size: 14px; line-height: 20px; color: var(--muted-fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified clean */`，内容 `Best lock <span class="cr-best-val">0.00×</span>`（数值 `font-weight: 500; color: var(--fg);`）。
- **主卡片 `.cr-card`**：同心圆角布局，`width: 100%; display: flex; flex-direction: column; gap: 12px; padding: 12px; border-radius: 24px; border: 1px solid var(--border); background: var(--card);`（外圆角 `24px` = 内舞台圆角 `12px` + 内边距 `12px`）。
- **顶栏 `.cr-header`**（`height: 32px; display: flex; align-items: center; gap: 8px; padding-left: 4px;`）：
  - 左侧历史图标（`14×14` 内联 SVG，`viewBox="0 0 24 24"`, `stroke-width="2"`, `color: var(--muted-fg)`）：`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>`。
  - 历史记录胶囊条 `.cr-history`（`flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; overflow: hidden; mask-image: linear-gradient(to right, black 85%, transparent);`）：无记录时显示 `12px` 弱化文案 `Recent rounds show here`；有记录时最多展示 12 枚倒序圆角胶囊（`padding: 2px 8px; border-radius: 9999px; font-size: 12px; line-height: 16px; font-weight: 500; tabular-nums`），按热度着色（`< 2×` cool、`2×–<10×` warm 绿、`>= 10×` hot 琥珀）。
  - 右侧音效开关钮 `.cr-sound-btn`（`32×32px` 圆形透明按钮，悬停底色 `--muted`，默认关闭态 `color: var(--muted-fg)`、开启态 `color: var(--fg)`，配 `16×16` 静音/扬声器内联 SVG 与上方纯 CSS Tooltip `Sound`）。
- **10:7 飞行曲线舞台 `.cr-plot`**：
  - `position: relative; width: 100%; aspect-ratio: 10 / 7; overflow: hidden; border-radius: 12px; background: var(--muted-stage);`
  - **SVG 坐标系**：`viewBox="0 0 400 280"`，`width: 100%; height: 100%; display: block;`。常量：`W = 400`, `H = 280`, `PAD = { left: 18, right: 40, top: 20, bottom: 24 }`, `X_MIN = 8`, `Y_MIN = 2.2`, `HEAD_X = 0.82`, `HEAD_Y = 0.72`。
  - 指数增长与连续扩张坐标轴：
    - `GROWTH = 0.12`，`growth(t) = Math.exp(0.12 * t)`，`timeAt(m) = Math.log(m) / 0.12`，`floor2(v) = Math.floor(v * 100 + 1e-9) / 100`。
    - `xMax = Math.max(8, t / 0.82)`，`yMax = Math.max(2.2, 1 + (m - 1) / 0.72)`（让机头平滑停留在约 82% 横向、72% 纵向，避免坐标轴跳变）。
    - `x(s) = 18 + (s / xMax) * 342`，`y(v) = 256 - ((v - 1) / (yMax - 1)) * 236`。
    - **曲线、面积填充与纸飞机配色（关键）**：正常飞行态下，指数曲线描边、竖直渐变填充、纸飞机与 `• IN FLIGHT` 圆点**固定使用 `var(--primary)`**（浅色 `#171717`、深色 `#f5f5f5`），**不要**随热度染成绿色或琥珀色；仅当未锁定坠毁（`lost`）时切为 `var(--loss)`，锁定后仍在飞行时纸飞机切为 `var(--muted-fg)`。热度色（`--warm-text` / `--hot-text`）只用于左上角大倍率数字与历史胶囊。
    - 曲线由 `0` 到 `flown` 等距采样 `48` 段 polyline，线宽 `3`（`stroke-linecap="round"`, `stroke-linejoin="round"`），下方竖直渐变面积填充（`stop-opacity` 由 `0.22` 渐至 `0`）。
    - 水平网格与右侧 Y 刻度：取 `yStep = niceAtLeast((yMax - 1) / 4)`（`1/2/5×10^k` 步长），刻度数组从 `[1]` 起加入满足 `k * yStep <= yMax + 1e-9` 且 `k * yStep - 1 >= yStep * 0.5` 的整数倍 `k * yStep`（例如 `yMax ≈ 5.33` 时 `yStep = 2`，得到 `[1, 2, 4]`）。非基线网格与 `Auto` 目标虚线均复用左侧渐隐 SVG `<mask>`，**必须显式声明 `maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="280"`**（避免默认 `objectBoundingBox` 裁掉零高度水平 `<line>`），内部 `<rect width="400" height="280">` 填充水平线性渐变（`x: 0.2 → 0.6` 由 `opacity: 0` 渐至 `opacity: 1`）。Y 标签右对齐于 `x = 398`、`dy="0.32em"`、字号 `10px`（窄容器经 ResizeObserver 按 `max(10, 10 * 400 / width)` 补偿）。X 刻度取 `niceAtLeast(xMax / 4)` 倍数显示 `{s}s` 于 `y = 272` 居中对齐。
    - **速度场背景**（仅飞行且非快进态可见，循环取模函数 `wrap(v, span) = ((v % span) + span) % span`）：22 颗远景微点（`dot.x = (i * 97.3) % 400`, `dot.y = 20 + ((i * 53.7) % 236)`, `cx = wrap(dot.x - far, 400)`, `r = 1`, `fill: var(--speed-dot)`）+ 9 条近景速度短线（`streak.x = (i * 151.9) % 400`, `streak.y = 28 + ((i * 71.3) % 220)`, `x1 = wrap(streak.x - near, 400)`, `x2 = x1 + streakLength`, `stroke: var(--speed-streak)`, `stroke-width: 1.5`, `stroke-linecap: round`），其中 `travel = 30 * t + 9 * min(t, 20)^2 + 360 * max(0, t - 20)`、`near = travel`、`far = travel * 0.35`、`streakLength = 4 + min(14, (30 + 18 * min(t, 20)) * 0.035)`。
    - **自动目标虚线**：设置 `auto` 且尚未锁定/坠毁时，若 `target <= yMax` 在 `y(target)` 画虚线（`x1="18" x2="360"`, `stroke="var(--primary)"`, `stroke-dasharray="5 4"`, `stroke-width="1.5"`, `opacity="0.75"`, 挂载 `mask="url(#...)"` 且蒙版为 `maskUnits="userSpaceOnUse"`），右端上方（`x = 356, y = y(target) - 6`）标注 `Auto {formatShort(target)}`（`font-weight: 500`, `fill: var(--primary-text)`）；若 `target > yMax` 则在顶部 `y = 24` 显示 `Auto {formatShort(target)} ↑`。
    - **折纸飞机**：定位于 `(x(t), y(m))`，机头向右约 26 SVG 单位，随曲线屏幕斜率抬头（`slope = atan2(-(236/(yMax-1)) * 0.12 * m, 342 / xMax)`，`takeOff = min(1, t / 0.6)`，`bob = sin(t * 6) * 3`，`bank = max(-70, slope * 180 / PI) * takeOff + bob`），再 `translate(0, -3)`：
      - 腹翼：`<path d="M13,0L-4,-1L-8,6Z" fill="currentColor" opacity="0.55" />`
      - 主翼：`<path d="M13,0L-11,-9L-4,-1Z" fill="currentColor" />`
      - 折痕：`<path d="M13,0L-4,-1" stroke="var(--card)" stroke-opacity="0.4" stroke-width="0.75" />`
    - **锁定后继续飞行的虚线与降落伞**：中途锁定后，原实线停在锁定点并画 `r=4.5` 空心圆点，后续飞行为灰虚线（`stroke-dasharray="4 5"`），同时释放一顶摇摆下坠的 SVG 降落伞（`2.2s` 淡出）。
    - **坠毁特效**：机头处扩散冲击波圆环（`r: 5 → 28`, `450ms`）与 7 枚三角碎纸片，纸飞机翻滚下坠（`600ms EASE_IN`）并在终点留下圆底 `×` 标记。
  - **左上角读数浮层 `.cr-readout`**（`position: absolute; top: 16px; left: 16px; pointer-events: none; z-index: 2;`）：
    - 眉标（`height: 16px; display: flex; align-items: center; gap: 6px; font-size: 11px; line-height: 16px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted-fg);`）：左侧图标槽固定 `width: 14px; height: 14px; display: inline-grid; place-items: center;`（空闲隐藏），内部放 `6×6` 实心圆点（`background: var(--primary)`，`In flight`）或 `14px` 勾（`Locked in`，`--primary-text`）或 `14px` 叉（`Crashed`，`--loss-text`）。
    - 主倍率数字（`margin: 4px 0 0; font-size: 36px; line-height: 40px; font-weight: 600; letter-spacing: -0.025em; tabular-nums`，窄屏 `< 320px` 容器降为 `30px`）：按热度变色（`< 2×` `--fg`，`2×–<10×` `--warm-text`，`>= 10×` `--hot-text`），每过里程碑（`2, 3, 4, 5, 10, 20, 50…`）轻弹放大 `1.08 → 1`；坠毁未锁切 `--loss-text` 并水平轻抖一次。
    - 状态行（`height: 24px; margin-top: 8px; display: flex; align-items: center;`）：常规态显示 `12px` `--muted-fg` 提示（`Start a round` / `Lock in before it crashes` / `Auto lock at {m}` / 结语）；锁定且仍在飞行时切换为实心 `--primary` 圆角徽章 `✓ Locked {m}`。
  - **回合结果票根 `.cr-ticket-wrap`**：坠毁 `700ms` 后（减少动态 `150ms`）在半透明模糊遮罩上弹出最大宽 `272px` 的撕口票根卡片（左右 `y = 104px` 处切 `9px` 圆形缺口，外包裹 `drop-shadow`），上部 `104px` 淡彩底展示结果与 `30px` 倍率（未锁加删除线），虚线分隔下方左列 3 项指标（`Crashed at`、`Flight`、`Odds beaten` 或 `Auto target`）+ 右侧 `88×48` SVG 迷你轨迹回放。点击遮罩或按 `Escape` 收起并把焦点还给主按钮。
- **底部控制栏 `.cr-controls`**（`display: flex; align-items: center; gap: 8px;`）：
  - 左侧自定义 Auto 下拉菜单（`width: 128px; height: 40px; border-radius: 9999px; border: 1px solid var(--border); background: var(--bg); padding: 0 12px; display: flex; align-items: center; justify-content: space-between; gap: 6px;`）：左侧基线对齐组合 `Auto`（`12px`, `color: var(--muted-fg)`）+ `gap: 6px` + 当前值（`14px`, `font-weight: 500`, `color: var(--fg)`），右侧 `14×14` 向下箭头 SVG；菜单选项 `Off, 1.5×, 2×, 3×, 5×, 10×, 25×, 100×`，飞行中设 `aria-disabled="true"`（`opacity: 0.5; cursor: not-allowed;`）。
  - 右侧主操作胶囊钮 `.cr-action-btn`（`flex: 1; position: relative; height: 40px; overflow: hidden; border: 0; border-radius: 9999px; background: var(--primary); color: var(--primary-fg); font-size: 14px; font-weight: 500; tabular-nums;`）：按压缩至 `0.96`，设 `400ms` 防误连击保护；文案依次为 `Start` → `Lock in {m}` → `Skip to crash` → `Play again`。开启 Auto 目标且飞行未锁时，按钮底缘铺一条 `3px` 高的对数进度条（`background: var(--primary-fg); opacity: 0.45; transform-origin: left; scaleX = min(1, log(growth(t)) / log(target))`）。

## 4. Web Audio 合成音效、键盘与静止性能

- 惰性创建 `AudioContext`（总增益 `0.12`）：里程碑触发 G5 五声音阶爬升清脆钟音，锁定触发 C 大调上行琶音（`C5 E5 G5 C6`），坠毁触发低通扫频噪声（`1600Hz → 180Hz`）+ 正弦低频冲击（`110Hz → 42Hz`）。
- 完整键盘交互（下拉框支持 `ArrowUp`/`ArrowDown`/`Enter`/`Escape`、主按钮拦截长按 `Enter` 重复、`Escape` 关闭票根）、`:focus-visible` `2px` 焦点环、`aria-live="polite"` 状态播报、`prefers-reduced-motion: reduce` 去除抖动/碎纸/翻滚/速度线且快进立即落定。
- **静止零空转**：仅在 `phase === "running"` 时运行 `requestAnimationFrame`，空闲、坠毁或 `?static=1` 时彻底停止 `rAF`。

## 5. 确定性 URL 参数与封面校验态

- 支持 `?theme=light|dark`、`?demo=1`、`?demo=cashed`、`?demo=crashed`、`?static=1`。
- **`?demo=1&static=1` 确定性示范态（封面状态）**：
  - 顶部显示 `Best lock 4.18×`；
  - 历史胶囊依次为 `4.18×`（warm）、`1.32×`（cool）、`12.60×`（hot）、`2.45×`（warm）、`1.84×`（cool），音效关闭；
  - 阶段处于飞行中并定格在 `t = 11.8s`（倍率 `4.12×`，warm 翠绿色），`auto = 5`（舞台顶部清晰呈现 `Auto 5×` 虚线与标签，Y 刻度为 `1×`、`2×`、`4×`，X 刻度为 `5s`、`10s`，纸飞机沿曲线爬升且速度场微点/短线定格于 `t = 11.8s`）；
  - 左上读数依次为：`• IN FLIGHT`、`4.12×`、`Auto lock at 5.00×`；
  - 底部左侧下拉显示 `Auto 5×`，主按钮显示 `Lock in 4.12×`，底缘进度条填充 `ln(4.1206)/ln(5) ≈ 88.0%`；
  - 静止态零 `rAF` 空转，点击主按钮仍可进入实时互动。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?demo=1&static=1`，浅色模式。
