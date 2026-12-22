# Prompt

> 技法参考 Cue 组件 MrrRing Clay Chart（https://www.cuedesign.space/?c=cue405），本文按公开预览实测数值重写，代码全部自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外部图片/3D 库）：一张高质感 3D 哑光黏土月度收入图表卡。卡片默认呈现 **3D 黏土环形转盘（Ring 模式）**——12 块按季度着色的圆润倒角 3D 黏土积木围绕一圈极细径向刻度环排布，左右拖拽、滚轮或方向键即可旋转转盘切换月份，上方读数同步更新；向上拖拽卡片或点击底部提示钮，12 块黏土积木会沿 3D 透视空间丝滑展开立起为 **12 根并排 3D 黏土柱状图（Bars 模式）**，当前选中柱子微微浮起 `8px` 且底部月份标签淡入。支持内置 `Dark` / `Light` 切换与系统深浅主题、`prefers-reduced-motion: reduce` 降级与完整键盘控制。

## 字体与颜色

- `<head>` 通过 Google Fonts `<link>`（含 `preconnect`、`display=swap`）加载 `Inter:wght@400;500`；字体栈 `Inter, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- **浅色主题（默认）**：
  - 舞台背景 `#f2f2f0`；卡片底色 `#ffffff`（无边框、无外阴影）；
  - 主文字 `#1d1d1f`；次文字 `#6e6e73`；
  - 正向环比 `#0f8a7e`；负向环比 `#d4462a`；
  - 内圈径向刻度线 `rgba(29, 29, 31, 0.14)`（远端略淡，两侧与近端清晰）；
  - 焦点环 `:focus-visible`：`2px solid #2563eb; outline-offset: 2px; border-radius: 8px`。
- **深色主题（系统 `prefers-color-scheme: dark` 或点击右上 `Dark` / `?theme=dark`）**：
  - 舞台 `#0b0b0b`；卡片 `#161616`；主文字 `#f5f5f7`；次文字 `#a1a1a6`；
  - 正向环比 `#3fc2b2`；负向环比 `#f06a52`；内圈刻度 `rgba(245, 245, 247, 0.16)`。
- **四季度图例圆点与 3D 哑光黏土配色**（平滑半球光 + 顶前漫反射，柔和哑光黏土质感，**无刺眼高光、无地面投影**）：
  - Q1（Jan–Mar 蓝）：图例点 `#3d7bff`；黏土顶面 `#7094ff`、正面 `#6485eb`、前壁/侧面暗部 `#425aa4`；
  - Q2（Apr–Jun 绿）：图例点 `#34c35a`；黏土顶面 `#6dcd7f`、正面 `#61b974`、暗部 `#428852`；
  - Q3（Jul–Sep 琥珀）：图例点 `#ffac1f`；黏土顶面 `#ffba66`、正面 `#e6a75d`、暗部 `#a57842`；
  - Q4（Oct–Dec 紫）：图例点 `#c66cf0`；黏土顶面 `#bc66e4`、柱正面 `#a85cd1`、环前立面暗部 `#7d439e`。
  - 深色模式下黏土整体亮度系数约 `0.94`。

## 卡片尺寸、顶栏与中央读数（1440×900 与 390×844）

- 舞台容器：`min-height: 100dvh; display: grid; place-items: center; padding: 16px; background: var(--stage-bg);`（零横向溢出）。
- 主卡片（`role="slider" tabindex="0" aria-label="Month" aria-valuemin="0" aria-valuemax="11"`）：
  - `position: relative; width: min(440px, 100%); aspect-ratio: 440 / 448.8; border-radius: 32px; background: var(--card-bg); overflow: hidden; touch-action: none; user-select: none;`
  - 桌面宽 `440px × 448.8px`，手机 390 宽屏 `358px × 365.16px`；Canvas `position: absolute; inset: 0; width: 100%; height: 100%;` 按 DPR 渲染。
- **顶栏**（`position: absolute; top: 22px; left: 24px; right: 24px; height: 27px; display: flex; align-items: center; justify-content: space-between; z-index: 2;`）：
  - 左侧标题 `Net bookings`：`13px`，`font-weight: 500`，`letter-spacing: -0.13px`，主文字色；
  - 右侧图例与主题钮（`display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 400; letter-spacing: -0.13px; color: var(--muted)`）：
    - 依次为 4 枚 `7×7px` 实心圆点（`border-radius: 50%; margin-left: 6px`）配文字 `Q1`、`Q2`、`Q3`、`Q4`；
    - 末尾 `<button type="button">` 文案 `Dark`（深色下为 `Light`），`margin-left: 14px; padding: 6px 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer;`。
- **中央数值读数**（`position: absolute; top: 64px; left: 24px; right: 24px; text-align: center; pointer-events: none; z-index: 2;`）：
  - 月份名 `<span>`：`November`（`13px`，`font-weight: 500`，次文字色）；
  - 核心金额 `<b>`：`$43,600`（`margin-top: 6px; font-size: 40px; line-height: 44px; font-weight: 400; letter-spacing: -1.2px; color: var(--fg); font-variant-numeric: tabular-nums; /* tnum-checked: tabular digits stabilize scrub readout */`）；
  - 环比行 `<small>`：`margin-top: 6px; font-size: 14px; min-height: 17px; color: var(--muted)`，内部 `<i>`（`font-style: normal; font-weight: 500;`）放涨跌幅如 `+14.4%`（正向 `#0f8a7e`，负向 `#d4462a`），后接 ` vs October`（一月无上月对比保留空行高度）。
- **底部提示钮**（`position: absolute; left: 0; right: 0; bottom: 14px; height: 28px; text-align: center; z-index: 3; border: 0; background: none; color: var(--muted); font-size: 11px; cursor: pointer;`）：
  - 环形态显示 `Drag up for bars` + 下方居中 `12×8` 细线朝上 V 形箭头 SVG（`margin: 6px auto 0; stroke: currentColor; stroke-width: 1.4; fill: none`）；
  - 柱状图态切换为 `Drag down for ring`，箭头旋转 `180deg` 朝下。

## 3D 黏土环与柱状图精确几何（原生 WebGL1，带 2D Canvas 降级）

使用纯原生 WebGL1（无外部库）构建程序化倒角圆角长方体网格（沿弧形或直边平滑倒角，计算解析法线），施以柔和的顶部半球光 + 顶前主光哑光黏土着色（**严禁塑料高光、严禁白底阴影、严禁内圈实线圆环或中心圆点**）：

- **环形模式（Ring，默认 `month=10` = November）**：
  - **精确 3D 相机与世界坐标系（核心防穿帮参数）**：参考视口宽高比 `440 / 448.8`，透视相机垂直视场角 `fov = 29.37°`（`near = 0.25, far = 18`），环形态相机位置 `(0, 1.657, 3.209)`、绕 X 轴向下俯仰 `pitch = 19.03°`（**关键：视线朝向 `(0, 0.55, 0)` 而非圆环中心 `(0, 0, 0)`**，即相机变换 `yc = (y - 1.657) * cos(19.03°) - (z - 3.209) * sin(19.03°)`、`depth = -(y - 1.657) * sin(19.03°) - (z - 3.209) * cos(19.03°)`）。此视角使整圈圆环下移至卡片下半部（`y ≈ 223–449px`，与上方环比行之间留出约 `70px` 纯净留白），同时让 **6 点钟正前方近端绿块（`z = +1.0`）自然投影至 `ndcY < -1.0`（完全落在卡片底缘以下，由 WebGL 视口底边与卡片 `overflow: hidden; border-radius: 32px` 自然裁出画外）**，从而彻底杜绝绿块出现在底部 `Drag up for bars` 文字后方。
  - **精确圆环与积木几何**：12 块**扁宽、克制小倒角的弧形黏土积木**排布在水平面 `y = 0` 上、圆环半径 `R = 1.0`（`theta = rel * 30°`，`x = R * sin(theta)`、`z = -R * cos(theta)`，默认 `Nov` 在 `theta = 0` 即 `z = -1.0` 12 点远端，`May` 在 `theta = 180°` 即 `z = +1.0` 6 点近端）；单块径向半厚 `halfD = 0.125`、弦向半宽 `halfW = R * (π/12) - 0.029 ≈ 0.233`、高度 `rH = 0.089 + t * 0.0583`（`t = (val - 21800) / 29000`，`Nov` 约 `0.133`）、倒角半径 `0.031`、选中上浮 `RING_LIFT = 0.038`，块中心 Y 坐标 `ringY = lift * 0.038 + rH * 0.5`（底面平贴 `y = 0`、选中月抬高 `0.038`）。顶面平整、倒角圆弧细小克制、顶面与前立面转折分明，**严禁过度鼓胀成圆滚枕头形**；远端块按极坐标圆弧自然弯曲，其**内凹弧面朝向圆心/观众**、外凸弧背朝外。
  - **严格方位与配色排布（默认 `November` 在 12 点钟正中远端）**：
    - 12 点正中：`Nov`（Q4 紫，440 宽卡中约占 `x = 170..269` 宽 `99px`、`y = 223..265` 总高约 `42px`，平整明亮顶面占上 1/3、深紫前立面占下 2/3）；
    - 左侧顺次：`Oct`（Q4 紫，约 11 点）→ `Sep`、`Aug`（Q3 琥珀，位于左弧与左边缘）→ `Jul`/`Jun`（Q2 绿，仅露出一角于卡片左下圆角边缘）；
    - 右侧顺次：`Dec`（Q4 紫，约 1 点，略厚高）→ `Jan`、`Feb`（Q1 蓝，位于右弧与右边缘）→ `Mar`/`Apr`（Q2 绿，仅露出一角于卡片右下圆角边缘）；
    - **6 点钟正中底边留白**：受上述相机俯仰与视口裁剪约束，6 点钟的 `May` 块完全落在底边外，`Drag up for bars` 与朝上箭头正后方及底部正中区域保持**完全开阔的纯白底留白**，近端绿块仅露于左右两下圆角边缘，绝不遮挡底部提示文字。
  - **内圈径向刻度环**：位于 12 块黏土环内侧水平面 `y = 0` 的干净圆环，半径 `rIn = 0.758` 到 `rOut = 0.792`，共 **120 根清晰可辨的细短径向刻线**（每根用半宽 `0.0046` 的细长四边形网格渲染并做边缘抗锯齿，或 2D 抗锯齿短线叠加，避免 WebGL 默认 `1px` 细线在低透明度下发虚；440 宽卡中投影外边界约 `x = 10..429`、`y = 272..444`，远端微淡、两侧与近端清晰可读，6 点钟最前几根同样自然落至底边外），圆心保持完全留白以承托底部 `Drag up for bars`。
- **柱状图模式（Bars）**：
  - 相机从 `(0, 1.657, 3.209, pitch 19.03°)` 线性插值至正视 `(0, 0, 4.20, pitch 0°)`（同 `fov = 29.37°`）；12 块黏土由弧形平滑展直（`bend: 1 → 0`，`radius: 0.031 → 0.0235`）并直立为 12 根并排 3D 圆角黏土柱（`x` 从 `-0.897` 到 `+0.897` 等距排布、`z = 0`、半宽 `0.065`、半厚 `0.059`、底面 `yBot = -0.689` 对应卡片 `y = 367px`），因透视略微外倾（外侧柱宽 `31–32px`、中间柱宽 `27–28px`，水平中心等距约 `33.4px`，从 `cx = 36` 到 `403.5`）。
  - 柱高随月度金额线性比例（`bH = (80 + t * 85) * 0.004868`，对应 `Jan` 约 `80px` 渐增至 `Dec` 约 `165px`）；**当前选中柱（默认 `Nov`）向上浮起 `BAR_LIFT = 0.0387`（约 `8px`）**，柱中心 `barY = -0.689 + lift * 0.0387 + bH * 0.5`（底边 `y = 359px`）。
  - 刻度环在 `morph` `0 → 0.35` 期间淡出；柱底 12 个 `11px` 月份缩写（`Jan`..`Dec`，居中对齐每根柱心，位于 `y = 376.5px`）在 `morph` `0.45 → 1.0` 期间淡入，选中月（`Nov`）为主文字色 `font-weight: 500`。

## 12 月原创数据与交互规范

| idx | 月份 | 季度 | 金额 | 环比 |
|---:|---|---|---|---|
| 0 | January (`Jan`) | Q1 | `$21,800` | *(空)* |
| 1 | February (`Feb`) | Q1 | `$23,100` | `+6.0% vs January` |
| 2 | March (`Mar`) | Q1 | `$23,800` | `+3.0% vs February` |
| 3 | April (`Apr`) | Q2 | `$25,600` | `+7.6% vs March` |
| 4 | May (`May`) | Q2 | `$26,900` | `+5.1% vs April` |
| 5 | June (`Jun`) | Q2 | `$26,100` | `−3.0% vs May`（真减号，负色） |
| 6 | July (`Jul`) | Q3 | `$27,900` | `+6.9% vs June` |
| 7 | August (`Aug`) | Q3 | `$32,500` | `+16.5% vs July` |
| 8 | September (`Sep`) | Q3 | `$31,900` | `−1.8% vs August`（真减号，负色） |
| 9 | October (`Oct`) | Q4 | `$38,100` | `+19.4% vs September` |
| 10 | November (`Nov`) | Q4 | `$43,600` | `+14.4% vs October`（默认） |
| 11 | December (`Dec`) | Q4 | `$50,800` | `+16.5% vs November` |

- **交互与时序**：环形态支持水平拖拽旋转（松手阻尼吸附最近月份）、滚轮及点击左右邻块；柱状图态支持指针移动/点击任意柱子切月；上下拖拽超 `42px` 或点击底部提示钮在约 `480ms`（临界阻尼/可中断）内完成 Ring ↔ Bars 3D 形变。
- **键盘与降级**：卡片获焦支持 `ArrowLeft`/`ArrowRight` 循环切月、`ArrowUp` 切柱状图、`ArrowDown` 切环形、`Space`/`Enter` 切换视图、`Home`/`End` 跳首尾月；`prefers-reduced-motion: reduce` 取消弹性过渡直达目标态。
- **URL 冻结参数与截图**：支持 `?view=ring|bars`、`?month=0..11`、`?theme=light|dark`、`?static=1`（跳过入场动画首帧稳定）。`preview.png` 使用 `800×500` 视口（缩放 `1.6` → `1280×800`）+ `?view=ring&month=10&static=1`。

English summary: a single-file HTML (`lang="en"`, Inter 400/500 via Google Fonts, zero external 3D libs) 3D matte-clay monthly bookings chart card (`440×448.8px`, `border-radius: 32px`, `overflow: hidden`, centered on `#f2f2f0`; dark `#161616` on `#0b0b0b`). Header (`top: 22px, left/right: 24px`) displays `Net bookings` (`13px/500`) alongside four `7×7` quarter legend dots (`Q1` `#3d7bff`, `Q2` `#34c35a`, `Q3` `#ffac1f`, `Q4` `#c66cf0`) and a `Dark`/`Light` toggle. Centered readout (`top: 64px`) shows `November` (`13px/500`), `$43,600` (`40px/44px 400`, `ls: -1.2px`, `tabular-nums`), and `+14.4% vs October` (`14px`, `#0f8a7e`). A native WebGL1 canvas (with 2D fallback) renders 12 flat-topped, subtly beveled curved matte-clay arc blocks (`R = 1.0` on `y = 0`, `halfD = 0.125`, `halfW = 0.233`, height `0.089 + t * 0.0583`, bevel `0.031`, center `ringY = lift * 0.038 + rH * 0.5`; crisp top-to-front crease, slim `~42px` height for `Nov`, never puffy pillows; concave arc facing center; no specular glare, no floor shadows). Exact ring camera: `fov = 29.37°` (aspect `440/448.8`), position `(0, 1.657, 3.209)`, downward `pitch = 19.03°` (aiming above ring center at `(0, 0.55, 0)` instead of `(0, 0, 0)`). This framing places the ring across the lower half (`y ≈ 223–449`, leaving ~70px whitespace below the readout) and naturally projects the 6 o'clock front-most `May` green block below `ndcY = -1.0` (clipped below the card bottom edge by viewport + `overflow: hidden`), leaving pure unobstructed white space behind `Drag up for bars` while only the 5/7 o'clock green blocks peek into the bottom-left and bottom-right rounded corners. Inside sits a plane (`y = 0`) of 120 fine radial tick quads (`r = 0.758..0.792`, half-width `0.0046`, anti-aliased, `rgba(29,29,31,0.14)`). Dragging vertically or clicking `Drag up for bars` smoothly morphs (~480ms interruptible) camera to `(0, 0, 4.20, pitch 0°)` and straightens the 12 blocks into side-by-side 3D clay bars (`x = -0.897..+0.897`, `z = 0`, `yBot = -0.689`, `Jan`–`Dec`) with the active bar lifted `8px` (`0.0387`) and bottom month labels fading in. Capture at `800×500` (`?view=ring&month=10&static=1`).
