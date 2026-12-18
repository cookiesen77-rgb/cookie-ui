# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `pixel-perfect-shop-onboarding` 的单色高对比四步购物偏好引导卡（进度条片段缩放、12×12 像素头像卡、双退格标签输入、指针捕获预算滑轨与评分匹配推荐页）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外无其他外链资源），实现一张居中展示的 `440px` 宽单色四步购物偏好引导卡（Pixel-Perfect Shop Onboarding）：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`。

## 视觉与尺寸 Token
- 页面背景 `#f0f0f0`，卡片 `width: min(100%, 440px)`，白到 `#fbfbfb` 极淡纵向底，圆角 `26px`，内边距 `26px 26px 20px`，1px `#e8e8ea` 描边加柔和落地影。
- 整体保持克制的**黑白单色**：步骤进度、滑轨填充、选中态与主按钮统一为 `#1f1f22`（不用渐变）；彩色仅出现在像素头像底砖、淡彩图标和商品插画砖。
- 次表面 `#f7f7f8`、描边 `#e8e8ea`、正文 `#1f1f22`、次级 `#5d5d64`、弱化 `#8e8e95`、标签胶囊 `#e6ecfb` / `#2a2f45`、建议胶囊 `#ececee`、粉心与待删高亮 `#ee5c8e`、已加购绿 `#2f9a5b`。数字全部开 `tabular-nums`。

## 固定顶部与底栏
- **四段进度条**：4 列等宽（`gap: 5px`），每段高 `6px` 全圆胶囊按钮，未达步骤禁用，点已达步骤带向左滑入动效回跳。进度填充通过 `::after` 的 `scaleX(0→1)` 以 `0.5s cubic-bezier(0.3, 0.8, 0.3, 1)` 展开。
- **状态行**：左显示 `<b>{step*25}% of your edit</b> ready ✦`，右为购物袋胶囊（图标 + 数量），数量变动时触发 `0.35s cubic-bezier(0.3, 1.6, 0.5, 1)` 缩放 1.18 弹跳。
- **徽章与标题**：居中灰底胶囊 `SMART PICKS`（第 4 步变 `YOUR EDIT`）；`h1` 为 `25px / 500 / -0.02em`；副标题 `14px / 1.45`、最宽 `340px`。
- **切步动效**：前进从右滑入 `translateX(26px→0)`，后退或回跳从左滑入 `translateX(-26px→0)`，`0.35s cubic-bezier(0.2, 0.8, 0.2, 1)`。
- **底部按钮**：`Back`（第 1 步禁用）+ 右侧黑底主按钮（高 `42px`、`r12`，外包 `2px` 白环 + `1.5px` 黑环的双重描边效果）。文案：1–2 步 `Continue`，第 3 步 `Show my edit`，第 4 步 `Start shopping` 或有加购时 `Checkout · n`，点击后变为 `Opening checkout…` / `Opening the shop…`。

## 四步交互细节（初始默认：Women / Linen, Sneakers, Minimal / M / UK 7 / ₹4,000）
1. **Step 1 — Who are you shopping for?**：2×2 卡片网格（`Women` / `Men` / `Kids` / `Home`，`r16`、`padding: 14px`），多选。每卡含 `46×46` 柔彩圆角底砖与内嵌 `12×12` crispEdges 像素风 SVG 头像（hover/选中时 `translateY(-2px) rotate(-4deg)` 抬起），右上 `18×18` 圆勾。全部取消时提示 `Pick at least one to continue.` 且主钮禁用。
2. **Step 2 — Pick the styles you love**：标签输入框（`min-height: 108px`、`r12`，支持 Enter / 逗号添加、粘贴逗号分隔批量添加、失焦自动提交、长度限 28 字、不区分大小写判重提示 `“x” is already on your list.`、上限 12 条）。删除支持点 `×` 或空输入框按两次 Backspace（第一次末标签亮粉框 `.pending`，第二次删除）。下方 `Popular right now:` 建议胶囊（Streetwear / Denim / Ethnic / Workwear / Athleisure / Pastels / Vintage / Monochrome / Boho），已选的隐藏；少于 3 条时禁主钮并提示还需几条。仅新添标签播放 `scale(.8→1)` 弹入。
3. **Step 3 — Your size and budget**：服装尺码 `XS–XXL` 单选胶囊（再点取消，未选禁主钮）；鞋码步进器 `UK 3–13`（边界禁钮）；预算滑轨（`₹500–₹10,000+`，步进 250，轨道高 `24px`，把手 `20px` 带 4 点纹并支持指针捕获拖拽及方向键 / PageUp / PageDown / Home / End，满额显示 `No limit`）。
4. **Step 4 — Your edit is ready**：顶部汇总胶囊（人群 + 前 4 风格 + 尺码 + 鞋码 + 预算）+ 2×2 匹配商品卡。按公式 `共享风格×2 + 人群匹配×3` 评分、过滤超预算项并取前 4，显示 `min(99, 62 + score×6)% match`。每卡含 1.7 比例扁平矢量商品插画砖、心愿单粉心切换、价格与划线原价、`Add ⇄ Added ✓`（绿底）。仅在进入第 4 步时播放 60ms 错峰入场，加购或点赞不重放卡片动画。

## 响应式、主题与无障碍
- `<= 420px`：卡片贴边铺满，内边距 `22px 18px 18px`，`r22`，`h1` 缩至 `22px`；无横向滚动。矮视口（`max-height: 460px`）等比缩放保证完整展示。
- 跟随 `prefers-color-scheme: dark` 反色适配；所有控件带清晰 `:focus-visible` 环；滑块具 `role="slider"` 与完整 `aria-value*`；`prefers-reduced-motion: reduce` 关闭全部动画与过渡。
- 支持 URL 参数 `?step=1|2|3|4` 直接预览对应步骤。
