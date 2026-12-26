# 声波律动滑块（Wave Range Slider）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN / 外链图片），改写自 beUI Wave Range Slider（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `display=swap`，禁止 `* Variable` 及白名单外字体）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 页面含 `.sr-only` 预热节点（覆盖 `400`、`500` 字重）并在 `<head>` 内联脚本调用 `document.fonts.load('400 14px "Inter"')` 与 `document.fonts.load('500 14px "Inter"')`，确保两个字重均真实 `loaded`。
- 右侧数值元素开启 `font-variant-numeric: tabular-nums;` 时须在规则体内注明 `/* tnum-checked: bare integer without comma or colon */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` 自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。所有类名统一使用 `.wvs-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--primary: #171717`，`--muted-fg: #6b6b6b`
- `--bar-unfilled: rgba(23, 23, 23, 0.45)`（保证 `>= 3:1` 非文本对比度）
- `--focus-ring-soft: rgba(23, 23, 23, 0.3)`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--primary: #f2f2f2`，`--muted-fg: #949494`
- `--bar-unfilled: rgba(242, 242, 242, 0.45)`（保证 `>= 4:1` 非文本对比度）
- `--focus-ring-soft: rgba(242, 242, 242, 0.3)`

## 3. 页面布局与精确几何

- **居中舞台 `.wvs-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`<= 479px`：`padding: 24px 16px;`）。
- **主容器 `.wvs-shell`**：`width: 100%; max-width: 520px; min-width: 0; display: flex; flex-direction: column; gap: 14px;`
- **顶部标签行 `.wvs-header`**：`display: flex; align-items: center; justify-content: space-between; font-size: 18px; line-height: 24px;`
  - 左侧标题 `.wvs-label`：文案 `Gain`（`color: var(--muted-fg); font-weight: 400;`）
  - 右侧数值 `.wvs-value`：当前整数值，默认 `45`（`color: var(--fg); font-weight: 500; font-variant-numeric: tabular-nums; /* tnum-checked: bare integer without comma or colon */`）
- **声波轨道 `.wvs-track`**：`position: relative; display: flex; align-items: center; justify-content: space-between; gap: 6px; height: 152px; width: 100%; touch-action: none; user-select: none; cursor: grab;`（`≤479px` 为 `gap: 4px; height: 112px;`；拖拽态 `data-dragging="true"` 切为 `cursor: grabbing;`）。
- **32 根声波柱 `.wvs-bar`**（索引 `i = 0..31`）：
  - `height: 124px; flex: 1 1 0%; min-width: 2px; border-radius: 9999px; transform-origin: center center; transition: background-color 140ms cubic-bezier(0.16, 1, 0.3, 1); will-change: transform;`（`≤479px` 为 `height: 88px;`）
  - 已填充（`i <= Math.round(head)`）：`background-color: var(--primary);`
  - 未填充（`i > Math.round(head)`）：`background-color: var(--bar-unfilled);`
- **全轨道滑块按钮 `.wvs-handle`**：
  - `<button type="button" role="slider" aria-label="Gain" aria-valuemin="0" aria-valuemax="100" aria-valuenow="45" class="wvs-handle"></button>`
  - `position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; border: 0; border-radius: 16px; background: transparent; outline: none; cursor: inherit; touch-action: none;`
  - `:focus-visible { box-shadow: 0 0 0 4px var(--focus-ring-soft); }`

## 4. 高斯波峰数学、弹簧物理与交互

1. **高斯波峰公式**：
   - `BARS = 32`，`SPREAD = 2.6`，`MIN = 0`，`MAX = 100`，`STEP = 1`，默认 `value = 45`。
   - `percent = ((value - MIN) / (MAX - MIN)) * 100`，`head = (percent / 100) * (BARS - 1)`（`value = 45` 时 `head = 13.95`，`Math.round(head) = 14`，共 `0..14` 计 15 根深色填充柱与 `15..31` 计 17 根浅灰未填充柱）。
   - 对每根柱 `i`：
     - `distance = Math.abs(i - head)`
     - `crest = Math.exp(-(distance * distance) / (2 * SPREAD * SPREAD))`
     - 目标缩放：`targetScaleY = 0.22 + crest * (dragging ? 0.78 : 0.60)`（静止波峰 `0.82`，拖拽波峰 `1.00`，尾段基线 `0.22`），以 `transform: scaleY(...)` 渲染。
     - 行波错峰延迟：`delayMs = Math.min(distance * 12, 120)`。
2. **逐柱物理弹簧 `SPRING_BAR` (`k=420, d=20, m=0.5`)**：
   - 4 子步积分，每帧钳制 `dt <= 0.032s`；每根柱等待其 `delayMs` 后追踪新 `targetScaleY`；全部 32 根柱无待触发延迟且 `|pos - target| < 0.0005 && |vel| < 0.0005` 时立即停止 `rAF`（静止 500ms 内严格 `0` 空转 `rAF`）。
   - `?static=1` 或 `prefers-reduced-motion: reduce` 下首帧直接写入目标 `scaleY`，不启动 `rAF`；减少动态下所有柱统一 `scaleY(0.4)` 且取消颜色过渡。
3. **指针与键盘控制**：
   - 轨道任意处 `pointerdown` 开启拖拽、尝试 `setPointerCapture`、聚焦滑块并按 `(clientX - rect.left) / rect.width` 映射步进值；`pointermove` 实时跟手；`pointerup`/`pointercancel`/`lostpointercapture` 结束拖拽，波峰从 `1.00` 弹回 `0.82`。
   - 键盘：`ArrowRight`/`ArrowUp` (`+1`)、`ArrowLeft`/`ArrowDown` (`-1`)、`PageUp` (`+10`)、`PageDown` (`-10`)、`Home` (`0`)、`End` (`100`)。
4. **程序化 Web Audio 金属刻度声**：
   - 仅在用户主动改变步进值且距上次发声 `>= 35ms` 时触发（首屏加载与 `?static=1`/`?muted=1` 静音），音高按 `pitch = 0.85 + 0.35 * ((value - MIN) / (MAX - MIN))` 升高，合成 20ms 干声点击（5000×pitch Hz 带通噪声脉冲 + 3400×pitch Hz 金属短正弦衰减）。

## 5. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`（首帧静止，0 空转 `rAF`）、`?value=<0..100>`（默认 `45`）、`?dragging=1`（定格拖拽峰值 `1.00`）、`?muted=1`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1`，浅色模式。
