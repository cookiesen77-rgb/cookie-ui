# Prompt · 可展开的分享卡

> 技法来源：Cue Kit「Expandable Share Card」（MIT）。借鉴的是「公开 / 私有开关驱动 `grid-template-rows: 0fr → 1fr` 展开邀请区 + 多 token 邮箱输入 + 已共享列表二次展开」。

做一个单文件 HTML（不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`，`display=swap`，配 preconnect——原作所在站点只加载这两档，600/700 的文字由浏览器从 500 合成加粗，照此才能逐像素一致）。

## 字体与基线

- body `margin: 0; font: 16px/1.5 Inter, system-ui, sans-serif`；下面未写行高的文字都继承 1.5。所有 `<button>` 重置为 `padding: 0; border: 0; background: none; font: inherit; color: inherit; line-height: inherit`。
- 页面根容器 `min-height: 100vh`，flex 水平垂直居中，背景 `#fafafa`。

## 配色（跟随系统主题）

| 角色 | 浅色 | 深色 |
|---|---|---|
| 页面 / 卡片 / 卡片描边 | #fafafa / #fff / rgb(0 0 0/.04) | #0b0b0c / #161618 / rgb(255 255 255/.06) |
| 主字 / 次字 / 淡字 | #111827 / #6b7280 / #9ca3af | #f3f4f6 / #9ca3af / #6b7280 |
| 访问权限条底 / 图标盒 | #f4f4f7 / #fff | #202024 / #2a2a2f |
| 描边 / 聚焦描边 | #e5e7eb / #d1d5db | #2e2e33 / #3f3f46 |
| 开关开 / 关 | #111827 / #d1d5db | #f3f4f6 / #3f3f46 |
| 悬停底 | #f3f4f6 | #26262b |
| 主按钮底 / 悬停 / 字 | #111827 / #000 / #fff | #f3f4f6 / #fff / #111827 |
| 危险字 / 危险悬停底 | #ef4444 / #fef2f2 | #ef4444 / rgb(239 68 68/.12) |
| 头像底 / 字 | #e0f2fe / #0369a1 | #0c4a6e / #bae6fd |

卡片阴影浅色 `0 12px 32px rgb(0 0 0/.05), 0 2px 8px rgb(0 0 0/.02)`，深色 `0 12px 32px rgb(0 0 0/.5)`。

## 结构（自上而下）

- 卡片：宽 400px（`max-width: 100%`）、内边距 24px、圆角 16px、1px 描边。
- 标题「Share」：18px / 700 / 字距 -0.2px，下边距 16px。
- 访问权限条：flex 居中，内边距 8px 12px 8px 8px，圆角 14px，下边距 12px。
  - 图标盒 40×40、圆角 10px、`0 2px 6px rgb(0 0 0/.04)`，内放 20px 地球线框图标（描边 1.5，次字色）。
  - 中间（左距 12px、`flex: 1`）：「Anyone」14px / 600、下距 2px；「Everyone with link can access」12px 次字色。
  - 右侧开关：`<button role="switch" aria-checked>`，44×24、圆角 12px；白色圆钮 20×20 位于 top/left 2px，阴影 `0 2px 4px rgb(0 0 0/.2)`，开时 `translateX(20px)`；圆钮 transform 400ms `cubic-bezier(.22, 1, .36, 1)`，底色 300ms ease。用 `::before` 外扩命中区。默认「开」（公开）。
- 链接行：两端对齐，左右内边距 4px。左「example.com/team/note/453」13px 淡字、单行省略；右复制按钮：内边距 4px、圆角 6px、16px 复制图标（描边 2），悬停字变主字色、底变悬停底；点击写入剪贴板，图标换成绿色 `#10b981` 对勾 2 秒后还原（剪贴板被拒绝时不变）。
- **邀请区**：外层 `display: grid; grid-template-rows: 0fr; opacity: 0`，开关关闭（私有）时 `1fr; opacity: 1`；grid-template-rows 400ms 同上曲线、opacity 300ms ease；收起时 `visibility: hidden` 延迟 400ms，防止隐藏内容被 Tab 到。内层 `min-height: 0`，`padding-top` 0 → 24px（400ms ease），overflow 可见。关闭开关后焦点移到输入框。
  - 「Invite」14px / 600、下距 12px。
  - 输入框容器：flex、可换行、居中，`min-height: 40px`，内边距 4px，1px 描边、圆角 10px，`0 1px 2px rgb(0 0 0/.02)`；`:focus-within` 描边换聚焦色。依次是：左侧 16px「加人」线框图标（左右各 10px 内边距、淡字色）；token 列表（flex、换行、间距 6px）；原生输入框（`flex: 1; min-width: 120px`、内边距 8px 0 8px 4px、13px、无边框无轮廓、占位「Enter email to share」，有 token 时占位清空）；「Invite」主按钮（`margin-left: auto`、内边距 8px 14px、圆角 8px、13px / 600、左侧 14px 实心纸飞机图标、间距 6px，按下 `scale(.96)` 100ms）。
  - token：白底、1px 描边、圆角 20px、内边距 2px 8px 2px 2px；左 20px 圆形头像（头像底色 + 首字母、8px / 600、右距 6px），名字 13px / 500 右距 4px，最后 14px 叉号按钮（淡字色，悬停变危险色）。入场 `scale(.9)→1` + 透明度，200ms `cubic-bezier(.34, 1.56, .64, 1)`。
  - 已共享列表：同样的 0fr → 1fr 外壳（有用户时展开），内层 `overflow: hidden`，padding-top 0 → 16px；列表纵向间距 8px。每张用户卡：内边距 12px、1px 描边、圆角 12px、`0 1px 3px rgb(0 0 0/.02)`；左 36px 圆形头像（2px 头像底色描边、首字母 12px / 600、右距 12px），中间名字 14px / 600（下距 2px）与邮箱 12px 次字色（都单行省略），右侧「Remove」13px / 500 危险色、内边距 6px、圆角 6px、悬停危险底。入场 `translateY(-10px)→0` + 透明度 300ms 回弹曲线，第 i 张延迟 i × 50ms。

## 交互

- 输入框 Enter 或逗号：把去空格后的值变成 token（输入法组字时不响应）；输入为空时 Backspace 删最后一个 token。
- 显示名：有 @ 取 @ 前一段，按 `.` `_` `-` 拆词、每词首字母大写（`maya.lee@example.com` → `Maya Lee`）；没有 @ 就首字母大写。头像取各词首字母（最多 2 个），不请求任何外部头像服务。
- Invite：先把输入框里未提交的文字也变成 token，然后所有 token 移入已共享列表、清空 token。Remove 删除该用户，列表为空时收起。
- 焦点：所有按钮 `:focus-visible` 2px 主字色描边、偏移 2px。

## 边界

- `prefers-reduced-motion: reduce`：去掉所有过渡与入场动画。
- URL 参数 `?state=invite`：打开即切到私有，已共享列表里有 `maya.lee@example.com`，输入框里有一个 `sam` token（截图用）。
