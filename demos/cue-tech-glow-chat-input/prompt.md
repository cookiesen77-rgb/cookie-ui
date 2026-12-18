# Prompt

> 技法参考 Cue 组件 Morphing Glow Chat Input（https://www.cuedesign.space/?c=cue183），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外无依赖），页面正中一个 AI 对话输入框。核心技法：**输入框左下角的彩色光晕，在发送时收成 0，同一条色带变成沿边框绕行的 2px 光束；处理结束光束淡出、光晕长回**。光晕尺寸用 `@property` 注册的自定义属性做过渡。

## 布局与数值

- 页面：`body` 底色 `#f3f3f2`，`display: grid; place-items: center; padding: 24px`，`font: 16px/normal`。字体用 Google Fonts `<link>` 加载 Inter 400 / 500（`display=swap`，唯一外部依赖），字体栈 `Inter, -apple-system, system-ui, sans-serif`。所有行高保持 `normal`，不设 `-webkit-font-smoothing`。
- 外层竖排：`flex-direction: column; align-items: center; gap: 24px; width: min(600px, 100%)`。上面是调色条，下面是输入框。
- **调色条**：`padding: 12px 20px; border-radius: 8px; gap: 12px`，底色 `#19191b`，1px `rgb(255 255 255 / .1)` 描边，白字 14px。`<label for>` 和 `<input type="color">` 是兄弟节点平铺：「Primary Glow Color:」「Secondary Glow Color:」，取色器 32×32、圆角 4px、无边框、无内边距，默认值 `#ec4899`、`#f97316`；改色实时写到 `:root` 的 `--glow-a` / `--glow-b`。
- **输入框卡片**（一个 `<form>`）：宽 100%（即 600px）、**高 150px**，`padding: 24px 24px 20px`，`border: 1px solid rgb(255 255 255 / .06)`，`border-radius: 6px`，`overflow: hidden`，竖排 `justify-content: space-between`。
  - 背景两层：`radial-gradient(var(--glow-w) var(--glow-h) at 0% 100%, var(--glow-a) 0%, var(--glow-b) 50%, transparent 80%)` 叠在纯色 `#19191b` 上；`--glow-w` 默认 500px、`--glow-h` 默认 100px。
  - `::before`：`inset: 0; z-index: 1`，4px 点阵 `radial-gradient(rgb(255 255 255 / .05) 1px, transparent 0) 0 0 / 4px 4px`，压在光晕上面。
  - `::after`（光束）：`inset: 0; padding: 2px; border-radius: 6px; opacity: 0`，背景 `conic-gradient(from var(--beam), transparent 60%, transparent 75%, var(--glow-a) 90%, var(--glow-b) 100%)`，用 mask 挖空内容区只剩 2px 环（`mask: linear-gradient(#fff 0 0) content-box exclude, linear-gradient(#fff 0 0)`，并写 `-webkit-mask-composite: xor` 兼容）。
- 输入：单行 `<input>`，透明无边框，`padding: 1px 2px`，白字 `500 14px/normal`，占位文字「Ask Studio to create a prototype」颜色 `rgb(255 255 255 / .5)`。配一个视觉隐藏的 `<label>`。
- 工具行：左右两组，组内 `gap: 8px`。左组 `align-items: center`；右组 `align-items: stretch`（麦克风钮被拉到和发送钮一样 32px 高）。
  - 左组：「+」图标钮、「Attach」、「Public」（图标和文字 `gap: 6px`）。「Public」是 `aria-pressed` 开关，按下后字变纯白。
  - 右组：麦克风图标钮、发送钮 40×32。
  - 工具钮**不写死高度**：`padding: 8px 12px`、`font: 500 13px/normal`，高度随内容（约 31.5px）；纯图标钮 `width: 34px; padding: 8px 10px; min-height: calc(1lh + 16px)`，和带字的钮同高。圆角 8px、底色 `#262628`、字色 `#d1d5db`，阴影 `0 2px 5px rgb(0 0 0 / .3), inset 0 1px 0 rgb(255 255 255 / .08)`；悬停（仅 `hover: hover`）底色 `#2c2c2e`；`transition: background-color .2s, transform .2s`；按下 `scale(.96)`。
  - 图标用 Google Material Icons（Apache-2.0）的实心款，14px、`fill: currentColor`：add、image、public、mic；发送钮用 arrow_forward 圆角款 16px。
  - 发送钮：底色 `linear-gradient(135deg, var(--glow-a), var(--glow-b))`，白色箭头，阴影 `0 2px 8px rgb(0 0 0 / .4), inset 0 1px 0 rgb(255 255 255 / .3)`。处理中箭头换成圆角方块「停止」图标（两图标叠放，`opacity` + `scale(.6)` 互换，0.2s）。空内容时发送钮**不变灰**，点了把焦点送回输入框。

## 状态与时序

- `@property --glow-w / --glow-h { syntax: "<length>"; inherits: true; initial-value: 0px }`，`@property --beam { syntax: "<angle>"; inherits: false; initial-value: 0deg }`。
- 卡片 `transition: --glow-w .6s cubic-bezier(.4,0,.2,1), --glow-h .6s cubic-bezier(.4,0,.2,1), border-color .6s`；`::after` `transition: opacity .6s cubic-bezier(.4,0,.2,1)`。
- 提交（Enter 或点发送，有内容时）→ `data-state="processing"`：`--glow-w/--glow-h` 变 0px、边框变透明、`::after` 透明度到 1 并跑 `@keyframes beam { to { --beam: 1turn } }`，`2s linear infinite`。输入框只读，发送钮 aria-label 换成「Stop」。
- 3.5s 后自动结束：清空输入、回到 idle（光晕 0.6s 长回、光束淡出），焦点回输入框。处理中再点发送（停止）或按 Esc 立即结束。输入法组字时的 Enter 不提交（`isComposing`）。
- 加一个 `role="status"` 的视觉隐藏播报：「Generating」「Done (demo)」「Stopped」。
- URL 带 `?state=processing` 时直接进入处理中（填好示例文字），供截图。

## 可访问性、主题、响应式

- 焦点：工具钮和发送钮 `:focus-visible` 2px 实线描边、偏移 2px，浅色主题 `#2563eb`、深色 `#8ab4ff`；输入框聚焦时整张卡片外加 `0 0 0 2px 页面底色, 0 0 0 4px 焦点色` 的环。
- 深色主题（`prefers-color-scheme: dark`）：卡片和调色条是固定深色件不变，只把页面底色换成 `#0e0e0f`、卡片描边换成 `rgb(255 255 255 / .1)`。
- 窄屏 `max-width: 480px`：`body` 改为 `place-items: start center; padding: 12px 10px`；调色条撑满宽度、内容左对齐（标签自然折成两行）；卡片 `width: calc(100% - 12px); height: 140px; padding: 16px`；工具钮 `padding: 6px 8px; font-size: 12px`，纯图标钮 `width: 30px; padding: 6px 8px; min-height: calc(1lh + 12px)`；发送钮保持 40×32。无横向滚动。
- `prefers-reduced-motion: reduce`：去掉所有过渡；处理中光晕直接消失（背景换成纯色），光束不转，停在 `--beam: 200deg` 的静态色带。

English summary: a dark 600×150 chat composer whose bottom-left radial glow (size driven by `@property` lengths, 500×100) collapses to 0 in 0.6s `cubic-bezier(.4,0,.2,1)` on submit while a 2px masked conic "beam" fades in and orbits the border every 2s; after 3.5s (or Stop / Esc) it reverses. Inter 400/500, content-height chips (padding 8/12, 13px/500), Material Icons.
