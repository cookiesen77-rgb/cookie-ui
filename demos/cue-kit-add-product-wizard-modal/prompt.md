# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `add-product-wizard-modal` 的锁视口四步创建向导弹窗（顶部渐变网格装饰、胶囊步骤条三态、表单即时校验与草稿持久、900ms 发布过渡与结果汇总）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外无其他外链资源），实现一个居中展示的四步「新增商品」向导弹窗（Add Product Wizard Modal），打开页面即处于弹窗展开状态：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`。

## 视觉与尺寸 Token
- 页面背景 `#e6e6e6`，半透明遮罩 `rgba(0,0,0,0.35)`，正中弹窗宽 `max-width: 480px; width: 100%`，`max-height: calc(100vh - 40px)`，圆角 `18px`，底色 `#ffffff`，阴影 `0 24px 60px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.06)`。视口锁定不出现整页滚动，仅内部步骤面板区可纵滚（自定义 6px 细滚动条）。
- 顶部装饰网格：弹窗 `::before` 高 `140px`，`20px × 20px` 发丝方格（`#f2f2f5`），纵向 `mask-image: linear-gradient(to bottom, #000 0%, transparent 100%)` 渐隐。
- 内边距 `20px 24px 22px`；品牌主色 `#3358df`（hover `#2949c2`、浅底 `#eaf0ff`），文字 `#0f1114`，弱化 `#7a7d85`，描边 `#ececf1` / 强描边 `#dedee5`，芯片底 `#efefef`，成功 `#dcf7e3` / `#16a34a`，错误 `#ef4444`。
- 字体用系统无衬线 `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`。数字与价格开启 `tabular-nums`。

## 结构与四步流程
1. **顶部栏（Header）**：左侧 `40×40`、`r11` 蓝渐变图标底（内嵌 20×20 白色购物袋线框 SVG）+ 标题 `Add Product`（17px / 600 / `-0.3px`）与副标题 `Add a new product to your store.`（12.5px 弱化）+ 右上 `30×30` `r8` 关闭钮（hover 浅灰底；关闭后显示居中的 `Open Add Product wizard` 黑色胶囊钮可重新打开）。
2. **四步胶囊步骤条（Stepper）**：底色 `#efefef`、`r12`、`padding: 5px`、`gap: 4px`；四项 `1 General`、`2 Pricing`、`3 Files`、`4 Settings`（`padding: 7px 6px`、`r8`、`11.5px / 500`），前置 `18×18` 圆形编号（9px / 700）。三态：未到浅灰圆、当前白底胶囊带轻微阴影 + 蓝圆、已完成绿圆显示 `✓` 且文字变 `#2949c2`。点已完成步骤直接回跳，点后续步骤先校验当前步。
3. **步骤内容区（Panels）**：外框 `1px solid #ececf1`、`r12`、`padding: 14px`，下方一句 `11px` 弱化说明。每次切步入场动效 `0.25s ease`（`opacity 0→1` + `translateY(4px→0)`）。
   - **Step 1 General**：`Name *`（必填，空值标红框 + 焦点 + 底部错误 Toast `Name is required`，输入即清红）、`Description`（不可拖高 textarea，最小高 56px）、`Category` 下拉（UI Kit / Template / Icons / Illustrations / Typeface / Other）。
   - **Step 2 Pricing**：双列网格（gap 12px）放 `Price *`（必填且 > 0）与 `Compare-at`，均带左侧固定货币前缀符号（`padding-left: 24px`）；下方通栏 `Currency` 选择（USD / EUR / GBP / INR / JPY，切换同步前缀符号）。
   - **Step 3 Files**：`1.5px dashed` 拖放区（`r10`、`padding: 20px 14px`、底 `#fafafb`，拖入时蓝框浅蓝底），支持拖拽/选择本地图片，并提供 `Add sample` 按钮可一键生成内联 SVG 样例图；下方自适应缩略图网格（`minmax(72px, 1fr)`，1:1 正方，`r8`），每张右上 `18×18` 黑色半透明删除钮；上限 10 张，底部实时显示 `{n}/10 selected.`，超限弹错误 Toast `Max 10 images`。
   - **Step 4 Settings**：4 行开关（`Publish immediately` 默认开、`Allow guest checkout` 默认开、`Track inventory` 默认关、`Send launch email` 默认关），每行含标题+说明+右侧 `34×20` 胶囊开关（`role="switch"`，16×16 白圆钮开启右移 `14px`）。
4. **底部操作栏（Footer）**：Step > 1 显示透明底 `← Back`，中间灰底 `Save as draft`（保存草稿至 `localStorage` 并弹 `Draft saved` Toast；下次打开自动恢复并弹 `Draft restored`），右侧 `flex: 1` 主蓝钮（Step 1–3 为 `Next step →`，Step 4 为 `Publish product`）。
5. **发布与完成态**：点 `Publish product` 禁用按钮显示 `Publishing…` 900ms，清草稿并进入完成态（隐藏步骤条）：`56×56` 浅绿圆勾以 `0.4s cubic-bezier(0.16, 1, 0.3, 1)` 缩放入场，标题 `Product added`，`<dl>` 汇总卡片展示 Name / Price（含划线 Compare-at）/ Images / Published；底栏切换为 `Add another` + `View product →`。
6. **Toast**：底部居中（`bottom: 24px`），深底白字 `r10`，左侧绿 `✓` 或红 `!`，1800ms 后自动收起。

## 响应式、主题与无障碍
- `<= 520px`：弹窗全宽、内边距 `18px 18px 20px`、步骤条隐藏文字只留数字圆；`<= 380px` 价格双列变单列；矮视口（`max-height: 460px`）适度收紧竖向留白保证弹窗完整可见。
- 跟随 `prefers-color-scheme: dark` 提供深色表面与边框分层；所有按钮、开关、步骤项有清晰 `:focus-visible` 外框；按 Esc 关闭弹窗（输入法组字时不响应）。
- `prefers-reduced-motion: reduce` 下取消面板切步、完成弹入、Toast 与开关动画。
- 支持 URL 参数 `?step=1|2|3|4|done` 直接进入对应状态。
