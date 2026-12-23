# Prompt

> 技法参考 Cue 组件 Three-Pane Mailbox Inbox（https://www.cuedesign.space/?c=cue407），本文按公开预览实测数值重写，代码、邮件数据、人物与公司档案、手绘单线肖像及内联 SVG 图标全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：三栏邮件收件箱工作台（`Cedargrid Mail — Three-Pane Workspace Inbox`）。在 `#f7f7f8` 浅灰舞台（深色 `#0c0c0d`，`padding: 20px` 居中）铺设一张 `1180×760px`（`max-width: 1180px; height: min(760px, calc(100vh - 40px)); border-radius: 20px; border: 1px solid var(--mx-border); background: var(--mx-surface)`）圆角应用壳，正文基准 `14px / 19.6px`，`letter-spacing: -0.006em`，自上而下分为 `48px` 顶栏与三栏主区（`grid-template-columns: 212px 368px minmax(0, 1fr)`）：

1. **顶部搜索与主题栏 `.mx-top`（`height: 48px; padding: 0 14px; gap: 8px; border-bottom: 1px solid var(--mx-border); display: flex; align-items: center`）**：
   - 左侧搜索框 `<label class="mx-search">`（`width: 300px; height: 30px; padding: 0 10px; gap: 8px; border-radius: 10px; border: 1px solid var(--mx-border-strong)`）：前置 `14×14` 放大镜描边 SVG + `<input placeholder="Search mail">`（`13px / 18.2px`）+ 右侧 `<kbd class="mx-kbd">/</kbd>`（`16×16px; padding: 0 5px; border-radius: 5px; border: 1px solid var(--mx-border-strong); font-size: 11px; font-weight: 500`）。键盘按 `/` 聚焦搜索框，实时按发件人、邮箱、主题、摘要与标签筛选。
   - 右侧（`margin-left: auto`）主题切换钮 `.mx-theme-btn`（`padding: 6px 8px; border-radius: 7px; font-size: 14px`）：浅色下显示 `Dark`，深色下显示 `Light` 并带 `background: var(--mx-pill)`。

2. **左侧文件夹与标签栏 `<nav class="mx-nav">`（`width: 212px; padding: 12px 10px; border-right: 1px solid var(--mx-border); display: flex; flex-direction: column; gap: 2px`）**：
   - 顶部描边撰写钮 `.mx-new-btn`（`height: 32px; margin: 0 2px 10px; border-radius: 10px; border: 1px solid var(--mx-border-strong); gap: 7px`）：`16×16` 铅笔 SVG + `New message`（悬停图标弹性 `scale(1.1)` `0.32s cubic-bezier(0.34, 1.56, 0.64, 1)`）。
   - 5 个文件夹行 `.mx-f-btn`（每行 `height: 32px; padding: 0 10px; gap: 9px; border-radius: 7px`，前置 `15×15` 描边 SVG；激活项 `background: var(--mx-pill)`）：
     - `Inbox`（激活，右对齐加粗 `12px 500` 计数 `3`）
     - `Starred`
     - `Sent`
     - `Drafts`（右对齐 `12px 400 var(--mx-muted)` 计数 `1`）
     - `Archive`
   - 分组小标 `Labels`（`padding: 14px 10px 6px; font-size: 12px; color: var(--mx-muted)`）。
   - 3 个彩色标签行（前置 `15×15` 彩色描边标签 SVG + 标签名 + 右对齐 `12px var(--mx-muted)` 计数）：
     - `Accounts`（`#2563eb` / 深色 `#60a5fa`，计数 `4`）
     - `Roadmap`（`#0f8a7e` / 深色 `#2dd4bf`，计数 `1`）
     - `Invoices`（`#e0662e` / 深色 `#fb923c`，计数 `1`）

3. **中间邮件列表栏 `<section class="mx-list">`（`width: 368px; border-right: 1px solid var(--mx-border); display: flex; flex-direction: column; min-height: 0`）**：
   - 列表头 `.mx-lh`（`height: 48px; padding: 0 10px 0 16px; border-bottom: 1px solid var(--mx-border); display: flex; align-items: center; justify-content: space-between`）：左 `<h1>` `Inbox`（`15px / 21px 500`，随所选文件夹/标签联动）；右 `All` / `Unread` 切换分段钮（`height: 28px; padding: 0 8px; border-radius: 7px; font-size: 13px`，选中态 `background: var(--mx-pill); color: var(--mx-fg)`）。
   - 滚动列表 `.mx-rows` 内 7 条原创收件箱邮件（每行 `.mx-row` `padding: 11px 14px 11px 12px; border-bottom: 1px solid var(--mx-border); display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; gap: 2px 10px; position: relative`；选中第 1 条填充 `var(--mx-pill)`；未读行发件人与主题 `font-weight: 500`，已读 `400`；左列 `26×26` 圆形白底 `#ffffff` + `0 0 0 1px var(--mx-border-strong)` 手绘黑白单线肖像内联 SVG；顶行发件人 `14px` + 右侧时间 `12px var(--mx-muted)`；中行跨 2–3 列显示主题 `13px var(--mx-fg)` + ` · ` + 摘要 `13px var(--mx-muted)` 单行省略；有标签时底行显示 `13×13` 彩色标签 SVG + `12px var(--mx-muted)` 标签名）：
     1. **Clara Navarro** (`10:12`, 未读, `Accounts`) — `Seats for the ops team` · `Works for us. Can you send the 40 seat quote by Friday? Finance wants it before quarter close.`
     2. **Mateo Lind** (`09:40`, 未读, `Accounts`) — `Trial extension` · `Thanks, that gives our analysts enough runway to test the staging connector next week.`
     3. **Nadia Sterling** (`Yesterday`, 未读, `Roadmap`) — `Release notes for 3.2` · `Draft is in the shared folder, can you double-check the webhook retry timing section?`
     4. **LedgerPay** (`Yesterday`, 已读, `Invoices`) — `Your receipt from Ridgeway` · `Receipt #3084-7719 — $420.00 paid for monthly compute & archival storage.`
     5. **Elena Vance** (`May 14`, 已读, `Accounts`) — `Interface kit` · `Loved the updated layout kit, sharing it with our product designers during critique today.`
     6. **Jonas Weber** (`May 13`, 已读, 无标签) — `Intro: Aveline x Harbor` · `Mina suggested we talk about migrating our regional workspaces over the summer.`
     7. **Hannah Cho** (`May 12`, 已读, `Accounts`) — `Security review` · `Our compliance team completed the questionnaire and attached the signed architecture summary.`
   - 另含 1 封草稿（`Drafts` 文件夹：`Q3 rollout schedule`）。
   - **悬停/聚焦行快捷动作 `.mx-row-acts`**：右缘渐隐覆盖两枚 `28×28px` 圆角 `10px` 按钮（`Archive` 与 `Delete`），仅在 `@media (hover: hover) and (pointer: fine)` 悬停或 `:focus-within` 显现（`opacity 0.15s ease`）；点击通过外层 `grid-template-rows: 1fr → 0fr`（`0.35s cubic-bezier(0.2, 0.9, 0.25, 1)`）平滑折起移除该行。

4. **右侧阅读与回复栏 `<section class="mx-rd">`（`flex: 1; min-width: 0; display: flex; flex-direction: column; min-height: 0`）**：
   - **工具栏 `.mx-rt`（`height: 48px; padding: 0 14px; gap: 6px; border-bottom: 1px solid var(--mx-border); display: flex; align-items: center`）**：
     - 左 4 枚 `32×32` 描边方形钮（`border-radius: 10px; border: 1px solid var(--mx-border-strong)`）：`Archive`、`Delete`、`Star`（点击变琥珀实心星 `#f59e0b`）、`More`（`···`，点击弹出轻菜单支持切换已读/未读及增删标签）；
     - 右侧（`margin-left: auto`）：`1 of 7`（`13px var(--mx-muted)`）+ 上一条 `↑` 与下一条 `↓`（`32×32` 描边方钮，首条时 `↑` 禁用降不透明度至 `0.38`）。
   - **正文区 `.mx-read`（`flex: 1; overflow-y: auto; padding: 22px 28px 20px`）**：
     - 主题 `<h2>`（`21px / 26.25px 500; letter-spacing: -0.021em`）：`Seats for the ops team`；
     - 下方 `8px` 标签行（`13px var(--mx-muted)`）：蓝色标签图标 + `Accounts`；
     - 发件人头 `.mx-from`（`margin-top: 20px; display: flex; align-items: center; gap: 10px`）：`36×36` 手绘单线头像 + 姓名 `Clara Navarro`（`14px 500`）与邮箱 `clara@cedargrid.co`（`13px var(--mx-muted)`）+ 右侧时间 `10:12`；
     - 邮件正文（`margin-top: 18px; font-size: 14px; line-height: 22.4px`，段间 `14px`）：
       - `Hi Samir,`
       - `We ran the reporting workflow with the whole operations team this week and it works well for us. Can you send over the 40 seat quote by Friday? Finance wants it signed before the quarter closes.`
       - `Thanks, Clara`
     - PDF 附件卡 `.mx-att`（`margin-top: 20px; width: 260px; max-width: 100%; height: 60px; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--mx-border); display: flex; align-items: center; gap: 10px`）：`36×36` 圆角 `8px` 灰底文档图标 + `Cedargrid-seats.pdf`（`13.5px 500`）与 `PDF · 184 KB`（`12px var(--mx-muted)`），点击显示已下载状态；
     - 互动轨迹卡 `.mx-thread`（`margin-top: 22px; border-radius: 12px; border: 1px solid var(--mx-border); padding: 6px 14px; position: relative`）：左侧 `1px` 竖线连接 2 条 `42px` 高记录（`24×24` 头像 + 粗体人名与灰字动作 + 右侧 `12px` 日期）：
       - **Samir Patel** `sent the pricing` — `Mon`
       - **Clara Navarro** `opened it 3 times` — `Tue`
   - **底部内联回复框 `.mx-reply`（`margin: 0 28px 18px; border-radius: 14px; border: 1px solid var(--mx-border-strong); padding: 10px 12px; background: var(--mx-surface)`）**：
     - `<textarea placeholder="Reply to Clara...">`：默认高 `40px`，聚焦或输入时平滑展开至 `96px`（`transition: height 0.35s cubic-bezier(0.2, 0.9, 0.25, 1)`）；
     - 底行（`margin-top: 6px; display: flex; align-items: center; justify-content: space-between`）：左 `⌘ Enter to send`（`12px var(--mx-muted)`），右 `Send` 蓝胶囊钮（`height: 32px; padding: 0 16px; border-radius: 980px; background: var(--mx-accent); color: #ffffff; gap: 7px`，含 `14×14` 纸飞机 SVG；空内容时 `opacity: 0.4`）。支持 `⌘/Ctrl + Enter` 或点击发送，发送后在正文中追加回复并归位。

5. **右下角浮出式写信卡 `.mx-comp`**（`role="dialog"`, `aria-label="New message"`）：点击 `New message` 从右下角弹入（`position: absolute; right: 16px; bottom: 16px; width: min(432px, calc(100% - 32px)); border-radius: 14px; border: 1px solid var(--mx-border-strong); background: var(--mx-surface); padding: 12px 14px; box-shadow: var(--mx-shadow); transition: transform 0.4s cubic-bezier(0.2, 0.9, 0.25, 1), opacity 0.3s ease`），包含 `To`（`name@company.com`）、`Subject`（`Subject`）、正文域（`height: 108px`, `Write your message`）与 `Discard` / `Send` 按钮，发送后写入 `Sent` 文件夹并关闭焦点归还至 `New message`。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect` + `display=swap`）：`Inter:wght@400;500;600`。
- `--mx-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名前缀 `.mx-*`、变量前缀 `--mx-*`；所有对含冒号/逗号数字启用 `tabular-nums` 的规则均附加 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
- **浅色（默认）**：`--mx-stage: #f7f7f8`、`--mx-surface: #ffffff`、`--mx-pill: #f4f4f6`、`--mx-hover: #f7f7f9`、`--mx-border: #ebebef`、`--mx-border-strong: #e2e2e8`、`--mx-fg: #1b1b1f`、`--mx-muted: #6b6b73`、`--mx-subtle: #9a9aa2`、`--mx-accent: #0071e3`、`--mx-star: #f59e0b`、`--mx-tag-accounts: #2563eb`、`--mx-tag-roadmap: #0f8a7e`、`--mx-tag-invoices: #e0662e`。
- **深色（`html[data-theme="dark"]` 或 `@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`）**：`--mx-stage: #0c0c0d`、`--mx-surface: #151517`、`--mx-pill: #1d1d20`、`--mx-hover: #1f1f24`、`--mx-border: #242428`、`--mx-border-strong: #2e2e33`、`--mx-fg: #f3f3f5`、`--mx-muted: #9898a2`、`--mx-subtle: #6c6c74`、`--mx-accent: #0a84ff`、`--mx-star: #fbbf24`、`--mx-tag-accounts: #60a5fa`、`--mx-tag-roadmap: #2dd4bf`、`--mx-tag-invoices: #fb923c`。
- 双主题仅通过 `?theme=light|dark` 与 `window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` 控制（严禁读取 `?scheme=`）。

## 响应式、URL 参数与无障碍

- **桌面（`1440×900` / `1280×800`）**：`1180×760` 三栏应用壳完整展示，零溢出。
- **中等宽度（`641px–960px`，含 `800×600`）**：隐藏左栏并在顶栏显示紧凑文件夹选择器和 `New` 按钮，保持「列表 + 阅读」双栏零溢出。
- **窄屏（`<= 640px`，含 `390×844`）**：单栏优先展示邮件列表，点击任一邮件平滑切至阅读视图并配 `← Inbox` 返回钮，严保 `scrollWidth <= clientWidth`。
- **URL 参数**：`?mail=0..6`、`?filter=all|unread`、`?folder=inbox|starred|sent|drafts|archive|accounts|roadmap|invoices`、`?compose=1`、`?theme=light|dark`、`?static=1`。
- **封面截图**：`1280×800`（`@1x`）搭配 `?theme=light&static=1`。
- **键盘与性能**：`/` 聚焦搜索、`Escape` 逐层关闭菜单与写信卡并归还焦点、`prefers-reduced-motion: reduce` 移除动画；全程纯 CSS 过渡，静止 `0` `requestAnimationFrame`。

English summary: A zero-dependency single-file HTML Three-Pane Mailbox Inbox (`Inter` 400/500/600 via Google Fonts, `.mx-*` / `--mx-*`, light `#f7f7f8`/`#ffffff` and dark `#0c0c0d`/`#151517` themes). Inside a centered `1180×760` (`border-radius: 20px`) shell sits a `48px` top bar (`300×30` `Search mail` input with `/` kbd + `Dark`/`Light` toggle) above three columns (`212px | 368px | minmax(0, 1fr)`): a folder and colored-label sidebar (`New message`, `Inbox 3`, `Starred`, `Sent`, `Drafts 1`, `Archive`, plus `Accounts 4` `#2563eb`, `Roadmap 1` `#0f8a7e`, `Invoices 1` `#e0662e`), a filterable message list (`All`/`Unread`, 7 original emails with `26×26` monochrome inline SVG portraits and hover-reveal Archive/Delete quick actions with `0.35s` grid-row collapse), and a reading pane (`Archive`/`Delete`/`Star`/`More` + `1 of 7` `↑`/`↓` toolbar, subject `Seats for the ops team`, sender header, body, `Cedargrid-seats.pdf` attachment card, vertical-line activity thread card, and focus-expanding `40px → 96px` inline reply box with `⌘ Enter to send` and `#0071e3` `Send` pill) plus a bottom-right floating compose dialog. Captured at `1280×800` (`@1x`) with `?theme=light&static=1`.
