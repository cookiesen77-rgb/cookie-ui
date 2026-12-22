# Prompt · 自然语言定投形变卡片（Auto-Buy Sheet）

> 技法参考 Bencho Finds「Auto-Buy」（原设计 Bleap，https://bencho.dev/finds/bleap-auto-buy）：只借鉴「底部圆形定投按钮向右上方弹簧形变为自然语言三行定投面板、点击句中金额/资产/周期/起始日四个加粗词元就地切入数字键盘、资产列表、居中垂直频率滚轮与月历选择、提交后按钮内转圈描出对勾并缩回原位」的形变容器架构与弹簧时序；全部虚构资产、徽标与文案自拟，代码自写，MIT。

做一个居中摆放的移动比例自然语言定投形变组件（无外层手机壳，主体宽 `340px`）：默认展开为柔和圆角卡片，呈现三行可点击的自然语言定投句式——`Buy $150 of [AURA 徽标] AURA` / `every [↻+] week` / `starting [日历] today`，下方配圆角满宽 `Continue` 按钮。点击句中任意加粗词元，共享圆角卡片以固定步长弹簧平滑切换高度并就地切入对应子视图（金额大字 + 紧凑 3×4 数字键盘、带搜索的 5 项原创资产列表、隐藏首尾行居中聚焦的 `every [day/week/month/quarter]` 垂直惯性滚轮、`November 2026` 迷你月历）；点击 `Continue` 后按钮内依次微旋加载、描出锐利对勾，再将整张白卡向左下角弹簧缩回为 `52×52` 圆形 `↻+` 触发钮 + 钴蓝 `Invest` 胶囊操作栏，点击圆钮或 `Invest` 随时重新展开。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600;700`（带 `preconnect` 与 `display=swap`），启用 `-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文、柔灰引导词、按钮文字与图标对比度均 ≥ 4.5:1。
- 固定步长 `dt = 1 / 240` 二阶物理弹簧 `a = k·(to − x) − c·v` 驱动容器宽高/圆角形变与频率滚轮归档，任何切换随时可打断重定向；`@media (prefers-reduced-motion: reduce)` 下关闭模糊渐变与弹簧过冲，直接切换至终态。
- 所有可交互项使用原生 `<button type="button">` 并带 `:focus-visible`（`2px solid var(--focus)`、`outline-offset: 2px`）与清晰 `aria-label`；金额视图支持实体键盘 `0–9` / `Backspace` / `Enter` / `Escape`，滚轮支持指针拖拽、滚轮与 `↑`/`↓` 方向键，全局 `Escape` 返回总览或收起，附隐藏 `aria-live="polite"` 状态播报。

## 结构、尺寸与原创资产
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 12px 16px; background: var(--bg);`；容器 `.autobuy-stage`：`width: 340px; max-width: calc(100vw - 32px); min-width: 0; position: relative; display: flex; flex-direction: column; align-items: stretch; justify-content: center; user-select: none;`。
- **状态 0：收起底部操作栏（`bar`）**：高 `52px` 横排 `gap: 10px`：
  - 左侧 `52×52` 圆形按钮（背景 `var(--surface)`，内含 `22×22` 顺时针循环箭头包加号 SVG `↻+`；定投已排程后右上角亮起 `9px` 翡翠绿点）。
  - 右侧 `flex: 1; height: 52px; border-radius: 999px; background: var(--accent); color: #ffffff; font: 600 15px/20px 'Inter', sans-serif;` 钴蓝主钮 `Invest`。
- **共享形变圆角卡片（`.sheet`）**：
  - `width: 100%; border-radius: 30px; background: var(--surface); box-shadow: var(--sheet-shadow); overflow: hidden; transform-origin: 26px calc(100% - 26px);`
  - **状态 1：自然语言总览（`summary`，默认展开态与封面态）**：高 `242px`，内边距 `26px 24px 20px`，上下两端分布三行句式与底部按钮：
    - 三行句式 `.sentence`：`display: flex; flex-direction: column; gap: 6px; padding: 2px 4px 0; font: 600 22px/1.42 'Inter', sans-serif; letter-spacing: -0.025em;`（行内 `gap: 6px`）。
      - 第 1 行：`Buy`（`var(--muted-word)`）+ `$150` 词元按钮 + `of`（`var(--muted-word)`）+ `[22×22 暖金圆底白色四芒菱星标] AURA` 词元按钮。
      - 第 2 行：`every`（`var(--muted-word)`）+ `[20×20 描边 ↻+ 图标] week` 词元按钮。
      - 第 3 行：`starting`（`var(--muted-word)`）+ `[20×20 描边圆角日历格图标] today` 词元按钮。
    - 四个词元按钮 `.token-btn`：`display: inline-flex; align-items: center; gap: 6px; padding: 2px 7px; margin: -2px -4px; border-radius: 10px; color: var(--fg); font: 600 22px/1.38 'Inter', sans-serif; letter-spacing: -0.025em; font-variant-numeric: tabular-nums;`，悬停显 `var(--token-hover)`、按下 `scale(0.96)`。
    - 底部主钮 `.sheet-cta`：`width: 100%; height: 48px; border-radius: 999px; background: var(--cta-bg); color: var(--fg); font: 600 15px/20px 'Inter', sans-serif; box-shadow: var(--cta-shadow);`，显示 `Continue`。
  - **状态 2：金额与键盘（`amount`）**：卡片内边距 `20px 22px 16px`，居中展示 `44px/52px` 粗体金额（`tabular-nums`）与 `Confirm` 按钮；卡片下方紧跟 `10px` 间距浮起 `border-radius: 22px`、`padding: 8px`、`gap: 6px` 的 3×4 紧凑数字键盘（`1–9` 带 `ABC`/`DEF` 副标、底行居中 `0` + 右侧自绘退格键，单键高 `36px`），整体总高 ≤ `368px` 在 `640×400` 与 `390×844` 内零溢出。
  - **状态 3：资产选择（`asset`）**：卡片平滑增高至约 `338px`（内边距 `16px 18px 14px`），隐藏底部主钮；顶栏含 `32×32` 圆形 `<` 返回钮、居中标题 `Select asset` + `Total: $2,130.90`、右侧 `32×32` 圆形搜索钮（点开就地筛选输入）；下方 5 条原创资产行（每行 `32×32` 彩色几何圆标 + 资产名 + 余额 + 选中对勾）：
    1. `AURA` · Aura Cloud（`#e59b1a` 暖金 + 白四芒菱星）· `Balance $840.20`
    2. `KOVA` · Kova Energy（`#dc2658` 玫红 + 白双翼折线）· `Balance $512.60`
    3. `VEXL` · Vexl Compute（`#16a34a` 翠绿 + 白六角棱芯）· `Balance $394.80`
    4. `NORD` · Nord Robotics（`#4b5563` 石墨 + 白六角星环）· `Balance $218.40`
    5. `SOLX` · Solx Index（`#0f766e` 深青 + 白双波纹）· `Balance $164.90`
  - **状态 4：周期居中滚轮（`cadence`）**：卡片维持 `242px` 高度，居中横排柔灰 `every` 与可拖拽/滚轮/点选的垂直选项列（`day`、`week`、`month`、`quarter`，项高 `40px`，上下边缘 CSS `mask-image` 柔隐，松手 `k = 320, c = 28` 弹簧吸附），底部按钮显示 `Confirm`。
  - **状态 5：起始日迷你月历（`date`）**：卡片增高至约 `346px`，顶栏显示 `November 2026` 与 `<` / `>` 翻月钮，下方 `MON–SUN` 星期头与 7 列日历网格（`Nov 19` 为 `today`，`1–18` 淡灰禁用，`19` 起可选，选中日套 `30×30` 实心圆高亮底），确认后自动格式化为 `today` / `tomorrow` / `Nov 24`。
  - **状态 6：提交确认（`submitting` → `done` → `bar`）**：点击 `Continue` 后文字淡出 → `18px` 细环微旋 `420ms` → 按钮正中 `280ms` 描出 `20×20` 锐利对勾并停留 `950ms` → 整张卡片以 `k = 340, c = 30` 弹簧向左下角缩回 `bar` 态。

## 双主题精确配色
- **浅色主题**：
  - `--bg: #f3f3f4`；`--surface: #ffffff`；`--fg: #16161a`（`--fg-rgb: 22, 22, 26`）；`--muted: #5c5f68`；`--muted-word: #686b75`；`--accent: #2340f2`；`--token-hover: #f1f2f5`；`--cta-bg: #ffffff`；`--keypad-bg: #e6e7ec`；`--key-bg: #ffffff`；`--day-selected-bg: #27272a`；`--day-selected-fg: #ffffff`；`--focus: #2340f2`。
  - `--sheet-shadow: inset 0 0 0 1px rgba(22, 22, 26, 0.06), 0 12px 32px rgba(0, 0, 0, 0.07), 0 2px 6px rgba(0, 0, 0, 0.03)`；`--cta-shadow: inset 0 0 0 1px rgba(22, 22, 26, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)`。
- **深色主题（`prefers-color-scheme: dark`）**：
  - `--bg: #111113`；`--surface: #1c1d22`；`--fg: #f4f4f6`（`--fg-rgb: 244, 244, 246`）；`--muted: #9ca0ac`；`--muted-word: #9498a6`；`--accent: #4460ff`；`--token-hover: #292b33`；`--cta-bg: #262830`；`--keypad-bg: #16171c`；`--key-bg: #262830`；`--day-selected-bg: #f4f4f6`；`--day-selected-fg: #141519`；`--focus: #8f98ff`。
  - `--sheet-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 16px 40px rgba(0, 0, 0, 0.52)`；`--cta-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 2px 8px rgba(0, 0, 0, 0.30)`。

## 截图视口与 URL 参数
- 封面截图视口 `640×400`（DPR 2 输出 `1280×800`）、`query: "?state=summary"`：定格展开的自然语言三行定投总览卡（`Buy $150 of [暖金菱星标] AURA` / `every [↻+] week` / `starting [日历] today` 与圆角白底 `Continue` 按钮）。
- 另支持 `?state=bar`、`?state=amount`、`?state=asset`、`?state=cadence`、`?state=date`、`?state=done` 驱动真实视图状态定格展示。
