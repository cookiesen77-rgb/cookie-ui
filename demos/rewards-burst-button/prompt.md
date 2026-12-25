# Prompt · 奖励撒花按钮（Rewards burst button）

> 技法参考 react-rewards（https://thedevelobear.github.io/react-rewards/ ，MIT）：只借鉴「从按钮中心喷出一批带阻力和重力的粒子」的物理模型与默认参数；按钮图标、表情和气球画法自制，代码自写。

一块点阵舞台正中一颗珊瑚色胶囊按钮「Reward me」。点它，从按钮中心向上喷出一批粒子：彩纸、表情或气球三选一，飞出舞台、落下或飘走，几秒后淡出，画布随之移除。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Geist:wght@500;600` 与 `Geist+Mono:wght@400`（带 `preconnect`、`display=swap`）。`-webkit-font-smoothing: antialiased`。界面文案用英文。
- 主题：跟随系统，另支持 `?theme=light|dark`（`<head>` 里同步脚本写 `html[data-theme]`，避免闪色）。
  - 浅色：页面 `#fff`，舞台 `#fafafa`，描边 `#e4e4e7`，点阵 `#dcdce0`，次要文字 `#52525b`，在线点 `#047857`，分段底 `#f4f4f5`、选中块 `#fff`，焦点环 `#7c3aed`。
  - 深色：页面 `#0a0a0b`，舞台 `#0f0f11`，描边 `#1e1e22`，点阵 `#202025`，次要文字 `#a1a1aa`，在线点 `#6ee7b7`，分段底 `#151517`、选中块 `#26262b`，焦点环 `#a78bfa`。
  - 按钮两种主题相同：底 `#ff6b57`，悬停 `#ff7f6e`，字 `#0a0a0b`。
- 缓出曲线 `cubic-bezier(.23, 1, .32, 1)`。

## 布局
- `body` 网格居中、`padding: 24px`。舞台 `width: min(800px, 100%)`，`height: clamp(320px, calc(100dvh - 48px), 420px)`，1px 描边、圆角 20px、`overflow: hidden`，背景 `radial-gradient(点阵色 1px, transparent 1px)`、`background-size: 20px 20px`。
- 舞台顶栏绝对定位 `top 14px; left 18px; right 14px`，两端对齐、可换行、`gap 8px`：
  - 左：`Live preview · confetti`（最后一词随当前粒子种类变），Geist Mono 400 12px/18px，次要文字色；前面一颗 7px 圆点（在线点色），间距 8px。
  - 右：三段式单选「Confetti / Emoji / Balloons」，用原生 `radio` + `label` 做（方向键可切换），容器圆角全圆、内边距 2px、段间距 2px；每段高 24px、左右 10px、Geist 500 12px/24px，未选中是次要文字色，选中段是选中块底色 + 主文字色 + 细阴影（浅色 `0 0 0 1px rgb(0 0 0/.06), 0 1px 2px rgb(0 0 0/.08)`，深色 `inset 0 0 0 1px rgb(255 255 255/.06)`）。
- 按钮：高 52px、左右内边距 26px、全圆角、无边框，Geist 600 16px/24px；阴影 `0 12px 40px -12px #ff6b57`（同色光晕）。左侧 16px 图标（24 网格、线宽 2.2、圆头）与文字间距 8px；图标随种类换：彩纸是派对礼花筒，表情是笑脸，气球是带绳的气球（都自己画）。

## 按钮反馈
- `:active` 缩到 `scale(.97)`，`transform .12s` 缓出曲线；键盘 Enter / Space 触发（`click` 的 `detail === 0`）时用 JS 加一个属性同样缩 120ms。
- `:focus-visible` 2px 焦点环、外偏 3px。

## 粒子（Canvas 2D 自写）
- 画布 `position: fixed; inset: 0; pointer-events: none; z-index: 2147483647`，按设备像素比设尺寸；第一次发射时插入 `body`，粒子全部死掉后停 rAF 并移除画布。多次点击叠加在同一批粒子数组里。
- 发射点 = 按钮 `getBoundingClientRect()` 的中心。每颗粒子：方向 `90° ± spread/2` 均匀随机（90° 朝上），初速 `velocity × U(0.5, 1.5)`，寿命 `lifetime × U(0.85, 1)`，寿命最后 20% 线性淡出。
- 速度积分用带线性阻力的解析式：`v ← a/drag + (v − a/drag)·e^(−drag·dt)`（竖直方向 a = 重力；水平方向 a = 0，即 `vx ← vx·e^(−drag·dt)`），位置 `+= v·dt`。`dt` 封顶 1/30 秒。
- 三种默认参数：

| 种类 | 数量 | 尺寸 | spread | velocity | drag | gravity | lifetime |
|---|---|---|---|---|---|---|---|
| 彩纸 confetti | 100 | 宽 10px，高 = 宽 × 0.625 | 60° | 1500 px/s | 3 /s | 900 px/s² | 3000ms |
| 表情 emoji | 20 | 字号 25px × U(0.9, 1.1) | 45° | 1500 | 3 | 900 | 3000 |
| 气球 balloon | 16 | 宽 30px，连绳高 ≈ 3.1 × 宽 | 90° | 300 | 2 | −300（浮力） | 5000 |

- 彩纸：颜色从 `#A45BF1 #25C6F6 #72F753 #F76C88 #F5F770` 随机；初始旋转随机；每片重力 `900 × U(0.8, 1.2)`，所以落速不同、下落时自然散开。摆动角速度 `U(4, 8) × 随机正负`：用 `settled = clamp(vy / (重力/drag), 0, 1)²` 表示「下落定型程度」——上升段只按 `摆速 × 0.5` 自转，过了顶点逐渐改成左右摆：水平摆速 `末速 × (0.15 − 0.09 × t) × cos(相位)`（t = (|摆速| − 4)/4，慢的像落叶飘、快的翻跟头并向一侧滑 `末速 × 0.3 × t`），竖直再叠 `−末速 × 0.1 × sin(2 × 相位)` 让摆到两端时略托起；以上附加量都乘 `settled`，相位每秒推进 `|摆速|`，定型后自转换成 `±3 × t` rad/s 的翻滚。翻面用 `scaleY = cos(1.4 × 相位)` 压扁矩形。
- 表情：`🎉 ✨ 🥳` 按序轮流取；初始倾斜 ±15°，自转 `U(0.5, 2)` rad/s 随机正负；出生 150ms 内按 easeOutCubic 从 0 放大到自身倍率。
- 气球：颜色同彩纸色板；每只 `scale U(0.9, 1.1)`、浮力 `−300 × U(0.8, 1.2)`；左右摆相位速度 `U(1, 2)` rad/s，水平附加速度 `30 × 摆速 × cos(相位)`，球身随摆倾斜 `0.2 × cos(相位)` rad，绳子拖在后面。每种颜色预绘一张离屏精灵：上宽下尖的水滴形球身（高 ≈ 1.2 × 宽）、底部小三角结、左上一块 45% 白的椭圆高光、下面一根 1px 灰色波浪绳。

## 减少动态
- `prefers-reduced-motion: reduce` 时不发粒子（原作同样跳过），按钮不缩放；改为舞台底部居中一行 `Reward sent · <种类>`（Geist Mono 12px，次要文字色，`aria-live="polite"`），1.6 秒后隐藏。

## 截图参数
- `?effect=emoji` 预选种类。
- `?burst=confetti&t=90`：用固定种子的随机数发射一批，按 1/120 秒步长推进到 t 毫秒，在下一帧 rAF 里画一次后定格（不启动循环）。预览截图用这个参数，640×400 视口、设备像素比 2。
