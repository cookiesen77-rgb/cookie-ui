# Prompt · 3D 扇形卡片翻出（3D Card Flip-Out）

> 技法参考 Bencho Finds「A card flips out」（原设计 Sergy，https://bencho.dev/finds/sergy-card-flip）：只借鉴「超大编辑衬线词前排布 10 张暗面线框弧形扇面卡片，悬停、扫过或键盘选中某卡时该卡以真实 CSS 3D 透视上浮归正并绕 Y 轴翻转 180° 展露纯白实底正面与实心徽章，相邻卡片弹簧微让位，快速横向扫过形成多卡半空接力翻转浪涌」的空间与物理技法；全部文案与代码完全原创自写，MIT。

做一个极简高对比编辑海报风的 3D 扇形卡片翻出舞台（`3D geometry`）：深黑全视口画布（浅色模式为温润米白 `#f5f4f0`）上下排布克制的编辑微注，正中放置一行超大衬线展示词 `3D geometry`（`Newsreader`），字脚前方紧贴一条对称圆弧叠放的 **10 张暗面线框卡片**（宽 `96px`、高 `154px`、比例 `1 : 1.60`），每张卡背面呈黑底发丝描边与居中空心几何徽章（依次循环黑桃、红心、方片、五角星）。指针悬停、横向扫过、点击锁定或键盘切换某张卡片时，该卡经四通道固定步长二阶弹簧脱离扇面，垂直上浮 `-114px`、归正 Z 轴倾角、前推 `translateZ(60px)` 并放大至 `1.07` 倍，同时在 `perspective: 1100px` 中绕 Y 轴翻转 `180°`，由黑底线框背面切为纯白实底正面 + 实心黑几何徽章悬停在 `3D geometry` 标题正前方；两侧邻卡自动微幅左右让位，快速扫过时因翻转弹簧略慢于上浮弹簧而形成极具立体感的多卡半空接力翻转浪涌。

## 公共约定
- 单文件 HTML，零外部依赖，仅通过 Google Fonts 加载 `Inter:wght@400;500` 与 `Newsreader:opsz,wght@6..72,400;6..72,500`（带 `preconnect` 与 `display=swap`）。
- 字体回退栈严格使用：
  - `--font-serif: "Newsreader", Georgia, "Times New Roman", serif;`
  - `--font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- CSS 变量仅用 `--bg`、`--fg`、`--fg-rgb`、`--muted`、`--muted-2`、`--card-back-bg`、`--card-back-border`、`--card-back-stroke`、`--card-front-bg`、`--card-front-fg`、`--card-shadow`、`--focus`、`--fan-scale`，支持 `@media (prefers-color-scheme: dark)` 与 `?theme=dark|light`。
- 每张卡片均为可聚焦 `<button type="button">`（带 `aria-label`、`aria-pressed` 与 `2px solid var(--focus)` 的 `:focus-visible` 焦点环），支持指针扫动、点击锁定/解锁、`←`/`→` 切换、`Enter`/`Space` 锁定与 `Esc` 复位；`@media (prefers-reduced-motion: reduce)` 下以短时平稳过渡替代弹跳翻转；`1440×900` 与 `390×844` 深浅双主题严格零横向溢出。

## 结构、尺寸与原创文案
- **舞台（`.stage`）**：
  - `position: relative; width: 100%; height: 100svh; min-height: 540px; background: var(--bg); color: var(--fg); overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; padding: clamp(20px, 4.2vw, 34px) clamp(20px, 5vw, 48px);`
- **顶部左对齐编辑微注（`.note-top`）**：
  - `max-width: 340px; font: 400 11.5px/1.45 var(--font-sans); color: var(--muted); letter-spacing: -0.005em;`
  - 文案：`Depth, tilt, pivot and backface — real spatial planes composed on the stage and responsive down to the last frame.`
- **中央展区（`.centerpiece`）**：
  - **超大衬线标题（`.headline`）**：`3D geometry`（`position: absolute; left: 50%; top: 43%; transform: translate(-50%, -50%); z-index: 2; white-space: nowrap; font-family: var(--font-serif); font-weight: 400; font-size: clamp(46px, 12.2vw, 130px); line-height: 0.96; letter-spacing: -0.025em; color: var(--fg);`）。
  - **10 卡弧形扇面（`.deck`）**：
    - `position: relative; z-index: 10; width: 660px; height: 340px; perspective: 1100px; perspective-origin: 50% 42%; transform: scale(var(--fan-scale, 1));`（窄屏动态计算 `--fan-scale = min(1, max(0.42, (vw - 36) / 650))`）。
    - 每张卡槽 `.card-slot`：`position: absolute; left: 50%; top: 50%; width: 96px; height: 154px; margin-left: -48px; margin-top: -77px; transform-style: preserve-3d;`
    - 10 张卡索引 `i = 0..9`，以 `t = i - 4.5` 排布静止圆弧：
      - `restX = t * 58` px，`restY = 48 + t * t * 2.25` px，`restRotZ = t * 3.8` deg；静止 `z-index = 10 + i`。
    - 循环 4 枚 `viewBox="0 0 36 36"` 手写几何 SVG（顺序：`Spade, Heart, Diamond, Star, Spade, Heart, Diamond, Star, Spade, Heart`）：
      - 背面 `.face.back`：`border-radius: 10px; backface-visibility: hidden; background: var(--card-back-bg); border: 1px solid var(--card-back-border);`，居中 `34×34px` 空心描边 SVG（`fill: none; stroke: var(--card-back-stroke); stroke-width: 1.45;`）。
      - 正面 `.face.front`：`border-radius: 10px; backface-visibility: hidden; transform: rotateY(180deg); background: var(--card-front-bg); color: var(--card-front-fg); box-shadow: var(--card-shadow);`（**深色模式下无白色外发光，纯白边缘利落**），居中 `38×38px` 实心填充 SVG（`fill: currentColor;`）。
- **四通道固定步长弹簧（`dt = 1/240`）**：
  - `lift`（`0 → 1`，`k = 240, c = 24`）：上浮 `-114 * lift` px、倾角 `restRotZ * (1 - lift)`、前推 `translateZ(60 * lift)` px、缩放 `1 + 0.07 * lift`；当 `lift > 0.12` 时动态提权 `z-index = 40 + Math.round(lift * 30)` 使其始终悬于 `3D geometry`（`z-index: 2`）与其余扇面卡之上。
  - `flip`（`0 → 180` deg，`k = 205, c = 21`）：驱动 `.card-3d` 的 `rotateY(flip)`。
  - `spread`（`k = 260, c = 26`）：激活卡 `a` 左侧卡向左让位 `-12 * exp(-((|a - i| - 1) / 1.8)^2)` px，右侧卡向右让位等量正值。
  - `prelude`（`k = 260, c = 26`）：悬停扫动时紧邻卡片（`|i - a| === 1`）轻抬 `-8px`。
- **底部双栏编辑微注（`.footer-notes`）**：
  - `display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: end; font: 400 11px/1.45 var(--font-sans);`
  - 左列（`max-width: 240px; color: var(--muted);`）：`Scrub across the arc. Each plane solves its own spring — you keep the rhythm.`
  - 右列（`justify-self: start; color: var(--muted-2);`）：`Motion is geometry,\nnot decoration.`

## 双主题精确配色
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #000000`；`--fg: #ffffff`；`--muted: #a6a6ab`；`--muted-2: #7c7c84`；`--card-back-bg: #050505`；`--card-back-border: rgba(255, 255, 255, 0.28)`；`--card-back-stroke: rgba(255, 255, 255, 0.72)`；`--card-front-bg: #ffffff`；`--card-front-fg: #080808`；`--card-shadow: 0 22px 48px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.45)`；`--focus: #ffffff`。
- **浅色主题（默认 / `?theme=light`）**：`--bg: #f5f4f0`；`--fg: #111215`；`--muted: #585960`；`--muted-2: #8a8b94`；`--card-back-bg: #f8f7f3`；`--card-back-border: rgba(17, 18, 21, 0.22)`；`--card-back-stroke: rgba(17, 18, 21, 0.68)`；`--card-front-bg: #111215`；`--card-front-fg: #ffffff`；`--card-shadow: 0 20px 44px rgba(17, 18, 21, 0.24), 0 4px 12px rgba(17, 18, 21, 0.12)`；`--focus: #111215`。

## 截图与 URL 参数
- 封面截图视口 `960×600`（DPR 1.3333 输出 `1280×800`）、`query: "?active=4&theme=dark"`（深色主题）：纯黑 `#000000` 画布上下角排布微注，中央超大纯白衬线词 `3D geometry` 下缘叠放 10 卡弧形暗面线框扇面；第 5 张（索引 `4`，黑桃 Spade）垂直上浮归正并完成 `180°` 3D 翻转，以边缘利落的纯白实底正面 + 居中实心黑色黑桃徽章悬停于 `3D geometry` 正上方，左右其余 9 张黑底空心线框卡自然向两侧微幅让位。
- 另支持 `?sweep=6&theme=dark`（定格扫动中第 7 张方片卡翻出、第 6 张红心卡半空翻转约 `112°` 的 3D 接力瞬间）及 `?theme=light|dark`。
