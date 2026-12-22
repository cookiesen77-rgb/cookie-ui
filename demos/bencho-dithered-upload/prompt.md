# 有序抖动渐进显影上传卡（Dithered Upload）

暖石膏工作室画布正中的圆角图片上传卡片（技法借鉴自 Bencho Finds · Dithered upload，原设计 Aadi）：空闲拖放区内置光标磁吸 4×4 Bayer 点阵场，拖入或点击上传后卡片切换为四阶段自上而下扫描线有序抖动显影（超粗 1-bit 黑白 → 6px 1-bit → 4px 四阶灰度 → 3px 亮度耦合彩色 Bayer 抖动 → 2px 精细彩抖 → 2× Retina 原图清晰显影），配底部 3 行 2px 微像素散裂边缘进度条与逆向粗抖动关闭消散；内建纯程序化 Canvas 2D 工作室静物画（石灰华石台、赤陶双枝瓶与墨绿釉面石球），同时支持拖放或选取真实本地图片实时显影。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts，零外链图），严格还原以下精确构图、配色、程序化静物画几何、四阶段 Bayer 抖动算法与微像素进度条。

---

## 1. 字体与合规约束

- `<head>` 使用 `<link rel="preconnect">` 加载 Google Fonts：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见字体预热节点（`opacity: 0.001`）覆盖 `Inter 400 / 500 / 600` 与 `JetBrains Mono 400 / 500`，并在脚本末尾 `document.fonts.load` 后刷新界面。
- 字体栈严格限定：
  - `--dupl-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--dupl-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 所有类名用 `.dupl-*`，所有 CSS 变量用 `--dupl-*`；非等宽 `tabular-nums` 必须写 `/* tnum-checked: 上传速率与体积读数防横晃 */`。
- 双主题仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆盖 `data-theme`，并注册 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。
- 空闲态、完成态与 URL 定格态下 0 空转 `requestAnimationFrame`。

---

## 2. 双主题配色与同心圆角构图（封面视口 `640×400` @2× = `1280×800`）

### 浅色主题（默认）
- `--dupl-bg: #F1EFED`、`--dupl-bg-glow: #F7F5F3`
- `--dupl-card: #FFFFFF`、`--dupl-card-border: rgba(24, 22, 20, 0.065)`
- `--dupl-card-shadow: 0 2px 6px rgba(24, 22, 20, 0.04), 0 18px 42px -12px rgba(24, 22, 20, 0.11)`
- `--dupl-inner-bg: #F7F5F1`、`--dupl-dash: #CECBC5`、`--dupl-dash-active: #1A1A18`
- `--dupl-dot-idle: rgba(40, 37, 33, 0.16)`、`--dupl-dot-active: #171614`
- `--dupl-fg: #161614`、`--dupl-fg-muted: #726F68`、`--dupl-success: #466B4B`
- `--dupl-btn-bg: #F2F0EC`、`--dupl-btn-hover: #E6E3DD`
- `--dupl-bar-fill: #242320`、`--dupl-bar-track: rgba(40, 37, 33, 0.14)`
- `--dupl-dither-paper: #F5F2EB`（`[245, 242, 235]`）、`--dupl-dither-dark: #181715`（`[24, 23, 21]`）
- `--dupl-focus: #2563EB`

### 深色主题
- `--dupl-bg: #131312`、`--dupl-bg-glow: #191917`、`--dupl-card: #1C1C1A`、`--dupl-card-border: rgba(255, 255, 255, 0.09)`、`--dupl-inner-bg: #171715`、`--dupl-fg: #F3F1EC`、`--dupl-fg-muted: #9E9B94`、`--dupl-success: #7BC286`、`--dupl-btn-bg: #2A2926`、`--dupl-bar-fill: #EBE8E2`、`--dupl-bar-track: rgba(245, 242, 236, 0.16)`、`--dupl-dither-paper: #23221F`（`[35, 34, 31]`）、`--dupl-dither-dark: #ECE9E2`（`[236, 233, 226]`）、`--dupl-focus: #60A5FA`

### 卡片与双态结构
- **舞台 `.dupl-stage`**：`min-height: 100svh; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 18px 16px; background: radial-gradient(circle at 50% 44%, var(--dupl-bg-glow) 0%, var(--dupl-bg) 72%); overflow-x: clip;`
- **卡片 `.dupl-card`**：`width: min(444px, 100%); padding: 12px; border-radius: 24px; background: var(--dupl-card); border: 1px solid var(--dupl-card-border); box-shadow: var(--dupl-card-shadow);`（同心内框 `border-radius: 14px`，窄屏 `≤ 480px` 缩至 `padding: 10px; border-radius: 20px; height: 216px`）。
- **空闲/拖入态 `.dupl-dropzone`**（`height: 248px; border-radius: 14px; background: var(--dupl-inner-bg);`）：
  - 满铺 `<canvas class="dupl-dot-canvas">`（`PITCH = 7px`，常规 `1.5×1.5px` 微点，光标半径 `112px` 内以 `Math.pow(1 - dist/112, 1.25) * fieldStrength * 1.12 > (BAYER4[gy&3][gx&3] + 0.5)/16` 点亮 `2.5×2.5px` 锐利黑方点）。
  - 内缩 `8px` SVG 虚线框（`rx="11"`, `stroke-dasharray="6 6"`, `stroke-width="1.5"`）。
  - 居中 `44×44` 圆角 `12px` 白底图标盒（上传托盘箭头 SVG）、标题 `Drop an image to upload`（拖入变 `Drop to upload`，`500 15px/20px`）、副文案 `or browse · JPG, PNG or WEBP, up to 25 MB`（`400 12.5px/18px`）。
  - 卡片正下方放置可拖拽/单击示例文件芯片 `.dupl-sample-chip`（`atelier-vessel-02.jpg · drag or click`，带 `26×26px` 缩略画布），在 `uploading` / `done` 态自动 `hidden`！
- **上传中/完成态 `.dupl-active-view`**：
  - 顶部 `.dupl-media-wrap`：`width: 100%; height: 248px; border-radius: 14px; overflow: hidden;` 内嵌 `<canvas class="dupl-dither-canvas">`。
  - 底部 `.dupl-meta`：`padding: 14px 4px 4px;`
    - 第一行 `.dupl-meta-top`（`display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 24px;`）：左文件名 `atelier-vessel-02.jpg`（`font: 500 13.5px/18px var(--dupl-mono); letter-spacing: -0.02em;`）；右上传中显示速率 `${speed} MB/s · ${remSec} s left`（`400 12.5px/18px var(--dupl-font)`, `tabular-nums`），完成态换为 `26×26px` 圆角 `7px` `×` 关闭钮。
    - 第二行 `.dupl-meta-sub`（`margin-top: 3px; min-height: 18px; display: flex; align-items: center; gap: 6px; font: 400 12.5px/18px var(--dupl-font);`）：上传中 `${sentMB} of 8.4 MB`；完成态鼠尾草绿 `13×13` 对勾 SVG + `Uploaded · 8.4 MB · 4032 × 2520`。
    - 第三行微像素进度条 `<canvas class="dupl-bar-canvas">`：`margin-top: 12px; width: 100%; height: 8px; display: block;`。

---

## 3. 程序化工作室静物画（离屏 Retina `840×496`，下采样 `420×248`）

离屏画布 `HI_W = 840, HI_H = 496` 一次性绘制（下采样至 `LOGICAL_W = 420, LOGICAL_H = 248` 取 `sourcePixels`）：
1. **墙面与桌面**：地平线 `horizonY = Math.round(H * 0.69)`（`342`）；墙面线性渐变 `(0,0)→(W,horizonY)` `#E7DACB → #D3C0AC (0.54) → #B49B85` + 右上角径向暖红晕 `(0.92W, 0.08H)` `rgba(164,112,86,0.34)→0`；桌面渐变 `#D7C7B7 → #C4B09C (0.55) → #AA927C` + 柔和地平过渡带。
2. **左侧石灰华立方石台**：正面 `x ∈ [0.225W, 0.485W]`（`189..407`）、`y ∈ [0.448H, 0.838H]`（`222..416`），透视右侧宽 `dxSide = 28`、顶面偏移 `dyTop = -16`；向右投出柔和斜影，顶面 `#F7F4EE→#E5DFD5`，右侧面 `#CCC3B6→#B3A89A`，正面 `#F4F0E8 → #EAE4DA (0.65) → #DDD6CA`，顶沿 `2px` 柔和白高光与底沿接触阴影。
3. **赤陶双枝瓶**：中心 `vcx = Math.round((px0+px1)*0.5 + 8)`（`306`）、瓶口 `rimY = Math.round(H * 0.145)`（`72`）、瓶底 `baseY = py0 - 4`（`218`），颈宽 `neckHW = 19`、口宽 `lipHW = 24`、腹宽 `bellyHW = 62`、足宽 `footHW = 35`、`neckY = rimY + 22`；瓶口伸出左右两根深褐弧形干枝（左支主干 `3.2px` + 分杈 `2.0px`，右支 `3.0px`）；瓶身横向曲面圆柱渐变 `#C56E49(0) → #DF8961(0.24) → #C46842(0.50) → #7A3820(0.78) → #642C18(0.93) → #854229(1)` + 左肩柔高光 + 瓶口深褐椭圆 `#431D10`（描边 `#D9845E`）。
4. **右侧深墨绿釉面石球**：圆心 `scx = Math.round(W * 0.652)`（`548`）、`scy = Math.round(H * 0.692)`（`343`）、半径 `sr = Math.round(H * 0.114)`（`57`）；底部右向长柔影与锐利接触暗影，球面径向渐变从左上方 `(scx - 0.34sr, scy - 0.36sr)` `#72837B → #465750(0.24) → #222E29(0.58) → #131A17(0.88) → #1D2521` + 底部暖桌面反光。

---

## 4. 四阶段有序 Bayer 扫描线算法与微像素进度条

- 标准 4×4 Bayer 矩阵：`[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]`，阈值 `bayer = (BAYER4[gy & 3][gx & 3] + 0.5) / 16`。
- **四趟扫描线分段（`progress = p ∈ [0, 1]`）**：
  - `p < 0.25`：`scanRatio = p / 0.25`，上方 `b6`（`6px` 1-bit 黑白），下方 `b10`（`10px` 1-bit 黑白），扫描线白透 `0.38`。
  - `p < 0.50`：`scanRatio = (p - 0.25) / 0.25`，上方 `g4`（`4px` 四阶灰度），下方 `b6`，扫描线白透 `0.48`。
  - `p < 0.78`：`scanRatio = (p - 0.50) / 0.28`，上方 `c3`（`3px` 亮度耦合彩色 Bayer），下方 `g4`（`4px` 四阶灰度），扫描线白透 `0.58`。
  - `p < 1.00`：`scanRatio = (p - 0.78) / 0.22`，上方直接裁切绘制 2× 高清原图 `hiSourceCanvas`，下方 `c2`（`2px` 精细彩抖），扫描线白透 `0.78`。
  - 扫描线位置绘制 `1.25px` 白色横线 `rgba(255, 255, 255, scanAlpha)`。
- **各模式逐格采样计算**（网格纵坐标均与 `0` 对齐，采每格中心像素 `(x + (cell>>1), y + (cell>>1))`）：
  - `b10 / b6`：`lum = (0.299r + 0.587g + 0.114b)/255`，`normLum = clamp((lum - 0.16)/0.72, 0, 1)`，浅色 `normLum < bayer` 填 `dark` 否则 `paper`（深色反转）。
  - `g4`：`boosted = clamp((lum - 0.14)/0.70, 0, 1)`，`q = clamp(Math.floor(boosted * 3 + bayer) / 3, 0, 1)`，浅色 `t = q`（深色 `1 - q`），在 `dark` 与 `paper` 间线性插值。
  - `c3 / c2`（**亮度耦合保色相 Bayer 抖动**）：`levels = mode === 'c3' ? 6 : 9`，`step = 255 / (levels - 1)`，`lum = 0.299r + 0.587g + 0.114b`，`qLum = clamp(Math.round((lum + (bayer - 0.5) * step * 1.15) / step) * step, 0, 255)`，`delta = qLum - lum`，输出 `clamp(round(r+delta), 0, 255)` 同理于 `g, b`。
- **3 行微像素散裂进度条**：`CELL = 2`, `STEP = 2.5`, `rows = 3`（`py = gy * 2.5 + 0.5`），每列归一化位置 `u = (gx + 0.5) / cols`：`u <= p - 0.055` 实点亮；`u <= p + 0.042` 按 `band = 1 - (u - (p - 0.055)) / 0.097 > bayer` 点亮形成右侧有机碎边；其余绘制 `trackCol`。
- **读数公式**：`sentMB = (8.4 * p).toFixed(1)`、`speed = (2.55 + Math.sin(p * Math.PI * 1.2) * 0.28).toFixed(1)`、`remSec = Math.max(1, Math.ceil(((1 - p) * 8.4) / 2.6))`。在 `p = 0.63` 时输出 `2.7 MB/s · 2 s left` 与 `5.3 of 8.4 MB`。

---

## 5. 交互与 URL 确定性参数

- 支持悬停拖放区激发光标磁吸点阵、抓取下方示例文件芯片拖入或单击启动 `4.8s` 上传显影、点击 `browse` 选本地真实图片上传、完成后点 `×`（或按 `Esc`）播放 `440ms` 逆向粗抖动消散回空闲态；`prefers-reduced-motion: reduce` 直接瞬切状态。
- URL 参数：`?theme=light|dark`、`?state=idle|drag|uploading|done`、`?progress=0..1`、`?dx=0..1&dy=0..1`。
- **主封面参数**：`?state=uploading&progress=0.63&theme=light`，视口 **`640×400`**（2× 输出 `1280×800`）。
