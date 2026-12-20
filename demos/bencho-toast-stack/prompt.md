# Prompt · 叠放通知（Stacked toasts）

> 技法参考 Bencho Block「Toast stack」（https://bencho.dev/blocks/toast-stack）：只借鉴「收起叠放 + 悬停弹簧展开 + 关闭后补位与新消息弹入」的结构与实测数值；文案、图标自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一叠 3 条通知，悬停展开，可逐条关闭，关掉的会被下一条消息顶替。Google Fonts 加载 `Inter:wght@400;500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 容器 `<section role="region" aria-label="通知" aria-live="polite" tabindex="-1">`：`300×212`、`position: relative`。
- 每条 `.toast`：绝对定位在 `(0, 0)`，`300×64`、`border-radius: 20px`，`display: flex; align-items: center; gap: 12px; padding: 0 12px 0 16px`，`transform-origin: 150px 0`（顶边中点），`transition: background-color 220ms, box-shadow 220ms`。底色浅色白 / 深色 `#0e0f11`，**没有阴影**。
  - 图标 `18×18`（自绘 24 栅格、2px 描边、圆头）：错误 `#e5484d`、成功 `#1f9d55`、警告 `#e09a12`、提示用次要灰。
  - 文字列 `flex: 1; min-width: 0; flex-direction: column; gap: 2px`：标题 `500 14px/18px`、`letter-spacing: -0.14px`；说明 `400 13px/17px`，次要灰（浅色 `#868788`、深色 `#8b8c8d`）；都单行省略。
  - 可选动作钮（只有失败消息有「Retry」）：`height: 28px; padding: 0 12px`、全圆角、底色浅色 `#f1f1f1` / 深色 `#1c1d1f`、`500 13px/19.5px`，`transition: scale 160ms cubic-bezier(0.22, 1, 0.36, 1)`。
  - 关闭钮 `28×28` 全圆角，透明底、次要灰，里面 `16px` 的 ×；悬停换成动作钮的底色、字色变墨色，`160ms` 过渡。
- 三条的 `z-index`：最前（最新）最高。

## 收起 / 展开
- 槽位 `i = 0` 是最前一条。
  - 收起：`translateY(88 − 14i) scale(1 − 0.05i)`——后面两条每层往上露出 14px、缩 5%；后面几条换底色（浅色 `#f1f1f1` / 深色 `#1c1d1f`）并加 `0 0 0 1px` 描边（浅色 `rgb(23 24 26 / .06)` / 深色 `rgb(255 255 255 / .06)`），图标、文字、按钮 `opacity: 0`（`220ms` 过渡）。
  - 展开：`translateY(148 − 74i) scale(1)`，自下而上 148 / 74 / 0，间隔 10px；全部白底、内容显示。
- `y` 与 `scale` 各用一个 rAF 弹簧追目标：`a = 380·(目标 − x) − 34·v`（实测拟合：约 90ms 走一半、290ms 到位、过冲 < 0.5px）。
- 触发：鼠标进入容器展开、离开收起；键盘焦点进入展开，焦点离开且指针不在上面才收起；鼠标点过按钮后离开照样收起（只看 `:focus-visible`）。触屏点一下展开、点外面收起。Esc 收起并移走焦点。

## 关闭与补位
- 点 ×：这一条先原地 `translate: 56px 0` + 淡出，`210ms ease-in`；结束后移除，剩下的按新槽位弹簧补位；同时从消息池按顺序取下一条插到最前：初始位置在目标下方 24px、`opacity: 0`，用同一弹簧落到位，不透明度 = 落下的进度。
- 消息池 5 条循环（失败 + Retry、成员加入、上传成功、额度告警、草稿保存），初始显示前 3 条，最前一条是失败消息。
- Retry：原地把这条换成成功消息（标题、说明、图标都换），不做动画。
- 被关的按钮持有焦点时，先把焦点交给容器，新消息进来后再聚焦它的 ×，键盘可以一路关下去。

## 降级
- `prefers-reduced-motion: reduce`：不跑弹簧、不做滑出，位置直接到目标；底色与内容透明度不过渡。

## 截图参数
- `?open=ms`：调用真实的展开逻辑，按 1/120s 固定步长推进 `ms` 毫秒（缺省 600，即完全展开），CSS 过渡暂停在同一时刻。
