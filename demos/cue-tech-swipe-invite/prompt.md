# Prompt

> 技法参考 Cue 组件 Swipe To Join Invite（https://www.cuedesign.space/?c=cue364），本文按公开预览实测数值重写，代码与 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带顶部双色调胶囊切换器（`Cobalt` / `Amber`）的手机比例霓虹边缘邀请确认卡（`Harborline Lab`）。卡片以 `380:820` 竖屏比例与 `container-type: inline-size` 等比缩放（内部单位 `--u: calc(100cqw / 380)`），底部（待机态）与四周（成功态）由 4 层叠加的 `conic-gradient` 边框蒙版与 `mix-blend-mode: plus-lighter` 构成缓缓摇曳的霓虹边缘光晕。卡内自上而下排布眉标 `Invitation`、带光环与原创内联 SVG 人物头像的主头像、邀请主副标题、3 枚叠放原创 SVG 团队小头像、6 格免边框邀请码输入区（默认已验证 `4 M 8 - R T 6`，支持真实键入、清空、错误抖动与一键 `Paste`）、底部扫光滑动接受轨道（支持跟手拖拽、78% 武装态与弹簧回弹，以及键盘确认）；滑动接受后进入约 `2.1s` 的光云羽流 + 柔焦冲天箭头上升加入态，随后以光环扩散、全周光边渐亮、镜片色散收焦与渐变对勾绘入呈现加入成功页，点击 `Open workspace` 可重置复演。

## 字体与双主题 / 双色调色值

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600`。
- 统一字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，开启 `-webkit-font-smoothing: antialiased;`。
- 全部采用语义 CSS 自定义属性；所有外部图片与外链头像均禁用，头像全用原创几何人物内联 SVG 绘制。
- **外页面与顶部切换器双主题**：
  - 浅色（默认及 `html[data-theme="light"]`）：`--page-bg: #ececef`、`--toggle-bg: #ffffff`、`--toggle-border: #e2e2e7`、`--toggle-muted: #6b6f7b`、`--toggle-hover: #17181a`。
  - 深色（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）：`--page-bg: #0e0f14`、`--toggle-bg: #181a24`、`--toggle-border: #2a2e3f`、`--toggle-muted: #9a9fb2`、`--toggle-hover: #f2f3f8`。
- **卡片内部双色调**（`data-accent="cobalt|amber"`）：
  - **Cobalt（默认）**：`--card-bg: #05061a`、切换滑块 `linear-gradient(135deg, #6a86ff 0%, #3141ff 100%)`、色点 `linear-gradient(135deg, #8aa0ff, #3141ff)`、`--glow-rgb: 150, 170, 255`、`--p2-rgb: 70, 95, 255`、`--accent-knob: #4b5cff`、锐利光边锥形渐变色标 `#dfe4ff, #b4bcff, #c4b8ff, #eeeaff, #ffffff, #ebe6ff, #8fa6ff, #3d8bff, #7f95ff, #dfe4ff`、外晕锥形渐变色标 `#7d93ff, #6a5cff, #8a6cff, #a99bff, #d6d0ff, #9b84ff, #3b6bff, #1f6dff, #3a5cff, #7d93ff`。
  - **Amber**：`--card-bg: #0e0705`、切换滑块 `linear-gradient(135deg, #ffb066 0%, #ff5a14 100%)`、色点 `linear-gradient(135deg, #ffc08a, #ff5a14)`、`--glow-rgb: 255, 170, 110`、`--p2-rgb: 255, 120, 48`、`--accent-knob: #e8590c`、锐利光边锥形渐变色标 `#ffe6cc, #ffbf8a, #ffa463, #ffdcbe, #fff5ec, #ffd2aa, #ff9447, #ff6b1f, #ff9a55, #ffe6cc`、外晕锥形渐变色标 `#ffab6b, #ff7a2b, #ff9447, #ffb276, #ffd4ad, #ff9a52, #ff6a1c, #f04f12, #ff7a33, #ffab6b`。

## 布局、精确几何与状态结构（`1280×800` 封面与 `1440×900` / `390×844` 零溢出）

- 页面容器 `.si-page`：`min-height: 100vh; min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--page-bg);`
- 纵向列 `.si-col`：`display: flex; flex-direction: column; align-items: center; gap: 14px; width: 100%;`
- 顶部双色调切换器 `.accent-tog`（`role="radiogroup"`，`218×44`）：`padding: 4px; border-radius: 999px; background: var(--toggle-bg); border: 1px solid var(--toggle-border); display: grid; grid-template-columns: 1fr 1fr; position: relative;`
  - 滑块 `.accent-thumb`：`top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); border-radius: 999px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.35); transition: transform 0.5s cubic-bezier(0.3, 1.15, 0.45, 1), background 0.45s ease;`
  - 两个选项钮 `Cobalt` / `Amber`：`height: 34px; min-width: 104px; padding: 0 16px; gap: 8px; font: 500 13.5px/1;`；各带 `10×10` 圆形色点（选中变白并 `scale(0.8)`）。
- 手机卡片 `.invite-shell`：`width: min(380px, 100%, calc((100svh - 90px) * 0.4634)); aspect-ratio: 380 / 820; border-radius: 12.1% / 5.61%; overflow: clip; background: var(--card-bg); color: #fff; position: relative; isolation: isolate; container-type: inline-size; --u: calc(100cqw / 380);`
  - **4 层霓虹边缘辉光**（`.glow-foot` 待机态底部蒙版 `linear-gradient(to top, #000 0%, #000 7%, transparent 23%)`；`.glow-edge` 成功态全周显影）：由 `@property --edge-a` 驱动 `-24deg ↔ 24deg` `7s ease-in-out infinite alternate` 摇曳，内含 3 层 `mix-blend-mode: plus-lighter` 模糊环（`blur(20u)/pad 22u/op 0.85`、`blur(10u)/pad 10u`、`blur(4u)/pad 7u`）加 `3.5u` 锐利内边线（`mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)`）。
  - **大气光云 Canvas**（`.vapor-cv`）：外扩 `14u`，`filter: blur(3.5u)`，在拖拽和上升加入阶段绘制柔和体积光云羽流。
  - **眉标** `.invite-head`：`top: 6.4%; font: 500 12.5u; color: rgba(255,255,255,0.82);` 文案 `Invitation`。
  - **身份与邀请码区** `.invite-who`：`top: 15%; left: 16u; right: 16u; display: flex; flex-direction: column; align-items: center;`
    - 主头像 `.avatar-hero`：`92u × 92u`，外环锥形亮边（`padding: 2.6u`）+ 背光 `.avatar-halo`（`inset: -40u`，`4s` 呼吸）+ 内圈 `3u solid #070916` 描边包覆原创双色几何人物 SVG（Sora）。
    - 主标题：`Sora invited you`（`margin-top: 20u; font: 600 24u/1.2; letter-spacing: -0.015em`）。
    - 副标题：`to join <b>Harborline Lab</b> as <b>Designer</b>`（`margin-top: 6u; font: 400 14u; color: rgba(255,255,255,0.62)`，`b` 为 `#fff; font-weight: 500`）。
    - 团队行：`margin-top: 14u; gap: 8u; font-size: 12.5u; color: rgba(255,255,255,0.6)`，左端 3 枚叠放原创 SVG 人物头像（`22u × 22u`，`margin-left: -7u`，`border: 2u solid var(--card-bg)`）+ `14 members`。
    - 邀请码区 `.code-panel`：`width: 330u; margin-top: 26u; padding: 16u 0 14u;`
      - 顶行左 `Invite code`（`12u`），右 `Paste` 胶囊钮（`background: rgba(255,255,255,0.08)`，一键填入 `4M8RT6`）。
      - 6 格无框字母槽 `.code-slots`：`gap: 4u; margin-top: 14u`，每格 `34u × 44u`，`font: 500 30u`，第 4 格 `margin-left: 18u` 且左绘 `8u × 2u` 短横线；空格显 `6u` 圆点，当前光标格显 `2u × 28u` 强调色闪烁竖线；默认显示 `4 M 8 - R T 6`。内嵌透明 `<input maxlength="6">` 支持真实输入；输满 6 位且非 `000000` 显示 `Code verified · Harborline Lab`（强调色），输入 `000000` 横向抖动 `0.42s` 显示 `Code not recognized — try again`，不足 6 位显示 `Enter your invite code`。
  - **底缘提示** `.slide-hint`：`bottom: 108u; font: 500 15u;` 就绪态白色 `Code verified — slide to claim your seat`，未就绪态半透明 `Enter the code, then slide to join`。
  - **滑动接受轨道** `.slide-track`：`left: 18u; right: 18u; bottom: 34u; height: 56u; border-radius: 999px; background: rgba(255,255,255,0.07); border: 1u solid rgba(255,255,255,0.12);`（未就绪 `opacity: 0.4`，就绪 `opacity: 1`）：
    - 进度填充 `.slide-fill`（强调色渐变）、居中扫光文字 `Slide to accept`（2.4s 扫光，拖过 78% 变 `Release to join`）与白色 `46u × 46u` 圆形滑钮 `.slide-knob`（内嵌右箭头 SVG，跟手拖动并增强光晕，未达阈值 `0.5s cubic-bezier(0.3, 1.4, 0.5, 1)` 弹性归位）。
  - **提交上升态（~2.1s）**：邀请信息与滑轨模糊退场，`Joining Harborline Lab` 流光浮现于 `top: 30%`，三层柔焦发光向上箭头与尾迹冲天升起。
  - **加入成功态**：中心扩散光环 `1.35s` + 全周光边渐亮 `1.1s` + 色散收焦入场 `1.3s`：渐变描边对勾 SVG 绘入 + `Welcome to<br>Harborline Lab` + 3 枚 `34u` 团队 SVG 头像 + `You joined as <b>Designer</b>` + 白色胶囊钮 `Open workspace`（点击重置）。

## 交互、无障碍与 URL 参数

- 键盘支持：双色调 `radiogroup` 支持左右方向键；邀请码真实打字/退格/粘贴；滑钮聚焦后按 `Enter`、`Space` 或 `ArrowRight` 可直接完成加入；所有控件具清晰 `:focus-visible` 轮廓。
- `@media (prefers-reduced-motion: reduce)`：禁用摇曳、呼吸、扫光与色散，滑动提交直达成功态。
- URL 参数：`?accent=cobalt|amber`、`?state=idle|empty|joined`、`?theme=light|dark`、`?static=1`。封面截图采用 `1280×800` + `?accent=cobalt&state=idle&theme=light&static=1`。

English summary: a single-file HTML swipe-to-join mobile invite card (`Inter` 400/500/600 via Google Fonts) topped by a `218×44` `Cobalt` / `Amber` pill toggle (`#ececef` light / `#0e0f14` dark page). The `380:820` phone card (`width: min(380px, 100%, calc((100svh - 90px) * 0.4634))`, `border-radius: 12.1% / 5.61%`, `container-type: inline-size`, `--u: calc(100cqw / 380)`) pairs a dark luminous interior (`#05061a` Cobalt / `#0e0705` Amber) with a 4-layer swaying `conic-gradient` `plus-lighter` rim glow (bottom-masked in idle, full perimeter when joined) and a 2D Canvas atmospheric vapor plume. Inside are `Invitation`, a `92u` haloed original inline SVG avatar for Sora, `Sora invited you`, `to join Harborline Lab as Designer`, 3 overlapping original SVG team avatars (`14 members`), a 6-slot frameless invite code input (`4 M 8 - R T 6`, with `Paste`, live validation, and shake error for `000000`), `Code verified — slide to claim your seat`, and a `56u` shimmering `Slide to accept` track with a draggable `46u` circular knob (78% armed threshold, spring snap-back, keyboard activation). Accepting launches a glowing upward chevron + vapor cloud (`Joining Harborline Lab`) and resolves into a lens-focus welcome screen (`Welcome to Harborline Lab`, animated gradient checkmark, team avatars, `Open workspace` reset). Captured at `1280×800` with `?accent=cobalt&state=idle&theme=light&static=1`.
