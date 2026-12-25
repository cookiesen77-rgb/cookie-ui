# 录音面板光盘形变（Recording Sheet Disk Morph）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标、零真实麦克风/录音 API），参考 `21ar/open-ui` 条目 `Recording Sheet Disk Morph`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0938/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT）。全文采用 100% 中性虚构语音工作室笔记文案（`Field Notes`、`Field Note #14`），严禁出现原 App 品牌名或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`、`--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 含 `.sr-only` 六档字重预热节点（Inter 400/500/600/700 + JetBrains Mono 400/500）与脚本启动 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须写 `/* tnum-checked: verified clean separator spacing */`。包含 `[hidden] { display: none !important; }`。

## 2. 三层浅/深主题色板

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`，脚本同时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。类名前缀统一 `.rdm-`。

**浅色 (`light`)**：
- 舞台底 `--rdm-stage-bg: #E7E5E2`、应用壳体底 `--rdm-shell-bg: #F3F1EE`、壳体边框 `rgba(24, 24, 27, 0.09)`
- 壳体阴影：`0 26px 56px -16px rgba(24, 24, 27, 0.16), 0 6px 16px -4px rgba(24, 24, 27, 0.08), 0 1px 2px rgba(24, 24, 27, 0.04)`
- 面板底 `--rdm-sheet-bg: #FFFFFF`（叠加柔和暖桃径向光晕 `rgba(226, 174, 146, 0.24)` 于 `72% 66%` 与冷蓝灰光晕 `rgba(164, 186, 214, 0.16)` 于 `26% 36%`）
- 遮罩 `--rdm-scrim: rgba(32, 28, 25, 0.14)`
- 文字梯阶：`--rdm-fg: #18181B`、`--rdm-fg-secondary: #52525B`、`--rdm-fg-muted: #666670`、`--rdm-fg-subtle: #71717A`
- 胶囊主次按钮：左暖石色 `--rdm-pill-stone: #9D9690`（白字 `#FFFFFF`）、右深曜石 `--rdm-pill-dark: #18181B`（白字 `#FAFAFA`）
- 声波色：活跃 `--rdm-wave-active: #3F3F46`、暂停 `--rdm-wave-idle: #9A948E`；录音状态点 `--rdm-rec-dot: #DC4A3D`
- 光盘孔底 `--rdm-disk-hole-bg: #EBE9E6`、焦点环 `--rdm-focus-ring: rgba(37, 99, 235, 0.60)`

**深色 (`dark`)**：
- 舞台底 `--rdm-stage-bg: #0A0B0E`、壳体底 `--rdm-shell-bg: #13151A`、面板底 `--rdm-sheet-bg: #1C1E25`（叠加 `rgba(218, 146, 112, 0.12)` 与 `rgba(126, 162, 206, 0.10)`）
- 遮罩 `--rdm-scrim: rgba(0, 0, 0, 0.44)`
- 文字梯阶：`--rdm-fg: #F4F4F6`、`--rdm-fg-secondary: #C4C7D0`、`--rdm-fg-muted: #9BA0AE`、`--rdm-fg-subtle: #8B91A1`
- 胶囊按钮：左 `--rdm-pill-stone: #3B3938`（`#F4F4F6`）、右 `--rdm-pill-dark: #F3F4F7`（`#141519`）
- 声波色：`--rdm-wave-active: #D4D8E2`、`--rdm-wave-idle: #6E7485`；光盘孔底 `--rdm-disk-hole-bg: #1E2028`、盘面 `filter: brightness(0.95) contrast(1.04)`；焦点环 `--rdm-focus-ring: rgba(96, 165, 250, 0.72)`

## 3. 页面布局与精确几何

- **居中舞台 `.rdm-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--rdm-stage-bg); overflow-x: clip;`
- **独立工作室容器 `.rdm-shell`**：`position: relative; width: 100%; max-width: 372px; height: 452px; border-radius: 28px; overflow: hidden; user-select: none;`（无手机边框）。
- **底层笔记列表 `.rdm-library`**（`padding: 16px 16px 18px; gap: 10px;`）：
  - 顶栏 `.rdm-lib-head`（高 `28px`）：左 `Field Notes`（`18px`, `700`, `-0.025em`），右胶囊计数 `4 notes`（`JetBrains Mono 11px 500`, `tabular-nums`）。
  - 搜索栏 `.rdm-search`（高 `34px`, 圆角 `11px`）：放大镜 SVG + `Search notes, transcripts…`。
  - 4 条虚构工作室笔记 `.rdm-note-row`（高 `60px`, 圆角 `15px`, 间距 `7px`），每条含 `36×36` 静态迷你虹彩光盘缩略图（分别旋转 `28deg / 112deg / 204deg / 294deg`）、标题、副标题与等宽时长：
    1. `Harbor Rain Study` · `Today · Pier 4 ambient` · `02:18`（默认选中 `aria-pressed="true"`）
    2. `Cedar Room Acoustic` · `Yesterday · Studio B` · `04:05`
    3. `Late Tram Resonance` · `May 12 · North Line` · `01:36`
    4. `Courtyard Morning` · `May 09 · Tape test` · `03:11`
- **形变面板 `.rdm-sheet`**：由单变量物理弹簧 `p ∈ [0, 1]` 驱动（`0` = 展开底板，`1` = 顶部紧凑条）：
  - `p = 0`（展开）：`left: 0; top: 96px; width: W; height: 356px; border-radius: 26px 26px 28px 28px;`；底层列表 `translateY(0) scale(0.974)`、遮罩不透明度 `1`。顶部有 `36×4px` 拖拽条按钮与右上角 `28×28` 圆形收起钮。
  - `p = 1`（收起停靠顶栏）：`left: 12px; top: 12px; width: W - 24px; height: 60px; border-radius: 18px;`；底层列表平滑下移 `translateY(68px) scale(1)`、遮罩淡至 `0`，完整露出 4 条笔记。顶栏右侧淡入 5 柱迷你声波、`30×30` 播放/暂停钮与展开箭头，整条顶栏作为 `<button class="rdm-header-expand">` 点击即反向展开。
- **单一共享元素层 `.rdm-shared-layer`（绝不卸载或替换 DOM）**：
  - **触感拟物光学 CD 盘 `.rdm-disk-anchor`**（原生 `152×152px`，`transform-origin: center center`）：
    - 旋转盘面 `.rdm-disk-platter`：多角度虹彩金属 `conic-gradient`（珍珠银 `#F7F8FA`、钢青蓝 `#758EAE/#A6BBD4`、镜面高光 `#FFFFFF`、暖铜桃 `#D68565/#EABAA1`、灰银 `#A5B0BF`）+ 副棱镜 `mix-blend-mode: screen` + 局部薄荷绿衍射高光斑 + 内联 SVG 9 道同心微米音轨细环与两段镜面弧光。
    - 固定光照与中心轴结构（不随盘面旋转）：135° 斜向镜面高光与内外倒角、35% 直径半透明聚碳酸酯夹环、24.5% 金属内轮毂、14.5% 凹陷中心轴孔。
    - 飞行轨迹：中心从 `(W/2, 266)` 按轻微左弧偏移 `-sin(p * π) * 14px` 滑翔至 `(42, 42)`，同步由 `scale(1)` 缩至 `scale(36 / 152)`。
  - **共享标题与计时器**：`Field Note #14`（`19px 700`）从居中 `( (W - titleW)/2, 122, scale 1 )` 连续过渡到顶栏左侧 `(70, 23, scale 0.74)`；计时行（6px 状态点 + `JetBrains Mono 13px 500` `00:42` + 状态标签 `REC` / `Paused`）从居中 `( (W - timerW)/2, 149, scale 1 )` 过渡到 `(70, 43.5, scale 0.88)`。
- **底部模拟声波与双胶囊按钮 `.rdm-expanded-lower`**（`bottom: 18px; gap: 14px;`，在 `p` 前 1/3 平滑淡出）：
  - 23 根 `3px` 宽圆角胶囊声波柱（总宽 `212px`，高 `24px`，对称声学包络，暂停/静态下保持清晰静态轮廓）。
  - 双等宽胶囊按钮（`max-width: 138px; height: 46px; border-radius: 9999px; gap: 12px;`）：左暖石色 `Pause` / `Resume`（播放三角右移 `+1px` 光学对齐）、右深曜石 `Collapse`。

## 4. 物理弹簧、键盘与零空转门禁

- **可中断阻尼弹簧**：`stiffness = 270`, `damping = 25.5`，帧步长上限 `0.032s`，中途随时反转保留当前位置与速度。收起/展开收敛后焦点自动移交至目标交互控件（`.rdm-header-expand` 或 `#rdmCollapseBtn`）。
- **键盘无障碍**：`Tab` 仅在当前可见层控件间移动（收起时禁用展开层按钮并启用笔记行，反之亦然）；`Escape` 收起面板；焦点不在按钮/输入框时 `Space` 切换收起/展开；`P` 切换播放/暂停；所有悬停样式限 `@media (hover: hover) and (pointer: fine)`；所有按钮配 `:active { transform: scale(...) }` 按压反馈与 `:focus-visible` 环。
- **零空转 rAF 与减少动态**：单一 `rAF` 循环仅在弹簧运动或活跃录音播放时运行；`?static=1`、暂停且弹簧收敛后，以及 `prefers-reduced-motion: reduce`（弹簧无过冲直接落位、关闭持续旋转）下严格 **0 空转 `rAF`**。

## 5. URL 参数与封面验证

- `?state=expanded|collapsed|mid`（默认 `expanded`；`mid` 冻结于 `p = 0.42` 展示盘片半程飞入顶栏）
- `?theme=light|dark`、`?static=1`
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?state=expanded&static=1`，浅色模式。
