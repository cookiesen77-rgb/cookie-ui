# Prompt

> 技法参考 Cue 组件 Tile Rift Page Transition（https://www.cuedesign.space/?c=cue371），本文按公开预览实测数值重写，代码、四幕章节与确定性像素裂隙 Canvas 算法全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：滚动驱动像素裂隙全屏转场（`Tile Rift Page Transition — Chapters`）。在 `460vh` 滚动轨道内置一幅 `100vh` 粘性舞台，随页面纵向滚动在 `Chapter 1` 至 `Chapter 4` 四幕之间触发三段由 2D Canvas 渲染的 **确定性 `10px` 像素网格裂隙转场**（每段先自左右边缘向中央有机波浪缝合拢遮幕，在中点无痕切换底层章节，再自中央波浪缝向两侧撕裂打开并飞溅 `8×8px` 亮色像素块）：

1. **轨道、粘性舞台与四幕章节**：
   - `.trf-track`：`position: relative; width: 100%; height: 460vh;`（`1440×900` 下 `scrollHeight = 4140px`，`390×844` 下 `3882px`）。
   - `.trf-stage`：`position: sticky; top: 0; width: 100%; height: 100vh; overflow: hidden;`（`role="region" aria-label="Scroll-driven tile rift page transitions"`）。
   - 4 幕 `.trf-sec`：`position: absolute; inset: 0; display: grid; place-items: center; padding: 24px; visibility: hidden;`（仅当前激活幕 `.is-active { visibility: visible; }`）。
   - 居中标题 `.trf-heading`：`margin: 0; font: 400 clamp(40px, 6vw, 86.4px)/1 var(--trf-font); letter-spacing: -0.035em; text-align: center;`（`1440px` 为 `86.4px / ls -3.024px`；`390px` 为 `40px / ls -1.4px`）。
   - 四幕标题与双主题配色：
     - `data-ch="0"` **`Chapter 1`**：浅色 `#eef2ff` / `#111111`；深色 `#131826` / `#f4f4f6`；
     - `data-ch="1"` **`Chapter 2`**：浅色 `#fff3ea` / `#111111`；深色 `#231a15` / `#f4f4f6`；
     - `data-ch="2"` **`Chapter 3`**：浅色 `#171a22` / `#f4f4f6`；深色 `#10131a` / `#f4f4f6`；
     - `data-ch="3"` **`Chapter 4`**：浅色 `#06070a` / `#f4f4f6`；深色 `#050608` / `#f4f4f6`。
   - `<canvas class="trf-canvas">`：`position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; z-index: 2;`（按 `min(devicePixelRatio, 2)` 缩放高清绘制，保持逻辑 `10px` 网格）。

2. **确定性像素裂隙 Canvas 算法（零 `Math.random()`）**：
   - 全局进度 `p = clamp(scrollY / maxScroll, 0, 1)`，交互滚动时用指数阻尼跟随 `curP += (targetP - curP) * min(1, dt * 12)`，当 `|targetP - curP| < 0.00025` 时贴合目标并**立即停止 `rAF`（静止 `0` 空转）**；`?static=1` 或带 `?p=` 初始化时零阻尼即时渲染且 `0` rAF。
   - 三段转场：`s = curP * 3`、`k = min(2, floor(s))`、`u = s - k`：
     - 停留区 `u <= 0.15` 显第 `k` 幕且清空画布；`u >= 0.85` 显第 `k+1` 幕且清空画布。
     - 活动区 `u ∈ (0.15, 0.85)`，归一化 `v = (u - 0.15) / 0.70`：
       - `v < 0.5`：底层显第 `k` 幕，`open = 1 - smoothstep(v * 2)`（由外向中合拢）；
       - `v >= 0.5`：底层切第 `k+1` 幕，`open = smoothstep((v - 0.5) * 2)`（由中向外撕开）。
   - **确定性 2D 哈希**（严格复用此公式确保逐格一致）：
     ```js
     function hash2d(c, r, salt) {
       var n = Math.imul(c + 37, 374761393) ^ Math.imul(r + 91, 668265263) ^ Math.imul(salt + 17, 1274126177);
       n = Math.imul(n ^ (n >>> 13), 1274126177);
       n = (n ^ (n >>> 16)) >>> 0;
       return n / 4294967296;
     }
     ```
   - **有机波浪中缝**（`PHASES = [0.42, 1.85, 3.28]`）：
     `seamAt(ny, k) = 0.5 + 0.075 * Math.sin(ny * 5.2 + PHASES[k]) + 0.032 * Math.cos(ny * 11.4 - PHASES[k] * 1.4)`。
   - **两遍绘制（`PITCH = 10`，`TILE = 8`，`cols = ceil(W/10)`，`rows = ceil(H/10)`，`edge = open * 1.06`）**：
     - 对每格 `(c, r)`：`nx = (c + 0.5) / cols`、`ny = (r + 0.5) / rows`、`d = Math.abs(nx - seamAt(ny, k)) / 0.56`。
     - **Pass 1（实心遮幕）**：若 `open < 0.025` 全屏实填 `sheetColor`；否则当 `d > edge + (hash2d(c, r, k*17+1) - 0.5) * 0.15` 时以 `10×10` 实填 `sheetColor`。
     - **Pass 2（`8×8px` 裂隙亮块，位于 `c*10+1, r*10+1` 保留 `2px` 格缝）**：取 `h2 = hash2d(c, r, k*31+7)`、`h3 = hash2d(c, r, k*47+13)`：
       - 若 `open < 0.06`（合拢中点缝线）：当 `d < 0.036` 且 `h2 > 0.42 + (d/0.036)*0.48` 时绘制中缝亮块（`globalAlpha = 0.52 + (1 - d/0.036)*0.42`）；
       - 否则令 `delta = d - edge`，`absDelta = Math.abs(delta)`：
         - 前沿密集带（`absDelta < 0.13`）：`prox = 1 - absDelta / 0.13`，当 `h2 < min(0.95, prox * 1.16)` 绘制亮块（`globalAlpha = clamp(0.32 + prox*0.68 - h3*0.14, 0.22, 1)`）；
         - 外侧飞溅火星（`0.13 <= delta < 0.24`）：`outT = 1 - (delta - 0.13) / 0.11`，当 `h2 < 0.19 * outT * outT` 绘制亮块（`globalAlpha = clamp(0.24 + outT*0.55, 0.18, 0.82)`）；
         - 内侧尾迹余烬（`-0.18 < delta <= -0.13`）：`inT = 1 - (-delta - 0.13) / 0.05`，当 `h2 < 0.11 * inT` 绘制亮块（`globalAlpha = clamp(0.25 + inT*0.45, 0.2, 0.7)`）。
   - **三段幕布色与裂隙色**：
     - 浅色下：`k=0` 幕布 `#ffffff`（裂隙蓝 `#2d5bff` / `#4e74ff` / `#9db3ff`，偶发米白高光 `#f3ede2`）；`k=1` 幕布由 `#ffffff`（`v<=0.30`）线性过渡经 `#9c9d9f`（`v=0.50`）至 `#0c0e13`（`v>=0.70`）（裂隙炽橙：`prox>0.76 && h3>0.55` 取 `#ff9447`，`prox>0.42 || h3>0.42` 取 `#ff6a14`，`h3>0.18` 取 `#c84d10`，其余 `#7a340f`）；`k=2` 幕布 `#0c0e13`（裂隙深蓝 `#4368f5` / `#2b4fe0` / `#1b2c66`）。
     - 深色下：三段幕布统一 `#0c0e13`，`k=0` 主亮蓝切 `#3b6cff`。系统主题变化（`matchMedia change`）时立即重绘 Canvas！

3. **导航、键盘、减少动态与参数**：
   - 右下角放轻透 4 点章节跳转条 `.trf-nav`（`opacity: 0.45`，悬停/聚焦亮起，`html[data-static="1"] .trf-nav { display: none !important; }`），配 `aria-live="polite"` 播报当前章节。
   - 键盘支持 `1`–`4`、`Home`、`End`、`PageUp`/`PageDown`、`ArrowUp`/`ArrowDown`；`prefers-reduced-motion: reduce` 跳过裂隙画布改用直接平滑淡入淡出切换章节。
   - 顶部双语 MIT 注释注明 Cue `Tile Rift Page Transition`（`https://www.cuedesign.space/?c=cue371`）；Google Fonts 固定加载 `Inter:wght@400;500` + `.trf-sr-only` 预热 + `document.fonts.load`；全部前缀 `.trf-*` / `--trf-*`；仅通过 `?theme=light|dark` 控制双主题，并支持 `?p=0..1`、`?static=1`。
   - **封面截图**：`1280×800 @1x`，`?p=0.58&theme=light&static=1`。

English summary: A zero-dependency single-file HTML scroll-driven Tile Rift Page Transition (`Inter` 400/500 via Google Fonts, `.trf-*` / `--trf-*`, light/dark themes, `?p=0..1`, `?theme=light|dark`, `?static=1`). A `460vh` scroll track pins a `100vh` sticky stage cycling through four full-bleed chapters (`Chapter 1` `#eef2ff`, `Chapter 2` `#fff3ea`, `Chapter 3` `#171a22`, `Chapter 4` `#06070a` in light mode; unified dark surfaces in dark mode) with `clamp(40px, 6vw, 86.4px)` centered titles (`letter-spacing: -0.035em`). Between chapters (`u ∈ (0.15, 0.85)` per 1/3 scroll segment), a DPR-scaled 2D Canvas renders a deterministic `10px`-grid pixel curtain that closes inward to a sinusoidal vertical seam (`seamAt`), swaps the underlying chapter at `v = 0.5`, and tears outward with `8×8px` glowing frontier tiles (cobalt blue for T0, ember orange `#ff6a14`/`#ff9447` with `#ffffff → #9c9d9f → #0c0e13` sheet transition for T1, sapphire blue for T2). Includes damped scroll tracking that cancels `rAF` immediately upon settling (0 idle `rAF`), keyboard chapter navigation, `matchMedia change` Canvas redraw, and reduced-motion crossfade fallback. Captured at `1280×800 @1x` with `?p=0.58&theme=light&static=1`.
