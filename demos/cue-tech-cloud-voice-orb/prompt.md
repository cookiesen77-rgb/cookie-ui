# Prompt

> 技法参考 Cue 组件 Cloud Voice Orb（https://www.cuedesign.space/?c=cue391），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖，**严禁调用 `getUserMedia` 或任何麦克风 API**）：一张居中的 AI 语音助手卡片。核心是一颗用 WebGL 着色器（含 Canvas 2D 回退）渲染的蓝色云雾 3D 球体，在待机、倾听、思考、讲述、暂停之间平滑变化半径、云流速度与色温；点击底部的深色 `Talk` 胶囊钮后，主钮缩放淡出，同时原地弹性扇开三枚圆形控制钮（静音、暂停、红色挂断），右上角淡入计时器，球体下方状态词纵向滑动切换。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）加载 `Inter` 字重 `400`、`500`；字体栈 `Inter, system-ui, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 浅色主题（默认）：
  - 页面背景 `#f2f2f0`；卡片背景 `#ffffff`（无边框、无阴影）；
  - 主文字 `#17181a`；次文字（副标题、计时器、状态行）`#8e8e94`；
  - `Talk` 主胶囊底 `#17181a`、字 `#ffffff`（悬停 `#2a2b2f`）；
  - 静音/暂停圆钮默认底 `#f1f1ef`、图标 `#17181a`（悬停 `#e6e6e3`）；激活态反转为底 `#17181a`、图标 `#ffffff`；
  - 挂断圆钮底 `#e8462a`、图标 `#ffffff`（悬停 `brightness(0.93)`）；
  - 焦点环 `:focus-visible`：`2px solid #4c7ef3`，`outline-offset: 3px`。
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 页面 `#101012`；卡片 `#1a1a1d` 配内描边 `inset 0 0 0 1px rgba(255,255,255,0.08)`；
  - 主文字 `#f2f2f4`；次文字 `#94949c`；
  - `Talk` 胶囊底 `#f2f2f4`、字 `#17181a`；
  - 静音/暂停圆钮默认底 `#28282d`、图标 `#f2f2f4`，激活态底 `#f2f2f4`、图标 `#17181a`；挂断保持 `#e8462a` 配白图标。

## 结构与数值（1440×900 与 390×844 均居中且无横向滚动）

- 页面壳：`min-height: 100dvh`，flex 居中，`padding: 16px`，背景 `#f2f2f0`。
- 卡片：`position: relative; width: min(400px, 100%); aspect-ratio: 4 / 5; border-radius: 28px; overflow: hidden;`（桌面 `400×500`，390 宽屏 `358×447.5`）。
- 顶栏：`position: absolute; top: 28px; left: 28px; right: 28px; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; z-index: 2;`
  - 左侧标题 `<h3>`：`Talk to Sol`，`24px` / 字重 `400` / 行高 `27.6px`（`1.15`） / 字距 `-0.4px` / `#17181a`；
  - 副标题 `<p>`：`Speak freely, anytime.`，`14px` / 字重 `400` / 行高 `20.3px`（`1.45`） / `margin-top: 8px` / `#8e8e94`；
  - 右侧计时器：`0:00`，`14px` / `400` / `#8e8e94` / `margin-top: 8px` / `font-variant-numeric: tabular-nums`（加 `/* tnum-checked: Inter 冒号在 tabular-nums 下视觉紧凑无撑开 */`）；待机时 `opacity: 0`，会话开启后 `opacity: 1`（`transition: opacity 0.4s`）。
- 云雾球画布 `<canvas>`：`position: absolute; left: 0; top: 45%; width: 100%; aspect-ratio: 1; transform: translateY(-50%); display: block; pointer-events: none;`（桌面 `400×400`，按 `Math.min(devicePixelRatio, 2)` 同步内部像素缓冲）。
  - 球体居中绘制在画布中心，待机直径约为画布宽的 `40.5%`（400px 画布下直径 `~162px`）。
  - 3D 球面法线投影 + 多层 domain-warped fBM 云雾噪声：外缘菲涅尔深天蓝 `#6a94f3`–`#7096e9`，中层云蓝 `#90b0f6`，内部透白亮云高光 `#adc7ff`–`#dae8ff`，球体边缘 `1.5px` 平滑抗锯齿透明过渡。
  - 各模拟态的球体动态（全程纯本地模拟波形，不请求麦克风）：
    - `idle`：直径 `~162px`，轻柔呼吸与缓慢云漂；
    - `listening`：微涨至 `~172px`，中心更明亮通透（`#c0daff`），带模拟人声起伏呼吸；
    - `thinking`：微收至 `~156px`，云层旋转加速并加深为专注蓝（`#6c92f4`）；
    - `speaking`：随模拟音节包络在 `160–170px` 间律动，略融入柔和蓝紫高光（`#8c98f8`）；
    - `paused`：回到 `~159px`，云流降至极慢。
- 状态行：`position: absolute; left: 0; right: 0; top: 68%; height: 20px; overflow: hidden; text-align: center; font-size: 14px; line-height: 20px; color: #8e8e94;`（`role="status" aria-live="polite"`）。
  - 切换状态词时旧词 `translateY(-20px); opacity: 0` 滑出，新词自 `translateY(20px)` 滑入至 `0`（`0.5s cubic-bezier(0.2, 0.8, 0.2, 1)`）。
- 底部控制区：`position: absolute; left: 0; right: 0; bottom: 30px; height: 56px; z-index: 2;`
  - 全部 4 枚按钮均绝对定位于水平中心（`left: 50%; top: 0; height: 56px`），共用弹性过渡：`transform 0.55s cubic-bezier(0.3, 1.35, 0.45, 1), opacity 0.35s, background 0.2s, color 0.2s, filter 0.2s`。
  - 主钮 `Talk`：宽 `132px`、`margin-left: -66px`、圆角 `28px`、`gap: 8px`、`15px/500`，内含自绘 `20×20` 线性麦克风 SVG + 文字 `Talk`。会话激活后缩至 `scale(0.4); opacity: 0; pointer-events: none` 并移出 Tab 序。
  - 三枚 `56×56` 圆形按钮（`margin-left: -28px; border-radius: 50%`，自绘 `20×20` SVG 图标）：待机时收在中心 `scale(0.5); opacity: 0; pointer-events: none`；激活后原地弹性扇开：
    - 左 `Mute`：`translateX(-76px) scale(1)`，延迟 `0s`；点击切换静音（底色反黑、图标换麦克风斜杠、`aria-pressed`、`aria-label` 切 `Unmute`）；
    - 中 `Pause`：`translateX(0) scale(1)`，延迟 `0.04s`；点击切换暂停（底色反黑、图标换光学右移 `+1px` 的播放三角、计时暂停、状态词切 `Paused`）；
    - 右 `End call`：`translateX(76px) scale(1)`，延迟 `0.08s`，珊瑚红 `#e8462a` 配白色 `×`；点击结束会话回到 `Tap to talk`，计时器淡出，三圆钮收回，`Talk` 胶囊弹回并接回焦点。

## 交互状态机、键盘、减少动态与截图参数

- 点击 `Talk` 后每秒递增计时器（`0:00` → `0:01` …），自动循环模拟阶段：`Listening`（3.2s）→ `Thinking`（1.8s）→ `Speaking`（4.0s）→ `Listening`。
- 键盘：可见按钮支持 `Tab` / `Enter` / `Space`；会话中按 `Escape` 挂断、`M` 静音、`P` 暂停。
- `prefers-reduced-motion: reduce`：球体渲染清晰静帧，按钮与状态词改为 `0.15s` 淡入淡出、无位移与弹性过冲。
- URL 参数直达状态：
  - `?state=idle`（默认）、`?state=listening`（活跃倾听态，计时 `0:04`，三圆钮展开）、`?state=thinking`（`0:06`）、`?state=speaking`（`0:08`）、`?state=muted`（静音激活，`0:04`）、`?state=paused`（暂停激活，`0:05`）；
  - `&freeze`：定格云雾球体在第 0 帧用于确定性截屏。

English summary: a centered 400×500 (4:5, radius 28px) AI voice assistant card on `#f2f2f0` (dark `#101012` / card `#1a1a1d`), using Inter 400/500 with zero microphone API calls. The header shows "Talk to Sol" (24px), "Speak freely, anytime." (14px muted), and a tabular-nums timer top-right that fades in when active. Centered at 45% height sits a 400×400 WebGL (with 2D fallback) canvas rendering a ~162px spherical domain-warped fBM blue cloud orb (`#6a94f3` rim to `#dae8ff` inner clouds) whose radius, swirl speed, and hue react to a simulated Listening → Thinking → Speaking → Paused state machine. Below at 68% height a vertical cross-sliding status line transitions between phases, while at bottom 30px a 132×56 dark "Talk" pill springs down into three 56×56 circular buttons (Mute at -76px, Pause at 0, coral `#e8462a` End call at +76px, staggered 0/40/80ms with `cubic-bezier(0.3, 1.35, 0.45, 1)`). Supports full keyboard controls, light/dark themes, reduced motion, and `?state=listening` for capture.
