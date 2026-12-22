# Prompt

> 技法参考 Cue 组件 Dot Matrix Charm Reveal（https://www.cuedesign.space/?c=cue370），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：全屏黑曜剧场画布展示一枚悬挂在金属锁链上的 3D 双层倒角枪灰钛金属月牙吊坠。开场经历四阶段揭示编排（等宽数字矩阵扫描 → 白紫等离子辉光 → 12px 像素方块自上而下翻转显影出金属质感 → 镜头平滑拉远并从画布底部升起浓郁的紫罗兰地平线辉光），随后进入双链 Verlet 物理悬垂互动状态，支持悬停轻推、拖拽绷链回荡、滚轮摆动冲量与重播。

## 字体、颜色与底部紫罗兰地平线

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`；Canvas 点阵数字用 `ui-monospace, "SF Mono", Menlo, monospace`。
- 精确字号 / 字重 / 行高 / 字距（1440×900、1280×800 与 390×844 一致）：
  - 底部居中提示 `p.charm-hint`（`Hover or drag the pendant`）：`13px` / `400` / `normal` / `-0.003em`（`-0.039px`），色值 `rgba(255, 255, 255, 0.62)`；桌面 `bottom: 28px; left: 0; right: 0; text-align: center;`；手机（`<= 480px`）`bottom: 20px`。
  - 左下角重播钮 `button.charm-replay`（`Replay`）：`13px` / `500` / `normal` / `-0.003em`，`height: 28px; padding: 6px 0; border: 0; background: transparent; color: rgba(255, 255, 255, 0.62);`（Hover `#ffffff`，`:focus-visible` `2px solid #c4a1ff; outline-offset: 4px;`）；桌面 `left: 24px; bottom: 24px;`；手机（`<= 480px`）`left: 16px; bottom: 16px;`。
- 黑曜剧场底色与底部紫罗兰地平线辉光（浅色与深色主题均保持纯黑 `#000000` 舞台底以托出金属高光与紫光，深色系统主题下底缘紫光略收深为 `rgb(106, 62, 192)`）：
  - 全屏纵向背景渐变在拉远定格态（`settled`）下精确采样：
    - `0% .. 56%`: `#000000`（纯黑天空）
    - `66.7%`: `rgb(8, 4, 19)`
    - `75.6%`: `rgb(23, 13, 54)`
    - `83.3%`: `rgb(37, 20, 86)`
    - `88.9%`: `rgb(48, 26, 110)`
    - `94.4%`: `rgb(80, 46, 157)`
    - `100%`: `rgb(120, 72, 204)`（`#7848cc` 浓郁紫罗兰地平线）

## 吊坠、锁链与精确画面构图（`1280×800` 封面与 `1440×900` / `390×844` 零溢出）

- 全屏容器 `.charm-stage`：`position: relative; width: 100%; height: 100dvh; overflow: hidden; background: #000; touch-action: none; user-select: none;`
- 主画布 `<canvas class="charm-canvas" role="img" tabindex="0" aria-label="A brushed metal crescent pendant on a chain, revealed from a matrix of glowing digits">`：铺满舞台，缓存宽高从 `0` 起算，按 `rect.width * dpr`、`rect.height * dpr` 同步像素尺寸。
- **拉远定格态（`settled`）精确比例与锚点（`W × H` 视口）**：
  - 吊坠基准半径 **`R = Math.min(W * 0.272, H * 0.136)`**（`1280×800` 下 **`R ≈ 108.8px`**，月牙总高约 `218px`；`1440×900` 下 `R ≈ 122.4px`）。
  - 顶部吊环（bail）自然垂稳坐标：`x ≈ 0.50 * W + 0.49 * R`（`1280×800` 上约 `693px`），垂稳后 `y ≈ 0.485 * H`（`1280×800` 上约 `388px`，月牙本体跨 `y ≈ 388..605px`、水平偏居中略左 `x ≈ 533..725px`）。
  - 左右锁链顶边锚点：`leftAnchor = (bailRestX - 2.65 * R, -12)`（`1280×800` 上约 `x = 405px`），`rightAnchor = (bailRestX + 2.71 * R, -12)`（`1280×800` 上约 `x = 988px`）；左右链从画面顶缘向下柔和内收成深 V 悬链线汇于月牙上尖的纵置椭圆金属扣环。
- **3D 双层斜面倒角枪灰钛金属月牙（程序化 2D Canvas 绘制）**：
  - **精确月牙几何**：外圆心 `(0, 0)` 半径 `R` 减去向右上偏移的内圆（圆心 `(+0.58 * R, -0.08 * R)`，半径 `0.79 * R`），开口朝右、整体微倾 `-0.085 rad`；上尖根部 `(+0.525 * R, -0.915 * R)` 附一枚小巧纵向椭圆金属扣环连接双链。
  - **双层金属质感**：
    1. 外围斜切金属边框（暗枪灰 `#252832` → `#565c6b`，外缘冷银反光细线 `#9aa2b4`）；
    2. 阶梯内缩倒角台面（缩进约 `0.07 * R`）：细锐冷银顶/左高光脊线（`#c8d0e0`）、缎面拉丝枪灰渐变体（左上 `#6d7382` → 右下 `#4e5360` + 细微横向拉丝纹理）、右侧内凹弧边带微弱紫罗兰反射高光（`rgba(176, 142, 242, 0.36)`）与底缘微紫漫反射，上下尖角处用两条斜向倒角脊线衔接内外轮廓。
- **环环相扣 Verlet 金属锁链**：
  - 左右各 `44` 节 Verlet 粒子链条，受重力与 `12` 次距离松弛约束（静态初始化预松弛 `260` 步以形成自然柔和的悬链线）；
  - 沿链节交替绘制「正面中空椭圆金属环（暗钛灰 `#232734` 描边 + 顶部冷银 `#7e879b` 微高光）」与「侧面窄连杆」，呈现精细连续的珠宝锁链质感。

## 四阶段揭示编排、互动物理与 URL 参数

1. **数字矩阵扫描（`0 – 1.8s`）**：在 `1.56×` 近景下用 `6px` 网格等宽数字 `0–9` 仅在月牙与链条掩码内跳动扫亮（暗紫灰 `#493d5c` → 薰衣草 `#c8b5e8`）。
2. **白紫等离子辉光（`1.8 – 2.5s`）**：数字矩阵核心耀白 `#ffffff` 并散发多层薰衣草外发光，链环隐现。
3. **像素方块翻转显影（`2.2 – 3.6s`）**：`12px × 12px` 确定性网格自上而下抖动翻转，将白紫点阵替换为实心 3D 枪灰金属吊坠。
4. **拉远与地平线升起（`3.6 – 6.2s`）**：相机缩放自 `1.56×` 平滑拉远至 `1.0×`，底部紫罗兰地平线辉光渐升至 `100%`，`5.2s` 时左下角 `Replay` 淡入（`opacity: 0 → 1, 0.5s ease`）。
- **交互与降级**：
  - 悬停靠近吊坠微推并移光，命中吊坠时切 `grab` 光标；`pointerdown`（带 `setPointerCapture`）拖拽吊坠时拉侧链条绷紧、对侧下垂成深悬链线，松手做阻尼摆荡，首次拖拽后底部 `Hover or drag the pendant` 平滑淡出（`0.6s ease`）；
  - `wheel` 滚动与键盘 `ArrowLeft`/`ArrowRight` 轻拨摆动，`R` 或点 `Replay` 重播，`Space` 暂停/继续物理；
  - `prefers-reduced-motion: reduce`：跳过点阵爆闪与拉远，首帧直达静止 `settled` 态并显露 `Replay`。
- **URL 定格参数**：`?phase=matrix|flare|reveal|settled`、`?drag=right`、`?static=1`（冻结帧与数字跳动）；封面配置 `1280×800` + `?phase=settled&static=1`。

English summary: a full-bleed theatrical obsidian (`#000000`) 2D Canvas showcase (`Inter` 400/500) featuring a 3D double-beveled brushed gunmetal crescent moon pendant suspended from a realistic interlocking oval-link Verlet physics chain over a rising violet horizon glow (black from `0%–56%`, ramping through `rgb(23,13,54)` at `75.6%`, `rgb(48,26,110)` at `88.9%`, to `#7848cc` at `100%`). Opening with a 4-stage reveal (1.8s lilac monospace ASCII digit matrix scan → white-lavender plasma flare → top-down `12px` pixel-block materialization into brushed metal → `1.56× → 1.0×` camera pull-back as the violet floor glow rises), it settles into interactive Verlet chain physics (`R = min(W * 0.272, H * 0.136)`, crescent formed by outer radius `R` minus inner circle `0.79R` offset `(+0.58R, -0.08R)` tilted `-0.085 rad`, vertical bail at `(+0.525R, -0.915R)` hanging from two 44-link catenary chains anchored off top edge at `bailRestX - 2.65R` and `bailRestX + 2.71R`). Bottom-left `Replay` (`13px 500`, `left: 24px, bottom: 24px`, `rgba(255,255,255,0.62)`) and bottom-center `Hover or drag the pendant` (`13px 400`, `bottom: 28px`, fades out after dragging). Supports hover tilt, pointer-capture dragging (taut/slack catenary chains), wheel/arrow-key swing, `R` replay, `Space` pause, dark/light consistency, reduced-motion fallback, and `?phase=settled&static=1` captured at `1280×800`.
