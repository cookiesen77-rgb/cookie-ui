# 模型就绪度径向扫表仪表盘（Model Readiness Score Gauge）

原生单文件 HTML/CSS/JS 实现（零外部 JS/CSS CDN、零外链图片/图标），参考 `21ar/open-ui` 条目 `Score Gauge Needle Sweep Count`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0602/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，带 `&display=swap`，禁 `* Variable` 及白名单外字体）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 页面含 `.sr-only` 预热节点覆盖 `400/500/600/700` 字重，并在脚本中调用 `document.fonts.load(...)` 确保全部字重真实 `loaded`。
- 非等宽字体使用 `font-variant-numeric: tabular-nums;` 时须在规则体内注明 `/* tnum-checked: ... */`。

## 2. 颜色令牌与分区色带（浅 / 深双主题）

按 `:root, html[data-theme="light"]`（默认浅色）、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`（自动深色）、`html[data-theme="dark"]`（强制深色）三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 及 `?static=1`（严禁读取其他主题查询参数）。所有类名前缀统一使用 `.sgs-`，变量名仅使用语义化短名（`--bg`、`--surface`、`--fg` 等）。

**浅色主题 (`light`)**：
- `--bg: #F8F9FA`、`--surface: #FFFFFF`、`--hub-bg: #FFFFFF`、`--border: rgba(15, 23, 42, 0.08)`
- `--fg: #111827`、`--fg-muted: #5B6472`、`--pill-bg: #F1F3F6`、`--pill-hover-bg: #E5E9EF`
- `--pill-active-bg: #111827`、`--pill-active-fg: #FFFFFF`、`--slider-track: #E5E7EB`
- `--slider-thumb-bg: #FFFFFF`、`--focus-ring: rgba(17, 24, 39, 0.32)`、`--band-accent: #367A1A`
- `--shadow-card: 0 1px 2px rgba(15, 23, 42, 0.05), 0 12px 32px -8px rgba(15, 23, 42, 0.08)`
- `--shadow-hub: 0 6px 18px rgba(15, 23, 42, 0.09), 0 1px 3px rgba(15, 23, 42, 0.06)`

**深色主题 (`dark`)**：
- `--bg: #101214`、`--surface: #171A1E`、`--hub-bg: #1E2228`、`--border: rgba(248, 250, 252, 0.09)`
- `--fg: #F3F4F6`、`--fg-muted: #9CA3AF`、`--pill-bg: #22262E`、`--pill-hover-bg: #2B303B`
- `--pill-active-bg: #F3F4F6`、`--pill-active-fg: #111827`、`--slider-track: #272C35`
- `--slider-thumb-bg: #F3F4F6`、`--focus-ring: rgba(243, 244, 246, 0.40)`、`--band-accent: #A3E635`
- `--shadow-card: 0 1px 2px rgba(0, 0, 0, 0.42), 0 16px 36px -10px rgba(0, 0, 0, 0.52)`
- `--shadow-hub: 0 8px 20px rgba(0, 0, 0, 0.42), 0 1px 3px rgba(0, 0, 0, 0.32)`

**三大评分区间 Canvas 色带（区间边界 ±15 分平滑插值）**：
- **Optimal (`600–900`，默认 `667`)**：
  - 浅色：`track #ECF9E2`、`stroke #D4F0BF`、角向三色 `#C2F296 → #7ECE4C → #52A829`、`needle #275B12`、`num #367A1A`、`tick rgba(54,122,26,0.24)`
  - 深色：`track #1A2918`、`stroke #263F22`、角向三色 `#4E8A2E → #74C947 → #9BE86D`、`needle #ECFCCB`、`num #A3E635`、`tick rgba(163,230,53,0.28)`
- **Balanced (`400–599`)**：
  - 浅色：`track #FEF5E1`、`stroke #FBE4B4`、角向三色 `#FDE68A → #F59E0B → #D97706`、`needle #78350F`、`num #B45309`、`tick rgba(180,83,9,0.24)`
  - 深色：`track #2B2214`、`stroke #44341C`、角向三色 `#92400E → #D97706 → #FBBF24`、`needle #FEF3C7`、`num #FCD34D`、`tick rgba(252,211,77,0.28)`
- **Needs Tuning (`100–399`)**：
  - 浅色：`track #FDECEC`、`stroke #FACCCC`、角向三色 `#FCA5A5 → #EF4444 → #DC2626`、`needle #7F1D1D`、`num #B91C1C`、`tick rgba(185,28,28,0.24)`
  - 深色：`track #2C181A`、`stroke #472428`、角向三色 `#991B1B → #DC2626 → #F87171`、`needle #FEE2E2`、`num #FCA5A5`、`tick rgba(252,165,165,0.28)`

## 3. 页面布局与精确几何

- **居中舞台 `.sgs-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **主仪表盘卡片 `.sgs-card`**：`width: 100%; max-width: 396px; padding: 20px 24px 18px; border-radius: 24px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow-card); display: flex; flex-direction: column; align-items: center;`（`<= 399px`：`padding: 18px 16px 16px;`）。
- **顶栏 `.sgs-head`**：`width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px;`
  - 左标题 `.sgs-title`：`Model Readiness`（`14px`, `600`, `line-height: 20px`, `-0.01em`）。
  - 右侧 `.sgs-head-right`（`gap: 8px`）：状态名 `.sgs-band`（如 `Optimal`，`12px`, `600`, `color: var(--band-accent)`）+ 重播按钮 `.sgs-replay`（`28px × 28px` 圆形，`background: var(--pill-bg); border: 1px solid var(--border);`，内含 14px 刷新箭头 SVG `d="M13 8A5 5 0 1 1 11.4 4.35M13 3.2V6.2H10"`）。
- **径向仪表区 `.sgs-gauge-box`**：`position: relative; width: 224px; height: 206px; display: flex; align-items: center; justify-content: center; cursor: pointer; user-select: none; border-radius: 18px;`（可点击/回车重播扫表）。
  - **HiDPI Canvas `.sgs-canvas`**：CSS `224px × 224px` 贴顶（`position: absolute; top: 0; left: 0;`），按 `Math.min(3, Math.max(1, devicePixelRatio))` 缩放，圆心 `(112, 112)`、`R_OUTER = 98`、`R_INNER = 46`、起始角 `START_ANGLE = 0.75 * Math.PI`（135° 左下）、总跨度 `SWEEP_ANGLE = 1.5 * Math.PI`（270° 顺时针至右下 45°）：
    1. 底轨环扇填充 `band.track`，外弧 `R_OUTER - 0.5` 描 `1px` `band.stroke`。
    2. 扫表扇形：`progress = (val - 100) / 800`，用 `ctx.createConicGradient(START_ANGLE, 112, 112)` 在色标 `0 / 0.375 / 0.75 / 1` 映射 `c0 / c1 / c2 / c0`，填充 `START_ANGLE → START_ANGLE + progress * SWEEP_ANGLE` 环扇。
    3. 内圈 25 道细刻度：均匀分布于 `0..24`，径向从 `R_INNER + 4` 至 `R_INNER + 10`，`lineWidth = 1.4`、`lineCap = 'round'`、颜色 `band.tick`。
    4. 前缘阻尼指针：沿 `curAngle` 从 `R_INNER + 2` 至 `R_INNER + 26`，`lineWidth = 4.5`、`lineCap = 'round'`、`band.needle` 色，配轻投影（`shadowBlur: 4`, `shadowOffsetY: 1`）。
  - **中央悬浮计分圆盘 `.sgs-hub`**：`position: absolute; top: 66px; left: 50%; transform: translateX(-50%); width: 92px; height: 92px; border-radius: 9999px; background: var(--hub-bg); border: 1px solid var(--border); box-shadow: var(--shadow-hub); display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none;`
    - 分值 `.sgs-score`：`28px`, `700`, `line-height: 1.05`, `-0.025em`, `color: var(--band-accent)`, `font-variant-numeric: tabular-nums; /* tnum-checked: bare integer without comma or colon */`（默认 `667`）。
    - 副标 `.sgs-score-sub`：`SCORE`（`margin-top: 2px; font-size: 10px; font-weight: 500; letter-spacing: 0.04em; color: var(--fg-muted);`）。
  - **底角刻度 `.sgs-scale`**：`position: absolute; bottom: 2px; left: 26px; right: 26px; display: flex; justify-content: space-between; font-size: 11px; font-weight: 500; color: var(--fg-muted); font-variant-numeric: tabular-nums; /* tnum-checked: bare integer without comma or colon */` 显示 `100` 与 `900`。
- **连续滑块 `.sgs-slider-wrap`**：`width: 100%; margin-top: 12px;` 原生 `<input type="range" min="100" max="900" step="1" value="667">`，6px 圆角轨道左段填 `var(--band-accent)`、右段填 `var(--slider-track)`，18px 圆形手柄描 2px `var(--band-accent)` 边框。
- **4 档预设胶囊 `.sgs-presets`**：`width: 100%; margin-top: 10px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px;`
  - 4 项（高 `30px`、`border-radius: 9999px`、`12px`, `500`）：`Low 247` / `Fair 485` / `Optimal 667`（默认 `aria-pressed="true"`）/ `Peak 842`。

## 4. 物理扫表、主题监听与性能约束

1. **阻尼弹簧与同步计分**：
   - `SPRING_GAUGE (k=88, d=18.2, m=1.0)`（4 子步积分，`h = (dt * 1.1) / 4`，滑块拖拽切 `k=360, d=34` 紧跟指针）。非 `?static=1` 且非减少动态时首屏从 `100` 平滑扫至 `667`，同步更新中心整数、区间标签与 Canvas 扇形/指针；收敛条件 `|pos - target| < 0.08 && |vel| < 0.08` 满足即精确钳定并**立刻停止 `rAF`**（不无限循环）。
2. **双主题 Canvas 即时重绘**：
   - 必须监听 `window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', drawGauge)` 以及 `MutationObserver`（监听 `html[data-theme]` 属性变更）和 `resize`，主题切换当帧立即重绘 Canvas。
3. **键盘与无障碍**：滑块支持方向键、`PageUp`、`PageDown`、`Home`、`End`；全局 `R` 键重播、`1–4` 切换四档预设；`prefers-reduced-motion: reduce` 与 `?static=1` 首帧直接落定且 `0` 空转 `rAF`。

## 5. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`（首帧落定目标分值，0 空转 `rAF`）、`?score=<100..900>`（默认 `667`）。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1`，浅色模式。
