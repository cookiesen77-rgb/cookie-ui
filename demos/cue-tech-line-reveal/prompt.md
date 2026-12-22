# Prompt

> 技法参考 Cue 组件 Line-By-Line Scroll Reveal（https://www.cuedesign.space/?c=cue367），本文按公开预览实测数值重写，代码全部自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：一套极简高定编辑风 3 屏纵向滚动页面，核心技法为**响应式动态分行 + 逐行溢出蒙版滑升与字色绽放（Line-By-Line Scroll Reveal）**。页面在字体就绪与窗口缩放时自动按词 `offsetTop` 测量并动态重组视觉行，将每行包进带下伸笔画保护微调（`padding-bottom: 0.1em; margin-bottom: -0.1em; overflow: hidden;`）的裁切蒙版中；随滚动进入视口时，各行以 `110ms` 错峰从 `translateY(110%)` 沿极柔长尾缓动（`1s cubic-bezier(0.19, 1, 0.22, 1)`）破掩升起，同时字色由沉潜淡色经 `1.2s` 绽放为饱和主字色，随后底部注脚淡入上浮；滚离视口重置、再次滚入重演。默认首屏自动定位在第 2 页（暖砂纸底配朱红紧排大字），支持完整键盘跳页与重播、浅深双主题及 `prefers-reduced-motion: reduce` 降级。

## 字体与颜色

- `<head>` 通过 Google Fonts `<link>`（含 `preconnect`、`display=swap`）加载 `Inter+Tight:wght@400;500` 与 `Inter:wght@400`；字体栈 `"Inter Tight", Inter, system-ui, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased;`。
- **浅色主题（默认）**：
  - **Page 1（深炭封面）**：背景 `#1b1b1b`（可配极克制的暗调径向暗角微光，零外链图），文字 `#ffffff`；
  - **Page 2（暖砂纸朱红编辑页，默认首屏）**：背景 `#ecdfd5`，揭示前沉潜字色 `#d17a6c`，揭示后饱和朱红主字色 `#b2190a`；
  - **Page 3（浓缩咖啡暗页）**：背景 `#161212`，揭示前沉潜字色 `#5a4f4b`，揭示后暖象牙主字色 `#f4ede8`；
  - 焦点环 `:focus-visible`：`2px solid currentColor; outline-offset: 3px; border-radius: 3px;`。
- **深色主题（`@media (prefers-color-scheme: dark)` 与 `?theme=dark`）**：
  - Page 1 `#111113`；Page 2 切为暖陶土暗面（底 `#231917`、沉潜色 `#734840`、揭示主色 `#f28472`）；Page 3 保持 `#161212` / `#5a4f4b` / `#f4ede8`。

## 3 屏编辑排版与精确响应式公式（1280×800、1440×900 与 390×844）

- **Page 1（`header.lrv-p1`）**：`position: relative; height: 100vh; min-height: 100dvh; display: grid; place-items: center; background: var(--p1-bg); color: #ffffff;`。中央 `<h1>Page 1</h1>`（`14px / 400`, `ls: -0.01em`），右上 `<span class="lrv-num">01 / 03</span>`（`position: absolute; top: 2vw; right: 2vw; font-size: 13px; letter-spacing: -0.01em; opacity: 0.5;`）。
- **Page 2（`section.lrv-p2`）与 Page 3（`section.lrv-p3`）**：
  - `position: relative; min-height: 166vh; padding: 42vh 6vw 24vh; display: grid; align-content: start; justify-items: center;`（1440 下单节高 `1494px`，全页 `3888px`；390 下单节高 `1401px`，全页 `3646px`）。
  - 左上角页标 `.lrv-tag`（`Page 2` / `Page 3`）：`position: absolute; top: 2vw; left: 2vw; font-size: 13px; font-weight: 400; letter-spacing: -0.01em; opacity: 0.7;`（可作为无边框透明按钮点击重播当前页揭示动画）；
  - 右上角页码 `.lrv-num`（`02 / 03` / `03 / 03`）：`position: absolute; top: 2vw; right: 2vw; font-size: 13px; font-weight: 400; letter-spacing: -0.01em; opacity: 0.5;`（可作为无边框透明按钮点击跳转下一页）。
  - **中央排版容器 `.lrv`**：`width: 80vw; max-width: 1152px; text-align: center;`（1440 下 `1152px`，1280 下 `1024px`，390 下 `312px`）。
  - **大号紧排主文 `p.lrv-p`**：
    - `margin: 0; font-size: clamp(32px, 5.1vw, 76px); font-weight: 400; line-height: 1.04; letter-spacing: -0.045em; text-align: center;`（1440 下 `73.44px / 76.38px` 排成 3 行，1280 下 `65.28px` 排成 3 行，390 下 `32px / 33.28px` 排成 5 行）。
  - **底部注脚 `p.lrv-cap`**：
    - `font-size: clamp(12px, 1.12vw, 17px); font-weight: 400; line-height: 1.18; letter-spacing: -0.01em; max-width: max(240px, 26vw); margin: 4.6vh auto 0; text-align: center;`（1440 下 `16.13px / 19.03px`，宽 `374.4px`，居中两行）。

## 动态分行蒙版算法、时序与原创文案

- **动态分行（`splitLines`）**：在 `document.fonts.ready` 后以及 `ResizeObserver` 监听 `.lrv` 宽度变化时，将原始主文按空格拆词、插入行内临时 `<span>` 并读取每个词的 `offsetTop`，将同一行的词合并包入：
  `<span class="lrv-line"><span style="--i: 0">…</span></span>`
  - `.lrv-line`：`display: block; overflow: hidden; padding-bottom: 0.1em; margin-bottom: -0.1em;`（精确防止 `p`/`g`/`y` 下伸笔画被裁切）。
  - `.lrv-line > span`：初态 `display: block; color: var(--dim); transform: translateY(110%); transition: transform 1s cubic-bezier(0.19, 1, 0.22, 1) calc(var(--i) * 0.11s), color 1.2s calc(var(--i) * 0.11s);`；加 `.is-in` 后 `transform: translateY(0); color: var(--fg);`。
  - `.lrv-cap`：初态 `opacity: 0; transform: translateY(8px);`；加 `.is-in` 后 `opacity: 1; transform: translateY(0); transition: opacity 0.7s var(--cap-d), transform 0.9s cubic-bezier(0.19, 1, 0.22, 1) var(--cap-d);`，其中 `--cap-d = (lineCount * 0.11 + 0.35)s`（3 行时 `0.68s`，5 行时 `0.90s`）。
- **原创文案**：
  - Page 2 主文：`Vellum is a compact letterpress built for makers who love tactile paper and crisp prints they keep.`
  - Page 2 注脚：`Fine printing made tactile, with brass type, cotton stock, and proofs built to last.`
  - Page 3 主文：`Twenty sheets a run, so every proof gets a closer look before you pull the lever.`
  - Page 3 注脚：`Slow down, check ink, then pull the impression.`
- **首屏定位、键盘与 URL 参数**：
  - 默认打开自动滚至 Page 2（`scrollTop = window.innerHeight`）并触发 `IntersectionObserver` 双向滚动揭示；
  - 键盘 `1`/`2`/`3` 平滑跳至对应页，`ArrowDown`/`ArrowUp` 翻页，`R` 原地重播当前页揭示动画；`prefers-reduced-motion: reduce` 取消位移动画直接呈终态；
  - 支持 `?page=1|2|3`、`?progress=settled|mid`、`?theme=light|dark`、`?static=1`。`preview.png` 使用 `1280×800` 视口 + `?page=2&static=1`。

English summary: a single-file HTML (`lang="en"`, `Inter Tight` 400/500 + `Inter` 400 via Google Fonts, zero external deps/images) 3-page editorial scroll story (`100vh` `#1b1b1b` cover, `166vh` warm sandstone `#ecdfd5` Page 2 with crimson `#b2190a` ink, `166vh` deep espresso `#161212` Page 3 with warm ivory `#f4ede8` ink; dark theme shifts Page 2 to `#231917` with `#f28472` ink). Sections use `padding: 42vh 6vw 24vh`, corner labels (`Page 2` top-left `opacity: 0.7`, `02 / 03` top-right `opacity: 0.5`, `13px`, `top/left/right: 2vw`), and centered `80vw` (`max-width: 1152px`) display block (`clamp(32px, 5.1vw, 76px)`, `line-height: 1.04`, `letter-spacing: -0.045em`) plus caption (`clamp(12px, 1.12vw, 17px)`, `line-height: 1.18`, `max-width: max(240px, 26vw)`, `margin: 4.6vh auto 0`). After `document.fonts.ready` and on resize, JS dynamically splits words by `offsetTop` into `.lrv-line` overflow masks (`padding-bottom: 0.1em; margin-bottom: -0.1em` preserving descenders) whose inner spans rise from `translateY(110%)` and muted tint (`#d17a6c` / `#5a4f4b`) to `0` and full ink over `1s cubic-bezier(0.19, 1, 0.22, 1)` / `1.2s` color bloom with `0.11s` stagger via `IntersectionObserver`, followed by caption fade at `lineCount * 0.11 + 0.35s`. Initial view lands on Page 2 (`Vellum is a compact letterpress built for makers who love tactile paper and crisp prints they keep.` / `Fine printing made tactile, with brass type, cotton stock, and proofs built to last.`). Capture at `1280×800` with `?page=2&static=1`.
