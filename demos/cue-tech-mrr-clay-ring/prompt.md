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
  - 12 块**扁宽、克制小倒角的弧形黏土积木**排成水平大圆环（顶面平整、倒角圆弧细小克制、顶面与前立面转折分明，**严禁过度鼓胀成圆滚枕头形**）；圆环远端块（`Nov` / `Oct` / `Dec`）按圆弧自然弯曲，其**内凹弧面朝向圆心/观众**、外凸弧背朝外，块高适中纤巧。
  - 由略高于环面的前方透视相机俯瞰，整体位于卡片下半部（`y ≈ 223–449px`，与上方环比行 `+14.4% vs October` 之间留出约 `70px` 干净留白），近端左右与底角自然被卡片 `32px` 圆角裁切。
  - **严格方位与配色排布（默认 `November` 在 12 点钟正中远端）**：
    - 12 点正中：`Nov`（Q4 紫，440 宽卡中约占 `x = 170..269` 宽 `99px`、`y = 223..265` 总高约 `42px`，平整明亮顶面占上 1/3、深紫前立面占下 2/3）；
    - 左侧顺次：`Oct`（Q4 紫，约 11 点）→ `Sep`、`Aug`（Q3 琥珀，位于左弧与左边缘）→ `Jun`/`May`（Q2 绿，仅露出一角于卡片左下圆角边缘）；
    - 右侧顺次：`Dec`（Q4 紫，约 1 点，略厚高）→ `Jan`、`Feb`（Q1 蓝，位于右弧与右边缘）→ `Apr`/`May`（Q2 绿，仅露出一角于卡片右下圆角边缘）；
    - **6 点钟正中底边留白**：`Drag up for bars` 与朝上箭头正后方及底部正中区域必须保持**完全开阔的纯白底留白**，近端绿块仅露于左右两下圆角边缘，绝不遮挡底部提示文字。
  - **内圈径向刻度环**：位于 12 块黏土环内侧的干净椭圆，共 **120 根清晰可辨的细短径向刻线**（440 宽卡中外边界约 `x = 10..429`、`y = 272..444`，建议使用细长四边形网格或 2D 抗锯齿短线叠加绘制，避免 WebGL 默认 `1px` 细线在低透明度下发虚几乎不可见；远端微淡、两侧与近端清晰可读），圆心保持完全留白以承托底部 `Drag up for bars`。
- **柱状图模式（Bars）**：
  - 12 块黏土平滑展开直立为 12 根并排 3D 圆角黏土柱（左至右 `Jan`→`Dec`，底边齐平于卡片 `y = 367px`），因透视略微外倾（外侧柱宽 `31–32px`、中间柱宽 `27–28px`，水平中心等距约 `33.4px`，从 `cx = 36` 到 `403.5`）。
  - 柱高随月度金额线性比例（`Jan` 约 `80px` 渐增至 `Dec` 约 `165px`）；**当前选中柱（默认 `Nov`）向上浮起 `8px`**（底边 `y = 359px`）。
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

English summary: a single-file HTML (`lang="en"`, Inter 400/500 via Google Fonts, zero external 3D libs) 3D matte-clay monthly bookings chart card (`440×448.8px`, `border-radius: 32px`, centered on `#f2f2f0`; dark `#161616` on `#0b0b0b`). Header (`top: 22px, left/right: 24px`) displays `Net bookings` (`13px/500`) alongside four `7×7` quarter legend dots (`Q1` `#3d7bff`, `Q2` `#34c35a`, `Q3` `#ffac1f`, `Q4` `#c66cf0`) and a `Dark`/`Light` toggle. Centered readout (`top: 64px`) shows `November` (`13px/500`), `$43,600` (`40px/44px 400`, `ls: -1.2px`, `tabular-nums`), and `+14.4% vs October` (`14px`, `#0f8a7e`). A native WebGL1 canvas (with 2D fallback) renders 12 flat-topped, subtly beveled curved matte-clay arc blocks (crisp top-to-front crease, slim `~42px` height for `Nov`, never overly puffy pillows; far-arc blocks curve with their concave face toward the ring center/viewer; no specular glare, no floor shadows) arranged in a perspective horizontal ring across the lower half (`y ≈ 223–449`, leaving ~70px whitespace below the readout) with November (`Q4` purple) centered at 12 o'clock, `Oct`/`Sep`/`Aug` to the left, `Dec`/`Jan`/`Feb` to the right, `Q2` green peeking ONLY at the bottom-left and bottom-right rounded corners while leaving the 6 o'clock bottom-center behind `Drag up for bars` completely clear white space. Inside the blocks sits a clearly legible perspective ellipse of 120 fine radial ticks (rendered as crisp thin quads or anti-aliased 2D strokes rather than faint 1px GL lines, `rgba(29,29,31,0.14)`). Dragging vertically or clicking `Drag up for bars` smoothly morphs (~480ms interruptible) the ring into 12 side-by-side 3D clay bars (`Jan`–`Dec`) with the active bar lifted `8px` and bottom month labels fading in. Capture at `800×500` (`?view=ring&month=10&static=1`).
