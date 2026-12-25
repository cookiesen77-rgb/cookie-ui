# Prompt · 悬停语义微动效图标（Animated icons）

> 技法参考 lucide-animated（https://lucide-animated.com ，MIT）：只借鉴「悬停时图标自身做一段与含义对应的微动效」的设计与时长、弹簧参数；代码自写。图标路径取自 Lucide（ISC License），要在 `<head>` 注释里保留 Lucide 的版权与 ISC 许可声明；send 图标的尾迹曲线自己画。

一面 12 个线性图标的卡片网格。鼠标悬停或键盘聚焦一张卡片，里面的图标就做一段和含义相符的小动作：铃铛摇、齿轮转、心跳、箭头蓄力推、对勾描出来……离开后回到常态。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `JetBrains Mono:wght@400`（带 `preconnect`、`display=swap`）。`-webkit-font-smoothing: antialiased`。
- 主题跟随系统，另支持 `?theme=light|dark`（`<head>` 里同步脚本写 `html[data-theme]`）。
  - 浅色：页面 `#f2f2f2`，卡片 `#fff`，图标 `#262626`，名称 `#9f9fa9`。
  - 深色：页面 `#171717`，卡片 `#0a0a0a`，图标 `#f5f5f5`，名称 `#d4d4d4`。
  - 强调色（焦点环、减少动态下的反馈）两种主题都是 `#ee4822`。
- 动画全部用 Web Animations API（`element.animate`，`fill: 'both'`），不用库。

## 布局
- `body` 网格居中、`padding: 12px`。网格是 `<ul>`，每项里一个 `<button class="card">`；列数：默认 2 列，`≥560px` 4 列，`≥1100px` 6 列；`gap: 3px`（卡片之间只露一条页面底色），最大宽 1320px。
- 卡片：高 230px、左右内边距 16px、圆角 20px（支持 `corner-shape: squircle` 时改 30px + squircle），无边框，竖排居中：图标 40×40，下面 36px 是名称（JetBrains Mono 400 12px/16px）。
- 视口高 `≤520px` 时卡片高 `calc((100dvh − 30px) / 3)`、名称上间距 20px，三行正好铺满一屏。
- 图标：`viewBox="0 0 24 24"`，`fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap/linejoin: round; overflow: visible`；所有子元素 `transform-box: fill-box; transform-origin: center`。
- `:focus-visible` 2px 强调色描边、`outline-offset: -2px`（画在卡片里面）。每个按钮 `aria-label="<名称> icon, play animation"`；页面放一个视觉隐藏的 `h1`。

## 12 个图标与动效
「分段」指关键帧数组，每段 ease-in-out（`cubic-bezier(.42,0,.58,1)`）；「弹簧 k/c」指质量 1 的阻尼弹簧，自己数值积分从 0 到 1 直到静止，按 60fps 取样拼成 CSS `linear(...)` 缓动，持续时间 = 静止时刻。单目标值的动画从元素当前计算值出发，所以中途离开也连续。

| 图标（Lucide 名） | 悬停 / 聚焦 | 离开 |
|---|---|---|
| bell | 整个 svg `rotate` 分段 0 → −10° → 10° → −10° → 0，500ms | 500ms 回 0 |
| settings | svg 转到 180°，弹簧 50/10（明显过冲再回） | 同弹簧回 0 |
| heart | svg `scale` 分段 1 → 1.08 → 1，450ms，重复 3 次 | 450ms 回 1 |
| arrow-right | 箭杆 `M5 12h14` 用 `stroke-dasharray` 分段 14 → 9 → 14（缩短再伸回），箭头 `m12 5 7 7-7 7` 同时 `translate` 0 → −3px → 0，都是 400ms：像蓄力推出 | 300ms 回常态 |
| check | 对勾 `M4 12 9 17 20 6`（`pathLength="1"`、`dasharray 1 1`）`dashoffset` 1 → 0 且 `scale` .5 → 1，400ms；透明度 0 → 1 只用 100ms | 300ms 回全显 |
| search | svg `translate` 分段 (0,0) → (0,−4) → (−3,0) → (0,0)，共 1000ms：抬头、左探、归位 | 300ms 回原位 |
| copy | 前面的方框 `translate(−3px,−3px)`、后面的折角 `translate(3px,3px)`，弹簧 160/17：两张纸合拢 | 同弹簧分开 |
| download | 箭头组（`m7 10 5 5 5-5` + `M12 15V3`）下沉 2px，弹簧 200/10（会弹几下） | 同弹簧回 |
| refresh-cw | svg 转 50°，弹簧 250/25 | 同弹簧回 0 |
| sun | 八道光芒顺时针各自透明度 0 → 1，300ms，第 i 道（从 1 起）延迟 i × 100ms，依次亮起 | 150ms 全亮 |
| send | 纸飞机组 `translate(3px,−3px) scale(.8)`，500ms：飞远；身后一条 1px 细的卷曲尾迹（从左下角外 (−3,27) 打一个小圈连到机尾 (8,20) 附近，`pathLength="1"`），常态隐藏且偏移 (−3px,3px)，悬停时 100ms 延迟后 550ms 画出、淡入、归位 | 飞机 500ms 回；尾迹 300ms 收回、淡出 |
| volume | 常态是静音：喇叭 + 右侧叉号（两条 `pathLength="1"` 线 `M22 9 16 15`、`M16 9 22 15`）。悬停时叉号立刻消失，两道声波 `M16 9a5 5 0 0 1 0 6`、`M19.364 18.364a9 9 0 0 0 0-12.728` 透明度 0 → 1，300ms，分别延迟 100、200ms | 声波 300ms 淡出；叉号两条线在 400、500ms 后依次重新描出（300ms） |

## 交互
- 鼠标：`pointerenter`（`pointerType === 'mouse'`）播放，`pointerleave` 回常态。
- 键盘：`focus` 且元素 `:focus-visible` 时播放，`blur` 时（不在悬停中）回常态。
- 触屏 / 点击：`click` 重新播放一次，1.5 秒后若既不悬停也不聚焦就回常态。
- 每次播放前先取消该元素上正在跑的动画（先读当前计算值再取消）。

## 减少动态
- `prefers-reduced-motion: reduce` 时所有动画时长和延迟置 0（直接到语义终态，比如齿轮直接停在 180°、静音变成有声），悬停 / 聚焦的卡片图标变强调色，作为反馈。

## 截图参数
- `?pose`：每张卡片都播放悬停动画，然后暂停在各自代表性的时刻（毫秒）：bell 125、settings 260、heart 110、arrow-right 200、check 260、search 250、copy 70、download 120、refresh-cw 200、sun 520、send 420、volume 300。预览截图用 640×400 视口、设备像素比 2。
