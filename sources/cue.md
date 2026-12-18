# Cue

- 链接：https://www.cuedesign.space（组件详情 `?c=cueNNN`，公开预览 `live/run.html?id=cueNNN&card`）
- 作者：Alok Srivastava
- 许可证：付费商业组件库，网站未给出开源许可证，按「保留所有权利」处理。本仓库不转载它的代码、提示词、素材和文案，只取公开预览里**看得见、量得到**的技法与数值，代码全部自写。
- 读取：2026-12-18，公开预览页（未登录）。
- 同站的 Cue Kit（kit.cuedesign.space）不在本文件范围内，由另一份来源记录。

## 声明 / Notice

本仓库的 `cue-tech-*` demo 是**技法复刻**：只参考 Cue 公开预览画面和交互，自行测量（计算样式、几何、逐帧时序），自己写代码；人物、文案、图标和插图全部替换。过程中没有登录、注册或付款，没有使用免费额度生成或复制提示词，没有调用它的 MCP / WebMCP，也没有下载或解包它的 JS bundle。每个 demo 的 `index.html` 注释与 `demo.json` 写明参考的 Cue 组件名称和链接。原作的设计与名称归原作者所有。如权利人认为某个 demo 不妥，请提 issue，我们会修改或下架。

The `cue-tech-*` demos in this repository are **technique studies**. They are based only on what Cue's public previews show and do. Every value was measured by us (computed styles, geometry, frame-by-frame timing), and all code was written from scratch. People, copy, icons and illustrations are all replaced. We never signed in, signed up or paid. We never used free credits to generate or copy prompts, never called its MCP / WebMCP, and never downloaded or unpacked its JS bundle. Each demo's `index.html` comment and `demo.json` name the Cue component that inspired it and link to it. The original designs and names belong to their author. If the rights holder objects to any demo, please open an issue and we will change or remove it.

## 方法

- 同视口对照：1440×900 与 390×844，无头 Chrome（CDP）同时打开原件公开预览和 demo。
- 测量手段：
  - 字体用 `getComputedStyle` 与 `document.fonts`；
  - 几何用成对元素的 `getBoundingClientRect`；
  - 时序用 `requestAnimationFrame` 逐帧记录，曲线用网格搜索拟合 `cubic-bezier`；
  - 原件会在加载后重挂载一次、时间线重启，所以时序以里程碑文字对齐，不用首次出现的时刻。
- 浏览器选择：ego 浏览器窗口被遮挡时 rAF 会被节流到约 7fps，JS 驱动的时间线一律改用无头 Chrome（60fps）测。
- 像素证明：同视口、同状态截图，判定同 `compare -metric AE -fuzz 8%`（RGB 欧氏距离超过 8% 记为不同），无限循环动画统一停在第 0 帧。剩余差异逐处解释，只允许改写文案、替换图标 / 插图、原件实时读数造成的差异。
- 透明度说明：upload-states 的悬停 / 拖入 / ≤420px 断点数值，是从页面 CSSOM 读取规则值作为测量依据，没有复制规则文本。之后的 demo 只在真实交互状态下读计算样式。

## 取用对照表

一行一个 demo，后续条目直接在表尾追加。像素差异列写「1440 / 390」，多个状态用顿号分隔。

| # | demo | Cue 组件 | 原件标注的参考 | 字体 | 几何 | 像素差异（fuzz 8%） | 时序 | 替换 |
|---|---|---|---|---|---|---|---|---|
| 1 | `cue-tech-glow-chat-input` | [Morphing Glow Chat Input](https://www.cuedesign.space/?c=cue183) | 页面未标注 | Inter（0 误差） | 1440 / 390 全部 Δ0 | 0.846% / 1.162% | 0.6s / 2s、`cubic-bezier(.4,0,.2,1)` 同值 | 品牌名改「Studio」；图标与原件同用 Material Icons（Apache-2.0） |
| 2 | `cue-tech-tool-approval` | [Agent Tool Approval Card](https://www.cuedesign.space/?c=cue277) | 页面未标注 | Inter + JetBrains Mono（0 误差） | 1440 / 390 全部 Δ0 | 3.465% / 5.141% | 0.9s / 1.5s / 0.45s / 0.2s、`cubic-bezier(.2,.8,.2,1)` 同值 | 工具名、金额、文案改写 |
| 3 | `cue-tech-thinking-trail` | [AI Thinking Trail](https://www.cuedesign.space/?c=cue279) | 页面未标注 | Inter（0 误差） | Δ0（答案段起点因文案短 4 字差 40–80ms） | 1440：4s 1.196%、5.7s 1.3%、11s 3.645%、26s 7.912%；390：11s 5.801%、26s 12.737% | 各阶段起点差 ≤41ms | 网站与引用改为虚构站点；球体自绘；图标用 Lucide（ISC） |
| 4 | `cue-tech-verify-code` | [Verify Button Code Dialog](https://www.cuedesign.space/?c=cue337) | 页面未标注 | Inter（0 误差） | 四态 Δ0（按钮 +1px、重发行 +3.6px 来自文案） | 静止 0.361% / 0.371%，打开 3.992% / 3.884%，成功 3.512% / 3.417% | 打开 405 vs 407ms，关闭回显 739 vs 732ms | 信封插图与对勾自绘；关闭图标 Lucide |
| 5 | `cue-tech-upload-states` | [Stateful Dark Upload Card](https://www.cuedesign.space/?c=cue206) | 页面未标注 | Inter + JetBrains Mono（0 误差） | 七态 × 两视口 Δ0 | 就绪 2.341% / 2.867%，上传 1.355% / 1.379%，失败 2.36% / 3.129%，完成 2.051% / 2.706% | 各段与原件 4 次均值差 ≤3.2% | 文件名、文案改写；图标 Lucide |
| 6 | `cue-tech-brush-timeline` | [Brushable Audit Log Timeline](https://www.cuedesign.space/?c=cue275) | 页面未标注 | Inter（0 误差） | 八态 × 两视口 Δ0（文案宽度除外） | 默认 1.939% / 4.999%，刷选 1.222% / 4.086%，撤销 2.155% / 5.655%，空结果 0.716% / 2.526% | 过渡与动画时长、曲线、延迟逐项一致 | 人物、条目、实体全部虚构；图标 Lucide |

## 早批条目

更早入库的 14 个 demo，按当时的门槛验收（几何与时序实测、one-shot 盲测），没有逐态的像素对照，所以单独列出，不和上表混在一起。

| demo | Cue 组件 | 取用的技法 |
|---|---|---|
| `cue-tech-model-picker` | [AI Model Picker Menu](https://www.cuedesign.space/?c=cue303) | 可搜模型下拉、开关项混排、级联子菜单悬停宽限与键盘导航（代码/图标/文案全部自写替换） |
| `cue-tech-refine-filter` | [Refine Filter Panel](https://www.cuedesign.space/?c=cue204) | 双层同心圆角壳、可移除筛选胶囊、grid-rows 分组手风琴与底部键帽键盘游标 |
| `cue-tech-swipe-pay` | [Swipe To Pay Success Ring](https://www.cuedesign.space/?c=cue353) | Pointer Capture 滑动确认、速度阈值提交/回弹、加载态与内发光成功回执 |
| `cue-tech-api-keys` | [API Keys Manager Card](https://www.cuedesign.space/?c=cue270) | 脱敏密钥列、7 天迷你柱图、状态点、一键复制绿勾反馈、行内吊销确认与展开新建表单 |
| `cue-tech-scroll-icon-dock` | [Icons-to-Text Scroll Choreography](https://www.cuedesign.space/?c=cue150) | 900vh 钉住视口四阶段编排、FLIP 共享元素行内停靠、乱序淡入 |
| `cue-tech-cryptic-decoder` | [Cryptic Decoder Reveal](https://www.cuedesign.space/?c=cue095) | 等宽波浪前沿 17ms/字、13 字彩色乱码尾窗、悬停单词独立重演 |
| `cue-tech-radial-dial` | [Radial Processing Dial](https://www.cuedesign.space/?c=cue231) | 72 根 SVG 径向刻度、径向渐变遮罩外亮内暗、文字流光与双配色状态机 |
| `cue-tech-timer-slider` | [Numbered Timer Testimonial Slider](https://www.cuedesign.space/?c=cue238) | 直角平铺卡、6s 线性 scaleX 计时条驱动无限循环、拖拽与键盘 |
| `cue-tech-slot-nav` | [Icon-To-Label Slot Nav](https://www.cuedesign.space/?c=cue181) | 72×72 图标格悬停 700ms 横向伸展、图标上滚与大写标签下滚的老虎机切换 |
| `cue-tech-stacking-toasts` | [Stacking Toast Notifications](https://www.cuedesign.space/?c=cue297) | 角落牌堆缩放堆叠、悬停等距展开、侧滑甩走与 Promise/Undo 态 |
| `cue-tech-price-calculator` | [Self-Building Price Calculator](https://www.cuedesign.space/?c=cue313) | 拉丝金属分段器、48 格对数刻度滑块、自建明细与里程表数字滚动 |
| `cue-tech-status-pill` | [Payment Status Pill](https://www.cuedesign.space/?c=cue362) | 弹簧浮现状态胶囊、加载弧变形对勾、文字纵滑切换与完成扫光 |
| `cue-tech-slant-transition` | [Diagonal Slant Page Transition](https://www.cuedesign.space/?c=cue285) | 对角 clip-path 全屏扫过转场与双行衬线标题错峰入场 |
| `cue-tech-shine-card` | [Collectible Card Metal Shine Pair](https://www.cuedesign.space/?c=cue044) | 父级共享透视、hover 固定 3D 仰倾与 skewX 斜向一次性扫光 |

## 没采用

- 原件的自定义鼠标指针：它属于预览宿主页，不属于组件。
- 原件在开始上传、完成、展开等时刻把焦点丢回 `body` 的行为：demo 改为让焦点跟到新视图的主操作上，并在各 demo 的 `notes` 里写明。
- 付费层的源码、提示词与 MCP 接口：红线之外，一律不碰。
