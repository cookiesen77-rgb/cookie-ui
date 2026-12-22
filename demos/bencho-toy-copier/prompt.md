# Prompt · 桌面透纸扫描复印机（Desktop Flatbed Copier）

> 技法参考 Bencho Finds「Copier」（原设计 justyna，https://bencho.dev/finds/justyna_framer-copier）：只借鉴「3D 铰链顶盖与压纸海绵、原卡拖入黑曜石玻璃台后 3D 翻面朝下、白热炽橙扫描光束自左向右掠过并透过背光纸面显露水平镜像文字、点阵琥珀 LED 状态屏与带复印机黑边的出纸托盘复印件」的拟物交互与光影结构；全部品牌名、型号、邮箱文案原创，代码自写，MIT。

做一个 Dieter Rams 工业设计风格的哑光炭黑桌面迷你复印机（`NP-01 COPIER`）：初始时一张微倾米白名片卡（`STUDIO` / `hello@northpress.io`）停在闭合顶盖上方；拖近机身（或点 `Place card` / 按 `P`）时，3D 铰链顶盖以弹簧沿顶缘向上翻开至 `+132°`，露出光滑米白压纸海绵垫与带 `A6 / A5` 标尺刻度的深黑扫描玻璃台；松手后纸卡落定玻璃台左上角并沿 Y 轴翻面朝下，点阵 LED 从 `DROP` 切至 `READY`；点击右下橙色实体 `START` 钮（或按 `Space`/`Enter`），一条白热芯炽橙光晕垂直扫描光束自左向右扫过玻璃台，掠过纸背时同步透过柔和浅白暖桃色背光显露水平镜像反转的原卡文字（X-ray 透纸扫描），LED 显示 `COPYING`；扫完后一张带深炭黑静电复印机黑边的复印件从前槽滑出至黑色底托盘，顶盖闭合，LED 切为 `TAKE COPY`，可自由将复印件拖走并复制邮箱。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600` 与 `JetBrains Mono:wght@400;500;600`（带 `preconnect` 与 `display=swap`；其中 `JetBrains Mono` 400 用于提示 Toast，500 用于原卡、标尺与机身丝印，600 用于高对比复印件碳粉文字）；回退栈仅使用：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` 与 `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`。
- CSS 自定义属性统一使用 `--bg`、`--surface`、`--fg`、`--fg-rgb`、`--muted`、`--border`、`--accent`、`--focus` 等语义名，支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`。
- 固定步长（`dt = 1/240`）二阶弹簧 `a = k·(to − x) − c·v` 驱动顶盖开合（`k = 260, c = 24`，`0° ↔ +132°`）与拖拽卡片跟随（`k = 420, c = 32`）；全部按钮为原生 `<button type="button">` 配 `2px solid var(--focus)` 的 `:focus-visible` 焦点环、快捷键（`P` 放/取卡、`Space`/`Enter` 开始复印、`R` 复位）与 `aria-live="polite"`；`@media (prefers-reduced-motion: reduce)` 下移除过冲与拖拽倾角；`1440×900` 与 `390×844` 深浅双主题严格零横向溢出。

## 结构、尺寸与原创内容
- **舞台与自适应缩放框架**：
  - `.stage`：`position: relative; width: 100%; height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 16px 16px 54px; overflow: hidden; background: radial-gradient(120% 95% at 50% 44%, transparent 52%, var(--bg-vignette) 100%), var(--bg);`
  - `.copier-wrap`：`position: relative; width: 520px; height: 504px; flex: 0 0 auto; --scene-scale: min(1, calc((100vw - 24px) / 520px), calc((100svh - 68px) / 504px)); transform: scale(var(--scene-scale)); transform-origin: center center;`
- **层级顺序（均相对于 `520×504` 的 `.copier-wrap`）**：
  - `.tray`（`z-index: 2`）：`top: 392px; left: 82px; width: 356px; height: 104px; border-radius: 0 0 18px 18px;`，深炭黑渐变 `#151517 → #1b1b1e → #232327` 配内凹槽与底缘防滑凸唇。
  - `.copier-body`（`z-index: 3`）：`left: 42px; top: 122px; width: 436px; height: 284px; border-radius: 26px;`，哑光炭黑渐变 `#29292c → #222225 → #151518`；顶缘左右两枚 `44×5px` 深黑铰链槽（`top: 7px; left: 76px / right: 76px`，合盖可见，开盖时被上翻顶盖底缘自然遮蔽）。
  - `.platen`（位于 `.copier-body` 内 `top: 16px; left: 18px; width: 400px; height: 174px; border-radius: 13px; overflow: hidden;`）：极深径向底色 `#0d1013 → #07080a` 叠斜向柔和玻璃反光与内嵌 SVG 精密标尺（顶边与左边每隔 `10px` 细刻线、每 `50px` 长刻线，左上微小橙色直角三角标与顶边 `A6` `x=270`、`A5` `x=350` 字标）。
  - **3D 铰链顶盖（`.lid-stage`，作为 `.copier-wrap` 直接子元素，`z-index: 8`，高于 `.copier-body` 与在玻璃台上的原卡）**：
    - 精准锚定于玻璃台相同区域：`position: absolute; top: 138px; left: 60px; width: 400px; height: 174px; perspective: 920px; pointer-events: none;`。
    - 内层 `.lid-pivot`（`width: 100%; height: 100%; transform-origin: 50% 0%; transform-style: preserve-3d;`）：合盖 `rotateX(0deg)`，开盖旋转为**正角度 `rotateX(132deg)`**（关键：正号 `132deg` 使顶盖绕底边 `y = 138px` 向上翻转并朝镜头前倾展开，呈现**上宽下窄**的透视梯形，底缘紧贴玻璃台顶边完整盖住两处铰链槽、不被机身遮挡！）。
    - `.lid-top`（`backface-visibility: hidden`）：哑光深灰 `#28282b → #232326`，左下微弱丝印 `NP-01 COPIER`（`9px` 500 `JetBrains Mono`），底边居中 `56×5px` 手抠槽。
    - `.lid-under`（`transform: rotateX(-180deg) translateZ(1px); backface-visibility: hidden; background: #1e1e21; border: 2px solid #26262a; padding: 7px;`）：内含 `.lid-pad`（`border-radius: 8px; background: radial-gradient(110% 100% at 50% 18%, #ebe9e2 0%, #dedcd5 62%, #cbc8c0 100%);`，光滑细腻无格子网纹，且不受下方扫描光束橙光外溢影响）。
  - **原卡（`.orig-card-actor`，`width: 244px; height: 92px;`）**：
    - `idle` 时处于机身正上方（`x: 138, y: 12, rotate(-1.4deg)`, `z-index: 9`）；放入玻璃台后切换为 `z-index: 5`，精准落位于玻璃台内左上角（对应 `.copier-wrap` 坐标 `x: 76, y: 160`，即玻璃台内 `left: 16px; top: 22px;`）并沿 Y 轴翻面 `rotateY(180deg)`。
    - 正面（`.card-front`）：`padding: 16px 20px`，左对齐排 `STUDIO`（`10px/14px` 500 `JetBrains Mono`，`letter-spacing: 0.10em`，`#6a675f`）与 `hello@northpress.io`（`17px/24px` 500 `JetBrains Mono`，`margin-top: 9px`，`letter-spacing: -0.015em`，`#232220`）；光滑米白棉纸 `#f2efe9 → #ebe7df → #e3dfd6` 叠极微细 `feTurbulence` 纸纤噪点（无网格）。
    - 背面（`.card-back`，`transform: rotateY(180deg); background: linear-gradient(135deg, #eae6dd 0%, #e1ddd3 100%);`）含两层扫描透光叠层：
      1. `.xray-glow`：柔和的浅白暖桃色竖向透纸背光带（非高饱和纯橙斑），以 `--bx` 为中心渐变：`rgba(255,130,68,0)`（`--bx - 96px`）→ `rgba(255,152,92,0.24)`（`--bx - 52px`）→ `rgba(255,214,172,0.72)`（`--bx - 18px`）→ `rgba(255,249,238,0.96)`（`--bx`）再对称衰减。
      2. `.xray-mask`：以横向渐变 `mask-image: linear-gradient(90deg, transparent calc(var(--bx) - 104px), rgba(0,0,0,0.42) calc(var(--bx) - 54px), rgba(0,0,0,0.96) var(--bx), rgba(0,0,0,0.42) calc(var(--bx) + 54px), transparent calc(var(--bx) + 104px))` 裁剪内层 `.xray-mirror`（`padding: 16px 20px; transform: scaleX(-1);`），从而将原本左对齐的 `STUDIO` / `hello@northpress.io` 水平镜像呈现在卡片右上及中右侧（纤细锐利的深褐灰墨色 `rgba(64,46,34,0.76)` 与 `rgba(30,21,15,0.90)`，仅微模糊 `0.2px`）。
  - **扫描光束（`.scan-beam`，位于 `.platen` 内 `width: 140px; margin-left: -70px;`）**：
    - 外层横向渐变为柔和橙红散射，中心 `::after` 为 `4px` `#fff9f0` 白热灯芯配 `rgba(255,170,110,0.95)` 与 `rgba(255,98,42,0.78)` 发光。
    - **精确位置映射**：`p <= 0.66` 时 `platenX = 12 + (p / 0.66) * 204`；`p > 0.66` 时 `platenX = 216 + ((p - 0.66) / 0.34) * 174`。因此在 `scan = 0.52` 时，`platenX = 172.73px`（约玻璃台宽 `43.2%` 处），对应纸卡局部 `--bx = platenX - 16 = 156.73px`，令光束精准横穿纸卡中右侧并同时照亮镜像 `STUDIO` 与 `hello@northpress.io`。
  - **前控制面板（`.control-deck`，`.copier-body` 内 `top: 202px; left: 20px; right: 20px; height: 48px`）**：
    - 左侧点阵 LED 凹屏（`176×38px; border-radius: 7px; background: #0d0807`）：`5×7` 真点阵 Canvas 绘制发光橙红灯珠字（`PLACE CARD` / `DROP` / `READY` / `COPYING` / `TAKE COPY`，暗底灯珠 `rgba(232,90,48,0.085)`，亮珠 `rgba(246,106,56,1)` 带 `7px` 辉光）。
    - 右侧 `START`（`9.5px` 500 `JetBrains Mono`，`rgba(255,255,255,0.30)`）与 `44×44px` 凹井内的 `38×38px` 圆形橙色启动钮（径向渐变 `#ff8a5c → #ef4826 → #b62811`，居中深色旋转 45° 菱形框与中心点 SVG，扫描期间环绕 `0 0 18px rgba(255,104,54,0.72)` 外晕）。
  - **出纸槽与复印件**：机身下沿 `324×6px` 细出纸槽；扫描完成后带 `9px` 深炭黑静电复印机边框（`#222225`）的复印件（`264×104px`）滑落至下托盘并可自由拖拽复制邮箱。
- **底部极简控制胶囊（`.controls-bar`）**：固定于舞台底部居中（`bottom: 14px; border-radius: 999px; padding: 5px 7px; gap: 6px; background: var(--surface); border: 1px solid var(--border);`），包含 3 颗 `12px` 按钮、竖分割线与右侧状态文字：
  - `scanning` 态：`Remove card`（`disabled`，`opacity: 0.38`）、`Start copy`（带浅灰选中底 `rgba(var(--fg-rgb), 0.09)` 且 `disabled`，`opacity: 0.38`）、`Reset`（可点，深色 `--fg`）、竖线 + `Scanning X-ray pass…`。

## 双主题精确配色
- **浅色主题**：`--bg: #e0ddd6`；`--bg-vignette: rgba(28, 26, 22, 0.055)`；`--surface: rgba(245, 243, 238, 0.86)`；`--fg: #1d1c1a`；`--fg-rgb: 29, 28, 26`；`--muted: #5f5c55`；`--border: rgba(29, 28, 26, 0.11)`；`--accent: #ef4424`；`--focus: #d94826`。
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #151517`；`--bg-vignette: rgba(0, 0, 0, 0.36)`；`--surface: rgba(33, 33, 37, 0.88)`；`--fg: #f0eee9`；`--fg-rgb: 240, 238, 233`；`--muted: #9d9a92`；`--border: rgba(255, 255, 255, 0.12)`；`--accent: #f25533`；`--focus: #ff7a52`。

## 截图与 URL 参数
- 封面截图视口 `960×600`（DPR 1.333 输出 `1280×800`）、`query: "?state=scanning&scan=0.52"`（浅色系统主题）：顶盖以 `rotateX(+132deg)` 向上翻开呈上宽下窄梯形，底缘紧贴玻璃台顶边完整露出光滑米白压纸海绵（无橙光外溢、不露铰链槽）；黑曜石玻璃台上白纸卡面朝下位于左上角（`16px, 22px`），垂直白热炽橙扫描光束停在玻璃台 `platenX = 172.73px`（约 `43.2%`，纸卡 `--bx = 156.73px`），柔和浅白暖桃背光下清晰透出右上 `STUDIO` 与中右 `hello@northpress.io` 水平镜像文字；点阵 LED 屏常亮显示 `COPYING`；右下橙钮带暖红发光；底部黑色托盘干净居中；底部胶囊栏仅 `Reset` 深色可点、`Remove card` 与 `Start copy` 呈 `0.38` 禁用态，右侧显示 `Scanning X-ray pass…`。
- 另支持 `?state=idle`、`?state=ready`、`?state=done` 及 `?theme=light|dark`。
