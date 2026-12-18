# Prompt

> 技法参考 Cue 组件 Verify Button Code Dialog（https://www.cuedesign.space/?c=cue337），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外无依赖）：一个「Verify your inbox」按钮，点开时**按钮本身长成验证码弹窗**；6 格验证码填满后原地转圈，再用弹簧圆点 + 两圈光环 + 描边对勾确认成功；关闭时弹窗沿原路缩回按钮。文案用英文自拟。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400 / 500 / 600（`display=swap`，唯一外部依赖），字体栈 `Inter, system-ui, sans-serif`，舞台 `-webkit-font-smoothing: antialiased`。页面 `#f3f3f2`；舞台 `#f4f5f7`；遮罩 `rgb(18 20 26 / .38)`；主文字 `#15171c`；标题 `#1b1e24`；关闭图标 `#7c818a`；重发行 `#a3a8b0`；说明 `#b0b4ba`；主蓝 `#2f86f6`；格子底 `#f7f9fb`、边 `#e7eaee`；聚焦边 `#a1c9fb`、聚焦光晕 `#eaf3fe`；转圈轨道 `#e6f0fe`；光环 `#d5e7fd` / `#eaf3fe`。深色主题只压暗页面（`#0e0e0f`）和舞台（`#17181b`），弹窗保持白底。

## 结构与数值（桌面 1440）

- `body` 居中、`padding: 24px`。舞台宽 100%、高 600px、`overflow: hidden`、`display: grid; place-items: center`、`position: relative`。
- 按钮：高 48px、`padding: 0 22px`、圆角 24px、主蓝底白字 15px / 500；悬停 `filter: brightness(.94)`，按下 `scale(.98)`，`transition: filter .15s, transform .12s, opacity .12s`。
- 遮罩：铺满舞台，`opacity` 0↔1 `.3s`。
- 弹窗：宽 316px（高随内容，约 406px）、`padding: 66px 30px 30px`、圆角 34px、白底、文字居中，在舞台里居中；`role="dialog" aria-modal="true"`。
  - 关闭钮：绝对定位 `top: 22px; right: 22px`，28×28、圆角 8px，15px 的 X 线性图标。
  - 插图：50×50，`margin: 0 103px 16px`，自绘一个微微倾斜的浅蓝渐变信封 + 右下角带对勾的蓝色盾牌。
  - 标题 18px / 23.4px、字重 400、字距 -0.012em；邮箱 `margin-top: 8px`，15px / 600。
  - 中间区：`margin-top: 16px`、高 104px，三块面板叠在同一格（`grid-area: 1 / 1`），非当前面板 `opacity: 0; transform: scale(.94)`，切换 `transition: opacity .3s, transform .45s cubic-bezier(.2,1,.3,1)`。
    - 输入面板：6 个 36×44 的格子，`gap: 6px`，圆角 12px，1px 边，18px / 500 居中；有值时白底；聚焦白底 + 聚焦边 + `box-shadow: 0 0 0 3px` 聚焦光晕，`transition: border-color .15s, background .15s, box-shadow .15s`。下面 `margin-top: 14px` 一行 12.5px「No code yet? Resend in 0:30」，按钮 500 字重；倒计时每秒减 1，到 0 变成主蓝可点的「Resend code」，点了清空格子、重新倒计时。
    - 校验面板：30px 圆环，2px 边，轨道色 + 顶边主蓝，`.8s linear` 无限旋转。
    - 成功面板：46px 的徽章（主蓝圆点，里面白色 3.4px 圆头对勾）+ 外面两圈 1px 光环（62px、78px，居中）；下面 `margin-top: 20px` 的「Confirmed」13px / 500 主蓝。
  - 说明：`margin-top: 20px`，12px / 18px，三行左右；成功后换成另一句。

## 开合（变形层）

- 舞台里放一个绝对定位的变形层，平时隐藏。
- **打开**（0ms 点击）：按钮 `opacity` → 0（.12s）；遮罩淡入（.3s）；变形层出现在按钮矩形（主蓝、圆角 24px），过渡到弹窗矩形：`left / top / width / height .55s cubic-bezier(.2,1,.25,1)`、`border-radius .55s ease`（24→34）、`background-color .35s ease`（蓝→白）。380ms 时弹窗 `opacity` 0→1（.12s），内容各块 `opacity .25s` + `translateY(6px)→0 .4s cubic-bezier(.2,1,.3,1)`，统一延迟 .05s；同时把焦点放到第 1 格。620ms 撤掉变形层。
- **关闭**（关闭钮 / Esc / 点遮罩）：先把变形层放到弹窗矩形（白、34px，垫在弹窗下面，弹窗淡出时白底不闪），弹窗 `opacity` → 0（.12s），内容退回（不延迟）；72ms 起变形层按同样曲线缩回按钮矩形、白→蓝，遮罩淡出；712ms 撤掉变形层，按钮淡回，焦点还给按钮。

## 输入与校验

- 只收数字；输入后跳到下一格；空格上按退格清掉前一格并回到前一格；左右方向键移动；整段粘贴按位填入。
- 6 格填满：立即切到校验面板；1100ms 后切到成功面板：圆点 `opacity .2s` + `scale(.4)→1 .55s cubic-bezier(.2,1.5,.35,1)`；对勾 `stroke-dasharray: 30`，`stroke-dashoffset 30→0 .4s ease`，延迟 .28s；两圈光环 `@keyframes { from { scale(.7); opacity: 0 } }` `.6s cubic-bezier(.2,1.4,.4,1) both`，第二圈延迟 .08s。说明句同时换成成功文案（`aria-live="polite"` 播报）。
- 弹窗内 Tab 焦点循环；所有按钮 `:focus-visible` 2px 主蓝描边。

## 响应式、减少动态、调试

- `max-width: 480px`：`body` 改为 `place-items: start center; padding: 12px 10px`，其余尺寸不变。无横向滚动。
- `prefers-reduced-motion: reduce`：不用变形层，弹窗直接淡入淡出；内容、面板、圆点不位移不缩放；对勾直接画好；光环和转圈不动。
- URL 带 `?state=open|wait|ok` 直接定格到对应画面（截图用）。

English summary: a 165×48 pill button whose click spawns a morph layer that springs (0.55s `cubic-bezier(.2,1,.25,1)`) from the button rect to a 316px dialog (radius 24→34, blue→white in 0.35s); at 380ms the dialog fades in and its content rises 6px; six 36×44 OTP cells verify after 1.1s via a 30px spinner, then a 46px spring dot (`cubic-bezier(.2,1.5,.35,1)`) with two rings and a drawn check; closing reverses into the button.
