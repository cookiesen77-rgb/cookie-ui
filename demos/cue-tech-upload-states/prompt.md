# Prompt

> 技法参考 Cue 组件 Stateful Dark Upload Card（https://www.cuedesign.space/?c=cue206），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外无依赖）：一张深色上传卡，一张卡走完上传的全部状态——就绪（虚线拖放区）→ 检查 → 上传（24 格分段条逐格点亮）→ 暂停 → 失败（可重试）→ 收尾 → 完成；右上角状态角标用圆点颜色和呼吸区分进行中与终态。文案用英文自拟。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400 / 500 / 600 和 JetBrains Mono 400 / 500（`display=swap`，唯一外部依赖）。正文字体栈 `Inter, system-ui, sans-serif`，等宽 `"JetBrains Mono", monospace`；`body` 设 `-webkit-font-smoothing: antialiased`。

页面 `#f3f3f2`（深色主题只把页面换成 `#0e0e0f`）；卡片 `#18181a`、边 `#2b2b2f`；内面板 `#222225`、边 `#2e2e33`；主文字 `#f2f2f4`；次要字 `#9a9aa3`；角标默认圆点 `#5f5f68`；拖放区虚线 `#3c3c43`、悬停 `#55555e`；图标底 `#2c2c31`、图标线 `#c9c9cf`；主蓝 `#3d7cf0`、亮蓝 `#6fa0ff`、主按钮悬停 `#4f8bf7`；暂停琥珀 `#e6b34a`；失败红 `#ff5d5d`；分段未亮 `#e6e6ea`；检查扫描 `#3a3a40`↔`#55555e`；暂停时已亮 `#4d6aa8`、未亮 `#bcbcc2`；按钮底 `#1c1c1f`、边 `#3a3a40`，悬停底 `#26262a`、边 `#4a4a52`。

## 结构与数值（桌面 1440，卡片在视口里上下左右居中，页面 `padding: 24px`）

- 卡片：`width: min(480px, 100%)`、`padding: 14px`、圆角 16px、1px 边，`box-shadow: 0 30px 60px -30px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.2)`；`box-sizing: border-box`。
- 头部：flex、`gap: 12px`、`padding: 4px 6px 14px`，Inter 19px / 500、字距 -0.01em。左边 22px 上传线性图标（描边 1.8），标题，右边角标（`margin-left: auto`）：JetBrains Mono 11px / 500、行高 1、字距 0.06em、大写、次要字色，前面一个 6px 圆点（`gap: 7px`，`transition: background-color .3s`）。
  - 圆点：就绪 / 检查 / 取消 灰；上传中 / 收尾 主蓝 + 呼吸（`1.2s ease infinite`，50% 时 `opacity .35`）；暂停 琥珀；失败 红；完成 亮蓝。
- 内面板：`padding: 16px`、圆角 12px、1px 边、`min-height: 196px`。四个视图叠在面板里，每次只显示一个；进入时 `0.28s cubic-bezier(.2,.8,.2,1)` 从 `translateY(4px)`、透明淡入。
- **就绪视图**：
  - 拖放区：`display: grid; justify-items: center; align-items: center; gap: 10px`、`min-height: 162px`、`padding: 18px`、1px 虚线、圆角 10px、文字居中、`role="button" tabindex="0"`；`transition: border-color .2s, background-color .2s`；悬停边变 `#55555e`。拖入（dragover）时边主蓝、底 `rgba(61,124,240,.08)`，图标块 `translateY(-4px) scale(1.06)`、底 `rgba(61,124,240,.2)`（`transform .25s cubic-bezier(.3,1.4,.5,1)`）。
  - 内容三行：42×42、圆角 12px 的图标块（20px 上传图标）；15px / 500 一句「拖进来或浏览」，「浏览」二字亮蓝无下划线；JetBrains Mono 11.5px / 1.4 次要色的限制说明（大小 + 扩展名）。
  - 下面一行 `margin-top: 10px`、`min-height: 16px`、居中，JetBrains Mono 11.5px / 1.3 次要色：「没文件？」+ 一个无底无边的文字按钮（亮蓝、`underline`、`text-underline-offset: 3px`）用示例文件开始。取消后前半句换成「已取消 ·」。
  - 点击 / Enter / 空格打开隐藏的文件选择；也支持拖放文件。
- **进行中视图**：
  - 第一行：flex、两端对齐、底对齐、`gap: 12px`。左边文件名（14px 次要色，14px 回形针图标，`gap: 6px`，`padding-bottom: 6px`，超长省略号）；右边百分比 32px、行高 1、字距 -0.02em、等宽数字，检查时显示「—」。
  - 分段条：`display: grid; grid-template-columns: repeat(24, 1fr); gap: 7px; height: 38px; margin: 16px 0 14px`，每格圆角 1.5px，`transition: background-color .2s, opacity .3s, transform .3s`，`role="progressbar"`。已亮格数 = `floor(进度 × 24)`，已亮主蓝；上传中紧接着的一格（前沿）亮蓝并 `.6s ease-in-out infinite alternate` 呼吸到 `opacity .55`。检查时所有格同步 `1s ease-in-out infinite` 在 `#3a3a40`↔`#55555e` 间扫描。暂停时去掉前沿，格子换成暂停色。
  - 读数行：JetBrains Mono 12.5px、行高 1、等宽数字、亮蓝，两端对齐；左「已传 MB / 总 MB」（一位小数、去掉 .0）；右边 `gap: 14px` 的「N s left」（次要色）+ 速率「12.4Mbps」。检查时右边只显示「校验中…」，暂停时整行次要色、右边只显示「Paused」。
  - 操作行：`margin-top: 18px; gap: 8px`，两个等宽按钮：高 34px、`padding: 1px 6px`、圆角 9px、1px 边、13px Inter；`transition: background-color .15s, border-color .15s, transform .1s`，悬停换底和边，按下 `scale(.98)`；主按钮主蓝底和边，悬停 `#4f8bf7`。「Pause / Cancel」，暂停后第一个变成主按钮「Resume」。
- **失败视图**：`display: grid; grid-template-columns: 46px 1fr; align-items: center; gap: 14px`。46px 圆（`rgba(255,93,93,.14)` 底）里 20px / 600 红色「!」；右边 15px / 500 标题 + JetBrains Mono 12px / 1.4 次要色两行说明（`margin-top: 4px`，写明停在多少 MB、进度保留）。操作「换一个 / 重试（主）」。进入失败时面板 `.34s ease` 横向抖动（25% `-4px`、75% `4px`）。
- **完成视图**：同样的 46px + 1fr 网格。46px 圆 `rgba(61,124,240,.18)` 底、`box-shadow: 0 0 0 1px rgba(111,160,255,.25)`，`.4s cubic-bezier(.3,1.5,.5,1)` 从 `scale(.6)` 透明弹出；里面 22px 亮蓝对勾（描边 2.4、`stroke-dasharray: 24`，`.45s cubic-bezier(.3,.8,.3,1)` 从 24 画到 0）。右边文件名 15px / 500 + JetBrains Mono 12px「50 MB · 用时 N s」。下面跨两列一条 10px 高、`margin-top: 6px` 的 24 格全亮主蓝条，每格 `.5s ease both` 从 `scaleY(.4)`、`opacity .2` 展开，依次延迟 18ms。操作「查看文件 / 再传一个（主）」。

## 流程与时序

- 开始：检查 700ms → 上传。速率按一条确定的曲线波动（约 8.6–16.6 Mbps，两条正弦叠加），每帧推进 `速率 × 0.345` MB/s（演示时间压缩），剩余秒数按演示实际推进算。
- 示例文件 50 MB：第一次在 42%（21 MB）断线 → 失败视图；重试从断点继续（不再检查）；到 100% 进入「Finishing」450ms（百分比 100%、全亮无前沿）→ 完成。断线前约 5.2s、重试后约 6.6s。真实文件不模拟断线。
- 暂停冻结读数；取消回到就绪并显示「已取消 ·」；「换一个」「再传一个」回到就绪。
- 焦点：失败时焦点给「重试」，回到就绪时给拖放区；开始上传和完成时，若焦点原本在卡片里，分别跟到「Pause」和「再传一个」。所有按钮和拖放区 `:focus-visible` 2px 亮蓝描边、`outline-offset: 2px`。

## 响应式、减少动态、调试

- `max-width: 520px`：页面改为 `place-items: start center; padding: 12px 10px 28px`。`max-width: 420px`：头部 17px，百分比 26px，分段条 `gap: 4px; height: 30px`（完成条同样 4px 间距）。无横向滚动。
- `prefers-reduced-motion: reduce`：卡片内所有动画和过渡关闭。
- URL 带 `?state=ready|checking|uploading|paused|failed|done|cancelled`（可加 `mb`、`speed`、`eta`）直接停在对应状态（截图比对用）。

English summary: a 480px dark upload card (`#18181a`, radius 16) with a status chip (6px dot: grey / pulsing blue / amber / red / light blue) runs ready → checking (24 segments scanning 1s) → uploading (segments light up, a breathing leading edge, 32px percentage, mono stats) → paused → failed at 42% (panel shakes 0.34s, retry keeps progress) → finishing 450ms → complete (spring tick, drawn check, a 10px receipt strip sweeping in with an 18ms stagger). Views swap with a 0.28s `cubic-bezier(.2,.8,.2,1)` rise.
