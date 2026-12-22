# Prompt

> 技法参考 Cue 组件 Odometer Balance Card（https://www.cuedesign.space/?c=cue317），本文按公开预览实测数值重写，代码、数据与 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带纵向里程表滚动数字的多币种账户余额卡片（`Account Balance`）。深色默认卡片（`456px` 宽、圆角 `32px`、`#000000` 铺于 `#212121` 舞台，同时完整支持浅色主题）上方左侧显示 `Account Balance` 眉标与大号 `$2,845,190.46` 里程表数位组（每个数字位为带上下 `10%` 边缘渐隐遮罩的 0–9 垂直滚轮列，数值或币种变化时按位错峰 `22ms` 以 `1s cubic-bezier(0.16, 1, 0.3, 1)` 滚至目标数字），右上角为高对比白色币种胶囊钮 `v USD`（点击展开 4 币种下拉列表 `USD` / `EUR` / `GBP` / `CAD`，带蓝色选中对勾并实时汇率换算滚动余额）；中段为趋势胶囊 `↑ 14% in 7 days`；底部为双列大圆角操作钮 `Deposit`（深灰）与 `Withdraw`（电光蓝 `#0a7cff`）。点击 `Deposit` 或 `Withdraw` 后，卡片高度以 `0.45s cubic-bezier(0.2, 0.8, 0.2, 1)` 平滑形变为输入视图（含 `×` 关闭钮、`42px` 大号金额输入框、实时 `New balance ...` 或超额红色警告 `Exceeds available balance`、4 枚快捷金额胶囊与 Withdraw 专属 `Max` 钮、`Cancel` / 确认主钮）；提交后平滑收缩为 `200px` 高的双阶段扫光处理态（`Verifying amount…` → `Depositing/Withdrawing …`），随后恢复主视图并滚动里程表至新余额。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600`。
- 字体栈：`--obc-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名用 `.obc-` 前缀、变量用 `--obc-` 前缀；在非等宽字体下启用 `font-variant-numeric: tabular-nums` 的规则块（`.obc-amt`、`.obc-entry input`、`.obc-hint`）内必须加注释 `/* tnum-checked: Inter tabular-nums keeps comma and decimal tight without extra kerning gap */`。
- **深色主题（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）**：
  - `--obc-stage-bg: #212121`、`--obc-card-bg: #000000`、`--obc-card-shadow: none`、`--obc-text: #ffffff`、`--obc-muted: #7d7d82`、`--obc-sym-muted: #5a5a5f`、`--obc-pill-bg: #1c1c1f`、`--obc-pill-hover: #28282d`、`--obc-btn-sec-bg: #242427`、`--obc-btn-sec-hover: #2f2f34`、`--obc-btn-sec-fg: #ffffff`、`--obc-accent: #0a7cff`、`--obc-accent-hover: #228aff`、`--obc-cur-bg: #ffffff`、`--obc-cur-hover: #ececee`、`--obc-cur-fg: #000000`、`--obc-menu-bg: #161618`、`--obc-menu-ring: #262629`、`--obc-menu-act: #222225`、`--obc-menu-sub: #8a8a8f`、`--obc-up: #4cc35f`、`--obc-down: #ff5b5b`、`--obc-close-fg: #b4b4b8`。
- **浅色主题（默认浅色系统及 `html[data-theme="light"]`）**：
  - `--obc-stage-bg: #ececef`、`--obc-card-bg: #ffffff`、`--obc-card-shadow: 0 18px 42px rgba(15, 23, 42, 0.08), inset 0 0 0 1px rgba(17, 17, 20, 0.08)`、`--obc-text: #111114`、`--obc-muted: #6c6c74`、`--obc-sym-muted: #9898a1`、`--obc-pill-bg: #f2f2f5`、`--obc-btn-sec-bg: #ededf1`、`--obc-btn-sec-fg: #111114`、`--obc-accent: #0a7cff`、`--obc-cur-bg: #111114`、`--obc-cur-fg: #ffffff`、`--obc-menu-bg: #ffffff`、`--obc-menu-ring: rgba(17, 17, 20, 0.1)`、`--obc-menu-act: #f2f2f6`、`--obc-menu-sub: #6c6c74`、`--obc-up: #198744`、`--obc-down: #dc2626`、`--obc-close-fg: #52525b`。

## 精确布局与几何（`640×400` 封面、`1440×900` 与 `390×844` 零溢出）

- **舞台** `.obc-stage`：`min-height: 100vh; min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 40px 16px; background: var(--obc-stage-bg);`
- **主卡片** `.obc-card`：`position: relative; width: 100%; max-width: 456px; padding: 24px; border-radius: 32px; background: var(--obc-card-bg); box-shadow: var(--obc-card-shadow); color: var(--obc-text);`（`@media (max-width: 480px)`：`padding: 20px; border-radius: 28px;`）。
- **动态高度视图壳** `.obc-views`：`position: relative; transition: height 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);`；子视图 `.obc-view` 入场 `animation: obcRise 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;`。
- **主视图**（桌面卡片高 `268.08px`）：
  - **顶行** `.obc-top`：`display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;`
    - 左标签 `.obc-lab`：`Account Balance`（`margin: 0; font: 400 15px/19px var(--obc-font); letter-spacing: -0.3px; color: var(--obc-muted);`）。
    - 左金额里程表 `.obc-amt`（`role="text"`, `aria-label="$2,845,190.46"`）：`display: flex; align-items: center; margin-top: 3px; font: 500 34px/38.08px var(--obc-font); letter-spacing: -1.19px; font-variant-numeric: tabular-nums;`（`<=480px`：`28px/31.36px; letter-spacing: -0.98px`）。
      - 每个数字槽 `.obc-d`：`display: block; height: 1.12em; overflow: hidden; mask-image: linear-gradient(transparent, #000 10%, #000 90%, transparent);`；内部 0–9 纵列 `.obc-col`：`display: flex; flex-direction: column; transform: translateY(calc(-1 * var(--d) * 1.12em)); transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);`，每格 `height: 1.12em; line-height: 1.12em;`。
      - 符号与逗号小数点 `.obc-p`：`display: block; height: 1.12em; line-height: 1.12em;`。
    - 右币种触发钮 `.obc-cur-btn`：`display: inline-flex; align-items: center; gap: 7px; height: 44px; padding: 0 18px 0 15px; border-radius: 22px; background: var(--obc-cur-bg); color: var(--obc-cur-fg); font: 600 20px/20px var(--obc-font); letter-spacing: -0.4px;`；内含 `16×16` 向下尖角 SVG（展开旋转 `180deg`，`0.3s cubic-bezier(0.2, 0.8, 0.2, 1)`）+ `USD`（`padding-top: 1px`）。
    - 币种菜单 `.obc-menu`（`role="listbox"`）：`position: absolute; top: calc(100% + 8px); right: 0; width: 210px; padding: 6px; border-radius: 22px; background: var(--obc-menu-bg); box-shadow: inset 0 0 0 1px var(--obc-menu-ring);`；4 项 `USD` (`US Dollar`, `$`, 1.00)、`EUR` (`Euro`, `€`, 0.92)、`GBP` (`British Pound`, `£`, 0.79)、`CAD` (`Canadian Dollar`, `C$`, 1.36)，每项高 `42px`、圆角 `14px`、内距 `0 12px`、选中项背景 `var(--obc-menu-act)` 并右置 `16×16` 蓝色对勾 SVG。
  - **趋势胶囊** `.obc-chip`：`display: inline-flex; align-items: center; gap: 5px; height: 36px; padding: 0 14px; margin-top: 30px; border-radius: 18px; background: var(--obc-pill-bg); font: 500 15.5px/1 var(--obc-font); letter-spacing: -0.465px;`；左 `.obc-dir`（`display: inline-flex; align-items: center; gap: 3px; color: var(--obc-up);`，含 `13×15` 上箭头 SVG 与 `14%`），右 `in 7 days`。
  - **双按钮行** `.obc-acts`：`display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 30px;`；每钮 `.obc-btn` `height: 64px; border-radius: 32px; font: 600 19px/1 var(--obc-font); letter-spacing: -0.665px;`；左 `Deposit`（`var(--obc-btn-sec-bg)`）、右 `Withdraw`（`var(--obc-accent)`）。
- **存入 / 取出表单视图**：
  - 顶栏 `.obc-ahead`（`height: 34px`）：左 `Deposit`/`Withdraw`（`15px var(--obc-muted)`），右 `34×34` 圆形关闭钮 `.obc-x`（`var(--obc-pill-bg)` 内嵌 `16×16` `×` SVG）。
  - 金额输入行 `.obc-entry`（`margin-top: 6px; height: 51px; gap: 3px; display: flex; align-items: baseline;`）：币种符号 `42px 500 var(--obc-sym-muted)` + 输入框 `42px 500 letter-spacing: -1.68px tabular-nums`。
  - 实时校验行 `.obc-hint`（`margin-top: 4px; height: 18px; font-size: 13.5px; color: var(--obc-muted)`）：显示 `New balance ...`，超额时切 `.is-bad`（`var(--obc-down)`）显示 `Exceeds available balance` 并禁用主钮。
  - 快捷金额行 `.obc-quick`（`margin-top: 20px; gap: 8px; display: flex; flex-wrap: wrap;`）：4 枚 `height: 36px; padding: 0 14px; border-radius: 18px; background: var(--obc-pill-bg); font: 500 14px/1`（`+$100`、`+$500`、`+$1,000`、`+$5,000`，Withdraw 模式追加 `Max`）。
  - 底按钮行（`margin-top: 20px`）：`Cancel` + `Deposit`/`Withdraw`（金额为 0 或超额时 `disabled; opacity: 0.36`）。
- **处理中视图**：卡片平滑缩至总高 `200px`（内区 `padding: 62px 0 60px`），居中 `500 22px/30px letter-spacing: -0.44px` 扫光文字，两阶段切换 `Verifying amount…` → `Depositing/Withdrawing <amount>…`（`1.6s linear infinite`），完成后回主视图滚轮更新余额与趋势胶囊。

## 交互、无障碍与 URL 参数

- 键盘支持：币种下拉支持 `Enter`/`Space`/`ArrowUp`/`ArrowDown`/`Escape`；金额表单支持 `Enter` 提交、`Escape` 取消；全部按钮带 `:focus-visible`。
- `@media (prefers-reduced-motion: reduce)`：取消滚轮、高度形变与扫光循环，直接切态。
- URL 参数：`?view=main|deposit|withdraw|processing`、`?currency=USD|EUR|GBP|CAD`、`?menu=open`、`?amount=500`、`?theme=dark|light`、`?static=1`。封面截图采用 `640×400`（缩放至 `1280×800`）与 `?view=main&currency=USD&theme=dark&static=1`。

English summary: a single-file HTML multi-currency odometer balance card (`Inter` 400/500/600 via Google Fonts, `.obc-*` / `--obc-*`, dark `#212121`/`#000000` and light `#ececef`/`#ffffff` themes). The `456px`-wide card (`padding: 24px`, `border-radius: 32px`, `268.08px` tall in main view) displays `Account Balance`, a `34px/38.08px` `$2,845,190.46` odometer built from vertical 0–9 digit reels (`1.12em` slots, top/bottom 10% fade mask, `1s cubic-bezier(0.16,1,0.3,1)` staggered `22ms` per digit), a `44px` white `v USD` currency pill opening a `210px` 4-currency listbox (`USD`/`EUR`/`GBP`/`CAD` with live FX conversion), a `36px` trend pill (`↑ 14% in 7 days` with `#4cc35f` arrow/percent), and two `64px` pill actions (`Deposit` `#242427`, `Withdraw` `#0a7cff`). Clicking Deposit or Withdraw morphs card height (`0.45s cubic-bezier(0.2,0.8,0.2,1)`) into an amount entry view with `42px` live-formatted input, overdraw validation (`Exceeds available balance`), quick-add chips (`+$100`/`+$500`/`+$1,000`/`+$5,000` + `Max`), and a two-stage shimmering processing view (`200px` tall) before rolling the odometer to the updated balance. Captured at `640×400` (`1280×800` PNG) with `?view=main&currency=USD&theme=dark&static=1`.
