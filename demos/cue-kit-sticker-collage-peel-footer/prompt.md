# Prompt

> 技法借鉴：Cue Kit · Sticker Collage Peel Footer（贴纸拼贴卷帘页脚）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800（0.5 缩放输出 640×400）下以 `?reveal=1` 截 `oneshot.png` 与 `preview.png` 对比。

构建一个**除 Google Fonts 外零依赖的单文件 HTML**（原生 HTML / CSS / Vanilla JS，无外链图片与库）的卷帘揭示创意页脚：首屏白色主内容区（`z-index: 10`）覆盖在固定定位的鲜蓝圆角页脚（`z-index: 1`）之上；随着页面向下滚动，主内容区像纸页一样向上掀开，露出底部 3 栏联系信息、6 枚纯 CSS/SVG 手绘风贴纸以及通过 `IntersectionObserver` 逐字弹簧弹入的巨型手写体字标。

## 1. 字体、三层卷帘揭示架构与配色

- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Inter:ital,wght@0,500;0,700;0,800;0,900;1,900` 与 `Pacifico`；正文用 `Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`，中央手写标与底部巨型字标用 `"Pacifico", cursive`。
- 浅色默认（暗色仅调整外页面底 `--bg-page: #14151a`，蓝色页脚本体保持鲜明高对比）：`--bg-page: #ffffff`、`--footer-blue: #4d66f0`、`--ink: #111111`、`--white: #ffffff`、贴纸色 `--st-orange: #ff5722`、`--st-periwinkle: #8fa5f2`、`--st-maroon: #8b1e3f`、`--st-green: #1a644c`、`--st-pink: #eb8ba6`、`--st-yellow: #f1c40f`。
- 三层 DOM 结构：
  1. `.tz-main-content`：`background: var(--bg-page); min-height: 100vh; position: relative; z-index: 10; padding-bottom: 50px; border-bottom: 1px solid rgba(0,0,0,0.05); box-shadow: 0 10px 30px rgba(0,0,0,0.1)`。内含顶部导航 `.tz-navbar`（`padding: 30px 40px; font-weight: 900; font-size: 24px; letter-spacing: -1px`：左字标配 `30×30` 橙色十角星爆 `clip-path`、中 `"Pacifico"` 手写字标 `32px / 400`、右 `28×28` 实心圆箭头链向页脚）与居中 `100vh` 提示 `scroll down`（`16px / 500 / opacity: 0.4`）。
  2. `.tz-footer-spacer`：`height: 100vh; pointer-events: none`（提供 100vh 的滚动揭帘行程，同时作为 `IntersectionObserver` 的观察目标）。
  3. `.tz-footer-fixed-wrapper`：`position: fixed; bottom: 0; left: 0; right: 0; z-index: 1; height: 100vh; background: var(--bg-page); display: flex; flex-direction: column`。

## 2. 蓝色圆角贴纸页脚与顶部 3 栏

- `.tz-footer`：`background: #4d66f0; border-radius: 32px; padding: 60px 40px; color: #ffffff; position: relative; flex: 1; margin: 40px 6px 6px 6px; overflow: hidden; display: flex; flex-direction: column`。
- `.tz-footer-top`（`display: flex; justify-content: space-between; align-items: flex-start; z-index: 20; position: relative`）：3 个等宽 `.tz-col`，每列顶配白底黑字加粗胶囊 `.tz-pill`（`padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 800; margin-bottom: 20px`），正文 `clamp(20px, 2.5vw, 28px) / 800 / line-height: 1.2 / letter-spacing: -0.5px`：
  - 列 1：`start a project` + 合作标题；
  - 列 2：`location` + 两行地址 + 带下划线链接 `Open Map`；
  - 列 3：`say hello` + 邮箱 + 副标 + `11px` 小字注释 + 3 枚 `28×28` `2px solid #fff` 圆角 `5px` 社交方块（`in / ig / tk`）。

## 3. 巨型手写字标与 6 枚 CSS/SVG 贴纸

- `.tz-footer-bottom`（`position: absolute; inset: 0; pointer-events: none; overflow: hidden`）：
  - **巨型字标 `.tz-giant-text`**：`position: absolute; bottom: -5vw; left: 50%; transform: translateX(-50%) rotate(-4deg); font-family: "Pacifico", cursive; font-size: 32vw; color: #ffffff; line-height: 1; white-space: nowrap; letter-spacing: -2vw; z-index: 1`。将 `footer` 拆成 6 个 `<span>`，初态 `opacity: 0; transform: translateY(100px) scale(0.8) rotate(10deg)`；当 `IntersectionObserver(threshold: 0.1)` 观察到 `.tz-footer-spacer` 进入视口时切 `.visible`，逐字按 `0.0s–0.5s` 错峰 `0.1s` 以弹簧过冲曲线 `0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)` 弹回原位。
  - **6 枚手绘贴纸 + credits 标签**（`position: absolute; z-index: 5; pointer-events: auto`，悬停 `scale(1.15) rotate(5deg)` 经 `0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)`）：
    1. `BAM` 橙色十角星爆（`bottom: 8%; left: 3%; 100×100; rotate(-15deg)`）
    2. 蓝紫圆笑脸（`bottom: 25%; left: 22%; 90×90; #8fa5f2; 4px solid #fff`）
    3. 闪星酒红心形 SVG（`bottom: 12%; left: 45%; 90×80; rotate(10deg); fill #8b1e3f`）
    4. 墨绿椭圆心形徽章（`bottom: 3%; left: 55%; 90×70; #1a644c; border-radius: 40px`）
    5. 粉红 `100` 贴纸（`bottom: 30%; right: 25%; 80×60; #eb8ba6; color #8b1e3f; rotate(-15deg)`）
    6. 黑底白框相机 + 左上黄色星爆（`bottom: 10%; right: 10%; 90×70; #111; rotate(15deg)`）+ 右下 `credits` 黑胶囊。

## 4. 响应式、减少动态与预览参数

- `≤ 900px`：`.tz-footer-top` 转竖排 `gap: 32px`；`≤ 600px`：贴纸 `scale(0.8)`、页脚内边距 `40px 24px`、巨型字标 `40vw`。
- 所有链接具备 `:focus-visible`；`prefers-reduced-motion: reduce` 取消字标和贴纸过渡，直接显示完整字标。
- 支持 URL 参数 `?reveal=1`：载入即滚到底部并赋予 `.visible`，用于直接截出完整揭开的贴纸页脚。
