# Prompt · 编号计时评价轮播

> 技法来源：Cue「Numbered Timer Testimonial Slider」（https://www.cuedesign.space/?c=cue238）。借鉴的是「纯黑直角平铺轮播 + 当前卡底部线性计时条驱动无限循环自动切换 + 指针拖拽 / 底部短横指示器 / 方向键 / 悬停暂停联动」。代码全部自写，文案与人名已改写。

做一个单文件 HTML（零依赖、不加载外部字体和图片），在纯黑舞台上做一个 5 张编号评价卡的横向无限循环计时轮播。

## 页面与配色（固定暗色建筑平铺风格）

- 舞台纯黑 `#000000`（`color-scheme: dark`），通过 Google Fonts 加载 `Inter:wght@400;500`（`display=swap`），`font-family: "Inter", "PingFang SC", system-ui, sans-serif`，无横向滚动（`overflow-x: clip`）。主区 `.slider-section` 纵向居中，上下内边距 `63px`（≤700px 时 `59px`）。
- 色值：卡片底 `#313131`、卡内分隔细线 `#1f1f1f`、右侧缩写块底 `#4a4a4a`、主标题 `#ffffff`、引文 `#f5f5f5`、作者 `#f0f0f0`、缩写字 `#d9d9d9`、编号 `#8d8d8d`、计数分母 `#8a8a8a`、箭头按钮描边 `#333333`、计时槽深蓝 `#1d3f8f`、计时填充亮蓝 `#3d7bff`、未选指示条 `#2a2a2a`。所有卡片、按钮、指示条均为 `border-radius: 0` 直角。

## 结构与精确尺寸

1. **顶部栏 `.slider-head`**：`padding: 0 12% 26px`，桌面端左右两端对齐（底对齐，`gap: 20px`）：
   - 左侧标题「What engineers say after shipping faster」：最大宽 `420px`，`30px / 33px`，字重 `400`，字距 `-0.75px`（自然折成两行）。
   - 右侧控制组 `.slider-nav`（`gap: 10px`）：等宽计数 `01 / 05`（`13px`，当前序号白色、其余 `#8a8a8a`）+ 左右两个 `40×40px` 方形箭头按钮（`1px solid #333333`，内含 `18×18px` 单色方向箭头 SVG，按压 `scale(.96)`）。
2. **卡片视口 `.viewport` 与轨道 `.track`**：视口 `padding-left: 12%; overflow: hidden; cursor: grab`，轨道 `display: flex; gap: 24px`，通过 `transform: translate3d(-offset, 0, 0)` 平移（`520ms cubic-bezier(.23, 1, .32, 1)`；拖拽中关闭过渡）。
3. **5 张编号评价卡 `.card`**：
   - 桌面宽 `480px`、高 `400px`（`flex: 0 0 480px`）；当前卡 `opacity: 1`，其余卡 `opacity: 0.55`（`320ms` 过渡，点击非激活卡可直切）。
   - 上半 `.card-body`：`padding: 34px 34px 37.44px`：编号 `01`–`05`（`20px`，`margin-bottom: 20px`，`#8d8d8d`，`tabular-nums`）+ 引文（`19.44px`，行高 `1.42`，字距 `-0.012em`，`#f5f5f5`，5 条同长度级别约 115–160 字符的英文工程反馈文案）。
   - 下半 `.card-foot`：高 `101px`，`border-top: 1px solid #1f1f1f`，左右分栏：左侧英文作者姓名与头衔（`padding: 20px 34px`，`15.12px`，行高 `1.45`，两行）；右侧 `101px` 宽缩写方块（`#4a4a4a`，`border-left: 1px solid #1f1f1f`，居中显示两位字母缩写 `CV / RP / HL / TN / NO`，`25.92px`，字距 `-0.02em`）。
   - 底部计时条 `.card-bar`：高 `11px`，底色 `#1d3f8f`，内部填充条 `<i>` 用 `#3d7bff`、`transform-origin: left center`、`transform: scaleX(0 → 1)` 纯合成属性推进。
4. **底部短横指示器 `.dots`**：`padding: 28px 12% 0`，`gap: 8px`，5 个 `28×4px` 短横按钮（用 `::before` 向上下各扩 12px 点击热区），激活项槽色 `#1d3f8f` 且内部亮蓝条与当前卡计时条同步 `scaleX`。

## 计时循环与交互

- 每张卡计时周期 `6000ms`（`requestAnimationFrame` 驱动），填满自动无缝切到 `(active + 1) % 5` 无限循环。
- 指针悬停卡片区或键盘焦点落入轮播区时暂停计时，移出后从原进度继续。
- 支持指针拖拽滑动（`setPointerCapture`，1:1 跟手位移；松手位移 `> 60px` 或速度 `> 0.11px/ms` 提交翻页），以及 `ArrowLeft` / `ArrowRight` 键盘切卡、点击卡片和点击短横直跳。

## 响应式、参数与减动降级

- `≤ 700px`：顶栏改为纵向左对齐，标题 `22px / 24px`；卡片宽 `76vw`（390px 视口下为 `296px`）、高 `316px`；正文内边距 `20px 20px 22px`、字号 `16px / 22.7px`；底栏高 `88px`、缩写块宽 `84px`、字号 `20px`；计时条高 `8px`。
- `≤ 460px` 矮视口（如 `640×400` 预览框）：收紧为顶栏单行横排、卡片 `360×262px`、底栏 `64px`，确保蓝色计时条与底部 5 枚短横指示器完整入镜。
- URL 参数 `?slide=0&p=0.28` 冻结在指定卡片与计时进度（便于关键帧截图对照）。
- `prefers-reduced-motion: reduce`：停止自动循环播放并关闭滑动/透明度过渡，仅保留手动点击与键盘切换，当前卡计时条以静态满格标示。
