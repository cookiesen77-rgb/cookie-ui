# Prompt

> 技法参考 Cue 组件 Swipe To Pay Success Ring（https://www.cuedesign.space/?c=cue353），代码自写、素材自绘、文案原创。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。

做一个单文件 HTML（除 Google Fonts 外零外部依赖），实现一个带明暗切换、滑动确认支付与成功发光内环回执态的转账卡片（Swipe To Pay Success Ring），支持 `?done` 参数直接展示完成态、`?theme=dark|light` 参数预设主题：

## 字体、视觉与尺寸
- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Inter:wght@400;500;600`；全局 `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`。
- 页面外底浅色 `#ededf0`、深色 `#050507`（切换过渡 `400ms cubic-bezier(.23,1,.32,1)`），垂直居中排列顶部主题开关与主卡片（`gap: 28px`）。
- 顶部主题切换器：`Dark` + 胶囊轨道（`44×24px`，圆角 `999px`，浅色白底 / 深色 `#242429`，蓝色滑球 `18×18px` `#6b7bff` 位移 `20px`）+ `Light`（`500 14px`）。
- 转账主卡片：宽 `420px`（`max-width: 100%`）、圆角 `34px`、内边距 `30px 26px 22px`、浅色底 `#ffffff` / 深色底 `#18181c`、内描边 `inset 0 0 0 1px rgba(20,20,30,0.08), inset 0 1px 0 rgba(255,255,255,0.06)`（深色 `rgba(255,255,255,0.08)`）、`overflow: hidden`。
  - 顶部标题行：左为 `Send money`（`500 26px/1.15`，字距 `-0.025em`）+ 副标题 `Pick someone and choose an amount`（`15px/normal`，`#8a8a93`）；右为 `44×44px` 圆形重置/关闭按钮（`×` 图标，内描边 `1px`）。
  - 收款人居中区（`margin-top: 38px`）：`52×52px` 圆角 `16px` 渐变蓝紫头像块（`linear-gradient(150deg, #aeb6ff 0%, #6b7bff 100%)`，居中白字 `CL` `600 15px letter-spacing: 0.01em`，完成后切换为白色对勾 SVG）、大写微标 `SENDING TO`（`margin-top: 12px`，`12px/1.4`，`letter-spacing: 0.08em`，`#8a8a93`）、姓名 `Clara Lin`（`margin-top: 4px`，`500 19px/1.4`，`letter-spacing: -0.01em`）。
  - 金额显示（`margin: 26px 0 44px`）：居中 `500 58px/58px`、`letter-spacing: -0.04em`、`font-variant-numeric: tabular-nums`、`$4,280` 用主文字色、小数部分 `.75` 用弱化色 `#8a8a93`。
  - 明细列表（`margin-bottom: 18px`，2 行，每行 `padding: 8px 0; line-height: 1.3`）：左侧 `18×18` 线性 SVG 图标 + 文案（`16px`），右侧 `#6b7bff` `500 16px` 等宽数值：
    - 待支付：`Balance available` `$9,640` / `Transfer fee` `$2.40`
    - 完成后：`Balance left` `$5,356.85` / `Arrived` 当前时间（图标切为时钟 SVG）
  - 滑动支付轨道：宽 `100%`（桌面 `368px`）、高 `62px`、圆角 `18px`、内边距 `4px`、浅色淡蓝紫渐变 `linear-gradient(90deg, #dfe1f8, #ebecf8)`（深色 `rgba(107,123,255,0.14)`）。
    - 左侧拖拽滑块（`role="slider"`，`tabindex="0"`）：`54×54px`、圆角 `14px`、底色 `#6b7bff`、白色双右箭头 `»` SVG。
    - 轨道文字 `Swipe to pay`（`500 17px/normal`，`letter-spacing: 0.01em`，`padding-left: 58px` 避开滑块光学居中，使用 `linear-gradient(90deg, #6b7bff 0%, #6b7bff 40%, #c4caff 50%, #6b7bff 60%, #6b7bff 100%)` 配合 `background-clip: text` 实现柔和亮带）；拖拽时起始位显出一个 `34×34px` 浅蓝空心圆环，文字随位移线性渐隐。
  - 底部安全说明（`margin-top: 14px`，`13px`，`#8a8a93`）：`Payments secured by ` **`VaultPay`**（`600`，`#6b7bff`）。

## 交互、动效与边界
- 拖拽滑块使用 `setPointerCapture` 1:1 跟手（拖动中关闭 transition，禁文字选中，`touch-action: none`）；释放时进度 `≥ 80%` 或进度 `≥ 55%` 且末速度 `> 0.45px/ms` 即触发提交，否则 `320ms cubic-bezier(.23,1,.32,1)` 弹性回弹到起点。
- 键盘操作：聚焦滑块后按 `ArrowRight` / `ArrowLeft` 步进 25%，按 `End` / `Enter` / `Space` 直接触发提交。
- 状态机流程：
  1. `sending`（`850ms`）：滑块锁在右端并切换为 `20×20` 白色旋转加载环，轨道文字改为 `Sending...`。
  2. `burst`（`600ms`）：顶部蓝紫径向光波向上展开，卡片内容短暂 `blur(8px)` 过渡并切换为回执文案（`Money sent` / `Clara will see it in a few seconds` / `SENT TO` / 头像变对勾），轨道淡出并切出同尺寸蓝色实心 `Done` 按钮（高 `62px`、圆角 `18px`）。
  3. `done`：光波收束为整张卡片内沿发光的蓝紫成功光环（`inset 0 0 28px 6px rgba(107,123,255,0.3), inset 0 0 0 1.5px rgba(107,123,255,0.35)`）；点 `Done` 或右上角 `×` 重置回 `idle`。
- 响应式：`390px` 窄屏无横向滚动，金额字号收至 `50px`；视口高 `≤ 450px` 且宽 `≥ 600px`（`640×400` 预览图）时整体按 `scale(0.6)` 居中完整展示。
- 所有按钮与滑块带 `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 下取消模糊与位移过渡，仅保留透明度切换。
