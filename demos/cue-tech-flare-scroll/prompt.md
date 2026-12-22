# Prompt

> 技法参考 Cue 组件 Flare Scroll Handover（https://www.cuedesign.space/?c=cue360），本文按公开预览实测数值重写，代码、文案与 Canvas 光晕渲染全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带电光蓝弯曲光晕交接的 4 幕全屏滚动叙事页（`Kestrel Works`）。整页采用 `940vh` 垂直滚动轨道与 `100vh` 粘性舞台，将 4 幕深浅交替的全屏排版（Dark `#050505` → Light `#ffffff` → Dark `#050505` → Light `#ffffff`）叠放于同一视口：每次向下滚动跨幕时，新幕沿平滑余弦弧线 `clip-path: polygon(...)` 从底向上扫过全屏，同时叠加全屏 `<canvas>` 在曲线前沿绘制无缝电光蓝至冰白辉光交接带（暗转亮向上拱成穹顶，亮转暗向下弯成 U 形波谷），离场文案轻推淡出、入场文案逐行去模糊聚焦，顶部导航栏在曲线前沿抵达 `34px` 中线时实时反色；支持 `?theme=light` 翻转四幕极性顺序（Light → Dark → Light → Dark）、导航点/键盘跳幕与 `prefers-reduced-motion: reduce` 交叉淡入淡出降级。

## 字体、门禁与配色 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`--fls-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名用 `.fls-` 前缀、变量用 `--fls-*` 前缀。
- 双极性色值：
  - 深色幕：`background: #050505; color: #f4f4f2;`；副文 `#c9c9c6`；CTA 按钮 `#ffffff` 底 `#111111` 字。
  - 浅色幕：`background: #ffffff; color: #111111;`；副文 `#55544f`；CTA 按钮 `#111111` 底 `#ffffff` 字。
  - 默认（`prefers-color-scheme: dark` 或 `?theme=dark`）极性为 `['dark', 'light', 'dark', 'light']`；`prefers-color-scheme: light`（未传 `?theme=dark`）或 `?theme=light` 极性为 `['light', 'dark', 'light', 'dark']`。

## 精确布局、几何与曲线光晕数学模型（`1280×800` 封面、`1440×900` 与 `390×844` 零溢出）

- **结构尺寸**：
  - 外层滚动轨道 `.fls-root`：`position: relative; width: 100%; height: 940vh;`（`html, body` 设 `margin: 0; overflow-x: clip;`）。
  - 粘性舞台 `.fls-stage`：`position: sticky; top: 0; width: 100%; height: 100vh; height: 100svh; overflow: hidden;`
  - 顶部导航栏 `.fls-nav`：`position: absolute; top: 0; left: 0; right: 0; z-index: 4; display: flex; align-items: center; gap: 28px; height: 68px; padding: 0 clamp(16px, 4vw, 40px); font: 400 14px/1 var(--fls-font); transition: color 0.3s;`
    - 左品牌钮：`Kestrel Works`（`font-weight: 500; letter-spacing: -0.02em; margin-right: auto;`）
    - 右 3 链接 `.fls-links`（`gap: 26px; opacity: 0.65`，hover `1`，`@media (max-width: 560px) { display: none; }`）：`Projects`（跳第 2 幕）、`Practice`（跳第 3 幕）、`Reach`（跳第 4 幕）。
    - 最右 4 进度圆点 `.fls-dots`（`gap: 6px`）：`7×7px` 实心圆（`background: currentColor; opacity: 0.25`），当前点 `[aria-current="true"]` 切 `opacity: 1; transform: scale(1.25)`，用 `::before` 扩热区至 `24×24px`。
  - 4 幕 `.fls-sec`（`z-index: 1..4`）：`position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; padding: 96px 24px;`；内部 `.fls-inner` `max-width: 760px`：
    - 眉标 `.fls-eye`：`margin: 0 0 14px; font: 500 11px/1.2 var(--fls-font); letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.55;`
    - 标题 `.fls-title`（`<h2>`）：`margin: 0 0 14px; font-weight: 400; font-size: clamp(28px, 3.4vw, 44px); line-height: 1.06; letter-spacing: -0.04em;`
    - 副文 `.fls-line`：`margin: 0 auto 6px; max-width: 420px; font: 400 14px/1.55 var(--fls-font);`
    - 4 幕文案：
      1. `Kestrel Works` / `Craft interfaces<br>with real pulse` / `Digital systems shaped with weight, cadence, and quiet clarity.`
      2. `Approach` / `Built for teams who<br>sweat the edges` / `Every transition, shadow, and pause is part of the product.`
      3. `Partners` / `“It finally moves<br>like our vision.”` / `VP of Product, a payment platform you use every week`
      4. `Next` / `Let’s shape<br>the next release` / `Two engagements open for autumn.` + 胶囊钮 `Start a brief`（`margin-top: 18px; padding: 10px 18px; border-radius: 999px; font: 500 13px/1.2 var(--fls-font)`，点击切换确认回执 `Brief request noted — reply within 24h`）。
- **滚动进度与曲线前沿公式（封面 `?p=0.48` 逐像素还原的关键！）**：
  - 总进度 `p ∈ [0, 1]` 均分为 3 次交接 `k = p >= 1 ? 2 : Math.min(2, Math.floor(p * 3))`，段内进度 `local = clamp((p - k / 3) * 3, 0, 1)`，光晕扫屏进度 `w = clamp((local - 0.24) / 0.44, 0, 1)`（在 `p = 0.48` 时 `k = 1`，`local = 0.44`，`w = 0.4545`，即 Light 幕 2 → Dark 幕 3 的 U 形电光蓝光晕交接正中！）。
  - 平滑插值 `smooth01(x) = c*c*(3 - 2*c)`；横向归一化 `u ∈ [0, 1]`，`d = (u - 0.5) * 2`，抬升余弦钟形 `bell = 0.5 * (1 + Math.cos(Math.PI * d))`：
    - **Dark → Light**（`isDarkToLight = true`）：`baseEdge = H * (1.32 - 1.68 * Math.pow(sm, 2.35))`，`amp = H * (0.15 + 0.54 * sm) * Math.sin(Math.PI * Math.pow(w, 0.82))`，`frontY(u) = baseEdge - amp * bell`（向上拱顶）。
    - **Light → Dark**（`isDarkToLight = false`）：`baseEdge = H * (1.22 - 1.62 * Math.pow(sm, 0.92))`，`amp = H * 0.31 * Math.sin(Math.PI * sm)`，`frontY(u) = baseEdge + amp * bell`（向下 U 形波谷）。
  - 新幕裁剪：48 等分点构造 `clip-path: polygon(u0 y0, ..., u48 y48, 100% 105%, 0% 105%)`。
  - **全屏 `<canvas class="fls-band">`（`z-index: 3`）电光蓝光晕带**：
    - 使用低分辨率离屏缓冲（`360 × 225`）经高质双线性升采样绘制到主画布（`imageSmoothingQuality = 'high'`），彻底消除锯齿与色阶断层。
    - 对每个像素 `(ix, iy)`，计算法向修正的有符号距离 `rawT = ((iy - colY[ix]) / (bandSpan * colNorm[ix])) * sign`（其中 `bandSpan = BUF_H * (0.40 + 0.14 * Math.sin(Math.PI * w))`，`colNorm[ix] = Math.hypot(1, slope * 0.72)`，`sign = isDarkToLight ? 1 : -1`），再映射到 9 节点 RGBA 渐变表（`t ∈ [-1.00, +0.62]`，两端淡出包络 `fadeEnv = smooth01(w / 0.04) * smooth01((1 - w) / 0.04)`）：
      - `-1.00`: `rgba(5, 5, 5, 0)`（融入纯黑幕）
      - `-0.78`: `rgba(5, 8, 22, 0.62)`
      - `-0.55`: `rgba(5, 22, 98, 0.96)`（深宝蓝）
      - `-0.34`: `rgba(12, 74, 236, 1.00)`（电光钴蓝）
      - `-0.16`: `rgba(44, 146, 255, 1.00)`（亮电蓝）
      - `0.00`: `rgba(132, 208, 255, 1.00)`（冰天蓝，100% 不透明严密遮盖 `clip-path` 接缝！）
      - `+0.16`: `rgba(214, 241, 255, 1.00)`（浅冰白）
      - `+0.34`: `rgba(247, 252, 255, 0.88)`
      - `+0.62`: `rgba(255, 255, 255, 0)`（融入纯白幕）
  - **文字动效**：离场幕（幕 `k`）按 `driftT = clamp((local - 0.04) / 0.34, 0, 1)` 上推 `translateY(-Math.pow(driftT, 1.35) * 410px)` 并在 `local ∈ [0.35, 0.42]` 淡出至 `0`（因此在 `p = 0.48` 时幕 2 文字已干净淡出，让电光蓝光晕带独占画面！）；入场幕（幕 `k+1`）各子块按 `startAt = 0.56 + idx * 0.06`（时长 `0.18`）从 `opacity: 0; filter: blur(8.5px); translateY(14px)` 聚焦到清晰静止态。
  - **导航反色**：当 `w > 0 && (w >= 1 || frontY(0.5) <= 34)` 时切换为幕 `k+1` 极性，否则为幕 `k` 极性；当前圆点在 `w >= 0.5` 时推进至 `k+1`（`p = 0.48` 时圆点 2 激活、顶栏呈浅幕深字 `#111111`）。

## 交互、URL 参数与无障碍

- URL 参数：`?p=0..1`（首帧精准定位进度并渲染）、`?section=1..4`、`?theme=dark|light`、`?static=1`。
- 封面截图：`1280×800`（`@1x`）搭配 `?p=0.48&theme=dark&static=1`。
- 键盘支持：`ArrowDown`/`PageDown`、`ArrowUp`/`PageUp`、`Home`/`End` 跳幕；所有导航按钮与圆点带清晰 `:focus-visible`。
- `@media (prefers-reduced-motion: reduce)`：隐藏 Canvas 光晕带与模糊位移，改为简洁的按滚动位置交叉淡入淡出。

English summary: a single-file HTML 4-act scroll-driven Flare Scroll Handover (`Inter` 400/500 via Google Fonts, `.fls-*` / `--fls-*`, `Kestrel Works`). A `940vh` scroll track drives a sticky `100vh` stage stacking 4 alternating dark (`#050505`) and light (`#ffffff`) typographic acts (`Kestrel Works`, `Approach`, `Partners`, `Next` with `Start a brief` pill CTA) and a `68px` top nav (`Kestrel Works`, `Projects`/`Practice`/`Reach`, and 4 progress dots). Each of the 3 handovers maps `local = (p - k/3) * 3` to sweep progress `w = clamp((local - 0.24) / 0.44, 0, 1)`, clipping the incoming section with a 48-point raised-cosine `clip-path` polygon (upward dome for Dark→Light, downward U-valley `baseEdge = H*(1.22 - 1.62*sm^0.92)`, `amp = H*0.31*sin(π*sm)` for Light→Dark) while a `360×225` bilinearly upscaled 2D Canvas draws a seamless 9-stop electric-blue-to-ice-white flare band (`#050505` → `#051662` → `#0c4aec` → `#2c92ff` → `#84d0ff` → `#d6f1ff` → `#ffffff`) over the seam. Outgoing copy lifts and fades out before `local = 0.42`; incoming elements stagger from `blur(8.5px)` into crisp focus; `?theme=light` flips section polarity; reduced motion swaps to a clean crossfade. Captured at `1280×800` (`@1x`) with `?p=0.48&theme=dark&static=1`.
