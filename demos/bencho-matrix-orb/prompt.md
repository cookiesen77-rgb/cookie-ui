# 点阵 AI 状态球（Dot-Matrix AI State Orb）

借鉴 Bencho Finds「Dot-matrix orb」（`https://bencho.dev/finds/swami-matrix-orb`）的智能体多态点阵能量球技法：居中一枚由圆形遮罩裁剪的 11×11（可切 15×15）朱红渐变点阵能量球，通过连续数学场平滑过渡 **Idle**（柔和呼吸核心）、**Listening**（声波脉冲与外扩涟漪）与 **Thinking**（三核利萨如轨道融球星群）三种智能体状态，下方配垂直模糊切换的状态字幕及带弹簧滑块的圆角胶囊分段控制栏。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、尺寸、色表、数学场公式、弹簧参数与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 加载 Google Fonts `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 在 `<body>` 放置隐藏 `1px` 预载容器，分别包含 `font-weight: 400`、`500`、`600` 文本节点，保证 `document.fonts` 三档字重始终为 `loaded`。
- 字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（禁止声明未加载字体）。
- CSS 变量使用 `--page-bg` / `--fg-*` / `--bar-*` / `--pill-*` / `--dot-*` / `--orb-glow` / `--focus-ring` 语义命名，严禁空声明。

---

## 2. 视口、构图与精确尺寸

- 封面视口：`640×400`（DPR 2 → 输出 `1280×800`）。
- `.stage` 全屏居中：`min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px;`
- 纵向堆叠 `.orb-stack`（`display: flex; flex-direction: column; align-items: center;`）自上而下依次包含三段：
  1. **点阵能量球按钮 `.orb-wrap`**：
     - 尺寸：`width: min(196px, 68vw); height: min(196px, 68vw); border-radius: 50%;`（桌面与 640×400 视口严格为 `196×196`），内含等大 `<canvas class="orb-canvas">`（按 `min(devicePixelRatio, 3)` 缩放）。
     - 按压反馈 `:active` 缩至 `scale(0.975)`，`:focus-visible` 外描 `2px solid var(--focus-ring)`（`outline-offset: 8px`）。
  2. **状态字幕 `.state-caption`**：
     - 距能量球 `margin-top: 28px`，高度 `22px`，`min-width: 120px`，相对定位居中容器内绝对定位三枚文案 `Idle`、`Listening`、`Thinking`（`14px / 400 / lh 1.4 / ls -0.005em`，颜色 `var(--fg-muted)`）。
     - 切换动效：离场向上 `translateY(-6px)` + `blur(3px)` + `opacity: 0`（`180ms`）；入场自 `translateY(+6px)` + `blur(3px)` 归零（`240ms cubic-bezier(0.22, 1, 0.36, 1)`）。
  3. **圆角胶囊控制栏 `.control-bar`**：
     - 距状态字幕 `margin-top: 36px`，`height: 48px; padding: 5px; gap: 2px; border-radius: 999px; background: var(--bar-bg); border: 1px solid var(--bar-border); box-shadow: var(--bar-shadow);`
     - **左侧密度切换钮 `.density-btn`**：`width: 34px; height: 36px; border-radius: 999px;`，居中内联 `12×16` SVG 2 列 × 3 行六点图标（6 个 `r="1.3"` 圆点，圆心 `cx ∈ {3.5, 8.5}`、`cy ∈ {3.5, 8, 12.5}`，`fill="currentColor"`，默认色 `var(--fg-subtle)`，激活 `15×15` 高密态时背景 `var(--density-active-bg)`、前景色 `var(--fg-primary)`）。
     - **右侧分段标签组 `.seg-group`**（`role="tablist"`，`height: 36px`，相对定位）：
       - 底层绝对定位滑块 `.seg-pill`：`height: 36px; border-radius: 999px; background: var(--pill-bg); border: 1px solid var(--pill-border); box-shadow: var(--pill-shadow);`，由弹簧（`k = 460, c = 36`）驱动 `x` 与 `width` 对齐选中标签。
       - 三枚标签钮 `.seg-btn`（`Idle`、`Listening`、`Thinking`）：`height: 36px; padding: 0 16px; border-radius: 999px; font-size: 13.5px; font-weight: 500; letter-spacing: -0.01em;`，未选 `var(--fg-muted)`、悬停 `var(--fg-secondary)`、选中 `var(--fg-primary)`；按下内层 `.seg-label` 缩至 `0.97`。窄屏（`max-width: 380px`）水平内边距收至 `12px`，确保 `1440×900`、`640×400`、`390×844` 均零横向滚动。

---

## 3. 深浅双主题色表

支持 `prefers-color-scheme: dark` 以及 `?theme=light|dark` / `?scheme=light|dark` 强制覆盖。

### 深色主题（主封面主题）
- `--page-bg: #101010`
- `--fg-primary: #F2F2F2`、`--fg-secondary: #B4B4B8`、`--fg-muted: #7C7C82`、`--fg-subtle: #5C5C62`
- `--bar-bg: #161617`、`--bar-border: rgba(255, 255, 255, 0.085)`、`--bar-shadow: 0 8px 28px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.04)`
- `--pill-bg: #050506`、`--pill-border: rgba(255, 255, 255, 0.08)`、`--pill-shadow: 0 2px 8px rgba(0, 0, 0, 0.55)`
- `--dot-core: #FF4A14`、`--dot-mid: #FC3500`、`--dot-deep: #6E1805`、`--orb-glow: rgba(252, 53, 0, 0.14)`
- `--density-active-bg: rgba(255, 255, 255, 0.07)`、`--focus-ring: #FF6B3D`

### 浅色主题
- `--page-bg: #F5F5F3`
- `--fg-primary: #141416`、`--fg-secondary: #3F3F46`、`--fg-muted: #71717A`、`--fg-subtle: #8E8E96`
- `--bar-bg: #E9E9E6`、`--bar-border: rgba(20, 20, 22, 0.08)`、`--bar-shadow: 0 6px 20px rgba(20, 20, 22, 0.06), inset 0 1px 2px rgba(20, 20, 22, 0.04)`
- `--pill-bg: #FFFFFF`、`--pill-border: rgba(20, 20, 22, 0.08)`、`--pill-shadow: 0 2px 6px rgba(20, 20, 22, 0.08), 0 1px 2px rgba(20, 20, 22, 0.05)`
- `--dot-core: #FF450E`、`--dot-mid: #E82F00`、`--dot-deep: #B84220`、`--orb-glow: rgba(232, 47, 0, 0.08)`
- `--density-active-bg: rgba(20, 20, 22, 0.06)`、`--focus-ring: #D9380C`

---

## 4. Canvas 2D 点阵几何与三态数学场

### 圆形遮罩网格
- **默认 `11×11` 密度**：整数网格 `dx, dy ∈ [-5, 5]` 仅保留 `dx² + dy² <= 30.25` 的 **97 个点**（各行点数对称：`5, 7, 9, 11, 11, 11, 11, 11, 9, 7, 5`）；基准步距 `basePitch = 17.2px`（随画布等比 `pitch = (cssSize / 196) * basePitch`），归一化半径 `normR = sqrt(30.25)`。
- **高密 `15×15` 密度**：`dx, dy ∈ [-7, 7]` 保留 `dx² + dy² <= 54.5` 的 **177 个点**，`basePitch = 12.6px`，`normR = sqrt(54.5)`。
- 每点归一化坐标 `nx = dx / normR`、`ny = dy / normR`、`r = hypot(nx, ny)`，边缘柔化遮罩 `mask = smoothstep(1.06, 0.84, r)`。

### 三态连续能量场（返回值钳位 `[0, 1]`）
动态播放时每点按 `val += (target - val) * (1 - exp(-dt * 11))` 指数平滑收敛；定格参数 `?t=` 下直接取精确目标值：
1. **`idle`**：
   - `breath = 0.5 + 0.5 * sin(t * 1.95)`，`sigma = 0.44 + 0.085 * breath`
   - `ripple = 0.04 * sin(r * 7.5 - t * 1.6) * (1 - r * 0.5)`
   - `v = max(0.06 * mask, (exp(-(r*r) / (2 * sigma * sigma)) * (0.74 + 0.14 * breath) + ripple) * mask)`
2. **`listening`**：
   - `carrier = 0.5 + 0.5 * sin(t * 2.6 + 0.4 * sin(t * 1.1))`
   - `env = clamp(0.25 + 0.75 * carrier^2.2 * (0.65 + 0.35 * sin(t * 5.3 + 0.8)), 0, 1.25)`（点击球体时叠加向外扩散的冲击环波）
   - `coreSigma = 0.31 + 0.27 * min(env, 1)`，`core = exp(-(r*r) / (2 * coreSigma^2)) * (0.48 + 0.54 * min(env, 1))`
   - `wave = 0.22 * (0.5 + 0.5 * sin(r * 9.5 - t * 6.4)) * exp(-r * 1.4) * (0.35 + 0.65 * min(env, 1))`
   - `v = max(0.06 * mask, (core + wave) * mask)`
3. **`thinking`**（三核轨道融球）：
   - 核 1：`x1 = 0.36 * cos(t * 1.65)`，`y1 = 0.34 * sin(t * 1.65 + 0.55)`，权重 `0.95`，`σ = 0.27`
   - 核 2：`x2 = 0.34 * cos(-t * 1.18 + 2.15)`，`y2 = 0.38 * sin(t * 2.10 + 1.05)`，权重 `0.85`，`σ = 0.25`
   - 核 3：`x3 = 0.26 * sin(t * 2.45 + 4.1)`，`y3 = 0.28 * cos(t * 1.35 + 0.9)`，权重 `0.62`，`σ = 0.22`
   - `sum = Σ w_i * exp(-d_i² / (2 * σ_i²))`，`v = max(0.06 * mask, tanh(sum * 0.92) * mask)`

### 点阵与微光绘制
- 先以能量质心 `(glowCx, glowCy)` 绘一枚柔和径向底晕（半径 `cssSize * (0.42 + 0.14 * avgEnergy)`，色值 `var(--orb-glow)` 渐隐至透明）。
- 每个圆点半径 `radius = pitch * (0.045 + 0.44 * v^0.88)`（峰值接近 `0.485 * pitch` 呈现紧凑半调亲吻感）；颜色按 `v ∈ [0, 0.72]` 从 `--dot-deep` 线性插值至 `--dot-mid`，`v ∈ (0.72, 1]` 再插值至 `--dot-core`；透明度 `alpha = 0.18 + 0.82 * v^0.75`。

---

## 5. 交互、无障碍与 URL 定格参数

- 桌面细指针悬停在能量球上时叠加 `+0.26 * exp(-pDist² / 0.12) * mask` 磁吸增亮；点击能量球在 `Listening` 注入脉冲涟漪，其他状态顺序循环切换至下一状态。
- 分段控制栏支持 `ArrowLeft` / `ArrowRight` / `Home` / `End` 漫游焦点切换，全局快捷键 `1` / `2` / `3` 切态、`D` 切换 `11×11` / `15×15` 密度；`prefers-reduced-motion: reduce` 冻结在各态标准静态构型并关闭滑块弹簧过冲与模糊位移。
- URL 参数：
  - **`?state=thinking&t=2.4&theme=dark`（主封面截图参数）**：深色 `#101010` 舞台，定格 `Thinking` 态 `t = 2.4` 瞬间的非对称斜向朱红融球星群，下方显示 `Thinking` 字幕，底部胶囊滑块落于 `Thinking` 项。
  - 另支持 `?state=idle|listening|thinking`、`?t=<秒>`、`?density=11|15`、`?theme=light|dark`。
