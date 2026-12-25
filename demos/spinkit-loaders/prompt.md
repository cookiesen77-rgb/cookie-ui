# Prompt · 纯 CSS 加载指示器（SpinKit）

> 技法参考 SpinKit（https://tobiasahlin.com/spinkit/ ，MIT）：只借鉴「几个简单图形 + 同一段关键帧 + 负延迟错位」拼出加载动画的做法，时长、延迟和缓动按原站实测；代码自写。

一页展示 12 个纯 CSS 加载指示器，统一用 `currentColor` 上色，可切换大小和颜色。

## 公共约定
- 单文件 HTML，除 Google Fonts `Inter:wght@400;500`（`display=swap`）外零依赖；`-webkit-font-smoothing: antialiased`。
- 颜色：浅色 `--bg #f4f4f5 / --card #fff / --fg #18181b / --muted #5f5f66 / --line rgb(0 0 0 / .08) / --seg rgb(0 0 0 / .05) / --focus #2b4bff`，深色 `#0f0f11 / #1b1b1f / #f4f4f5 / #a1a1aa / rgb(255 255 255 / .08) / rgb(255 255 255 / .06) / #8ea0ff`。两种强调墨色：蓝 `#2b4bff`（深 `#8ea0ff`）、橙 `#d35400`（深 `#ff8a3d`）。跟随系统主题，`?theme=light|dark` 可强制。
- 页面：`body` 内边距 20px，内容最大宽 960px 居中；顶栏一行：左边标题「纯 CSS 加载指示器」15px/500，右边三组分段控件（尺寸 S/M/L、三个色点、暂停）；顶栏与网格间距 16px。
- 分段控件：底色 `--seg`、内边距 3px、圆角 10px；按钮高 28px、圆角 7px、13px/500，选中项卡片底 + `0 0 0 1px var(--line), 0 1px 2px rgb(0 0 0 / .08)`；色点按钮 28px 宽，中间 12px 圆点。尺寸、颜色是 `role="radiogroup"`，方向键在组内切换，只有当前项在 Tab 序列里；暂停按钮带 `aria-pressed`，暂停后文字变「继续」。
- 网格：6 列等宽、间距 8px；每格是卡片（`--card` 底、圆角 12px、`0 0 0 1px var(--line)` 描边）高 140px，上方区域居中放指示器，下方 12px/16px `--muted` 名称，卡片内边距 `12px 8px 10px`。宽度 ≤ 620px 时 3 列、格高 120px、`body` 内边距 16px 并顶部对齐。网格整体 `role="status"`、`aria-label` 写「12 种加载指示器，正在加载」，每个指示器 `aria-hidden`。

## 尺寸
- 每个指示器是 `--s × --s` 的盒子，L = 60px（原站尺寸）、M = 40px、S = 24px，默认 L。下文所有尺寸都写成 `--s` 的比例，`perspective` 和位移也用 `calc(var(--s) * k)`，切尺寸时形状不变。
- 子元素统一用 `<i>` 加 `--i` / `--d` / `--q` 序号，旋转角和延迟用 `calc()` 从序号算，不写一串 nth-child。

## 12 个指示器（顺序、名称、做法）
1. **Plane**：实心方块，1.2s `ease-in-out`：0% → 50% `rotateX(-180.1deg)` → 100% `rotateX(-180deg) rotateY(-179.9deg)`，每帧前面都有 `perspective(--s × 2)`。
2. **Chase**：容器 2.5s `linear` 整圈旋转；6 个铺满容器的层，每层 2s `ease-in-out` 在 80% 时转满 360°（80%–100% 停住），延迟 `--i × .1s − 1.1s`；每层的 `::before` 是左上角 25% 大的圆点（不居中），同 2s 在 50% 缩到 `.4`，延迟与所在层相同。动画都用 `both`。
3. **Bounce**：两个铺满的圆，透明度 .6，2s `ease-in-out`，`scale` 0 → 50% 时 1 → 0；第二个延迟 −1s。
4. **Wave**：5 根竖条，宽 11.67%、间距 5%、水平居中、高 100%；1.2s `ease-in-out`，0%/40%/100% `scaleY(.4)`、20% `scaleY(1)`；延迟 `--i × .1s − 1.2s`（i = 0…4）。
5. **Wander**：两个 26.67% 的方块放左上角，1.8s `ease-in-out`；25% 右移 `--s × .7` 且 `rotate(-90deg) scale(.5)`，50% 右下 `rotate(-179deg)`，50.1% `rotate(-180deg)`，75% 只在下方 `rotate(-270deg) scale(.5)`，100% `rotate(-360deg)`；第二个延迟 −.9s。
6. **Pulse**：铺满的圆，1s `ease-in-out` 从 `scale(0)` 到 `scale(1)` 同时透明度到 0。
7. **Orbit**：容器 2s `linear` 旋转；两个 60% 的圆，一个贴顶、一个贴底，水平居中（`left: 20%`），用 Bounce 那段 2s 缩放，第二个延迟 −1s。
8. **Dots**：容器宽 `--s × 4/3`，三颗 22.5%（相对容器宽）的圆点水平排开、间距 13.33%；1.4s `ease-in-out both`，0%/80%/100% `scale(0)`、40% `scale(1)`；前两颗延迟 −.32s、−.16s。
9. **Circle**：12 个铺满的层，第 i 层 `rotate(i × 30deg)`；`::before` 是顶部居中 15% 的圆点，用 Dots 那段缩放关键帧，1.2s `ease-in-out both`，延迟 `i × .1s − 1.2s`。
10. **Grid**：3×3 方块铺满，1.3s `ease-in-out`，0%/70%/100% `scale3d(1,1,1)`、35% `scale3d(0,0,1)`；延迟按左下到右上的对角线：第一行 .2/.3/.4s，第二行 .1/.2/.3s，第三行 0/.1/.2s。
11. **Fade**：同 Circle 的 12 层结构，`::before` 改成透明度闪：0%/39%/100% 为 0、40% 为 1，1.2s `ease-in-out both`，延迟同 Circle。
12. **Fold**：容器 `rotate(45deg) scale(.707)`（缩到对角线等于 --s，原站不缩，这里为了不压到名称）；2×2 四格，DOM 顺序是第 0、1、3、2 号，第 q 号 `scale(1.1) rotate(q × 90deg)`；每格 `::before` 铺满，`transform-origin: 100% 100%`，2.4s `linear both`：0%/10% `perspective(--s × 2.33) rotateX(-180deg)` 透明，25%/75% `rotateX(0)` 不透明，90%/100% `rotateY(180deg)` 透明；延迟 `q × .3s`。

## 降级与截图
- `prefers-reduced-motion: reduce`：停掉所有旋转、位移和缩放动画，整个指示器换成 2.4s `ease-in-out` 透明度呼吸（50% 时 .35）；Bounce、Orbit、Dots、Circle 的圆点静止时缩到 `.8`，保证能看出形状。
- `?size=s|m|l`、`?ink=fg|accent|warm` 设初始值；`?freeze=<毫秒>` 用 `document.getAnimations()` 把所有动画暂停在同一时刻（`currentTime = 毫秒`），截图用 `?freeze=1550`。
