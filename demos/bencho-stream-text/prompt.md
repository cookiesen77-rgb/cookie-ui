# Prompt · 五态流式文本实验台（Stream Text）

> 技法参考 Bencho Finds「Stream Text」（原设计 枯白 Kubai，https://bencho.dev/finds/kubai087-stream-text）：只借鉴「上方对话输出卡片（含 EN/中文 切换、用户提问气泡、流式正文区、跟进输入框与停止/发送钮）+ 下方深色五模式实时参数控制舱（Soft edge / Decode / Pixel trail / Blur in / Rise 五种流式显现算法、宽轨白色竖条滑块、Letter/Word/Phrase 粒度分段条与 Speed/Replay/Reset 控制）」的界面结构与流式渲染技法；提示词、示例回复与说明文案原创，代码自写，MIT。

做一个居中垂直堆叠的双卡 AI 流式文本实验台（总宽 `min(620px, calc(100vw - 32px))`）：上方是圆角对话输出卡片（右上角 `EN / 中文` 切换胶囊、右对齐用户提问气泡、左对齐流式回复正文区、底部 `+ Ask a follow-up` 输入栏与停止 `■` / 发送 `↑` 圆钮）；下方是深炭圆角参数控制舱（顶部 `Soft edge` / `Decode` / `Pixel trail` / `Blur in` / `Rise` 五等分滑动指示器标签栏，左列展示模式标题、说明与 `▶ Replay` / `↻` 复位钮，右列展示各模式专属宽轨竖条滑块、`Unit` 三段粒度切换与 `Speed` 速率滑块）。五种模式全部实时驱动流式前沿特效，调整滑块、切换语言/模式/粒度或提交自定义追问均立即生效且随时可打断。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`），启用 `-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`（纯白对话卡 + 深炭控制舱）、深色舞台 `#111113`（深灰对话卡 + 哑黑控制舱，`@media (prefers-color-scheme: dark)`），全部正文、气泡、控制标签、读数与按钮对比度均 ≥ 4.5:1。
- 严格防 390px 移动端溢出：页面采用 `display: grid; place-items: center; padding: 14px 16px;`，主容器 `.studio-stack` 必须显式设置 `width: min(620px, calc(100vw - 32px)); min-width: 0;`，内部 `.deck-grid` 在 `≤ 560px` 折为单列，`.mode-tabs` 紧凑排版不产生横向溢出。
- 原生语义与键盘无障碍：模式栏用 `role="tablist"` / `role="tab"` + `←`/`→` 切换，参数滑块为原生 `<input type="range">`，其余操作为原生 `<button type="button">`，全部配置 `:focus-visible`（`2px solid var(--focus)`、`outline-offset: 2px`）；非输入态按 `R` 重播、`Space` 暂停/继续；`@media (prefers-reduced-motion: reduce)` 下关闭彩雾、闪烁、像素颗粒与位移，改为柔和透明度渐显。

## 结构、尺寸与原创双语文案
- **主堆栈 `.studio-stack`**：`width: min(620px, calc(100vw - 32px)); min-width: 0; display: flex; flex-direction: column; gap: 12px;`。
- **上半区对话卡片 `.chat-card`**：
  - `min-height: 222px; border-radius: 20px; padding: 13px 18px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--card-shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 10px;`
  - 顶栏右对齐语言胶囊 `.lang-switch`（高 `26px`，内边距 `2px`，圆角 `999px`，含 `EN` 与 `中文` 两枚 `22px` 高按钮，激活态带白/高亮底与轻投影）。
  - 用户气泡 `.user-bubble`：右对齐，`max-width: 86%; padding: 7px 13px; border-radius: 14px 14px 4px 14px; background: var(--bubble-bg); font: 400 13.5px/1.4 'Inter', sans-serif;`。
  - 流式正文区 `.stream-stage`：`position: relative; margin-top: 11px; min-height: 76px;`，内部 `<p class="stream-output">` 采用 `font: 400 14.5px/1.62 'Inter', system-ui, sans-serif; letter-spacing: -0.01em; color: var(--fg);`，叠加 `pointer-events: none` 高清 Canvas `.pixel-overlay`（初始 `width="0" height="0"`）专供 `Pixel trail` 绘制像素块字形与飘散微粒。
  - 底部输入栏 `.composer`：高 `40px`、`border-radius: 999px`、`padding: 0 5px 0 12px`，左侧 `16×16` `+` 图标 + `Ask a follow-up` 输入框 + 右侧 `30×30` 圆形动作钮（流式中为高对比实心圆底 + `10×10` 圆角方块停止图标；空闲时为浅底向上箭头发送图标）。
  - **原创示例文案**：
    - `EN` 提问：`Describe the moment an old observatory dome opens before dawn.`
    - `EN` 回复：`Before the horizon warmed, the brass gears groaned awake and parted the iron shutter. Dust motes drifted through the first cobalt ribbon of twilight while the mirror caught a single fading comet, holding its pale arc until morning arrived.`
    - `中文` 提问：`描述一座山顶旧天文台在黎明前打开穹顶的瞬间。`
    - `中文` 回复：`天际尚未泛白，黄铜齿轮低鸣着缓缓推开铁穹。细尘在第一缕钴蓝晨光中浮游，主镜捕捉到一颗将熄彗星的尾迹，在黎明真正降临前静静留住了那道淡银弧光。`
- **下半区深色控制舱 `.control-deck`**：
  - `border-radius: 20px; padding: 13px 16px 15px; background: var(--deck-bg); border: 1px solid var(--deck-border); box-shadow: var(--deck-shadow); color: var(--deck-fg);`
  - **顶部 5 模式标签栏 `.mode-tabs`**：高 `34px`，`padding: 3px`，圆角 `10px`，5 等分网格 + 平滑横滑的胶囊激活指示块 `.mode-indicator`（`220ms cubic-bezier(0.22, 1, 0.36, 1)`），依次为 `Soft edge`、`Decode`、`Pixel trail`、`Blur in`、`Rise`。
  - **两列控制网格 `.deck-grid`**：`margin-top: 13px; display: grid; grid-template-columns: 186px 1fr; gap: 18px; min-height: 152px;`：
    - 左列：标题（`600 19px/1.2`）+ 简短说明（`12.2px/1.44`, `var(--deck-muted)`）+ 底部并排 `▶ Replay`（高 `30px` 圆角描边钮）与 `↻` 重置默认参数钮（`30×30`）。
      - `Soft edge` 说明：`A tinted spectral ramp leads the front edge so new words melt in softly.`
      - `Decode` 说明：`Trailing glyphs cycle through tinted stand-ins before locking cleanly.`
      - `Pixel trail` 说明：`Arriving characters condense from crisp pixel blocks and shed light sparks.`
      - `Blur in` 说明：`Each incoming unit sharpens quietly into focus right where it lands.`
      - `Rise` 说明：`Words lift smoothly into place with a whisper of vertical motion and blur.`
    - 右列：紧凑参数行（`grid-template-columns: 60px 1fr 56px; align-items: center; gap: 10px;`），宽轨自定义样式滑块（轨高 `20px` 圆角 `6px`、左侧已填区 `var(--track-fill)`、右侧 `var(--track-bg)`、白色竖条滑块 `6×24px` 圆角 `3px`）、右对齐等宽读数（`11.5px tabular-nums`）：
      - `Soft edge`：`Edge`（`4–36 chars`，默认 `18 chars`）、`Tint`（`0–100%`，默认 `85%`）、`Colours`（`0–360°`，默认 `140°`）
      - `Decode`：`Tail`（`2–16 chars`，默认 `7 chars`）、`Flicker`（`20–120 ms`，默认 `55 ms`）、`Strength`（`10–100%`，默认 `55%`）
      - `Pixel trail`：`Width`（`2–16 chars`，默认 `8 chars`）、`Pixel`（`1–6 px`，默认 `3 px`）、`Tone`（`10–100%`，默认 `45%`）、`Particles`（`0–6 each`，默认 `2 each`）
      - `Blur in`：`Duration`（`120–900 ms`，默认 `400 ms`）、`Blur`（`0.5–6.0 px`，默认 `1.5 px`）
      - `Rise`：`Duration`（`150–900 ms`，默认 `500 ms`）、`Distance`（`1–12 px`，默认 `2 px`）
      - 底部公共两行：`Unit` 三等分分段按钮（`Letter` / `Word` / `Phrase`，默认 `Letter`，切到 `Rise` 时可默认为 `Phrase`）与 `Speed` 滑块（`30–240 ch/s`，默认 `110 ch/s`）。

## 五种流式渲染算法
以 `requestAnimationFrame` 按 `Speed`（字符/秒）推进连续浮点前沿光标 `cursor`，按 `Unit` 粒度切分文本：
1. **Soft edge**：距前沿 `0 < dist < Edge` 的字符按 `p = dist / Edge` 计算 `opacity = smoothstep(0, 1, p)`，并以 `hue = (colours + 110 + (1 - p) * 70) % 360`（默认 `140°` 呈靛紫 → 兰花紫 → 粉紫罗兰渐隐）按 `(1 - p) * (Tint / 100)` 与正文色混色；`dist >= Edge` 落定为锐利正文色。
2. **Decode**：`0 < dist < Tail` 的末尾字符每 `Flicker` ms 切换确定性窄宽编码替身字符并按 `Strength` 附淡靛紫/粉紫彩雾色与前端渐淡透明，`dist >= Tail` 锁定真字。
3. **Pixel trail**：`0 < dist < Width` 的前沿字符隐藏 DOM 字色保占位，由对齐 `.pixel-overlay` Canvas 读取对应字框矩形，将离屏渲染的字形按 `Pixel` 块尺寸量化绘制为清晰像素方块（明暗随 `Tone` 与进度加深），同时按 `Particles` 生成向上飘散渐隐的 `2–3px` 微粒方点。
4. **Blur in**：单元抵达后在 `Duration` 内 `opacity: 0 → 1`、`filter: blur(Blur px) → blur(0)` 原地聚焦。
5. **Rise**：单元抵达后在 `Duration` 内 `translateY(Distance px) → 0`、`opacity: 0 → 1`、`filter: blur(1.2px) → 0` 上浮落位。

## 双主题精确配色
- **浅色主题**：
  - `--bg: #f3f3f4`；`--surface: #ffffff`；`--fg: #16161a`（`--fg-rgb: 22, 22, 26`）；`--muted: #5e616a`；`--border: rgba(20, 21, 24, 0.08)`；`--bubble-bg: #f0f0f3`；`--composer-bg: #f4f4f6`；`--stop-bg: #16161a`；`--stop-fg: #ffffff`。
  - 控制舱：`--deck-bg: #151619`；`--deck-border: rgba(255, 255, 255, 0.08)`；`--deck-fg: #f4f4f6`；`--deck-muted: #a1a4b0`；`--tab-well: #1d1e23`；`--tab-active: #2f3139`；`--track-bg: #23242b`；`--track-fill: #3d3f49`；`--thumb-bg: #ffffff`；`--focus: #4f46e5`。
- **深色主题（`prefers-color-scheme: dark`）**：
  - `--bg: #111113`；`--surface: #1b1c21`；`--fg: #f3f4f6`（`--fg-rgb: 243, 244, 246`）；`--muted: #9fa3af`；`--border: rgba(255, 255, 255, 0.09)`；`--bubble-bg: #262830`；`--composer-bg: #23252d`；`--stop-bg: #f3f4f6`；`--stop-fg: #151619`。
  - 控制舱：`--deck-bg: #16171c`；`--deck-fg: #f4f4f6`；`--deck-muted: #a4a8b4`；`--tab-well: #1e2027`；`--tab-active: #30333d`；`--track-bg: #25272f`；`--track-fill: #424552`；`--thumb-bg: #f4f4f6`；`--focus: #8f98ff`。

## 截图视口与 URL 参数
- 封面截图视口 `800×500`（16:10，输出 `1280×800`）、`query: "?mode=soft-edge&progress=0.58"`：定格在 `Soft edge` 模式英文回复约 `58%` 进度（`Before the horizon warmed... first cobalt ribbon o...`，末尾清晰拖出靛紫→粉紫渐隐彩雾前沿，输入栏右侧显示深色圆底白色方块停止钮，下方控制舱选中 `Soft edge` 并展示 `18 chars` / `85%` / `140°` / `Letter` / `110 ch/s`）。
- 另支持 `?mode=decode|pixel-trail|blur-in|rise`、`?progress=0..1`、`?lang=en|zh`、`?unit=letter|word|phrase` 驱动真实流式引擎定格展示。
