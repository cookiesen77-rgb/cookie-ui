# Prompt · 缺口复选框卡片（Checkbox notch）

> 技法参考 Bencho Finds「Checkbox notch」（原设计 Haz，https://bencho.dev/finds/diegohaz-checkbox-notch）：只借鉴「用等距 180° 圆弧凹缺口环抱左上角圆形复选框、且卡片任意缩放时缺口几何保持精确不变」的几何构图与交互；不依赖实验性 CSS `border-shape`，改用跨浏览器原生 SVG `<path>` 稳定实现；文案、双主题配色与弹簧形变自拟，代码自写，MIT。

做一组两张竖排的可选附加服务卡片（`360×140`，间距 `14px`）：未选中时为标准圆角矩形卡片、左上角嵌着空心圆形复选框；选中时复选框填蓝描出对勾，同时卡片左上角以弹簧平滑向内凹陷成 **180° 圆弧缺口**，以均匀的 `6px` 缝隙严丝合缝环抱复选框，且拖拽缩放卡片尺寸时缺口圆弧保持精确不变形。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文与次文字对比度均 ≥ 4.5:1。
- 所有动画使用固定步长（`dt = 1/240`）二阶弹簧 `a = k·(goal − x) − c·v`，随时点击可打断重定向；`@media (prefers-reduced-motion: reduce)` 下直接切换终态、关闭缩放与过渡。
- 严禁只靠实验性 CSS `border-shape`；必须使用原生 SVG `<path>` 同时绘制卡片底色填充（带 `drop-shadow`）与描边，确保 Chrome / Safari / Firefox 表现一致。

## 卡片布局、文案与排版
- 舞台居中 `display: grid; place-items: center; min-height: 100svh; padding: 24px 16px;`。
- 卡片组 `.stack`：`width: 360px; max-width: calc(100vw - 32px); display: flex; flex-direction: column; gap: 14px;`。
- 单张卡片 `.card`：`position: relative; width: 100%; height: 140px; cursor: pointer; user-select: none;`（`role="checkbox"`、`aria-checked`、`tabindex="0"`）。
- 两张卡默认状态与文案（第 0 张默认选中，第 1 张默认未选）：
  1. 第 0 张（默认 `checked`）：价格 `$39`、标题 `Priority replacement`、副标题 `Next-day device swap for two full years`。
  2. 第 1 张（默认 `unchecked`）：价格 `$19`、标题 `Travel loss shield`、副标题 `Global theft and accidental drop cover`。
- 卡片内部元素定位与字号：
  - **左上圆形复选框** `.check-badge`：`32×32` 正圆，`position: absolute; left: 15.11px; top: 15.11px;`（圆心精确落在 `(c, c) = (31.1127, 31.1127)`），内含 `14×14` SVG 对勾（`viewBox="0 0 16 16"`，`d="M3.5 8.4 L6.7 11.4 L12.5 4.8"`，`stroke-width: 2.2`，`stroke-linecap: round; stroke-linejoin: round`，`pathLength="1"`）。
  - **右上价格** `.price`：`position: absolute; top: 20px; right: 22px; font: 600 18px/24px Inter; letter-spacing: -0.015em; font-variant-numeric: tabular-nums;`。
  - **左下文案区** `.copy`：`position: absolute; left: 22px; right: 22px; bottom: 20px;`：
    - 标题：`margin: 0; font: 600 16px/22px Inter; letter-spacing: -0.015em;`。
    - 副标题：`margin: 4px 0 0; font: 400 13px/18px Inter;`。
  - **右下隐式缩放手柄**（仅挂在第 0 张卡容器右下角 `right: 2px; bottom: 2px; width: 24px; height: 24px`）：静止态 `opacity: 0` 完全不可见，悬停或键盘聚焦时显现极细双斜杠，`cursor: nwse-resize`，支持拖拽调整卡片宽（`270–440px`）与高（`124–176px`）；同时支持键盘 `[` / `]` 调整宽度，由 `ResizeObserver` 实时重算 SVG 路径。

## 180° 凹缺口精确几何与弹簧形变
设卡片实时宽高为 `W × H`：
- 复选框直径 `CHECK = 32`，间隙 `GAP = 6`，主圆弧与其余三角外圆角半径 `R = CHECK / 2 + GAP = 22`。
- 几何偏移 `C = R * √2 ≈ 31.1127`，肩部相切圆弧半径 `RS = R * (√2 - 1) ≈ 9.1127`。
- 左上角路径覆盖从左直边终点 `P0 = (0, C + R)` 到上直边起点 `P4 = (C + R, 0)`，使用 **6 段关于 `y = x` 严格对称的三次贝塞尔曲线**表达两端态并按弹簧值 `t ∈ [0, 1]` 逐控制点线性插值：
  - **未选中态（`t = 0`，标准 `R = 22` 圆角矩形）**：
    - 段 1：直线 `(0, C + R) → (0, R)`
    - 段 2–5：圆心 `(R, R)`、半径 `R` 的 90° 外圆角均分为 4 段 22.5° 圆弧（每段按标准圆弧转三次贝塞尔公式 `k = (4/3)·tan(Δθ/4)`，中点落在对角线 `(R(1 − √2/2), R(1 − √2/2))`）
    - 段 6：直线 `(R, 0) → (C + R, 0)`
  - **选中态（`t = 1`，精确 180° 凹缺口）**：
    - 段 1–2：左肩凸圆弧，圆心 `(RS, C + R)`、半径 `RS`，从 `180°` 顺时针扫 `135°` 至 `(0.5C, 1.5C)`（均分两段 `67.5°`）
    - 段 3–4：主凹缺口圆弧，圆心 `(C, C)`、半径 `R`，从 `135°` 逆时针扫 `180°` 经 `(1.5C, 1.5C)` 至 `(1.5C, 0.5C)`（均分两段 `90°`）
    - 段 5–6：上肩凸圆弧，圆心 `(C + R, RS)`、半径 `RS`，从 `135°` 顺时针扫 `135°` 至 `(C + R, 0)`（均分两段 `67.5°`，与段 1–2 关于 `y = x` 镜像）
  - 中间态（`0 < t < 1`）在段 1–2 接合点与段 3–4 接合点对齐进出切向量方向保持 G1 光滑无折角。
- 路径后接其余三边与三个外圆角：`L (W - R) 0 A R R 0 0 1 W R L W (H - R) A R R 0 0 1 (W - R) H L R H A R R 0 0 1 0 (H - R) Z`。
- SVG 元素设 `overflow: visible`、`viewBox="0 0 W H"`，描边宽度随 `t` 从 `1.5` 插值到 `2.0`。

## 双主题精确配色
- **浅色主题**：
  - 舞台 `#f3f3f4`；焦点环 `#2231dd`。
  - 未选卡片：填充 `#ffffff`，描边 `rgba(23, 24, 26, 0.12)`（`1.5px`），SVG 滤镜 `drop-shadow(0 1px 2px rgba(0,0,0,0.05)) drop-shadow(0 6px 16px rgba(0,0,0,0.04))`；复选框底 `#f3f3f4`、内描边 `1.5px #8b909a`；标题 `#17181a`、副标题 `#595e68`、价格 `#17181a`。
  - 选中卡片：填充 `#eef4ff`，描边 `#3b82f6`（`2px`），SVG 滤镜 `drop-shadow(0 2px 6px rgba(37,99,235,0.10)) drop-shadow(0 8px 22px rgba(37,99,235,0.07))`；复选框底 `#3b82f6`（悬停 `#2563eb`）、对勾 `#ffffff`；标题 `#111827`、副标题 `#3e4f6b`、价格 `#1d4ed8`。
- **深色主题**（`prefers-color-scheme: dark`）：
  - 舞台 `#111113`；焦点环 `#8f98ff`。
  - 未选卡片：填充 `#1a1c22`，描边 `rgba(255, 255, 255, 0.13)`（`1.5px`），SVG 滤镜 `drop-shadow(0 6px 18px rgba(0,0,0,0.35))`；复选框底 `#111113`、内描边 `1.5px rgba(255,255,255,0.34)`；标题 `#f4f5f7`、副标题 `#9ea6b8`、价格 `#f4f5f7`。
  - 选中卡片：填充 `#1d293e`，描边 `#4e89ff`（`2px`），SVG 滤镜 `drop-shadow(0 4px 16px rgba(78,137,255,0.16))`；复选框底 `#4e89ff`（悬停 `#3b78f5`）、对勾 `#ffffff`；标题 `#f8fafc`、副标题 `#adb9ce`、价格 `#ffffff`。
- 颜色与描边随夹紧后的 `t ∈ [0, 1]` 在未选与选中色间 `color-mix(in srgb, ...)` 平滑插值。

## 交互与无障碍
- 点击或按 `Space` / `Enter` 切换对应卡片的选中状态：缺口形变弹簧 `k = 380, c = 28`；复选框按压缩至 `0.92`，选中时从 `0.86` 以 `k = 520, c = 26` 弹回 `1`；对勾 `stroke-dashoffset` 随 `clamp((t - 0.15) / 0.85, 0, 1)` 同步描满。
- 卡片 `pointerdown` 轻压 `scale(0.988)`（`120ms ease-out`）；`:focus-visible` 在卡片外扩 `5px` 处呈现 `2px solid var(--focus)` 圆角焦点环（`border-radius: 27px`）。

## 截图与 URL 参数
- 默认（无参数，视口 `640×400`）即展示第 0 张完整 180° 缺口选中态 + 第 1 张标准圆角未选态。
- 支持 `?checked=0,1` / `?checked=1` / `?checked=none` 定格初始选中项；`?morph=0.5` 将第 0 张卡定格在形变中段；`?size=400x156` 覆写卡片宽高。
