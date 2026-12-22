# Prompt · 钱包充值共享卡片与字符矩阵（Add Funds）

> 技法参考 Bencho Finds「Add funds」（原设计 Dorian，`https://bencho.dev/finds/doriannvdv-add-funds`）：只借鉴「充值金额快捷切换联动费用模糊纵向滚动 + 提交后顶部迷你蓝卡共享元素放大滑落至中轴 + 卡背后径向渐隐的加密 ASCII 字符矩阵闪烁场与状态胶囊加载 + 完成后卡角弹出绿色对勾徽章」的视觉编排与状态流转；账户名、脱敏尾号、币种与双主题配色全部自拟，代码自写，MIT。

做一个单文件 HTML，居中展示一张 `404×372` 的钱包充值状态机卡片，在三个连续阶段间平滑过渡：
1. **表单输入态（`idle`）**：顶部迷你 `54×34` 钴蓝虚拟卡、标题 `Top up wallet`、金额输入与 `$ 10 / $ 100 / $ 500` 快捷胶囊、目标钱包切换行、三行费用明细（金额变更时纵向带微模糊滑替）及底部 `Add Funds` 主钮；
2. **加密处理态（`processing`，封面态）**：迷你蓝卡通过共享元素缩放滑落至中央放大成 `156×98` 实体卡片，背后绽放椭圆径向渐隐的加密 ASCII 单字矩阵画布（冷灰字 + 18% 亮钴蓝高亮字闪烁），下方悬浮带蓝色旋转圆弧的 `Updating your wallet balance` 胶囊与 `Adding your funds...` 进度说明；
3. **完成态（`success`）**：字符矩阵与状态胶囊收隐，蓝卡右下角弹簧弹出 `34×34` 绿底白对勾徽章，显示 `You're all topped up` 与底部 `Add more funds` 复位钮。

## 公共约定
- 单文件 HTML，除 Google Fonts `<link>` 外零外部依赖；`<head>` 加载 `Inter:wght@400;500;600;700` 与 `JetBrains Mono:wght@400;500`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文与次级文字对比度均 ≥ 4.5:1。
- 卡片宽 `min(404px, calc(100vw - 28px))`、固定高 `372px`，桌面 `1440`、组件 `640`、手机 `390` 均零横向溢出与零裁切。
- 字符矩阵 `<canvas class="ascii-canvas" width="0" height="0">` 初始宽高为 `0`，通过 `ResizeObserver` 按 `devicePixelRatio` 同步缓冲区。
- `@media (prefers-reduced-motion: reduce)` 下关闭过渡、旋转与字符矩阵高频闪烁，三态直达终态。

## 双主题精确配色
- **浅色主题（默认）**：
  - 舞台 `#f3f3f4`；卡片 `#ffffff`，描边 `1px solid rgba(23, 24, 26, 0.08)`，阴影 `0 1px 2px rgba(23, 24, 26, 0.04), 0 12px 32px rgba(23, 24, 26, 0.07)`。
  - 主文字 `#151619`；次文字 `#5b606b`（> 6.2:1）；占位金额 `#a2a7b2`；焦点环 `#2231dd`。
  - 表单框：上半底 `#ffffff`，下半费用明细底 `#f7f8fa`，外框 `rgba(23, 24, 26, 0.10)`，分隔线 `rgba(23, 24, 26, 0.08)`。
  - 快捷金额胶囊：默认底 `#f1f2f5` 字 `#2b2e36`；激活底 `#17181a` 字 `#ffffff`。主按钮：底 `#17181a` 字 `#ffffff`。
  - 虚拟钱包卡：亮钴蓝渐变 `linear-gradient(135deg, #5ca0ff 0%, #317dff 52%, #1d62f0 100%)`，内高光 `inset 0 1px 0 rgba(255,255,255,0.36), inset 0 0 0 1px rgba(255,255,255,0.16)`，投影 `0 10px 24px rgba(37, 99, 235, 0.28), 0 2px 6px rgba(29, 98, 240, 0.16)`。
  - 加密 ASCII 字符矩阵：中性灰 `rgb(100, 116, 139)`（基透明度 `0.14–0.36`）+ 亮钴蓝高亮字 `rgb(37, 99, 235)`（约 `18%`，基透明度 `0.30–0.62`）。
  - 状态胶囊：`#ffffff` 底、`1px solid rgba(23, 24, 26, 0.09)`、阴影 `0 2px 10px rgba(23, 24, 26, 0.06)`，旋转弧 `#2563eb`（底轨 `rgba(37, 99, 235, 0.18)`）。
  - 成功对勾徽章：`#1ea446` 圆底、`3px solid #ffffff` 描边、白色对勾。
- **深色主题（`prefers-color-scheme: dark`）**：
  - 舞台 `#111113`；卡片 `#16171b`，描边 `1px solid rgba(255, 255, 255, 0.09)`，阴影 `0 1px 2px rgba(0,0,0,0.45), 0 16px 40px rgba(0,0,0,0.50)`。
  - 主文字 `#f4f5f7`；次文字 `#989da8`（> 6.6:1）；表单上半 `#1c1e24` / 下半 `#14161b`；主按钮底 `#f4f5f7` 字 `#111113`；焦点环 `#8f98ff`。
  - ASCII 矩阵：冷灰 `rgb(148, 163, 184)`（`0.16–0.38`）+ 天蓝 `rgb(96, 165, 250)`（`0.34–0.66`）；状态胶囊 `#1f2128` 底、`#60a5fa` 旋转弧；成功徽章 `#22c55e` + `3px solid #16171b` 描边。

## 共享蓝卡与三态结构尺寸
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 14px;`。
- 卡片 `.topup-card`：`position: relative; width: min(404px, calc(100vw - 28px)); height: 372px; border-radius: 24px; padding: 20px 22px; overflow: hidden;`。
- **共享元素蓝卡 `.hero-card`**（`position: absolute; top: 0; left: 50%; width: 156px; height: 98px; border-radius: 12px; transform-origin: top center; z-index: 4;`）：
  - 卡面斜向柔光反射叠加层；左上 `22×15` 白色双环重叠几何 SVG 徽标（`top: 12px; left: 13px`）；右上账户名 `Primary vault`（`Inter 500 11px/15px; rgba(255,255,255,0.94)`）；左下脱敏地址 `4f92 ... 814`（`JetBrains Mono 500 11px/15px; rgba(255,255,255,0.90)`）。
  - 三态变换：
    - `idle`：`transform: translate3d(-50%, 18px, 0) scale(0.34615)`（视觉呈 `54×34` 迷你卡）；
    - `processing`：`transform: translate3d(-50%, 66px, 0) scale(1)`（满尺寸 `156×98` 悬浮在字符矩阵正中）；
    - `success`：`transform: translate3d(-50%, 56px, 0) scale(1)`，右下角（`right: -9px; bottom: -9px`）弹簧弹出 `34×34` 圆形绿色对勾徽章（`stroke-dashoffset` 描出白对勾）。
- **态 A · 表单输入态（`data-phase="idle"`）**：
  - 顶部留出 `padding-top: 42px` 给迷你蓝卡；居中标题 `Top up wallet`（`Inter 600 18.5px/23px; -0.02em`）、副标题 `Add balance to your USD account`（`12.5px/17px` 次色）。
  - 复合表单盒（`margin-top: 12px; border-radius: 15px; overflow: hidden`）：
    - 金额行（高 `48px; padding: 0 12px`）：左 `$` + 可输入数值框（`Inter 500 19px; tabular-nums`，默认 `500`），右三枚快捷胶囊 `$ 10`、`$ 100`、`$ 500`（高 `26px; padding: 0 9px; border-radius: 999px; font: 500 11.5px Inter`）。
    - 目标钱包行（高 `38px; padding: 0 12px`）：左按钮含 `22×14` 迷你蓝卡标 + `Primary vault`（点击在 `Primary vault / 4f92 ... 814`、`Reserve vault / 9c18 ... 307`、`Travel vault / 7a4e ... 529` 间循环切换）+ 下拉箭头；右 `Deposit to`（`12px` 次色）。
    - 费用明细区（`padding: 9px 12px; gap: 5px`）：`Credited to wallet`（`$500.00`）、`Card processing fee (1%)`（`$5.00`）、`1px` 分隔线、`Total card charge`（`$505.00`，粗体）。每次金额变动时，三项数值在 `height: 18px; overflow: hidden` 槽内按增减方向执行 `260ms` 纵向滑替并带 `blur(2px) → 0` 柔焦过渡。
  - 主按钮（`margin-top: 12px; height: 40px; border-radius: 11px; font: 600 13.5px Inter`）：`Add Funds`。
- **态 B · 加密处理态（`data-phase="processing"`，封面主态）**：
  - **加密 ASCII 矩阵 `<canvas>`**（`position: absolute; top: 0; left: 0; width: 100%; height: 220px; z-index: 1`）：
    - 字体 `500 10px "JetBrains Mono", monospace`，居中对齐，列距 `10px`、行距 `12px`，首行 `y = 10px`，字符集 `'0123456789ABCDEF%#&/<>[]{}*+=$:'`。
    - 椭圆径向渐隐遮罩：中心 `(W * 0.5, 96)`、半轴 `rx = max(120, W * 0.44)`、`ry = 96`，归一化距离 `dist = hypot((x - cx) / rx, (y - cy) / ry)`，权重 `mask = 1 - smoothstep(0.18, 1.0, dist)`，边缘自然融于卡片底色、无硬边。
    - 使用确定性 `Mulberry32` 随机生成单元格与约 `18%` 蓝色高亮字，动态态每 `75ms` 翻转约 `12%` 单元格；定格态推进至固定第 `42` 步绘制。
  - **状态胶囊 `.status-pill`**（`position: absolute; top: 186px; left: 50%; transform: translate3d(-50%, 0, 0); height: 32px; padding: 0 14px; border-radius: 999px; gap: 8px; z-index: 3`）：左 `14×14` SVG 圆弧旋转指示器（`r=5.25, stroke-width=1.75, stroke-dasharray="23.5 33"`，定格角 `225deg`）+ `Updating your wallet balance`（`Inter 500 12.5px`）。
  - **进度说明**（`position: absolute; top: 242px; left: 22px; right: 22px; text-align: center`）：主标题 `Adding your funds...`（`Inter 600 19px/25px; -0.02em`，三个省略点透明度依次递减 `0.66 / 0.42 / 0.22` 并循环波浪呼吸），下方两行（`margin-top: 7px; font: 400 13px/19px Inter` 次色）：`We're confirming your card payment.` / `Your balance will update once it's ready.`。
  - 实时流转停留 `2300ms` 自动进入完成态；定格态下点击卡片或按 `Enter` 可推进到完成态，按 `Escape` 返回表单态。
- **态 C · 完成态（`data-phase="success"`）**：
  - `top: 186px` 居中展示 `You're all topped up`（`Inter 600 19.5px/25px; -0.02em`）与两行说明 `$500.00 is now in your USD vault.` / `Ready for your next allocation.`；底部 `bottom: 22px` 通栏按钮 `Add more funds`（高 `42px; border-radius: 12px`），点击收起蓝卡复位回态 A。

## 截图与 URL 参数
- 封面截图使用视口 `640×400`（2× 输出 `1280×800`）、`query: "?state=processing&amount=500"`：精准定格在加密处理态——顶部中央 `156×98` 钴蓝卡（`Primary vault` / `4f92 ... 814`）悬浮于椭圆径向渐隐的灰/蓝加密 ASCII 单字矩阵云前，下方 `top: 186px` 悬浮带蓝色旋转圆弧的 `Updating your wallet balance` 胶囊，底部居中呈现 `Adding your funds...` 与两行确认文案。
- 同时支持 `?state=idle&amount=500`、`?state=idle&amount=0`、`?state=success&amount=500`。
