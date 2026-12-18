# Prompt · 点阵柱状收入卡

> 技法来源：Cue Kit「Dot Graph Card」（MIT）。借鉴的是「用 4px 圆点堆成的柱状图 + 对角线错峰弹出 + 悬停聚焦单列」以及 easeOutQuart 百分比计数器。

做一个单文件 HTML（不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`，`display=swap`，配 preconnect（原作所在站点只加载了 Inter 400/500 两档：声明 300 的文字实际回落到 400 字形，声明 600 的由浏览器从 500 合成加粗；照此只加载这两档才能逐像素一致）），页面正中一张 460px 宽的收入卡：顶部大号增长百分比和「Daily / Weekly / Monthly」切换，下方是圆点堆成的柱状图。

## 字体基线

- body `font: 16px/1.5 Inter, system-ui, sans-serif`，正文色 `#111827`；组件内未写行高的文字都继承 1.5。

## 配色（跟随系统主题）

| 角色 | 浅色 | 深色 |
|---|---|---|
| 页面底 | #e5e5e5 | #0f0f0f |
| 卡片 / 分隔线 | #f9f9f9 / #eaeaea | #181818 / #2a2a2a |
| 主文字 / 次要 / 未选标签 / 标签悬停 | #111 / #777 / #aaa / #666 | #f2f2f2 / #9a9a9a / #6b6b6b / #bdbdbd |
| 上期圆点 / 本期圆点 | #c4c4c4 / #555 | #4a4a4a / #d4d4d4 |
| 上期底部标签 | #a0a0a0 | #7a7a7a |
| 提示气泡底 / 字 / 金额 | #111 / #fff / #a0a0a0 | #f2f2f2 / #111 / #6b6b6b |

## 结构

- 全页基础行高 1.5（小标、标签、气泡都继承它，不单独写行高）。
- 卡片：宽 460px、`max-width: 100%`（窄屏贴满视口宽），圆角 24px，1px 分隔线色边框，阴影 `0 10px 30px rgb(0 0 0/.05)`，`overflow: hidden`。
- 头部：内边距 24px 32px 20px，左右两端、顶对齐。
  - 左：小标「Revenue」（11px / 500 / 字距 .5px / 大写 / 次要色），下方 4px 是数字行：`+326%`，数字 42px / 300 / 行高 1 / 字距 -1px（比例数字，不开 tabular-nums），`%` 缩到 24px、左距 2px，基线对齐。
  - 右：三个文字按钮「Daily Weekly Monthly」，间距 16px、上内边距 4px，11px / 500 / 字距 .5px / 大写；未选为淡色、悬停变深、选中为主文字色（`role="tab"` + `aria-selected`），color 200ms 过渡；用 `::before` 外扩命中区。
- 1px 分隔线。
- 主体：内边距 32px 32px 24px，`position: relative`。
  - 图表容器：`display: flex; align-items: flex-end; gap: 5px; height: 120px`，右侧用 `mask-image: linear-gradient(to right, #000 85%, transparent)` 淡出（柱子总宽会超出容器，靠遮罩收尾）。
  - 每列：`flex-direction: column-reverse; gap: 5px`（点从底往上堆），`padding-top: 20px; margin-top: -20px` 把悬停热区往上延，`cursor: crosshair`，opacity 300ms ease 过渡。
  - 每个点：4×4px 圆，本期深色、上期浅色。
  - 底部标签行：上边距 16px，12px / 500；左边上期标签（如「MAY $3,250」，上期标签色），右边本期标签（如「JUN $12,392」，主文字色）绝对定位在 `left: 215px`——标签行本身不设定位，所以这个 215px 是相对主体（主体是 `position: relative`）的左缘量的，不是相对标签行。

## 数据（每个数字 = 一列的点数）

- 月：增长 326；上期 `[2,2,2,3,6,8,3,2,4,5,3,2,2,1,1,1,2,3,2,1,2,1,1]`，本期 `[3,4,5,7,13,9,7,8,6,5,4,4,3,2,2,1,2,1,4,2,3,4,5,4,3,4]`；标签前缀「May / Jun」，底部「MAY $3,250」「JUN $12,392」。
- 周：增长 84；上期 `[1,2,3,2,5,3,2,4,5,3,2,2]`，本期 `[4,5,8,11,9,7,6,8,5,4,3,6]`；前缀「Last Wk / This Wk」，底部「LAST WK $1,120」「THIS WK $2,840」。
- 日：增长 12；上期 `[1,2,1,3,4,2,1,2,1]`，本期 `[3,5,7,4,6,8,5,3,4]`；前缀「Yest / Today」，底部「YESTERDAY $420」「TODAY $680」。
- 每列的提示文案：`前缀 + 该期内序号`（如「Jun 5」），金额 = `$` + `(点数 × 240 + 100)` 千分位。默认显示 Monthly。

## 动效

- **圆点弹出**：每个点 `animation: pop 400ms cubic-bezier(.34, 1.56, .64, 1) forwards`，从 `opacity: 0; translateY(10px) scale(0)` 到原位；`animation-delay = 列序号 × 20ms + 点在列内序号 × 40ms`（对角线错峰）。切换时间段时清空重建，重新播放。
- **计数器**：切换时从当前显示值滚到目标值，1200ms，`easeOutQuart = 1 - (1 - t)^4`，requestAnimationFrame 逐帧取整；新的切换会取消上一次动画。
- **悬停单列**：鼠标在图表上时所有列降到 `opacity: .25`，指针所在列回到 1，该列每个点 `scale(1.4)`（transform 200ms，同一回弹曲线）。
- **提示气泡**：绝对定位在主体里，`left` = 该列中心相对图表容器的 x（不加主体的 32px 左内边距，所以气泡视觉上偏左 32px，原作如此），`top: -15px`（压在分隔线上），`transform: translate(-50%, -10px)`；6px 10px 内边距、圆角 6px、11px / 500、不换行、`0 4px 12px rgb(0 0 0/.15)` 阴影；内容「标签 + 4px 间距 + 金额（淡色）」；移入 opacity 1、移出 0（200ms）。

## 边界

- `prefers-reduced-motion: reduce`：点直接显示不播放弹出，计数器直接跳到目标值，去掉所有过渡。
- URL 参数：`?tab=weekly|daily` 预选时间段；`?hover=28` 让第 28 列停在悬停态并显示气泡（给图表加 `.has-hover`、该列加 `.is-hover`，与 `:hover` 同效），截图用。
