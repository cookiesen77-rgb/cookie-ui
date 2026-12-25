# 气泡发送特效纵轨滑块（Send With Effect Bubble Slider）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Send With Effect Bubble Slider`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0916/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App/品牌名或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
- 含 `.sr-only` 四档字重（400/500/600/700）预热节点与脚本启动 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须写 `/* tnum-checked: verified clean separator spacing */`。
- 全局补写 `[hidden] { display: none !important; }`。

## 2. 双主题色板与毛玻璃氛围

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`；主脚本监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件同步重绘 Canvas。类名前缀 `.ebs-`。

**浅色 (`light`)**：
- `--bg: #E9ECEF`、`--card-glass: rgba(246, 247, 250, 0.56)`、`--card-border: rgba(15, 23, 42, 0.09)`
- 卡片内柔和弥散背景色斑：`--blob-a: #CFC3B8`、`--blob-b: #BECBDD`、`--blob-c: #DDD4CB`
- `--card-shadow: 0 24px 52px -16px rgba(15, 23, 42, 0.16), 0 4px 12px -2px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.82)`
- `--fg: #14181F`、`--fg-muted: #525B6B`、`--fg-subtle: #646E80`
- 纵轨胶囊：`--rail-bg: rgba(255, 255, 255, 0.94)`、`--rail-border: rgba(15, 23, 42, 0.08)`、`--rail-shadow: 0 10px 24px -8px rgba(15, 23, 42, 0.16), 0 2px 5px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)`、`--dot-bg: #B0B7C4`
- 气泡与发送钮蓝阶：`--blue-top: #1682F5`、`--blue-bottom: #006CE0`、`--blue-solid: #0A77EB`、`--blue-arc: rgba(10, 119, 235, 0.42)`、`--blue-arc-soft: rgba(10, 119, 235, 0.20)`、`--blue-shadow: 0 10px 22px -6px rgba(0, 108, 224, 0.44), 0 2px 6px rgba(0, 108, 224, 0.22)`、`--send-shadow: 0 6px 14px -3px rgba(0, 108, 224, 0.46), 0 1px 3px rgba(0, 108, 224, 0.24)`
- 重置钮与次级控件：`--close-bg: #535A66`、`--close-hover: #3B414C`、`--close-fg: #FFFFFF`、`--pill-bg: rgba(15, 23, 42, 0.065)`、`--pill-active-bg: #FFFFFF`、`--pill-border: rgba(15, 23, 42, 0.07)`、`--divider: rgba(15, 23, 42, 0.08)`、`--dust-color: rgba(82, 91, 107, 0.26)`、`--focus-ring: rgba(10, 119, 235, 0.56)`、`--ink-veil: rgba(16, 56, 112, 0.26)`、`--sent-pill-bg: rgba(255, 255, 255, 0.76)`

**深色 (`dark`)**：
- `--bg: #0B0D12`、`--card-glass: rgba(20, 24, 33, 0.68)`、`--card-border: rgba(255, 255, 255, 0.11)`
- `--blob-a: #293654`、`--blob-b: #382945`、`--blob-c: #1E2B3E`
- `--fg: #F3F6FB`、`--fg-muted: #A4AFC0`、`--fg-subtle: #8995A8`
- `--rail-bg: rgba(39, 45, 59, 0.94)`、`--rail-border: rgba(255, 255, 255, 0.12)`、`--dot-bg: #6B768B`
- `--blue-top: #1E8BFF`、`--blue-bottom: #0670E6`、`--blue-solid: #127DF2`、`--blue-arc: rgba(56, 168, 255, 0.52)`、`--blue-arc-soft: rgba(56, 168, 255, 0.24)`
- `--close-bg: #363D4E`、`--close-hover: #475066`、`--close-fg: #EDF2F8`、`--pill-bg: rgba(255, 255, 255, 0.08)`、`--pill-active-bg: rgba(255, 255, 255, 0.14)`、`--pill-border: rgba(255, 255, 255, 0.10)`、`--divider: rgba(255, 255, 255, 0.09)`、`--focus-ring: rgba(56, 189, 248, 0.62)`、`--ink-veil: rgba(8, 24, 52, 0.36)`、`--sent-pill-bg: rgba(34, 40, 54, 0.84)`

## 3. 页面布局与精确几何

- **居中舞台 `.ebs-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; overflow-x: clip;`
- **毛玻璃卡片 `.ebs-card`**：`position: relative; width: 100%; max-width: 416px; height: 418px; border-radius: 28px; border: 1px solid var(--card-border); box-shadow: var(--card-shadow); overflow: hidden; user-select: none; isolation: isolate;`
  - 底层 `.ebs-backdrop` 铺设 3 团径向渐变色斑（`at 18% 82%`、`at 86% 24%`、`at 66% 90%`）；上层 `.ebs-glass` 设 `padding: 18px 22px 16px; background: var(--card-glass); backdrop-filter: blur(26px) saturate(1.18); display: flex; flex-direction: column; justify-content: space-between;`（`≤ 420px` 时内边距收至 `16px 16px 14px`）。
- **顶部标题区 `.ebs-header`**：居中竖排 `gap: 5px`；标题 `h1.ebs-title` 为 `"Send with effect"`（`16px; font-weight: 600; letter-spacing: -0.015em;`）；副标题 `.ebs-subtitle`（`11.5px; font-weight: 500; color: var(--fg-muted);`），默认 `"Drag the vertical rail or tap any effect"`，选中隐形墨水时切为 `"Hover or drag over the bubble to rub clear"`。
- **主体编辑工作区 `.ebs-composer`**：`display: grid; grid-template-columns: minmax(0, 1fr) 46px; column-gap: 16px; align-items: start; padding-top: 18px;`（`≤ 420px` 时 `column-gap: 10px`）。
  - **左列 `.ebs-left`**（`position: relative; height: 224px;`）：
    - 纵向 4 档列表 `.ebs-stops`（每行 `.ebs-stop-row` 高 `56px`，右对齐）：从上到下依次为 `Slam`（0）、`Loud`（1，默认）、`Gentle`（2）、`Invisible Ink`（3）。每行按钮 `.ebs-stop-btn` 为大写 `10.5px; font-weight: 600; letter-spacing: 0.08em; color: var(--fg-subtle);`；当前激活项设 `aria-pressed="true"` 并淡出右移隐藏（`opacity: 0; transform: translateX(6px)`）。
    - 弹簧跟踪的悬浮气泡锚点 `.ebs-bubble-anchor`（`position: absolute; top: 0; right: 0; left: 0; height: 56px; display: flex; align-items: center; justify-content: flex-end;`），经 `translate3d(0, y, 0)` 与右侧纵轨当前档位垂直中心严格对齐：
      - 上方激活标签 `.ebs-active-label`（`position: absolute; top: -8px; right: 4px; font-size: 10px; font-weight: 700; line-height: 12px; letter-spacing: 0.085em; text-transform: uppercase;`），显示 `SEND WITH SLAM` / `SEND WITH LOUD` / `SEND WITH GENTLE` / `SEND WITH INVISIBLE INK`。
      - 气泡壳 `.ebs-bubble-shell`（`transform-origin: 88% 50%`）：
        - 左上角两道细弧 `.ebs-loud-arcs`（`22×22` SVG，`top: -10px; left: -13px`，`data-effect="loud"` 时显现）。
        - 底层冲击波环 `.ebs-slam-dust > .ebs-slam-ring`（`data-effect="slam"` 时显现）。
        - 蓝色消息气泡按钮 `.ebs-bubble`（`min-height: 38px; padding: 9px 15px; border-radius: 19px 19px 5px 19px; background: linear-gradient(180deg, var(--blue-top), var(--blue-bottom)); color: #FFFFFF; font-size: 13.5px; font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; box-shadow: var(--blue-shadow);`），内含中性文案 `"Meet at the studio rooftop at 6?"`、`.ebs-ink-veil` 与 `<canvas class="ebs-ink-canvas">`。右下角贴合 `10×13` 内联 SVG 弯尾 `.ebs-bubble-tail`（`right: -4.5px; bottom: 0`）。`Loud` 静止态对 `.ebs-bubble-shell` 施加 `scale(1.025)` 保持气泡与尾部整体放大。
  - **右列 `.ebs-right`**（`display: flex; flex-direction: column; align-items: center; gap: 12px;`）：
    - 纵轨容器 `.ebs-rail-wrap`（`width: 46px; height: 224px; touch-action: none;`）：
      - 轨道 `.ebs-rail-track`（`46×224px; border-radius: 9999px; background: var(--rail-bg); border: 1px solid var(--rail-border); box-shadow: var(--rail-shadow); role="slider"; aria-orientation="vertical"; aria-valuemin="0"; aria-valuemax="3"`），内含 4 个 `56px` 高圆点槽，每个居中 `6×6px` 圆点 `.ebs-rail-dot`（激活档位隐去）。
      - 弹簧跟踪蓝色圆形发送钮 `.ebs-send-btn`（`position: absolute; left: 5px; top: 0; width: 36px; height: 36px; border-radius: 9999px;`），居中向上箭头 `↑` SVG（`17×17`，光学上移 `-0.5px`），垂直偏移 `y = idx * 56 + 10` 精确对齐对应圆点中心。
    - 轨下方圆形重置钮 `.ebs-close-btn`（`28×28px`，`×` 图标，点击重置回 `Loud` 或退出已发送视图）。
- **底部状态栏 `.ebs-footer`**（`border-top: 1px solid var(--divider); padding-top: 10px; min-height: 30px;`）：
  - 左：粗体特效名 + 简短描述（`Slam`：`Heavy drop with impact shake`；`Loud`：`Elastic pop with playful tilt`；`Gentle`：`Soft whisper bloom to full size`；`Invisible Ink`：`Sparkling shroud, rub to peek`）。
  - 右：等宽序号 `2 / 4`（开 `tabular-nums` 并注 `tnum-checked`）+ 胶囊按钮 `Replay`（`height: 24px; padding: 0 9px; font-size: 11px; font-weight: 600;`）。

## 4. 四种实时气泡特效与发送态

1. **Slam（0）**：气泡先放大抬起（`scale(1.28) translateY(-10px)`）再重重砸落（`scale(0.95, 0.89) translateY(3px)`）并弹稳，同步触发冲击波环扩散与整张 `.ebs-card` 的阻尼微震（`340ms`，延迟 `140ms`）。
2. **Loud（1，默认）**：弹性过冲放大至 `scale(1.19)` 并左右摆头（`-2.2deg → +2.1deg → -1.1deg → 0deg`），左上角声波双弧同步弹扩。
3. **Gentle（2）**：气泡柔和上浮（`700ms`），内部文案从 `scale(0.58); opacity: 0.35; filter: blur(1.2px)` 缓慢舒展绽放至清晰原尺寸（`860ms`）。
4. **Invisible Ink（3）**：文案模糊柔化（`blur(4.2px); opacity: 0.42`），叠加 `<canvas>` 程序化闪耀微粒幕（固定种子 `9162026` 的 LCG 伪随机生成 170–280 颗白/浅蓝星点）；鼠标悬停或拖拽擦拭气泡时以 `30px` 半径推开微粒并清晰显露文字，离开后微粒借弹簧归位并自动停止 `rAF`。`?static=1` 或 `prefers-reduced-motion: reduce` 下仅绘制单帧确定性冻结微粒，严格 `0` 空转 `rAF`。
5. **发送与回放态 `.ebs-sent-view`**：点击蓝色 `↑` 按钮（纵向位移 `< 5px` 视为点击，否则视为纵轨擦洗）或按 `Enter`/`Space` 后，气泡按当前特效向上发射，切入可回放的已发送视图（显示勾选标记 `"Delivered with <Effect> · Just now"`、已发气泡——隐形墨水态仍支持擦拭显露、以及 `"Replay effect"` 与 `"Compose again"` 按钮）。

## 5. 物理弹簧、无障碍与零空转门禁

- 发送钮弹簧 `k=440, d=29`；气泡锚点弹簧 `k=300, d=24`（形成轻盈跟手滞后）；越界拖拽施加 `0.25×` 阻尼橡皮筋阻力，松手吸附回最近档位。
- 键盘支持纵轨与发送钮 `ArrowUp`/`ArrowDown`/`Home`/`End` 切档、`Enter`/`Space` 发送/回放；所有控件具 `:focus-visible` 焦点环；悬停高亮统一置于 `@media (hover: hover) and (pointer: fine)`。
- 初始静止、`?static=1`、弹簧与粒子收敛后及 `prefers-reduced-motion: reduce` 下严格保持 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?effect=slam|loud|gentle|ink`（默认 `loud`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?effect=loud&static=1`，浅色模式。
