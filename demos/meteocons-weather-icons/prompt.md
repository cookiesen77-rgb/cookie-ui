# Prompt · 分层动态天气图标

> 技法来源：Meteocons（meteocons.com，MIT）的动态天气 SVG 图标。借鉴的是「一个图标 = 若干 SVG 层叠，每层各自无限循环，同类层只用负延迟错开相位」这一做法；时长、曲线、位移量、配色照原作 SVG 动画参数实测。图形全部自绘，不用原作路径。

做一个单文件 HTML（除 Google Fonts 外零依赖）：页面正中一张天气卡，卡里一个大图标 + 一排 8 天预报，每天一个不同天气的动态图标；点哪天，大图标、天气文字和温度就换成那天。

## 字体与页面

- Google Fonts 一条 `<link>`（带两条 preconnect、`display=swap`）：`Outfit` 400/500/600/700、`Plus Jakarta Sans` 300/700。正文 `Outfit`，城市名与大温度用 `Plus Jakarta Sans`。
- body：`min-height: 100dvh`、`display: grid; place-items: center; padding: 16px`，背景浅色 `#f4f6f9` / 深色 `#0a0c10`。
- 主题：跟随 `prefers-color-scheme`，`?theme=light|dark` 强制（`<head>` 里同步脚本写 `html[data-theme]`）。

## 卡片（`<main>`）

- `width: min(590px, 100%)`、`padding: 27px`、`border-radius: 30px`、白字。背景浅色 `linear-gradient(135deg, #1b7fd4 0%, #0e94d4 50%, #2488c6 100%)`，阴影 `0 1px 2px rgb(15 40 80/.08), 0 18px 40px -12px rgb(14 100 180/.35)`；深色 `linear-gradient(135deg, #0d3a63 0%, #0b4a6d 50%, #133b5e 100%)`，阴影 `inset 0 0 0 1px rgb(255 255 255/.06), 0 18px 40px -12px rgb(0 0 0/.6)`。
- 头部一行（flex、两端对齐、顶对齐、高 90px）：
  - 左：胶囊标签「Week」（`padding: 3px 12px`、圆角 100px、底 `rgb(255 255 255/.15)`、字 `rgb(255 255 255/.8)`、11px/18px、700、大写、字距 .06em）；下面 6px 是城市名 `<h1>`「Bergen」（Plus Jakarta Sans 700 18px/29px，margin 0），再下是天气文字（14px/22px，`aria-live="polite"`）。
  - 右：大图标 96×96（`margin-top: -6px`）。每次换图标，新 SVG 播一次进场：320ms `cubic-bezier(.23,1,.32,1)`，从 `opacity: 0; scale(.9)` 到常态。
- 温度行（flex、基线对齐、gap 12px、高 57px）：大温度 Plus Jakarta Sans 300 56px/56px、字距 -.02em；后面「H:18° L:11°」14px/22px 500、`opacity: .85`。负数用真负号 `−`（U+2212）。
- 预报条：`display: grid; grid-template-columns: repeat(8, minmax(0,1fr)); gap: 4px; margin-top: 15px; padding-top: 10px; border-top: 1px solid rgb(255 255 255/.14)`，`role="radiogroup"`。每格是 `<button role="radio">`：纵向 flex 居中、gap 4px、`padding: 6px 0`、圆角 14px、无边框透明底；从上到下：日名（12px/19px 600、不折行）、40×40 图标、温度（14px/22px 500），外加一个视觉隐藏的天气文字。悬停底 `rgb(255 255 255/.08)`，选中（`aria-checked="true"`）底 `rgb(255 255 255/.16)`，背景色过渡 .15s ease；`:focus-visible` 2px 白色描边、偏移 2px。
- 8 天数据（日名 / 图标 / 文字 / 温度 / 高 / 低）：Today 晴 Sunny 24 26 15；Tonight 晴夜 Clear 14 16 12；Sat 晴转小雨 Light Rain 17 19 12；Sun 雷阵雨 Thunderstorms 16 18 11；Mon 多云 Overcast 13 14 9；Tue 雾 Morning Fog 9 11 6；Wed 风 Windy 6 8 3；Thu 雪 Snow −1 1 −4。
- 交互：点击选中；焦点在条内时 ←/↑ 上一格、→/↓ 下一格（循环）、Home/End 首尾；选中格 `tabindex=0`、其余 -1，方向键同时选中并移焦。`?day=N`（0–7）预选第 N 格，默认 0。
- `max-width: 480px` 时：卡片 `padding: 22px 18px`、圆角 26px；大图标 80px；预报图标 32px；日名 11px；条 gap 2px。

## 图标（全部 `viewBox="0 0 128 128"`，同一套模板既画大图标也画预报小图标）

渐变、裁切、遮罩只在页面顶部一个隐藏 `<svg><defs>` 里定义一次，各图标用 `url(#id)` 引用。颜色：

- 太阳：核心圆渐变 `#fbbf24 → #f8af18`（上到下），描边 `#f8af18` 1px；8 根光芒 `<line>`，描边 `#f8af18`、圆头。
- 前景云：渐变 `#f3f7fe → #e6effc`（userSpaceOnUse，y 39→89）。后景暗云：`#b0bccd → #94a3b8`。
- 雨滴：`#0a5ad4`、线宽 4、圆头。雪花：`#86c3db`、线宽 2.5 的三线星。闪电：渐变 `#f7b23b → #f6a823`、描边 `#f6a823`。月亮：渐变 `#86c3db → #72b9d5`、描边 `#72b9d5`。风线、雾线：`#e2e8f0`。

形状（自绘，坐标供参考）：

- 大太阳：圆心 (64,64)、核心半径 19.5，光芒从半径 31 画到 45、线宽 6。
- 小太阳（配云用）：圆心 (39,51)、半径 8.5，光芒 13.5→19.5、线宽 3；画在前景云之前，被云盖住一部分。
- 前景云：一组同色填充图形的并集——圆 (46,72) r17、(68,62) r23、(90,73) r16，加矩形 x46 y70 w44 h19，底边平在 y=89。
- 后景暗云（只在 Overcast）：圆 (80,56) r10、(94,50) r13、(106,58) r8，矩形 x80 y56 w26 h10；画在最底层。
- 雨滴：3 根短斜线，从 (x,92) 到 (x−2,100)。雪花：3 朵中心在 y=96 的三线星（竖线长 10，两条斜线跨 ±4.3、±2.5）。闪电：云下方一道折线闪电，大致从 (70,76) 折到 (60,115)。
- 月亮：圆心 (64,64) r28，用遮罩挖去圆 (80,50) r22 得到月牙。
- 雾：太阳圆心 (64,72)、核心 12.5、光芒 19→27、线宽 4，用 clipPath 只露出 y<76 的上半（日出感）；下面两条雾线 (30→98, y84)、(38→90, y94)，线宽 3、圆头。
- 风：两条线宽 4 的风线，末端各带一个半径 12 的卷钩（一条向上卷、一条向下卷），起点 x=18，y 分别 56 和 74。

各天气的层次（从底到顶）：晴=太阳；晴夜=月亮；晴转小雨=小太阳+云+3 雨滴；雷阵雨=小太阳+云+3 雨滴+闪电；多云=暗云+小太阳+云；雾=半个太阳+2 雾线；风=2 风线；雪=云+3 雪花。

## 分层动画（核心，数值照抄）

全部用 CSS keyframes、`infinite`；SVG 内用 `transform-box: view-box`，旋转层用 `transform-origin: <cx>px <cy>px` 指到自己的圆心。

| 层 | 时长 | 曲线 | 关键帧 |
|---|---|---|---|
| 太阳光芒组 | 6s | linear | rotate 0 → 360deg |
| 前景云 | 3s | `cubic-bezier(.42,0,.58,1)` | translateY 0 → −3px（50%）→ 0 |
| 后景暗云 | 3s | 同上 | 反相：−3px → 0（50%）→ −3px |
| 雨滴 / 雪花 | 1s | 位移 `cubic-bezier(.42,0,1,1)`；透明度 linear（两个动画并列） | translateY 0 → 20px；opacity 0%:0、15%:1、85%:1、100%:0 |
| 闪电 | 2s | linear | opacity 0–25%:1、33%:0、42%:1、50%:0、57%:1、63%:0、67–100%:1 |
| 风线 | 6s | linear | `stroke-dasharray: 50`，stroke-dashoffset 0 → 1000 |
| 雾线 | 3s | `cubic-bezier(.42,0,.58,1)` | translateX 0 → 3px（50%）→ 0 |
| 月亮 | 3s | 同上 | rotate −6deg → 6deg（50%）→ −6deg |

错位只靠负延迟（同类层同时长、不同相位）：雨滴 0 / −0.6s / −0.2s；雪花 −0.8 / −0.3 / −0.8s；雾线 0 / −2.8s；风线 0 / −5.8s。实现：每个动画层写 `animation-delay: calc(var(--d, 0s) + var(--t, 0s))`，每层行内设 `--d`。

- `?static=1`：`<html>` 加类，所有动画层 `--t: -.45s` 并 `animation-play-state: paused`，停在雨滴下落中段、闪电为亮的一帧（截图用）。
- `prefers-reduced-motion: reduce`：所有图标层和换图标的进场动画 `animation: none`（雨滴、闪电停在原位全显）。

## 截图

`640×400` 视口、缩放 2，`?day=3&static=1`（大图标是雷阵雨，预报条第 4 格选中）。
