# Prompt · 展开搜索（Search）

> 技法参考 Bencho Block「Search」（https://bencho.dev/blocks/seek）：只借鉴「圆钮弹开成搜索框」的动作与实测数值；数据、文案、图标自拟，代码自写，MIT。

一颗 80px 的圆形搜索钮（窄屏 56px），点开从正中向两侧弹开成 440 宽的搜索框（窄屏 316px）。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500`；`-webkit-font-smoothing: antialiased`。
- 颜色只定三个量，其余都由墨色按比例混进表面：浅色 `--stage: #f3f3f4; --on: #17181a; --slab: #fff; --focus: #2231dd`，深色（`prefers-color-scheme: dark`）`--stage: #111113; --on: #fff; --slab: #1c1d20; --focus: #8f98ff`。次要文字是 `color-mix(in srgb, var(--on) 60%, var(--slab))`（原件 52%，浅色下不足 4.5:1，本库统一提到 60%）。
- 弹簧写法 `a = k·(目标 − x) − c·v`，固定小步长积分，随时可改目标，从当前位置和速度接着走；`prefers-reduced-motion: reduce` 时直接落到终态。
- 原件点击带合成音效，本 demo 不含声音。
- 首帧没有上一帧可比，按 1/60s 推进；所有弹簧停住后停掉 rAF。

## 结构与尺寸
- 外框桌面 80 高、圆角 40、底色 `--slab`，居中；放大镜 30px 固定在左上 25px，线宽 1.8，混 68%、悬停和展开时变 `--on`（`≤ 500px` 窄屏收缩为高 56、圆角 28、放大镜 22px 位于 17px）。
- 输入框从左 72px 开始，宽 = 外框宽 − 96，`400 26px/36px`、`letter-spacing: -0.26px`（窄屏 `left: 52px; 18px/26px`），占位「Find a file」混 60%。

## 动作
- 宽度 80 ↔ 440（窄屏 56 ↔ 316）用一根 k400 / c27.2 弹簧（ζ≈0.68）：展开时先宽出约 6% 再收回，收起时先窄进约 6% 再鼓回来。高度不变；宽度小于高度的瞬间圆角取宽度的一半，不会变尖。
- 输入框等展开过 45% 才用 80ms 淡入，并从左侧 6px 滑到位；收起时 75ms 先淡掉。
- 按下圆钮缩到 0.93（0.22s `cubic-bezier(0.22, 1, 0.36, 1)`），抬手展开并聚焦。

## 交互与无障碍
- 失焦时：空的收起，有内容保持展开。Esc 第一下清空、第二下收起并把焦点还给圆钮。回车提交，结果写 `aria-live`。
- 焦点态：收起态圆钮获 `:focus-visible` 时外框显 `outline: 2px solid var(--focus); outline-offset: 2px`；展开态输入框获 `:focus-visible` 时取消外轮廓，改为内描边 `box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--on) 16%, transparent)`（浅色下呈一圈浅灰细描边，展开并聚焦时可见）。
- 圆钮有 `aria-expanded`；收起时输入框 `tabindex="-1"`。
- 减少动态：直接切换宽度。

## 截图参数
- `?open` 走真实展开逻辑（含自动聚焦输入框以呈现展开态 `1.5px` 内描边，并屏蔽失焦自动收起），同步推进 2000ms 到展开终态；`?open=140` 同步推进到第 140ms。
