# 像素爆裂下拉选择器（Pixel-Burst Select Dropdown）

借鉴 Bencho Finds「Pixel-burst select」（原设计 George，`https://bencho.dev/finds/vanjek-pixel-select`）的网格像素消融下拉微交互技法：极简全胶囊触发钮展开时，按当前选项的专属五阶色板从触发钮下方倾泻出 `4×4` 网格对齐的抛物线方块像素瀑布，同步裁切显露圆角下拉菜单；点选新选项时，新主题色的双瓣像素云自下而上涌过触发钮并在槽内以 `2×2` 微像素粒碎化切换当前文案。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、色板、确定性像素波公式、交互与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 加载 Google Fonts `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（禁止声明未加载字体）。
- CSS 变量使用 `--fg-*` / `--surface` / `--trigger-*` / `--menu-*` 等语义命名，严禁空声明。

---

## 2. 视口、尺寸与垂直居中锚点

- 封面视口：`640×400`（缩放 2× 输出 `1280×800`）。
- `.stage` 全屏居中（`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 20px 16px; overflow: hidden;`）。
- 外层定位容器 `.select-anchor`：**`width: min(284px, calc(100vw - 32px)); height: 264px; position: relative;`**。
  - 固定总高 `264px`（触发钮 `44px` + 间距 `8px` + 菜单高 `212px`）使组件在 `640×400` 视口中精确垂直居中（触发钮顶边落在 `y = 68px`），确保 `1440×900`、`640×400` 与 `390×844` 均**零横向滚动**。
- **胶囊触发钮 `.trigger-btn`**（`z-index: 20`，位于像素层之上保持白胶囊本体清晰）：
  - `width: 100%; height: 44px; padding: 0 16px 0 18px; border-radius: 9999px; border: 1px solid var(--trigger-border); background: var(--surface); box-shadow: var(--trigger-shadow); display: flex; align-items: center; gap: 10px;`
  - 左侧前缀 `.prefix`：`Tone`（`14px / 400`，`--fg-muted`）
  - 中部值槽 `.value-slot`（`flex: 1; min-width: 0; height: 26px; display: flex; align-items: center; position: relative`）：内含 `.value-text`（`14px / 500 / ls -0.008em`，`--fg-primary`）与叠放其上的微型像素画布 `.label-burst-canvas`（`left: -4px; top: -2px; width: calc(100% + 8px); height: calc(100% + 4px); z-index: 25`）
  - 右侧箭头 `.chevron`：`14×14` SVG（`M3.5 5.5 L7 9 L10.5 5.5`，`stroke-width: 1.75`），`aria-expanded="true"` 时 `rotate(180deg)`（`260ms cubic-bezier(0.22, 1, 0.36, 1)`）。
- **下拉菜单卡片 `.menu-card`**（包裹于 `.menu-wrap`，`position: absolute; top: 52px; left: 0; width: 100%; z-index: 10`）：
  - `border-radius: 16px; padding: 6px; background: var(--surface); border: 1px solid var(--menu-border); box-shadow: var(--menu-shadow);`
  - **5 个选项行 `.option-row`**：每行 `height: 40px; padding: 0 12px; border-radius: 10px`（同心圆角 `16 - 6 = 10`），`font-size: 14px; font-weight: 400`，未选中字色 `--fg-secondary`，选中行 `aria-selected="true"` 为 `font-weight: 600`、`--fg-primary` 并于右侧显示 `14×14` 对勾 SVG（`M3 7.5 L6 10.5 L11.5 4.5`，`stroke-width: 1.85`）；悬停或键盘激活行背景 `--row-hover`。

---

## 3. 五套主题选项与双主题色表

| `id` | 文案 | 浅色模式 5 阶像素色板 | 深色模式 5 阶像素色板 |
|---|---|---|---|
| `prism` | `Prism Mist` | `#4C1D95, #6D28D9, #7C3AED, #8B5CF6, #C4B5FD` | `#5B21B6, #7C3AED, #8B5CF6, #A78BFA, #DDD6FE` |
| `cinder` | `Cinder Glow` | `#9A3412, #DC2626, #EA580C, #F97316, #FDBA74` | `#B91C1C, #EF4444, #F97316, #FB923C, #FED7AA` |
| `basalt`（默认） | `Basalt Dusk` | `#09090B, #18181B, #27272A, #3F3F46, #71717A` | `#3F3F46, #52525B, #71717A, #A1A1AA, #E4E4E7` |
| `cobalt` | `Cobalt Drift` | `#1E40AF, #1D4ED8, #1D7CF2, #0EA5E9, #38BDF8` | `#1D4ED8, #2563EB, #1D7CF2, #38BDF8, #7DD3FC` |
| `lichen` | `Lichen Pulse` | `#15803D, #16A34A, #4ADE00, #65E817, #A3F75B` | `#16A34A, #22C55E, #4ADE00, #84CC16, #BEF264` |

### 界面表面令牌（支持 `prefers-color-scheme: dark` 与 `?scheme=light|dark` / `?theme=light|dark`）
- **浅色（默认）**：`--stage-bg: #F7F7F7`、`--surface: #FDFDFD`、`--fg-primary: #111113`、`--fg-secondary: #323236`、`--fg-muted: #787880`、`--trigger-border: #D6D6DA`、`--trigger-border-hover: #BCBCC2`、`--menu-border: #E4E4E8`、`--row-hover: #EFEFF2`、`--trigger-shadow: 0 1px 2px rgba(17,17,19,0.04)`、`--menu-shadow: 0 16px 36px -8px rgba(17,17,19,0.09), 0 4px 12px -2px rgba(17,17,19,0.05)`、`--focus-ring: #1D7CF2`。
- **深色**：`--stage-bg: #111113`、`--surface: #1B1B1F`、`--fg-primary: #F4F4F6`、`--fg-secondary: #C6C6CE`、`--fg-muted: #82828C`、`--trigger-border: #32323A`、`--trigger-border-hover: #484852`、`--menu-border: #2C2C33`、`--row-hover: #27272E`、`--trigger-shadow: 0 1px 2px rgba(0,0,0,0.36)`、`--menu-shadow: 0 20px 44px -8px rgba(0,0,0,0.62), 0 4px 14px rgba(0,0,0,0.42)`、`--focus-ring: #60A5FA`。

---

## 4. 确定性 `4×4` 像素爆裂引擎（核心技法）

在 `.select-anchor` 上叠加高 DPR 画布 `.burst-canvas`（`left: -76px; top: -54px; width: calc(100% + 152px); height: calc(100% + 108px); z-index: 15; pointer-events: none`），使用 `CELL = 4` CSS px 整数网格对齐渲染，所有噪声与随机值均由 **Mulberry32 确定性种子 `0x51A7F3C9`** 预生成（`64×64` 平滑 2D 值噪声 `noise2D` + `128×128` 单元哈希 `cellRand` 与选色哈希 `cellColorRand`）。

### 展开波（Opening，`duration: 620ms`，`p = easeOutCubic(t)`）
1. **同步裁切菜单**：`revealDepth = clamp(p * 252 - 12, 0, 248)`，对 `.menu-card` 应用 `clip-path: inset(0px -36px <max(0, 212 - revealDepth)>px -36px)`（左右留 `-36px` 不裁切卡片阴影），使菜单从顶部随像素前沿下落逐行显现（在 `p = 0.58` 时 `revealDepth ≈ 134px`，清晰露出 `Prism Mist`、`Cinder Glow` 与半透现的 `Basalt Dusk`）。
2. **抛物线像素瀑布前沿**：
   - 遍历 `yRel = gy * 4 - 54 >= 38` 且归一化横坐标 `|u| <= 1.04 + 0.18 * sin(p * PI) + (n - 0.5) * 0.20` 的网格单元；
   - `n = noise2D(gx * 0.19, gy * 0.19 + p * 2.2)`；
   - 中心下垂弧线 `dip = cos(min(1, |u|) * PI * 0.5) * 34 * sin(p * PI)`；
   - `frontY = 44 + p * 224 + dip + (n - 0.5) * 28`，`dist = yRel - frontY`；
   - **前沿高饱和密集带（`dist ∈ [-22, +24]`）**：按 `density = (0.36 + 0.62 * max(0, 1 - |dist - 1| / 25)) * edgeTaper * globalFade` 绘制 `4×4` 实色方块，前沿下方偏深蓝/主色（色板 0–2），中段主色/亮青（1–3），后沿高光（2–4）；
   - **尾迹雾散过渡带（`dist ∈ [-66, -22)`）**：混合约 48% 表面色半透雾块（浅色 `rgba(253,253,253,0.90)` / 深色 `rgba(27,27,31,0.88)`）与 52% 主题浅亮方块（色板 3–4），自然衔接上方显露的白色菜单。

### 选定收起波（Closing，`duration: 540ms`，`p = easeInOutCubic(t)`）
1. 点选选项后先锁定勾选（`40ms`）并切换至**新选项的色板**，触发自下而上涌升的像素浪；`p < 0.52` 时按 `remainingH = 212 * (1 - p / 0.48)` 从底部向上裁切抹除下拉卡，`p >= 0.52` 隐藏菜单。
2. **双瓣像素云涌过胶囊触发钮**：`frontY = 238 - p * 412 - lobeLift + (n - 0.5) * 22`（含左右双高斯隆起与右侧微扩），带宽 `72 + 64 * pillSplash`，云团环绕并漫出白胶囊触发钮顶缘上方。
3. **触发钮文案 `2×2` 微像素切换**：当 `p ∈ [0.34, 0.82]` 时，在 `.label-burst-canvas` 上以 `2×2` 方块像素按双带字形权重散射混合前景色与新主题色，于 `p = 0.58` 无缝替换 `.value-text` 文案，随后消散还原清晰文字。

---

## 5. 交互、键盘无障碍与减少动态降级

- 支持严格**再点收起（Toggle-to-close）**、点击外部收起、以及动画中途打断无缝反向。
- 触发钮使用 `role="combobox"`、`aria-haspopup="listbox"`、`aria-expanded`、`aria-controls`、`aria-activedescendant`，按下轻微按压反馈 `scale(0.988)`，支持 `ArrowDown / ArrowUp / Home / End / Enter / Space / Escape` 全键盘操作与清晰 `:focus-visible`。
- `prefers-reduced-motion: reduce`：跳过像素画布绘制，仅用 `140ms` 淡入淡出开合菜单并即时切换文案。

---

## 6. URL 截图定格参数

- `?state=open-burst&theme=cobalt&p=0.58`（**主封面截图参数**）：选中 `Cobalt Drift`（`aria-expanded="true"`、箭头朝上），定格展开像素瀑布 `p = 0.58`，画面同时呈现顶部白胶囊触发钮 `Tone  Cobalt Drift  ⌃`、已显露的上半张圆角白菜单（`Prism Mist`、`Cinder Glow` 与被像素前沿交错轻覆的 `Basalt Dusk`）以及下方浓郁的多阶钴蓝/天蓝 `4×4` 方块像素瀑布。
- `?state=close-burst&theme=cobalt&from=basalt&p=0.58`：定格自下而上蓝像素云漫过白胶囊与槽内 `2×2` 像素文字切换。
- `?open&theme=basalt`：定格完全展开的静态下拉菜单（`Basalt Dusk` 带勾选）。
- 兼容 `?theme=cobalt&scheme=dark` 或多值 `?theme=`，色板名与深浅主题互不冲突。
