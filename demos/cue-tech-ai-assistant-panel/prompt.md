# Prompt

> 技法参考 Cue 组件 Sliding AI Assistant Panel（https://www.cuedesign.space/?c=cue339），本文按公开预览实测数值重写，代码、品牌标、笔记正文、推荐提问与 AI 对话流均原创自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：侧滑式文档 AI 助手面板（`Sprint check-in — Sliding AI Assistant Panel`）。外舞台（`min-height: 100vh; padding: 24px; display: grid; place-items: center; background: var(--ap-outer)`）居中安放一块**直角** `1392×720px`（`width: 100%; max-width: 1392px; height: min(720px, calc(100vh - 48px)); border-radius: 0`）浅鼠尾草绿渐变画框 `.ap-frame`（浅色 `--ap-frame-bg: #e6ebe2`，叠加双层径向渐变 `radial-gradient(120% 90% at 85% 100%, #cfe0c2 0%, rgba(0,0,0,0) 60%), radial-gradient(90% 70% at 10% 0%, rgba(255,255,255,0.65) 0%, rgba(0,0,0,0) 55%)`），内部行容器 `.ap-row`（`padding: 28px; display: flex; flex-direction: row; width: 100%; height: 100%; position: relative`）承载左侧白底笔记卡与右侧滑出式 `400px` AI 助手面板：

1. **左侧笔记主卡 `<section class="ap-card ap-app">`（`flex: 1 1 auto; min-width: 0; height: 100%; background: var(--ap-card); border-radius: 22px; display: flex; flex-direction: column; overflow: hidden`）**：
   - 关闭面板时宽 `1336×664px`；打开面板时随右槽平滑挤让至 `928×664px`。
   - **顶栏 `.ap-bar`（`height: 60px; padding: 0 14px 0 22px; gap: 8px; border-bottom: 1px solid var(--ap-line); display: flex; align-items: center`）**：
     - 左侧：原创双错位圆角斜菱棱镜叶片品牌标 SVG（`viewBox="0 0 52 44"`, `22×18.6px`, `fill="currentColor"`）+ `margin-left: 6px` 面包屑 `Journal /`（`14px var(--ap-subtle)`）+ **`Sprint check-in`**（`14px 500 var(--ap-fg)`）；
     - 右侧（`margin-left: auto`）：保存状态 `• Saved`（`6×6px` 圆形绿点 `#3fae6a` + `13px var(--ap-subtle)`，`gap: 6px`，窄屏 `<= 500px` 隐藏）+ `36×36px` 侧栏开关钮 `.ap-toggle`（`border-radius: 11px; border: 1px solid var(--ap-border)`，内含 `18×18` 侧栏布局图标；打开态填 `background: var(--ap-btn-bg); border-color: var(--ap-btn-bg); color: var(--ap-fg)`）。
   - **正文区 `.ap-main`（`flex: 1; overflow-y: auto`）**：
     - 居中文档列 `.ap-doc`（`max-width: 588px; margin: 0 auto; padding: 64px 24px 40px`；移动端 `padding: 40px 24px`）：
       - 日期 `Tuesday, October 14`（`13px / 19.5px var(--ap-subtle)`）；
       - 标题 `<h1>` `Sprint check-in`（`margin: 10px 0 18px; font-size: 34px; line-height: 40.8px; font-weight: 400; letter-spacing: -0.8px`）；
       - 3 段原创正文（`15.5px / 26.35px; color: var(--ap-body); margin: 0 0 18px; border-radius: 6px; transition: background 1.2s ease`）：
         1. `This week we folded the onboarding flow into a single screen. Early numbers look steady: more teams finish setup, and fewer write in asking where to start.`
         2. `Two items slipped. The CSV export needs another four days, and the updated usage page is waiting on final copy. Neither holds up the launch.`
         3. `Next week the focus is filtering. We'll begin with the views teams open most, and keep the initial release lean.`

2. **右侧滑出槽 `.ap-slot` 与 AI 助手面板 `<section class="ap-card ap-panel">`（核心动效：width 挤让 + translateX 滑入同步联动）**：
   - **桌面（`> 820px`）**：
     - `.ap-slot`：`flex: 0 0 auto; width: 0; height: 100%; position: relative; transition: width 0.52s cubic-bezier(0.3, 0.7, 0.2, 1)`；打开态 `.ap-open .ap-slot` 展开为 `width: 408px`（含左侧 `8px` 缝隙 + `400px` 面板宽）。
     - `.ap-panel`：`position: absolute; top: 0; right: 0; width: 400px; height: 100%; background: var(--ap-card); border-radius: 22px; display: flex; flex-direction: column; overflow: hidden; opacity: 0; transform: translateX(24px); visibility: hidden; pointer-events: none; transition: transform 0.52s cubic-bezier(0.3, 0.7, 0.2, 1), opacity 0.3s ease, visibility 0s linear 0.52s`；打开态变为 `opacity: 1; transform: translateX(0); visibility: visible; pointer-events: auto`。
   - **窄屏（`<= 760px`，含 `390×844`）**：`.ap-row` `padding: 10px`，`.ap-slot` 改为绝对覆盖 `inset: 10px; width: auto`，`.ap-panel` 占满 `width: 100%` 覆顶滑入；中等宽度 `761px–820px`（含 `800×600`）调整面板宽 `336px` 或覆顶，严保 `scrollWidth <= clientWidth`。

3. **AI 助手面板内部结构**：
   - **面板顶栏 `.ap-ph`（`height: 60px; padding: 0 12px 0 22px; gap: 2px; display: flex; align-items: center`）**：
     - 标题（`flex: 1; font-size: 17px; line-height: 25.5px; font-weight: 500; letter-spacing: -0.2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap`）：空会话显 `New chat`，发问后切换为首条提问标题（如 `Summarize this for the team`）。
     - 右侧两枚 `32×32px` 按钮（`border-radius: 9px`）：新建对话（铅笔图标）+ 关闭面板 `×`（带 `background: var(--ap-chip)`）。
   - **对话流 `.ap-feed`（`flex: 1; overflow-y: auto; padding: 8px 20px 20px`）**：
     - **空态 `.ap-empty`**：品牌几何标 + `<h2>Ask about this note</h2>`（`21px / 28px 400`）+ 3 枚箭头推荐提问钮 `.ap-sug-btn`（`padding: 7px 0; gap: 8px; font-size: 14.5px; color: var(--ap-sug)`）：
       1. `→ Summarize this for the team`
       2. `→ Tighten the wording`
       3. `→ What is still open?`
     - **已回复回合 `.ap-turn`**：
       - 右对齐深色胶囊用户气泡（`background: var(--ap-bubble-bg); color: var(--ap-bubble-fg); padding: 10px 18px; border-radius: 22px; font-size: 14.5px; line-height: 21px`）：`Summarize this for the team`（新发送时其上方也可带已附上下文胶囊）；
       - 元信息行 `.ap-meta`（`margin-top: 20px; display: flex; align-items: center; justify-content: space-between; font-size: 13.5px; color: var(--ap-muted)`）：左可点击折叠按钮 `Thought for 2 seconds >`（展开 2 条简明推理步骤），右 `• 3 sources`（点击让左侧 3 段正文闪现 `1.2s` 浅绿高亮 `var(--ap-highlight)`）；
       - AI 回答区 `.ap-ans`（`margin-top: 10px; display: flex; gap: 12px`）：左 `20×17px` 品牌几何标 + 右 `14.5px / 23.2px` 结构化总结（**不要用 `<ol>` 导致序号重复**，直接用 `<p>` 引语后接三组 `<h4>` 小标题 + 独立 `<p>` 正文，`h4` 上距 `14px`、`font-weight: 500`、`color: var(--ap-fg)`，其下 `<p>` 上距 `2px`、`color: var(--ap-body)`，不加破折号）：
         - 引语 `<p>`：`A strong sprint overall. Three points stand out:`
         - `<h4>` `1. Onboarding is cleaner` / `<p>` `It is one screen now, more teams finish setup, and fewer write in asking where to start.`
         - `<h4>` `2. Two items slip slightly` / `<p>` `CSV export and usage copy need a few extra days, neither holds up the launch.`
         - `<h4>` `3. Filtering is next` / `<p>` `Starting with the views teams open most, kept lean for the initial release.`
       - 操作条 `.ap-acts`（`margin: 12px 0 0 28px; display: flex; align-items: center; gap: 2px; color: var(--ap-muted)`）：复制（点击切对勾）、赞、踩、重新生成 + `1×14px` 竖线 + **`Insert into note`**（点击向左侧笔记末尾插入总结段落并触发 `1.2s` 高亮与 `Saving... → Saved` 更新）。
   - **底部输入盒外框 `.ap-boxw`（`padding: 0 12px 12px; position: relative`）**：
     - 两个向上弹出的菜单 `.ap-menu`（`bottom: calc(100% + 6px); left: 12px; width: 220px; border-radius: 14px; padding: 6px; border: 1px solid var(--ap-border); background: var(--ap-card); transition: opacity 0.18s ease, transform 0.18s ease`）：
       - 模型菜单：`Fast`（`Quick answers`，默认对勾选中）与 `Thorough`（`Thinks longer, reads more`）；
       - 上下文菜单：`Sprint check-in`（`Journal · 3 paragraphs`，已附加态）与 `release-brief.pdf`（`PDF · 4 pages`，点击可追加为第 2 枚胶囊）。
     - 输入盒 `.ap-box`（`border-radius: 18px; padding: 12px; border: 1px solid var(--ap-border-box); display: flex; flex-direction: column; gap: 12px`）：
       - 上下文胶囊 `.ap-att`（`background: var(--ap-chip); border-radius: 14px; padding: 9px 22px 9px 10px; gap: 10px; position: relative; display: inline-flex; align-items: center`）：`30×30` 白底圆角 `9px` 文档图标盒 + 两行字（**`Sprint check-in`** `14px 500` / `Journal · 3 paragraphs` `12.5px var(--ap-muted)`）+ 右上角 `18×18` 圆形白底 `×` 移除钮；
       - `<textarea placeholder="Ask about this note...">`（`font-size: 14.5px; line-height: 21.75px`，Enter 提交、Shift+Enter 换行、带 `isComposing` 保护）；
       - 底控制行 `.ap-brow`（`height: 32px; display: flex; align-items: center; gap: 10px`）：`• Fast` 模型按钮（`height: 32px; padding: 0 12px; border-radius: 10px; border: 1px solid var(--ap-border); font-size: 13.5px; gap: 7px`，前置 `8×8` 圆点）+ `1×16px` 竖线 + `32×32` `+` 加号钮 + 右对齐 `32×32` 发送/停止钮（`border-radius: 10px; background: var(--ap-btn-bg); color: var(--ap-disabled)`，可发送或思考中切深底反色）。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect` + `display=swap`）：`Inter:wght@400;500`。
- `--ap-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名前缀 `.ap-*`、变量前缀 `--ap-*`；严禁 `--ink*`/`--toast*`；仅读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 事件（严禁 `?scheme=`）。
- **浅色（默认）**：`--ap-outer: #f3f3f2`、`--ap-frame-bg: #e6ebe2`、`--ap-card: #ffffff`、`--ap-chip: #f4f4f2`、`--ap-btn-bg: #f1f1ef`、`--ap-bubble-bg: #2b2b2b`、`--ap-bubble-fg: #ffffff`、`--ap-fg: #161616`、`--ap-body: #3a3a3a`、`--ap-sug: #55554f`、`--ap-muted: #8d8d86`、`--ap-subtle: #9b9b9b`、`--ap-disabled: #b5b5ae`、`--ap-line: #f0f0ee`、`--ap-border: #ececea`、`--ap-border-box: #dcdcd7`、`--ap-div: #e6e6e2`、`--ap-saved-dot: #3fae6a`、`--ap-highlight: rgba(163, 209, 145, 0.28)`。
- **深色（`html[data-theme="dark"]` 或系统深色）**：`--ap-outer: #0d0e0d`、`--ap-frame-bg: #151a15`、`--ap-card: #191a19`、`--ap-chip: #232523`、`--ap-btn-bg: #262826`、`--ap-bubble-bg: #ecece8`、`--ap-bubble-fg: #161616`、`--ap-fg: #f1f1ee`、`--ap-body: #c9cac4`、`--ap-sug: #a8a9a1`、`--ap-muted: #8c8e85`、`--ap-subtle: #8c8e85`、`--ap-disabled: #5d5f58`、`--ap-line: #252725`、`--ap-border: #2c2f2c`、`--ap-border-box: #353835`、`--ap-div: #2d302d`、`--ap-saved-dot: #4ade80`、`--ap-highlight: rgba(74, 222, 128, 0.16)`。

## 响应式、URL 参数与无障碍

- **URL 参数**：`?open=1`、`?reply=1`（打开面板并定格展示第 1 条推荐提问的已完成回复回合）、`?menu=model|context`、`?theme=light|dark`、`?static=1`。
- **封面截图**：`1280×800`（`@1x`）搭配 `?open=1&reply=1&theme=light&static=1`。
- **键盘与性能**：打开面板自动聚焦输入域，关闭或按 `Escape` 依次收起菜单/面板并把焦点归还给 `.ap-toggle`；`prefers-reduced-motion: reduce` 移除滑动与打字延迟；全程纯 CSS 过渡，静止与 `?static=1` 严格 `0` 空转 `rAF`；4/4 视口（`1440×900` / `1280×800` / `800×600` / `390×844`）双主题零横向溢出。

English summary: A zero-dependency single-file HTML Sliding AI Assistant Panel (`Inter` 400/500 via Google Fonts, `.ap-*` / `--ap-*`, light sage `#e6ebe2`/`#ffffff` and dark `#151a15`/`#191a19` themes). Inside a centered `1392×720` sage-gradient frame (`padding: 28px`), a `border-radius: 22px` note card (`Journal / Sprint check-in`, green `• Saved`, `36×36` toggle button, `34px` heading, 3 original paragraphs) smoothly narrows from `1336px` to `928px` as a `408px` slot (`width 0.52s cubic-bezier(0.3, 0.7, 0.2, 1)`) slides in a `400px` AI panel card (`translateX(24px) → 0`, `opacity 0 → 1`; full overlay on `<= 760px`). The panel features a `60px` header (`New chat` / prompt title, compose & close buttons), empty-state suggestions, completed conversation turns (dark `#2b2b2b` user bubble, collapsible `Thought for 2 seconds >`, `• 3 sources` note-highlight trigger, dual-prism brand mark + structured 3-point summary, Copy/Thumbs/Regenerate + `Insert into note`), and a bottom composer box with removable `Sprint check-in` context chip, `• Fast`/`Thorough` model popover, `+` context popover (`release-brief.pdf`), and send/stop button. Captured at `1280×800` (`@1x`) with `?open=1&reply=1&theme=light&static=1`.
