# Prompt

> 技法参考 Cue 组件 Mood Orb Picker（https://www.cuedesign.space/?c=cue378），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张居中的正方形情绪色彩球选择器卡片。中间是一条无限循环的 6 球水平 WebGL（含 Canvas 2D 回退）轮播轨道：处于卡片正中的选中球收束为边缘锐利的 `104px` 丝绸流体圆球，退向左右两侧的相邻球则按离轴距离略微放大并变形为外缘羽化模糊的有机液态颜料云团；支持指针拖拽甩动、点按左右侧、滚轮和方向键切换，点击右下角动作文字即可确认应用当前情绪。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）加载 `Inter` 字重 `400`、`500`；字体栈 `Inter, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 浅色主题（默认）：
  - 页面背景 `#f2f2f0`；卡片背景 `#ffffff`（无边框、无阴影）；
  - 主文字 `#17181a`；次文字（副标题、球名、计数、已选态文字）`#8e8e94`；
  - 卡片聚焦环 `.orbc-card:focus-visible`：`2px solid #9a9aa0`（`outline-offset: -2px`）；按钮聚焦环 `2px solid #17181a`（`outline-offset: 4px; border-radius: 6px`）。
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 页面背景 `#101012`；卡片背景 `#1a1a1d` 配 `inset 0 0 0 1px rgba(255,255,255,0.08)`；
  - 主文字 `#f2f2f4`；次文字 `#94949c`；聚焦环 `#f2f2f4`。
- 6 组无限循环情绪球名称与 4 色丝绸色谱（默认启动为第 4 项 `Cove`）：
  1. `Moss`（`1 of 6`）：`#a6ccc1` / `#7eb76e` / `#649b5c` / `#9bc9ad`
  2. `Plum`（`2 of 6`）：`#a06584` / `#9a799b` / `#737797` / `#854c69`
  3. `Flare`（`3 of 6`）：`#f14c1d` / `#e25e2c` / `#dc4119` / `#ce672c`
  4. `Cove`（`4 of 6`，默认）：`#37b5ce` / `#32acbd` / `#2968cc` / `#25649f`
  5. `Bloom`（`5 of 6`）：`#8e67f4` / `#fb98ce` / `#e38cd3` / `#c978ac`
  6. `Ochre`（`6 of 6`）：`#f6ab3b` / `#f3aa3c` / `#c67422` / `#89a35d`

## 结构与数值（1440×900 与 390×844 均居中且无横向滚动）

- 页面容器：`min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: 64px 16px; background: var(--page-bg);`
- 卡片 `.orbc-card`（`role="group" aria-label="Select a mood" tabindex="0"`）：
  - `position: relative; width: min(420px, 100%); aspect-ratio: 1 / 1; border-radius: 28px; background: var(--card-bg); overflow: hidden;`（1440 下 `420×420`，390 下 `358×358`）。
- 顶部文案 `.orbc-top`：`position: absolute; top: 28px; left: 28px; right: 28px; z-index: 2; pointer-events: none;`
  - 标题 `<h3>`：`Select a mood`，`24px` / 字重 `400` / 行高 `27.6px`（`1.15`） / 字距 `-0.4px` / `#17181a`；
  - 副标题 `<p>`：`Your studio draws its tones from the orb you pick.`，`14px` / 字重 `400` / 行高 `20.3px`（`1.45`） / `max-width: 280px` / `margin-top: 8px` / `#8e8e94`（精确折为两行）。
- 轮播画布 `<canvas class="orbc-canvas">`：`position: absolute; left: 0; top: 50%; width: 100%; height: 260px; margin-top: -118px; display: block; cursor: grab; touch-action: pan-y;`（拖拽时 `cursor: grabbing`，按 `Math.min(devicePixelRatio, 2)` 同步内部缓冲）。
  - 6 颗球在水平无限循环轨道上按间距约卡片宽 `45%`（420px 下约 `188px`）排布；
  - 归一化离中心距 `d = |slotX - centerX| / spacing`：
    - 正中球（`d = 0`）：精确圆形、直径 `104px`（半径 `52px`），边缘锐利抗锯齿（1.5px），内部渲染持续缓慢流动的 4 色丝绸波纹（domain-warped 噪声 + 柔和球面明暗）；
    - 左右相邻球（`d → 1`）：半径放大至 `~1.28×`，轮廓沿有机谐波变形为液态软云团，外缘带约 `14–18px` 柔和羽化模糊，露出于卡片左右边缘。
- 当前球名 `.orbc-name`：`position: absolute; left: 0; right: 0; top: calc(50% + 82px); text-align: center; font-size: 14px; font-weight: 400; line-height: 16.8px; letter-spacing: -0.1px; color: #8e8e94; pointer-events: none;`（随拖拽偏移淡出淡入）。
- 底栏 `.orbc-foot`：`position: absolute; left: 28px; right: 28px; bottom: 26px; display: flex; align-items: center; justify-content: space-between; font-size: 14px; line-height: 16.8px;`
  - 左侧计数 `.orbc-count`：`4 of 6`，`#8e8e94`，`font-variant-numeric: tabular-nums`；
  - 右侧确认钮 `.orbc-use`：`Use Cove`，`font-weight: 500; color: #17181a; background: transparent; border: 0; padding: 6px 0; margin: -6px 0; cursor: pointer; transition: opacity 0.2s, color 0.2s;`（悬停 `opacity: 0.65`）。点击确认后切换为 `Selected`（颜色淡化为 `#8e8e94`），滑动到其他球恢复为 `Use <Name>`。

## 交互物理、键盘、减少动态与截图参数

- 弹簧阻尼物理（`stiffness ≈ 180, damping ≈ 22`）驱动连续浮点轨道位置向整数吸附并无缝模 6 环绕；支持指针捕获横向拖拽甩动、轻点画布左/右侧 1/3 切上/下一项、滚轮轻拨切换。
- 键盘：`ArrowLeft` / `ArrowRight` 切换上/下一球，`Home` / `End` 跳首/尾项，`Enter` / `Space` 在按钮上确认应用，附 `sr-only` `role="status"` 播报。
- `prefers-reduced-motion: reduce`：停止流体连续流动与弹簧过冲，保留清晰静帧球体与完整切球交互。
- URL 参数支持：
  - `?mood=moss|plum|flare|cove|bloom|ochre`（或 `?index=1..6`，默认 `cove`）；
  - `?selected=1` 进入已确认 `Selected` 态；
  - `&freeze` 锁定流体着色器在第 0 帧用于确定性截屏。

English summary: a centered 420×420 (1:1, radius 28px) fluid mood orb picker card on `#f2f2f0` (dark `#101012` / card `#1a1a1d`) using Inter 400/500. Top header shows "Select a mood" (24px) and a 2-line subtitle (`max-width: 280px`). Across the middle sits a `420×260` WebGL (with 2D fallback) canvas running an infinite spring-damped 6-orb horizontal carousel (`Moss`, `Plum`, `Flare`, `Cove`, `Bloom`, `Ochre`, defaulting to `4 of 6 · Cove`): the centered orb tightens into a crisp `104px` circle of flowing 4-color silk gradients, while off-axis neighbors expand (~1.28×), warp organically, and feather softly into liquid blobs at the card edges. Supports pointer drag/fling, side-click, wheel, and keyboard arrows, with the orb name centered at `calc(50% + 82px)` and a footer (`4 of 6` / `Use Cove` → `Selected`) 26px from the bottom. Capture uses `?mood=cove&freeze` at `1024×640`.
