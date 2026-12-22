# Prompt

> 技法参考 Cue 组件 Group Sheet（https://www.cuedesign.space/?c=cue377），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖，零外链头像/图片）：一个简洁的群组空间页面与响应式群组管理弹层。页面顶栏有组名下拉按钮，下方是通知胶囊，中部为空态提示；点击组名或通知胶囊时，同一套弹层容器在**桌面端（`> 640px`）**以居中弹性模态卡片浮现，在**移动端（`≤ 640px`）**自动变身为带顶部抓手、支持跟手下滑关闭的悬浮底部抽屉。群组弹层内支持就地编辑群组名、成员行内展开操作（设管理员/移除），以及无缝切换邀请链接和离开确认子视图。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）加载 `Inter` 字重 `400`、`500`；字体栈 `Inter, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 浅色主题（默认）：
  - 页面背景 `#f2f2f4`；弹层 / 通知胶囊 `#ffffff`；次级按钮底 `#f2f2f4`（悬停 `#e7e7ec`）；成员列表 / 子面板浅底盒 `#f7f7f8`（行间分隔 `1px solid rgba(17,17,20,0.06)`）；
  - 头像与封面占位圆/方 `#e4e4e8`；移动端抓手条 `#dcdce0`；遮罩层 `rgba(17, 17, 20, 0.32)`；
  - 主文字 `#111114`；次文字 `#8a8a90`；空态正文 `#77777f`；通知计数 `#55555c`；
  - 语义状态点：橙 `#f79009`（Pending）、绿 `#12b76a`（Joined）、蓝紫 `#4f5ee8`（Admin）；危险红 `#e5484d`；
  - 焦点环 `:focus-visible`：`2px solid #4f5ee8`，`outline-offset: 2px`。
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 页面 `#101013`；弹层 / 通知胶囊 `#1c1c20` 配 `1px solid rgba(255,255,255,0.08)`；次级按钮 `#27272c`；列表浅底 `#232328`（分隔线 `rgba(255,255,255,0.07)`）；
  - 头像占位 `#323238`；抓手条 `#45454d`；遮罩 `rgba(0,0,0,0.56)`；
  - 主文字 `#f3f3f6`；次文字 `#9696a0`；行内白钮改 `#2e2e34`；主黑胶囊改 `#f3f3f6` 字 `#111114`。

## 页面骨架与响应式弹层数值（1440×900 与 390×844）

- 应用壳：`min-height: 100dvh; padding-top: 16px; display: flex; flex-direction: column; align-items: center;`
  - 顶栏：`width: min(760px, 100%); height: 48px; padding: 0 20px; display: flex; align-items: center; justify-content: space-between;`
    - 左：`36×36` 用户轮廓图标（`23×23` 自绘 SVG，`#77777f`）；
    - 中：组名按钮 `Design club` + `14×14` 向下箭头（`18px/500`，字距 `-0.18px`，`padding: 6px 8px; gap: 5px; border-radius: 10px`）；
    - 右：`36×36` 三点装饰（3 枚 `4×4` 圆点 `#8a8a90`，`gap: 3.5px`）。
  - 通知胶囊：`margin-top: 18px; width: min(560px, calc(100% - 32px)); height: 52px; padding: 0 14px 0 16px; border-radius: 16px; background: var(--surface); display: flex; align-items: center; justify-content: space-between; font-size: 15px;`
    - 左：`You have new updates`；右：`17×17` 铃铛图标 + 数字 `3` + `14×14` 右箭头（`gap: 6px`，`#55555c`）。
  - 空态区：`margin-top: 226px; padding: 0 24px; text-align: center;`；标题 `Nothing posted just yet`（`18px/500`，字距 `-0.18px`）；`margin-top: 8px` 正文两行 `Check back soon for fresh drops` / `or nudge your circle`（`14.5px/21px`，`#77777f`）。
- 遮罩层：`position: fixed; inset: 0; background: var(--scrim); opacity: 0; pointer-events: none; transition: opacity 0.26s; z-index: 20;`（仅当 `pointerdown` 与 `pointerup` 均落在遮罩时关闭）。
- 自适应弹层 `.gsw-sheet`（`role="dialog" aria-modal="true"`）：
  - **桌面端（`> 640px`）**：`position: fixed; left: 50%; top: 50%; width: 420px; border-radius: 28px; padding: 10px 16px 18px; background: var(--surface); z-index: 30;`；抓手条 `38×5`（`margin: 0 auto 18px`）设 `opacity: 0` 保留留白；闭合 `translate(-50%, -44%) scale(0.95); opacity: 0` → 开启 `translate(-50%, -50%) scale(1); opacity: 1`，`transition: transform 0.42s cubic-bezier(0.2, 0.95, 0.25, 1.02), opacity 0.25s`。
  - **移动端（`≤ 640px`）**：`left: 8px; right: 8px; bottom: 8px; top: auto; width: auto; border-radius: 34px; padding: 9px 14px 24px;`（390 宽屏 `374×446`）；抓手条 `38×5` 圆角 `3px` 可见（`#dcdce0`）；闭合 `translateY(104%)` → 开启 `translateY(0)`；支持抓手区域向下拖拽超过 `72px` 松手关闭、未达阈值弹回。

## 弹层内部视图与交互

- **群组顶部区（群组 / 邀请 / 离开共用）**：
  - `76×76` 居中圆形占位底（`#e4e4e8`）；
  - `margin-top: 12px` 组名行（高 `36px`，居中，`gap: 8px`）：展示态显示 `Design club`（`26px/400`，字距 `-0.624px`）与 `29×29` 铅笔按钮（`17×17` SVG，`#8a8a90`）；点铅笔切为 `220px` 宽居中透明 `<input>`（底边 `1px solid`），全选聚焦，回车/失焦保存并同步顶栏与邀请链接，`Esc` 还原。
- **默认群组视图（桌面高 `441px`）**：
  - 操作行（`margin-top: 20px; gap: 8px; height: 48px`）：左 `Invite friends` 胶囊按钮（`flex: 1; padding: 0 16px; gap: 10px; border-radius: 16px; background: var(--btn-bg); 16px/500`，20×20 user-plus SVG）；右 `48×48` 离开方形圆角钮（`border-radius: 16px`，20×20 log-out SVG）。
  - 成员列表盒（`margin-top: 10px; padding: 0 14px; border-radius: 20px; background: var(--list-bg)`）：含 3 位成员（每行 `padding: 11px 0; gap: 12px`，`40×40` 圆头像、姓名 `16px/500`、状态 `14px` 配 `6×6` 圆点、右 `34×34` 三点钮）：
    1. `Clara Vance` — 橙点 `#f79009` + `Pending sign up`
    2. `Miles Cho` — 绿点 `#12b76a` + `Joined 2 days ago`
    3. `Nadia Park` — 蓝紫点 `#4f5ee8` + `Admin`
  - 点击成员行 `...` 钮，在下方以 `grid-template-rows: 0fr → 1fr`（`0.28s cubic-bezier(0.2, 0.8, 0.2, 1)`）展开行内操作（`margin-left: 52px; gap: 8px`）：两枚 `36px` 高圆角 `10px` 白底按钮 `Make admin`（或 `Remove admin`）与红字 `Remove`，操作即时生效。
- **邀请子视图（桌面高 `376px`）**：圆角 `20px` 浅底盒内展示 `Invite with a link`（`17px/500`）、`Anyone with this link can join the group.`（`14.5px/20px`）、白色圆角链接条（高 `48px`，含 `join.app/design-club` 与 `84×38` 黑底白字 `Copy` 钮，点击变 `Copied` 2s）及 `< Back` 返回钮。
- **离开确认子视图（桌面高 `353px`）**：浅底盒内展示 `Leave this group?`、说明两行与等宽双钮（高 `46px`、圆角 `14px`）：`Stay`（白底黑字）返回，`Leave`（红底 `#e5484d` 白字）关闭弹层。
- **通知分享弹层（点通知胶囊打开，桌面高 `294px`）**：居中 `100×100` 圆角 `18px` 封面占位、`Midnight Sun Loop`（`21px/26px 500`，字距 `-0.294px`）、`Harbor Pines`（`16px #8a8a90`），底部左右两端 `Cancel`（浅灰胶囊，高 `46px` 圆角 `23px`）与 `Share`（黑底白字胶囊，点击切 `Shared`）。
- 键盘与降级：弹层打开时背景设 `inert`，`Escape` 优先退出编辑/子视图再关闭并归还焦点；`prefers-reduced-motion: reduce` 取消弹性缩放位移，改为 `0.15s` 淡入淡出。
- URL 截图参数：`?sheet=closed`、`?sheet=group`、`?sheet=member`、`?sheet=invite`、`?sheet=leave`、`?sheet=notif`。

English summary: a responsive group workspace and adaptive sheet on `#f2f2f4` (dark `#101013`) using Inter 400/500 with zero external images. The page features a 760px top bar (`Design club` dropdown trigger), a 560×52 notification pill (`You have new updates` + bell `3`), and a centered empty state. Opening either sheet presents a centered 420px rounded-28 modal on desktop (`>640px`, spring `0.42s cubic-bezier(0.2, 0.95, 0.25, 1.02)`) that adapts into a floating rounded-34 bottom sheet (`8px` inset, visible `38×5` drag handle with swipe-to-dismiss) on mobile (`≤640px`). Inside the group sheet: 76px avatar placeholder, inline-editable 26px title, `Invite friends` + leave action row, and a `#f7f7f8` member list (`Clara Vance`, `Miles Cho`, `Nadia Park` with 6px status dots and grid-row `0fr→1fr` expandable `Make admin`/`Remove` actions), plus seamless Invite link, Leave confirmation, and Notification share sub-views. Capture uses `?sheet=group` at `1280×800`.
