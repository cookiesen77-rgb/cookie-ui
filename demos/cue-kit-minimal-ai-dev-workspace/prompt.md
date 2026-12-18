# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `minimal-ai-dev-workspace` 的极简暖灰/纯白双区 AI 研发工作台（左侧导航 + 5 视图切换、衬线欢迎页、上下文虚线胶囊、推荐工作流卡、代码感知输入框与可折叠推理过程）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外无其他外链资源），实现一个全视口极简 AI 开发者工作台（Minimal AI Dev Workspace）：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@500;600&family=Fira+Code:wght@400;500&display=swap`。

## 视觉与尺寸 Token
- **双色分层**：左侧边栏宽 `260px`（`padding: 24px 16px`），暖米灰底 `#F8F8F6`，右侧 `1px solid #EBEBEB` 分隔线；右侧主工作区纯白 `#FFFFFF`，整体锁 `100vh` 无整页滚动，仅主内容区可纵滚。
- **文字与边框**：主字 `#1F1F1F`、次级 `#737373`、弱化 `#A3A3A3`、发丝线 `#EBEBEB`、虚线框 `#D4D4D4`、导航悬停与激活底 `#EAEAEA`、主动作钮 `#2D2D2D`（hover `#1A1A1A`）、浅蓝提示胶囊 `#EFF6FF` / `#2563EB`、危险色 `#EF4444`。
- **字体配对**：界面无衬线 `Inter, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`；欢迎标题与各视图页头用衬线 `"Playfair Display", Georgia, serif`（`1.75rem / 500` 与 `1.5rem / 500`）；代码块与构建号用等宽 `"Fira Code", ui-monospace, monospace`。

## 左侧边栏结构
- 顶行：深灰 `#555` `28×28` `r4` 徽标（`NS`）+ 右侧搜索与分栏线框图标钮；下方组织名 `Northstar Labs ▾`；全宽深灰 `New Chat` 按钮（`r6`、`padding: 8px`、带 `+` 图标）。
- 5 个主导航视图（`gap: 4px`，`padding: 6px 12px`，`r6`，`0.8rem / 500`）：
  1. `Code Copilot`（默认激活）
  2. `Repositories`
  3. `Pipelines`（下方带左侧发丝缩进子列表：`CI/CD Configs`、`Deployments`、`Test Suites`）
  4. `Build History`
  5. `Documentation`
- 底部虚线分隔，固定 `Logout` 红色按钮。

## 主工作区 5 个视图与对话流程
1. **Code Copilot 视图**：居中内容列 `max-width: 720px`。
   - **初始欢迎态**：星芒线框图标（28px）+ 衬线标题 `Welcome to CodePilot` + 副标题；下方 4 个虚线上下文胶囊（`GitHub +` / `Jira +` / `AWS +` / `Vercel +`，点击在虚线未选与实线已选间切换，`+` 变 `−`）；下方 `Recommended Workflows` 3 列卡片网格（`Review Pull Request`、`Generate Unit Tests`、`Debug Stack Trace`，hover 上移 2px；点击直接填充提示词并发送）。
   - **底部代码感知输入框（Composer）**：固定底部 `max-width: 720px`，`1px solid #EBEBEB`、`r12`（聚焦加深边框与柔影）。分三段：暖灰顶栏（`Select Repo`、`Set Branch / PR`、右侧暖橙图标 + 模型切换 `Sonnet 4`）、自动增高多行 `textarea`（`min-height: 80px`）、底栏（灰底 `Attach files` 胶囊 + 浅蓝 `Web Search` 胶囊 + 右下 `32×32` `r8` 发送钮，空内容灰显禁用、有内容变深黑激活）。
   - **对话与折叠推理态**：发送或点击工作流后隐藏欢迎区与推荐卡，展示气泡对话流：用户右对齐暖灰气泡；AI 左侧 `NS` 头像 + 左侧虚线竖杠推理块 `<details open>`（脉动图标 + `Reasoning...`，1s 后追加步骤日志，2.5s 后切换对勾 `Thought Process (2.5s)` 并自动收起 `<details>`，淡入带 `<pre><code>` 代码块的回答）。点 `New Chat` 立即重置回欢迎态。
2. **Repositories 视图**：带实时搜索框的 2 列仓库卡片网格（含语言色点与更新时间）。
3. **Pipelines 视图**：3 条流水线状态行（运行中旋转蓝标、成功绿勾、失败红叉 + 分支/提交号/耗时）。
4. **Build History 视图**：5 列构建历史表（等宽 `#BLD-xxxx`、`tabular-nums`、状态胶囊）。
5. **Documentation 视图**：4 张文件夹样式文档卡片网格。

## 响应式、主题与无障碍
- `<= 900px`：侧栏缩至 `220px`（`padding: 16px 12px`），推荐工作流变 1 列；`<= 680px` 侧栏进一步紧凑至 `176px` 保证 `640×400` 预览与 `390px` 手机屏均无横向溢出。
- 跟随 `prefers-color-scheme: dark` 提供深色变量；所有按钮输入框有 `:focus-visible` 环；Enter 发送、Shift+Enter 换行且输入法组字时不误发；`prefers-reduced-motion: reduce` 关闭脉动、旋转与位移动画。
- 支持 URL 参数 `?view=copilot|repositories|pipelines|history|documentation` 切换默认视图。
