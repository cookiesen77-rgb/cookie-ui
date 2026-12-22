# Prompt

> 技法参考 Cue 组件 Folder Tab Detail Card（https://www.cuedesign.space/?c=cue383），本文按公开预览实测数值重写，代码、文案与四幅内联 SVG 工作室作品全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：实体文件夹式凹圆角标签详情卡片（`Studio Edition — Folder Tab Detail Card`）。在 `#efefef` 浅灰舞台（深色 `#121214`）顶部居中展示一张 `width: min(680px, 100%)` 的文件夹详情卡，核心技法包含 **滑动凹圆角标签指示器**（左右两只 `18×18px` 反向 `radial-gradient` 凹圆角无缝连接卡片顶边，激活首标签时自动隐藏左耳并把卡片左上角收直为 `0`）、**四边三层渐进边缘毛玻璃遮罩** 与 **图文同步自下而上 `clip-path` 帘幕揭晓**：

1. **舞台与容器**：
   - `.ftc-stage`：`min-height: 100vh; min-height: 100svh; background: var(--ftc-stage); padding: 96px 16px; display: flex; justify-content: center; align-items: flex-start; container-type: inline-size;`；当视口偏矮时（`@media (max-height: 520px)`，如 `640×400` 封面视口）改 `padding: 28px 16px; align-items: center;` 使卡片垂直居中。
   - `.ftc-wrap`：`width: min(680px, 100%); position: relative;`。
2. **文件夹标签条 `.ftc-tabs`（`height: 52px`, `role="tablist"`）**：
   - 4 枚标签钮（`height: 52px; padding: 0 22px; font: 500 14px/1 var(--ftc-font); border-radius: 18px 18px 0 0; color: var(--ftc-tab-fg); transition: color 0.4s cubic-bezier(0.22, 1, 0.36, 1);`，选中态 `color: var(--ftc-tab-on)`）：**`Study`**（0）、**`Stock`**（1，**默认激活**）、**`Mount`**（2）、**`Scale`**（3）。
   - **滑动凹圆角指示器 `.ftc-ind`**：`position: absolute; top: 0; bottom: -1px; left: 0; background: var(--ftc-card); border-radius: 18px 18px 0 0; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), width 0.5s cubic-bezier(0.22, 1, 0.36, 1);` 同步至当前标签的 `offsetLeft` 与 `offsetWidth`。
   - **左右反向凹圆角（`::before` / `::after`）**：`width: 18px; height: 18px; bottom: 1px; transition: opacity 0.25s ease;`；左耳 `right: 100%; background: radial-gradient(circle at 0 0, transparent 17.5px, var(--ftc-card) 18px);`，右耳 `left: 100%; background: radial-gradient(circle at 100% 0, transparent 17.5px, var(--ftc-card) 18px);`；首标签激活时 `.ftc-ind.is-first::before { opacity: 0; }` 且 `.ftc-card.is-first { border-top-left-radius: 0; }`（`transition: border-top-left-radius 0.3s ease`）。
3. **主卡片 `.ftc-card`（`role="tabpanel"`）**：
   - `background: var(--ftc-card); border-radius: 22px; padding: 22px; display: flex; gap: 26px; min-height: 230px;`（桌面 `680×254px`）。
4. **左作品画框 `.ftc-media`（`168×210px`, `aspect-ratio: 4/5`, `border-radius: 14px`, `overflow: hidden; isolation: isolate`）**：
   - 切标签时新内联 SVG 叠于旧图之上执行 `0.65s cubic-bezier(0.65, 0, 0.35, 1)` 帘幕上拉：`clip-path: inset(100% 0 0 0 round 14px); transform: scale(1.06)` → `clip-path: inset(0 0 0 0 round 14px); transform: none`。
   - **四边三层渐进毛玻璃遮罩 `.ftc-bezel`**：3 个 `<i>` 叠层各以双方向线性渐变遮罩只作用四边：
     `mask: linear-gradient(90deg, #000, transparent var(--b), transparent calc(100% - var(--b)), #000), linear-gradient(#000, transparent var(--b), transparent calc(100% - var(--b)), #000)`；
     第 1 层 `blur(1px)` `--b: 18px`、第 2 层 `blur(3px)` `--b: 11px`、第 3 层 `blur(7px)` `--b: 5px`。
5. **右图文区 `.ftc-main`**：
   - 新正文 `.ftc-body.is-in`（`padding-top: 4px`）：`0.65s cubic-bezier(0.65, 0, 0.35, 1)` 自下帘幕升起（`clip-path: inset(100% 0 -20px 0); transform: translateY(28px)` → `inset(0 0 -20px 0); none`）；旧正文 `.is-out` 原位绝对定位 `0.2s ease` 柔焦淡出（`opacity: 0; filter: blur(4px)`）。
   - 描述文字 `.ftc-text`：`17px / 1.55`, `font-weight: 400`, `letter-spacing: -0.005em`, `var(--ftc-text)`。
   - 参数注脚 `.ftc-spec`：`margin-top: 22px; font-size: 13px; line-height: 16px; display: flex; gap: 10px; color: var(--ftc-muted);`，其中 `<b>` 为 `font-weight: 500; color: var(--ftc-text);`（如启用 `tabular-nums` 须加 `/* tnum-checked: Inter tabular numerals verified without widened separators */`）。

## 4 组原创文案与内联 SVG 工作室作品（`viewBox="0 0 168 210"`, `preserveAspectRatio="xMidYMid slice"`）

| # | 标签 | 描述正文 | 规格 | 内联 SVG 画面构成 |
|---|---|---|---|---|
| 0 | `Study` | `A bold study in mineral teal and vermilion, laid down in thin matte gouache washes so every edge stays crisp.` | `Medium` **`Gouache, scanned at 1200 dpi`** | 暖象牙底 `#F4ECE0`、矿青拱门 `#15616D`、朱红圆日 `#E24D34`（下半暗影 `#C93B24`）、白色细茎与鼠尾草绿/暖赭三叶、左上小红点与底部深青条 `#0E444D`。 |
| 1 | `Stock` *(默认)* | `Pressed on 320 gsm mould-made cotton rag with a gentle tooth. Pigment inks keep warm corals vivid for a century.` | `Stock` **`320 gsm cotton rag`** | 暖米卡纸底 `#DFD5C7`（上斜影 `#D4C7B6`），三张交错叠放纸页：底层旋转 `-7deg` 珊瑚纸 `#E69A7B`（`18,20,132×172`）、中层旋转 `+4deg` 暖米棉纸 `#EFE6D8`（`20,20,128×170`）、顶层正放象牙棉纸 `#FAF6EF`（`23,22,122×166`），内含珊瑚色板画框 `#E56B55`（`37,36,94×72`）配浅桃圆日 `#F4B393`（`cx=84,cy=72,r=21`）与波浪山丘 `#C84B39`，下方两条浅灰纤维线（`y=122/131`）与右下盲压圆形印章（`cx=117,cy=158,r=14` 虚线内环+圆心点）。 |
| 2 | `Mount` | `Kiln-dried ash, 2.2 cm deep, paired with a bevelled cotton mount and low-glare museum glass that guards color.` | `Finish` **`Natural oiled ash`** | 左上角白蜡木画框切面（`#D8AA78` / `#B98452` 木纹）、白色斜切棉质卡纸内窗 `#F8F5EE`、深钴蓝 `#1E4478` 与暖金圆日 `#E7A94B` 裱框作品及两条半透明斜向博物馆玻璃反光带。 |
| 3 | `Scale` | `Three studio formats locked to the same 3:4 proportion so composition never crops. Packed flat, signed on verso.` | `Formats` **`30×40 · 45×60 · 60×80 cm`** | 暖石展墙 `#E8E4DC` 与底部展台 `#D5CEC1` 上 3 个左下对齐嵌套 3:4 画框（`108×144` / `81×108` / `54×72` 含微缩落日风景）与右侧虚线尺寸标尺刻度。 |

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect` + `display=swap`）：`Inter:wght@400;500`。
- `--ftc-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名前缀 `.ftc-*`、变量前缀 `--ftc-*`（不使用其他模块前缀或通用命名）。
- **浅色主题（默认）**：`--ftc-stage: #efefef`、`--ftc-card: #ffffff`、`--ftc-tab-fg: #86878c`、`--ftc-tab-on: #18181a`、`--ftc-text: #2a2a2d`、`--ftc-muted: #8a8b90`、`--ftc-media-bg: #f1f1f1`。
- **深色主题（`html[data-theme="dark"]` 或 `@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`）**：`--ftc-stage: #121214`、`--ftc-card: #1d1d21`、`--ftc-tab-fg: #8c8d96`、`--ftc-tab-on: #f4f4f6`、`--ftc-text: #e2e2e7`、`--ftc-muted: #94959f`、`--ftc-media-bg: #27272d`。
- 仅通过 `?theme=light|dark` 与 `matchMedia('(prefers-color-scheme: dark)')` `change` 监听控制双主题。

## 响应式、URL 参数与无障碍

- **窄屏（`@container (max-width: 560px)` 与 `@media (max-width: 592px)`）**：卡片改纵排 `flex-direction: column; gap: 18px; padding: 18px;`，左图框改 `width: 100%; aspect-ratio: 16/10;`，标签 `padding: 0 14px; font-size: 13px;`，正文 `15px`；`390×844` 零横向溢出。
- **URL 参数**：`?tab=0|1|2|3` 或 `?tab=study|stock|mount|scale`（默认 `1`/`stock`）、`?theme=light|dark`、`?static=1`。
- **封面截图**：`640×400`（`@2x` 输出 `1280×800`）搭配 `?tab=1&theme=light&static=1`。
- **键盘与降级**：完整 WAI-ARIA Tabs（`ArrowLeft`/`ArrowRight`/`Home`/`End` 漫游焦点）、`:focus-visible`、`prefers-reduced-motion: reduce` 取消过渡与帘幕动画；纯 CSS、零 `requestAnimationFrame`。

English summary: A zero-dependency single-file HTML Folder Tab Detail Card (`Inter` 400/500 via Google Fonts, `.ftc-*` / `--ftc-*`, light `#efefef`/`#ffffff` and dark `#121214`/`#1d1d21` themes). A `min(680px, 100%)` card pairs a `52px` 4-tab strip (`Study`, `Stock` default, `Mount`, `Scale`) with a sliding active folder indicator (`0.5s cubic-bezier(0.22, 1, 0.36, 1)`) carrying two `18×18px` inverted concave `radial-gradient` corner fillets (left fillet fades out and card top-left radius flattens to `0` on tab 0). Inside the `border-radius: 22px` card (`padding: 22px; gap: 26px`), a `168×210` (`4:5`) artwork container renders 4 original inline SVG studio plates beneath a 3-layer progressive edge-blur glass bezel (`blur(1/3/7px)` at `18/11/5px` masked perimeters), paired with synchronized upward `clip-path` curtain reveals (`0.65s cubic-bezier(0.65, 0, 0.35, 1)`) and editorial specs (`17px/1.55` copy + `13px` spec footer). Responsive container query collapses to vertical `16:10` below `560px`. Captured at `640×400` (`@2x` = `1280×800`) with `?tab=1&theme=light&static=1`.
