# Prompt

> 技法参考 Cue 组件 3D Gold Membership Coin（https://www.cuedesign.space/?c=cue402），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖，严禁引入 Three.js 或任何外链图片/图标）：一个全屏展示的 3D 金属黄金会员硬币卡片。全屏纯净白底中央偏上悬浮着一枚纯原生 WebGL/Canvas 绘制的立体黄金纪念币（带金属斜切倒角、精细珍珠点环、正面 `Cinzel 700` 立体浮雕编号与外环铭文、背面原创徽章浮雕与本地图片上传转浮雕能力）；硬币下方居中排布标题、等宽编号与双圆角分享按钮，右上角有圆形关闭按钮，左下角有一排淡雅的胶囊控制条。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500` 与 `Cinzel:wght@700`（Canvas 绘制币面前主动调用 `document.fonts.load('700 48px Cinzel')` 并等待 `document.fonts.ready`，确保两族字体均进入 `loaded` 状态）。
- 界面字体栈：`Inter, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 字号 / 字重 / 行高 / 字距：
  - 主标题 `h2`（`Charter member`）：`22px` / `500` / `30.8px`（`1.4`）/ `-0.22px`（`-0.01em`）
  - 副标题 `p`（`No. 001 of 100`）：`13px` / `400` / `18.2px`（`1.4`），`font-variant-numeric: tabular-nums`，`opacity: 0.5`
  - 分享主/次按钮（`Share pass`、`Copy link`）：`13px` / `500` / `normal`（高度 `34px`）
  - 底部胶囊控件（`Use preset`、`Upload face`、`No.` 输入、`Flip`）：`12px` / `400` / `16.8px`（`1.4`）
  - 右上关闭钮（`✕`）：`16px` / `400`
- 浅色主题（默认）：
  - 页面舞台背景 `#ffffff`，主文字 `#1a1a1a`；
  - 右上关闭钮：底 `rgba(0, 0, 0, 0.05)`，文字 `#666666`；
  - 主按钮 `Share pass`：底 `#1a1a1a`，文字 `#ffffff`；
  - 次按钮 `Copy link`：底 `rgba(0, 0, 0, 0.06)`，文字 `#1a1a1a`；
  - 底部控制胶囊：底 `#ffffff`，边框 `1px solid rgba(0, 0, 0, 0.1)`，文字 `#333333`；
  - `:focus-visible` 焦点环：`2px solid #9a6b16`，`outline-offset: 2px`。
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 页面舞台背景 `#111113`，主文字 `#f2f2f0`；
  - 关闭钮底 `rgba(255, 255, 255, 0.08)`、文字 `#b8b8b4`；
  - 主按钮底 `#f2f2f0`、文字 `#111113`；次按钮底 `rgba(255, 255, 255, 0.10)`、文字 `#f2f2f0`；
  - 底部控制胶囊底 `#1c1c20`、边框 `1px solid rgba(255, 255, 255, 0.14)`、文字 `#e4e4e0`；焦点环 `#e6b84c`。

## 结构与数值（1440×900 与 390×844 均无横向滚动）

- 舞台容器 `<main class="mcoin">`：`position: relative; width: 100%; height: 100dvh; overflow: hidden; background: var(--bg); color: var(--fg);`
- 3D 硬币画布 `<canvas class="mcoin-gl" role="img" tabindex="0" aria-label="Charter member, No. 001 of 100">`：
  - `position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; touch-action: none;`
  - 视口尺寸变化时同步 `canvas.width = Math.round(rect.width * dpr)` 与 `canvas.height = Math.round(rect.height * dpr)`（初始缓存宽高从 `0` 起算，保证 1x 与 2x DPR 均清晰锐利）。
- 右上关闭钮 `<button type="button" class="mcoin-close" aria-label="Close">✕</button>`：
  - `position: absolute; top: 24px; right: 24px; width: 30px; height: 30px; border-radius: 50%; border: 0; background: var(--close-bg); color: var(--close-fg); display: grid; place-items: center; z-index: 3;`
- 居中信息区 `<section class="mcoin-info">`：
  - 桌面（`> 640px`）：`position: absolute; left: 50%; top: 72%; transform: translateX(-50%); text-align: center; z-index: 2;`（`1440×900` 下 `y = 648px`，总高 `107px`；`1280×800` 下 `y = 576px`）；
  - 手机（`<= 640px`）：`top: 66%;`（`390×844` 下 `y = 557px`）；
  - 入场淡入：`opacity: 0; transition: opacity 0.7s ease;` → 加 `.on` 后 `opacity: 1`（`?static=1` 与减少动态下首帧即 `.on`）；
  - 内部依次为：
    - `<h2>Charter member</h2>`（`margin: 0; white-space: nowrap;`）
    - `<p class="mcoin-sub">No. 001 of 100</p>`（`margin: 6px 0 0;`，编号 `< 1000` 补零至 3 位）
    - `.mcoin-share`（`margin-top: 18px; display: flex; justify-content: center; gap: 8px;`）：两枚 `height: 34px; padding: 9px 16px; border-radius: 999px; border: 0; transition: transform 0.15s;` 按钮，左 `Share pass`、右 `Copy link`。
- 底部控制条 `.mcoin-controls`：
  - 桌面（`> 640px`）：`position: absolute; bottom: 24px; left: 24px; display: flex; align-items: center; gap: 8px; opacity: 0.6; transition: opacity 0.2s; z-index: 3;`（悬停或 `:focus-within` 时 `opacity: 1`）；
  - 手机（`<= 640px`）：`left: 12px; right: 12px; bottom: 12px; justify-content: center; gap: 6px;`；
  - 内含 4 枚同高胶囊（`height: 32.8px; padding: 7px 12px; border-radius: 999px; border: 1px solid var(--pill-border); background: var(--pill-bg); color: var(--pill-fg); display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;`）：
    1. `<button type="button">Use preset</button>`
    2. `<label>Upload face<input type="file" accept="image/*" class="sr-only"></label>`
    3. `<label>No.<input type="number" min="1" max="9999" value="1" aria-label="Edition number"></label>`（输入框宽 `44px`，无边框透明底，`tabular-nums`）
    4. `<button type="button">Flip</button>`
- 关闭恢复态：点击 `✕` 或按 `Escape` 收起硬币与信息区，中央浮出圆角胶囊按钮 `Show coin`，点击重新展示并重播入场旋转。

## 3D 黄金硬币渲染规格（纯原生 WebGL，零外链）

- **屏幕尺寸与圆心**：
  - 硬币正对镜头时视觉直径为 `min(352px, 39.1vh, 74vw)`（`1440×900` 下 `352px`，`1280×800` 下约 `313px`，`390×844` 下 `288px`）；
  - 硬币圆心位于画面 `(50% W, 40% H)`（`<= 640px` 时 `(50% W, 41.4% H)`）；
  - 透明背景清屏（`gl.clearColor(0, 0, 0, 0)`），使金属硬币直接悬浮在浅白或深黑舞台上。
- **3D 圆柱几何**：半径 `1.0`，厚度约直径的 `8.5%`（`0.17`），圆周 `96–128` 分段，含正面圆盘、背面圆盘与精细竖向滚花（reeded）黄金侧壁及微斜倒角。
- **离屏 2D Canvas 高度图 → Sobel 法线贴图（`1024×1024`）**：
  - **正面（Obverse）**：
    - 外缘凸边 + 内侧约 `116` 颗均匀珍珠圆点环（beaded ring）；
    - 外环弧形铭文带（`700 Cinzel`）：沿圆周等距排列 6 组 `LUX` 与 6 枚间隔圆点，**相位严格固定：12 点钟方向（`0°` 顶中）为圆点，6 组 `LUX` 分别居中位于 `±30°`、`±90°`、`±150°`（即 1 点、3 点、5 点、7 点、9 点、11 点钟方向），文字沿圆弧切向排布且底边朝向圆心**；
    - **中央圆域必须纯净光滑**：外环 `LUX` 与中央数字之间**不加额外的内分隔圆环**，中央币面保持**平滑纯净的细腻拉丝哑光黄金底面**，**禁止绘制任何放射光芒线、纹理底纹或 `MINT 2026` 上下装饰横线**，让浮雕文字成为唯一视觉主角；
    - 中央压印排版（全部 `700 Cinzel`）：上方小字 `HOLDER NO.`（约 `y = 32%`）、正中巨大浮雕数字 `001`（约 `y = 52%`，字高约直径 `24%`，随 `No.` 输入实时重绘）、下方小字 `MINT 2026`（约 `y = 70%`）；
    - 经轻微平滑转切线空间法线贴图 + 凹缝环境遮蔽（AO），确保浮雕字边缘亮金受光、背光缘深棕压印凹缝形成锐利立体对比。
  - **背面（Reverse）**：
    - 同款外缘凸边与珍珠点环，中央同样保持纯净哑光金底面（无放射线），上半圆弧铭文 `CHARTER MEMBER`，下半圆对称 `LUX` 与底部菱形星徽；
    - 中央内置 3 套程序化黄金浮雕徽章（默认 0：日冕桂冠徽章；预设 1：展翼盾徽；预设 2：古典星盘指南针），点击 `Use preset` 循环切换并翻至背面展示；
    - `Upload face` 读取本地图片，居中裁切圆形、转灰度归一化并平滑生成真实浮雕高度图与法线贴图贴合背面。
- **金属黄金着色与朝向约定**：
  - **偏航角朝向**：`yaw = -26°` 时硬币正面朝右偏转、清晰露出**硬币左侧**厚实的竖向滚花黄金侧壁（`pitch = +4°` 轻微仰倾）；
  - **高饱和深沉纯金铸币色泽**：币面中调维持**深沉浓郁的铸币暖琥珀金**（`#b87c14` → `#d4921c` 哑光金面，**切勿过度提亮曝光成浅柠檬黄或荧光黄**，避免暗沉偏绿黄铜灰），**仅在倒角边缘、滚花侧壁反光条与珍珠点顶面提亮出明亮香槟金白 `#fff3c4`**，暗部及浮雕字凹缝为深暖古铜棕 `#4a2504`；
  - 结合程序化摄影棚高光环境反射、Blinn-Phong 镜面高光与菲涅尔边缘提亮，左侧黄金侧壁映出明亮垂直镜面反射光带，中央纯金币面柔和细腻、浮雕数字 `001` 与 `HOLDER NO.` 边缘锐利清晰。

## 交互、键盘、减少动态与截图参数

- 默认入场硬币自旋减速落稳后缓慢持续公转；支持 Pointer Capture 自由 3D 拖拽旋转（带惯性阻尼）；点击 `Flip` 平滑旋转 `180°` 翻面；点击 `Share pass` 短暂显示 `Shared`（`1.8s`）；点击 `Copy link` 复制链接并短暂显示 `Copied`（`2s`）。
- 键盘：聚焦画布时 `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` 旋转，`Enter`/`Space`/`F` 翻转，`R` 重播入场，`Escape` 关闭。
- `prefers-reduced-motion: reduce`：停止持续自旋，静止停于立体倾角（`yaw = -26°, pitch = 4°`），信息区首帧完全显示，所有交互即时响应。
- URL 参数支持：
  - `?angle=<yawDeg>,<pitchDeg>`（如 `?angle=-26,4`：指定偏航与俯仰角，`0,0` 为正面直视，`180,0` 为背面直视）；
  - `?side=front|back`、`?preset=0|1|2`、`?no=1..9999`；
  - `?static=1`（冻结旋转且信息区立刻完全显示，用于截屏对照）。

English summary: a full-viewport 3D metallic gold membership coin showcase on `#ffffff` (dark `#111113`) with zero external dependencies besides Google Fonts (`Inter` 400/500 and `Cinzel` 700). A pure native WebGL canvas renders a deep, rich 24K minted amber-gold beveled cylinder (rich warm amber-gold midtones `#b87c14`–`#d4921c` across the satin coin face—never overexposed lemon/neon yellow or dull olive brass; bright `#fff3c4` champagne specular reserved for the beveled rim, reeded edge streak, and pearl bead tops; deep `#4a2504` bronze crevices; diameter `min(352px, 39.1vh, 74vw)`, thickness ~8.5% of diameter, centered at `50% × 40%`) with procedural 1024×1024 Sobel normal-mapped relief. At `yaw = -26°, pitch = 4°`, the obverse faces right to reveal the thick reeded gold edge on the LEFT side. The obverse has a beaded perimeter ring, six radial `LUX` inscriptions centered at `±30° / ±90° / ±150°` with separator dots starting at 12 o'clock (`0°`), and a completely smooth, uncluttered satin-gold central field (NO sunburst rays, NO inner divider ring, NO horizontal rules around `MINT 2026`) carrying `HOLDER NO.`, live-updating `001`, and `MINT 2026` in `Cinzel 700`. The reverse features `CHARTER MEMBER`, `LUX`, three procedural emblem presets (`Use preset`), and local image-to-relief upload (`Upload face`). Below the coin (`top: 72%` desktop, `66%` mobile) sit `Charter member` (`22px/500`), `No. 001 of 100` (`13px` tabular-nums, `opacity: 0.5`), and `Share pass` / `Copy link` pill buttons; a `30×30` close button sits top-right (`24px`) and a 4-pill control bar (`Use preset`, `Upload face`, `No.` input, `Flip`) sits bottom-left (`24px`, `opacity: 0.6`). Supports inertial 3D drag, flip animation, keyboard controls, reduced motion, and `?angle=-26,4&static=1` for capture at `1280×800`.
