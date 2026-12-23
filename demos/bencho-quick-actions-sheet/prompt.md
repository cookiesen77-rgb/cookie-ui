# 霜化工作台快捷动作浮层（Quick Actions Frosted Sheet）

柔和氛围工作台上的快捷动作展开微交互（技法参考 Bencho Finds · *Quick actions sheet*，原设计 Sonia Tkachuk，工作室账单指标与文案 100% 原创自写）：居中圆角工作台顶部居中设有圆形 `+` 按钮；点击后 `+` 原地转为深色圆钮并经固定步长弹簧（`k = 380, c = 26`）顺时针旋转 `45°` 化为 `×`，整块底层工作台在 `320ms` 内施加 `16px` 高斯霜化模糊退后，正下方错峰 `42ms` 绽放 4 张圆角竖向快捷动作卡（`Follow up overdue` / `Offer a plan` / `New invoice` / `Ask the agent`），未聚焦卡呈半透雾灰并透出底层模糊色块，悬停或键盘聚焦任一卡即亮化为纯白实体卡并配柔和多层浮影。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下结构、双主题配色、精确尺寸、4 张动作卡与 URL 确定性参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600/700` 并调用 `document.fonts.load`。
- 字体栈：`--qact-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`。
- 所有类名用 `.qact-*`，CSS 变量用 `--qact-*`（严禁 `--ink*`、`--toast*`）；所有非等宽 `tabular-nums` 规则均附 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名 Bencho Finds「Quick actions sheet」（Sonia Tkachuk，`https://bencho.dev/finds/sonia-quick-actions`）与原创 MIT 声明。
- 静止态、弹簧收敛后与 URL 定格态严格 `0` 空转 `rAF`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。

- **浅色主题（默认，主封面使用浅色）**：
  - 舞台背景 `--qact-stage-bg`: `radial-gradient(60% 60% at 14% 18%, #E4D7F5 0%, transparent 65%), radial-gradient(58% 58% at 88% 20%, #F7C7C0 0%, transparent 62%), radial-gradient(65% 65% at 82% 84%, #C2D9F5 0%, transparent 66%), #EAE5EE`
  - 窗口底 `--qact-surface: #F3F2EE`、`--qact-window-border: rgba(255, 255, 255, 0.85)`、`--qact-window-shadow: 0 30px 72px rgba(42, 36, 56, 0.14), 0 4px 16px rgba(42, 36, 56, 0.06)`
  - `--qact-pill: #FFFFFF`、`--qact-pill-muted: #E7E5DF`、`--qact-card: #FFFFFF`、`--qact-card-border: rgba(20, 20, 26, 0.05)`
  - `--qact-fg: #18181B`、`--qact-muted: #76757D`、`--qact-dark-btn: #18181B`、`--qact-dark-btn-fg: #FFFFFF`、`--qact-due: #F06D4F`、`--qact-ring-empty: #D2D0CA`
  - 浮层幕布 `--qact-veil: rgba(243, 242, 238, 0.44)`、静止雾灰卡 `--qact-action-idle: rgba(213, 212, 217, 0.72)`、聚光亮起卡 `--qact-action-active: #FFFFFF`、浮影 `--qact-action-shadow: 0 18px 38px rgba(18, 18, 24, 0.10), 0 2px 6px rgba(18, 18, 24, 0.05)`、`--qact-focus: #2563EB`
- **深色主题**：
  - 舞台背景 `--qact-stage-bg`: 靛紫 `#261D3A` / 暮玫 `#3A1F2D` / 深海蓝 `#18293F` 径向光斑叠加 `#0E0E13`
  - `--qact-surface: #16161B`、`--qact-window-border: rgba(255, 255, 255, 0.10)`、`--qact-pill: #222229`、`--qact-card: #1F1F26`
  - `--qact-fg: #F3F3F7`、`--qact-muted: #92929F`、`--qact-dark-btn: #F4F4F8`、`--qact-dark-btn-fg: #141418`、`--qact-due: #FB7A5B`
  - `--qact-veil: rgba(18, 18, 24, 0.54)`、`--qact-action-idle: rgba(42, 42, 52, 0.76)`、`--qact-action-active: #2E2E39`、`--qact-focus: #60A5FA`

---

## 3. 精确构图与尺寸（基准 `1280×800`）

- **舞台 `body`**：`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 20px 14px; background: var(--qact-stage-bg);`
- **工作台圆角窗 `.qact-window`**：`position: relative; width: min(860px, calc(100vw - 28px)); min-height: 608px; border-radius: 28px; background: var(--qact-surface); border: 1px solid var(--qact-window-border); box-shadow: var(--qact-window-shadow); overflow: hidden;`
- **顶部居中持久化触发锚点 `.qact-trigger`**：
  - `position: absolute; top: 20px; left: 50%; transform: translateX(-50%); z-index: 30; width: 44px; height: 44px; border-radius: 50%;`
  - 关闭态白底黑 `+`；展开态 `data-open="true"` 切 `--qact-dark-btn`（浅色 `#18181B` 白图标）且内部 `16×16` 加号 SVG 经弹簧旋转至 `45deg` 成为 `×`。
- **底层工作台 `.qact-workbench`**（`padding: 20px 26px 26px; gap: 20px;`，`data-open="true"` 时施加 `filter: blur(16px); transform: scale(0.992); pointer-events: none;`）：
  - **顶栏**：左 `Clients` 白胶囊（`height: 42px; padding: 0 22px`）；右 `Search ⌘K` 胶囊 + 3 枚叠放粉彩首字母圆徽（`CL` `#CBC3F4`、`RN` `#FAD3C6`、`TM` `#DFDDD6`）+ 带珊瑚红点铃铛钮。
  - **筛选行**：右对齐分段器 `7D | 30D | 90D | YTD`（默认 `30D` 可真实切换数据）+ 日期胶囊 `Nov 1 – Nov 30` + 深色 `Export` 胶囊钮。
  - **Bento 上排**（`grid-template-columns: 0.72fr 1.28fr; gap: 16px`）：
    - 左卡 `Deliverables`（70 枚 `6×6px` 淡紫点阵 `10` 列排布）
    - 右主卡 `Scheduled payouts`：`48.6k cr`（`44px / 600`, `tabular-nums /* tnum-checked */`）旁 `14 studios`，下方 14 枚 `19×19px` 状态圆点（9 实心黑 `settled` + 2 珊瑚橙 `due today` + 3 空心环 `upcoming`）与底行统计图例。
  - **Bento 下排**（`grid-template-columns: 0.72fr 1.28fr; gap: 16px`，高 `164px`）：左柔和蓝桃渐变卡 `Cashflow pace`，右雾面青灰卡 `Settlement field`（内嵌星尘圆点与柔光弧丘 SVG）。
- **快捷动作霜化浮层 `.qact-sheet`**（`position: absolute; inset: 0; z-index: 20; background: var(--qact-veil); padding: 96px 20px 28px; display: flex; flex-direction: column; align-items: center;`）：
  - 4 张等宽竖卡 `.qact-cards-grid`：`display: grid; grid-template-columns: repeat(4, 156px); gap: 14px;`（`≤ 740px` 视口重排为 `repeat(2, minmax(136px, 156px))` 零溢出）。
  - 单张卡片 `.qact-action-card`：`width: 156px; height: 182px; padding: 20px 18px 18px; border-radius: 20px; background: var(--qact-action-idle); backdrop-filter: blur(12px); display: flex; flex-direction: column; justify-content: space-between; text-align: left;`
  - 展开态以 `0ms / 42ms / 84ms / 126ms` 错峰由 `opacity: 0; transform: translateY(-14px) scale(0.92); filter: blur(10px)` 凝实落位；`[data-active="true"]` 亮化为 `--qact-action-active`（浅色 `#FFFFFF`）、上抬 `translateY(-3px)` 并展开 `--qact-action-shadow`。
  - 4 张卡片左上 `18px` 图标与左下两行 `17px / 500`（`line-height: 1.22; letter-spacing: -0.02em;`）文案：
    - `0`：`→` `Follow up` / `overdue`
    - `1`：几何双半月弧图标 `Offer` / `a plan`
    - `2`：`+` `New` / `invoice`
    - `3`：方气泡线框图标 `Ask` / `the agent`

---

## 4. 交互与 URL 确定性参数

- 点击 `+` 或按 `Esc` / 点击浮层空白区域可无缝开关浮层，关闭时焦点回到触发钮；支持鼠标划过或键盘 `Tab` / `←` / `→` 移动卡片聚光高亮，点击任意动作卡后收起浮层并在底部显示轻量状态胶囊 `Action ready: <动作名>`。
- **URL 参数**：
  - `?open=0|1`（默认 `0`）
  - `?active=0|1|2|3`（打开态高亮指定卡片索引，如 `active=2` 亮起 `New invoice`）
  - `?range=7D|30D|90D|YTD`（默认 `30D`）、`?theme=light|dark`、`?static=1`
- **主封面参数**：`?open=1&active=2`，视口 **`1280×800`**（DPR 1，浅色默认主题）。
