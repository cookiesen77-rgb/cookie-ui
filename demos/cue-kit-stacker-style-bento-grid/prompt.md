# Prompt

> 技法借鉴：Cue Kit · Stacker Style Bento Grid（3/2/2/3 便当盒特性网格）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800（0.5 缩放输出 640×400）下以 `?settled` 截 `oneshot.png` 与 `preview.png` 对比。

构建一个**除 Google Fonts 外零依赖的单文件 HTML**（原生 HTML / CSS / Vanilla JS，无 Tailwind CDN、无 GSAP CDN、无外链图片）的 SaaS 功能特性展示区块：全宽水平发丝边包裹 1100px 竖向边框栏，顶部是浅紫胶囊与两行倾斜遮罩滑入标题，下方是 **5 列 3 / 2 / 2 / 3** 便当盒网格，4 张卡片各自内嵌一套极简产品界面微缩图（流程图、悬浮资料卡、协作批注卡、放射分发网络）。

## 1. 字体、色彩与骨架尺寸

- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Inter:wght@400;500;600`；`html, body` 设 `font-family: Inter, system-ui, -apple-system, "PingFang SC", sans-serif; line-height: 1.5`。
- 浅色默认（暗色在 `@media (prefers-color-scheme: dark)` 同步用表面亮度阶适配）：页面底 `#ffffff`、卡片底 `#fafafa`、悬浮白卡 `#ffffff`、胶囊淡底 `#f9fafb`、主文字 `#111827`、次深字 `#1f2937`（节点名、人名、键值、作者名）、批注正文 `#374151`、标题 `#2d2d2d`、正文弱化 `#6b7280`、眉标 `#9ca3af`、边框 `#e5e7eb`、轻边框 `#f3f4f6`、网格线 `#d1d5db`、强调紫 `#5c6dff`、浅紫底 `#eff2ff`、批注靛蓝 `#4f46e5`、靛蓝浅底 `#eef2ff`。
- 外层容器 `.stacker-root`：`padding: 80px 24px`；全宽横带 `.outer-band` 上下 `1px solid var(--border)`；内栏 `.inner-col` `max-width: 1100px; margin: 0 auto` 左右 `1px solid var(--border)`，内边距 `64px 40px`（`≤ 1023px` 为 `64px 24px`）。

## 2. 头部区块与遮罩入场

- `.header-section`（`max-width: 896px; margin: 0 auto 64px; text-align: center`）：
  - 顶部小胶囊：`background: #eff2ff; color: #5c6dff; padding: 6px 12px; border-radius: 9999px; font-size: 12px; line-height: 16px; font-weight: 600; margin-bottom: 24px`，左配 12×12 圆形信息图标与文案 `Features`。
  - 两行大标题 `h2`：`44px`（`≤ 767px` 为 `40px`），`line-height: 1.2; font-weight: 500; margin-bottom: 16px`，第一行深灰 `#2d2d2d`，第二行强调紫 `#5c6dff`。每行包在 `overflow: hidden; padding: 8px 0 4px` 遮罩容器内；入场时子行以 `transform-origin: 0% 0%` 从 `translateY(120%) rotate(2deg)` 经 `1.4s cubic-bezier(0.16, 1, 0.3, 1)` 归位至 `0`，第二行错峰 `0.15s`。
  - 副标题段落：`17px`（`≤ 767px` 为 `16px`），`color: #6b7280; max-width: 600px; line-height: 1.625`，与胶囊一起从 `translateY(30px); opacity: 0` 经 `1s cubic-bezier(0.22, 1, 0.36, 1)` 淡入。

## 3. 5 列 3/2/2/3 便当盒与 4 枚微缩视觉

- `.bento-grid`：`display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px`（`≤ 767px` 切单列）。4 张 `.bento-card` 跨列依次为 `3 / 2 / 2 / 3`。
- 每张 `.bento-card`：`background: #fafafa; border-radius: 4px; padding: 32px; display: flex; flex-direction: column; overflow: hidden`。顶部眉标 `10px / 600 / uppercase / #9ca3af`，标题 `22px / 600 / #111827`，中间 `.visual-area`（`min-height: 240px; position: relative`），底部说明 `13px / #6b7280 / margin-top: 24px`。
- 4 张卡片入视口（`IntersectionObserver`）时从 `translateY(80px); opacity: 0` 经 `1.2s cubic-bezier(0.22, 1, 0.36, 1)` 依次错峰 `0.15s` 浮现。
- 4 枚内嵌界面微缩视觉（全部使用自绘 SVG 与纯 CSS，不用外链头像图）：
  1. **Card 1 · Sync Feeds (3 列)**：底层 `viewBox="0 0 600 300"` 虚线连接 SVG（`stroke-dasharray="4 4"`），上排 3 个白底圆角 `12px` `.flow-node`（Accounts / Orders / Dispatch，配紫/橙/绿浅色图标底与 `9px/500/uppercase` 统计数字，`margin-top: 4px`），中排 2 个小节点（Projects / Reviews，统计数字 `margin-top: 2px`），底端居中深黑圆角胶囊 `Import`。
  2. **Card 2 · Enrich (2 列)**：标题 `Rule-Driven Catalog Enrichment`（1440 宽折成 2 行）；居中 `80%` 宽白底 `rounded-16px` 悬浮资料卡（柔影 `0 12px 30px rgba(0,0,0,0.04)`），左侧溢出 `-16px` 竖排 2 枚 `32px` 圆形工具钮，右侧溢出 `-12px` 竖排 4 枚 `24px` 色点；卡内含 48px 渐变字母头像、姓名（`14px/20px/600/#1f2937`）、2 行键值元数据及带 10px 电话图标的 `Call / Message` 双胶囊按钮。
  3. **Card 3 · Teamwork (2 列)**：居中 `90%` 宽白底 `rounded-16px` 批注卡，左上 `-10px` 悬停带 `1px solid #f3f4f6` 边框的 `Comment on [Billing]` 胶囊（靛蓝 `#4f46e5` / `#eef2ff`）；卡内含 20px 紫圆头像、作者名（`11px/600/#1f2937`）、带 `#4f46e5` `@` 高亮的正文（`12px/line-height: 1.25/#374151`）及一排 `#f9fafb` 反应计数胶囊 + 新增按钮。
  4. **Card 4 · Distribute (3 列)**：底层 `40×40px` 淡灰 `#d1d5db` 网格背景（`opacity: 0.2`）+ 4 条自中心 `(300,150)` 发散的 `#9ca3af` SVG 连线；正中 `64×64` 圆角 `20px` 深黑枢纽图标，四周绝对定位 4 枚 `40×40` 圆角 `12px` 白色卫星节点卡。

## 4. 交互、无障碍与预览参数

- 所有按钮具备 `:hover` 与 `:focus-visible` 样式；`prefers-reduced-motion: reduce` 下跳过隐藏初态直接展示最终排布。
- 支持 URL 参数 `?settled`：直接赋予 `.is-in` 立即展示入场完成态，供截图验收。
