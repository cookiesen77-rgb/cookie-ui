# Prompt

> 技法参考 Cue 组件 Dust Delete Confirm Row（https://www.cuedesign.space/?c=cue307），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：暗曜石质感危险删除确认流——居中单列展示顶部蓝色渐变圆形徽标 `V`、标题、两行说明与一条圆角连接行卡（`NV` / `NovaVault` / `4 jobs · 14 live queues` + 立体灰 `Delete` 按钮）。点击 `Delete` 打开磨砂遮罩上的 `458px` 圆角确认弹窗：内含一枚带微红内晕的 `64×64` 立体瓦片与会呼吸掀盖的红色垃圾桶 SVG（悬停或聚焦红色 `Delete` 确认钮时桶盖张大至 `30°`，按下确认时桶盖 `0.12s` 扣合并伴随瓦片顿震）、确认提问、危险红框警告条、三行影响说明盒与双立体倒角按钮（`Cancel` / 红色 `Delete`）。确认删除后按钮切换 `Deleting` 旋转加载态约 `950ms`，关窗后约 `300ms` 触发 2D Canvas 像素尘埃解体——将列表行从左至右化为数千粒确定性灰尘向右上飘散，最终平滑上浮切至空态并提供 `Connect broker` 恢复按钮以便循环重演。

## 字体、颜色与深/浅双主题

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;700`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased;`。
- 精确字号 / 字重 / 行高：
  - 顶部蓝色圆形徽标 `.dd-logo`：`20px / normal / 700`（文字 `V`）。
  - 页面标题 `.dd-h`：`20px / normal / 500`，`margin: 26px 0 8px; text-align: center;`。
  - 页面副文 `.dd-sub`：`14px / 1.5 / 400`，`max-width: 34ch; margin-bottom: 28px; text-align: center;`。
  - 列表行：头像 `.dd-av` `13px / 500`、标题 `.dd-name` `14px / 400`、副文 `.dd-meta` `12.5px / 400`（`margin-top: 2px`）、删除钮 `.dd-del` `13px / 500`。
  - 确认弹窗：头部标题 `.dd-hd h2` `14.5px / 400`、提问 `.dd-q` `14px / 400`、警告横幅 `.dd-alert` `14px / 400`、影响说明盒 `.dd-info` `13.5px / 1.32 / 400`、底部按钮 `.dd-btn` `14px / 400`。
- 默认深色主题（`:root` 与 `html[data-theme="dark"]`，严禁使用禁用变量前缀）：
  - `--page: #1a1a1c`、`--row: #202022`、`--row-border: #2a2a2c`、`--dlg: #1b1b1d`、`--dlg-border: #2a2a2c`、`--dlg-hd-line: #29292b`
  - `--fg: #e8e8ea`、`--fg-soft: #cfcfd2`、`--fg-q: #c9c9cc`、`--muted: #77777c`、`--info-fg: #8b8b90`
  - `--av-bg: #2b2b2e`、`--av-fg: #cfcfd2`、`--rule: #262628`
  - `--danger: #f04452`、`--danger-hi: #ff6b77`、`--alert-bg: #3a191c`、`--alert-border: #642127`
  - `--info-bg: #222224`、`--info-border: #2a2a2c`
  - `--close-bg: #151517`、`--close-hi: #222225`、`--close-border: #2c2c2f`、`--close-fg: #bdbdc0`
  - `--veil: rgba(10, 10, 12, 0.4)`（配合 `backdrop-filter: blur(6px)`）
  - 立体灰钮 `.dd-depth`：`background: linear-gradient(180deg, #313134 0%, #262628 100%); color: #ededef; box-shadow: inset 0 1px 0 rgba(255,255,255,0.09), inset 0 -1px 0 rgba(0,0,0,0.35), 0 0 0 1px #3a3a3e, 0 1px 1px rgba(0,0,0,0.5), 0 3px 8px -2px rgba(0,0,0,0.55);`
  - 立体红钮 `.dd-depth.is-red`：`background: linear-gradient(180deg, #e2283a 0%, #b5111f 100%); color: #ffffff; box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.25), 0 0 0 1px #8e0d19, 0 1px 1px rgba(0,0,0,0.5), 0 4px 10px -3px rgba(214,28,46,0.45);`
  - 红晕立体瓦片 `.dd-tile`：`background: radial-gradient(120% 90% at 50% 100%, rgba(240,68,82,0.16), rgba(240,68,82,0) 60%), linear-gradient(180deg, #202023, #161618); box-shadow: inset 0 1px 0 rgba(255,255,255,0.07), inset 0 -1px 0 rgba(0,0,0,0.4), 0 0 0 1px #2e2e31, 0 6px 14px -6px rgba(0,0,0,0.7);`
  - 蓝色圆形徽标 `.dd-logo`：`background: radial-gradient(circle at 35% 35%, #6aa6ff, #2a5fd8); color: #10203f;`
- 浅色主题变体（`html[data-theme="light"]` / `?theme=light`）：`--page: #f3f3f5`、`--row: #ffffff`、`--dlg: #ffffff`、`--fg: #18181b`、`--muted: #686870`、`--danger: #dc2638`、`--alert-bg: #fef2f2`、`--alert-border: #fecaca`、`--info-bg: #f7f7f9`、`--info-border: #e4e4e8`，灰钮切浅银立体渐变、瓦片切浅白微红晕立体盒。
- `:focus-visible` 焦点环：`outline: 1.5px solid var(--fg); outline-offset: 2px;`。

## 布局与精确几何（`800×500` 封面与 `1440×900` / `390×844` 零溢出）

- 页面舞台 `.dd-stage`：`min-height: max(560px, 100dvh); width: 100%; background: var(--page); display: flex; align-items: center; justify-content: center; padding: 40px 16px 70px; box-sizing: border-box;`
- 主列 `.dd-page`：`width: min(440px, 100%); display: flex; flex-direction: column; align-items: center;`
  - 顶部 `40×40` 圆形徽标 `V` + `Your connected brokers` + `Routing runs on these. Remove one to halt its jobs and clear its queues.`
  - 列表行 `.dd-row`：`width: 100%; min-height: 62px; display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 14px; background: var(--row); box-shadow: inset 0 0 0 1px var(--row-border);`
    - 头像 `.dd-av`：`34×34px; border-radius: 10px; background: var(--av-bg);`（`NV`）
    - 文本组（`min-width: 0; flex: 1;`）：`NovaVault` + `4 jobs · 14 live queues`
    - 删除按钮 `.dd-del`：`margin-left: auto; height: 32px; padding: 0 12px; border-radius: 9px; gap: 7px;`（`14×14` 垃圾桶 SVG + `Delete`）
- **确认弹窗 `.dd-dlg`**（`role="alertdialog"`, `aria-modal="true"`）：
  - `position: fixed; left: 50%; top: 50%; z-index: 51; width: min(458px, calc(100vw - 32px)); background: var(--dlg); border-radius: 22px; box-shadow: inset 0 0 0 1px var(--dlg-border), 0 24px 60px -16px rgba(0,0,0,0.62); transform: translate(-50%, -50%) scale(0.96); opacity: 0; pointer-events: none; transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;`
  - 打开态 `.is-open`：`transform: translate(-50%, -50%) scale(1); opacity: 1; pointer-events: auto;`（`800×500` 与 `1440×900` 下宽精确 `458px`、高约 `435.4px`，居中）。
  - 顶栏 `.dd-hd`：`display: flex; align-items: center; justify-content: space-between; padding: 14px 14px 14px 22px; border-bottom: 1px solid var(--dlg-hd-line);`，左 `Delete broker`，右 `30×30` 圆角 `8px` 关闭钮 `.dd-x`（`14×14` 叉号 SVG）。
  - 内容体 `.dd-bd`：`padding: 28px 26px 26px;`
    1. `.dd-tile`：`64×64px; margin: 0 auto; border-radius: 16px; display: grid; place-items: center;`，内置 `30×30` 红色描边垃圾桶 SVG（`stroke: var(--danger); stroke-width: 1.75; fill: none; overflow: visible;`，桶盖独立 `<g class="dd-lid">`）。
    2. 提问 `.dd-q`：`margin: 22px 0 20px; text-align: center;`——`Are you sure you want to proceed?`
    3. 分割线 `.dd-rule`：`height: 1px; background: var(--rule); margin: 0 0 18px;`
    4. 警告条 `.dd-alert`：`min-height: 31px; padding: 4px 10px; border-radius: 8px; gap: 8px; background: var(--alert-bg); box-shadow: inset 0 0 0 1px var(--alert-border); color: var(--danger);`——`18×18` 三角感叹号 SVG + `This removal cannot be reversed.`
    5. 影响盒 `.dd-info`：`margin-top: 13px; padding: 11px 16px 12px; border-radius: 8px; background: var(--info-bg); box-shadow: inset 0 0 0 1px var(--info-border); color: var(--info-fg); text-align: center;`——`This will halt all automated routing on your NovaVault broker: active jobs will be stopped, live queues and schedules cleared, activity logs erased.`
    6. 操作行 `.dd-acts`：`display: flex; justify-content: space-between; gap: 12px; margin-top: 27px;`
       - 取消钮 `.dd-cancel`：`width: 124px; height: 33px; border-radius: 9px;`（`.dd-depth`，文案 `Cancel`）
       - 确认钮 `.dd-ok`：`width: 141px; height: 33px; border-radius: 9px; gap: 8px;`（`.dd-depth.is-red`，默认 `17×17` 白色垃圾桶 SVG + `Delete`；提交中切 `13×13` 旋转加载环 + `Deleting` 并 `disabled`）。

## 三段微交互、尘埃解体与 URL 参数

- **垃圾桶盖微交互**：`.dd-lid` 设 `transform-origin: 20.2px 6.6px; transform-box: view-box;`；待机态 `3.2s` 周期窥视（`72%` `rotate(20deg) translateY(-0.6px)`、`86%` `5deg` 轻弹）；悬停/聚焦确认钮 `.is-wide` 时张大至 `rotate(30deg) translate(0.4px, -1.2px)`（`0.3s cubic-bezier(0.22,1,0.36,1)`）；点击确认 `.is-shut` 时 `0.12s` 扣合并让 `.dd-tile` 延迟 `0.1s` 执行 `0.32s` 顿震（`translateY(2px) scale(0.97)`）。
- **像素尘埃解体（2D Canvas）**：确认后 `Deleting` 约 `950ms` → 关窗 → 延迟 `300ms` 在行卡周围建固定定位 `<canvas>`（`left = rect.left - 80, top = rect.top - 160, width = rect.width + 240, height = rect.height + 224`），离屏 1:1 绘出行卡并按 `2px` 步进用确定性 PRNG 采样微尘，从左至右扫掠解体（`1.65s`）向右上方飘散渐隐，随后切至空态（`Connect a broker to begin routing` + `Connect broker` 恢复钮），焦点自动移交至恢复钮并用 `aria-live="polite"` 播报。
- **键盘与降级**：弹窗支持 `Tab` 焦点循环、`Escape` / 点击遮罩取消并归还焦点；`prefers-reduced-motion: reduce` 下停用桶盖循环与粒子飘散。
- **URL 定格参数**：`?state=row|dialog|dialog-hover|dust|empty`、`?progress=0.42`（配合 `state=dust`）、`?theme=dark|light`、`?static=1`（跳过入场过渡与桶盖循环动画）。封面截取采用 `800×500` + `?state=dialog&static=1`。

English summary: an obsidian dark destructive-delete confirmation flow (`Inter` 400/500/700) on `#1a1a1c` (`?theme=light` switches to `#f3f3f5`). The centered `440px` column shows a `40px` blue radial badge (`V`), heading (`Your connected brokers`), 2-line subtitle, and a `62px` row (`#202022`, `NV`, `NovaVault`, `4 jobs · 14 live queues`, depth-beveled `Delete` button). Clicking `Delete` opens a centered `458px`-wide `alertdialog` (`#1b1b1d`, `border-radius: 22px`, `inset 0 0 0 1px #2a2a2c`, `0 24px 60px -16px rgba(0,0,0,0.62)`) over a blurred veil (`rgba(10,10,12,0.4)`, `blur(6px)`): header (`Delete broker` + `30×30` close button), `64×64` red-underlit raised tile containing an animated `30×30` red trash SVG (idle lid peek, `30°` wide-open on hovering/focusing confirm, `0.12s` snap shut + tile thud on press), question (`Are you sure you want to proceed?`), hairline rule, red alert pill (`#3a191c`, `#642127` border, `18×18` warning icon, `This removal cannot be reversed.`), info box (`#222224`, 3-line NovaVault consequence copy), and `124×33` gray `Cancel` / `141×33` crimson depth `Delete` buttons. Confirming shows a `Deleting` spinner (`950ms`), closes the modal, disintegrates the row left-to-right into deterministic 2D Canvas pixel dust (`1.65s`), and transitions to an empty state with a `Connect broker` restore button. Supports keyboard focus trap, `Escape`, `prefers-reduced-motion`, zero overflow at `390×844`, and `?state=dialog&static=1` captured at `800×500`.
