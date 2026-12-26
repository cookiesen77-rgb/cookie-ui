# Prompt

> 技法参考 Cue 组件 Glass Legal Policy Dock（https://www.cuedesign.space/?c=cue311），本文按公开预览实测数值重写，代码、文档与 SVG 图标全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：悬浮于视口底部的毛玻璃法规文档底座（虚构品牌 `Trellis Craft Labs Inc.`）。底栏是一条 `560×44px` 的深灰半透明毛玻璃胶囊（`backdrop-filter: blur(14px)`），内含 5 枚政策标签钮（`Terms`、`Privacy`、`Refund`、`Storage`、`Accessibility`）与右侧 `Legal` 标识；点击任意标签后，底栏右侧切换为 `View details ↗` 与 `×` 关闭钮，上方以 `clip-path: inset(...)` 向上生长出一张 `560×374px` 的毛玻璃预览窗：顶栏含 `30×30` 缩写方块、负责法务姓名与更新日期、文档名与版本号及 `Published`；下方左栏为 `187px` 宽的仿真微缩白纸文档页（顶部 `TRELLIS CRAFT` / `LEGAL` + 路径、微缩正文排版、右下页码、底部浮着 `1/6 pages` 胶囊与下载/复制章节链接两枚 `25×25` 图标钮），右栏为可点击的章节目录（点击切换微缩页并更新页码，复制或下载弹出顶部黑色反馈胶囊）；点击 `View details ↗` 则以整页滑入呈现带吸顶导航条、三格核心摘要卡、编号条款 `In short` 引条与右侧吸顶 `ON THIS PAGE` 目录的全屏阅读器。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`--gpd-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名使用 `.gpd-` 前缀、变量使用 `--gpd-` 前缀；顶部状态胶囊使用 `--gpd-notice-bg` / `--gpd-notice-fg`。
- **浅色主题（默认及 `html[data-theme="light"]`）**：
  - `--gpd-bg: #ffffff`、`--gpd-text: #17181a`、`--gpd-glass: rgba(78, 78, 80, 0.9)`、`--gpd-glass-ring: transparent`、`--gpd-glass-line: rgba(255, 255, 255, 0.12)`、`--gpd-chip-bg: rgba(255, 255, 255, 0.12)`、`--gpd-chip-hover: rgba(255, 255, 255, 0.2)`、`--gpd-chip-on-bg: #ffffff`、`--gpd-chip-on-fg: #17181a`、`--gpd-avatar-bg: #d9d6cf`、`--gpd-avatar-fg: #4a4843`、`--gpd-mini-btn-bg: rgba(90, 90, 92, 0.88)`、`--gpd-reader-bg: #ffffff`、`--gpd-reader-top: rgba(255, 255, 255, 0.92)`、`--gpd-reader-border: #ededed`、`--gpd-reader-keys-bg: #f6f6f4`、`--gpd-reader-body: #3d3c38`、`--gpd-reader-muted: #6e6d67`、`--gpd-reader-subtle: #8a8983`、`--gpd-reader-faint: #a3a29c`、`--gpd-reader-num: #b4b3ad`、`--gpd-notice-bg: #17181a`、`--gpd-notice-fg: #ffffff`、`--gpd-focus: #3b6cf6`。
- **深色主题（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）**：
  - `--gpd-bg: #121215`、`--gpd-text: #f2f2f4`、`--gpd-glass: rgba(44, 44, 48, 0.92)`、`--gpd-glass-ring: rgba(255, 255, 255, 0.1)`、`--gpd-chip-bg: rgba(255, 255, 255, 0.11)`、`--gpd-chip-on-bg: #ffffff`、`--gpd-chip-on-fg: #141418`、`--gpd-avatar-bg: #3b3a36`、`--gpd-avatar-fg: #e2dfd7`、`--gpd-mini-btn-bg: rgba(58, 58, 62, 0.9)`、`--gpd-reader-bg: #141418`、`--gpd-reader-top: rgba(20, 20, 24, 0.92)`、`--gpd-reader-border: #28282f`、`--gpd-reader-keys-bg: #1d1d23`、`--gpd-reader-body: #c9c9cf`、`--gpd-reader-muted: #9c9ca6`、`--gpd-reader-subtle: #858590`、`--gpd-reader-faint: #787882`、`--gpd-reader-num: #63636e`、`--gpd-notice-bg: #f2f2f4`、`--gpd-notice-fg: #141418`、`--gpd-focus: #6e96ff`。

## 精确布局与几何（`800×500` 封面、`1440×900` 与 `390×844` 零溢出）

- **舞台** `.gpd-stage`：`min-height: 100vh; min-height: 100svh; display: flex; align-items: flex-end; justify-content: center; padding: 0 16px 48px; background: var(--gpd-bg);`（`@media (max-width: 500px)`：`padding: 0 12px 36px;`）。
- **底座锚点** `.gpd-dock`：`position: relative; width: 560px; max-width: 100%; height: 44px;`
- **底部毛玻璃胶囊栏** `.gpd-bar`：`position: relative; z-index: 2; display: flex; align-items: center; gap: 5px; height: 35px; padding: 0 5px; border-radius: 9px; background: var(--gpd-glass); box-shadow: inset 0 0 0 1px var(--gpd-glass-ring); backdrop-filter: blur(14px); color: #ffffff; font-size: 10.5px;`
  - 左侧 5 枚胶囊钮（容器 `.gpd-chips` `display: flex; gap: 5px;`）：`Terms`、`Privacy`、`Refund`、`Storage`、`Accessibility`。每枚 `.gpd-chip`：`display: grid; place-items: center; height: 25px; padding: 0 10px; border-radius: 5px; background: var(--gpd-chip-bg); color: #ffffff; font: 400 10.5px/1 var(--gpd-font); transition: background 0.2s ease, color 0.2s ease;`；激活态 `.is-on`：`background: var(--gpd-chip-on-bg); color: var(--gpd-chip-on-fg); font-weight: 500;`。
  - 待机右侧 `.gpd-lab`：`Legal`（`margin-left: auto; padding-right: 8px; color: rgba(255,255,255,0.45);`）。
  - 展开态右侧 `.gpd-actions`（`margin-left: auto; display: inline-flex; align-items: center; gap: 2px;`）：
    - `.gpd-go`：`View details` + `10×10` 东北箭头 SVG（`height: 25px; padding: 0 9px; gap: 5px; border-radius: 5px; color: #fff; font: 400 10.5px/1`；窄屏 `<=500px` 缩写为 `Details` + 箭头避免裁剪）。
    - `.gpd-x`：`25×25` 居中 `10×10` 关闭 `×` SVG（`color: rgba(255,255,255,0.62); border-radius: 5px;`）。
- **毛玻璃预览窗** `.gpd-peek`（`role="dialog"`）：
  - `position: absolute; left: 0; right: 0; bottom: 54px; height: 374px; border-radius: 14px; background: var(--gpd-glass); box-shadow: inset 0 0 0 1px var(--gpd-glass-ring); backdrop-filter: blur(14px); color: #ffffff; overflow: hidden; display: flex; flex-direction: column;`
  - 关闭态：`opacity: 0; pointer-events: none; transform: translateY(45px); clip-path: inset(calc(100% - 35px) 0px 0px round 9px); transition: transform 0.34s cubic-bezier(0.4, 0, 0.2, 1), clip-path 0.34s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease;`
  - 打开态（`.gpd-dock.is-open .gpd-peek`）：`opacity: 1; pointer-events: auto; transform: translateY(0); clip-path: inset(0px round 12px); transition: transform 0.62s cubic-bezier(0.32, 0.72, 0, 1), clip-path 0.62s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.12s ease;`
  - **顶栏** `.gpd-ph`：`height: 51px; padding: 0 10px; gap: 10px; display: flex; align-items: center; border-bottom: 1px solid var(--gpd-glass-line); flex-shrink: 0;`
    - 头像方块 `.gpd-mono`：`30×30px; border-radius: 6px; background: var(--gpd-avatar-bg); color: var(--gpd-avatar-fg); font: 500 11px/1; display: grid; place-items: center;`（Terms 为 `MS`）
    - 左信息列 `.gpd-who`：上行 `10.5px/15.75px #fff`（`Maren Solberg`），下行 `10.5px/15.75px rgba(255,255,255,0.55)`（`General counsel · updated 2026/09/14`）
    - 右信息列 `.gpd-meta-r`（`margin-left: auto; text-align: right;`）：上行 `Terms of Service · v4.2`，下行 `Published`。切换政策时两处上行带 `0.28s` 轻滑切换。
  - **双栏主体** `.gpd-pb`：`display: flex; gap: 6px; padding: 5px; height: 261px; flex: 1; min-height: 0;`
    - **左微缩白纸页** `.gpd-pagebox`：`position: relative; width: 224px; flex-shrink: 0; height: 100%; border-radius: 6px; background: #ffffff; color: #222222; overflow: hidden;`
      - 内页 `.gpd-pg`（`padding: 12px 11px 40px;`）：顶眉标左 `TRELLIS CRAFT`、右 `LEGAL`（下附 `trelliscraft.example/legal/terms` `4px #777`）；首页渲染标题 `Terms of Service`（`500 8px/10px`）、元行 `Version 4.2 · Effective 2026-09-14`（`4px #777`）及第 1、2 节微缩排版（节标题 `500 5px/6.5px`、正文 `400 4.2px/6px #484848`）；切到第 `k` 节时从第 `k` 节起渲染并更新右下页脚数字 `k`（`right: 11px; bottom: 37px; font-size: 4.5px; color: #999`）。
      - 底部浮动控制条 `.gpd-pg-ctrl`（`position: absolute; left: 7px; right: 7px; bottom: 7px; display: flex; justify-content: space-between; align-items: center;`）：左页码胶囊 `.gpd-pnum`（`1/6 pages`，`height: 25px; padding: 0 9px; border-radius: 5px; background: var(--gpd-mini-btn-bg); color: #fff; font: 400 10px/25px`），右两枚 `25×25` 按钮（`gap: 6px`，`border-radius: 5px`，背景同 `var(--gpd-mini-btn-bg)`，内含 `11×11` 下载箭头 SVG 与链条复制 SVG）。
    - **右章节列表** `.gpd-secs`：`flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; overflow-y: auto;`
      - 每项 `.gpd-sec`：`height: 35px; flex-shrink: 0; padding: 0 10px; border-radius: 5px; display: flex; align-items: center; font: 400 10.5px/1.25; color: rgba(255,255,255,0.82);`；激活项 `.is-on`：`background: rgba(255,255,255,0.14); color: #ffffff;`。
- **全屏双栏阅读器** `.gpd-reader`：`position: fixed; inset: 0; z-index: 80; background: var(--gpd-reader-bg); overflow-y: auto;`（滑入 `translateY(24px→0) 0.5s cubic-bezier(0.32, 0.72, 0, 1)`）。
  - 吸顶顶栏 `.gpd-rtop`（`height: 53px; padding: 0 20px; border-bottom: 1px solid var(--gpd-reader-border); backdrop-filter: blur(10px);`）：左 `< Back` + `/ Legal / Terms of Service`，右 `Print` + `Download`。
  - 双栏正文 `.gpd-rwrap`（`max-width: 992px; margin: 0 auto; padding: 44px 24px 120px; display: grid; grid-template-columns: minmax(0, 680px) 200px; gap: 64px;`；`<=960px` 单栏隐藏右侧 TOC）：
    - 正文含大写眉标 `VERSION 4.2 · MAREN SOLBERG, GENERAL COUNSEL`、`42px` 标题、`Effective 2026-09-14 · 6 min read`、3 格浅底摘要卡 `.gpd-keys`（`border-radius: 14px; padding: 20px 22px; background: var(--gpd-reader-keys-bg)`：`Yours` / `Cancel` / `12 months`）与编号条款节（`01` 序号 + `19px` 标题 + `2px` 左边框 `In short` 引条 + `15px/26.25px` 段落）。
    - 右侧吸顶目录 `ON THIS PAGE`（`position: sticky; top: 97px;`），带左侧竖线指示当前节并支持平滑滚动跳转。
- **顶部反馈胶囊** `.gpd-notice`（`role="status"`）：点击复制章节链接或下载时从顶部 `top: 20px` 居中淡入（`padding: 8px 12px; border-radius: 8px; background: var(--gpd-notice-bg); color: var(--gpd-notice-fg); font-size: 12px;`）。

## 5 份政策数据（`Trellis Craft Labs Inc.`）

1. `Terms`（`Terms of Service` · `v4.2` · `MS` `Maren Solberg` · `General counsel · updated 2026/09/14` · 6 节）：`Accepting these terms`、`Account security`、`Billing and renewal`、`Workspace ownership`、`Closing an account`、`Liability limits`。第 1 节微缩正文：`These Terms of Service govern access to Trellis Craft Labs Inc. software, APIs, and collaborative workspaces. By provisioning an account or signing an order form, you confirm authority to bind your team.` + `If you administer a workspace on behalf of an employer, that legal entity holds the subscription and assumes responsibility for seat compliance.`；第 2 节：`You must maintain accurate administrator contacts, enforce strong authentication, and rotate API tokens promptly whenever personnel roles change.` + `Notify Trellis Craft security immediately if you suspect unauthorized access so we can help revoke active sessions and audit workspace logs.`
2. `Privacy`（`Privacy Policy` · `v3.8` · `TM` `Tarek Mansour` · `Privacy officer · updated 2026/10/02` · 5 节）：`Data we collect`、`How we use data`、`Subprocessors`、`Retention periods`、`Your privacy rights`。
3. `Refund`（`Refund Policy` · `v2.4` · `SN` `Soraia Neves` · `Billing lead · updated 2026/07/18` · 4 节）：`14-day window`、`Annual prorations`、`Duplicate charges`、`Requesting a refund`。
4. `Storage`（`Storage Notice` · `v3.1` · `TM` `Tarek Mansour` · `Privacy officer · updated 2026/09/20` · 4 节）：`Essential storage`、`Preference storage`、`Analytics controls`、`Browser settings`。
5. `Accessibility`（`Accessibility Statement` · `v2.0` · `DK` `Devon Kowalski` · `Design systems · updated 2026/10/08` · 5 节）：`WCAG conformance`、`Keyboard navigation`、`Contrast and motion`、`Screen reader testing`、`Reporting barriers`。

## 交互、无障碍与 URL 参数

- 点击底栏标签切换政策并打开预览，再点已激活标签收起（toggle-to-close）；点外部或 `×` 收起；`Escape` 逐层先关阅读器再关预览；所有按钮具备 `:focus-visible`。
- `@media (prefers-reduced-motion: reduce)`：禁用 `clip-path` 生长、滚动切换与滑入过渡。
- URL 参数：`?policy=terms|privacy|refund|storage|accessibility`、`?view=idle|peek|reader`、`?section=0..5`、`?theme=light|dark`、`?static=1`。封面截图采用 `800×500`（缩放至 `1280×800`）与 `?policy=terms&view=peek&theme=light&static=1`。

English summary: a single-file HTML frosted-glass legal policy dock (`Inter` 400/500 via Google Fonts, `.gpd-*` / `--gpd-*`, light `#ffffff` and dark `#121215` themes) anchored at the bottom (`padding: 0 16px 48px`). The `560×44px` dark frosted bar (`rgba(78,78,80,0.9)`, `backdrop-filter: blur(14px)`, `border-radius: 9px`) holds 5 chips (`Terms`, `Privacy`, `Refund`, `Storage`, `Accessibility`) plus `Legal` (idle) or `View details ↗` + `×` (open). Clicking a chip expands a `560×374px` frosted peek sheet (`bottom: 45px`, `border-radius: 12px`) via `clip-path: inset(...)` (`0.62s cubic-bezier(0.32,0.72,0,1)`): a `51px` header (`30×30` monogram `MS`, `Maren Solberg` / `General counsel · updated 2026/09/14`, `Terms of Service · v4.2` / `Published`), a `187px` white miniature Trellis Craft legal sheet with `1/6 pages` badge plus `25×25` Download & Copy-link buttons, and a `267px` clickable section list (`Accepting these terms` through `Liability limits`). Clicking `View details ↗` slides up a fullscreen two-column reader (`680px` article + `200px` sticky `ON THIS PAGE` TOC, `53px` sticky top bar, 3-column summary highlight card, `In short` callouts). Captured at `800×500` (`1280×800` PNG) with `?policy=terms&view=peek&theme=light&static=1`.
