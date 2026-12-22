# Prompt

> 技法参考 Cue 组件 LanguageLine Live Translation Card（https://www.cuedesign.space/?c=cue394），本文按公开预览实测数值重写，代码全部自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外部图片）：一张实时双语同声翻译卡片。白色大圆角竖卡中央横贯一条发光的橘红波形中线（`#ff5a1f`）与 3 道沿翻译方向扩散的淡橘回声细波纹；上下半区分别为对方语种与 `English` 对话区，发声时源语字素从文本区脱离并向中线漂移，接近中线时染上橘红并渐次高斯模糊缩小，越过中线瞬间蜕变为目标语字母，再向对岸聚焦清晰、逐词去模糊（`blur(8px) → blur(0)`）拼合成译文；四周叠有双层径向边缘柔焦光晕。顶部居中提供 6 语种下拉切换器（`हिन्दी`、`日本語`、`中文`、`한국어`、`Русский`、`Español`），支持点击/键盘切回合、深浅双主题与 `prefers-reduced-motion: reduce` 降级。

## 字体与颜色（CSS 声明字体必须全部真加载）

- `<head>` 通过 Google Fonts `<link>`（含 `preconnect`、`display=swap`）加载全部 5 个家族：
  ```html
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Noto+Sans+Devanagari:wght@400&family=Noto+Sans+JP:wght@400&family=Noto+Sans+KR:wght@400&family=Noto+Sans+SC:wght@400&display=swap">
  ```
- 字体栈：`Inter, "Noto Sans Devanagari", "Noto Sans JP", "Noto Sans SC", "Noto Sans KR", system-ui, sans-serif`（并在下拉菜单各语种项上对应设置各语种字体栈，确保 6 语言选项文字在 DOM 中真实触发全部 5 个家族加载为 `loaded`）；`body` 开启 `-webkit-font-smoothing: antialiased;`。
- **浅色主题（默认）**：
  - 舞台背景 `#f4f4f2`；卡片底色 `#ffffff`；卡片与菜单描边 `1px solid #e7e7e4`；
  - 主文字 `#141414`；弱化标签 `#a3a3a0`；历史对白 `#aeaeaa`；
  - 橘红中线与活跃状态点 `#ff5a1f`；悬停底 `rgba(20, 20, 20, 0.05)`；
  - `:focus-visible`：`2px solid #ff5a1f; outline-offset: 2px;`。
- **深色主题（`@media (prefers-color-scheme: dark)` 与 `?theme=dark`）**：
  - 舞台 `#111113`；卡片 `#18181b`；描边 `#2a2a2e`；主文字 `#f3f3f1`；弱化 `#7c7c80`；历史对白 `#66666c`；橘红 `#ff6b35`；悬停底 `rgba(255, 255, 255, 0.08)`。

## 卡片尺寸、四层叠放与中线波纹（960×600、1440×900 与 390×844）

- **舞台容器**：`min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: clamp(16px, 5vh, 48px) 26px; background: var(--stage-bg);`（零横向溢出）。
- **主卡片**（`role="region" aria-label="Live translation card"`）：
  - `position: relative; width: min(460px, 100%); height: 540px; border-radius: 28px; background: var(--card-bg); overflow: hidden;`（桌面 `460×540px`，手机 390 宽屏 `338×540px`；`@media (max-height: 580px)` 下 `height: min(540px, calc(100dvh - 32px))`）。
- **四层叠放结构**：
  1. **中线发光波纹 SVG（`position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;`）**：
     - 水平渐隐 `<linearGradient id="lt-fade" x1="0" x2="1">`：`#ff5a1f` 从 `0%` 透明 → `20%` `0.95` → `80%` `0.95` → `100%` 透明；
     - 高斯光晕 `<filter id="lt-halo" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>`；
     - **主波纹**沿 `y = 270px`（卡片 `50%` 处）：底层宽光晕路径（`stroke="url(#lt-fade)" stroke-width="7" filter="url(#lt-halo)" opacity="0.45"`）+ 顶层核心细线（`stroke="url(#lt-fade)" stroke-width="1.8" opacity="0.95"`），由多频正弦波平滑弯曲（穿越态中段在 `x = 35%..65%` 处形成明显的柔美下凹弧度，波谷下沉约 `14–16px` 至 `y ≈ 284–286px`）；
     - **3 道扩散回声细波纹**：`stroke="url(#lt-fade)" stroke-width="1"`，沿翻译方向分布在主线下方约 `+26px`、`+68px`、`+110px` 处，透明度随距离由 `0.42` 渐淡至 `0.15`。
  2. **漂浮穿越字形层（`position: absolute; inset: 0; pointer-events: none; z-index: 2;`）**：
     - 14–16 枚 `<span class="lt-fly">`（`position: absolute; font-size: 18px; font-weight: 400;`）沿上下双半区向中线聚集穿越：
       - 上半区（`y ≈ 152..258px`）：源语天城文字素（如 `मा`、`फ़`、`की`、`जि`、`क्या`、`त`、`ए`），远离中线处深色清晰，越靠近中线越转为 `#ff5a1f`、缩小（`scale 0.85 → 0.68`）并渐次模糊（`blur(0px) → blur(2.6px)`）；
       - 下半区（**严格约束安全区间 `y ≈ 278..354px`，绝不压字**）：穿越中线后蜕变的英文目标字母（如 `a`、`t`、`r`、`v`、`l`、`f`、`k`、`m`），刚离中线呈橘红微糊（`#ff5a1f`, `blur(2.2px)`），向下逐渐恢复清晰与深墨色 `#141414`，并在接近 `y = 354px` 前淡出（最底一枚字母中心不低于 `y = 354px`，确保与下方 `y ≥ 368px` 起排的英文正文之间留出清晰净空，**严禁任何漂浮字母与英文正文文字重叠**）。
  3. **双层径向边缘柔焦光晕（置于波纹与粒子之上、对话文字与顶部菜单之下，避免虚化底部 `English`）**：
     - `.lt-e1`：`position: absolute; inset: 0; border-radius: 28px; pointer-events: none; z-index: 3; backdrop-filter: blur(3px); mask-image: radial-gradient(closest-side, transparent 88%, #000 100%);`
     - `.lt-e2`：`position: absolute; inset: 0; border-radius: 28px; pointer-events: none; z-index: 3; backdrop-filter: blur(10px); mask-image: radial-gradient(closest-side, transparent 94%, #000 104%);`
     - 外框描边 `.lt-border`：`position: absolute; inset: 0; border-radius: 28px; border: 1px solid var(--border); pointer-events: none; z-index: 6;`。
  4. **上下双语对话区与语言控制（`z-index: 4–8`）**：
     - 上半区（`top: 0; height: 50%; padding: 0 44px;`）与下半区（`top: 50%; height: 50%; padding: 0 44px;`）均为居中 flex 列布局；
     - 对话正文：`font-size: 22px; font-weight: 400; line-height: 29.04px; letter-spacing: -0.3px; text-align: center;`，逐词 `<span class="lt-w">` 过渡 `opacity 0.45s, filter 0.7s`（显现时由 `blur(8px)` 清晰至 `blur(0)`）；
     - **顶部语言选择器**（`position: absolute; top: 16px; left: 50%; transform: translateX(-50%); z-index: 8;`）：触发钮 `padding: 6px 10px; gap: 7px; border-radius: 10px; font-size: 13px; line-height: 15.6px; color: var(--muted);`（含左侧 `5×5px` 橘红点、当前语种名 `हिन्दी`、右侧 `9×6` 细线 V 箭头 SVG，展开旋转 `180deg`）；下拉菜单 `width: 132px; margin-top: 6px; padding: 5px; border-radius: 14px; border: 1px solid var(--border); background: var(--card-bg);`，列出 6 语种（`हिन्दी`、`日本語`、`中文`、`한국어`、`Русский`、`Español`），每项 `padding: 8px 10px; font-size: 13px;`，选中项右侧配 `5×5px` `#ff5a1f` 圆点；
     - **底部语言标识**（`position: absolute; left: 0; right: 0; bottom: 24px; display: flex; align-items: center; justify-content: center; gap: 7px; font-size: 13px; letter-spacing: 0.1px; z-index: 5;`）：左侧 `5×5px` `#ff5a1f` 圆点 + `English`（激活态深色 `#141414`、圆点 `opacity: 1`；静默态 `#a3a3a0`、圆点 `opacity: 0`）。

## 原创 6 语种对话与交互规范

- **原创对话（默认 `hi` = `हिन्दी`）**：
  - 回合 A：EN `"Excuse me, does the coastal train leave from track four?"` ↔ HI `"माफ़ कीजिए, क्या तटीय ट्रेन प्लेटफ़ॉर्म चार से जाती है?"`（其余 5 语种依次配对应地道译句：`日本語` `"すみません、海沿いの電車は四番線から出ますか？"`、`中文` `"请问开往海滨的列车是在四号站台发车吗？"`、`한국어` `"실례지만 해안 열차가 4번 승강장에서 출발하나요?"`、`Русский` `"Извините, прибрежный поезд идёт с четвёртого пути?"`、`Español` `"Disculpe, ¿el tren costero sale del andén cuatro?"`）；
  - 回合 B（反向回答）：EN `"Yes, the express leaves in ten minutes, turn left ahead."` ↔ 6 语种对应答复。
- **循环与交互**：每回合约 `6.5s` 自动交替上下双向翻译；点击顶部语言钮可随时切换 6 语种并重演穿越动画，支持 `ArrowUp`/`ArrowDown`/`Esc` 键盘操作；点击卡片空白区或按 `Space`/`ArrowRight` 立即切下一回合，`P` 暂停/继续；`prefers-reduced-motion: reduce` 停止粒子漂浮并清晰呈现双语对照。
- **URL 定格参数与截图**：支持 `?lang=hi|ja|zh|ko|ru|es`、`?phase=crossing|settled|dropdown`、`?theme=light|dark`、`?static=1`。
  - **`?lang=hi&phase=crossing&static=1`（封面定格态）**：顶部显示淡灰 `हिन्दी v`（无顶部红点），上半区空白处（`y ≈ 152..258px`）悬浮 ~8 枚由清晰深色渐变为橘红模糊的天城文字素朝发光橘红中线（中段柔美下凹约 `14–16px`）汇入，中线下方分布 3 道逐级渐淡的橘红回声细波纹与 ~7–8 枚严格位于 `y ≈ 278..354px`、由橘红模糊渐复清晰的英文字母（绝不向下越界压住正文），下半区偏下（约 `y = 368..428px`）居中显示柔和灰色的两行英文 `"Excuse me, does the coastal train / leave from track four?"`，底部清晰显示 `• English`（橘红圆点 + `#141414` 深字）。
  - `preview.png` 使用 `960×600` 视口（DPR `1.3333` → `1280×800`）+ `?lang=hi&phase=crossing&static=1`。

English summary: a single-file HTML (`lang="en"`, Google Fonts loading all 5 declared families: `Inter:wght@400;500`, `Noto Sans Devanagari`, `Noto Sans JP`, `Noto Sans KR`, `Noto Sans SC`; zero other external deps) live bilingual translation card (`460×540px`, `border-radius: 28px`, `1px solid #e7e7e4`, centered on `#f4f4f2`; dark `#18181b` on `#111113`). A horizontal luminous orange SVG wave seam (`#ff5a1f`, `y=50%`, noticeable `~14–16px` central dip during crossing, soft `stdDeviation="6"` halo + `1.8px` core fading to transparent at edges) plus 3 trailing echo ripples divide the top (`हिन्दी` 6-language dropdown selector at `top: 16px`, `13px`) and bottom (`• English` indicator at `bottom: 24px`, `13px`) halves (`22px/29.04px`, `ls: -0.3px`). During translation, 14–16 glyphs detach from the source phrase, drift toward the seam turning `#ff5a1f`, scaling down, and blurring (`0→2.6px`), morph into target-script letters across the seam, and sharpen back into dark ink strictly within `y = 278..354px` (fading before `y = 360px` so NO floating glyph overlaps the lower English text starting at `y ≥ 368px`). Two radial edge blur masks (`blur(3px)` `88–100%`, `blur(10px)` `94–104%`) sit above the seam/particles and beneath the crisp labels/text. Capture at `960×600` with `?lang=hi&phase=crossing&static=1` showing Devanagari glyphs crossing the orange seam into English letters cleanly above muted `"Excuse me, does the coastal train leave from track four?"` and active `• English`.
