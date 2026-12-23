# 织布徒步折叠地图（Caldera Bay Woven Fabric Map）

织布质感互动徒步地图微交互（技法参考 Bencho Finds · *Fabric map*，原设计 Adi，全部地理轮廓、途经点与文案 100% 原创自写）：以虚构半岛 **Caldera Bay（`Walking map · 1 : 120 000`）** 为舞台，完整呈现三段触感交互——折叠态正方形口袋折页、点击经 3D 手风琴双叶折页（含 `Good to know` / `Sun` 日出日落时间表 / `Key` 图例 / `The walk` 说明）平滑舒展为完整织布大地图、展开态支持抓住任意布角向内卷起掀起（Canvas 2D 连续解析曲面卷折 + 丝绸波浪折痕高光 + 背面投影，松手经固定步长弹簧摊平回位），以及点击 5 处虚线徒步途经点弹出水滴图钉、相机平滑缩放并浮出圆角地标说明卡。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下结构、双主题配色、确定性地形与卷角方程、及 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500`，初始化调用 `document.fonts.load`。
- 字体栈严格限定：`--fmap-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--fmap-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 所有类名使用 `.fmap-*`，CSS 变量使用 `--fmap-*`（严禁 `--ink*`、`--toast*`）；所有非等宽 `tabular-nums` 规则内均写 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名 Bencho Finds「Fabric map」（Adi，`https://bencho.dev/finds/adi-fabric-map`）与 Caldera Bay 原创 MIT 声明。
- 严格 `0` 空转 `rAF`（静止、弹簧收敛与 URL 定格态立即停止 `rAF`）。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件以在未固定 `?theme=` 时重绘 Canvas 与同步主题。

- **浅色主题（默认，天然亚麻图纸风）**：
  - `--fmap-stage: #EAE6DF`、`--fmap-cloth: #F7F4EE`、`--fmap-cloth-cuff: #ECE7DD`、`--fmap-cloth-back: #DDD7CA`
  - `--fmap-dots: #2A2B30`、`--fmap-route: #18181B`、`--fmap-fg: #18181B`、`--fmap-muted: #5F6069`
  - `--fmap-pill-bg: #FFFFFF`、`--fmap-pill-hover: #F3EFE7`、`--fmap-pill-border: rgba(24, 24, 27, 0.14)`
  - `--fmap-card: #FFFFFF`、`--fmap-card-border: rgba(24, 24, 27, 0.11)`、`--fmap-pin-fill: #18181B`、`--fmap-pin-dot: #F7F4EE`、`--fmap-focus: #2563EB`
- **深色主题（主封面使用 `?theme=dark`，暗哑织布风）**：
  - `--fmap-stage: #111113`、`--fmap-cloth: #222225`、`--fmap-cloth-cuff: #1C1C1F`、`--fmap-cloth-back: #18181B`
  - `--fmap-dots: #D8D8DF`、`--fmap-route: #F4F4F7`、`--fmap-fg: #F2F2F5`、`--fmap-muted: #93939E`
  - `--fmap-pill-bg: #2A2A2E`、`--fmap-pill-hover: #34343A`、`--fmap-pill-border: rgba(255, 255, 255, 0.11)`
  - `--fmap-card: #28282C`、`--fmap-card-border: rgba(255, 255, 255, 0.10)`、`--fmap-pin-fill: #F5F5F7`、`--fmap-pin-dot: #1C1C20`、`--fmap-focus: #7AA2FF`

---

## 3. 精确构图、地形函数与缎面卷角几何（基准 `1280×800`）

- **舞台 `body`**：`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 20px 16px; background: var(--fmap-stage); overflow-x: hidden;`
- **容器 `.fmap-shell`**：`width: min(680px, calc(100vw - 32px)); display: flex; flex-direction: column; align-items: center;`
- **顶栏 `.fmap-topbar`**（`min-height: 36px; margin-bottom: 14px; width: 100%; display: flex; align-items: center; justify-content: space-between;`）：
  - 左弱化提示：`Drag any corner to peel fabric · Click a waypoint to inspect`（`12px`, `--fmap-muted`）
  - 右 `Fold` 胶囊按钮（`height: 34px; padding: 0 14px; border-radius: 999px; font-size: 13px; font-weight: 500;`），内嵌 `14×14` 双向收拢箭头 SVG + `Fold`。
- **画布视区 `.fmap-stage-area`**：`width: 100%; aspect-ratio: 3 / 2;`（桌面逻辑尺寸 `MAP_W = 680`, `MAP_H = 454`，Canvas 内部 2× 分辨率 `1360×908`，圆角 `14px`）。

### 离屏 2× 织布地形图绘制（确定性坐标）
1. **织布底纹**：填充 `--fmap-cloth`（深 `#222225` / 浅 `#F7F4EE`），每隔 `2px` 绘 `1px` 水平纬线（深 `rgba(255,255,255,0.030)` / 浅 `rgba(24,24,27,0.034)`）及每隔 `4px` 绘微弱竖向经线（`globalAlpha = 0.08`）。
2. **半岛陆地与高程采样 `sampleLand(nx, ny)`**（`nx, ny ∈ [0, 1]`，步长 `3px` 网格配 `4×4` Bayer 有序抖动矩阵）：
   - 主半岛：`westShore = 0.272 + 0.095*max(0,(0.48-ny)/0.20) - 0.012*sin(ny*22)`、`eastShore = 0.675 + 0.072*max(0,(ny-0.56)/0.44) + 0.018*sin(ny*19+1.1)`、`coveDip = 0.088*exp(-((nx-0.49)/0.095)^2)`、`northShore = 0.278 + 0.115*((nx-0.36)/0.32) + coveDip + 0.010*cos(nx*31)`；区域 `ny > northShore && nx > westShore && nx < eastShore`。
   - 北岸岬角：`nhSouth = 0.215 - 0.065*max(0,(0.22-nx)/0.22)^1.4 + 0.010*sin(nx*29)`、`nhEast = 0.422 - 0.055*(ny/0.24)`。
   - **Beacon Isle**（中心 `0.558, 0.212`，半轴 `0.019, 0.022`）；**东栈桥岛**（中心 `0.728, 0.285`，旋转 `-0.35rad`，半轴 `0.028, 0.068`）；扣除内陆圆湖 **Salt Lagoon**（中心 `0.330, 0.832`，半轴 `0.017, 0.036`）。
   - 山脊高程 `elev` 由 5 个高斯峰叠合：`(0.482, 0.675)`、`0.505, 0.790`、`(0.455, 0.445)`、`(0.585, 0.445)` 及北岸山体；`elev > 0.14 && elev*0.94 > bayer` 时绘 `r=0.82..1.05` 圆点，陆海边界格绘 `2.3×2.3px` 锯齿像素海岸线。
3. **跨海桥与虚线徒步环线**：
   - 北桥竖线 `(0.382*W, 0.195*H) → (0.382*W, 0.305*H)`；东栈桥 `(0.642*W, 0.436*H) → (0.735*W, 0.328*H) → (W, 0.258*H)`。
   - 5 个途经点（`r=3.4px` 实心圆点 + 带织布描边光环的 `12px / 500` 标签）以 `setLineDash([5.5, 4.2])` 二次贝塞尔平滑相连：
     - `harbor-pier` **Harbor Pier** `(0.642, 0.436)` 右标签；默认水滴图钉落在此处（`24×32px` 白底黑心水滴 SVG）
     - `basalt-peaks` **Basalt Peaks** `(0.484, 0.654)` 左标签
     - `cedar-ridge` **Cedar Ridge** `(0.366, 0.562)` 右标签
     - `foggy-cove` **Foggy Cove** `(0.278, 0.618)` 左标签
     - `northlight-bridge` **Northlight Bridge** `(0.382, 0.278)` 右标签
   - 另绘两处空心圆地标：**Beacon Isle** `(0.562, 0.214)`、**Salt Lagoon** `(0.336, 0.832)`。
4. **左下角图题与比例尺**：`Caldera Bay`（`19px / 600` 于 `x=28, y=378`）、`Walking map · 1 : 120 000`（`12px` 于 `y=397`）、`0 — 2 km` 比例标尺（`x=28..84, y=416`，`11px JetBrains Mono`）；右上角指北针 `N`（`x=644, y=36`）。

### 右下角连续缎面卷折几何（`peelCorner = 'br'`, `peelPos = 0.66`）
- 卷角法线 `nx = -0.81, ny = -0.586`（切线 `tx = -ny, ty = nx`），波浪折线阈值 `foldThresholdAt(t, amount) = amount * 206 + amount * (9.0*sin(t/48 + 0.55) + 4.2*cos(t/26 - 0.35))`，圆柱卷曲半径 `R = 20 + 9*sin(min(1, amount*1.25)*PI/2)`。
- 二分求解折脊线（`d = s - foldThresholdAt == 0`）与底边/右边交点 `hitH / hitV`，沿折脊采样 96 点、沿翻折边采样 48×2 点：
  1. 裁切绘制未翻折的平铺地图，并在折脊内侧叠加暗色环境遮蔽线性渐变。
  2. 为翻折布角绘制柔和投影（深色 `rgba(0,0,0,0.72), blur 28`），再填充翻折丝缎背面（沿 `midRidge → tipPt` 多段线性渐变 `#3C3D44 → #2B2C31 → #161619 → #2F3037 → #18181C → #25262C` + 3 组径向丝绸高光波纹 + 斜向微细织纹 + 折脊 `1.3px` 亮白高光线）。

---

## 4. 三态交互与 URL 确定性参数

- **折叠态（`folded`）**：居中 `236×236px` 口袋折页（顶部 `42px` 深折盖、居中微型点阵半岛、左下 `Caldera Bay` 与 `Walking map · 1 : 120 000`、下方 `Click the map to unfold it`），点击经 3D 双页小册子展开为平铺地图。
- **拖拽掀角 & 地标浮卡**：抓住任意四角拖拽实时卷起布角，松手以阻尼弹簧（`k = 190, c = 22, dt = 1/240`）摊平并停 `rAF`；点击任意途经点移动图钉、相机平滑放大 `1.24×` 并弹出圆角说明卡（宽 `276px`），按 `Esc` 或点空白复位；`prefers-reduced-motion` 下瞬时切换。
- **URL 参数**：
  - `?state=folded|unfolding|flat|peel|pin`（默认 `flat`）
  - `?peel=0..0.95`（默认 `0.66`）、`?corner=br|bl|tr|tl`（默认 `br`）
  - `?pin=harbor-pier|basalt-peaks|cedar-ridge|foggy-cove|northlight-bridge`
  - `?theme=light|dark`、`?static=1`
- **主封面参数**：`?state=peel&peel=0.66&theme=dark`，视口 **`1280×800`**（DPR 1）。
