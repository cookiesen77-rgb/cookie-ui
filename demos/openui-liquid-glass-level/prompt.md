# 液态玻璃精密水平仪（Liquid Glass Precision Spirit Level）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Liquid Glass Bubble Level`（`https://github.com/21ar/open-ui/blob/main/guides/shots/1683/DESIGN.md`）的公开视频与可见交互行为独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文 100% 中性精密仪器命名，严禁出现任何手机边框或第三方 App 品牌名。

## 1. 字体与加载规范

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500;600`
- CSS 字体栈（所有自定义属性与类名前缀一律 `--lgl-` / `.lgl-`）：
  - `--lgl-font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
  - `--lgl-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- `<body>` 顶部放置 `.lgl-sr-only` 七档字重预热节点（Inter 400/500/600/700 + JetBrains Mono 400/500/600），脚本启动同时调用 `document.fonts.load(...)`。
- 所有开启 `font-variant-numeric: tabular-nums;` 的 CSS 规则体内必须注 `/* tnum-checked: verified clean separator spacing */`；包含 `[hidden] { display: none !important; }`。

## 2. 三层双主题色板与同步初始化

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`，脚本内同时监听 `window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。

**深色 (`dark`，封面验证默认主题)**：
- `--lgl-bg: #07080B`、`--lgl-card-bg: #111318`、`--lgl-card-border: rgba(255, 255, 255, 0.09)`
- `--lgl-card-shadow: 0 28px 64px -16px rgba(0, 0, 0, 0.85), 0 4px 16px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.07)`
- `--lgl-fg: #F4F6FA`、`--lgl-fg-secondary: #A6B0C3`、`--lgl-fg-muted: #7C879C`
- `--lgl-pad-bg: #07080B`、`--lgl-pad-bg-radial: #101319`、`--lgl-pad-border: rgba(255, 255, 255, 0.08)`
- `--lgl-grid-line: rgba(255, 255, 255, 0.055)`、`--lgl-reticle-ring: rgba(255, 255, 255, 0.10)`、`--lgl-reticle-cross: rgba(255, 255, 255, 0.13)`、`--lgl-reticle-tick: rgba(255, 255, 255, 0.18)`、`--lgl-reticle-tick-major: rgba(255, 255, 255, 0.38)`
- 液态玻璃球体：`--lgl-orb-base: #232835`、`--lgl-orb-core-top: #3E4556`、`--lgl-orb-core-mid: #202530`、`--lgl-orb-core-edge: #12151D`、`--lgl-orb-readout-fg: #FFFFFF`、`--lgl-orb-readout-sub: rgba(241, 245, 249, 0.90)`
- 祖母绿锁水平：`--lgl-emerald: #10B981`、`--lgl-emerald-bright: #34D399`、`--lgl-emerald-soft: rgba(16, 185, 129, 0.16)`、`--lgl-emerald-border: rgba(52, 211, 153, 0.38)`、`--lgl-emerald-orb-top: #4ADE80`、`--lgl-emerald-orb-mid: #10B981`、`--lgl-emerald-orb-edge: #047857`、`--lgl-emerald-glow: rgba(16, 185, 129, 0.34)`
- 控件与分段器：`--lgl-ctrl-bg: #1A1D25`、`--lgl-ctrl-hover: #242936`、`--lgl-ctrl-border: rgba(255, 255, 255, 0.09)`、`--lgl-ctrl-active-bg: #F4F6FA`、`--lgl-ctrl-active-fg: #0B0D12`、`--lgl-seg-bg: #181B23`、`--lgl-seg-pill: #282D3B`、`--lgl-slider-track: #222633`、`--lgl-slider-thumb: #F4F6FA`、`--lgl-focus: #38BDF8`、`--lgl-cal-accent: #FBBF24`

**浅色 (`light`)**：
- `--lgl-bg: #ECEFF4`、`--lgl-card-bg: #FFFFFF`、`--lgl-card-border: rgba(15, 23, 42, 0.09)`、`--lgl-fg: #0F172A`、`--lgl-fg-secondary: #475569`、`--lgl-fg-muted: #64748B`
- `--lgl-pad-bg: #F4F7FB`、`--lgl-pad-bg-radial: #FFFFFF`、`--lgl-grid-line: rgba(15, 23, 42, 0.065)`、`--lgl-reticle-ring: rgba(15, 23, 42, 0.13)`、`--lgl-reticle-cross: rgba(15, 23, 42, 0.18)`
- `--lgl-orb-base: #1E2532`、`--lgl-orb-core-top: #3B4457`、`--lgl-orb-core-mid: #202634`、`--lgl-orb-core-edge: #11151E`（两球分离超过 `1.48 * R` 时，浅色模式中读数自动切换深色 `--lgl-fg` 以保障高对比度）
- `--lgl-emerald: #059669`、`--lgl-emerald-bright: #10B981`、`--lgl-ctrl-bg: #F1F4F9`、`--lgl-ctrl-active-bg: #0F172A`、`--lgl-ctrl-active-fg: #FFFFFF`、`--lgl-seg-bg: #EEF2F7`、`--lgl-seg-pill: #FFFFFF`、`--lgl-focus: #0EA5E9`、`--lgl-cal-accent: #D97706`

## 3. 精确几何与分层结构

- **居中舞台 `.lgl-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--lgl-bg); overflow-x: clip;`
- **主仪器卡 `.lgl-card`**：`width: 100%; max-width: 500px; border-radius: 26px; padding: 14px 16px 15px; display: flex; flex-direction: column; gap: 11px;`；锁定态 `data-level="true"` 外圈点亮 `--lgl-emerald-border` 与柔和祖母绿辉光。
- **顶部栏 `.lgl-header`**（`min-height: 32px; justify-content: space-between;`）：
  - 左 `.lgl-brand`：`24×24` 圆角 `8px` 极简内联水准泡图标 + 大写标题 `OPTICAL LEVEL`（`11px; font-weight: 700; letter-spacing: 0.12em;`）+ 状态胶囊 `.lgl-status-pill`（`height: 22px; JetBrains Mono 600 10.5px;` 带 `6px` 状态点，显示 `5° NE` / `0° LEVEL` / `+6° ROLL`）。
  - 右 `.lgl-mode-switch`（`height: 30px; padding: 3px; border-radius: 9999px;`）：滑动高亮胶囊 `.lgl-mode-thumb` + 两个切换按钮 `2D Flat` / `Horizon`。
- **精密光学盘 `.lgl-pad`**（`width: 100%; height: 274px; border-radius: 18px; overflow: hidden; cursor: grab; touch-action: none; tabindex="0"`，≤440px 降高至 `256px`）：
  - 内联 `<svg class="lgl-svg" viewBox="0 0 468 274" preserveAspectRatio="xMidYMid slice">`（中心 `CX=234, CY=137`）：
    1. **蚀刻方格底纹**：`26×26` SVG `<pattern>` 叠加径向渐隐遮罩（中心 `100%` → 边缘 `8%`）。
    2. **`2D Flat` 层（`#lgl-flat-layer`）**：
       - 精密光学准星：同心刻度圆 `r=118`（虚线 `2 5`）、`r=88`、`r=58`（内环），每 `15°` 共 24 枚外圈刻度线（`0°/90°/180°/270°` 加长加重）；四向发丝准星线（左 `62..162`、右 `306..406`、上 `30..68`、下 `206..244`，底部留足空隙避免与提示文案相交）。
       - **SVG 液态粘球融合层**（`<filter id="lgl-goo-filter">`：`feGaussianBlur stdDeviation="9.5"` + `feColorMatrix` alpha 矩阵 `0 0 0 24 -10` + `feDropShadow dy="9" stdDeviation="11" flood-opacity="0.40"`）：双球圆心对称分布于 `(CX + x*7.4, CY + y*7.4)` 与 `(CX - x*7.4, CY - y*7.4)`，半径 `R = 57`。
       - **双层磨砂光学透镜与棱镜色散交叠区**：两枚 `r=56.5` 球体叠加径向玻璃穹顶渐变、顶左与底右高光弧线及微弱外圈色散描边；当 `3 < dist < 2R - 2` 时，以 `<clipPath>` 精确裁出双圆交叠半月区，绘制双层青/紫/白/琥珀/玫红棱镜色散光弧（`#38BDF8 → #818CF8 → #FFFFFF → #FBBF24 → #FB7185`）并在两圆精确数学交点 `(P1, P2)` 渲染焦散高光点；当锁定 `0°` 时，双球合为单一祖母绿玻璃球，点亮 `r=64` 与 `r=57.5` 双层祖母绿锁环与中心准星，同时浮现 `.lgl-pad-aura` 径向绿晕。
    3. **`Horizon` 层（`#lgl-horizon-layer`）**：
       - 围绕 `(234, 137)` 旋转 `roll = x°` 的全宽烟熏液态玻璃下半平面，顶部叠加平滑渐变高光带与 `1.35px` 液面发丝线，中央 `x=146..322` 用 `gradientUnits="userSpaceOnUse"` 渲染棱镜色散光带；上下固定垂直对齐标尺（`y=42..66` 与 `208..232`）及左右水平参照刻度。进入 `±0.6°` 锁入 `0°` 祖母绿地平线。
  - **中央读数 `.lgl-readout-wrap`**：主角度 `.lgl-readout-deg`（`Inter 700 42px; letter-spacing: -0.03em; padding-left: 10px` 光学居中补偿 `°` 符号，默认 `5°` 或锁定 `0°`），副读数 `.lgl-readout-sub`（`JetBrains Mono 600 10.5px; letter-spacing: 0.14em;` 显示 `5.0° NE` / `LEVEL LOCK` / `RIGHT TILT`）。
  - **四角精密遥测胶囊**（`JetBrains Mono 500 10.5px; height: 22px; border-radius: 7px; backdrop-filter: blur(8px)`）：左上 `X +4.0°`、右上 `Y -3.0°`、左下默认显示微提示 `Drag surface or press Arrows`（`bottom: 13px; left: 12px`），开启校准后替换为琥珀色校准偏移胶囊 `CAL +4.0° / -3.0°`、右下 `±0.6° SNAP`，确保正下方刻度线与准星零遮挡。
- **微调滑块行 `.lgl-scrubber-row`**（`height: 32px; gap: 10px`）：`X TILT`（地平线模式切 `ROLL`）标签 + `-15..+15` 步进 `0.1` 滑块（中点配 `2×12px` 归零刻度竖线，锁定态滑块圆点变祖母绿）+ 等宽读数 `+4.0°` + `Zero` 按钮。
- **底部操作栏 `.lgl-controls`**：左侧预设按钮组 `Level 0°`（`0, 0`）、`Tilt 5°`（`4, -3`）、`Steep 12°`（`10, -6.6`）；右侧 `Calibrate` 相对归零切换钮（带 `6px` 琥珀指示点，按下记录当前 `(rawX, rawY)` 为相对零点并立即触发祖母绿归零锁，再点恢复绝对零点）。

## 4. 阻尼流体弹簧、磁吸锁与零空转门禁

- **阻尼流体弹簧**：`STIFFNESS = 160`、`DAMPING = 20`，每帧 2 次子步欧拉积分（`dt <= 0.04s`），在 `Flat` 模式 `hypot(ex, ey) <= 0.6°` 或 `Horizon` 模式 `|ex| <= 0.6°` 时目标磁吸锁入 `(0, 0)`。
- **交互与键盘**：指针在 `.lgl-pad` 任意位置拖拽直映 `[-15°, +15°]`；滑块微调；预设与校准切换；键盘 `ArrowLeft/Right/Up/Down`（`±1°`，按住 `Shift` 为 `±0.2°`）、`0`/`Home` 归零、`M` 切换 `2D Flat` / `Horizon` 模式；全控件带 `:focus-visible`。
- **零空转门禁**：初始首帧同步落地不启动 `rAF`；`?static=1` 或 `prefers-reduced-motion: reduce` 下所有变更同步直达；弹簧误差 `< 0.004°` 且速度 `< 0.004` 时立即归整并终止 `rAF`，静止与收敛后严格 `0` 空转 `rAF`。

## 5. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`、`?dx=-15..15`（默认 `4`）、`?dy=-15..15`（默认 `-3`）、`?mode=flat|horizon`（默认 `flat`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&dx=4&dy=-3&static=1`。
