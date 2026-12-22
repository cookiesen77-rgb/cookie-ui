# 影厅选座与 3D 第一人称视角预览（Theater Seat Preview）

将 2D 影院交互选座图与原生 WebGL2 3D 第一人称观影视角无缝打通的票务组件（技法借鉴自 Bencho Finds · Theater seat preview，原设计 Charles Postiaux）：2D 选座态支持点击空座自动吸附连坐、按住蓝色已选座拖拽跨排移动（实时弹出排座浮标）与 `1–6` 张票数步进；点击左下角 `Preview` 后，相机由影厅顶视全景俯冲入座（俯冲途中可见所选钴蓝座椅），平滑进入当前排座的真实 3D 人眼视角——两侧 22 跨暖白垂直 LED 声学格栅墙、顶棚嵌入式暖光射灯、宽幅原创科幻片头银幕（`MERIDIAN : ECLIPSE`）、阶梯圆拱绒布前排座椅与底部 3 排渐隐悬浮迷你选座条（含随水平偏航同步旋转的蓝白视锥扇形）一应俱全，支持在 3D 影厅内拖拽环视及点选任意座位平滑换座。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部构图、精确尺寸、色表、WebGL2 3D 影厅几何与相机校准参数、程序化银幕画布与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `400 / 500 / 600 / 700` 四个字重，确保 `document.fonts` 全部 `loaded`。
- 字体栈严格限定：`--tsp-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有自定义类名使用 `.tsp-*`，所有 CSS 变量使用 `--tsp-*`；零外链图与零版权影视素材。
- 所有非等宽 `font-variant-numeric: tabular-nums` 声明必须附注 `/* tnum-checked: tabular figures align seat numbers and prices */`。
- 仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（加 `matchMedia change` 监听）；3D 影厅暗场与 `.tsp-hud.is-preview` 控件锁定深色影院高对比配色（注释 `/* theme: fixed */`），2D 选座态完整支持浅/深双主题。
- 相机俯冲、换座与环视弹簧收敛后立即停止 `requestAnimationFrame`。

---

## 2. 配色与双主题

### 深色主题（及 3D 影厅态 `.tsp-hud.is-preview`）
- `--tsp-bg: #0E0E0E`、`--tsp-fg: #FFFFFF`、`--tsp-fg-muted: #84848B`（3D 态 `#9A9AA4`）、`--tsp-fg-subtle: #5C5C64`
- 座椅：`--tsp-seat-free-border: rgba(255,255,255,0.24)`（3D 迷你条 `0.34`）、`--tsp-seat-free-bg: rgba(255,255,255,0.02)`（3D 迷你条 `rgba(16,16,20,0.42)`）、`--tsp-seat-taken-bg: rgba(255,255,255,0.09)`（3D 迷你条 `0.16`）、`--tsp-seat-yours: #4084E8`、`--tsp-seat-yours-glow: rgba(64,132,232,0.36)`
- 控件：`--tsp-pill-bg: rgba(30,30,33,0.84)`（3D 态 `rgba(24,24,28,0.78)`）、`--tsp-pill-border: rgba(255,255,255,0.14)`（3D 态 `0.16`）、`--tsp-cta-bg: #F0F0F2`（3D 态 `#F2F2F5`）、`--tsp-cta-fg: #0D0D10`、`--tsp-hairline: rgba(255,255,255,0.10)`（3D 态 `0.13`）、`--tsp-focus: #60A5FA`

### 浅色主题（2D 选座态）
- `--tsp-bg: #F4F4F7`、`--tsp-fg: #111115`、`--tsp-fg-muted: #5F606A`、`--tsp-fg-subtle: #787A86`
- 座椅：`--tsp-seat-free-border: rgba(17,17,21,0.24)`、`--tsp-seat-free-bg: #FFFFFF`、`--tsp-seat-taken-bg: rgba(17,17,21,0.10)`、`--tsp-seat-yours: #2563EB`
- 控件：`--tsp-pill-bg: #FFFFFF`、`--tsp-pill-border: rgba(17,17,21,0.14)`、`--tsp-cta-bg: #141418`、`--tsp-cta-fg: #FFFFFF`、`--tsp-hairline: rgba(17,17,21,0.10)`、`--tsp-focus: #2563EB`

---

## 3. 剧场数据、原创文案与 HUD 布局（基准封面视口 `640×400`，输出 `1280×800`）

- **原创文案**：片名 `Meridian: Eclipse`、场次 `Sat 14 Nov · 20:45 · Hall 4`、单价 `€12.00`、默认 2 张票 `2 tickets`、默认选中 **Row `E`，Seats `5–6`**、左钮 `Preview`（3D 立方体图标）↔ `Seats`（2×2 网格图标）、右主按钮 `Book seats · €24.00`（点击切 `#1D8F5A` 绿底 `Booked · Row E 5–6`，2.2s 后或改选恢复）。
- **固定已售座位集合**（8 排 `A`–`H` × 12 座 `1`–`12`，左 `1–6` / 中过道 / 右 `7–12`）：
  - `A`: `[1,2,11]`、`B`: `[5,6]`、`C`: `[3,4,8,9]`、`D`: `[1,7,8,9]`、`E`: `[2,3,4,11,12]`、`F`: `[1,2,10,11,12]`、`G`: `[3,4,5,6,7,8]`、`H`: `[1,2,3,9,10,11,12]`。
- **舞台与层级**：
  - `.tsp-stage`：`position: relative; width: 100%; height: 100svh; min-height: 360px; overflow: hidden;`
  - 底层 `.tsp-gl-canvas`（`z-index: 1`）：满幅 3D 影厅画布，3D 态 `cursor: grab / grabbing`。
  - 中层 `.tsp-vignette`（`z-index: 2`）：3D 态上下柔和黑渐隐遮罩 `linear-gradient(180deg, rgba(6,6,8,0.56) 0%, transparent 18%, transparent 68%, rgba(6,6,8,0.42) 100%)`。
  - 前景 `.tsp-hud`（`z-index: 3`，2D 态 `width: min(560px, 100%)`，3D 态 `.is-preview` 展宽为 `width: 100%; max-width: 980px;`；`padding: 12px 18px; display: flex; flex-direction: column; justify-content: space-between;`；桌面 `≥760×580` 内边距增至 `22px 28px`，窄屏 `≤430px` 紧凑收缩确保 `390×844` 零溢出）：
    1. **顶栏 `.tsp-header`**：左片名（`15.5px/20px` 600）+ 场次（`11px/15px` muted）；右步进胶囊（`height: 32px; padding: 3px; border-radius: 999px; backdrop-filter: blur(12px);`，含 `24×24px` 圆角 `- / +` 钮与居中 `2 tickets`）。
    2. **2D 中央选座区 `.tsp-center-zone` 与 `.tsp-map-wrap`**：`.tsp-center-zone` 必须设 `flex: 1; min-height: 0; overflow: hidden; display: flex; align-items: center; justify-content: center;`，确保 3D 态隐藏 2D 选座图时绝不把下方 `.tsp-bottom-stack` 挤出 `400px` 视口（`is-hidden` 时可同时脱离文档流 `position: absolute; pointer-events: none;`）。`.tsp-map-wrap` 内含顶部弧形 `SCREEN` SVG + 8×12 座椅网格（每座为 `19×15px` `radius: 4.5px` 椅背 + 下方 `13×2px` 坐垫条，蓝座居中白字座号；拖拽蓝座时正上方浮现圆角高对比胶囊 `Row E · 5–6`）+ `Free / Taken / Yours` 图例。
    3. **3D 态底部堆叠 `.tsp-bottom-stack`**（`width: min(460px, 100%); margin: 0 auto; gap: 4px; flex-shrink: 0;`——完整锚定在 `400px` 视口底缘内，`Row E · Seats 5–6`、`2 × €12.00`、`Seats` 与 `Book seats · €24.00` 必须全部可见无裁切！）：
       - **3 排悬浮迷你选座条 `.tsp-minimap`**：仅 `flyP > 0.65` 显现，垂直展示 `selRow - 1 / selRow / selRow + 1` 三排紧凑座椅（每座 `18×17px`，左右标当前排号 `E`），上下邻排施加 `filter: blur(1.35px); opacity: 0.44; transform: scale(0.965);` 并对整条施加纵向渐隐遮罩 `mask-image: linear-gradient(to bottom, transparent 0%, #000 28%, #000 72%, transparent 100%)`；在已选蓝座正上方锚定一枚 `72×44px` 蓝白径向渐变 SVG **视锥扇形 `.tsp-fov-cone`**，其旋转角同步绑定 `rotate(${-yaw}deg)`！
       - **底栏 `.tsp-footer`**：发丝顶边 + 摘要行（`Row E · Seats 5–6` / `2 × €12.00`）+ 双胶囊操作条（左 `124×40px` 玻璃胶囊 `Preview / Seats`，右 `flex: 1; height: 40px` 主 CTA `Book seats · €24.00`）。

---

## 4. 原生 WebGL2 3D 影厅精确建模、程序化银幕与相机参数

### 4.1 离屏 `1024×408` 原创宽银幕片头纹理
- 径向深黑至幽绿背景（中心 `(0.5w, 0.46h)`，`#27593D → #133221 @38% → #08150E @74% → #030604`）。
- 叠加 3 道 `screen` 混合模式斜宽翠绿体积光柱（顶部宽→底部宽，颜色 `rgba(182,248,202,a) → rgba(98,198,134,0.65a) → rgba(28,86,52,0.04)`）：
  - 左光柱：`x0 = 0.24w → x1 = 0.14w`，半宽 `64 → 130`，`a = 0.34`；
  - 中光柱：`x0 = 0.51w → x1 = 0.46w`，半宽 `110 → 190`，`a = 0.46`；
  - 右光柱：`x0 = 0.78w → x1 = 0.86w`，半宽 `72 → 145`，`a = 0.36`。
- 几何建筑层：
  - 同心双蚀环（圆心 `(0.5w, 0.5h)`）：内环 `r = 152`（`2.5px`, `rgba(176,245,198,0.34)`）、外环 `r = 228`（`14px`, `rgba(110,190,140,0.18)`）；
  - 左右对称暗黑拱门弧（圆心 `0.16w / 0.84w, 0.52h`，`r = 210`，弧段 `-0.45π..+0.45π`，`26px` `#070E0A`）；
  - **大跨度通高几何菱形框**：四顶点 `(0.50w, 0.06h) → (0.72w, 0.52h) → (0.50w, 0.96h) → (0.28w, 0.52h)`，先描 `24px` 深暗 `#0D1D14` 粗框，再叠加 `2px` 亮绿细线 `rgba(148,226,174,0.32)` 形成双层建筑框线。
- 中央排版：径向暗底托盘（`rgba(5,12,9,0.82) → 0`）+ 水平翠绿眩光细线（`y = 0.565h, h = 2.5px`）+ 上方追踪标语 `A R C H I V E   P R E S E N T A T I O N`（`600 11px`, `y = 0.37h`）+ 居中金属银白竖向渐变大字 **`MERIDIAN`**（`700 66px`, `y = 0.485h`, `#F6FFF9 → #BFD8C8 → #6C987E` 配暗影）+ 下方发光翠绿副标 **`E  C  L  I  P  S  E`**（`600 20px`, `y = 0.625h`, `#7CE59F`）+ 四周柔暗角。

### 4.2 3D 影厅坐标、精准光影与材质（右手 Y 轴向上，单位：米）
- **座位世界坐标**：
  - `seatWorldX(col0)`：左区 `col0 < 6` 为 `-3.85 + col0 * 0.58`，右区 `col0 >= 6` 为 `0.57 + (col0 - 6) * 0.58`（每排 12 座）。
  - `rowWorldY(r)`：`0.14 + r * 0.30`（8 排阶梯抬升）；`rowWorldZ(r)`：`4.25 + r * 1.12`（E 排在 `y = 1.34m, z = 8.73m`）。
- **宽银幕、哑光黑前墙与暖金反光舞台**：
  - 前墙位于 `z = 0.05`，固有色极深哑光黑 `(0.022, 0.022, 0.025)`（保持纯粹黑影院吸光感，切忌被银幕绿光染亮！）；
  - 银幕薄吸光框居中于 `(0, 3.42, 0.12)`，半宽 `4.65m`、半高 `1.88m`（几乎隐融于黑前墙，无厚重灰边框）；发光银幕面位于 `z = 0.18`，`x ∈ [-4.36, +4.36]`，`y ∈ [1.74, 5.10]`，纹理直出 `pow(scr, 0.94) * 1.08`；
  - 舞台台沿位于 `z ∈ [0.14, 2.72]`、`y = 0.60m`（前缘 `0.06m` 倒角斜坡，固有色暖灰 `(0.21, 0.20, 0.19)`），受双侧暖金 LED 墙面光（`vec3(1.0, 0.85, 0.64)`）主导照亮呈**暖棕金色哑光反光**，仅叠微弱银幕翠绿高光，避免整块舞台发绿！
- **双侧发光格栅声学墙（`x = ±5.75`）**：
  - 每侧沿 `z = 0.45` 起排布 `22` 个间距 `0.64m`、纵跨 `y ∈ [0.36, 5.36]` 的圆弧倒角声学竖肋（暖深褐固有色 `(0.115, 0.102, 0.088)`），每跨凹槽（`u ∈ [0, 0.14]`）内嵌抗锯齿自发光**暖白垂直 LED 灯带**（核心 `#FFFBF0` + `exp(-dLed * 13.0)` 暖金光晕与 `exp(-dLed * 4.2)` 墙面漫射），并在 `z = 4.55 / 7.70 / 10.85`、`y = 3.45` 挂装 3 只哑光黑环绕音箱。
- **深黑天花板（`y = 5.82`）与 10 枚精确射灯坐标**：
  - 固有色极深黑 `(0.022, 0.022, 0.025)`（仅在 `|x| > 3.8` 处加极柔暖墙反光，切忌染绿）；
  - 片元着色器在以下 10 组精确 `(x, z)` 位置渲染暖白嵌入式射灯（`core = smoothstep(0.14, 0.035, d) * 1.45`，`halo = exp(-d * 4.2) * 0.62`，色温 `vec3(1.0, 0.92, 0.74)`），确保 `640×400` 顶部视野内自然出现 4 枚错落暖光点：
    `(-2.25, 2.55)`、`(-1.82, 2.85)`、`(0.12, 2.75)`、`(2.35, 2.55)`、`(-2.55, 4.85)`、`(0.00, 5.05)`、`(2.50, 4.85)`、`(-2.15, 7.20)`、`(2.15, 7.20)`、`(0.00, 9.60)`。
- **96 把圆拱绒布座椅**：每把由底座、坐垫、双扶手及 **9 段圆拱光滑椅背**（`hw = 0.245, yBase = yF + 0.40, yShoulder = yF + 0.80, archH = 0.165`）构成，固有色深炭 `(0.16, 0.155, 0.158)`，片元着色器在顶部圆弧缘叠加暖灰绒布菲涅尔轮廓高光 `vec3(0.46, 0.42, 0.37)`，清晰勾勒前景阶梯座椅剪影；俯冲期间（`flyP < 0.92`）用户已选座位高亮钴蓝。

### 4.3 相机校准与弹簧物理（固定步长 `dt = 1/240`）
- **垂直视野**：桌面/宽屏 `vFOV = 63°`（窄竖屏 `aspect < 0.85` 取 `70°`），近裁 `0.22m`、远裁 `40m`。
- **第一人称人眼座点**：`seatEye = (avgSeatX, rowWorldY(selRow) + 1.00, rowWorldZ(selRow) + 0.04)`，基准凝视点 `(avgSeatX * 0.22, 2.86, 0.18)`，叠加用户拖拽环视 `yaw ∈ [-56°, +56°]` 与 `pitch ∈ [-14°, +22°]`。
- **顶视俯冲插值（`flyP: 0 → 1`）**：起点俯视 `(0, 13.6, 10.8)` 望向 `(0, 1.1, 7.9)`，由 `k = 72, c = 17` 弹簧驱动无缝落座；3D 态换座相机弹簧 `k = 120, c = 22`，环视阻尼 `k = 140, c = 22`。
- 支持键盘方向键选座、`P` 键切 2D/3D、`+/-` 调票数、`:focus-visible` 焦点环、`prefers-reduced-motion: reduce` 瞬切淡入淡出及无 WebGL2 时 Canvas 2D 降级。

---

## 5. URL 确定性截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?mode=seats|preview`：默认 `seats`；`preview` 直接定格于 `flyP = 1` 的 3D 座椅第一人称视角。
- `?row=A..H&seat=1..12&count=1..6`：设定排号、起始座号与票数（默认 `row=E&seat=5&count=2`）。
- `?yaw=<deg>&pitch=<deg>`：设定 3D 环视偏航与俯仰角（默认 `0 / 0`）。
- `?fly=0..1`：定格俯冲中间进度。
- **主封面参数**：`?mode=preview&row=E&seat=5&count=2&theme=dark`，视口 **`640×400`**（2× 输出 `1280×800`）。
