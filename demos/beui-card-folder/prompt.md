# 折袋卡片夹（Card Folder）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN / 外链图片），改写自 beUI Card Folder（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `display=swap`，禁止 `* Variable` 及白名单外字体）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 页面含 `.sr-only` 预热节点（覆盖全部 4 个字重）并在 `<head>` 内联脚本调用 `document.fonts.load` 预热 4 个字重，确保全部真实 `loaded`。非等宽规则开 `tabular-nums` 时须注明 `/* tnum-checked: ... */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` 自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。所有类名统一使用 `.cfd-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--muted-fg: #6b6b6b`，`--muted-fg-65: rgba(107, 107, 107, 0.65)`
- `--folder-border: rgba(23, 23, 23, 0.10)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted-fg: #949494`，`--muted-fg-65: rgba(148, 148, 148, 0.65)`
- `--folder-border: rgba(255, 255, 255, 0.12)`，`--focus-ring: #f2f2f2`

## 3. 中性虚构卡片数据

- 持卡人 / 卡片夹标题：`Clara Vance`
- 卡片品牌标：`Atelier` + `10×10px` 旋转 `45deg` 圆角菱形（`border-radius: 2px; background: rgba(255, 255, 255, 0.85)`）
- 完整卡号：`4532 8910 2476 0806`；默认脱敏态：`•••• •••• •••• 0806`
- 有效期：`08/29`
- 安全码 CVV：`742`；默认脱敏态：`•••`

## 4. 三层结构、SVG 路径与精确几何

- **居中舞台 `.cfd-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 36px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`<= 479px`：`padding: 24px 16px;`）。
- **卡片夹根容器 `.cfd-folder`**（`data-open="false|true"`, `data-details-visible="false|true"`）：`position: relative; width: 384px; max-width: 100%; aspect-ratio: 1029 / 592; user-select: none; perspective: 1200px;`
- **整卡切换按钮 `.cfd-toggle`**（`type="button"`, `aria-expanded="false|true"`, `aria-label="Open/Close Clara Vance, card ending in 0806, expires 08/29"`）：
  - `position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; border-radius: 16px; background: transparent; text-align: left; cursor: pointer; outline: none;`
  - `:focus-visible { box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px var(--focus-ring); }`
  - 按压反馈：`pointerdown` 以 `SPRING_PRESS (k=500, d=30, m=0.6)` 压至 `scale(0.96)`，抬起弹回 `scale(1)`。

### 层 1 — 折袋背板 `.cfd-back`
- `position: absolute; left: 0; right: 0; bottom: 0; top: 10%; border-radius: 16px; border: 1px solid var(--folder-border); background: var(--bg); transform-origin: center bottom; pointer-events: none;`

### 层 2 — 卡片主体 `.cfd-card`
- `position: absolute; left: 4.7%; right: 4.7%; top: 0; z-index: 10; aspect-ratio: 1.586 / 1; overflow: hidden; border-radius: 12px; border: 1px solid var(--folder-border); background: #111211; transform-origin: center bottom; will-change: transform; pointer-events: none;`
- **固定炭黑金属卡面 `.cfd-card-art`**（`/* theme: fixed */` 双主题保持深炭黑高对比）：
  - 背景：`linear-gradient(135deg, #383a38 0%, #202120 48%, #111211 100%)`，右上柔光 `radial-gradient(circle at 78% 8%, rgba(255, 255, 255, 0.11), transparent 32%)`。
  - **18 道同心圆等高线 `<svg viewBox="0 0 640 404">`**（`position: absolute; inset: 0; width: 100%; height: 100%;`）：18 个 `<circle cx="-20" cy="-28" r="${72 + i * 24}" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="${(0.32 - i * 0.009).toFixed(3)}"/>`（`i = 0..17`）。
  - **左上持卡人与卡号**（`left: 6%; top: 8%; display: flex; flex-direction: column; gap: 8px;`）：
    - `CLARA VANCE`：`11px/15px`, `font-weight: 500`, `text-transform: uppercase`, `letter-spacing: 0.22em`, `rgba(255, 255, 255, 0.55)`。
    - `DigitSwap` 卡号：`var(--font-mono)`, `12px/16px`, `letter-spacing: 0.13em`; 脱敏前段 `rgba(255, 255, 255, 0.65)`，揭示态与末 4 位 `rgba(255, 255, 255, 0.90)`。
  - **右上金属 EMV 芯片**（`top: 8%; right: 7%; height: 20%; width: 13%; border-radius: 18%; border: 1px solid rgba(0,0,0,0.30); background: linear-gradient(135deg, #f2f0ea 0%, #b9b7b1 45%, #e4e1d9 100%);`）：内置 1px 中竖线、上下 1/3 横线、左右 `width: 28%; height: 34%; border-radius: 35%; border: 1px solid rgba(0,0,0,0.30)` 触点耳。
  - **左下品牌标**（`bottom: 9%; left: 6%; gap: 8px;`）：`Atelier`（`18px/24px font-weight: 500 letter-spacing: -0.04em color: #ffffff`）+ `10×10px` 旋转 `45deg` 菱形。
  - **右下 Expiry / CVV**（`right: 7%; bottom: 10%; gap: 20px;`）：标签 `11px/13px uppercase letter-spacing: 0.16em rgba(255,255,255,0.40)`；`08/29`（`12px/16px font-weight: 500 rgba(255,255,255,0.90)`）与 `CVV` `DigitSwap`（`var(--font-mono) 12px/16px font-weight: 500 rgba(255,255,255,0.90)`）。

### 层 3 — 波浪折袋前襟 `.cfd-front`
- `position: absolute; left: 0; right: 0; bottom: 0; top: 50%; z-index: 20; pointer-events: none; backface-visibility: hidden; transform-origin: center bottom;`
- 展开态设 `aria-hidden="true"` 与 `inert`，内部眼睛按钮设 `tabindex="-1"` 且 `pointer-events: none`。
- **精确折袋 SVG（`viewBox="0 0 384 110"`, `preserveAspectRatio="none"`）**：
  - 外轮廓：`<path d="M0 17C15 7 31 4 49 4H87C110 4 126 17 144 32L158 44C176 59 206 59 225 43L240 30C257 16 271 4 295 4H335C354 4 370 8 384 18V94C384 103 377 110 368 110H16C7 110 0 103 0 94Z" fill="var(--bg)" stroke="var(--fg)" stroke-opacity="0.12" vector-effect="non-scaling-stroke"/>`
  - 虚线缝线：`<path d="M10 21C22 13 35 11 51 11H85C105 11 120 23 137 37L153 50C175 68 208 68 231 49L246 36C262 23 275 11 297 11H333C350 11 363 14 374 22V89C374 97 369 101 360 101H24C15 101 10 96 10 89Z" fill="none" stroke="var(--fg)" stroke-dasharray="5 5" stroke-linecap="round" stroke-opacity="0.22" vector-effect="non-scaling-stroke"/>`
- **前襟内容 `.cfd-front-body`**（`position: absolute; left: 5%; right: 5%; top: 0; bottom: 0; z-index: 10; display: flex; flex-direction: column; justify-content: space-between; padding: 12px 0; min-width: 0;`）：
  - 上行（`display: flex; align-items: flex-start; justify-content: space-between; padding-right: 8px;`）：
    - 左：隐私切换按钮 `.cfd-eye-btn`（`36×36px` 圆钮，`pointer-events: auto`，`aria-label="Show/Hide card details"`, `aria-pressed="false|true"`，`color: var(--muted-fg)` 悬停 `var(--fg)`；内含 `16×16` `Eye` 与 `EyeOff` SVG，`260ms cubic-bezier(0.16, 1, 0.3, 1)` `scale(0.25) blur(4px) opacity: 0 ↔ scale(1) blur(0) opacity: 1` 交叉变形）。
    - 右（`display: flex; align-items: flex-end; gap: 14px; padding-top: 4px;`）：`EXPIRY`（`11px/11px font-weight: 500 uppercase letter-spacing: 0.12em var(--muted-fg-65)`）/ `08/29`（`12px/16px font-weight: 500 var(--fg)`, `tabular-nums` 带 `tnum-checked`）与 `CVV` / `DigitSwap`（`•••` / `742`，`12px/16px font-weight: 500 var(--fg)`）。
  - 下行（`display: flex; align-items: baseline; justify-content: space-between; gap: 16px; min-width: 0;`）：
    - 左：`Clara Vance`（`18px`, `line-height: 1.25`, `font-weight: 500`, `color: var(--fg)`, 省略号截断）。
    - 右：`DigitSwap` 卡号（`var(--font-mono)`, `12px/16px`, `letter-spacing: 0.08em`; 脱敏前段 `var(--muted-fg)`，揭示态与末 4 位 `var(--fg)`）。

## 5. 开合时序、`DigitSwap` 与无障碍

1. **三层同步开合 `progress ∈ [0, 1]`**：
   - 常规模式：`280ms cubic-bezier(0.77, 0, 0.175, 1)`（支持中途反向折返，到达终点立刻停 `rAF`，静止 500ms 内 `0` 次 `rAF`）：
     - 卡片主体：`lift = Math.sin(Math.PI * p)` → `transform: translateY(${-8 * lift}%) scale(${1 + 0.01 * lift})`
     - 折袋背板：`transform: translateY(${18 * p}%) scaleY(${1 - 0.82 * p})`，`opacity: p <= 0.76 ? 1 : Math.max(0, 1 - (p - 0.76) / 0.24)`
     - 折袋前襟：`transform: translateY(${18 * p}%) rotateX(${-72 * p}deg)`，`opacity` 同上。
   - `prefers-reduced-motion: reduce`：卡片无位移，折袋前后层仅 `160ms cubic-bezier(0.16, 1, 0.3, 1)` 淡隐淡显。
2. **`DigitSwap` 逐位滚换**：
   - 每位使用固定基线槽（`height: 1.1em; line-height: 1.1em; clip-path: inset(0);`；数字宽 `1ch` 居中，空格宽 `0.7ch`；内置不可见占位字稳住基线）。
   - 切换显隐时，旧字符沿 `translateY(0% → -45%)`（揭示 `up`）或 `0% → +45%`（遮蔽 `down`）淡出，新字符沿反向 `±45% → 0%` 淡入，时长 `180ms cubic-bezier(0.16, 1, 0.3, 1)`，错峰 `position * 6ms`；减少动态下 `120ms` 纯透明切换。

## 6. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`（首帧静止，0 空转 `rAF`）、`?open=1`（卡片完全抽出、折袋收合隐去）、`?details=1`（揭示完整卡号与 CVV）。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1`，浅色模式。
