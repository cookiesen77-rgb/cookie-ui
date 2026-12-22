# Prompt

> 技法参考 Cue 组件 Liquid Ask AI Bar（https://www.cuedesign.space/?c=cue410），本文按公开预览实测数值重写，代码、文案、内联 SVG 图标与解析式液态胶囊融合路径全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带解析式 SVG 液态胶囊融合、多选文档范围芯片与词级去模糊流式回答卡的 **Liquid Ask AI Bar**。支持浅色默认（`#ffffff` 舞台、`#f1f1f2` 胶囊）与深色主题（`#0c0c0e` 舞台、`#1c1c1d` 胶囊），右上角提供 `Dark` / `Light` 切换钮：
1. **解析式 SVG 液态胶囊背板**：交互条背后铺一层 `<svg aria-hidden="true">`（`top: -24px; height: 96px; overflow: visible`），将每个胶囊 `[left, right]`（高度 `48px`，`y ∈ [24, 72]`，半圆半径 `24px`）用单条 `<path>` 绘出；**静止态相隔 `9px` 的独立胶囊之间保持完全分离（露出纯背景间隙，绝不相连）**，仅当两胶囊在过渡滑行中逼近至间距 `< 8px`（`0 < gap < 8px`）时，才在两者间绘制平滑凹腰贝塞尔桥接（无高斯模糊滤镜，边缘锐利）；聚焦打开态输入时对主 Ask 胶囊施加 `paint-order: stroke fill; stroke: var(--lab-ring); stroke-width: 8px` 形成 `4px` 外发光焦点环。所有弹簧动画收敛后立即停止 `requestAnimationFrame`。
2. **收起待机态（默认）**：水平居中于视口中线，高 `48px`，从左至右依次为：
   - 左侧 `48×48px` 独立圆钮（内嵌 `22×22` 搜索放大镜 SVG，间距 `9px`）；
   - 中央 `Ask AI` 主胶囊（左 `Ask AI` 弱化文 + `⌘ K` 圆角键帽 `7px`，右内嵌已选文档范围芯片，默认仅选中 `Guides`）；
   - 右侧脱离的未选范围胶囊（间距 `9px`）：`Templates`、`Plans`、`Releases`。点击任意未选范围胶囊可将其吸入主胶囊实现多选（至少保留 1 项），点击已选芯片可将其弹回右侧。
3. **打开 Ask AI 态（点搜索钮、`Ask AI` 或按 `⌘K`/`Ctrl+K`）**：
   - 整条以 `0.6s cubic-bezier(0.3, 1.04, 0.4, 1)` 向上滑升（`1280×800` 下顶边落于 `y = 200px`，`1440×900` 落于 `y = 250px`）；
   - 左侧圆钮无缝融入主胶囊左侧并形变为双竖眼圆脸 AI 图标；
   - 内部展开 `<input>`（宽 `256px`，占位 `Ask anything`，有回答后改 `Ask a follow-up`），右侧依次排列动态索引页数（粗体数字 + 弱化 `pages`，如 `Guides` `24` + `Templates` `40` = **`64 pages`**，`Plans` `12`，`Releases` `18`）、所有已选范围芯片（高 `36px`、`border-radius: 18px`、底色 `var(--lab-chip-bg)`）、及 `36×36px` 圆形发送钮（空态灰底 `↑`，有字翻实心反色 `↑`，流式输出切停止 `■`）。
4. **下方浮出建议 / 流式回答卡**：锚定于主胶囊下方 `9px`（`y = 257px` 于 `1280×800`），与主胶囊左对齐且同宽（双范围 `Guides + Templates` 时约 `669px`），`border-radius: 24px; background: var(--lab-pill)`：
   - **空态建议列表**：3 条可点击提问（`How do I add my first template?`、`What is included in the starter plan?`、`Does the range picker support presets?`）；
   - **回答态**（`padding: 16px 16px 14px`）：
     - 顶部提问标题（`15px 500`）：`How do I add my first template?`
     - 可折叠推理追溯按钮（纯文字按钮、**不加右侧尖角 chevron 图标**，`14px 400 var(--lab-muted)`，`margin-top: 8px`）：`Read Guides and Templates`（点击可展开查看 `Reading guides (24 pages)` 等步骤）
     - 正文（`15px 400`, `line-height: 22.5px`, `margin-top: 11px`）：`Run one command in your project folder. It copies the template source into your code, so you can customize every token and slot later.`（交互态按词 `24ms` 伴 `blur(4px) → 0` 去模糊流式显现；`?static=1` 或减少动态直接完整呈现）
     - 等宽命令卡（`height: 42px; margin-top: 10px; border-radius: 12px; background: var(--lab-code-bg); padding: 0 6px 0 14px`）：左 `13px` 等宽代码 `npx craftkit add dialog`，右 `Copy` 按钮（`13px var(--lab-muted)`）
     - 底栏（`margin-top: 12px; height: 30px; display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: var(--lab-muted)`）：左 `Quickstart`，右 `Copy` 与 `New chat` 两个动作钮。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600` 与 `JetBrains+Mono:wght@400`。
- 字体栈（禁止非允许回退名）：
  - `--lab-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--lab-mono: 'JetBrains Mono', ui-monospace, Menlo, Monaco, Consolas, monospace;`
- 全部类名用 `.lab-` 前缀、变量用 `--lab-*` 前缀（严禁使用 `ab-`、`--ink*`、`--toast*`）。
- **浅色主题（默认及 `html[data-theme="light"]`）**：
  - `--lab-stage: #ffffff`、`--lab-pill: #f1f1f2`、`--lab-chip-bg: #e3e3e5`、`--lab-chip-hover: #d8d8dc`、`--lab-kbd-bg: #e3e3e5`、`--lab-code-bg: #e5e5e7`、`--lab-row-hover: rgba(26, 26, 28, 0.05)`、`--lab-fg: #1a1a1c`、`--lab-muted: #6d6d66`、`--lab-send-idle-bg: #dededf`、`--lab-send-idle-fg: #6d6d66`、`--lab-send-ready-bg: #1a1a1c`、`--lab-send-ready-fg: #ffffff`、`--lab-ring: rgba(0, 125, 250, 0.6)`。
- **深色主题（`html[data-theme="dark"]` 及系统深色偏好且非 `data-theme="light"`）**：
  - `--lab-stage: #0c0c0e`、`--lab-pill: #1c1c1d`、`--lab-chip-bg: #313133`、`--lab-chip-hover: #3d3d40`、`--lab-kbd-bg: #313133`、`--lab-code-bg: #313133`、`--lab-row-hover: rgba(243, 243, 241, 0.06)`、`--lab-fg: #f3f3f1`、`--lab-muted: #9b9b95`、`--lab-send-idle-bg: #38383a`、`--lab-send-idle-fg: #9b9b95`、`--lab-send-ready-bg: #f3f3f1`、`--lab-send-ready-fg: #121214`、`--lab-ring: rgba(56, 152, 255, 0.65)`。

## 精确几何与响应式（`1280×800` 封面、`1440×900`、`800×600`、`390×844` 零溢出）

- 右上角主题钮 `.lab-theme-btn`：`position: fixed; top: 4px; right: 8px; height: 44px; padding: 0 12px; font-size: 13px; color: var(--lab-muted)`，浅色显示 `Dark`，深色显示 `Light`。
- 整体字号与字距：`font-size: 17px; letter-spacing: -0.374px`；范围胶囊与芯片文字均 `17px 400` 且文字色均为高对比主色 `var(--lab-fg)`（`#1a1a1c` / `#f3f3f1`，非弱化灰），脱离胶囊 `height: 48px; padding: 0 20px; border-radius: 24px`，胶囊间保持 `9px` 纯净背景间隙（静止不融合）；主胶囊内已选芯片高 `36px`（上下内缩 `6px`）、水平 `padding: 0 18px; border-radius: 18px; background: var(--lab-chip-bg)`，芯片之间间距 `6px`。
- `1280×800` 打开双范围回答态（`?open=1&scopes=guides,templates&q=0&theme=light&static=1`）：
  - 整条水平居中于 `y = 200px`，总宽约 `878px`（`x ≈ 201px`）；主 Ask 胶囊宽约 `669px`（含 `48px` 左 AI 圆脸钮 + `256px` 输入框 + `34px` 右留白 + `64 pages`（数字 `600` 粗体主色 + `pages` 弱化色，总宽 ~`74px`）+ `8px` 间距 + `Guides` 芯片（宽 ~`94px`）+ `6px` 间距 + `Templates` 芯片（宽 ~`119px`）+ `36×36` 发送圆钮 + `6px` 尾部内距），其右隔 `9px` 清晰白隙依次排独立胶囊 `Plans`（宽 ~`84px`）与 `Releases`（宽 ~`110px`，间距 `9px`）；
  - 下方回答卡 `.lab-panel` 位于 `x ≈ 201px, y = 257px, width ≈ 669px, height ≈ 232px`，`border-radius: 24px; background: var(--lab-pill)`（内边距 `16px 16px 14px`，标题 `22.5px` 行高、`margin-top: 8px` 追溯行、`margin-top: 11px` 正文 `22.5px` 行高、`margin-top: 10px` `42px` 高代码框、`margin-top: 12px` `30px` 高底栏）；回答态加载完成后无蓝色聚焦描边（仅聚焦输入框输入时显现蓝色 `4px` 焦点环）。
- 窄屏响应式：
  - `<= 960px`（含 `800×600`）：输入槽缩宽且容器保证主胶囊与回答卡左缘 `>= 16px` 不被裁切；
  - `<= 760px`（`390×844`）：胶囊行置于带右缘渐隐的横滚容器内，打开态主胶囊与建议/回答卡均适配 `358px` 宽（`16px` 边距），整页 `scrollWidth <= clientWidth` 零横向溢出。

## 交互、URL 参数与无障碍

- URL 参数：仅读 `?theme=light|dark`（禁读 `?scheme=`）+ `matchMedia('(prefers-color-scheme: dark)')` 监听；另支持 `?open=1`、`?scopes=guides,templates`、`?q=0|1|2`、`?static=1`。
- 封面截图：`1280×800`（`@1x`）搭配 `?open=1&scopes=guides,templates&q=0&theme=light&static=1`（浅色模式）。
- 键盘与降级：`⌘K`/`Ctrl+K` 开关，`Escape` 收起，`Enter` 提交，所有控件支持 Tab 与 `:focus-visible`；`@media (prefers-reduced-motion: reduce)` 关闭弹簧与词级模糊动画；静止态 0 空转 `rAF`。

English summary: a single-file HTML Liquid Ask AI Bar (`Inter` 400/500/600 + `JetBrains Mono` 400 via Google Fonts, `.lab-*` / `--lab-*`, light `#ffffff`/`#f1f1f2` and dark `#0c0c0e`/`#1c1c1d` themes, top-right `Dark`/`Light` toggle). An analytical SVG `<path>` backdrop renders crisp `48px`-tall capsules (`r = 24px`) with smooth concave liquid bridges when adjacent capsules approach (`gap < 18px`), plus a `4px` blue focus ring when active. Idle state centers a `48×48` search circle + `Ask AI ⌘K` capsule holding selected scope chips (`Guides`) + detached scope pills (`Templates`, `Plans`, `Releases`). Clicking or pressing `⌘K` slides the bar up (`y = 200px` at `1280×800`), merges the search circle into an AI face icon, reveals a `256px` input (`Ask anything` / `Ask a follow-up`), live indexed count (`64 pages` for `Guides` + `Templates`), selected chips (`#e3e3e5`, `36px` tall), and a `36×36` round send button (`↑`), with a `24px`-radius dropdown card `9px` below matching the Ask capsule width (`~669px`) showing suggestions or a word-by-word deblur streamed answer (`How do I add my first template?`, `Read Guides and Templates`, body paragraph, `npx craftkit add dialog` monospace snippet with `Copy`, and `Quickstart` / `Copy` / `New chat` footer). Captured at `1280×800` (`@1x`) with `?open=1&scopes=guides,templates&q=0&theme=light&static=1`.
