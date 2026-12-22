# 液态玻璃折射胶囊导航（Glass Menu Lens）

极简双栏文档侧边栏与真实光学折射液态玻璃胶囊透镜（技法借鉴自 Bencho Finds · Glass menu lens，原设计 Edo）：左侧为 13 项文档组件导航列表，右侧为带活跃竖条的页内大纲（Page outline）与 4 个文档快捷动作。指针悬停或快速扫过左侧菜单时，一枚浮于文字上方的液态玻璃胶囊以固定步长弹簧跟手滑行并动态贴合文字宽度；静止停靠时呈柔和磨砂药丸，一旦垂直滑速升高便瞬时沿纵轴膨胀为晶莹澄澈的圆润水滴胶囊，通过 WebGL2 圆角矩形 SDF 曲率法线对底层文字施加真实凸透镜放大、径向边缘折射、RGB 分通道棱镜色散与各向异性菲涅尔玻璃高光环。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部构图、精确尺寸、色表、WebGL2 光学着色器公式与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 `1px` 不可见字体预热节点（`opacity: 0.001`）覆盖 `400 / 500 / 600` 三个字重，确保 `document.fonts` 全部报告 `loaded`。
- 字体栈严格限定：`--gml-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有自定义类名使用 `.gml-*`，所有 CSS 变量使用 `--gml-*`；禁止引入任何外链图片或第三方库。
- 仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆盖 `document.documentElement.dataset.theme`，并注册 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` 同步重绘透镜。
- 静止或弹簧收敛后必须立即停止 `requestAnimationFrame`（空闲态零空转）。

---

## 2. 配色与深浅双主题

### 浅色主题（系统浅色或 `?theme=light`）
- `--gml-bg: #F6F6F8`
- `--gml-fg: #111114`（标题与选中项）
- `--gml-fg-muted: #5F5F68`（未选中项、大纲与动作文案）
- `--gml-fg-hover: #222228`
- `--gml-rail: #DCDCE2`（右侧大纲竖轨）
- `--gml-rail-active: #111114`（右侧大纲活跃竖条）
- `--gml-focus: #2563EB`

### 深色主题（原设计默认氛围，系统深色或 `?theme=dark`）
- `--gml-bg: #131313`
- `--gml-fg: #FFFFFF`
- `--gml-fg-muted: #9A9AA0`
- `--gml-fg-hover: #E8E8ED`
- `--gml-rail: #262629`
- `--gml-rail-active: #FFFFFF`
- `--gml-focus: #60A5FA`

---

## 3. 精确双栏构图与原创文案（基准封面视口 `640×400`，输出 `1280×800`）

- **舞台 `.gml-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 18px 24px; background: var(--gml-bg); overflow-x: clip;`
- **双栏外壳 `.gml-shell`**：
  - 默认（含 `640×400` 封面）：`width: min(560px, 100%); display: grid; grid-template-columns: 204px 168px; justify-content: space-between; align-items: start; gap: 24px;`
  - 宽屏（`@media (min-width: 900px)`）：`width: 600px; grid-template-columns: 220px 180px;`（标题 `14px/22px`，左条目 `height: 30px; font-size: 14px`，右 TOC `height: 28px; font-size: 14px`，动作钮 `height: 29px; font-size: 14px`）。
  - 窄屏（`@media (max-width: 520px)`）：单栏堆叠 `grid-template-columns: 1fr; gap: 28px; width: min(320px, 100%);`，保证 `390×844` 零横向溢出。

### 左栏：液态玻璃导航 `.gml-left`
- 标题 `.gml-heading`：`Primitives`（`font: 500 13px/20px var(--gml-font); letter-spacing: -0.008em; color: var(--gml-fg); margin: 0 0 10px 14px;`）
- 列表容器 `.gml-nav-wrap`：`position: relative; width: 100%; display: flex; flex-direction: column;`
- 13 个原创导航按钮 `.gml-nav-item`（`width: 100%; height: 25px; padding: 0 14px; font: 400 13px/25px var(--gml-font); letter-spacing: -0.006em; color: var(--gml-fg-muted); text-align: left;`，选中项 `aria-current="page"` 切 `font-weight: 500; color: var(--gml-fg);`，文案用 `<span class="gml-item-label">` 包裹以精准测量文本宽度）：
  0. `Action`（默认选中）
  1. `Glass stack`
  2. `Lens`
  3. `Popover`
  4. `Page dots`
  5. `Sheet`
  6. `Meter`
  7. `Segmented bar`
  8. `Scrubber`
  9. `Counter`
  10. `Toggle`
  11. `Tab strip`
  12. `Card`
- 透明覆层画布 `.gml-lens-canvas`：`position: absolute; left: -24px; top: -24px; width: calc(100% + 48px); height: calc(100% + 48px); pointer-events: none; z-index: 3;`（四周预留 `BLEED = 24px` 防止玻璃胶囊投影与横向外扩被裁）。

### 右栏：页内大纲与快捷动作 `.gml-right`
- 标题 `.gml-heading-right`：`Page outline`（`font: 500 13px/20px var(--gml-font); letter-spacing: -0.008em; color: var(--gml-fg); margin: 0 0 10px 0;`）
- 大纲容器 `.gml-toc`：`position: relative; padding-left: 16px; border-left: 1.5px solid var(--gml-rail); display: flex; flex-direction: column; width: 100%;`
  - 活跃竖条 `.gml-toc-indicator`：`position: absolute; left: -1.5px; top: 1.5px; width: 1.5px; height: 22px; background: var(--gml-rail-active); border-radius: 1px; transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);`
  - 7 个大纲项（`height: 25px; font: 400 13px/25px var(--gml-font);`，选中项 `font-weight: 500; color: var(--gml-fg);`）：
    0. `Sandbox`（默认选中）、1. `Usage`、2. `Recipes`、3. `Props`、4. `Specs`、5. `Keyboard`、6. `Changelog`
- 底部 4 个快捷动作按钮 `.gml-actions`（`margin-top: 34px; display: flex; flex-direction: column; gap: 2px;`；每项 `height: 26px; gap: 9px; font: 400 13px/1 var(--gml-font); color: var(--gml-fg-muted);`，含 `14×14px` `stroke-width="1.4"` 细线内联 SVG 图标，点击 1.6s 内临时切为已确认文案）：
  - `Copy spec`（对话提示框图标）→ `Copied spec`
  - `Copy doc`（双页重叠图标）→ `Copied doc`
  - `Plain text`（折角文档横线图标）→ `Plain text ready`
  - `View source`（`</>` 代码图标）→ `Source opened`

---

## 4. 光学折射液态玻璃胶囊算法与弹簧物理

### 4.1 离屏文字纹理与胶囊几何
- 创建同 DPR（上限 `2`）的离屏 2D `<canvas>`，尺寸为 `(wrapW + 48) × (wrapH + 48)`。仅在初始化、字体 `document.fonts.ready`、主题切换、选中项变化或窗口缩放时重绘一次：先用 `--gml-bg` 填底，再逐行按真实 DOM `.gml-item-label` 的 `getBoundingClientRect()` 坐标、字号、字重与颜色绘制 13 行文字并上传至 WebGL2 纹理。
- 浮点行索引 `fIdx ∈ [0, 12]` 线性插值对应行中心 `cy` 与文字宽度 `labelW`，静止宽度 `restW = max(labelW + 28, 78)`。
- 随膨胀系数 `swell ∈ [0, 1]` 连续计算胶囊尺寸：
  - 高度：`restH = rowH + 10`（`35px`），`swollenH = rowH * 2.35`（`58.75px`），`curH = lerp(restH, swollenH, swell)`；
  - 宽度：`swollenW = max(sim.w + 8, 118)`，`curW = lerp(sim.w, swollenW, swell)`；
  - 中心：`leftX = -3.0 * swell`，`cx = 24 + leftX + curW * 0.5`，`cy = 24 + sim.y`；
  - 圆角：`radius = lerp(12, curH * 0.5, swell)`（静止态 `12px` 柔润药丸，高速膨胀态演化为全圆润胶囊）。

### 4.2 WebGL2 凸透镜折射与 RGB 色散片元着色器（附 Canvas 2D 降级）
- 计算圆角矩形有向距离场 `d = sdRoundBox(p - uCenter, uHalf, r)`：
  - `d > 1.0`：按向下偏移 `(0, 3.5 + 2.5 * uSwell)` 渲染柔和环境投影 `exp(-max(sd, 0) * 0.20)`，其余区域完全透明露出 Crisp DOM 文字。
  - `d <= 1.0`：
    - 数值梯度求向外法线 `n = normalize(grad(sdRoundBox))`；
    - 边缘倒角带宽 `bevelW = mix(7.5, 14.5, uSwell)`，边缘深度 `edge = clamp(max(-d, 0) / bevelW, 0, 1)`，斜率 `slope = pow(1 - edge, 2.2)`；
    - 中心凸透镜微放大 `centerMag = 1.024 + 0.038 * uSwell`，`basePos = uCenter + rel / centerMag`；
    - 边缘径向位移 `dispMag = slope * mix(1.3, 5.6, uSwell)`，按三通道折射率分别采样离屏纹理：
      - `posR = basePos - n * dispMag * mix(0.95, 0.84, uSwell)`
      - `posG = basePos - n * dispMag * 1.00`
      - `posB = basePos - n * dispMag * mix(1.05, 1.19, uSwell)`
    - 静止态叠加轻度 5 点柔焦（`frostBlur = mix(0.45, 0.05, uSwell)`）与磨砂底色（深色 `mix(0.54, 0.16, uSwell)` 灰雾，浅色 `mix(0.72, 0.28, uSwell)` 白雾），膨胀时转为通透澄澈水滴并增强文字亮度；
    - 叠合各向异性菲涅尔高光环（左上 `(-0.58, -0.81)` 与底部 `(0.28, 0.96)` 偏亮）与 `1.45px` 脆亮轮廓高光线。

### 4.3 固定步长弹簧物理与交互（`dt = 1/240`）
- `lensY`：`k = 260, c = 21`；`lensW`：`k = 300, c = 26`；`alpha`：`k = 340, c = 30`；
- `swell` 目标：`clamp(Math.abs(vy) / 300, 0, 1)`，上升 `k = 320, c = 24`，回落 `k = 135, c = 20`；
- 所有通道位置误差 `< 0.001` 且速度 `< 0.005` 时立即停帧；
- 悬停门控 `@media (hover: hover) and (pointer: fine)` 驱动悬停滑行，移出列表回落当前选中项；点击左项更新选中态并同步切换右栏大纲活跃项；支持触屏纵滑擦洗、`↑ / ↓ / Home / End` 键盘导航、`:focus-visible` 焦点环与 `prefers-reduced-motion: reduce` 静态切换降级。

---

## 5. URL 确定性截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?active=0..12`：左栏默认选中索引（默认 `0`）。
- `?lens=<float>`：定格透镜中心至指定浮点行索引（支持小数跨行，如 `7.45` 跨覆 `Segmented bar` 与 `Scrubber`）。
- `?swell=0..1`：定格透镜膨胀与折射强度（`0` 为静止磨砂药丸，`0.92` 为高速膨胀光学折射态）。
- **主封面参数**：`?active=0&lens=7.45&swell=0.92&theme=dark`，视口 **`640×400`**（2× 输出 `1280×800`）。
