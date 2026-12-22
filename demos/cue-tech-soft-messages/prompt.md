# Prompt

> 技法参考 Cue 组件 Soft Messages（https://www.cuedesign.space/?c=cue396），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张大圆角柔和双栏私信卡片（桌面 `1080×680`，手机窄屏自动切换为单栏列表 ↔ 对话页）。左侧为会话列表、`/` 快捷搜索框、`All / People / Groups` 胶囊筛选与 `New chat` 入口；右侧为当前对话流，包含三张扇形错落叠放的原创艺术插画卡（悬停展开）、天蓝发出气泡与暖灰收到气泡、底部附件与输入栏；点击扇形图组或 `New chat` 会在卡片内部覆起整张柔和毛玻璃浮层（照片灯箱与新建会话弹窗），点右上角放大镜展开聊天内高亮搜索条。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400 / 500（带 `preconnect`、`display=swap`，唯一外部依赖），字体栈 `Inter, system-ui, sans-serif`，`body` 设 `-webkit-font-smoothing: antialiased`。

- **浅色主题（默认）**：舞台 `#f3f3f1`；卡片 `#ffffff`、外边框 `1px solid #ebebe8`、内分隔线 `1px solid #f0f0ed`；主文字 `#141414`；预览正文 `#8a8a86`；次要文字 `#9b9b97` / `#a3a3a0`；弱化文字（未读总数、时间戳、`Today`）`#b4b4b0`；强调天蓝 `#38a9f5`（激活标签、发出气泡、未读圆点、发送钮）；浅灰底（搜索框、收到气泡）`#f4f4f2`；未激活标签 `#f6f6f4`；选中会话行 `#f3f3f1`；在线绿点 `#22c55e`；卡片内浮层遮罩 `rgba(255, 255, 255, 0.86)` + `backdrop-filter: blur(12px)`。
- **深色主题（`@media (prefers-color-scheme: dark)`）**：舞台 `#0e0e0f`；卡片 `#171719`、外边框 `#27272b`、内分隔线 `#232327`；主文字 `#f2f2f0`；预览 `#9a9aa0`；次要 `#7d7d84`；弱化 `#626269`；浅灰/选中行 `#232327`；未激活标签 `#202024`；强调天蓝 `#38a9f5`；浮层遮罩 `rgba(23, 23, 25, 0.86)` + `backdrop-filter: blur(12px)`。

## 结构与数值（桌面 1440 与手机 390，零横向滚动）

- 舞台：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 48px 24px;`（`< 720px` 改为 `padding: 20px 16px`）。
- 主卡片 `.shell`：`position: relative; display: flex; width: min(1080px, 100%); height: 680px; border-radius: 28px; border: 1px solid var(--border); background: var(--card); overflow: hidden;`
- **左侧会话栏 `<aside>`（宽 `310px`，`border-right: 1px solid var(--divider)`，`< 720px` 满宽单栏）**：
  - 顶栏：`padding: 26px 22px 14px; display: flex; align-items: baseline; justify-content: space-between;`
    - 标题 `Messages 6`：`26px / 400`、字距 `-0.6px`（右侧未读总数 `6` 用弱化色，打开未读会话时实时递减）。
    - `New chat` 钮：`16px / 400`、`padding: 4px 0`、底边 `1px solid var(--ink)`。
  - 搜索栏：`height: 42px; margin: 0 18px; padding: 0 8px 0 15px; border-radius: 21px; background: var(--soft); gap: 10px;`；左 14px 放大镜图标，中 `13.5px` 输入框（`placeholder="Search"`），右 `/` 键帽（`11px`、`padding: 3px 7px`、`border-radius: 8px`、白底 1px 边）。
  - 筛选标签（`role="tablist"`）：`padding: 14px 18px 8px; gap: 6px;`。3 个 `32px` 高胶囊钮（`padding: 0 13px; border-radius: 16px; font-size: 16px; gap: 6px`）：`All 9`（默认激活，天蓝底白字 + `rgba(255,255,255,0.55)` 11px 计数）、`People 6`、`Groups 3`。
  - 会话列表（`padding: 6px 12px 14px`）：9 条会话（6 人 + 3 群，初始 6 条未读），每行高 `62px`、`padding: 11px 12px; border-radius: 16px; gap: 12px`；选中行底 `#f3f3f1`。内含 `40×40` 圆形原创 SVG 头像（在线右下角带 `10×10` 绿点 + `2px` 行底色描边）、上行姓名（`14px / 500`）+ 时间（`11px` 弱化色）、下行单行截断预览（`12.5px` `#8a8a86`）+ 未读 `7×7` 天蓝圆点。
- **右侧对话区 `<section>`（`flex: 1; min-width: 0; display: flex; flex-direction: column`）**：
  - 顶栏：`height: 78px; padding: 0 24px; border-bottom: 1px solid var(--divider); display: flex; align-items: center; gap: 12px`。移动端左侧显 `34×34` 返回钮；38×38 头像 + 名称（`15px / 500`）与 `6×6` 绿点 `Online`（`12px`）；最右 `34×34` 放大镜钮切换聊天内搜索条（高 `46px`，输入即用淡蓝 `<mark>` 高亮匹配文本）。
  - 消息流（`flex: 1; overflow-y: auto; padding: 16px 24px 12px; display: flex; flex-direction: column`）：
    - 居中 `Today`（`11px` 弱化色，`margin: 10px 0`）。
    - **扇形三图叠卡按钮**（`width: 236px; height: 196px; align-self: flex-end; position: relative`）：3 张约 `124×148px`、`border-radius: 16px`、`border: 3px solid var(--card)` 的原创风格统一编辑风 SVG 插画卡，分别旋转 `-8deg`、`4deg`、`11deg`（`transition: transform 0.5s cubic-bezier(0.2, 0.9, 0.25, 1)`，悬停向外舒展扇开）。
    - 发出气泡：右对齐，`background: #38a9f5; color: #fff; padding: 10px 15px; border-radius: 20px 20px 6px 20px; font-size: 14px; line-height: 1.45; max-width: 72%`；下方右对齐 `10.5px` 弱化时间戳（`11:02 am`）。
    - 收到气泡：左对齐，`background: var(--soft); color: var(--ink); padding: 10px 15px; border-radius: 20px 20px 20px 6px; font-size: 14px; line-height: 1.45`；下方左对齐 `10.5px` 时间戳（`11:20 am`）。
  - 底部输入栏（`padding: 10px 24px 20px; display: flex; align-items: center; gap: 8px`）：左 `36×36` `+` 附件钮（点击在输入框上方挂载 `48×48` 缩略图与移除钮）；右 `50px` 高大胶囊（`padding: 6px 6px 6px 18px; border-radius: 24px; border: 1px solid var(--border)`）含 `Write a message` 输入与 `36×36` 天蓝圆形向上箭头发送钮（空态 `opacity: 0.35`）。发送后出现 3 点跳动输入指示并自动回复一句简短消息。
- **两套卡片内毛玻璃浮层（`position: absolute; inset: 0; z-index: 20; background: var(--overlay); backdrop-filter: blur(12px)`）**：
  1. **照片灯箱**：点扇形图组打开，居中 `390×390` 圆角 `22px` 大图展示框（`scale(0.94→1)` `0.3s`），底部 `‹` `3 / 3` `›` 翻页（支持键盘 ←/→ 与 Esc/点背景关闭）。
  2. **新建会话卡**：点 `New chat` 打开，居中 `320px` 圆角 `22px` 白卡，标题 `Start a chat`（`20px`）+ 3 位新联系人（`Soren Lind`、`Kiran Patel`、`Rohan Gill`），点击即创建会话并关闭。

## 原创英文数据、快捷键与 URL 参数

- 默认打开第 1 条会话 `Owen Park`（在线、已读）：发出 `Here are the prints from Sunday. Which frame should we keep?`（上方附 3 张扇形原创插画卡），对方回 `The center one, easily.` 与 `Could you export the full size?`。其余 8 条会话为 `Priya Nair`、`Design desk`、`Tariq Vance`、`Clara Holm`、`Sunday loop`、`Mateo Cruz`、`Nadia Chen`、`Press guild`，全部用原创几何/编辑风 SVG 头像（零外链图片）。
- 快捷键：按 `/` 聚焦侧栏搜索，`Esc` 关闭浮层或搜索条；所有可聚焦控件配 `2px solid #38a9f5` `:focus-visible`。`prefers-reduced-motion: reduce` 关闭扇形展开与浮层缩放过渡。
- URL 参数：`?state=default|lightbox|newchat|find`（默认 `default`）。`preview.png` 用 `1280×800` 视口（1×）配 `?state=default`。

English summary: a soft rounded two-pane messaging card (`1080×680`, `border-radius: 28px`, responsive single-pane toggle `< 720px`) with a `310px` sidebar (`Messages 6`, underlined `New chat`, `/` search pill, `All 9 / People 6 / Groups 3` blue-active filter tabs, 9 conversations with original SVG avatars, online green dots and unread blue dots) and a chat pane featuring a 3-card fanned SVG illustration stack (`-8deg`, `4deg`, `11deg`, expanding on hover), sky-blue `#38a9f5` outgoing bubbles, warm-gray `#f4f4f2` incoming bubbles, attachment preview and live typing/reply composer. Clicking the photo stack or `New chat` raises full-card frosted-glass (`rgba(255,255,255,0.86)` + `blur(12px)`) overlays (3-slide lightbox with `‹ 3 / 3 ›` pager and `Start a chat` picker), while the header magnifier reveals an inline highlighting chat search bar. Supports light/dark themes, keyboard navigation, `prefers-reduced-motion`, and `?state=default|lightbox|newchat|find`.
