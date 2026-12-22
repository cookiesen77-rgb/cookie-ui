# 三点旋化品牌徽标菜单（Dots Become a Mark）

桌面暖杏橘至钴蓝抽象渐变壁纸上悬浮的现代浏览器窗口右上角特写：点击工具栏最右侧的竖排三点菜单按钮（`⋮`）时，三枚圆点通过固定步长物理弹簧平滑旋卷 `180°`——中间圆点膨胀为几何圆核，上下圆点先拉长为环抱中心核的双月牙弧，继而优雅分形绽放为一枚原创三叶对称「轨道光圈徽标」（Orbital Aperture Mark）；同时按钮正下方以右上原点弹簧展开带快捷键右对齐与账号胶囊卡的浏览器下拉菜单，收起时徽标逆向旋卷还原为笔直三点。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部构图、精确尺寸、色表、SVG 几何形变公式与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `400 / 500 / 600` 三个字重，确保 `document.fonts` 全部报告 `loaded`。
- 字体栈严格限定为：`--mmk-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有自定义类名使用 `.mmk-*`，所有 CSS 变量使用 `--mmk-*`。
- 全部文案与图形保持虚构原创：地址 `atlas.studio/workspace`，书签 `Field Notes` / `Inspector` / `All Bookmarks`，页内链接 `Mail` / `Assets`，账号 `Elena Vance`（`Signed in`），几何渐变 SVG 头像与原创三弧光圈徽标。

---

## 2. 配色与深浅双主题

支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（兼认 `?scheme=light|dark`）覆盖 `document.documentElement.dataset.theme`。

### 浅色主题（默认）
- 壁纸 5 色：`--mmk-wall-1: #E99762`、`--mmk-wall-2: #D96B4B`、`--mmk-wall-3: #8362A6`、`--mmk-wall-4: #2A6DB4`、`--mmk-wall-5: #194A8D`
- 窗框表面：`--mmk-tabbar: #E2E1E4`、`--mmk-toolbar: #FFFFFF`、`--mmk-omnibox: #F1F2F4`、`--mmk-page: #FFFFFF`、`--mmk-hairline: #E5E6EA`
- 文字与图标：`--mmk-fg: #1F2024`、`--mmk-fg-muted: #5F6368`、`--mmk-fg-subtle: #80868B`、`--mmk-icon: #44474A`
- 按钮与菜单：`--mmk-btn-hover: rgba(31, 32, 36, 0.07)`、`--mmk-btn-active: #E0E1E5`、`--mmk-menu-bg: #FFFFFF`、`--mmk-menu-border: rgba(0, 0, 0, 0.08)`、`--mmk-menu-shadow: 0 14px 36px rgba(15, 23, 42, 0.14), 0 3px 10px rgba(15, 23, 42, 0.07)`、`--mmk-item-hover: #F3F4F6`
- 账号卡：`--mmk-profile-bg: #EEF3FC`、`--mmk-profile-hover: #E4ECFA`、`--mmk-badge-bg: #D4E3FD`、`--mmk-badge-fg: #1D4ED8`、`--mmk-focus: #2563EB`
- 窗口阴影与状态条：`--mmk-window-shadow: 0 20px 50px rgba(0, 0, 0, 0.18)`、`--mmk-chip-bg: rgba(31, 32, 36, 0.88)`、`--mmk-chip-fg: #FFFFFF`

### 深色主题
- 壁纸 5 色：`--mmk-wall-1: #4B2B49`、`--mmk-wall-2: #7A3736`、`--mmk-wall-3: #2B2E54`、`--mmk-wall-4: #15345C`、`--mmk-wall-5: #0B1B34`
- 窗框表面：`--mmk-tabbar: #1C1D21`、`--mmk-toolbar: #292A2F`、`--mmk-omnibox: #1E1F23`、`--mmk-page: #18191D`、`--mmk-hairline: rgba(255, 255, 255, 0.09)`
- 文字与图标：`--mmk-fg: #ECEEF2`、`--mmk-fg-muted: #A6ABB6`、`--mmk-fg-subtle: #787E8B`、`--mmk-icon: #CFD4DD`
- 按钮与菜单：`--mmk-btn-hover: rgba(255, 255, 255, 0.09)`、`--mmk-btn-active: rgba(255, 255, 255, 0.16)`、`--mmk-menu-bg: #26272C`、`--mmk-menu-border: rgba(255, 255, 255, 0.10)`、`--mmk-menu-shadow: 0 18px 42px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36)`、`--mmk-item-hover: rgba(255, 255, 255, 0.07)`
- 账号卡：`--mmk-profile-bg: #202A3B`、`--mmk-profile-hover: #27344A`、`--mmk-badge-bg: #2B3E61`、`--mmk-badge-fg: #93C5FD`、`--mmk-focus: #60A5FA`
- 窗口阴影与状态条：`--mmk-window-shadow: 0 24px 60px rgba(0, 0, 0, 0.55)`、`--mmk-chip-bg: rgba(236, 238, 242, 0.92)`、`--mmk-chip-fg: #18191D`

---

## 3. 精确构图、浏览器外壳与下拉菜单（基准视口 `640×400`）

- **抽象渐变壁纸舞台 `.mmk-stage`**：
  - `min-height: 100svh; width: 100%; position: relative; overflow: hidden;`
  - 五层 CSS 渐变组合：`radial-gradient(62% 56% at 38% 0%, var(--mmk-wall-1), transparent 72%)`、`radial-gradient(50% 60% at 100% 96%, var(--mmk-wall-2), transparent 66%)`、`radial-gradient(75% 75% at 0% 18%, var(--mmk-wall-3), transparent 68%)`、`radial-gradient(68% 85% at 96% 42%, var(--mmk-wall-4), var(--mmk-wall-5) 82%)`、`linear-gradient(128deg, var(--mmk-wall-1) 0%, var(--mmk-wall-3) 48%, var(--mmk-wall-5) 100%)`；伪元素 `::before` 叠加斜向柔光带 `linear-gradient(24deg, transparent 42%, rgba(255,255,255,0.14) 52%, transparent 60%)`。
- **浏览器窗口壳 `.mmk-window`**：
  - 默认（含 `640×400` 封面）：`position: absolute; top: 38px; left: 0; right: 44px; bottom: 0; border-top-right-radius: 14px; background: var(--mmk-page); box-shadow: var(--mmk-window-shadow); display: flex; flex-direction: column; overflow: hidden;`
  - 宽屏（`@media (min-width: 901px)`）：居中浮动为 `width: min(820px, calc(100vw - 64px)); height: min(540px, calc(100svh - 80px)); border-radius: 14px;`，地址栏左右圆角 `999px` 且 `margin-left: 12px`；
  - 窄屏（`@media (max-width: 480px)`）：`top: 24px; right: 16px; left: 0; width: calc(100% - 16px);`，隐藏书签栏次要项保证 `390×844` 零溢出。
- **窗口三层顶栏**：
  1. **标签栏 `.mmk-tabbar`**：`height: 32px; background: var(--mmk-tabbar);`
  2. **工具栏 `.mmk-toolbar`**：`height: 46px; background: var(--mmk-toolbar); padding: 0 10px 0 0; display: flex; align-items: center; gap: 8px;`
     - 地址栏 `.mmk-omnibox`：`flex: 1; height: 32px; border-radius: 0 999px 999px 0; background: var(--mmk-omnibox); padding: 0 14px; font: 400 13px/1 var(--mmk-font);`，展示 `<span class="mmk-omnibox-domain">atlas.studio</span>/workspace`；
     - 拼图扩展钮 `.mmk-tool-btn`（`30×30px` 圆形，16px 细线拼图 SVG）；
     - 竖分隔线 `.mmk-vsep`（`1px × 16px`, `--mmk-hairline`）；
     - 几何头像按钮 `.mmk-avatar-btn`（`28×28px`，内嵌 `24×24px` 蓝青渐变抽象人像 SVG）；
     - **核心触发钮 `.mmk-trigger`**（`36×36px` 圆形，伪元素 `::before` 用 `--mmk-btn-active` 与 `--mmk-pill-alpha` 渲染展开底圆，按压 `scale(0.92)`，内嵌 `20×20px` `viewBox="0 0 24 24"` 形变 SVG）。
  3. **书签栏 `.mmk-bookmarks`**：`height: 30px; background: var(--mmk-toolbar); border-bottom: 1px solid var(--mmk-hairline); padding: 0 12px; display: flex; align-items: center; justify-content: space-between; font: 400 11.5px/1 var(--mmk-font);`，左列 `Field Notes`（地球图标）与 `Inspector`（代码圆标），右列 `»` + 竖线 + `All Bookmarks`（文件夹图标）。
- **底层网页画布 `.mmk-page`**：`flex: 1; padding: 14px 18px; display: flex; flex-direction: column; justify-content: space-between;`，右上排布 `Mail`、`Assets`、9 点应用格按钮与 `30×30px` 蓝边几何头像；左下放淡入式反馈胶囊 `.mmk-feedback`（点菜单项显示 `Triggered · ...`，2 秒后淡出）。
- **悬浮下拉菜单 `.mmk-menu`**（`role="menu"`, `position: absolute; top: 78px; right: 8px; width: 306px; border-radius: 12px; padding: 6px 0; background: var(--mmk-menu-bg); border: 1px solid var(--mmk-menu-border); box-shadow: var(--mmk-menu-shadow); transform-origin: 93% 0%; z-index: 20;`；窄屏 `width: min(296px, calc(100% - 16px))`）：
  - 菜单行 `.mmk-menu-item`：`height: 34px; padding: 0 16px; gap: 14px; font: 400 13px/1 var(--mmk-font);`，含 `16×16px` 细线 SVG 图标 + 文案 + 右对齐弱化快捷键（`12.5px`）或 `14×14px` 右箭头：
    1. `New Tab` — `⌘T`
    2. `New Window` — `⌘N`
    3. `New Private Window` — `⇧⌘N`
    - 横分隔线 `.mmk-sep`（`margin: 5px 0; border-top: 1px solid var(--mmk-hairline)`）
    4. **账号胶囊行 `.mmk-profile-row`**：`width: calc(100% - 16px); margin: 4px 8px; padding: 6px 10px 6px 8px; border-radius: 999px; background: var(--mmk-profile-bg); gap: 10px; font: 500 13px/1 var(--mmk-font);`，含 `24×24px` 几何头像 + `Elena Vance` + `Signed in` 胶囊（`padding: 5px 9px; font: 500 11.5px/1; background: var(--mmk-badge-bg); color: var(--mmk-badge-fg)`）+ 右箭头；
    5. `Passwords & Autofill` — `>`
    6. `History` — `>`
    7. `Downloads` — `⌥⌘L`

---

## 4. 三点旋化徽标几何形变与双弹簧物理

- **SVG 结构**（`viewBox="0 0 24 24"`）：中心 `<circle id="mmkCore" cx="12" cy="12">` + `<g id="mmkOrbit">` 内含三条 `stroke-linecap="round"` 弧路径 `#mmkArc0 / #mmkArc1 / #mmkArc2`。
- **随 `morphP ∈ [0, 1]` 连续计算（`q = clamp(morphP, 0, 1)`）**：
  - 中心核半径：`r = lerp(1.55, 2.85, smoothstep(0.05, 0.92, q))`；
  - 轨道旋转：`rotate(${morphP * 180} 12 12)`；
  - 轨道半径与线宽：`orbitR = lerp(5.8, 6.8, smoothstep(0.08, 0.85, q))`、`sw = lerp(3.1, 2.6, smoothstep(0.14, 0.9, q))`；
  - 弧跨演化：`growCrescent = smoothstep(0.0, 0.44, q)`、`settleTriad = smoothstep(0.42, 0.96, q)`、`primarySpan = lerp(0.2, 95, growCrescent) - 13 * settleTriad`（关闭态 `0.2°` 呈圆点、中段 `p≈0.45` 拉长为两道 `95°` 对向月牙弧、展开态落定 `82°`）；
  - 三弧中心角：`c0 = -90°`、`c1 = lerp(90°, 30°, settleTriad)`、`c2 = 150°`；第三弧透明度 `smoothstep(0.38, 0.8, q)`、跨角 `lerp(0.2, 82, smoothstep(0.38, 0.96, q))`。
- **固定步长物理弹簧（`dt = 1/240`）**：
  - 徽标通道 `morphP`：打开 `k = 280, c = 23`、关闭 `k = 310, c = 25`；
  - 菜单通道 `menuP`：打开 `k = 380, c = 30`、关闭 `k = 440, c = 34`（限制区间 `[0, 1]` 避免菜单明显过冲回弹），驱动 `translateY(${(1 - menuP) * -8}px) scale(${0.94 + 0.06 * menuP})` 与 `opacity: clamp(menuP * 1.25, 0, 1)`。
- **交互门禁**：再点触发钮严格切关；外部 `pointerdown`（排除触发钮与菜单）关闭；支持 `↑ / ↓ / Home / End / Esc` 键盘导航与焦点归还；`prefers-reduced-motion: reduce` 改为 `120ms` 淡入淡出。

---

## 5. URL 确定性截图参数

- `?open=1`（或 `true`）：页面载入即定格于**菜单完全展开 + 三弧轨道光圈徽标稳态**（`morphP = 1, menuP = 1`）。
- `?morph=0..1`（如 `?morph=0.45`）：冻结在指定形变进度（验证中段双月牙旋卷几何）。
- `?theme=light|dark`（兼认 `?scheme=light|dark`）：强制浅/深主题。
- **主封面参数**：`?open=1`，封面视口 **`640×400`**（输出 `1280×800`）。
