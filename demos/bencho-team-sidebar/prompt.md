# Prompt · 团队频道树侧边栏与实时动态（Team Sidebar）

> 技法参考 Bencho Finds「Team Sidebar」（原设计 mouad，https://bencho.dev/finds/mouadirl-team-sidebar）：只借鉴「左侧窄图标轨 + 彩色团队胶囊折叠树 + 收起态未读红点汇总转移 + 频道行实/空心标签图标切换 + 行内预览右缘渐隐与 Agent 工作微光 + 实时动态两阶段模糊替换 + 右侧工作日志流」的结构与时序；工作区、团队名、频道与日志文案全部原创，代码自写，MIT。

做一个居中摆放的三栏协作工作区窗体（左窄图标轨、中团队频道侧边栏、右工作日志面板）：侧边栏按四个彩色药丸团队分组组织频道（`Studio` 天蓝、`Core` 丁香紫、`Brand` 玫粉、`Systems` 薄荷绿），分组支持 `grid-template-rows` 平滑折叠且收起时自动将子频道未读汇总成胶囊旁的一枚靛蓝圆点；频道行左侧标签图标在激活态切为实心（带孔）、未读态加粗并显示右侧靛蓝圆点，行内实时预览带右缘渐隐遮罩并在 `working...` 状态扫过柔和微光；点击右侧顶栏 `Simulate update` 可触发两阶段模糊替换新动态与未读徽章弹跳。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500;600` 与 `JetBrains Mono:wght@400;500`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），所有正文、次文字与弱化预览对比度均 ≥ 4.5:1。
- 键盘可全操作（`Tab` 与侧边栏/导航轨 `ArrowUp`/`ArrowDown` 漫游、`Enter`/`Space` 激活、`Escape` 关闭菜单），`:focus-visible` 显示 `2px solid var(--focus)` 外环，状态变化写入 `aria-live="polite"`；`@media (prefers-reduced-motion: reduce)` 下移除微光、折叠与模糊动效直接切换终态；窄屏 `≤ 680px` 自动转为上下两段零横向滚动布局。

## 结构、尺寸与原创内容
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 24px 16px; background: var(--stage-bg);`。
- **主应用窗体 `.app-frame`**：`width: min(860px, 100%); height: 520px; border-radius: 16px; display: grid; grid-template-columns: 54px 296px minmax(0, 1fr); overflow: hidden;`。
- **第一栏：左侧窄图标轨 `.rail`（`54px` 宽）**：
  - 顶部 `16px` 居中横排三枚 `10px` 窗控圆点（`gap: 6px`，`#ff5f57` / `#febc2e` / `#28c840`）。
  - 底部 `margin-top: auto` 竖排 4 颗 `36×36`（`border-radius: 10px`，`gap: 8px`）导航按钮：首页（Home 线框）、频道（实心 Folder 默认激活）、动态消息（对话气泡线框 + 右上角 `17px` 高靛蓝未读数字徽章 `.rail-badge`，动态统计全库未读频道数）、应用网格（2×2 线框）。
- **第二栏：团队频道侧边栏 `.sidebar`（`296px` 宽，右缘 `1px solid var(--divider)`）**：
  - **工作区切换钮 `.workspace-btn`**：`margin: 12px 12px 10px; height: 42px; padding: 0 10px; border-radius: 10px; display: flex; align-items: center; gap: 10px;`。左为 `24×24` 圆角 `6px` 蓝紫珊瑚渐变自绘标志，中为 `Northstar`（`14px` 600），右为 `14×14` 上下双尖括号（点击展开轻量菜单，含推送模拟动态、全部标为已读、收起非当前团队）。
  - **四个团队分组（`padding: 2px 12px 14px; gap: 10px;`）**：每组头部高 `30px`，含左侧 `14×14` 尖括号（展开转 `90°`）、高 `24px` 圆角 `999px` 彩色胶囊（`padding: 0 10px; font: 600 12.5px/24px Inter; color: #121417`）、收起态汇总未读圆点（`7×7`）、及悬停/`:focus-within` 显现的右侧 `22×22` `+` 按钮：
    1. **Studio**（`#7ba7f2`，展开）：`briefs`（`Relay: Synced. The new timeline...`）、`notes`（`Relay: working...`，开启微光扫过）
    2. **Core**（`#b488ea`，展开）：`milestones`（`Ops: Waiting for sign-off`，未读粗体 + 靛蓝点）、`guides`（`Editor: Trimmed to three steps`）
    3. **Brand**（`#e46bb8`，收起）：`tokens`（`Design: Radii scale merged`）、`icons`（`Design: 24px grid exported`）
    4. **Systems**（`#5ed891`，`?state=expanded` 展开、`?state=collapsed` 收起并显示汇总蓝点）：`alerts`（`Frontend: Merged. Notes in #deploys`，`expanded` 下当前激活）、`deploys`（`Ops: v0.8.2 rollout ready`，未读粗体 + 靛蓝点）
  - **频道行 `.channel-row`**：`height: 34px; padding: 0 10px 0 12px; margin-left: 12px; width: calc(100% - 12px); border-radius: 9px; display: flex; align-items: center; gap: 8px;`。
    - 左侧 `15×15` 自绘标签（Tag）SVG：未激活为空心描边加圆点，激活态切换为实心镂空圆孔图标并播 `scale(0.84 → 1.08 → 1)` 轻弹。
    - 频道名 `13.5px`（未读/激活 600 `--ink`，其余 500 `--ink-secondary`）；行内预览 `12.5px` `--ink-muted`，设 `flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; mask-image: linear-gradient(to right, #000 74%, transparent 100%);`；右侧 `7×7` 靛蓝未读圆点。
- **第三栏：右侧工作日志面板 `.detail-pane`**：
  - **顶栏 `.pane-header`**（高 `52px`，`padding: 0 20px`，下发丝边）：左侧文件夹图标 + 面包屑 `Systems / # alerts`；右侧圆角按钮 `Simulate update`（带 `6px` 靛蓝小圆点，高 `26px`）。
  - **日志主体 `.pane-body`**（`padding: 20px 24px; gap: 20px`）：顶部一条微细分割线，下方排列当前频道的 2–3 条 Agent 工作日志。每条含可点击折叠的元信息按钮（如 `Worked for 14s >`，点击展开等宽轨迹盒）与正文段落（支持 `JetBrains Mono` 行内代码胶囊如 `clock/offset.ts` 与带下划线的可点击 `#deploys` 频道跳转链接）。

## 双主题精确配色
- **浅色主题**：
  - 舞台 `#f3f3f4`；左侧轨 `#f0f0f3`；侧边栏 `#ffffff`；右侧日志底 `#fbfbfc`；工作区钮 `#f4f4f6`。
  - 激活行 `#ededf0`；悬停行 `#f5f5f7`；分隔线 `rgba(20, 21, 24, 0.08)`；窗体影 `0 20px 50px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.04)`。
  - 主字 `#141518`；次字 `#4b4e57`；弱化预览 `#636773`；未读点与徽章 `#5865f2`（徽章白字 `#ffffff`）；链接 `#3b49df`；代码胶囊底 `#f1f2f5`；焦点环 `#2231dd`。
- **深色主题**（`prefers-color-scheme: dark`）：
  - 舞台 `#111113`；左侧轨 `#141416`；侧边栏 `#17171a`；右侧日志底 `#151518`；工作区钮 `#1f1f24`。
  - 激活行 `#242429`；悬停行 `#1e1e23`；分隔线 `rgba(255, 255, 255, 0.08)`；窗体影 `0 24px 60px rgba(0, 0, 0, 0.55), 0 4px 14px rgba(0, 0, 0, 0.32)`。
  - 主字 `#f3f4f6`；次字 `#b4b7c2`；弱化预览 `#8c909c`；未读点与徽章 `#7c86ff`（徽章深字 `#0f111a`）；链接 `#8f9aff`；代码胶囊底 `#202026`；焦点环 `#8f98ff`。

## 交互与动效时序
- **折叠树**：`grid-template-rows: 0fr ↔ 1fr`（`240ms cubic-bezier(0.22, 1, 0.36, 1)`），子频道项随 `200ms` 错峰 `28ms` 淡入滑出；收起且含未读子项时，分组胶囊旁 `7px` 圆点以 `260ms` 回弹弹出，展开时反向缩淡。
- **Agent 微光与实时替换**：`working` 预览文采用 `background-clip: text` 线性高光 `2.2s` 循环扫过；点击 `Simulate update` 触发两阶段替换——`0–160ms` 行内容淡至 `opacity: 0.22` + `blur(2.5px)`，`160–420ms` 换为新文案从下方 `3px` 清晰弹回、频道转粗体未读并弹出靛蓝点，左侧轨未读计数徽章弹跳更新。
- **选中频道**：标签图标由空心切实心轻弹，清除未读圆点并递减徽章数，右侧面板 `180ms` 上浮淡入切换对应频道日志。

## 截图与 URL 参数
- 封面截图使用视口 `960×600`（输出 `1280×800`）、`query: "?state=expanded"`：`Studio`、`Core`、`Systems` 展开，`Brand` 收起；当前选中 `Systems / alerts`（实心标签图标 + 浅灰激活行，右侧显示 `Systems / # alerts` 及 3 条 `Worked for 14s / 21s / 4s` 日志与 `clock/offset.ts`、`#deploys`）；`Core / milestones` 与 `Systems / deploys` 为未读粗体带蓝点，左侧轨徽章显示 `2`。
- 另支持 `?state=collapsed`（`Systems` 收起并在绿胶囊旁汇总蓝点，选中 `Studio / briefs`，左侧轨徽章 `3`）与 `?state=updating`（高亮刚收到推送的 `deploys` 行）。
