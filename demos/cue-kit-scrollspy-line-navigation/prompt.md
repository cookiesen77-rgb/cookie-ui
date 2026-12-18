# Prompt

> 技法借鉴：Cue Kit · Scrollspy Line Navigation（滚动监听线性目录）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800（0.5 缩放输出 640×400）下以 `?chapter=2&tip=1` 截 `oneshot.png` 与 `preview.png` 对比。

构建一个**除 Google Fonts 外零依赖的单文件 HTML**（原生 HTML / CSS / Vanilla JS，禁止外链图片与第三方库）的极简长文阅读页，核心技法是「左侧固定线性滚动监听目录 + 40×24px 大热区包裹 2px 细线 + 自定义四次方缓动平滑滚动」。

## 1. 页面布局与色彩（浅色默认 + 深色跟随系统）

- 浅色默认变量：页面背景 `#ffffff`、正文字色 `#333333`、标题 `#111111`、提示字 `#555555`、图注 `#888888`、静止线 `#e0e0e0`、悬停线 `#999999`、激活线 `#111111`。
- 深色主题 `@media (prefers-color-scheme: dark)`：背景 `#111111`、正文 `#cccccc`、标题 `#f3f3f3`、静止线 `#383838`、悬停线 `#8a8a8a`、激活线 `#f3f3f3`。
- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Inter:wght@400;500;700`；字体栈 `Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", system-ui, sans-serif`，`line-height: 1.8`，`overflow-x: clip`，确保无横向滚动。
- 正文容器 `.blog-container`：`max-width: 720px; margin: 0 auto; padding: 80px 20px 120px 20px`。
- 头部 `.blog-header`（`margin-bottom: 60px`）：包含一块 `width: 100%; height: 400px; border-radius: 12px; margin-bottom: 24px` 的内联 SVG 抽象风景占位插画（暖米色天空渐变 + 柔和暖日圆 + 两层深灰剪影山坡，严禁外链图），下方居中图注 `font-size: 13px; color: var(--caption); margin-bottom: 40px`。
- 正文共 5 个章节 `<section class="blog-section" id="chapter-1">…</section>`（`chapter-1` 到 `chapter-5`）：每章 `padding: 60px 0; min-height: 70vh; scroll-margin-top: 100px`；标题 `h2` 为 `22px / 700 / letter-spacing: -0.5px / margin-bottom: 20px`；每章 4 段原创英文排版手记正文 `p`，`15px / line-height: 1.85 / letter-spacing: -0.2px / margin-bottom: 22px / text-align: justify`。

## 2. 左侧线性目录几何与状态

- 容器 `<nav class="side-nav" aria-label="Section navigation">`：`position: fixed; left: 6vw; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; z-index: 100`。
- 响应式：`≤ 1024px` 时 `left: 2vw`；`≤ 768px` 时隐藏 `.side-nav { display: none }`。
- 共 5 个 `<a href="#chapter-N" class="nav-line" data-title="Chapter I..V">`：
  - 每个链接热区 `width: 40px; height: 24px; display: flex; align-items: center; position: relative`（点击热区与视觉线解耦）。
  - 视觉细线用 `::before` 绘制：`width: 8px; height: 2px; border-radius: 2px; background-color: var(--line-idle)`，过渡属性严格列明 `transition: width 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-color 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)`。
  - 悬停态（仅在 `@media (hover: hover) and (pointer: fine)`）：`width: 14px; background-color: var(--line-hover)`。
  - 激活态 `.active::before`：`width: 22px; background-color: var(--line-active)`，同步设置 `aria-current="true"`。
  - 章节名提示 `::after`：`content: attr(data-title); position: absolute; left: 36px; top: 50%; transform: translateY(-50%) translateX(-10px); opacity: 0; pointer-events: none; font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; transition: opacity 0.3s ease, transform 0.3s ease`。
  - 悬停、`:focus-visible` 或带 `.show-tip` 类时：`opacity: 1; transform: translateY(-50%) translateX(0)`；`:focus-visible` 显示 `2px solid var(--line-active)` 焦点环（`outline-offset: 2px`）。

## 3. 滚动监听与四次方平滑滚动

- 滚动监听触发基线：`const scrollPos = window.scrollY + window.innerHeight / 3`。遍历所有章节，当 `scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight` 时将该章设为当前激活项；若 `window.innerHeight + window.scrollY >= document.body.offsetHeight - 50`，兜底激活最后一章。
- 点击目录项阻止默认跳转，计算目标位 `targetTop + window.scrollY - 100`，用 `requestAnimationFrame` 执行 `1000ms` 四次方缓动 `easeInOutQuart(t) = t < 0.5 ? 8*t^4 : 1 - Math.pow(-2*t + 2, 4) / 2`。
- 监听 `wheel` 和 `touchstart`（`passive: true`），用户手动滚动时立即 `cancelAnimationFrame` 归还控制权。
- 减少动态 `@media (prefers-reduced-motion: reduce)`：取消细线与提示过渡；点击目录直接瞬间 `window.scrollTo(0, targetPosition)`。
- 支持 URL 参数 `?chapter=2&tip=1`：载入时直接滚到 `#chapter-2`（减 100px）并激活该项与 `.show-tip` 提示。
