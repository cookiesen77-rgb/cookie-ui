# 3D 滚筒式 AI 模型选择器（3D Cylindrical AI Model Picker Wheel）

3D 圆柱滚筒式 AI 模型选择器（技法参考 Bencho Finds · *Model picker wheel*，原设计 Flo，9 个虚拟模型名、几何 SVG 徽标、参数规格与全部代码 100% 原创自写，零外链图与零第三方库）：9 个中性虚构 AI 模型排布在一条竖向 3D 圆柱滚筒表面（真实 `rotateX` 柱面投影、余弦前缩比例、深度淡出与上下柔和渐隐遮罩）；支持竖向拖拽惯性甩动、越界橡皮筋回弹、鼠标滚轮与触控板、点击任意可见行、键盘方向键与首尾跳转，靠固定步长阻尼弹簧（`k = 340, d = 28`）利落卡入中央高亮槽位，并可选触发延迟初始化的 Web Audio 细微机械棘轮声；停在中央槽位的模型同步点亮几何 SVG 徽标、主题强调光环与实时规格读数条（如 `200K ctx · Reasoning · 42 tok/s`）。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下几何尺寸、双主题配色、9 项模型数据、3D 柱面投影公式、物理弹簧参数与 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1×1px` 不可见预热节点 `.mwh-prewarm` 覆盖 `Inter 400/500/600/700` 与 `JetBrains Mono 400/500`，并在脚本启动时调用 `document.fonts.load`。
- 字体栈：
  - `--mwh-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--mwh-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`
- 所有 CSS 类名前缀 `.mwh-*`，所有 CSS 自定义属性前缀 `--mwh-*`。
- `<head>` 含中英双语 MIT 技法复刻署名注释，注明出处 `Bencho Finds · Model picker wheel（原设计 Flo）`（`https://bencho.dev/finds/flohoeller-model-wheel`）。
- 全局包含 `[hidden] { display: none !important; }`；所有使用 `font-variant-numeric: tabular-nums;` 的规则均附注释 `/* tnum-checked: verified clean separator spacing */`。
- 静止态、弹簧收敛后与 `?static=1` 下严格 **`0` 空转 `rAF`**。

---

## 2. 三层深浅双主题（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**）并写入 `document.documentElement.dataset.theme`；CSS 严格按三层书写（`:root` 默认浅色、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`:root[data-theme="dark"]` 与 `:root[data-theme="light"]`），JS 监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时刷新当前选中模型的强调色变量。

- **深色主题（主封面使用深色 `?theme=dark&index=2&static=1`）**：
  - 舞台背景 `--mwh-bg: #090B10`，柔和中心环境光晕 `radial-gradient(560px 360px at 50% 48%, var(--mwh-accent-glow), transparent 70%)`。
  - 外壳 `--mwh-shell-bg: #12151D`，描边 `rgba(255, 255, 255, 0.085)`，多层投影 `0 30px 64px -16px rgba(0, 0, 0, 0.72), 0 10px 24px -8px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.06)`。
  - 凹陷滚筒槽 `--mwh-well-bg: #0C0E14`，上下曲面暗角渐变 `rgba(0, 0, 0, 0.36)` / `rgba(0, 0, 0, 0.40)`。
  - 中央发光高亮槽 `--mwh-slot-bg: #181C26`，边框 `rgba(255, 255, 255, 0.11)`，叠加强调光环 `0 0 0 1px var(--mwh-accent-ring), 0 0 26px -6px var(--mwh-accent-glow)` 与左右居中 `2.5×14px` 强调色定位刻度针。
  - 规格读数条 `--mwh-readout-bg: #0E1017`；文字主色 `--mwh-fg: #F3F5FA`、次色 `#A1A8BC`、弱化 `#7C849B`；焦点环 `--mwh-focus: #60A5FA`。
- **浅色主题**：
  - `--mwh-bg: #F2F3F7`、`--mwh-shell-bg: #FFFFFF`、`--mwh-well-bg: #F6F7FA`、`--mwh-slot-bg: #FFFFFF`、`--mwh-readout-bg: #F6F7FA`、`--mwh-fg: #11131A`、`--mwh-fg-secondary: #4B5162`、`--mwh-muted: #666D80`、`--mwh-focus: #2563EB`。

---

## 3. 精确布局、同心圆角与 9 项原创模型数据（基准 `800×500`）

- **舞台 `.mwh-stage`**：`min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px 16px;`。
- **外壳 `.mwh-shell`**：`width: min(416px, calc(100vw - 32px)); border-radius: 26px; padding: 12px;`（移动端 `≤ 440px` 缩至 `width: calc(100vw - 24px); padding: 10px; border-radius: 22px;`）。
  - **顶栏 `.mwh-header`**：左侧等宽大写标题 `MODEL DRUM`（`11px`）与 `03 / 09` 胶囊计数（`tabular-nums`）；右侧 `26px` 高圆角胶囊开关 `.mwh-sound-btn`（喇叭 SVG + `Tick` / `Muted`，切换机械棘轮声）。
  - **滚筒凹槽 `.mwh-well`**：`height: 268px`（`≤ 440px` 为 `252px`），同心圆角 `border-radius: 14px`（`26 - 12 = 14`），左右贴边各一条 `12px` 宽游标刻度轨道 `.mwh-ticks`（25 条细刻线，每 4 格一条 `8px` 主刻线，与滚筒位置同步滚动并上下渐隐）。
  - **中央高亮槽 `.mwh-slot`**：`left: 14px; right: 14px; top: 50%; height: 56px; transform: translateY(-50%); border-radius: 12px;`。
  - **规格读数条 `.mwh-spec-bar`**：`margin-top: 10px; min-height: 44px; padding: 9px 12px; border-radius: 12px;`；左侧 `7×7px` 强调状态点 + `11.5px` `JetBrains Mono` 实时规格文本；右侧 `Use` / `Locked` 锁定确认钮。
- **底部键位提示 `.mwh-footer`**：`margin-top: 14px; font-size: 11.5px;` 展示 `Drag or scroll drum`、`↑ ↓ Step`、`Home End`、`↵ Lock`。

### 9 项原创虚拟 AI 模型（严禁真实厂商商标）

每行高 `56px`，左侧 `30×30px` 圆角 `8px` 徽标框（内嵌 `17×17px` 几何线性 SVG，`stroke-width="1.55"`），中间 `15.5px` 模型名（居中态 `600`，离中态 `500`），右侧 `11px` 等宽上下文胶囊：

| Index | 名称 | 右侧短标 | 实时规格读数 | 深色强调色 | 浅色强调色 | 几何 SVG 徽标 |
|---:|---|---|---|---|---|---|
| 0 | `Aether 4 Pro` | `256K` | `256K ctx · Flagship · 64 tok/s` | `#60A5FA` | `#2563EB` | 外圆内嵌菱形轨道 |
| 1 | `Solis Mini` | `128K` | `128K ctx · Compact · 148 tok/s` | `#FBBF24` | `#D97706` | 太阳圆心与四向短射线 |
| 2 | `Kestrel Reason` | `200K` | `200K ctx · Reasoning · 42 tok/s` | `#F59E0B` | `#C2690A` | 棱镜三角与中轴刻线（默认） |
| 3 | `Vektor Vision` | `128K` | `128K ctx · Multimodal · 78 tok/s` | `#34D399` | `#059669` | 光学杏仁镜框与瞳孔圆点 |
| 4 | `Helios Fast` | `64K` | `64K ctx · Low-Latency · 210 tok/s` | `#FB7185` | `#E11D48` | 双前向速度折线 `>>` |
| 5 | `Meridian Coder` | `256K` | `256K ctx · Code · 96 tok/s` | `#38BDF8` | `#0284C7` | 几何代码尖括号 `</>` |
| 6 | `Nébula Lite` | `128K` | `128K ctx · Edge · 165 tok/s` | `#A78BFA` | `#7C3AED` | 双交叠相位圆环 |
| 7 | `Obsidian Max` | `1M` | `1M ctx · Deep Context · 34 tok/s` | `#94A3B8` | `#475569` | 等轴六边形棱柱 |
| 8 | `Pulse Audio` | `64K` | `64K ctx · Realtime Voice · 120 ms` | `#2DD4BF` | `#0D9488` | 五柱对称声波均衡器 |

---

## 4. 3D 圆柱投影、物理惯性、橡皮筋越界与机械棘轮声

- **3D 圆柱投影**（`.mwh-drum` 设 `perspective: 760px;` 与上下渐隐 `mask-image`，滚筒半径 `CYLINDER_RADIUS = 136`，步进角 `STEP_DEG = 23°`）：
  - 对索引 `i` 与连续位置 `pos`，令 `delta = i - pos`，`theta = delta * (23 * Math.PI / 180)`：
    - `y = Math.sin(theta) * 136`
    - `z = (Math.cos(theta) - 1) * 136`
    - `rotX = -delta * 23`
    - `scale = 0.86 + 0.14 * Math.cos(theta)`
    - `opacity = clamp(Math.pow(Math.cos(theta), 1.05) * (0.40 + 0.60 * Math.exp(-delta * delta * 0.28)), 0, 1)`
    - 超过 `|delta| > 3.55` 或 `cos(theta) <= 0.04` 时隐藏，杜绝背面穿帮。
- **拖拽与橡皮筋越界**：
  - 拖拽灵敏度 `PX_PER_STEP = 54`；超出 `[0, 8]` 时按渐近指数阻尼 `MAX_OVERSHOOT * (1 - Math.exp(-over / MAX_OVERSHOOT))`（`MAX_OVERSHOOT = 0.62`）产生弹性拉阻。
  - 位移 `< 6px` 且时长 `< 320ms` 识别为点击：点非居中行直接弹簧滚至中央，点居中行触发锁定确认脉冲。
- **惯性甩动与阻尼定位弹簧**：
  - 采样末段 `95ms` 指针速度计算初速度 `vel`（限幅 `[-18, 18]` 行/秒）；松手后 `|vel| > 1.25` 进入 `coasting`（指数阻尼 `vel *= Math.exp(-4.6 * dt)`），减速至 `|vel| < 1.35` 后无缝切入 `spring`。
  - 固定步长 `dt = 1 / 240`，定位弹簧刚度 **`k = 340`**、阻尼 **`d = 28`**；当 `|pos - target| < 0.0008 && |vel| < 0.005` 时对齐整数档位并停止 `rAF`（确保静止态 `0` 空转）。
- **可选 Web Audio 棘轮声**：首次用户手势时延迟初始化 `AudioContext`，每越过一个整数档位播放 `15ms` 带通滤波噪声（`2100–2650Hz, Q = 5.2`）叠加 `14ms` 三角波泛音微响；`?static=1` 或 `prefers-reduced-motion: reduce` 下不发声。
- **无障碍与减少动态降级**：
  - 滚筒设 `role="listbox"`、`tabindex="0"`、`aria-activedescendant`，各行设 `role="option"` 与 `aria-selected`；支持 `ArrowUp`、`ArrowDown`、`Home`、`End`、`Enter` / `Space` 及 `aria-live="polite"` 播报。
  - `prefers-reduced-motion: reduce` 下取消惯性滑行与弹簧循环，直接一步切至目标模型。

---

## 5. URL 确定性参数与主封面

- `?index=0..8`：初始定位模型索引（默认 `2`，即 `Kestrel Reason`）。
- `?theme=light|dark`：强制浅色或深色主题。
- `?static=1`：静态定格模式（禁用输入与音频，`0` 空转 `rAF`）。
- **主封面参数**：`?theme=dark&index=2&static=1`，视口 **`800×500`**（按 DPR `1.6` 输出 `1280×800`）。
