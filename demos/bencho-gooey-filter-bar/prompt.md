# 液态粘连筛选栏（Gooey Metaball Filter Bar）

基于真实 SVG 滤镜 `<feGaussianBlur>` + `<feColorMatrix>` 构建的液态融球筛选栏（技法复刻 Bencho Finds · *Gooey filter bar*，原设计 Albia，`https://bencho.dev/finds/albiahossain-gooey-filter-bar`，代码、图标与 24 项工作室作品集全部 100% 原创自写，MIT）：左侧深色墨滴结果胶囊与右侧 5 枚工作室筛选芯片（`Motion`、`Glass`、`3D`、`Shaders`、`Audio`）同列排布。点击芯片后，墨滴以固定步长物理弹簧（`k = 300, d = 24, dt = 1/240`）飞入结果胶囊，穿过 SVG 融球液桥黏连融合、动态撑宽胶囊展示已选标签与 `Reset` 钮，同时左侧垂直滚轮计数器将匹配数滚至新值（如 `24 → 11 → 5`）；点击胶囊内的已选标签或 `Reset` / `Esc`，液滴则从胶囊右端拉丝分裂并弹回原位。下方配套 3 列中性工作室作品卡片网格实时联动筛选与空态恢复。

请产出**单个自包含 HTML 文件**（除 Google Fonts `<link>` 外零外部依赖、零外链图片与图标），严格还原以下双层架构、配色、SVG 滤镜矩阵、弹簧参数、数据集与 URL 确定性状态。

---

## 1. 字体、命名与合规门禁

- 顶部 HTML 注释双语署名 `Bencho Finds · Gooey filter bar（原设计 Albia）`（`https://bencho.dev/finds/albiahossain-gooey-filter-bar`）及 MIT 原创声明。
- `<head>` 使用 `<link rel="preconnect">` 与固定字重 Google Fonts（禁用可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1×1px` 不可见预热节点 `.gfb-prewarm` 覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500`，并在脚本中调用 `document.fonts.load(...)` 完成后刷新胶囊测量宽度。
- 字体栈：
  - `--gfb-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--gfb-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`
- 所有 CSS 类名前缀 `.gfb-`，所有 CSS 自定义属性前缀 `--gfb-`。
- 全局声明 `[hidden] { display: none !important; }`；所有含 `tabular-nums` 的样式规则必须紧附注释 `/* tnum-checked: verified clean separator spacing */`。
- 静止收敛后、`?static=1` 或 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF`。

---

## 2. 三层深浅双主题（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（严禁 `?scheme=`）并写入 `document.documentElement.dataset.theme`；脚本同时监听 `window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`，无显式 `?theme=` 时实时跟随系统外观。CSS 采用三层主题覆盖（默认浅色 `:root` → `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` → `:root[data-theme="dark"] { ... }`）。

- **浅色主题（默认）**：
  - `--gfb-bg: #F4F4F6`、`--gfb-surface: #FFFFFF`、`--gfb-surface-subtle: #ECECF0`、`--gfb-surface-hover: #FAFAFC`
  - `--gfb-border: rgba(18, 18, 24, 0.09)`、`--gfb-border-strong: rgba(18, 18, 24, 0.18)`
  - `--gfb-fg: #141418`、`--gfb-fg-secondary: #52525E`、`--gfb-fg-muted: #6C6C7A`
  - 结果墨滴胶囊：`--gfb-pill-bg: #121216`、`--gfb-pill-fg: #FFFFFF`、`--gfb-pill-muted: rgba(255, 255, 255, 0.64)`、`--gfb-pill-tag-bg: rgba(255, 255, 255, 0.14)`、`--gfb-pill-tag-hover: rgba(255, 255, 255, 0.24)`、`--gfb-pill-divider: rgba(255, 255, 255, 0.16)`、`--gfb-pill-shadow: 0 8px 22px rgba(14, 14, 20, 0.18), 0 2px 6px rgba(14, 14, 20, 0.10)`
  - 筛选芯片：`--gfb-chip-bg: #FFFFFF`、`--gfb-chip-shadow: 0 1px 2px rgba(18, 18, 24, 0.06), 0 0 0 1px rgba(18, 18, 24, 0.08)`
  - 作品卡与标本区：`--gfb-card-bg: #FFFFFF`、`--gfb-specimen-bg: #F7F7FA`、`--gfb-specimen-stroke: #2A2A34`、`--gfb-specimen-muted: rgba(42, 42, 52, 0.22)`、`--gfb-tag-bg: #F1F1F5`、`--gfb-tag-active-bg: #18181D`、`--gfb-tag-active-fg: #FFFFFF`、`--gfb-focus: #2563EB`
- **深色主题**：
  - `--gfb-bg: #0D0E11`、`--gfb-surface: #16171C`、`--gfb-surface-subtle: #1D1F26`、`--gfb-surface-hover: #21232B`
  - `--gfb-border: rgba(255, 255, 255, 0.09)`、`--gfb-border-strong: rgba(255, 255, 255, 0.18)`
  - `--gfb-fg: #F4F4F7`、`--gfb-fg-secondary: #A6A6B4`、`--gfb-fg-muted: #868696`
  - 反转高对比雪花石膏胶囊：`--gfb-pill-bg: #F2F2F5`、`--gfb-pill-fg: #111115`、`--gfb-pill-muted: rgba(17, 17, 21, 0.62)`、`--gfb-pill-tag-bg: rgba(17, 17, 21, 0.10)`、`--gfb-pill-tag-hover: rgba(17, 17, 21, 0.18)`、`--gfb-pill-divider: rgba(17, 17, 21, 0.14)`、`--gfb-pill-shadow: 0 10px 26px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.30)`
  - 筛选芯片：`--gfb-chip-bg: #181920`、`--gfb-card-bg: #15161B`、`--gfb-specimen-bg: #1B1C23`、`--gfb-specimen-stroke: #D8D8E4`、`--gfb-specimen-muted: rgba(216, 216, 228, 0.22)`、`--gfb-tag-bg: #22242C`、`--gfb-tag-active-bg: #ECECF2`、`--gfb-tag-active-fg: #111115`、`--gfb-focus: #60A5FA`

---

## 3. 几何构图、双层 SVG 融球机制与物理弹簧

- **页面容器 `.gfb-shell`**：`max-width: 744px; margin: 0 auto; padding: 26px 24px 28px;`（移动端 `≤ 640px` 收紧为 `padding: 18px 16px 28px`）。
- **顶部极简标题行 `.gfb-header`**（`margin-bottom: 18px`）：
  - 左：`Studio Index`（`16px / 600 / -0.02em`）+ 旁注 `SVG Metaball Filter`（`JetBrains Mono 11px`）。
  - 右：键盘键帽提示 `<kbd>Tab</kbd> <kbd>Enter</kbd> <kbd>Esc</kbd> clear`（`≤ 640px` 隐藏）。
- **核心技法：双层同步 SVG 液态融球栏 `.gfb-bar-stage`**（`min-height: 44px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 22px`）：
  - **SVG 滤镜定义（隐藏 `<svg class="gfb-svg-defs">`）**：
    ```xml
    <filter id="gfb-goo" x="-20%" y="-80%" width="140%" height="260%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="7.5" result="blur"/>
      <feColorMatrix in="blur" mode="matrix" values="
        1 0 0 0 0
        0 1 0 0 0
        0 0 1 0 0
        0 0 0 21 -8.8" result="goo"/>
      <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
    </filter>
    ```
  - **Layer 0 阴影代理层**（`.gfb-pill-shadow-proxy` 与 `.gfb-drop-shadow-proxy`）：在滤镜外投射多层柔和阴影 `--gfb-pill-shadow`，避免阴影干扰透明通道阈值。
  - **Layer 1 融球墨滴层 `.gfb-goo-layer`**（`position: absolute; inset: -22px -28px; z-index: 1; pointer-events: none;`）：仅容纳纯色实心几何体 `.gfb-goo-pill`（`height: 42px; border-radius: 999px; background: var(--gfb-pill-bg)`）与飞行中的 `.gfb-goo-drop`（`height: 40px; border-radius: 999px`）。当存在飞行液滴或 `?mid=1` 定格态时设置 `data-goo="active"` 启用 `filter: url(#gfb-goo)`；全部静止后恢复 `data-goo="idle"` 保持边缘绝对锐利。
  - **Layer 2 锐利前景胶囊 `.gfb-pill`**（`height: 42px; z-index: 3; padding: 0 15px`）：与 `.gfb-goo-pill` 同宽同步，承载无模糊锐利内容：
    1. **垂直滚轮计数器 `.gfb-odometer`**：十位与个位各为 `18px` 高 `overflow: hidden` 滚轴（`0–9` 竖排，JetBrains Mono `13.5px / 500`，`tabular-nums`），由固定步长弹簧驱动；小于 `10` 时十位槽宽度平滑折叠至 `0`，右侧跟随 `results`（计数为 `1` 时切 `result`）。
    2. 有已选筛选时显示 `1px × 16px` 竖分隔线、可点击移除的已选标签胶囊 `.gfb-active-tag`（`height: 26px; padding: 0 7px 0 9px; border-radius: 999px`，带 `×` 图标）与 `Reset` 清除按钮。
  - **可用芯片区 `.gfb-chip-tray`**（`gap: 8px; z-index: 2`）：每枚芯片 `height: 40px; padding: 0 14px 0 12px; border-radius: 999px; font-size: 13px; font-weight: 500`，配 `14×14` 原创线性 SVG 图标；`pointerdown` 即刻 `scale(0.95)`。
  - **Layer 3 飞行文字层 `.gfb-fly-layer`**（`z-index: 4`）：在墨滴上方同步渲染未受模糊滤镜影响的锐利芯片文字与图标，入舱时平滑淡出，出舱时平滑显现。
  - **固定步长物理弹簧引擎**：`SPRING_K = 300, SPRING_D = 24, FIXED_DT = 1/240`，同步驱动：① 胶囊宽度；② 液滴 2D 坐标 `(x, y)`、宽度及与速度成正比的轻微拉伸（`scaleX ∈ [1, 1.16]`, `scaleY ∈ [0.88, 1]`）；③ 剩余芯片 FLIP 位移补位；④ 滚轮十位/个位。所有弹簧收敛（位置误差 `< 0.12px`、速度 `< 0.4`）后立即停止 `rAF`。

---

## 4. 5 枚筛选芯片与 24 项工作室作品集（AND 多选交集）

5 枚筛选芯片固定顺序：`Motion`（`motion`）、`Glass`（`glass`）、`3D`（`3d`）、`Shaders`（`shaders`）、`Audio`（`audio`）。

24 项中性工作室作品（保证总数 `24`、`Motion` = `11`、`Motion + 3D` = `5`、`Motion + Glass` = `5`、`Motion + 3D + Glass` = `1`）：

1. `#01` Orbital Spring Dial — `motion, 3d, glass` — `120 Hz`（orbital 轨道圆环线图）
2. `#02` Parallax Depth Stack — `motion, 3d, shaders` — `60 fps`（stack 斜切层叠卡片线图）
3. `#03` Kinetic Sound Cube — `motion, 3d, audio` — `48 kHz`（cube 等轴线框立方体+声波线）
4. `#04` Inertial Card Tilt — `motion, 3d` — `k=300`（tilt 透视网格平面线图）
5. `#05` Magnetic Ribbon Fold — `motion, 3d` — `d=24`（ribbon 双正弦丝带线图）
6. `#06` Refractive Sheet Blur — `motion, glass, shaders` — `18 px`（lens 双折射重叠圆镜）
7. `#07` Acoustic Frosted Dock — `motion, glass, audio` — `-14 dB`（dock 胶囊工具栏线图）
8. `#08` Caustic Edge Drawer — `motion, glass` — `240 Hz`（prism 三棱镜折射线图）
9. `#09` Liquid Lens Switch — `motion, glass` — `0.28 s`（orbital）
10. `#10` Harmonic Field Mesh — `motion, shaders, audio` — `64 bin`（wave 三层波纹线图）
11. `#11` Phase Ripple Meter — `motion, shaders, audio` — `0.4 ms`（pulse 垂直频谱条）
12. `#12` Isometric Glass Loupe — `glass, 3d` — `1.45 n`（lens）
13. `#13` Specular Bezel Frame — `glass, 3d` — `22 deg`（stack）
14. `#14` Chromatic Fresnel Ring — `glass, shaders` — `420 nm`（prism）
15. `#15` Resonant Glass Chime — `glass, audio` — `440 Hz`（dock）
16. `#16` Frosted Elevation Card — `glass` — `12 px`（tilt）
17. `#17` Wireframe Torus Field — `3d, shaders` — `32 seg`（cube）
18. `#18` Normal Map Relief — `3d, shaders` — `8 bit`（ribbon）
19. `#19` Spatial Panning Stage — `3d, audio` — `360°`（orbital）
20. `#20` Spectral Moire Grid — `shaders, audio` — `16 ch`（wave）
21. `#21` Halftone Contour Map — `shaders` — `4x4`（prism）
22. `#22` Signed Distance Pill — `shaders` — `sdf`（lens）
23. `#23` Formant Step Sequencer — `audio` — `118 bpm`（pulse）
24. `#24` Granular Tape Scrub — `audio` — `24 bit`（dock）

**作品卡片网格 `.gfb-grid`**：桌面 `repeat(3, minmax(0, 1fr))`、`gap: 12px`（`≤ 640px` 切 2 列，`≤ 360px` 切 1 列）。上方元信息栏 `.gfb-grid-meta` 左显当前激活组合（如 `MOTION` 或 `MOTION + 3D`），右显等宽比例 `11 / 24`。每卡 `border-radius: 14px; padding: 8px`，含 `68px` 高圆角 `8px` 单色矢量标本区（左上 `#编号`、右上等宽参数指标）、`13px / 500` 单行省略标题与标签胶囊（命中已选筛选的标签切为高对比实底 `--gfb-tag-active-bg`）。无匹配时展示居中空态卡与一键 `Reset filters` 按钮。

---

## 5. 键盘无障碍与 URL 确定性参数

- 键盘支持：`Tab` 遍历所有芯片、已选移除按钮与 `Reset`，`Enter`/`Space` 触发融合或分裂，`Escape` 一键清空全部筛选（避开 `e.isComposing`）；`aria-live="polite"` 播报筛选变更结果；清晰 `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 关闭滤镜与弹簧位移改为即时切换。
- URL 参数：
  - `?filters=motion,3d`：初始化激活筛选（逗号分隔）。
  - `?mid=1`（或 `?mid=3d`）：将最后一枚指定筛选定格在距离结果胶囊右侧 `8.5px` 的液态融球颈桥瞬间（开启 `#gfb-goo` 滤镜并配齐阴影代理与锐利标签，零空转 `rAF`）。
  - `?static=1`：跳过所有入场与弹簧动画，直接定格终态。
  - `?theme=light|dark`：强制浅色或深色主题。
- **主封面参数**：`?filters=motion,3d&mid=1&static=1`，视口 **`800×500`**（DPR `1.6` 输出 `1280×800`）。
