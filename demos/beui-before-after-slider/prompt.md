# 弹性建筑对照滑块（Before After Slider）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 图标 CDN），改写自 beUI Before After Slider（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/before-after-slider`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- CSS 变量栈：
  - `--bas-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点 `.bas-font-warm`（覆盖 `Inter 400/500/600`）并在脚本初始化时调用 `document.fonts.load(...)`。

## 2. 颜色令牌与双主题（全部使用 `.bas-` / `--bas-` 前缀）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本仅读取 `?theme=light|dark` 与 `?static=1`，运行时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。含 `[hidden] { display: none !important; }`。

- **浅色（静谧画廊舞台）**：
  - `--bas-bg: #f5f4f0`，`--bas-fg: #18181b`，`--bas-frame-bg: #0c1f3a`
  - `--bas-frame-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), 0 18px 42px -18px rgba(15, 23, 42, 0.2), 0 0 0 1px rgba(15, 23, 42, 0.07)`
- **深色（静谧画廊舞台）**：
  - `--bas-bg: #0f1012`，`--bas-fg: #f4f4f5`，`--bas-frame-bg: #0c1f3a`
  - `--bas-frame-shadow: 0 1px 2px rgba(0, 0, 0, 0.48), 0 22px 48px -18px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.09)`

## 3. 页面布局与控件几何

纯安静画廊舞台，**仅**居中呈现干净的 3:2 圆角对照视口（不堆砌冗余底部读数条或百分比预设按钮）：

- **居中舞台 `.bas-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px;`（`<= 480px` 缩至 `16px`）。
- **对照主视口 `.bas-frame`**：`position: relative; isolation: isolate; width: min(860px, 90vw); aspect-ratio: 3 / 2; overflow: hidden; border-radius: 18px;`（`<= 480px` 为 `14px`），`background: var(--bas-frame-bg); box-shadow: var(--bas-frame-shadow); touch-action: pan-y; cursor: ew-resize;`（拖拽态 `data-dragging="true"` 切 `cursor: grabbing`）。
  - **双层像素对齐超现实实景与蓝图（3:2 比例 WebP 原创配图）**：
    - 底层 `.bas-layer-after`：中画幅胶片质感的超现实建筑摄影——暖砂岩浸水新古典柱廊与拱门正中悬浮着一只巨型白瓷茶杯，向镜面浅水倾泻金色午后积云瀑布，对称构图、克制日影、无文字水印。
    - 上层 `.bas-layer-before`：与底层同一机位、建筑线条和茶杯云瀑轮廓像素级对齐的普鲁士深靛蓝晒建筑制图蓝图（细白线稿与建筑排线），通过动态 `clip-path` 随分割线同步弯曲裁切。
    - 两张 `<img>` 均设 `width: 100%; height: 100%; object-fit: cover; display: block; draggable="false"` 及完整语义 `alt`。
  - **浮动半透明角标 `.bas-badge`**（`top: 14px`，左 `left: 14px` `"Blueprint"`，右 `right: 14px` `"Photograph"`）：`height: 26px; padding: 0 11px; border-radius: 9999px; background: rgba(10, 14, 22, 0.46); border: 1px solid rgba(255, 255, 255, 0.14); color: #ffffff; font-size: 12px; font-weight: 500; backdrop-filter: blur(8px);`。
    - 随分割线位置 `p` 平滑渐隐：左标 `opacity = clamp((p - 8) / 14, 0, 1)`，右标 `opacity = clamp((92 - p) / 14, 0, 1)`。
  - **弹性弯曲分割线 `.bas-divider-svg`**：`viewBox="0 0 100 100" preserveAspectRatio="none"`，两条同路径 `vector-effect="non-scaling-stroke"` 二次贝塞尔曲线：外晕 `rgba(0, 0, 0, 0.18)` 线宽静止 `4` / 拖拽 `5.5`；内芯 `#ffffff` 线宽静止 `2` / 拖拽 `3.5`。
  - **圆形触感手柄 `.bas-handle`**（套在全宽 `translate3d(p%, 0, 0)` 轨道 `.bas-handle-track` 与 `top: 50%; left: 0; transform: translate(-50%, -50%)` 锚点内）：
    - `width: 40px; height: 40px; border-radius: 9999px; background: #ffffff; color: #171717; box-shadow: 0 0 0 1px rgba(0,0,0,0.12), 0 4px 14px rgba(0,0,0,0.22), 0 1px 3px rgba(0,0,0,0.14);`
    - 携带 `role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-orientation="horizontal"` 与实时 `aria-valuenow` / `aria-valuetext`，以及清晰 `:focus-visible` 焦点环。
    - 内嵌左右双尖角（`14×14px` SVG，`stroke-width="2.5"`，左 `margin-right: -3px`，右 `margin-left: -3px`）。

## 4. 弹簧物理、弹性弯曲与交互

- **弹簧参数**：
  - `SPRING_GLIDE`（点击视口任意处 / 键盘跳转）：`stiffness: 360, damping: 32, mass: 0.6`
  - `SPRING_MOUSE`（分割线速度弯曲回弹）：`stiffness: 200, damping: 15, mass: 0.3`
  - `SPRING_PRESS`（手柄悬停/拖拽缩放、尖角张开与分割线加粗）：`stiffness: 500, damping: 30, mass: 0.6`
- **绳索弯曲算法**：`BEND_SPEED = 250`（%/s）、`BEND_MAX = 0.12`。由当前位置速度推导 `bendTarget = clamp(vel / 250, -1, 1)` 经 `SPRING_MOUSE` 过滤得 `bend`，计算 `trailPx = bend * 0.12 * frameH`，使上层 `clip-path` 为 `path("M0 0 L(mid-trailPx) 0 Q(mid+trailPx) (h/2) (mid-trailPx) h L0 h Z")`，分割线 SVG 路径同步绘制 `M(p-trailPct) 0 Q(p+trailPct) 50 (p-trailPct) 100`；速度收敛归零后恢复笔直 `inset(0 (100-p)% 0 0)` 并停止 `rAF`。
- **交互与手势**：
  - 抓手柄（距离分割线 `<= 20px`）保留抓取偏移不跳动；点框内其余位置用 `SPRING_GLIDE` 滑移过去；触屏 `TOUCH_SLOP = 6px`，竖滑放行页面滚动，横拖锁定拖拽，轻点直接滑移。
  - 手柄悬停缩放 `1.04`、拖拽缩放 `1.08`；左右尖角张开 `rest: 0, hover: 1.5px, drag: 3px`（仅精细悬停设备触发 hover）。
  - 键盘焦点落于 `role="slider"`：`ArrowLeft/Down` `-1%`、`ArrowRight/Up` `+1%`（按住 `Shift` 步进 `10%`）、`PageUp/PageDown` `±10%`、`Home` `0%`、`End` `100%`。
- **静默与降级**：`prefers-reduced-motion: reduce` 或 `?static=1` 下弯曲为 `0`、直跳定位、零动画；静止、收敛与 `?static=1` 下严格 `0` 空转 `rAF`；响应 `cui:pause` / `cui:resume`。

## 5. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?pos=0..100`（默认 `50`）。
- **封面验证参数**：视口 `1280×800`，URL `?pos=48&static=1`，浅色模式。
