# 液态玻璃水平仪（Liquid Glass Level）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Liquid Glass Bubble Level`（`https://github.com/21ar/open-ui/blob/main/guides/shots/1683/DESIGN.md`）的公开视觉与交互行为独立原创编写。在 `<head>` 保留中英双语 MIT 原创声明注释，不画手机边框、不套外层卡片、不出现任何第三方品牌名。

## 1. 字体与命名规范

- Google Fonts 加载 `Inter` 固定字重 `wght@400;500;600`（含 `preconnect` 与 `&display=swap`），`<body>` 顶部放 `.lgl-sr-only` 预热三档字重并调用 `document.fonts.load(...)`。
- 所有 CSS 自定义属性与类名前缀一律 `--lgl-` / `.lgl-`，包含 `[hidden] { display: none !important; }`。
- 开启 `font-variant-numeric: tabular-nums;` 的规则写 `/* tnum-checked: ... */`。

## 2. 全铺满舞台与双主题

全屏无卡片、无顶部栏、无遥测角标、无滑条与说明文案，画面只有三件东西：建筑方格底纹、居中液态玻璃粘球（或测距准星）、底部浮动胶囊。

- **三层双主题**：`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]`；`<head>` 内联脚本读取 `?theme=light|dark` 与 `?static=1`。
- **深色主题（封面默认）**：
  - 纯黑舞台 `--lgl-bg: #000000`，居中对齐的 `56px × 56px` 极细建筑方格 `--lgl-grid: rgba(255, 255, 255, 0.055)`，边缘叠加柔和径向暗角。
  - 底部浮动磨砂胶囊：`rgba(28, 28, 30, 0.82)` + `backdrop-filter: blur(18px) saturate(160%)`，`1px solid rgba(255, 255, 255, 0.10)`，激活态滑块 `rgba(255, 255, 255, 0.12)`。
- **浅色主题**：
  - 干净浅灰白 `--lgl-bg: #f5f5f7`，`56px × 56px` 建筑方格 `--lgl-grid: rgba(0, 0, 0, 0.055)`，深炭色磨砂液态玻璃球配明亮左上高光边；两球大幅分离露出浅底时中央读数自动切为 `#1d1d1f` 保证对比度。
  - 底部浮动磨砂胶囊：`rgba(255, 255, 255, 0.78)` + `1px solid rgba(0, 0, 0, 0.09)`，激活态滑块 `rgba(0, 0, 0, 0.085)`。

## 3. 中央液态玻璃粘球（Level 模式）

- **SVG 滤镜融合与立体磨砂材质**（`#lgl-metaball-filter`，`filterUnits="userSpaceOnUse"` 覆盖全视口）：
  1. 两枚半径 `R = clamp(min(vw, vh) * 0.165, 52, 88)` 的圆经 `feGaussianBlur`（`stdDeviation = R * 0.225`）+ `feColorMatrix`（alpha 矩阵 `28 -11`）融合成有机花生形粘球轮廓 `goo`。
  2. 在 `goo` 轮廓内叠加：柔环境投影、深炭底色（`#101012`）、向左上微偏的体积穹顶柔光（`#28282c`）、左上二次柔和玻璃光泽（`#3f3f46`）、右下内凹暗部阴影（`#040405`）、整圈极细磨砂边缘（白色 `0.16`）及极细左上镜面玻璃高光边（白色 `0.28`）。
  3. 倾斜分离至 `10°–16°` 液桥收窄区时，在腰部两侧柔显细微青/白/橙棱镜色散光丝；大于 `17°` 时干净分裂为两枚独立悬浮磨砂球。
- **中央倾斜读数**（`.lgl-readout`）：
  - `Inter` `500` `34px`，`line-height: 1`，`letter-spacing: -0.025em`，`tabular-nums`，纯白居中覆于腰部；随倾斜角平滑旋转，并对有无负号做光学居中微调（无负号 `padding-left: 0.22em`，有负号 `0.04em`）。
- **固定步长阻尼弹簧与 `±1°` 祖母绿磁吸锁**：
  - `STIFFNESS = 220`、`DAMPING = 22`、`FIXED_DT = 1 / 240`；支持在画布任意位置指针拖拽二维倾斜与双击归零。
  - 进入 `±1°` 归零区时磁吸锁入单一正圆（滞回脱锁阈值 `1.25°`），球体与背景柔晕平滑过渡为克制的祖母绿液态光晕（`#16a34a` / `#22c55e`），读数端正锁在 `0°`。

## 4. 底部浮动胶囊与测距模式（Measure | Level）

- 居中固定于底部 `bottom: max(20px, env(safe-area-inset-bottom, 20px))`，总高 `44px`、`padding: 3px`、胶囊圆角 `9999px`，内含滑动高亮块与两个等宽选项卡（`min-width: 72px`）：`Measure`（自绘极简刻度尺图标 + `10px` 标签）与 `Level`（自绘极简水平泡图标 + `10px` 标签）。
- 切换至 `Measure` 后平滑隐藏液态球并展示极简十字准星：点击画布或按 `Enter`/`Space` 依次落点 A / B，绘制实时连线与悬浮磨砂距离胶囊（`cm` 读数，`tabular-nums`）；再次点击重新起测，`0` 或 `Escape` 清空。

## 5. 键盘、降级、零空转与封面参数

- **键盘**：`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` 二维微调倾斜（按 `Shift` 为 `0.5°` 步进，Measure 模式移动准星）；`0`/`Home` 归零（Measure 模式清空）；`Tab` / 选项卡上左右键切换 `Measure` / `Level`；全交互控件带 `:focus-visible`。
- **降级与零空转**：首帧同步渲染不启动 `rAF`；`prefers-reduced-motion: reduce` 或 `?static=1` 下所有状态同步直达；弹簧收敛后立即停止 `rAF`，静止时严格 `0` 空转 `rAF`。
- **URL 参数与封面验证**：`?theme=light|dark`、`?deg=-30..30`（默认 `-8`）、`?mode=level|measure`、`?static=1`。封面截屏：`viewport: [640, 400]`（@2x 输出 `1280×800`），`query: "?theme=dark&deg=-8"`。
