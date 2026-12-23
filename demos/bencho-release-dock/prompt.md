# 拖拽停靠检查器浮层（Release to Dock Inspector）

模仿现代桌面应用工作台中的「右缘拉出即停靠（Release to dock）」检查器面板交互（技法参考 Bencho Finds · *Release to dock*，原设计 Arthur Monnet）：中性暖灰桌面舞台正中悬浮一枚浏览器样式窗口，顶部 3 枚可切标签，下方左侧为圆角文档骨架视区与右上工具栏，右侧悬浮一枚圆角白色检查器面板卡片。抓住浮卡右缘（或标题栏）向右拖拽拉出时，窗口右侧平滑滑开满高停靠槽并推开文档与工具栏，槽内渐显半透明停靠态幽灵预览并在越过阈值时于槽底亮出 `Release to dock` 胶囊；松手后浮卡经阻尼弹簧满高落槽化为无缝右侧停靠栏，点击弹出钮、向左拖出左缘或按 `D` 键均可平滑还原为悬浮卡片。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片/图标），完整还原以下结构、精确尺寸、浅/深双主题、弹簧物理与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载固定字重（严禁 `"* Variable"`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 在 `<body>` 顶部放置 `1px` 不可见预热容器（`position:fixed; left:-9999px; opacity:0; pointer-events:none`）覆盖 `Inter 400 / 500 / 600` 并调用 `document.fonts.load`，确保三字重全部 `loaded`。
- 字体栈严格限定为：`--rdck-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有类名用 `.rdck-*`，所有 CSS 变量用 `--rdck-*`（严禁 `--ink*`、`--toast*`）。
- 所有非等宽 `font-variant-numeric: tabular-nums` 规则体内均须写 `/* tnum-checked: ... */`。
- 顶部 HTML 注释写明参考来源「Release to dock」（Arthur Monnet，`https://bencho.dev/finds/arthurmonnet-release-dock`）与 MIT 自写声明。

---

## 2. 深浅双主题配色

仅通过 `@media (prefers-color-scheme: dark)` 与 `html[data-theme="light"|"dark"]` 切换；同步首屏脚本**只读取 `?theme=light|dark`**（严禁读取 `?scheme=`）。

### 浅色主题（默认）
- `--rdck-stage: #ECECE8`、`--rdck-chrome: #F4F4F1`、`--rdck-chrome-border: rgba(0, 0, 0, 0.08)`、`--rdck-window-shadow: 0 24px 60px rgba(0, 0, 0, 0.07), 0 4px 14px rgba(0, 0, 0, 0.035)`
- `--rdck-tab-active: #E6E6E2`、`--rdck-tab-idle: #ECECE8`、`--rdck-tab-sq-idle: #9A9A96`
- `--rdck-doc-bg: #FFFFFF`、`--rdck-doc-border: #E5E5E0`、`--rdck-skel-block: #F4F4F1`、`--rdck-skel-line: #E3E3DF`、`--rdck-skel-line-strong: #D6D6D1`
- `--rdck-bay-bg: #F8F8F6`、`--rdck-card-bg: #FFFFFF`、`--rdck-card-border: rgba(0, 0, 0, 0.085)`、`--rdck-card-shadow: 0 14px 36px rgba(0, 0, 0, 0.085), 0 3px 10px rgba(0, 0, 0, 0.04)`
- `--rdck-divider: #F0F0EC`、`--rdck-fg: #171719`、`--rdck-fg-muted: #6E6E76`、`--rdck-btn-hover: rgba(0, 0, 0, 0.055)`、`--rdck-toggle-bg: #EAEAE6`
- `--rdck-accent: #1A6BFF`、`--rdck-accent-ring: rgba(26, 107, 255, 0.24)`、`--rdck-pill-bg: rgba(255, 255, 255, 0.86)`、`--rdck-handle-pill: rgba(23, 23, 25, 0.22)`、`--rdck-handle-pill-active: #1A6BFF`、`--rdck-focus: #2563EB`

### 深色主题
- `--rdck-stage: #0F0F11`、`--rdck-chrome: #17171A`、`--rdck-chrome-border: rgba(255, 255, 255, 0.08)`、`--rdck-window-shadow: 0 26px 64px rgba(0, 0, 0, 0.52), 0 6px 18px rgba(0, 0, 0, 0.32)`
- `--rdck-tab-active: #25252A`、`--rdck-tab-idle: #1E1E22`、`--rdck-tab-sq-idle: #686873`
- `--rdck-doc-bg: #1C1C20`、`--rdck-doc-border: #2A2A30`、`--rdck-skel-block: #232328`、`--rdck-skel-line: #303037`、`--rdck-skel-line-strong: #3B3B44`
- `--rdck-bay-bg: #161619`、`--rdck-card-bg: #202025`、`--rdck-card-border: rgba(255, 255, 255, 0.10)`、`--rdck-card-shadow: 0 18px 44px rgba(0, 0, 0, 0.48), 0 4px 12px rgba(0, 0, 0, 0.28)`
- `--rdck-divider: #2B2B32`、`--rdck-fg: #F2F2F5`、`--rdck-fg-muted: #9A9AA4`、`--rdck-btn-hover: rgba(255, 255, 255, 0.08)`、`--rdck-toggle-bg: #2B2B32`
- `--rdck-accent: #4D8EFF`、`--rdck-accent-ring: rgba(77, 142, 255, 0.34)`、`--rdck-pill-bg: rgba(32, 32, 37, 0.90)`、`--rdck-handle-pill: rgba(242, 242, 245, 0.26)`、`--rdck-handle-pill-active: #4D8EFF`、`--rdck-focus: #60A5FA`

---

## 3. 精确构图与固定内容（基准视口 `1280×800` @ 1×）

- **舞台 `.rdck-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 24px; background: var(--rdck-stage); overflow-x: clip;`
- **浏览器窗口壳 `.rdck-window`**：`width: min(880px, calc(100vw - 32px)); height: min(636px, calc(100svh - 48px)); min-height: min(540px, calc(100svh - 32px)); border-radius: 18px; background: var(--rdck-chrome); border: 1px solid var(--rdck-chrome-border); box-shadow: var(--rdck-window-shadow); display: flex; flex-direction: column; overflow: hidden;`
- **顶部标签栏 `.rdck-tabbar`**（`height: 48px; padding: 8px 14px 6px; display: flex; align-items: center; gap: 8px;`）：
  - 3 枚标签按钮（`height: 32px; border-radius: 9px; padding: 0 11px; font: 500 13px/1; gap: 8px;`）：
    1. 默认激活：`14×14px` 圆角方块（`--rdck-accent`）+ `Launch readiness` + `×` 图标；
    2. 未激活：`14×14px` 灰方块 + `Q3 field memo`；
    3. 未激活：`14×14px` 灰方块 + `PR #614`。
- **主工作区 `.rdck-body`**（`flex: 1; position: relative; display: flex; margin: 0 8px 8px; border-radius: 13px; border: 1px solid var(--rdck-doc-border); background: var(--rdck-doc-bg); overflow: hidden;`）：
  - **左侧文档视区 `.rdck-doc`**（`flex: 1; min-width: 0; display: flex; flex-direction: column;`）：
    - 右上工具栏 `.rdck-toolbar`（`height: 52px; padding: 0 16px; display: flex; align-items: center; justify-content: flex-end; gap: 6px;`）：文件夹图标钮（`34×34px`）与面板开关钮（`36×36px; border-radius: 10px; background: var(--rdck-toggle-bg)`，内含列表框 SVG + 右上角 `7×7px` `--rdck-accent` 未读圆点及 `2px` `--rdck-doc-bg` 外环）。
    - 文档骨架区 `.rdck-doc-canvas`（`padding: 10px 28px 28px; display: flex; flex-direction: column; gap: 14px;`）：顶部单行灰条（`height: 10px`, 宽 `42%`）、第一块圆角引用卡（`margin-left: 22px; max-width: 420px; padding: 15px 18px; border-radius: 14px; background: var(--rdck-skel-block)`，内含 2 根强灰条）、3 根段落灰条（`74%`、`80%`、`36%`）、第二块偏移引用卡（`margin-left: min(116px, 22%); max-width: 320px; padding: 13px 16px;` 内含 1 根灰条）、底部 3 根灰条（`76%`、`26%`、`60%`）。
  - **右侧停靠槽 `.rdck-bay`**（`flex: 0 0 auto; width: 0px; background: var(--rdck-bay-bg); border-left: 0 solid var(--rdck-doc-border); overflow: hidden; position: relative;`，打开时 `border-left-width: 1px`）：
    - 内嵌宽 `328px` 满高幽灵预览 `.rdck-ghost`（渲染与面板同构的标题、区块与右上弹出图标，`pointer-events: none`）；
    - 槽底居中 `bottom: 16px` 放置提示胶囊 `.rdck-release-pill`：`Release to dock`（`padding: 6px 12px; border-radius: 999px; background: var(--rdck-pill-bg); border: 1px solid var(--rdck-accent-ring); color: var(--rdck-accent); font: 500 11.5px/1;`），仅在拖拽越过阈值（`pull >= 0.48`）时 `opacity: 1`。
  - **主检查器面板 `.rdck-panel`**（`position: absolute; z-index: 5;`）：
    - **浮动基准**：`width: 324px; height: 444px; top: 56px; right: 16px; border-radius: 18px; background: var(--rdck-card-bg); border: 1px solid var(--rdck-card-border); box-shadow: var(--rdck-card-shadow);`
    - **停靠终态**：`width: 328px; height: 100%; top: 0; right: 0; border-radius: 0; background: var(--rdck-bay-bg); border-color: transparent; box-shadow: none;`
    - **内部 3 段内容（全部内联 SVG，零外链图）**：
      - 头部（`padding: 15px 16px 12px; gap: 10px`）：蓝色双环轨道 SVG（`18×18px`）+ `Launch readiness`（`14.5px / 600`）+ 右侧搜索钮（`28×28px`）与停靠/弹出钮（`28×28px`，浮动态 `[|]`，停靠态双叠窗）。
      - 第一段（`padding: 2px 16px 14px; gap: 12px`）：
        - 收件箱 SVG + `Waiting on you`（`14px / 400`）+ 右侧 `6px` 蓝点 + `3`（`13.5px / 500`, `tabular-nums /* tnum-checked */`）；
        - 虚线圆 SVG + `74×10px` 灰条 + 3 枚叠放 `22×22px` 圆形纯 SVG 几何人物头像（珊瑚红/淡紫/天蓝，`margin-left: -6px`, `1.5px` 白描边）+ `+2`；
        - 群组 SVG + `54×10px` 灰条 + 3 枚叠放圆徽（薄荷 `AL`、暖棕人物 SVG、浅桃 `KP`）。
      - 分隔线 `1px solid var(--rdck-divider)`
      - 第二段（`padding: 13px 16px 14px; gap: 11px`）：小标题 `Deliverables` + `18`（`12.5px / 500`）
        - 蓝文档方块 SVG + `Pricing brief`（`13.5px / 400`）+ `1m`；
        - 绿表格方块 SVG + `112×10px` 灰条 + `12m`；
        - 橙卡片方块 SVG + `86×10px` 灰条 + `2h`。
      - 分隔线 `1px solid var(--rdck-divider)`
      - 第三段（`padding: 13px 16px 15px; gap: 11px`）：小标题 `Connected` + `12`（`12.5px / 500`）
        - 原创四色四菱形棱镜 SVG + `66×10px` 灰条；
        - 地球仪 SVG + `124×10px` 灰条 + `Live`。
    - **拖拽抓手 `.rdck-edge-handle`**：浮动态贴右缘（`right: -8px; top: 18px; bottom: 18px; width: 16px; cursor: col-resize;`），中心绘 `3×34px` 圆角竖条，悬停显现、拖拽越过阈值亮 `--rdck-handle-pill-active`；停靠态切至面板左缘 `left: -8px`。

---

## 4. 拖拽与弹簧物理及 URL 确定性参数

- **拉出计算**（`pull ∈ [0, 1]`，阈值 `THRESHOLD = 0.48`，有效拉程 `150px`）：
  - `bayProgress = easeOutCubic(pull)`（`1 - (1 - pull)^3`），停靠槽宽 `bayW = Math.round(bayMaxW * bayProgress)`（桌面 `bayMaxW = 328`，窄屏 `≤ 640px` 收敛为 `min(312, Math.floor(bodyW * 0.86))`）；
  - 拖拽未松手（`morph = 0`）时，浮卡保持悬浮形态，仅跟随微幅右移与上浮：`right = 16 - Math.min(pull * 10, 10)`，`top = 56 - pull * 4`；
  - 幽灵预览不透明度：`ghostOpacity = (0.12 + 0.34 * pull) * max(0, 1 - morph * 1.15)`；
  - 越过阈值（`pull >= 0.48`）时，浮卡描边切 `--rdck-accent-ring`，槽底 `Release to dock` 胶囊显现。
- **松手弹簧**：采用固定步长阻尼弹簧（`k = 340, c = 32, dt = 1/240`）同时驱动 `bay` 与 `morph`（`>= 0.48` 冲向 `1, 1` 满高停靠；`< 0.48` 弹回 `0, 0`）。收敛条件 `|x - target| < 0.001 && |v| < 0.001`，收敛后立刻 `cancelAnimationFrame` 保证静止 `0` 空转 `rAF`。
- **完整交互**：右缘或标题栏拖拽停靠；停靠态左缘向左拖出或点弹出钮还原；点击浮卡 `[|]` 钮一键停靠；`D` 键切换停靠、`Esc` 取消/弹出；3 枚标签可切内容；搜索钮可淡化未命名骨架行；`prefers-reduced-motion: reduce` 禁用弹簧瞬时落位。
- **URL 确定性参数**：
  - `?state=floating|dragging|docked`（默认 `floating`）
  - `?pull=0..1`（与 `state=dragging` 配合立即定格在该拉距并停 `rAF`）
  - `?theme=light|dark`（仅读 `?theme=`）
  - `?static=1`（跳过过渡立即落位）
- **主封面参数**：`?state=dragging&pull=0.78`，视口 **`1280×800`**（DPR 1，输出 `1280×800`）。
