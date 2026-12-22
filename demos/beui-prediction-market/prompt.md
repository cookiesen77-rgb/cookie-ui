# 预测事件模拟下单卡（Prediction Market Order Ticket）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Prediction Market（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释与上游仓库 `https://github.com/starc007/ui-components` 出处。文案 100% 中性化（虚构清洁能源预测与模拟资金，零真实品牌或加密货币引导）。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁 `* Variable`）：
- `Inter`：`wght@400;500;600`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 初始化时调用 `document.fonts.load` 预热 `400`、`500`、`600` 三个字重。
- 凡在非等宽字体规则里启用 `font-variant-numeric: tabular-nums;`，必须在规则体内加注 `/* tnum-checked: Inter tabular-nums verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本仅解析 `?theme=light|dark`，并监听 `matchMedia('(prefers-color-scheme: dark)')` 变化）。全部类名统一使用 `.pmk-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f5f5f5`，`--muted: #efefef`，`--muted-fg: #666666`
- `--primary: #171717`，`--primary-fg: #fcfcfc`
- `--border: rgba(23, 23, 23, 0.09)`，`--border-strong: rgba(23, 23, 23, 0.16)`
- `--chip-bg: #fcfcfc`，`--chip-hover: #eaeaea`
- `--yes-pill: rgba(16, 185, 129, 0.16)`，`--yes-fg: #047857`，`--yes-idle: #666666`
- `--no-pill: rgba(239, 68, 68, 0.13)`，`--no-fg: #dc2626`，`--no-idle: rgba(220, 38, 38, 0.58)`
- `--payout-fg: #059669`
- `--card-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px -12px rgba(0, 0, 0, 0.08)`
- `--popover-bg: #fcfcfc`，`--popover-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1d1d1d`，`--muted: #262626`，`--muted-fg: #949494`
- `--primary: #f2f2f2`，`--primary-fg: #151515`
- `--border: rgba(255, 255, 255, 0.09)`，`--border-strong: rgba(255, 255, 255, 0.18)`
- `--chip-bg: #151515`，`--chip-hover: #2a2a2a`
- `--yes-pill: rgba(16, 185, 129, 0.20)`，`--yes-fg: #6ee7b7`，`--yes-idle: #949494`
- `--no-pill: rgba(239, 68, 68, 0.18)`，`--no-fg: #fca5a5`，`--no-idle: rgba(252, 165, 165, 0.55)`
- `--payout-fg: #10b981`
- `--card-shadow: 0 1px 2px rgba(0, 0, 0, 0.25), 0 12px 28px -12px rgba(0, 0, 0, 0.45)`
- `--popover-bg: #1c1c1c`，`--popover-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 中性示例数据集与报价公式

- **虚构预测事件**：
  - 标题：`Q4 solar output exceeds 40 GW`
  - 右侧角标：`Simulated forecast`
  - 元信息行：`Balance $500.00 · Held 24 Yes / 16 No`（初始 `balance = 500`，`positions = { yes: 24, no: 16 }`，成交后实时更新）
- **结果项**：`Yes`（`price = 0.38`，显示 `Yes 38¢`）与 `No`（`price = 0.62`，显示 `No 62¢`）。
- **快捷增量**：`[10, 50, 100, 500]` + `Max`；最小买入 `minTrade = 1`。
- **报价公式**：
  - Buy 模式：`shares = amount / price`，`payout = shares`（如买入 `$100` `Yes 38¢` → `payout = $263.16`）。
  - Sell 模式：`shares = amount`，`payout = amount * price`。
  - 错误文案：`amount <= 0` → `Enter an amount`；Buy `< 1` → `Minimum $1`；Buy `> balance` → `Insufficient balance`；Sell `> position` → `Not enough shares`。

## 4. 页面布局与精确几何

- **居中舞台 `.pmk-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 28px 20px; background: var(--bg); color: var(--fg);`
- **主壳层 `.pmk-shell`**：`width: 100%; max-width: 400px; min-width: 0; display: flex; flex-direction: column; gap: 14px;`
- **极简事件抬头 `.pmk-event`**：`padding: 0 4px; display: flex; flex-direction: column; gap: 4px;`
  - 顶行 `.pmk-event-top`：`display: flex; align-items: center; justify-content: space-between; gap: 12px;`
    - 左标题 `<h1>`：`margin: 0; font-size: 14px; font-weight: 600; line-height: 20px; letter-spacing: -0.01em; color: var(--fg);` 显示 `Q4 solar output exceeds 40 GW`。
    - 右角标：`font-size: 11px; font-weight: 500; line-height: 16px; color: var(--muted-fg);` 显示 `Simulated forecast`。
  - 底行 `.pmk-meta`：`margin: 0; font-size: 12px; line-height: 16px; color: var(--muted-fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified */` 显示 `Balance $500.00 · Held 24 Yes / 16 No`。
- **主交易卡 `.pmk-card`**：`width: 100%; border-radius: 24px; border: 1px solid var(--border); background: var(--bg); box-shadow: var(--card-shadow);`
- **顶栏 `.pmk-header`**：`border-bottom: 1px solid var(--border); padding: 16px 16px 0; display: flex; align-items: flex-end; justify-content: space-between; gap: 16px;`
  - 左侧模式标签 `.pmk-mode-tabs`（`role="tablist"`）：`position: relative; display: inline-flex; align-items: center; gap: 20px;`
    - `Buy` / `Sell` 按钮：`padding: 0 0 12px; border: 0; background: transparent; font-size: 22px; line-height: 28px; font-weight: 500;` 激活态 `var(--fg)`，非激活态 `var(--muted-fg)`；底部 `2px` 滑动指示条 `.pmk-mode-bar`（`bottom: -1px; background: var(--primary);`）由无过冲弹簧（`k=245, d=36, m=1.2`）驱动。
  - 右侧订单类型 `.pmk-type-wrap`：`position: relative; margin-bottom: 12px;`
    - 按钮 `.pmk-type-btn`：`display: inline-flex; align-items: center; gap: 6px; padding: 2px 4px; border-radius: 8px; border: 0; background: transparent; font-size: 18px; line-height: 24px; font-weight: 500; color: var(--fg);` 显示 `Market` + `18×18px` 内联 `ChevronDown` SVG（`stroke-width="2"`）；点击弹出 `Market` / `Limit` 选项菜单。
- **主体区 `.pmk-body`**：`padding: 12px; display: flex; flex-direction: column; gap: 16px;`
  - **结果胶囊切换器 `.pmk-outcomes`**（`role="tablist"`）：`position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 6px; border-radius: 9999px; background: var(--card);`
    - 滑动胶囊 `.pmk-outcome-pill`：`position: absolute; top: 6px; bottom: 6px; left: 0; border-radius: 9999px; background: var(--yes-pill);`（选 `No` 切 `var(--no-pill)`），由无过冲弹簧（`k=245, d=36, m=1.2`）精确对齐激活项。
    - 按钮 `.pmk-outcome-btn`：`position: relative; z-index: 1; height: 52px; border-radius: 9999px; border: 0; background: transparent; font-size: 16px; line-height: 22px; font-weight: 500; font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified */` 显示 `Yes 38¢`（选中 `var(--yes-fg)`）与 `No 62¢`（未选 `var(--no-idle)`）。
  - **金额面板 `.pmk-amount-box`**：`border-radius: 16px; background: var(--card); padding: 16px;`
    - 居中输入区 `.pmk-amount-top`：`min-height: 96px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; text-align: center;`
      - 标签 `.pmk-amount-label`：`font-size: 18px; font-weight: 500; line-height: 24px; color: var(--fg);` 显示 `Amount`（Sell 模式显示 `Shares`）。
      - 输入数字行 `.pmk-amount-row`：`display: inline-flex; align-items: center; justify-content: center; font-size: 56px; font-weight: 600; line-height: 1; font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified */`（随位数自适应 `56px` / `48px` / `42px` / `34px`）：Buy 模式前置 `$`（`color: var(--muted-fg); opacity: 0.65;`）+ 透明 `<input>` 与同字号 `.pmk-digits` 字符层精确叠放（空值弱化 `0`）。
    - **快捷胶囊 `.pmk-chips`**：`margin-top: 24px; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px;`
      - 5 枚胶囊 `+$10`、`+$50`、`+$100`、`+$500`、`Max`（Sell 模式无 `$`）：`height: 36px; padding: 0 13px; border-radius: 9999px; border: 1px solid var(--border); background: var(--chip-bg); color: var(--fg); font-size: 14px; line-height: 20px; font-weight: 500; font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified */`。
- **底部栏 `.pmk-footer`**：`border-top: 1px solid var(--border); padding: 16px;`
  - 结算行 `.pmk-payout-row`：`margin-bottom: 16px; display: flex; align-items: flex-end; justify-content: space-between; gap: 12px;`
    - 左侧 `.pmk-payout-left`（`gap: 2px`）：上行 `.pmk-payout-heading`（`font-size: 18px; line-height: 24px; font-weight: 500; display: flex; align-items: center; gap: 8px;`）显示 `To win` + `20×20px` 翡翠绿内联纸币 SVG（`rect x=2 y=6 w=20 h=12 rx=2` + 中心圆 + 两侧短线，`stroke="currentColor"`, `stroke-width="1.8"`）；下行 `.pmk-avg-price`（`font-size: 14px; line-height: 20px; font-weight: 500; color: var(--muted-fg);`）显示 `Avg. Price 38¢`。
    - 右侧 `.pmk-payout`（逐位滚动 `NumberTicker`）：`display: inline-flex; align-items: baseline; justify-content: flex-end; color: var(--payout-fg); font-size: 36px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified */`。每个数字槽宽 `1ch`、高 `1.1em`、`line-height: 1.1em`，静态符号（`$` / `,` / `.`）直出，保证 `$263.16` 紧致贴底对齐。
  - **四态主按钮 `.pmk-submit`**：`width: 100%; height: 48px; border-radius: 9999px; border: 0; background: var(--primary); color: var(--primary-fg); font-size: 16px; line-height: 22px; font-weight: 500; display: inline-flex; align-items: center; justify-content: center;`
    - `idle`：`Trade`；`loading`：旋转圆环 + `Trading`（`650ms` 后成交更新余额与持仓）；`success`：对勾 + `Trade filled`；`error`：叉号 + 错误文案。

## 5. 动效物理、交互与无障碍

1. 无过冲分段弹簧（`k=245, d=36, m=1.2`）驱动 `Buy/Sell` 下划线与 `Yes/No` 胶囊滑行，落定立即停 rAF（静止 `0` 空转）。
2. 输入金额逐字符按 `180ms cubic-bezier(0.16, 1, 0.3, 1)` 垂直失焦淡入/淡出；底部赔付金额经 `450ms` `NumberTicker` 竖向滚动；主按钮状态切换采用 `25ms` 逐字交错瀑布（`SPRING_SWAP k=460, d=30, m=0.55`）与前置图标槽宽 `0 ↔ 24px` 平滑展开；无效提交时金额卡执行 `380ms` 水平轻抖（`[0, -5, 5, -3, 3, -1, 0]`）。
3. 两组 `tablist` 支持左右方向键与 `Home`/`End` 切换；全部交互控件带 `2px solid var(--focus-ring)` `:focus-visible`；`prefers-reduced-motion: reduce` 跳过全部位移动画与模糊滤镜。

## 6. URL 定格参数与验证视口

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过所有入场与过渡动画，首帧静止落定。
- `?mode=buy|sell`：预设模式（默认 `buy`）。
- `?outcome=yes|no`：预设结果（默认 `yes`）。
- `?amount=<str>`：预设金额或份额（如 `100`）。
- `?state=idle|loading|success|error`：可选定格按钮状态。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?static=1&mode=buy&outcome=yes&amount=100`，浅色模式。
