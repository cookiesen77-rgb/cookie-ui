# Prompt

> 技法参考 Cue 组件 SwipeSend Payment Burst（https://www.cuedesign.space/?c=cue365），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带顶部双色主题胶囊切换（`Cobalt` / `Amber`）的移动端深空支付确认卡。用户将底部白色上滑胶囊（`↑ Swipe up to pay`）向上拖过阈值（或轻点/回车）时，卡片背景触发 2D Canvas 体积云雾与冲天发光白色人字形箭头动画（`Sending to Devon`），随即以一圈冲击波展开 360° 四层圆锥渐变边缘霓虹光环并呈现支付完成回执（渐变对勾、大号分色金额 `$74.80`、`Sent to Devon Reyes`、`22 Dec 2026, 4:15 pm` 与 `Done` 重置胶囊）。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 等宽数字门禁提醒：金额与时间戳开启 `font-variant-numeric: tabular-nums` 时，须在对应 CSS 规则体内注明 `/* tnum-checked: Inter 冒号与逗号未撑开 */`。
- 外部舞台与切换胶囊：
  - 浅色系统主题（默认）：舞台背景 `#ececef`，切换胶囊底 `#ffffff`、边 `1px solid #e2e2e7`、未选字 `#6b6f7b`、选中字 `#ffffff`，手机卡外投影 `0 24px 60px rgba(0, 0, 0, 0.16)`。
  - 深色系统主题（`@media (prefers-color-scheme: dark)`）：舞台背景 `#111113`，切换胶囊底 `#1c1c21`、边 `1px solid rgba(255,255,255,0.1)`、未选字 `#9ca1b2`、选中字 `#ffffff`。
- 手机深空屏面双强调色（浅/深系统主题下屏面均保持深空底以确保边缘霓虹对比）：
  - **Cobalt（默认 `blue`）**：
    - 滑块渐变 `linear-gradient(135deg, #6a86ff 0%, #3141ff 100%)`（顶内高光 `inset 0 1px 0 rgba(255,255,255,0.35)`）；
    - 卡底 `#05061a`；
    - 四层圆锥渐变外环：`conic-gradient(from var(--rim-angle, 0deg) at 50% 50%, #7d93ff 0deg, #6a5cff 56deg, #8a6cff 110deg, #a99bff 164deg, #d6d0ff 212deg, #5cc6ff 268deg, #3b5bff 322deg, #7d93ff 360deg)`；亮芯环：`conic-gradient(..., #dfe4ff, #b4bcff, #c4b8ff, #ffffff, #dfe4ff)`；
    - 对勾渐变 `#d0d9ff → #7688ff`，流光高亮 `#8fa2ff`，拖拽激活字色 `#4b5cff`。
  - **Amber（`orange`）**：
    - 滑块渐变 `linear-gradient(135deg, #ffb066 0%, #ff5a14 100%)`；
    - 卡底 `#0e0705`；
    - 四层圆锥渐变外环 `#ffab6b, #ff7a2b, #ff9447, #ffb276, #ffe0c4, #ff9d52, #ff5a14`，亮芯环 `#ffe6cc, #ffbf8a, #ffa463, #ffffff`；
    - 对勾渐变 `#ffe1c4 → #ff8c42`，流光高亮 `#ffb074`，拖拽激活字色 `#ff5a14`。

## 结构与精确比例（1440×900、1280×800 与 390×844 零溢出）

- 舞台 `.ss-stage`：`min-height: 100dvh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 16px; background: var(--stage-bg);`
- 顶部色彩切换胶囊 `.ss-switch`（`role="radiogroup" aria-label="Accent color"`）：
  - `position: relative; width: 218px; height: 44px; padding: 4px; border-radius: 999px; display: grid; grid-template-columns: 1fr 1fr;`
  - 滑动胶囊 `.ss-thumb`：`position: absolute; top: 4px; left: 4px; width: 104px; height: 34px; border-radius: 999px; transition: transform 0.5s cubic-bezier(0.3, 1.15, 0.45, 1), background 0.45s ease;`（Amber 时 `translateX(104px)`）。
  - 两个单选钮 `Cobalt` / `Amber`：各 `104×34`，`13.5px / 500 / 13.5px`，内含 `10×10` 圆点（未选显示各自主题渐变，选中变 `#ffffff` 并 `scale(0.8)`）+ `8px` 间距。
- 手机卡片 `.ss-phone`：
  - `position: relative; width: min(376.27px, calc(100vw - 32px), calc((100dvh - 90px) * 0.46342)); aspect-ratio: 376.27 / 811.94; container-type: inline-size; border-radius: 12.1% / 5.61%; overflow: hidden; background: var(--card-bg); box-shadow: var(--phone-shadow);`
  - 在 `1280×800` 封面视口下手机卡为 **`329×710`**，与上方 `44px` 胶囊及 `14px` 间距居中完整占画面高度 `96%`。
- **四层圆锥渐变 360° 霓虹边缘光环 `.ss-rim`（`paid` 态完全显形 `opacity: 1`）**：
  - 4 个同尺寸圆角叠层，分别使用 `padding: 22px / 10px / 6.5px / 3px` + `mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); mask-composite: exclude`（加 `-webkit-mask-composite: xor`）挖出边框圆环，外包容器依次叠加 `filter: blur(20px)`、`blur(9px)`、`blur(3.5px)`、`0px`，再叠一层柔和内发光 `inset 0 0 44px 10px var(--pocket-glow), inset 0 0 18px 2px rgba(225,228,255,0.55), inset 0 0 0 1.5px rgba(255,255,255,0.85)`，让边缘霓虹向深空卡芯柔和过渡，左侧微偏青蓝、右侧偏蓝紫。
- **三态内部排版（使用 `cqw` 随卡宽等比缩放）**：
  1. **支付完成回执态 `.ss-paid`（封面默认展示态）**：
     - 全屏纵向居中偏上（`display: flex; flex-direction: column; align-items: center; padding-top: 76%;`）：
     - 顶部圆角渐变对勾 SVG（`width: 15.5cqw; height: 13.15cqw; stroke-width: 4.4; stroke-linecap: round; stroke-linejoin: round;`）；
     - 间距 `4.5cqw` 下方分色大金额：`font-size: 12.6316cqw; font-weight: 600; line-height: 1.05; letter-spacing: -0.035em; font-variant-numeric: tabular-nums; /* tnum-checked: Inter 冒号与逗号未撑开 */`，`$74` 纯白 `#ffffff`，`.80` 柔灰蓝 `rgba(214, 220, 240, 0.72)`；
     - 间距 `3.15cqw` 下方 `Sent to <b>Devon Reyes</b>`（`3.2895cqw`，前缀 `rgba(255,255,255,0.78)`，姓名 `600` 纯白）；
     - 间距 `1.75cqw` 下方时间戳 `22 Dec 2026, 4:15 pm`（`3.1579cqw`，`rgba(255,255,255,0.62)`，`font-variant-numeric: tabular-nums; /* tnum-checked: Inter 冒号与逗号未撑开 */`）；
     - 间距 `6.2cqw` 下方重置白胶囊按钮 `Done`（`height: 9.36cqw; min-height: 32px; padding: 0 5.26cqw; border-radius: 999px; background: #f6f7fb; color: #3f4352; font-size: 3.4211cqw; font-weight: 500;`）。
  2. **确认支付态 `.ss-confirm`**：
     - 顶部 `top: 6.4%`：`Review transfer`（`3.29cqw`, `500`, `rgba(255,255,255,0.82)`）；
     - 中部 `top: 28.5%`：`46px`（`12.1cqw`）自绘内联 SVG 圆形插画头像（天蓝圆底 + 微笑人物半身像，零外链）→ `To <b>Devon Reyes</b>` → `$74.80`（`11.05cqw`, `600`）→ `Studio session`；
     - 底部三行明细 `<dl>`（左右对齐：`Source / Wallet balance`、`Fee / None`、`Speed / Instant`，左 `rgba(255,255,255,0.5)`、右 `rgba(255,255,255,0.9)`）+ 底部柔光口袋槽 + 白色胶囊按钮 `↑ Swipe up to pay`（宽 `90.5%`、高 `6.6%`、白底 `#f6f7fb`、字 `#696d7e`）与隐藏拖拽提示 `Release to pay`。
  3. **发送中态 `.ss-sending` + `<canvas class="ss-canvas">`**（缓存宽高从 `0` 起算）：
     - `top: 33.6%` 居中流光文字 `Sending to Devon`（`4.21cqw`, `600`）；
     - Canvas 在下半区绘制涌动的钴蓝/琥珀色体积柔焦云团 + 居中冲天升起的发光白色粗人字形箭头（`^`）与垂直光柱尾迹，抵达后以环形冲击波切入 `paid` 态。

## 交互、键盘、减少动态与截图参数

- 向上拖拽 `.ss-swipe`（Pointer Capture，最大 `-128px`）渐隐模糊确认信息并点亮底部光槽，松手 ≥ `55%`（或轻点 / 聚焦按 `Enter`/`Space`）触发 `sending`（`2.1s`）→ `paid`；点击 `Done` 或按 `R` 回到 `confirm`；点击或方向键切换 `Cobalt` / `Amber`（快捷键 `1` / `2`）。
- `prefers-reduced-motion: reduce`：停用云雾箭头爆发与圆锥环旋转，发送短暂停顿 `0.4s` 直接切换至静态回执。
- URL 参数：`?state=confirm|sending|paid`、`?theme=blue|orange`、`?static=1`（冻结动画用于稳定截图）；封面配置 `1280×800` + `?state=paid&theme=blue&static=1`。

English summary: a centered mobile OLED payment card (`width: min(376.27px, calc(100vw - 32px), calc((100dvh - 90px) * 0.46342))`, `aspect-ratio: 376.27 / 811.94`, `border-radius: 12.1% / 5.61%`, `container-type: inline-size`) beneath a `218×44` segmented accent switcher (`Cobalt` / `Amber`, `104×34` sliding gradient pill `#6a86ff → #3141ff` or `#ffb066 → #ff5a14`, `13.5px 500` `Inter`, on light stage `#ececef` / dark stage `#111113`). Supports three states: `confirm` (`Review transfer`, custom inline SVG portrait avatar, `To Devon Reyes`, `$74.80`, `Studio session`, 3-row `<dl>` `Source / Wallet balance`, `Fee / None`, `Speed / Instant`, glowing bottom pocket, and pointer-capture swipe-up white pill `↑ Swipe up to pay`), `sending` (`Sending to Devon` shimmer label over a 2D Canvas volumetric plasma cloud + glowing white rising chevron arrow beam), and `paid` (the cover state `?state=paid&theme=blue&static=1` at `1280×800`: deep `#05061a` screen framed by a 360° 4-tier `mask-composite: exclude` blurred conic-gradient neon rim in cobalt/violet/cyan tones + soft inner bloom, centered at `padding-top: 76%` with a gradient rounded checkmark SVG `15.5cqw × 13.15cqw`, `$74.80` `12.63cqw 600` with muted `.80` in `rgba(214,220,240,0.72)`, `Sent to Devon Reyes`, `22 Dec 2026, 4:15 pm` with `tabular-nums`, and a `#f6f7fb` pill `Done` button).
