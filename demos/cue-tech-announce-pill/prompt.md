# Announce Pill Into Card（公告胶囊原地展开卡片）

从零实现一个单文件 HTML（零外部构建与第三方 JS/CSS 依赖，仅通过 Google Fonts 加载 `Inter` 400/500/600 与 `JetBrains Mono` 500/600），还原一款固定锚定在 Hero 顶部的公告胶囊：默认呈单行 `36px` 胶囊形态并以 3 段 `5s` 进度条自动轮播 3 条公告，点击后**原地无缝形变为宽 `500px` 的完整公告卡片并覆盖在下方 Hero 标题之上（绝不挤压下方标题产生版面跳动）**，内部包含金属光泽徽章、2 行说明文案、主次操作按钮与实时等宽倒计时芯片（技法参考 Cue 组件 Announce Pill Into Card，所有代码、文案与 SVG 图标均原创自写）。

## 1. 字体、色彩与双主题

### 字体
- `<head>` 通过 Google Fonts `<link>`（含 `preconnect` 与 `display=swap`）加载：
  - `Inter`：`wght@400;500;600`
  - `JetBrains Mono`：`wght@500;600`
- 回退栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  - `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

### 浅色主题（默认，`html[data-theme="light"]`）
- 页面背景 `--page-bg`：`#f3f3f2`
- 外层画框 `--frame-bg`：`#e9e9e6`
- 内层 Hero 舞台卡 `--stage-bg`：`#fafaf8`，圆角 `24px`
- 公告胶囊/卡片底色 `--card-bg`：`#ffffff`，收起态内描边 `inset 0 0 0 1px #e6e5e1`，展开态叠加柔和投影 `0 10px 28px rgba(23, 24, 26, 0.06), inset 0 0 0 1px #e6e5e1`
- 文字层级：`--fg: #17181a`、`--muted: #6e6e73`、`--subtle: #a3a29c`
- 进度条底轨 `--track-bg`：`#e6e5e1`，填充色 `--fg`（已走过页保持 `opacity: 0.35`）
- 倒计时芯片底色 `--chip-bg`：`#f2f2ef`，圆角 `6px`，文字 `--fg`
- 金属石墨光泽徽章与主按钮渐变：
  - `linear-gradient(#76767b 0%, #4a4a4e 48%, #3a3a3d 100%)`
  - 三层内发光阴影：`inset 0 0 0 1px rgba(255, 255, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.38), inset 0 -1px 0 rgba(0, 0, 0, 0.25)`，文字 `#ffffff`
- 翠绿光泽徽章（第 3 页 `New`）：
  - `linear-gradient(#58c47c 0%, #2f9e57 48%, #258a4a 100%)`，同款三层内发光阴影，文字 `#ffffff`

### 深色主题（`@media (prefers-color-scheme: dark)` 与 `html[data-theme="dark"]`）
- `--page-bg: #121214`、`--frame-bg: #19191c`、`--stage-bg: #1f1f23`、`--card-bg: #27272c`（内描边 `#36363d`，展开带 `0 14px 36px rgba(0, 0, 0, 0.35)`）、`--fg: #f3f3f5`、`--muted: #a1a1aa`、`--subtle: #71717a`、`--track-bg: #383840`、`--chip-bg: #32323a`，金属石墨按钮调整为 `linear-gradient(#5c5c64 0%, #3d3d43 48%, #2e2e33 100%)`。

## 2. 结构、几何与原地无位移形变

- 页面舞台：`min-height: 100vh; display: grid; place-items: center; padding: 24px;`（`≤ 560px` 窄屏 `padding: 12px 10px 28px; align-content: start;`）。
- 外层画框：`width: 100%; max-width: 1392px; padding: 32px 16px;`（`1440×900` 下 `1392×424`）。
- 内层 Hero 舞台：`width: 100%; max-width: 1180px; margin: 0 auto; min-height: 360px; border-radius: 24px; padding: 40px 20px 64px; display: flex; flex-direction: column; align-items: center; text-align: center; position: relative;`（窄屏 `padding: 28px 12px 48px;`）。
- **固定 `36px` 锚定槽位**：`position: relative; width: 100%; height: 36px; display: flex; justify-content: center; z-index: 10;`。
  - 变形卡片 `[role="region"][aria-label="Announcement"]` 设 `position: absolute; top: 0; left: 50%; transform: translateX(-50%); overflow: hidden;`，过渡曲线：
    `width 0.42s cubic-bezier(0.22, 1, 0.36, 1), height 0.42s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, transform 0.3s ease`。
  - **收起胶囊态**：高 `36px`、`border-radius: 18px`，宽度通过包裹在 `position: fixed; width: 0; height: 0; overflow: hidden;` 内的隐形量宽器测得单行自然宽（上限 `min(calc(100% - 8px), 520px)`，第 1 页约 `512px`，`390px` 窄屏严控 `306px` 且零横向溢出）。
  - **展开卡片态（`.is-open`）**：宽 `min(500px, calc(100% - 8px))`（桌面 `500px`、窄屏 `306px`），高为 `36px + 实测内容区高`（桌面约 `141px`、窄屏约 `161px`），`border-radius: 20px`，自然覆盖在下方 Hero 标题之上。
  - **关闭态（`.is-hidden`）**：淡出微缩上移（`opacity: 0; transform: translateX(-50%) translateY(-6px) scale(0.96); pointer-events: none;`），并在舞台右下角显现轻量 `Show announcement` 恢复按钮。
- **顶部 `36px` 标题栏**（`padding: 0 12px 0 5px; gap: 10px; Inter 13.5px`，窄屏 `12.5px`）：
  1. 光泽徽章：`height: 26px; min-width: 46px; padding: 0 9px; border-radius: 999px; JetBrains Mono 11.5px w600; letter-spacing: 0.115px;`
  2. 单行标题：`flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`（收起态显示带 `<b>` w600 强调词的整句；展开态显示精炼卡片标题）
  3. 3 段进度条指示器（`gap: 3px`）：3 个 `12×3px` 圆角 `2px` 按钮（用 `::before` 扩展点击热区），当前页内置填充条 `5s linear` 从 `0% → 100%`（悬停、聚焦、展开或 `?static=1` 时暂停）
  4. 下一页圆钮（`22×22px`，`12×12` 右尖角 SVG，点击切下一页不触发展开/收起）
  5. 关闭 `×` 圆钮（仅展开态显示，`26×26px`，`11×11` 手绘 `×` SVG，点击关闭公告）
- **展开正文与操作区**（`padding: 4px 12px 14px; text-align: left;`）：
  - 收起态隐藏微移 `opacity: 0; transform: translateY(-4px);`，展开态延迟 `0.12s` 淡入回正（`opacity 0.25s 0.12s, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1) 0.12s`）。
  - 正文 `<p>`：`Inter 13.5px / 20.25px`（`line-height: 1.5`），`--muted`。
  - 操作行（上距 `12px`，`gap: 8px`）：
    - 主按钮：高 `34px`，`padding: 0 15px 0 12px`，全圆角金属石墨渐变，左侧 `14×14` 手绘右上箭头 SVG，`Inter 13px w500`；悬停 `filter: brightness(1.08)`，按压 `scale(0.97)`。
    - 第 1 页次动作：高 `34px`，`padding: 0 8px`，`11×11` 播放三角 SVG + `Watch the reel`（`Inter 13px w500`，`--muted`）。
    - 第 2 页右侧等宽倒计时（`margin-left: auto; gap: 3px; JetBrains Mono 11.5px w500`）：4 枚 `min-width: 24px; height: 22px; padding: 0 4px; border-radius: 6px;` 芯片展示 `3d`、`04`、`18`、`42`，时分秒芯片间以独立 `:` 分隔（实时每秒递减，`?static=1` 冻结）。
- **下方 Hero 标题与副标题**：
  - `<h1>`（上距 `26px`）：`Inter 46px / 48.3px w500`，`letter-spacing: -1.84px`（窄屏 `30px / 31.5px`，`-1.2px`），两行文案：`Launch the tricky stack<br>before the weekend.`
  - `<p>`（上距 `12px`）：`Inter 15px w400`，`--muted`，文案：`Logins, payouts and alerts ready out of the box.`

## 3. 三页原创公告内容

1. **Slide 0**：徽章 `v2.4`（石墨）｜胶囊 `Scene Engine is live: `**`3D product reels`**` from any capture`｜标题 `Scene Engine is live`｜正文 `Drop in a screen grab or clip and render a smooth 3D product reel. Keyframe every angle by hand, or just prompt it.`｜操作 `Start for free` + `Watch the reel`
2. **Slide 1**：徽章 `−35%`（石墨）｜胶囊 `Early pricing ends `**`Friday`**｜标题 `35% off, until Friday`｜正文 `Team plans at the early rate for anyone who signs up before Friday closes. Your rate stays locked as long as you keep it.`｜操作 `Claim early pricing` + 倒计时 `3d 04:18:42`
3. **Slide 2**：徽章 `New`（翠绿）｜胶囊 `240+ patterns, `**`every one with source`**｜标题 `240+ patterns, every one with source`｜正文 `Every pattern ships as clean standalone markup with a full spec you can drop straight into any modern editor or workflow.`｜操作 `Explore all`

## 4. 交互、键盘、降级与 URL 参数

- 点击顶部栏切换收起/展开，点外部或按 `Escape` 收起并归还焦点；点击进度条直达对应页；方向键 `ArrowLeft`/`ArrowRight` 切换公告页；所有控件具备清晰 `:focus-visible` 焦点环。
- `prefers-reduced-motion: reduce` 下停止自动轮播并关闭形变与淡入过渡。
- 支持 URL 参数：`?open=1|0`、`?slide=0|1|2`、`?theme=light|dark`、`?static=1`（冻结进度条于 `52%` 与倒计时于 `3d 04:18:42`，首帧直达目标态）。
- 默认截图验证视口：`1280×800`，查询参数 `?open=1&slide=0&static=1`。
