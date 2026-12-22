# Prompt · AI 上下文窗口与自动压缩（Context Window）

> 技法参考 Bencho Finds「Context Window」（原设计 Juliette，https://bencho.dev/finds/shedsgns-context-window）：只借鉴「AI 代理上下文窗口卡片、72 根按来源分类着色的分段竖条仪表、状态副词与 Token 竖向滚轮计数、虚线边框动态压缩旧对话为摘要、钉选图钉与根因靛紫锁定环，以及带粉紫底晕的浮游 Agent 指针与深色状态胶囊」的视觉结构与编排时序；任务场景、文件名与站点全部原创，代码自写，MIT。

做一个面向 AI 代理任务的交互式上下文窗口卡片（`Context reading` / `compacting`），顶部以 72 根按类别着色的细竖条实时呈现 200k Token 占用（暖琥珀对话、靛紫文件日志、晴空青标签页与向右柔淡的空白余量），下方以 3 行来源芯片展示已读上下文（支持悬停/聚焦与竖条双向高亮、点击切换图钉钉选）。自动编排中，浮游黑色指针携粉紫底晕的深色 `• Agent` 胶囊以弹簧滑向新读入的 `Trace log` 与 `Metrics tab`，总 Token 以数字滚轮升至 `159k`，随后自动触发压缩：`Chat history` 亮起虚线框并收缩变形为 `≡ Chat summary`，琥珀竖条向左褪色收窄、释放 `37k` 空间至 `122k`，最后代理滑至 `retries.ts` 亮起靛紫锁定环并输出根因结论。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），CSS 变量统一采用 `--bg`、`--surface`、`--fg`、`--fg-rgb`、`--muted`、`--accent` 等语义命名；正文、副词、芯片数值、按钮与 Agent 徽章文案对比度均 ≥ 4.5:1。
- 固定步长（`dt = 1/240`）二阶弹簧 `a = k·(to − x) − c·v` 驱动 Agent 指针 `(x, y)` 追踪与胶囊宽度伸缩；芯片与底部播放/重播按钮均为原生 `<button type="button">`，配 `2px solid var(--focus)` 的 `:focus-visible` 焦点环、快捷键（`Space` 播放/暂停、`R` 重播、`1`–`4` 跳阶段）与 `aria-live="polite"`；`@media (prefers-reduced-motion: reduce)` 下关闭模糊交叉淡入与自动循环；窄屏 `390×844` 零横向溢出。

## 结构、尺寸与原创内容
- **舞台与主卡片 `.ctx-card`**：
  - `body`：`min-height: 100svh; display: grid; place-items: center; padding: 20px 12px; background: var(--bg); overflow-x: clip;`
  - `.ctx-card`：`position: relative; width: min(588px, calc(100vw - 24px)); padding: 26px 26px 22px; border-radius: 22px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--card-shadow);`（不设 `overflow: hidden`，确保 Agent 粉紫底晕完整可见）。
- **1. 顶栏 `.ctx-header`**（`margin-bottom: 18px; display: flex; align-items: baseline; justify-content: space-between;`）：
  - 左：`Context`（`18px/24px` 500，`letter-spacing: -0.02em`）+ `7px` 间距 + 状态副词 `.status-verb`（`18px/24px` 400 `--muted`，在 `reading` / `compacting` 间 `260ms` 模糊竖向交叉切换）。
  - 右：三位竖向数字滚轮 `.token-used`（`14.5px/20px` 500 `tabular-nums`，每位 `0.62em × 20px` 独立滚槽 + `k`）+ `5px` 间距 + `of 200k`（`14.5px` 400 `--muted`）。
- **2. 72 根分段竖条仪表 `.meter-track`**（`display: grid; grid-template-columns: repeat(72, minmax(0, 1fr)); gap: 2.5px; height: 22px; margin-bottom: 20px;`）：
  - 每根 `.meter-bar` 圆角 `2px`，总容量 `200k`（每根约 `2.78k`）；未填充空条自左向右线性柔淡（透明度从 `1` 渐淡至 `0.28`）。
  - 填充条按芯片顺序连续着色：`chat` 暖琥珀（压缩中褪为暖褐、压缩后缩至 2 根冷灰）、`file` 靛紫、`tab` 晴空青；支持与下方芯片悬停/聚焦双向高亮（其余条柔暗至 `0.34`）。
- **3. 8 枚原创上下文芯片 `.chip-grid`**（`display: flex; flex-wrap: wrap; gap: 8px 9px; margin-bottom: 28px; min-height: 112px; align-content: flex-start;`；在 `≥ 580px` 宽度下给第 6 枚 `API docs` 设 `margin-right: 92px` 确保稳定排成 3 + 3 + 2 三行）：
  - 第 1 行：`Chat history` `41k`（`chat`，压缩中变 `≡ Chat summary` `19k` → `4k` 并显虚线轮廓）、`checkout.md` `18k`（`file`，默认钉选带红色竖向图钉 SVG）、`ops.northstar.dev` `22k`（`file`）。
  - 第 2 行：`Issue tab` `9k`（`tab`）、`retries.ts` `14k`（`file`，根因锁定带靛紫描边环）、`API docs` `8k`（`tab`）。
  - 第 3 行（动态读入）：`Trace log` `31k`（`file`）、`Metrics tab` `16k`（`tab`）。
  - 单枚 `.ctx-chip`：`height: 32px; padding: 0 11px; border-radius: 9px; background: var(--chip-bg); gap: 6.5px; font: 500 13.5px/18px Inter;`；前置 `5.5px` 分类色圆点（摘要态切 `12×12` 三横线 `≡` SVG），Token 数为 `13px` 400 `--muted` `tabular-nums`。
- **4. 底部任务栏 `.ctx-footer`**（`display: flex; align-items: center; justify-content: space-between; min-height: 24px;`）：
  - 左侧状态文案（`13.5px/20px` `--muted`，按阶段切换）：`Task: trace why checkout latency spiked on Tue` → `Summarizing older chat to free up space` → `Kept key decisions, freed 37k` → 锁定根因后转为 `--fg` 500 `Found it: backoff clamp bug in retries.ts`。
  - 右侧一对克制的 `26×26` 透明圆角按钮：`Play/Pause` 与 `Replay`（`14×14` 线性 SVG，`--muted` 色）。
- **5. 浮游 Agent 指针与粉紫底晕深色胶囊 `.agent-cursor`**：
  - `position: absolute; top: 0; left: 0; pointer-events: none; z-index: 20;`，尖端对准目标芯片右下角，弹簧 `k = 210, c = 26` 平滑滑行。
  - `18×21` 锐利黑色斜箭头 SVG（带 `1.6px` 白描边）；右下方 `translate(12px, 12px)` 挂载深色胶囊 `.agent-pill`（`height: 30px; padding: 0 12px; border-radius: 9px; background: var(--pill-bg); border: 1px solid var(--pill-border);` 配粉紫底晕阴影），内含 `5.5px` 青色状态点（`#38bdf8`）、`Agent`（`12.5px` 600 `#f8fafc`）与模糊交叉切换的行动文本（`Reading docs` / `Reading trace log` / `Reading metrics` / `Compacting` / `Checking files` / `Found the cause`，`12.5px` 400 `#c4c8d4`），胶囊宽由弹簧 `k = 360, c = 32` 随文本伸缩。

## 双主题精确配色
- **浅色主题**：
  - `--bg: #f3f3f4`；`--surface: #fbfbfc`；`--border: rgba(20, 21, 26, 0.07)`；`--card-shadow: 0 1px 2px rgba(18, 20, 26, 0.04), 0 12px 32px rgba(18, 20, 26, 0.06)`。
  - `--fg: #16171b`；`--fg-rgb: 22, 23, 27`；`--muted: #636773`；`--chip-bg: #f2f3f5`；`--chip-compacting-bg: #f7f7f9`；`--chip-dash: rgba(22, 23, 27, 0.28)`；`--bar-empty: rgba(22, 23, 27, 0.095)`。
  - `--cat-chat: #e5ad52`；`--cat-chat-mid: #c6aa82`；`--cat-summary: #9a9ea9`；`--cat-file: #5e50ea`；`--cat-file-ring: rgba(94, 80, 234, 0.14)`；`--cat-tab: #37a8e0`；`--pin: #d6455d`；`--focus: #2231dd`。
  - `--pill-bg: #18191f`；`--pill-border: rgba(255, 255, 255, 0.10)`；`--pill-shadow: 0 8px 22px -2px rgba(232, 86, 138, 0.34), 0 3px 10px rgba(139, 92, 246, 0.18), 0 2px 6px rgba(0, 0, 0, 0.24)`。
- **深色主题（`prefers-color-scheme: dark`）**：
  - `--bg: #111113`；`--surface: #191a1f`；`--border: rgba(255, 255, 255, 0.08)`；`--card-shadow: 0 2px 6px rgba(0, 0, 0, 0.35), 0 18px 44px rgba(0, 0, 0, 0.52)`。
  - `--fg: #f3f4f6`；`--fg-rgb: 243, 244, 246`；`--muted: #9a9faa`；`--chip-bg: #22242b`；`--chip-compacting-bg: #202229`；`--chip-dash: rgba(255, 255, 255, 0.28)`；`--bar-empty: rgba(255, 255, 255, 0.095)`。
  - `--cat-chat: #ebb45b`；`--cat-chat-mid: #bfa47c`；`--cat-summary: #7d8290`；`--cat-file: #7c6ff5`；`--cat-file-ring: rgba(124, 111, 245, 0.24)`；`--cat-tab: #48bcf2`；`--pin: #f06277`；`--focus: #8f98ff`。
  - `--pill-bg: #0f1014`；`--pill-border: rgba(255, 255, 255, 0.16)`；`--pill-shadow: 0 10px 26px -2px rgba(236, 72, 153, 0.42), 0 4px 12px rgba(139, 92, 246, 0.26), 0 2px 8px rgba(0, 0, 0, 0.48)`。

## 交互与编排时序（8.8s 循环）
- `0.0s–1.4s`：初始 6 枚芯片（`112k`），Agent 指向 `API docs` 显示 `Reading docs`。
- `1.4s–3.0s`：滑入并模糊弹入 `Trace log 31k`，新增 11 根靛紫条、计数滚至 `143k`，胶囊切 `Reading trace log`。
- `3.0s–4.3s`：滑入 `Metrics tab 16k`，新增 6 根晴空青条、计数滚至 `159k`，胶囊切 `Reading metrics`。
- `4.3s–6.2s`：副词模糊切 `compacting`，`Chat history` 显虚线框、Token 由 `41k` 滚降至 `19k` 并变形为 `≡ Chat summary` 直至 `4k`；左侧琥珀条褪色左缩为 2 根冷灰条，总计降至 `122k`，胶囊显示 `Compacting`。
- `6.2s–8.8s`：副词回 `reading`，Agent 滑向 `retries.ts 14k` 依次显示 `Checking files` → `Found the cause`，`retries.ts` 亮起靛紫锁定环，底部切换主色 `Found it: backoff clamp bug in retries.ts`。

## 截图与 URL 参数
- 封面截图使用视口 `800×500`（DPR 1.6 输出 `1280×800`）、`query: "?state=compacting"`：走真实渲染管线定格在压缩中段——顶栏显示 `Context compacting` 与 `137k of 200k`；72 根竖条依次呈现 7 根暖褐褪色琥珀条 + 靛紫与晴空青分段条 + 向右柔淡空条；8 枚芯片排成 3-3-2 三行，首枚为带虚线框的 `≡ Chat summary 19k`、第 2 枚 `checkout.md 18k` 带红图钉；Agent 黑色指针停于 `Metrics tab` 右下缘、挂载带粉紫底晕的 `• Agent Compacting` 深色胶囊；底部左侧显示 `Summarizing older chat to free up space`，右侧显示暂停状态下的播放与重播小图标。
- 另支持 `?state=reading`（`159k` 满载读取态）、`?state=found`（`122k` 压缩完成、`retries.ts` 靛紫锁定环与 `Found the cause`）及默认 `?state=play` 自动循环。
