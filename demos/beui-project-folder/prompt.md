# 立体折页项目文件夹（Project Folder）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或图标 CDN），改写自 beUI Project Folder（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/blocks/project-folder`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- CSS 字体栈：`--pfd-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400` / `500` / `600`）并在脚本初始化时调用 `document.fonts.load('400 14px Inter')`、`document.fonts.load('500 14px Inter')`、`document.fonts.load('600 16px Inter')`。
- 文件计数与预览序号规则中凡开启 `font-variant-numeric: tabular-nums`，必须在同一 CSS 规则块内写 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌与前缀约束（浅 / 深双主题）

- 所有 CSS 类名统一加 `.pfd-` 前缀，所有 CSS 自定义属性统一加 `--pfd-` 前缀；包含 `[hidden] { display: none !important; }`。
- 三层双主题声明：`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]`。
- `<head>` 同步内联 `<script>` **仅读取 `?theme=light|dark`**（不读 `?scheme=`）并写入 `data-theme`，读取 `?static=1` 写入 `data-static="1"`，同时监听 `window.matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。

### 浅色令牌
- 画布与文字：`--pfd-bg: #f9f9f8`，`--pfd-fg: #161616`，`--pfd-muted-fg: #666664`，`--pfd-subtle-fg: #8c8c88`，`--pfd-border: rgba(22, 22, 22, 0.09)`，`--pfd-hairline: rgba(22, 22, 22, 0.07)`，`--pfd-focus: #161616`
- 卡片与表面：`--pfd-card-bg: #ffffff`，`--pfd-card-border: rgba(22, 22, 22, 0.11)`，`--pfd-readout-bg: rgba(255, 255, 255, 0.9)`，`--pfd-kbd-bg: #f1f1ef`，`--pfd-hover-surface: rgba(22, 22, 22, 0.05)`
- SVG 通用中性色：`--pfd-svg-surface: #f4f4f2`，`--pfd-svg-surface-2: #eaeae6`，`--pfd-svg-ink: #1e1e1c`，`--pfd-svg-muted: #9a9a94`，`--pfd-svg-line: rgba(22, 22, 22, 0.12)`
- 阴影：
  - `--pfd-card-shadow: 0 4px 12px rgba(22, 22, 22, 0.07), 0 1px 2px rgba(22, 22, 22, 0.05)`
  - `--pfd-card-shadow-open: 0 10px 24px rgba(22, 22, 22, 0.11), 0 2px 6px rgba(22, 22, 22, 0.06)`
  - `--pfd-card-shadow-active: 0 14px 28px rgba(22, 22, 22, 0.15), 0 4px 10px rgba(22, 22, 22, 0.08)`
  - `--pfd-front-shadow: 0 8px 20px -4px rgba(22, 22, 22, 0.08), 0 2px 5px rgba(22, 22, 22, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)`
  - `--pfd-front-shadow-open: 0 14px 28px -6px rgba(22, 22, 22, 0.12), 0 4px 10px rgba(22, 22, 22, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.92)`
  - `--pfd-back-shadow: 0 2px 6px rgba(22, 22, 22, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.65)`
  - `--pfd-readout-shadow: 0 2px 10px rgba(22, 22, 22, 0.05), 0 1px 2px rgba(22, 22, 22, 0.03)`
- 三个文件夹强调色（浅色）：
  - Folder 0（Terracotta）：`--pfd-f0-accent: #c85a32`，`--pfd-f0-back: #efe9e5`，`--pfd-f0-front: rgba(252, 249, 247, 0.86)`，`--pfd-f0-soft: rgba(200, 90, 50, 0.13)`，`--pfd-f0-border: rgba(200, 90, 50, 0.34)`
  - Folder 1（Cobalt）：`--pfd-f1-accent: #3558d6`，`--pfd-f1-back: #e7ebf5`，`--pfd-f1-front: rgba(248, 250, 254, 0.86)`，`--pfd-f1-soft: rgba(53, 88, 214, 0.12)`，`--pfd-f1-border: rgba(53, 88, 214, 0.36)`
  - Folder 2（Sage）：`--pfd-f2-accent: #227a58`，`--pfd-f2-back: #e5efe9`，`--pfd-f2-front: rgba(247, 251, 249, 0.86)`，`--pfd-f2-soft: rgba(34, 122, 88, 0.12)`，`--pfd-f2-border: rgba(34, 122, 88, 0.34)`

### 深色令牌
- 画布与文字：`--pfd-bg: #131314`，`--pfd-fg: #f3f3f2`，`--pfd-muted-fg: #9a9a98`，`--pfd-subtle-fg: #70706d`，`--pfd-border: rgba(255, 255, 255, 0.1)`，`--pfd-hairline: rgba(255, 255, 255, 0.08)`，`--pfd-focus: #f3f3f2`
- 卡片与表面：`--pfd-card-bg: #1d1e20`，`--pfd-card-border: rgba(255, 255, 255, 0.12)`，`--pfd-readout-bg: rgba(28, 29, 31, 0.92)`，`--pfd-kbd-bg: #27282b`，`--pfd-hover-surface: rgba(255, 255, 255, 0.08)`
- SVG 通用中性色：`--pfd-svg-surface: #252629`，`--pfd-svg-surface-2: #2f3136`，`--pfd-svg-ink: #e8e8e6`，`--pfd-svg-muted: #7c7d82`，`--pfd-svg-line: rgba(255, 255, 255, 0.12)`
- 三个文件夹强调色（深色）：
  - Folder 0：`--pfd-f0-accent: #e5825d`，`--pfd-f0-back: #231d1b`，`--pfd-f0-front: rgba(33, 28, 26, 0.88)`，`--pfd-f0-soft: rgba(229, 130, 93, 0.18)`，`--pfd-f0-border: rgba(229, 130, 93, 0.44)`
  - Folder 1：`--pfd-f1-accent: #7494ff`，`--pfd-f1-back: #1b1f29`，`--pfd-f1-front: rgba(26, 30, 40, 0.88)`，`--pfd-f1-soft: rgba(116, 148, 255, 0.18)`，`--pfd-f1-border: rgba(116, 148, 255, 0.46)`
  - Folder 2：`--pfd-f2-accent: #52c093`，`--pfd-f2-back: #19231f`，`--pfd-f2-front: rgba(25, 34, 30, 0.88)`，`--pfd-f2-soft: rgba(82, 192, 147, 0.18)`，`--pfd-f2-border: rgba(82, 192, 147, 0.44)`

## 3. 页面布局与几何结构

- **居中舞台 `.pfd-stage`**：`min-height: 100vh; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 48px 24px 32px; gap: 36px; overflow-x: clip;`
- **三文件夹横排 `.pfd-row`**：`display: flex; align-items: flex-end; justify-content: center; gap: 28px; width: 100%; max-width: 752px;`
  - 窄屏响应式 `@media (max-width: 760px)`：`.pfd-stage` 改为 `padding: 56px 20px 40px; gap: 32px;`，`.pfd-row` 切换 `flex-direction: column; align-items: center; gap: 64px;`（留足扇出卡片顶部空间，保证 390px 下零横向溢出）。
- **单个文件夹 `.pfd-folder`**：`position: relative; width: 220px; height: 184px; flex: 0 0 auto; perspective: 1100px;`
  - **背板 `.pfd-back`**（`z-index: 1`）：`position: absolute; inset: 0; border-radius: 16px; border: 1px solid var(--pfd-border); background: var(--pfd-back-bg); transform-origin: center bottom;`；通过 `::before` 在左上角绘出索引耳片（`left: 16px; top: -10px; width: 64px; height: 11px; border-radius: 8px 8px 0 0`）。
  - **微缩预览卡层 `.pfd-cards`**（`z-index: 10`）：含 3 张 `<button type="button" class="pfd-card">`，每张 `width: 86px; height: 124px; border-radius: 10px; left: 50%; margin-left: -43px; top: 14px;`。未固定时 `pointer-events: none; tabindex="-1"`，固定展开后 `pointer-events: auto; tabindex="0"; cursor: pointer;`。
  - **前口袋触发按钮 `.pfd-front`**（`z-index: 20`）：`position: absolute; left: 0; right: 0; bottom: 0; height: 108px; border-radius: 16px; border: 1px solid var(--pfd-border); background: var(--pfd-front-bg); backdrop-filter: blur(18px); transform-origin: center bottom; backface-visibility: hidden;`。未固定时用 `::before` 向上延伸 `82px` 扩展点击热区覆盖露出的卡头；固定后撤去 `::before` 以免挡住扇出卡片点击。
    - 上区 `.pfd-front-head`（`height: 68px; padding: 13px 16px 10px`）：顶部左侧 `24×3.5px` 强调色胶囊条 `.pfd-accent-bar` + 右侧固定态显隐的 `Open` 徽标 `.pfd-pin-pill`（`10px`, `font-weight: 600`, 全大写）；下方标题 `.pfd-title`（`16px/21px`, `font-weight: 600`, `letter-spacing: -0.02em`）。
    - 下区 `.pfd-front-meta`（`height: 39px; padding: 0 16px; border-top: 1px solid var(--pfd-hairline)`）：左侧文件数 `.pfd-count`（`12.5px`, `font-weight: 500`, `tabular-nums` + `/* tnum-checked: Inter spacing verified */`）+ 右侧更新时间 `.pfd-updated`（`12px`, `var(--pfd-muted-fg)`）。
- **底部读数条 `.pfd-readout-wrap` / `.pfd-readout`**：`min-height: 38px;`，默认空闲态透明无边框显示 `"Hover to peek · Click any folder to pin and inspect cards"`；固定某文件夹后切胶囊白/暗底并显示强调圆点 + 文件夹名 + 分隔点 + 提示/已选卡名与文件名 + `tabular-nums` 计数徽标 + `Esc ×` 关闭钮。

## 4. 三个文件夹与 9 张原生内联 SVG 卡片规格（`viewBox="0 0 86 124"`）

所有预览卡片严禁外部图片，全部采用极简原创内联 SVG（随 `--pfd-svg-*` 与对应 `--pfd-f*-*` 双主题自适应）：

1. **Folder 0 — `Brand System`**（`12 files` · `2h ago`，Terracotta 强调色）
   - Card 0 `Palette Tokens`（`palette-tokens.fig`）：顶栏双色标条 + 4 条圆角横向色阶带（主色满饱和、45% 主色、中性灰面、高对比深墨），每条内置浅色标尺短条与底部发丝分割线。
   - Card 1 `Editorial Poster`（`type-specimen.pdf`）：上半瑞士网格海报框（右侧强调色实圆 + 左侧三级标题短条）、中部分割线、下半 4 行版式正文骨架与左下强调色胶囊标签。
   - Card 2 `Logo Grid`（`mark-geometry.svg`）：十字虚线构图基准线、方形外框、同心构图圆与中心菱形几何标识，底部标题骨架与右下色点。
2. **Folder 1 — `Spatial Kit`**（`8 files` · `Today`，Cobalt 强调色，封面默认展开）
   - Card 0 `Wireframe Layout`（`canvas-wireframe.fig`）：顶部三点窗口栏、左侧导航骨架栏、主视口强调色浅底框内含几何山峰/透视剪影与焦点圆点、下方两张并排子块与底部标题+主按钮胶囊。
   - Card 1 `Icon Matrix`（`glyph-system.svg`）：顶栏标条 + `3×3` 圆角方格（`20×20`, `rx=5`），每格内绘极简线框几何符号（圆环、三角、方框、十字、中心高亮钴蓝实底菱形、弧线信号、双横杠、虚线圆、折峰），底部分割线与两行说明条。
   - Card 2 `Depth Elevation`（`elevation-layers.fig`）：上方 3 层等轴测平行菱形叠层（由底至顶递增明度，顶层钴蓝浅底+实线描边与中心圆点），下方分割线与 3 条递增宽度的高度刻度条。
3. **Folder 2 — `Field Notes`**（`15 files` · `Yesterday`，Sage 强调色）
   - Card 0 `Audio Waveform`（`interview-04.wav`）：顶栏标条与状态圆点、10 根垂直居中对称声波柱（中段主色高亮）、底部分割线与播放标注条。
   - Card 1 `Signal Graph`（`telemetry-curve.csv`）：4 条水平刻度细线、柔和贝塞尔曲线及浅绿面积填充、峰值处双环高亮数据节点与底部图注骨架。
   - Card 2 `Research Sheet`（`field-synthesis.md`）：顶部标题与摘要行、左带竖线强调的引文高亮块、底部 3 行带状态圆点的研究清单骨架。

## 5. 弹簧物理与交互行为

- 弹簧常数（RK 子步积分 `h = 0.004s`，收敛阈值 `|target - pos| < 0.001 && |vel| < 0.005`）：
  - `SPRING_LAYOUT = { stiffness: 360, damping: 32, mass: 0.6 }`：背板/前口袋 `rotateX` 与卡片扇出位移、旋转、缩放、不透明度。
  - `SPRING_PRESS = { stiffness: 500, damping: 30, mass: 0.6 }`：按下文件夹（`scale: 0.98`）与按下预览卡（`scale: 0.96`）的即时按压反馈。
- **3D 折页与扇出位姿**（`offset = cardIdx - 1` 取 `-1, 0, +1`）：
  - 收起态：背板 `rotateX(0deg)`，前口袋 `rotateX(0deg)`；卡片 `x = offset * 32px`，`y = 14 / 6 / 14px`，`rotate = offset * 5.5deg`，`scale = 0.94 / 1.0 / 0.94`，`opacity = 0.86 / 1.0 / 0.86`，`z-index = 9 / 10 / 9`。
  - 展开态（悬停 / 聚焦 / 点击固定）：背板 `rotateX(14deg)`，前口袋 `rotateX(-24deg)`；卡片按 `cardIdx * 34ms` 错峰起步（收起无延迟）扇出至 `x = offset * 58px`，`y = -24 / -36 / -24px`，`rotate = offset * 10deg`，`scale = 1.0 / 1.06 / 1.0`，`opacity = 0.97 / 1.0 / 0.97`。
  - 固定后悬停单张卡片：额外 `y -= 10px`、`scale += 0.04`、`z-index = 15`；点击选中单张卡片：额外 `y -= 14px`、`scale += 0.06`、`z-index = 16` 并显示强调色边框及底部详情读数。
- **交互规则**：
  - 悬停门控仅在 `(hover: hover) and (pointer: fine)` 生效；键盘 Tab 聚焦前口袋即可预览展开，Enter/Space 固定后可 Tab 逐张检视预览卡。
  - 点击文件夹固定展开，再点同一文件夹收起（再点收起）；点击另一文件夹单次同帧切换固定目标（浮层互斥）；点击空白区域、点读数条 `Esc ×` 或按 `Escape` 均平滑收起，键盘关闭时焦点归还对应文件夹。
  - 严格 `0` 空转 `rAF`：静止、收敛后、`?static=1`、`prefers-reduced-motion: reduce` 或收到 `cui:pause` 时完全不调度 `requestAnimationFrame`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=0|1|2`（默认无固定展开）。
- **封面验证参数**：视口 `800×500`（`dpr = 1.6` 输出 `1280×800`），URL `?static=1&open=1`，浅色模式。
