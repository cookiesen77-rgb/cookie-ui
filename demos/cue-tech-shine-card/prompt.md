# Prompt · 双联金属反光收藏卡（Collectible Card Metal Shine Pair）

> 技法参考 Cue 组件 Collectible Card Metal Shine Pair（https://www.cuedesign.space/?c=cue044）；代码自写、画面用 AI 生成、文案改写，MIT。

做一个单文件 HTML（零 JS 依赖，通过 Google Fonts `<link>` 加载 `Outfit:wght@400;500&display=swap` 作为全卡主字体），页面正中并排展示两张实体收藏卡，悬停或键盘聚焦时卡片以纯 CSS 3D 仰倾上浮，同时一道斜向金属高光带从左向右扫过卡面：

## 布局与双卡规格
- 页面背景：浅色 `#ffffff`、深色 `#121214`；`min-height: 100dvh; display: grid; place-items: center; padding: 24px 16px`。
- 双卡共享透视容器：`.pair` 使用 `display: flex; flex-wrap: wrap; justify-content: center; gap: 40px; max-width: 760px; perspective: 1000px`（双卡直接作为子项，共享同一中心灭点）。
- 每张卡片 `<article tabindex="0">`：
  - 尺寸：`320×480px`，`padding: 20px`，`border-radius: 20px`，`overflow: hidden`，`transform-style: preserve-3d`。
  - 多层投影：静止态 `inset 0 1px 0 rgba(255,255,255,0.45), 0 18px 34px rgba(0,0,0,0.16), 0 6px 14px rgba(0,0,0,0.12)`；激活悬停态加深至 `0 28px 48px rgba(0,0,0,0.22)`。
  - 左卡（暖石色）：背景 `#eae6de`、文字 `#111111`；标题 `SOLSTICE / SHADOW / SERIES.`，Edition `Print / Foil`，Subject `Kurogane`，Serial `50291 840312`，Class `Collector Pass`。
  - 右卡（钴蓝色）：背景 `#3574f0`、文字 `#ffffff`；标题 `FROSTED / SIGNAL / ARCHIVE.`，Edition `Studio / Holo`，Subject `Vesper`，Serial `09142 663018`，Class `Member Badge`。
- 卡片内部版式（主字体 `Outfit`，`-webkit-font-smoothing: auto` 保持饱和字重观感）：
  - 上半部艺术框：`280×240px`，`margin-bottom: 20px`，圆角 `12px`（内收同心比例），里面铺满一张角色肖像（`object-fit: cover`，见「图片」一节）。
  - 下半部信息区：`280×180px`，纵向 flex 排布（底行用 `margin-top: auto` 推底，顶行 `margin-bottom: 12px` 紧接名称行）：
    - 顶行（`gap: 14px; margin-bottom: 12px`）：左侧 3 行标题（`21px / 19.95px`, `weight: 500`, `letter-spacing: -0.42px`），右侧对齐的 `EDITION` 小标签（`8px / 8.8px`, `weight: 500`, `letter-spacing: 0.32px`, `uppercase`, `opacity: 0.72`）+ `16px / 19.2px`（`weight: 400`, `margin-top: 3px`）值。
    - 中行：`SUBJECT` 小标签 + `17px / 17px`（`weight: 500`, `letter-spacing: -0.34px`, `margin-top: 3px`）名称。
    - 底行（`margin-top: auto; gap: 10px`）：左侧 `SERIAL` + 自绘 `90×24px` SVG 条形码（`margin-top: 3px`）+ `10px / 11px`（`weight: 400`, `letter-spacing: 1.2px`, `margin-top: 4px`, `tabular-nums`）编号；右侧 `CLASS` + 两行类型名（`16px / 19.2px`, `weight: 400`, `margin-top: 3px`）。

## 纯 CSS 3D 仰倾与金属扫光技法（与指针位置无关）
- 悬停（`@media (hover: hover) and (pointer: fine)`）、键盘 `:focus-visible` 或 `data-active="true"` 时，卡片无论指针落点在卡面何处，统一执行固定 3D 仰倾上浮：
  - `transform: translateY(-8px) rotateX(6deg) rotateY(-4deg)`（对应 `matrix3d(0.997564, -0.007292, 0.069374, 0, 0, 0.994522, 0.104528, 0, -0.069757, -0.104274, 0.992099, 0, 0, -8, 0, 1)`）。
  - 过渡：`transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 400ms cubic-bezier(0.25, 0.8, 0.25, 1), opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1)`。
- 金属扫光带使用 `::after` 伪元素（纯 CSS，无需 JS 追踪坐标）：
  - 静止态：`position: absolute; top: 0; left: -150%; width: 50% (160px); height: 100%; background: linear-gradient(to right, rgba(255,255,255,0), rgba(255,255,255,0.7), rgba(255,255,255,0)); transform: skewX(-25deg); mix-blend-mode: normal; z-index: 100; opacity: 0; pointer-events: none`。
  - 悬停 / 聚焦触发一次性扫光动画：`animation: metalSweep 800ms linear forwards`（`0%`: `left: -150%; opacity: 0`；`10%`: `opacity: 1`；`90%`: `opacity: 1`；`100%`: `left: 150%; opacity: 0`，关键帧间 `animation-timing-function: ease`）。扫光扫过右下角时，纯白 `70%` 覆盖层会自然提亮下方文字形成金属泛光效果。
- 键盘支持：卡片可 Tab 聚焦（显示 `2px solid #2563eb` 外环并触发仰倾与扫光），Esc 复原。
- 支持 URL 参数：`?tilt=left` / `?tilt=right` 锁定 `data-active="true"`（仰倾 + 扫光定格在 `left: 92%; opacity: 1`，使斜向光带底部落于右下角 CLASS、顶部已扫过右上角 EDITION，供截图）。

## 响应式与降级
- 窄屏（含 `390px`）自动换行成单列居中（≤ `380px` 缩至 `300px` 宽），零横向滚动。
- `prefers-reduced-motion: reduce`：锁定 `transform: none`，仅保留柔和阴影与金属高光透明度反馈（`150ms ease`）。

## 图片
- 放在同目录 `assets/`，webp。没有这些图就按描述自己生成同尺寸的，文件名不变。画面要荒诞但一本正经，同一组统一媒介和色调。
- 560×480，角色棚拍肖像，居中：`kettle.webp` 哑光黑铸铁水壶猫，琥珀眼睛，卷起的铁尾巴当壶把，薄荷到蜜桃的渐变底；`cloudhead.webp` 白色大理石胸像，头发是一朵正在往自己肩上下雪的云，黑色高领衫，钴蓝底。
