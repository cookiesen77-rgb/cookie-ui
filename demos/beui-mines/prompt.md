# 5×5 宝石与地雷倍率网格（Interactive 5×5 Gems & Mines Grid）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Motion CDN，零外链图片与图标包），改写自 beUI Mines（MIT License，Copyright (c) 2026 Saurabh Chauhan，原项目地址 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留简洁 MIT 改写注释，全部文案中性化为益智/倍率演示（不出现真钱赌博引导或货币符号）。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，以及 `display=swap`）：
- `Inter`：`wght@400;500;600`（禁用 `* Variable` 与任何未加载字体名）
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有非等宽规则中使用 `font-variant-numeric: tabular-nums` 时，均在规则体内保留 `/* tnum-checked: Inter tabular-nums verified clean */`。

## 2. 颜色令牌与双主题

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，并以 `:root[data-theme="dark"]` / `:root[data-theme="light"]` 显式覆盖；`<head>` 内联脚本仅解析 `?theme=light|dark`（不读取其他主题查询参数），并监听 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。全部样式类名统一使用 `.mn-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--card: #ffffff`，`--card-idle: rgba(255, 255, 255, 0.65)`，`--card-unpicked: rgba(255, 255, 255, 0.45)`，`--fg: #0b0b0b`
- `--muted: #f2f2f2`，`--muted-hover: #e8e8e8`，`--board-bg: rgba(242, 242, 242, 0.72)`，`--muted-fg: #636363`
- `--primary: #171717`，`--primary-fg: #fafafa`，`--primary-tile: rgba(23, 23, 23, 0.12)`，`--primary-tint: rgba(23, 23, 23, 0.08)`，`--primary-badge: rgba(23, 23, 23, 0.68)`
- `--ring-track: rgba(11, 11, 11, 0.10)`，`--mini-empty: rgba(11, 11, 11, 0.10)`
- `--danger: #f43f5e`，`--danger-text: #be123c`，`--danger-tile: rgba(244, 63, 94, 0.18)`，`--danger-tint: rgba(244, 63, 94, 0.10)`
- `--border: rgba(11, 11, 11, 0.09)`，`--border-strong: rgba(11, 11, 11, 0.18)`，`--scrim: rgba(252, 252, 252, 0.60)`
- `--tooltip-bg: #171717`，`--tooltip-fg: #fafafa`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--card: #1e1e1e`，`--card-idle: rgba(30, 30, 30, 0.65)`，`--card-unpicked: rgba(30, 30, 30, 0.42)`，`--fg: #f2f2f2`
- `--muted: #242424`，`--muted-hover: #2e2e2e`，`--board-bg: rgba(36, 36, 36, 0.55)`，`--muted-fg: #909090`
- `--primary: #f5f5f5`，`--primary-fg: #151515`，`--primary-tile: rgba(245, 245, 245, 0.15)`，`--primary-tint: rgba(245, 245, 245, 0.10)`，`--primary-badge: rgba(245, 245, 245, 0.72)`
- `--ring-track: rgba(255, 255, 255, 0.12)`，`--mini-empty: rgba(255, 255, 255, 0.12)`
- `--danger: #fb7185`，`--danger-text: #fb7185`，`--danger-tile: rgba(244, 63, 94, 0.22)`，`--danger-tint: rgba(244, 63, 94, 0.14)`
- `--border: rgba(255, 255, 255, 0.10)`，`--border-strong: rgba(255, 255, 255, 0.20)`，`--scrim: rgba(21, 21, 21, 0.62)`
- `--tooltip-bg: #f5f5f5`，`--tooltip-fg: #151515`，`--focus-ring: #f5f5f5`

## 3. 页面布局与精确几何

- **居中舞台 `.mn-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg); font-family: var(--font-sans);`
- **主容器 `.mn-shell`**：`width: 100%; max-width: 448px; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 12px;`
- **顶部最高纪录 `.mn-best`**：`margin: 0; font-size: 14px; line-height: 20px; color: var(--muted-fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums verified clean */`，内容 `Best lock <span class="mn-best-val">0.00×</span>`（数值 `font-weight: 500; color: var(--fg);`）。
- **主游戏区 `.mn-game`**：`width: 100%; display: flex; flex-direction: column; gap: 16px;`
- **顶栏 `.mn-top`**（`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;`）：
  - **左侧地雷数步进器 `.mn-stepper`**：胶囊容器 `height: 40px; padding: 4px; border-radius: 9999px; border: 1px solid var(--border); background: var(--card); display: inline-flex; align-items: center; gap: 4px;`（回合进行中 `opacity: 0.5; pointer-events: none;`）。左右 `30×30px` 圆形加减钮（`background: var(--muted)`，`−` / `+` 14×14 SVG，范围 `1`–`24`，默认 `3`）；中间数值区 `min-width: 54px; padding: 0 6px; gap: 6px; font-size: 14px; font-weight: 500; tabular-nums;` 显示 `16×16` 地雷 SVG（`color: var(--muted-fg)`）与数字。
  - **右侧实时倍率与安全率环 `.mn-readout`**（`text-align: right;`）：
    - 倍率值 `.mn-mult`：`font-size: 24px; line-height: 30px; font-weight: 500; letter-spacing: -0.02em; color: var(--fg); tabular-nums;`（触雷时改 `--muted-fg` 并加 `2px` 删除线）。
    - 副行 `.mn-sub`：`margin: 2px 0 0; display: flex; align-items: center; justify-content: flex-end; gap: 6px; font-size: 12px; line-height: 16px; color: var(--muted-fg); tabular-nums;`：
      - 进行中/空闲时左侧放 `14×14` SVG `OddsRing`（`viewBox="0 0 14 14"`, `transform: rotate(-90deg)`）：底环 `r=5.5, stroke-width=2, stroke=var(--ring-track)`，进度环 `stroke-dasharray="34.5575"`, `stroke-dashoffset = 34.5575 * (1 - safe)`，`safe < 0.5` 用 `var(--danger)` 否则 `var(--primary)`。
      - 文案：空闲 `First pick {percent}% safe`；进行中 `{percent}% safe · next {multiplier}`；锁定结束 `Multiplier`；触雷结束 `Multiplier lost`。
- **5×5 棋盘面板 `.mn-board-wrap`**：
  - 同心圆角容器：`position: relative; border-radius: 24px; background: var(--board-bg); padding: 12px;`（`12px` 格圆角 + `12px` 内边距 = `24px` 外圆角）。
  - 网格 `<fieldset class="mn-grid">`：`margin: 0; padding: 0; border: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px;`（结果票根弹出时设 `inert` 移出 Tab 序）。
  - 每枚格子 `.mn-tile`（`<button type="button">`，`aspect-ratio: 1 / 1; border-radius: 12px; position: relative; display: grid; place-items: center;`）：
    - 进行中未翻格：`background: var(--card); border: 1px solid var(--border); cursor: pointer;`；细指针悬停上浮 `translateY(-2px)` 且边框切 `--border-strong`，按压缩放 `0.96`。
    - 空闲未翻格：`background: var(--card-idle); border: 1px solid transparent;`。
    - 已翻出宝石格：`background: var(--primary-tile);`，左上角（`top: 6px; left: 8px`）显示 `11px` 翻开序数（`1, 2, 3…`, `font-weight: 500; color: var(--primary-badge); tabular-nums`），居中绘制 `45%` 宽高的宝石内联 SVG（`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `color: var(--primary)`：`<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>`）。
    - 触雷格：`z-index: 10; background: var(--danger-tile);`，居中绘制 `45%` 宽高的 8 刺地雷 SVG（`viewBox="0 0 24 24"`，`color: var(--danger)`：8 条放射刺，轴向 4 刺 `r: 6→10.5` 线宽 `2.5`、对角 4 刺 `r: 6→9` 线宽 `2`，中心实心圆 `r=6.5`，左上高光圆 `cx=9.75, cy=9.75, r=1.6, fill=#fff, opacity=0.75`），触发 `300ms` 水平震颤与 `450ms` 玫红扩散冲击波环。
    - 回合结束自动揭晓的未选格：`background: var(--card-unpicked);`，图标以 `opacity: 0.4` 按距末次落子切比雪夫环距 `25ms/环` 向外涟漪显现。
  - **结果票根浮层 `.mn-ticket-wrap`**：回合结算涟漪/庆祝脉冲结束后在半透明模糊遮罩上居中弹出最大宽 `272px` 的撕口票根（左右 `y = 104px` 切 `9px` 圆形缺口 + `drop-shadow`）：上部 `104px` 淡彩底展示 `LOCKED IN` / `MINE HIT` 与 `30px` 倍率（触雷加删除线），虚线下方左列 3 行数据（`Gems`、`Mines`、`Odds beaten` 或 `Lost on pick`）+ 右侧 `5×5` 迷你回放图（`52px` 宽，`3px` 间距，2px 圆角小格分别以实心 `--primary`、实心 `--danger`、玫红描边环和淡灰底呈现整盘分布）。点击遮罩或按 `Escape` 收起并聚焦回主按钮。
- **底部控制栏 `.mn-controls`**（`display: flex; align-items: center; gap: 8px;`）：
  - 主按钮 `.mn-main-btn`（`flex: 1; height: 40px; border: 0; border-radius: 9999px; background: var(--primary); color: var(--primary-fg); font-size: 14px; font-weight: 500; tabular-nums;`）：空闲 `Start`、进行中 `Lock in {multiplier}`（0 颗宝石时用 `aria-disabled="true"` 降透 `0.5` 而不丢键盘焦点）、结束 `Play again`。
  - 音效钮 `.mn-sound-btn`（`40×40px` 圆形钮，`border: 1px solid var(--border); background: var(--muted); color: var(--muted-fg)`，开启切 `--fg`，上方纯 CSS Tooltip `Sound`）。

## 4. 倍率公式、Web Audio 音效与无障碍交互

- **公平倍率公式**：`minesMultiplier(25, mines, gems) = ∏_{i=0}^{gems-1} (25 - i) / (25 - mines - i)`，安全概率 `safe = (25 - mines - gems) / (25 - gems)`。对 `3` 雷：1 颗 `1.14×`、2 颗 `1.30×`、3 颗 `1.49×`、4 颗 `1.73×`（`86% safe · next 2.02×`）、6 颗 `2.37×`。
- **动效节奏**：开局对角波浪 `(row + col) * 25ms` 弹性入场；翻中宝石回弹 `0.92 → 1` 且图标由 `scale(0.25) blur(4px)` 清晰弹现；主动锁定时已选宝石按序每 `40ms` 脉冲 `1 → 1.2 → 1`。
- **Web Audio 合成**：连中宝石触发 G5 五声音阶爬升钟音（每第 5 颗附双音前奏、第 3 颗起附五度泛音），触雷低通扫频噪声加低频重击，锁定播放 C 大调上行琶音。
- **键盘与减少动态**：棋盘采用漫游 `tabindex`（仅当前焦点格 `tabindex="0"`），支持 `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End` 移动焦点与 `Enter`/`Space` 翻格；`Escape` 关票根；全控件配 `2px` `--focus-ring`；`prefers-reduced-motion: reduce` 下取消缩放/模糊/震颤/冲击波，仅留透明淡入。静止态或 `?static=1` 零 `rAF` 空转。

## 5. 确定性 URL 参数与封面校验态

- 支持 `?theme=light|dark`、`?demo=1`、`?demo=cashed`、`?demo=busted`、`?static=1`。
- **`?demo=1&static=1` 确定性示范态（封面状态）**：
  - 顶部显示 `Best lock 3.42×`；
  - 步进器值为 `3` 且处于进行中禁用态（`opacity: 0.5`）；
  - 隐含地雷位于格下标 `[3, 14, 21]`，已按顺序翻出 4 颗安全宝石位于格下标 `[6, 12, 8, 17]`（对应第 2 行第 2 列标 `1`、第 3 行第 3 列标 `2`、第 2 行第 4 列标 `3`、第 4 行第 3 列标 `4`），其余 21 格为可点未翻态；
  - 右上读数显示 `1.73×`，下方安全率环填充 `85.7%` 并配文案 `86% safe · next 2.02×`；
  - 底部主按钮显示 `Lock in 1.73×`，右侧音效钮处于关闭态；
  - 静止态零 `rAF` 空转，点击任意未翻格或主按钮均可继续互动。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?demo=1&static=1`，浅色模式。
