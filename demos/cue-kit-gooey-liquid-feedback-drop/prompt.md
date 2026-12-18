# Prompt · 黏液液滴重力反馈弹窗（Gooey Liquid Feedback Drop）

> 技法出处：Cue Kit（`gooey-liquid-feedback-drop`，MIT）。复用重点：SVG `#goo` 高斯模糊 + Alpha 阈值矩阵融球滤镜、`requestAnimationFrame` 五阶段重力弹跳与形变压缩引擎、静止移除滤镜保文字锐利、圆球向暗色反馈卡片形变及提交反向重力升空。

做一个单文件 HTML（零 JS 依赖，仅用 Google Fonts `<link>` 加载 `Inter` 400/500/600/700 并带 `display=swap`），实现滚动（或点击触发钮）后从屏幕顶部滴落、弹跳、形变为暗色反馈卡片并在提交后像火箭一样升空消失的物理反馈交互：

## 1. 页面、滤镜与布局
- 字体加载：`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">`，`font-family: Inter, sans-serif`。
- 页面背景浅色 `#ffffff`（暗色模式 `#111214`），文字 `#1a1a1a`（暗色 `#f3f4f6`），液滴与弹窗纯黑 `#000000`；页面高度 `300vh` 供滚动触发，首屏居中展示标题 `Liquid Detach Interaction`、副文 `Scroll down to see the exact 5-stage water detachment sequence.`、上下浮动向下箭头以及 `Drop Now` 一键触发按钮。
- 固定物理叠加层 `#gravity-container`：`position: fixed; inset: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 1000; display: flex; justify-content: center`。
- **SVG Gooey 滤镜**：在隐藏 `<svg>` 的 `<defs>` 中声明大边界避免裁切：
  ```xml
  <filter id="goo" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
    <feBlend in="SourceGraphic" in2="goo" />
  </filter>
  ```
- **顶部液源 `#liquid-tap`**：`top: -20px; left: 50%; transform: translateX(-50%)`，宽 `280px`、高 `60px`、圆角 `10px`、纯黑，初始透明，触发后淡入，液滴静止后淡出。
- **液滴 / 弹窗形变体 `#morph-shape`**：初始 `60×60px` 纯黑圆（`border-radius: 50%; transform-origin: bottom center`）；展开态（`.expanded`）形变为 `width: min(380px, calc(100vw - 24px)); height: 420px; border-radius: 24px`（视口高 ≤ 450px 时 `height: 360px`），形变曲线 `0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)`（带弹性回弹）。

## 2. 五阶段物理状态机
物理常量：`gravity = 1.2`，`bounceFactorY = 0.55`，`bounceFactorX = 0.8`，`frictionX = 0.94`，`detachY = 130`，`floorOffset = 60`（`floorY = innerHeight - 60`），`rightWall = innerWidth / 2 - 60`：
1. **`swelling`（膨胀拉丝）**：滚动超 `innerHeight * 0.3` 或点击 `Drop Now` 触发；给叠加层加 `.gooey-active`（`filter: url('#goo')`）；每帧 `swellVy += 0.25; y += swellVy; x += 1.5`。
2. **`falling`（断裂下落与弹跳压缩）**：`y > 130` 时表面张力断裂，`vy = swellVy; vx = 6`；每帧 `vy += gravity; y += vy; x += vx`；触底反转 `vy *= -0.55`、`vx *= 0.94`，首次高速触底（`impact > 10`）给向右冲量 `vx = 12`，按 `impact * 0.015` 产生水平压扁垂直压短（`scaleX = 1 + impact * 0.015; scaleY = 1 - impact * 0.015`），每帧 `scale += (1 - scale) * 0.2` 弹回 1；碰右墙按 `-0.8` 反弹。
3. **`resting`（静止待点）**：速度趋零后停在底部，**移除 `.gooey-active` 滤镜以保证后续文字锐利**，淡出顶部液源，加投影 `0 30px 60px rgba(0,0,0,0.2)`，悬停微浮上移 5px 且 `scale(1.05)`；延迟 `400ms` 在圆球左侧 `x - 90, y - 30` 淡入提示 `Got a sec? →`。
4. **`expanded`（展开反馈卡）**：点击或回车展开，水平位置钳制在安全区（距左右视口边缘 ≥ 12px），向上平移使卡片不溢出底边；延迟 `300ms` 淡入表单内容（内边距 `40px`）：
   - 标题 `How's the experience?`（24px / 500 / `-0.5px`）、副标题 `We'd love to hear your thoughts.`（14px / `#9a9a9a`）
   - 5 个 `54×54px` 圆形表情按钮（😡 😕 😐 😃 🔥），边框 `1px solid rgba(255,255,255,0.1)`，默认 `grayscale(100%) opacity(0.6)`，悬停或选中变彩色且 `scale(1.15)`
   - `80px` 高圆角 `12px` 文本域（`Tell us why...`，底 `rgba(255,255,255,0.05)`）
   - 白色全圆角提交钮 `Send Feedback`（`padding: 16px; border-radius: 100px; font-size: 15px; font-weight: 500`）
5. **`submitted`（反向重力升空）**：点击提交后按钮文案变 `Sent!` 并缩回圆球，`500ms` 后施加反向重力 `vy = -15`，每帧 `vy -= gravity * 1.5` 并纵向拉长直至飞出顶部，随后在右下角显示 `Replay Drop` 按钮供重播。

## 3. URL 预览、响应式与减少动态
- 支持 `?state=resting` 直接停在底部静止液滴态，`?state=expanded` 或 `?open` 直接展示展开反馈卡态。
- 390px 手机端卡片宽自适应 `calc(100vw - 24px)`、内边距缩为 `28px 24px`、表情按钮 `46×46px`，无横向溢出。
- `@media (prefers-reduced-motion: reduce)` 跳过弹跳与升空物理，直接落位至静止态/隐藏态，过渡降为 `opacity 0.2s ease`。
