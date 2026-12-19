# Bencho

- 链接：https://bencho.dev（组件详情 `/blocks/<slug>`）
- 许可证：付费商业组件库（Pro 订阅解锁全部组件和源码），免费档只开放部分组件的在线预览；网站未给出开源许可证，按「保留所有权利」处理。本仓库不转载它的代码、提示词、素材和文案，只取免费在线预览里**看得见、量得到**的技法与数值，代码全部自写。
- 读取：2026-12-19，免费在线预览（未登录）。

## 声明 / Notice

本仓库的 `bencho-*` demo 是**技法复刻**：只参考 Bencho 免费在线预览的画面和交互，自行测量（计算样式、几何、逐帧时序），自己写代码；数据、文案和图标全部替换。过程中没有登录、注册或付款，没有调用它的 MCP，也没有下载或解包它的 JS bundle 和 Pro 源码。每个 demo 的 `demo.json` 写明参考的 Bencho 组件名称和链接。原作的设计与名称归原作者所有。如权利人认为某个 demo 不妥，请提 issue，我们会修改或下架。

The `bencho-*` demos in this repository are **technique studies**. They are based only on what Bencho's free live previews show and do. Every value was measured by us (computed styles, geometry, frame-by-frame timing), and all code was written from scratch. Data, copy and icons are all replaced. We never signed in, signed up or paid. We never called its MCP, and never downloaded or unpacked its JS bundle or Pro source. Each demo's `demo.json` names the Bencho component that inspired it and links to it. The original designs and names belong to their author. If the rights holder objects to any demo, please open an issue and we will change or remove it.

## 方法

- 只挑免费、能直接操作的组件；Pro 组件在未登录时只给静态图，不做。
- 测量：ego 浏览器读计算样式与几何，逐帧记录时序；弹簧参数按记录的位移曲线拟合。
- 对照：同倍率、同状态截图并排比较。原站预览带设备倍率 2，比较前先核对两边图片尺寸一致；有的组件在原站预览里放大了 1.3 倍，demo 按组件本身的 CSS 尺寸做。

## 取用对照表

一行一个 demo，后续条目直接在表尾追加。

| demo | Bencho 组件 | 取用的技法 |
|---|---|---|
| `bencho-slingshot` | [Slingshot](https://bencho.dev/blocks/slingshot) | 皮筋包住小球的拉伸外形、拉满颤动、松手后重力飞行与墙面反弹、静止后淡出复位 |
| `bencho-wake-slider` | [Wake slider](https://bencho.dev/blocks/wake-slider) | 36 根竖条扫过时最多弹高 20px、180ms 衰减的拖拽尾迹 |
| `bencho-eye-tracker` | [Eye tracker](https://bencho.dev/blocks/eye-tracker) | 眼睛跟随指针、按压眯眼与逐字打出的气泡 |
| `bencho-like` | [Like](https://bencho.dev/blocks/like) | 540ms 圆环与 7 根彩点辐条爆开、心形冲到 1.39 倍、计数纵向滚动 |
| `bencho-heat-word` | [Heat word](https://bencho.dev/blocks/heat-word) | WebGL 元球热场，悬停加热变色，点击融化成下一个图形 |
| `bencho-magnet-select` | [Magnet select](https://bencho.dev/blocks/magnet-select) | 选中项弹簧放大到 1.281 倍并推开邻项，指针靠近时整组微倾 |
| `bencho-label-input` | [Label input](https://bencho.dev/blocks/label-input) | 标签 420ms 上浮缩到 0.78、字母 25ms 错峰跳动、描边缺口瞬开与 220ms 加深加粗 |
| `bencho-step-player` | [Step player](https://bencho.dev/blocks/step-player) | 当前步 520ms 伸展成 36px 墨条、墨量淡入后匀速填满、播放与暂停图标 300ms 变形 |
| `bencho-liq-toggle` | [Liquid toggle](https://bencho.dev/blocks/liq-toggle) | 弹簧推动滑块（k220 / c28），拉伸量随速度变化，最大 1.112×0.90 |
| `bencho-pull` | [Pull](https://bencho.dev/blocks/pull) | 280·(1−e^(−d/280)) 下拉阻尼、卡片底边按 3.3·y^0.685 伸长、过 58px 松手刷新、新数据 480ms 补间 |
