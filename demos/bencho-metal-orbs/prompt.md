# 暮色荒漠液态金属双球（Metal That Pools）

全屏 100vw × 100vh 暮色荒漠实景上方的双液态金属/晶体液膜演示（技法参考 Bencho Finds · *Metal that pools*，原设计 Minsang Choi，`https://bencho.dev/finds/minsang-metal-orbs`，代码 100% 原创自写，MIT）：一颗冷冽钴青与一颗熔融琥珀金液态金属球悬浮于暮色荒漠山脊与沙丘摄影底图（`assets/desert-dusk.webp`）之前；全屏透明 WebGL2（GLSL 300 es，附 Canvas 2D 兜底）光线步进着色器实时渲染平滑最小值（`smin`）晶体液膜、色散折射与三维体积青金等离子反应核心，无任何外框、标题栏、斜体衬线副标题或 `<kbd>` 键帽提示条。

---

## 1. 构图与素材

- **全屏电影感画幅**：`100vw × 100vh`（`100dvh`）铺满视口，零外围卡片边框、零 macOS 红绿灯、零文字说明栏。
- **真实暮色荒漠底图**：`<img src="assets/desert-dusk.webp" alt="Twilight desert dunes and volcanic mountain ridge under a calm dusk sky">` 以 `object-fit: cover; object-position: center 52%` 铺满底层，同时上传至 WebGL2 `TEXTURE_2D`（同源 HTTP 下直接采样实景像素做色散折射，`file://` 受限时自动无缝降级为同色域暮色山脊与沙丘程序化环境折射，零报错）。
- **字体与命名**：
  - Google Fonts 静态字重：`Inter:wght@400;500;600`、`JetBrains+Mono:wght@400;500`（无衬线与等宽，零可变轴）。
  - 所有 CSS 类名前缀 `.mor-`，所有变量前缀 `--mor-`，包含 `[hidden] { display: none !important; }` 与 `/* tnum-checked: ... */`。
  - 支持三层主题切换（`:root`、`@media (prefers-color-scheme: dark)` 与 `<head>` 同步脚本读取 `?theme=light|dark` 及监听 `matchMedia change`）。

---

## 2. WebGL2 晶体液膜与体积反应核心

- **三维光线步进平滑最小值（`sminCubic`）**：
  - 单球半径 `R = 0.215`（相机 `z = 4.2`，焦距 `2.15`），融聚后晶体泡直径约占视口高度 25%–27%，悬停于暗色火山山脊与暮色地平线交界处。
  - 包围球提前剔除使外部像素零开销输出完全透明 `vec4(0.0)`，保留底图实拍锐度。
- **三层光学材质**：
  1. **色散折射晶体层**：对底图按折射率 `1.34` 做轻微 RGB 色散弯曲并适度压暗烟熏透明感，形成清晰外圈透明玻璃光环。
  2. **三维体积青金丝状反应核心**：沿折射光线在液球内部进行 14 步体积步进，用三维域扭曲陀螺面（`gyroid`）生成无噪点丝滑发光环带——冷侧深钴蓝 → 亮冰青，暖侧深熔铜 → 亮琥珀金；融聚态向中央收束并勾出中心暗眼与上下极向微羽，分离态向各自球壁舒展。
  3. **珠光菲涅尔液膜轮廓**：高次菲涅尔边缘高光（`pow(1 - N·V, 6.2)`）配底部青金焦散反光与顶部暮空微点高光。

---

## 3. 物理弹簧、直接拖拽与极简底边微控

- 固定步长 `dt = 1/180` 弹簧（`k = 160, d = 20`），默认静止态（`Joint`）收敛后严格 **`0` 空转 `rAF`**；仅在模式切换、画布拖拽、滑条调节或 `Rotating` 运转时唤醒；`prefers-reduced-motion: reduce` 或 `?still` / `?static=1` 下静帧零空转。
- **三种形态**：
  - `Joint`（默认）：`0.65R APART · REACTION 97% · THRESHOLD 1.30`，双球在单个紧致晶体泡内融聚反应。
  - `Separated`：`3.45R APART`，弹簧拉开并拉出纤细折射液颈后利落断开为两颗独立液球；**指针直接拖拽**可将两球拉近，观察液面彼此伸出触须并重新融聚。
  - `Rotating`：平滑轨道绕转与周期性张力呼吸，形成倾斜拉丝液桥。
- **底边浮层微控**：
  - 左下：`10.5px` JetBrains Mono 实时遥测读数（`0.65R APART · REACTION 97% · THRESHOLD 1.30`，`opacity: 0.62`，`tabular-nums`）。
  - 底中：三枚 `11.5px` Inter 半透明磨砂玻璃微钮（`Joint`、`Separated`、`Rotating`），默认底 `rgba(255,255,255,0.08)`，激活 `rgba(255,255,255,0.20)`。
  - 右下：`Tune` 磨砂微钮（默认关闭），点击或按 `T` 弹出极简浮层，内置 `Separation` 与 `Threshold` 两根极细滑条。
  - 键盘支持：`1`–`3` 切模式、`←`/`→` 微调间距、`T` 开关 `Tune`、`Escape` 关闭浮层，全控件具 `:focus-visible` 焦点环。
