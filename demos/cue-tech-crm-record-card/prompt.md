# Prompt

> 技法参考 Cue 组件 CRM Person Record Card（https://www.cuedesign.space/?c=cue406），本文按公开预览实测数值重写，代码、人物与公司档案、手绘单线肖像及内联 SVG 图标全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：双栏 CRM 人员档案工作台卡片（`Verdant Directory — Person Record`）。在 `#f7f7f8` 浅灰舞台（深色 `#0c0c0d`，`padding: 20px` 居中）铺设一张 `1180×760px`（`border-radius: 20px`, `1px solid var(--crm-border)`）圆角卡片，正文基准 `14px / 19.6px`，`letter-spacing: -0.006em`，自上而下分为顶栏与左右两栏（`grid-template-columns: 400px minmax(0, 1fr)`）：

1. **顶部导航与主题栏 `.crm-topbar`（`height: 48px; padding: 0 14px; gap: 6px; border-bottom: 1px solid var(--crm-border)`）**：
   - 左侧依次为：关闭/重置钮 `×`（`28×28`, `border-radius: 7px`, `16×16` SVG）、上一条 `↑` 与下一条 `↓` 切人钮（`22×22`, `border-radius: 6px`, `1px solid var(--crm-border-strong)`, `12×12` 折角）、记录位置文字（`margin-left: 8px; font-size: 13px; color: var(--crm-muted)`，整串统一 muted 灰不加粗）：`1,412 of 48,920 in People`。点击 `↑`/`↓` 在 3 位原创联系人间循环切换（`Nora Alvarez` / `Marcus Boateng` / `Freja Holm`）。
   - 右侧（`margin-left: auto`）：主题切换钮 `Dark`（深色下显 `Light` 并带 `var(--crm-pill-bg)` 圆角底，`padding: 5px 9px; border-radius: 7px; font-size: 13px`）。

2. **左侧资料与列表栏 `.crm-aside`（`width: 400px; border-right: 1px solid var(--crm-border)`）**：
   - **人物头区 `.crm-who`（`padding: 16px 16px 14px; border-bottom: 1px solid var(--crm-border)`）**：
     - 顶行（`height: 44px`, space-between, `align-items: flex-start`）：左 `44×44` 圆形手绘黑白单线肖像内联 SVG（白底 `#ffffff` + `1px solid var(--crm-border)`）；右 `28×28` 收藏星标钮，**默认未收藏（空心描边星 `fill="none" stroke="currentColor"`，切收藏才变实心琥珀 `#f59e0b`）**。
     - 姓名 `<h1>`：`margin: 14px 0 0; font-size: 21px; line-height: 29.4px; font-weight: 500; letter-spacing: -0.021em;` — `Nora Alvarez`。
     - 操作行 `.crm-acts`（`margin-top: 12px; gap: 6px`）：`Compose email` 描边钮（`flex: 1; height: 32px; padding: 0 14px; border-radius: 10px; border: 1px solid var(--crm-border-strong); font-weight: 500; gap: 7px`，前置 `16×16` 信封 SVG）+ 3 枚 `32×32` 方形描边快捷钮（`border-radius: 10px`，图标分别为记笔记、建任务、更多 `···`）；悬停图标弹性放大 `scale(1.1)`（`0.32s cubic-bezier(0.34, 1.56, 0.64, 1)`）。
   - **可折叠 `Details` 手风琴（`padding: 10px 16px 14px; border-bottom: 1px solid var(--crm-border)`）**：
     - 标题条（`height: 28px`, `font-size: 13px`, `var(--crm-muted)`）：`13×13` 下折角 + `Details`；折叠体用 `grid-template-rows: 1fr → 0fr`（`0.3s cubic-bezier(0.2, 0.9, 0.25, 1)`）。
     - 5 行键值对（`padding-top: 2px`，每行 `height: 31px; display: grid; grid-template-columns: 122px minmax(0, 1fr); align-items: center`）：左列 `14×14` 描边图标 + `13px` muted 标签（`gap: 8px`），右列 `14px` 值（`padding: 4px 6px; border-radius: 6px`）：
       - `Name` → `Nora Alvarez`
       - `Role` → `Founder and CEO at Verdant`
       - `Emails` → 链接蓝 `var(--crm-link)` `nora@verdant.co`（点击打开邮件撰写卡）
       - `Location` → `Portland, OR`
       - `Company` → `16×16` 翡翠绿同心圆徽（外 `#15803d` 内 `8×8` `#4ade80`）+ 虚底线 `Verdant`（`text-decoration: underline dotted var(--crm-border-strong); text-underline-offset: 4px`）
   - **可折叠 `Lists` 手风琴（`padding: 10px 16px 14px; border-bottom: 1px solid var(--crm-border)`）**：
     - 标题条（`height: 28px`, space-between）：左 `13×13` 下折角 + `Lists` + `18px` 计数徽标 `1`（`11px 500`, `border-radius: 5px`, `var(--crm-pill-bg)`）；右侧**两个** `24×24` 图标钮（斜向展开双箭头 `↗↙` 与 `+` 加号）。
     - 列表卡 `.crm-lcard`（`margin-top: 6px; border: 1px solid var(--crm-border); border-radius: 12px; padding: 12px 14px; gap: 8px`）：
       - 卡片标题 `Design Partners`（`14px 500`）；
       - 下方 3 行**无左侧文字标签**，均为**前置 `14×14` muted 图标 + 右侧值**（`display: flex; align-items: center; gap: 9px`）：
         1. 大楼图标 + `16×16` 翡翠绿同心圆徽 + 虚底线 `Verdant`
         2. 电话图标 + `(503) 555-0194`
         3. 空心星图标 + 5 颗可点蓝色评分星（`18×18` 按钮内 `14×14` 实心星，`gap: 4px`，默认 5/5 亮 `#2563eb`）
       - 底行（`margin-top: 2px`, space-between）：左 `Show all`（`13px` 按钮，点击展开附加阶段元数据），右 `13×13` 气泡图标 + `3`。

3. **右侧多标签详情区 `.crm-main`（`minmax(0, 1fr)`）**：
   - **标签栏 `.crm-tabs`（`height: 48px; padding: 8px 12px 0; gap: 2px; border-bottom: 1px solid var(--crm-border); position: relative`）**：
     - 5 枚标签钮（`height: 32px; padding: 0 10px; border-radius: 8px; gap: 6px; font-size: 13.5px; font-weight: 500`，**每个标签均带前置 `14×14` 描边 SVG 图标**），在 `Activity` 与 `Emails` 间插 `1×16px` 竖分隔线（`margin: 8px 6px 0; background: var(--crm-border-strong)`）：
       1. `Overview`（四方格图标；选中态填 `var(--crm-pill-bg)` `#f4f4f6`、文字 `var(--crm-fg)`）
       2. `Activity`（折线脉搏图标）
       3. *(竖分隔线)*
       4. `Emails`（信封图标 + 计数徽标 `184`）
       5. `Notes`（笔记加号图标）
       6. `Tasks`（勾选方框图标 + 计数徽标 `2`）
     - 底部 `2px` 实线滑块 `.crm-tab-ul`（`bottom: 0; height: 2px; background: var(--crm-fg); transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.25, 1), width 0.35s cubic-bezier(0.2, 0.9, 0.25, 1)`）精准对齐激活标签宽度与左偏移。
   - **内容滚动区 `.crm-scroll`（`padding: 20px 24px 28px`）— `Overview` 面板**：
     - 区块标题统一 `15px / 21px 500`，`margin: 0 0 12px`，带前置 `15×15` muted 图标（`gap: 7px`）；区块间 `.crm-block` `margin-top: 22px`。
     - **`Highlights`**：前带四方格图标；2 列网格 `.crm-hgrid`（`grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px`），三张卡均 `min-height: 96px; padding: 12px 14px 14px; border-radius: 12px; border: 1px solid var(--crm-border)`：
       - 通栏 **`Summary`** 卡（`grid-column: 1 / -1`，淡蓝洗底 `var(--crm-sum-bg)`）：`12.5px` 灰标 `Summary` + `margin-top: 8px` 正文（`14px / 21px`）：`Nora Alvarez is Founder and CEO at Verdant, a grid telemetry startup in the clean energy space who just closed a $7M seed round.`
       - 左卡 **`Upcoming`**：顶行左 `Upcoming`（`12.5px` 灰）+ 右 `14×14` 日历小图标；底行（`margin-top: 10px`）左 `Clean Tech Roundtable`（`14px 500`）+ `May 14, 10:30 AM`（`13px` 灰），右 `30×32px` 圆角 `7px` 描边日历撕页徽标（上 `THU` `8.5px 600` `#4f46e5`、下 `14` `13px 600`）。
       - 右卡 **`Company`**：顶行左 `Company`（`12.5px` 灰）+ 右 `14×14` 大楼小图标；底行左 `Verdant`（`14px 500`）+ `Seed · 28 people`（`13px` 灰），右 `26×26px` 翡翠绿同心圆徽（外 `#15803d` 内 `13×13` `#4ade80`）。
     - **`Activity >`**：脉搏图标 + `Activity` + `>` 跳转钮；圆角 `12px` 卡片 `.crm-feed`（`padding: 6px 14px`）内 3 行（每行 `min-height: 42px; padding: 8px 0; gap: 10px`），左侧 `1px` 竖连线（`left: 11.5px; top: 18px; bottom: 18px`）串联 `24×24` 手绘单线头像，**行尾不显示时间戳**：
       - **Owen Park** `made an` `outbound call`（目标词虚底线）
       - **Nora Alvarez** `attended a` `roundtable`
       - **Mina Patel** `attended an` `in-person review`
       - **卡片外侧下方**（`margin-top: 2px; padding: 10px 14px; gap: 8px`）放 `Show 24 more interactions` 按钮（前置 `13×13` 下折角图标，点击展开其余 3 条互动）。
     - **`Emails 184 >`**：信封图标 + `Emails` + `184` 徽标 + `>` 跳转钮；圆角 `12px` 列表卡 `.crm-elist`，每行 `.crm-erow`（`padding: 11px 14px; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; border-bottom: 1px solid var(--crm-border)`），左侧 `.crm-eleft` 为**严格上下两行块级堆叠**：
       - 上行 `.crm-esubj`（`14px / 19.6px 500`，未读行在标题**文字之后**紧跟 `6×6px` 蓝色未读圆点 `#3b82f6`）；下行 `.crm-esnip`（`margin-top: 2px; font-size: 13.5px; line-height: 19px; color: var(--crm-muted);` 单行省略）；右侧 `.crm-etime`（`margin-top: 10px; font-size: 12.5px; color: var(--crm-muted)`）：
       - 第 1 行（未读）：`Re: Seats for the analytics team` ● / `Looks great. Could you send over the 35 seat quote?` / 右 `10:14`
       - 第 2 行：`Pricing for Verdant` / `Hi Nora, here is the rollout tier we walked through...` / 右 `Yesterday`
       - 第 3 行：`Roundtable follow-up` / `Thanks for joining the session on Monday.` / 右 `May 6`（在 `760px` 高度内自然位于滚动区下方）
   - 其余标签完整可用：`Activity`（全部 6 条动态）、`Emails`（全部邮件列表并支持点击标记已读）、`Notes`（输入域 + `Save note` 追加笔记卡）、`Tasks`（3 项勾选清单，实时联动 `Tasks` 徽标数字）。

4. **右下角浮出式邮件撰写卡 `.crm-composer`**：点击 `Compose email` 或邮箱时从右下角弹入（`width: 432px; border-radius: 14px; padding: 12px 14px; transform 0.4s cubic-bezier(0.2, 0.9, 0.25, 1), opacity 0.3s`），含 `To`、`Subject`、正文区与 `Discard`/`Send` 按钮，发送后追加至 `Emails` 并递增计数。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect` + `display=swap`）：`Inter:wght@400;500;600`。
- `--crm-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名前缀 `.crm-*`、变量前缀 `--crm-*`（不使用其他模块前缀或通用命名）；凡对含冒号或逗号的数字规则开启 `tabular-nums`，必须附加注释 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
- **浅色主题（默认）**：`--crm-stage: #f7f7f8`、`--crm-surface: #ffffff`、`--crm-card: #ffffff`、`--crm-border: #ebebef`、`--crm-border-strong: #e2e2e8`、`--crm-fg: #1b1b1f`、`--crm-muted: #6b6b73`、`--crm-pill-bg: #f4f4f6`、`--crm-hover: #f7f7f9`、`--crm-link: #2563eb`、`--crm-star: #2563eb`、`--crm-star-off: #d4d4dc`、`--crm-cal-head: #4f46e5`、`--crm-unread: #3b82f6`、`--crm-sum-bg: linear-gradient(100deg, rgba(90, 130, 255, 0.07), rgba(90, 130, 255, 0) 60%), #ffffff`。
- **深色主题（`html[data-theme="dark"]` 或 `@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`）**：`--crm-stage: #0c0c0d`、`--crm-surface: #151517`、`--crm-card: #18181b`、`--crm-border: #242428`、`--crm-border-strong: #2e2e33`、`--crm-fg: #f3f3f5`、`--crm-muted: #a0a0a8`、`--crm-pill-bg: #1d1d20`、`--crm-hover: #1f1f24`、`--crm-link: #60a5fa`、`--crm-star: #60a5fa`、`--crm-star-off: #34343c`、`--crm-cal-head: #818cf8`、`--crm-unread: #60a5fa`、`--crm-sum-bg: linear-gradient(100deg, rgba(96, 138, 255, 0.08), rgba(96, 138, 255, 0) 60%), #18181b`。
- 仅通过 `?theme=light|dark` 与监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 事件控制双主题。

## 响应式、URL 定格参数与无障碍

- **桌面（`1440×900` / `1280×800`）**：舞台 `padding: 20px` 居中，`1180×760px` 外壳完整展示且零溢出。
- **窄屏（`<= 860px`，如 `390×844`）**：外壳 `height: auto; border-radius: 16px`，左右双栏转为单列上下堆叠，标签栏横向滚动不撑爆页面，`Highlights` 卡片单列，严保 `scrollWidth <= clientWidth`。
- **URL 参数**：`?person=0|1|2`、`?tab=overview|activity|emails|notes|tasks`、`?compose=1`、`?theme=light|dark`、`?static=1`（禁用过渡立即定格）。
- **封面截图**：`1280×800`（`@1x`）搭配 `?theme=light&static=1`。
- **键盘与降级**：标签支持 `ArrowLeft`/`ArrowRight`/`Home`/`End`，`Escape` 关闭邮件撰写卡，所有按钮具备清晰 `:focus-visible`，`prefers-reduced-motion: reduce` 关闭动效；全程纯 CSS 过渡、静止 `0` `requestAnimationFrame`。

English summary: A zero-dependency single-file HTML CRM Person Record Card (`Inter` 400/500/600 via Google Fonts, `.crm-*` / `--crm-*`, light `#f7f7f8`/`#ffffff` and dark `#0c0c0d`/`#151517` themes). The centered `1180×760` (`border-radius: 20px`) shell pairs a `48px` top bar (`×`, `22×22` prev/next buttons cycling 3 records, muted `1,412 of 48,920 in People`, `Dark`/`Light` toggle), a `400px` left sidebar (`padding: 16px 16px 14px` identity block with `44×44` monochrome line-art SVG portrait, default outline favorite star, `Nora Alvarez` `21px`, `Compose email` + 3 `32×32` action buttons; `grid-template-rows` collapsible `Details` with five `31px` rows and `Lists 1` with expand/`+` icons and `Design Partners` icon-led rows for `Verdant`, `(503) 555-0194`, and 5 interactive blue stars), and a right workspace with a `48px` icon-led tab bar (`Overview` pill + `2px` underline, `Activity`, divider, `Emails 184`, `Notes`, `Tasks 2`), `Highlights` (`Summary` blue wash, `Upcoming` + calendar icon & `THU 14` badge, `Company` + building icon & `26×26` emerald orb), vertical-line `Activity` feed without trailing timestamps plus external `Show 24 more interactions` toggle below the card, two-line stacked `Emails` rows (subject + trailing unread blue dot above muted snippet), and a bottom-right floating composer sheet. Captured at `1280×800` (`@1x`) with `?theme=light&static=1`.
