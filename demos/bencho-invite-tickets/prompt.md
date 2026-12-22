# 3D 视差全息与烟熏磨砂玻璃邀请票（3D Parallax Invite Tickets）

借鉴 Bencho Finds「Invite tickets」（`https://bencho.dev/finds/wabi-invite-tickets`）的双卡 3D 视差错位与光学磨砂透色技法：居中展示一张原创品牌 **Talo** 的移动风格邀请模态卡，卡内舞台悬浮两枚圆角方形邀请票——后排为带上下半圆缺口、虚线撕痕、扭索安全纹与原创四瓣棱镜徽标的全息虹彩票，前排为带拉丝金属锥形光泽与定向高光描边的烟熏磨砂玻璃票；倾斜或拖拽时两票在 3D 纵深中反向平移与倾转，令磨砂玻璃滑过全息虹彩表面并呈现实时模糊折射透色，下方配余量数字滚轮与双胶囊动作按钮。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部构图、色表、SVG 缺口与纹样、双票 3D 视差公式、光学折射对齐及 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 加载 Google Fonts `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 在 `<body>` 放置隐藏 `1px` 预载容器，包含 `400`、`500`、`600` 三档字重文字确保全部 `loaded`。
- 字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（禁止声明未加载字体）。
- CSS 变量使用 `--stage-bg` / `--card-*` / `--grab-bg` / `--fg-*` / `--row-*` / `--btn-*` / `--glass-*` / `--foil-*` / `--focus-ring`，严禁空声明。
- `.count-roller` 开启 `font-variant-numeric: tabular-nums` 时附 `/* tnum-checked: Inter 纯数字无冒号逗号 */`。

---

## 2. 视口、邀请卡结构与精确尺寸

- 封面视口：`960×600`（DPR 1.333 → 输出 `1280×800`）。
- `.stage` 全屏居中：`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 20px 16px; background: var(--stage-bg);`
- **邀请模态卡 `.invite-card`**：
  - `width: min(356px, calc(100vw - 32px)); border-radius: 30px; background: var(--card-bg); border: 1px solid var(--card-border); box-shadow: var(--card-shadow); padding: 12px 18px 20px; display: flex; flex-direction: column; align-items: center;`
  - 顶部抓手条 `.grab-bar`：`36px × 4px; border-radius: 999px; background: var(--grab-bg); margin-bottom: 14px;`
  - 居中标题 `.modal-title`：`Invite to Talo`（`16px / 600 / lh 1.25 / ls -0.015em`，`var(--fg-primary)`）。
  - **3D 双票舞台 `.ticket-stage`**：`position: relative; width: 100%; height: 246px; display: flex; align-items: center; justify-content: center; touch-action: none; cursor: grab;`（聚焦 `tabindex="0"` 支持键盘方向键倾斜），背后居中一枚 `210×180` 柔和径向紫蓝底晕 `.ticket-backglow`。
  - **说明文案 `.modal-copy`**：
    - `Talo is best with people you know. Share a pass and start private rooms together.`
    - `margin: 2px 0 18px; max-width: 286px; text-align: center; font-size: 13px; line-height: 1.48; color: var(--fg-muted); text-wrap: balance;`
  - **邀请余量行 `.counter-row`**（`<button>`）：
    - `width: 100%; height: 48px; border-radius: 14px; background: var(--row-bg); border: 1px solid var(--row-border); padding: 0 16px; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;`
    - 左文案 `Invites left`（`14px / 400`，`var(--fg-muted)`）；右数字 `.count-roller`（`14px / 500`，`var(--fg-primary)`，`tabular-nums`，默认 `10`，增减时做 `200ms` 纵向滑替滚轮；余量 `< 10` 时点击可一键补满回 `10`）。
  - **双胶囊按钮行 `.btn-row`**：
    - `width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 10px;`
    - 两枚按钮均高 `50px; border-radius: 999px; font-size: 14.5px; font-weight: 500; letter-spacing: -0.01em;`，按下 `:active` 缩至 `scale(0.97)`：
      - 左钮 `.btn-copy`：`Copy invite`（次级实底 `var(--btn-sec-bg)` + `1px solid var(--btn-sec-border)`），点击复制链接并切换为带 `14×14` 描边对勾的 `Copied`（1.6s 复原）同时给全息票施加高光闪动与弹簧脉冲。
      - 右钮 `.btn-share`：`Share`（高对比主按钮 `var(--btn-pri-bg)` / `var(--btn-pri-fg)`），点击使余量 `-1` 滚轮跳动、切为 `Pass shared`（1.4s）并激发双票 3D 倾斜脉冲；归零后切换为 `Refill 10`。

---

## 3. 双票视觉与光学折射细节

### 后排票 1：全息虹彩缺口票 `.ticket-foil`（`138×138`，圆角 `28px`）
- **几何半圆缺口裁切**：通过内联 SVG `<clipPath id="foil-ticket-clip" clipPathUnits="userSpaceOnUse">` 在顶边与底边 `x = 94`（约 68% 处）各裁出半径 `8.5px` 的真实半圆票口：
  `M 28 0 L 85.5 0 A 8.5 8.5 0 0 0 102.5 0 L 110 0 A 28 28 0 0 1 138 28 L 138 110 A 28 28 0 0 1 110 138 L 102.5 138 A 8.5 8.5 0 0 0 85.5 138 L 28 138 A 28 28 0 0 1 0 110 L 0 28 A 28 28 0 0 1 28 0 Z`
- **多层虹彩材质**：
  1. 基底线性渐变（角度随倾角动态变化 `foilAngle = 136 + tx*34 - ty*22`）：`#8CE0FF 0% → #5E9BFF 24% → #4869E8 50% → #4B41D6 74% → #9C54EA 94% → #CE7CFF 100%`。
  2. 珠光高光层 `.foil-pearlescent`：`radial-gradient` 中心跟随 `(clamp(46 + tx*42, 6, 94)%, clamp(42 + ty*42, 6, 94)%)`，`mix-blend-mode: screen; opacity: 0.68`，从亮天青 `rgba(194,246,255,0.88)` 经淡紫粉过渡至透明。
  3. 矢量安全纹与原创徽标（`138×138` 内联 SVG）：
     - 6 组细椭圆交织扭索安全纹（`stroke="rgba(255,255,255,0.125)" stroke-width="0.9"`）；
     - 沿 `x = 94`（`y: 14..124`）绘制双色虚线撕痕（`stroke-dasharray="0.5 5.5"`）；
     - 主区居中 `(50, 69)` 绘原创半透明浮雕**四瓣菱形棱镜徽标**（4 枚对称菱瓣 + 旋转 45° 中心小方钻，配柔和暗影）；
     - 沿缺口外轮廓描一条渐变高光内边（`stroke-width="2.4"`）。

### 前排票 2：烟熏磨砂玻璃票 `.ticket-glass`（`144×144`，圆角 `30px`，`z-index: 2`）
- **连续无接缝光学磨砂折射**（避免部分浏览器分数 DPR + 3D 变换下 `backdrop-filter` 瓦片裁切）：
  - 在 `.ticket-glass`（`overflow: hidden`）内部按底层全息票相对当前玻璃票的精确局部坐标与旋转角，同步渲染一枚 `filter: blur(17px) saturate(1.62); opacity: 0.88` 的全息折射层 `.glass-refraction-foil`，其上方再依次叠：
    1. 烟熏半透明着色层 `var(--glass-bg)`；
    2. 随倾角旋转的拉丝金属锥形光泽 `.glass-conic-sheen`（`conic-gradient(from calc(208deg + var(--sheen-rot)))`）；
    3. 左下重叠区蓝紫折射光晕 `.glass-chroma-glint`（透明度随两票中心距动态增强）；
    4. `::before` 遮罩定向高光描边（`padding: 1.3px`，渐变角 `138 - tx*52 + ty*38`）；
    5. 居中 `42×32` 原创圆角票券轮廓 SVG（左右半圆内凹、`stroke-width="2.3"`、右侧 `x = 27.5` 三枚垂直圆点，`color: var(--glass-icon)`）。

---

## 4. 深浅双主题色表

支持 `prefers-color-scheme: dark` 以及 `?theme=light|dark` / `?scheme=light|dark`。

### 深色主题（主封面主题）
- `--stage-bg: #0A0A0B`、`--card-bg: #131314`、`--card-border: rgba(255, 255, 255, 0.08)`、`--card-shadow: 0 28px 70px rgba(0, 0, 0, 0.68), 0 4px 16px rgba(0, 0, 0, 0.42)`
- `--grab-bg: rgba(255, 255, 255, 0.14)`、`--fg-primary: #F5F5F7`、`--fg-muted: #8B8B92`
- `--row-bg: #1B1B1D`、`--row-border: rgba(255, 255, 255, 0.055)`
- `--btn-sec-bg: #252528`、`--btn-sec-hover: #2E2E32`、`--btn-sec-fg: #F4F4F6`、`--btn-sec-border: rgba(255, 255, 255, 0.06)`
- `--btn-pri-bg: #F5F5F7`、`--btn-pri-hover: #FFFFFF`、`--btn-pri-fg: #111113`
- `--glass-bg: rgba(46, 46, 52, 0.54)`、`--glass-rim: rgba(255, 255, 255, 0.24)`、`--glass-icon: #F5F5F7`、`--stage-glow: rgba(88, 108, 238, 0.20)`、`--focus-ring: #7DA6FF`

### 浅色主题
- `--stage-bg: #ECEEF3`、`--card-bg: #FFFFFF`、`--card-border: rgba(17, 17, 20, 0.08)`、`--card-shadow: 0 24px 60px -12px rgba(20, 24, 38, 0.14), 0 4px 14px rgba(20, 24, 38, 0.06)`
- `--grab-bg: rgba(17, 17, 20, 0.12)`、`--fg-primary: #141416`、`--fg-muted: #6E6E78`
- `--row-bg: #F3F4F7`、`--row-border: rgba(17, 17, 20, 0.06)`
- `--btn-sec-bg: #ECEEF2`、`--btn-sec-hover: #E2E5EC`、`--btn-sec-fg: #141416`、`--btn-sec-border: rgba(17, 17, 20, 0.06)`
- `--btn-pri-bg: #141416`、`--btn-pri-hover: #242428`、`--btn-pri-fg: #FFFFFF`
- `--glass-bg: rgba(242, 244, 250, 0.46)`、`--glass-rim: rgba(255, 255, 255, 0.78)`、`--glass-icon: #18181D`、`--stage-glow: rgba(94, 118, 242, 0.10)`、`--focus-ring: #3B68EB`

---

## 5. 3D 视差物理弹簧与 URL 定格参数

由二维弹簧（`k = 180, c = 20`）驱动倾角 `(tx, ty) ∈ [-1.25, 1.25]`（悬停跟踪、拖拽 `1.25 * tanh(d / 110)` 橡皮筋阻尼、空闲时缓慢利萨如呼吸摆动 `0.42*sin(0.85t), 0.28*sin(1.35t + 0.6)`，`prefers-reduced-motion: reduce` 静停于优雅叠放态）：
- **全息票变换**：`perspective(860px) translate3d(-34 + tx*22, 24 + ty*14, -10px) rotateZ(-8 - tx*6.5) rotateY(tx*22) rotateX(-ty*18)`
- **磨砂玻璃票变换**：`perspective(860px) translate3d(38 - tx*28, -18 - ty*18, 28px) rotateZ(7 + tx*7.5) rotateY(tx*26) rotateX(-ty*20)`
- **玻璃内折射全息层局部对齐**：计算相对偏移 `(fx - gx, fy - gy)` 逆旋 `-gRotZ` 并除以透视缩放比 `860/(860-28)`，同步施加相对角 `fRotZ - gRotZ` 与相对缩放 `((860/870)/(860/832)) * 1.02`，确保无论双票如何错动，玻璃背后的虹彩模糊位置都分毫不差。
- **URL 参数**：
  - **`?tiltX=-0.18&tiltY=-0.16&theme=dark`（主封面截图参数）**：深色模态卡居中，双票定格于黄金交叠视差角——左侧完整显露全息虹彩四瓣棱镜徽标、底缘半圆缺口与虚线撕痕，右侧烟熏磨砂玻璃票覆盖虹彩票右上约 30% 区域并透出绚丽蓝紫模糊折射；余量 `10`，底排 `Copy invite` + `Share` 按钮清晰锐利。
  - 另支持 `?tiltX=<数>&tiltY=<数>`、`?count=<0..10>`、`?copied=1`、`?theme=light|dark`。
