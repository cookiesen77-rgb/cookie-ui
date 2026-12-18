# Prompt

> 技法参考 Cue 组件 Refine Filter Panel（https://www.cuedesign.space/?c=cue204），代码自写、素材自绘、文案原创。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。

做一个单文件 HTML（除 Google Fonts 外零外部依赖），实现一个带已选胶囊、分组折叠与键盘导航提示的多维筛选面板（Refine Filter Panel）：

## 字体、视觉与尺寸
- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Hanken Grotesk:wght@400;500`；全局 `"Hanken Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`（`400 14px/normal`）。
- 页面外底浅色 `#f3f3f2`（仅在 `@media (prefers-color-scheme: dark)` 且未显式指定浅色时外底变为 `#111113`；右上角明暗切换按钮与 `?theme=light|dark` 参数只切换面板壳体与卡片本身的深浅表面，浅色系统下通过 `?theme=dark` 切暗卡片时外底仍保持 `#f3f3f2`），面板居中显示。
- 双层同心圆角壳体结构：
  - 外壳 `<section>`：宽 `460px`（`max-width: 100%`）、内边距 `7px`、圆角 `22px`、浅色底 `#f6f6f6` + `1px solid #ececec` 边框 + 柔和顶高光与底部阴影（深色底 `#1b1b1e`、边 `#26262a`）。
  - 内层主卡片：宽 `100%`（桌面 `444px`）、圆角 `15px`（同心圆角 `22 - 7`）、内边距 `18px 16px 8px`、浅色底 `#ffffff`（深色底 `#222226`）。
- 顶部栏（`padding-bottom: 14px`）：左为标题 `Refine`（`500 15px/normal`，字距 `-0.01em`）；右为 `Reset` 文字钮（`13px`，弱化色 `#85858c`，无已选项时禁用）+ 间距 `12px` + 明暗主题切换按钮（`26×26px`、圆角 `7px`、浅灰底 `#f1f1f1` / 深灰 `#2e2e33`，浅色显示太阳 SVG、深色显示月亮 SVG）。
- 已选筛选胶囊条（`display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 10px`）：默认选中 3 项（`Plan matrix`、`Finish: Frosted`、`React`）。每个胶囊高 `29px`、圆角 `7px`、内边距 `0 9px 0 10px`、间距 `10px`、浅底 `#f1f1f1` / 深底 `#2e2e33`、字号 `12.5px`，右侧 `16×16px` `×` 按钮可移除该筛选。
- 3 个手风琴筛选分组：
  1. `Section`（默认展开，4 项：`Hero banner`、`Plan matrix`［已选］、`Top navbar`、`Site footer`）
  2. `Finish`（默认收起，5 项：`Frosted`［已选，胶囊前缀 `Finish: `］、`Minimal`、`Editorial`、`Mesh`、`Obsidian`）
  3. `Stack`（默认收起，5 项：`React`［已选］、`Vue`、`Svelte`、`Solid`、`Vanilla`）
  - 分组标题行：高 `37px`、负边距横向外扩 `6px`、内边距 `9px 6px`、圆角 `8px`，分组间不画横分隔线；左侧 `14×14` 折叠箭头（展开态朝下 `v`，收起态 `220ms cubic-bezier(.3,.8,.3,1)` 旋转 `180deg` 朝上 `^`）+ 组名（`14.5px`，字距 `-0.005em`）+ 总数（`margin-left: 7px`、`11.5px`、`#85858c`、`tabular-nums`），右侧对齐已选计数（如 `1 filter` / `2 filters`）。
  - 展开动画用 `display: grid; grid-template-rows: 0fr → 1fr`（`260ms cubic-bezier(.3,.8,.3,1)`）。
  - 选项行：高 `29px`、内边距 `6px`、间距 `11px`、圆角 `8px`、字号 `13px`，左侧自定义复选框 `17×17px` 圆角 `4px`（未选 `#ebebeb`/`#2e2e33`，选中反色 `#1c1c1c` 白勾 / `#f2f2f2` 黑勾，按压 `scale(.92)`）。
- 外壳底栏（内卡片下方）：高 `31px`、内边距 `9px 4px 4px`、字号 `13px`，左侧显示 `[↓] [↑] Move`，右侧显示 `[↵] Pick`（键帽与文字净距 `8px`）。每个键帽 `18×18px` 圆角 `4px`、白底 `#ffffff` + `1px` 环 `#ececec`（深色 `#2a2a2f` + `#36363c`）。

## 交互与边界
- 点击分组头展开 / 收起；点击复选框或胶囊 `×` 同步更新顶部胶囊条与分组右侧计数；点击 `Reset` 清空全部筛选。
- 键盘导航：`ArrowDown` / `ArrowUp` 在当前可见的分组头与展开选项间循环移动高亮游标，`Enter` / `Space` 切换对应分组展开或选项勾选，`Escape` 清除键盘高亮游标（输入法组字时不响应）。
- 所有交互按钮有 `:focus-visible` 焦点环；窄屏（`390px`）自动适配容器宽度，无横向滚动；视口高 `≤ 450px` 且宽 `≥ 600px`（`640×400` 预览图）时外容器按 `scale(0.9)` 居中完整展示底栏键帽；`prefers-reduced-motion: reduce` 关闭展开、箭头与勾选过渡动画。
