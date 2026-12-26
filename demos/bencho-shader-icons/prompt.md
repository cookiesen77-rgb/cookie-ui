# Prompt · 着色器虹彩波纹图标胶囊（Shader Icons）

> 技法参考 Bencho Finds「Shader Icons」（原设计 Petar Cirkovic，https://bencho.dev/finds/kippe-shader-icons）：只借鉴「三枚重叠白底圆形图标徽章 + 圆角胶囊按钮、悬停/聚焦时从左一徽章圆心平滑向外扩散并停驻的径向光谱着色器光环、移出时原路反向收回，以及胶囊底层与图标矢量笔画共用同一世界坐标光谱场」的结构与渲染技法；三枚几何图标与文案原创，代码自写，MIT。

做一个居中摆放的圆角操作胶囊按钮：左侧叠放三枚白底圆形图标徽章（依次为暖陶橙 8 瓣星芒、深色切面六边形棱晶、深色交织三椭圆星环），右侧显示 `Copy prompt`。悬停或键盘聚焦胶囊时，一道由浅天蓝 → 电光靛蓝 → 紫外紫 → 热品红 → 炽珊瑚橙 → 金琥珀组成的径向光谱光环从第 1 枚徽章圆心平滑扩散，依次扫过三枚图标并优雅停驻在第 3 枚徽章右侧外缘；移出或失焦时沿原路反向收缩消散。白色圆徽章本身保持纯白隔断，而徽章底下的胶囊轨道与徽章内的图标笔画同步穿透着色、毫厘对齐；点击胶囊触发一道扫过整条胶囊的全宽脉冲波纹，并复制示例提示词、将右侧文字模糊切换为 `Copied ✓`（1.6s 后复原）。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`），开启 `-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文、标签与图标在各自底色上对比度均 ≥ 4.5:1。
- 固定步长 `dt = 1 / 240` 二阶物理弹簧 `a = k·(to − x) − c·v` 驱动光环进度与微幅圆心跟随，悬停进出与连续点击随时可打断重定向；`@media (prefers-reduced-motion: reduce)` 下关闭弹性与连续流动，直接平稳呈现静态光环与终态文案。
- 原生 `<button type="button">` 实现，支持 `Tab` + `:focus-visible`（`2px solid var(--focus)`、`outline-offset: 4px`）与 `Enter` / `Space` 复制，附隐藏 `aria-live="polite"` 播报。

## 结构、尺寸与原创矢量图标
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 24px 16px; background: var(--bg);`。
- **主胶囊 `.shader-pill`**：
  - `position: relative; display: inline-flex; align-items: center; height: 100px; padding: 13px 38px 13px 13px; border-radius: 999px; border: 0; overflow: hidden; cursor: pointer; user-select: none; background: var(--surface);`（桌面与 640 视口总宽约 `428px` 撑满画面；`≤480px` 窄屏缩回 `height: 70px; padding: 9px 24px 9px 9px;`，390px 手机端零溢出）。
  - 按压时 `scale(0.982)`（`120ms ease-out`）。
- **底层着色器画布 `.pill-shader`**：`position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; border-radius: inherit;`，初始 `width="0" height="0"`，按 `Math.min(devicePixelRatio || 1, 2)` 同步尺寸。
- **三枚重叠圆形徽章 `.badge-stack`**（`position: relative; z-index: 2; display: inline-flex; align-items: center; flex-shrink: 0;`）：
  - 每枚 `.icon-badge` 为 `74px × 74px` 正圆（`≤480px` 为 `52px`），背景 `var(--badge-bg)`，内描边 + 轻投影分隔叠层；第 2、3 枚 `margin-left: -24px`（`≤480px` 为 `-16px`），`z-index` 从左到右依次 `1, 2, 3`。
  - 每枚内含居中的 `38px × 38px` 容器 `.icon-slot`（`≤480px` 为 `26px`），叠放底层静态 `<svg viewBox="0 0 24 24">` 与顶层 `<canvas class="icon-shader">`（完全重叠）：
    1. **左一星芒（Spark）**：静止色 `var(--accent)`，`stroke-width="2.2" stroke-linecap="round"`，绕中心旋转 `14°` 的 8 根中心镂空放射短线（四正方向 `2.2 → 8.45`、四斜方向半径更短）。
    2. **左二棱晶（Prism）**：静止色 `var(--fg)`，三块围绕中心白色倒三角镂空的等轴六边形实心切面（左、右、下三片，不透明度分别为 `1 / 0.82 / 0.92`）。
    3. **左三星环（Orbit）**：静止色 `var(--fg)`，三枚互成 `60°` 交织的描边椭圆（`cx="12" cy="12" rx="9.15" ry="4.3"`，`0° / 60° / 120°`，`stroke-width="1.9"`）。
  - **同源图标着色遮罩**：将每枚静态 SVG 克隆序列化为实心黑色 Data URI，赋给对应 `.icon-shader` 的 `-webkit-mask-image` 与 `mask-image`（`100% 100% no-repeat center`）。每帧绘制完 `.pill-shader` 后，按各 `.icon-slot` 相对于胶囊的精确坐标矩形，用 `drawImage` 直接裁切贴入 `.icon-shader`，实现胶囊背景与图标笔画无缝衔接的世界坐标光谱着色。
- **右侧标签 `.pill-label`**：
  - `position: relative; z-index: 2; margin-left: 22px; display: inline-grid; align-items: center; font: 500 29px/34px 'Inter', system-ui, sans-serif; letter-spacing: -0.02em; color: var(--fg); white-space: nowrap;`（`≤480px` 为 `20px/24px`、`margin-left: 14px`）
  - 同一网格格内叠放 `Copy prompt` 与 `Copied` + `22×22`（窄屏 `15×15`）描边对勾 SVG（`M3.2 8.4L6.5 11.7L12.9 4.7`），复制态以 `220ms` 竖向 `5px` 位移 + `blur(4px)` 交叉切换，保持胶囊宽度稳定不抖动。

## 双主题精确配色
- **浅色主题**：
  - `--bg: #f3f3f4`；`--surface: #e9e9e6`，胶囊阴影 `inset 0 0 0 1px rgba(22, 22, 24, 0.065), 0 1px 2px rgba(0, 0, 0, 0.04)`。
  - `--badge-bg: #ffffff`，内描边 `rgba(20, 21, 24, 0.08)`，投影 `0 2px 6px rgba(0, 0, 0, 0.06)`。
  - `--fg: #161618`（`--fg-rgb: 22, 22, 24`）；`--muted: #5c5e66`；`--accent: #cf6240`；`--focus: #4f46e5`。
- **深色主题（`prefers-color-scheme: dark`）**：
  - `--bg: #111113`；`--surface: #1d1e23`，胶囊阴影 `inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 6px 20px rgba(0, 0, 0, 0.42)`。
  - `--badge-bg: #282a31`，内描边 `rgba(255, 255, 255, 0.11)`，投影 `0 3px 8px rgba(0, 0, 0, 0.34)`。
  - `--fg: #f4f4f6`（`--fg-rgb: 244, 244, 246`）；`--muted: #a1a5b0`；`--accent: #ee8360`；`--focus: #8f98ff`。

## 光谱着色器与交互时序
- **着色器实现**：优先使用原生 WebGL2 片元着色器（带三角哈希 `±1/255` 抖动消色带），若环境不支持 WebGL2 自动无缝降级至 Canvas 2D 等效径向渐变。
- **光环几何与光谱**（所有像素量按 `geomScale = pillCssH / 68` 随胶囊高度等比缩放）：
  - 基准圆心位于左一徽章中心 `(34px, 34px) × geomScale`；悬停移动时朝指针轻柔微偏最多 `±6px × geomScale`（弹簧 `k = 170, c = 24`）。
  - 环半径 `R = mix(6px, 93px, progress) × geomScale`，内半宽 `wIn = 43px × geomScale`（柔雾冷尾）、外半宽 `wOut = 15px × geomScale`（紧致暖橙外缘），叠加极微弱角度呼吸涟漪（`±1.75px × geomScale`）。
  - 光谱色带由内向外依次插值：`#7c9eff`（0.00）→ `#735cff`（0.28）→ `#a84bff`（0.54）→ `#ec4aa8`（0.74）→ `#ff6b35`（0.88）→ `#ffaa2b`（0.98），外缘光滑淡出。
- **交互状态**：
  - 悬停 / 聚焦：`progress` 弹簧（展开 `k = 190, c = 25`、收回 `k = 210, c = 26`）在 `0 ↔ 1` 间往返，光强在 `progress ∈ [0, 0.14]` 用 `smoothstep` 平滑淡入淡出。
  - 点击 / `Enter` / `Space`：发射全宽脉冲环（`R: 93px → 310px`，`680ms` cubic-out 淡出），同时复制示例提示词（`navigator.clipboard.writeText` 降级临时 `<textarea>`），切换 `Copied ✓` 并于 `1600ms` 后复位。

## 截图视口与 URL 参数
- 封面截图视口 `640×400`（DPR 2 输出 `1280×800`）、`query: "?state=wave"`：定格 `progress = 0.90`（`R ≈ 84px`）标志性高光帧——左三星环笔画完整染出靛蓝→紫外紫→品红→暖橙光谱，同时其外缘胶囊轨道呈现饱满的弧形彩虹弯月光带，右侧显示清晰的 `Copy prompt`。
- 另支持 `?state=idle`（静止无光环）、`?state=mid`（`progress = 0.42`，光环正横扫左二棱晶切面）与 `?state=copied`（`progress = 1.0` + `Copied ✓` 定格态）。
