# Prompt · 惯性钟摆走势图与嵌入式预测下注卡（Betting on the Chart）

> 技法参考 Bencho Finds「Betting on the chart」（原设计 Rndr Realm，https://bencho.dev/finds/rndr-realm-chart-wager）：只借鉴「双色分段交互走势线、水平划动速度经二阶弹簧驱动的惯性钟摆浮动报价气泡、逐位竖向数字滚轮、六档时间周期平滑形变、卡内居中双层嵌套下注浮层与柔焦成功确认态以及持仓摘要视图切换」的交互与动效结构；全部资产代号、用户名与价格曲线原创，代码自写，MIT。

做一个极简瑞士金融风格的交互式资产走势与即时预测下注卡片（`AURA (LX)`）：卡片居中展示资产徽标与全宽平滑 SVG 曲线，划动曲线时游标左侧亮显翠绿（跌势转暖赤红）、右侧保留浅灰，纯白圆柄上方锚定一枚浅灰圆角报价气泡，随水平划速由二阶弹簧驱动如钟摆般左右惯性倾斜并在停手后轻弹回正；下方大号价格按独立数位竖向平滑滚动，底部 `1D · 1W · 1M · 1Y · YTD · All` 六档周期切换并插值曲线。点击曲线即在卡片正中弹出双层嵌套下注浮层（`Bet Type` / `Direction` 自定义下拉 + `Stake Amount` 输入 + 纯黑通栏主钮 `Open New Position`），提交后按钮切旋转加载环，随后以 `6px` 高斯模糊交叉溶解为绿色对勾 `Position Opened` 确认态，点 `Continue` 进入带琥珀 `Pending` 胶囊的持仓摘要视图。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600;700`（带 `preconnect` 与 `display=swap`）；回退栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`。
- CSS 变量仅使用 `--bg`、`--card`、`--surface`、`--fg`、`--fg-rgb`、`--muted`、`--muted-2`、`--border`、`--up`、`--down`、`--line-muted`、`--cta-bg`、`--cta-fg`、`--focus` 等语义名，支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`。
- 所有使用 `font-variant-numeric: tabular-nums;` 的 CSS 规则均须附行内注释 `/* tnum-checked: Inter comma and period glyphs keep compact width under tabular-nums */`。
- 固定步长（`dt = 1/240`）二阶弹簧驱动气泡钟摆倾角（`k = 280, c = 18`，目标角 `clamp(vx * 0.042, -25, 25)`）及浮层入场（`k = 420, c = 32`）；全部按钮与曲线交互区支持键盘导航（`←`/`→` 步进游标、`Enter`/`Space` 打开下注浮层、`Esc` 关闭）与 `2px solid var(--focus)` 的 `:focus-visible` 焦点环；`@media (prefers-reduced-motion: reduce)` 下关闭钟摆倾斜与滚轮过渡；`1440×900` 与 `390×844` 深浅双主题严格零横向溢出。

## 结构、尺寸与原创内容
- **舞台与主卡片**：
  - `.stage`：`min-height: 100svh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 18px 14px; background: var(--bg); overflow: hidden;`
  - `.card`：`position: relative; width: min(360px, calc(100vw - 28px)); height: 454px; border-radius: 28px; background: var(--card); border: 1px solid var(--border); box-shadow: var(--card-shadow); overflow: visible;`
- **视图 A · 走势图视图（默认主视图）**：
  - 顶栏（`padding: 24px 24px 0`）：居中显示 `AURA (LX)`（`13.5px/18px` 600 `--fg`，`letter-spacing: -0.01em`）；右上角（`right: 18px; top: 19px;`）配一枚低对比 `28×28px` 圆形单据图标切换钮（悬停显现，切换至持仓摘要视图）。
  - 品牌圆标（`52×52px`，`margin: 18px auto 4px`）：饱和钴蓝圆 `#0d1cf5` 内居中 `20×20px` 圆角白方块（`border-radius: 2.5px`），右下角叠一枚 `22×22px` 翠绿圆徽 `#38b453`（外描 `2px solid var(--card)` 切口，内含白色细圆环 `$` SVG 图标）。
  - **满宽交互式 SVG 曲线区**（`width: 100%; height: 148px; margin-top: 6px; cursor: crosshair;`）：
    - `40` 个平滑三次贝塞尔采样点横跨 `0..360px`；底层全宽灰线 `--line-muted`（`stroke-width: 2.5px`），上层经 `<clipPath>` 按游标 `x` 裁切渲染激活色（涨 `--up` / 跌 `--down`）。
    - 纯白圆柄（`18×18px`，`border: 1.5px solid rgba(17,18,21,0.07)`，`box-shadow: 0 3px 10px rgba(15,17,22,0.16)`）精准中心落于 `(cursorX, cursorY)`。
    - **钟摆浮动报价气泡（`.scrub-tip`）**：位于圆柄正上方（底缘距圆柄中心 `16px`，底部居中 `8×8px` 旋转 45° 小尖角，`transform-origin: 50% calc(100% + 16px)`），浅灰底 `--surface`、`border-radius: 12px`、`padding: 8px 13px`、柔影；两行居中排布：价格（如 `$1,964.55`，`14.5px/18px` 700 `--fg`）与涨跌（如 `+6.35%`，`12px/16px` 500 `--muted`）。
  - **下方大号滚动价格区**（`margin-top: 18px; text-align: center;`）：
    - 主价（如 `$1,964.55`，`33px/38px` 700 `--fg`，`letter-spacing: -0.03em`），每个 `0–9` 数字位包裹在独立 `height: 38px; overflow: hidden;` 竖向滚轨中平滑滚动（`240ms cubic-bezier(0.22, 1, 0.36, 1)`）。
    - 涨跌百分比（`+6.35%`，`14px/20px` 600，正值 `--up`、负值 `--down`，`margin-top: 6px`）。
  - **底部六档时间周期栏**（`margin: 26px 24px 0; display: flex; justify-content: space-between; align-items: center;`）：
    - `1D`、`1W`、`1M`、`1Y`、`YTD`、`All` 六颗按钮（`height: 32px; min-width: 38px; padding: 0 10px; border-radius: 9px; font: 600 13px/32px Inter;`），激活项文字 `--fg` 配滑动 `--surface` 圆角底块，其余 `--muted-2`。
- **卡内双层嵌入式下注浮层（`.wager-sheet`）**：
  - 点击曲线任意点居中弹出：`width: 316px; border-radius: 24px; padding: 10px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--sheet-shadow);`。
  - 内层白卡（`background: var(--card); border-radius: 16px; border: 1px solid var(--border);`）排 3 行（行高 `46px`，`padding: 0 14px`，行间 `1px solid var(--row-sep)`）：
    1. `Bet Type` + 右侧 `126×32px` 自定义下拉胶囊（`Up/down` / `Over/under`）
    2. `Direction` + 右侧 `126×32px` 自定义下拉胶囊（`Up` / `Down` 或 `Goes Over` / `Goes Under`，展开菜单带浅绿上箭与浅粉下箭圆标）
    3. `Stake Amount` + 右侧 `126×32px` 数字输入胶囊（占位 `Enter amount`，默认可输入 `120`）
  - 下方通栏主钮（`margin-top: 10px; width: 100%; height: 44px; border-radius: 999px; background: var(--cta-bg); color: var(--cta-fg); font: 600 14px Inter;`）：`Open New Position` → 加载态 `18px` 细旋环（`820ms`）→ `6px` 模糊溶解切换为绿色 `48×48px` 圆勾 + `Position Opened` + `Continue` 按钮。
- **视图 B · 持仓摘要视图（`summary`）**：
  - 顶行左 `44×44px` 粉紫暖橙网格渐变圆形头像 + 右 `34×34px` 浅灰圆钮（内置走势波形 SVG，点击切回图表视图）；
  - 下接 `marlow`（`15px` 600 `--fg`）与 `@marlow`（`13px` `--muted`）；
  - 横排 `$50`（`34px` 700 `--fg`）与右侧琥珀金渐变 `Pending` 胶囊；
  - 分割线后排 `Stake Details` 与 3 行明细（`AURA goes` / `UP`、`Total Stake` / `50 Points`、`Reward Pool` / `100 Points`）及底注 `The point system translates 1:1 with USD, 1 point is equal to 1 USD`。

## 双主题精确配色
- **浅色主题**：`--bg: #f3f3f3`；`--card: #fdfdfd`；`--surface: #f2f2f4`；`--fg: #111215`；`--fg-rgb: 17, 18, 21`；`--muted: #7c7f88`；`--muted-2: #9699a3`；`--border: rgba(17, 18, 21, 0.06)`；`--row-sep: #ececef`；`--up: #27a745`；`--down: #cf5236`；`--line-muted: #c8c8ce`；`--brand-blue: #0d1cf5`；`--brand-badge: #38b453`；`--cta-bg: #0a0a0c`；`--cta-fg: #ffffff`；`--success: #5bd464`；`--focus: #0d1cf5`。
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #111114`；`--card: #1a1b1f`；`--surface: #26272d`；`--fg: #f3f4f7`；`--fg-rgb: 243, 244, 247`；`--muted: #969aa6`；`--muted-2: #767a86`；`--border: rgba(255, 255, 255, 0.09)`；`--row-sep: rgba(255, 255, 255, 0.08)`；`--up: #3ad160`；`--down: #f06a4d`；`--line-muted: #4a4d57`；`--cta-bg: #f4f5f7`；`--cta-fg: #111215`；`--focus: #7c8aff`。

## 截图与 URL 参数
- 封面截图视口 `800×500`（DPR 1.6 输出 `1280×800`）、`query: "?state=scrub&tf=1D&x=0.82&tilt=21"`（浅色系统主题）：居中纯白圆角卡片落在 `#f3f3f3` 舞台上；顶部 `AURA (LX)` 与钴蓝/翠绿 `$` 圆标居中；平滑上行 `1D` 走势线在 `82%` 处分为左侧翠绿 `#27a745` 与右侧浅灰 `#c8c8ce`，纯白圆柄贴于曲线高点，上方浅灰浮动报价气泡（`$1,964.55` / `+6.35%`）顺时针惯性倾斜 `+21°` 极具动感；下方居中展示 `$1,964.55` 大号粗体与翠绿 `+6.35%`，底部 `1D` 处于浅灰胶囊激活态。
- 另支持 `?state=wager&tf=YTD`（卡内居中下注浮层）、`?state=confirmed`（绿色对勾 `Position Opened` 确认态）、`?state=summary`（`marlow` 持仓摘要与琥珀 `Pending` 胶囊）及 `?theme=light|dark`。
