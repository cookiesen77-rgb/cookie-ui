# 弹性建筑对照滑块（Before After Slider）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或图标 CDN），改写自 beUI Before After Slider（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/before-after-slider`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- `JetBrains Mono`：`wght@400;500`
- CSS 变量栈：
  - `--bas-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--bas-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点 `.bas-font-warm`（覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500`）并在脚本初始化时调用 `document.fonts.load(...)`。
- 所有使用 `font-variant-numeric: tabular-nums` 的规则块内必须同行注明 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌与双主题（全部使用 `.bas-` / `--bas-` 前缀）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（禁止 `?scheme=`）与 `?static=1`，运行时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。含 `[hidden] { display: none !important; }`。

- **浅色**：
  - `--bas-bg: #f6f5f2`，`--bas-surface: #ffffff`，`--bas-surface-subtle: #eceae5`，`--bas-surface-hover: #e4e1da`
  - `--bas-fg: #18181b`，`--bas-muted-fg: #666560`，`--bas-border: rgba(24, 24, 27, 0.1)`，`--bas-border-strong: rgba(24, 24, 27, 0.22)`
  - `--bas-frame-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), 0 12px 32px -12px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(15, 23, 42, 0.08)`
  - `--bas-pill-active-bg: #18181b`，`--bas-pill-active-fg: #fafafa`，`--bas-focus-ring: #18181b`
  - `--bas-dot-wire: #1d64a8`，`--bas-dot-render: #c96842`
- **深色**：
  - `--bas-bg: #121316`，`--bas-surface: #1b1d22`，`--bas-surface-subtle: #23262d`，`--bas-surface-hover: #2c303a`
  - `--bas-fg: #f4f4f5`，`--bas-muted-fg: #9c9ea6`，`--bas-border: rgba(255, 255, 255, 0.1)`，`--bas-border-strong: rgba(255, 255, 255, 0.22)`
  - `--bas-frame-shadow: 0 1px 2px rgba(0, 0, 0, 0.45), 0 18px 40px -16px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.1)`
  - `--bas-pill-active-bg: #f4f4f5`，`--bas-pill-active-fg: #121316`，`--bas-focus-ring: #f4f4f5`
  - `--bas-dot-wire: #60b8ff`，`--bas-dot-render: #eb9368`

## 3. 页面布局与控件几何

- **居中舞台 `.bas-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 20px 24px;`（`<= 480px` 缩至 `16px 14px`）。
- **外壳 `.bas-shell`**：`width: 100%; max-width: 640px; min-width: 0; display: flex; flex-direction: column; gap: 12px;`。
- **对照主视口 `.bas-frame`**：`position: relative; isolation: isolate; width: 100%; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 16px;`（`<= 480px` 为 `12px`），`background: #081c36; box-shadow: var(--bas-frame-shadow); touch-action: pan-y; cursor: ew-resize;`（拖拽态 `data-dragging="true"` 切 `cursor: grabbing`）。
  - 底层 `.bas-layer-after`（Rendered）与上层 `.bas-layer-before`（Wireframe，经动态 `clip-path` 裁切）均绝对铺满 `inset: 0`，内含同几何 `viewBox="0 0 800 500"` SVG（`preserveAspectRatio="xMidYMid slice"`）。
  - **浮动角标 `.bas-badge`**（`top: 12px`，左 `left: 12px` 显示 `"Wireframe"` 配 `#7dd3fc` 光点，右 `right: 12px` 显示 `"Rendered"` 配 `#f5b971` 光点）：`height: 26px; padding: 0 10px; border-radius: 9999px; background: rgba(10, 18, 30, 0.56); border: 1px solid rgba(255, 255, 255, 0.16); color: #f8fafc; font-size: 12px; font-weight: 500; backdrop-filter: blur(8px);`。
    - 随分割线位置 `p` 平滑渐隐：左标 `opacity = clamp((p - 8) / 14, 0, 1)`，右标 `opacity = clamp((92 - p) / 14, 0, 1)`。
  - **弹性弯曲分割线 `.bas-divider-svg`**：`viewBox="0 0 100 100" preserveAspectRatio="none"`，两条同路径 `vector-effect="non-scaling-stroke"` 二次贝塞尔曲线：外晕 `rgba(0, 0, 0, 0.22)` 线宽静止 `4` / 拖拽 `5.5`；内芯 `#ffffff` 线宽静止 `2` / 拖拽 `3.5`。
  - **圆形触感手柄 `.bas-handle`**（套在全宽 `translate3d(p%, 0, 0)` 轨道 `.bas-handle-track` 与 `top: 50%; left: 0; transform: translate(-50%, -50%)` 锚点内）：
    - `width: 40px; height: 40px; border-radius: 9999px; background: #ffffff; color: #171717; box-shadow: 0 0 0 1px rgba(0,0,0,0.14), 0 4px 14px rgba(0,0,0,0.24), 0 1px 3px rgba(0,0,0,0.16);`
    - 携带 `role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-orientation="horizontal"` 与实时 `aria-valuenow` / `aria-valuetext`。
    - 内嵌左右双尖角（`14×14px` SVG，`stroke-width="2.5"`，左 `M15 18l-6-6 6-6` `margin-right: -3px`，右 `M9 18l6-6-6-6` `margin-left: -3px`）。
- **底栏 `.bas-controls`**：`display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 32px; padding: 0 2px;`（`<= 480px` 允许 `flex-wrap: wrap`）。
  - 左侧实时读数 `.bas-readout`：`Wireframe 48%`（蓝点 `--bas-dot-wire`）+ `1px×12px` 分隔线 + `Rendered 52%`（陶土点 `--bas-dot-render`），数字使用 `JetBrains Mono` 500 + `tabular-nums`。
  - 右侧快捷预设胶囊组 `.bas-presets`（`padding: 3px; border-radius: 9999px; background: var(--bas-surface-subtle); border: 1px solid var(--bas-border)`）：三个按钮 `25%` / `50%` / `75%`（`height: 24px; min-width: 42px; padding: 0 10px; font-family: var(--bas-font-mono); font-size: 11px; tabular-nums`），当 `Math.round(pos) === preset` 时切 `aria-pressed="true"` 实心高对比态。

## 4. 像素级对齐的原创建筑双层 SVG（`viewBox="0 0 800 500"`，零外链图）

两层共享完全一致的建筑几何坐标（中轴 `x = 400`，地平基准 `y = 374`）：
1. **左右翼柱廊**：左翼墙体 `x=46..218, y=234..374`（檐口 `x=40..218, y=218..230`，底座 `x=44..218, y=366..374`），含两道半圆拱门 `M 68 374 L 68 286 A 29 29 0 0 1 126 286 L 126 374` 与 `M 144 374 L 144 286 A 29 29 0 0 1 202 286 L 202 374`；右翼对称 `x=582..754`，两道拱门 `x=598..656` 与 `x=674..732`。
2. **中央肋骨穹顶与鼓座**：
   - 半椭球穹顶：`M 236 178 A 164 112 0 0 1 564 178 Z`（底宽 `328`，顶高 `y=66`），内含 6 条对称经线肋（`rx = 134, 96, 52` 至顶 `400,66`）与 3 条纬线环（`y = 152, 124, 96`），顶部采光亭 `x=382..418, y=54..68` 与尖顶圆珠 `(400, 35, r=3)`。
   - 鼓座与主立面：鼓座 `x=224..576, y=178..202`（檐条 `x=218..582, y=174..180`），主墙体 `x=218..582, y=202..374`，两侧壁柱 `x=232..254` 与 `x=546..568`。
   - 中央大拱门：外拱券 `r=116`（`x=284..516, springline y=326`），内主拱洞 `r=108`（`M 292 374 L 292 326 A 108 108 0 0 1 508 326 L 508 374 Z`），内退堂小拱 `r=68`（`x=332..468, springline y=332`）。
3. **悬浮核心球体与斜环**：球心 `(400, 276)` 半径 `r=56`；倾斜环 `cx=400, cy=276, rx=78, ry=19, transform="rotate(-14 400 276)"`；球体地面投影椭圆 `(388, 389, rx=52, ry=8)`。
4. **三级台基与前景镜面水池**：三级阶梯 `y=374..404`（宽 `x=210..590`、`196..604`、`182..618`）；石材池沿梯形 `(266,408)-(534,408)-(604,494)-(196,494)`，水面梯形 `(276,414)-(524,414)-(588,486)-(212,486)`，透视地砖辐射线连接地平 `x=126, 218, 278, 522, 582, 674` 与横线 `y=398, 426, 460`。

- **左层（Wireframe 普鲁士蓝图）**：
  - 背景线性渐变 `#071A34 → #0B274C → #06162C` 叠加 `20px` 细网格（`#7CC4FA` 0.09）与 `80px` 主网格（`#8BD0FF` 0.2）、外图框 `14,14,772,472`、同心圆规辅助圆（`r=108, 164`）、45° 斜剖面影线图案（`#7DD3FC` 0.24）。
  - 线条色系 `#F0F9FF` / `#E0F2FE` / `#BAE6FD` / `#93C5FD`，配 `JetBrains Mono` 技术标注：左侧竖向标高 `14.40 m`（`x=30, y=66..374`）、穹顶上方半径 `R 8.20 m`（`y=46`）、球径引出线 `(354,244)→(214,146)→(132,146)` 标 `Ø 4.80 m`、左下角图签盒（`x=26, y=446, 166×30`）`SOLSTICE PAVILION` / `SEC. A-A · SCALE 1:50`。
- **右层（Rendered 黄金时刻实景）**：
  - 晴空渐暖线性渐变 `#194E96 → #2D71BC → #6DA6D6 → #E7BE96 → #F6D5A9` 叠右上日光晕（`#FFF4D6` 0.46）与远山剪影；
  - 建筑立面使用日光陶土红渐变（主面 `#E7936B → #D4744F → #B05336`、穹顶 `#F8CE9F → #E48F64 → #BA5A3B → #762F22`）、暖洞石檐口与阶梯（`#FAF0E1 → #E7D4BC → #C8AF92`）、深红棕拱洞阴影与斜射阳光束、向右下方投射的柔和建筑体积影（`#4A2524` 0.34→0.06）、蔚蓝镜面水池倒影及波纹；
  - 悬浮球体为深钴蓝渐变（`#FFEBB8 → #7CB5F5 → #255AA8 → #122B5B`）叠下方暖陶土反光与右上高光点，绕以前后遮挡分层的拉丝黄铜斜环（`#8A5E2B → #E8BE74 → #FFF1C2 → #C99244 → #6F491E`）。

## 5. 弹簧物理、弹性弯曲与交互

- **弹簧参数**：
  - `SPRING_LAYOUT`（点击视口任意处 / 预设胶囊 / 键盘跳转）：`stiffness: 360, damping: 32, mass: 0.6`
  - `SPRING_MOUSE`（分割线速度弯曲回弹）：`stiffness: 200, damping: 15, mass: 0.3`
  - `SPRING_PRESS`（手柄悬停/拖拽缩放、尖角张开与分割线加粗）：`stiffness: 500, damping: 30, mass: 0.6`
- **绳索弯曲算法**：`BEND_SPEED = 250`（%/s）、`BEND_MAX = 0.12`。由当前位置速度推导 `bendTarget = clamp(vel / 250, -1, 1)` 经 `SPRING_MOUSE` 过滤得 `bend`，计算 `trailPx = bend * 0.12 * frameH`，使上层 `clip-path` 为 `path("M0 0 L(mid-trailPx) 0 Q(mid+trailPx) (h/2) (mid-trailPx) h L0 h Z")`，分割线 SVG 路径同步绘制 `M(p-trailPct) 0 Q(p+trailPct) 50 (p-trailPct) 100`。
- **交互与手势**：
  - 抓手柄（距离分割线 `<= 20px`）保留抓取偏移不跳动；点框内其余位置用 `SPRING_LAYOUT` 滑移过去；触屏 `TOUCH_SLOP = 6px`，竖滑放行页面滚动，横拖锁定拖拽，轻点直接滑移。
  - 手柄悬停缩放 `1.04`、拖拽缩放 `1.08`；左右尖角张开 `rest: 0, hover: 1.5px, drag: 3px`（仅精细悬停设备触发 hover）。
  - 键盘焦点落于 `role="slider"`：`ArrowLeft/Down` `-1%`、`ArrowRight/Up` `+1%`（按住 `Shift` 步进 `10%`）、`PageUp/PageDown` `±10%`、`Home` `0%`、`End` `100%`。
- **静默与降级**：`prefers-reduced-motion: reduce` 或 `?static=1` 下弯曲为 `0`、直跳定位、零动画；静止、收敛与 `?static=1` 下严格 `0` 空转 `rAF`；响应 `cui:pause` / `cui:resume`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?pos=0..100`（默认 `50`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&pos=48`，浅色模式。
