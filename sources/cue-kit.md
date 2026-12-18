# Cue Kit（Cue Foundations）

Cue 的开源组件集：每个组件附设计它的 AI 提示词。本仓库把它的全部组件改写成单文件 HTML demo，收在 `demos/cue-kit-<slug>/`。

## 链接与许可

- 站点：https://kit.cuedesign.space （组件页 `/components/<slug>`）
- 源码：https://github.com/aloksivastava1025-prog/cue-foundations ，读取的提交 `5a8eceab30744c5c088a243882b160151a13416c`（2026-11-13）
- 读取：2026-12-18：`LICENSE`、`README.md`、`lib/registry.ts`（54 项，即站点列出的全部组件）、`components/foundations/*`、`lib/prompts/*`。
- 许可证：MIT，版权行 `Copyright (c) 2026 Alok Srivastava (Cue)`。README 另写明「use anywhere, commercial or personal, no attribution required」。MIT 要求在副本里保留版权声明和许可声明，所以每个 demo 的 `index.html` 顶部注释保留版权行和出处链接，许可全文见本文件末尾。
- 范围：站点列出的 54 项，加上仓库里有代码和提示词、但没上架站点的 4 项（`button-magnetic`、`tilt-card`、`theme-toggle`、`tabs-pill`）。`shopper-onboarding-wizard.tsx` 没有提示词也没上架，不收。站点的付费层（cuedesign.space 的 premium 版本）没有打开，也没有收录。

## 与上游的差异

- **技术栈**：上游是 React + Tailwind（部分用 framer-motion、gsap、lenis、three）；这里全部改写为原生 HTML / CSS / JS 单文件，零依赖、零构建。弹簧、惯性、滚动驱动这类效果用 `requestAnimationFrame` 自己实现，数值（刚度、阻尼、时长、曲线）按上游源码取。
- **素材**：上游的外链图片（Pinterest、Framer、R2 等第三方图床）不在 MIT 授权范围内，一律不用：几何类图片（方块、色块）按原件截图逐块量出位置与颜色后自绘成 SVG；照片类换成 CSS 渐变占位。
- **字体**：按原件实际渲染的字体用 Google Fonts `<link>` 加载同家族同字重（这是 demo 唯一的外部依赖）。原件所在站点只加载了 Inter 400/500，demo 也只加载这两档，保证 300 回落、600 合成加粗的效果与原件一致；门禁要求声明的具名字体必须真实加载，遇到原件声明了却没加载的字体（如 DM Sans），改成直接写原件实际渲染的字体（例如 `sans-serif`）。
- **文案**：为了逐像素对照，保留上游英文文案；品牌名（Cue、Awwwards 等）、人名、邮箱、域名替换为同长度级别的中性写法。
- **规范补齐**：按本仓库的 demo 规矩补上深浅主题、`:focus-visible`、键盘操作、`prefers-reduced-motion` 降级，以及截图用的 URL 状态参数（如 `?state=open`）。上游原本就是固定深色或固定浅色的组件，组件本体保持原配色（代码里标 `theme: fixed`），只让页面底色跟随主题。
- **提示词**：`prompt.md` 以上游提示词为底稿，改写为中文并补齐尺寸、曲线、时长、状态和降级数值，目标是让没有上下文的 agent 只看它就能做出同样效果。one-shot 结果写在各自 `demo.json` 的 `oneshot`，`pending` 表示自检已过、one-shot 待补跑。
- **实测达标线**：同视口（1440×900、390×844）同状态对照原件，逐元素比计算样式——实际渲染字体一致，字号 / 字重 / 行高 / 字距 0 误差，padding / margin / gap ≤ 1px，其余尺寸 ≤ 2px，时长误差 ≤ 10%、曲线一致；再做像素差异（等价 `compare -metric AE -fuzz 8%`），剩余差异逐处写进 `demo.json` 的 `notes`。

## 上游盘点

<!-- upstream -->
| # | 上游 slug | 类别 | 代码（`components/foundations/`） | 提示词（`lib/prompts/`） | 出处 |
|---|---|---|---|---|---|
| 1 | `outline-inspector-panel` | 输入 | `outline-inspector-panel.tsx` | `outline-inspector-panel.md` | 站点 |
| 2 | `pixel-perfect-command-palette` | 布局 | `pixel-perfect-command-palette.tsx` | `pixel-perfect-command-palette.md` | 站点 |
| 3 | `pixel-perfect-shop-onboarding` | 输入 | `pixel-perfect-shop-onboarding.tsx` | `pixel-perfect-shop-onboarding.md` | 站点 |
| 4 | `interactive-card-sphere` | 动效 | `interactive-card-sphere.tsx` | `interactive-card-sphere.md` | 站点 |
| 5 | `motionflow-feature-grid-showcase` | 布局 | `motionflow-feature-grid-showcase.tsx` | `motionflow-feature-grid-showcase.md` | 站点 |
| 6 | `grid-row-profile-expander` | 布局 | `grid-row-profile-expander.tsx` | `grid-row-profile-expander.md` | 站点 |
| 7 | `nested-dark-context-menu` | 布局 | `nested-dark-context-menu.tsx` | `nested-dark-context-menu.md` | 站点 |
| 8 | `morphing-pill-duration-editor` | 输入 | `morphing-pill-duration-editor.tsx` | `morphing-pill-duration-editor.md` | 站点 |
| 9 | `live-waveform-audio-recorder` | 浮层 | `live-waveform-audio-recorder.tsx` | `live-waveform-audio-recorder.md` | 站点 |
| 10 | `expandable-share-card` | 输入 | `expandable-share-card.tsx` | `expandable-share-card.md` | 站点 |
| 11 | `cell-to-card-calendar-expansion` | 布局 | `cell-to-card-calendar-expansion.tsx` | `cell-to-card-calendar-expansion.md` | 站点 |
| 12 | `dot-graph-card` | 布局 | `dot-graph-card.tsx` | `dot-graph-card.md` | 站点 |
| 13 | `glossy-slider-call-button` | 按钮 | `glossy-slider-call-button.tsx` | `glossy-slider-call-button.md` | 站点 |
| 14 | `stacker-style-bento-grid` | 布局 | `stacker-style-bento-grid.tsx` | `stacker-style-bento-grid.md` | 站点 |
| 15 | `stacked-deck-scroll-reveal` | 动效 | `stacked-deck-scroll-reveal.tsx` | `stacked-deck-scroll-reveal.md` | 站点 |
| 16 | `phantom-infinite-gallery` | 卡片 | `phantom-infinite-gallery.tsx` | `phantom-infinite-gallery.md` | 站点 |
| 17 | `split-panel-image-synced-faq-features` | 布局 | `split-panel-image-synced-faq-features.tsx` | `split-panel-image-synced-faq-features.md` | 站点 |
| 18 | `collapsing-cards-accordion` | 卡片 | `collapsing-cards-accordion.tsx` | `collapsing-cards-accordion.md` | 站点 |
| 19 | `minimal-ai-dev-workspace` | 布局 | `minimal-ai-dev-workspace.tsx` | `minimal-ai-dev-workspace.md` | 站点 |
| 20 | `dynamic-island-feedback-notch` | 浮层 | `dynamic-island-feedback-notch.tsx` | `dynamic-island-feedback-notch.md` | 站点 |
| 21 | `gooey-liquid-feedback-drop` | 动效 | `gooey-liquid-feedback-drop.tsx` | `gooey-liquid-feedback-drop.md` | 站点 |
| 22 | `dot-matrix-cascade-typography` | 文字 | `dot-matrix-cascade-typography.tsx` | `dot-matrix-cascade-typography.md` | 站点 |
| 23 | `scrollspy-line-navigation` | 布局 | `scrollspy-line-navigation.tsx` | `scrollspy-line-navigation.md` | 站点 |
| 24 | `isometric-mechanical-keycap` | 按钮 | `isometric-mechanical-keycap.tsx` | `isometric-mechanical-keycap.md` | 站点 |
| 25 | `expandable-book-search-palette` | 输入 | `expandable-book-search-palette.tsx` | `expandable-book-search-palette.md` | 站点 |
| 26 | `3d-book-carousel-reading-mode` | 动效 | `3d-book-carousel-reading-mode.tsx` | `3d-book-carousel-reading-mode.md` | 站点 |
| 27 | `dynamic-notch-activity-indicator` | 浮层 | `dynamic-notch-activity-indicator.tsx` | `dynamic-notch-activity-indicator.md` | 站点 |
| 28 | `flex-grow-benefits-reveal` | 布局 | `flex-grow-benefits-reveal.tsx` | `flex-grow-benefits-reveal.md` | 站点 |
| 29 | `sticky-cascade-services-and-timeline` | 布局 | `sticky-cascade-services-and-timeline.tsx` | `sticky-cascade-services-and-timeline.md` | 站点 |
| 30 | `add-product-wizard-modal` | 输入 | `add-product-wizard-modal.tsx` | `add-product-wizard-modal.md` | 站点 |
| 31 | `chained-spring-arc-carousel` | 动效 | `chained-spring-arc-carousel.tsx` | `chained-spring-arc-carousel.md` | 站点 |
| 32 | `sticker-collage-peel-footer` | 布局 | `sticker-collage-peel-footer.tsx` | `sticker-collage-peel-footer.md` | 站点 |
| 33 | `fisheye-chromatic-card-grid` | 动效 | `fisheye-chromatic-card-grid.tsx` | `fisheye-chromatic-card-grid.md` | 站点 |
| 34 | `synt-x-hardware-media-player` | 动效 | `synt-x-hardware-media-player.tsx` | `synt-x-hardware-media-player.md` | 站点 |
| 35 | `burn-reveal-text-scene` | 动效 | 仅提示词 | `burn-reveal-text-scene.md` | 站点 |
| 36 | `nomad-studio-cinematic-intro` | 动效 | 仅提示词 | `nomad-studio-cinematic-intro.md` | 站点 |
| 37 | `voice-wired-day-planner-card` | 布局 | 仅提示词 | `voice-wired-day-planner-card.md` | 站点 |
| 38 | `gradient-ring-profile-dropdown` | 布局 | 仅提示词 | `gradient-ring-profile-dropdown.md` | 站点 |
| 39 | `segmented-progress-card` | 布局 | 仅提示词 | `segmented-progress-card.md` | 站点 |
| 40 | `thermal-cut-invoice-studio` | 布局 | 仅提示词 | `thermal-cut-invoice-studio.md` | 站点 |
| 41 | `morphing-bento-product-showcase` | 布局 | 仅提示词 | `morphing-bento-product-showcase.md` | 站点 |
| 42 | `diagonal-field-journal-scroll` | 动效 | 仅提示词 | `diagonal-field-journal-scroll.md` | 站点 |
| 43 | `3d-envelope-stamp-collector` | 动效 | 仅提示词 | `3d-envelope-stamp-collector.md` | 站点 |
| 44 | `helix-ribbon-portfolio-scroll` | 动效 | 仅提示词 | `helix-ribbon-portfolio-scroll.md` | 站点 |
| 45 | `mosaic-tunnel-scroll-odyssey` | 动效 | 仅提示词 | `mosaic-tunnel-scroll-odyssey.md` | 站点 |
| 46 | `morphing-blob-testimonial-cards` | 布局 | 仅提示词 | `morphing-blob-testimonial-cards.md` | 站点 |
| 47 | `lime-retainer-pricing-and-reserve-modal` | 布局 | 仅提示词 | `lime-retainer-pricing-and-reserve-modal.md` | 站点 |
| 48 | `ferrum-infrastructure-saas-hero` | 布局 | 仅提示词 | `ferrum-infrastructure-saas-hero.md` | 站点 |
| 49 | `tilt-stack-drop-cards` | 动效 | 仅提示词 | `tilt-stack-drop-cards.md` | 站点 |
| 50 | `coming-soon` | 动效 | 仅提示词 | `coming-soon.md` | 站点 |
| 51 | `expanding-pill-navbar-system` | 布局 | 仅提示词 | `expanding-pill-navbar-system.md` | 站点 |
| 52 | `paper-fold-showcase` | 动效 | 仅提示词 | `paper-fold-showcase.md` | 站点 |
| 53 | `mouse-trail-image-bounce` | 动效 | 仅提示词 | `mouse-trail-image-bounce.md` | 站点 |
| 54 | `gravity-stretch-hero` | 文字 | 仅提示词 | `gravity-stretch-hero.md` | 站点 |
| 55 | `button-magnetic` | 按钮 | `button-magnetic.tsx` | `button-magnetic.md` | 仅仓库（未上架站点） |
| 56 | `tilt-card` | 卡片 | `tilt-card.tsx` | `tilt-card.md` | 仅仓库（未上架站点） |
| 57 | `tabs-pill` | 输入 | `tabs-pill.tsx` | `tabs-pill.md` | 仅仓库（未上架站点） |
| 58 | `theme-toggle` | 输入 | `theme-toggle.tsx` | `theme-toggle.md` | 仅仓库（未上架站点） |
<!-- /upstream -->

## 收录清单

只列已收录的 demo，新收录的往表尾追加一行。

<!-- inventory -->
| 上游 slug | demo 目录 | one-shot | 实测（对照原件） |
|---|---|---|---|
| `3d-book-carousel-reading-mode` | [`cue-kit-3d-book-carousel-reading-mode`](../demos/cue-kit-3d-book-carousel-reading-mode/) | pass | 3D 书架轮播与摊开阅读模式、拖拽滚动与封面翻页；封面自绘。 |
| `add-product-wizard-modal` | [`cue-kit-add-product-wizard-modal`](../demos/cue-kit-add-product-wizard-modal/) | pass | 四步商品上架向导弹窗：步骤条、动态校验、拖拽上传与草稿反馈。 |
| `button-magnetic` | [`cue-kit-button-magnetic`](../demos/cue-kit-button-magnetic/) | pass | 原件未上架站点，在本地跑上游代码（Next dev，#0a0a0a 深底居中）渲染后对照；字体 Inter 500，→ 原件实际回落 Arial，demo 同样指定；字体与间距 0 误差；悬停（指针在中心右 30px、下 10px）像素差异 desktop 0.03% / mobile 0.11%，剩余为文字抗锯齿。 |
| `cell-to-card-calendar-expansion` | [`cue-kit-cell-to-card-calendar-expansion`](../demos/cue-kit-cell-to-card-calendar-expansion/) | pass | 共享元素 FLIP 日历格展开卡片、浅深主题、错峰入场。 |
| `chained-spring-arc-carousel` | [`cue-kit-chained-spring-arc-carousel`](../demos/cue-kit-chained-spring-arc-carousel/) | pass | 链式弹簧扇形轮播：入场扇展、领头卡传递弦波弹簧；海报自绘。 |
| `collapsing-cards-accordion` | [`cue-kit-collapsing-cards-accordion`](../demos/cue-kit-collapsing-cards-accordion/) | pass | 对照原件实测（第 2 张激活）：字体 Inter 400/500；字体与间距 0 误差，flex 750ms 曲线相同；原作照片是第三方图片不能入库，换成渐变占位，像素差异 desktop 55.83% / mobile 63.42% 全部来自照片区域；遮罩照片后 desktop 0.05% / mobile 0.13%。 |
| `dot-graph-card` | [`cue-kit-dot-graph-card`](../demos/cue-kit-dot-graph-card/) | pass | 对照原件实测（悬停第 28 列）：字体 Inter（站点只有 400/500，数字声明 300 实际回落 400，demo 同样只加载 400/500）；字体与间距 0 误差，弹出 400ms 回弹曲线与 1200ms 计数相同；像素差异 desktop 0.00% / mobile 0.00%。 |
| `dot-matrix-cascade-typography` | [`cue-kit-dot-matrix-cascade-typography`](../demos/cue-kit-dot-matrix-cascade-typography/) | pass | 离屏 10 行扫描点阵、10 FPS 25 帧中轴收缩波形与双波余弦色相漂移。 |
| `dynamic-island-feedback-notch` | [`cue-kit-dynamic-island-feedback-notch`](../demos/cue-kit-dynamic-island-feedback-notch/) | pass | 顶栏凹角刘海、`@property` 间距联动、V1/V2 双态与反转暗色。 |
| `dynamic-notch-activity-indicator` | [`cue-kit-dynamic-notch-activity-indicator`](../demos/cue-kit-dynamic-notch-activity-indicator/) | pass | 外卷凹角刘海、离屏幽灵测宽、3×3 像素阵与 110° 流光字。 |
| `expandable-book-search-palette` | [`cue-kit-expandable-book-search-palette`](../demos/cue-kit-expandable-book-search-palette/) | pass | `grid-template-rows: 0fr→1fr` 手风琴、四列分类过滤与空态。 |
| `expandable-share-card` | [`cue-kit-expandable-share-card`](../demos/cue-kit-expandable-share-card/) | pass | 对照原件实测（私有 + 1 位已共享 + 1 个 token）：字体 Inter 400/500（600/700 由浏览器合成，与站点一致）；28 个元素字号 / 字重 / 行高 / 字距 0 误差、间距 0 误差；过渡与回弹曲线相同；像素差异 desktop 0.22% / mobile 0.87%，来自头像（原作外链头像服务，换成自绘首字母）与链接域名替换；遮罩头像后 0.21% / 0.82%（链接文案）。 |
| `fisheye-chromatic-card-grid` | [`cue-kit-fisheye-chromatic-card-grid`](../demos/cue-kit-fisheye-chromatic-card-grid/) | pass | 原件用 Three.js + 第三方照片；demo 改为 2D 画布合成 + 原生 WebGL 跑同一段片元着色器，照片换成渐变占位，无文字。对照方法：原件运行 2.5s 后停帧，从截图反算相机位置，demo 用 ?state=still&cam=x,y 对齐同一相机。照片色彩无法对比，按背景二值化做形状差异：desktop 2.20% / mobile 0.34%，红区全部是原件照片的近白高光（头发、边缘拉伸条纹）被判为背景；原始像素差异 58.64% / 53.37% 来自照片内容。 |
| `flex-grow-benefits-reveal` | [`cue-kit-flex-grow-benefits-reveal`](../demos/cue-kit-flex-grow-benefits-reveal/) | pass | 对照原件实测（第 2 张展开）：正文 Geist 400/600（Google Fonts）；标题原作声明 DM Sans 但未加载，实际渲染系统 sans-serif（macOS 为 Helvetica），demo 直接写 sans-serif；字体与间距 0 误差；收起态方块图按原件逐块量出重绘；像素差异 desktop 1.14% / mobile 1.31%，来自展开态截图占位与品牌词替换（Cue→us、Awwwards→Award、工具名）；遮罩截图后 0.59% / 0.47%。 |
| `glossy-slider-call-button` | [`cue-kit-glossy-slider-call-button`](../demos/cue-kit-glossy-slider-call-button/) | pass | 对照原件实测（1440×900 / 390×844，悬停终态）：字体实测渲染 Inter（站点只加载 400/500，demo 同样只加载这两档）；字号 / 字重 / 行高 / 字距 0 误差，padding / margin / gap 0 误差；过渡时长与曲线逐项相同；像素差异（fuzz 8%）desktop 0.00% / mobile 0.01%，剩余为抗锯齿。 |
| `gooey-liquid-feedback-drop` | [`cue-kit-gooey-liquid-feedback-drop`](../demos/cue-kit-gooey-liquid-feedback-drop/) | pass | SVG goo 融球滤镜、rAF 弹跳压缩、弹窗形变与反向升空。 |
| `grid-row-profile-expander` | [`cue-kit-grid-row-profile-expander`](../demos/cue-kit-grid-row-profile-expander/) | pass | 对照原件实测（展开态）：字体 Inter 400/500（600 由浏览器从 500 合成，与站点一致）；字体与间距 0 误差，0fr→1fr 400ms 曲线相同；像素差异 desktop 0.19% / mobile 0.77%，来自人名邮箱替换与头像占位；遮罩头像后 0.12% / 0.48%（人名邮箱）。 |
| `interactive-card-sphere` | [`cue-kit-interactive-card-sphere`](../demos/cue-kit-interactive-card-sphere/) | pass | 原件全部是自绘 SVG / HTML 卡面，逐行改写为原生 JS；字体 Inter 500/600/700（Google Fonts，与原件同源）；品牌字「Cue.」换成「Orb.」。像素差异：开场 desktop 0.80% / mobile 0.90%；方向键甩动 → 吸附下一张主卡 → T 切深色后 0.11% / 0.12%；两种状态的差异都只在品牌字上。新增 :focus-visible 内描边与减少动态（无惯性、吸附瞬时完成、方向键直接跳到该方向的下一张主卡）。 |
| `isometric-mechanical-keycap` | [`cue-kit-isometric-mechanical-keycap`](../demos/cue-kit-isometric-mechanical-keycap/) | pass | 对照上游 HTML 原件实测（蓝色、按下态）：顶面文字原作在 <button> 里未继承页面字体，实际渲染 Arial、行高 normal，demo 照此还原；其余文字 Inter 500/600；字体与间距 0 误差；按下 scaleZ(.3) 与 100ms 曲线相同；像素差异 desktop 0.04% / mobile 0.16%，剩余为 3D 变换文字的抗锯齿。 |
| `live-waveform-audio-recorder` | [`cue-kit-live-waveform-audio-recorder`](../demos/cue-kit-live-waveform-audio-recorder/) | pass | 深凹声波屏、实时柱状刻度、54 柱可拖回放与离线合成回退。 |
| `minimal-ai-dev-workspace` | [`cue-kit-minimal-ai-dev-workspace`](../demos/cue-kit-minimal-ai-dev-workspace/) | pass | 极简 AI 研发工作台：暖米灰侧栏、虚线上下文胶囊、工作流卡；标题真加载 Playfair Display（原件回退系统衬线）。 |
| `morphing-pill-duration-editor` | [`cue-kit-morphing-pill-duration-editor`](../demos/cue-kit-morphing-pill-duration-editor/) | pass | 合体胶囊↔三独立圆角块形变、双图标竖移交叉。 |
| `motionflow-feature-grid-showcase` | [`cue-kit-motionflow-feature-grid-showcase`](../demos/cue-kit-motionflow-feature-grid-showcase/) | pass | 双栏遮罩标题 + 3 列特性卡（同步计数进度条、柱状卡、错位事件胶囊）。 |
| `nested-dark-context-menu` | [`cue-kit-nested-dark-context-menu`](../demos/cue-kit-nested-dark-context-menu/) | pass | 270px 深色菜单、220px 子菜单、贴边翻转与键盘导航。 |
| `outline-inspector-panel` | [`cue-kit-outline-inspector-panel`](../demos/cue-kit-outline-inspector-panel/) | pass | 描边属性检查器：整行滑块、刻度吸附、HSV 取色弹层与开关。 |
| `phantom-infinite-gallery` | [`cue-kit-phantom-infinite-gallery`](../demos/cue-kit-phantom-infinite-gallery/) | pass | 原件照片来自第三方图床，demo 换成 19 组渐变占位；文案照搬原件。字体 JetBrains Mono 400/700（Google Fonts；原件用站点自托管的同一字体，渲染字体一致），字体与间距 0 误差。缩略图遮罩后像素差异：开场 desktop 0.00% / mobile 0.00%；点击格子 → 聚焦卡飞入 → 打字机写完后 0.00% / 0.00%（原始差异 41.29% / 44.13% 与 8.65% / 11.54% 全部来自照片）。原件视口正中有一条 3D 命中测试点不中格子的竖缝，demo 同样保留。新增键盘：方向键平移一格、Enter 打开中心格、Esc 关闭，舞台聚焦时暗角层出 2px 内描边；减少动态时无视差、无惯性、无倾斜，聚焦卡与文字直接到终态。 |
| `pixel-perfect-command-palette` | [`cue-kit-pixel-perfect-command-palette`](../demos/cue-kit-pixel-perfect-command-palette/) | pass | 同心壳体命令面板、实时键帽按压、组合键序列；次级文字由 #8f8f8f 调到 #737373 以满足 4.5:1。 |
| `pixel-perfect-shop-onboarding` | [`cue-kit-pixel-perfect-shop-onboarding`](../demos/cue-kit-pixel-perfect-shop-onboarding/) | pass | 四步购物偏好引导卡：像素头像、标签/尺码/预算滑块与推荐格。 |
| `scrollspy-line-navigation` | [`cue-kit-scrollspy-line-navigation`](../demos/cue-kit-scrollspy-line-navigation/) | pass | 40×24 热区包裹 2px 左侧线性目录、视口 1/3 监听与 1000ms easeInOutQuart 平滑滚动。 |
| `split-panel-image-synced-faq-features` | [`cue-kit-split-panel-image-synced-faq-features`](../demos/cue-kit-split-panel-image-synced-faq-features/) | pass | 50/50 暗色分屏单开手风琴（grid-row 0fr→1fr）与柔焦海报联动。 |
| `stacked-deck-scroll-reveal` | [`cue-kit-stacked-deck-scroll-reveal`](../demos/cue-kit-stacked-deck-scroll-reveal/) | pass | 5×100vh 吸顶堆叠卡组（42px 露边 / 4.5% 缩阶）与 -25° 左上飞出递进（去 GSAP/Lenis 改原生）。 |
| `stacker-style-bento-grid` | [`cue-kit-stacker-style-bento-grid`](../demos/cue-kit-stacker-style-bento-grid/) | pass | 发丝边框 5 列 3/2/2/3 便当盒、倾斜遮罩标题与 4 枚产品微缩界面。 |
| `sticker-collage-peel-footer` | [`cue-kit-sticker-collage-peel-footer`](../demos/cue-kit-sticker-collage-peel-footer/) | pass | 三层卷帘揭示圆角页脚、纯 CSS/SVG 贴纸与 IntersectionObserver 弹簧字标。 |
| `sticky-cascade-services-and-timeline` | [`cue-kit-sticky-cascade-services-and-timeline`](../demos/cue-kit-sticky-cascade-services-and-timeline/) | pass | 递增 top 文件袋斜切标签吸顶卡、逐词 blur(10px) 揭示与滚动绘制时间轴。 |
| `synt-x-hardware-media-player` | [`cue-kit-synt-x-hardware-media-player`](../demos/cue-kit-synt-x-hardware-media-player/) | pass | 拟物硬件播放器：哑光噪点壳、离线示波器屏、点阵孔与 3D 倾斜。 |
| `tabs-pill` | [`cue-kit-tabs-pill`](../demos/cue-kit-tabs-pill/) | pass | 原件未上架站点，在本地跑上游代码（Next dev，#0a0a0a 深底居中）渲染后对照；字体 Inter 500；字体与间距 0 误差；选中第 3 项后像素差异 desktop 0.17% / mobile 0.67%，全部来自选中胶囊：原作用 -z-10 垫在按钮下，在原作应用外壳里被祖先背景盖住、看不见（原作缺陷），demo 加 isolation 让胶囊可见。 |
| `theme-toggle` | [`cue-kit-theme-toggle`](../demos/cue-kit-theme-toggle/) | pass | 原件未上架站点，在本地跑上游代码（Next dev，#0a0a0a 深底居中）渲染后对照；字体 Inter 500；字体与间距 0 误差；选中 Light 后像素差异 desktop 0.11% / mobile 0.41%，全部来自选中胶囊（原作 -z-10 被祖先背景盖住看不见，demo 保留可见，见 prompt 注）。 |
| `tilt-card` | [`cue-kit-tilt-card`](../demos/cue-kit-tilt-card/) | pass | 原件未上架站点，在本地跑上游代码（Next dev，#0a0a0a 深底居中）渲染后对照；字体 Inter 400 + ui-serif 斜体标题；字体与间距 0 误差；指针停在 (0.85, 0.2) 时像素差异 desktop 0.00% / mobile 0.00%。 |
<!-- /inventory -->

## 声明 / Notice

本仓库 `demos/cue-kit-*` 下的 demo 改写自 Cue Kit（Cue Foundations），原作 © 2026 Alok Srivastava (Cue)，以 MIT 许可证发布。改写内容（原生 HTML 实现、占位素材、中文文案与提示词）随本仓库以 MIT 许可证发布；原作的版权声明与许可声明如下，复制或分发这些 demo 时请一并保留。本仓库与 Cue 没有隶属或背书关系。

The demos under `demos/cue-kit-*` are adapted from Cue Kit (Cue Foundations), © 2026 Alok Srivastava (Cue), released under the MIT License. The adaptations (vanilla HTML rewrites, placeholder assets, rewritten copy and prompts) are released under this repository's MIT License. Keep the original copyright and permission notice below when copying or redistributing them. This repository is not affiliated with or endorsed by Cue.

```text
MIT License

Copyright (c) 2026 Alok Srivastava (Cue)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
