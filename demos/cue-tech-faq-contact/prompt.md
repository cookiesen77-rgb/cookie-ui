# Prompt

> 技法参考 Cue 组件 FAQ Card With Contact（https://www.cuedesign.space/?c=cue352），本文按公开预览实测数值重写，代码与全部问答/联系文案全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：双栏问答卡与原位联系表单（`FAQ Card With Contact`）。居中白卡片左栏上方展示眉标与大标题，左栏下方在「帮助引导 / 内联联系表单 / 已发送回执」三态间原位平滑切换；右栏为 5 条编号圆角手风琴条目（默认展开第 `02` 条），纯 CSS 驱动零空转 `rAF`：

1. **顶部声明、字体与双主题令牌**：
   - 顶部注明参考 Cue · `FAQ Card With Contact`（`https://www.cuedesign.space/?c=cue352`）与中英双语 MIT 原创声明。
   - 仅用 Google Fonts 固定字重 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`），回退栈 `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，页内放隐藏 `.faqc-sr` 预热 400/500/600 并调用 `document.fonts.load`。
   - 全部类名与变量使用 `.faqc-*` / `--faqc-*`（禁用 `--ink*`、`--toast*` 与 `?scheme=`）；凡非等宽字体下启用 `font-variant-numeric: tabular-nums` 的规则块必须在同一大括号内写 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
   - 三层双主题（`:root` 浅色、`@media (prefers-color-scheme: dark)` 与 `:root[data-theme="dark"]` 深色、`:root[data-theme="light"]` 浅色），`<head>` 同步脚本只读 `?theme=light|dark`，并监听 `matchMedia('(prefers-color-scheme: dark)') change`：
     - 浅色：`--faqc-bg: #ebecef`、`--faqc-card: #ffffff`、`--faqc-item: #f7f7f9`（悬停 `#f1f1f5`）、`--faqc-text: #15142b`、`--faqc-body: #5d5c70`、`--faqc-num: #6e6d82`、`--faqc-accent: #2f54ff`、`--faqc-accent-top: #5b78ff`、`--faqc-danger: #d92d46`；
     - 深色：`--faqc-bg: #0c0d12`、`--faqc-card: #15161f`、`--faqc-item: #1d1f2b`（悬停 `#242636`）、`--faqc-text: #f3f3f8`、`--faqc-body: #a6a7b8`、`--faqc-num: #85869b`、`--faqc-accent: #4c6eff`、`--faqc-accent-top: #6f8bff`、`--faqc-danger: #ff6b7f`。

2. **精确几何与双栏布局（`1440×900` Δ0px & 4/4 视口零溢出）**：
   - 外容器 `.faqc-backdrop`：`min-height: 100vh; display: grid; place-items: center; padding: 64px 24px; background: var(--faqc-bg);`（`<= 720px`：`padding: 32px 12px;`）。
   - 主卡片 `section.faqc-card`：
     - 桌面：`width: min(1040px, 100%); background: var(--faqc-card); border-radius: 28px; padding: 56px 48px 56px 56px; display: grid; grid-template-columns: 370px 1fr; gap: 48px;`（`1440×900` 下 `1040×545px`，左列 `370px` + 缝 `48px` + 右列 `518px`）；
     - `<= 900px`：`grid-template-columns: 1fr; padding: 32px 20px; gap: 32px;`，且让 `.faqc-side { display: contents; }` 使 `.faqc-head` 居最顶、`.faqc-main` 手风琴居中、帮助/表单区居最底（零横向溢出）。
   - **左栏顶部 `.faqc-head`**（桌面 `padding-top: 4px`）：
     - 眉标 `.faqc-eyebrow`：`display: inline-flex; align-items: center; gap: 8px; font: 600 12px/12px var(--faqc-font); color: var(--faqc-text);`，左侧带 `6×6px` 圆形蓝点（`background: var(--faqc-accent); box-shadow: 0 0 0 4px rgba(47, 84, 255, 0.16);`）+ 文字 **`FAQ`**；
     - 主标题 `h1/h2.faqc-title`：`margin-top: 17px; font: 400 44px/49.28px var(--faqc-font); letter-spacing: -1.32px; color: var(--faqc-text);`（`<= 720px`：`32px/35.84px ls:-0.96px`），文案 **`Answers before you ask`**（两行排布）。
   - **左栏底部三态切换区**（桌面通过 `justify-content: space-between; gap: 40px;` 底锚对齐；状态切入时 `0.35s cubic-bezier(0.16,1,0.3,1)` 淡入上移 `8px`）：
     1. **帮助态 `.faqc-help`（默认 `view=help`）**：
        - 小标题 **`Need a closer look?`**（`18px/23.4px w600 ls:-0.18px`）；
        - 说明 **`Drop us a note and someone on our desk will reply within one business day.`**（`margin-top: 8px; max-width: 336px; 14px/21.7px w400 var(--faqc-body)`）；
        - 主按钮 **`Write to us`**（`margin-top: 20px; height: 44px; padding: 0 20px; border-radius: 12px; font: 500 15px/15px var(--faqc-font); color: #fff; background: linear-gradient(var(--faqc-accent-top) 0%, var(--faqc-accent) 100%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.32), inset 0 0 0 1px rgba(10,20,90,0.18), inset 0 -2px 0 rgba(10,20,90,0.12);`）。
     2. **联系表单态 `.faqc-form`（`view=contact`）**：
        - 切入即聚焦 `<textarea>`；`display: grid; gap: 12px;`；
        - 标签 **`Your note`**（`13px/13px w500 var(--faqc-num)`）+ `<textarea>`（`height: 87px; border-radius: 12px; padding: 11px 12px; background: var(--faqc-item); font: 400 15px/21.75px var(--faqc-font);` 聚焦 `box-shadow: inset 0 0 0 1.5px var(--faqc-accent)`）；
        - 标签 **`Reply email`** + `<input type="email">`（`height: 44px; border-radius: 12px; padding: 11px 12px; background: var(--faqc-item);`）；
        - 失焦/提交即时行内校验（`aria-invalid` + `aria-describedby`，保留已填内容）；
        - 动作行：`Send note`（同主蓝渐变钮）+ `Cancel`（幽灵钮 `height: 44px; padding: 0 16px; border-radius: 12px; color: var(--faqc-body)`；点 `Cancel` 或按 `Escape` 返回帮助态并将焦点还给 `Write to us`）。
     3. **已发送回执态 `.faqc-sent`（`view=sent`）**：
        - 切入即聚焦 `Done` 按钮；文案 **`Sent. We'll reply by email within one business day.`** + 按钮 **`Done`**（`height: 42px; padding: 0 18px; border-radius: 12px; background: var(--faqc-item);`，点击返回帮助态并归还焦点至 `Write to us`）。
   - **右栏手风琴 `.faqc-list`**：`display: grid; gap: 8px;`
     - 5 条卡片 `.faqc-item`：`background: var(--faqc-item); border-radius: 14px; transition: background-color 0.3s cubic-bezier(0.16,1,0.3,1);`
     - 触发钮 `.faqc-q`：`width: 100%; min-height: 64px; padding: 18px 22px; display: grid; grid-template-columns: 36px 1fr 20px; align-items: center; gap: 10px; border-radius: 14px;`
       - 序号 `01`–`05`（`15px/15px w400 var(--faqc-num)`，开 `tabular-nums` 加 `/* tnum-checked */`）；
       - 题干（`16px/22.4px w500 ls:-0.16px var(--faqc-text)`）；
       - `+`/`−` 图标（`16×16` SVG 双线，展开时竖线 `scaleY(0)` 过渡 `0.4s cubic-bezier(0.16,1,0.3,1)`）。
     - 答案折展 `.faqc-a`（`role="region"`）：`display: grid; grid-template-rows: 0fr → 1fr; transition: grid-template-rows 0.45s cubic-bezier(0.16,1,0.3,1);`；内层 `.faqc-a-in`（桌面 `padding: 0 56px 0 68px`，展开态 `padding-bottom: 20px`，`opacity 0→1`, `translateY(-4px→0)`；窄屏左右 `20px`），正文 `14px/22.4px w400 var(--faqc-body)`。
     - 5 条完整问答（默认展开 `02`）：
       - `01` `Can I try it on a free workspace?` → `Yes. The studio tier stays free for as long as you need, with three active boards and every core workflow. Upgrade only when your library grows.`
       - `02` `How do I add people from my team?` → `Send invites from Workspace, then Members. Each person signs in with their own credentials and role, and updates sync across the room live.`
       - `03` `Does it fit into our existing stack?` → `It connects with Slack, Linear, GitHub, Figma, and Drive out of the box, plus signed webhooks and a clean REST API for custom pipelines.`
       - `04` `Can we switch tiers mid-cycle?` → `Any time. Moving up unlocks straight away and prorates only the remaining days; moving down takes effect when the current period closes.`
       - `05` `How are our files protected?` → `All records are encrypted in transit and at rest with daily encrypted snapshots, and admins can export or purge workspaces on demand.`

3. **URL 参数与封面**：
   - 支持 `?theme=light|dark`、`?open=1|2|3|4|5|none`（默认 `2`）、`?view=help|contact|sent`、`?static=1`；纯 CSS 交互，严格 `0` 空转 `rAF`；`prefers-reduced-motion: reduce` 缩减过渡动画。
   - **封面截图**：`1280×800 @1x`，`?open=2&view=help&theme=light&static=1`。

English summary: A zero-dependency single-file HTML FAQ Card With Contact (`Inter` 400/500/600 via Google Fonts, `.faqc-*` / `--faqc-*`, light/dark themes via `?theme=light|dark`, `?open=1..5|none`, `?view=help|contact|sent`, `?static=1`). Centers a `1040px`-wide rounded card (`28px` radius, `56px 48px 56px 56px` padding, `370px / 1fr` split with `48px` gap) on `#ebecef` (`#0c0d12` dark). The left column pairs a glowing-dot `FAQ` eyebrow and `44px` display title (`Answers before you ask`) with an in-place 3-state contact module (`Need a closer look?` + blue bevel-gradient `Write to us` CTA → inline validated `Your note` / `Reply email` form → `Sent` confirmation with full keyboard focus return). The right column renders 5 numbered `#f7f7f9` accordion cards (`01`–`05`, item `02` open by default) using `grid-template-rows` `0.45s cubic-bezier(0.16,1,0.3,1)` disclosure and animated SVG `+`/`−` icons. Pure CSS with 0 idle `rAF`. Captured at `1280×800 @1x` with `?open=2&view=help&theme=light&static=1`.
