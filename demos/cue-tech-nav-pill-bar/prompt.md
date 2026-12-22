# Prompt

> 技法参考 Cue 组件 Magnetic Pill Tab Bar（https://www.cuedesign.space/?c=cue350），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：极简水平导航标签栏，含 4 个文本标签（第 4 项带圆形 `New` 徽章）与右侧由竖线隔开的静音/音效开关按钮。鼠标悬停或键盘聚焦时，底层一枚灰白圆角磁吸胶囊以欠阻尼弹簧物理平滑追随目标标签的位置与宽度（并随光标横向微偏移产生轻柔磁吸牵引）；底部一条独立 `2px` 黑色激活指示条平滑滑至当前选中标签下方；右侧音效按钮开启后，每次切换悬停或点击标签都会用 Web Audio 合成一声极轻巧的短促木质微嗒声。

## 字体、颜色与浅/深双主题

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased;`。
- 精确字号 / 字重 / 行高 / 字距：
  - 导航标签按钮 `.nav-item`：`15px` / `500` / `line-height: 15px`（`1`）/ `letter-spacing: -0.15px`（`-0.01em`）。
  - 徽章 `.nav-badge`（`New`）：`12px` / `500` / `line-height: 12px`（`1`）/ `letter-spacing: normal`。
- 浅色主题（默认，CSS 变量命名统一用 `--bg` / `--fg` / `--fg-rgb` / `--muted` / `--surface` / `--border` 等）：
  - `--bg: #ffffff`（全屏居中纯白背景）
  - `--fg: #111113`（激活项、悬停项文字色及底部 `2px` 指示条色）
  - `--muted: #85858c`（未激活项文字色与默认静音喇叭图标色）
  - `--surface: #f1f1f2`（磁吸浮起圆角胶囊背景色与音效按钮悬停底色）
  - `--border: #ebebed`（导航栏底缘 `1px` 内阴影分隔线与音效按钮左侧 `1px` 竖分隔线）
  - `--badge-bg: #7d7d84`，`--badge-fg: #ffffff`（`New` 徽章配色）
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - `--bg: #111113`、`--fg: #f4f4f5`、`--muted: #9898a1`、`--surface: rgba(255, 255, 255, 0.09)`、`--border: rgba(255, 255, 255, 0.12)`、`--badge-bg: #52525b`、`--badge-fg: #ffffff`。
- `:focus-visible` 焦点环：`outline: 2px solid var(--fg); outline-offset: 2px;`。

## 布局与精确几何（`640×400` 封面与 `1440×900` / `390×844` 零溢出）

- 全屏居中舞台 `.nav-backdrop`：`min-height: 100vh; min-height: 100dvh; width: 100%; background: var(--bg); padding: 24px; display: grid; place-items: center; box-sizing: border-box;`
- 外壳 `.nav-stage`：`max-width: 100%; min-width: 0;`（**关键**：父级 `.nav-backdrop` 为 `display: grid`，必须设 `min-width: 0;` 覆盖 Grid 子项默认的 `min-width: auto`，确保 `390×844` 下导航栏收缩至 `342px` 并在内部横向滚动、文档零横向溢出）。
- 导航栏 `.nav-bar`（`role="tablist"`, `aria-label="Primary sections"`）：
  - `position: relative; display: flex; align-items: center; gap: 2px; padding: 12px 0 14px; background: var(--bg); box-shadow: inset 0 -1px 0 0 var(--border); overflow-x: auto; scrollbar-width: none; max-width: 100%;`（隐藏横向滚动条，确保 `390×844` 文档零横向溢出）。
  - 导航栏总高精确 **`66px`**（上 `12px` + 按钮 `40px` + 下 `14px`）。
- 4 个导航按钮 `.nav-item`（按顺序：`Showcase`、`Manual`、`SDK`、`Releases` + 内嵌 `<span class="nav-badge">New</span>`）：
  - `position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 40px; padding: 0 16px; border: 0; border-radius: 999px; background: transparent; color: var(--muted); white-space: nowrap; flex-shrink: 0; cursor: pointer; transition: color 0.15s cubic-bezier(0.2, 0.8, 0.2, 1);`
  - 激活项（`.is-active`）或悬停/聚焦项（`.is-hot`）：`color: var(--fg);`。
  - `.nav-badge`：`display: inline-flex; align-items: center; justify-content: center; height: 22px; padding: 0 8px; border-radius: 999px; background: var(--badge-bg); color: var(--badge-fg);`。
- 磁吸浮层胶囊 `.nav-pill`：
  - `position: absolute; top: 12px; left: 0; height: 40px; border-radius: 999px; background: var(--surface); pointer-events: none; z-index: 0;`
  - 静止无悬停时 `opacity: 0`；悬停/聚焦/URL 锁定 `?hover=i` 时 `opacity: 1`，精确包裹目标按钮（宽度与 `offsetWidth` 相等，`transform: translate3d(x, 0, 0)`）。
- 底部激活指示条 `.nav-line`：
  - `position: absolute; bottom: 0; left: 0; height: 2px; border-radius: 2px; background: var(--fg); pointer-events: none; z-index: 2; transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);`
  - 紧贴底缘，宽度与当前激活项同宽、水平对齐其左缘。
- 右侧音效按钮 `.nav-sound`（`aria-pressed="false"`, `aria-label="Enable hover click sound"`）：
  - `position: relative; z-index: 1; display: grid; place-items: center; width: 36px; height: 36px; padding: 0; margin-left: 13px; border: 0; border-radius: 999px; background: transparent; color: var(--muted); flex-shrink: 0; cursor: pointer; transition: color 0.15s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.15s cubic-bezier(0.2, 0.8, 0.2, 1);`
  - 左侧竖分隔线 `.nav-sound::before`：`content: ""; position: absolute; left: -8px; top: 10px; width: 1px; height: 16px; background: var(--border); pointer-events: none;`
  - 内含 `16×16` 自绘 SVG 喇叭图标：喇叭主体用**实心填充** `fill="currentColor"`（梯形锥体 `M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z`）；静音态右侧配描边小叉（`M10.6 6.2l3.6 3.6M14.2 6.2l-3.6 3.6`, `fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"`），开启态（`.is-on`, `color: var(--fg)`）右侧配两条同心描边弧形声波；悬停态显露圆形浅底 `var(--surface)` 并切 `var(--fg)`。

## 弹簧磁吸物理、交互与 URL 参数

- **弹簧物理**：使用 rAF 固定子步进二阶欠阻尼弹簧（`stiffness = 460, damping = 32`）同步驱动胶囊 `x` 与 `w`，全程可中断；指针在按钮内移动时叠加轻微水平磁吸牵引（相对中心偏移 × `0.06`，限幅 `±4px`），离开导航项后胶囊淡出。
- **Web Audio 合成微嗒声**：开启音效后，悬停切项播 `~780Hz`、点击切项播 `~520Hz` 的 `18ms` 短促低音量高通木质嗒声。
- **键盘与降级**：支持 `ArrowLeft` / `ArrowRight` / `Home` / `End` 切焦点、`Enter`/`Space` 激活、`M` 键切换音效；`prefers-reduced-motion: reduce` 下取消弹簧与滑移过渡，即时定位。
- **URL 定格参数**：`?active=0..3`、`?hover=0..3|none`、`?sound=1`、`?static=1`（跳过弹簧与入场过渡，首帧直接定格）；封面截取采用 `640×400` + `?active=0&hover=3&static=1`（`Showcase` 底部有黑色 2px 指示条、灰白胶囊套住 `Releases New`、右侧竖分隔线与灰色静音喇叭图标）。

English summary: a minimalist centered horizontal tab navigation bar (`Inter` 400/500) on a clean light (`#ffffff`) / dark (`#111113`) backdrop. Four tabs (`Showcase`, `Manual`, `SDK`, and `Releases` with a `22px` rounded `New` badge in `#7d7d84`/`#ffffff`) sit inside a `min-width: 0; max-width: 100%` stage wrapper and a `66px`-tall flex bar (`padding: 12px 0 14px; gap: 2px; box-shadow: inset 0 -1px 0 0 #ebebed`, horizontally scrollable on narrow viewports with hidden scrollbar so `390×844` has zero document overflow). Each tab is `40px` tall (`padding: 0 16px`, `15px/15px 500`, `letter-spacing: -0.15px`, muted `#85858c`, active/hot `#111113`). A floating pill (`height: 40px; top: 12px; border-radius: 999px; background: #f1f1f2`) tracks hovered or focused tabs using underdamped spring physics (`k=460, c=32`) plus subtle `±4px` horizontal pointer attraction, while an independent `2px` bottom active indicator (`#111113`, `0.35s cubic-bezier(0.2, 0.8, 0.2, 1)`) slides beneath the selected tab. A `36×36` circular sound toggle (`margin-left: 13px`) with a `1px × 16px` vertical divider (`::before` at `left: -8px; top: 10px`) toggles subtle synthesized Web Audio wood-tick feedback (`16×16` muted-X / active-waves speaker SVG). Supports keyboard arrow navigation, `M` mute shortcut, `:focus-visible`, `prefers-reduced-motion`, and `?active=0&hover=3&static=1` captured at `640×400`.
