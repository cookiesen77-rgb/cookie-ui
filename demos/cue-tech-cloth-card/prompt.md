# Prompt

> 技法参考 Cue 组件 Cloth Card（https://www.cuedesign.space/?c=cue389），本文按公开预览实测数值重写，代码、3 幅程序化海报艺术、Verlet 织物仿真与着色均原创自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：由两枚顶角图钉悬垂、支持物理拖拽与松钉坠落换幕的 Verlet 织物海报卡（`Cloth Card`）。页面顶部写明中英双语 MIT 原创声明与 `https://www.cuedesign.space/?c=cue389` 参考注释。

1. **全屏画布舞台与构图比例（严格对齐 `1440×900` 与 `1280×800`）**：
   - 全屏舞台 `.clc-stage`：`position: relative; width: 100vw; height: 100vh; overflow: hidden; background: var(--clc-bg)`（浅 `#ffffff` / 深 `#0c0c0f`），内置全视口 HiDPI `<canvas>`（`dpr = Math.min(window.devicePixelRatio || 1, 2)`）。
   - 织物海报悬挂在画面水平正中：自然尺寸按视口自适应 `clothH = Math.min(540, viewH * 0.62)`、`clothW = Math.min(clothH * 0.65, viewW * 0.68)`（`1280×800` 下约 `322×496px`，`1440×900` 下约 `351×540px`），顶角两枚固定图钉位于画布垂直约 `15%` 高度处，左右间距与布宽对齐。
   - **两枚顶角实心圆钉**：直径 `9px`（半径 `4.5px`），居中对齐左上与右上钉点，浅色主题呈深炭灰立体圆点（`#48484c → #1d1d1f` 配轻投影），深色主题切为银白圆点（`#e8e8ed → #9a9aa2`）。
   - **底部极简触发钮 `.clc-hint`**：`<button class="clc-hint" type="button">Tap</button>`，固定于底部居中（`bottom: 26px; left: 50%; transform: translateX(-50%)`），`Inter 500 13px/18px; letter-spacing: -0.065px; color: var(--clc-hint)`（浅 `#6b6b68` / 深 `#9a9aa2`，满足对比度且带 `:focus-visible`）。

2. **Verlet 织物网格仿真与 3 幅原创程序化海报**：
   - **物理网格**：`COLS = 19, ROWS = 27` 质点，含结构（水平/垂直）、剪切（对角）与弯曲（跨 2 格）距离约束，每步 `6` 次迭代求解，空气阻尼 `0.985`；仅顶边两角质点 `(0, 0)` 与 `(COLS - 1, 0)` 钉住，重力自然拉出标志性的**顶部深 V 悬链线弧凹与双侧垂坠褶皱**。
   - **首帧即悬垂定型**：初始化时同步预迭代 `160` 步物理，让第一张海报首帧就完整自然垂挂在两枚图钉上（不要空白等待点击）。
   - **3 幅离屏 Canvas 原创程序化工作室海报（零外链图、零原站字样）**：
     1. **Poster 0（默认，`SOLIS`）**：深赤褐顶部渐变为炽热橙红、奶油暖白地平线背光，底缘压一条深红棕起伏地平山脊；画心竖立一座立体赤陶圆柱雕塑瓶（带暖橙侧高光与底座光晕），瓶身居中微排竖字 `S O L I S`。
     2. **Poster 1（`NOCTURNE`）**：曜黑顶空渐变为电光钴蓝与霜白底光，斜向悬浮磨砂银蓝几何棱柱与柔和冷光晕，配极简标记 `N° 02`。
     3. **Poster 2（`SOLSTICE`）**：深松苔绿渐变为暖羊皮纸沙丘色，居中绘多层极简砂岩圆拱与暖金太阳圆盘，底部排微标 `ATELIER 03`。
   - **织物光照渲染（WebGL1 为首选，带 Canvas 2D 降级）**：逐顶点计算平滑 3D 法线，结合斜上方主方向光、顶部柔光、褶皱凹谷暗部自阴影以及细密亚麻编织经纬微纹，在布面呈现真实绸缎/帆布垂感。

3. **交互与静止 `0` 空转 `rAF` 机制**：
   - **指针拖拽拉扯**：在布面上按下拖动时对邻近质点施加高斯衰减拉扯力，可实时扯动织物产生逼真涟漪与折痕，松手后弹性荡回静止。
   - **点击画布 / 点击 `Tap` / `Space` / `Enter` / `ArrowRight`**：松开两枚顶角图钉，当前织物在重力与微风下褶皱坠出画面底部，同时下一幅海报自上方柔和落入并挂上两枚图钉弹性垂荡收敛（三幅循环）。
   - **严格 `0` 空转 `rAF`**：每帧统计网格最大速度 `maxV`，当非拖拽、非切换且 `maxV < 0.02` 连续 `10` 帧时立即停止 `requestAnimationFrame`；指针移动/按下、点击、按键、缩放或 `matchMedia change` 立即唤醒重绘。
   - **`?static=1` 与 `prefers-reduced-motion: reduce`**：同步完成确定性预迭代后只绘制 1 帧并严禁启动 `rAF`；`?phase=drop` 定格松钉后半坠褶皱的瞬间。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（含 `preconnect` + `display=swap`）：`Inter:wght@500`，白名单回退栈 + `.clc-sr` 预热 + `document.fonts.load`。
- 专属前缀 `.clc-*` / `--clc-*`；严禁使用非专属前缀变量、本机路径、外链图片或原件品牌字样。
- 三层双主题（浅 `#ffffff`/`#6b6b68`/`#1d1d1f`，深 `#0c0c0f`/`#9a9aa2`/`#e8e8ed`），仅读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 实时更新。
- 支持 URL 参数：`?theme=light|dark`、`?poster=0|1|2`、`?phase=hang|drop`、`?static=1`。
- 4/4 视口（`1440×900`/`1280×800`/`800×600`/`390×844`）浅/深双主题零横向溢出、0 控制台报错。
- **封面截图**：`1280×800`（`@1x`），`?poster=0&phase=hang&theme=light&static=1`（展示纯白舞台中央由两枚深灰图钉悬垂的赤陶日落 `SOLIS` 织物海报、深 V 悬链褶皱、亚麻编织光影与底部极简 `Tap` 提示）。

English summary: A zero-dependency single-file HTML Verlet Cloth Card (`Inter` 500 via Google Fonts, `.clc-*` / `--clc-*`, light `#ffffff` and dark `#0c0c0f` themes). A full-viewport HiDPI WebGL1 canvas (with Canvas 2D fallback) simulates a `19×27` Verlet cloth mesh with structural, shear, and bend constraints pinned only at its two top corners (`9px` circular pins), producing a natural catenary top sag and directional woven-linen folds. Pre-steps 160 physics iterations synchronously so Poster 0 (`SOLIS` crimson-amber ceramic monolith, generated procedurally on an offscreen canvas alongside `NOCTURNE` and `SOLSTICE`) hangs settled on frame one with zero idle `rAF`. Users can drag to ripple the fabric or click / press `Tap` / `Space` / `Enter` to unpin and drop the cloth away while the next poster catches onto the pins, halting `rAF` once kinetic energy settles. Captured at `1280×800` (`@1x`) with `?poster=0&phase=hang&theme=light&static=1`.
