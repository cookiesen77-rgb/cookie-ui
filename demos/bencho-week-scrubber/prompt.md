# Prompt · 周历进度拨条（Week Scrubber）

> 技法参考 Bencho Finds「Week scrubber」（原设计 Dominik Tyka，`https://bencho.dev/finds/tykadominik-week-scrubber`）：只借鉴「可拖拽轻甩的 7 日圆形进度环周历拨条 + 周间双倍宽缝 + 跨月边界时右上角月份药丸的纵向滚入与轻模糊互换」的结构、比例与物理手感；标题文案、负荷数值与双主题配色全部自拟，代码自写，MIT。

做一个单文件 HTML，居中展示一张 `420px` 宽的周历负荷进度拨条卡片：顶部左侧为标题 `Effort`，右侧为带圆角日历图标的琥珀色月份药丸；中段为可水平拖拽、轻甩并带周间宽缝的 7 日圆形进度环时间轴；底部为分隔线、当前选中日摘要与周翻页按钮。拖过月末边界时，右上角月份药丸内的 3 字母月份（如 `OCT → NOV`）按连续滚动进度平滑纵向滚替并带微弱运动模糊。

## 公共约定
- 单文件 HTML，除 Google Fonts `<link>` 外零外部依赖；`<head>` 加载 `Inter:wght@400;500;600;700`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文与次级文字对比度均 ≥ 4.5:1。
- 卡片宽 `min(420px, calc(100vw - 28px))`，桌面 `1440`、组件 `640`、手机 `390` 均零横向溢出（`<= 420px` 窄屏将圆环缩至 `38×38`、周页水平内边距 `14px`）。
- `@media (prefers-reduced-motion: reduce)` 下移除弹簧惯性、位移与模糊，翻周与跨月直达终态。

## 双主题精确配色
- **浅色主题（默认）**：
  - 舞台 `#f3f3f4`；卡片背景 `radial-gradient(115% 110% at 18% -12%, rgba(249, 115, 22, 0.16) 0%, rgba(249, 115, 22, 0.05) 44%, rgba(255, 255, 255, 0) 76%), #ffffff`；描边 `1px solid rgba(124, 45, 18, 0.10)`；阴影 `0 1px 2px rgba(23, 24, 26, 0.04), 0 12px 32px rgba(124, 45, 18, 0.07)`。
  - 主文字 `#1c1410`；星期与次文字 `#6b5344`（> 6.4:1）；分隔线 `rgba(124, 45, 18, 0.09)`；焦点环 `#2231dd`。
  - 月份药丸：底 `rgba(234, 88, 12, 0.10)`，悬停 `rgba(234, 88, 12, 0.16)`，描边 `1px solid rgba(234, 88, 12, 0.22)`，内顶高光 `inset 0 1px 0 rgba(255, 255, 255, 0.55)`，字 `#9a3412`，日历图标 `#c2410c`。
  - 进度环：轨道 `rgba(124, 45, 18, 0.14)`，进度弧 `#ea580c`，选中日内盘 `rgba(234, 88, 12, 0.12)` + 外环 `0 0 0 2px rgba(234, 88, 12, 0.22)`。
  - 翻周小钮：底 `rgba(124, 45, 18, 0.06)`，描边 `rgba(124, 45, 18, 0.12)`。
- **深色主题（`prefers-color-scheme: dark`）**：
  - 舞台 `#111113`；卡片背景 `radial-gradient(115% 118% at 22% -16%, #8f3506 0%, #4d1b04 42%, #190b04 82%), #190b04`；描边 `1px solid rgba(255, 160, 82, 0.20)`；阴影 `0 1px 2px rgba(0, 0, 0, 0.45), 0 18px 44px rgba(0, 0, 0, 0.55)`。
  - 主文字 `#faf5f0`；星期与次文字 `#c9a48c`（> 6.5:1）；分隔线 `rgba(255, 188, 130, 0.12)`；焦点环 `#8f98ff`。
  - 月份药丸：底 `rgba(255, 138, 43, 0.18)`，描边 `1px solid rgba(255, 168, 92, 0.30)`，字 `#fff6ee`，日历图标 `#ffb374`。
  - 进度环：轨道 `rgba(255, 224, 198, 0.18)`，进度弧 `#ff7a1a`，选中日内盘 `rgba(255, 122, 26, 0.20)` + 外环 `0 0 0 2px rgba(255, 146, 64, 0.32)`。

## 结构、尺寸与连续 7 周数据
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 14px;`。
- 卡片 `.scrubber-card`：`width: min(420px, calc(100vw - 28px)); border-radius: 26px; padding: 20px 0 16px; overflow: hidden;`。
- **1. 顶栏（Header）**：`padding: 0 22px; margin-bottom: 18px; display: flex; align-items: center; justify-content: space-between;`。
  - 左标题：`Effort`（`Inter 600 22px/28px; letter-spacing: -0.025em`）。
  - 右月份药丸 `<button class="month-pill">`：`height: 36px; padding: 0 14px 0 12px; border-radius: 999px; display: inline-flex; align-items: center; gap: 7px`。左 `16×16` 圆角日历格 SVG（顶条 + 3×2 圆点），右 `.month-window`（`position: relative; width: 35px; height: 32px; overflow: hidden; mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)`），内含垂直居中叠放的两层标签 `.month-curr` 与 `.month-next`（`Inter 600 13.5px/20px; letter-spacing: 0.04em; text-align: center`）。点击药丸可弹簧跳至下一月首周（`OCT → NOV → DEC → OCT`）。
- **2. 水平周历拨条视口**：
  - `.track-viewport`：`width: 100%; overflow: hidden; cursor: grab; touch-action: pan-y; mask-image: linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%);`。
  - `.weeks-rail`：`display: flex; align-items: flex-start; gap: 28px; padding: 3px 0 4px;`，通过 `translate3d(-scrollX px, 0, 0)` 平移。
  - 每周 `.week-page`：`flex: 0 0 100%; width: 100%; padding: 0 20px; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px;`。单周步距 `stride = viewportWidth + 28`；由于 `gap: 28px` 叠加左右 `20px` 内边距，跨周拖拽时两周间自然形成宽敞清晰的分界留白（如 `S 1` 与 `M 2` 之间）。
  - 每日单元：上方星期字母 `M T W T F S S`（`Inter 500 11.5px/15px`，次文字色），间距 `7px` 下方为 `42×42` 圆形按钮 `<button class="day-btn">`：
    - 内嵌 `42×42` SVG（`rotate(-90deg)` 自 12 点钟顺时针推进）：底轨与进度弧 `cx="21" cy="21" r="18.2" stroke-width="2.6"`，周长 `114.35`，进度弧 `stroke-linecap="round"`，`stroke-dashoffset = 114.35 * (1 - pct)`。
    - 中心日期数字：`Inter 600 14.5px/18px; tabular-nums`（选中日 `700` 且外圆显浅琥珀底盘与 `2px` 柔光环）。
- **3. 底部摘要栏（Footer）**：`margin: 13px 22px 0; padding-top: 12px; border-top: 1px solid var(--divider); display: flex; align-items: center; justify-content: space-between; gap: 10px;`。
  - 左侧：选中日期 `Fri, Oct 30`（`Inter 500 12.5px`）+ `·` + 负荷级别（`< 0.45` `Light load`、`0.45–0.74` `Moderate load`、`>= 0.75` `Peak load`，`Inter 400 12px` 次色）。
  - 右侧：得分 `12.2 / 21`（`score = (pct * 21).toFixed(1)`，`Inter 600 12.5px; tabular-nums`，`/ 21` 为次色）+ 两枚 `24×24` 圆角 `7px` 的 `‹` `›` 翻周按钮。
- **连续 7 周数据（2026 年真实日历）**：
  - Week 0（`OCT`）：Oct 19–25，`pcts: [0.52, 0.64, 0.42, 0.78, 0.70, 0.44, 0.36]`
  - Week 1（`OCT`，默认周）：Oct 26–Nov 1（`M 26, T 27, W 28, T 29, F 30, S 31, S 1`），`pcts: [0.56, 0.74, 0.68, 0.62, 0.58, 0.54, 0.60]`；默认选中 `2026-10-30`（`Fri, Oct 30 · Moderate load`，`12.2 / 21`）
  - Week 2（`NOV`）：Nov 2–8（`M 2, T 3, W 4, T 5, F 6, S 7, S 8`），`pcts: [0.48, 0.72, 0.84, 0.66, 0.80, 0.56, 0.72]`
  - Week 3–5（`NOV`）：Nov 9–15、Nov 16–22、Nov 23–29
  - Week 6（`DEC`）：Nov 30–Dec 6

## 物理交互与跨月纵向滚替算法
- **弹簧与拖拽**：指针拖动超过 `5px` 进入跟手拖拽（首尾越界施加 `0.28` 橡皮筋阻尼），松手按 `scrollX + vx * 140` 投射吸附最近整数周，用固定步长弹簧 `k = 320, c = 32` 滑到位；同时支持触控板横向 `wheel` 与键盘 `←/→`、`Home/End`、`PageUp/PageDown`。
- **连续月份纵向滚替**：由连续位置 `pos = scrollX / stride` 取周索引 `i = floor(pos)` 与小数 `u = pos - i`；当 `weeks[i].month !== weeks[i + 1].month` 时，计算 `p = smoothstep(0.26, 0.74, u)`：
  - `.month-curr`（旧月 `OCT`）：`translate3d(0, ${-p * 17}px, 0)`、`opacity: 1 - p`、`filter: blur(${p * 1.2}px)`；
  - `.month-next`（新月 `NOV`）：`translate3d(0, ${(1 - p) * 17}px, 0)`、`opacity: p`、`filter: blur(${(1 - p) * 1.2}px)`。
  - 同月内相邻周滑行时 `.month-curr` 静止居中显示该月，`.month-next` 隐藏。

## 截图与 URL 参数
- 封面截图使用视口 `640×400`（2× 输出 `1280×800`）、`query: "?scrub=1.48"`：冻结在 `pos = 1.48`（`scrollX = 1.48 * stride`），轨道左侧展示 `F 30`（带选中琥珀外环）、`S 31`、`S 1`，中间呈现清晰的周间宽缝，右侧滑入 `M 2`、`T 3`、`W 4`；右上角月份药丸精准定格在 `OCT` 上滑淡出、`NOV` 自下方浮入的纵向双叠过渡态；底部显示 `Fri, Oct 30 · Moderate load` 与 `12.2 / 21`。
- 同时支持 `?week=<0..6>` 与 `?day=YYYY-MM-DD`。
