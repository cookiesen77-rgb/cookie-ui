# Prompt · 纯 CSS 加载指示器（SpinKit）

> 技法参考 SpinKit（https://tobiasahlin.com/spinkit/ ，MIT）：核心技法是「几个简单图形共用一段关键帧、用负延迟错位出加载节奏，所有尺寸按单一变量 `--s` 等比换算并统一用 `currentColor` 上色」；时长、延迟和缓动按原站实测，代码自写。

居中一张大舞台卡放大展示单个纯 CSS 加载指示器，底栏收纳当前名称、S/M/L 尺寸、三色墨点与暂停键，卡片下方是一条 12 样式紧凑切换条。

## 公共约定
- 单文件 HTML，除 Google Fonts `Inter:wght@400;500`（`display=swap`）外零依赖；`-webkit-font-smoothing: antialiased`。
- 颜色：浅色 `--bg #f4f4f5 / --card #ffffff / --fg #18181b / --muted #5f5f66 / --line rgb(0 0 0 / .08) / --seg rgb(0 0 0 / .05) / --focus #2b4bff`，深色 `#0f0f11 / #1b1b1f / #f4f4f5 / #a1a1aa / rgb(255 255 255 / .08) / rgb(255 255 255 / .06) / #8ea0ff`。两种强调墨色：蓝 `#2b4bff`（深 `#8ea0ff`）、橙 `#d35400`（深 `#ff8a3d`）。跟随系统主题，`?theme=light|dark` 可强制。

## 布局（单主角 + 边角小切换器）
- `body` 网格居中、`padding: 18px 16px`。外容器 `.showcase` 宽 `min(496px, 100%)`，纵向 flex、`gap: 10px`。
- **主舞台卡 `.hero`**：圆角 `20px`、`--card` 底、`0 0 0 1px var(--line)` 描边与轻投影、`min-height: 272px`（`≤480px` 为 `244px`），居中渲染当前单个加载指示器（`role="status"`）；底栏 `.hero-bar` 上分隔线 `1px solid var(--line)`，左显名称，右排三组紧凑控件（S/M/L、三色墨点、暂停）。
- **底部 12 样式切换条 `.switcher`**（`role="radiogroup"`）：`--seg` 底槽、内边距 `4px`、圆角 `14px`，6 列 2 行（`≤480px` 为 4 列 3 行）、每项高 `28px`、`11.5px/500`，方向键支持跨行切换。

## 尺寸
- 单个指示器为 `--s × --s`，L = `112px`（窄屏 `96px`）、M = `80px`、S = `48px`，默认 L。所有内部尺寸、`perspective` 和位移均用 `calc(var(--s) * k)` 换算，切尺寸时形状不变。
- 子元素统一用 `<i>` 加 `--i` / `--d` / `--q` 序号，旋转角和延迟用 `calc()` 计算。

## 12 个指示器
1. **Plane**：实心方块，1.2s `ease-in-out`，`perspective(--s × 2)` 沿 X、Y 交替翻面。
2. **Chase**：容器 2.5s `linear` 整圈旋转；6 层 `2s ease-in-out both` 错位 `var(--i) * .1s - 1.1s`，圆点缩至 `.4`。
3. **Bounce**：双圆透明度 `.6`，2s `ease-in-out` 缩放 `0 → 1 → 0`，第二个延迟 `-1s`。
4. **Wave**：5 根竖条（宽 11.67%、间距 5%），1.2s `ease-in-out` `scaleY(.4 → 1 → .4)`，延迟 `--i * .1s - 1.2s`。
5. **Wander**：双 26.67% 方块 1.8s 沿四角旋转游走，第二个延迟 `-.9s`。
6. **Pulse**：圆 1s 从 `scale(0)` 扩至 `scale(1)` 并淡出。
7. **Orbit**：容器 2s `linear` 旋转，上下两圆 60% 交替缩放，延迟 `-1s`。
8. **Dots**：宽 `--s × 4/3`，三圆 1.4s 依次弹出，延迟 `-.32s / -.16s / 0`。
9. **Circle**：12 层每隔 30°，顶部圆点 1.2s 缩放错位 `--i * .1s - 1.2s`。
10. **Grid**（默认）：3×3 方块（`gap: 2px`），1.3s `scale3d` 按左下到右上对角线延迟 `0 / .1 / .2 / .3 / .4s`。
11. **Fade**：12 层圆点 1.2s 透明度错位闪烁。
12. **Fold**：旋转 45° 的 2×2 四格，2.4s `linear` 依次 3D 翻折入出。

## 降级与截图
- `prefers-reduced-motion: reduce`：停掉旋转、位移和缩放，整体改 2.4s 透明度呼吸（50% 时 `.35`）；静止圆点缩至 `.8` 保持辨识。
- `?loader=<id>`、`?size=s|m|l`、`?ink=fg|accent|warm`、`?freeze=<毫秒>`。封面视口 `640×400`、DPR 2、`?freeze=1550`（默认 `cubes` Grid）。
