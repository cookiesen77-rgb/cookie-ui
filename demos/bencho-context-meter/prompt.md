# Prompt · 上下文用量条（Context meter）

> 技法参考 Bencho Block「Context meter」（https://bencho.dev/blocks/context-meter）：只借鉴「一根分段条表示 token 窗口 + 悬停聚光 + 压缩时错峰挤压 + 按位滚动读数 + 合成音效」的结构与实测数值；分类名、数据、按钮文案自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一张上下文用量卡片：标题、读数、分段条、图例胶囊，右上角一个 Condense / Undo 按钮。Google Fonts 加载 `Inter:wght@400;500`。

## 颜色
- 卡片里的中性色全部是「墨色 `--on`」按比例混进「表面 `--slab`」：`color-mix(in srgb, var(--on) N%, var(--slab))`。浅色 `--on: #17181a; --slab: #fff`，深色 `--on: #fff; --slab: #1c1d20`。舞台浅色 `#f3f3f4`、深色 `#111113`。
- 原件深色表面是 `#0e0f11`，比本库深色舞台 `#111113` 还暗、卡片和背景分不开，所以深色表面改用 `#1c1d20`，比例照搬。
- 分类色（深浅相同）：`#3d7bff`、`#d77bf2`、`#ff7a1a`、`#ffbe1a`、`#34c759`。
- 焦点环：浅色 `#2231dd`、深色 `#8f98ff`。

## 结构与尺寸
- 卡片：`width: 309px; padding: 16px; border-radius: 20px`，底色 `--slab`、字色 `--on`，`400 16px/1.5 Inter`，`user-select: none`。高 248.5px。
- 头部：flex、两端对齐、竖向居中。标题「Tokens」`500 16px/20px`、`letter-spacing: -0.16px`。
- 按钮：`height: 28px; padding: 0 12px`、全圆角、无边框，`500 13px/1.5`，底色混 10%、字色 `--on`；`transition: scale 0.24s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.22s, color 0.22s`；悬停（仅 `hover: hover`）`scale: 0.98`，按下 `0.96`。压缩后变「Undo」并进入安静态：底色混 5%、字色混 64%。深色主题：常态反白（底 `--on`、字 `--slab`），安静态底色混 8%、字色 `--on`。焦点 `outline: 2px solid; outline-offset: 2px`。
- 读数行：flex、`align-items: baseline; gap: 6px; margin: 12px 0 16px`。数字 `500 30px` Inter（比例数字，不开 tabular），`line-height: 1`；后面跟 `13px` 的说明文字，色混 52%，平时写「of 200K」，聚焦某类时写该类名字。
- 数字拆成：若干整数位滚轮 + 「.」+ 一位小数滚轮 + 「K」。滚轮 `display: inline-block; position: relative; height: 1.15em; overflow: hidden`，里面的数字 `display: block; line-height: 1.15em`；「.」「K」也是 `line-height: 1.15em`。读数区高 34.5px。
- 分段条：flex、`gap: 3px; height: 40px`。每段 `flex: <用量> 1 0px; min-width: 3px; border-radius: 2px`，第一段 `6px 2px 2px 6px`；最后一段是剩余空间（`200 − 已用`），底色混 8%，圆角 `2px 6px 6px 2px`。`transition: flex-grow 0.82s cubic-bezier(0.65, 0, 0.2, 1), opacity 0.22s`。
- 图例：flex 换行、`gap: 6px; margin-top: 16px`。胶囊是按钮：`height: 32px; padding: 0 12px; gap: 8px`、全圆角，`400 13px/1.5`，底色混 6%，`cursor: default`；前面 8×8、圆角 2px 的色块。`transition: background-color 0.16s, scale 0.26s cubic-bezier(0.34, 1.56, 0.64, 1)`。焦点 `outline: 2px solid; outline-offset: 1px`。

## 数据
- Thread 92.4、Docs 51.7、Tools 14.6、Prompt 5.1、Notes 3.2（单位 K，共 167.0K / 200K）。
- Condense 把 Thread 压到 `round(92.4 × 0.28, 1) = 25.9`，合计 100.5K；Undo 还原。

## 悬停聚光
- 指针进入或键盘聚焦某个胶囊：该胶囊底色混 12%、`scale: 0.975`；分段条里其余各段（含剩余段）`opacity: 0.22`；读数换成该类用量，说明文字换成类名。离开或失焦全部还原。没有延迟。

## 压缩
- 点按钮：切换 Condense / Undo、按钮安静态，各段宽度按新用量走 0.82s 过渡。
- 同时给分段条换一个 `data-wave`（a / b 交替，好让动画重播），除剩余段外每段播一次 `0.76s cubic-bezier(0.33, 0, 0.2, 1)`、`fill: both` 的挤压：关键帧 `0%, 100% { scale: 1 }`、`38% { scale: 1 var(--give) }`、`72% { scale: 1 1.03 }`（保持默认 `transform-origin: center`，上下对称向中间压扁，不要底对齐）。第 i 段延迟 `i × 55ms`；被压的 Thread 段 `--give: 0.78`，其余 `0.93`。缓动对每一段关键帧分别生效，所以 Thread 段约 289ms 时压到最扁（高度约 `31.2px`，在 40px 槽内上下各缩进 ~4.4px）、约 550ms 时回弹到 1.03。

## 读数滚动
- 整数位**从右往左对齐**（个位对个位）。位数变少时多出来的高位滚轮直接移除；变多时新高位直接出现，都不做动画。
- 某一位的数字变了：旧数字改成 `position: absolute; left: 0; top: 0` 原地留下，`155ms` 内 `opacity 1 → 0`、`blur 0 → 2px` 后移除；新数字放进同一个滚轮（滚轮宽度立刻变成新数字的宽度），播两段动画：
  - 位移 `500ms`：数值变小时从 `translateY(−5.4px)`（上方）落下，变大时从 `+5.4px`（下方）升起，曲线是带约 6.6% 过冲的回弹：`linear(0, 0.193 5%, 0.364 10%, 0.519 15%, 0.651 20%, 0.766 25%, 0.852 30%, 0.929 35%, 0.979 40%, 1.019 45%, 1.045 50%, 1.06 55%, 1.066 60%, 1.064 65%, 1.057 70%, 1.046 75%, 1.034 80%, 1.021 85%, 1.011 90%, 1.003 95%, 1)`。
  - 显现 `210ms`：`opacity 0 → 1`、`blur 2px → 0`。
  - 淡入淡出曲线都是 `cubic-bezier(0.03, 0.21, 0.64, 1)`。
  - 新数字按它在新字符串里的位置（从左数，「.」也占一格）延迟 `位置 × 70ms`，`fill: backwards`；旧数字不延迟，全部立刻开始淡出。
- 读数另放一个视觉隐藏的 `aria-live="polite"` 文本，写「100.5K of 200K」或「Docs 51.7K」；滚轮本身 `aria-hidden`。

## 音效（Web Audio 现场合成，只响应真实点击 `event.isTrusted`）
- 每次点击用同一个 `AudioContext`（首次点击时创建并 `resume()`），2 秒白噪声缓冲（均匀分布 −1…1）循环播放。增益包络都从 `0.0001` 起。
- 压缩（t = 当前时刻）：
  - 噪声 → 低通（`Q = −3`，截止 2200 → 指数降到 380，用 0.28s）→ 增益 0.0001 线性升到 0.02（0.03s）再指数降回（到 0.28s）；0.30s 停。
  - 正弦 440 → 指数降到 220（0.27s），低通 1100，增益指数升到 0.034（0.024s）再降回（到 0.27s）；0.29s 停。
  - t + 0.28：三角波 196 → 150（0.018s 内），低通 900，增益 0.06（0.002s）→ 衰减到 0.11s；0.13s 停。
  - t + 0.30：正弦 988，低通 2800，增益 0.018（0.005s）→ 衰减到 0.38s；0.40s 停。
- 撤销：噪声低通 420 → 1800（0.26s）、增益线性到 0.016（0.04s）再降回；正弦 220 → 392（0.25s）、低通 1100、增益 0.03（0.03s）；t + 0.27 三角波 262、低通 1100、增益 0.04（0.003s）→ 衰减到 0.09s。

## 降级
- `prefers-reduced-motion: reduce`：按钮和胶囊不做过渡，分段宽度过渡 1ms，不播挤压，读数直接换字。音效照常。

## 截图参数
- `?condense=ms`：在初始未压缩态渲染后，**先强制提交一次布局**（如读取 `bar.getBoundingClientRect()`，确保 `flex-grow` 已建立初值，否则改完 `--grow` 会跳过 CSS transition 直接跳到终态宽度），再触发程序点击 `act.click()`（不出声），随后**强制冲刷一次样式**（如读取 `getComputedStyle(bar.firstChild).animationName`）让 `flex-grow` 过渡、`@keyframes` 挤压动画和读数 WAAPI 动画全部实例建起，最后遍历 `document.getAnimations()` 统一 `a.pause(); a.currentTime = ms`（缺省 `300`）。校验点：在 `?condense=300` 时，`0.82s cubic-bezier(0.65, 0, 0.2, 1)` 的 `flex-grow` 过渡仅走了约 30%，Thread 蓝段仍宽于 Docs 紫段（比例约 72 vs 51.7，剩余灰段约 53，远未缩到终态的 25.9）；同时 Thread 处于 38% 挤压谷底附近（居中缩至约 `31.4px` 高，而非偏低或贴底）。
- `?focus=key`：用同一个函数聚焦某一类（缺省 `docs`）。
