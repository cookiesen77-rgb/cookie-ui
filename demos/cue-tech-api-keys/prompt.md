# Prompt

> 技法参考 Cue 组件 API Keys Manager Card（https://www.cuedesign.space/?c=cue270），代码自写、素材自绘、文案原创。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。

做一个单文件 HTML（除 Google Fonts 外零外部依赖），实现一个带脱敏密钥、7 天迷你柱状图、一键复制反馈、行内吊销确认与展开式新建表单的 API 密钥管理卡片（API Keys Manager Card），支持 `?create` / `?revoke` 参数直接展开对应态：

## 字体、视觉与尺寸
- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Inter:wght@400;500` 与 `JetBrains Mono:wght@400`；正文用 `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`（`400 13px/normal`），密钥、请求数与底栏计数用 `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`（`tabular-nums`）。
- 跟随系统深浅主题（浅色外底 `#f3f3f2`、卡片 `#ffffff`、边框 `#eeeeec`；深色外底 `#111113`、卡片 `#1a1a1d`、边框 `#27272b`），卡片宽 `min(1040px, 100%)`、圆角 `18px`、内边距 `24px 24px 14px`。
- 顶栏（`margin-bottom: 18px`，左右对齐）：
  - 左侧主标题 `API keys`（`400 30px/33px`，字距 `-0.03em`）+ 副标题 `Keep them secret: anyone with a key can access your workspace.`（`margin-top: 10px`，`12.5px`，`#9a9a9f`）。
  - 右侧实心主按钮 `+ Create key`：高 `36px`、内边距 `0 14px`、圆角 `10px`、浅色黑底白字 `#18181a` / 深色白底黑字 `#f4f4f5`、`500 13px`，按压 `scale(.97)`。
- 展开式新建密钥表单（放在顶栏和表头之间，使用 `grid-template-rows: 0fr → 1fr` `240ms cubic-bezier(.23,1,.32,1)` 展开）：
  - 柔和冷灰蓝底 `#f2f3fa`（深色 `#22232f`）、圆角 `14px`、内边距 `14px 16px`、四列网格：`Name` 输入框 + `Access` 下拉（`Full access` / `Read only` / `Restricted`）+ `Expires` 下拉（`Never` / `30 days` / `90 days`）+ `Cancel` / `Create` 按钮组。
- 6 列表格（网格 `minmax(170px,2.25fr) minmax(160px,1.9fr) minmax(90px,1.25fr) 128px minmax(105px,1.25fr) 156px`，列距 `14px`）：
  - 表头胶囊条：高 `38px`、内边距 `0 12px`、圆角 `10px`、浅灰底 `#f6f6f4`（深色 `#222226`）、`500 12px #9a9a9f`，列为 `Name` / `Key` / `Access` / `Requests · 7 days` / `Last used`。
  - 预设 4 条数据行（每行 `min-height: 60px`，内边距 `10px 12px`，底部分隔线 `1px solid #f0f0ee`，名称下方日期 `margin-top: 3px`）：
    1. `Production gateway` · `Created Sep 14, 2026` · `ak_live_••••••••3f9a` · `Full access` · `15,920` · 绿点 `2 min ago`
    2. `Staging worker` · `Created Sep 30, 2026 · expires in 30 days` · `ak_live_••••••••b71c` · `Full access` · `2,840` · 绿点 `47 min ago`
    3. `Metrics export` · `Created Aug 2, 2026` · `ak_live_••••••••0d2e` · `Read only` · `427` · 灰点 `Yesterday`
    4. `Webhook relay` · `Created Jul 19, 2026` · `ak_live_••••••••9a44` · `Restricted` · `26` · 灰点 `9 days ago`
  - Key 列使用 `"JetBrains Mono"` `12.5px`（`tabular-nums`），中间圆点 `••••••••` 为 `#c9c9cc`（字距 `1px`）；Requests 列含 7 根宽 `5px` 间距 `3px` 圆角 `2px` 的迷你柱状图（前 6 根浅灰 `#c9c9cc`，当天最后一根主前景色 `#18181a`，悬停放大 + tooltip）+ 右侧 `12px` 等宽请求总数。
  - Last used 列前配 `6×6px` 状态点（近期活跃用绿点 `#1f9d55` + `3px` 光晕 `rgba(31,157,85,0.18)`，历史用灰点 `#c9c9cc`）。
  - 操作列右侧放 `Copy` 和 `Revoke` 两个高 `30px` 圆角 `8px` 轻按钮（配 `13×13` 线性图标）。
- 行内吊销确认条（点击某行 `Revoke` 后在行下方以 `grid-template-rows: 0fr → 1fr` `200ms` 展开）：
  - 淡红底 `#fef2f2`（深色 `rgba(220,38,38,0.14)`）、圆角 `10px`、内边距 `10px 14px`，提示 `Revoke <名称>? Services using it stop working right away.`，右侧 `Cancel` 与红色实心 `Revoke key` 按钮（`#dc2626`）。
- 底栏（`padding: 12px 12px 0`，`12.5px #9a9a9f`）：左为 `<N> keys`（等宽数字），右为 `<总请求> requests in the last 7 days`（千分位等宽数字）。

## 交互与边界
- 点击 `Copy` 复制模拟密钥，按钮图标与文字变为绿色 `✓ Copied`，`1.8s` 后自动恢复。
- 点击 `Revoke` 展开行内确认条，确认后行淡出（`180ms`）并从列表移除，同步更新底部密钥数与总请求数；按 `Esc` 关闭确认条或新建抽屉（输入法组字时不响应）。
- 提交新建表单后在列表顶部插入新密钥（随机 4 位尾号、状态点为绿 `Just now`）并收起表单、更新计数。
- 响应式：`≤ 560px`（如 `390px` 手机）时 `+ Create key` 换行至副标题下方，隐藏中间 4 列只保留 `Name` 与仅图标的 `Copy / Revoke` 按钮（带 `aria-label`），新建表单单列堆叠，无横向滚动；视口高 `≤ 450px` 且宽 `≥ 600px`（`640×400` 预览图）时保留完整 6 列并按 `scale(0.58)` 居中完整展示。
- 所有控件有 `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 关闭展开与淡出动画。
