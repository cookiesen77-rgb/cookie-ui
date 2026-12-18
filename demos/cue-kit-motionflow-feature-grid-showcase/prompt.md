# Prompt

> 技法借鉴：Cue Kit · MotionFlow Feature Grid Showcase（动态特性展板网格）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800（0.5 缩放输出 640×400）下以 `?settled` 截 `oneshot.png` 与 `preview.png` 对比。

构建一个**除 Google Fonts 外零依赖的单文件 HTML**（原生 HTML / CSS / Vanilla JS，无外链图片与库）的 3 列产品特性展板区块：上方两栏头部的两行大标题采用倾斜遮罩滑入动画，下方 3 张 440px 高圆角灰卡错峰上浮入场，每张卡内置一套实时动态 UI 微缩界面（悬垂进度条 + 同步计数、工具胶囊 + 4 柱统计卡、左右错位堆叠事件胶囊）。

## 1. 字体、容器、配色与双栏头部

- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Inter:wght@400;500;600;700`；`html, body` 设 `font-family: Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif; line-height: 1.5`。
- 浅色默认（暗色在 `@media (prefers-color-scheme: dark)` 同步用表面亮度阶适配）：页面底 `#ffffff`、主标题 `#111111`、次深字 `#333333`（用于 `.mff-mock-title`、`.mff-s-pill`）、说明 `#555555`、卡片底 `#f7f7f9`、白卡面 `#ffffff`、眉标 `#888888`、对勾正文 `#444444`、时间 `#aaaaaa`、进度条紫渐变 `linear-gradient(90deg, #6953ed, #917bf5)`、激活柱/中胶囊紫 `#7362f3`、静止柱 `#e6e8fc`。
- 容器 `.mff-section`：`max-width: 1240px; padding: 24px; margin: 0 auto`。
- 头部 `.mff-header`：`display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; gap: 40px`：
  - 左标题 `.mff-title`（`flex: 1.2`）：`46px / 500 / line-height: 1.1 / letter-spacing: -0.04em`，分两行各自包在 `.mff-line-wrapper`（`overflow: hidden; padding-bottom: 5px; margin-bottom: -5px` 避免下伸字母被裁）；子行 `.mff-line-text` 从 `translateY(120%) rotate(2deg); opacity: 0` 以 `transform-origin: left bottom` 经 `1.4s cubic-bezier(0.16, 1, 0.3, 1)` 归位，第二行延迟 `0.15s`。
  - 右栏 `.mff-header-content`（`flex: 1; max-width: 380px; gap: 16px; margin-top: 8px`）：`13px / 400 / line-height: 1.5` 描述（delay `0.3s`）+ 黑底白字药丸 CTA 按钮 `padding: 12px 24px; border-radius: 30px; font-size: 14px; font-weight: 500; line-height: 1.5`（delay `0.4s`，点击可重播整套入场与计数动画）。

## 2. 3 列特性卡与 3 套微缩界面

- `.mff-grid`：`display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px`。
- 每张 `.mff-card`：`background: #f7f7f9; border-radius: 24px; padding: 24px 24px 32px 24px; height: 440px; display: flex; flex-direction: column; overflow: hidden`；淡入上移 `translateY(30px); opacity: 0 → 0 / 1`，`1.2s cubic-bezier(0.22, 1, 0.36, 1)`，3 卡依次延迟 `0.5s / 0.6s / 0.7s`。
- 卡片结构：顶部大写眉标 `11px / 600 / line-height: 1.5 / letter-spacing: 0.05em / uppercase / #888888 / margin-bottom: 12px` + 标题 `20px / 600 / line-height: 1.3 / letter-spacing: -0.02em / #111111`，中间 `.mff-card-visual` 居中放微缩界面，底部 2 条带 `14×14` 对勾 SVG 的 `13px / 400 / line-height: 1.4 / #444444` 说明行（`gap: 12px`）。
  1. **Card 1 · Render Engine**：后景放 `200×200` 虚化预览白卡（`top: 15%; opacity: 0.6; filter: blur(2px); transform: scale(0.95)`）；前景放 `width: 110%` 悬垂白底圆角 `16px` 进度胶囊（`padding: 20px 24px`），内含 `16px` 高灰轨 `#f0f0f5`、紫渐变填充条（延迟 `1.2s`、时长 `1.5s` 从 `0% → 60%`）、带脉冲光晕的 `10×10` 白色圆点（`mffPulse 1.5s infinite`）、右侧 4 枚 `4×4` 灰点，并用 `requestAnimationFrame` 同步将数字从 `0%` 递增到 `60%`（`tabular-nums`）。
  2. **Card 2 · Asset Manager**：上方 3 枚白色圆角 `20px` 软件胶囊（Blender / Cinema4D / Maya，`11px`），下方白底 `rounded-16px` 统计卡（`padding: 24px`），含 28px 圆形渐变字母头像、`@studio_ops`、`120 nodes active`，底部左侧 `32px/600` 指标 `12.4s`（`render time`）与右侧 `48px` 高 4 柱状图（每柱宽 `16px` 圆角 `8px`，高依次 `40% / 100% 紫色激活 / 60% / 45%`）。
  3. **Card 3 · Timelines**：纵向 3 条堆叠事件胶囊（间距 `12px`）：顶条白底 `width: 90%` 左移 `translateX(-10%)` 配橙底图标 `#ffebd6/#f97316` 与 `2m ago`；中条紫底 `#7362f3` 白字居中显示 `321.46k Frames rendered`；底条白底 `width: 85%` 右移 `translateX(10%)` 配绿底图标 `#dcfce7/#22c55e` 与 `1m ago`。

## 3. 响应式、减少动态与预览参数

- `≤ 1023px`：头部转竖排 `gap: 24px`，标题 `40px`，网格转 2 列且第 3 卡跨满两列（`grid-column: 1 / -1`）。
- `≤ 640px`：标题 `32px`，网格切单列，卡高 `380px`，悬垂胶囊与错位胶囊恢复 `width: 100%; transform: none`。
- `prefers-reduced-motion: reduce`：跳过所有入场/填充/脉冲动画，直接显示完成态与 `60%`。
- 支持 URL 参数 `?settled`：直接赋予 `data-settled` 展示入场与进度条 `60%` 完成态。
