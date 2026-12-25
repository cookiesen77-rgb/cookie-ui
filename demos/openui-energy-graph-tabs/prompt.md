# 昼夜能量曲线与分段标签（Morphing Energy Graph Curve & Tabs）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Energy Graph Animation`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0963/DESIGN.md`）公开演示的昼夜能量波纹曲线、多色辉光渐变面积与分段切换形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码与品牌复用，MIT），全文严禁出现原 App 品牌名或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：`--egt-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`、`--egt-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 含 `.egt-sr-only` 六档字重预热节点与脚本启动 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须写 `/* tnum-checked: verified clean separator spacing */`。所有类名与 CSS 变量统一以 `.egt-` / `--egt-` 为前缀，包含 `[hidden] { display: none !important; }`。

## 2. 双主题色板（招牌为深色夜幕氛围）

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`，脚本内另监听 `matchMedia('(prefers-color-scheme: dark)')` 变化。

**深色 (`dark`，封面默认模式)**：
- `--egt-bg: #05070C`、`--egt-card-bg: #0B0F1A`、`--egt-card-tint: rgba(24, 39, 68, 0.58)`、`--egt-card-border: rgba(148, 174, 224, 0.14)`、`--egt-card-highlight: rgba(255, 255, 255, 0.07)`
- `--egt-fg: #F4F7FC`、`--egt-fg-secondary: #B4C0D6`、`--egt-fg-muted: #7F8DA8`、`--egt-divider: rgba(148, 174, 224, 0.12)`
- `--egt-rail-bg: rgba(255, 255, 255, 0.05)`、`--egt-pill-bg: rgba(255, 255, 255, 0.13)`、`--egt-pill-border: rgba(255, 255, 255, 0.14)`
- `--egt-grid-line: rgba(148, 174, 224, 0.08)`、`--egt-baseline: rgba(148, 174, 224, 0.16)`、`--egt-scrub-line: rgba(244, 216, 178, 0.36)`
- `--egt-float-bg: rgba(22, 30, 48, 0.84)`、`--egt-float-border: rgba(248, 223, 192, 0.28)`、`--egt-chip-bg: rgba(244, 184, 122, 0.12)`、`--egt-chip-fg: #F7CA96`、`--egt-focus-ring: rgba(147, 197, 253, 0.72)`

**浅色 (`light`)**：
- `--egt-bg: #ECEFF5`、`--egt-card-bg: #FFFFFF`、`--egt-card-tint: rgba(214, 228, 250, 0.36)`、`--egt-card-border: rgba(15, 23, 42, 0.09)`
- `--egt-fg: #111827`、`--egt-fg-secondary: #475569`、`--egt-fg-muted: #64748B`、`--egt-divider: rgba(15, 23, 42, 0.08)`
- `--egt-rail-bg: #F1F4F9`、`--egt-pill-bg: #FFFFFF`、`--egt-float-bg: rgba(255, 255, 255, 0.92)`、`--egt-chip-bg: rgba(217, 119, 6, 0.10)`、`--egt-chip-fg: #9A4D06`、`--egt-focus-ring: rgba(37, 99, 235, 0.55)`

## 3. 页面布局与精确几何

- **居中舞台 `.egt-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 20px; background: var(--egt-bg); overflow-x: clip;`
- **主卡片 `.egt-card`**：`position: relative; width: 100%; max-width: 680px; border-radius: 26px; padding: 22px 24px 18px; display: flex; flex-direction: column; gap: 12px; overflow: hidden;`；内含底部深靛蓝氛围径向渐变与随当前擦洗点横移的局部光晕层 `.egt-ambient`。
- **顶栏 `.egt-header`**（两端对齐，窄屏自动换行）：
  - 左：6px 发光状态点 + 全大写微字距阶段标签（`MORNING PEAK` / `AFTERNOON DIP` / `EVENING WIND-DOWN` / `NIGHT RECOVERY`，`10px; font-weight: 600; letter-spacing: 0.11em;`）与标题 `Daily Energy Rhythm`（`18px; font-weight: 600; letter-spacing: -0.02em;`）。
  - 右：分段胶囊轨 `.egt-tabs`（`role="tablist"`，内含 3 枚等高标签 `Peak Focus`、`Balanced`、`Recovery`，配绝对定位的弹簧滑动指示胶囊 `.egt-tab-indicator`）+ 右侧 `32×32` 圆形重播按钮 `.egt-replay-btn`（内联 14×14 环形箭头 SVG，带 `::before` 扩热区，点击或按 `R` 触发曲线光束扫掠重播）。
- **实时遥测读数条 `.egt-readout`**（无套娃外框，直接基线对齐）：
  - 左：32px 粗体等宽数字能量分（默认 `92`）+ 12px 等宽 `/100` 单位 + 阶段描述胶囊（如 `Peak cognitive window`）。
  - 右：14px `JetBrains Mono` 当前时刻（默认 `10:00`）+ 11px 均差值（如 `+38 vs avg`）。
- **24 小时发光样条图舞台 `.egt-graph-stage`**（`height: 226px` 桌面 / `196px` 窄屏，`role="slider"`, `tabindex="0"`, `aria-valuemin="0"`, `aria-valuemax="23"`）：
  - 内联 `<svg viewBox="0 0 632 226">`（脚本启动及 `resize` 时将 `viewBox` 同步为舞台实际像素尺寸，保证任意宽度下圆点与文字 1:1 无拉伸），桌面绘图区 `x ∈ [16, 616]`（`PLOT_W = 600`, `STEP_X = 600/23`）、`y ∈ [64, 194]`（`PLOT_H = 130`，能量 `0..100` 线性映射）。
  - **三段昼夜高亮分区**：`Morning Peak`（`6.5..12.5h`）、`Afternoon Dip`（`12.5..17.5h`）、`Evening Wind-down`（`17.5..23h`），相邻带间留 `2px` 缝隙，每段带半透明纵带、顶部 1.5px 激活亮线与居中 10px 阶段标签（`y = 16`），当前所处时段高亮。
  - **水平参考发丝线**：`y = 64 / 107 / 150` 及底轴 `y = 194`；底轴下方 `y = 214` 排列 7 枚等宽时刻刻度 `00:00`、`04:00`、`08:00`、`12:00`、`16:00`、`20:00`、`23:00`。
  - **多色辉光三次样条与半透明渐变面积**：将 24 个整点能量值经统一幻影端点的 Catmull-Rom 转为 23 段三次贝塞尔曲线（满足 `B_x(t) = x_i + t · STEP_X` 精确对齐）。用 6 色标水平 `<linearGradient>` 分别描边宽发光底层（`stroke-width: 6.5` + `feGaussianBlur stdDeviation="5.5"`）与清晰主线（`stroke-width: 2.5`），并通过纵向渐变 `<mask>` 为闭合面积路径赋予由亮至无的丝绸透光填充；沿曲线关键拐点（`3, 7, 10, 15, 19` 时）置 5 枚极细微星点。
  - **垂直虚线擦洗线、发光节点与悬浮胶囊**：从当前曲点 `(x, y)` 垂落至 `y = 194` 的虚线（`stroke-dasharray: 3 4`）；发光节点含 17px 径向光晕、7.2px 外环与 4.1px 亮白核心；HTML 悬浮毛玻璃胶囊 `.egt-float-pill`（`height: 26px; padding: 0 10px; border-radius: 9999px;`，内含 6px 发光色点 + 分数 + `·` + 时刻，如 `92 · 10:00`）水平夹紧不贴边裁切，悬浮于节点上方 `38px`。
- **底部摘要指标栏 `.egt-footer`**（顶部分隔发丝线 `padding-top: 13px`）：
  - 左：等宽摘要指标 `.egt-metrics`（默认 `Peak 92 · Window 10:30 · Balance +14%`，随切换标签同步更新）。
  - 右：轻量操作提示 `Drag curve or ← →`（`≤ 560px` 隐藏以防溢出）。

## 4. 三组 Profile 24 小时数据与色标

| Tab | 名称 | 底部摘要 | 24 小时曲线 (`00:00..23:00`) | 深色 6 色标 |
|---:|---|---|---|---|
| `0` | `Peak Focus` | `Peak 92 · Window 10:30 · Balance +14%` | `28,22,18,17,20,29,44,65,81,89,92,88,76,61,54,57,65,72,75,72,62,49,36,26` | `#6B85FF → #E67698 → #F7BA78 → #FDE2A4 → #8E84F7 → #5174E8` |
| `1` | `Balanced` | `Peak 84 · Window 11:00 · Balance +8%` | `32,27,24,23,25,32,44,58,70,79,83,84,80,73,68,66,70,74,73,68,59,48,38,31` | `#5EA8F7 → #5AD6B9 → #EAC784 → #E5949D → #7D8CF2 → #4D70E0` |
| `2` | `Recovery` | `Peak 76 · Window 09:30 · Balance +22%` | `22,18,16,15,18,26,40,58,71,76,73,64,52,43,41,46,53,58,57,50,40,30,22,18` | `#6C7FE8 → #A88BF5 → #E8B296 → #CE86B8 → #7992F0 → #4A63D4` |

## 5. 可中断弹簧动效、光束重播与无障碍门禁

- **可中断物理弹簧（`k = 280, d = 26`，8ms 固定子步）**：切换标签时，24 个样条控制点高度、分段指示胶囊位置/宽度及大号能量读数同步由物理弹簧连续过渡，随时可被打断并从当前屏幕状态平滑转向。
- **光束扫掠重播（Replay）**：点击右上重播钮或按 `R`，以 `0.88s` cubic-out 动画推进 `stroke-dashoffset` 并配随路径前进的高亮彗星光晕与面积渐显。
- **擦洗与全键盘操控**：支持指针按下拖动（`setPointerCapture` 1:1 跟手，松手吸附整点，拖中按 `Escape` 复原起始时刻）、焦点内 `ArrowLeft`/`ArrowRight`（`Shift` 步进 3 小时）/`Home`/`End`、`tablist` 左右切换与 `1`/`2`/`3` 快捷键；所有控件具备清晰 `:focus-visible` 与悬停门控 `@media (hover: hover) and (pointer: fine)`。
- **零空转门禁**：初始落定、`?static=1`、弹簧与重播收敛后及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`、`?tab=0|1|2`（默认 `0`）、`?hour=0..23`（默认 `10`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&tab=0&hour=10&static=1`。
