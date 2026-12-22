# Prompt · 热敏小票虹彩扫描与结构化账单（Receipt Scan）

> 技法参考 Bencho Finds「Receipt scan」（原设计 Anuar D.，`https://bencho.dev/finds/anuar-receipt-scan`）：只借鉴「物理锯齿热敏小票取景框 + 棱镜虹彩 AI 扫描光带自上而下扫过并将识别到的关键字段逐项反白锁定为黑底胶囊 + 径向全彩棱镜光晕融解小票重构为结构化数字费用卡与原图附件条」的编排与时序；商户名、地址、单号、饮品与双主题配色全部自拟，代码自写，MIT。

做一个单文件 HTML，居中展示一张 `352×372` 的 AI 小票扫描与费用提取卡片，支持四段连续交互状态：
1. **取景准备态（`ready`）**：顶部 `×`、`Scan receipt` 与补光灯按钮，中央浅灰/暗房光学取景台内含 `• Receipt detected` 徽标、四角 L 形取景支架与微倾 `-1.2deg` 的物理锯齿热敏纸小票，底部居中圆形双环快门按钮与右侧 `Auto` 自动开关；
2. **虹彩扫描态（`scan`，封面态）**：小票扶正为 `0deg`，顶部右侧显示 `Extracting` 胶囊，一道由青/暖金/洋红/电紫软晕、中间色散光带与 `2px` 亮白核心线构成的水平棱镜光带自上而下扫过小票；光带越过 `SOLSTICE ROASTERS`、`11/18/2026`、`09:42`、`18.90` 四个目标字段时，依次将其瞬间反白锁定为黑底白字圆角胶囊，底部显示 `Scanning receipt · 68%`；
3. **棱镜重构态（`morph`）**：小票略放大并柔焦淡出，径向环形全彩棱镜光晕自中央绽放，结构化 `New expense` 卡片从微缩柔焦浮现；
4. **账单完成态（`done`）**：光晕收尽，顶栏切为 `Retake` 按钮，中央呈现完整的 `New expense` 费用卡片与 `Original receipt` 微缩纸张附件条，底部点亮 `Save expense` 通栏胶囊主钮。

## 公共约定
- 单文件 HTML，除 Google Fonts `<link>` 外零外部依赖；`<head>` 加载 `Inter:wght@400;500;600;700` 与 `JetBrains Mono:wght@400;500;700`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文与次级文字对比度均 ≥ 4.5:1。
- 卡片宽 `min(352px, calc(100vw - 28px))`、固定高 `372px`，桌面 `1440`、组件 `640`、手机 `390` 均零横向溢出与零裁切。
- `@media (prefers-reduced-motion: reduce)` 下跳过虹彩扫线与径向光晕过渡，点击扫描后直达 `done` 态。

## 双主题精确配色
- **浅色主题（默认）**：
  - 舞台 `#f3f3f4`；外卡 `#ffffff`，描边 `1px solid rgba(23, 24, 26, 0.08)`，阴影 `0 1px 2px rgba(23, 24, 26, 0.04), 0 14px 36px rgba(23, 24, 26, 0.08)`。
  - 取景台底 `#eaecf0`（内发丝环 `inset 0 0 0 1px rgba(23, 24, 26, 0.05)`）；顶栏按钮底 `rgba(23, 24, 26, 0.06)`；主文字 `#141518`；次文字 `#585c66`（> 6.5:1）；取景支架 `rgba(20, 21, 24, 0.52)`；状态点 `#16a34a`；焦点环 `#2231dd`。
  - 热敏小票纸面：`linear-gradient(180deg, #ffffff 0%, #faf9f5 62%, #f1efe9 100%)`，墨字 `#1b1c1f`，次字 `#52555d`，虚线 `rgba(27, 28, 31, 0.24)`，阴影 `drop-shadow(0 8px 18px rgba(20, 21, 24, 0.16))`；OCR 反白块底 `#141518` 字 `#ffffff`。
  - 棱镜光带四色：青 `#06b6d4`、暖金 `#f59e0b`、洋红 `#ec4899`、电紫 `#7c3aed`、白芯 `rgba(255, 255, 255, 0.94)`。
  - 费用卡与附件条底 `#f6f7f9`，描边 `1px solid rgba(23, 24, 26, 0.08)`；`Save expense` 底 `#141518` 字 `#ffffff`。
- **深色主题（`prefers-color-scheme: dark`）**：
  - 舞台 `#111113`；外卡 `#0c0d10`，描边 `1px solid rgba(255, 255, 255, 0.10)`，阴影 `0 18px 46px rgba(0, 0, 0, 0.65)`。
  - 取景台底 `#121317`；主文字 `#f5f5f7`；次文字 `#989ca8`（> 6.7:1）；取景支架 `rgba(255, 255, 255, 0.72)`；状态点 `#4ade80`；焦点环 `#8f98ff`。
  - 热敏小票纸面：`linear-gradient(180deg, #f3f2ee 0%, #eae8e2 62%, #dedcd5 100%)`，墨字 `#17181b`，次字 `#4b4e57`；棱镜光带四色 `#38bdf8`、`#fbbf24`、`#f472b6`、`#a855f7`、`#ffffff`。
  - 费用卡底 `#17181d`，描边 `rgba(255, 255, 255, 0.09)`；`Save expense` 底 `#ffffff` 字 `#111113`。

## 结构、精确尺寸与原创文案
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 14px;`。
- 外卡 `.scanner-shell`：`position: relative; width: min(352px, calc(100vw - 28px)); height: 372px; border-radius: 24px; padding: 11px 15px; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between;`。
- **1. 顶栏（高 `26px; z-index: 10`）**：
  - 左：`28×28` 圆形 `×` 复位按钮。
  - 中（`ready`/`scan` 显示）：`Scan receipt`（`Inter 600 13.5px/18px; -0.01em`）。
  - 右：按阶段切换——`ready` 显示 `28×28` 圆形闪电补光按钮、`scan` 显示 `Extracting` 浅灰胶囊（高 `24px; padding: 0 9px; font: 500 11px Inter`）、`morph`/`done` 显示 `Retake` 胶囊按钮（高 `26px; padding: 0 11px`）。
- **2. 中央光学舞台 `.stage-area`**（`position: relative; flex: 1; margin: 4px 0; border-radius: 16px; background: var(--stage-bed)`；`morph`/`done` 态底色变透明）：
  - **取景状态行**（`top: 5px` 居中）：`5.5px` 绿圆点 + `Receipt detected`（`ready`）或 `Scanning fields`（`scan`），`Inter 500 10.5px`。
  - **四角取景支架 SVG**（`top: 20px; width: 194px; height: 248px`）：4 条圆角 L 形折线，`ready` 态清晰显示，`scan` 态淡至 `opacity: 0.14`。
  - **物理热敏小票 `.receipt-wrap`**（`position: absolute; top: 24px; left: 50%; width: 174px; transform: translateX(-50%)`；`ready` 态 `rotate(-1.2deg)`，`scan` 态 `rotate(0deg)`）：
    - **严格垂直预算（防锯齿底边被裁）**：`.stage-area` 有效高度约 `280px`，`.receipt-wrap` 起始于 `top: 24px`，整张小票（纸身 + `5px` 锯齿底边）总高必须严格控制在 **`226–238px`** 之间（锯齿底缘距取景台底部保留 `18–26px` 清晰净空，绝不被 `.stage-area` 的 `overflow: hidden` 裁切）。
    - 纸张主体 `.receipt-paper`（`padding: 8px 11px 6px; font-family: "JetBrains Mono", monospace`），约 `top: 67%` 处叠加 `18px` 高柔和水平纸张折痕渐变，纸底紧接 `174×5px` 自绘 SVG 连续三角形锯齿底边（`display: block`）。
    - 完整小票内容与精确垂直间距（3 条虚线 `.rcp-rule` 均为 `margin: 3.5px 0`，切忌加大行距或段距）：
      - 商户头（OCR #1，阈值 `0.10`）：`SOLSTICE ROASTERS`（`700 10.5px/13px; 0.03em` 居中）
      - 地址：`margin-top: 2px`，`82 Alder Way, Seattle` / `Tel 206 555 0194`（`400 7.4px/9.8px` 居中）
      - 日期与单号行：`11/18/2026`（OCR #2，阈值 `0.30`）与 `09:42`（OCR #3，阈值 `0.30`）（`7.6px/11px`）；次行 `Order #4182` 与 `Table 4`（`7.3px/9.8px`）
      - 4 条饮品明细（`7.6px/11px; gap: 0.5px` 两端对齐）：`Cortado` `4.50`、`Oat latte` `5.25`、`Cardamom bun` `4.75`、`Sparkling water` `3.00`
      - 汇总与总计：`Subtotal 17.50`、`Tax 8% 1.40`（`7.3px/9.8px`）；`TOTAL` 行 `margin-top: 1.5px`（`700 9.5px/13px`）与 `18.90`（OCR #4，阈值 `0.65`，`700 10.2px`，位于小票垂直约 `68%` 处，正被 `?at=0.68` 光带横贯）
      - 支付与条码：`margin-top: 4px`，`VISA **** 7319` `18.90` / `Auth 082411`（`7.3px/9.8px; gap: 0.5px`）；`Thank you!`（`margin-top: 2.5px; 7.3px/9.5px`）；`126×13px` 自绘 SVG 密集条形码（`margin: 2px auto 1px`）；序列号 `4182 0048 7319 18`（`6.4px/8.5px`）。
    - **OCR 反白锁定**：当扫描进度 `p >= threshold` 时，对应 `.ocr-token` 添加黑底白字圆角胶囊（`padding: 0.5px 3.5px; border-radius: 3px; background: #141518; color: #ffffff`），实时扫描触发 `scale(1.06) → 1` 微弹。
  - **棱镜虹彩扫描光带 `.scan-beam`**（`position: absolute; left: 50%; width: 230px; height: 50px; transform: translate3d(-50%, -50%, 0); z-index: 6`；纵坐标 `top = receiptTop + p * receiptHeight`）：
    - 三层叠合：① 全幅柔光底晕（4 个交错椭圆径向光斑：左青 `24%`、中左暖金 `47%`、中右洋红 `68%`、右电紫 `82%`，`filter: blur(12px); opacity: 0.92`）；② 中间 `12px` 高垂直四色色散带（`filter: blur(3.5px)` + 左右渐隐遮罩）；③ 中心 `2px` 锐利亮白核心扫描线（青→白→洋红水平渐变 + `0 0 8px` 辉光）。
  - **径向棱镜重构光环 `.morph-halo`**（`inset: -16px; z-index: 5`，`conic-gradient` 全彩环 + 径向空心环遮罩 + `filter: blur(18px)`，在 `morph` 阶段按 `sin(p * π)` 绽放消散）。
  - **结构化数字费用卡 `.expense-view`**（`morph` 渐显、`done` 稳态）：
    - 标题 `New expense`（`Inter 600 14.5px/17px`）；圆角 `14px` 费用卡含咖啡杯图标 + `Solstice Roasters / 82 Alder Way, Seattle`、`Nov 18, 2026 / 9:42 AM` & `Order #4182 / Table 4`、4 条明细（`$4.50 / $5.25 / $4.75 / $3.00`）、`Subtotal $17.50` / `Tax 8% $1.40` / `Total $18.90`（`700 15px`）、`Visa ···· 7319 / Auth 082411`；下方 `35px` 高圆角 `11px` 附件条含 `20×24` 微型纸质小票缩略图 + `Original receipt` / `Attached to this expense`。
- **3. 底栏（高 `36px; z-index: 10`）**：
  - `ready` 态：居中 `38×38` 双环快门圆钮 + 右侧 `Auto` 开关胶囊；
  - `scan` 态：居中 `Scanning receipt · <pct>%`（`Inter 500 12px; tabular-nums` 次色）；
  - `morph`/`done` 态：通栏 `36px` 胶囊按钮 `Save expense`（`morph` 禁用半透明，`done` 满对比点亮，点击显示绿色 `✓ Expense saved` 1.4 秒）。

## 时间线、交互与截图定格
- 完整动画 `2400ms`：`0–1500ms` `scan`（`easeInOutSine`）、`1500–2250ms` `morph`（小票柔焦放大淡出 + 棱镜光环绽放 + 费用卡浮现）、`2250–2400ms` `done`（附件条上浮 + `Save expense` 点亮）。
- 封面截图使用视口 `640×400`（2× 输出 `1280×800`）、`query: "?phase=scan&at=0.68"`：
  - 精准定格在 `scan` 进度 `68%`——顶栏 `×` / `Scan receipt` / `Extracting`，取景台内 `• Scanning fields` 下方锯齿热敏小票居中扶正，`SOLSTICE ROASTERS`、`11/18/2026`、`09:42` 与 `18.90` 均已反白锁定为黑底白字胶囊，青/金/洋红/紫三层棱镜光带与亮白扫描芯线正横贯 `TOTAL 18.90` 一行，底部显示 `Scanning receipt · 68%`。
- 同时支持 `?phase=ready`、`?phase=morph&at=0.45`、`?phase=done`。
