# 暗色金属保险库滑锁（Metallic Vault Slide-to-Unlock）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Slide to Unlock Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0701/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现任何原 App 品牌名、酒店/返现文案或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@500;600`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`、`--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 含 `.sr-only` 六档字重预热节点与脚本启动 `document.fonts.load(...)`；非等宽字体开 `tabular-nums` 规则体内加 `/* tnum-checked: verified clean separator spacing */`。

## 2. 双主题色板与令牌

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`。类名前缀 `.suv-`。

**深色 (`dark`)**：
- `--bg: #08090C`、`--surface: #13161D`、`--surface-raised: #1B1F29`、`--border: rgba(255, 255, 255, 0.10)`
- `--fg: #F3F5F9`、`--fg-muted: #939CAD`、`--fg-subtle: #646D7E`
- `--track-bg: #0C0E13`、`--track-border: rgba(255, 255, 255, 0.14)`、`--handle-bg: #202531`、`--handle-border: rgba(255, 255, 255, 0.20)`
- `--emerald: #15803D`、`--emerald-bright: #10B981`、`--emerald-soft: rgba(16, 185, 129, 0.20)`、`--crimson: #D13D34`、`--amber-dot: #F59E0B`
- `--scrim: rgba(11, 13, 18, 0.86)`、`--badge-surface: #141922`、`--focus-ring: rgba(16, 185, 129, 0.52)`
- `--shadow: 0 24px 56px -14px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.42)`

**浅色 (`light`)**：
- `--bg: #EAECEF`、`--surface: #FFFFFF`、`--surface-raised: #F4F6F9`、`--border: rgba(15, 23, 42, 0.10)`
- `--fg: #111827`、`--fg-muted: #525B6B`、`--fg-subtle: #7B8494`
- `--track-bg: #171A21`、`--track-border: rgba(15, 23, 42, 0.18)`、`--handle-bg: #252A38`、`--handle-border: rgba(255, 255, 255, 0.22)`
- `--emerald: #15803D`、`--emerald-bright: #16A34A`、`--emerald-soft: rgba(22, 163, 74, 0.16)`、`--crimson: #C9352C`、`--amber-dot: #D97706`
- `--scrim: rgba(255, 255, 255, 0.90)`、`--badge-surface: #FFFFFF`、`--focus-ring: rgba(22, 163, 74, 0.48)`
- `--shadow: 0 20px 44px -14px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06)`

## 3. 页面布局与精确几何

- **居中舞台 `.suv-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **保险库卡片 `.suv-card`**：`position: relative; width: 100%; max-width: 372px; height: 430px; border-radius: 26px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); overflow: hidden; display: flex; flex-direction: column; user-select: none;`
- **上半区 `.suv-body`**（`position: relative; flex: 1; padding: 19px 18px 15px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;`）：
  1. **顶栏 `.suv-head`**：
     - 左：`.suv-emblem`（`34×34`, `border-radius: 10px`, `var(--surface-raised)` + 翠绿盾牌锁内联 SVG）+ 标题 `Vault #04 · Titanium Reserve`（`13.5px`, `700`）+ 副标 `Escrow ID · VLT-8420`（`JetBrains Mono 11px`, `var(--fg-subtle)`）。
     - 右：状态胶囊 `.suv-status-pill`（`height: 24px; padding: 0 9px; border-radius: 9999px;`）：锁定态显示 `6px` 琥珀圆点 + `Sealed`；揭示/已解锁态切换翠绿圆点 + `Unlocked`。
  2. **双栏数值卡 `.suv-metrics`**（`grid-template-columns: 1fr 1fr; border-radius: 16px; background: var(--surface-raised); border: 1px solid var(--border);`，中缝 `1px solid var(--border)`，每格 `padding: 13px 14px;`）：
     - 左格：`RESERVE TOTAL`（`10px` 大写）→ 锁定态 `$35,680`（`JetBrains Mono 18px`, `600`）；解锁态 `$32,120` 旁附划线 `$35,680`。
     - 右格：`RELEASE BONUS`（`10px` 大写）→ 锁定态 `Up to $3,560`（`JetBrains Mono 15.5px`, `600`, `var(--emerald-bright)`）；解锁态 `+$3,560 Active`。
  3. **条款列表 `.suv-terms`**（3 行 `12px`, `var(--fg-muted)`, 左侧 `4px` 圆点）：
     - `Dual-signature hardware custody verified`
     - `Instant ledger settlement upon unlock`
     - `24-hour authorization window once released`
  4. **磨砂揭示遮罩 `.suv-overlay`**（仅 `verifying` / `reveal` 态显露）：内含居中弹性变形徽章 `.suv-morph-badge`（`verifying` 态为 `108×108` 翠绿描边绘制圆环；`reveal` 态水平扩展为 `196×76` 双环发光胶囊，内显 `JetBrains Mono 27px` 滚计金额 `$3,560` 与副文 `release bonus unlocked`）。
- **状态彩带 `.suv-ribbon`**（`height: 28px; width: 100%; font-size: 10.5px; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; color: #FFFFFF;`，带斜向金属微反光）：
  - `locked` / `verifying` 态：翡翠绿 `var(--emerald)`，文案 `SLIDE TO AUTHORIZE VAULT RELEASE`
  - `reveal` / `unlocked` 态：珊瑚红 `var(--crimson)`，文案 `$3,560 BONUS WINDOW · 23:59:59`
- **底部滑锁槽 `.suv-footer`**（`height: 86px; padding: 16px 20px; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: center;`）：
  - `locked` 态：全宽凹槽滑轨 `.suv-track`（`width: 100%; height: 54px; border-radius: 9999px; background: var(--track-bg); border: 1px solid var(--track-border); box-shadow: inset 0 2px 6px rgba(0,0,0,0.45);`），含左侧绿色尾迹 `.suv-track-fill`、居中白字 `Slide to unlock vault` + 双右尖括号 SVG（`padding-left: 24px; font-size: 13px; font-weight: 600;`），以及左侧 `44×44` 圆形金属锁头推钮 `.suv-handle`（`top: 4px; left: 4px;`，内联挂锁 SVG，`role="slider"`）。
  - `verifying` 态：滑轨收缩为 `54×54` 居中圆章，内部 3 枚交错脉冲白点。
  - `reveal` 态：居中圆章切换 `38×38` 实心翠绿白对勾圆徽。
  - `unlocked` 态：切为底栏 `.suv-unlocked-bar`，左侧显示 `$32,120`（配划线 `$35,680` 与翠绿小字），右侧为 `Confirm Release →` 翠绿主按钮与 `Lock` 复位按钮。

## 4. 交互、弹簧与零空转门禁

- 拖动 `.suv-handle` 进度超过 `82%` 松手（或聚焦按 `Enter`/`Space`，或按 `ArrowRight` 满 100%）依次触发 `verifying`（`~900ms` 进度环绘制）→ `reveal`（`~1450ms` 胶囊延展与 `$0 → $3,560` 等宽滚计）→ `unlocked`；拖不足 `82%` 松手经物理弹簧（`k=360, d=28`）弹回起点。点击 `Lock` 或按 `R` 复位，焦点绝不丢回 `body`。
- 初始静止态、`?static=1`、以及抵达 `unlocked` 后严格 `0` 空转 `rAF` 与 `0` 定时器。

## 5. URL 参数与封面验证

- `?state=locked|verifying|reveal|unlocked`（默认 `locked`）、`?slide=<0..1>`、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&state=locked&static=1`，深色模式。
