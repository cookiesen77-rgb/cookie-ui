# Prompt

> 技法借鉴：Cue Kit · Stacked Deck Scroll Reveal（堆叠卡组滚动揭示）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800（0.5 缩放输出 640×400）下以 `?p=0.45` 截 `oneshot.png` 与 `preview.png` 对比。

构建一个**除 Google Fonts 外零依赖的单文件 HTML**（原生 HTML / CSS / Vanilla JS，无需外部 GSAP/Lenis 或外链图片；卡片配图是同目录下自己生成的 5 张原创拼贴）的吸顶滚动堆叠卡组页面：首尾两段纯白引导区包裹一段固定 `5 × 100vh` 滚动行程的暗黑舞台，5 张彩底双栏编辑风卡片先从视口下方错峰升起堆叠，再逐张向左上角旋转飞出、后方卡片同步前移补位。

## 1. 字体、三段结构与色彩

- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `DM Sans:wght@400;500` 与 `Instrument Serif:ital@0;1`；正文栈 `--font-sans: "DM Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif`，标题/序号栈 `--font-editorial: "Instrument Serif", Georgia, "Times New Roman", Times, serif`。

- 浅色引导区 `.ss-plain`（前后各一段 `min-height: 100vh`）：背景 `#ffffff`（暗色模式 `#161616`），居中显示大写字距 `0.18em`、字号 `0.85rem`、`#5c5c5c` 的提示文字（首段 `Scroll down ↓`，末段 `↑ End · Scroll up to replay`），箭头作 `1.8s ease-in-out infinite` 往复 `±6px` 微动。
- 中段滚动跑道 `.ss-runway`：`position: relative; height: 600vh; background: #121212`（总高 `600vh` 使内部 `100vh` 吸顶舞台正好拥有 `5 × 100vh` 的滚动行程）。
- 吸顶舞台 `.ss-stack`：`position: sticky; top: 0; height: 100vh; background: #121212; color: #ffffff; overflow: hidden; display: flex; flex-direction: column; align-items: center; padding: clamp(1.75rem, 4vh, 2.75rem) 1.25rem clamp(2rem, 5vh, 3.5rem)`。
- 顶部标题 `.ss-stack__header`：`margin: 2rem 0 clamp(1.5rem, 5vh, 3.5rem)`，衬线体 `clamp(1.75rem, 3.5vw, 2.5rem)`（`font-weight: 400`），文案 `Selected practice`。
- 卡组容器 `.ss-stack__stage`：`width: min(1100px, 100%); margin: auto 0`；`.ss-stack__deck`：`position: relative; width: 100%; height: min(62vh, 540px)`。

## 2. 卡片几何、配色与内容

- 共 5 张 `.ss-card`（`position: absolute; inset: 0`），按索引固定 `z-index = 5 - i`，`transform-origin: 50% 0%`，`border-radius: 2px`，`box-shadow: 0 18px 50px rgba(0,0,0,0.28)`。
- 桌面双栏：`grid-template-columns: 1fr 1fr; gap: clamp(1rem, 3vw, 2.5rem); padding: clamp(1.25rem, 3vw, 2.25rem)`。
- 5 张卡片底色严格为：`#d6ef4a`（青柠）、`#f4f4f2`（象牙白）、`#6db5a8`（松石绿）、`#e8d5c4`（暖沙）、`#c8b8e8`（淡紫），正文字色均为 `#141414`。
- 左栏（纵向 flex）：顶部行含 `"Instrument Serif"` 衬线标题 `clamp(2rem, 4.5vw, 3.4rem) / 400 / line-height: 1 / letter-spacing: -0.02em` 与右上角序号 `01–05`（`clamp(1.5rem, 3vw, 2.25rem) / line-height: 1 / opacity: 0.35 / tabular-nums`）；其下短导语 `lede`（`clamp(0.85rem, 1.4vw, 1rem) / line-height: 1.45 / max-width: 28ch / margin-bottom: auto / opacity: 0.75`）；底部正文 `body`（`clamp(0.8rem, 1.2vw, 0.92rem) / line-height: 1.55 / max-width: 36ch / margin: 1.5rem 0 1.25rem / opacity: 0.85`）与深黑按钮 `.ss-card__cta`（`background: #111; color: #fff; font-size: 0.85rem; padding: 0.55rem 0.55rem 0.55rem 1rem; gap: 0.75rem`），内嵌 `1.75rem × 1.75rem` 青柠色 `#d6ef4a` 箭头方块（`→`）。
- 右栏媒体框 `.ss-card__frame`：`width: 100%; height: 100%; overflow: hidden; background: #1a1a1a`，内嵌一张 `<img>`（`object-fit: cover`，写 `alt`），施加缓慢呼吸缩放 `12s ease-in-out infinite alternate`（`scale(1) → scale(1.08)`）。
- 5 张配图是一个系列：模拟手工纸拼贴——米白卡纸底，剪自旧百科全书的黑白铜版画 + 网点印刷的杂志碎片，看得见剪刀边、纸影和胶水渍，全组只用信号橙和酸性青柠两个专色；每张用尺度错位讲一个荒诞项目（花椰菜头的维多利亚女士站在齐膝高的灯塔旁、地板上涨潮的美术馆、火焰朝下的蜡烛、长着暴躁老头脸的雨云、像橱柜一样打开的地球仪）。
- 5 张案例文案是同一家虚构工作室的荒诞项目，一本正经地写，每张带具体数字细节：Brassica「Identity for a lighthouse that only works by day.」、Undertow「Wayfinding for a museum that floods every Tuesday.」、Paraffin「Packaging for candles that burn backwards.」、Tantrum「Art direction for a weather bureau with feelings.」、Hollow Atlas「An atlas of countries that exist only on Thursdays.」。

## 3. 滚动时间线数学公式（核心）

- 常量：`PEEK = 42`（层间纵向露边 42px）、`SCALE_STEP = 0.045`（每后一层缩小 4.5%），`stackPose(k) = { y: k * 42, scale: 1 - k * 0.045 }`。
- 滚动进度 `progress = clamp01(-runway.getBoundingClientRect().top / (runway.offsetHeight - innerHeight))`，通过 `requestAnimationFrame` 做轻阻尼平滑插值（因子 `0.18`）后映射到总时长 `TOTAL_DUR = (1.35 + 4 * 0.06 + 0.35) + 4 + 0.4 = 6.34`：
  - **阶段 1（入场堆叠）**：每张卡初始位于 `y = innerHeight * 0.72 + i * 42`、`scale = stackPose(i).scale * 0.9`，按 `i * 0.06` 错峰、时长 `1.35`、三次方缓出 `power3Out(t) = 1 - (1 - t)^3` 升至 `stackPose(i)`，随后停顿 `0.35`。
  - **阶段 2（逐张飞出与后排递进）**：自 `FLY_AT = 1.94` 起，前 4 张卡依次在 1 个时间单位内以线性进度向左上飞出：`y: 0 → -1.15 * innerHeight`、`rotate: 0 → -25deg`、`scale: 1 → 0.94`；同时后方卡片同步线性前移一个堆叠槽位（`slot` 减 1），结尾停顿 `0.4`。

## 4. 响应式、无障碍与预览参数

- `≤ 768px`：卡片切单列 `grid-template-columns: 1fr; grid-template-rows: minmax(220px, 55%) 1fr`，图片移至上方（`order: -1`），`.ss-stack__deck` 高度调整为 `min(72vh, 620px)`。
- 键盘焦点：所有 `.ss-card__cta` 具备清晰的 `:focus-visible` 焦点环。
- `prefers-reduced-motion: reduce`：关闭箭头与 Ken Burns 动画，解除跑道吸顶，5 张卡以静态纵向卡片流自然排布。
- 支持 URL 参数 `?p=0.45`：页面载入时直接滚动并渲染到指定进度（`0–1`），便于截图验证飞出与堆叠中间态。
