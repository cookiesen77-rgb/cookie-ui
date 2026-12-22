# Prompt

> 技法参考 Cue 组件 MCP Server Connect Sheet（https://www.cuedesign.space/?c=cue310），本文按公开预览实测数值重写，代码与全部几何图标 SVG 全自写（零外链图片/零 base64）。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：底缘锚定、宽 `min(380px, 100%)`、圆角 `30px` 的 MCP 服务连接抽屉组件（原创品牌 `Meridian`，端点 `mcp.meridian.app/mcp`）。抽屉内置顶部拉手、可拖拽且自动轮播的 3D 景深 6 图标轮播槽、平滑变形高度的三视图流转（介绍态 Intro → 客户端列表态 List → 配对连接态 Linking），以及带虚点流动、数据包往返穿梭、中央旋转弧线和绿色成功对勾脉冲环的模拟握手连接动效。所有客户端图标与品牌徽标均用原创简洁几何内联 SVG 绘制，支持深浅双主题、键盘 `Escape` 逐层返回与 `prefers-reduced-motion: reduce` 降级。

## 字体与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600` 与 `JetBrains+Mono:wght@400`。
- 字体栈：正文 `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（`-webkit-font-smoothing: antialiased;`），代码与工具清单 `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`。
- 精确排版：
  - 标题 `.sheet-title`：`17px` / `600` / `line-height: 1.3` / `letter-spacing: -0.01em` / `margin: 14px 4px 6px`。
  - 副标题 `.sheet-sub`：`13.5px` / `400` / `line-height: 1.45` / `margin: 0 4px`。
  - 主按钮 `.sheet-cta`：`15px` / `600` / `height: 44px` / `border-radius: 999px` / `margin-top: 16px`。
  - 列表项名 `.row-name`：`14.5px` / `400`；状态胶囊 `.row-pill`：`12.5px` / `500` / `height: 28px` / `padding: 0 12px`。
  - 代码块 `.code-box`：`12px` / `400` / `line-height: 1.55` JetBrains Mono；复制钮 `.copy-btn`：`11.5px` / `height: 26px` / `padding: 0 9px`；备用链接 `.alt-link`：`12.5px`。
  - 状态栏 `.status-bar`：`13px` / `line-height: 1.35`（右侧端点/时间 `11.5px` JetBrains Mono）；工具清单 `.tools-list`：`11.5px` JetBrains Mono。
- **双主题 Token**（默认深色，响应 `@media (prefers-color-scheme: light)` 切浅色，`html[data-theme="dark"|"light"]` 优先级最高）：
  - **深色**：`--bg: #1c1c1e`、`--fg: #f2f2f2`、`--sheet-bg: #0b0b0c`、`--sheet-rim: #232325`、`--grab: #3a3a3c`、`--topbtn-bg: #232325`、`--topbtn-hover: #2e2e30`、`--topbtn-fg: #d0d0d0`、`--muted: #8e8e93`、`--cta-bg: #f4f4f4`、`--cta-fg: #0b0b0c`、`--cta-hover: #ffffff`、`--panel-bg: rgba(255,255,255,0.035)`、`--panel-rim: rgba(255,255,255,0.05)`、`--row-hover: rgba(255,255,255,0.035)`、`--pill-bg: #2a2a2c`、`--pill-fg: #e6e6e6`、`--pill-rim: transparent`、`--ok-fg: #8bd4a1`、`--ok-accent: #3fbf6f`、`--ok-icon-fg: #062b12`、`--tile-bg: #f4f4f4`、`--tile-shadow: none`、`--ic-bg: #f4f4f4`、`--ic-rim: transparent`、`--stack-ring: #1a1a1b`、`--fade-rgb: 11, 11, 12`、`--me-bg: #111111`、`--me-rim: #333333`、`--beam-dot: #f2f2f2`、`--node-bg: #1c1c1e`、`--node-rim: rgba(255,255,255,0.16)`、`--node-fg: #9a9a9f`、`--code-bg: #0b0b0c`、`--code-rim: #262628`、`--code-fg: #cfcfcf`、`--copy-bg: #1e1e20`、`--copy-fg: #bdbdbd`、`--status-fg: #bdbdbd`、`--meta-fg: #6a6a6f`、`--notice-bg: #1d1d1f`、`--toast-rim: #2c2c2e`、`--toast-fg: #d6d6d6`。
  - **浅色**：`--bg: #f4f4f6`、`--fg: #111113`、`--sheet-bg: #ffffff`、`--sheet-rim: #e4e4e7`、`--grab: #dcdce0`、`--topbtn-bg: #f1f1f3`、`--topbtn-fg: #3a3a3e`、`--muted: #6e6e74`、`--cta-bg: #111113`、`--cta-fg: #ffffff`、`--panel-bg: #f7f7f8`、`--panel-rim: #ececef`、`--row-hover: #f0f0f2`、`--pill-bg: #ffffff`、`--pill-fg: #111113`、`--pill-rim: #e2e2e6`、`--ok-fg: #1f8a4c`、`--ok-icon-fg: #ffffff`、`--tile-bg: linear-gradient(180deg, #ffffff, #eeeef1)`、`--tile-shadow: inset 0 1px 0 #ffffff, inset 0 0 0 1px rgba(0,0,0,0.07), 0 14px 26px -10px rgba(20,20,30,0.32), 0 3px 6px -2px rgba(20,20,30,0.12)`、`--ic-bg: #f4f4f5`、`--ic-rim: rgba(0,0,0,0.06)`、`--stack-ring: #f7f7f8`、`--fade-rgb: 255, 255, 255`、`--me-bg: #111113`、`--me-rim: transparent`、`--beam-dot: #111113`、`--node-bg: #ffffff`、`--node-rim: rgba(0,0,0,0.14)`、`--code-bg: #f7f7f8`、`--code-rim: #ececef`、`--code-fg: #2a2a2e`、`--copy-bg: #ffffff`、`--copy-fg: #3a3a3e`、`--copy-rim: #e2e2e6`、`--status-fg: #3a3a3e`、`--meta-fg: #9a9aa0`。

## 布局、3D 景深轮播与原创几何图标

- 舞台 `.stage`：`min-height: 100vh; min-height: 100dvh; width: 100%; display: flex; justify-content: center; align-items: flex-end; padding: 24px 16px 40px; background: var(--bg); box-sizing: border-box;`。在 `@media (max-height: 660px)` 下切为 `padding: 20px 16px; align-items: center;`，使 `380×543` 的列表态抽屉在 `1024×640` 封面视口中垂直居中且零裁切。
- 抽屉 `.sheet`（`role="dialog"`, `aria-label="Connect Meridian to your AI"`）：`position: relative; width: min(380px, 100%); border-radius: 30px; overflow: hidden; background: var(--sheet-bg); box-shadow: inset 0 0 0 1px var(--sheet-rim); transition: height 0.55s cubic-bezier(0.22, 1, 0.36, 1);`；内壳 `.sheet-inner` `padding: 10px 14px 16px;`；拉手 `.grab` `36×4px`，`border-radius: 4px`，`margin: 0 auto 10px;`。
- 顶部圆形按钮 `.top-btn`（`30×30`，`top: 20px`，`border-radius: 999px`，`z-index: 9`）：左关闭钮 `.btn-close`（`left: 16px`，`13×13` 叉号 SVG，在 `.open` 与 `.linking` 显示），右返回钮 `.btn-back`（`right: 16px`，`14×14` 左尖括号 SVG，仅在 `.linking` 显示）。
- **3D 景深可拖拽轮播 `.carousel`**（`margin: 0 -14px; overflow: hidden; height: 150px`，`.open` 时 `140px`，`.linking` 时 `0`；左右两侧各铺 `width: 34%` 边缘渐隐蒙层 `.fade` 渐变至 `rgb(var(--fade-rgb))`）：
  - 6 枚 `76×76` 圆角 `18px` 瓷砖（`position: absolute; top: 50%; left: 50%;`），对每枚相对激活焦点 `pos` 的循环有符号偏移 `d ∈ [-3, 3]`（`a = |d|`）：
    - 水平位移 `tx`：`a <= 1 ? d * 92 : Math.sign(d) * (92 + (a - 1) * 86)`（`0 / ±92 / ±178 / ±264px`）
    - 垂直位移 `ty`：`a * 6`（`0 / 6 / 12 / 18px`）
    - 缩放 `sc`：`a <= 1 ? 1 - 0.16 * a : Math.max(0.55, 0.84 - 0.12 * (a - 1))`（`1 / 0.84 / 0.72 / 0.60`）
    - 模糊与亮度：`blur = a <= 1 ? 0.6 * a : 0.6 + 2.2 * (a - 1)`（`0 / 0.6 / 2.8 / 5px`），`brightness = a <= 1 ? 1 - 0.08 * a : Math.max(0.58, 0.92 - 0.14 * (a - 1))`（`1 / 0.92 / 0.78 / 0.64`）
    - 透明度与层级：`opacity = a <= 2 ? 1 : Math.max(0, 1 - (a - 2))`，`zIndex = 5 - Math.round(a)`
    - 过渡：`0.7s cubic-bezier(0.22, 1, 0.36, 1)`（拖拽中 `.dragging` 禁用过渡实现跟手，空闲每 `2600ms` 自动步进 `+1`，`?static=1` 或减少动态下暂停）。
- **6 个客户端与原创简洁几何内联 SVG（严禁外链图片或 base64）**：
  1. `Claude Code`（`claude`，CLI）：`#d97757` 暖陶橙 8 瓣放射星芒几何 SVG；命令 `$ claude mcp add --transport http meridian https://mcp.meridian.app/mcp`。
  2. `Cursor`（`cursor`，一键 + 备用配置）：`#18181b` 等轴立体六边形棱镜 SVG；主钮 `Add to Cursor`，次链 `or copy the config`。
  3. `VS Code`（`vscode`，一键 + 备用配置）：`#1f8ef1` 蓝折叠双折带尖括号 SVG；主钮 `Add to VS Code`，次链 `or copy the config`。
  4. `Windsurf`（`windsurf`，JSON 配置）：`#16161a` 几何双折浪 `W` SVG；副文 `Add this to windsurf/mcp_config.json.`（不得使用本机家目录符号路径）。
  5. `Codex`（`codex`，CLI，满铺瓷砖）：`#5b5bf6 → #3b3bd6` 渐变圆角底 + 白色 `>_` 终端提示符 SVG；命令 `$ codex mcp add meridian --url https://mcp.meridian.app/mcp`。
  6. `Antigravity`（`antigravity`，JSON 配置，满铺瓷砖）：`#11131a` 暗底 + 青蓝至靛蓝渐变拱形三角 `A` SVG；副文 `Add this to antigravity/mcp_config.json.`。

## 三视图内容、握手动画与 URL 参数

- **View 0（Intro，`380×351`）**：标题 `Meridian, inside your AI`、副文 `Connect Meridian to Claude, Cursor or VS Code. Ask for anything in your workspace without leaving the chat.`、主钮 `Connect now`。
- **View 1（List，`380×543` 折叠 / `380×647` 展开）**：标题 `Bring Meridian to your AI`、副文 `Your agent can search, read and update your workspace through one MCP server.`、圆角 `18px` 列表卡（`padding: 4px 0`）含前 4 行 `52px` 客户端行（左 `30×30` 圆角 `9px` 图标盒 + 名称 + 右 `Connect` 胶囊或已连态 `● Connected · 12 tools`）及底部展开行 `2 more clients`（左侧两枚重叠 `20×20` 圆角 `6px` 叠放小图标 `margin-left: -7px` + 右侧旋转下拉箭头，展开后显示 `Codex`、`Antigravity` 且文案切为 `Show fewer`）。
- **View 2（Linking）**：
  - `.pair`（`height: 120px`）：左 `56×56` 深黑 Meridian 几何 `M` 瓷砖 + `84px` 虚点连线 `.beam`（`.done` 时收拢至 `64px` 实绿线 `#3fbf6f`）含往返穿梭白点与中央 `28×28` 链环/旋转弧/绿勾节点 + 右 `56×56` 目标客户端瓷砖。
  - 点击一键按钮或代码块 `Copy`（弹出顶部 `Copied` Toast）进入 `.busy`（`Waiting for <Client>…` + spinner），约 `2.4s` 后进入 `.done`（标题 `Connected to <Client>`、副文 `Try asking <Client>: "Find the Q4 launch plan in Meridian".`、状态 `Connected · 12 tools` + `just now`、12 个原创工具名 `find_docs / read_note / new_issue / edit_issue / list_spaces / find_members / digest / post_reply / attach_file / read_metrics / run_sql / send_alert` 错峰淡入、底部 `Done` 主钮）。
- **URL 定格参数**：`?view=intro|list|link`、`?expanded=1`、`?client=claude|cursor|vscode|windsurf|codex|antigravity`、`?status=idle|busy|done`、`?focus=0..5`、`?theme=dark|light`、`?static=1`。封面截取采用 `1024×640`（`1.25×` 输出 `1280×800`）+ `?view=list&focus=2&theme=dark&static=1`。

English summary: a single-file bottom-anchored `min(380px, 100%)` rounded (`30px`) MCP Server Connect Sheet for the fictional brand `Meridian` (`mcp.meridian.app/mcp`), using `Inter` 400/500/600 and `JetBrains Mono` 400 via Google Fonts and zero external images or base64 assets. Features a top grab bar, a draggable & auto-rotating 3D depth-of-field 6-tile icon carousel (`76×76` tiles with exact scale/blur/brightness/opacity falloff and `34%` edge fade masks) built with 6 original geometric inline SVGs (`Claude Code`, `Cursor`, `VS Code`, `Windsurf`, `Codex`, `Antigravity`), and three height-morphing views (`0.55s cubic-bezier(0.22,1,0.36,1)`): (1) Intro (`Meridian, inside your AI` + `Connect now`), (2) Client List (`Bring Meridian to your AI`, 4 rows + expandable `2 more clients` row with overlapping `20×20` mini badges), and (3) Linking view with an animated Meridian-to-client dotted beam, shuttling packet, spinning halo node, green connected tick with pulse ring, copyable CLI/JSON config (using relative config paths only), and 12 staggered monospace tool names. Full dark & light dual themes, Escape navigation, `:focus-visible`, `prefers-reduced-motion`, and `?view=list&focus=2&theme=dark&static=1` captured at `1024×640`.
