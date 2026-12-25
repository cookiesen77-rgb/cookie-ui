# 液态弧槽底部导航栏（Curvy Bottom Tab Bar）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Curvy Bottom Tab Bar`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0998/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--cbt-font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
- 含 `.cbt-sr-only` 四档字重（400/500/600/700）预热节点与脚本启动 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须写 `/* tnum-checked: verified clean separator spacing */`；全局声明 `[hidden] { display: none !important; }`。
- **全部 CSS 类名与自定义属性必须使用 `.cbt-` / `--cbt-` 前缀**。

## 2. 三层浅/深双主题与 5 标签强调色板

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`；脚本监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 事件。

**浅色基底 (`light`)**：
- `--cbt-bg: #EEF1F6`、`--cbt-card-bg: #FFFFFF`、`--cbt-card-subtle: #F5F7FB`、`--cbt-card-subtle-hover: #ECF0F7`
- `--cbt-card-border: rgba(15, 23, 42, 0.08)`、`--cbt-bar-bg: #FFFFFF`、`--cbt-bar-stroke: rgba(15, 23, 42, 0.09)`
- `--cbt-fg: #0F172A`、`--cbt-fg-secondary: #475569`、`--cbt-fg-muted: #64748B`、`--cbt-icon-muted: #64748B`、`--cbt-icon-hover: #1E293B`
- `--cbt-divider: rgba(15, 23, 42, 0.07)`、`--cbt-track-bg: #E6EBF3`、`--cbt-bar-tint-opacity: 0.11`、`--cbt-card-glow-opacity: 0.13`
- `--cbt-card-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 28px -8px rgba(15, 23, 42, 0.08), 0 26px 48px -18px rgba(15, 23, 42, 0.06)`
- `--cbt-bar-shadow: drop-shadow(0 2px 4px rgba(15, 23, 42, 0.05)) drop-shadow(0 14px 28px rgba(15, 23, 42, 0.11))`

**深色基底 (`dark`)**：
- `--cbt-bg: #0B0D13`、`--cbt-card-bg: #141821`、`--cbt-card-subtle: #1B202C`、`--cbt-card-subtle-hover: #222838`
- `--cbt-card-border: rgba(255, 255, 255, 0.09)`、`--cbt-bar-bg: #171B26`、`--cbt-bar-stroke: rgba(255, 255, 255, 0.11)`
- `--cbt-fg: #F1F5F9`、`--cbt-fg-secondary: #A3B0C2`、`--cbt-fg-muted: #8291A6`、`--cbt-icon-muted: #8A98AC`、`--cbt-icon-hover: #E2E8F0`
- `--cbt-divider: rgba(255, 255, 255, 0.08)`、`--cbt-track-bg: #242A3A`、`--cbt-bar-tint-opacity: 0.22`、`--cbt-card-glow-opacity: 0.20`

**5 标签独立强调色（通过 `.cbt-shell[data-active-tab="0..4"]` 切换）**：
| idx | 标签 | 浅色 `--cbt-accent` / `deep` / `text` | 深色 `--cbt-accent` / `deep` / `text` |
|---:|---|---|---|
| 0 | `Explore` | `#4F46E5` / `#3730A3` / `#4338CA` | `#6366F1` / `#4338CA` / `#A5B4FC` |
| 1 | `Studio` | `#E11D48` / `#BE123C` / `#BE123C` | `#F43F5E` / `#BE123C` / `#FDA4AF` |
| 2 | `Library`（默认） | `#0284C7` / `#0369A1` / `#0369A1` | `#0EA5E9` / `#0369A1` / `#7DD3FC` |
| 3 | `Signals` | `#059669` / `#047857` / `#047857` | `#10B981` / `#047857` / `#6EE7B7` |
| 4 | `Profile` | `#7C3AED` / `#5B21B6` / `#6D28D9` | `#8B5CF6` / `#6D28D9` / `#C4B5FD` |

## 3. 页面布局与精确几何

- **居中舞台 `.cbt-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 20px 16px; background: var(--cbt-bg); overflow-x: clip;`
- **主容器 `.cbt-shell`**：`width: 100%; max-width: 448px; display: flex; flex-direction: column; gap: 18px; user-select: none;`（总高 `316 + 18 + 96 = 430px`，在 `800×500` 下上下留白约 `35px`、左右留白 `176px`）。
- **上方语境内容卡 `.cbt-card`**：
  - `position: relative; height: 316px; border-radius: 26px; background: var(--cbt-card-bg); border: 1px solid var(--cbt-card-border); box-shadow: var(--cbt-card-shadow); overflow: hidden;`
  - 右上角环境光晕 `.cbt-card-glow`（`240×240` 径向渐变，取当前标签 `--cbt-accent`，`opacity: var(--cbt-card-glow-opacity)`）。
  - 内部 5 个 `role="tabpanel"` 叠放于 `.cbt-panels` 内，内边距 `20px 22px 18px`（`≤410px` 缩至 `18px 18px 16px`），垂直 `justify-content: space-between`：
    - 顶栏 `.cbt-card-head`：左 `6px` 强调圆点 + `11px/600` 大写 `0.08em` 字距类别眉标（如 `WORKSPACE · LIBRARY`）配 `20px/700` `-0.02em` 主标题；右 `24px` 高强调浅底胶囊 `.cbt-badge`（等宽数字）。
    - **Tab 0 `Explore`（Curated Feeds / `12 picks`）**：2×2 `82px` 高圆角卡片（`Motion Grids · 18 sets`、`Tactile Light · 11 sets`、`Spatial Type · 09 sets`、`Fluid Curves · 14 sets`），底部 `Weekly Digest` / `Issue 048 · 52 entries`（`72%` 进度条）。
    - **Tab 1 `Studio`（Render Queue / `03 live`）**：3 条 `52px` 高渲染队列行（`Keylight Pass · 84%`、`Material Bake · 100%`、`Camera Spline · 42%`），配 `52×4px` 迷你进度条，底部 `Frame Budget` / `14.2 / 16.6 ms`（`85.5%`）。
    - **Tab 2 `Library`（Asset Vault / `142 assets`，默认视图）**：3 条 `52px` 高资产行（`32×32` `10px` 圆角几何图标槽 + 标题/副标 + 右对齐等宽大小）：
      1. `Kinetic Curves` · `24 motion primitives · Updated 2h ago` · `1.8 MB`
      2. `Matte Surface Kit` · `12 tactile shaders · Updated 1d ago` · `4.2 MB`
      3. `Optical Grid Spec` · `08 layout presets · Updated 3d ago` · `640 KB`
      底部 `Vault Capacity` / `14.2 / 25.0 GB` 与 `5px` 渐变进度条（`56.8%`）。
    - **Tab 3 `Signals`（Live Telemetry / `99.4% ok`）**：`102px` 高平滑三次贝塞尔内联 SVG 面积折线图（`Event Stream · 60 min` / `Peak 4.8k/s`）+ 3 列 `62px` 指标格（`Latency 28 ms`、`Rate 4.8k/s`、`Errors 0.02%`），底部 `Mesh Health` / `06 / 06 nodes synced`（`99.4%`）。
    - **Tab 4 `Profile`（Studio Lead / `Pro Seat`）**：`62px` 身份条（`38×38` 渐变字标 `NK` + `Nora Kestrel` / `Principal Systems · Zurich Studio`）+ 3 列指标格（`48 Scenes`、`12 Kits`、`09 Teams`）+ `36px` 弹簧参数状态条（`Spring Solver` · `k = 310 · d = 26`），底部 `Keyboard Shortcuts` / `← → Home End`。
- **下方悬浮液态弧槽导航栏 `.cbt-nav-wrap`**（`height: 96px; position: relative;`）：
  - **动态 SVG 路径 `.cbt-wave-svg`**：`viewBox="0 0 W 96"` 随 `ResizeObserver` 实测容器宽度 `W` 精确更新（杜绝水平拉伸失真）。顶边 `topY = 24`，底边 `bottomY = 96`，外圆角 `R = 24`（`W < 400` 时 `20`），凹槽谷底 `troughY = 60`（窄屏 `58`），半宽 `baseHalfW = 52`（窄屏 `45`）。凹槽由两段 C1 连续三次贝塞尔曲线构成：
    - 左侧肩部起于 `xL = Math.max(R + 1, cx - baseHalfW + vSkew)`，控制点 `c1x = xL + dxL * 0.40`（`y = topY`）、`c2x = cx - Math.min(dxL * 0.62, 30.5)`（`y = troughY`）落至 `(cx, troughY)`；
    - 右侧对称升至 `xR = Math.min(W - R - 1, cx + baseHalfW + vSkew)`；与上方悬浮球保持约 `8px` 均匀同心净距。
    - 同路径叠三层：实色表面 `.cbt-wave-fill`、以 `(cx, 30)` 为中心的径向强调柔光 `.cbt-wave-tint`、以及 `1px` 极细描边 `.cbt-wave-stroke`。
  - **悬浮圆形激活球 `.cbt-orb`**：`50×50px`（`≤410px` 为 `46×46px`），`top: 2px; margin-left: -25px;`（球心精确位于 `y = 27px`），采用当前标签 `145deg` 双色渐变、顶部 `inset 0 1px 1.5px rgba(255,255,255,0.38)` 高光与彩色多层投影，通过 `translate3d(x, 0, 0) scale(sx, sy)` 实时跟随弹簧并呈现速度耦合弹性拉伸（`sx = 1 + min(0.15, |v| * 0.00016)`，`sy = 1 / sqrt(sx)`）。
  - **5 枚标签按钮 `.cbt-tablist`（`role="tablist"`，`padding: 0 26px`，窄屏 `0 14px`）**：
    - 每枚 `.cbt-tab`（`role="tab"`）含 `22×22` 线性几何内联 SVG 图标（`stroke-width="1.85"`，含 `.cbt-icon-morph` 半透明内部填充变形层）与 `11px/600` 底部标签 `.cbt-tab-label`（`top: 71px`）；激活态 `:focus-visible::before` 渲染为围绕悬浮球的 `58×58px` 圆形焦点环（窄屏 `54×54px`），不切割圆球与弧槽。
    - 未激活态：图标静置于 `translate3d(0, 33px, 0)`（精确落在栏体中线 `y = 60px`），标签透明隐藏。
    - 激活态：图标沿弹性曲线上浮至 `translate3d(0, 0, 0) scale(1.06)`（精确重合球心 `y = 27px`）并转纯白 `#FFFFFF`，同时内部 `.cbt-icon-morph` 渐显，标签在凹槽下方渐入为 `--cbt-accent-text`。

## 4. 单弹簧可中断动效、键盘无障碍与零空转门禁

- **单弹簧引擎**：点击标签或按键时由单个可中断弹簧（`k = 310, d = 26`）驱动水平坐标 `curX` 与速度 `velX`，每帧同步重绘 SVG 凹槽路径、球体位置与弹性形变，并更新径向柔光中心；上方内容卡片按切换方向执行 `±18px` 方向交叉淡入淡出。
- **WAI-ARIA 键盘导航**：完整 `role="tablist"` / `role="tab"` / `role="tabpanel"` 与游动 `tabindex`，支持 `ArrowLeft`、`ArrowRight`、`Home`、`End` 切换并维持焦点，具备清晰 `:focus-visible` 外框与 `@media (hover: hover) and (pointer: fine)` 悬停门控及 `:active` 按压反馈。
- **零空转与降级**：首次挂载同步测量并直接绘制，不启动 `rAF`；收敛阈值 `|targetX - curX| < 0.08 && |velX| < 0.08` 到达后精确落位并取消 `rAF`；`?static=1` 与 `prefers-reduced-motion: reduce` 下立即落位，严格保持 `0` 空转 `rAF`。

## 5. URL 参数与封面验证

- `?tab=<0..4>`（默认 `2`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?tab=2&static=1`，浅色模式。
