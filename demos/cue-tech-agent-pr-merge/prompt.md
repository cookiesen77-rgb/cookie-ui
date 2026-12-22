# Prompt

> 技法参考 Cue 组件 Agent Pull Request Merge（https://www.cuedesign.space/?c=cue306），本文按公开预览实测数值重写，代码与 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：居中 `max-width: 640px` 的智能体 PR 冲突合并对话工作流。自上而下依次为：右对齐用户提示气泡、思考耗时行（`› Worked for 2s`）、带三轨 Git 提交树 SVG 与可折叠行内冲突代码对比框的 PR 合并状态卡、智能体流式文字说明、人工确认双按钮栏（`Merge main in and resolve` / `Show me the diff`），以及带状态胶囊与变更统计块的底部输入框壳。点击 `Show me the diff` 以 `grid-template-rows: 0fr → 1fr` 展开冲突上下行代码；点击 `Merge main in and resolve` 在提交图第 1 行插入合并提交、平滑折叠两条冲突行并展开合并结果行、驱动 `0/38 → 38/38` 测试进度条直至切换为 `Merged` 与 `Replay` 重播态。支持深浅双主题、`390×844` 零横向溢出与 `prefers-reduced-motion: reduce` 降级。

## 字体与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600;700` 与 `JetBrains+Mono:wght@400`。
- 字体栈：正文 `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（`-webkit-font-smoothing: antialiased;`），等宽 `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`。
- 精确排版：
  - 用户气泡 `.msg-user`：`14px` / `400` / `line-height: 1.5`；思考行 `.think-row`：`13px` / `400`（秒数 `tabular-nums`，非等宽规则加 `/* tnum-checked: 仅数字与s无冒号逗号 */`）。
  - 卡片标题 `.pr-title`：`14px` / `500` / `letter-spacing: -0.01em`（PR 编号 `#214` `400`）；右上状态 `.pr-status`：`12.5px` / `400`。
  - 提交行 `.commit-row`：`13.5px` / `400` / `height: 28px`；冲突文件 `.why` `11px` Mono；分支标 `.tag` `11.5px` Mono；右元信息 `.meta` `12px`（提交哈希 `11.5px` Mono）。
  - 冲突代码框 `.diff-box`：`12px` / `1` Mono；头栏 `.diff-hd` `11.5px`；行高 `.diff-line` `28px`；作者 `.who` `11.5px` Inter。
  - 底栏 `.card-foot`：`13px`（右侧计数 `12px` Mono）；智能体说明 `.agent-say`：`14.5px` / `1.65`（行内 `code` `12.5px` Mono，`b` `500`）。
  - 操作钮 `.btn-primary` / `.btn-secondary`：`13px` / `height: 36px` / `padding: 0 16px` / `border-radius: 999px`（主钮 `500`）；输入框胶囊 `.chip`：`12px` / `height: 28px`；输入提示：`14px`；重播链：`12.5px`。
- **双主题 Token**（默认深色，支持 `@media (prefers-color-scheme: light)` 切浅色且 `html[data-theme="dark"|"light"]` 优先级最高）：
  - **深色**：`--page: #000000`、`--card: #0d0d0d`、`--raised: #141414`、`--rim: #1d1d1d`、`--bubble: #161616`、`--text: #ededed`、`--body: #e6e6e6`、`--soft: #bdbdbd`、`--dim: #6a6a6a`、`--faint: #4f4f4f`、`--amber: #d9a95b`、`--amber-text: #e0b46a`、`--amber-why: #8a6a33`、`--amber-fg: #1a1206`、`--lane-main: #8a8a8a`、`--lane-feat: #6b8cff`、`--lane-side: #3ccfa0`、`--lane-dashed: #5a5a5a`、`--ours-bg: rgba(107,140,255,0.07)`、`--theirs-bg: rgba(217,169,91,0.07)`、`--res-bg: rgba(237,237,237,0.06)`、`--foot-line: #191919`、`--meter-track: #262626`、`--btn2-rim: #262626`、`--btn1-fg: #0a0a0a`、`--code-inline-bg: #161616`、`--lineno: #3e3e3e`、`--input-ph: #555555`、`--block-off: #333333`。
  - **浅色**：`--page: #f6f6f7`、`--card: #ffffff`、`--raised: #f4f4f6`、`--rim: #e4e4e7`、`--bubble: #ececef`、`--text: #111113`、`--body: #18181b`、`--soft: #4b4b52`、`--dim: #6e6e76`、`--faint: #8e8e96`、`--amber: #c27d16`、`--amber-text: #9a5f0a`、`--amber-why: #a16207`、`--amber-fg: #ffffff`、`--lane-main: #8e8e96`、`--lane-feat: #3b6cf6`、`--lane-side: #109e74`、`--lane-dashed: #b4b4bc`、`--ours-bg: rgba(59,108,246,0.08)`、`--theirs-bg: rgba(194,125,22,0.09)`、`--res-bg: rgba(17,17,19,0.05)`、`--foot-line: #ececef`、`--meter-track: #e4e4e7`、`--btn2-rim: #dcdce0`、`--btn1-fg: #ffffff`、`--code-inline-bg: #ececef`、`--lineno: #a1a1aa`、`--input-ph: #8e8e96`、`--block-off: #d4d4d8`。

## 布局、三轨 Git 图与精确文案（`1280×800` 封面 & `390×844` 零溢出）

- 舞台 `.stage`：`min-height: 100vh; min-height: 100dvh; width: 100%; background: var(--page); padding: 40px 16px; display: flex; justify-content: center; align-items: center; box-sizing: border-box;`（`@media (max-height: 820px)` 缩为 `padding: 20px 16px;`）。
- 主列 `.chat`：`width: 100%; max-width: 640px; min-width: 0; display: flex; flex-direction: column; gap: 14px;`。所有子容器（`.pr-card`、`.peek`、`.peek > div`、`.diff-box`、`.diff-line`、`.commit-row`）均加 `min-width: 0;`，`@media (max-width: 560px)` 隐藏提交哈希 `code`、`.why` 与 `.tag`，保证 `390×844` 零横向溢出。
- 6 个自上而下区块：
  1. **用户气泡 `.msg-user`**（`align-self: flex-end; max-width: 76%; border-radius: 18px 18px 6px 18px; padding: 10px 14px; background: var(--bubble);`）：
     - `Open a PR for the token cache refactor and merge it once it's green.`
  2. **思考行 `.think-row`**：`11×11` 右尖括号 SVG + `Worked for 2s`。
  3. **PR 合并卡片 `.pr-card`**（`border-radius: 18px; padding: 16px 16px 14px; background: var(--card); box-shadow: inset 0 0 0 1px var(--rim);`）：
     - **顶栏 `.pr-hd`**：左 `Cache signing keys in the edge proxy` + `#214`；右 `6px` 状态圆点 + `Can't merge cleanly`（琥珀 `.warn`）/ `Checking` / `Resolving` / `Merged`（`.ok`）。
     - **三轨 Git 提交图 `.graph-wrap`**（左 `56px` 内联 SVG，3 轨 `x = 14 / 28 / 42`，每行 `28px`，第 `i` 行圆心 `cy = i * 28 + 14`；默认冲突态 8 行总高 `224px`，点击解决插入新行后 9 行总高 `252px`）：
       - 路径（`stroke-width: 1.5; fill: none;`）：`main` 灰竖线（`x=14`）、`feat/key-cache` 蓝竖线与底部分叉贝塞尔曲线（`x=28`）、`feat/billing-hooks` 翡翠绿分叉与并回贝塞尔弧（`x=42`, `opacity: 0.45`）、顶部合并弧 `M28 42 C28 28 14 28 14 14`（冲突态虚线 `2 3` 琥珀色，合并态实线 `--text`）；解决态补绘 `M14 98 C14 70 28 70 28 42` 合并线。
       - 顶部节点（`cx=14, cy=14`）：冲突态为 `r=7` 琥珀描边圆 + `!`；检查/测试态为旋转弧；合并态为 `r=8` 实心 `--text` 圆 + 对勾。普通节点 `r=3.4`（冲突态第 3、4 行 `main` 提交变琥珀）；解决态插入行节点（`cx=28, cy=42`）为 `r=6.5` 蓝环 + `r=2.6` 蓝心。
       - 8 条初始提交行（`padding-left: 52px; height: 28px; display: flex; align-items: center; gap: 8px;`）：
         0. `Merge into main` | 右：`conflict`（琥珀）
         1. *(解决后插入)* `Merge main into feat/key-cache` | `7c4a19` `You · now`
         2. `Add key cache expiry tests` `feat/key-cache`（蓝） | `e41b92` `You · now`
         3. `Verify tokens with active keyring` `proxy.ts` `main` | `8ad14c` `Maya · 6m`（冲突态 `.hot` 琥珀）
         4. `Rotate proxy signing keys` `proxy.ts` | `c2e80a` `Maya · 18m`（冲突态 `.hot` 琥珀）
         5. `Refresh cache entries near TTL` | `f90b31` `You · 25m`
         6. `Add webhook retry backoff` `feat/billing-hooks`（绿） | `a74d18` `Owen · 32m`（`.dim`）
         7. `Parse key expiry from header` | `3b6e20` `You · 40m`
         8. `Bump vite to 6.2` | `5d1f8c` `Owen · 3h`
     - **行内冲突代码折叠块 `.peek`**（`background: var(--raised); border-radius: 12px; margin: 12px 0 2px;`）：
       - 头栏：`proxy.ts · line 58, changed on both sides` | `1 conflict`（解决后 `proxy.ts · line 58` | `resolved, both kept`）
       - 上下文上/下折叠区（默认收起，点 `Show me the diff` 以 `grid-template-rows: 0fr → 1fr` 展开）：56 `export async function lookup(req: Request) {`、57 `  if (!cache.isStale(req.keyId)) return cache.get(req.keyId)` / 59 `  return cache.write({ ttl })`、60 `}`
       - 冲突双行（每行 `height: 28px`，解决后收拢至 `height: 0; opacity: 0`）：
         - `58`（蓝左条 `inset 2px 0 0 var(--lane-feat)` + `--ours-bg`）：`const ttl = cache.extend(15 * MIN)` | `You · 25m`
         - `58`（琥珀左条 `inset 2px 0 0 var(--amber)` + `--theirs-bg`）：`const ring = keyring.active(req.kid)` | `Maya · 18m`
       - 合并单行（解决后展开，亮左条 `inset 2px 0 0 var(--text)` + `--res-bg`）：`58` `const ttl = cache.extend(15 * MIN, keyring.active(req.kid))` | `both`
     - **底栏 `.card-foot`**（`min-height: 41px; margin-top: 12px; padding: 12px 2px 0; border-top: 1px solid var(--foot-line);`）：冲突态展示 `16×16` 琥珀 `!` 圆标 + `main moved on while I worked: 2 commits touch the same lines`；测试态展示 spinner + `Running tests` + 右侧 `N/38` 与 `72×3px` 进度条；合并态展示白勾圆 + `Merged into main` + `38 checks passed`。
  4. **智能体说明 `.agent-say`**：
     - 冲突态：`PR #214 is open, but main moved on: Maya's change touched the same lines in proxy.ts. I can merge main in and keep both.`（`#214` 加粗 `500`，`main` 与 `proxy.ts` 用等宽圆角徽标 `code`）。
     - 合并态：`Merged #214 into main. Both changes are in: cache now extends with the active keyring, and all 38 checks passed.`
  5. **操作按钮行 `.acts`**（`display: flex; gap: 8px; flex-wrap: wrap;`）：实心主钮 `Merge main in and resolve`（`background: var(--text); color: var(--btn1-fg);`）+ 描边次钮 `Show me the diff`（点击切换为 `Hide the diff`）；合并后切为居中下划线 `Replay` 按钮。
  6. **底部输入框壳 `.composer`**（`margin-top: 6px; border-radius: 20px; padding: 12px 12px 12px 16px; background: var(--card); box-shadow: inset 0 0 0 1px var(--rim);`）：
     - 胶囊行：状态胶囊（小圆圈/对勾 + `PR #214 · waiting on you`）+ 统计胶囊（`+418` `−29` + 5 枚 `5×5px` 小方块 4 亮 1 暗；合并后 `+424` `−31`）。
     - 输入行：`Ask anything, or type / for skills` + `30×30` 圆形上箭头发送钮。

## URL 参数与封面视口

- `?stage=checking|conflict|diff|resolving|testing|merged`（未传时自动演播检查 → 冲突待确认）、`?theme=dark|light`、`?static=1`（冻结动画首帧直达目标态）。
- 封面截取采用 `1280×800` + `?stage=conflict&theme=dark&static=1`。

English summary: a centered `max-width: 640px` single-file HTML AI Agent Pull Request Merge workflow (`Inter` 400/500/600/700 + `JetBrains Mono` 400 via Google Fonts) on a `#000000` dark / `#f6f6f7` light stage. Stacked vertically: (1) right-aligned user prompt bubble (`Open a PR for the token cache refactor and merge it once it's green.`), (2) `› Worked for 2s` timer row, (3) `18px`-radius `#0d0d0d` PR card (`Cache signing keys in the edge proxy #214`, amber `• Can't merge cleanly`) with a `56px`-wide 3-lane SVG git graph (`main` gray at `x=14`, `feat/key-cache` `#6b8cff` at `x=28`, `feat/billing-hooks` `#3ccfa0` at `x=42`, `28px` rows), an expandable `proxy.ts · line 58` inline conflict diff box (`ours` blue / `theirs` amber collapsing into a single resolved line, plus `grid-template-rows` context diff toggle), and a `41px` status footer (`! main moved on while I worked: 2 commits touch the same lines`), (4) streamed agent explanation with inline `code` badges, (5) `Merge main in and resolve` + `Show me the diff` pill buttons driving the `Resolving → Running tests (0/38..38/38 with 72×3px meter) → Merged + Replay` state machine, and (6) bottom composer shell with status & `+418 −29` 5-block diffstat chips. Zero horizontal overflow at `390×844`, dual themes, `prefers-reduced-motion`, and `?stage=conflict&theme=dark&static=1` captured at `1280×800`.
