# 实时滚动光学玻璃放大镜（Optical Glass Loupe）

可自由滚动的极简编辑文章页与悬浮其上的原生 WebGL2 光学玻璃放大镜（技法借鉴自 Bencho Finds · Glass loupe，原设计 Edo，https://bencho.dev/finds/edolunardi-glass-loupe）：居中正文栏内含标题、带蓝色下划线链接的导语、纯代码绘制的 6 层雕塑丝带波浪画作、要点列表、内嵌提示卡、编号列表与暖橙竖条引文；悬浮的圆形水晶放大镜在滚轮滚动文章或指针拖拽掠过页面时，实时将镜面周围的真实 DOM 版式与画作栅格化至离屏纹理，经 WebGL2 球面厚边弯月折射与 5 波段光谱色散着色器渲染出「中心澄澈微放大、斜边平滑弯折且严格呈现外红内青蓝棱镜色散」的水晶镜效果。

请产出**单个自包含 HTML 文件**（零外部依赖、零外链图片，仅允许 Google Fonts `<link>`，顶部注释署名原作者、Finds URL 与 MIT 原创声明），严格还原以下构图、色表、程序化波浪画作、DOM 局部栅格化算法、WebGL2 着色器公式与 URL 参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 加载 Google Fonts：
  `https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap`
- 字体栈：
  - `--glp-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--glp-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 放置 `1px` 不可见预热节点覆盖 `Inter` `400 / 400i / 500 / 600` 与 `JetBrains Mono` `400 / 500` 共 6 个字形，并在 `document.fonts.load` 完成后重绘一次离屏纹理确保全部 `loaded`。
- 命名空间严格使用 `.glp-*` / `--glp-*`；严禁出现 `--ink*`、`--toast*` 或外链图片。
- 仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆写 `document.documentElement.dataset.theme`（**严禁** `?scheme=`），监听 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` 即时重建波浪画作与离屏折射纹理。
- 静止、弹簧收敛或处于 URL 定格态时严格 `0` 空转 `rAF`。

---

## 2. 配色与双主题

### 浅色主题（默认系统浅色或 `?theme=light`）
- `--glp-bg: #F6F7FA`，`--glp-surface: #ECEEF4`，`--glp-border: rgba(15, 23, 42, 0.10)`
- `--glp-eyebrow: #5A6378`，`--glp-fg: #11131A`，`--glp-body: #3E4352`
- `--glp-link: #2563EB`，`--glp-quote-bar: #D6602A`，`--glp-muted: #686E7E`
- `--glp-dot-idle: #9CA3AF`，`--glp-dot-active: #10B981`，`--glp-focus: #2563EB`

### 深色主题（原设计默认氛围，系统深色或 `?theme=dark`）
- `--glp-bg: #151519`，`--glp-surface: #0D0E12`，`--glp-border: rgba(255, 255, 255, 0.08)`
- `--glp-eyebrow: #8A92A8`，`--glp-fg: #F5F6F9`，`--glp-body: #B9BBC6`
- `--glp-link: #85A8F8`，`--glp-quote-bar: #E07A47`，`--glp-muted: #767A88`
- `--glp-dot-idle: #525666`，`--glp-dot-active: #34D399`，`--glp-focus: #60A5FA`

---

## 3. 精确构图与原创文章内容（基准封面视口 `1024×640`，1.25× 输出 `1280×800`）

- **主滚动容器 `.glp-scroller`**：`position: fixed; inset: 0 0 34px 0; overflow-y: auto; overflow-x: clip; background: var(--glp-bg);`
- **居中正文栏 `.glp-article`**：`width: min(468px, 100%); margin: 0 auto; padding: 118px 20px 136px;`（`@media (max-width: 600px)` 收窄为 `padding: 48px 18px 120px;`）
  1. 眉标 `.glp-eyebrow`：`OPTICAL STUDY`（`Inter 600 10.5px/14px; letter-spacing: 0.09em; text-transform: uppercase;`）
  2. 主标题 `<h1 class="glp-h1">Refracting a live document</h1>`（`Inter 600 25px/31px; letter-spacing: -0.024em; margin: 8px 0 12px;`）
  3. 导语 `.glp-p`（`Inter 400 13.5px/21.5px; margin: 0 0 14px;`）：
     `Curved glass does not blur what sits behind it — it redirects every ray. Light grazing the outer bevel exits at a steeper angle, so a line running beneath a thick lens ` + `<a class="glp-link" href="#bevel">curves toward the middle</a>` + ` before emerging cleanly on the far edge.`
  4. **程序化 6 层雕塑丝带波浪画作 `<canvas class="glp-art">`**（`display: block; width: 100%; aspect-ratio: 428 / 252; border-radius: 13px; margin: 14px 0 24px; border: 1px solid var(--glp-border);`）：
     - 高 DPR Canvas 2D 纯代码绘制：底色对角渐变 `(0,0) → (w, 0.58h)`：`#2977F6 (0) → #8BA3E8 (0.28) → #EA8D59 (0.58) → #DF4A38 (0.85) → #B31C22 (1)`。
     - 其上自上而下叠绘 5 条闭合至 `(w+20, h+24) → (-20, h+24)` 的雕塑波浪丝带（每条先以 `shadowColor: rgba(7,9,20,0.48), shadowBlur: 20, shadowOffsetY: -5` 填充主渐变，再叠纵向体积渐变 `rgba(255,255,255,0.08) → rgba(6,8,18,0.22)`，最后沿上缘描 `1.25px` 白色高光边）：
       - 丝带 2（渐变 `(0.30w,0.14h)→(w,0.55h)`：`#1B2D6B → #2B62D9 (0.52) → #4C92FA`）：`moveTo(-10, 0.30h)` → `bezier(0.16w, 0.52h, 0.36w, 0.30h, 0.54w, 0.17h)` → `bezier(0.72w, 0.06h, 0.88w, 0.04h, w+10, 0.03h)`；
       - 丝带 3（渐变 `(0,0.32h)→(0.68w,0.78h)`：`#9E1720 → #E84D38 (0.36) → #F58553 (0.70) → #583A5E`）：`moveTo(-10, 0.36h)` → `bezier(0.14w, 0.44h, 0.26w, 0.62h, 0.46w, 0.46h)` → `bezier(0.66w, 0.30h, 0.84w, 0.34h, w+10, 0.56h)`；
       - 丝带 4（渐变 `(0.08w,0.66h)→(0.95w,0.52h)`：`#204DC4 → #9B9AB8 (0.34) → #7A96DA (0.68) → #223A84`）：`moveTo(-10, 0.66h)` → `bezier(0.14w, 0.84h, 0.30w, 0.77h, 0.48w, 0.60h)` → `bezier(0.66w, 0.42h, 0.84w, 0.47h, w+10, 0.64h)`；
       - 丝带 5（渐变 `(0,0.72h)→(0.88w,0.92h)`：`#1D49C0 → #5C79BD (0.45) → #A92A2A (0.78) → #C93835`）：`moveTo(-10, 0.75h)` → `bezier(0.16w, 0.95h, 0.38w, 0.92h, 0.58w, 0.78h)` → `bezier(0.76w, 0.66h, 0.90w, 0.68h, w+10, 0.74h)`；
       - 丝带 6（渐变 `(0.25w,h)→(w,0.76h)`：`#2B364C → #9B949A (0.46) → #E6B7A4 (0.78) → #DC6862`）：`moveTo(-10, 0.99h)` → `bezier(0.22w, 1.02h, 0.44w, 0.84h, 0.66w, 0.80h)` → `bezier(0.84w, 0.77h, 0.94w, 0.82h, w+10, 0.88h)`。
  5. 第二节 `How the bevel behaves`（`Inter 600 14.5px/21px`）与 3 条列表（显式 `<span class="glp-marker">•</span>` 替代原生 `::marker` 以便离屏精确测量）：
     - `Pulls imagery from just outside the glass ring inward across the rim.`
     - `Splits white strokes into spectral channels, ` + `<em>red on the outer edge</em>` + ` and cyan-blue a hair further in.`
     - `Keeps the central aperture optically calm so body copy under it still reads.`
  6. 内嵌提示卡 `.glp-callout`（`background: var(--glp-surface); border: 1px solid var(--glp-border); border-radius: 11px; padding: 14px 16px; margin: 18px 0 26px;`）：
     - 标题 `Scroll and inspect`（`13px/19px 600`）
     - 正文 `Scroll this column while the loupe stays anchored, or drag the glass directly across headings, links, and layered waves.`
  7. 第三节 `Inside the live raster`：3 条编号列表（显式 `<span class="glp-marker">1.</span>`/`2.`/`3.`）+ 局部纹理更新说明段 + 橙边引文 `.glp-quote`（`border-left: 2.5px solid var(--glp-quote-bar); padding: 2px 0 2px 14px;`）+ 收尾操作提示段。
- **底部固定状态栏 `.glp-bar`**：`position: fixed; left: 0; right: 0; bottom: 0; height: 34px; background: var(--glp-surface); border-top: 1px solid var(--glp-border); padding: 0 16px; display: flex; align-items: center; justify-content: space-between;`
  - 左：`Scroll the article, or drag the loupe over it.`（`Inter 400 11.5px`，`<520px` 简显 `Scroll or drag loupe.`）；
  - 右：`6px` 状态圆点 + `idle`/`active`（`JetBrains Mono 400 11px`）+ 直径切换按钮 `136px`（循环 `112 / 136 / 164`）+ `Reset` 按钮（`JetBrains Mono 500 10.5px`）。

---

## 4. 实时局部 DOM 栅格化与 WebGL2 折射色散着色器

- **镜面画布与热区**：默认直径 `D = 136px`，四周 `SHADOW_PAD = 28px`，画布尺寸 `canvasCss = D + 56px`；交互热区 `.glp-loupe-hit`（`role="application" tabindex="0"`）与画布同步通过 `translate3d` 居中定位于 `(cx, cy)`。
- **离屏局部栅格化（`CAPTURE_MARGIN = 52px`，`texCss = D + 104px`）**：
  - 每次滚动、镜面移动、缩放或主题变化时，重绘镜心周围 `texCss × texCss` 区域：
    1. 填底色 `--glp-bg`；
    2. 按真实 `getBoundingClientRect()` 绘制 `.glp-callout` 圆角卡与 `.glp-quote` `2.5px` 橙色竖条；
    3. 按真实 `getBoundingClientRect()` 以 `13px` 圆角裁切并 `drawImage` 绘制 `.glp-art` 波浪画布；
    4. 遍历视口相交的文本块与文本节点，按词切分（`/\S+/g`）用 `Range.getBoundingClientRect()` 测量屏幕位置，按计算样式 `fontStyle / fontWeight / fontSize / fontFamily / color / letterSpacing` 逐词 `fillText`，并为 `a.glp-link` 补绘下划线。
- **WebGL2 片元着色器（`UNPACK_FLIP_Y_WEBGL = false`，附 Canvas 2D 像素级降级）**：
  - 将 `v_uv` 转为 Y 轴向下以镜心为原点的 CSS 坐标：`fragCss = vec2(v_uv.x, 1.0 - v_uv.y) * u_canvasCss`，`delta = fragCss - center`，`r = length(delta) / u_radius`，`dir = normalize(delta)`。
  - 镜外（`r > 1.008`）：绘制向下偏移 `(0, 6.5px)` 的柔和圆盘阴影（深色 `0.36` / 浅色 `0.16`），其余全透明。
  - 镜内（`r <= 1.008`）：
    - 球面弯月折射曲线：`baseR = r / 1.24`，`t = max((r - 0.40) / 0.60, 0.0)`，`bevel = 0.142 * pow(t, 2.38)`；
    - 5 波段光谱采样半径：`r_i = max(0.0, baseR - bevel * scale_i) * u_radius`，其中 `scale ∈ {1.26, 1.13, 1.00, 0.87, 0.74}`（`sampleR_red < sampleR_blue` 严格呈现外红→橙黄→绿→内青蓝彩虹弧纹），采样 UV 为 `vec2(0.5) + dir * r_i / u_texCss`；
    - 光谱加权合成：`glass.r = 0.65*s0.r + 0.35*s1.r`、`glass.g = 0.18*s1.g + 0.64*s2.g + 0.18*s3.g`、`glass.b = 0.35*s3.b + 0.65*s4.b`；
    - 叠加轻微内壁渐晕、左上角 `(-0.66, -0.75)` 天光漫射弧与 `r ∈ [0.955, 0.994]` 方向性菲涅尔亮边（深色浅冰蓝白、浅色纯白），并以 `1.2 / u_radius` 抗锯齿合成外部阴影。
- **交互与弹簧物理**：
  - 指针拖拽由固定步长弹簧（`k = 360, c = 31`, `dt = 1/240`）平滑追踪，松手带 `0.055s` 速度轻滑惯性并夹紧边界；在镜面上滚轮透传滚动 `.glp-scroller`；收敛即停 `rAF` 并切回 `idle`。
  - 键盘聚焦镜面支持 `Arrow`（20px / `Shift` 60px）与 `R` 居中重置；`prefers-reduced-motion: reduce` 取消弹簧滑行改为即时定位。

---

## 5. URL 确定性截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?scroll=<px>`：设定 `.glp-scroller.scrollTop`（默认 `0`）。
- `?lx=<0..1>&ly=<0..1>`：按 `window.innerWidth` 与 `window.innerHeight` 归一化定位镜心（默认 `0.51, 0.41`）。
- `?size=<112|136|164>`：设定镜面直径（默认 `136`）。
- **主封面参数**：`?scroll=24&lx=0.51&ly=0.39&theme=dark`，视口 **`1024×640`**（1.25× 输出 `1280×800`）。
