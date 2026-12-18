# Prompt · 鱼眼色散卡片网格

> 技法来源：Cue Kit「Fisheye Chromatic Card Grid」（MIT）。借鉴的是「无限平铺卡片墙 + 全屏片元着色器在边缘做鱼眼与 RGB 色散」。

做一个单文件 HTML，零外部依赖（不引第三方库、不加载外部图片、不用字体）。不用 Three.js：先在离屏 2D 画布上按正交相机把卡片画好，再用原生 WebGL 把这张画布当纹理，过一遍全屏后处理着色器输出到页面上的 `<canvas>`。

## 页面

- `html, body { margin: 0; height: 100%; overflow: hidden }`，背景 `--bg`：浅色 `#fff`，`prefers-color-scheme: dark` 时 `#0a0a0a`（`color-scheme: light dark`）。离屏画布每帧先用 `--bg` 铺底。
- 舞台 `.stage`：`position: fixed; inset: 0; cursor: grab; touch-action: none`，拖拽中 `cursor: grabbing`；`tabindex="0"`、`role="img"`、`aria-label="Infinite card grid. Drag, or use the arrow keys, to pan."`；`:focus-visible` 时 2px `#3b82f6` 描边、`outline-offset: -4px`。里面一个铺满的 `<canvas>`（`display: block; width: 100%; height: 100%`）。
- 两块画布的像素尺寸都是视口 × `min(devicePixelRatio, 2)`，resize 时同步并更新 `gl.viewport`。

## 世界与卡片

- 正交相机视高 2000 世界单位（视宽按视口比例），世界单位 → 设备像素的比例 `s = 画布高 / 2000`。
- 卡片 600×750、圆角 40；5×5 网格，列距 800、行距 950，以原点为中心（列 `(i-2)×800`，行 `(j-2)×-950`，世界 y 轴向上）。
- 卡面是 6 张预先画好的 600×750 圆角位图，按 `(i×5+j) % 6` 轮流取用。每张：先 `roundRect(0,0,600,750,40)` 裁剪，铺一条从 (0,0) 到 (240,750) 的线性渐变（三个色标 0 / .55 / 1），再叠一层白色径向高光（圆心 `(600×(.25+i×.1), 225)`，半径 420，`rgb(255 255 255/.45)` → 透明）。六组色标：
  `#f6c28b #b4532a #5a2414`、`#9aa6b2 #3c4a57 #12181d`、`#fdf6e3 #9cc3d5 #4f7f96`、`#f59e6b #6d3a7a #2b1636`、`#c7e3c0 #4f8a66 #1d3a2e`、`#f2d0d9 #b5657e #4a1f2c`。
- 绘制：卡片中心在世界 (x, y)，相机在 (camX, camY) 时，左上角画在 `(画布宽/2 + (x - camX - 300)·s, 画布高/2 - (y - camY + 375)·s)`，尺寸 `600s × 750s`。

## 动画

- requestAnimationFrame 每帧：未拖拽时相机漂移 `camX += 1.0, camY += -0.5`（按帧计，不按时间）。
- 无限平铺：半网格宽 `TX = 800×2.5`、半网格高 `TY = 950×2.5`；卡片 x 小于 `camX - TX` 就 `+2TX`、大于 `camX + TX` 就 `-2TX`，y 同理。
- 画完离屏画布后 `texImage2D` 上传（`UNPACK_FLIP_Y_WEBGL = true`，LINEAR 过滤，CLAMP_TO_EDGE），画一个全屏 TRIANGLE_STRIP 四边形。

## 后处理着色器（照抄）

```glsl
precision highp float;
uniform sampler2D tDiffuse; varying vec2 vUv;
void main() {
  vec2 pos = vUv * 2.0 - 1.0;
  float r = max(abs(pos.x), abs(pos.y));
  float edgeStrength = smoothstep(0.75, 1.05, r);
  float k = 0.3 * edgeStrength;
  vec2 warpUv = (pos / (1.0 + k * r * r)) * 0.5 + 0.5;
  vec2 offset = normalize(pos) * edgeStrength * 0.008;
  gl_FragColor = vec4(texture2D(tDiffuse, warpUv + offset).r, texture2D(tDiffuse, warpUv).g, texture2D(tDiffuse, warpUv - offset).b, 1.0);
}
```

顶点着色器：`vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.)`。`getContext('webgl', { antialias: false })`。

## 交互

- 指针拖拽：pointerdown 记起点并 `setPointerCapture`，pointermove 时 `k = (2000 / innerHeight) × 1.5`，`camX -= dx·k`、`camY += dy·k`；pointerup / pointercancel 结束。拖拽期间不漂移。
- 键盘：舞台聚焦时方向键各平移 40 像素当量（←：dx=40，→：dx=-40，↑：dy=40，↓：dy=-40，代入同一公式），`preventDefault`。
- `prefers-reduced-motion: reduce`：漂移量为 0（画面静止，只响应拖拽和键盘）。

## 截图参数

- `?state=still`：只画一帧不循环（拖拽、按键时手动重画）。
- `?cam=x,y`：第一帧（漂移之后）相机正好在 (x, y)。
