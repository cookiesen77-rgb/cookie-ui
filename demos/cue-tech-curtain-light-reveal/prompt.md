# Prompt

> 技法参考 Cue 组件 Curtain Of Light Reveal（https://www.cuedesign.space/?c=cue340），本文按公开预览实测数值重写，代码、文案与 3 幅工作室艺术内联 SVG 版画全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：光幕下落揭晓生成卡片（`Curtain Of Light Reveal`）。居中白色大圆角卡片起初为紧凑空态（`300×174px`），点击 `Generate` 后画幅平滑伸展至 `4:5` 竖幅（`276×345px`），先呈现柔和冰蓝紫呼吸流光思考态，随即一道 6 色标径向白光幕自顶而下扫落，同步驱动底层原创工作室艺术版画由上至下揭开蒙版、去模糊（`14px → 0px`）并微缩归位（`1.08 → 1.0`），完成后优雅展高底部标题与 `Open` 按钮，支持全屏磨砂灯箱与 3 幅作品轮换，静止与定格态严格 `0` 空转 `rAF`：

1. **顶部声明、字体与双主题令牌**：
   - 顶部注明参考 Cue · `Curtain Of Light Reveal`（`https://www.cuedesign.space/?c=cue340`）与中英双语 MIT 原创声明。
   - 仅用 Google Fonts 固定字重 `Inter:wght@400;500`（带 `preconnect` 与 `display=swap`），回退栈 `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，页内放隐藏 `.crtn-sr` 预热 400/500 并调用 `document.fonts.load`。
   - 全部类名与变量使用 `.crtn-*` / `--crtn-*`（严禁 `--ink*`、`--toast*`、`?scheme=`）。
   - 三层双主题（`:root` 浅色、`@media (prefers-color-scheme: dark)` 与 `:root[data-theme="dark"]` 深色、`:root[data-theme="light"]` 浅色），`<head>` 同步脚本只读 `?theme=light|dark`，并监听 `matchMedia('(prefers-color-scheme: dark)') change`：
     - 浅色：`--crtn-bg: #f4f4f2`、`--crtn-card: #ffffff`、`--crtn-text: #161616`、`--crtn-muted: #6c6c66`、`--crtn-subtle: #6f6f68`、`--crtn-btn-soft: #f2f2f0`（悬停 `#e8e8e5`）、`--crtn-cta-bg: #161616`、`--crtn-cta-text: #ffffff`、`--crtn-lb-bg: rgba(244,244,242,0.85)`；
     - 深色：`--crtn-bg: #0f1012`、`--crtn-card: #1a1b1f`、`--crtn-text: #f3f3f5`、`--crtn-muted: #a1a1aa`、`--crtn-subtle: #92929c`、`--crtn-btn-soft: #27282e`、`--crtn-cta-bg: #f3f3f5`、`--crtn-cta-text: #121214`、`--crtn-lb-bg: rgba(15,16,18,0.86)`。

2. **精确几何与四阶段光幕揭晓算法（`1024×640 @1.25x` 封面与 4/4 视口零溢出）**：
   - 舞台 `.crtn-stage`：`min-height: 100vh; display: grid; place-items: center; padding: 36px 16px; background: var(--crtn-bg);`
   - 中央栈 `.crtn-in`：`width: 300px; display: flex; flex-direction: column; align-items: center;`
   - 卡片壳 `.crtn-shell`：`width: 300px; background: var(--crtn-card); border-radius: 28px; padding: 12px; position: relative; overflow: hidden;`
   - 画幅窗 `.crtn-media`：`width: 276px; height: 150px;`（`thinking` / `curtain` / `done` 态平滑展开为 `345px`），`border-radius: 18px; position: relative; overflow: hidden; transition: height 0.6s cubic-bezier(0.3, 0.7, 0.2, 1);`
   - 四层重叠栈：
     1. **空态 `.crtn-empty`**：居中极简双弧旋标 SVG（`30×25px`）+ **`Your render will appear here.`**（`Inter 13.5px/18.9px w400 var(--crtn-muted)`），`transition: opacity 0.3s ease`。
     2. **思考柔光 `.crtn-think`**：`position: absolute; inset: 8px; border-radius: 14px; filter: blur(12px); background: linear-gradient(160deg, #d6dcfb, #cde4ff 55%, #d5f2ff);`（深色下 `#263058 → #1f3c64 → #1f4d61`），思考态呼吸脉动 `opacity 0.50..0.96`。
     3. **原创工作室艺术版画 `.crtn-art`**（3 幅可轮换内联 SVG，填满 `276×345` `viewBox="0 0 276 345"`，默认第 1 幅 `art=0`）：
        - **`art=0`（`Crimson Amphora`，封面必现！）**：整幅鲜明朱红背景 `#f3261b`（底部三分之一带深红 `#c41812` 斜切桌面阴影与深钴蓝底座台面 `#162a78`），中央立一只奶白与暖灰双面受光的雕塑双耳陶瓶（左右对称弧形提耳、瓶腹一条钴蓝水平细带、顶部钴蓝瓶口），瓶口上方斜浮一枚钴蓝椭圆光环与奶白小圆球，右上方偏右悬一轮明净奶白太阳圆盘（`r ≈ 34`）！构图极简锐利、高对比、零文字与外链图。
        - **`art=1`（`Cobalt Terrace`）**：深钴蓝建筑拱门柱廊、暖砂岩阶梯与斜切金白日光束。
        - **`art=2`（`Ochre Monolith`）**：焦赭石暖底、叠置石灰华圆球与炭黑地平线。
        - 在 `curtain` 阶段随进度 `p ∈ [0, 1]`（令 `e = p * p * (3 - 2 * p)`）驱动：
          - `mask-image: linear-gradient(#000 ${p * 124 - 24}%, transparent ${p * 124}%);`
          - `filter: blur(${((1 - e) * 14).toFixed(2)}px) brightness(${(1 + Math.sin(p * Math.PI) * 0.18).toFixed(3)}) saturate(${(0.85 + 0.15 * e).toFixed(3)});`
          - `transform: scale(${(1.08 - 0.08 * e).toFixed(4)});`
     4. **下落光幕层 `.crtn-light`**（覆盖整卡 `position: absolute; inset: -12px; filter: blur(9px); pointer-events: none;`）：
        - 随 `p ∈ [0, 1]` 将径向光幕圆心 `Y = -660 + p * 867`（从 `-660px` 扫至 `+207px`）：
          `background-image: radial-gradient(660px at 50% ${Y}px, rgba(255,255,255,0) 161.8px, rgba(255,255,255,0.5) 309.4px, rgba(255,255,255,0.96) 438.6px, rgba(255,255,255,0.82) 534.5px, rgba(255,255,255,0.42) 608.3px, rgba(255,255,255,0) 660px);`
        - 当 `state=curtain` 且 `p=0.58`（封面定格态！）时，画幅上部显现半去模糊微暖亮的朱红双耳陶瓶与光环日轮，中下部由明亮柔焦白色光幕柔和溶白过渡至卡底，卡下显示浅灰胶囊按钮 **`Generating ...`**（三个圆点居中）！
   - **可折叠底栏 `.crtn-capw`**：`display: grid; grid-template-rows: 0fr → 1fr; transition: grid-template-rows 0.5s cubic-bezier(0.3,0.7,0.2,1);`（`done` 态展开）：左为作品名（`15px/21px w500`）+ **`Made just now`**（`12.5px/17.5px w400 var(--crtn-subtle)`），右为 **`Open`** 钮（`h:34px; p:0 14px; r:10px; background: var(--crtn-btn-soft); 13.5px w500`）。
   - **卡下提示 `.crtn-note`**：`Two more studies are ready`（`12.5px var(--crtn-subtle)`，`done` 态淡入，其他态透明占位或隐藏）。
   - **主按钮 `.crtn-cta`**：`margin-top: 18px; height: 38px; padding: 0 16px; border-radius: 10px; font: 500 13.5px/18.9px var(--crtn-font); gap: 8px;`
     - `idle`：**`Generate`**（实色主钮）；`thinking` / `curtain`：**`Generating`** + 三圆点（`#eaeae7` 浅灰柔底深字，`disabled`）；`done`：**`Start over`**（浅灰柔底深字，点击重置并轮换至下一幅版画）。
   - **全屏磨砂灯箱 `.crtn-lb`**：点击 `Open` 展开全屏磨砂层并聚焦右上 `38×38 r:12px` 关闭钮，按 `Escape` 或点背景关闭并将焦点归还 `Open`。

3. **URL 参数与封面**：
   - 支持 `?theme=light|dark`、`?state=idle|thinking|curtain|done`、`?p=0..1`、`?art=0|1|2`、`?lightbox=1`、`?static=1`；动画完成及定格态严格 `0` 空转 `rAF`；`prefers-reduced-motion: reduce` 跳过缩放/光幕直接平滑淡入成片。
   - **封面截图**：`1024×640 @1.25x`（输出 `1280×800`），`?state=curtain&p=0.58&theme=light&static=1`。

English summary: A zero-dependency single-file HTML Curtain Of Light Reveal card (`Inter` 400/500 via Google Fonts, `.crtn-*` / `--crtn-*`, light/dark themes via `?theme=light|dark`, `?state=idle|thinking|curtain|done`, `?p=0..1`, `?art=0|1|2`, `?lightbox=1`, `?static=1`). A centered `300px`-wide white rounded card (`28px` radius, `12px` padding) starts compact (`276×150px` empty frame) and smoothly expands to `276×345px` (`0.6s cubic-bezier(0.3,0.7,0.2,1)`) when clicking `Generate`, cycling through an ice-blue blurred thinking aura into a downward-sweeping 6-stop radial white light curtain (`660px at 50% Ypx`, `Y: -660 → +207px`, `blur(9px)`) that synchronously unmasks (`linear-gradient`), de-blurs (`14px → 0`), and settles (`scale 1.08 → 1`) one of 3 original inline-SVG studio graphic artworks (`Crimson Amphora` default on `#f3261b` scarlet with white/grey sculptural vessel, cobalt ring, and cream sun disc). Ends with a `grid-template-rows` caption bar (`Open` lightbox with Escape focus return) and `0` idle `rAF`. Captured at `1024×640 @1.25x` (`1280×800`) with `?state=curtain&p=0.58&theme=light&static=1`.
