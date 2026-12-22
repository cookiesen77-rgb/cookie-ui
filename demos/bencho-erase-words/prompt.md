# 手写字擦成字母堆（Erase Into Piles of Letters）

温润灰石书桌上的触感纸张微交互（技法借鉴自 Bencho Finds · Erase into piles of letters，原设计 Ann Nguyen）：竖向素雅纸面上写满手写体原创短文，7 处柔和五色荧光笔痕横卧其下；桌左停靠一枚 3D 日系朱红蓝峰纸套橡皮擦，抓起橡皮擦拭或原地按住纸面文字时，逐个手写字母脱落翻滚坠落（而荧光笔痕完整留存于纸上！），在纸张底缘经 1D 休止角雪崩高度场堆积成一座尖顶三角形纠缠字母小山；放下橡皮后可悬停圆形拾取镜点击单字飞回原位，点击 `put all the words back` 将整座字母山以逆重力旋涡喷泉送回各自精确槽位，点击 `write your own` 可就地改写自定义手写页，纸面滚轮上下滚动亦可擦除或回填。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts，零外链图），完整还原以下精确构图、色表、原创短文与 7 段荧光笔痕、内联 SVG 3D 橡皮擦、确定性擦除通道与休止角字母堆物理。

---

## 1. 字体与合规约束

- `<head>` 使用 `<link rel="preconnect">` 加载 Google Fonts：
  `https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&display=swap`
- 放置 `1px` 不可见字体预热节点（`opacity: 0.001`）覆盖 `Gaegu 400 / 700`，并在脚本末尾通过 `document.fonts.load` 确认加载后重排字符槽位与重绘。
- 字体栈严格限定（不得包含未授权系统字体名）：`--ewrd-font: "Gaegu", ui-rounded, cursive, sans-serif;`
- 所有类名用 `.ewrd-*`，所有变量用 `--ewrd-*`。
- 双主题仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆盖 `data-theme`，并注册 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。
- 所有字母稳定归位/落堆且未拖拽橡皮，或 URL 定格态绘制完成后立即停止 `requestAnimationFrame`（空闲态 0 空转）。

---

## 2. 双主题色表与书桌纸面构图（封面视口 `1280×800` @1× = `1280×800`）

### 浅色主题（默认）
- `--ewrd-desk: #DBD8D2`、`--ewrd-desk-light: #E2DFD9`
- `--ewrd-paper: #F4F3F0`、`--ewrd-paper-shadow: 0 2px 6px rgba(32, 28, 22, 0.06), 0 18px 36px -10px rgba(32, 28, 22, 0.16)`
- `--ewrd-text: #1F1E1C`、`--ewrd-muted: #5C5953`
- `--ewrd-pill-bg: #18181A`、`--ewrd-pill-fg: #F7F6F2`、`--ewrd-pill-shadow: 0 6px 16px -4px rgba(18, 16, 14, 0.30)`
- `--ewrd-slot-bg: rgba(132, 126, 118, 0.17)`、`--ewrd-slot-border: rgba(112, 106, 98, 0.12)`
- `--ewrd-lens-stroke: #1D1C1A`、`--ewrd-lens-fill: rgba(244, 243, 240, 0.52)`
- 5 色荧光笔：`--ewrd-hl-pink: #F7B0CF`、`--ewrd-hl-peach: #F9C99A`、`--ewrd-hl-mint: #ADEFA6`、`--ewrd-hl-blue: #B6D8FA`、`--ewrd-hl-yellow: #FAF07D`
- `--ewrd-focus: #2563EB`

### 深色主题
- `--ewrd-desk: #161514`、`--ewrd-desk-light: #1D1C1A`、`--ewrd-paper: #232220`、`--ewrd-text: #ECE9E2`、`--ewrd-muted: #A6A299`、`--ewrd-pill-bg: #F1EFEA`、`--ewrd-pill-fg: #18181A`、`--ewrd-slot-bg: rgba(255, 255, 255, 0.06)`、`--ewrd-slot-border: rgba(255, 255, 255, 0.08)`、`--ewrd-lens-stroke: #ECE9E2`、`--ewrd-lens-fill: rgba(35, 34, 32, 0.58)`、柔雾荧光笔 `rgba(235,118,168,0.34)` / `rgba(242,168,98,0.34)` / `rgba(112,212,118,0.30)` / `rgba(108,178,245,0.32)` / `rgba(235,216,86,0.30)`、`--ewrd-focus: #60A5FA`。

### 布局尺寸
- **舞台 `.ewrd-stage`**：`min-height: 100svh; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px 16px 18px; background: radial-gradient(circle at 50% 42%, var(--ewrd-desk-light) 0%, var(--ewrd-desk) 82%); overflow-x: clip; user-select: none;`
- **书页容器 `.ewrd-sheet-area`**：`position: relative; width: min(492px, 100%); display: flex; justify-content: center;`
- **纸张 `.ewrd-paper`**：`position: relative; width: 100%; height: 594px; border-radius: 1.5px; background: var(--ewrd-paper); box-shadow: var(--ewrd-paper-shadow); overflow: hidden;`（`≤ 600px` 高度 `536px`）。
- **桌左空槽 `.ewrd-eraser-slot`**：`position: absolute; left: -46px; bottom: 84px; width: 56px; height: 92px; border-radius: 5px; background: var(--ewrd-slot-bg); border: 1px solid var(--ewrd-slot-border); box-shadow: inset 0 2px 5px rgba(0,0,0,0.08); transform: rotate(-11deg); opacity: 0;`（橡皮拿起后 `.ewrd-is-visible` 变为 `opacity: 1`；窄屏 `≤ 600px` 放纸内左下角 `left: 12px; bottom: 14px; width: 48px; height: 78px;`）。
- **底部交互区 `.ewrd-controls`**：`margin-top: 14px; display: flex; flex-direction: column; align-items: center; text-align: center;`
  - 提示语 `.ewrd-hint`：`font: 400 17.5px/22px var(--ewrd-font); color: var(--ewrd-muted);`（三态：`pick up the eraser` / `rub it over the words, or hold it still` / `pick up a letter to put it back`）。
  - 按钮行 `.ewrd-actions`：`margin-top: 8px; min-height: 38px; display: flex; align-items: center; justify-content: center; gap: 16px;`
    - `.ewrd-pill-btn`（`put all the words back`，仅当有字母脱落时显示）：`height: 37px; padding: 0 21px; border-radius: 999px; background: var(--ewrd-pill-bg); color: var(--ewrd-pill-fg); font: 400 17px/1 var(--ewrd-font); box-shadow: var(--ewrd-pill-shadow);`
    - `.ewrd-link-btn`（`write your own`）：`font: 400 17px/1 var(--ewrd-font); color: var(--ewrd-muted); text-decoration: underline; text-underline-offset: 3px;`

---

## 3. 原创手写短文、7 处荧光笔与 3D 纸套橡皮 SVG

- **精确原文 `DEFAULT_PASSAGE`**：
  `Which draft should I keep? The quiet one, or the one that tries too hard? What if the first version was already honest? I save both. Now there are three folders and I cannot tell which one is final. I ask a friend to read them. She likes the middle part of the second one. I have nine notebooks open and every page has a margin note. Which line had the clear thought? Maybe Tuesday, or maybe on the train home. I copy the paragraph again and it reads stranger. Is shorter kinder? Should I cut the opener? I do not know where the calm sentence went. It is either in a scratch pad called notes two, or buried under too many edits. Every margin says tighten this, soften that, say it simpler. Maybe the page just needs less noise and a little more air. Half an hour deciding what to delete, and I have not deleted a word. Enough. Pick up the eraser. Clear the middle, leave the room to breathe.`
- **7 处荧光笔 `HIGHLIGHT_SPECS`**（按词折行并在每行切分圆角 `2px` 矩形，左右扩展 `3.5px`，高度 `fontSize * 1.04`，上沿 `y - fontSize * 0.78`，附水平错切 `ctx.transform(1, 0, -0.09, 1, 0, 0)` 与微小倾角）：
  1. `should I keep`（`--ewrd-hl-pink`, `tilt: -0.006`）
  2. `a friend to read them`（`--ewrd-hl-peach`, `tilt: 0.004`）
  3. `the clear thought`（`--ewrd-hl-mint`, `tilt: -0.005`）
  4. `I do not`（`--ewrd-hl-blue`, `tilt: 0.006`）
  5. `too many edits`（`--ewrd-hl-pink`, `tilt: -0.004`）
  6. `less noise`（`--ewrd-hl-peach`, `tilt: 0.005`）
  7. `Pick up the eraser`（`--ewrd-hl-yellow`, `tilt: -0.005`）
- **字符排版参数**：桌面（`paperW >= 420`）`fontSize = 19.0`, `lineHeight = 25.0`, `padX = 25`, `padTop = 27`（窄屏 `15.5 / 21.0 / 18 / 22`）；使用 `ctx.font = '400 19px "Gaegu", cursive'` 按词换行，每字符记录 `homeX = x + cw * 0.5`, `homeY = padTop + lineIdx * lineHeight + fontSize * 0.82`。
- **3D 纸套橡皮擦 `.ewrd-eraser`**（`64×100px`, `viewBox="0 0 68 104"`）：
  - 顶部圆润米白橡皮头（`#FAF8F3`，右侧 3D 倒角 `#E3DFD5`，顶部白高光弧）、正面朱红纸套（`x:7..50, y:22..91`, `#C53D38`）、右侧暗红厚度面（`#84211E`）、底面阴影壁（`#5D1614`）、下腰钴蓝山峰色带（`y:72..87`, `#234F94` 配右侧 `#163363` 与白色雪峰折线 `#F6F3EB`）、上下金色发丝腰线（`#D9B66C` / `#E5C888`）、正面米白竖签框（`x=16.5 y=29 w=24 h=37`, `#F6F2E7` 描边 `#D5B36B`，内含极简几何竖线与符号）。
  - 停靠阴影 `drop-shadow(4px 7px 6px rgba(24,20,16,0.24))`，抓起态 `.ewrd-is-lifted` 改用 `drop-shadow(12px 19px 11px rgba(20,16,12,0.32))` 并 `scale(1.05)`。

---

## 4. 休止角字母金字塔物理与确定性 URL 定格算法

1. **1D 休止角雪崩高度场 `settleCharIntoPile(c, impactX, rng)`**：
   - `BIN_W = 3`，`floorY = paperH - 7`，`minBin = max(4, floor(24/3))`，`maxBin = min(numBins - 5, floor((paperW - 24)/3))`。
   - 落点向纸面中心微拢：`apexCenter = lerp(paperW * 0.515, impactX, 0.14) + (rng() - 0.5) * 7.5`，取对应 `bin`。
   - 最多迭代 `56` 步雪崩松弛：`MAX_SLOPE = 3.15`（形成约 `46.4°` 尖顶三角堆），若 `hCur - hL > 3.15` 或 `hCur - hR > 3.15` 则向更低一侧滚落一格。
   - 停稳坐标 `c.x = bin * 3 + (rng() - 0.5) * 2.6`，`c.y = max(fontSize * 1.4, floorY - heightField[bin])`，随机旋转 `c.angle = (rng() - 0.5) * Math.PI * 1.55`；局部高度增量（`DEPOSIT = paperW < 420 ? 0.84 : 1.0`）：中心 `+2.35*DEPOSIT`、邻格 `±1` 加 `+1.25*DEPOSIT`、次邻格 `±2` 加 `+0.42*DEPOSIT`。
2. **确定性 `?state=erasing&erased=0.46` 定格生成（`Mulberry32(80461)`）**：
   - 计算目标擦除数 `targetCount = clamp(Math.round(chars.length * 0.46), 1, chars.length)`。
   - 按中轴自然通道给所有字符打分并排序取前 `targetCount` 个：`centerLineX = paperW * (0.48 + (c.homeY / paperH) * 0.08)`，`halfSwath = lerp(108, 66, clamp(c.homeY / (paperH * 0.72), 0, 1))`，`score = Math.abs(c.homeX - centerLineX) / halfSwath + (rng() - 0.5) * 0.24`；再按 `homeY + (rng() - 0.5) * 35` 从上到下排序。
   - 橡皮悬停位置：`eraserLifted = true`、`eraserX = paperW * 0.575`、`eraserY = paperH * 0.372`、`eraserAngle = -64`（`translate3d(eraserX - ew*0.5, eraserY - eh*0.5, 0) rotate(-64deg) scale(1.05)`），橡胶头坐标按 `(eraserAngle - 90)°` 方向延伸 `0.36 * eh`。
   - 尾部 `streamCount = Math.min(26, Math.max(10, Math.round(targetCount * 0.10)))` 个字母作为正坠落字母流，其余 `pileCount = selected.length - streamCount` 个按序调用 `settleCharIntoPile` 形成底部三角形字母堆。
   - 坠落字母流从 `streamTopY = tip.y - 26` 沿重力伸展曲线 `gravU = u*u*0.65 + u*0.35`（`u = (i + 0.4) / streamCount`）排布到金字塔尖顶 `apexY - 8`，水平坐标 `lerp(tip.x - 4, paperW * 0.515, gravU) + (rng() - 0.5) * lerp(22, 9, gravU)`，配随机旋转角。
3. **绘制**：所有完好字符按 `textBaseline = 'alphabetic'` 绘在 `(homeX, homeY)`；所有已脱落/落堆字符按 `textBaseline = 'middle'` 平移到 `(c.x, c.y - fontSize * 0.24)` 旋转 `c.angle` 绘制。

---

## 5. 交互与 URL 确定性参数

- 拖拽橡皮擦拭或原地按住（每 `55ms` 震落邻近字母）脱落字母并重力下落（`g = 1080 px/s²`）成堆；松手归位桌左；放下橡皮悬停字母堆显现 `52px` 圆形拾取镜框，点击拾取 1–2 个字母飞回原位；点击 `put all the words back` 将所有字母从堆顶错峰 `0..360ms` 沿中央喷泉弧线 `0.62s` 旋正归位；点击 `write your own` 纸面就地编辑；纸面滚轮向下擦一簇、向上还回一批；支持键盘 `E / Space` 擦除、`R` 归位、`W` 编辑、`Esc` 退出；`prefers-reduced-motion: reduce` 跳过下落翻滚动画。
- URL 参数：`?theme=light|dark`、`?state=idle|erasing|piled|returning`、`?erased=0..1`。
- **主封面参数**：`?state=erasing&erased=0.46&theme=light`，视口 **`1280×800`**（1× 输出 `1280×800`）。
