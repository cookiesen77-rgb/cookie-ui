# 3D 封面流倍率滑轮演示（3D Cover-Flow Multiplier Reel）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Motion CDN，零外链图片与图标包），改写自 beUI Slide Game（MIT License，Copyright (c) 2026 Saurabh Chauhan，原项目地址 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留简洁 MIT 改写注释，全部文案中性化为积分/娱乐演示（`Demo balance` / `Points` / `Bonus on hit`，不出现真钱赌博引导或货币符号）。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，以及 `display=swap`）：
- `Inter`：`wght@400;500;600`（禁用 `* Variable` 与任何未加载字体名）
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有非等宽规则中使用 `font-variant-numeric: tabular-nums` 时，均在规则体内保留 `/* tnum-checked: Inter tabular-nums verified clean */`。

## 2. 颜色令牌、物理卡面与双主题

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，并以 `:root[data-theme="dark"]` / `:root[data-theme="light"]` 显式覆盖；`<head>` 内联脚本仅解析 `?theme=light|dark`（不读取其他主题查询参数），并监听 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。全部样式类名统一使用 `.sg-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--card: #ffffff`，`--fg: #0b0b0b`
- `--muted: #f2f2f2`，`--muted-panel: rgba(242, 242, 242, 0.55)`，`--muted-fg: #636363`
- `--primary: #171717`，`--primary-fg: #fafafa`，`--primary-text: #111111`
- `--border: rgba(11, 11, 11, 0.09)`，`--border-strong: rgba(11, 11, 11, 0.16)`，`--ring-inset: rgba(11, 11, 11, 0.06)`，`--tab-idle: rgba(11, 11, 11, 0.45)`
- `--pill-cool-bg: rgba(11, 11, 11, 0.06)`，`--pill-cool-fg: #636363`
- `--pill-warm-bg: rgba(16, 185, 129, 0.14)`，`--pill-warm-fg: #047857`
- `--pill-hot-bg: rgba(245, 158, 11, 0.16)`，`--pill-hot-fg: #b45309`
- `--pill-jackpot-bg: rgba(244, 63, 94, 0.14)`，`--pill-jackpot-fg: #be123c`
- `--loss: #f43f5e`，`--loss-text: #be123c`，`--tooltip-bg: #171717`，`--tooltip-fg: #fafafa`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--card: #1c1c1c`，`--fg: #f2f2f2`
- `--muted: #242424`，`--muted-panel: rgba(38, 38, 38, 0.55)`，`--muted-fg: #909090`
- `--primary: #f5f5f5`，`--primary-fg: #151515`，`--primary-text: #fafafa`
- `--border: rgba(255, 255, 255, 0.10)`，`--border-strong: rgba(255, 255, 255, 0.18)`，`--ring-inset: rgba(255, 255, 255, 0.07)`，`--tab-idle: rgba(255, 255, 255, 0.48)`
- `--pill-cool-bg: rgba(255, 255, 255, 0.07)`，`--pill-cool-fg: #9a9a9a`
- `--pill-warm-bg: rgba(16, 185, 129, 0.16)`，`--pill-warm-fg: #34d399`
- `--pill-hot-bg: rgba(245, 158, 11, 0.16)`，`--pill-hot-fg: #fbbf24`
- `--pill-jackpot-bg: rgba(244, 63, 94, 0.16)`，`--pill-jackpot-fg: #fb7185`
- `--loss: #f43f5e`，`--loss-text: #fb7185`，`--tooltip-bg: #f5f5f5`，`--tooltip-fg: #151515`，`--focus-ring: #f5f5f5`

**物理倍率卡片固定四档配色**（浅/深双主题一致 `/* theme: fixed */`）：
- `cool`（`< 2×`）：`background: #3f3f46; color: #ffffff;`
- `warm`（`2× – < 10×`）：`background: #059669; color: #ffffff;`
- `hot`（`10× – < 100×`）：`background: #fbbf24; color: #451a03;`
- `jackpot`（`>= 100×`）：`background: #e11d48; color: #ffffff;`

## 3. 页面布局与精确 3D 封面流几何

- **居中舞台 `.sg-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg); font-family: var(--font-sans);`
- **主容器 `.sg-shell`**：`width: 100%; max-width: 768px; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 12px;`
- **顶部积分余额行 `.sg-balance`**：`margin: 0; font-size: 14px; line-height: 20px; color: var(--muted-fg); tabular-nums;`，内容 `Demo balance <span class="sg-bal-val">1,000 pts</span>`（数值 `font-weight: 500; color: var(--fg);`）。
- **主卡片 `.sg-card`**：桌面双栏布局 `width: 100%; display: flex; flex-direction: row; gap: 12px; padding: 12px; border-radius: 24px; border: 1px solid var(--border); background: var(--card);`（同心圆角：`24px` 外圆角 = `12px` 舞台圆角 + `12px` 内边距）；窄屏（`@media (max-width: 640px)`）切换 `flex-direction: column-reverse;` 使滑轮置顶、控制区排成两列置底。
- **左侧控制栏 `.sg-sidebar`**（桌面 `width: 224px; flex-shrink: 0; display: flex; flex-direction: column; gap: 12px;`）：
  - **Points 输入胶囊**：`12px` 弱化标签 `Points` + `40px` 高全圆角胶囊输入框（`border: 1px solid var(--border); background: var(--bg); padding: 0 4px 0 12px;`），含可编辑十进制输入框（默认 `100`）、弱化单位 `pts`（`12px`）与 `½`、`2×` 两枚 `32px` 高快捷缩放按钮（`padding: 0 10px; border-radius: 9999px`）。
  - **Target 目标下拉框**：`12px` 弱化标签 `Target` + `40px` 高全圆角自定义下拉触发钮（`padding: 0 14px`，右端向下箭头 SVG），支持键盘选择 `1.5×, 2×, 3×, 5×, 10×, 25×, 100×`（默认 `2×`）。
  - **参数摘要框 `.sg-stats`**（`<dl>`，`border-radius: 12px; background: var(--muted-panel); padding: 10px 12px; display: grid; gap: 8px; font-size: 12px; line-height: 16px;`）：
    - `Hit chance`：`{chance}`（`99 / target` 保留两位小数，如 `49.50%`）
    - `Bonus on hit`：`+{amount} pts`（`points * (target - 1)`，如 `+100 pts`）
  - **主操作按钮 `.sg-play-btn`**（`margin-top: auto; height: 48px; width: 100%; border: 0; border-radius: 9999px; background: var(--primary); color: var(--primary-fg); font-size: 16px; font-weight: 500; tabular-nums;`）：文案依次为 `Slide` / `Sliding…` / `Enter points` / `Slide again`，不可操作时用 `aria-disabled="true"` 保持键盘焦点。
- **右侧滑轮主区 `.sg-main`**（`flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px;`）：
  - **顶栏 `.sg-header`**（`height: 32px; display: flex; align-items: center; gap: 8px; padding-left: 4px;`）：`14×14` 历史时钟 SVG + 最多 12 枚倒序历史胶囊（右端 `85%→100%` 渐隐蒙版，按四档热度着色，空态显示 `Recent rounds show here`）+ 右侧 `32×32px` 音效开关钮与上方 Tooltip `Sound`。
  - **3D 封面流滑轮舞台 `.sg-reel`**：
    - `position: relative; flex: 1; min-height: 175px; overflow: hidden; border-radius: 12px; background: var(--muted-panel); box-shadow: inset 0 0 0 1px var(--ring-inset);`
    - 透视与双侧渐隐层 `.sg-reel-mask`：`position: absolute; inset: 0; perspective: 900px; mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);`
    - 卡带条 `.sg-strip`：`position: absolute; top: 0; bottom: 0; left: 50%; display: flex; align-items: center; gap: 10px; transform-style: preserve-3d;`
    - **精确封面流变换公式**：单卡尺寸 `CARD_WIDTH = 80px`、`CARD_HEIGHT = 108px`、`GAP = 10px`、`PITCH = 90px`，第 `i` 张卡中心位置 `center = i * 90 + 40`，由卡带平移 `x` 得相对中心距离 `d = (x + center) / 90`：
      - `scale = Math.max(0.80, 1.12 - 0.10 * Math.abs(d))`（中央卡放大 `1.12×`）
      - `rotateY = Math.max(-50, Math.min(50, d * 30))`（向中心侧倾最高 `±50°`）
      - `opacity = Math.max(0.30, 1 - 0.16 * Math.abs(d))`
    - 卡面视觉（`.sg-card-face`）：`border-radius: 12px;`，立体阴影 `box-shadow: inset 0 0 0 1px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.30), 0 12px 24px -10px rgba(0,0,0,0.55);`；倍率整数部 `20px`（`>= 4` 位缩为 `16px`）`font-weight: 600; letter-spacing: -0.025em; line-height: 1;`，小数部 `.xx` 与 `×` 为 `0.7em`（`×` `margin-left: 2px; opacity: 0.7`）；凡 `multiplier >= target` 的达标卡底部居中印一条 `20×4px` 圆角横标（`bottom: 10px; background: currentColor; opacity: 0.6`）。落定后非中奖卡的内层卡面降透至 `opacity: 0.55`，中奖卡执行 `400ms` 轻鼓 `scale(1 → 1.08 → 1)`。
    - **上下中心指针缺口（EdgeTab）**：置于卡带之后以覆盖 3D 翻出卡边，内联 SVG `viewBox="0 0 36 15"`、`width: 36px; height: 15px` 居中贴顶/贴底（底部旋转 `180°`），路径 `<path d="M0 0h36v2a2 2 0 0 1-2 2h-9.5l-5.2 9.4a1.5 1.5 0 0 1-2.6 0L11.5 4H2a2 2 0 0 1-2-2Z" fill="currentColor" />`；空闲为 `--tab-idle`、滑行或命中为 `--primary`、未中为 `--loss`。
  - **底部状态眉标 `.sg-footer`**（`height: 32px; display: flex; align-items: center; justify-content: center;`）：`11px` 大写追踪 `0.08em` `font-weight: 500`：空闲 `{chance} chance of {target} · marked cards hit`；滑行带 `6px` 实心点 `Sliding · needs {target}`；命中带 `14px` 勾 `Hit · beat {target}`（`--primary-text`）；未中带 `14px` 叉 `Missed · needed {target}`（`--loss-text`）。

## 4. 两段式滑轮物理、确定性 PRNG 与 Web Audio 音效

- **确定性随机数与倍率曲线**：FNV-1a 哈希 + Mulberry32 `seeded(seed)`；倍率分布 `slideResult(rand) = min(1000000, max(1, floor(99 / (1 - rand())) / 100))`（装饰卡上限 `1000×`）。
- **两段式物理运动**：
  1. 滑行段（`4.0s`）：保留屏幕上下文 `CONTEXT = 6` 卡 + 追加 `SPIN_TILES = 48` 过渡卡 + 结果卡 + `TAIL = 6` 尾卡，按贝塞尔曲线 `[0.12, 0.7, 0.16, 1]` 急起慢刹至结果卡内部随机偏置 `to = positionOf(landed, (rand() - 0.5) * 80 * 0.7)`；
  2. 棘轮归位弹簧（`350ms` 欠阻尼弹簧 `stiffness = 320, damping = 22, mass = 1`）：从 `to` 清脆回弹并锁死在正中 `rest = positionOf(landed)`，结束后彻底停止 `rAF`。
- **过中点机械咔嗒音效**：每张卡越过中心线（限流 `>= 40ms`）播放 3 模态（`980Hz / 1820Hz / 3160Hz`, `16ms`）Web Audio 机械棘轮点击；命中结算加播 C 大调上行琶音。
- **键盘与减少动态**：全表单与下拉菜单支持完整键盘操控与 `2px` `--focus-ring`，`aria-live="polite"` 播报结果；`prefers-reduced-motion: reduce` 下点击 `Slide` 直接瞬移至目标卡结算，零动画且静止零 `rAF` 空转。

## 5. 确定性 URL 参数与封面校验态

- 支持 `?theme=light|dark`、`?demo=1`、`?demo=missed`、`?demo=idle`、`?static=1`。
- **`?demo=1&static=1` 确定性示范态（封面状态）**：
  - 顶部显示 `Demo balance 1,240 pts`；
  - 左侧输入 `Points = 100`（`pts`）、`Target = 2×`，摘要框显示 `Hit chance 49.50%`、`Bonus on hit +100 pts`，按钮文案 `Slide again`；
  - 右上历史胶囊依次为 `3.42×`（warm）、`1.48×`（cool）、`14.80×`（hot）、`1.15×`（cool）、`2.75×`（warm），音效关闭；
  - 3D 滑轮正中落定 `3.42×`（warm 翠绿卡，`scale: 1.12`, `rotateY: 0deg`, 带底部达标横标），由 `seeded("demo-win")` 生成的左右各 6 张确定性卡序为：左侧 `[3.31, 1.09, 2.96, 1.12, 3.53, 1.29]`（紧邻中央左侧可见 `3.53×` 绿与 `1.29×` 灰）、右侧 `[20.14, 2.00, 1.35, 1.06, 1.37, 3.03]`（紧邻中央右侧可见 `20.14×` 琥珀与 `2.00×` 绿），非中央卡内层降透 `0.55` 并按封面流公式侧倾渐隐；
  - 上下 EdgeTab 指针为 `--primary`，底部眉标显示 `✓ HIT · BEAT 2×`；
  - 静止态零 `rAF` 空转，所有输入和 `Slide again` 按钮仍可实时操作。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?demo=1&static=1`，浅色模式。
