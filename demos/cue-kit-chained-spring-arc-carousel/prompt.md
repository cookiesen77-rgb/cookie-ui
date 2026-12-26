# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `chained-spring-arc-carousel` 的两阶段链式弹簧扇形轮播（入场滑升 + 独立懒弹簧展开 + 稳态领头卡带动邻卡的弦波传递物理循环）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 和同目录下自己生成的卡面照片外无其他外链资源），实现一个 10 卡物理驱动的链式弹簧扇形轮播（Chained Spring Arc Carousel）：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;900&display=swap`。

## 视觉与尺寸 Token
- 页面锁定 `100vw × 100vh; overflow: hidden`，白底 `#ffffff`。
- 底部巨型灰弧 `.ac-arch`：`1600px × 800px`，置于 `bottom: -600px`，`border-radius: 50% 50% 0 0`，底色 `#d4d4d4`（露出底部 200px 弧缘作为卡片依托）。
- 旋转枢轴 `.ac-pivot`：`0×0` 锚点位于 `bottom: -600px`，入场从 `translateY(100vh); opacity: 0` 以 `1.2s cubic-bezier(0.16, 1, 0.3, 1)` 滑升至 `translateY(0); opacity: 1`。
- 顶部居中状态标签 `.ac-global-label`（`top: 12%`）：编号 `56px / 300 / -2px / tabular-nums`（`#111`）+ 分类名 `13px / 600 / uppercase / letter-spacing: 5px`（`#777`）。入场展开期间透明，全部卡片落位后以 `0.8s ease` 淡入。
- 10 张卡片（`220px × 340px`、`r6`，默认索引 `4` 即 `05 HARVEST` 居中）：每卡以 `rotate(angle) translateY(-800px)` 沿 800px 半径排成扇面，`z-index = 10 - |i - 当前居中索引|`，居中卡变化时立即重排（否则切换后邻卡会压住当前卡一角）。
- 卡面放 10 张原创照片，一个系列：1960 年代 Kodak Ektachrome 中画幅超现实纪实摄影，细腻胶片颗粒、浓郁复古色域（石板蓝、驼色赭石、鼠尾草绿、松石蓝与暮光靛）、平视冷静构图；每张是寻常生活空间里悄然发生的一件不可能事件（站台牵着乌云、被清澈海水与锦鲤漫过的书房、旅行车后备箱里的满月、排成人字形迁徙的绒布扶手椅、在苹果树上采摘发光灯泡的果农、打开冰箱露出雪山、从湖心直插云朵的木梯、洗衣机圆窗里的旋转星云、长出瓷茶杯的温室郁金香、白天映出银河的泳池）。不要商业图库味。
  - 分类名与图对应，单个英文大写词：`DRIFT, FLOOD, ORBIT, FLOCK, HARVEST, GLACIER, STAIR, PRISM, GARDEN, TIDE`。
  - 卡面结构：`<img>` `object-fit: cover` 铺满并写 `alt`，卡底色取图的中间调占位；上层内联 SVG 画顶部 0→22% 与底部 72%→100% 的黑色压暗（`0.34` / `0.5`），左上 `11px / 600` 白色编号、左下 `10px / 600 / letter-spacing 3px` 白色分类名。
- 悬停或聚焦卡片时，内层以 `0.4s ease` 抬升 `translateY(-40px)` 并加深投影 `0 20px 50px rgba(0,0,0,0.25)`。

## 两阶段物理引擎（单 RAF 循环）
- 常量：`GAP_ANGLE = 16`（相邻卡夹角 16°）、`STIFFNESS = 0.2`、`DAMPING = 0.4`、初始 `activeIndex = 4`。
- **Phase A 入场扇展**：10 张卡初始堆叠在 `angle = 0°`；延迟 `1000ms` 开启扇展，每卡独立以极柔和弹簧 `force = (target - angle) * 0.01`、`velocity *= 0.88` 向 `(i - activeIndex) * 16°` 展开；当所有卡误差 < 0.5° 且速度 < 0.5 时切换至 Phase B 并淡入顶部标签。
- **Phase B 稳态链式弹簧**：
  - 领头卡（索引 9）追踪绝对目标 `(9 - activeIndex) * 16°`（`STIFFNESS = 0.2`, `DAMPING = 0.4`）。
  - 其余卡（`i = 8 → 0`）不追踪绝对目标，而是追踪 `cards[i + 1].angle - 16°`，使每次滚动像拨动琴弦一样从外向内逐卡传递波纹张力。
  - 每帧找出 `|angle|` 最小的卡，实时更新顶部编号与分类名。

## 交互、响应式与无障碍
- 滚轮（`|deltaY| >= 15`，400ms 节流，`deltaY > 0` 减索引、`deltaY < 0` 加索引，钳制 `[0, 9]`）、点击任意卡片、键盘 `←`/`→`、触屏左右滑动均可切卡。
- `<= 900px`：卡片缩至 `160×240`、半径 `600px`、灰弧 `1200×600`（`bottom: -450px`）；矮视口（`max-height: 460px`）等比收紧半径至 `360px` 与卡尺寸 `112×170`，保证 `640×400` 画幅完整呈现顶部标签与扇形卡片。
- `prefers-reduced-motion: reduce` 或 URL 带 `?settled` 跳过入场直接渲染落位扇面。
