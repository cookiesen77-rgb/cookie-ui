# 每日专注目标圆环步进器（Daily Focus Goal Ring Stepper）

原生单文件 HTML/CSS/JS 实现（零外部 JS/CSS CDN、零外链图片/图标），参考 `21ar/open-ui` 条目 `Hours Stepper Blur Roll Goal Ring`（`https://github.com/21ar/open-ui/blob/main/guides/shots/1743/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，带 `&display=swap`，禁 `* Variable` 及白名单外字体）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 页面含 `.sr-only` 预热节点（覆盖 `400` / `500` / `600` / `700` 四个字重），并在脚本启动时调用 `document.fonts.load('400 16px Inter')` 等四档字重确保真实 `loaded`。
- 凡非等宽字体开启 `font-variant-numeric: tabular-nums;` 时须在规则体内写 `/* tnum-checked: ... */`。

## 2. 颜色令牌（浅 / 深双主题）

按 `:root, html[data-theme="light"]`（默认浅色）、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`（自动深色）、`html[data-theme="dark"]`（强制深色）三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 设置 `document.documentElement.dataset.theme` 及 `?static=1` 设置 `dataset.static = '1'`（严禁读取其他主题查询参数）。所有类名前缀统一使用 `.grs-`，变量名仅使用语义化短名（`--bg`、`--surface`、`--fg`、`--accent` 等）。

**浅色主题 (`light`)**：
- `--bg: #F6F7F9`、`--surface: #FFFFFF`、`--surface-btn: #F1F3F6`、`--surface-btn-hover: #E6E9EF`
- `--border: rgba(15, 23, 42, 0.09)`、`--fg: #0F172A`、`--fg-muted: #525C6E`、`--fg-disabled: #A0AAB8`
- `--accent: #0284C7`、`--accent-glyph: #2563EB`、`--accent-soft: rgba(2, 132, 199, 0.12)`、`--accent-text: #0369A1`
- `--ring-track: #DDE3EC`、`--focus-ring: rgba(2, 132, 199, 0.38)`
- `--shadow-card: 0 1px 2px rgba(15, 23, 42, 0.05), 0 12px 32px -8px rgba(15, 23, 42, 0.08)`

**深色主题 (`dark`)**：
- `--bg: #111215`、`--surface: #181A1F`、`--surface-btn: #23262E`、`--surface-btn-hover: #2C303A`
- `--border: rgba(248, 250, 252, 0.10)`、`--fg: #F4F6FA`、`--fg-muted: #9CA3B4`、`--fg-disabled: #4E5566`
- `--accent: #38BDF8`、`--accent-glyph: #60A5FA`、`--accent-soft: rgba(56, 189, 248, 0.16)`、`--accent-text: #7DD3FC`
- `--ring-track: #2E3340`、`--focus-ring: rgba(56, 189, 248, 0.45)`
- `--shadow-card: 0 1px 2px rgba(0, 0, 0, 0.40), 0 16px 36px -10px rgba(0, 0, 0, 0.50)`

## 3. 页面布局与精确几何

- **居中舞台 `.grs-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **主面板卡片 `.grs-card`**：`width: 100%; max-width: 348px; padding: 28px 28px 24px; border-radius: 26px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow-card); display: flex; flex-direction: column; align-items: center; text-align: center; user-select: none;`
- **顶部原创几何专注徽标 `.grs-emblem`**（`36px × 36px`，`color: var(--accent-glyph)`，内联 SVG `viewBox="0 0 36 36"`）：
  - 外底环：`<circle cx="18" cy="18" r="14.5" stroke="currentColor" stroke-width="2" opacity="0.16" />`
  - 外进度弧：`<path d="M18 3.5A14.5 14.5 0 1 1 5.44 25.25" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" />`
  - 内进度弧：`<path d="M18 8.5A9.5 9.5 0 1 1 9.77 22.75" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity="0.82" />`
  - 中心圆点：`<circle cx="18" cy="18" r="3.4" fill="currentColor" />`
- **标题 `.grs-title`**：文案 `Daily focus`，`margin: 12px 0 6px; font-size: 22px; font-weight: 700; line-height: 1.2; letter-spacing: -0.025em;`
- **目标圆环副标题行 `.grs-goal-row`**：`display: inline-flex; align-items: center; justify-content: center; gap: 7px; font-size: 13px; font-weight: 500; line-height: 18px; color: var(--fg-muted);`
  - **目标圆环 `.grs-ring-wrap`**（`18px × 18px; position: relative; flex-shrink: 0;`）：
    - SVG `viewBox="0 0 20 20"`：底轨 `<circle cx="10" cy="10" r="7.5" fill="none" stroke="var(--ring-track)" stroke-width="2.4" />`；进度弧同心同半径，`stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" transform="rotate(-90 10 10)"`，周长 `2 * Math.PI * 7.5`，默认 `6 / 8 = 0.75`（`75%` 弧长）。
    - 同心叠放 `.grs-check-badge`（`18px × 18px`）：`value >= goal` 时弹簧弹出实心圆 `<circle cx="10" cy="10" r="8.8" fill="var(--accent)" />` 与纯白对勾 `<path d="M6.2 10.2 L8.8 12.8 L14 7.4" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" />`（达标前隐藏 `opacity: 0; transform: scale(0.55)`）。
  - 文案：`Daily · Min. 8 Hours`（`goal === 1` 时用单数 `Hour`）。
- **步进控制行 `.grs-stepper`**：`margin-top: 26px; width: 100%; display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: center; justify-items: center; gap: 12px;`
  - 左右圆形按钮 `.grs-btn`（`44px × 44px`，`border-radius: 9999px; border: 1px solid var(--border); background: var(--surface-btn); color: var(--fg);`）：内含 16px SVG `−`（`M3.5 8H12.5`）和 `+`（`M8 3.5V12.5M3.5 8H12.5`），`stroke-width="2.1" stroke-linecap="round"`。悬停门控 `@media (hover: hover) and (pointer: fine)` 切 `--surface-btn-hover`；`:active` `scale(0.92)`；`:focus-visible` `box-shadow: 0 0 0 3px var(--focus-ring)`；边界值禁用（`0` 禁减、`12` 禁加）并在焦点位于被禁用钮时自动聚焦 `.grs-readout`。
  - 中央读数区 `.grs-readout`（`tabindex="0" role="spinbutton" aria-valuemin="0" aria-valuemax="12" aria-valuenow="6"`，居中排布）：
    - 数字裁切视口 `.grs-digit-stage`：`position: relative; width: 100%; height: 64px; overflow: hidden; display: flex; align-items: center; justify-content: center;`
    - 数字层 `.grs-digit`：`position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 52px; font-weight: 700; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; /* tnum-checked: bare integer without comma or colon */`（默认显示 `6`）。
    - 单位 `.grs-unit`：`margin-top: 4px; font-size: 13px; font-weight: 500; line-height: 18px; color: var(--fg-muted);`（值 `=== 1` 显示 `Hour`，其余 `Hours`）。
- **底部状态胶囊 `.grs-status`**：`margin-top: 22px; padding: 5px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500; line-height: 16px; color: var(--fg-muted); background: var(--surface-btn); border: 1px solid var(--border); white-space: nowrap; font-variant-numeric: tabular-nums; /* tnum-checked: slash-separated integer ratio without comma or colon */`
  - 默认 `6/8` 显示：`6 / 8 hrs · 2 hrs to goal`；达标（`value >= goal`）设 `data-reached="true"`（`background: var(--accent-soft); color: var(--accent-text); border-color: transparent;`）并显示 `Goal reached · 8 / 8 hrs`。

## 4. 动效物理、交互与性能约束

1. **纵向模糊滚动数字（Blur Roll）**：
   - 增加（`dir = +1`）：旧数字向上滑出 `translate3d(0, -26px * p, 0) scale(1 - 0.14 * p)`、`blur(7px * p)`、`opacity: 1 - p`；新数字自下方滑入 `translate3d(0, +26px * (1 - p), 0) scale(0.86 + 0.14 * p)`、`blur(7px * (1 - p))`、`opacity: p`。减少（`dir = -1`）方向反转。
   - 物理弹簧 `k=340, d=28, m=0.75`（4 子步积分，`dt <= 0.032s`），连点可中断并立刻清理旧节点，绝不残留重叠 DOM。
2. **圆环与达标对勾弹簧**：
   - 进度弧 `SPRING_RING (k=280, d=24, m=0.75)`、达标对勾 `SPRING_BADGE (k=380, d=22, m=0.70)`；所有弹簧收敛（`|pos - target| < 0.001 && |vel| < 0.02`）即立刻停止 `rAF`。**静止初始态、`?static=1` 与 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF`**。
3. **键盘与无障碍**：支持 `ArrowUp`/`ArrowRight`/`+`、`ArrowDown`/`ArrowLeft`/`-`、`Home`（0）、`End`（12）、数字键 `0–9` 及 `aria-live="polite"` 播报；减少动态下直接瞬切无模糊无位移。

## 5. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`（首帧静止，0 空转 `rAF`）、`?value=<0..12>`（默认 `6`）、`?goal=<1..12>`（默认 `8`）。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1`，浅色模式。
