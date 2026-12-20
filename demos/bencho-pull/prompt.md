# Prompt · 下拉刷新余额卡（Pull-to-refresh balance card）

> 技法参考 Bencho Block「Pull to refresh」（https://bencho.dev/blocks/pull）：只借鉴「整卡下拉阻尼 + 卡底慢长 + 6 点收拢转圈 + 欠阻尼回弹 + 数据补间」的结构与实测数值，文案、数值、数据自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一张资产余额卡：余额、涨跌、走势线、1H / 4H / 1D 三段切换，整张卡可下拉刷新。Google Fonts 加载 `Inter:wght@400;500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 卡片 `.card`：`width: 300px; border-radius: 20px; overflow: hidden`，底色浅色白 / 深色 `#1c1d20`；`padding-bottom: calc(8px + var(--grow)); margin-bottom: calc(-8px - var(--grow))`（底边可长高、外部布局不动）。`role="group"`、`tabindex="0"`、`aria-label`「资产组合，按回车刷新」；`:focus-visible` 用 `0 0 0 2px 舞台色, 0 0 0 4px 主色` 双环。
- 转圈层 `.spinner`（在内容层下面）：绝对定位中心在卡片 `(150, 30)`，`60×60` grid 居中，初始 `opacity: 0; scale: 0.82`；6 颗 `4×4` 圆点叠在中心，颜色 `rgb(23 24 26 / .32)`（深色 `rgb(244 244 245 / .32)`），各自用 `translate` 摆位。
- 内容层 `.sheet`：`position: relative; z-index: 2; padding: 16px 16px 8px`，与卡片同底色，`touch-action: pan-x`、禁止选中文字。普通块级排版（外边距会折叠，内容层总高 255px），依次：
  1. 余额 `<p>`：`height 30px`、`500 30px/30px`、`letter-spacing: -0.9px`、`tabular-nums`；`$` 单独 span `margin-right: 2px`；小数 `.xx` 用 `20px/20px`、`letter-spacing: -0.4px`、`opacity: 0.34`。
  2. 涨跌行 `<p>`：`display: flex; gap: 8px; margin-top: 9px`，`12px/18px`、`tabular-nums`；左边 `+1,043.85 · 2.3%`（负数用 `−` U+2212），涨色 `#15803d` / 跌色 `#b8431c`（深色 `#4ade80` / `#f0875a`）；右边灰字（`#b5b5b6`，深色 `#6b6c71`）写范围名 `last hour` / `last 4 hours` / `today`，悬停时换成该点时间 `HH:MM`。
  3. 走势区 `<span display:block>`：`height: 104px; padding: 6px 0; margin: 22px 0 6px; cursor: crosshair`，颜色涨 `#1f9d55` / 跌 `#e5484d`（深色 `#34c77b` / `#f2555a`）。里面 `268×92` 的 SVG，一条 path：`stroke-width 2.1`、圆头圆角、无填充；33 个点，x 均分 0–268，y 映射到 4–88（最高值在上）；用 Catmull-Rom 转三次贝塞尔，曲线过每个点。
     - 竖向参考线：`1px × 92px`、`top: 6px`、`margin-left: -0.5px`、`currentColor`，默认透明度 0。
     - 端点圆：`9×9`、`margin: -4.5px`、卡片底色填充、`box-shadow: 0 0 0 2px currentColor`，默认停在最后一个点。
     - 悬停：按指针 x 取最近点，参考线透明度 `0.28`（`opacity 160ms`）、端点圆移到该点并 `scale: 1.18`（`160ms cubic-bezier(0.24, 1.34, 0.38, 1)`），余额和涨跌改显示该点相对首点的值；离开复原。
  4. 范围切换：`display: flex; gap: 4px; height: 32px; margin-top: 16px`，三个按钮 `flex: 1`、`border-radius: 12.4px`、`500 12px/18px`，未选 `#868788`（深色 `#8b8c91`）、选中墨色，`transition: color 220ms ease, scale 220ms cubic-bezier(0.24, 1.34, 0.38, 1)`，`:active` 缩到 0.96（这一项原件未实测到，按它声明的过渡补的）；底下一块胶囊 `rgb(23 24 26 / .06)`（深色 `rgb(244 244 245 / .08)`）宽同按钮，`translateX(序号 × (按钮宽 + 4))`，`transition: transform 420ms cubic-bezier(0.24, 1.34, 0.38, 1)`（带回弹）。切换时曲线 33 个点的 y 与数字一起 480ms easeOutQuart 补间。
- 数据自拟：初始余额 `$46,215.40`，1D 涨 `1,043.85`。走势用可复现的伪随机：3 条 0.8–2.6 周的大正弦 + 2 条 5–9 周、振幅 0.22 的小鼓包，加一点噪声，做一次 `1:4:1` 平滑，再线性拉直到「起点 = 余额 − 涨跌，终点 = 余额」，起伏幅度 `|涨跌| × 0.6`（与涨跌成比例，刷新后涨跌很小时也仍看得出走势，不会只剩锯齿）。

## 下拉刷新（全部在 rAF 里算，dt 上限 32ms）
- 只在 `.sheet` 上按下、竖向下移超过 4px 才进入拖动（`setPointerCapture`，同时取消悬停态）；按在范围按钮上不触发。
- 位移阻尼：手指下移 `d`，内容层 `y = 280·(1 − e^(−d/280))`（拉 180 → 133）。
- 卡片底边：`--grow = sign(y)·3.3·|y|^0.685`（y = 58 时 53px、y = 122 时 88px），比内容移得少，所以拉得多时底部的范围按钮会被卡片裁掉一截。
- 转圈层随 `p = min(y/58, 1)`：`opacity = p`、`scale = 0.82 + 0.18p`；第 i 颗点的角度 `i·60° + 220°·p`、半径 `15 − 3p`（`translate(r·sinθ, −r·cosθ)`）——边收拢边绕。
- 松手：
  - `y < 58`：用弹簧 `k 600 / c 18` 回到 0。
  - `y ≥ 58`：进入刷新，同一弹簧把 y 弹到 58（先冲过头到约 39 再回，约 400ms 稳定）；转圈层固定半径 12、角度 `i·60° + 40°`（接上拉满时的 220°），整体 `rotate` 以 `150°/s` 匀速转；持续 1200ms。
  - 刷新结束：生成新余额（上下随机 ±几百）与三个范围的新走势，当前范围的曲线和数字 480ms easeOutQuart 补间过去；y 用软弹簧 `k 60 / c 12` 收回 0；转圈层停转、按 p 公式随 y 淡出。y 允许略微为负（只作用于卡片底边，内容层按 `max(0, y)` 摆），所以收回时卡片底边会有一下小余震。
- 键盘：卡片聚焦时按回车直接走「刷新」流程。

## 降级
- `prefers-reduced-motion: reduce`：拖动照常跟手；松手不走弹簧，直接到 58 / 0；转圈层不转；数字与曲线直接换；胶囊、端点圆、参考线、按钮都不做过渡。

## 截图参数
- `?loading`：刷新中定格——内容层下移 58px、卡片底边长高 53px，6 颗点在顶部、整体转 18°。
