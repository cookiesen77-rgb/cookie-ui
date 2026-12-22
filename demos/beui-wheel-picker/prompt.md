# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：beUI `Wheel Picker`（MIT License，Copyright (c) 2026 Saurabh Chauhan）的三列联动 3D 圆柱惯性滚轮选择器：双层同透视零视差高亮窗、真实动量投掷与越界橡皮筋回弹、闰年天数动态钳位及 Web Audio 合成棘轮声。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外零外部 CDN、零图片或音频外链、零构建），实现一个居中展示的 **三列 3D 圆柱日期滚轮选择器（Wheel Picker）**。文件顶部保留 MIT 改写注释（署名 Copyright (c) 2026 Saurabh Chauhan）。

## 字体加载与门禁
- 通过 Google Fonts 显式加载标准 `Inter`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap`
- 字体栈统一 `'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif`（禁止声明带 `Variable` 后缀的字体名）。
- **等宽数字注释**：日期读数 `.date-value` 开启 `font-variant-numeric: tabular-nums` 且内容含 `14, 2004`，必须在该 CSS 规则体内注明 `/* tnum-checked: Inter 逗号不随 tabular-nums 撑宽 */`。

## 色彩与主题 Token（浅 / 深双主题）
跟随 `@media (prefers-color-scheme: dark)`，同时支持 URL 参数 `?theme=light` / `?theme=dark` 写入 `html[data-theme]` 强制切换：
- **浅色**：
  - `--bg: oklch(99% 0 0)`、`--fg: oklch(15% 0 0)`、`--card: oklch(97% 0 0)`、`--muted-fg: oklch(50% 0 0)`
  - `--border: oklch(15% 0 0 / 0.08)`、`--border-strong: oklch(15% 0 0 / 0.14)`
  - `--primary: #171717`、`--primary-fg: #fafafa`
  - `--band-bg: oklch(15% 0 0 / 0.045)`、`--switch-off: oklch(50% 0 0 / 0.55)`、`--shell-shadow: 0 1px 2px rgb(0 0 0 / 0.04)`
- **深色**：
  - `--bg: #151515`、`--fg: oklch(96% 0 0)`、`--card: #1c1c1c`、`--muted-fg: oklch(62% 0 0)`
  - `--border: rgb(255 255 255 / 0.07)`、`--border-strong: rgb(255 255 255 / 0.14)`
  - `--primary: #f5f5f5`、`--primary-fg: #151515`
  - `--band-bg: rgb(255 255 255 / 0.06)`、`--switch-off: rgb(255 255 255 / 0.28)`、`--shell-shadow: 0 2px 8px rgb(0 0 0 / 0.28)`

## 整体排版与尺寸
- 页面：`min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: 20px; background: var(--bg); color: var(--fg);`。
- 居中纵向栈（`display: flex; flex-direction: column; align-items: center; gap: 16px;`），自上而下 3 块：
  1. **实时日期读数**：`font-size: 14px; line-height: 20px; color: var(--muted-fg);`，文案 `Date ` 后接 `<span class="date-value">June 14, 2004</span>`（`font-weight: 500; color: var(--fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter 逗号不随 tabular-nums 撑宽 */`）。
  2. **三列滚轮外壳**：`display: flex; align-items: stretch; gap: 4px; border-radius: 24px; border: 1px solid var(--border-strong); background: var(--bg); padding: 8px; box-shadow: var(--shell-shadow);`：
     - 第 1 列 `Month`（`width: 128px; aria-label="Month"`）：`January`–`December`，默认 `"June"`。
     - 第 2 列 `Day`（`width: 56px; aria-label="Day"`）：`"1"`–当月总天数，默认 `"14"`。
     - 第 3 列 `Year`（`width: 80px; aria-label="Year"`）：`"1980"`–`"2039"`（60 项），默认 `"2004"`。
     - **闰年与大小月动态钳位**：切换月份或年份时按 `new Date(year, monthIndex + 1, 0).getDate()` 重建 `Day` 列选项，若当前日大于该月最大天数（如 `January 31, 2024 → February` 或 `February 29, 2024 → 2023`），自动钳位并平滑落回末日（`29` 或 `28`）。
  3. **底部 `Tick sound` 开关**：整体 `transform: scale(0.85); transform-origin: center;`，横向 `gap: 12px`：
     - `<button role="switch" aria-checked="false">` 轨道 `48×28` 全圆角、`padding: 4px`，关态 `var(--switch-off)`、开态 `var(--primary)`；内含 `20×20` 圆形滑块（`background: var(--bg); box-shadow: 0 2px 6px rgb(0 0 0 / 0.2)`），开启时 `translateX(20px)`（`220ms cubic-bezier(0.16, 1, 0.3, 1)`），按下时轻微挤压 `scale(0.92)`。
     - 右侧 `<label>` 文本 `Tick sound`（`14px; color: var(--fg)`）。

## 3D 圆柱几何与双层零视差居中高亮槽（精确数学）
每列参数固定：`visibleCount = 7`、`itemHeight = 42`：
- `rowsEachSide = 3`、`hideBeyond = 4`、`itemAngle = 90 / 4 = 22.5`（度）
- 圆柱半径：`radius = 42 / Math.tan(22.5 * Math.PI / 180) ≈ 101.397px`
- 容器高度：`height = Math.round(2 * radius * Math.sin(3 * 22.5 * Math.PI / 180) + 42) = 229px`
- 列容器 `.wheel-col`（`role="spinbutton" tabindex="0"`，同步 `aria-valuemin`/`aria-valuemax`/`aria-valuenow`/`aria-valuetext`）：
  - `position: relative; height: 229px; overflow: hidden; border-radius: 16px; perspective: 1000px; touch-action: none; user-select: none; cursor: grab;`（拖拽中切 `cursor: grabbing`）。
  - 上下边缘渐隐遮罩：`mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);`。
  - `:focus-visible`：`box-shadow: inset 0 0 0 2px var(--border-strong);`。
- **外层弱化圆柱滚筒**：套一层中间 `42px`（`calc(50% - 21px)` 到 `calc(50% + 21px)`）镂空遮罩的容器，内部 `<ul class="wheel-drum">` 位于 `top: 50%; height: 0; transform-style: preserve-3d; backface-visibility: hidden;`；每帧更新 `transform: translateZ(-101.397px) rotateX(${22.5 * scroll}deg)`，每项 `<li>`（`height: 42px; top: -21px; font-size: 16px; font-weight: 500; color: var(--muted-fg)`）固定于 `rotateX(${-22.5 * i}deg) translateZ(101.397px)`，并在 `Math.abs(i - scroll) > 4` 时仅在变化时切 `visibility: hidden` 进行地平线裁剪。
- **中间高亮槽（`z-index: 2`）**：`height: 42px; top: 50%; transform: translateY(-50%); border-radius: 8px; background: var(--band-bg); overflow: hidden; perspective: 1000px;`，内部放置**第二套几何与变换完全同步的 3D `<ul>`**，文字色为清晰 `var(--fg)`；行跨过高亮槽边界时无视差、无重影。

## 物理手感、输入方式与 Web Audio 棘轮合成音
- **物理常量**：`DECELERATION = 0.00042`（行/ms²）、`MAX_VELOCITY = 0.18`（行/ms）、`VELOCITY_WINDOW = 90`（ms）、`WHEEL_SENS = 0.012`（行/px）、`WHEEL_SETTLE = 110`（ms）、回弹曲线 `easeOutBack(p) = 1 + 2.35*(p-1)^3 + 1.35*(p-1)^2`（`BACK = 1.35`）、边界回弹 `easeOutCubic(p) = 1 - (1-p)^3`。
- **拖拽与触摸**：鼠标/笔走 `PointerEvent` + `setPointerCapture`（取消时安全释放），触摸绑定非被动 `touchstart/touchmove/touchend` 阻止页面跟随滚动；拖动渲染合并到每帧 1 次 `requestAnimationFrame`，记录最近 8 个 `(y, now)` 点在 `90ms` 窗口求释放速度；拖过首尾端按 `× 0.3` 橡皮筋阻尼并在松手后 `260ms easeOutCubic` 回弹；松手按 `coast = (v*v / (2*DECELERATION)) * Math.sign(v)` 预测目标整数行，时长 `clamp(Math.sqrt(Math.abs(to - from)) * 300 + 240, 280, 1700)` 用 `easeOutBack` 吸附。轻点（位移 `< 4px`）按相对中心偏移步进对应行。
- **滚轮与键盘**：非被动 `wheel` 监听实时驱动 `scroll`（`deltaMode === 1 ? deltaY * 16 : deltaY`），静默 `110ms` 后 `240ms easeOutBack` 吸附；聚焦后支持 `ArrowUp`/`ArrowDown`（±1）、`PageUp`/`PageDown`（±5）、`Home`/`End`，均以 `300ms easeOutBack` 步进。
- **Web Audio 机械棘轮声**：开启 `Tick sound` 后首次交互惰性创建 `AudioContext`，合成 `16ms` 单声道 `AudioBuffer`：叠加 3 阶非谐波阻尼正弦（`980Hz τ=3.8ms gain=0.5`、`1820Hz τ=2.4ms gain=0.3`、`3160Hz τ=1.15ms gain=0.12`）与一阶差分白噪瞬态（`τ=0.38ms gain=0.035`），峰值归一至 `0.9` 后经 `0.055` 主增益播放，跨每行整数刻度触发并截断前一声尾保持干脆。

## 减少动态降级与 URL 参数
- `@media (prefers-reduced-motion: reduce)` 下不渲染 3D 圆柱，改为同尺寸 `229px` 高、`padding: 93.5px 0`、居中 `42px` 高亮底条的 `scroll-snap-type: y mandatory` 纵向按钮列表（选中项 `aria-pressed="true"` 显示 `var(--fg)`），键盘与点击即时切换。
- 支持 URL 参数：`?theme=light|dark`、`?date=YYYY-MM-DD`（如 `?date=2024-02-29`）、`?sound=1`。
