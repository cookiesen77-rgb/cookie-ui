# Prompt

> 技法参考 Cue 组件 AI Thinking Trail（https://www.cuedesign.space/?c=cue279），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外无依赖）：AI 回答前的**思考轨迹**。先按时间线流式展开「搜索 → 逐个读来源 → 三步推理」，标题文字扫光并计秒；推理结束后标题换成「Worked for 15s」，整条轨迹用 grid 行高收起，答案逐字流出，引用胶囊在句末弹出，最后淡入「Ask again」重播按钮。界面文案用英文，问题、站点、推理和答案内容自拟（虚构站点名）。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400（`display=swap`，唯一外部依赖），面板字体栈 `Inter, system-ui, -apple-system, sans-serif`，面板 `-webkit-font-smoothing: antialiased`。页面底 `#f3f3f2`（深色主题 `#0e0e0f`，面板保持白色）；面板 `#fff`；主文字 `#1a1a1a`；正文 `#2b2b2b`；弱文字 `#6f6f6f`；更弱 `#8a8a8a`；问题气泡 `#f2f2f2`；胶囊底 `#f1f1f1`；竖线 `#e8e8e8`；扫光蓝 `#3b5bdb` / `#7aa2ff`。

## 结构与数值（桌面 1440）

- 页面居中，`padding: 24px`。面板宽 `min(760px, 100%)`、`min-height: 520px`、`padding: 28px 36px 40px`、直角无描边、`position: relative`，基准字号 15px。
- 问题：右对齐气泡，`max-width: 92%`，`padding: 10px 16px`，圆角 18px，14.5px / 行高 21.025px。
- **标题行**（`<button>`，`display: inline-flex; gap: 10px; margin-top: 30px`，14.5px 弱色）：18×18 的点阵球（48×48 canvas 绝对定位 `inset: -15px`，约 84 个斐波那契球面点绕 Y 轴转、前大后小前深后浅，蓝色 `rgb(59 91 219)`，结束后定住）+ 扫光文字 + 计时（12.5px 更弱色、`tabular-nums`、`margin-left: -2px`，满 1 秒才出现，格式 `5s`）+ 16×16 的折叠箭头（12px chevron，展开时 `rotate(180deg)`，`transition: transform .3s cubic-bezier(.2,.8,.2,1)`）。
- **扫光**：`color: transparent`，`background: linear-gradient(90deg, #6f6f6f 0%, #6f6f6f 35%, #3b5bdb 45%, #7aa2ff 50%, #3b5bdb 55%, #6f6f6f 65%, #6f6f6f 100%) 100% 0 / 280% 100%`，`background-clip: text`，`background-position` 从 100% 到 0，`1.8s linear infinite`。当前正在做的步骤标签也用它。
- **折叠区**：`display: grid; grid-template-rows: 1fr`，收起时 `0fr` + `opacity: 0`，`transition: grid-template-rows .55s cubic-bezier(.4,0,.2,1), opacity .4s`；内层 `min-height: 0; overflow: hidden`，收起后设 `inert`。轨迹 `padding: 14px 0 4px`。
- **步骤**：`display: grid; grid-template-columns: 22px 1fr; column-gap: 12px; padding-bottom: 16px`；入场 `@keyframes { from { opacity: 0; transform: translateY(-3px) } }` `.35s ease both`。图标格 22×22 居中，15px 线性图标（Lucide globe / lightbulb，更弱色）；非最后一步在左侧 `left: 10.5px; top: 24px; bottom: 2px` 画 1px 竖线。标签 `justify-self: start`、`min-height: 22px`、14px 弱色、`gap: 6px`。正文 `margin-top: 4px`，14.5px / 23.2px，`#2b2b2b`。
- **来源步骤**：标签是按钮，后跟 14px 盒里的 12px chevron，可折叠下面的胶囊行。搜索中图标是 14px 八辐条指示器（透明度 0.25→1 递增，`rotate` 1s `steps(8)` 无限）；完成换成地球图标。胶囊行 `margin-top: 8px; gap: 8px; flex-wrap: wrap`；胶囊高 28px、圆角 14px、`padding: 0 11px 0 8px`、`gap: 7px`、13px 正文色，左侧 14px 圆角 3px 的站点小图标（自绘：色块 + 字母），入场 `from { opacity: 0; transform: scale(.9) }` `.35s cubic-bezier(.2,.8,.2,1) both`。
- **答案**：`margin-top: 18px`，15.5px / 26.35px，段落 `margin: 0 0 16px`。流式时末尾跟 7×17 的块状光标（主文字色，`margin-left: 2px`，`1s steps(2)` 闪烁）。引用胶囊 `display: inline-flex; vertical-align: top; height: 22px; margin-left: 6px; padding: 0 8px 0 6px; gap: 5px`，圆角 11px，12px / 20.4px 弱色，12px 圆角 2px 的站点小图标，入场同上但 `.3s ease`。
- **Ask again**：绝对定位 `right: 20px; bottom: 14px`，12.5px 更弱色、`gap: 7px`、13px 逆时针箭头图标，`opacity` 0→1 `.4s`，悬停变主文字色 `.2s`。

## 时间线（毫秒，从开始算）

- 0：标题「Thinking」扫光，轨迹空（折叠区只有 18px 内边距）。
- 940：出现来源步骤「Searching for “…查询词…”」，标题「Searching the web」。
- 2440 / 3440 / 4440：依次读第 1 / 2 / 3 个来源：标题「Reading N of 3 sources」，步骤标签「Reading 站点名」，同时弹出对应胶囊。
- 5440：标签换成「Searched 3 websites」、图标换地球，标题回到「Thinking」。
- 5940 起三条推理：每条出现后 350ms 开始逐字流出，每字 19.3ms；流完 740ms 后出现下一条。
- 最后一条流完 740ms 后：标题换成「Worked for 15s」（取整秒数），箭头转回朝下，折叠区收起；答案立刻开始流，每字 13.75ms，段落首尾相接，引用胶囊在对应位置整块弹出。
- 答案流完 400ms 后淡入「Ask again」，点它从头重播并把焦点放回标题。
- 时间线写成「经过时间 → 画面」的纯函数；URL 带 `?at=毫秒`（或 `end`）时直接定格到该时刻、停掉所有动画，供截图。

## 可访问性、响应式、减少动态

- 标题按钮 `aria-expanded` 控制折叠区，用户点过就不再自动收起；来源按钮同样带 `aria-expanded`。所有按钮 `:focus-visible` 2px `#3b5bdb` 描边、偏移 2px。一个视觉隐藏的 `role="status"` 播报「Searching the web」「Reading N of 3 sources」「Answer ready」。
- `max-width: 480px`：页面 `place-items: start center; padding: 12px 10px`，面板撑满（高度随内容），答案字号 15px / 行高 25.5px。
- `prefers-reduced-motion: reduce`：时间线照常推进，但每段文字整段出现，不扫光、不转圈、不闪光标、没有入场动画和折叠过渡。

English summary: a 760×520 white answer panel; a 14.5px header with a canvas dot-sphere, a 1.8s gradient-clip shimmer and a seconds counter streams a search step (spinner → globe, 28px source chips popping in every 1s) and three reasoning steps (19.3ms/char, 740ms gaps); then the header reads "Worked for 15s", the trail collapses via `grid-template-rows` (0.55s `cubic-bezier(.4,0,.2,1)`) and the answer streams at 13.75ms/char with top-aligned 22px citation pills, ending with a faded-in "Ask again".
