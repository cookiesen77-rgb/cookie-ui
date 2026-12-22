# Prompt

> 技法参考 Cue 组件 Echo Trail Language Switcher（https://www.cuedesign.space/?c=cue347），本文按公开预览实测数值重写，代码、六语种多脚本译文与内联 SVG 图标全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：带四阶水平运动残影回声（Echo Trail）的多语种语言切换文本卡片。在 `#ececec` 暖灰舞台（深色 `#111113`）居中呈现一张 `max-width: 560px`、`border-radius: 24px` 的圆角白卡（`padding: 14px 8px 8px`），核心技法是将可编辑 `<textarea>` 与度量锁定的字符叠层精准重合，在切换 6 种语言时按字素簇（`Intl.Segmenter`）线性错峰从右侧扫入并拖出 4 层渐淡模糊的 `text-shadow` 残影，落定后无缝交还原生编辑：

1. **顶栏 `.els-top`（`height: 33px; padding: 0 6px 0 14px`）**：
   - 左 `<label class="els-label">`：`Note`（`13px / 16px 400`, `var(--els-muted)`）。
   - 右语言胶囊触发钮 `.els-pick`：`height: 33px; padding: 8px 14px; gap: 8px; border-radius: 999px; background: var(--els-pill); font: 500 14px/1 var(--els-font);`，右侧配 `10×10px` 向下折角 SVG（展开时旋转 `180deg`，`0.22s cubic-bezier(0.22, 1, 0.36, 1)`）。
   - **下拉菜单 `.els-list`**（`role="listbox"`）：右对齐于胶囊下方 `calc(100% + 6px)`，`min-width: 160px; padding: 6px; border-radius: 16px; background: var(--els-pill); border: 1px solid var(--els-menu-border); box-shadow: var(--els-menu-shadow);`，从 `top right` 轻缩放展开（`0.18s opacity / 0.2s transform`）。6 项按钮（`padding: 9px 12px; border-radius: 10px; font: 400 14px/1.25 var(--els-font)`，当前项 `font-weight: 500`）：`English`、`हिन्दी`、`Español`、`Français`、`Deutsch`、`日本語`。
2. **度量锁定输入域与四阶回声叠层 `.els-field`（`margin-top: 6px; position: relative`）**：
   - `<textarea class="els-input">` 与 `<div class="els-echo" aria-hidden="true">` 必须共享一字不差的排版度量：`width: 100%; padding: 8px 14px 14px; font-family: var(--els-font); font-size: 18px; font-weight: 400; line-height: 1.6; letter-spacing: 0; font-kerning: none; font-variant-ligatures: none; font-feature-settings: "kern" 0, "calt" 0, "liga" 0; white-space: pre-wrap; overflow-wrap: break-word;`；`<textarea>` `min-height: 120px; resize: none; overflow: hidden;`。
   - 切换语言时给 `.els-field` 加 `.is-echoing`（`<textarea>` 文字与光标透明，显示 `.els-echo`）：
     - 非 CJK 语种按空白拆词包裹 `.els-w { display: inline-block; white-space: nowrap; }`，词内经 `Intl.Segmenter(code, { granularity: 'grapheme' })` 拆出每个字素簇包裹 `<span class="els-c">`（保留天城文组合符完整）；日语按字素拆出并让标点跟随前字。
     - 对全部 `N` 个非空白字素线性分配 **`2.0s` 总错峰跨度**：`staggerSec = (charIndex / N) * 2.0`，每个 `.els-c` 运行 `0.9s cubic-bezier(0.22, 0.8, 0.24, 1) both` 的 `@keyframes els-echo-in`：
       - `0%`: `opacity: 0; transform: translateX(26px); text-shadow: 5.2px 0 0.5px var(--els-trail-1), 10.4px 0 1.0px var(--els-trail-2), 15.6px 0 1.5px var(--els-trail-3), 20.8px 0 2.0px var(--els-trail-4);`
       - `25%`: `opacity: 1;`
       - `100%`: `opacity: 1; transform: none; text-shadow: 0 0 0 transparent, 0 0 0 transparent, 0 0 0 transparent, 0 0 0 transparent;`
     - `2960ms` 动画结束或用户点击/输入编辑时立即清除 `.is-echoing`，无缝交还 `<textarea>` 编辑。
3. **底部状态注脚 `.els-note`**：`min-height: 18px; margin-top: 10px; padding-left: 22px; font-size: 13px; line-height: 18px; color: var(--els-muted);`（默认空，用户本地改字后提示 `Edited locally — switch language to replay preset`）。

## 6 语种原创译文

- `en` (`English`): `Calm interfaces earn trust. They clear away noise so readers can focus on what matters.`
- `hi` (`हिन्दी`): `शांत डिज़ाइन भरोसा जीतता है। यह शोर हटाकर लोगों को जरूरी काम पर ध्यान देने देता है।`
- `es` (`Español`): `El buen oficio se nota en la calma. Despeja el ruido para que cada persona avance sin fricción.`
- `fr` (`Français`): `Une interface calme inspire confiance. Elle écarte le bruit pour laisser place à l'essentiel.`
- `de` (`Deutsch`): `Ruhige Gestaltung schafft Vertrauen. Sie räumt Störungen aus dem Weg, damit das Wesentliche zählt.`
- `ja` (`日本語`): `静かな設計は信頼を生みます。余計なノイズを取り除き、大切な作業に集中できるようにします。`

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect` + `display=swap`）：`Inter:wght@400;500`、`Noto+Sans+Devanagari:wght@400;500`、`Noto+Sans+JP:wght@400;500`，并在页面放 1px 不可见预热节点 + `document.fonts.load` 确保 3 族字重就绪。
- `--els-font: 'Inter', 'Noto Sans Devanagari', 'Noto Sans JP', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名前缀 `.els-*`、变量前缀 `--els-*`（不使用其他模块前缀或通用命名）。
- **浅色主题（默认）**：`--els-stage: #ececec`、`--els-card: #ffffff`、`--els-card-shadow: none`、`--els-fg: #111111`、`--els-muted: #8a8a8a`、`--els-pill: #f4f4f1`、`--els-pill-hover: #eaeae5`、`--els-menu-border: #e8e8e4`、`--els-menu-shadow: 0 8px 24px rgba(17, 17, 17, 0.06)`、`--els-item-hover: rgba(0, 0, 0, 0.045)`，4 阶残影色 `rgba(17,17,17, 0.383 / 0.271 / 0.167 / 0.072)`。
- **深色主题（`html[data-theme="dark"]` 或 `@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`）**：`--els-stage: #111113`、`--els-card: #1a1a1d`、`--els-card-shadow: inset 0 0 0 1px rgba(255,255,255,0.06)`、`--els-fg: #f2f2f3`、`--els-muted: #92929a`、`--els-pill: #26262a`、`--els-pill-hover: #2f2f35`、`--els-menu-border: #34343a`、`--els-menu-shadow: 0 12px 32px rgba(0,0,0,0.45)`、`--els-item-hover: rgba(255,255,255,0.07)`，4 阶残影色 `rgba(242,242,243, 0.42 / 0.29 / 0.18 / 0.08)`。
- 仅通过 `?theme=light|dark` 与 `matchMedia('(prefers-color-scheme: dark)')` `change` 监听控制双主题。

## URL 定格参数、封面截取与无障碍

- **URL 参数**：`?lang=en|hi|es|fr|de|ja`、`?open=1`（默认展开菜单）、`?echo=<0..1>`（确定性定格中间残影帧：计算 `frozenTimeSec = echo * 2.4`，给每个 `.els-c` 设 `animation-delay: (staggerSec - frozenTimeSec)s` 且 `animation-play-state: paused`，完全静止且无 `rAF`）、`?theme=light|dark`、`?static=1`。
- **封面截图**：`640×400`（`@2x` 输出 `1280×800`）搭配 `?lang=en&echo=0.68&open=1&theme=light`（第一行清晰落定，第二行 `readers can focus...` 展示清晰四阶水平残影，右侧 6 语种菜单展开且不遮挡残影）。
- **键盘与降级**：菜单支持 `ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape` 与外部点击关闭；`:focus-visible` 清晰；`prefers-reduced-motion: reduce` 取消滑入残影直接切换；全程零 `requestAnimationFrame`。

English summary: A zero-dependency single-file HTML Echo Trail Language Switcher (`Inter`, `Noto Sans Devanagari`, `Noto Sans JP` 400/500 via Google Fonts, `.els-*` / `--els-*`, light `#ececec`/`#ffffff` and dark `#111113`/`#1a1a1d` themes). Inside a centered `560px` rounded card (`border-radius: 24px`, `padding: 14px 8px 8px`), a `Note` label sits opposite a `33px` pill dropdown (`#f4f4f1`) listing 6 scripts (`English`, `हिन्दी`, `Español`, `Français`, `Deutsch`, `日本語`). An editable `<textarea>` (`18px/1.6`, `font-kerning: none`, `font-variant-ligatures: none`) overlays a metric-locked grapheme echo layer (`Intl.Segmenter`) whose characters sweep in from `translateX(26px)` over `0.9s cubic-bezier(0.22, 0.8, 0.24, 1)` across a `2.0s` linear stagger with a 4-tap decaying horizontal `text-shadow` trail (`5.2/10.4/15.6/20.8px`). Supports `?lang=`, `?open=1`, `?echo=<0..1>` (paused mid-sweep via negative delay `staggerSec - echo * 2.4`), `?theme=light|dark`, and `?static=1`. Captured at `640×400` (`@2x` = `1280×800`) with `?lang=en&echo=0.68&open=1&theme=light`.
