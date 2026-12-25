# 视频特效精密刻度擦洗滑块（Video Effects Scrubber Slider）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/视频/图标），参考 `21ar/open-ui` 条目 `Video Effects Slider Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0913/DESIGN.md`）的精密标尺滚轮交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创编写，零源码复用，MIT），全文 100% 中性化命名，严禁出现原 App 品牌名、手机边框或外部媒体资源。

## 1. 字体与前缀规矩

- 通过 Google Fonts `<link>`（含 `preconnect` 与 `&display=swap`）加载固定家族与字重：
  - `Inter`：`wght@400;500;600;700`
  - `JetBrains Mono`：`wght@400;500`
- 所有 CSS 类名与自定义属性必须统一使用 `.vfx-` 与 `--vfx-` 前缀，不得存在未加前缀的类名或 CSS 变量。
- CSS 字体栈：`--vfx-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`、`--vfx-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`。
- 在 `<body>` 顶部放置 `.vfx-sr-only` 六档字重预热节点，并在脚本启动时执行 `document.fonts.load(...)` 触发真实加载。
- 必须包含 `[hidden] { display: none !important; }`；每一条声明 `font-variant-numeric: tabular-nums;` 的规则内必须附注 `/* tnum-checked: verified clean separator spacing */`。

## 2. 三层深浅主题与色板

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`。主脚本同时监听 `prefers-color-scheme` 的 `change` 事件与 `html[data-theme]` 变化，主题切换时同步重绘 Canvas 场景。

**深色 (`dark`，封面默认展示态)**：
- `--vfx-bg: #08090C`、`--vfx-card: #13151B`、`--vfx-card-border: rgba(255, 255, 255, 0.09)`
- `--vfx-card-shadow: 0 28px 60px -16px rgba(0, 0, 0, 0.78), 0 4px 14px rgba(0, 0, 0, 0.46)`
- `--vfx-fg: #F3F5FA`、`--vfx-fg-muted: #9BA3B8`、`--vfx-fg-subtle: #7A8399`
- `--vfx-well: #0B0C10`、`--vfx-well-border: rgba(255, 255, 255, 0.08)`、`--vfx-well-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.52)`
- `--vfx-pill-active-bg: #222632`、`--vfx-pill-active-border: rgba(255, 255, 255, 0.13)`
- `--vfx-btn-bg: #1C1F28`、`--vfx-btn-hover-bg: #252A36`、`--vfx-btn-border: rgba(255, 255, 255, 0.10)`
- `--vfx-accent: #2563EB`、`--vfx-accent-fg: #FFFFFF`、`--vfx-needle: #3B82F6`、`--vfx-needle-glow: rgba(59, 130, 246, 0.48)`、`--vfx-origin: #F59E0B`、`--vfx-focus-ring: rgba(96, 165, 250, 0.62)`
- `--vfx-readout-zero-bg: #2A303E`、`--vfx-readout-zero-fg: #E2E8F0`
- `--vfx-tick-major: rgba(241, 245, 249, 0.72)`、`--vfx-tick-mid: rgba(241, 245, 249, 0.40)`、`--vfx-tick-minor: rgba(241, 245, 249, 0.21)`、`--vfx-tick-label: #8E97AB`

**浅色 (`light`)**：
- `--vfx-bg: #EBEEF3`、`--vfx-card: #FFFFFF`、`--vfx-card-border: rgba(15, 23, 42, 0.09)`
- `--vfx-card-shadow: 0 22px 48px -16px rgba(15, 23, 42, 0.14), 0 4px 12px -2px rgba(15, 23, 42, 0.06)`
- `--vfx-fg: #14171F`、`--vfx-fg-muted: #525B6D`、`--vfx-fg-subtle: #667085`
- `--vfx-well: #EFF2F6`、`--vfx-well-border: rgba(15, 23, 42, 0.08)`、`--vfx-well-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.06)`
- `--vfx-pill-active-bg: #FFFFFF`、`--vfx-pill-active-border: rgba(15, 23, 42, 0.09)`
- `--vfx-btn-bg: #F3F5F9`、`--vfx-btn-hover-bg: #E7EBF2`、`--vfx-btn-border: rgba(15, 23, 42, 0.10)`
- `--vfx-accent: #2563EB`、`--vfx-accent-fg: #FFFFFF`、`--vfx-needle: #2563EB`、`--vfx-needle-glow: rgba(37, 99, 235, 0.34)`、`--vfx-origin: #D97706`、`--vfx-focus-ring: rgba(37, 99, 235, 0.52)`
- `--vfx-readout-zero-bg: #525B6D`、`--vfx-readout-zero-fg: #FFFFFF`
- `--vfx-tick-major: rgba(15, 23, 42, 0.60)`、`--vfx-tick-mid: rgba(15, 23, 42, 0.34)`、`--vfx-tick-minor: rgba(15, 23, 42, 0.18)`、`--vfx-tick-label: #525B6D`

## 3. 页面布局与精确几何

- **居中舞台 `.vfx-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--vfx-bg); overflow-x: clip;`
- **主编辑器卡片 `.vfx-card`**：`width: 100%; max-width: 504px; border-radius: 24px; padding: 13px 16px 14px; background: var(--vfx-card); border: 1px solid var(--vfx-card-border); box-shadow: var(--vfx-card-shadow); display: flex; flex-direction: column; gap: 11px;`
- **顶部工具栏 `.vfx-header`**（`min-height: 28px; display: flex; align-items: center; justify-content: space-between; gap: 10px;`）：
  - 左侧 `.vfx-title-group`：`7px` 状态圆点 `.vfx-status-dot`（强度 `> 0` 亮蓝、`0` 置灰）+ 大写短标 `Frame FX`（`11px; font-weight: 700; letter-spacing: 0.08em;`）+ `/` + 当前效果名（`12px; font-weight: 500;`）。
  - 右侧 `.vfx-actions`（`gap: 6px`）：`Compare (hold)` 按住对比前后钮（带分屏内联 SVG 图标，`height: 28px; border-radius: 8px;`）与 `Reset` 归零复位钮（带回旋箭头内联 SVG 图标，强度为 `0` 时禁用）。
- **16:9 程序化 Canvas 预览区 `.vfx-viewport`**：
  - `position: relative; width: 100%; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; border: 1px solid var(--vfx-viewport-border);`
  - 内含 `<canvas class="vfx-canvas" width="640" height="360">`（100% 确定性绘制，零 `Math.random()`）。
  - **底图场景（暮色粗野主义拱门与钴蓝水景）**：
    - 暮色渐变天空（深色 `#090F26 → #18244B → #4D395F → #C96342 → #F5AE5C` 与 12 枚微星；浅色 `#233F73 → #4F6FA6 → #B08592 → #EE9C62 → #FCD997` 与淡云丝）；
    - 拱门正中暖光落日球体（`cx=320, cy=148, r=47`，叠加径向光晕）；
    - 地平线（`y=222`）远处几何体块剪影与暖色薄雾；
    - 钴蓝水池（`y=222..360`）配 26 条确定性正弦分布的金橙波光倒影及细微水平水纹；
    - 三层内收阶梯式粗野主义混凝土拱门（外半径 `132`、中半径 `114`、内半径 `98`，圆心 `(320, 178)`），内拱缘附暖色轮廓高光，外墙绘混凝土模板接缝与对拉螺栓点，底部两侧配透视混凝土步道台基。
  - **右下角状态浮标 `.vfx-hud-meta`**：`bottom: 9px; right: 10px; height: 20px; padding: 0 7px; border-radius: 5px; font-family: var(--vfx-font-mono); font-size: 10px;`，实时显示如 `CHROMATIC · 64%`（按住 Compare 时显示 `ORIGINAL · 0%`，同时左上角显示带琥珀点的 `Original` 浮标 `.vfx-hud-badge`）。
- **5 档视觉特效选择条 `.vfx-fx-bar`**（`role="tablist"`, `display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 2px; padding: 3px; border-radius: 12px;`）：
  - 底层弹簧滑块高亮 `.vfx-fx-indicator`（`border-radius: 9px;`，同心圆角 `12 - 3 = 9px`，弹簧 `k=360, d=30` 追踪激活胶囊的 `offsetLeft` 与 `offsetWidth`）。
  - 5 个胶囊按钮 `.vfx-fx-pill`（`height: 30px; font-size: 11px; gap: 5px;`，各自配 13×13 内联 SVG 图标）：`Chromatic` (`chromatic`)、`Halftone` (`halftone`)、`Prism Blur` (`bloom`)、`Film Grain` (`grain`)、`Duotone` (`duotone`)。
  - 窄屏（`@media (max-width: 480px)`）：胶囊改为纵向图标+10px 文字布局（`height: 42px`）并隐藏顶栏斜杠副标题，保证 390px 宽度零横向溢出。
- **底部精密水平刻度擦洗轨 `.vfx-scrubber-section`**（`padding-top: 26px; position: relative;`）：
  - 顶部居中悬浮读数胶囊 `.vfx-readout-pill`（`height: 22px; min-width: 48px; padding: 0 9px; border-radius: 9999px; font-family: var(--vfx-font-mono); font-size: 11px; font-weight: 500; tabular-nums;`）：`> 0%` 为亮蓝实底白字，`0%` 切中性灰底；拖动及弹簧收敛期间跟随 `(displayAmount - targetAmount)` 轻微水平浮动偏移，静止精准居中于指针正上方。
  - 嵌入式刻度槽 `.vfx-scrubber-track`（`height: 44px; border-radius: 12px; role="slider"; touch-action: none;`）：
    - 内部 `.vfx-ruler-viewport` 配左右边缘渐隐遮罩（`mask-image: linear-gradient(90deg, transparent 0%, #000 13%, #000 87%, transparent 100%)`）；
    - `.vfx-ruler-strip`（`left: 50%`）生成 **41 条精细刻度**（`0..40`，间距 `10px`，总跨度 `400px`）：`i=0` 为 `2px` 宽琥珀色零点基准线（`--vfx-origin`），每 4 格主刻度（`16px` 高），每 2 格中刻度（`11px` 高），其余细刻度（`7px` 高）；每 8 格（`0, 20, 40, 60, 80, 100`）底部配 `9px` 等宽刻度数字；
    - 中央固定蓝色播放指针 `.vfx-needle`（`width: 2.5px; height: 22px; top: 3px;` + 顶部 `6×4px` 倒三角尖端）。

## 4. 5 种实时 Canvas 特效算法（随 `amount` 0–100% 真实变换像素）

1. **`chromatic`（Chromatic）**：像素级水平与径向 RGB 通道分离（红通道向左偏移、蓝通道向右偏移，边缘径向增强）+ 微对比提升与柔和光学暗角。
2. **`halftone`（Halftone）**：混合编辑级印刷底色后，在错行点阵网格（步长随强度 `4.5–9.5px` 变化）上按像素亮度映射圆形网点半径并保留场景色相。
3. **`bloom`（Prism Blur）**：抽取高亮像素至 `160×90` 离屏辉光缓冲，叠加多层 `screen` 混合发光、左右错位棱镜重影及穿日水平变形光斑条。
4. **`grain`（Film Grain）**：基于确定性整型空间哈希生成亮度加权 35mm 颗粒，叠加抬升哑光暗部、暖高光/冷阴影胶片曲线与暗角。
5. **`duotone`（Duotone）**：计算感知亮度并施以 S 曲线对比塑形，映射至深钴蓝（`#0D1236`）→ 靛紫品红（`#A22A8A`）→ 暖金高光（`#FFE082`）三段双色调并与原图按强度线性混合。

## 5. 交互、物理惯性与零空转门禁

- **指针拖拽惯性 + 弹簧落定**：水平向左拖动刻度条将更高数值拉至中心指针下（与视觉刻度 1:1 跟手），松手依据释放速度投影惯性目标并经阻尼弹簧（`k = 340, d = 28`）平滑吸附至整数百分比；轻点轨道按相对中心偏移平滑跳变；双击轨道归零。
- **键盘与无障碍**：`ArrowLeft`/`ArrowRight` 步进 `1%`、`Shift+Arrow` 步进 `10%`、`Home`/`End` 跳至 `0%`/`100%`、`1–5` 切换 5 种特效、`R` 归零、按住 `Compare (hold)` 按钮或键盘 `C` 查看原图；所有控件具备 `:focus-visible` 焦点环，悬停态限定在 `@media (hover: hover) and (pointer: fine)`。
- **零空转与降级**：初始加载、`?static=1`、`prefers-reduced-motion: reduce` 及弹簧收敛后严格 **0 空转 `rAF`**。

## 6. URL 参数与封面验证

- 支持 `?theme=light|dark`、`?static=1`、`?fx=chromatic|halftone|bloom|grain|duotone`（默认 `chromatic`）、`?amount=0..100`（默认 `64`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），查询串 `?theme=dark&fx=chromatic&amount=64&static=1`。
