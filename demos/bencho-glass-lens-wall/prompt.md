# 球面玻璃透镜海报墙（Spherical Glass Lens Poster Wall）

原生 WebGL2 光学折射球面玻璃透镜卡片墙（附 Canvas 2D 降级，技法参考 Bencho Finds · *Glass lens card wall*，原设计 Basit A. Khan，20 张瑞士展览海报与品牌全部原创程序化绘制，零外链图）：在浅灰/暗黑舞台正中悬浮一枚巨型圆形球面光学玻璃透镜，覆盖于无缝平铺的 5×4 `SOLARIS STUDIO ©` 抽象光谱海报墙之上；透镜中心轻微放大、越靠球缘径向弯折越剧烈并在球壁形成鲜明的 RGB 三通道彩虹棱镜色散环，透镜四角外仍平直露出部分海报墙边缘；支持按住拖拽无限循环平移卡片墙（带阻尼惯性滑行）、滚轮平移、指针拂过时的局部透镜拱曲波纹以及 `Subtle / Prism / Deep` 三档折射强度切换。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下构图、20 张程序化海报墙纹理、WebGL2 球面折射与色散着色器及 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500` 并调用 `document.fonts.load`。
- 字体栈：`--glwl-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--glwl-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 所有类名用 `.glwl-*`，CSS 变量用 `--glwl-*`（严禁 `--ink*`、`--toast*`）。
- 顶部 HTML 注释署名 Bencho Finds「Glass lens card wall」（Basit A. Khan，`https://bencho.dev/finds/basit-glass-lens-wall`）与原创 MIT 声明。
- 静止态、惯性滑行停止与 URL 定格态严格 `0` 空转 `rAF`；固定步长弹簧/阻尼积分 `dt = 1/240`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时重绘离屏 5×4 海报墙纹理与 WebGL2 画面。

- **浅色主题（主封面使用浅色 `?theme=light`）**：
  - `--glwl-stage: #F4F4F6`、`--glwl-bar: rgba(255, 255, 255, 0.88)`、`--glwl-bar-border: rgba(20, 20, 28, 0.09)`、`--glwl-bar-shadow: 0 10px 28px rgba(18, 18, 26, 0.08), 0 2px 6px rgba(18, 18, 26, 0.04)`
  - `--glwl-seg-active: #18181D`、`--glwl-seg-active-fg: #FFFFFF`、`--glwl-fg: #18181D`、`--glwl-muted: #626270`、`--glwl-divider: rgba(24, 24, 29, 0.12)`、`--glwl-focus: #2563EB`
  - 海报墙底纸：温润米白 `#F5F3F0` 配深炭极简微排版；画布外底色 `#F4F4F6`。
- **深色主题**：
  - `--glwl-stage: #0D0D11`、`--glwl-bar: rgba(24, 24, 31, 0.88)`、`--glwl-bar-border: rgba(255, 255, 255, 0.10)`、`--glwl-seg-active: #F4F4F8`、`--glwl-seg-active-fg: #111116`、`--glwl-fg: #F4F4F8`、`--glwl-muted: #9494A4`、`--glwl-focus: #60A5FA`
  - 海报墙底纸：黑曜石 `#16161C` 配浅灰白极简微排版与高亮发光光谱图。

---

## 3. 精确构图、5×4 程序化海报墙与球面折射着色器（基准 `1280×800`）

- **舞台 `body`**：`min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 14px 12px 16px; background: var(--glwl-stage);`
- **主画布容器 `.glwl-stage-wrap`**：`width: min(860px, calc(100vw - 24px)); height: min(692px, calc(100svh - 78px)); min-height: 320px;`（在 `1280×800` 下居中呈现约 `860×692px` 舞台）。
- **2048×2048 离屏 5 列 × 4 行瑞士展览海报墙纹理**：
  - 每张卡片圆角清晰，间距留白约 `3.2%`，统一署名 `SOLARIS STUDIO ©`、`2026`、编号 `[01]`–`[20]` 及极简短句（`Where light becomes form.`、`Spectrum in quiet motion.`、`Refracted atmosphere.`、`Surface and depth.`）：
    - **Row 0**：`01` 顶蓝渐变细带白卡、`02` 顶紫斜纹带白卡、`03` 居中钴蓝白大气圆窗、`04` 居中猩红黑斜切圆窗、`05` 居中电蓝斜切圆窗；
    - **Row 1**：`06` 橙青分幅渐层、`07` 霓粉橙分幅渐层、`08` 满幅暖米褐光晕、`09` 满幅淡蓝紫光晕、`10` 纯黑日食环蓝光卡；
    - **Row 2**：`11` 满幅橙蓝斜切光柱、`12` 满幅金黄桃红光谱、`13` 满幅电紫光晕、`14` 顶青蓝细带白卡、`15` 顶暗紫斜纹带白卡；
    - **Row 3**：`16` 蓝白斜切圆窗、`17` 猩红黑斜切圆窗、`18` 电蓝白圆窗、`19` 橙青分幅、`20` 粉紫橙分幅。
- **WebGL2 球面玻璃透镜片元着色器（附 Canvas 2D 降级）**：
  - 设画布像素短边 `minDim = min(width, height)`：球面大透镜居中于画布中心，半径 `lensR = minDim * 0.468`（在 `860×692` 下直径约 `648px`）；无缝平铺的 5×4 纹理周期跨度 `gridSpan = minDim * 0.875`（`uv = fract(vec2(pxOffset.x, -pxOffset.y) / gridSpan + 0.5)`，这样透镜内自然呈现 4×4 至 5×4 张清晰海报，绝不放大成 2×2！）。
  - **透镜外（`ρ ≥ 1.0`）**：在居中圆角矩形墙框 `sheetHalf = vec2(minDim * 0.425, minDim * 0.392)`（圆角 `16px`）内直接按 `gridSpan` 采样未畸变的 5×4 海报墙，墙框外柔化过渡至舞台底色，使圆透镜四角平直露出卡片墙露边。
  - **透镜内（`ρ < 1.0`）**：
    - 三档光学预设：`subtle`（`mag: 0.05, edgePull: 0.30, disp: 0.011, localAmp: 0.085`）、`prism`（默认，`mag: 0.075, edgePull: 0.44, disp: 0.023, localAmp: 0.135`）、`deep`（`mag: 0.105, edgePull: 0.58, disp: 0.035, localAmp: 0.185`）。
    - **精确球面折射公式**（保持单调递增、球缘零倒像）：
      `domeScale = (1.0 - mag) + edgePull * pow(rho, 4.5)`，`lensP = p * domeScale`（中心以 `1 - mag` 轻微凸面放大，近球缘以 `+edgePull * pow(rho, 4.5)` 向外扩张采样，把四周海报沿球壁优雅卷入穹顶！）。
    - **RGB 三通道棱镜色散**：`edgeDisp = disp * (0.10 * rho + 0.90 * pow(rho, 5.0))`，沿径向 + 切向微偏对 R / G / B 三通道分别偏移采样（`cR = lensP - dispVec - pan`、`cG = lensP - pan`、`cB = lensP + dispVec - pan`），并在 `ρ ∈ [0.915, 1.0]` 球壁叠加鲜明的青/蓝/品红/琥珀棱镜色散环与纤细晶体菲涅尔亮边。
    - **局部指针拱曲波纹**：指针在透镜内（或传入 `?focusX=&focusY=`）时，以高斯衰减在局部施加柔和凸面拱曲与微色散，移出后弹簧平复并停 `rAF`。
- **底部悬浮控制条 `.glwl-bar`**（`height: 36px; border-radius: 999px; padding: 0 10px 0 5px; gap: 8px;`）：
  - 分段切换按钮：`Subtle` / `Prism`（默认黑底白字激活）/ `Deep` + `1px` 竖隔线 + `Reset` 复位钮 + `1px` 竖隔线 + 提示 `Drag or scroll to pan`（窄屏 `≤ 500px` 隐藏提示文案）。支持鼠标/触控拖拽、滚轮、方向键平移、`1/2/3` 切档位与 `R` 复位。

---

## 4. URL 确定性参数

- `?strength=subtle|prism|deep`（默认 `prism`）
- `?panX=<num>&panY=<num>`（默认 `0, 0`）
- `?focusX=<0..1>&focusY=<0..1>`（冻结局部指针拱曲焦点）
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?strength=prism&panX=24&panY=-18&theme=light`，视口 **`1280×800`**（DPR 1）。
