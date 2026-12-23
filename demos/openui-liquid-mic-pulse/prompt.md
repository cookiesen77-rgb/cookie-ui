# 按住语音液态模糊脉动交互（Liquid Blur Voice Note Assistant）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标、零 emoji），参考 `21ar/open-ui` 条目 `Tap and Hold Mic Liquid Blur Pulse`（`https://github.com/21ar/open-ui/blob/main/guides/shots/2050/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名。

**安全红线（绝对遵守）**：本 demo 为 100% 纯前端模拟语音交互，**严禁调用** `navigator.mediaDevices`、`getUserMedia`、`SpeechRecognition`、`webkitSpeechRecognition`、`AudioContext` 等任何真实麦克风或音频采集 API。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 含 `.sr-only` 四档字重预热节点与脚本启动 `document.fonts.load(...)`。

## 2. 颜色令牌（浅 / 深双主题）

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 与 `?static=1`。类名前缀 `.lmp-`。

**浅色 (`light`)**：
- `--bg: #ECEAE5`、`--surface: #F7F6F3`、`--card: #FFFFFF`、`--card-hover: #FBFBF9`
- `--border: rgba(24, 24, 27, 0.08)`、`--fg: #18181B`、`--fg-muted: #52525B`、`--fg-subtle: #71717A`
- `--mic-bg: #18181B`、`--mic-fg: #FFFFFF`、`--mic-glow: rgba(24, 24, 27, 0.16)`、`--mic-ring: rgba(24, 24, 27, 0.11)`
- `--veil-zero: rgba(247, 246, 243, 0)`、`--veil-top: rgba(244, 243, 240, 0.42)`、`--veil-bot: rgba(245, 244, 241, 0.96)`
- `--halo-core: rgba(180, 168, 148, 0.34)`、`--accent-soft: #EFECE6`、`--accent-fg: #3F3F46`
- `--focus-ring: rgba(24, 24, 27, 0.35)`
- `--shadow: 0 2px 6px rgba(24, 24, 27, 0.05), 0 18px 40px -12px rgba(24, 24, 27, 0.12)`
- `--shadow-card: 0 1px 3px rgba(24, 24, 27, 0.05), 0 6px 16px -6px rgba(24, 24, 27, 0.08)`

**深色 (`dark`)**：
- `--bg: #0E0F12`、`--surface: #16181E`、`--card: #20232B`、`--card-hover: #262A34`
- `--border: rgba(244, 244, 245, 0.09)`、`--fg: #F4F4F5`、`--fg-muted: #A1A1AA`、`--fg-subtle: #71717A`
- `--mic-bg: #F4F4F5`、`--mic-fg: #111216`、`--mic-glow: rgba(244, 244, 245, 0.20)`、`--mic-ring: rgba(244, 244, 245, 0.14)`
- `--veil-zero: rgba(22, 24, 30, 0)`、`--veil-top: rgba(22, 24, 30, 0.45)`、`--veil-bot: rgba(22, 24, 30, 0.96)`
- `--halo-core: rgba(148, 163, 184, 0.26)`、`--accent-soft: #282C36`、`--accent-fg: #E4E4E7`
- `--focus-ring: rgba(244, 244, 245, 0.42)`
- `--shadow: 0 2px 8px rgba(0, 0, 0, 0.42), 0 22px 44px -14px rgba(0, 0, 0, 0.60)`
- `--shadow-card: 0 1px 3px rgba(0, 0, 0, 0.30), 0 8px 18px -6px rgba(0, 0, 0, 0.45)`

## 3. 页面布局与精确几何

- **隐藏内联 SVG 液态折射滤镜**：`<filter id="lmp-liquid" x="-10%" y="-10%" width="120%" height="120%">` 内含 `<feTurbulence type="fractalNoise" baseFrequency="0.012 0.022" numOctaves="2" seed="7" result="noise"/>` 与 `<feDisplacementMap in="SourceGraphic" in2="noise" scale="13" xChannelSelector="R" yChannelSelector="G"/>`。
- **居中舞台 `.lmp-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **主容器 `.lmp-shell`**（`width: 100%; max-width: 396px; height: 448px; border-radius: 26px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); position: relative; overflow: hidden; display: flex; flex-direction: column; user-select: none;`）：
  1. **背景建筑声学阅读层 `.lmp-content`**（`padding: 18px 18px 94px; gap: 12px;`）：
     - 顶部两段原创建筑声学笔记（配 `24×24` 圆角浅底内联 SVG 声波/扩散柱图标）：
       - `Reverberation time` — `How long sound lingers in a room before decaying by sixty decibels.`
       - `Acoustic diffusion` — `Scattering reflected waves evenly so corners never trap harsh flutter echo.`
     - 中部居中标题 `Explore next`（`12.5px; font-weight: 700;`）+ 3 张白色圆角建议提问卡 `.lmp-prompt-card`（`border-radius: 14px; padding: 8px 10px 8px 12px;`，右含 `28×28` 几何 SVG 缩略图与 `12px` 右箭头）：
       1. `How does timber paneling soften echo?`
       2. `Why do concert halls use curved ceilings?`
       3. `What separates absorption from diffusion?`
     - `data-state="listening"` 时应用 `filter: url(#lmp-liquid) blur(5px); transform: scale(0.982);`。
  2. **液态雾幕与中心光晕**：
     - `.lmp-veil`：`linear-gradient(180deg, var(--veil-zero) 8%, var(--veil-top) 42%, var(--veil-bot) 76%)`，监听态全显。
     - `.lmp-halo`：底部居中 `260×190` 径向暖灰光晕（`bottom: -36px`），监听态浮现并随正弦呼吸。
  3. **模拟语音转写浮层 `.lmp-transcript-area`**（`position: absolute; left: 22px; right: 22px; bottom: 94px; z-index: 5; align-items: center; text-align: center; gap: 8px;`）：
     - 顶部胶囊 `.lmp-listen-pill`（`height: 23px; padding: 0 10px; border-radius: 9999px; background: var(--card); border: 1px solid var(--border);`，内含 `13px` 三条声波竖线 SVG + `Listening`）。
     - 中央转写语句 `.lmp-transcript`（`max-width: 310px; font-size: 16px; font-weight: 600; line-height: 1.35; letter-spacing: -0.015em; color: var(--fg);`，默认 `How does timber paneling soften echo?`）。
     - 下方提示 `.lmp-release-note`：`Release to ask`（`11px; font-weight: 500; color: var(--fg-subtle);`）。
  4. **结构化结果层 `.lmp-result`**（`data-state="result"` 滑入）：顶栏返回圆钮 + 问题标题、白色三点结论卡、`"AT A GLANCE"` 三列原创几何 SVG 事实卡（如 `Slatted Wood` / `Air Cavity` / `Warm Decay`）。
  5. **底部操作栏 `.lmp-dock`**（`height: 76px; padding: 0 22px 18px; gap: 14px;`）：
     - `idle` 态上方浮提示气泡 `"Press and hold to ask"`；左右两枚 `36×36` 辅助圆钮（`+` 返回与切换预设，监听/检索态缩隐）。
     - 中央主麦克风胶囊 `.lmp-mic-btn`（`idle`: `68×38` 暗黑胶囊内含 `16px` 麦克风 SVG；`listening`: 柔扩至 `76×42` 并显露双层同心脉动环 `.lmp-ring--inner` `94×54` 与 `.lmp-ring--outer` `116×68`；`searching`: 平滑变形为 `196×40` 白底双边状态药丸显示 `Thinking...` → `Searching notes...`）。

## 4. 四态交互、静止与性能约束

- 完整状态机：`idle` → 按住麦克风（或按住 `Space`/`Enter`）进入 `listening`（背景液态折射模糊脉动 + 模拟逐词转写）→ 松手变形为 `searching` 状态药丸 → 约 `1020ms` 切入 `result` 结构化答案卡；点击建议卡片直接走 `searching -> result`。
- 在默认 `idle` 态、`?static=1`（包括封面 `?state=listening&static=1`）及 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF` 与 `0` 定时器。

## 5. URL 参数与封面验证

- `?state=idle|listening|searching|result`（默认 `idle`）、`?prompt=<0..2>`（默认 `0`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?state=listening&static=1`，浅色模式。
