# 高斯模糊弹出式快捷菜单（Quick Menu）

居中纯净舞台上的一枚轻量圆角药丸触发钮（`Private` / `Public`）与正上方弹出式双槽半胶囊快捷菜单：点击触发钮先给 `scale(0.95)` 按压回馈，背景微微加深且右侧箭头旋转 `180°`；上方带无缝圆润底部尖角的浅灰外框胶囊以原点弹簧（`k=360, c=26`）配合高斯模糊绽放（`blur(10px) → 0`）跃出，内嵌左右两枚带 `8px` 内圆角的纯白半胶囊按钮；点选切换后菜单以 `k=440, c=34` 利落模糊收拢，触发钮内的图标与文案同步执行跨模糊切换并平滑调整宽度。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、精确尺寸、色表、SVG 图标与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载 `Inter:wght@400;500;600`（`display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 1px 不可见预热节点覆盖 `400 / 500 / 600`，确保 `document.fonts` 三字重均报告 `loaded`。
- 字体栈严格限定为：`--qm-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有自定义类名使用 `.qm-*`，CSS 变量使用 `--qm-*`。

---

## 2. 配色与深浅双主题

支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（兼认 `?scheme=light|dark`）覆盖 `document.documentElement.dataset.theme`。

### 浅色主题（默认）
- `--qm-bg: #FFFFFF`
- `--qm-trigger-bg: #F4F4F5`、`--qm-trigger-hover: #ECECEE`、`--qm-trigger-open: #E5E5E7`
- `--qm-trigger-fg: #3F3F46`、`--qm-trigger-icon: #A1A1AA`、`--qm-chevron: #A1A1AA`
- `--qm-shell-bg: #EFEFF1`
- `--qm-drop-shadow: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.055)) drop-shadow(0 2px 6px rgba(0, 0, 0, 0.03))`
- `--qm-item-bg: #FFFFFF`、`--qm-item-hover-bg: #FAFAFB`
- `--qm-item-active-fg: #0D0D10`、`--qm-item-inactive-fg: #71717A`、`--qm-item-inactive-icon: #9CA3AF`、`--qm-item-hover-fg: #3F3F46`
- `--qm-focus: #2563EB`

### 深色主题
- `--qm-bg: #111113`
- `--qm-trigger-bg: #1F1F23`、`--qm-trigger-hover: #28282E`、`--qm-trigger-open: #2E2E35`
- `--qm-trigger-fg: #E4E4E7`、`--qm-trigger-icon: #8A8A96`、`--qm-chevron: #8A8A96`
- `--qm-shell-bg: #24242A`
- `--qm-drop-shadow: drop-shadow(0 16px 32px rgba(0, 0, 0, 0.52)) drop-shadow(0 2px 8px rgba(0, 0, 0, 0.32))`
- `--qm-item-bg: #161619`、`--qm-item-hover-bg: #1C1C20`
- `--qm-item-active-fg: #FFFFFF`、`--qm-item-inactive-fg: #8E8E99`、`--qm-item-inactive-icon: #747480`、`--qm-item-hover-fg: #D4D4DC`
- `--qm-focus: #60A5FA`

---

## 3. 精确构图、尺寸与内联 SVG 图标（基准视口 `640×400`）

- **舞台 `.qm-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 24px 16px; background: var(--qm-bg); overflow-x: clip;`
- **锚点包裹 `.qm-anchor`**：`position: relative; display: inline-flex; flex-direction: column; align-items: center; margin-top: 44px;`（令展开后的「上方菜单 + 下方触发钮」组合精确视觉居中）。

### A. 上方悬浮快捷菜单 `.qm-popover`（`role="menu"`）
- 定位：`position: absolute; bottom: calc(100% + 14px); left: 50%; transform-origin: 50% 100%;`
- 投影层 `.qm-shell-shadow`：`filter: var(--qm-drop-shadow);`（与外层模糊动画隔离，确保投影平滑环绕整个胶囊与底尖角）。
- **外层浅灰胶囊壳 `.qm-shell`**：`padding: 6px; border-radius: 999px; background: var(--qm-shell-bg); display: inline-flex; align-items: center; gap: 6px; position: relative;`
- **无缝底部圆润尖角 `.qm-caret`**（`<svg viewBox="0 0 28 11">` 定位 `bottom: -9.5px; left: 50%; transform: translateX(-50%); width: 28px; height: 11px; color: var(--qm-shell-bg)`）：
  路径 `M0 0h28v1.6C21.6 1.6 19 2.4 16.2 8.2c-1.15 2.4-3.25 2.4-4.4 0C9 2.4 6.4 1.6 0 1.6V0Z`，填色 `currentColor` 与外壳浑然一体。
- **左右两枚内嵌纯白半胶囊按钮 `.qm-option`**（`role="menuitemradio"`, `height: 60px; background: var(--qm-item-bg); font: 500 20px/1 var(--qm-font); letter-spacing: -0.02em; gap: 10px`）：
  - **关键圆角细节（切勿用 `999px` 触发 CSS 重叠圆角缩减！）**：
    - 左项 `.qm-option-left`（`Private`）：`padding: 0 26px 0 28px; border-radius: 30px 8px 8px 30px;`
    - 右项 `.qm-option-right`（`Public`）：`padding: 0 28px 0 26px; border-radius: 8px 30px 30px 8px;`
  - 选中项（`aria-checked="true"`）：文字与 `21×21` 图标均为 `--qm-item-active-fg`；未选项用 `--qm-item-inactive-fg` / `--qm-item-inactive-icon`，悬停柔和提亮。
  - **自绘 SVG 图标（`viewBox="0 0 21 21"`）**：
    - `Private` 实心圆润挂锁：锁梁 `M6.8 9.2V6.7a3.7 3.7 0 0 1 7.4 0v2.5`（`stroke-width="2.2"`）+ 锁体 `<rect x="4.3" y="8.8" width="12.4" height="9.4" rx="2.7" fill="currentColor"/>`；
    - `Public` 经纬地球：外圆 `cx=10.5 cy=10.5 r=7.6`（`stroke-width="1.8"`）+ 竖椭圆 `rx=3.45 ry=7.6` + 两条纬线 `y=8.05` / `y=12.95`。

### B. 下方圆角药丸触发钮 `.qm-trigger`
- `height: 58px; padding: 0 22px 0 24px; border-radius: 999px; background: var(--qm-trigger-bg); color: var(--qm-trigger-fg); font: 500 20px/1 var(--qm-font); letter-spacing: -0.02em; gap: 10px;`
- 展开态（`aria-expanded="true"`）背景切至 `--qm-trigger-open`；`pointerdown` 按压加类缩小至 `scale(0.95)`。
- 内部三段结构：
  1. `.qm-trigger-icon`（`20×20px`, `--qm-trigger-icon`）：叠放两枚 SVG 槽，切换时执行 `opacity / scale(0.9→1) / blur(5px→0)` `170ms` 跨模糊换入；
  2. `.qm-trigger-label`（高 `24px`，宽度由 JS 实测当前词宽并 `210ms` 平滑过渡）：叠放 `Private` / `Public` 两份文字槽同步跨模糊切换；
  3. `.qm-chevron`（`16×16px`, `--qm-chevron`, `M3.75 6L8 10.25L12.25 6`, `stroke-width="2.2"`）：随开合弹簧旋转 `0deg ↔ 180deg`。
- **窄屏适配（`@media (max-width: 440px)`）**：选项高度 `52px`、字号 `17px`、内边距 `0 20px 0 22px` / `0 22px 0 20px`、圆角 `26px 7px 7px 26px` / `7px 26px 26px 7px`；触发钮高度 `52px`、字号 `18px`，保证 `390×844` 零横向溢出。

---

## 4. 弹簧物理与微交互门禁

- **固定步长物理弹簧（`dt = 1/240`）**：
  - 打开：`k = 360, c = 26`；关闭：`k = 440, c = 34`；同步驱动 `openP`（`0 ↔ 1`）与 `rotP`（`0 ↔ 180deg`）；
  - 每帧写入菜单合成样式：`transform: translateX(-50%) translateY(${(1 - openP) * 14}px) scale(${0.84 + 0.16 * openP})`、`opacity: clamp(openP * 1.15, 0, 1)`、`filter: blur(${max(0, (1 - clamp(openP, 0, 1)) * 10)}px)`（落定归 `none` 保证文字绝对锐利）。
- **交互规范**：
  - 点击触发钮严格执行「开 ↔ 关」（再点收起），外部 `pointerdown` 监听排除 `.qm-anchor`；
  - 点选选项后更新状态并关闭菜单，键盘触发点选或按 `Esc` 关闭时焦点归还触发钮；
  - 键盘支持触发钮 `↑/↓` 展开、菜单内 `←/→/↑/↓` 切换焦点、`Enter`/`Space` 确认、`Esc` 关闭，完整 `:focus-visible` 外环；
  - `prefers-reduced-motion: reduce` 下取消位缩放与模糊动画，静态显隐并瞬切箭头角度。

---

## 5. URL 确定性截图参数

- `?open=1`（或 `true`）：页面载入即定格于**菜单完全展开稳态**（`openP = 1`, `blur = none`, `rotP = 180deg`）。
- `?value=private|public`：指定初始值（默认 `private`）。
- `?theme=light|dark`（兼认 `?scheme=light|dark`）：强制浅/深主题。
- **主封面参数**：`?open=1&value=private`，封面视口 **`640×400`**（输出 `1280×800`）。
