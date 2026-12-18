# Prompt

> 技法借鉴：Cue Kit · Dot-Matrix Cascade Typography（点阵级联动态字效）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800（输出 640×400）下以 `?frame=18` 截 `oneshot.png` 与 `preview.png` 对比。

构建一个**零依赖单文件 HTML**（原生 HTML / CSS / Vanilla JS + Canvas 2D）的数学点阵级联字效画布：离屏 Canvas 将输入文字按 10 条扫描行采样成水平圆头短线段数组，主 Canvas 以精确 10 FPS 将线段按三区空间延迟律与 25 帧波形曲线向中轴收缩与舒展（宽度 `< 0.5px` 时绘制圆点），并叠加双波余弦色相漂移与悬停加速交互。

## 1. 页面结构、色彩与控制面板

- 字体栈：`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`（系统字体，无需外部字体）；离屏 Canvas 采样文字用 `900 170px sans-serif`。
- 浅色默认（暗色在 `@media (prefers-color-scheme: dark)` 同步切换背景 `#111215` 与浮窗半透深底）：页面背景 `#ffffff`，全屏 `canvas`（`width: 100vw; height: 100vh; display: block; object-fit: contain`），`overflow: hidden`。
- 左上悬浮控制面板 `#dashboard`：`position: absolute; top: 20px; left: 20px; z-index: 10; background: rgba(255,255,255,0.9); border: 1px solid #ddd; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 16px; display: flex; flex-direction: column; gap: 12px; min-width: 220px`。
- 面板内 3 行 `.dash-row`（`13px / 600 / line-height: normal / #333 / gap: 16px`），控件带 `:focus-visible`：
  - `Text`：`<input type="text" id="textIn" value="WAVE" maxlength="8">`（宽 `120px`、`padding: 6px 8px`、`border: 1px solid #ccc`、`border-radius: 4px`、`font-weight: 700`）
  - `Color`：`<input type="color" id="colorIn" value="#f2c94c">`（`48×28px`、`border: 1px solid #ccc`、`border-radius: 4px`、`padding: 0`）
  - `Scale`：`<input type="range" id="scaleIn" min="0.2" max="2.0" step="0.05" value="0.75">`（宽 `120px`、`accent-color: #333`）

## 2. 精确参考坐标系与离屏扫描算法

- 常量严格如下：
  - `REF_W = 600`, `REF_H = 337`, `AXIS = 281.5`, `ROW_START = 76.5`, `ROW_PITCH = 20.5`, `NUM_ROWS = 10`, `STROKE_HEIGHT = 18`, `FPS_LIMIT = 10`
  - 延迟律：`DOWN_AT = 4.85`, `DOWN_RATE = 0.58`, `UP_AT = 4.56`, `UP_RATE = 0.42`, `PINCH_DOWN = [4.98, 0.68]`, `PINCH_UP = [4.73, 0.4]`
  - 25 帧波形数组：
    `WAVE = [0.001, 0.003, 0.009, 0.028, 0.07, 0.148, 0.334, 0.674, 0.872, 0.95, 0.985, 0.998, 0.998, 0.985, 0.95, 0.873, 0.676, 0.33, 0.129, 0.052, 0.016, 0.003, 0.001, 0.0, 0.001]`
- 离屏扫描 `generateWordSegments(text)`：在 `600×337` 离屏画布铺纯黑底，以 `900 170px sans-serif` 居中绘制纯白文字（`y = REF_H / 2 + 15`），预量每个字符的水平边界；逐行在 `y = Math.round(ROW_START + r * ROW_PITCH)`（共 10 行）读取像素，连续红通道 `> 128` 聚合成 `[x0, x1]` 线段。根据线段中点落入首字（`zone = 0`）、末字（`zone = 2`）或中间字符（`zone = 1`），用 `getDelay(row, zone)` 计算延迟：
  - `zone === 0` → `DOWN_AT + row * DOWN_RATE`
  - `zone === 2` → `UP_AT + row * UP_RATE`
  - `zone === 1` → 偶数行 `PINCH_DOWN[0] + row * PINCH_DOWN[1]`，奇数行 `PINCH_UP[0] + row * PINCH_UP[1]`。

## 3. 10 FPS 主循环、色相漂移与交互

- 画布支持 DPR（`W = innerWidth * dpr, H = innerHeight * dpr`，有效缩放 `effScale = scale * dpr`），居中偏移 `offsetX = (W - REF_W * effScale) / 2`、`offsetY = (H - REF_H * effScale) / 2`，`lineCap = 'round'`、`lineWidth = STROKE_HEIGHT * effScale`。
- 帧锁 10 FPS（`accumulator >= 0.1s` 时推进 `globalFrame` 并重绘）。每条线段按 `t = ((Math.floor(globalFrame - delay * 3) % 80) + 80) % 80` 查 `WAVE[t]`（越界取 0），`mult = 1 - val`，端点向中轴收缩：`mX0 = AXIS + (x0 - AXIS) * mult`、`mX1 = AXIS + (x1 - AXIS) * mult`。当 `(mX1 - mX0) * effScale < 0.5` 时绘制半径 `(STROKE_HEIGHT / 2) * effScale` 的实心圆点，否则绘制圆头线段。
- 色彩由基准 hex 转 HSL 后叠加双波余弦色相漂移：`hueShift = Math.cos(hueClock * 2 + mX0 * 0.02) * 12 + Math.cos(hueClock * 3 + row * 0.3) * 12`。指针悬停画布时，`hoverState` 在 `0.5s` 内线性过渡至 `1`，令色相漂移速度乘 `1.6`、饱和度提升 `0.07`。
- 使用 `ResizeObserver` 自适应窗口、`IntersectionObserver(0.2)` 与 `visibilitychange` 在不可见时暂停循环。
- `prefers-reduced-motion: reduce`：停用循环动画，以基准色渲染完整清晰的点阵静帧。
- 支持 URL 参数 `?frame=18`（及可选 `?text=`、`?scale=`）：锁定在指定帧数并静态绘制，便于确定性截图对比。
