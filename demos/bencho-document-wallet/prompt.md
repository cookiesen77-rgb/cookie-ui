# 3D 中开双翼证件夹（3D Gatefold Document Wallet）

居中垂直对缝开启的 3D 哑光皮革双翼证件夹（技法参考 Bencho Finds · *Gatefold wallet*，原设计 Adi，`https://bencho.dev/finds/adi-document-wallet`；全部代码、物理弹簧、内衬光影与 4 枚内联 SVG 齿孔邮票 100% 原创自写，MIT 许可）：闭合态呈一只带马鞍缝线与黄铜对缝扣徽的深褐炭色哑光皮革折夹；点击折夹或按 `Space`/`Enter` 时，左右两翼沿外侧铰链在真实 CSS 3D 透视下以可中断固定步长弹簧同步旋开至 `±138°`，露出绒面缝线内衬、动态折痕阴影与带拇指弧形缺口的内袋；翼角越过 `45°` 后，4 枚原创齿孔邮票/通行证按 `32ms` 错峰弹簧从内袋弧线浮出至正面扇形展列，点击或用 `←`/`→` 可逐枚抬升并检视下方元数据卡，点外部、`Esc` 或 `Close` 按钮平滑收拢归位。

请产出**单个自包含 HTML 文件**（零外部依赖与图片，仅允许 Google Fonts `<link>`），完整还原以下几何尺寸、双主题配色、3D 铰链与弹簧常数、4 枚齿孔邮票 SVG 及 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与固定字重 Google Fonts `<link>`（禁用可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见 `.dwl-prewarm` 预热节点覆盖 `Inter 400/500/600/700` 与 `JetBrains Mono 400/500`，并在脚本初始化时显式调用 `document.fonts.load(...)`。
- 字体栈：`--dwl-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--dwl-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- **全部 CSS 类名以 `.dwl-` 开头，全部自定义属性以 `--dwl-` 开头**；包含 `[hidden] { display: none !important; }`，所有含 `tabular-nums` 的规则内注明 `/* tnum-checked: verified clean separator spacing */`。
- 顶部 HTML 注释双语署名 `Bencho Finds · Gatefold wallet（原设计 Adi）`（`https://bencho.dev/finds/adi-document-wallet`）及 MIT 原创技法研究声明。
- 静止态、弹簧收敛后、`?static=1` 及 `prefers-reduced-motion: reduce` 下严格保持 **0 空转 `rAF`**。

---

## 2. 三层深浅主题与配色令牌

`<head>` 同步内联脚本只读取 `?theme=light|dark`（严禁 `?scheme=`），CSS 采用三层结构（`:root` 浅色默认 + `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }` + `:root[data-theme="dark"]` / `:root[data-theme="light"]`），主脚本监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时刷新折痕光影。

- **浅色主题（默认工作室纸面）**：
  - 舞台径向柔光：`--dwl-stage: #ECE9E2`、中心 `--dwl-stage-glow: #F6F4EE`、边缘 `--dwl-stage-edge: #DFDBD1`
  - 文本与卡片：`--dwl-fg: #1C1A18`、`--dwl-fg-muted: #656058`、`--dwl-card-bg: rgba(255, 253, 249, 0.92)`、`--dwl-card-border: rgba(34, 29, 24, 0.10)`、`--dwl-btn-bg: #23201E`、`--dwl-btn-fg: #FAF7F1`、`--dwl-focus: #B45309`
  - 哑光皮革与绒面内衬：`--dwl-leather-base: #282421`、`--dwl-leather-hi: #36312D`、`--dwl-leather-lo: #1D1A18`、`--dwl-stitch: rgba(196, 173, 140, 0.56)`、`--dwl-lining-base: #39322C`、`--dwl-lining-hi: #443C35`、`--dwl-lining-lo: #2B2521`、`--dwl-well-bg: #201C19`、`--dwl-pocket-top: #312B26`、`--dwl-pocket-bot: #231F1C`、`--dwl-brass: #D4B47A`
- **深色主题（暗室哑光桌面）**：
  - 舞台：`--dwl-stage: #121316`、`--dwl-stage-glow: #1C1E24`、`--dwl-stage-edge: #0B0C0F`
  - 文本与卡片：`--dwl-fg: #F3F0EA`、`--dwl-fg-muted: #9E988E`、`--dwl-card-bg: rgba(28, 29, 34, 0.92)`、`--dwl-card-border: rgba(255, 248, 236, 0.11)`、`--dwl-btn-bg: #EFE9DD`、`--dwl-btn-fg: #181614`、`--dwl-focus: #E5B567`
  - 皮革与内衬适度提亮并补边缘高光：`--dwl-leather-base: #2F2B28`、`--dwl-leather-hi: #3E3934`、`--dwl-leather-rim: rgba(255, 244, 228, 0.18)`、`--dwl-lining-base: #3F3831`、`--dwl-well-bg: #221E1B`、`--dwl-brass: #E0C084`

---

## 3. 3D 双翼折夹几何、铰链物理与动态阴影（基准 `800×500`）

- **舞台容器 `.dwl-stage`**：`perspective: 1180px; perspective-origin: 50% 46%; padding-top: 24px;`。
- **证件夹主体 `.dwl-wallet-rig`**：`width: 244px; height: 282px; border-radius: 20px; transform-style: preserve-3d;`（`≤ 660px` 移动端缩至 `184×222px`，零横向溢出）。
- **五层 Z 轴空间层次（无 `overflow: hidden` 破坏 `preserve-3d`）**：
  1. `z = -2px`：桌面主投影 `.dwl-floor-shadow` 与随双翼展开向外平铺的左右翼投影 `.dwl-wing-floor-left / -right`。
  2. `z = 0px`：凹陷内腔底板 `.dwl-base`，带内阴影、虚线内缝线、两侧铰链折痕与顶部单行烫金字样 `ARCHIVE FOLIO · NO. 04`。
  3. `z = 4..127px`：4 枚齿孔邮票层 `.dwl-stamps-layer`（收纳时位于 `z = 4..7px`，落于内袋后方；浮出时越过 `z = 10px` 袋口与双翼 `138°` 展开尖端 `z ≈ 97.6px`，抬升至 `z = 104..113px`，选中态再抬升 `+14px Z`，确保全角无穿模遮挡）。
  4. `z = 10px`：内袋前唇 `.dwl-pocket-front`（高 `126px` 内联 SVG，顶边居中带弧形拇指缺口与跟随缺口的马鞍虚线缝线，底部印 `STAMPS · 04`）。
  5. `z = 16px`：左右外铰链对折翼 `.dwl-flap-left`（`left: 0; width: 122px; transform-origin: 0% 50%`）与 `.dwl-flap-right`（`right: 0; width: 122px; transform-origin: 100% 50%`）：
     - 正面 `.dwl-flap-front`（`backface-visibility: hidden`）：深褐哑光皮革渐变、马鞍虚线缝线、对缝半圆扣徽与黄铜铆钉，左下 `FOLIO`、右下 `04 / 26`。
     - 背面 `.dwl-flap-back`（`rotateY(180deg); backface-visibility: hidden`）：斜纹绒面内衬、四周缝线、底部斜切插袋 `.dwl-wing-slot` 与盲压文字 `GATEFOLD LINING L` / `TRANSIT SLIP R`。
     - 动态折痕光影层 `.dwl-flap-shade`：随当前翼角 `angle ∈ [0°, 138°]` 实时调整外表面斜射阴影与内衬铰链暗角渐变。
- **可中断固定步长弹簧物理（`dt = 1/240`）**：
  - 双翼主弹簧：`k = 230, d = 22`，目标角闭合 `0°`、展开 `138°`（左翼 `rotateY(-angle)`，右翼 `rotateY(+angle)`）。
  - 邮票浮出弹簧：展开阶段当 `angle >= 45°` 时按索引 `i = 0..3` 依次延迟 `32ms * i` 启动（`k = 215, d = 21`），沿弧线脱离袋口（附加 `sin(π·s) * 20px` 抽离波峰）并展开至正面扇形坐标（桌面 `dx = [-120, -40, 40, 120]px`、`dy = [4, -14, -12, 6]px`、`rot = [-8.0°, -2.6°, +2.8°, +8.2°]`；移动端 `dx = [-88, -29, 29, 88]px`、`dy = [4, -10, -8, 6]px`）。
  - 收拢阶段：立即以 `16ms` 反向错峰触发邮票归袋弹簧（`k = 310, d = 27`），双翼延迟 `65ms` 后回折，确保邮票先缩回 `z < 10px` 内袋再合拢双翼，全程无穿模且随时可打断重定向。
  - 选中抬升弹簧：`k = 260, d = 24`，选中邮票额外上浮 `-12px Y`、`+14px Z`、倾角回正 `56%`、放大 `1.045×` 并点亮黄铜外框。

---

## 4. 4 枚原创内联 SVG 齿孔邮票与元数据卡

每枚邮票尺寸 `94×118px`（移动端 `72×90px`），内联 SVG `viewBox="0 0 140 176"`，外轮廓采用对称半圆内凹齿孔路径（顶/底各 9 齿，左/右各 12 齿，齿孔半径 `3.5`，米白棉纸底 `#FAF5EA` + 真实贴合齿孔轮廓的 `drop-shadow`）：

1. **`KYOTO RAIL`**（`KYT-0942` · 朱红 `#C8432B` + 暖阳米白 `#F5DFB8` + 炭黑鸟居与拱桥轨道剪影 + 右上圆戳，`2026-04-12` · `¥480 · 24H`）
2. **`FJORD FERRY`**（`FJD-1408` · 北欧钴蓝 `#1D4E7A` + 极星罗盘 + 峡湾绝壁 + 珊瑚红顶渡轮与三层海浪，`2026-05-03` · `65 KR · DECK A`）
3. **`ALPINE POST`**（`ALP-2219` · 松针深绿 `#235340` + 几何双雪峰 + 斜拉索道与赭黄缆车，`2026-06-18` · `4.50 F · EXPR`）
4. **`ATELIER VISA`**（`ATV-0804` · 工作室靛蓝 `#2D2B4E` + 烫金同心圆纹饰 + 拱门圆规徽记，`2026-07-01` · `PASS IV · VALID`）

下方悬浮紧凑元数据检视卡 `.dwl-inspector`（`width: min(692px, calc(100vw - 32px))`，圆角 `16px`）：
- 展开态：左侧色条 + 邮票名 + 编号 + 路线说明，中段 `Issued` / `Class` 等宽数字列，右侧 `1–4` 圆形切换钮与 `Close` 按钮。
- 闭合态：切换为 `Document Wallet · SEALED · 04` 提示与 `Open wallet` 按钮。
- 键盘交互：`Space`/`Enter` 开合证件夹，展开时 `←`/`→` 循环切换 4 枚邮票，`Escape` 收拢关闭；所有按钮带清晰 `:focus-visible` 焦点环。

---

## 5. URL 参数与主封面规格

- `?open=0|1`（默认 `1`，打开双翼并展示浮出邮票）
- `?stamp=0|1|2|3`（默认 `0`，选中第 N 枚邮票）
- `?theme=light|dark`
- `?static=1`（无动画直接定格在目标终态，0 rAF）
- **主封面截图参数**：`?open=1&static=1`，视口 **`800×500`**（按 DPR `1.6` 输出 `1280×800`）。
