# Prompt

> 技法参考 Cue 组件 Brushable Audit Log Timeline（https://www.cuedesign.space/?c=cue275），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外无依赖）：一个工作区「操作日志」页（主标题精确写作 sentence case **`Activity log`**）。顶部是三天 × 24 小时的密度条，在条上横向拖选一个时间窗，下方按天分组的列表就只留下窗内的记录；头像、「只看标记」开关、搜索框、点实体名「跟随」同时筛列表和密度条。行可展开看「旧值（划掉）→ 新值」并撤销。人物、条目、文案自拟（英文），共 16 条、分布在「某日期（如 `Mar 14`）/ `Yesterday` / `Today`」三天，其中 **Today 5 条**（09:00–10:59，当前时刻设在 Today 11:05，默认初始展开第 2 条，被筛掉时自动收起）、**Yesterday 6 条全部落在 10:00–18:59 之间**（即小时序号 `34–42` 内精确命中 6 条，且其中 3 条带 Flagged、某小时如 14:00 占 2 条以呈现 80% 高柱）、**第 1 天 5 条**（09:00–19:59，其中 1 条 Flagged）。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400 / 500（`display=swap`，唯一外部依赖），字体栈 `Inter, system-ui, sans-serif`，`body` `-webkit-font-smoothing: antialiased`。

页面 `#f3f3f2`（深色主题只换页面 `#0e0e0f`，卡片保持浅色）；卡片白、边 `#eeeeec`；悬停 / 展开底 `#fafaf9`；按钮悬停 `#f6f6f4`；主文字 `#18181a`；正文 `#55555b`；次要 `#9a9a9f`；头像字 `#3a3a40`；空条与开关轨道 `#d6d6d9`；标记橙 `#e5602f`；强调蓝 `#3d50e8`（焦点、搜索命中、清空、刷选框）；旧值红 `#c93a3a`；新值绿 `#1f9d55`；四个人的头像底 `#e9ecfd` / `#fbeee6` / `#e6f4ec` / `#f3e9f8`，代理（agent）头像底 `#18181a` 白色星芒图标。

## 结构与数值（任意桌面宽如 `1024×640` / `1440`，卡片无外边距满铺视口宽）

- 页面与卡片：`html, body { margin: 0; padding: 0; }`，卡片 `.log` **无外边距、无 `max-width`、不加页面四周留白**，直接满铺视口宽（仅四个 18px 圆角外缘露出 `#f3f3f2` 页面底色）；内边距 `padding: 24px 24px 10px`、1px 边、圆角 18px、13.5px。
- 头部：flex 两端、顶对齐、`gap: 16px`。标题精确写作 **`Activity log`**（小写 `l`），30px / 1.1、字重 400、字距 -0.03em；副标题 12.5px 次要色、`margin-top: 10px`。右边「Export」按钮：高 34px、`padding: 0 12px`、1px 边、圆角 10px、`gap: 7px`、14px 下载图标；`transition: background .15s, transform .12s`，悬停换底，按下 `scale(.97)`。点了下载当前可见条目的 CSV。
- 工具行：`margin-top: 20px`，flex 可换行、`gap: 10px 18px`、居中。
  - 搜索：`flex: 1 1 220px`，输入框高 36px、`padding: 0 12px 0 34px`、1px 边、圆角 10px，左 11px 处 14px 放大镜（次要色）；聚焦时只把边框换成强调蓝（`.15s`），不加 outline。
  - 头像组：`gap: 4px`，每个 28px 圆形按钮（10px / 500、字距 0.02em），`transition: transform .2s cubic-bezier(.3,1.5,.5,1), opacity .2s`；悬停和选中上移 2px；选中一个后其余 `opacity .35`，再点取消。
  - 开关「Flagged only」：`role="switch"`，13px 正文色、`gap: 9px`；轨道 30×18 圆角 99px，`transition: background .2s`；14px 白圆点距边 2px，打开时轨道变橙、圆点 `translateX(12px)`（`.25s cubic-bezier(.3,1.4,.5,1)`）。
- 密度条：`margin-top: 20px`、不可选中文字、`touch-action: none`。三列等宽 `gap: 10px`；每天上面 11.5px 次要色日期（`margin-bottom: 8px`），下面 24 根条：flex 底对齐、`gap: 2px`、高 34px，每根 `flex: 1`、圆角 1.5px、`cursor: crosshair`。
  - 高度：该小时没记录 12%，有记录 `min(100%, 40% + 20% × 条数)`；有记录黑、含标记操作橙；今天当前小时之后的空条 `opacity .35`。`transition: height .4s cubic-bezier(.3,1.3,.5,1), background .2s, opacity .2s`。
  - 首次出现每根 `.5s cubic-bezier(.2,.8,.2,1) both` 从 `scaleY(0)`（底部为原点）长出，按序号错峰 6ms。
  - 拖选：按下记住起点小时，移动时实时更新；时间窗框绝对定位，左右各比首尾两根条多 4px，上比条区高 6px、下多 4px，1px `rgba(61,80,232,.45)` 边、圆角 6px、`rgba(61,80,232,.08)` 底，出现时 `.15s` 淡入；窗外的条 `opacity .25`。键盘：密度条可聚焦，←/→ 选单个小时，Shift+←/→ 扩窗，Esc 清除。
  - 条下提示行：`margin-top: 10px`、`min-height: 22px`、12px 次要色，flex 两端。默认一句操作说明；有时间窗 `[a, b]`（含首尾小时槽）时，终点标注按**右开边界 `b + 1`** 显示整点（槽 `71` 的终点写作 `24:00`），例如 `?brush=34-42`（Yesterday 10 点槽到 18 点槽）显示「**Yesterday 10:00** to **19:00** · 6 edits」（与起点同一天时省略终点日期，粗体 500 主文字色）；跟随实体时显示「Tracking **实体** ⓧ」（`gap: 8px`，20px 圆形 ⓧ 按钮取消跟随，`.2s` 淡入）。任一筛选生效时右侧出现强调蓝「Clear all」。
- 列表：`margin-top: 8px`，按 Today / Yesterday / 日期 分组，组头 sticky 置顶（白底、`padding: 12px 0 8px`、底边 1px、12px / 500 正文色，右侧次要色「N edits」）。分组和每行外面都包一层 `display: grid` 的折叠层：显示 `grid-template-rows: 1fr`，筛掉 `0fr` + `opacity: 0`（`.38s cubic-bezier(.2,.8,.2,1)`、`opacity .3s`），里层 `min-height: 0; overflow: clip`（不能用 hidden，否则 sticky 失效），筛掉的设 `inert`。
  - 行：底边 1px；行内 grid `44px 28px 1fr auto 24px`、`gap: 12px`、`min-height: 54px`、`padding: 8px 6px`、圆角 10px，悬停底色。整行盖一个透明 `button`（绝对定位铺满，`aria-label` 为整句、`aria-expanded`）负责展开；句子 `pointer-events: none`，只有实体名按钮 `pointer-events: auto; z-index: 1`。
  - 时间 12.5px 等宽数字次要色；28px 头像；句子 13.5px / 1.45 正文色，人名 500 主文字色，「(you)」次要色，实体名 500 主文字色、底部 1px 下划线用 `background-size` 0%→100%（`.25s`）悬停画出，点它进入「跟随」；标记行右侧 12px 橙色「Flagged」前带 6px 圆点；最右 14px 下箭头，展开时转 180° 并变主文字色（`.3s cubic-bezier(.2,.8,.2,1)`）。
  - 展开区：同样的 0fr↔1fr 折叠（`.42s`），一次只开一行，展开行底色 `#fafaf9`（`.25s`）。内容 `margin: 0 6px 16px 90px`，grid `1fr auto`、`gap: 14px 24px`、底对齐：
    - 差异表 grid `repeat(4, max-content)`、`gap: 9px 14px`、13px：字段名次要色 / 旧值红色带 1px 删除线（`::after` 在 52% 高处，从左往右 `scaleX(0→1)` `.35s cubic-bezier(.65,0,.35,1)`，延迟 .15s + 行序 × 60ms；文字本身 `.3s` 淡入）/ 16px 宽、左对齐的「→」/ 新值 500 绿（`.35s cubic-bezier(.2,.8,.2,1)` 从左 6px 淡入，延迟 .3s + 行序 × 60ms）。旧值为空时显示次要色「—」、不划线。
    - 右侧（可撤销的条目）「Revert」按钮：高 30px、`padding: 0 11px`、圆角 9px、1px 边、12.5px、13px 撤销图标。
    - 最后一行跨两列：12px 次要色来源说明（12px 图标：电脑 / 手机 / 机器人 / 钥匙）。
  - 撤销：原行句子 `opacity .55` 并在句尾加 12px 次要色「Reverted」；按钮位置换成 12.5px 绿色「已撤销，撤销记录在最上面」，前面 13px 对勾 `pathLength=1` 从 1 画到 0（`.45s`，延迟 .05s）。Today 组顶部插入一条「(you) restored 实体 (undoing … from today 10:15)」的新记录，差异表新旧对调；它的折叠层 `.5s` 从 `0fr` 透明展开，行底 2s 内从 `rgba(61,80,232,.08)` 保持到 35% 再淡到透明；对应小时的密度条随之长高。
  - 空结果：居中 `padding: 30px 0` 次要色一句 + 「Clear all」。
- 页脚：`padding: 14px 6px 6px`、12px 次要色，左「**N** of 16 edits shown」（数字 500 主文字色、等宽），右「Stored for 90 days」。
- 所有按钮 `:focus-visible` 2px 强调蓝描边、`outline-offset: 2px`。

## 响应式、减少动态、调试

- `max-width: 640px`：标题 24px；Export 只剩图标（40px 宽）；密度条列间距 6px、条间距 1px、高 28px；行改为 `40px 1fr 14px`、`gap: 10px`、`padding: 10px 4px`，隐藏行内头像和「Flagged」；展开区单列、左边距 54px（Revert 独占一行）。无横向滚动。
- `prefers-reduced-motion: reduce`：卡片内所有动画和过渡关闭。
- URL 参数直接进入状态：`?brush=起-止`（0–71 小时序号）、`?flagged`、`?person=缩写`、`?q=词`、`?follow=实体名`、`?revert=1`。

English summary: a full-width activity log card with a 3-day × 24-hour density strip (empty hours 12% tall, busy hours 40% + 20% per edit, orange when any edit is flagged). Dragging across it draws a soft blue window and collapses list rows outside it via `grid-template-rows` 1fr↔0fr (0.38s `cubic-bezier(.2,.8,.2,1)`); avatar, flagged switch, search (blue `<mark>` hits) and click-to-track entity names filter both list and strip. Rows expand (0.42s) into a struck-through old → new diff and can be reverted, which greys the row and grows a flashing new entry at the top.
