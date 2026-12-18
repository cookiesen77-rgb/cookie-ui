# Prompt · 灵动岛智能体状态指示器（Dynamic Notch Activity Indicator）

> 技法出处：Cue Kit（`dynamic-notch-activity-indicator`，MIT）。复用重点：顶边黑色窄边框 + 外卷凹角刘海、离屏幽灵节点预测最大宽度避免数字跳动、3×3 像素闪烁矩阵、110° 渐变流光文字与六态状态机。

做一个单文件 HTML（零 JS 依赖，仅用 Google Fonts `<link>` 加载 `Inter` 400/500/600 并带 `display=swap`），实现顶部刘海式实时 Agent 活动状态指示器：

## 1. 布局、配色与凹角刘海
- 字体加载与行高：`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">`，`font-family: Inter, system-ui, sans-serif; line-height: 1.5`（上行 `13px / 19.5px`，下行 `15px / 22.5px`）。
- 页面背景：浅色默认 `#ffffff`；系统暗色（`prefers-color-scheme: dark`）下为 `#0f0f11`；`min-height: 100dvh; overflow: hidden`。
- 顶部边框 `.dn-bezel`：通栏高 `14px`、纯黑 `#000000`、`z-index: 10`。
- 刘海容器 `.dn-notch`：紧贴并覆盖顶边边框下沿（`top: 13px; left: 50%` 向上重叠 `1px` 杜绝白缝），纯黑 `#000000`，高 `58px`，左右内边距 `28px`（≤ 480px 缩至 `20px`），底部圆角 `22px`，`max-width: calc(100vw - 44px)`。
- 显隐与宽变化：隐藏态 `transform: translate(-50%, -100%)`，激活态 `translate(-50%, 0)`；过渡 `width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.6s ease`。
- 双层底部投影：`0 15px 35px rgba(0,0,0,0.10), 0 25px 60px var(--glow-color-dim)`，其中 `--glow-color-dim` 是当前状态强调色的 `15%` 透明度，随状态平滑变色。
- 左右外卷凹角伪元素 `::before` / `::after`：`top: 0; width: 20px; height: 20px; pointer-events: none`，用 `radial-gradient` 绘制无锯齿凹角并向内重叠 1px 杜绝缝隙：左侧 `right: calc(100% - 1px); background: radial-gradient(circle at 0 100%, transparent 19.5px, #000000 20px)`，右侧 `left: calc(100% - 1px); background: radial-gradient(circle at 100% 100%, transparent 19.5px, #000000 20px)`。

## 2. 内部双行排版与动效
- 内容区 `.dn-content` 居中竖排，`gap: 6px`，`white-space: nowrap`，切换状态时先 `opacity: 0`（`0.2s ease`），`250ms` 后换文案和宽度再淡入 `opacity: 1`。
- **上行辅文 `.dn-top`**：`13px / 500 / #8c8c8c / letter-spacing: -0.2px`，必须开启 `font-variant-numeric: tabular-nums` 防止数字跳动。
- **下行主行 `.dn-bottom-row`**：横排居中 `gap: 10px`，左为 3×3 像素闪烁图标，右为流光标题。
  - **像素图标 `.dn-pixel`**：`14×14px`，3×3 CSS Grid、`gap: 1px`，颜色取 `var(--glow-color)` 并带 `filter: drop-shadow(0 0 6px currentColor)`；9 个小方块中第 5 格（正中）常隐（`opacity: 0`），其余 8 格跑 `1s infinite alternate ease-in-out` 闪烁动画（`0%,15% { opacity: .1 } 85%,100% { opacity: 1 }`），延迟分别为 `0.1s / 0.8s / 0.3s / 0.9s / (空) / 0.4s / 0.7s / 0.2s / 0.6s`。
  - **流光标题 `.dn-bottom`**：`15px / 600 / letter-spacing: 0.1px`，背景为 `110deg` 六段渐变（`#fff 0%, rgba(255,255,255,0.7) 20%, var(--glow-color) 40%, #fff 60%, rgba(255,255,255,0.7) 80%, var(--glow-color) 100%`），`background-size: 200% auto`，`background-clip: text` 配合 `3s linear infinite` 将 `background-position` 移至 `-200% center`。

## 3. 六态状态机与离屏测宽
- 六个状态按序自动轮播，同时在页面底部提供可点击的状态切换栏 + `Hide / Show` 收起按钮（键盘 Tab 可达，有焦点环）：
  1. `scanning`（`#ffc18f` 橙，2500ms）：上行 `Analyzing 14,204 tokens`，下行 `Thinking`
  2. `reading`（`#ff99a8` 粉，4500ms）：每 `180ms` 轮换 5 个文件名并累加行数（`Read <file> <lines> lines`），按最长样本 `Read app-sidebar.tsx 999 lines` 预测宽度，下行 `Reading files`
  3. `planning`（`#c299ff` 紫，2500ms）：上行 `Synthesizing knowledge`，下行 `Drafting plan`
  4. `writing`（`#82ff9e` 薄荷绿，5000ms）：每 `90ms` 累加写入行数（`Update DynamicNotch.html +<n> lines`，绿色增量），按 `Update DynamicNotch.html +999 lines` 预测宽度，下行 `Writing code`
  5. `terminal`（`#ffeb85` 黄，3500ms）：每 `800ms` 轮换命令与耗时（`> <cmd> <ms>ms`），按 `> vite build 850ms` 预测宽度，下行 `Running checks`
  6. `success`（`#8ab4ff` 蓝，3000ms）：上行 `Task completed successfully`，下行 `Done`
- 测宽方法：创建 `position: absolute; visibility: hidden; white-space: nowrap` 的临时幽灵节点，带相同字号与 `padding: 0 28px`，读取 `offsetWidth + 12` 赋给刘海宽度，确保读数刷新时刘海宽度纹丝不动。
- 支持 URL 参数 `?state=scanning|reading|planning|writing|terminal|success` 直接锁定展示某一状态。

## 4. 响应式与减少动态
- ≤ 480px 时上行 12px、下行 14px，刘海高度维持 58px。
- `@media (prefers-reduced-motion: reduce)` 下停掉像素闪烁和文字流光动画，刘海宽度/位移过渡缩短为 `0.2s ease`，内容切换直接替换不淡入淡出。
