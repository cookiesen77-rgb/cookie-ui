# 曲面 3D 折纸统计卡片轮播（Curved 3D Origami Folding Stat Cards Carousel）

曲面 3D 弧形轨道上的渐变数据统计卡片轮播（技法参考 Bencho Finds · *Folding stat cards*，原设计 Basit A. Khan，代码与 5 张数据卡片 100% 原创自写，MIT）：每张卡片由沿水平中线铰接的**上下两片折纸半页**组成；随着拖拽、滚轮、点击侧卡或键盘切换，远离中心的卡片沿曲面弧线侧转并沿中线折叠（`foldAngle → 26°`），伴随上页暗面、下页受光面与折痕环境光遮蔽阴影；滑经正中时**平滑展开铺平（`foldAngle → 0°`）**，清晰展示大号等宽主指标、涨跌胶囊与细腻内联 SVG 迷你趋势线。

请产出**单个自包含 HTML 文件**（除 Google Fonts 外零外部依赖、零外链图片与图标），完整还原以下几何构图、5 张渐变卡、双半页折纸形变、可中断物理弹簧及双主题交互。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（`&display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600/700` 与 `JetBrains Mono 400/500`，并在脚本启动时调用 `document.fonts.load(...)`。
- 字体栈：
  - `--fcd-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--fcd-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`
- 所有类名使用 `.fcd-*`，所有 CSS 自定义属性使用 `--fcd-*`。
- 每条声明 `font-variant-numeric: tabular-nums` 的规则内必须附 `/* tnum-checked: verified clean separator spacing */`；全局补充 `[hidden] { display: none !important; }`。
- 顶部 HTML 注释提供中英双语 MIT 技法复刻署名，注明 `Bencho Finds · Folding stat cards（原设计 Basit A. Khan）` 及链接 `https://bencho.dev/finds/basit_designs-folding-cards`。
- 弹簧收敛静止后或 `?static=1` 模式下严格 **0 空转 `rAF`**。

---

## 2. 三层深浅主题与舞台配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 内同步脚本仅读取 `?theme=light|dark` 写入 `document.documentElement.dataset.theme`（严禁读取 `?scheme=`），同时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时同步重绘。

- **浅色舞台（`:root` 默认）**：
  - `--fcd-bg: #F3F4F7`，叠加中心柔光 `--fcd-bg-glow: rgba(255, 255, 255, 0.92)` 与 `24px` 微弱点阵 `--fcd-bg-grid: rgba(15, 23, 42, 0.045)`。
  - `--fcd-fg: #11131A`、`--fcd-fg-muted: #5B6170`、`--fcd-dock-bg: rgba(255, 255, 255, 0.86)`、`--fcd-dock-border: rgba(17, 19, 26, 0.09)`、`--fcd-dot-idle: rgba(17, 19, 26, 0.22)`、`--fcd-dot-active: #11131A`、`--fcd-focus: #2563EB`。
- **深色舞台（`@media (prefers-color-scheme: dark)` 与 `:root[data-theme="dark"]`）**：
  - `--fcd-bg: #0A0B10`，叠加微弱顶光 `--fcd-bg-glow: rgba(255, 255, 255, 0.045)` 与点阵 `--fcd-bg-grid: rgba(255, 255, 255, 0.032)`。
  - `--fcd-fg: #F4F5F8`、`--fcd-fg-muted: #9197A8`、`--fcd-dock-bg: rgba(22, 24, 34, 0.82)`、`--fcd-dock-border: rgba(255, 255, 255, 0.10)`、`--fcd-dot-idle: rgba(255, 255, 255, 0.24)`、`--fcd-dot-active: #F4F5F8`、`--fcd-focus: #60A5FA`。
- 卡片正下方放置 `340×112px` 椭圆柔焦落地光斑 `.fcd-ambient`（`filter: blur(42px)`），随当前居中卡片平滑切换为该卡片主题光色。

---

## 3. 5 张渐变统计卡片与精确内容

桌面卡片尺寸 `250×300px`（圆角 `26px`，内边距 `20px`）；窄屏 `≤ 560px` 缩至 `216×260px`（圆角 `22px`，内边距 `16px`），零横向溢出。卡内自上而下排布：顶部 `34×34px` 烟熏玻璃图标块 + 右侧等宽涨跌胶囊（含发光状态点）→ 中部指标名称（`13px / 500`）+ 大号等宽主数字（`42px / 700 / letter-spacing: -0.036em`，带单位时基线对齐 `22px / 600`）+ 副说明（`12px / 400`）→ 底部 `52px` 高平滑三次贝塞尔内联 SVG 迷你趋势线（白线 + 渐变面积填充 + 终点双层光点）。

| 序号 | 标题 | 主数值 | 涨跌胶囊 | 副说明 | 渐变色标（`155deg`） | 落地环境光 |
|---|---|---|---|---|---|---|
| `0` | `Active Users` | `48.2K` | `+18.4%` | `Weekly active seats` | `#2563EB → #3730A3 → #1E1B4B` | `rgba(59, 130, 246, 0.42)` |
| `1` | `Render Speed` | `142 ms` | `-26.0%` | `Median frame latency` | `#059669 → #0F766E → #064E3B` | `rgba(16, 185, 129, 0.40)` |
| `2` | `Studio Output` | `9,640` | `+31.2%` | `Assets rendered today` | `#E11D48 → #C2410C → #6C1D13` | `rgba(249, 115, 22, 0.42)` |
| `3` | `Cache Hit` | `99.4%` | `+2.1%` | `Edge memory ratio` | `#9333EA → #A21CAF → #3B0764` | `rgba(168, 85, 247, 0.42)` |
| `4` | `Uptime` | `99.98%` | `365d` | `Global edge SLA` | `#0891B2 → #1E3A5F → #0F172A` | `rgba(6, 182, 212, 0.38)` |

---

## 4. 双半页折纸结构、曲面弧线几何与弹簧物理

- **透视容器**：外层 `.fcd-viewport` 负责 `overflow: hidden` 裁切，`.fcd-track` 直接承接 `perspective: 1100px; perspective-origin: 50% 48%;`（使卡片按 `z-index` 严格分层且绝不产生 3D Z 轴穿插伪影），每张 `.fcd-card` 独立开启 `transform-style: preserve-3d`。
- **曲面弧线变换（`d = index - pos`）**：
  - `theta = d * 0.43`（窄屏 `0.44`），`arcRadius = 558`（窄屏 `430`），`zDepth = 720`（窄屏 `560`），`yArcDrop = 168`（窄屏 `136`）。
  - `tx = sin(theta) * arcRadius`、`tz = (cos(theta) - 1) * zDepth + (1 - min(1, |d|)) * 28`、`ty = (1 - cos(theta)) * yArcDrop - (1 - min(1, |d|)) * 8`。
  - `rotY = clamp(d * 24.5, -54, 54)deg`、`rotZ = clamp(d * 5.2, -13, 13)deg`、`scale = clamp(1 - |d| * 0.105, 0.72, 1)`、`zIndex = round(50 - |d| * 10)`。
- **双半页铰链折叠与折痕光影**：
  - 每张卡包含无缝整面层 `.fcd-flat`（当 `foldDeg < 0.08` 居中铺平时显示，确保任意 DPR 下零接缝）与上下双折纸半页 `.fcd-half-top`（`top: 0; height: 50%; transform-origin: 50% 100%; border-radius: 26px 26px 0 0`）及 `.fcd-half-bottom`（`top: 50%; height: 50%; transform-origin: 50% 0%; border-radius: 0 0 26px 26px`），内各嵌完整 `height: 200%` 的 `.fcd-face`（下页偏移 `top: -100%` 并设 `aria-hidden="true"` 防读屏重复）；卡片内容光学错开中线，主数字位于折痕上方留白、副说明与趋势线位于折痕下方。
  - 折叠角：`foldRatio = smoothstep(pow(clamp(|d| / 1.15, 0, 1), 1.12))`，`foldDeg = foldRatio * 26`（中心 `|d| = 0` 时严格 `0°` 铺平无接缝；离中时平滑折至 `26°`）。
  - 山谷折纸旋转：`.fcd-half-top` 应用 `rotateX(-foldDeg)`，`.fcd-half-bottom` 应用 `rotateX(+foldDeg)`，侧视在卡身左右边沿呈现清晰折纸 V 形转折。
  - 光影覆盖层：上页 `.fcd-shade-top` 施加顶压暗面与底沿 `1px` 深折痕阴影；下页 `.fcd-shade-bottom` 施加顶沿 `1px` 亮折脊高光、折缝暗槽与朝上受光镜面提亮；`foldDeg < 0.04` 时两层阴影 `opacity: 0`。
- **可中断弹簧与手势**：
  - 固定步长 `dt = 1/240`，刚度 `k = 240`，阻尼 `d = 24`，质量 `m = 0.9`；当 `|pos - targetIndex| < 0.0004` 且 `|vel| < 0.0004` 时对齐落点并停止 `rAF`。
  - 支持水平指针拖拽、边缘橡皮筋阻力、松手惯性甩动吸附、滚轮/触控板翻页、点击侧卡切换、底部前后箭头与 5 枚指示点（含 `03 / 05` 等宽计数）及完整键盘控制（`ArrowLeft` / `ArrowRight` / `Home` / `End` / `1–5`）。
  - `prefers-reduced-motion: reduce` 下取消弹簧插值直接切换落点。

---

## 5. URL 确定性参数与封面规格

- `?index=0..4`（默认 `2`，居中 `Studio Output` 铺平，左右两侧折纸卡片对称呼应）
- `?theme=light|dark`
- `?static=1`（冻结静态渲染，0 空转 `rAF`）
- **主封面参数**：`?theme=dark&index=2&static=1`，视口 **`800×500`**（按 DPR `1.6` 输出 `1280×800`）。
