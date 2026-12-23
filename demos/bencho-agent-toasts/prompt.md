# 智能体微型数据通知栈（Agent Telemetry Toast Stack）

极简雾灰舞台正中的一组 6 张智能体任务通知卡（技法参考 Bencho Finds · *Agent toasts*，原设计 Phil Pitus）：收起态以 3 层错位缩微叠卡呈现；悬停、点击或聚焦时由固定步长阻尼弹簧舒展为 6 行等距卡片列表。每张卡片左侧嵌有专属高密度微型数据可视化 SVG（`16×4` 测试通过点阵、分支合并拓扑弧、5 步部署流水线、8 柱构建耗时对比、`10×3` 上下文容量方阵、`9×3` 变更增删方阵），其中部署失败与上下文预警两张支持就地点击 `Retry` / `Compact` 胶囊实时推进状态与图形演变，每张卡均支持 `×` 右滑淡出与弹簧补位。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片/图标），完整还原以下全部结构、精确尺寸、浅/深双色表、6 枚微图表 SVG 几何与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载固定字重（严禁 `"* Variable"`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400 / 500 / 600` 与 `JetBrains Mono 400 / 500` 并调用 `document.fonts.load`，确保全部 5 个字重 `loaded`。
- 字体栈严格限定为：
  - `--agnt-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--agnt-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace;`
- 所有类名用 `.agnt-*`，所有 CSS 变量用 `--agnt-*`（**严禁使用 `--toast-*` 与 `--ink-*`**）。
- 非等宽 `tabular-nums` 规则内必须附 `/* tnum-checked: Inter metrics without colon */`。
- 顶部 HTML 注释署名「Agent toasts」（Phil Pitus，`https://bencho.dev/finds/pitus-agent-toasts`）与 MIT 自写声明。

---

## 2. 深浅双主题配色

仅通过 `@media (prefers-color-scheme: dark)` 与 `html[data-theme="light"|"dark"]` 切换；同步首屏脚本**只读取 `?theme=light|dark`**（严禁读取 `?scheme=`）。

### 浅色主题（默认）
- `--agnt-bg: #EAEAEA`、`--agnt-card: #FFFFFF`、`--agnt-card-border: rgba(0, 0, 0, 0.055)`、`--agnt-card-shadow: 0 3px 12px rgba(0, 0, 0, 0.055), 0 1px 2px rgba(0, 0, 0, 0.03)`
- `--agnt-fg: #161618`、`--agnt-fg-sub: #6E6E77`、`--agnt-dismiss: #9898A2`、`--agnt-dismiss-hover: rgba(0, 0, 0, 0.06)`
- `--agnt-pill-bg: #EEF2FF`、`--agnt-pill-bg-hover: #E0E7FF`、`--agnt-pill-fg: #3142A8`
- `--agnt-cell-empty: #E0E0E5`、`--agnt-green: #2BD968`、`--agnt-green-text: #1E8E4A`、`--agnt-purple: #8B3DFF`、`--agnt-purple-arc: rgba(139, 61, 255, 0.42)`、`--agnt-red: #DC2645`、`--agnt-red-text: #B51F3A`、`--agnt-amber: #E0A10B`、`--agnt-blue: #3B82F6`、`--agnt-focus: #2563EB`

### 深色主题
- `--agnt-bg: #121214`、`--agnt-card: #1C1C20`、`--agnt-card-border: rgba(255, 255, 255, 0.08)`、`--agnt-card-shadow: 0 6px 18px rgba(0, 0, 0, 0.42), 0 1px 2px rgba(0, 0, 0, 0.28)`
- `--agnt-fg: #F3F3F6`、`--agnt-fg-sub: #9A9AA5`、`--agnt-dismiss: #74747F`、`--agnt-dismiss-hover: rgba(255, 255, 255, 0.08)`
- `--agnt-pill-bg: #232746`、`--agnt-pill-bg-hover: #2E3461`、`--agnt-pill-fg: #A5B4FC`
- `--agnt-cell-empty: #2E2E35`、`--agnt-green: #34D399`、`--agnt-green-text: #4ADE80`、`--agnt-purple: #A78BFA`、`--agnt-purple-arc: rgba(167, 139, 250, 0.45)`、`--agnt-red: #F43F5E`、`--agnt-red-text: #FB7185`、`--agnt-amber: #F5B727`、`--agnt-blue: #60A5FA`、`--agnt-focus: #60A5FA`

---

## 3. 精确构图与 6 枚微型数据可视化卡片（基准视口 `640×400` @ 2×）

- **舞台 `.agnt-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 16px 12px; background: var(--agnt-bg); overflow-x: clip;`
- **通知栈容器 `.agnt-stack`**：`position: relative; width: min(388px, calc(100vw - 24px));`（6 卡展开态高度严格为 `6 × 54 + 5 × 7 = 359px`；收起态高 `70px`）。
- **单卡 `.agnt-card`**：`position: absolute; left: 0; right: 0; top: 0; height: 54px; border-radius: 15px; background: var(--agnt-card); border: 1px solid var(--agnt-card-border); box-shadow: var(--agnt-card-shadow); padding: 0 10px 0 13px; display: flex; align-items: center; gap: 12px; transform-origin: 50% 0%;`
  - 左侧微图表槽 `.agnt-viz`：`width: 82px; height: 24px; flex: 0 0 82px;` 内嵌 `viewBox="0 0 82 24"` SVG；
  - 中间文字 `.agnt-copy`（`flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px;`）：
    - 标题 `.agnt-title`：`font: 500 13px/1.2 var(--agnt-font); letter-spacing: -0.01em; color: var(--agnt-fg);`
    - 副行 `.agnt-sub`：`font: 400 11.5px/1.2 var(--agnt-font); color: var(--agnt-fg-sub); font-variant-numeric: tabular-nums; /* tnum-checked: Inter metrics without colon */`（第 2 张分支名副行用 `var(--agnt-mono)` `11px`）
  - 动作胶囊 `.agnt-action`：`height: 26px; padding: 0 11px; border-radius: 999px; border: 0; background: var(--agnt-pill-bg); color: var(--agnt-pill-fg); font: 500 11.5px/1 var(--agnt-font);`
  - 关闭钮 `.agnt-close`：`width: 24px; height: 24px; border-radius: 7px; border: 0; background: transparent; color: var(--agnt-dismiss);`（内嵌 `10×10px` 叉号 SVG，收起态 `opacity: 0; pointer-events: none`）。

### 6 张固定卡片与 SVG 几何（均位于 `viewBox="0 0 82 24"`）
1. **Checks passed** / `64 in 1m 08s`
   - `16 列 × 4 行` 圆角小方块：`w=3.8, h=3.8, rx=1`, `x = 1 + col * 5.0`, `y = 2.5 + row * 5.0`，64 格全填 `var(--agnt-green)`。
2. **PR #519 merged** / `fix/cache-race → main`（`JetBrains Mono 11px`）
   - 主干水平线 `M6 17 H76`（`stroke: var(--agnt-cell-empty); stroke-width: 1.5`）、起点圆 `(6, 17, r=3.5)`；分支弧 `M16 17 C24 17 25 7 34 7 H46 C55 7 56 17 64 17`（`stroke: var(--agnt-purple-arc); stroke-width: 1.5; fill: none`）；2 枚分支提交点 `(35, 7, r=2.8)` 与 `(45, 7, r=2.8)` 填 `var(--agnt-purple)`；合并大节点 `(64, 17, r=5)` 填 `var(--agnt-purple)`。
3. **Release failed** / `Schema step timed out` + 胶囊 **`Retry`**
   - 5 节点中心 `cx = [8, 24, 41, 58, 74], cy = 12`：
   - `failed`（默认）：节点 1–2 及连线填 `var(--agnt-green)`（`r=3.6`）；节点 3 大红圆（`r=6.8`, `var(--agnt-red)`）内嵌白色 `×`；后段连线与节点 4–5 空心灰环（`r=3.4, stroke: var(--agnt-cell-empty), fill: var(--agnt-card)`）；
   - `deploying`（点 `Retry` 后约 `1.2s`）：隐藏 `Retry`，标题 `Deploying` / `Resuming from schema`，节点 1–3 实心绿，节点 4 蓝描边脉动环（`r=4.6, stroke: var(--agnt-blue)`）；
   - `live`（完成态）：标题 `Release live` / `orbit-edge · 1m 54s`，全线及节点 1–4 实心绿，节点 5 大绿圆（`r=6.8`）内嵌白色 `✓`。
4. **Build 38% faster** / `48s, usually 1m 18s`
   - 8 根竖柱：`w=6.2, rx=2, x = 2 + i * 9.8`，底齐 `y = 22`；前 7 根填 `var(--agnt-cell-empty)`，高度 `[17, 18.5, 16.5, 18, 19.5, 17.5, 18]`；第 8 根填 `var(--agnt-green)`，高度 `10.5`。
5. **Context near limit** / `182k of 200k` + 胶囊 **`Compact`**
   - `10 列 × 3 行` 圆角方格：`w=6.2, h=6.2, rx=1.4`, `x = 1 + col * 8.1`, `y = 1 + row * 7.8`（按列优先索引 `idx = col * 3 + row`）：
   - `full`（默认）：前 28 格填 `var(--agnt-amber)`（前 9 列 27 格 + 第 10 列顶格），末 2 格填 `var(--agnt-cell-empty)`；
   - `compacting`（点 `Compact` 后约 `1.0s`）：隐藏 `Compact`，标题 `Compacting` / `Summarizing 38 turns`，前 12 格琥珀、后 18 格灰；
   - `compacted`（完成态）：标题 `Context compacted` / `182k → 58k tokens`，前 9 格（前 3 列）填 `var(--agnt-blue)`、后 21 格灰。
6. **Session finished** / `Token refactor · ` + `<span class="agnt-diff-pos">+148</span> <span class="agnt-diff-neg">−34</span>`
   - `9 列 × 3 行` 圆角方格：`w=7.0, h=6.2, rx=1.4`, `x = 1 + col * 8.9`, `y = 1 + row * 7.8`（列优先）：前 14 格 `var(--agnt-green)`，第 15–18 格 `var(--agnt-red)`，后 9 格 `var(--agnt-cell-empty)`。

---

## 4. 堆叠弹簧物理与 URL 确定性参数

- **展开态目标位**：第 `i` 张卡 `y = i * 61`（`54 + 7`）、`scale = 1`、`opacity = 1`。
- **收起态目标位**：第 0 张在最前（`y = 16, scale = 1, opacity = 1`），第 1 张向上探边（`y = 9, scale = 0.96, opacity = 1`，隐藏内部内容），第 2 张（`y = 3, scale = 0.92, opacity = 1`，隐藏内部内容），第 3+ 张隐藏（`y = 0, scale = 0.88, opacity = 0, pointer-events: none`）。
- **弹簧驱动**：悬停、点击或键盘聚焦切换展开/收起，以及关闭某卡后的补位均使用固定步长阻尼弹簧（`k = 360, c = 32, dt = 1/240`），收敛后立即停止 `rAF`（静止 `0` 空转 `rAF`）。
- **关闭与复位**：点 `×` 时卡片 `200ms ease-in` 向右滑 `40px` 淡出后移除并触发其余卡片弹簧补位；少于 6 张时下方出现 `Restore all` 圆角胶囊按钮（满 6 张时 `hidden` 保持舞台纯粹）。`Esc` 收起列表，`prefers-reduced-motion: reduce` 禁用动画。
- **URL 确定性参数**：
  - `?expanded=1|0`（默认 `0` 叠卡，`1` 直接定格展开列表且 `0` 空转 `rAF`）
  - `?deploy=failed|deploying|live`（默认 `failed`）
  - `?context=full|compacting|compacted`（默认 `full`）
  - `?theme=light|dark`（仅读 `?theme=`）
  - `?static=1`（跳过过渡立即定格）
- **主封面参数**：`?expanded=1`，视口 **`640×400`**（DPR 2，输出 `1280×800`）。
