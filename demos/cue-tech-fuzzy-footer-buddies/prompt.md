# Prompt

> 技法参考 Cue 组件 Fuzzy Footer Buddies（https://www.cuedesign.space/?c=cue354），本文按公开预览实测数值重写，代码、品牌文案、巨幅拱形字标与 6 只长绒毛物理伙伴 Canvas 引擎全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：滚动触发的长绒毛页脚伙伴（`Feltworks — Fuzzy Footer Buddies`）。页面上方为简洁滚动引导区，下方为三栏极简页脚与通栏巨幅拱形品牌字标 `Feltworks`，当用户滚动至页脚或点击 `Drop them again` 时，6 只色彩明快、长满蓬松定向绒毛并带纯白胶囊双眼的立体伙伴从顶缘三层渐进柔焦白雾中依次坠落、弹性碰撞并稳落于巨幅字标前方，支持指针轻推/拖拽抛掷，收敛静止后立即停止 `rAF`（严格 `0` 空转）：

1. **顶部声明、字体与双主题令牌**：
   - 顶部注明参考 Cue · `Fuzzy Footer Buddies`（`https://www.cuedesign.space/?c=cue354`）与中英双语 MIT 原创声明。
   - 仅用 Google Fonts 固定字重 `Inter:wght@400;500`（带 `preconnect` 与 `display=swap`），回退栈 `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，页内放隐藏 `.ffb-sr`（`position: fixed; width: 1px; height: 1px; overflow: hidden;`）预热 400/500 并调用 `document.fonts.load`。
   - 全部类名与变量使用 `.ffb-*` / `--ffb-*`（禁用 `--ink*`、`--toast*` 与 `?scheme=`）。
   - 三层双主题（`:root` 浅色、`@media (prefers-color-scheme: dark)` 与 `:root[data-theme="dark"]` 深色、`:root[data-theme="light"]` 浅色），`<head>` 同步脚本只读 `?theme=light|dark`，并监听 `matchMedia('(prefers-color-scheme: dark)') change` 即时重绘 Canvas：
     - 浅色：`--ffb-bg: #ffffff`、`--ffb-text: #111113`、`--ffb-body: #3a3a40`、`--ffb-muted: #686870`、`--ffb-line: rgba(17,17,19,0.08)`、`--ffb-haze-top: #ffffff`；
     - 深色：`--ffb-bg: #0c0c0e`、`--ffb-text: #f3f3f5`、`--ffb-body: #b6b6be`、`--ffb-muted: #8e8e98`、`--ffb-line: rgba(255,255,255,0.10)`、`--ffb-haze-top: #0c0c0e`。

2. **页面布局与精确几何（`1440×900`、`1280×800`、`800×600`、`390×844` 均零横向溢出）**：
   - 外壳 `.ffb-page`：`background: var(--ffb-bg); color: var(--ffb-text); min-height: 100vh; overflow-x: clip;`
   - **顶部引导区 `.ffb-hero`**：桌面高 `70vh`（`1440×900` 约 `630px`；`<= 720px` 约 `590px`），居中垂直排布 `Scroll down`（`Inter 15px w400 var(--ffb-muted)`）与向下箭头 `↓`（`20px`，`1.6s ease-in-out infinite` 轻微上下微动；`?static=1` 或 `prefers-reduced-motion: reduce` 静止）。
   - **页脚 `.ffb-foot`**：`position: relative; border-top: 1px solid var(--ffb-line); padding: 72px 64px 0; overflow: hidden;`（`<= 720px`：`padding: 72px 20px 0;`）。
     - **顶行 `.ffb-top`**：`max-width: 1312px; margin: 0 auto; display: grid; grid-template-columns: minmax(260px, 474px) 1fr; gap: 48px;`（`<= 860px` 单列 `gap: 36px`）：
       - 左品牌 `.ffb-brand`：品牌名 **`Feltworks`**（`Inter 22px w500 ls:-0.44px`）+ 标语 **`Quiet objects that feel good to hold.`**（`margin-top: 8px; max-width: 248px; Inter 15px/22.5px w400 var(--ffb-body)`）；
       - 右三列导航 `.ffb-cols`（`aria-label="Footer"`，`repeat(3, 1fr)`, `gap: 24px`；`<= 640px` `repeat(2, 1fr)`）：
         - `Studio`：`Catalog`、`Editions`、`Journal`、`Stockists`
         - `Practice`：`Profile`、`Openings`、`Notes`、`Reach us`
         - `Channels`：`X`、`Instagram`、`Are.na`、`GitHub`
         - 栏题 `13px var(--ffb-muted); margin-bottom: 14px;`，链接 `15px/20px var(--ffb-text)`，项间距 `10px`，`transition: color 0.2s ease`。
     - **法律底行 `.ffb-bottom`**：`max-width: 1312px; margin: 64px auto 0; padding-top: 20px; border-top: 1px solid var(--ffb-line); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px; font-size: 13px;`
       - 左：`© 2026 Feltworks`（`var(--ffb-muted)`）；
       - 右（`gap: 20px`）：`Privacy`、`Terms`（`var(--ffb-muted)`）、按钮 **`Drop them again`**（`Inter 13px w400 var(--ffb-text)`，点击立即重新抛落 6 只毛绒伙伴）。
     - **巨幅拱形品牌字标 `.ffb-word`**（`aria-label="Feltworks"`）：
       - 位于底行下方 `margin-top: 100px`（`1280×800` 下约 `margin-top: 90px`），居中通栏，字号 `clamp(72px, 27.3vw, 394px)`，行高 `0.82`，`letter-spacing: -0.065em`，`Inter 400`，色值 `var(--ffb-text)`；
       - 9 个字母 `F e l t w o r k s` 拆成独立 `<span class="ffb-ch">`，`display: inline-block; transform-origin: center top;`，以中间字母 `w`（索引 4）为顶点，向两侧每步（`d = i - 4`）施加 `rotate(d * 2.25deg) translateY(d * d * 3.2px)` 柔和上拱曲线。
     - **物理画布舞台 `.ffb-stage`**：`position: absolute; left: 0; right: 0; bottom: 0; height: clamp(148px, 30.4vw, 438px); z-index: 2;`，内含 HiDPI `<canvas class="ffb-canvas">`（覆盖拱形字标上方与前方空间）。
     - **顶缘三层渐进柔焦雾带 `.ffb-haze`**：`position: absolute; left: 0; right: 0; top: 0; height: clamp(38px, 6.3vw, 91px); pointer-events: none; z-index: 3;`，含 3 个绝对定位 `<i>` 渐进模糊蒙版层（`blur(2px)` 蒙版 `0..55%→100%`、`blur(6px)` 蒙版 `0..30%→70%`、`blur(14px)` 蒙版 `0%→45%`）以及 `::after` 顶部渐变融边 `linear-gradient(var(--ffb-haze-top), transparent 38%)`。

3. **6 只确定性长绒毛伙伴与刚体物理（零 `Math.random()`）**：
   - 使用确定性 Mulberry32 伪随机数在离屏 Canvas 为每只伙伴烘焙高密度定向长绒毛精灵（多层由底色暗绒到顶光亮绒的放射状/流向长毛束，带立体球面明暗衰减 + 一对微倾纯白圆角胶囊双眼），每帧先在底部绘制柔和椭圆形地面接触投影，再按刚体位置与旋转角绘制绒毛精灵。
   - 6 只伙伴由左至右的配色、造型与落点（在 `1280×800` 下横向均匀排布覆盖 `Feltworks` 字标前排，底部稳落画布底缘上方）：
     1. 琥珀黄胶囊（Marigold Pill）：`#f6ca2c` / `#d99b0e`，中心 `x ≈ 8%`，倾斜约 `-18deg`；
     2. 蔷薇粉双瓣云（Rose Cloud）：`#ec8eb7` / `#c95d8c`，中心 `x ≈ 21%`，微倾 `+8deg`；
     3. 钴天蓝大圆方枕（Cobalt Cushion）：`#4e8ef4` / `#225fd1`，中心 `x ≈ 35%`，略高饱满，微倾 `-12deg`；
     4. 珊瑚红竖圆块（Vermilion Brick）：`#f25442` / `#c92c1d`，中心 `x ≈ 54%`，倾斜 `+14deg`；
     5. 翠苔绿菱方枕（Clover Pillow）：`#4ec971` / `#269948`，中心 `x ≈ 73%`，倾斜 `-22deg`；
     6. 丁香紫圆豆（Lilac Bean）：`#b399f5` / `#7f61d9`，中心 `x ≈ 91%`，倾斜 `+15deg`。
   - **交互与零空转 `rAF`**：
     - 滚动使页脚进入视口或点击 `Drop them again` 时，6 只伙伴错峰从雾带上方坠落、地面弹性回弹、彼此碰撞分离并滚落静止；指针悬停可轻推，按下可拖拽抛掷；画布支持键盘聚焦后按 `Space`/`Enter` 重抛。
     - 物理收敛（全部速度与角速度低于阈值持续 `200ms`）或 `?static=1` / `prefers-reduced-motion: reduce` 下立即停止 `rAF`（静止严格 `0` 空转）。
   - **URL 参数与封面**：
     - 支持 `?theme=light|dark`、`?dropped=1`（打开即滚至页脚底部，用确定性物理步数一次性同步预结算到 6 只毛绒伙伴稳落 `Feltworks` 字标前的定格状态，严格 `0` 空转 `rAF`）、`?static=1`。
     - **封面截图**：`1280×800 @1x`，`?dropped=1&theme=light&static=1`。

English summary: A zero-dependency single-file HTML scroll-triggered Fuzzy Footer Buddies demo (`Feltworks`, `Inter` 400/500 via Google Fonts, `.ffb-*` / `--ffb-*`, light/dark themes via `?theme=light|dark`, `?dropped=1`, `?static=1`). Features a `70vh` scroll-down hero, a 3-column minimal footer (`Studio / Practice / Channels`) with a `Drop them again` button, a massive arched 9-letter `Feltworks` wordmark (`clamp(72px, 27.3vw, 394px)`), a 3-layer progressive `backdrop-filter` blur haze along the top of the footer stage (`blur 2/6/14px`), and 6 deterministic Mulberry32-seeded furry plush characters (Marigold Pill, Rose Cloud, Cobalt Cushion, Vermilion Brick, Clover Pillow, Lilac Bean) with white pill eyes, soft floor contact shadows, and 2D rigid-body drop/bounce/drag physics on HiDPI 2D Canvas. Stops `rAF` immediately upon settling or under `?static=1` / `prefers-reduced-motion: reduce`. Captured at `1280×800 @1x` with `?dropped=1&theme=light&static=1`.
