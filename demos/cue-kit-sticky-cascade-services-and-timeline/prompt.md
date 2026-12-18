# Prompt

> 技法借鉴：Cue Kit · Sticky Cascade Services & Timeline（吸顶阶梯文件夹卡与滚动时间轴）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800（0.5 缩放输出 640×400）下以 `?state=stack` 截 `oneshot.png` 与 `preview.png` 对比。

构建一个**除 Google Fonts 外零依赖的单文件 HTML**（原生 HTML / CSS / Vanilla JS，不用 Framer Motion / Tailwind / 外链图片）的两段式产品介绍与历程页：上半段是 4 张带文件袋斜切标签的递增 `top` 吸顶层叠卡片，下半段是逐词去模糊浮现文案 + 随滚动竖向绘制进度线的时间轴。

## 1. 色彩与排版 Token

- 浅色默认（暗色在 `@media (prefers-color-scheme: dark)` 同步适配）：页面底 `#ffffff`、主文字 `#101519`、弱化文字 `#606366`、橙色强调 `#e1790a`、徽章边 `#b5b7b8`、卡片标签边 `#929496`、卡片标签字 `#414548`。
- 4 张卡片固定底色：`--tab-1: #f9ffde`、`--tab-2: #d9f0ff`、`--tab-3: #d8ffab`、`--tab-4: #84f5e8`（卡片内部字色始终深色 `#101519`）。
- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Manrope:wght@400;500;600`；字体栈 `Manrope, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`，`line-height: 1.5`，`overflow-x: clip`（注意不要在 `body` 用 `overflow: hidden` 以免破坏 `position: sticky`）。

## 2. 上半段：吸顶阶梯文件夹卡组 (`#services`)

- 区块容器：`padding: 96px 16px 0; display: flex; flex-direction: column; align-items: center; gap: 64px`。
- 顶部居中：`Design Library` 橙字圆角徽章（`12px / 500 / #e1790a / border: 1px solid #b5b7b8 / padding: 8px 16px / rounded-full / uppercase`）+ `max-width: 700px` 居中引言（`24px`，`≤767px` 为 `20px`）。
- 卡片堆栈容器：`width: 100%; display: flex; flex-direction: column; padding-bottom: 200px`。
- 4 张 `.service-card`（`width: 100%; max-width: 1000px; margin: 0 auto; position: sticky`），递增吸顶位与层级严格为：
  - 第 1 张：`top: 120px; z-index: 1`（`#f9ffde`）
  - 第 2 张：`top: 150px; z-index: 2`（`#d9f0ff`）
  - 第 3 张：`top: 180px; z-index: 3`（`#d8ffab`）
  - 第 4 张：`top: 210px; z-index: 4`（`#84f5e8`）
- **文件袋顶部标签结构**：
  - 左侧平直标签 `.tab-flat`：`width: 280px`（`≤767px: 240px`），`padding: 16px 24px; gap: 16px; border-top-left-radius: 16px`，内含序号 `01–04`（`18px / 500`）和标题（`24px / 500`，`≤767px: 20px`，`whitespace: nowrap`）。
  - 右侧斜切过渡 `.tab-skew-wrap`：`width: 80px; margin-left: -16px; overflow: hidden; position: relative`，内层 `.tab-skew` 设 `border-top-right-radius: 16px; transform-origin: bottom left; transform: skewX(50deg)`，与卡片同色无缝衔接成文件夹耳片。
- **卡片主体 `.card-body`**：双栏 `gap: 32px; padding: 48px`（`≤767px` 切单列 `padding: 32px`），圆角 `0 16px 16px 16px`，投影 `filter: drop-shadow(0 25px 25px rgba(0,0,0,0.15))`。左栏放 4 个描边胶囊标签（`12px` / `≤767px: 10px`）+ `14px` 说明文字；右栏放 `aspect-ratio: 16 / 9; border-radius: 8px; overflow: hidden` 的原创几何 SVG 占位图（禁止外链图），指针悬停 `scale(1.05)`（`0.45s cubic-bezier(0.22, 1, 0.36, 1)`）。
- 卡片入视口动效：`translateY(100px); opacity: 0 → 0 / 1`，`0.8s cubic-bezier(0.16, 1, 0.3, 1)`。

## 3. 下半段：逐词去模糊 + 滚动绘制时间轴 (`#about`)

- 区块 `padding: 96px 24px; min-height: 100vh; gap: 64px`：橙字圆角徽章 `About Studio` + 两段居中文本（`max-width: 800px`，第一段 `32px / #101519`，第二段 `28px / #606366`；`≤767px` 降为 `24px / 20px`）。
- 逐词去模糊：用 JS 将段落按词拆成 `span.blur-word`，初态 `opacity: 0; transform: translateY(10px); filter: blur(10px)`，入视口后以 `delay = 0.1 + i * 0.04s` 经 `0.55s cubic-bezier(0.16, 1, 0.3, 1)` 清晰浮现。
- 时间轴 `.timeline`（`max-width: 800px; margin-top: 64px; position: relative`）：
  - 左轨宽 `40px`；两条竖线均在 `left: 19px; top: 14px; bottom: 10px; width: 2px`：底轨 `rgba(16,21,25,0.2)`，活跃线 `transform-origin: top` 随滚动进度 `clamp01((innerHeight * 0.5 - rect.top) / rect.height)` 驱动 `scaleY(0 → 1)`。
  - 共 4 行历程，每行间距 `gap: 48px`（`≤767px: 24px`），底部留白 `64px`（末行 `0`）；左侧 `12×12px` `2px` 实边圆点在进入视口下缘以上 `150px` 时由 `opacity: 0.2` 亮至 `1`（`0.4s`）；右侧含职位/标题 `20px/600`、日期 `14px`、大写地点 `14px`、描述 `16px`。

## 4. 减少动态与预览参数

- `prefers-reduced-motion: reduce`：移除所有入场位移、模糊滤镜、悬停缩放；时间轴活跃线直接 `scaleY(1)`、圆点常亮 `opacity: 1`。
- 支持 URL 参数 `?state=stack`（展示多张文件夹卡吸顶叠压态）与 `?state=timeline`（定位至时间轴绘制态）。
