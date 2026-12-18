# Prompt · 灵动岛顶栏反馈投票（Dynamic Island Feedback Notch）

> 技法出处：Cue Kit（`dynamic-island-feedback-notch`，MIT）。复用重点：顶栏挂接凹角刘海（`radial-gradient` 反向圆角）、`@property --dnp-notch-gap` 联动过渡、三态叠层切换、V1 竖向 / V2 横向双形态与反转暗色主题。

做一个单文件 HTML（零 JS 依赖，仅用 Google Fonts `<link>` 加载 `Inter` 400/500/600 并带 `display=swap`），实现挂在应用顶栏正中的灵动岛式反馈投票组件：

## 1. 页面壳体与配色
- 字体加载与行高：`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">`，`font-family: Inter, sans-serif; line-height: 1.5`。
- 浅色主题（默认）：页面背景 `#FAFAFA`，文字 `#333333`；顶栏高 `50px`、纯白 `#FFFFFF`、左右内边距 `32px`，左侧品牌 `◆ Northstar`（16px / 600 / `line-height: 24px` / `-0.02em`）+ 三个可切换导航标签（`Commands` / `Logs` / `Metrics`，14px / 500 / `line-height: 21px` / `padding: 0`，默认 `#666666`，当前项和 hover 为 `#000000`）。
- 暗色主题（点右下角 `Dark` 切换，或系统 `prefers-color-scheme: dark`）：页面与顶栏变 `#000000`，文字 `#FFFFFF`，刘海整体反转为浅色渐变 `linear-gradient(180deg, #FFFFFF 0%, #F5F7FA 100%)`、文字 `#111111`、按钮底 `#F3F4F6` 描边 `#E5E7EB`、凹角底色翻为 `#FFFFFF`、外阴影变为白色柔光 `inset 0 1px 0 #fff, 0 0 0 1px rgba(255,255,255,0.1), 0 12px 30px rgba(255,255,255,0.08)`。
- 注册 CSS 自定义属性 `@property --dnp-notch-gap { syntax: '<length>'; initial-value: 160px; inherits: true; }`，顶栏对 `--dnp-notch-gap` 做 `0.6s cubic-bezier(0.16, 1, 0.3, 1)` 过渡；V2 横向展开时通过 `:has(.dnp-notch.expanded)` 扩展到 `530px`。

## 2. 灵动岛容器与三态几何
- 绝对定位于顶栏顶部正中：`top: 0; left: 50%; transform: translateX(-50%); z-index: 100`。
- 浅色主题下刘海背景 `linear-gradient(180deg, #1A1A1A 0%, #000000 100%)`，四层阴影：`inset 0 -1px 1px rgba(255,255,255,0.25), inset 1px 0 1px rgba(255,255,255,0.08), inset -1px 0 1px rgba(255,255,255,0.08), 0 12px 24px rgba(0,0,0,0.15)`。
- 顶部左右两侧 `::before` / `::after` 各 `16×16px` 凹角伪元素，用 `radial-gradient(circle at 0 100%, transparent 16px, #1A1A1A 16px)`（左侧 `left: -16px`）与 `circle at 100% 100%`（右侧 `right: -16px`）衔接顶栏，随 `.active` 淡入。
- **态 1 · 收起态（Compact）**：加载后 `500ms` 落下至 `280 × 50px`、底部圆角 `20px`；内部居中横向排列 18×18 对话气泡 SVG（`stroke-width: 2.5`，颜色 `#7B61FF`，`2s infinite alternate` 呼吸脉冲）+ 文案 `Quick question for you 👋`（14.5px / 500 / 白色），延迟 `300ms` 淡入。
- **态 2 · 展开态（Expanded，悬停或点击/回车触发展开）**：
  - **V1 竖向模式（默认）**：展开至 `320 × 440px`（视口高 ≤ 450px 时自适应为 `376px` 以免裁切）、底部圆角 `24px`；高度展开 `1s cubic-bezier(0.16, 1, 0.3, 1)`，宽度与圆角 `0.6s`。内部垂直排布标题 `How do you like the new Dashboard?`（16px / 600）与 5 个选项按钮（`Excellent 🤩`、`Good 🙂`、`Average 😐`、`Poor 😕`、`Terrible 😫`），每项 `padding: 14px 18px`、圆角 `12px`、底 `rgba(255,255,255,0.06)`、边框 `1px solid rgba(255,255,255,0.1)`；5 个选项按 `0.15s / 0.25s / 0.35s / 0.45s / 0.55s` 错峰上浮淡入；悬停变亮 `rgba(255,255,255,0.15)` 并 `scale(1.03)`。
  - **V2 横向模式**：展开至 `min(1020px, calc(100vw - 32px)) × 84px`、底部圆角 `42px`；弹簧曲线 `0.8s cubic-bezier(0.34, 1.56, 0.64, 1)`；选项横排为全圆角胶囊（`padding: 10px 16px; border-radius: 100px`），按 `0.15s ~ 0.35s`（步进 50ms）错峰入场，悬停 `translateY(-4px) scale(1.05)`。
- **态 3 · 提交与退场（Submitted → Hidden）**：点击任意选项后隐藏投票内容，延迟 `200ms` 缩放淡入 28×28 绿色对勾圆图标（`#34D399`）+ `Thanks for your feedback!`（16px / 600）；停留 `1500ms` 后高度归 `0`、透明并 `translateY(-20px)` 收回顶栏；底部居中出现 `Show Notch Again` 按钮可重新触发。

## 3. 控件、响应式与可访问性
- 右下角提供轻量切换胶囊（`V2 Pill` / `Dark` 两个 `aria-pressed` 按钮），切换模式时重播落入动画。
- 支持 URL 参数直接定位状态：`?open` 或 `?state=expanded` 直接展开，`?state=submitted` 直接停在提交成功态，`?mode=horizontal` 启用 V2，`?theme=dark` 启用暗色。
- 窄屏（≤ 720px）隐藏顶栏标签并缩窄内边距，≤ 520px 隐藏左侧品牌文字，390px 宽无横向滚动、不与刘海重叠。
- 完整键盘支持（Tab 焦点环可见、Enter/Space 展开或选择、Esc 收起且输入法组字时不触发）。
- `@media (prefers-reduced-motion: reduce)` 下去掉脉冲动画与弹性位移，所有过渡降级为 `opacity 0.2s ease`。
