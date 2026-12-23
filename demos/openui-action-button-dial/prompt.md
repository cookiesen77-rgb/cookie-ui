# 硬件快捷键轮盘分配器（Hardware Action Key Dial Assigner）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Action Button Assign Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0793/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现任何原 App 品牌名、设备名或系统状态栏/手机外框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
- 含 `.sr-only` 四档字重预热节点与脚本启动 `document.fonts.load(...)`。若开启 `tabular-nums`，必须在同规则体内注 `/* tnum-checked: verified clean separator spacing */`。

## 2. 双主题色板与令牌

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁读取 `?scheme=`**）与 `?static=1`。类名前缀 `.abd-`（**严禁使用 `.ab-`**）。

**深色 (`dark`)**：
- `--bg: #08090C`、`--card: #0E1015`、`--card-border: rgba(255, 255, 255, 0.10)`
- `--rail-base: #191B21`、`--rail-edge: #272A33`、`--rail-hi: rgba(255, 255, 255, 0.14)`、`--rail-lo: rgba(0, 0, 0, 0.72)`
- `--bezel-bg: #14161B`、`--bezel-groove: #090A0D`、`--bezel-border: rgba(255, 255, 255, 0.16)`
- `--fg: #F6F7FA`、`--fg-muted: #989FA9`、`--fg-subtle: #666D79`
- `--pill-bg: rgba(255, 255, 255, 0.09)`、`--pill-bg-hover: rgba(255, 255, 255, 0.14)`、`--pill-border: rgba(255, 255, 255, 0.14)`
- `--nav-bg: rgba(255, 255, 255, 0.08)`、`--nav-bg-hover: rgba(255, 255, 255, 0.14)`
- `--dot-idle: rgba(255, 255, 255, 0.26)`、`--dot-active: #FFFFFF`、`--side-icon: #E2E8F0`、`--vignette: rgba(14, 16, 21, 0.88)`
- `--focus-ring: rgba(249, 105, 30, 0.55)`、`--shadow: 0 24px 56px -14px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.40)`
- 默认强调变量：`--abd-accent: #F9691E`、`--abd-glow: rgba(249, 105, 30, 0.42)`

**浅色 (`light`)**：
- `--bg: #ECEEF3`、`--card: #F7F8FB`、`--card-border: rgba(15, 23, 42, 0.10)`
- `--rail-base: #D9DDE6`、`--rail-edge: #C3C9D6`、`--rail-hi: rgba(255, 255, 255, 0.86)`、`--rail-lo: rgba(15, 23, 42, 0.16)`
- `--bezel-bg: #E4E7EE`、`--bezel-groove: #C9CFD9`、`--bezel-border: rgba(15, 23, 42, 0.18)`
- `--fg: #111827`、`--fg-muted: #525B6B`、`--fg-subtle: #7A8394`
- `--pill-bg: rgba(15, 23, 42, 0.06)`、`--pill-bg-hover: rgba(15, 23, 42, 0.10)`、`--pill-border: rgba(15, 23, 42, 0.12)`
- `--nav-bg: rgba(15, 23, 42, 0.06)`、`--nav-bg-hover: rgba(15, 23, 42, 0.11)`
- `--dot-idle: rgba(15, 23, 42, 0.22)`、`--dot-active: #111827`、`--side-icon: #1E293B`、`--vignette: rgba(247, 248, 251, 0.84)`
- `--focus-ring: rgba(234, 88, 12, 0.45)`、`--shadow: 0 20px 44px -14px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06)`

## 3. 页面布局与精确几何

- **居中舞台 `.abd-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **主卡片 `.abd-card`**：`position: relative; width: 100%; max-width: 356px; height: 432px; border-radius: 28px; background: var(--card); border: 1px solid var(--card-border); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; padding: 16px 20px 18px; overflow: hidden; user-select: none;`
- **底层背景光晕与金属脊柱**：
  1. `.abd-aura`：`position: absolute; inset: -30px -20px 70px; background: radial-gradient(circle at 50% 44%, var(--abd-glow) 0%, transparent 66%);`
  2. `.abd-chassis-stage`：`position: absolute; top: 0; bottom: 0; left: 50%; width: 104px; margin-left: -52px; perspective: 900px;`
     - 内含 `.abd-spine`（`width: 92px; height: 100%; margin: 0 auto;`，横向拉丝金属 7 阶渐变 `var(--rail-lo) 0%, var(--rail-edge) 7%, var(--rail-base) 26%, var(--rail-hi) 50%, var(--rail-base) 74%, var(--rail-edge) 93%, var(--rail-lo) 100%` + 左右 `1px solid var(--card-border)`）
     - 内叠 `.abd-spine-sheen` 柔光带与 `.abd-spine-fade` 纵向首尾暗角渐隐（`linear-gradient(180deg, var(--vignette) 0%, transparent 17%, transparent 56%, var(--card) 93%)`）。
- **顶栏 `.abd-topbar`**（`height: 28px; display: flex; align-items: center; justify-content: space-between;`）：
  - 左：`.abd-kicker`（`7px` 发光圆点 `var(--abd-accent)` + `HARDWARE KEY`，`11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--fg-muted)`）
  - 右：`<` / `>` 两枚 `28×28` 圆形导航按钮 `.abd-nav-btn`（`gap: 6px`，边界态 `aria-disabled="true"` 降透明度至 `0.36`）。
- **中部立体硬件快捷键轮盘 `.abd-dial-viewport`**（`width: calc(100% + 40px); margin: 2px -20px 0; height: 162px; display: flex; align-items: center; justify-content: center; touch-action: pan-y; cursor: grab;`）：
  - 中央金属凹槽 `.abd-bezel`（`64×126px`, `border-radius: 9999px; padding: 5px; background: linear-gradient(145deg, var(--rail-hi), var(--bezel-bg) 48%, var(--bezel-groove)); border: 1px solid var(--bezel-border); box-shadow: 0 12px 28px -8px rgba(0,0,0,0.48), 0 0 28px -4px var(--abd-glow), inset 0 1px 1px var(--rail-hi);`）
  - 内嵌发光釉面胶囊 `.abd-keycap`（`width: 100%; height: 100%; border-radius: 9999px;`，含顶部高光反射与主题色 `var(--abd-accent)` 发光梯度）。
  - 横向图标轨道 `.abd-track`：7 枚 `48×48` 居中定位图标按钮 `.abd-item`（`svg 26×26`），水平间距约 `88px`。居中项 `scale(1.0)`、`opacity: 1`、纯白 `#FFFFFF`；相邻 ±1 项缩小（`scale ~0.72`、`opacity ~0.42`）并排在金属键左右两侧；±2 项进一步缩小渐隐。
- **底部读数与元信息 `.abd-footer`**（`display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px;`）：
  1. 分页圆点 `.abd-dots`（7 枚 `18×18` 热区含 `6×6` 圆点 `.abd-dot-core`，当前选中项宽扩为 `14px` 胶囊点 `var(--dot-active)`）。
  2. 标题与描述 `.abd-copy`（`gap: 5px; min-height: 66px;`）：标题 `19px; font-weight: 700; letter-spacing: -0.02em;`，描述 `max-width: 268px; min-height: 36px; font-size: 12.5px; line-height: 1.45; color: var(--fg-muted);`。
  3. 预留子选项槽 `.abd-subslot`（`height: 36px;`）：含可点击循环子模式胶囊 `.abd-subpill`（无子模式的功能项 `hidden` 隐藏但槽位不塌缩）。

## 4. 7 项原创功能数据

| idx | Title | Description | Accent | Glow | Sub-modes | 内联 SVG 图标 |
|---:|---|---|---|---|---|---|
| 0 | `Mute Alerts` | `Switch between silent and audible cues for incoming pings.` | `#F9691E` | `rgba(249, 105, 30, 0.42)` | 无 | 斜线静音铃铛 |
| 1 | `Focus Mode` | `Filter incoming notifications and pause low-priority alerts.` | `#5B5BF6` | `rgba(91, 91, 246, 0.42)` | `Deep Work` / `Studio` / `Evening` | 弯月 |
| 2 | `Quick Capture` | `Launch the optical sensor straight into your chosen lens.` | `#E5A91C` | `rgba(229, 169, 28, 0.38)` | `Still Frame` / `Portrait` / `Macro` | 相机 |
| 3 | `Field Torch` | `Toggle the high-CRI rear utility beam with a single press.` | `#C5B029` | `rgba(197, 176, 41, 0.38)` | 无 | 手电筒 |
| 4 | `Audio Note` | `Start a timestamped voice capture immediately on press.` | `#EC4863` | `rgba(236, 72, 99, 0.40)` | 无 | 5 柱声波 |
| 5 | `Live Translate` | `Open instant bilingual speech translation for quick replies.` | `#2574F4` | `rgba(37, 116, 244, 0.42)` | `EN ↔ JP` / `EN ↔ DE` / `EN ↔ ES` | 双语对话气泡 |
| 6 | `Run Macro` | `Trigger a custom multi-step automation sequence on demand.` | `#646A76` | `rgba(148, 163, 184, 0.24)` | `Morning Desk` / `Deploy Check` / `Export Kit` | 叠层菱形 |

## 5. 物理弹簧、交互与性能门禁

- 水平拖拽 `.abd-dial-viewport`（边缘 `0.28×` 橡胶阻力），金属脊柱同步做 3D `rotateY(clamp(-14deg, delta * 9deg, 14deg))` 倾斜与高光平扫；可中断物理弹簧（`k=280, d=25, m=0.9`）收敛即停 `rAF`。
- 支持点击左右图标、`<`/`>` 按钮、圆点、子模式胶囊及键盘 `ArrowLeft`/`ArrowRight`/`Home`/`End`/`1`–`7`/`Escape`（焦点不丢回 `body`）。
- 静止、`?static=1`、弹簧收敛后及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`；悬停样式包在 `@media (hover: hover) and (pointer: fine)`。

## 6. URL 参数与封面验证

- `?index=<0..6>`（默认 `0`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&index=0&static=1`，深色模式。
