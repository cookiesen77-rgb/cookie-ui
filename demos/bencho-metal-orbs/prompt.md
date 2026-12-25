# 暮色荒漠液态金属双球（Liquid-Metal Orbs That Pool）

程序化暮色荒漠上方的液态金属双球融聚演示（技法参考 Bencho Finds · *Metal that pools*，原设计 Minsang Choi，全部 WebGL2 光线步进着色器、荒漠晚霞环境贴图与交互控件 100% 原创自写，零外链图、零第三方依赖）：一颗冷冽钛银青（`Ti-6Al`）与一颗熔融铜琥珀（`Cu-99`）悬浮于程序化暮色荒漠地平线之上，球面完整映射深蓝天顶、暮云、暖橙地平线光带、风蚀沙丘与双球互反射；通过平滑最小值（`smin`）液态融合场与固定步长物理弹簧，在 **`Joint`**（融聚成液滴）、**`Separated`**（表面张力断开）、**`Rotating`**（三维倾斜绕转与剪切液桥）三态间无缝切换，配实时间距与热反应读数、编辑体说明行与指针拖拽倾转反射响应。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片/图标），完整还原以下构图比例、着色器环境配色、物理弹簧数值、双主题外观与 URL 确定性参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与固定字重 Google Fonts `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,wght@0,400;1,400&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600`、`JetBrains Mono 400/500` 与 `Newsreader 400 normal / italic`，并在 JS 中调用 `document.fonts.load` 预热。
- 字体栈：
  - `--mor-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--mor-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`
  - `--mor-serif: Newsreader, Georgia, "Times New Roman", serif;`
- 所有 CSS 类名前缀 `.mor-`，所有 CSS 自定义属性前缀 `--mor-`；必须包含 `[hidden] { display: none !important; }`；所有开启 `font-variant-numeric: tabular-nums` 的规则须附 `/* tnum-checked: verified clean separator spacing */`。
- 顶部 HTML 注释署名 Bencho Finds · Metal that pools（原设计 Minsang Choi，`https://bencho.dev/finds/minsang-metal-orbs`）与 `技法复刻，代码自写，MIT`。
- **严格零空转 `rAF`**：静止态、弹簧收敛后（误差 `< 0.00035`）、`?static=1` 定格态（含 `Rotating` 模式）及 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），无参数时跟随 `matchMedia('(prefers-color-scheme: dark)')` 并监听 `change` 事件实时切换 `html[data-theme]`。暮色荒漠画布舞台（`.mor-stage`）保持暗色氛围（标注 `/* theme: fixed */`），外围展陈容器、文案与分段切换器随双主题精准适配：

- **深色主题（默认封面 `?theme=dark`）**：
  - 页面底 `--mor-bg: #0A0B0E`，叠加左上冷青微晕 `rgba(96, 146, 212, 0.12)` 与右下暖铜微晕 `rgba(218, 118, 62, 0.12)`。
  - 容器卡 `--mor-vessel-bg: #12141A`，极细描边 `--mor-vessel-border: rgba(255, 255, 255, 0.09)`。
  - 主文字 `--mor-fg: #F2F3F7`、次级读数 `--mor-fg-secondary: #B4B8C6`、提示 `--mor-fg-muted: #8E93A4`。
  - 分段轨道 `--mor-track-bg: rgba(255, 255, 255, 0.05)`、激活滑块 `--mor-pill-bg: rgba(255, 255, 255, 0.13)`、激活字色 `#FFFFFF`、焦点环 `--mor-focus: #7AB4FF`。
- **浅色主题（`?theme=light`）**：
  - 页面底 `--mor-bg: #F3F1EC`，叠加暖石与天青微晕。
  - 容器卡 `--mor-vessel-bg: #FAF9F6`，描边 `rgba(24, 24, 28, 0.09)`，多层柔和浮起阴影。
  - 主文字 `--mor-fg: #18181C`、次级读数 `--mor-fg-secondary: #52525C`、提示 `--mor-fg-muted: #686874`。
  - 分段轨道 `rgba(24, 24, 28, 0.06)`、激活滑块 `#FFFFFF` 配微阴影、焦点环 `--mor-focus: #2563EB`。

---

## 3. 构图几何与 WebGL2 液态金属着色器（基准视口 `800×500`）

- **外层展陈容器 `.mor-vessel`**：居中排布，`width: min(676px, calc(100vw - 32px)); padding: 8px; border-radius: 24px;`。
- **暮色荒漠视口 `.mor-stage`**：同心圆角 `border-radius: 16px`（`24 - 8 = 16`），`height: clamp(232px, 59vh, 344px)`（`800×500` 下约 `660×295px`，`≤ 580px` 移动端 `244px` 零横向溢出）。
- **视口顶角遥测 HUD（`.mor-hud`）**：
  - 左上标示双金属指示点：`Ti-6Al`（`#9CD0FF`）与 `Cu-99`（`#F4975C`），`JetBrains Mono 10.5px` 大写。
  - 右上等宽实时读数（`tabular-nums`）：`<间距>R APART · REACTION <百分比>% · <状态>`（如 `Joint` 态 `2.00R APART · REACTION 75% · POOLED`、`Separated` 态 `3.33R APART · REACTION 5% · DETACHED`、`Rotating` 态 `2.10R APART · REACTION 70% · SHEAR BRIDGE`）。
- **WebGL2 GLSL 300 es 光线步进与平滑最小值（附确定性 Canvas 2D 兜底）**：
  - **相机与地平线**：基础相机 `(0, 0.02, 3.28)` 微微仰视 `(0, 0.10, 0)`，焦距 `2.02`，使暮色地平线横穿画面中下部（约 55% 高度）并被两颗金属球跨骑映射；指针悬停/拖拽通过弹簧平滑驱动相机偏航 `yaw ∈ [-0.46, 0.46]` 与俯仰 `pitch ∈ [-0.19, 0.19]`。
  - **程序化暮色荒漠环境贴图（`sampleEnv`）**：
    - 天空自天顶至地平线五段渐变：深靛 `#03060F` → 暮蓝 `#0B0F21` → 灰紫玫瑰 `#2F1825` → 灼铜琥珀 `#9E3F1D` → HDR 熔桃地平线光带 `vec3(1.12, 0.58, 0.285)`；右侧低空落日方向 `normalize(vec3(0.42, 0.055, -0.90))` 叠加受控 Mie 大气散射与紧致日轮高光；左上冷天顶光叶 `normalize(vec3(-0.58, 0.42, -0.68))` 赋钛银球清冽冷反光；叠加 4 八度拉伸卷云与远山沙脊剪影。
    - 荒漠地面（`y = -0.84`）：波状沙丘与高频风蚀沙纹，暖赭沙面叠合双球下方柔焦接触阴影与冷青/暖橙金属漫反射溢光，远景按指数雾无缝融入暮色地平线。
  - **双球平滑最小值（`smin`）与材质混合**：
    - 双球半径 `R = 0.54`；`smin(dA, dB, k)` 返回距离与材质权重 `m ∈ [0, 1]`。
    - 冷钛银基色 `F0_cold = vec3(0.76, 0.89, 1.00)`，熔铜金基色 `F0_hot = vec3(1.00, 0.52, 0.24)`，通过 Schlick Fresnel 与**二次反弹光线步进**实现双球表面真实互反射。
    - 在冷热交界液颈（`m ≈ 0.5`）叠加随热反应度缩放的微弱薄膜干涉虹彩光晕，并在切换模式时激发液颈表面张力涟漪（收敛归零）。
    - 末段施加轻微暗角、ACES 电影级色调映射、Gamma `2.2` 校正与 `1/255` 抖动消除色带。

---

## 4. 三态物理参数、编辑说明与分段控制

固定步长 `dt = 1/180` 物理弹簧（间距与融合系数 `k = 145, c = 19.5~20`；绕转权重 `k = 120, c = 18`；指针倾转 `k = 170, c = 22`；分段滑块 `k = 340, c = 31`）：

| 模式 | `halfDist` | `smoothK` | 行为与说明文案（`Newsreader italic 15.5px`） |
|---|---|---|---|
| `Joint`（默认） | `0.54` | `0.48` | 两球跨越阈值融聚成厚润反光液桥。*"Cold titanium and molten copper pool past the threshold into one meniscus."* |
| `Separated` | `0.90` | `0.22` | 表面张力利落拉断，双球隔空各自映照地平线并互反射。*"Surface tension snaps clean; each orb holds its own dusk horizon."* |
| `Rotating` | `0.62` | `0.42` | 倾斜三维轨道绕转（角速度 `1.18 rad/s`，`?static=1` 定格于 `phase = 0.62 rad`）。*"Orbital shear twists the twilight horizon across a shifting liquid bridge."* |

- 下方说明行左侧为 `Newsreader` 斜体单行文案，右侧为等宽 `k = 0.48 · 75%` 指标。
- 底部控制栏左侧为三段胶囊切换器（`role="radiogroup"`，`Joint / Separated / Rotating`）与弹簧滑动激活胶囊（`.mor-pill`），支持点击、按压微缩 `scale(0.96)` 与键盘 `1` / `2` / `3` / `ArrowLeft` / `ArrowRight`；右侧显示极简等宽键帽提示 `1–3 Mode` 与 `Drag Tilt horizon`。

---

## 5. URL 确定性参数

- `?theme=light|dark`（外层双主题）
- `?mode=joint|separated|rotating`（默认 `joint`）
- `?static=1`（冻结所有弹簧与绕转动画，严格 `0` 空转 `rAF`）
- `?phase=<rad>`（可选，指定 `Rotating` 定格相位，默认 `0.62`）
- `?tilt=<x>,<y>`（可选，指定相机倾转偏移）
- **主封面参数**：`?theme=dark&mode=joint&static=1`，视口 **`800×500`**（DPR `1.6` 输出 `1280×800`）。
