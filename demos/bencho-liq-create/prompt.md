# Prompt · 新建菜单（Create menu）

> 技法参考 Bencho Block「Create menu」（https://bencho.dev/blocks/liq-create）：只借鉴「按钮原地长成菜单」的动作与实测数值；数据、文案、图标自拟，代码自写，MIT。

页面正中一颗「Add new」胶囊按钮，点开后胶囊自己撑大成四项菜单。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500`；`-webkit-font-smoothing: antialiased`。
- 颜色只定三个量，其余都由墨色按比例混进表面：浅色 `--stage: #f3f3f4; --on: #17181a; --slab: #fff; --focus: #2231dd`，深色（`prefers-color-scheme: dark`）`--stage: #111113; --on: #fff; --slab: #1c1d20; --focus: #8f98ff`。次要文字是 `color-mix(in srgb, var(--on) 60%, var(--slab))`（原件 52%，浅色下不足 4.5:1，本库统一提到 60%）。
- 弹簧写法 `a = k·(目标 − x) − c·v`，固定小步长积分，随时可改目标，从当前位置和速度接着走；`prefers-reduced-motion: reduce` 时直接落到终态。
- 原件点击带合成音效，本 demo 不含声音。

## 结构与尺寸
- 舞台 244×244，三层都以它为准：白底、按钮、菜单。白底单独一层，按钮和菜单都是透明底。
- 按钮 `102×38`、圆角 19px、居中，16px 加号（线宽 2）、`gap: 8px`、`400 13px/19.5px`。
- 展开后白底 `212×166`、圆角 20px，同一中心。菜单距白底 12px：四项各 `188×34`、间隔 2px、圆角 10px、左右 16px、`gap: 12px`、16px 图标；文字和图标 `--on` 78%，高亮时 100% 并垫 `--on` 8% 的底。
- 四项：Note、Table、Kanban、Folder。

## 动作
- 按下：白底和按钮一起缩到 0.96，抬手才展开。
- 白底的宽、高、圆角共用一根临界阻尼弹簧（k800 / c56.6）：约 60ms 到一半、250ms 到位、没有过冲。
- 展开：按钮 `opacity` 0.16s 淡出；菜单项从 `translateY(6px)`、透明 → 原位（`opacity` 0.16s `ease`、位移 0.22s `cubic-bezier(0.22, 1, 0.36, 1)`），第 i 项（从 1 数）晚 `i × 26ms`。
- 收起：菜单项同时退、不错峰；按钮淡回，白底弹簧往回走。中途反向从当前大小接着走。

## 交互与无障碍
- 选中一项、点外面、Esc、Tab 都收起；Esc 和键盘选中后焦点回按钮。
- `aria-haspopup="menu"`、`aria-expanded`、`role="menu" / "menuitem"`；↑↓ 循环、Home / End 到两端；按钮上按 ↓ 直接展开并落到第一项。
- 鼠标移到哪项焦点就到哪项，指针和键盘只有一个高亮；用鼠标打开时不预选。
- 收起时菜单 `visibility: hidden`，不进 Tab 顺序。

## 截图参数
- `?open` 展开终态；`?open=60` 停在第 60ms。
