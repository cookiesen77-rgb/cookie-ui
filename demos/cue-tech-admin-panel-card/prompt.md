# Prompt

> 技法参考 Cue 组件 Split Admin Menu Button（https://www.cuedesign.space/?c=cue351），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：居中锚定的黑曜分体胶囊按钮（`Workspace | ^`），点击右侧箭头展开一枚 `300px` 宽、四区块错峰浮现的黑曜圆角浮层菜单卡。卡片包含头部身份说明与胶囊 CTA（`Launch console ↗`）、带白色弹性圆形滑块的三态主题切换器（`Light / Dark / System`，实时驱动整页浅 `#ffffff` / 深 `#0f0f10` 舞台背景色切换与深底胶囊描边）和圆形音效开关、4 条带单枚弹簧过冲磁吸高亮块的导航链接（含外链箭头与 `• New` 标记），以及底部次链接行（`Support` / `Sign out`）。

## 字体、颜色与页面级双主题

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased;`。
- 精确字号 / 字重 / 行高 / 字距：
  - 分体主按钮 `.split-main`：`15px` / `500` / `line-height: 15px`（`1`）/ `letter-spacing: -0.15px`（`-0.01em`）。
  - 面板标题 `.panel-title`：`15px` / `600` / `line-height: 19.5px`（`1.3`）。
  - 面板副标题 `.panel-desc`：`14px` / `400` / `line-height: 20.3px`（`1.45`）。
  - 胶囊 CTA `.panel-cta`：`14px` / `500` / `line-height: 14px`（`1`）。
  - 主题行标签 `.theme-label`：`14px` / `500` / `line-height: 14px`（`1`）。
  - 导航行 `.nav-row`：`15px` / `500` / `line-height: 15px`（`1`）；行内 `.nav-tag`（`• New`）：`13px` / `400` / `line-height: 13px`（`1`）。
  - 底部次链接 `.foot-link`：`13px` / `500` / `line-height: 13px`（`1`）。
- 颜色 Token（严禁使用 `--ink-*` 变量名，统一用 `--bg` / `--surface` / `--fg` / `--fg-rgb` / `--muted` 等）：
  - 浅色舞台（`data-theme="light"`）：`--bg: #ffffff`，分体胶囊内描边 `inset 0 0 0 1px rgba(255, 255, 255, 0)`。
  - 深色舞台（`data-theme="dark"`，或 `@media (prefers-color-scheme: dark)` 匹配系统偏好）：`--bg: #0f0f10`，分体胶囊内描边 `inset 0 0 0 1px rgba(255, 255, 255, 0.14)`。舞台背景切换带 `transition: background-color 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);`。
  - 黑曜分体按钮与面板保持统一深黑质感：`--surface: #0d0d0e`、`--fg: #ffffff`、`--muted: #9b9ba2`、区块分隔线 `rgba(255, 255, 255, 0.08)`、面板外环 `inset 0 0 0 1px rgba(255, 255, 255, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.06)`、CTA 底色 `rgba(255, 255, 255, 0.10)`（内环 `inset 0 0 0 1px rgba(255, 255, 255, 0.10)`）、控件轨道/声音按钮/磁吸高亮底色 `rgba(255, 255, 255, 0.07)`、主题白色滑块 `#f4f4f5`（内部选中图标 `#0d0d0e`）。

## 布局与精确几何（`960×600` 封面与 `1440×900` / `390×844` 零溢出）

- 舞台容器 `.split-backdrop`：`min-height: 100vh; min-height: 100dvh; width: 100%; background: var(--bg); padding: 64px 24px; box-sizing: border-box;`
- 锚定区 `.split-stage`：`display: flex; justify-content: center; padding-top: 12vh;`
  - 短视口封面适配：`@media (max-height: 700px) { .split-backdrop { padding: 24px; } .split-stage { padding-top: 20px; } }`，使总高 `510px` 的按钮与展开面板在 `960×600` 封面视口中垂直居中且上下留白均衡（不影响 `1440×900` 与 `390×844`）。
- 锚点包裹 `.split-wrap`：`position: relative; display: inline-block;`
- **分体胶囊按钮 `.split-btn`**（总高 **`44px`**，`border-radius: 999px; display: inline-flex; align-items: stretch; background: var(--surface);`）：
  - 左主按钮 `.split-main`（文案 `Workspace`）：`height: 44px; padding: 0 18px 0 22px; border-radius: 999px 0 0 999px; display: inline-flex; align-items: center; color: #ffffff; background: transparent; border: 0; cursor: pointer;`
  - 竖分隔线 `.split-sep`：`width: 1px; height: 28px; margin: 8px 0; background: rgba(255, 255, 255, 0.18); flex-shrink: 0;`
  - 右展开按钮 `.split-chev`：`width: 46px; height: 44px; border-radius: 0 999px 999px 0; display: grid; place-items: center; color: #ffffff; background: transparent; border: 0; cursor: pointer;`；内部 `16×16` 描边尖括号 SVG（`stroke-width="1.6"`, `stroke-linecap="round"`, `stroke-linejoin="round"`），展开时旋转 `180deg`（`0.34s cubic-bezier(0.16, 1, 0.3, 1)`，即朝上 `^`）。
- **浮层菜单卡 `.split-panel`**（`role="dialog"`, `aria-label="Workspace menu"`）：
  - `position: absolute; top: calc(100% + 10px); left: 50%; width: 300px; max-width: calc(100vw - 32px); padding: 6px; border-radius: 24px; background: var(--surface); color: var(--fg); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.06); box-sizing: border-box;`
  - 展开态 `.is-open`：`opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0) scale(1);`；收起态：`opacity: 0; visibility: hidden; pointer-events: none; transform: translateX(-50%) translateY(-6px) scale(0.94);`；过渡 `opacity 0.22s, transform 0.34s cubic-bezier(0.16, 1, 0.3, 1)`。
  - 4 个自上而下区块（展开时按 `0.03s / 0.07s / 0.11s / 0.15s` 错峰浮现）：
    1. **头部 `.panel-intro`**（`padding: 14px 14px 16px;`）：
       - 标题 `Workspace owner`
       - 副标题 `Control team access, quotas and releases from one menu.`（`margin-top: 6px; color: var(--muted);`，自然折成 2 行）
       - 胶囊 CTA `Launch console` + `16×16` 描边右上箭头 SVG（`margin-top: 14px; width: 100%; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; gap: 6px; background: rgba(255,255,255,0.1); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1); color: #ffffff; text-decoration: none;`）。
    2. **主题与音效行 `.panel-theme-row`**（总高 **`60px`**，`padding: 10px 8px 10px 14px; display: flex; align-items: center; gap: 6px; box-shadow: inset 0 1px 0 0 rgba(255,255,255,0.08), inset 0 -1px 0 0 rgba(255,255,255,0.08);`）：
       - 标签 `Appearance`（`flex: 1;`）
       - 三段主题选择器 `.theme-seg`（`role="radiogroup"`, `width: 120px; height: 40px; padding: 2px; border-radius: 999px; background: rgba(255,255,255,0.07); display: flex; align-items: center; position: relative;`）：
         - 白色弹性滑块 `.theme-knob`：`position: absolute; top: 2px; left: 2px; width: 36px; height: 36px; border-radius: 999px; background: #f4f4f5; transition: transform 0.38s cubic-bezier(0.34, 1.32, 0.64, 1);`（三档位置 `translateX(0px)` / `40px` / `80px`）。
         - 3 个 `36×36` 单选钮（前两项 `margin-right: 4px`，各含 `18×18` 线性/对比自绘 SVG：太阳 / 弯月 / 半填充对比圆；选中项色 `#0d0d0e`，未选中 `#9b9ba2`）。
       - 音效开关钮 `.sound-btn`（`width: 40px; height: 40px; border-radius: 999px; background: rgba(255,255,255,0.07); display: grid; place-items: center; color: #ffffff;`，含 `18×18` 描边喇叭+声波 SVG，默认开启；静音时切为喇叭+小叉并降为 `#9b9ba2`）。
    3. **导航区 `.panel-links`**（高 **`188px`**，`position: relative; padding: 6px 0; display: flex; flex-direction: column; box-shadow: inset 0 -1px 0 0 rgba(255,255,255,0.08);`）：
       - 单枚磁吸悬停高亮块 `.nav-hl`：`position: absolute; top: 0; left: 0; width: 100%; height: 44px; border-radius: 14px; background: rgba(255,255,255,0.07); opacity: 0; scale: 0.97; pointer-events: none; transition: transform 0.42s cubic-bezier(0.3, 1.25, 0.5, 1), height 0.3s, opacity 0.2s, scale 0.3s;`（悬停或聚焦某行时 `.is-on`：`opacity: 1; scale: 1; transform: translateY(rowOffsetTop);`）。
       - 4 行 `.nav-row`（每行高 **`44px`**，`padding: 0 12px 0 14px; border-radius: 14px; display: flex; align-items: center; justify-content: flex-start; gap: 10px; color: #ffffff; text-decoration: none; position: relative; z-index: 1;`）：
         1. `People`
         2. `Usage` + 贴最右侧（`margin-left: auto;`）的 `16×16` 外链右上箭头 SVG（色 `#9b9ba2`）
         3. `Insights` + 紧跟在文案右侧 `10px` 处（**不要推到行最右端**）的 `.nav-tag`（`display: inline-flex; align-items: center; gap: 6px;`，含 `4px` 圆点 `#9b9ba2` + `New` 文字 `#9b9ba2`）
         4. `Preferences`
    4. **底栏 `.panel-foot`**（高 **`46px`**，`padding: 8px 8px 6px 6px; display: flex; align-items: center; justify-content: space-between;`）：
       - 左侧两个 `height: 32px; padding: 0 8px; border-radius: 8px; color: #9b9ba2;` 链接：`Support`、`Sign out`（悬停变白 `#ffffff`）。

## 交互、键盘无障碍与 URL 参数

- 点击右侧箭头展开/收起面板，点击外部或按 `Escape` 收起并将焦点归还箭头钮；三态主题钮支持点击及方向键切换，并实时驱动整页浅/深背景；开启音效时用 Web Audio 合成轻柔短促微点击音。
- 支持 `:focus-visible` 清晰焦点环与 `prefers-reduced-motion: reduce` 静态过渡降级。
- **URL 定格参数**：`?open=1|0`（默认 `1`）、`?theme=light|dark|system`（未传时匹配系统偏好）、`?hover=0..3`、`?sound=1|0`（默认 `1`）、`?static=1`（跳过入场过渡首帧直达稳定态）；封面截取采用 `960×600` + `?open=1&theme=light&static=1`。

English summary: a centered obsidian (`#0d0d0e`) split pill button (`Workspace | ^`, `height: 44px`, `padding: 0 18px 0 22px` main + `1×28px` divider + `46×44px` chevron button) that toggles a floating `300px`-wide rounded (`24px`, `padding: 6px`) dark admin menu card (`Inter` 400/500/600) `10px` beneath it on a theme-switching light (`#ffffff`) / dark (`#0f0f10`) backdrop (`padding: 64px 24px`, stage `padding-top: 12vh`, tightened to `24px`/`20px` under `max-height: 700px` for `960×600` cover framing). The panel reveals four staggered sections: (1) intro (`Workspace owner`, 2-line muted `#9b9ba2` description `Control team access, quotas and releases from one menu.`, full-width `40px` pill CTA `Launch console ↗` in `rgba(255,255,255,0.1)`), (2) `60px` theme row (`Appearance`, a `120×40px` `Light / Dark / System` segmented radiogroup with a bouncy `36×36px` `#f4f4f5` sliding knob using `0.38s cubic-bezier(0.34, 1.32, 0.64, 1)` that updates the page theme live, plus a `40×40px` sound toggle button), (3) `188px` navigation block (`People`, `Usage` with a `margin-left: auto` right-aligned `↗` arrow, `Insights` immediately followed `10px` to its right by inline `• New`, and `Preferences`, each `44px` tall with `justify-content: flex-start; gap: 10px`) with a single magnetic overshoot hover highlight (`0.42s cubic-bezier(0.3, 1.25, 0.5, 1)`), and (4) `46px` footer (`Support`, `Sign out`). Supports Web Audio micro-clicks, Escape-to-close with focus return, `:focus-visible`, `prefers-reduced-motion`, and `?open=1&theme=light&static=1` captured at `960×600`.
