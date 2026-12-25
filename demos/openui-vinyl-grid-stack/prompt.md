# 唱片网格到 3D 透视叠层切换（Vinyl Grid to 3D Stack）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Vinyl Grid to 3D Stack`（`https://github.com/21ar/open-ui/blob/main/guides/shots/1419/DESIGN.md`）的可见交互技法独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT）。全文 100% 中性原创品牌与文案，严禁出现原 App 商标、真实专辑封面或手机边框。

## 1. 字体加载与命名规范

- Google Fonts `<link>`（含 `preconnect` 与 `&display=swap`）：
  - `Inter:wght@400;500;600;700`
  - `JetBrains+Mono:wght@400;500`
- 所有 CSS 类名一律以 `.vgs-` 为前缀，所有 CSS 自定义属性一律以 `--vgs-` 为前缀；包含 `[hidden] { display: none !important; }`。
- 字体变量：`--vgs-font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`、`--vgs-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`。
- 在 `<body>` 顶部放 `.vgs-sr-only` 隐藏预热节点（覆盖 `Inter` 400/500/600/700 与 `JetBrains Mono` 400/500），并在脚本启动调用 `document.fonts.load(...)` 加载这 6 档字重。
- 每一条声明 `font-variant-numeric: tabular-nums;` 的规则体内必须附 `/* tnum-checked: verified clean separator spacing */`。

## 2. 三层双主题色板与初始化脚本

`<head>` 同步内联脚本仅读取 `?theme=light|dark`（严禁 `?scheme=`）与 `?static=1`，并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件在未显式指定 `data-theme` 时同步 `colorScheme`。CSS 按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义：

**浅色（Light）**：
- `--vgs-bg: #E6EBF1`、`--vgs-bg-glow: radial-gradient(ellipse 85% 75% at 50% 44%, #F4F7FB 0%, #DCE3EC 100%)`
- `--vgs-surface: rgba(255, 255, 255, 0.80)`、`--vgs-surface-solid: #F8FAFC`、`--vgs-seg-bg: rgba(15, 23, 42, 0.065)`、`--vgs-seg-pill: #FFFFFF`
- `--vgs-border: rgba(15, 23, 42, 0.09)`、`--vgs-fg: #111827`、`--vgs-fg-muted: #4B5563`、`--vgs-fg-subtle: #5B6472`
- `--vgs-dot-idle: rgba(15, 23, 42, 0.22)`、`--vgs-dot-active: #111827`、`--vgs-focus: #2563EB`
- `--vgs-shadow-shell: 0 24px 54px -16px rgba(15, 23, 42, 0.14), 0 4px 12px -2px rgba(15, 23, 42, 0.06)`
- `--vgs-shadow-sleeve: 0 18px 34px -10px rgba(15, 23, 42, 0.26), 0 4px 10px -2px rgba(15, 23, 42, 0.13)`
- `--vgs-shadow-sleeve-active: 0 26px 48px -12px rgba(15, 23, 42, 0.36), 0 8px 18px -4px rgba(15, 23, 42, 0.18)`
- `--vgs-stage-floor: radial-gradient(ellipse 64% 30% at 50% 84%, rgba(15, 23, 42, 0.10) 0%, rgba(15, 23, 42, 0) 74%)`

**深色（Dark）**：
- `--vgs-bg: #0B0D12`、`--vgs-bg-glow: radial-gradient(ellipse 85% 75% at 50% 44%, #171C28 0%, #090B10 100%)`
- `--vgs-surface: rgba(20, 24, 34, 0.86)`、`--vgs-surface-solid: #141822`、`--vgs-seg-bg: rgba(255, 255, 255, 0.07)`、`--vgs-seg-pill: #283044`
- `--vgs-border: rgba(255, 255, 255, 0.10)`、`--vgs-fg: #F3F5FA`、`--vgs-fg-muted: #A3AEBF`、`--vgs-fg-subtle: #8C98AD`
- `--vgs-dot-idle: rgba(255, 255, 255, 0.24)`、`--vgs-dot-active: #F3F5FA`、`--vgs-focus: #60A5FA`
- `--vgs-shadow-shell: 0 28px 64px -14px rgba(0, 0, 0, 0.74), 0 6px 16px rgba(0, 0, 0, 0.44)`
- `--vgs-shadow-sleeve-active: 0 32px 58px -10px rgba(0, 0, 0, 0.84), 0 10px 22px rgba(0, 0, 0, 0.54)`
- `--vgs-stage-floor: radial-gradient(ellipse 64% 30% at 50% 84%, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0) 74%)`

## 3. 容器与三段式布局几何

- **外舞台 `.vgs-viewport`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--vgs-bg-glow); overflow-x: clip;`
- **主外壳 `.vgs-shell`**：桌面 `width: 100%; max-width: 752px; height: 468px; border-radius: 24px; background: var(--vgs-surface); border: 1px solid var(--vgs-border); box-shadow: var(--vgs-shadow-shell); display: flex; flex-direction: column; overflow: hidden; backdrop-filter: blur(18px);`（窄屏 `≤560px`：`height: 516px; border-radius: 20px;`）。
- **顶栏 `.vgs-header`**（`height: 54px; padding: 0 20px; grid-template-columns: 1fr auto 1fr; border-bottom: 1px solid var(--vgs-border);`）：
  - 左：18×18 黑胶微图标 + `CRATE`（`12px; 600; uppercase; letter-spacing: 0.11em`）+ 等宽计数胶囊 `.vgs-counter`（如 `02 / 06`，`JetBrains Mono 11px; tabular-nums`）。
  - 中：分段切换器 `.vgs-segmented`（`Grid` / `3D Stack` 两枚按钮，内置弹簧滑动白色胶囊 `.vgs-seg-pill`，`k=340, d=28`）。
  - 右：键盘提示 `<kbd class="vgs-kbd">G</kbd> Toggle`（窄屏隐藏）。
- **中央 3D 透视舞台 `.vgs-stage`**：`flex: 1; position: relative; overflow: hidden; perspective: 1120px; perspective-origin: 50% 50%; touch-action: none;`；内置柔和地面投影层 `.vgs-stage-floor`。
- **底栏 `.vgs-footer`**（`height: 58px; padding: 0 20px; border-top: 1px solid var(--vgs-border);`）：
  - 左：10px 专辑色点 + 专辑标题（`14px; 600`）与艺术家（`12px; 500`）同行基线对齐，下方等宽参数行（`VGS-02 · 2025 · 44:08 · Electronic`，`JetBrains Mono 11px; tabular-nums`）。
  - 右：`‹` 上一张按钮 + 6 枚胶囊圆点指示器 `.vgs-dots`（当前项宽 `20px`）+ `›` 下一张按钮。

## 4. 六张原创瑞士/包豪斯几何 SVG 唱片封套与仿真黑胶 LP

每个共享元素按钮 `.vgs-card` 基准尺寸为桌面 `188×188px`（窄屏 `132–150px`），内含底层的黑胶唱片 `.vgs-disc-wrap`（`inset: 4px; z-index: 1`）、顶层的正方形唱片封套 `.vgs-sleeve-face`（`border-radius: 7px; z-index: 2`，带 `::before` 压痕脊线与纸板微光高光）以及 Grid 模式下方渐显的标题/艺人文字 `.vgs-card-caption`。

**6 张专辑数据与内联 SVG 构图（`viewBox="0 0 240 240"`）**：

| # | 专辑名 / 艺人 | 编号 / 年 / 时长 / 风格 | 配色与包豪斯构图 |
|---:|---|---|---|
| 0 | `Solaris Echo` / `Maren Lind` | `VGS-01 · 2024 · 38:14 · Ambient Jazz` | 暖米纸底 `#F7F0E4→#E7D8C3` + 底部深咖色带 `#231915`；赤陶大圆日 `#E67753→#B9462E`（左下四分之一切赭金 `#E8A95B`）+ 左上深咖空心圆环与双水平网格线。 |
| 1 | `Nocturne Drift` / `Koji Sato`（默认焦点） | `VGS-02 · 2025 · 44:08 · Electronic` | 深夜靛蓝渐变底 `#0B132B→#132247→#091024`；右侧同心轨道细环（带青色轨道点）与钴青发光球体 `#7DD3FC→#2563EB→#172554`，左侧 4 条渐隐天青声波胶囊条 `#38BDF8`；底标 `NOCTURNE ARCHIVE · 2025`。 |
| 2 | `Kuro Moss` / `Hana Vermeer` | `VGS-03 · 2023 · 41:52 · Post-Classical` | 深松绿底 `#172B20→#0E1C14`；双交错包豪斯拱门（苔绿 `#2E5E45` 与鼠尾草绿 `#7FA98B`）配右上浅雾白圆 `#E3ECE3`、左上淡绿方格与垂直中轴细线。 |
| 3 | `Amber Tape` / `Tomasz Novak` | `VGS-04 · 2024 · 36:40 · Analog Dub` | 深胡桃底 `#29150C→#190D07` 斜切焦橙色块 `#B84314`；双开盘磁带盘（琥珀金 `#F59E0B` 与奶油金 `#FDE68A` 同心圆）由两条绷紧的斜向磁带细线相连。 |
| 4 | `Glacier Mono` / `Sora Albers` | `VGS-05 · 2025 · 47:20 · Minimal Synth` | 冰灰白底 `#F1F5F9→#DCE4EE`；5 层阿伯斯风格逐级嵌套透视矩形（`#CBD5E1 → #94A3B8 → #475569 → #1E293B → #F8FAFC`）与顶角透视引线。 |
| 5 | `Crimson Pulse` / `Nadia Sol` | `VGS-06 · 2024 · 39:05 · Neo-Soul` | 深勃艮第底 `#2D0C17→#19060D`；左侧 3 根高低错落玫红圆角声柱（`#881337`/`#BE123C`/`#F43F5E`），右侧亮玫红圆 `#E11D48` 叠浅粉新月 `#FFE4E8` 与暗红圆心。 |

**仿真黑胶 LP（`buildDiscSvg`，`viewBox="0 0 240 240"`）**：
- 暗炭黑径向渐变碟面（`#14151A → #0D0E12 → #1B1D24 → #08090C`）+ 对向双楔形各向异性白光反光 + `r=104` 至 `r=48` 间距 `3.2` 的 18 道同心微音轨（含 2 道曲目间较亮停顿环）。
- 中央 `r=41` 纸质圆标匹配每张专辑色系，印 `SIDE A` 与编号 `VGS-01..06`，中心 `r=6.2` 暗黑轴孔带微高光描边。
- 当 `vinyl = 1`（3D 叠层焦点）时，黑胶碟沿右轴滑出 `0.54 × cardSize` 并旋 `12deg`，完整露出轴孔与半面音轨；切换至非焦点或 Grid 模式时平滑收回封套内。

## 5. 双视图坐标与共享元素弹簧物理

所有 6 张封套共用统一弹簧引擎：**刚度 `k = 270`、阻尼 `d = 25`**，切换 `Grid ↔ 3D Stack` 时按距当前焦点的索引距离 `|i - active| × 24ms` 错峰启动；同视图内翻阅唱片延迟 `0ms`。运动中途随时可打断，保留当前速度平滑重定向。

- **平面 3×2 网格（`view === 'grid'`）**：
  - `col = i % 3`、`row = Math.floor(i / 3)`；桌面 `scale = 0.67`、`colStep = Math.min(176, (w - 110) / 3)`、`rowStep = 162`；`x = (col - 1) * colStep`、`y = (row - 0.5) * rowStep - 12`、`z = 0`、`rx = 0`、`ry = 0`、`vinyl = 0`、`cap = 1`。
  - 窄屏（`<520px`）保持 3×2 网格，`scale = 0.68`、`colStep = Math.min(112, (w - 28) / 3)`、`rowStep = 148`。
- **倾斜 3D 透视唱片箱叠层（`view === 'stack'`，偏移 `d = i - active`）**：
  - **焦点封套（`d === 0`）**：桌面 `x = -58, y = 12, z = 92, scale = 1.03, rotateX = 10deg, rotateY = -12deg, vinyl = 1, blur = 0, zIndex = 40`（窄屏 `x = -28, z = 68, scale = 0.98`）。
  - **左侧已翻过封套（`d < 0`，`ad = -d`）**：桌面 `x = -236 - (ad - 1) * 28`、`y = 20 - (ad - 1) * 18`、`z = -12 - (ad - 1) * 54`、`scale = max(0.56, 0.87 - (ad - 1) * 0.065)`、`rotateX = min(44, 18 + (ad - 1) * 6)`、`rotateY = min(50, 30 + (ad - 1) * 5.5)`、`blur = ad >= 3 ? (ad - 2) * 0.55 : 0`、`zIndex = 32 - ad * 4`。
  - **右侧叠层封套（`d > 0`）**：桌面 `x = 214 + (d - 1) * 30`、`y = -14 - (d - 1) * 18`、`z = -14 - (d - 1) * 56`、`scale = max(0.56, 0.88 - (d - 1) * 0.065)`、`rotateX = min(44, 21 + (d - 1) * 5.5)`、`rotateY = max(-52, -33 - (d - 1) * 5.5)`、`blur = d >= 3 ? (d - 2) * 0.55 : 0`、`zIndex = 31 - d * 4`。

## 6. 交互、无障碍与零空转 rAF 门禁

- **视图与选片交互**：点击顶部 `Grid` / `3D Stack` 分段器或按 `G` 键错峰切换视图；在 Grid 模式点击任一封套即以该专辑为焦点飞入 3D Stack；在 3D Stack 模式支持点击两侧叠层封套、横/纵向指针拖拽（实时跟手倾斜，超过 `42px` 阈值松手翻页）、滚轮防抖翻页、底栏圆点/前后按钮及方向键（`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`）。
- **无障碍**：所有封套与控制钮均为原生 `<button>`，支持 `Tab` 导航、`Enter`/`Space` 激活与高对比 `:focus-visible` 外框，底栏元数据带 `aria-live="polite"`。
- **零空转门禁**：初始挂载同步落位（0 `rAF`）；`?static=1` 或 `prefers-reduced-motion: reduce` 禁用弹簧循环直接落位；动态运行收敛后立即清空 `rafId` 停止回调，无任何无限 CSS `@keyframes`。

## 7. URL 参数与封面验证

- 支持 `?theme=light|dark`、`?static=1`、`?view=grid|stack`（默认 `stack`）、`?active=0..5`（默认 `1`，即 `Nocturne Drift`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?view=stack&active=1&static=1`，浅色主题。
