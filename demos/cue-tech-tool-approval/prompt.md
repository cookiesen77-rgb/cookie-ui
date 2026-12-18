# Prompt

> 技法参考 Cue 组件 Agent Tool Approval Card（https://www.cuedesign.space/?c=cue277），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外无依赖）：**智能体工具调用审批队列**。当前一张请求写清「哪个智能体、用什么工具、风险等级、理由、明细 / 原始调用」，用 Enter / E / R 处理；批准后操作行**原地**变成执行进度（spinner + 线性进度线），1.5s 后下一张从下方上浮补位，结果收进底部「Decided」。界面文案用英文。

## 颜色与字体（卡片是固定深色件，两种主题一样）

卡片 `#101012`；内嵌块 `#0b0b0d`；线 `#222226`；悬停底 `#17171a`；复选框边 `#3c3c43`；主文字 `#f2f2f3`；次文字 `#c6c6cb`；弱文字 `#7a7a82`；危险 `#f0575f`；警告 `#e8b04a`；成功 `#3ccf7d`；焦点 `#6ea2ff`。页面底色浅色主题 `#f3f3f2`、深色主题 `#0b0b0c`（深色时线色可提到 `#2a2a2f`）。

字体用 Google Fonts `<link>` 加载 Inter 400 / 500 和 JetBrains Mono 400（`display=swap`，唯一外部依赖），字体栈 `Inter, sans-serif`（⏎ 这类字形的回退也要一致，别塞 system-ui），原始调用用 JetBrains Mono。外壳 `-webkit-font-smoothing: antialiased`。行高一律 `normal`，只有标题和理由两处写死（见下）；不开 `tabular-nums`。

## 结构与数值（桌面）

- `body`：`display: grid; place-items: center; padding: 24px`，`font: 14px/normal`。
- 外壳：`position: relative`，宽 `min(640px, 100%)`，1px 线色描边，圆角 16px，`overflow: hidden`。
- **头部**：`min-height: 46px; padding: 14px 20px; gap: 10px`，底部 1px 分隔线。左「Approvals」14px / 500；旁边计数「4 waiting」12.5px 弱色，`gap: 7px`，前面 6px 警告色圆点，`1.6s ease-in-out infinite` 呼吸到 30% 透明度；右侧快捷键说明 12px 弱色：「**Enter** approve · **E** edit · **R** reject」（键名 500、次文字色）。
- **当前请求**：`padding: 18px 20px 16px`。
  1. 来源行（12.5px 弱色，`gap: 8px`）：14px 六边形图标（每个智能体一个颜色：描边 1.4px、填充 22% 透明、中心 1.9px 圆点，自己画；不写 `flex: none`，长文案时允许被挤窄）+「**Finance agent** wants to use **Refund a charge**」（加粗处次文字色 500）+ 右侧风险标签（12px，`gap: 6px`，前置 6px 圆点，高 / 中 / 低风险分别用危险 / 警告 / 成功色）。
  2. 标题：19px / 500、行高 23.75px、字距 -0.015em，上边距 10px。
  3. 工具行：12.5px 弱色「Payments · waiting 15s」，上边距 4px，每秒自增（`15s`、`1m 05s` 格式）。
  4. 理由：13.5px、行高 20.925px、次文字色，前缀「Why · 」弱色；上边距 12px。写两行左右的长度。
  5. **明细块**：上边距 14px，内嵌底色、1px 线、圆角 11px。顶栏 34px 高、`padding: 0 12px`、底部 1px 线，左「Payment / Message」右「Show call / Hide call」（12px 弱色文字按钮，悬停变主文字色，0.2s）。
     - 金额类：`padding: 16px 14px 14px`；金额 30px / 500、字距 -0.03em；下面两行 13px 说明「To …」「Note …」（标签弱色），**两行上边距都是 6px**。
     - 邮件类：两行字段网格（第一列 70px：To / Subject，13px，`padding: 9px 12px`，行间 1px 线）+ 正文（13px、行高 1.55、`padding: 12px`、保留换行）。
     - 展开调用时底部再加一块等宽 12.5px、行高 1.6 的伪代码（顶部 1px 线、`padding: 12px`）。
  6. **操作行**：上边距 16px，`min-height: 34px`，两端对齐。左侧自绘复选框「Always allow refund a charge this session」（12.5px 弱色，`gap: 8px`；方框 16×16、1.5px 边、圆角 4.5px，勾选后填主文字色并显示 10px 对勾，0.2s）。右侧按钮组 `gap: 6px`：
     - 按钮统一 34px 高、`padding: 0 14px`、`gap: 8px`、圆角 9px、13px / 500，`transition: background-color .2s, color .2s, opacity .2s`，按下 `scale(.97)`。
     - 「Reject」危险色、透明底，悬停底 `#17171a`；「Edit」（只有邮件类有）次文字色；「Approve ⏎」主文字色底、卡片色字，⏎ 是 `500 11px/normal`、55% 透明的 `<kbd>`，悬停 `opacity: .88`。
- **Up next**：区块标题「Up next · 3」12px 弱色，`padding: 12px 20px 6px`，顶部 1px 线；列表每行是按钮，`padding: 9px 20px; gap: 10px`、13px：6px 风险色圆点 + 标题（次文字色，单行省略）+ 4px 后弱色「智能体 · 工具」+ 右侧等待时长 12px（每秒自增）。悬停底 `#17171a`。点某一行把它提到当前。列表底部留 8px。
- **Decided**：同样的区块标题；每行 10px 状态图标（成功色对勾 / 危险色叉，路径描边 0.4s 画出）+ 弱色结果文字 + 智能体名。新加的一行用 0.4s 上浮动画。

## 交互与时序

- **批准**（Enter，焦点不在按钮 / 输入框时；或点按钮）：操作行替换成执行行（13px 次文字色，`gap: 8px`）：18px 圆环 spinner（底环线色、四分之一弧主文字色，`0.9s linear infinite`）+「Running refund a charge on Payments …」+ 2px 进度线（底线色、填充主文字色，`transform: scaleX` 从 0 到 1，`1.5s linear`）。1.5s 后结算：当前项出队，「Decided」顶部加一条，下一张请求用 `@keyframes up { from { opacity: 0; transform: translateY(14px) } }`、`0.45s cubic-bezier(.2,.8,.2,1)` 上浮出现。
- **拒绝**（R）：立即结算为「Rejected: 标题」，下一张同样上浮。
- **编辑**（E，仅邮件类）：正文变成可编辑 `<textarea>` 并聚焦，按钮文字变「Done」；再按「Done」或在正文里按 Esc 退出。编辑中批准会先保存正文。
- 快捷键在焦点处于输入框 / 文本域时不响应，输入法组字（`isComposing`）时不响应，带 Ctrl / ⌘ / Alt 时不响应。
- 队列清空后显示「Queue is clear. Agents keep working.」和「Replay demo」按钮。
- 准备 4 条示例：退款（高风险、金额类）、回邮件（中风险、邮件类）、改价格（低风险、金额类）、清数据（高风险、金额类）。文案自拟（虚构公司名）。
- 一个视觉隐藏的 `role="status"` 播报每次结算结果。

## 可访问性、响应式、减少动态

- 所有可点元素 `:focus-visible` 2px `#6ea2ff` 描边、偏移 2px；复选框焦点画在自绘方框上。
- `max-width: 520px`：`body` 改为 `place-items: start center; padding: 12px 10px`，外壳撑满；隐藏快捷键说明和 Approve 上的 ⏎；头部 `padding: 14px 16px`；请求区 `padding: 16px 16px 14px`，标题 17px / 行高 21.25px；列表行左右 16px；操作行换行，按钮组占满一整行、按钮等分居中。无横向滚动。
- `prefers-reduced-motion: reduce`：上浮动画换成 0.2s 纯淡入；呼吸点、spinner、对勾描边都不动；去掉悬停过渡。进度线保留（它表达进度，不是装饰）。

English summary: a dark 640px agent tool-approval queue (header 46px, request padding 18/20/16, 19px title, 11px-radius detail block with 30px amount, 34px buttons radius 9, Inter with antialiased smoothing) handled with Enter / E / R; approving swaps the action row in place for a 0.9s spinner plus a 1.5s linear progress line, then the next request rises in (0.45s `cubic-bezier(.2,.8,.2,1)`) and the result lands in a "Decided" list.
