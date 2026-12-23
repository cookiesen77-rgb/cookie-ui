# Prompt

> 技法参考 Cue 组件 SiteFill Brand Autofill Card（https://www.cuedesign.space/?c=cue346），本文按公开预览实测数值重写，代码、品牌预设、文案与几何徽标 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片、零网络请求）：网站域名自动填充品牌档案卡片（`SiteFill Brand Autofill Card — Solaris`）。在 `#ececec` 浅灰舞台（深色 `#111114`）居中展示一张 `width: min(600px, 100%)` 的品牌设置卡片，输入域名并提交后，身份区与 8 个字段同步进入 `1.1s` 线性扫光骨架态，随后以 `210ms` 错峰逐格执行 `0.55s` 去模糊落地动画（`blur(6px) translateY(3px) -> none`）并淡入右侧 `detected` 徽标，未命中项切换为 `Not found, add it manually` 提示，色板支持逐个点击移除与一键 `Clear` 恢复：

1. **舞台、卡片与紧致视口适配**：
   - `.baf-backdrop`：`min-height: 100vh; display: grid; place-items: center; padding: 40px 16px; background: var(--baf-bg);`。
   - `.baf-card`：`width: min(600px, 100%); background: var(--baf-surface); border: 1px solid var(--baf-border); border-radius: 28px; overflow: hidden;`（`1440×900` 下 `600×826` 位于 `(420, 40)`）。
   - `.baf-body`：`padding: 28px 30px 26px;`；`.baf-foot`：`padding: 18px 30px; border-top: 1px solid var(--baf-border-foot); display: flex; align-items: center; justify-content: space-between; gap: 12px;`。
   - **矮桌面视口适配（`@media (max-height: 820px) and (min-width: 561px)`，适配 `1280×800` 封面完整含底栏，且不影响 `1440×900`）**：`.baf-backdrop { padding: 12px 16px; }`、`.baf-body { padding: 20px 30px 18px; }`、`.baf-url { margin-top: 16px; }`、`.baf-id { margin-top: 14px; }`、`.baf-fields { margin-top: 14px; gap: 12px 12px; }`、`.baf-foot { padding: 14px 30px; }`。
   - **窄屏（`@media (max-width: 560px)`，如 `390×844`）**：`.baf-backdrop { padding: 16px 12px; }`、`.baf-body { padding: 22px 18px 20px; }`、`.baf-url { padding-left: 14px; }`、`.baf-pill { padding: 12px 16px; font-size: 14px; }`、`.baf-fields { grid-template-columns: minmax(0, 1fr); }`、`.baf-foot { padding: 16px 18px; }`；4/4 视口零横向溢出。

2. **顶栏、URL 抓取胶囊与状态行**：
   - `.baf-top`：`height: 34px; display: flex; align-items: center; justify-content: space-between;`
     - `h2.baf-title`：**`Set up your brand`**，`font: 500 22px/26.4px var(--baf-font); letter-spacing: -0.44px; color: var(--baf-text);`。
     - `button.baf-x`：`34×34px; border-radius: 50%; color: var(--baf-muted);` 内置 `14×14` 细线 `×` SVG（`stroke-width="1.5"`），点击重置表单并将焦点移回域名输入框。
   - `p.baf-sub`：`margin-top: 6px; font: 400 15px/22.5px var(--baf-font); color: var(--baf-muted);` — 文案 **`Enter your website and we'll fill in the rest.`**。
   - `form.baf-url`：`margin-top: 22px; height: 53px; padding: 5px 5px 5px 18px; border-radius: 999px; background: var(--baf-subtle); display: flex; align-items: center; gap: 8px; border: 1px solid transparent;`（`:focus-within` 边色 `var(--baf-border-focus)`）。
     - `<input class="baf-url-input">`：`flex: 1; min-width: 0; border: 0; background: transparent; font: 400 16px/1.25 var(--baf-font);`，placeholder **`yourstudio.com`**。
     - `<button type="submit" class="baf-pill is-dark">`：`height: 43px; padding: 12px 20px; border-radius: 999px; background: var(--baf-text); color: var(--baf-text-inv); font: 500 15px/1 var(--baf-font); white-space: nowrap;` — 文案 **`Auto-fill now`**；抓取中 `disabled` 且 `opacity: 0.45`。
   - `.baf-status`（`role="status" aria-live="polite"`）：`margin-top: 10px; min-height: 18px; padding-left: 18px; font: 400 13px/18px var(--baf-font); color: var(--baf-muted);`。
     - 空输入提交时提示 `Try a domain like ` + 可点击下划线按钮 `solaris.studio`（点击自动填入并触发抓取）并将焦点留在输入框；
     - 抓取中：`Reading <domain>…`；
     - 完成后：`Filled 7 of 8 from <domain> · ` + 下划线按钮 `Clear`（`color: var(--baf-text); text-decoration: underline; text-underline-offset: 2px;`，点击重置并将焦点归还域名框，不丢回 `body`）；
     - 点击底栏 `Save & next` 后：`Saved. Ready for the next step.`。

3. **品牌身份预览行 `.baf-id`（`margin-top: 18px; height: 52px; display: flex; align-items: center; gap: 14px;`）**：
   - `.baf-logo`：`52×52px; border-radius: 50%; background: var(--baf-subtle); overflow: hidden; flex-shrink: 0;`。填充后注入 `52×52` 内联 SVG 徽标：`solaris.studio` 为深森绿圆底 `#1f3d2b` + 暖米色拱门（`M16 37V25C16 19.477 20.477 15 26 15C31.523 15 36 19.477 36 25V37H29.5V25.5C29.5 23.567 27.933 22 26 22C24.067 22 22.5 23.567 22.5 25.5V37H16Z` 填 `#e9d8b4`）+ 顶部珊瑚圆点（`cx="26" cy="16" r="4.5"` 填 `#f26b3a`）；另有 `wing`（`kestrel.io`）与 `ring`（`verve.co`）两套几何徽标。
   - `.baf-name`：`font: 500 18px/22px var(--baf-font); letter-spacing: -0.36px;`（空态灰占位 `Brand profile` `var(--baf-ph)`，填后实色 `Solaris`）。
   - `.baf-handle`：`font: 400 14px/18px var(--baf-font);`（空态 `var(--baf-ph)` `@handle`，填后 `var(--baf-muted)` `@solaris`）。
   - 抓取中（`.is-filling`）：Logo 与右侧显示 `52×52` 圆形骨架与两道圆角扫光条（`140×18px`、`90×12px`，`gap: 6px`）。

4. **8 字段网格 `.baf-fields`（`margin-top: 20px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px;`）**：
   - 每个字段 `.baf-f`：`display: flex; flex-direction: column; gap: 7px;`；`Tagline` 与 `Summary` 跨整行（`grid-column: 1 / -1`）。
   - 标签行 `.baf-label`：`height: 16px; display: flex; justify-content: space-between; align-items: center; font: 400 13px/16px var(--baf-font); color: var(--baf-muted);`，右侧 `<em class="baf-src">detected</em>`（`font-style: normal; color: var(--baf-badge); opacity: 0; transition: opacity 0.4s ease;`，命中项 `.is-got .baf-src { opacity: 1; }`）。
   - 控件 `.baf-ctrl`：`width: 100%; border-radius: 12px; border: 1px solid var(--baf-border); background: var(--baf-surface); color: var(--baf-text); font: 400 15px/22.5px var(--baf-font); padding: 11px 14px; transition: border-color 0.2s;`；单行 `height: 46.5px`，`<textarea rows="2">` `height: 69px; resize: none;`；占位字色 `var(--baf-ph)`。
   - 色板槽 `.baf-colors`：`height: 47px; padding: 0 12px; border-radius: 12px; border: 1px solid var(--baf-border); display: flex; align-items: center; gap: 8px;`；空态 3 枚 `24×24` 虚线圆（`border: 1px dashed var(--baf-border-dash)`），填后 3 枚可点击 `.baf-sw` 圆钮（`24×24`, `border: 1px solid rgba(127,127,127,0.22)`，点击移除对应色板，全移除退回 3 枚虚线圆）。
   - 底栏 `.baf-foot`：左次要胶囊钮 **`Reset`**（`.baf-pill`），右主胶囊钮 **`Save & next`**（`.baf-pill.is-dark`，抓取中 `disabled`）。

| # | 标签 | 空态占位 | `solaris.studio` 填充值 | 跨列 |
|---|---|---|---|---|
| 1 | `Brand name` | `Northstar Studio` | `Solaris` | 半行 |
| 2 | `Industry` | `Product studio` | `Product studio` | 半行 |
| 3 | `Tagline` | `Describe your work in one line` | `Interfaces and visual systems for independent teams.` | 整行 |
| 4 | `Summary` | `A short overview of what you build` | `Solaris crafts brand identities, interactive prototypes, and launch sites for growing product teams.` | 整行 |
| 5 | `Contact email` | `hello@yourstudio.com` | `hello@solaris.studio` | 半行 |
| 6 | `Social` | `@handle` | `@solaris` | 半行 |
| 7 | `Brand palette` | 3 枚虚线圆 | `#1f3d2b`, `#e9d8b4`, `#f26b3a` | 半行 |
| 8 | `Directory` | `work.site/company/…` | *(空，占位切换为 `Not found, add it manually`，无 `detected`)* | 半行 |

5. **离线预设与骨架→逐格去模糊落地时序**：
   - 内置 `solaris.studio`、`kestrel.io`、`verve.co` 三个虚构预设及任意域名确定性派生器（零网络请求）。
   - 提交后 `0ms` 全字段进入 `.is-filling`（`linear-gradient(90deg, var(--baf-shim-a) 0%, var(--baf-shim-b) 40%, var(--baf-shim-a) 80%); background-size: 200% 100%; animation: bafShim 1.1s linear infinite;`）；`1450ms` 身份区落地，随后 `1660ms` 起每 `210ms` 依次落地 8 项（`@keyframes bafLand`: `0.55s cubic-bezier(0.2, 0.7, 0.2, 1)`，`opacity: 0; filter: blur(6px); transform: translateY(3px)` → `1; blur(0); none`）；`3350ms` 完成解锁。纯 CSS 驱动、静止与 `?static=1` 严格 `0` 空转 `rAF`。

## 字体、双主题 Token 与门禁

- 顶部双语 MIT 注释注明 Cue `SiteFill Brand Autofill Card`（`https://www.cuedesign.space/?c=cue346`）。
- Google Fonts `<link>`（含 `preconnect` + `display=swap`）：`Inter:wght@400;500`，白名单回退 `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，页内 `.baf-sr-only` 预热 400/500 并调 `document.fonts.load`。
- 全部类名与变量严格使用 `.baf-*` / `--baf-*`。
- **浅色（默认）**：`--baf-bg: #ececec`、`--baf-surface: #ffffff`、`--baf-subtle: #f2f2f2`、`--baf-border: #e6e6e6`、`--baf-border-foot: #eeeeee`、`--baf-border-focus: #c1c1c1`、`--baf-border-dash: #d4d4d4`、`--baf-text: #111111`、`--baf-text-inv: #ffffff`、`--baf-muted: #8a8a8a`、`--baf-ph: #c8c8c8`、`--baf-badge: #b4b4b4`、`--baf-shim-a: #f4f4f4`、`--baf-shim-b: #e9e9e9`。
- **深色（`html[data-theme="dark"]` 或 `@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`）**：`--baf-bg: #111114`、`--baf-surface: #1a1a1f`、`--baf-subtle: #25252c`、`--baf-border: #2e2e36`、`--baf-border-foot: #27272f`、`--baf-border-focus: #5a5a68`、`--baf-border-dash: #464652`、`--baf-text: #f3f3f5`、`--baf-text-inv: #111114`、`--baf-muted: #9a9aa6`、`--baf-ph: #646472`、`--baf-badge: #858594`、`--baf-shim-a: #24242b`、`--baf-shim-b: #32323c`。
- 仅通过 `?theme=light|dark` 控制双主题，监听 `matchMedia('(prefers-color-scheme: dark)')` `change`；支持 `?state=idle|fetching|filled|saved`、`?domain=solaris.studio`、`?static=1`；`prefers-reduced-motion: reduce` 禁用扫光与模糊位移动画。
- **封面截图**：`1280×800 @1x`，`?state=filled&domain=solaris.studio&theme=light&static=1`。

English summary: A zero-dependency single-file HTML Brand Autofill Card (`Inter` 400/500 via Google Fonts, `.baf-*` / `--baf-*`, light `#ececec`/`#ffffff` and dark `#111114`/`#1a1a1f` themes, `?theme=light|dark`, `?state=idle|fetching|filled|saved`, `?domain=`, `?static=1`). A centered `min(600px, 100%)` card (`border-radius: 28px`, compact vertical rhythm at `max-height: 820px` so `1280×800` frames the full card including footer) pairs a `53px` pill domain bar (`yourstudio.com` + `Auto-fill now`) with a live status line, `52px` geometric SVG monogram identity preview (`Solaris` / `@solaris`), a 2-column 8-field grid (`Brand name`, `Industry`, full-width `Tagline` & `Summary`, `Contact email`, `Social`, clickable 3-swatch `Brand palette`, and `Directory`), and a `Reset` / `Save & next` footer. Submitting triggers a `1.1s` shimmer skeleton across all fields followed by `210ms`-staggered `0.55s` blur-to-sharp landing animations (`bafLand`), `detected` badges (`0.4s`), and a `Not found, add it manually` fallback on the 8th field, with zero idle `rAF`. Captured at `1280×800 @1x` with `?state=filled&domain=solaris.studio&theme=light&static=1`.
