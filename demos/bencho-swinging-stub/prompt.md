# 物理悬摆纪念票根（A Stub That Swings）

蓝图工程风全幅钴蓝画布中央悬挂一张以顶部中央为支点的双段纪念票根：上半幅为内联 SVG 水彩北欧峡湾黄昏风景画（含 `ADMIT ONE` / `OSLO → KYOTO` 航线微标），中部为左右半圆缺口与穿孔虚线，下半幅为洁白票身（编号 `No. 4,812`、等宽元数据、竖排发行章与手写致谢句）。页面滚动、滚轮、指针掠过、拖拽甩动与点击认领均驱动二阶阻尼单摆（`k=58, c=4.6`）配 3D 透视微倾、斜向光泽与动态投影；下方纯白 `Claim stub` 按钮在悬停/聚焦或 `?calipers=1` 时浮现蓝图尺寸卡尺（`142 × 38`），底栏配 48 格蓝图进度刻度条。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、精确尺寸、色表、SVG 插画层次、单摆物理与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载 3 套字体（`display=swap`）：
  `https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 1px 不可见预热节点，覆盖 `Inter 400/500/600/700`、`JetBrains Mono 400/500`、`Caveat 500/600`，确保 `document.fonts` 全部 `loaded`。
- 字体回退栈严格限定为：
  - `--sws-sans: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--sws-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;`
  - `--sws-script: "Caveat", cursive;`
- 所有自定义类名使用 `.sws-*`，CSS 变量使用 `--sws-*`。
- `.sws-serial-num`（含 `4,812`）开启 `font-variant-numeric: tabular-nums` 时，规则体内必须注明 `/* tnum-checked: Inter 等宽数字逗号字形未撑开 */`。

---

## 2. 配色与深浅双主题

支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（兼认 `?scheme=light|dark`）覆盖 `document.documentElement.dataset.theme`。

### 浅色主题（默认 · 钴蓝蓝图）
- `--sws-bg: #2E5FF6`、`--sws-bg-deep: #2756EA`（`body` 背景 `linear-gradient(180deg, var(--sws-bg) 0%, var(--sws-bg-deep) 100%)`）
- `--sws-rule: rgba(255, 255, 255, 0.16)`、`--sws-scanline: rgba(255, 255, 255, 0.042)`
- `--sws-fg: #FFFFFF`、`--sws-fg-soft: rgba(255, 255, 255, 0.78)`、`--sws-fg-muted: rgba(255, 255, 255, 0.56)`、`--sws-fg-faint: rgba(255, 255, 255, 0.34)`
- `--sws-paper: #F9FCFF`、`--sws-paper-text: #1B2438`、`--sws-paper-muted: #7C879E`、`--sws-paper-line: #CBD5E8`、`--sws-paper-thanks: #2D4066`
- `--sws-btn-bg: #FFFFFF`、`--sws-btn-fg: #2453E6`、`--sws-btn-shadow: 0 10px 24px rgba(14, 34, 112, 0.28), 0 2px 6px rgba(14, 34, 112, 0.16)`
- `--sws-caliper: rgba(255, 255, 255, 0.86)`、`--sws-stub-shadow: rgba(10, 26, 92, 0.38)`、`--sws-focus: #FFFFFF`

### 深色主题（深午夜蓝图）
- `--sws-bg: #10205A`、`--sws-bg-deep: #0C1A4B`
- `--sws-rule: rgba(160, 194, 255, 0.16)`、`--sws-scanline: rgba(160, 194, 255, 0.036)`
- `--sws-fg: #F0F5FF`、`--sws-fg-soft: rgba(226, 237, 255, 0.78)`、`--sws-fg-muted: rgba(196, 214, 255, 0.54)`、`--sws-fg-faint: rgba(176, 199, 255, 0.28)`
- `--sws-paper: #F4F7FC`、`--sws-paper-text: #141C2E`、`--sws-paper-muted: #6C7891`、`--sws-paper-thanks: #25385B`
- `--sws-btn-bg: #F4F7FF`、`--sws-btn-fg: #183BB8`、`--sws-btn-shadow: 0 12px 28px rgba(3, 9, 34, 0.56), 0 2px 6px rgba(3, 9, 34, 0.36)`
- `--sws-caliper: rgba(196, 220, 255, 0.88)`、`--sws-stub-shadow: rgba(2, 7, 28, 0.62)`、`--sws-focus: #93C5FD`

---

## 3. 页面三段式蓝图结构（基准视口 `960×600`）

外层可滚动轨道 `.sws-scroll-track` 设 `min-height: 172svh`，内部吸顶舞台 `.sws-stage` 设 `position: sticky; top: 0; min-height: 100svh; display: flex; flex-direction: column; justify-content: space-between; padding: 12px 24px; overflow-x: clip;`（隐藏原生滚动条 `scrollbar-width: none`），保证首屏单屏居中完整同时支持真实页面滚动驱动单摆。

### A. 顶栏区域排行带 `.sws-top-band`
- `.sws-top-band`：`width: 100%; display: flex; justify-content: center; padding: 2px 0 8px;`
- 列表 `.sws-visitors` 居中偏右：`margin-left: 16%; width: 244px; max-width: 100%; display: flex; flex-direction: column; gap: 4px; font: 400 9px/1.25 var(--sws-mono); letter-spacing: 0.08em; text-transform: uppercase;`（窄屏 `<=600px` 归零 `margin-left: 0; width: 228px`）。
- 4 行网格（`grid-template-columns: 16px 1fr 48px 18px; align-items: center; gap: 8px`），国家名 `.sws-visitor-country` 为 `display: flex; align-items: center; gap: 6px; white-space: nowrap;`，其后以 `::after` 接一条 **`1px` 均匀细实线**（`flex: 1; height: 1px; background: rgba(255, 255, 255, 0.12)`，非虚线），右侧接 `48×2px` 进度条轨（底色 `rgba(255,255,255,0.18)`、白条实长如下）与右对齐数字：
  - `01` · `NORWAY` · `38px` · `18`
  - `02` · `JAPAN` · `25px` · `11`
  - `03` · `CANADA` · `18px` · `8`
  - `04` · `DENMARK` · `11px` · `5`

### B. 中央横纹蓝图展区 `.sws-center-band`
- `flex: 1; border-top: 1px solid var(--sws-rule); border-bottom: 1px solid var(--sws-rule);`
- 微细蓝图横纹背景：`repeating-linear-gradient(to bottom, var(--sws-scanline) 0px, var(--sws-scanline) 1px, transparent 1px, transparent 3px)`，`padding: 18px 12px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center;`。

#### 1. 悬摆票根（`.sws-stub-stage` → `.sws-stub-shadow-wrap` → `.sws-stub`）
- `.sws-stub-stage`：`perspective: 960px; padding-top: 4px;`
- `.sws-stub`：**`218px × 268px`**，`transform-origin: 50% 0%`，使用精确 `clip-path` 裁出四角 `7px` 圆角及 `y = 132px` 处左右半径 `6px` 半圆穿孔缺口：
  `clip-path: path("M 7 0 H 211 A 7 7 0 0 1 218 7 V 126 A 6 6 0 0 0 218 138 V 261 A 7 7 0 0 1 211 268 H 7 A 7 7 0 0 1 0 261 V 138 A 6 6 0 0 0 0 126 V 7 A 7 7 0 0 1 7 0 Z");`
- **上半水彩风景画（`218×132px`，内联 `<svg viewBox="0 0 218 132">`）**：
  - 使用 `<feTurbulence baseFrequency="0.035" numOctaves="3" seed="11">` + `<feDisplacementMap scale="3.2">`（`#sws-wash`）与 `<feGaussianBlur stdDeviation="2.2">`（`#sws-soft`）营造柔和纸面水彩边缘：
  - 天空区 `rect(0,0,218,74)` 渐变（`#8395AD 0% → #C8C9BE 28% → #F3E5C2 62% → #8A98B5 100%`）+ 暖金日晕 `rect(0,0,218,86)`（`radialGradient cx=0.52 cy=0.48 r=0.44 #FFF7DC`）+ 顶边暗带 `rect(0,0,218,32)`（`#536582` 0.52→0）；
  - 远景峡湾山峦（`#sws-wash`）：`M0 68 L28 48 L58 59 L92 52 L132 61 L168 44 L196 36 L218 46 L218 74 L0 74 Z`（`#95A5BA`, `0.52`）与右侧主峰 `M138 68 L166 52 L185 30 L202 50 L218 45 L218 72 L138 72 Z`（`#7F8FA8`, `0.46`）；
  - 翡翠碧蓝水面 `rect(0,67,218,65)`（垂直渐变 `#A8DFCE 0% → #58BCA8 42% → #359596 82% → #287683 100%`）+ 4 枚水平水波椭圆反光（`#sws-wash`, `0.82`）：`(116,76,52,7 #F8EBC7)`、`(112,88,38,5.5 #D5EFE0)`、`(122,101,46,6 #89DAC6)`、`(76,112,36,5 #A6E6D3 0.65)`；
  - 细长悬索拱桥（`stroke="#5A6E85"`, `opacity="0.72"`）：桥面 `M62 67 H176`（`0.9`）、双塔 `M98 51 V67 M142 53 V67`（`1.1`）、悬索 `M68 67 Q83 58 98 51 Q120 63 142 53 Q158 61 172 67`（`0.75`）；
  - 左岸石屋与树丛（`#sws-wash`）：草坡 `M0 78 Q34 72 66 80 Q48 89 0 90 Z`（`#87B875`）、山形石屋 `M8 68 L8 42 L22 30 L36 42 L36 69 Z`（`#D8CEB2` + 右侧阴面 `#B6AD95` + 3 扇圆角小窗 `#63736A`）、4 团灌木圆（`(10,67,14 #6FA35B)`、`(32,68,12 #8EC06C)`、`(49,72,10 #A9CF7B)`、`(20,73,11 #528A58)`）；
  - 右岸柔粉霞光 `rect(110,34,108,74)`（`#F7C7C0` 径向 0.58→0）+ 右侧帆船（船身 `M128 94 L172 90 L165 98 L134 99 Z #1E4E68`、白帆 `M144 92 L156 85 L162 91 Z #EBF4F6`、倒影 `#215B73 0.45`）；
  - 前景左右下角水彩花团（`#sws-wash`）：左下 `(14,122,14 #2F7E79)`、`(34,124,10 #E79C63)`、`(24,119,7 #F5CA8C)`、`(46,126,8 #6FB98F)`；右下 `(202,116,15 #FBF5DF)`、`(191,123,11 #F7E4AE)`、`(208,105,9 #FFF9EA)`、金蕊 `(199,117,4.5 #E8A93E)`；中央柔光椭圆 `(110,64,64,14 #FFF8E2 0.22 #sws-soft)`；
  - 顶部左右微字（`top: 9px; left: 13px; right: 13px; font: 500 7.5px/1 var(--sws-mono); letter-spacing: 0.14em; color: rgba(255,255,255,0.92); text-shadow: 0 1px 3px rgba(24,34,52,0.35)`）：左 `ADMIT ONE`、右 `OSLO → KYOTO`；
  - 叠一层随倾斜偏移的斜向光泽 `.sws-sheen`（`122deg` 半透白渐变，`mix-blend-mode: soft-light`）。
- **穿孔线 `.sws-perforation`**：`top: 131.5px; left: 8px; right: 8px; border-top: 1.5px dashed rgba(27, 36, 56, 0.17);`
- **下半白纸票身 `.sws-ticket-body`（`218×136px`, `padding: 11px 26px 10px 16px; display: flex; flex-direction: column; justify-content: space-between;`，内部无横线分割 `border-top`）**：
  - 顶部包裹 `<div>` 包含两块紧凑内容：
    1. 编号行 `.sws-serial-row`（`display: flex; align-items: baseline; gap: 7px`）：`No.`（`10px`, `--sws-mono`, `--sws-paper-muted`）基线对齐 **`4,812`**（`27px / 700 / line-height: 1 / ls -0.03em`, `--sws-sans`, `--sws-paper-text`, `tabular-nums` + `/* tnum-checked: ... */`）。
    2. 3 行元数据 `.sws-fields`（`margin-top: 5px; display: flex; flex-direction: column; gap: 2px; font: 400 8.5px/1.52 var(--sws-mono); letter-spacing: 0.04em;`；每行 `grid-template-columns: 32px 1fr; align-items: baseline`）：
       - `FROM` → `BERGEN, NO`
       - `ON` → `DESKTOP`
       - `AT` → `14:20 · 08 OCT 2026`
  - 底部单独放手写致谢句 `.sws-thanks`（`margin-top: 4px; font: 600 14px/1.08 var(--sws-script); color: var(--sws-paper-thanks); transform: rotate(-1deg); transform-origin: 0% 50%;`）：`Back for the 14th visit. Thank you.`
  - 右侧竖排签章 `.sws-issued`（`position: absolute; right: 8px; top: 11px; bottom: 10px; writing-mode: vertical-rl; transform: rotate(180deg); display: flex; align-items: center; justify-content: center; font: 500 6.3px/1 var(--sws-mono); letter-spacing: 0.13em; opacity: 0.72`）：`ISSUED BY NORTHFIELD.PRESS`

#### 2. 导语、主按钮、蓝图卡尺与认领计数
- 导语 `.sws-caption`（`margin-top: 16px; max-width: 312px; font: 400 9.5px/1.62 var(--sws-mono); letter-spacing: 0.06em; color: var(--sws-fg-soft)`）：
  三行居中：`THANKS FOR SCROLLING THIS FAR. HERE IS A STUB` / `WITH YOUR NUMBER ON IT; CLAIM IT AND IT IS` / `YOURS TO KEEP.`
- 按钮包裹 `.sws-claim-wrap`（`margin-top: 14px; position: relative`）：
  - `.sws-claim-btn`：`min-width: 142px; height: 38px; padding: 0 18px; border-radius: 7px; background: var(--sws-btn-bg); color: var(--sws-btn-fg); font: 600 13px/1 var(--sws-sans); box-shadow: var(--sws-btn-shadow);` 内放文案 `Claim stub` + `15×15` SVG 票券图标（已认领态切为 `Stub claimed` + 对勾图标）。
  - **蓝图卡尺 `.sws-calipers`**（按钮 `:hover` / `:focus-within` 或包裹带 `.is-calipers` 时 `opacity: 1; scale(1)`）：
    - 四角 `5×5px` L 形定位角标（`inset: -3px`）；
    - 底边宽度卡尺（`top: calc(100% + 5px)`）：两端 `1×7px` 竖帽 + 水平细线 + 居中 `8.5px` 等宽数字 `142`（实时读取 `Math.round(rect.width)`）；
    - 右边高度卡尺（`left: calc(100% + 6px)`）：上下 `7×1px` 横帽 + 垂直细线 + 竖排 `8.5px` 等宽数字 `38`（实时读取 `Math.round(rect.height)`）。
- 认领计数 `.sws-claimed-count`（`margin-top: 20px; font: 400 9px/1 var(--sws-mono); letter-spacing: 0.08em; color: var(--sws-fg-muted)`）：`142 STUBS CLAIMED SO FAR`（认领后 `+1` 变为 `143`）。

### C. 底栏与 48 格蓝图进度刻度条 `.sws-footer`
- 容器 `.sws-footer`：`width: 100%; padding-top: 10px; display: flex; flex-direction: column; gap: 10px;`
- 顶行（`11.5px / 1`, `--sws-sans`, `--sws-fg-soft`, `display: flex; justify-content: space-between; align-items: center`）：左 `northfield.press` + 带下划线 `Oslo`（`gap: 12px`），右迷你信封 SVG（`13×13`）+ `Contact`（`gap: 6px`）。
- 中行 **48 格进度条 `.sws-ticks`**（`width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 2px`）：48 枚 `5×5px`（窄屏 `4×4px`）格点，每第 8 格为圆形里程碑，其余为 `1px` 圆角方格；默认前 `18` 格实心填白且第 18 格带柔白辉光，其余为空心细描边，随页面滚动动态推进。
- 底行版本注记 `.sws-rev`（**`text-align: center;` 严格水平居中**，`font: 400 8.5px/1 var(--sws-mono); letter-spacing: 0.1em; color: var(--sws-fg-muted)`）：`◇ REV. 2026.10 · HELLO FROM OSLO`。

---

## 4. 阻尼单摆物理与多源交互

- **顶部支点二阶阻尼单摆（`dt = 1/240`）**：
  - 摆角 `theta`（限幅 `±24°`）、角速度 `omega`：恢复刚度 `k = 58`，低阻尼 `c = 4.6`；
  - 3D 微倾 `tiltX / tiltY`（限幅 `±9°`）：弹簧 `k = 110, c = 14`；
  - 变换组合：`rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${theta}deg)`；
  - 动态投影（施加在 `.sws-stub-shadow-wrap`）：`drop-shadow(${(-theta * 1.4 - tiltY * 0.6).toFixed(1)}px ${(14 + Math.abs(theta) * 0.55).toFixed(1)}px 24px var(--sws-stub-shadow))`。
- **4 类触发源**：
  1. `scroll` / `wheel`：滚动速度与滚轮增量注入 `omega`，同步推进底栏 48 格进度条；
  2. 指针在中央展区移动：水平速度推摆 + 相对票根中心偏移驱动 `tiltX / tiltY` 与斜向高光 `--sws-sheen-x / --sws-sheen-y`；
  3. 票根按住拖拽（`pointerdown`）横向拉偏，松手按末速度甩摆；键盘聚焦票根支持 `← / →` 轻推摆动；
  4. 点击 `Claim stub`：注入 `+36 deg/s` 欢快摆动冲量、计数 `+1` 并切 `Stub claimed`（再点铸造下一号 `#4,813` 并再摆）。
- `prefers-reduced-motion: reduce`：停用单摆振荡与 3D 倾斜，保留静态展示、卡尺显隐与认领切换。

---

## 5. URL 确定性截图参数

- `?angle=<deg>`：将票根直接锁定于静态摆角（单位 deg，默认不锁死并可交互）。
- `?tiltX=<deg>&tiltY=<deg>`：锁定 3D 微倾角度。
- `?calipers=1`：强制展开 `Claim stub` 周围的 `142 × 38` 蓝图尺寸卡尺。
- `?claimed=1`：定格于已认领态（`Stub claimed ✓`、`143 STUBS CLAIMED SO FAR`）。
- `?theme=light|dark`（兼认 `?scheme=light|dark`）：强制浅/深主题。
- **主封面参数**：`?angle=-4.6&tiltX=3&tiltY=-5&calipers=1`，封面视口 **`960×600`**（输出 `1280×800`）。
