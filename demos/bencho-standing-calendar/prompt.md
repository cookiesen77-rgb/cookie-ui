# 等距 3D 站立活动日历（Isometric 3D Standing Activity Calendar）

一整段确定性工作室活动热力图在点击或按键时从平面 2D 网格站立为等距 3D 立体柱状地形，并可再次平滑躺平（技法参考 Bencho Finds · *Standing calendar*，原设计 Marcelo Design X，100% 原创自写 Canvas 2D 等距棱柱投影与对角波浪物理弹簧，零外链图与脚本依赖）：顶部卡片栏内置 `Emerald / Cobalt / Amber` 三套色板切换与 `Flat 2D / Stand 3D` 分段器；切换 3D 时整块底座台面按弹簧倾斜至 `56°` 等距视角，30 周 × 7 天（210 格）按对角波浪错峰延迟向上挤出为三面明暗分级、带地面投射软阴影与顶部光泽描边的建筑感柱状地形，支持鼠标悬停精准拾取（悬浮日期与数量读数）、横向拖拽自由旋转方位角与全套键盘操作。

请产出**单个自包含 HTML 文件**（除 Google Fonts `<link>` 外零外部依赖），完整还原以下结构、双主题配色、确定性数据生成、等距投影数学、弹簧参数与 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 声明 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600/700` 与 `JetBrains Mono 400/500`，并在脚本中调用 `document.fonts.load` 后重绘 Canvas。
- 所有 CSS 类名以 `.stc-` 开头，所有 CSS 自定义属性以 `--stc-` 开头；包含 `[hidden] { display: none !important; }`；每一条 `font-variant-numeric: tabular-nums` 规则行尾注明 `/* tnum-checked: verified clean separator spacing */`。
- 顶部 HTML 注释署名 `Bencho Finds · Standing calendar（原设计 Marcelo Design X）`（`https://bencho.dev/finds/MarceloDesignX-standing-calendar`）与原创 MIT 声明。
- 静止态、弹簧收敛后、`prefers-reduced-motion: reduce` 与 `?static=1` 下严格 **0 空转 `rAF`**。

---

## 2. 三层双主题与三套色板（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读 `?theme=light|dark`（严禁 `?scheme=`），CSS 采用三层主题（`:root` 浅色默认、`@media (prefers-color-scheme: dark) :root:not([data-theme="light"])`、`:root[data-theme="dark"]` 与 `:root[data-theme="light"]`），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件同步重绘 Canvas。

- **暗色主题（主封面使用 `?theme=dark&view=3d&static=1`）**：
  - 舞台背景 `--stc-bg: #080A0F`（叠加径向主题微光）、主卡 `--stc-card: #10131A`、底栏 `--stc-card-elev: #151923`、主字 `--stc-fg: #F1F5F9`、弱化字 `--stc-muted: #7C8AA0`、发丝边 `--stc-border: rgba(255,255,255,0.08)`、聚焦环 `--stc-focus: #60A5FA`。
  - 等距底座台面渐变 `#161B26 → #11151E`，侧边厚度 `#171C27` / `#0D1017`。
- **浅色主题**：
  - 舞台背景 `--stc-bg: #F1F3F6`、主卡 `--stc-card: #FFFFFF`、底栏 `--stc-card-elev: #F7F8FA`、主字 `--stc-fg: #0F172A`、弱化字 `--stc-muted: #64748B`、发丝边 `--stc-border: rgba(15,23,42,0.08)`、聚焦环 `--stc-focus: #2563EB`。
  - 等距底座台面渐变 `#F7F9FC → #EEF2F7`，侧边厚度 `#DFE5EE` / `#CBD4E1`。
- **三套 5 阶活动色板（Tier 0..4，每阶提供 `flat / top / topHi / left / right / rim / glow`）**：
  - `emerald`（默认）：暗色顶面 `#1E2633` → `#1A6B4F` → `#18A06E` → `#2ED48E` → `#6CF5B8`（峰值微光 `rgba(82,240,168,0.30)`）；浅色顶面 `#EDF1F6` → `#BCEFD5` → `#60D79D` → `#1EB472` → `#0D8E58`。
  - `cobalt`：暗色顶面 `#1F2736` → `#1E4C8F` → `#2972DE` → `#549EFF` → `#93CDFF`；浅色顶面 `#EDF2F7` → `#C7DFFF` → `#7BB6FF` → `#3680F2` → `#1A59CF`。
  - `amber`：暗色顶面 `#282320` → `#78461B` → `#BF6A19` → `#F59A29` → `#FFD075`；浅色顶面 `#F2F0EC` → `#FEE6B8` → `#FABF64` → `#E8881E` → `#BD600D`。

---

## 3. 确定性 30×7 活动数据集

- 网格尺寸：`COLS = 30` 周 × `ROWS = 7` 天（共 210 格，起始日期 `2026-06-01` 周一至 `2026-12-27` 周日），月份刻标（`Jun`–`Dec`）与星期刻标（`M`、`W`、`F`）随底座一起在 3D 空间投影。
- 使用 `Mulberry32(0x57A1D126)` 叠加 4 个高斯山脊发布峰（中心 `(4.5,2.2)`、`(11.2,3.1)`、`(18.8,1.8)`、`(25.0,3.6)`）与工作日权重（周六日 `0.42`、周二至周四 `1.14`、周一五 `0.92`），生成 `0..18` 整数活动数（并固定关键高塔坐标 `(11,2)=18`、`(25,3)=18`、`(19,1)=16`、`(24,2)=16`、`(4,2)=15`、`(12,3)=15`、`(18,2)=15`、`(5,3)=14`、`(26,2)=14`），映射到 5 档（`0`, `1–3`, `4–7`, `8–12`, `13–18`）。
- 单柱目标高度（网格单位）：`count === 0 ? 0.14 : 0.42 + Math.pow(count / 18, 1.38) * 5.25`。
- 3D 模式下月份刻标（`Jun`–`Dec`）沿底座前缘外侧排列以免被高柱遮挡，平面 2D 模式沿上缘排列。

---

## 4. 等距 3D 投影数学与对角波浪弹簧

- **统一相机投影**：
  - 倾角 `pitch = tiltP * 56°`，方位角 `yaw = tiltP * azimuthDeg`（默认 `azimuthDeg = -24°`，拖拽/按键范围 `[-68°, +68°]`）。
  - 网格中心化坐标 `(x, y, z)` 先绕 Z 轴旋转 `yaw` 得 `(rx, ry)`，再投影至屏幕：
    `sx = originX + rx * scale`，`sy = originY + (ry * cos(pitch) - z * sin(pitch)) * scale`。
  - 按 `depth = x * sin(yaw) + y * cos(yaw)` 从远到近（画家算法）绘制棱柱，保证任意方位角下遮挡严丝合缝；根据 `sin(yaw)` 与 `cos(yaw)` 符号动态决定可见侧面，保持左上主光受光与右下阴影层次。
  - 先在 `z = 0` 底座平面投射方向软阴影（偏移 `(0.24 * h, 0.20 * h)`），再逐柱绘制带纵向环境光遮蔽渐变的侧面、斜向高光顶面与顶边光泽发丝描边，并对 Tier 3/4 高峰叠加克制的顶部光晕。
  - 平面态（`tiltP < 0.012`）直接绘制圆角矩形热力格。
- **固定步长物理弹簧（`dt = 1/240`，`k = 260, d = 24`）**：
  - `tiltPos`、`azPos` 以及 210 根柱子各自的 `hPos` 均使用 `k = 260, d = 24` 弹簧；站立时每格按对角延迟 `col * 0.0105 + row * 0.017` 秒依次拔起，躺平时反序收回。
  - 全部弹簧收敛（位移与速度误差 `< 0.0008`）后立刻停止 `rAF`。

---

## 5. 卡片构图、交互与 URL 参数（主视口 `800×500`）

- **居中单卡 `.stc-card`**：`max-width: 764px; border-radius: 22px;`。
  - **顶栏 `.stc-header`**：左侧发光圆点 + 标题 `Standing Calendar` + 等宽总计（`events · 30 wks`）；右侧 3 枚色板圆钮 + `Flat 2D / Stand 3D` 滑动胶囊分段器。
  - **画布视口 `.stc-canvas-wrap`**：`height: clamp(296px, calc(100svh - 148px), 416px)`；左上角显示模式与实时方位角胶囊（`3D · AZ -24°`，偏离默认角时显露 `Reset` 按钮），右上角显示 `Peak 18 / day`。
  - **悬停拾取与悬浮提示 `.stc-tooltip`**：对每根棱柱的 8 个投影顶点求凸包，按从近到远反向命中测试；命中后柱体轻抬 `0.32` 单位并亮边，上方悬浮显示日期、强度档位与精确活动数。
  - **底栏 `.stc-footer`**：左侧 5 阶图例 `Less □□□□□ More`，右侧键帽提示 `Space Toggle 3D · ← → Orbit · R Reset`（`≤ 600px` 自动隐藏防溢出）。
- **交互与快捷键**：点击画布或按 `Space` 切换 2D/3D；横向拖拽或按 `← / →` 旋转 3D 方位角；按 `R` 重置视角；按 `1 / 2 / 3` 切色板。
- **URL 参数**：`?theme=light|dark`、`?static=1`、`?view=flat|3d`（默认 `3d`）、`?palette=emerald|cobalt|amber`（默认 `emerald`）。
- **主封面参数**：`?theme=dark&view=3d&static=1`，视口 **`800×500`**。
