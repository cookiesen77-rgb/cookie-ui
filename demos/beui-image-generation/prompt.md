# 渐进式点阵显影 AI 生图卡片（Image Generation）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或图标 CDN），改写自 beUI Image Generation（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/image-generation`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 `Inter` 400/500/600 与 `JetBrains Mono` 400/500）并调用 `document.fonts.load` 预热。
- 凡规则块内使用 `font-variant-numeric: tabular-nums`，必须在同一 CSS 规则块中加注 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深三层主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 内 `:root:not([data-theme="light"])`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（不读 `?scheme=`）并支持 `?static=1` 写 `data-static="1"`；运行时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件以重绘点阵颜色。所有类统一使用 `.img-` 前缀，并包含 `[hidden] { display: none !important; }`。

- **浅色**：
  - `--bg: #fcfcfc`，`--fg: #171717`，`--fg-80: rgba(23, 23, 23, 0.8)`，`--fg-06: rgba(23, 23, 23, 0.06)`
  - `--card: #f7f7f7`，`--muted: #f0efec`，`--muted-rgb: 240, 239, 236`，`--muted-fg: #666666`
  - `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
  - `--primary: #171717`，`--primary-fg: #fafafa`，`--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`
  - `--badge-bg: rgba(252, 252, 252, 0.82)`，`--badge-fg: #525252`，`--badge-border: rgba(23, 23, 23, 0.08)`
  - `--img-bar-track: rgba(23, 23, 23, 0.1)`，`--progress-fill: #171717`
  - `--shimmer-peak: rgba(255, 255, 255, 0.42)`，`--shimmer-mid: rgba(255, 255, 255, 0.14)`
  - `--destructive: #dc2626`，`--destructive-bg: rgba(220, 38, 38, 0.09)`，`--destructive-border: rgba(220, 38, 38, 0.22)`，`--error-scrim: rgba(252, 252, 252, 0.78)`
  - `--focus-solid: #171717`，`--frame-shadow: 0 1px 2px rgba(23, 23, 23, 0.05), 0 8px 24px -12px rgba(23, 23, 23, 0.1)`
- **深色**：
  - `--bg: #151515`，`--fg: #f2f2f2`，`--fg-80: rgba(242, 242, 242, 0.82)`，`--fg-06: rgba(255, 255, 255, 0.07)`
  - `--card: #1c1c1c`，`--muted: #202020`，`--muted-rgb: 32, 32, 32`，`--muted-fg: #949494`
  - `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
  - `--primary: #f5f5f5`，`--primary-fg: #151515`，`--seg-thumb: #2a2a2a`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.36)`
  - `--badge-bg: rgba(21, 21, 21, 0.78)`，`--badge-fg: #b5b5b5`，`--badge-border: rgba(255, 255, 255, 0.1)`
  - `--img-bar-track: rgba(255, 255, 255, 0.14)`，`--progress-fill: #f5f5f5`
  - `--shimmer-peak: rgba(255, 255, 255, 0.18)`，`--shimmer-mid: rgba(255, 255, 255, 0.06)`
  - `--destructive: #f87171`，`--destructive-bg: rgba(248, 113, 113, 0.12)`，`--destructive-border: rgba(248, 113, 113, 0.28)`，`--error-scrim: rgba(21, 21, 21, 0.76)`
  - `--focus-solid: #f2f2f2`，`--frame-shadow: 0 1px 2px rgba(0, 0, 0, 0.28), 0 12px 28px -12px rgba(0, 0, 0, 0.45)`

## 3. 精确页面布局与几何

- **居中舞台 `.img-stage`**：`min-height: 100dvh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 20px 16px; background: var(--bg); overflow-x: clip;`
- **外层容器 `.img-shell`**：`width: 100%; max-width: 448px; min-width: 0; display: flex; flex-direction: column; gap: 14px;`
- **顶部控制条 `.img-topbar`**：`display: flex; align-items: center; justify-content: space-between; gap: 8px;`
  - 左侧分段器 `.img-tabs`（包裹于无滚动条 `.img-tabs-scroll`，`role="tablist"`）：`padding: 3px; gap: 2px; border-radius: 9999px; background: var(--card); border: 1px solid var(--border);`，内含 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 滑动胶囊 `.img-tabs-thumb`（`background: var(--seg-thumb); box-shadow: var(--seg-shadow)`）与 4 枚状态按钮 `.img-tab`（`height: 26px; padding: 0 10px; font-size: 12px; font-weight: 500`）：`Queued`、`Generating`、`Complete`、`Error`（支持方向键、`Home`/`End` 切换）。
  - 右侧重播钮 `.img-replay-btn`：`height: 32px; padding: 0 11px 0 9px; gap: 5px; border-radius: 9999px; border: 1px solid var(--border); background: var(--card); font-size: 12px; font-weight: 500`，内嵌 13×13 逆时针循环箭头 SVG 与 `"Replay"`，按下 `scale(0.96)`。
- **图像主画框 `.img-frame`**：`position: relative; isolation: isolate; width: 100%; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 16px; background: var(--muted); border: 1px solid var(--border); box-shadow: var(--frame-shadow);`，含 `role="img"` 与动态 `aria-label`。
  - **画框内图层自底向上**：
    1. `.img-media`：内联原创 SVG 画作（`viewBox="0 0 800 500"`）。
    2. `.img-dither-layer`（`z-index: 2`）：包含半透明底雾 `.img-dither-veil`（`background: rgb(var(--muted-rgb))`）与交互点阵画布 `<canvas class="img-dither-canvas">`（网格步距 `DOT_GAP = 10`，平滑径向斥力半径 `min(w, h) * 0.42`，`influence = p²(3-2p)`，外推位移 `influence² × 9`，点半径 `0.65 + influence × 0.88`，透明度 `0.17 + influence × 0.72`，取 `getComputedStyle(canvas).color` 作为点色）。
    3. `.img-shimmer`（`z-index: 3`）：生成态显示斜角 `104deg` 柔光带（宽 `44%`），动态下 `2.1s EASE_IN_OUT` 扫光；静止态定格于当前进度显影前沿（`translate3d((-15 + p * 175)%, 0, 0)`）。
    4. `.img-error-surface`（`z-index: 5`，仅 `error` 态显示）：磨砂蒙层 `var(--error-scrim)` + `36×36` 红色警示圆标 + 标题 `"Generation failed"` + 说明 `"Renderer timed out while denoising step 18. No credits were deducted."` + 实心胶囊 `"Try again"` 按钮（`height: 34px; background: var(--primary); color: var(--primary-fg)`，点击立即重播全周期）。
    5. `.img-res-badge`（`z-index: 6`）：右上角 `top: 10px; right: 10px;` 胶囊徽标 `"1280 × 800"`（`JetBrains Mono` 11px/500，开 `tabular-nums`）。
    6. `.img-progress-track`（`z-index: 6`）：画框底边 `height: 3px` 极细进度轨，内层 `.img-progress-fill` 以 `scaleX(p)` 自左向右推进（仅 `queued` / `generating` 可见）。
    7. `.img-actions-bar`（`z-index: 7`，仅 `complete` 态于桌面 `:hover`、键盘 `:focus-within` 或触屏 `@media (hover: none)` 显现）：右下角 `right: 10px; bottom: 10px;` 深色磨砂胶囊条（`rgba(20, 20, 22, 0.78)`，`/* theme: fixed */`），内含 `Download`（导出 `monolith-courtyard.svg` 并反馈 `"Saved"`）、`Copy prompt`（复制提示词并反馈 `"Copied"`）、`Regenerate`（重播生成周期）三枚动作按钮。
- **底部状态与提示词区 `.img-footer`**（`margin-top: 12px; gap: 4px;`）：
  - **状态行 `.img-status-row`**（`min-height: 20px; justify-content: space-between; aria-live="polite"`）：
    - 左侧 `.img-status-left`（`14px/20px font-weight: 500; gap: 8px`）：`14×14` 图标槽（活动态为 2×2 `4×4px` 方点矩阵 `.img-dither-mark`，副对角 `opacity: 0.55`，动态下 `2.4s EASE_IN_OUT` 旋转；完成态切 `Check` SVG；失败态切 `CircleAlert` SVG 且文字变 `--destructive`）+ 状态文案（`Waiting to generate` / `Generating image` / `Refining details` / `Image ready` / `Generation failed`）。
    - 右侧 `.img-status-meta`（`JetBrains Mono 12px/16px font-weight: 500; tabular-nums`）：按态展示 `Queue #1 · 0%`、`Step 18/28 · 64%`、`16:10 · 2.8s` 或 `Timeout`。
  - **提示词行 `.img-prompt`**：`12px/18px color: var(--muted-fg)` 单行省略，内容为 `“Sunlit plaster courtyard with a terracotta monolith and suspended cobalt sphere, sharp midday architectural shadows”`。

## 4. 原创内联 SVG 画面规范（零外链图）

在 `viewBox="0 0 800 500"` 中绘制建筑超现实主义日光庭院静物（单一左上正午强光源，暖灰泥与冷阴影对照）：
1. **天空与日光**：地中海浅蓝到暖灰石地平线渐变（`#c9dced → #e3ebf0 → #f3e6d7`）叠加左上柔光晕（`#fffaf0`）。
2. **灰泥庭院建筑**：浅暖灰泥后墙（`#f2e6d8 → #d7c2ab`）配左侧深色拱门通道（`#3c3330 → #7c665a`）；左侧斜墙受光（`#f6ede2 → #e5d3be`）；右侧退进冷调侧翼（`#cfc2b7 → #a7988d`）；前景石灰华铺地（`#efe0ce → #cfb499`）含透视分缝与锐利斜投几何阴影。
3. **主景 1 · 陶土阶梯碑体**：偏左矗立（`x: 256..384, y: 84..412`），受光正面暖陶土渐变（`#df734c → #a64326`）、侧面深赭阴影（`#8b3820 → #612313`）、内凹拱形壁龛及拖向右下方的锐利多边形投影。
4. **主景 2 · 悬浮钴蓝球体与石膏基座**：位于右侧负空间（`cx: 534, cy: 214, r: 66`），多阶径向钴蓝立体受光（`#8cb4ff → #3d73ef → #1b43b8 → #0b1a52`），左下边缘带暖陶土环境反光，顶部配柔亮高光点；正下方为受光石灰石方台（`x: 484..622, y: 340..426`），台面承接球体悬浮椭圆投影，并叠一层自左上斜落的柔日光束。

## 5. 状态机、显影映射与性能约束

- **全周期重播**：`Queued`（`720ms`）→ `Generating`（`2800ms` 经 `easeOutCubic` 从 `1%` 推进至 `99%`，`≥72%` 阶段文案切 `"Refining details"`）→ `Complete`（`100%`）。
- **渐进显影映射**（`p = progress / 100`）：
  - `queued`：画作 `opacity: 0; blur(5px) saturate(0.75); scale(1.02)`；点阵底雾与点阵均 `opacity: 1`。
  - `generating`：画作 `opacity = 0.08 + p^0.72 × 0.90`、`blur = (1 - p) × 5.2px`、`saturate = 0.76 + p × 0.24`、`scale = 1 + (1 - p) × 0.02`；底雾 `opacity = max(0.06, (1 - p) × 0.78)`；点阵 `opacity = max(0.18, 1 - p × 0.56)`。静止模式下点阵焦点定格在 `(w × (0.28 + 0.56p), h × (0.52 - 0.12 sin(πp)))`（`p = 0.64` 时正好落在悬浮钴蓝球体附近）。
  - `complete`：画作 `opacity: 1; blur(0); saturate(1); scale(1)`；点阵淡出至 `0` 且停止绘制。
  - `error`：画作 `opacity: 0.26; blur(2.4px) saturate(0.42)`，点阵隐藏，显示失败蒙层与 Retry。
- **零空转与降级**：`?static=1`、`prefers-reduced-motion: reduce`、以及收敛至 `complete` / `error` 后严格 `0` `rAF`；响应 `cui:pause` / `cui:resume` 事件。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?state=queued|generating|complete|error`、`?progress=64`（0–100）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&state=generating&progress=64`，浅色模式。
