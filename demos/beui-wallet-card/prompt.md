# 多账户折叠形变钱包卡（Multi-Account Studio Wallet Card）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN / 严禁外链头像图），改写自 beUI Wallet Card（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释与上游仓库 `https://github.com/starc007/ui-components` 出处。文案 100% 中性化（虚构工作室多账户与模拟美元余额，零真实品牌、零 `0x...` 地址或加密货币引导）。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁 `* Variable`）：
- `Inter`：`wght@400;500;600`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 初始化时调用 `document.fonts.load` 预热 `400`、`500`、`600` 三个字重。
- 凡在非等宽字体规则里启用 `font-variant-numeric: tabular-nums;`，必须在规则体内加注 `/* tnum-checked: Inter tabular-nums verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本仅解析 `?theme=light|dark`，并监听 `matchMedia('(prefers-color-scheme: dark)')` 变化）。全部类名统一使用 `.wlc-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--primary: #171717`，`--primary-fg: #fcfcfc`
- `--border: rgba(23, 23, 23, 0.09)`，`--border-strong: rgba(23, 23, 23, 0.16)`
- `--panel-bg: rgba(252, 252, 252, 0.94)`
- `--card-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 10px 28px -12px rgba(0, 0, 0, 0.08)`
- `--panel-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.14)`
- `--up-bg: rgba(16, 185, 129, 0.14)`，`--up-fg: #047857`
- `--down-bg: rgba(239, 68, 68, 0.13)`，`--down-fg: #dc2626`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #242424`，`--muted-fg: #949494`
- `--primary: #f2f2f2`，`--primary-fg: #151515`
- `--border: rgba(255, 255, 255, 0.09)`，`--border-strong: rgba(255, 255, 255, 0.18)`
- `--panel-bg: rgba(24, 24, 24, 0.94)`
- `--card-shadow: 0 1px 2px rgba(0, 0, 0, 0.30), 0 14px 32px -12px rgba(0, 0, 0, 0.50)`
- `--panel-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.55)`
- `--up-bg: rgba(16, 185, 129, 0.18)`，`--up-fg: #34d399`
- `--down-bg: rgba(239, 68, 68, 0.18)`，`--down-fg: #f87171`，`--focus-ring: #f2f2f2`

## 3. 中性账户数据集与模拟动作

- **3 个虚构工作室账户 `ACCOUNTS`**（头像全用 `28×28px` 内联几何渐变 SVG）：
  1. `{ id: "main", name: "Operations", address: "ACCT-4821-7390-9042", balance: 14280.50, delta: 342.80, colors: ["#1d4ed8", "#60a5fa", "#dbeafe"] }`
     - 头像 SVG（`viewBox="0 0 28 28"`）：线性渐变 `0% #1d4ed8 → 62% #60a5fa → 100% #dbeafe`（`x1="0%" y1="0%" x2="100%" y2="100%"`）底圆 `cx=14 cy=14 r=14`，叠加 `<circle cx="19" cy="9" r="7" fill="#dbeafe" fill-opacity="0.48"/>` 与 `<circle cx="9" cy="19" r="8" fill="#1d4ed8" fill-opacity="0.42"/>`（裁剪于圆内）。
  2. `{ id: "reserve", name: "Studio Reserve", address: "ACCT-7104-2816-3185", balance: 28940.00, delta: 1250.00, colors: ["#047857", "#34d399", "#d1fae5"] }`
  3. `{ id: "field", name: "Field Budget", address: "ACCT-3395-6042-1178", balance: 3615.25, delta: -184.40, colors: ["#b45309", "#fbbf24", "#fef3c7"] }`
- 编号中间截断：长度 `> 12` 保留前 6 位 + `…` + 后 4 位（如 `ACCT-4…9042`），点击复制按钮复制全文并把图标切为绿色对勾 1400ms。
- **最近搜索**：`["Q3 equipment invoice", "Cloud compute transfer", "Studio lease deposit", "Vendor settlement"]`。
- **底部 4 个模拟动作**：`Send`（-$125.00）、`Deposit`（+$250.00）、`Transfer`（当前账户 -$80.00 并转入下一账户 +$80.00）、`Top up`（+$500.00），点击真实更新余额与变动胶囊。

## 4. 页面布局与精确几何

- **居中舞台 `.wlc-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 28px 20px; background: var(--bg); color: var(--fg);`
- **主卡片 `.wlc-card`**：`position: relative; width: 100%; max-width: 320px; overflow: hidden; border-radius: 32px; border: 1px solid var(--border); background: var(--bg); padding: 24px; box-shadow: var(--card-shadow);`
- **顶栏 `.wlc-header`**：`position: relative; display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 40px;`
  - **左侧账户切换触发器**：
    - 隐形占位 `.wlc-acct-sizer` 用 CSS Grid 叠放全部账户名，保证顶栏宽度不因切换账户抖动。
    - 触发钮 `.wlc-acct-trigger`：`position: absolute; top: 0; left: -8px; z-index: 20; display: inline-flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 20px; border: 0; background: transparent; color: var(--fg);` 内容：`28×28px` 头像 + 账户名 `Operations`（`14px`, `font-weight: 500`, `line-height: 20px`）+ `16×16px` `ChevronDown` SVG（`stroke-width="1.85"`, `color: var(--muted-fg)`）。
    - 展开面板 `.wlc-acct-panel`：`position: absolute; top: 0; left: -8px; width: calc(100% + 16px); z-index: 30; overflow: hidden; border-radius: 24px; border: 1px solid var(--border-strong); background: var(--panel-bg); backdrop-filter: blur(12px); box-shadow: var(--panel-shadow);`（头部复用相同 `padding: 6px 8px; gap: 8px;`，箭头旋转 `180°`，下方列出 3 个圆角选项行 + 截断编号 + 复制按钮）。
  - **右侧图标组 `.wlc-header-right`**：`display: flex; align-items: center; gap: 4px; flex-shrink: 0;`
    - 搜索钮 `.wlc-search-trigger`：`32×32px` 圆形透明按钮，`16×16px` `Search` SVG（`stroke-width="1.85"`, `color: var(--muted-fg)`）。点击共享表面向左形变为全宽搜索面板 `.wlc-search-panel`（`top: 0; left: -8px; width: calc(100% + 16px); z-index: 40; border-radius: 24px;`），含 `40px` 输入栏 + `1px` 发丝线 + 最近搜索列表 / `No matches` 空态。
    - 铃铛钮 `.wlc-bell-btn`：`position: relative; width: 32px; height: 32px; border-radius: 9999px; border: 0; background: transparent; color: var(--muted-fg);` 内嵌 `16×16px` `Bell` SVG（`stroke-width="1.85"`）；右上角 `top: 6px; right: 6px;` 有 `8×8px` `var(--primary)` 实心未读圆点（`?static=1` 或减少动态下隐藏外层脉冲环，仅留实心点）。
- **居中余额区 `.wlc-balance-sec`**：`margin-top: 32px; display: flex; flex-direction: column; align-items: center; text-align: center;`
  - 标题行 `.wlc-balance-top`：`display: inline-flex; align-items: center; gap: 6px;` 左放 `Balance`（`margin: 0; font-size: 12px; line-height: 16px; color: var(--muted-fg);`），右放 `22×22px` 显隐眼睛钮 `.wlc-eye-btn`（`14×14px` `Eye` / `EyeOff` SVG，`stroke-width="1.85"`）。
  - 主余额 `.wlc-balance-val`：`margin-top: 4px; font-size: 30px; line-height: 36px; font-weight: 600; letter-spacing: -0.02em; color: var(--fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified */` 显示 `$14,280.50`（隐藏态显示 `*******`）。
  - 变动胶囊容器 `.wlc-delta-wrap`：`margin-top: 8px; height: 28px; display: flex; align-items: center; justify-content: center;`
    - 胶囊 `.wlc-delta-pill`：`display: inline-flex; align-items: center; gap: 4px; border-radius: 9999px; padding: 4px 10px; font-size: 12px; line-height: 16px; font-weight: 500; font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified */` 正值为 `var(--up-bg)` / `var(--up-fg)` 配 `14×14px` `TrendingUp` SVG（如 `+$342.80`），负值为 `var(--down-bg)` / `var(--down-fg)` 配 `TrendingDown` SVG；隐藏态显示 `*****`（`letter-spacing: 0.3em; transform: translateY(3px);`）。
- **底部动作行 `.wlc-actions`**：`margin-top: 32px; display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;`
  - 4 枚 `.wlc-action-btn`（`flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; border: 0; background: transparent; padding: 0;`）：
    - 图标圆盘 `.wlc-action-icon`：`width: 48px; height: 48px; border-radius: 9999px; background: var(--muted); color: var(--fg); display: flex; align-items: center; justify-content: center;` 内嵌 `20×20px` SVG（`stroke-width="1.85"`：`ArrowUp`、`ArrowDownToLine`、`Repeat`、`CreditCard`）。
    - 标签 `.wlc-action-label`：`font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);` 显示 `Send`、`Deposit`、`Transfer`、`Top up`。

## 5. 物理弹簧、互斥与无障碍

1. `SPRING_MORPH (k=310, d=24, m=1.0)` 驱动账户面板（向右展开）与搜索面板（向左展开）共享表面尺寸与圆角形变，收敛即停 rAF（静止 `0` 空转）；搜索输入栏配临界阻尼滑移（`k=320, d=36, m=1.0`），列表项延迟 `120ms` 按 `35ms` 错峰失焦入场，悬停高亮在 `280ms` 后武装防幽灵闪烁。
2. 余额数值经 `ActionSwapText`（`SPRING_SWAP k=460, d=30, m=0.55`、`25ms` 逐字交错竖向瀑布）在账户切换、增减金额与隐匿态间流畅切换；底部动作钮带 `SPRING_PRESS (k=500, d=30, m=0.6)` 按压 `scale(0.94)`。
3. 账户面板与搜索面板严格互斥，点击外部或 `Escape` 关闭并归还焦点；完整键盘导航、`:focus-visible` 与 `prefers-reduced-motion: reduce` 降级。

## 6. URL 定格参数与验证视口

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过所有形变与脉冲动画，首帧静止落定（0 空转 rAF）。
- `?account=main|reserve|field`：预设激活账户（默认 `main`）。
- `?panel=closed|accounts|search`：预设面板状态（默认 `closed`）。
- `?hidden=1`：预设余额隐藏态。
- `?q=<text>`：配合 `panel=search` 预填查询词。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&account=main`，浅色模式。
