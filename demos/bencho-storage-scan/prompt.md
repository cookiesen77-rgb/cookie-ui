# Prompt · 点阵存储扫描与粒子清理（Storage Matrix Scan）

> 技法参考 Bencho Finds「Storage Scan」（原设计 keshav，`https://bencho.dev/finds/kshvbgde-storage-scan`）：只借鉴「9 类彩色聚簇点阵分段存储条 + 扫描亮白前沿波 + 悬停聚焦单段与头部洞见联动 + 点击清理时该段缩窄并将点阵微粒向上蒸发飘散」的视觉结构与动效编排；应用名、文件路径、容量数值与提示文案全部自拟，代码自写，MIT。

做一个单文件 HTML，居中展示一张 `588px` 宽的磁盘存储扫描卡片：顶部总容量与动态状态/洞见副行、右上 `Rescan` 钮、9 色聚簇点阵分段存储条（含上方粒子升腾留白区）、3×3 分类图例网格，以及底部分割线下的可清理建议栏与主操作按钮。

## 公共约定
- 单文件 HTML，除 Google Fonts `<link>` 外零外部依赖；`<head>` 加载 `Inter:wght@400;500;600` 与 `JetBrains Mono:wght@400;500`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 双主题配色（正文与辅助文字对比度均 ≥ 4.5:1）：
  - **浅色（默认）**：`--stage: #f3f3f4; --slab: #ffffff; --on: #17181a; --muted: #595d66; --bar-bg: #f5f6f8; --divider: rgba(23, 24, 26, 0.08); --border: rgba(23, 24, 26, 0.08); --hover-pill: rgba(23, 24, 26, 0.055); --btn-bg: rgba(23, 24, 26, 0.07); --btn-bg-hover: rgba(23, 24, 26, 0.12); --focus: #2231dd; --ok: #16a34a`，阴影 `0 1px 2px rgba(23, 24, 26, 0.04), 0 12px 32px rgba(23, 24, 26, 0.06)`。
  - **深色（`prefers-color-scheme: dark`）**：`--stage: #111113; --slab: #181a1b; --on: #f4f4f6; --muted: #9499a4; --bar-bg: #121415; --divider: rgba(255, 255, 255, 0.08); --border: rgba(255, 255, 255, 0.07); --hover-pill: rgba(255, 255, 255, 0.065); --btn-bg: rgba(255, 255, 255, 0.10); --btn-bg-hover: rgba(255, 255, 255, 0.16); --focus: #8f98ff; --ok: #4ade80`，阴影 `0 1px 2px rgba(0, 0, 0, 0.4), 0 16px 40px rgba(0, 0, 0, 0.45)`。
- 卡片宽 `min(588px, calc(100vw - 24px))`，`border-radius: 16px; border: 1px solid var(--border); background: var(--slab)`，桌面 `1440`、组件 `640`、手机 `390` 均无横向溢出（`< 500px` 时 3 列图例重排为 2 列）。
- 凡在 `Inter` 下使用 `font-variant-numeric: tabular-nums` 的规则，请目检确认小数点间距正常并附上 `/* tnum-checked: ... */` 注释。所有虚拟文件路径一律以 `/` 开头（如 `/Library/Caches/pnpm-store`），不要使用家目录波浪号前缀。

## 9 类存储数据（总容量 512 GB）

| id | 名称 | 初始容量 | 清理后 | 浅色段色 | 深色段色 | 悬停洞见文案 |
|---|---|---|---|---|---|---|
| `apps` | Apps | `51.4 GB` | — | `#257be0` | `#429ef0` | `138 apps. VectorLab accounts for 11.8 GB.` |
| `developer` | Developer | `37.8 GB` | — | `#16a34a` | `#55e86f` | `SDKs, simulators, and 14.2 GB of build caches.` |
| `photos` | Photos | `56.2 GB` | — | `#db2777` | `#f3459b` | `13,420 photos and 380 clips kept locally.` |
| `videos` | Videos | `43.6 GB` | — | `#7c3aed` | `#9768ed` | `Screen captures use 22.4 GB, mostly this quarter.` |
| `documents` | Documents | `40.9 GB` | — | `#0891b2` | `#37e0f0` | `Largest file is BrandBook-Final.psd at 3.6 GB.` |
| `audio` | Audio | `12.8 GB` | — | `#ca8a04` | `#e9da42` | `Lossless stems and voice memos across 4 folders.` |
| `system` | System | `33.5 GB` | — | `#64748b` | `#a8b0cf` | `OS snapshots, logs, and swap managed by the system.` |
| `caches` | Caches | `46.2 GB` | `1.2 GB` | `#ea580c` | `#ef8230` | `Temporary app caches. Rebuilt automatically as needed.` |
| `trash` | Trash | `31.2 GB` | `0.0 GB` | `#dc2626` | `#ed5052` | `Deleted files waiting to be permanently removed.` |

- 初始总占用 = `353.6 GB` / `512 GB`（可用 `158.4 GB`）。

## 卡片结构与尺寸
卡片分上下两区：主内容区 `padding: 20px 22px 16px`，下方一条 `1px solid var(--divider)` 分割线，底部建议栏 `padding: 13px 22px; min-height: 58px`。

1. **头部（Header）**：左右两端对齐。
   - 左上主行：`353.6 GB`（`Inter 600 22px/28px; letter-spacing: -0.02em; tabular-nums; color: var(--on)`）与 `of 512 GB used`（`Inter 400 13px/20px; color: var(--muted)`）基线对齐（`gap: 6px`）。
   - 左下次行（固定 `height: 20px; margin-top: 2px; gap: 7px`，单行省略，防止状态切换引起高度跳动）：
     - 扫描中：`Calculating`（`500 12px var(--on)`）+ 虚拟路径（`JetBrains Mono 400 11.5px var(--muted)`）。
     - 清理中：`Clearing caches` 或 `Emptying Trash`（`500 12px var(--on)`）+ 路径（如 `/Library/Caches/pnpm-store`，`JetBrains Mono 400 11.5px var(--muted)`）。
     - 悬停/聚焦某类：`12px` 分类色 SVG 图标 + 分类名（`500 12px var(--on)`）+ 容量（`12px var(--muted) tabular-nums`）+ `·` + 洞见文案（`12px var(--muted)`）。
     - 清理完成后：绿色 `✓` + `Freed XX.X GB`（`500 12px var(--on)`）+ `· XXX.X GB available`（`var(--muted)`）。
     - 普通稳态：`158.4 GB available`（`12px var(--muted)`）。
   - 右上 `Rescan` 按钮：高 `28px; padding: 0 8px; border-radius: 7px`，透明底，内含 `13px` 环形刷新 SVG 图标（扫描中旋转）+ `Rescan`（`Inter 500 12px var(--muted)`，悬停转 `var(--on)` 与 `--hover-pill` 底，工作期间 `disabled`）。
2. **点阵存储条与粒子升腾画布（Canvas）**：
   - 单个高分 `<canvas>`（初始 `width="0" height="0"`，`ResizeObserver` 按 `devicePixelRatio` 更新），`width: 100%; height: 108px; margin-top: -10px`：
     - **上方 `26px`**：完全透明的粒子升腾留白区，供清理时橙/红发光微粒飘出存储条顶缘之上。
     - **下方 `82px`**：存储条本体（全宽、圆角 `10px`）。
   - **底槽与背景格点**：圆角 `10px` 槽底填充 `--bar-bg` + `1px solid var(--divider)` 外描边；整个槽内铺均匀正交点阵（步距 `pitch = 4.5px`，约 120 列 × 17 行），未占用右侧区域画柔和暗淡的背景微点（半径 `0.85px`，不透明度 `0.10–0.14`）。
   - **9 个分类彩色点阵区块**：
     - 各段按 `gb / 512` 占连续水平宽度 `[x0, x1]`，段间紧邻留约 `1.5px` 视觉间隔；首段左上/左下 `10px` 圆角，末段或贴右时保持圆角规整，其余内部段使用微圆角 `2px`。
     - 每段绘制柔和着色浅底（浅色约 `10%` / 深色约 `12%` 该段色）+ **`1.2px` 清晰段色外框**（深色主题叠加轻柔 `shadowBlur: 5` 霓虹微光）。
     - 每段内部在 `4.5px` 格点上绘制**聚簇发光点阵**：外周顶边/底边与左右边缘一圈点半径较大（约 `1.45px`）且高亮饱和，内部点按确定性 2D 伪随机聚簇场在 `0.85px–1.55px` 间起伏并对应调节不透明度（`0.28–0.95`），呈现精致的像素矩阵/电路集群肌理。
     - **悬停/聚焦聚焦态**：悬停存储条某段或悬停/聚焦下方任一图例项时，其余 8 段平滑降至不透明度 `0.24`，当前高亮段保持 `1.0` 且框线微亮。
   - **动效 1 · 扫描推进（`Rescan`）**：约 `2.2s` 从左向右渐进展开，前沿带一道 `24px` 亮白扫描高光波，各分类与总容量同步递升。
   - **动效 2 · 粒子蒸发清理（`Clear caches` / `Empty Trash`）**：
     - 持续约 `2.0s`：目标段容量平滑缩减至清理后值，右侧段同步左移补位；
     - 在目标段右缘收缩前沿（宽约 `10px` 的活跃消融带）叠加柔和段色光晕，并持续释放向上飘散的 **发光微粒（Sparks）**（`1.4px–2.8px` 方形/圆形暖橙或绯红微粒，混入少量亮白高光核心，`vy = -32..-78 px/s`、`vx = -14..+14 px/s`），**清晰向上飘出存储条顶缘进入上方 26px 留白区**后渐隐消散。
3. **3×3 分类图例网格（Legend Grid）**：
   - `margin-top: 14px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px 14px`（`< 500px` 改为 2 列）。
   - 排布顺序按行：
     - 第 1 行：`Apps` | `Developer` | `Photos`
     - 第 2 行：`Videos` | `Documents` | `Audio`
     - 第 3 行：`System` | `Caches` | `Trash`
   - 每格为原生 `<button type="button">`（高 `28px; padding: 0 7px; border-radius: 7px`）：左端 `14×14` 自绘简洁彩色轮廓 SVG 图标（窗口、终端、相片、播放窗、文档、音符、齿轮、叠层、废纸篓）+ 分类名（`Inter 500 12.5px var(--on)`）；右端容量（`Inter 400 12px tabular-nums var(--muted)`）。
   - 任意一项悬停/聚焦时，该项背景亮起 `--hover-pill`，其余 8 项柔淡至 `opacity: 0.42`。
4. **底部建议操作栏（Footer）**：左右两端对齐。
   - 左侧：`15×15` 图标 + 单行说明文案（`Inter 400 12.5px var(--muted)`）：
     - Caches 未清：`Caches are using 46.2 GB. Apps rebuild them automatically.` + 右侧按钮 `Clear caches`。
     - Caches 已清、Trash 未清：`Trash holds 31.2 GB of previously deleted files.` + 右侧按钮 `Empty Trash`。
     - 全部已清：绿色对勾图标 + `Nothing else needs clearing right now.`，隐藏右侧按钮。
     - 扫描中：旋转小图标 + `Looking for space you can reclaim…`，隐藏右侧按钮。
   - 右侧操作按钮：高 `32px; padding: 0 14px; border-radius: 8px; background: var(--btn-bg); border: 1px solid var(--border); color: var(--on); font: 500 12.5px Inter`，悬停 `--btn-bg-hover`，按下 `scale(0.97)`，清理进行中禁用（可淡化或保持克制）。

## 键盘无障碍与降级
- 所有图例项、`Rescan`、底部清理按钮均为原生 `<button>`，`:focus-visible` 呈现 `2px solid var(--focus)` 外环；图例聚焦与鼠标悬停共享高亮逻辑，变更写入 `aria-live="polite"`。
- `prefers-reduced-motion: reduce`：跳过扫描波与粒子飘散动画，状态变更直达结果态。

## 截图定格参数
- 默认加载（无参数）：简短扫描后落入稳态，可任意悬停、清理与 `Rescan`。
- `?settled`：直接跳过扫描落定稳态（`353.6 GB`）。
- `?hover=caches`（或任意分类 id）：定格稳态并高亮该分类（其余段与图例柔淡，头部展示洞见）。
- `?clear=caches&at=0.45`（**封面截图参数**，视口 `640×400` 2× 输出 `1280×800`）：以确定性种子（PRNG，如 `Mulberry32`）直接定格在「清理 Caches 进行至 45%」的精确瞬间——
  - 顶部显示 **`333.4 GB`** `of 512 GB used`，副行显示 **`Clearing caches`** `/Library/Caches/pnpm-store`；
  - 存储条中 9 个彩色点阵段均清晰可见，其中橙色 `Caches` 段已缩减至约 `26.0 GB`（图例同步显示 `Caches 26.0 GB`），红色 `Trash` 紧贴其右侧，在橙色收缩右前沿升腾起一簇清晰醒目的橙金色发光微粒云、越过存储条顶缘向上飘散；
  - 底部栏保留 `Caches are using 46.2 GB. Apps rebuild them automatically.` 与右侧 `Clear caches` 按钮。
- `?done`：全部清理完后的终态（`277.4 GB used`）。
