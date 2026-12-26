# 弹簧形变语音录条（Voice Note）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Voice Note（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/voice-note`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。**严禁调用 `navigator.mediaDevices` / 真实麦克风 API**，录音音量全部由确定性有机语音曲线模拟。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 `Inter` 400/500 与 `JetBrains Mono` 400/500）并调用 `document.fonts.load` 预热。
- 凡出现 `font-variant-numeric: tabular-nums` 的 CSS 规则块内必须附注 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 对 `:root:not([data-theme="light"])`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（不读 `?scheme=`）与 `?static=1`，并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.vnt-` 前缀，并含 `[hidden] { display: none !important; }`。

- **浅色**：`--bg: #fcfcfc`，`--surface: #ffffff`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`，`--border: #e2e2e4`，`--border-soft: rgba(23, 23, 23, 0.08)`，`--hover-tint: rgba(23, 23, 23, 0.06)`，`--primary: #171717`，`--primary-hover: #2e2e2e`，`--primary-fg: #fafafa`，`--wave-bar: rgba(23, 23, 23, 0.72)`，`--rose: #e11d48`，`--emerald: #059669`，`--emerald-text: #047857`，`--emerald-soft: rgba(5, 150, 105, 0.09)`，`--emerald-border: rgba(5, 150, 105, 0.24)`，`--tooltip-bg: #171717`，`--tooltip-fg: #fafafa`，`--focus-solid: #171717`
- **深色**：`--bg: #151515`，`--surface: #191919`，`--fg: #f2f2f2`，`--muted: #222222`，`--muted-fg: #949494`，`--border: #2e2e30`，`--border-soft: rgba(255, 255, 255, 0.09)`，`--hover-tint: rgba(255, 255, 255, 0.08)`，`--primary: #f5f5f5`，`--primary-hover: #dfdfdf`，`--primary-fg: #151515`，`--wave-bar: rgba(242, 242, 242, 0.72)`，`--rose: #fb7185`，`--emerald: #34d399`，`--emerald-text: #34d399`，`--emerald-soft: rgba(52, 211, 153, 0.12)`，`--emerald-border: rgba(52, 211, 153, 0.26)`，`--tooltip-bg: #f5f5f5`，`--tooltip-fg: #151515`，`--focus-solid: #f2f2f2`

## 3. 精确页面布局与几何

- **居中舞台 `.vnt-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **包裹列 `.vnt-wrap`**：`width: 100%; max-width: 520px; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 18px;`
- **控件容器 `.vnt-root`**：`position: relative; display: flex; height: 60px; width: 100%; justify-content: center;`（`data-state="idle|recording|sent"`、`data-bar-shown="true|false"`）。
- **空闲 / 已发送圆钮 `.vnt-mic`**：`width: 60px; height: 60px; border-radius: 9999px; border: 1px solid var(--border); background: var(--surface); color: var(--muted-fg);`（`sent` 态切 `--emerald`，hover 切 `--fg`，`:active` 缩至 `scale(0.95)`）。内部双层 `.vnt-icon-slot` 在 `Mic` 与 `Check` 间做 `scale(0.65→1)` + `opacity` 交叉过渡；`barShown` 为 `true` 时瞬时 `opacity: 0` 让位于形变条。
- **双层 `clip-path` 形变胶囊（核心技法）**：
  - 外框 `.vnt-frame`：`position: absolute; top: 0; bottom: 0; left: -16px; right: -16px; padding: 1px; border-radius: 30px; background: var(--border); clip-path: inset(0 <inset>px round 30px);`（左右各预留 `OVERSHOOT = 16px` 过冲缓冲）。
  - 内面 `.vnt-surface`：`position: relative; width: 100%; height: 100%; border-radius: 29px; background: var(--surface); clip-path: inset(0 <inset>px round 29px);`（与外框共享同一 `<inset>`，因外框 `padding: 1px`，两侧圆帽随形变全程自带精确 1px 描边环）。
  - 闭合位置 `closed = Math.max(0, rootWidth / 2 + 16 - 30)`（520px 宽时为 `246px`，恰落成居中 60×60 圆钮）；展开静止位置 `inset = 16px`（可见宽 520px）。
  - 居中折回图标 `.vnt-fold-icon`：`position: absolute; inset: 0; display: grid; place-items: center;`，收拢时延迟 `60ms` 经 `160ms EASE_OUT` 淡入（丢弃显 `Mic`，发送显 `--emerald` `Check`），落位后与 `.vnt-mic` 无缝互换。
- **录音控制行 `.vnt-controls`**：`display: flex; width: 100%; height: 100%; align-items: center; gap: 12px; padding: 0 23px;`（`16px` 外框留白 + `7px` 内边距，令两端 `44×44` 圆形按钮与 `29px` 内圆角同心对齐）。展开时延迟 `80ms` 经 `200ms EASE_OUT` 淡入，收起时 `100ms EASE_OUT` 淡出。
  1. **丢弃钮 `.vnt-discard`**：`44×44` 圆形透明钮，`--muted-fg`，hover 显 `--hover-tint` 底与 `--rose` 图标（`22×22` Trash2 SVG）。
  2. **等宽计时器 `.vnt-timer`**：`display: inline-flex; flex-shrink: 0; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 16px; line-height: 20px; font-variant-numeric: tabular-nums; /* tnum-checked: Inter spacing verified */`，内含 `8×8` `--rose` 圆点 `.vnt-dot`（实时录音时 `1.2s ease-in-out infinite` 脉动 `opacity 1→0.35→1`）+ `M:SS` 文本（如 `14s` 显示 `0:14`）。
  3. **滚动声波 `.vnt-wave-mask` + `.vnt-wave-strip`**：高度 `36px`，`flex: 1; min-width: 0; justify-content: flex-end; overflow: hidden;` 并加左缘 36px 渐隐遮罩 `mask-image: linear-gradient(to right, transparent, #000 36px)`。内含 **56 根** `.vnt-bar`（`width: 4px; height: 100%; gap: 3px; border-radius: 9999px; background: var(--wave-bar); transform-origin: center;`），静默最小 `scaleY(0.12)`。
  4. **发送钮 `.vnt-send`**：`44×44` 圆形主按钮，`background: var(--primary); color: var(--primary-fg);`，hover 切 `--primary-hover`，内嵌 `22×22` ArrowUp SVG。
- **底部辅助栏 `.vnt-meta`**：`min-height: 26px; display: flex; align-items: center; justify-content: center; font-size: 12px;`（定高防状态切换跳动）：
  - `idle` 态：提示 `"Press [Space] or tap mic to record"`（`.vnt-kbd` 等宽 10px 键帽）。
  - `recording` 态：轻描边胶囊切换钮 `.vnt-cadence-btn`（`height: 24px; padding: 0 9px; border-radius: 9999px; border: 1px solid var(--border); background: var(--surface);`），左侧 12×12 声波 SVG + `"Input:"` + 粗体值 `"Speaking"` / `"Quiet"`，点击可在实时录音中切换模拟语流强度。
  - `sent` 态：祖母绿轻底状态胶囊 `.vnt-toast`（`height: 24px; padding: 0 10px; border-radius: 9999px; border: 1px solid var(--emerald-border); background: var(--emerald-soft); color: var(--emerald-text);`）显示对勾 + `"Voice note sent · 0:14"`（时长 `<1s` 时为 `"Voice note sent"`）。

## 4. 弹簧物理、确定性声波与图标 SVG

- **形变弹簧**（`mass = 1`）：
  - 展开 `OPEN_BOUNCE`：`stiffness = 130.5, damping = 15.08`（等价于 Motion `{ duration: 0.55, bounce: 0.34 }`，约 6% 过冲，单侧约 11px 落在 16px 缓冲区内）。
  - 折回 `CLOSE_BOUNCE`：`stiffness = 157.91, damping = 18.85`（等价于 Motion `{ duration: 0.5, bounce: 0.25 }`，轻挤回弹落成 40×40 圆形）。
- **声波采样与平滑滚动**：每 `SAMPLE_MS = 90ms` 采样一次，平滑系数 `SMOOTHING = 0.6`，将最左旧柱回收到最右，整条 `.vnt-wave-strip` 在 `90ms` 内从 `translate3d(5px, 0, 0)` 线性滑至 `0px`，最新柱在 `140ms EASE_OUT` 内由 `scaleY(0.12)` 长至目标高度。
- **确定性语音包络公式**（`step` 为采样序号，无 `Math.random()`）：
  - `hash01(n) = (x = Math.sin(n * 127.1 + 311.7) * 43758.5453123, x - Math.floor(x))`
  - `Quiet` 模式：`0.13 + 0.08 * (0.5 + 0.5 * Math.sin(step * 0.42)) + 0.05 * hash01(step)`
  - `Speaking` 模式（`t = step * 0.09`，`phrase = Math.sin(t * 1.35 + 0.4) * 0.62 + Math.sin(t * 0.62 - 0.5) * 0.38`）：若 `phrase < -0.42` 返回 `0.12 + 0.08 * hash01(step + 19)`；否则 `syll = Math.pow(0.5 + 0.5 * Math.sin(t * 8.6 + Math.sin(t * 2.1) * 1.4), 1.35)`，`word = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.4 + 0.9))`，`burst = 0.65 + 0.35 * hash01(step * 7 + 11)`，`env = clamp((phrase + 0.42) / 0.85, 0, 1)`，返回 `clamp(0.14 + (0.14 + 0.86 * env) * (0.12 + 0.92 * syll * word) * burst, 0.12, 0.98)`。
  - 静态回放 `?elapsed=14` 时，从 `endStep = Math.round(14 / 0.09) = 156` 往前推 64 步按 `SMOOTHING = 0.6` 递推并取末尾 56 根渲染。
- **内联 16×16 SVG（`viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`）**：
  - `Mic`：`M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z` + `M19 10v2a7 7 0 0 1-14 0v-2` + `line(12,19→12,22)`
  - `Trash2`：`M3 6h18` + `M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6` + `M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2` + `line(10,11→10,17)` + `line(14,11→14,17)`
  - `ArrowUp`：`m5 12 7-7 7 7` + `M12 19V5`
  - `Check`：`M20 6 9 17l-5-5`

## 5. 键盘、可访问性与零空转门禁

- 快捷键：`idle`/`sent` 态按 `Space`/`Enter` 开始录音并把焦点移至发送钮；`recording` 态按 `Space`/`Enter` 发送（焦点在丢弃或输入切换钮上时按按钮自身执行）、按 `Escape` 丢弃；折回落位后焦点回到麦克风圆钮。
- 三个主钮配有纯 CSS 顶部 Tooltip（悬停门控 `@media (hover: hover) and (pointer: fine)` 与 `:focus-visible` 显现），`aria-live="polite"` 播报状态，发送后停留 `1200ms` 自动回退至 `idle`。
- `prefers-reduced-motion: reduce` 禁用形变弹簧、脉动与滚动条动画（实时录音用定时器步进更新）；空闲态、收敛态与 `?static=1` 严格 **0 空转 `rAF`**。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?state=idle|recording|sent`（默认 `idle`）、`?elapsed=<秒>`（如 `14`）。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&state=recording&elapsed=14`，浅色模式。
