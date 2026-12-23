# Prompt

> 技法参考 Open UI 条目 Stat Discs Pop and Coin Flip（https://github.com/21ar/open-ui/blob/e58ad0df3a3f28c1c8ec5a1f7b40d9e1d6a5ac86/guides/snippets/168/DESIGN.md），本文按公开演示的视觉构图与物理编排原创重写，代码、年度工作室指标文案与像素图形均从零自写，MIT License。
> 入库前由无上下文新 agent 仅读本文件一次性复现并截成 `oneshot.png`，与 `preview.png` 逐像素对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片与脚本）：年度工作室创作回顾指标圆盘（`Annual Studio Recap — Stat Discs Coin Flip`）。在铺满全屏的柔颗粒冷暖极光渐变底上，7 枚各带独立微倾角的暖象牙圆盘以错峰弹簧弹出（先显背面原创几何六瓣点阵光圈徽章），随后按对角波次错峰执行 3D 翻面硬币动画（绕 Y 轴 `0deg -> 180deg` 带中段正弦抬升与弹簧微过冲），揭示正面沿内缘弯曲的大写标签、像素风 SVG 底纹与中央粗体指标值；收敛即停 `rAF`（静止 `0` 空转），支持点击空白处 / `Replay` 胶囊 / `Space` / `R` 全序列重播及点击单盘 `360deg` 翻转：

1. **全屏冷暖极光背景与细胶片颗粒（`.sdf-stage` / `.sdf-grain`）**：
   - `.sdf-stage`：`min-height: 100vh; width: 100%; position: relative; overflow: hidden; display: grid; place-items: center; background-color: var(--sdf-bg); background-image: var(--sdf-mesh); user-select: none;`。
   - **浅色渐变**（`--sdf-bg: #f6a470`）：6 层径向网格叠加：
     - `radial-gradient(ellipse 56% 52% at 14% 12%, rgba(216,183,227,0.92) 0%, rgba(216,183,227,0) 72%)`
     - `radial-gradient(ellipse 54% 48% at 88% 14%, rgba(135,178,245,0.94) 0%, rgba(157,163,239,0.42) 46%, rgba(157,163,239,0) 76%)`
     - `radial-gradient(ellipse 50% 44% at 48% 16%, rgba(244,159,193,0.78) 0%, rgba(244,159,193,0) 70%)`
     - `radial-gradient(ellipse 46% 46% at 12% 46%, rgba(242,179,85,0.85) 0%, rgba(242,179,85,0) 72%)`
     - `radial-gradient(ellipse 68% 62% at 38% 68%, rgba(249,150,72,0.94) 0%, rgba(244,138,76,0.56) 52%, rgba(244,138,76,0) 82%)`
     - `radial-gradient(ellipse 58% 54% at 86% 84%, rgba(197,164,236,0.88) 0%, rgba(197,164,236,0) 75%)`
   - **深色渐变**（`--sdf-bg: #11131d`）：5 层深暮极光：右上 `#25376b` (`86% 14%`)、中上 `#4b284d` (`46% 16%`)、左上 `#3e2d5c` (`14% 24%`)、左下暖铜 `#6e391f` (`24% 78%`)、右下暗靛 `#2f2652` (`84% 82%`)。
   - `.sdf-grain`：`position: absolute; inset: 0; pointer-events: none; z-index: 1; opacity: 0.16; mix-blend-mode: overlay;`（深色 `0.14 / soft-light`），背景用内联 `data:image/svg+xml` `180×180` `<feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/>` 平铺。
   - 右上 `.sdf-replay` 磨砂重播胶囊（`top: 18px; right: 18px; height: 34px; border-radius: 999px;`，含旋转箭头 SVG + `Replay` + `Space` 键帽），在 `html[data-static="1"]` 下 `display: none`。

2. **响应式有机星团几何（`.sdf-cluster` & 7 枚 `.sdf-disc`）**：
   - 桌面（`>= 680px`）：`.sdf-cluster` 设 `position: relative; z-index: 2; width: min(760px, calc(100vw - 48px)); height: min(580px, calc(100vh - 56px));`，圆盘直径 `--sdf-size: clamp(128px, min(21.5vw, 28vh), 178px)`。
   - 移动端（`<= 679px`）：`.sdf-cluster` 设 `width: min(358px, calc(100vw - 24px)); height: min(680px, calc(100vh - 48px));`，`--sdf-size: clamp(114px, 34vw, 138px)`。
   - 每枚 `.sdf-disc` 为 `<button type="button">`，绝对定位 `left: var(--sdf-x); top: var(--sdf-y); width: var(--sdf-size); height: var(--sdf-size); border-radius: 50%; transform: translate(-50%, -50%) rotateZ(var(--sdf-tilt));`（移动切换 `--sdf-mx` / `--sdf-my`），内嵌 `.sdf-pop`（`perspective: 900px`）→ `.sdf-coin`（`transform-style: preserve-3d`）→ `.sdf-face.sdf-back`（`rotateY(0deg) translateZ(0.6px)`）与 `.sdf-face.sdf-front`（`rotateY(180deg) translateZ(0.6px)`），双面 `backface-visibility: hidden`。
   - 材质配色：浅色盘面 `rgba(255,250,246,0.88)`（背面 `0.86`）、投影 `0 12px 28px rgba(72,34,24,0.12), inset 0 1px 0 rgba(255,255,255,0.92), 0 0 0 1px rgba(255,255,255,0.45)`、主数 `#18181b`、弯字 `#27272a`、底纹 `rgba(24,24,27,0.14)`、背徽 `rgba(24,24,27,0.22)`；深色盘面 `rgba(26,28,37,0.90)`、主数 `#f4f2ee`、弯字 `#d8d6df`、底纹 `rgba(255,255,255,0.14)`、背徽 `rgba(255,255,255,0.24)`。

3. **7 枚圆盘完整数据、坐标、沿边排字与像素风底纹（`viewBox="0 0 200 200"`）**：
   - 沿边弯曲路径：上弧 `d="M 26,100 A 74,74 0 1,1 174,100"`；下弧 `d="M 22,100 A 78,78 0 1,0 178,100"`（逆时针正向可读，`<text dy="4">`）。弯字 `.sdf-arc-text`：`font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;`。
   - 中央主值 `.sdf-val`：`font-weight: 800; font-size: clamp(23px, calc(var(--sdf-size) * 0.205), 36px); line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; /* tnum-checked: verified separator spacing in target font */ transform: translateY(-0.5px);`。
   - 背面原创六瓣点阵光圈 SVG（`viewBox="0 0 96 96"`，`46%` 尺寸）：12 个 `8×8 rx="2"` 放射圆角方块 + 中心旋转 `45deg` 的 `10×10 rx="2.5"` 描边菱形。
   - 7 枚圆盘逐一参数（`rx="1.5"` 像素块 `[x,y,w,h]`）：
     - **#0**（`order: 2`, `tilt: -14deg`, 桌面 `27%,20%` / 移动 `42%,14%`）：上 `SKETCH STROKES` · 值 **`14K`** · 下 `RENDERED` · 双向像素光束 `[68,86,10,10],[78,76,10,10],[88,66,10,10],[78,86,20,10],[102,104,20,10],[112,104,10,10],[102,114,10,10],[92,124,10,10],[122,104,10,10],[68,96,10,10]`
     - **#1**（`order: 3`, `tilt: +12deg`, 桌面 `68%,22%` / 移动 `78%,24%`）：上 `FRAMES` · 值 **`502`** · 下 `EXPORTED` · 错位双画框 `[64,68,50,8],[64,76,8,36],[106,76,8,20],[64,104,28,8],[86,88,50,8],[86,96,8,36],[128,96,8,36],[86,124,50,8]`
     - **#2**（`order: 0`, `tilt: -2deg`, 桌面 `47%,45%` / 移动 `34%,40%`）：上 `TOTAL` · 值 **`1,322`** · 下 `BOARDS` · 叠放画板 `[68,66,52,8],[68,74,8,40],[112,74,8,40],[68,114,52,8],[80,82,8,8],[92,82,14,8],[80,126,52,8],[124,82,8,44]`
     - **#3**（`order: 4`, `tilt: +15deg`, 桌面 `82%,52%` / 移动 `77%,54%`）：上 `TOP` · 值 **`1%`** · 下 `ACTIVE TEAMS` · 像素旗标 `[68,66,8,68],[76,68,52,10],[120,78,8,16],[76,94,44,10],[92,78,12,16]`
     - **#4**（`order: 1`, `tilt: -14deg`, 桌面 `17%,58%` / 移动 `23%,65%`）：上 `ASSETS` · 值 **`16.1K`** · 下 `ARCHIVED` · 像素工单卡 `[64,72,72,12],[68,84,8,44],[124,84,8,44],[68,120,64,8],[88,96,24,8]`
     - **#5**（`order: 5`, `tilt: +1deg`, 桌面 `67%,79%` / 移动 `76%,76%`）：上 `FIRST` · 值 **`0.1%`** · 下 `OF STUDIOS` · 像素奖台 `[88,68,24,58],[66,88,22,38],[112,98,22,28],[62,124,76,8]`
     - **#6**（`order: 6`, `tilt: 0deg`, 桌面 `38%,81%` / 移动 `39%,85%`）：上 `BUSIEST` · 值 **`Oct 30`** · 下 `DAY IN 2026` · 像素日历 `[78,64,8,12],[114,64,8,12],[66,72,68,10],[66,82,8,48],[126,82,8,48],[66,122,68,8],[82,92,10,10],[98,92,10,10],[108,106,12,12]`

4. **双阶段物理弹簧、交互与参数**：
   - 阶段 1 弹出：按 `order` 错开 `70ms`，`scale 0 -> 1` 弹簧（`k = 320, c = 21`），`opacity = clamp(scale * 1.45, 0, 1)`。
   - 阶段 2 翻面：自 `860ms` 起按 `order` 错开 `105ms`，`rotY 0 -> 180` 弹簧（`k = 210, c = 17`），叠加中段抬升 `scale * (1 + 0.055 * sin(progress * PI))`。全部收敛（`|pos - target| < 0.001 && |vel| < 0.001`）立即贴齐终值并停止 `rAF`（静止 `0` 空转）。
   - 交互：点击舞台空白 / `.sdf-replay` / `Space` / `R` 重播全序列；点击单盘或聚焦按 `Enter` 做单盘 `+360deg` 弹簧硬币翻面并播报 `aria-live`。
   - 字体与合规：顶部双语 MIT 注释（注明 Open UI 条目链接，不含原 App 品牌名）；Google Fonts `Plus Jakarta Sans:wght@500;600;700;800` + `preconnect` + 隐藏 `.sdf-font-preload` + `document.fonts.load`；前缀 `.sdf-*` / `--sdf-*`；仅读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change`；支持 `?static=1`、`?phase=back|mid|settled`；`prefers-reduced-motion: reduce` 直接定格正面落定态且 `0` rAF。
   - **封面截图**：`1280×800 @1x`，`?static=1&theme=light`。

English summary: A zero-dependency single-file HTML showcase (`Plus Jakarta Sans` 500/600/700/800 via Google Fonts, `.sdf-*` / `--sdf-*`, light aurora `#f6a470` / dark twilight `#11131d`, `?theme=light|dark`, `?static=1`, `?phase=back|mid|settled`). Over a full-viewport 6-layer warm-cool radial mesh gradient and inline SVG fractal-noise film grain, seven tilted translucent circular stat discs (`clamp(128px, min(21.5vw, 28vh), 178px)` on desktop in an asymmetric constellation, 2-column vertical cluster on `<= 679px`) pop in sequentially (`70ms` stagger, `k=320, c=21` spring) showing an original 12-dot geometric compass back emblem, then execute a staggered 3D Y-axis coin flip (`860ms` + `105ms` stagger, `k=210, c=17` spring with `0.055 * sin` mid-flip lift) to reveal curved top/bottom `<textPath>` uppercase rim labels, original stepped pixel-art inline SVG watermarks, and bold tabular-nums studio metrics (`14K`, `502`, `1,322`, `1%`, `16.1K`, `0.1%`, `Oct 30`, `/* tnum-checked */`). Stops `rAF` immediately upon convergence (`0` idle `rAF`), supports stage click / `Space` / `R` full replay, individual disc `360°` spin, keyboard focus, and reduced-motion fallback. Captured at `1280×800 @1x` with `?static=1&theme=light`.
