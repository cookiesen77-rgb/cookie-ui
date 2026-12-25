# 色温光谱灯光滑块（Warmth Spectrum Slider — Studio Lighting）

智能演播室灯光控制面板，核心技法是「滑块轨道即光谱本身」（技法参考 Bencho Finds · *The slider is the colour*，原设计 Fabian Albert，全部代码、色温计算、三灯具状态与视觉细节 100% 原创自写）：宽大丰润的全出血色温渐变轨道横跨 `2200K`（烛光琥珀）→ `4350K`（中性日光白）→ `6500K`（冰川冷蓝），竖向精细游标与等宽开尔文读数胶囊（如 `3200K`）由阻尼弹簧直接驱动滑行于色带之上，并在穿越高亮日光白与深色两端时实时按 WCAG 相对亮度平滑反转深浅字色对比；卡片顶部随当前色温与亮度洒出柔和环境光晕，并配有亮度伴随滑块、3 盏可切换与独立开关的演播室灯具与 4 档色温快捷预设。

请产出**单个自包含 HTML 文件**（除 Google Fonts `<link>` 外零外部依赖、零外链图片与图标），严格还原以下尺寸比例、色温 RGB 公式、阻尼弹簧参数、双主题配色与 URL 确定性参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 声明 `<link rel="preconnect">` 与固定字重 Google Fonts `<link>`：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置不可见 `1×1px` 预热节点覆盖 `Inter 400/500/600/700` 与 `JetBrains Mono 400/500`，并在脚本里调用 `document.fonts.load(...)` 加载所有字重。
- 字体栈：`--wsl-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--wsl-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 全部 CSS 类名使用 `.wsl-*`，全部自定义属性使用 `--wsl-*`；包含 `[hidden] { display: none !important; }`；所有含 `tabular-nums` 的规则均标注 `/* tnum-checked: verified clean separator spacing */`。
- 文件顶部保留中英双语 MIT 技法复刻声明，署名 `Bencho Finds · The slider is the colour（原设计 Fabian Albert）`（`https://bencho.dev/finds/fabian-warmth-slider`）。
- 首屏渲染、弹簧收敛后、`?static=1` 及 `prefers-reduced-motion: reduce` 下严格 **0 空转 `rAF`**。

---

## 2. 三层双主题与动态环境光晕（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（严禁 `?scheme=`）和 `?static=1`，脚本监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时重算高对比主题色。

- **深色主题（主封面默认 `?theme=dark`）**：
  - `--wsl-stage: #0B0C10`、`--wsl-panel-bg: #15171E`、`--wsl-panel-border: rgba(255, 255, 255, 0.085)`
  - `--wsl-surface: rgba(255, 255, 255, 0.038)`、`--wsl-surface-selected: rgba(255, 255, 255, 0.082)`、`--wsl-surface-selected-border: rgba(255, 255, 255, 0.22)`
  - `--wsl-track-bg: rgba(255, 255, 255, 0.06)`、`--wsl-track-ring: rgba(255, 255, 255, 0.13)`
  - `--wsl-fg: #F4F5F9`、`--wsl-fg-secondary: #C5CAD7`、`--wsl-muted: #8B92A5`、`--wsl-focus: #60A5FA`
  - 顶部环境光晕上限 `--wsl-wash-max: 0.26`，顶部 `1px` 镜面光边上限 `--wsl-rim-max: 0.62`，舞台背景柔和光晕上限 `--wsl-stage-glow-max: 0.15`。
- **浅色主题**：
  - `--wsl-stage: #ECEEF2`、`--wsl-panel-bg: #FFFFFF`、`--wsl-panel-border: rgba(16, 18, 24, 0.08)`
  - `--wsl-surface: #F4F5F8`、`--wsl-surface-selected: #FFFFFF`、`--wsl-surface-selected-border: rgba(16, 18, 24, 0.22)`
  - `--wsl-track-bg: #EAECEF`、`--wsl-track-ring: rgba(16, 18, 24, 0.11)`
  - `--wsl-fg: #14161D`、`--wsl-fg-secondary: #3A3F4E`、`--wsl-muted: #646B7D`、`--wsl-focus: #2563EB`
  - 浅色下当采样色温相对亮度 `L > 0.52` 时，按系数 `clamp(0.84 - (L - 0.52) * 0.42, 0.62, 0.84)` 适度压深 `--wsl-kelvin-accent-rgb`，避免日光白色调在白卡上发灰隐形。

---

## 3. 精确色温光谱与 WCAG 对比度反转公式

色温范围 `K_MIN = 2200` 至 `K_MAX = 6500`，归一化位置 `t = clamp((kelvin - 2200) / 4300, 0, 1)`。CSS `linear-gradient(90deg, ...)` 与 JS `sampleSpectrumRGB(t)` 共用同一组 7 段线性插值色标：

| `t` | 色温 | Hex | RGB |
|---|---|---|---|
| `0.00` | `2200K` | `#E6681B` | `(230, 104, 27)` |
| `0.17` | `2931K` | `#FF9E44` | `(255, 158, 68)` |
| `0.34` | `3662K` | `#FFD7A8` | `(255, 215, 168)` |
| `0.50` | `4350K` | `#FFF8F0` | `(255, 248, 240)` |
| `0.66` | `5038K` | `#D7E9FF` | `(215, 233, 255)` |
| `0.83` | `5769K` | `#84B6FF` | `(132, 182, 255)` |
| `1.00` | `6500K` | `#3E7CEB` | `(62, 124, 235)` |

- **WCAG 相对亮度**：`L = 0.2126 * lin(R) + 0.7152 * lin(G) + 0.0722 * lin(B)`（`lin(c) = s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055)^2.4`，`s = c / 255`）。
- **自适应明暗反转**：
  - 分别对游标位置 `t` 与读数胶囊中心位置 `badgeCenterT` 采样 RGB 并算 `L`。
  - `L >= 0.42`（约 `2866K–5950K` 暖白至高亮日光白）：`data-contrast="dark"` —— 游标深炭 `rgba(20,22,28,0.88)` 配白光环，胶囊深字 `#14161D` 配磨砂浅底 `rgba(255,255,255,0.44)`。
  - `L < 0.42`（深烛光琥珀与冰川深蓝两端）：`data-contrast="light"` —— 游标纯白 `rgba(255,255,255,0.96)` 配暗光环，胶囊白字 `#FFFFFF` 配磨砂深底 `rgba(14,16,22,0.30)`。

---

## 4. 精确几何结构与交互物理（基准视口 `800×500`）

- **主面板 `.wsl-panel`**：居中 `width: min(504px, calc(100vw - 32px)); padding: 20px; border-radius: 26px; gap: 14px;`。顶部叠放 `height: 196px` 径向环境光晕 `.wsl-wash`（`radial-gradient(108% 92% at 50% -22%, ...)`）与 `1px` 色温高光顶线 `.wsl-rim`。
- **顶栏 `.wsl-header`**：左侧 `34×34px` 圆角灯珠徽标（内嵌 18px 灯泡 SVG）+ 标题 `Studio Light`（`15px / 600`）+ 副标题（6px 状态点 + `2 of 3 active · Warm White`，`12px`）；右侧 `height: 32px` 胶囊总控钮 `All On / All Off`（一键全开/全关）。
- **3 盏演播室灯具 `.wsl-fixtures`**（`3` 等列 `gap: 8px`，圆角 `14px`）：
  1. `Desk Lamp`（默认选中、开启，读取 URL `?kelvin` 与 `?brightness`，默认 `3200K · 84%`）
  2. `Ceiling Wash`（默认开启，`3800K · 68%`）
  3. `Wall Sconce`（默认关闭，`2600K · 52%`，显示 `Off`）
  - 点击卡片本体切换当前编辑灯具并弹簧平滑过渡滑块；右上角独立 `28×16px` 拨动开关（`role="switch"`，带 `::before` `inset: -8px` 扩大热区）即时开关该灯具。
- **亮度伴随滑块 `.wsl-bright-track`**（`height: 44px; border-radius: 14px;`）：
  - `role="slider"`（`0–100%`），右侧显示等宽百分比 `84%`，内部填充当前色温渐亮光带与 `4×20px` 竖条手柄（拖拽时扩至 `5×24px`），左右两端各置 `14px` 明暗太阳 SVG，光带覆盖后自动转深色高对比。
- **核心色温光谱滑块 `.wsl-warmth-track`**（`height: 78px; border-radius: 18px;`）：
  - `role="slider"`（`2200–6500K`），底部排布 `11` 条微细刻度线，左右留 `TRACK_PAD = 18px` 行程边距；
  - `5×48px` 竖向游标（拖拽扩至 `6×54px`）与 `height: 29px; border-radius: 9px; font-size: 13px` 磨砂等宽读数胶囊（`3200K`）直接滑行于色带内部；当 `t > 0.68` 时胶囊自动翻至游标左侧防贴边裁切。
  - **固定步长阻尼弹簧**：`k = 360, d = 28, dt = 1/240`，位置误差 `< 0.00025` 且速度 `< 0.0005` 即收敛停帧（0 空转 `rAF`）。
- **4 档快捷色温预设 `.wsl-presets`**（`4` 等列 `gap: 6px`，`height: 44px; border-radius: 12px;`）：
  - `Candle 2400K`（`#EE7A29`）、`Warm 3200K`（`#FFB66D`）、`Daylight 4800K`（`#E2EEFF`）、`Crisp 6200K`（`#538CF1`），当前色温落在 `±120K` 内自动点亮选中态。
- **完整键盘操作**：色温滑块支持 `←/→/↑/↓`（`±50K`，按住 `Shift` 为 `±250K`）、`PageUp/PageDown`（`±500K`）、`Home/End`（`2200K/6500K`）；亮度滑块支持 `±2%`（`Shift ±10%`）、`PageUp/Down ±20%`、`Home/End`。所有交互件具备 `:focus-visible` 焦点环。

---

## 5. URL 确定性参数与封面规格

- `?theme=light|dark`（切换浅色/深色主题）
- `?static=1`（冻结静态渲染，禁用过渡与 `rAF`）
- `?kelvin=2200..6500`（默认 `3200`）
- `?brightness=0..100`（默认 `84`）
- **主封面参数**：`?theme=dark&kelvin=3200&brightness=84&static=1`，视口 **`800×500`**（DPR `1.6` 输出 `1280×800`）。
