# Prompt

> 技法参考 Cue 组件 GrassBuddy Morphing Fur Pet（https://www.cuedesign.space/?c=cue355），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖，**严禁 Three.js 或外链脚本**）：纯原生 WebGL Shell Fur（28 层同心体积绒毛着色器 + Canvas 2D 降级）渲染一只可爱蓬松的 3D 毛绒宠，悬浮在柔和椭圆形落地柔影之上，支持在 11 种 3D 立体形态之间连续平滑形变（含对应毛色渐变、眼神表情与标尺指针强调色）。主体两侧配圆形左右切形箭头，下方配形态读数与带居中彩色指针的 81 根刻度尺标尺，支持滚轮连续滚动切形、拖拽标尺实时插值、拖拽宠体 3D 旋转与点击弹跳眨眼。

## 字体、颜色与浅/深双主题

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased;`。
- 精确字号 / 字重 / 行高 / 字距：
  - 形态名称 `.pet-name`（`<b>`，如 `Block`）：`17px` / `500` / `line-height: 20px` / `letter-spacing: -0.17px`（`-0.01em`）。
  - 序号读数 `.pet-count`（`<span>`，如 `01 / 11`）：`12px` / `500` / `line-height: 15px` / `letter-spacing: 0.48px`（`0.04em`），`font-variant-numeric: tabular-nums;`。
  - 刻度尺主标签 `.pet-tk em`：`11px` / `500` / `line-height: 14px` / `letter-spacing: 0.22px`（`0.02em`），`font-style: normal;`。
- 颜色 Token（严禁使用 `--ink-*` 变量名，统一用 `--bg` / `--fg` / `--fg-rgb` / `--muted` / `--surface` / `--accent`）：
  - 浅色主题（默认）：`--bg: #ffffff`、`--fg: #24311c`（`rgb(36, 49, 28)`）、`--fg-rgb: 36, 49, 28`、`--muted: #7c8370`、`--surface: #f5f7f3`、`--accent: #5cc21c`（随当前形态平滑过渡）。
  - 深色主题（`@media (prefers-color-scheme: dark)`）：`--bg: #111113`、`--fg: #eef3ea`、`--fg-rgb: 238, 243, 234`、`--muted: #98a190`、`--surface: rgba(255, 255, 255, 0.08)`（落地投影自适应暗底不出现白块晕边）。
  - `:focus-visible` 焦点环：`outline: 2px solid var(--accent); outline-offset: 3px;`。

## 布局与精确几何（`960×600` 封面与 `1440×900` / `390×844` 零溢出）

- 舞台 `.pet-backdrop`：`min-height: 100vh; min-height: 100dvh; width: 100%; background: var(--bg); color: var(--fg); padding: 32px 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box; overflow-x: hidden;`
- 顶部展示行 `.pet-row`：`width: 100%; display: flex; align-items: center; justify-content: center; gap: clamp(10px, 3vw, 28px);`
  - **左右圆形切形钮 `.pet-arrow`**（`.is-prev`、`.is-next`）：`width: 46px; height: 46px; border: 0; border-radius: 50%; flex-shrink: 0; display: grid; place-items: center; background: transparent; color: var(--fg); box-shadow: inset 0 0 0 1px rgba(var(--fg-rgb), 0.14); cursor: pointer;`（首项左钮 / 末项右钮 `disabled` 时 `color: rgba(var(--fg-rgb), 0.25);`），内含 `18×18` 自绘描边尖括号 SVG（`stroke-width="1.8"`）。
  - **3D 舞台容器 `.pet-stage`**：`position: relative; width: min(380px, calc(100vw - 147.4px)); height: min(380px, calc(100vw - 147.4px)); flex-shrink: 0;`（`960×600` 与 `1440×900` 下精确 `380×380px`，`390×844` 下精确 `242.6×242.6px`）。
  - `<canvas class="pet-canvas">`：`position: absolute; inset: 0; width: 100%; height: 100%; display: block;`（缓存宽高从 `0` 起算，按 `Math.round(rect.width * dpr)` 同步像素尺寸，防 1x DPR 跳过首帧）。
- **底部刻度尺选择器 `.pet-picker`**（`width: min(520px, 100%); margin-top: 6px; display: flex; flex-direction: column; align-items: stretch;`）：
  - 读数行 `.pet-read`：`display: flex; align-items: baseline; justify-content: center; gap: 10px; height: 20px; margin-bottom: 14px;`（`<b>Block</b>` + `<span>01 / 11</span>`）。
  - 刻度轨道 `.pet-track`（`role="slider"`, `tabindex="0"`, `aria-valuemin="1"`, `aria-valuemax="11"`）：
    - `position: relative; width: 100%; height: 58px; overflow: hidden; cursor: grab; user-select: none;`
    - 左右边缘渐隐：`mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);`
    - `.pet-ticks`（`position: absolute; top: 0; left: 50%; width: 0; height: 58px; transition: transform 0.55s cubic-bezier(0.22, 1.2, 0.36, 1);`，`shape=0` 时 `translateX(0px)`，每推进一格左移 `-76px`）：
      - 共 **`81` 根刻度线**（`i = 0..80`，相邻间距 `9.5px`，每 8 格 `76px` 为 1 个主刻度）：
        - 主刻度（`i % 8 === 0`，11 根）：`top: 4px; width: 1.5px; height: 22px; margin-left: -0.75px; border-radius: 1px; background: rgba(var(--fg-rgb), 0.55);`，下方 `top: 30px` 居中悬停标签 `<em>`（当前项 `.is-on` 色 `var(--fg)`，其余 `var(--muted)`）。
        - 中刻度（`i % 8 === 4`）：`top: 4px; width: 1.5px; height: 13px; background: rgba(var(--fg-rgb), 0.30);`
        - 小刻度（其余）：`top: 4px; width: 1.5px; height: 8px; background: rgba(var(--fg-rgb), 0.22);`
    - 左右边缘柔糊带 `.pet-blur.is-l` / `.is-r`：宽 `34%`、高 `58px`，`backdrop-filter: blur(2px); mask-image: linear-gradient(90deg, #000, transparent); pointer-events: none;`（右侧水平镜像）。
    - **居中彩色指针 `.pet-needle`**：`position: absolute; top: 0; left: 50%; width: 3px; height: 30px; margin-left: -1.5px; border-radius: 2px; background: var(--accent); transition: background 0.4s ease; pointer-events: none; z-index: 3;`；顶部 `::before` 实心圆头（`width: 9px; height: 9px; border-radius: 50%; top: -1px; left: -3px; background: inherit;`）。

## 3D 体积绒毛宠与 11 形态精确视觉参数（`?shape=0&static=1` 封面态）

- **11 种形态顺序、配色、指针色与表情眼**：
  1. `Block`（圆角超椭球方块，底 `#327d10` / 中 `#74d424` / 尖 `#c8f666`，指针 `#5cc21c`，双竖白椭圆大眼）
  2. `Pill`（横圆胶囊，底 `#227a48` / 中 `#4cc978` / 尖 `#a8f2b8`，指针 `#2563eb`，双竖椭圆眼）
  3. `Puff`（三瓣软云，底 `#567c6c` / 中 `#93bfa9` / 尖 `#d9efe3`，指针 `#eab308`，慵懒横扁眼）
  4. `Bloom`（五瓣圆花，底 `#947459` / 中 `#d7bca2` / 尖 `#f7eadc`，指针 `#8b5cf6`，开心弯月笑眼 `^ ^`）
  5. `Dew`（饱满水滴，底 `#86455d` / 中 `#c97896` / 尖 `#f5c8da`，指针 `#f97316`，微倾竖椭圆眼）
  6. `Wedge`（圆角三角，底 `#b84409` / 中 `#f97316` / 尖 `#ffc78e`，指针 `#ef4444`，八字斜椭圆眼）
  7. `Heart`（饱满爱心，底 `#a62620` / 中 `#f05044` / 尖 `#ffaca4`，指针 `#ec4899`，左圆右眯眨眼）
  8. `Spark`（五角星，底 `#b33565` / 中 `#f46b9a` / 尖 `#ffc4db`，指针 `#ea580c`，兴奋尖角眼 `< >`）
  9. `Orb`（蓬松圆球，底 `#b55e54` / 中 `#f59789` / 尖 `#ffddd6`，指针 `#14b8a6`，大圆眼）
  10. `Pointer`（胖右箭头，底 `#348596` / 中 `#6cc8d8` / 尖 `#cef5fc`，指针 `#0ea5e9`，双竖椭圆眼）
  11. `Peak`（圆润金字塔，底 `#4e51b5` / 中 `#8c8ef2` / 尖 `#dadbff`，指针 `#d946ef`，小圆点眼）
- **纯原生 WebGL Shell Fur 渲染与 `Block` 精确相机/着色器参数（`?shape=0&static=1` 封面态）**：
  - **相机、姿态与占幅**：透视投影 `fov = 34°`（`near = 0.4, far = 15.0`），宠体世界位移 **`uOffset = [0, +0.06, -4.32]`**，默认 3/4 视角欧拉角 **`yaw = -0.35 rad, pitch = +0.16 rad`**（`R = Rx(pitch) * Ry(yaw)`）。`Block` 基础几何采用圆角盒 SDF **`sdRoundBox(p, vec3(0.37, 0.36, 0.37), 0.22)`**（半宽约 `0.59` + `furLen = 0.165`），在 `380×380` 画布中居于偏上中心（宽约占画布 63%），上方与下方留白充裕，绝不遮挡落地阴影。
  - **柔和椭圆形落地柔影**：首道绘制（关闭深度测试），NDC 中心 **`(0.0, -0.66)`**、NDC 半轴 **`(0.56 * shadowW, 0.16)`**（`Block` 下 `shadowW = 0.96`），衰减公式 `pow(1.0 - r^2, 2.5)`；浅色主题着色为极淡苔绿灰 `rgb(0.11 + base.r*0.1, 0.14 + base.g*0.1, 0.10 + base.b*0.1)`、中心不透明度 **`0.115`**（深色主题用 `mid * 0.14`、不透明度 `0.34`）。
  - **32 层同心 Shell Fur 细密草绒着色器**：构建 `64 × 44` UV 球共享拓扑并预计算 11 种 3D SDF 表面点位与法线，按 **`32` 层同心壳层**（`s = 0..31`，`t = s / 31`；第 0 层 `depthMask(true)` 写实心核心深度，其余半透明层 `depthMask(false)` 由内向外用预乘混合 `ONE, ONE_MINUS_SRC_ALPHA` 叠加）沿法线挤出 `furLen = 0.165`（叠加轻度切向梳毛与世界重力垂落 `vec3(0, -0.20, 0) * t^2 * localLen`）。
    - **高频无极点 3D Worley 毛束场**：将单位球面种子方向放大 **`28.5` 倍**（`gp = normalize(vSeed) * 28.5`）做 8 邻域晶格搜索，以切面距离 `length(diff - sDir*dot(diff,sDir)) + abs(dot(diff,sDir)) * 0.32` 计算单束毛距；每束最大高度 `maxH = (0.56 + 0.44 * rnd.x) * (0.90 + 0.12 * clump)`，归一化高度 `h = t / maxH`，收尖半径 **`0.68 * (1.0 - 0.82 * pow(h, 0.86))`**，软边抗锯齿 `1.0 - smoothstep(radius * 0.36, radius, minDist)`，呈现细腻丰盈的嫩草绒毛而非粗圆锥簇。
    - **明亮柔光次表面光照（避免暗面发黑）**：双柔光 `L1 = normalize(-0.40, 0.72, 0.56)` 与 `L2 = normalize(0.50, -0.10, 0.86)` 均用半兰伯特包裹 `dot(N, L) * 0.5 + 0.5` 及天光 `skyWrap = 0.5 + 0.5 * N.y`；**亮度下限与 AO 区间**：`ao = mix(0.76, 1.12, pow(t, 0.48))`、`light = 0.64 + 0.42 * keyDiff + 0.16 * fillDiff + 0.10 * skyWrap`；毛色三段渐变 `mix(baseCol, midCol, smoothstep(0.0, 0.30, t))` → `mix(..., tipCol, smoothstep(0.18, 0.90, h))`，叠加丝绒边缘光 `+ mix(tipCol, vec3(1.0), 0.45) * pow(1.0 - max(dot(N, V), 0.0), 1.85) * (0.14 + 0.34 * pow(t, 0.75))`。
  - **独立 3D 切面 SDF 白眼盖片 + 眼周分毛**：
    - 绒毛顶点着色器在双眼前表锚点（`x = ±0.185, y = -0.055` 投射至 `+Z` 表面）周围半径 `uEyeSocketR = 0.145` 内将毛长温和收短至 `28%` 并向四周辐射分毛形成自然微凹眼窝；
    - 32 层绒毛绘制完毕后，再用**独立 3D 切面四边形着色器**（`depthMask(false)`、沿法线抬升 **`furLen * 0.56`** 浮于分毛眼窝之上）绘制清晰抗锯齿纯白 `#ffffff` SDF 竖向胶囊眼（边缘带微弱根部暗晕 `baseCol * 0.42`），确保在 3/4 视角下白眼轮廓锐利完整、绝不被周边绒毛遮挡。
  - 无 WebGL 时自动降级为 Canvas 2D 多层放射状绒毛簇 + 眼睛 + 投影渲染，确保零报错。

## 交互与 URL 定格参数

- 支持鼠标滚轮连续滚动切形、按住拖拽标尺实时连续插值形变并在松手时弹性吸附、点击左右圆形箭头或刻度标签跳转、悬停宠体视线追踪、拖拽宠体 3D 旋转回弹、点击宠体开心弹跳眨眼，以及键盘 `ArrowLeft`/`ArrowRight`/`Home`/`End` 操控与 `prefers-reduced-motion: reduce` 静态降级。
- **URL 参数**：`?shape=0..10`（或形态名）、`?static=1`（冻结浮动、旋转与眨眼于标准 3/4 帧）；封面截取采用 `960×600` + `?shape=0&static=1`。

English summary: a zero-dependency pure native WebGL 32-layer Shell Fur 3D morphing plush companion (`Inter` 400/500, with 2D Canvas fallback) centered on a clean light (`#ffffff`) / dark (`#111113`) stage above a soft elliptical floor shadow (NDC center `(0, -0.66)`, radii `(0.56 * 0.96, 0.16)`, `pow(1 - r^2, 2.5)`, light alpha `0.115`). Flanked by `46×46` circular chevron buttons (`gap: clamp(10px, 3vw, 28px)`), the square canvas (`min(380px, calc(100vw - 147.4px))`) uses `fov = 34°`, `uOffset = [0, 0.06, -4.32]`, and pose `yaw = -0.35, pitch = 0.16` to render a vibrant lime-green rounded plush cube (`sdRoundBox(p, (0.37, 0.36, 0.37), 0.22)`, base `#327d10`, mid `#74d424`, tips `#c8f666`, `furLen = 0.165`) with a high-frequency pole-free 3D Worley fur lattice (`scale = 28.5`, tapered radius `0.68 * (1 - 0.82 * h^0.86)`, gravity droop `-0.20 * t^2 * localLen`), bright studio wrap lighting (`ao = mix(0.76, 1.12, t^0.48)`, `light = 0.64 + 0.42 * keyDiff + 0.16 * fillDiff + 0.10 * skyWrap`, velvet rim), fur-parted eye sockets (`r = 0.145`), and two separate tangent-aligned 3D SDF white pill eye quads lifted by `0.56 * furLen` (`eyeSep = 0.185`, `eyeY = -0.055`), continuously morphing across 11 3D shapes (`Block`, `Pill`, `Puff`, `Bloom`, `Dew`, `Wedge`, `Heart`, `Spark`, `Orb`, `Pointer`, `Peak`). Beneath sits a `min(520px, 100%)` picker with title readout (`17px 500`, `01 / 11` in `12px 500 tabular-nums`) and a `58px`-tall masked horizontal ruler (`81` ticks spaced `9.5px`, `76px` per major shape, soft edge blur overlays, and a `3×30px` centered accent needle `#5cc21c` topped with a `9×9px` dot). Supports wheel scrolling, live ruler scrubbing, 3D drag rotation, click hop/blink, keyboard arrows, `:focus-visible`, `prefers-reduced-motion`, and `?shape=0&static=1` captured at `960×600`.
