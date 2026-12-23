# 部门预算日食消费球（Department Spending Orbs）

暗黑与浅色双主题部门预算卡微交互（技法参考 Bencho Finds · *Spending orbs*，原设计 Charles Postiaux，全部预算部门与账目数据 100% 原创自写）：居中圆角预算卡内置 3 枚可横向拖拽/点选切换的 Canvas 2D 日食吸积发光球（暖琥珀熔金 `Compute ·· 4820`、电紫洋红 `Design ·· 7315`、冰蓝钴光 `Cloud ·· 2904`），球底偏心暗核大小直观映射已用额度占比；点击中心球或 `Inspect` 经弹簧平滑放大至大球沉浸视察态；下方提供 `Freeze` 冰霜冻结、`Ledger` `grid-template-rows` 近期明细展开、剩余额度进度条填充胶囊与一键复制办公地址。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），严格还原以下构图尺寸、双主题配色、3 枚预算球数据、Canvas 日食球外观与 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500`，并在初始化调用 `document.fonts.load`。
- 字体栈：`--sorb-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--sorb-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 所有类名用 `.sorb-*`，CSS 变量用 `--sorb-*`（严禁 `--ink*`、`--toast*`）；所有非等宽 `tabular-nums` 声明块内必须附 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名 Bencho Finds「Spending orbs」（Charles Postiaux，`https://bencho.dev/finds/postiaux-spending-orbs`）与原创 MIT 声明。
- 静止态、物理弹簧收敛后与所有 URL 定格态严格 `0` 空转 `rAF`；固定步长弹簧积分 `dt = 1/240`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时重绘。

- **深色主题（主封面使用 `?theme=dark`）**：
  - `--sorb-stage: #111114`、`--sorb-card: #060608`、`--sorb-card-border: rgba(255, 255, 255, 0.08)`、`--sorb-card-shadow: 0 28px 70px rgba(0, 0, 0, 0.62), 0 4px 16px rgba(0, 0, 0, 0.42)`
  - `--sorb-pill: #131317`、`--sorb-pill-hover: #1A1A20`、`--sorb-pill-fill: #24242A`、`--sorb-pill-border: rgba(255, 255, 255, 0.05)`
  - `--sorb-fg: #F5F5F7`、`--sorb-muted: #8A8A98`、`--sorb-focus: #60A5FA`
- **浅色主题**：
  - `--sorb-stage: #ECECF0`、`--sorb-card: #FFFFFF`、`--sorb-card-border: rgba(18, 18, 24, 0.08)`、`--sorb-card-shadow: 0 24px 60px rgba(16, 16, 26, 0.10), 0 4px 14px rgba(16, 16, 26, 0.05)`
  - `--sorb-pill: #F3F3F7`、`--sorb-pill-hover: #EAEAF1`、`--sorb-pill-fill: #DFDFE8`、`--sorb-pill-border: rgba(18, 18, 24, 0.06)`
  - `--sorb-fg: #141418`、`--sorb-muted: #626270`、`--sorb-focus: #2563EB`

---

## 3. 精确构图、数据与 Canvas 日食球渲染（基准 `1280×800`）

- **舞台 `body`**：`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 18px 12px; background: var(--sorb-stage);`
- **主卡片 `.sorb-card`**：`width: min(412px, calc(100vw - 24px)); border-radius: 28px; padding: 22px 20px 20px; overflow: hidden;`
- **顶栏 `.sorb-header`**（`padding: 0 4px; justify-content: space-between`）：
  - 左侧：主标题 `Budgets`（`16px / 600`）+ 副行 `Operating Pool ·· 6190`（`12.5px`）
  - 右侧：总额 `$5,241.30`（`16px / 600; tabular-nums /* tnum-checked */`，三张卡当月消耗之和）+ 副行 `Used in October`（`12.5px`）
- **横向日食球轮播轨道 `.sorb-carousel`**（`margin: 14px -20px 10px; height: 254px; overflow: hidden;`）：
  - 3 枚圆形球槽直径 `236px`（`≤ 390px` 视口缩至 `206px`），相邻球体水平间隔 `22px`（主球居中，左右循环露出相邻球弧边：当居中为 `0` 号暖金球时，左侧露 `2` 号冰蓝球弧边，右侧露 `1` 号电紫球弧边！）。支持横向拖拽、点击左右露边球、`←/→` 键盘切换，固定步长弹簧 `k = 240, c = 26` 吸附。
  - **高分 2× DPR Canvas 2D 日食球绘制**：圆形裁剪内先铺深邃暗色球底，上方点缀一抹柔暖/冷色穹顶高光，中下方绘制炽热发光月牙吸积盘（亮白核 → 高饱和主色 → 深色余晖渐隐），最底部叠加一枚极暗偏心椭圆黑核（黑核竖向高度随已用比例 `spent / limit` 缩放）与极细微玻璃颗粒噪点及细腻边缘高光环；冻结态时转为冰霜灰蓝低饱和雾效。
  - **球内叠加层**：居中偏上放两枚交叠 `20×20px` 半透磨砂圆标（左深灰、右银白半透，负间距 `-6px`）、下方白字部门名（`14px / 500`）及可点击显隐的隐藏凭证行 `Exp ··/··   CVC ···`（`11.5px`）。
  - **3 张部门预算数据**：
    1. `Compute ·· 4820`（暖琥珀熔金：`#FFF2D6` / `#F28A30` / `#6B1908` / 暗核 `#080403`）· 已用 `$1,420.50` · 剩余 `$779.50`（`35.4%`）· 上限 `$2,200.00` · 重置 `Thu, Nov 1` · 来源 `Treasury ·· 8041` · 展开凭证 `Exp 09/28   CVC 412`
    2. `Design ·· 7315`（电紫洋红：`#FCE8FF` / `#C43AF5` / `#3C086B` / 暗核 `#07030B`）· 已用 `$3,180.00` · 剩余 `$1,620.00`（`33.8%`）· 上限 `$4,800.00` · 重置 `Thu, Nov 1` · 来源 `Treasury ·· 8041` · 展开凭证 `Exp 11/28   CVC 839`
    3. `Cloud ·· 2904`（冰蓝钴光：`#E6F4FF` / `#2D7BFF` / `#091C5E` / 暗核 `#030612`）· 已用 `$640.80` · 剩余 `$959.20`（`59.9%`）· 上限 `$1,600.00` · 重置 `Thu, Nov 1` · 来源 `Treasury ·· 8041` · 展开凭证 `Exp 04/29   CVC 207`
- **3 枚居中动作钮**（`gap: 22px; margin: 14px 0 18px; font-size: 13px; font-weight: 500`）：
  - `❄ Freeze`（切换冻结态为 `Unfreeze` 并为当前球加霜雾）
  - `≡ Ledger`（`grid-template-rows` 展开/收起 3 条原创近期消费记录）
  - `Inspect ⌄`（点击或直接点击当前球进入大球沉浸态 `view=orb`：上下信息淡隐，中心球放大至 `min(340px, calc(100vw - 56px))` 并露出底行 `Compute ·· 4820 — $779.50 left` + `Details` 返回钮）
- **底部 2×2 胶囊网格 + 通栏地址胶囊**（`gap: 10px`，圆角 `22px`，`padding: 13px 16px`）：
  - 左上进度胶囊：底层左侧按剩余占比渲染 `--sorb-pill-fill` 填充条，文案 `$779.50`（`14.5px / 600; tabular-nums /* tnum-checked */`）+ `Left this cycle`（`12px`）；
  - 右上：`$2,200.00` + `Cycle cap`；
  - 左下：`Thu, Nov 1` + `Cap resets`；
  - 右下：`Treasury ·· 8041` + `Funded by`；
  - 底部通栏：`410 Harbor Lane, Northport` + `Billing office` + 右侧复制图标钮（点击切对勾与 `Copied` 提示）。

---

## 4. URL 确定性参数

- `?card=0|1|2`（默认 `0`）
- `?view=card|orb`（默认 `card`）
- `?frozen=0|1`（默认 `0`）
- `?ledger=0|1`（默认 `0`）
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?card=0&view=card&theme=dark`，视口 **`1280×800`**（DPR 1）。
