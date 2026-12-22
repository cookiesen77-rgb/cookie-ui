# Prompt · 验证码重新生成与复制条（Regenerate Code）

> 技法参考 Bencho Finds「Regenerate Code」（原设计 Moiz Arshi，https://bencho.dev/finds/moiz-regenerate-code）：只借鉴「圆角胶囊条、左到右字符扰动与模糊落定波、刷新图标弹簧整圈旋转、复制钮宽度弹簧展开为 Copied ✓ 与对勾描边、以及复制时验证码背后自左向右扫过的圆角选中高亮条」的结构与时序；初始码与双主题配色自拟，代码自写，MIT。

做一个居中摆放的圆角验证码操作条：左侧展示带连字符的 8 位大写字母数字码（默认 `K7M4-R9PX`），右侧并排「重新生成」与「复制」两颗图标按钮。点击重新生成时，刷新箭头顺时针弹簧旋转 `360°`，8 位字符切为淡灰快速随机扰动，再自左向右依次落定新字符并在落定瞬间播一次轻微上浮模糊聚焦波；点击复制（或点击验证码本身）时，验证码背后自左向右扫出一道圆角柔灰选中高亮条，同时复制按钮以弹簧横向展开并模糊切换为 `Copied ✓`（对勾描边绘出），停留约 `1.8s` 后自动收回为复制图标。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文、字符与按钮对比度均 ≥ 4.5:1。
- 固定步长（`dt = 1/240`）二阶弹簧 `a = k·(to − x) − c·v`，所有交互（刷新中点复制、复制态点刷新、连续点刷新）随时可打断并平滑重定向；`@media (prefers-reduced-motion: reduce)` 下移除模糊、旋转与弹性动画，直接切至终态。

## 结构、尺寸与图标
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 24px 16px;`。
- **主圆角条 `.code-pill`**：
  - `height: 56px; padding: 0 10px 0 16px; border-radius: 16px; display: inline-flex; align-items: center; gap: 10px; position: relative; max-width: 100%; user-select: none;`
  - 外壳通过内描边 + 轻投影与舞台区分，总宽随右侧复制钮弹簧宽度自然伸缩（空闲约 `280px`，复制展开约 `334px`）。
- **左侧验证码区 `.code-display`**：
  - `position: relative; display: inline-flex; align-items: center; padding: 6px 8px; border-radius: 9px; margin-left: -4px; cursor: pointer;`
  - **选中高亮底 `.code-highlight`**：`position: absolute; inset: 0; border-radius: 9px; background: var(--code-hl); transform-origin: left center; transform: scaleX(0); opacity: 0; pointer-events: none; z-index: 0;`。
  - **字符行 `.code-chars`**：`position: relative; z-index: 1; display: inline-flex; align-items: center; font: 500 20px/24px 'Inter', system-ui, sans-serif; font-variant-numeric: tabular-nums;`
    - 默认码 `K7M4-R9PX`（字符集 `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`，排除 `0/O/1/I`）。
    - 8 个字符各自放入固定宽度槽 `.char-slot`（`width: 17px; height: 24px; display: inline-flex; align-items: center; justify-content: center;`），防止扰动换字时整条左右晃动。
    - 中间连字符 `.code-dash`：`width: 14px; height: 24px; display: inline-flex; align-items: center; justify-content: center; font-weight: 400; color: var(--dash); transform: translateY(-0.5px);`（光学上提居中，不参与扰动）。
- **右侧按钮组 `.actions`**：`display: inline-flex; align-items: center; gap: 4px; margin-left: 4px;`。
  - 两颗原生 `<button type="button">` 均高 `36px`、`border-radius: 10px`、默认透明底、`color: var(--icon)`，`:focus-visible` 显示 `2px solid var(--focus)`、`outline-offset: 2px`，悬停切 `var(--btn-hover)`，按下 `scale(0.94)`。
  - **刷新钮 `.btn-regen`**：固定宽 `36px`，内置 `16×16` 自绘顺时针单弧刷新 SVG（`viewBox="0 0 20 20"`, `fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`：`M17.1 10a7.1 7.1 0 1 1-2.08-5.02L17.1 7` 与箭头 `M17.1 3.2V7h-3.8`）。
  - **复制钮 `.btn-copy`**：`overflow: hidden; position: relative;`，宽度由弹簧驱动（空闲 `36px` ↔ 展开约 `90px`，以 `.copy-done.scrollWidth` 实测为准，并在 `document.fonts.ready` 后重测一次）：
    - `.copy-idle`（`position: absolute; inset: 0; display: inline-flex; align-items: center; justify-content: center;`）：`16×16` 自绘双叠矩形复制 SVG（`viewBox="0 0 20 20"`, `stroke-width="1.7"`：`rect x="7" y="7" width="9" height="9" rx="2"` + `M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2`）。
    - `.copy-done`（`display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 0 12px; white-space: nowrap; font: 500 13.5px/18px 'Inter', system-ui, sans-serif; letter-spacing: -0.01em; color: var(--ink);`）：文字 `Copied` + `14×14` 对勾 SVG（`viewBox="0 0 14 14"`, `stroke-width="1.75"`, `M2.5 7.5 L5.6 10.6 L11.5 3.8`，`pathLength="14"`，光学微调 `translateY(0.25px)`）。

## 双主题精确配色
- **浅色主题**：
  - 舞台 `#f3f3f4`；焦点环 `#2231dd`。
  - 主圆角条 `#e9e9ec`，阴影 `inset 0 0 0 1px rgba(20, 21, 24, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)`。
  - 选中高亮底 `#dadade`；按钮悬停 `#dcdce0`、按下 `#d2d2d7`。
  - 主字符与 `Copied` `#141518`；扰动字符 `#5e616a`；连字符 `#737680`；图标静止 `#2c2e35`、悬停 `#141518`。
- **深色主题**（`prefers-color-scheme: dark`）：
  - 舞台 `#111113`；焦点环 `#8f98ff`。
  - 主圆角条 `#1e1f24`，阴影 `inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 4px 14px rgba(0, 0, 0, 0.36)`。
  - 选中高亮底 `#2f313a`；按钮悬停 `#2b2d35`、按下 `#343742`。
  - 主字符与 `Copied` `#f3f4f6`；扰动字符 `#9ca0ab`；连字符 `#808490`；图标静止 `#d4d6de`、悬停 `#ffffff`。

## 交互与动效时序
- **重新生成**：若正处于复制态则先收起复制钮；刷新箭头目标角 `+= 360°`（弹簧 `k = 260, c = 24`）；8 位字符立刻切至扰动色每 `42ms` 换字，延迟 `90ms` 起按左到右每格错峰 `65ms` 锁定为新字符，锁定瞬间播 `200ms` 聚焦波（`translateY(-3px) scale(1.06)` + `blur(2.6px)` + `opacity: 0.7` → 静止锐利 `opacity: 1`，`cubic-bezier(0.22, 1, 0.36, 1)`）。
- **复制反馈**：优先 `navigator.clipboard.writeText` 并降级至临时 `<textarea>`；复制钮宽度由弹簧（`k = 420, c = 36`）展开至 `.copy-done` 自然宽；`.copy-idle` 在 `140ms` 内 `scale(0.78) blur(3px)` 淡出，`.copy-done` 延迟 `40ms` 在 `220ms` 内从 `scale(0.88) blur(3px)` 淡入，对勾延迟 `90ms` 用 `280ms` 将 `stroke-dashoffset` 从 `14 → 0` 描出；`.code-highlight` 从左向右 `280ms` 扫满（`scaleX: 0 → 1`），停留 `340ms` 后 `420ms` 淡出；`1800ms` 后自动弹簧收缩回 `36px` 图标态。
- **快捷键与无障碍**：`R` 重新生成、`C` 复制当前码（忽略组合键与输入框），变更写入 `aria-live="polite"`。

## 截图与 URL 参数
- 封面截图使用视口 `640×400`（DPR 2 输出 `1280×800`）、`query: "?state=copied"`：定格在已复制高光瞬间——验证码 `K7M4-R9PX` 背后完整显示圆角灰底高亮条（`scaleX(1), opacity: 1`），复制钮展开显示 `Copied ✓`（对勾完整描出），不自动计时复位。
- 另支持 `?state=idle`（默认静止态）、`?state=scrambling`（定格在第 5 位字符模糊微跳、后 3 位扰动、刷新钮旋转 `165°` 且带悬停底的中段帧）与 `?code=XXXX-XXXX`。
