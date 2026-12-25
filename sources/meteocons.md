# Meteocons

## 声明 / Notice

- 原作者与链接 / Author & link：Bas Milius，站点 https://meteocons.com ，仓库 https://github.com/basmilius/meteocons
- 对方许可 / Upstream license：MIT（Copyright (c) 2020-present Bas Milius），可改写。<br>MIT (Copyright (c) 2020-present Bas Milius); adaptation is permitted.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-26，站点首页（实测天气卡尺寸与字体）与 CDN 上 `3.0.0-next.10` 版 `fill` 风格的 9 个动态 SVG（clear-day、clear-night、partly-cloudy-day-rain、thunderstorms-day-rain、overcast-day、fog-day、rain、snow、wind），只读其中的 SMIL 动画参数与配色，不取路径。

## 取用

| 内容 | 落点 |
|---|---|
| 分层动态图标：一个图标由太阳 / 云 / 降水 / 闪电等层叠成，每层各自无限循环，同类层只用负延迟错开相位 | `demos/meteocons-weather-icons` |
| 实测循环参数：光芒 6s 匀速转一圈；云 3s `(.42,0,.58,1)` 上下 3px，后景云反相；雨滴、雪花 1s `(.42,0,1,1)` 下落 20px，透明度 0 / 15% / 85% / 100% 处 0→1→1→0，错位 0 / −0.6 / −0.2s；闪电 2s 三连闪；风线 `dasharray 50` + dashoffset 6s 0→1000；雾线 3s 横漂 3px；月亮 3s ±6° 摇 | `demos/meteocons-weather-icons` |
| 实测配色层次：太阳 `#fbbf24→#f8af18`、亮云 `#f3f7fe→#e6effc`、暗云 `#b0bccd→#94a3b8`、雨 `#0a5ad4`、雪与月 `#86c3db / #72b9d5`、闪电 `#f7b23b→#f6a823`、风雾 `#e2e8f0` | `demos/meteocons-weather-icons` |
| 首页 Fill 天气卡：590 宽、圆角 30、内边距 27、135° 三段蓝渐变；Outfit 正文 + Plus Jakarta Sans 城市名与 56px/300 大温度；主图标 96px、逐时图标 40px | `demos/meteocons-weather-icons` |

## 没采用

- 原作图标路径与 Lottie 文件：图形全部自绘，动画改用 CSS keyframes 实现（原作是 SMIL `<animate>` / `<animateTransform>`）。
- 首页的 Flat / Line / Monochrome 三种风格与 500+ 图标全集：demo 只取 Fill 风格的 8 种天气，演示分层循环这一个技法。
