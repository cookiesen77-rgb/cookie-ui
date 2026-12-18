# Prompt · 72 刻度径向进度仪

> 技法来源：Cue「Radial Processing Dial」（https://www.cuedesign.space/?c=cue231）。借鉴的是「72 根 SVG 径向刻度外亮内暗遮罩 + 双配色模式扫频 + background-clip: text 文字流光遮罩 + 等宽百分比读数 + 开始/暂停/继续/重置状态机」。代码全部自写，文案同语言同长度改写。

做一个单文件 HTML（零依赖、不加载外部图片），在纯黑舞台居中放置一枚 72 刻度径向处理进度仪，顶部配双模式切换胶囊，底部配 Begin / Pause / Resume / Reset 控制钮。

## 页面与配色（固定暗色精密仪表）

- 页面全黑 `#000000`（`color-scheme: dark`），居中网格 `min-height: 100dvh; padding: 24px 14px`，通过 Google Fonts 加载 `Inter:wght@400;500`（`display=swap`），`font-family: "Inter", "PingFang SC", system-ui, sans-serif`。外容器 `.panel` 宽 `min(380px, 100%)`、居中对齐。
- 色值：前景 `#ffffff`、弱化文字 `#8d8d93`、分段器底槽 `#17171a`、分段器激活项 `#2a2a2e`、中性按钮 `#1f1f22`（悬停 `#29292d`，文字 `#e6e6ea`）、暖橙强调色 `#ff7a59`（悬停 `#ff8d70`，深色字 `#1a0a05`）、完成蓝 `#3b82f6`（悬停 `#5592f8`，白字 `#ffffff`）。

## 三块结构与精确尺寸

1. **顶部模式分段器 `.mode-switch`**：胶囊 `border-radius: 999px; padding: 3px; gap: 2px; margin-bottom: 18px; background: #17171a`，内含两个 `role="radio"` 按钮「Preset 1」「Preset 2」（高 `28px`、内边距 `0 12px`、圆角 `999px`、字号 `12.5px`，选中态底色 `#2a2a2e`、白字）。
2. **中央 72 刻度径向表盘 `.dial-btn`**：圆形按钮，宽 `min(340px, 100%)`、`aspect-ratio: 1`、`border-radius: 50%`，点击可直接开始 / 暂停 / 继续。
   - **SVG 刻度环与外亮内暗径向遮罩**：`viewBox="0 0 400 400"`，圆心 `(200, 200)`，从 `-90°`（12 点钟方向）顺时针均布 `72` 根 `<line>`（每根间隔 `5°`），内半径 `144`、外半径 `194`（渲染外径约 `334px`；运行前沿刻度向外伸至 `199`），`stroke-width: 3.6; stroke-linecap: round`。未点亮刻度组（`#c9c9ce`，环境波浪透明度 `0.54 ~ 0.76`）套用径向渐变遮罩 `<radialGradient cx="200" cy="200" r="200" gradientUnits="userSpaceOnUse">`（`offset=".7" stop-color="#000"` → `offset=".94" stop-color="#fff"`），呈现外端亮灰、内端渐隐入黑的立体表盘感；已点亮刻度置于无遮罩上层组保持高亮。
   - **中央读数 `.readout`**：绝对定位居中，`gap: 4px`：
     - 百分比 `.pct`：`64px`（≤400px 视口 `52px`），字重 `500`，行高 `1`，字距 `-0.03em`，`font-variant-numeric: tabular-nums`。暂停态透明度 `0.45`；完成态变为 `44px` 文案「Done」，带蓝色流光遮罩（`linear-gradient(100deg, #9fc2ff 30%, #fff 50%, #9fc2ff 70%)`，`260% 100%`，`background-clip: text`，`2.2s linear infinite`）。
     - 状态文字 `.status`：`19px`、行高 `normal`、`min-height: 24px`，使用 `background-clip: text` 流光遮罩（`linear-gradient(100deg, #8d8d93 30%, #fff 50%, #8d8d93 70%)`，`260% 100%`，`2.2s linear -0.5s infinite` 保证 idle 首帧即带前亮后暗流光；暂停时 `animation-play-state: paused`；完成时隐藏）。按进度分阶段切换同长英文文案：`0%` `armed`、`1%+` `loading data`、`18%+` `parsing tree`、`48%+` `building map`、`78%+` `verifying`；暂停显示 `paused`。
   - **完成扩散光环 `.ring-halo`**：`inset: 6%; border-radius: 50%; box-shadow: 0 0 0 2px #4f8dff, 0 0 44px rgb(79 141 255 / .55)`，完成瞬间播一次 `1s cubic-bezier(.23, 1, .32, 1)`，从 `scale(.9) opacity: 1` 扩散到 `scale(1.12) opacity: 0`。
3. **底部动作栏 `.actions`**：`margin-top: 26px; min-height: 44px; gap: 10px`。胶囊按钮高 `44px`、内边距 `0 20px`、字号 `14.5px`、字重 `500`，按压 `scale(.97)`：
   - 空闲：主按钮 `Begin`（暖橙 `#ff7a59`，文字 `#1a0a05`）。
   - 运行中：中性按钮 `Pause` + `Reset`。
   - 暂停：暖橙按钮 `Resume` + 中性 `Reset`。
   - 完成：蓝色主按钮 `Run again`。

## 两种着色模式与节拍

- 完整运行一圈时长 `12000ms`（`requestAnimationFrame` 驱动，按帧增量累计，可随时暂停/恢复）。
- **Preset 1**：已填充刻度沿暖橙渐变（`rgb(255,107,74)` → `rgb(255,146,98)`）点亮；进度超过 `85%` 后平滑过渡到完成蓝 `rgb(79,141,255)`；完成时整圈变为完成蓝。
- **Preset 2**：已填充刻度随圆周角度从珊瑚橙 `rgb(255,107,74)` → 靛紫 `rgb(122,134,255)`（55%）→ 完成蓝 `rgb(79,141,255)` 连续变色。

## 焦点、参数与减动降级

- 所有按钮带清晰 `:focus-visible`（`2px solid #ff7a59; outline-offset: 4px`）。
- 矮视口（`max-height: 480px`，如 `640×400` 预览框）：表盘缩放为 `min(236px, 59vh)`、百分比 `44px`、状态字 `14px`、按钮高 `36px`，保证顶部分段器、表盘与底部按钮完整入镜。
- 支持 URL 参数 `?pct=38&mode=1&running=1` 直达指定进度与模式（便于关键帧截图对照）。
- `prefers-reduced-motion: reduce`：停掉文字流光动画、完成扩散光环和环境波浪，保留实色刻度推进与状态文案。
