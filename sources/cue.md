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
| 7 | `cue-tech-effort-slider` | [AI Effort Slider](https://www.cuedesign.space/?c=cue397) | 页面未标注 | Inter（0 误差） | 1440 / 390 全部 Δ0 | 1440：默认 0.200%、Ember80 0.299%、Tide36 0.367%、Tide80 0.559%；390：默认 0.788% | 标题色 0.5s、注脚 0.3s、主题切换 0.2s 与原件一致 | 主题、档位、标签文案改写；双层 2D Canvas 流体与火星自绘 |
| 8 | `cue-tech-sound-orb-picker` | [Sound Orb Picker](https://www.cuedesign.space/?c=cue395) | 页面未标注 | Inter（0 误差） | 1440 / 390 卡片与球体 Δ0，弧形滚轮矩阵 ≤0.05px | 1440：索引0 5.324%、索引3 6.043%、索引7 6.053%；390：索引0 5.830% | 球体脉冲 0.5s `cubic-bezier(0.2,0.9,0.25,1)`、调色板 0.45s、滚轮阻尼 ~0.42s 一致 | 12 档音效名与提示改写；纯 2D Canvas 球体与 Web Audio 合成器自写 |
| 9 | `cue-tech-cd-peek-card` | [CD Peek Card](https://www.cuedesign.space/?c=cue392) | 页面未标注 | Inter（0 误差） | 1440 / 390 全部 Δ0 | 1440：探出 3.374%、全盘 9.861%、歌词 3.748%、暂停 3.447%；390：探出 13.451% | 9s 旋转、0.8s 展开/反缩、0.5s 拖影收拢、0.7s 毛玻璃逐项一致 | 歌手、歌名、8 句歌词改写；原创内联 SVG 碟面替代外链照片 |
| 10 | `cue-tech-soft-messages` | [Soft Messages](https://www.cuedesign.space/?c=cue396) | 页面未标注 | Inter（0 误差） | 1440 / 390 全部 Δ0 | 1440：默认 5.147%、灯箱 12.374%、新建 0.604%、搜索 5.550%；390：默认 5.703% | 扇形展卡 0.5s `cubic-bezier(0.2,0.9,0.25,1)`、标签 0.25s、浮层 0.3s 逐项一致 | 12 人物与 9 条对话全部原创；所有头像与 3 张扇形插画纯 SVG 自绘 |
| 11 | `cue-tech-cloud-voice-orb` | [Cloud Voice Orb](https://www.cuedesign.space/?c=cue391) | 页面未标注 | Inter 400/500（0 误差） | 1440 / 390 四态全部 Δ0 | 待机 0.477% / 1.601%，倾听 0.584% / 2.067%，静音 0.794% / —，暂停 0.461% / — | 按钮扇开 0.55s `cubic-bezier(.3,1.35,.45,1)` 错峰 0/40/80ms、状态纵滑 0.5s 同值 | 品牌改「Sol」、副标题改写；纯模拟语音状态机（零麦克风 API）；WebGL 云雾球与图标自写 |
| 12 | `cue-tech-thinking-bot` | [Thinking Bot](https://www.cuedesign.space/?c=cue390) | 页面未标注 | Inter 400（0 误差） | 1440 / 390 五态全部 Δ0 | 1440：0.139% / 0.132% / 0.144% / 0.139% / 三点 0.104%；390：三点 0.409% | 4.2s/阶段、1.5s 逐字扫光、0.35s 宽度过渡同值 | 四阶段文案改 Ideating/Studying/Scanning/Learning；机器人与四组道具 SVG 自绘；新增点击/键盘切阶段 |
| 13 | `cue-tech-mood-orb-picker` | [Mood Orb Picker](https://www.cuedesign.space/?c=cue378) | 页面未标注 | Inter 400/500（0 误差） | 1440 / 390 四态全部 Δ0 | 1440：默认 2.226%、已选 2.285%、Moss 2.698%、Ochre 2.858%；390：默认 7.938% | 弹簧阻尼无限模 6 轮播与离轴焦点凝聚/羽化形变一致 | 文案改 Select a mood 与六组原创名（Moss/Plum/Flare/Cove/Bloom/Ochre）；WebGL 流体着色器自写 |
| 14 | `cue-tech-group-sheet` | [Group Sheet](https://www.cuedesign.space/?c=cue377) | 页面未标注 | Inter 400/500（0 误差） | 1440（群组/成员/邀请/离开 Δ0，通知 Δ2px）/ 390 底部抽屉 Δ0 | 1440：首页 0.433%、群组 0.422%、成员 0.422%、邀请 0.324%、离开 0.245%、通知 0.463%；390：首页 2.001%、群组 2.551% | 弹层 0.42s `cubic-bezier(.2,.95,.25,1.02)`、遮罩 0.26s 同值 | 群组名改 Design club、成员改 Clara Vance/Miles Cho/Nadia Park、链接改 join.app/design-club、曲目改写；图标自绘、零外链头像 |
| 15 | `cue-tech-mrr-clay-ring` | [MrrRing Clay Chart](https://www.cuedesign.space/?c=cue405) | 页面未标注 | Inter 400/500（0 误差） | 1440（440×448.8）/ 390（358×365.16）全部 Δ0 | 1440：环浅 1.297%、柱浅 0.830%、环深 1.419%、柱深 0.864%；390：环浅 3.723%、柱浅 2.749% | Ring↔Bars 阻尼形变 ~480ms、月份标签淡入与刻度淡出同值 | 标题改 Net bookings、12 月金额与提示改写；纯原生 WebGL1 倒角黏土块与 120 径向刻度自写（带 2D 降级） |
| 16 | `cue-tech-conversion-funnel` | [Stacked Conversion Funnel Flow](https://www.cuedesign.space/?c=cue404) | 页面未标注 | Inter 400/500（0 误差） | 1440 卡片 Δ1px / SVG 854×340 Δ0，390 SVG 324×340 Δ0 | 1440：默认 2.454%、深色 2.172%、90d 2.502%、关渠道 1.958%；390：浅 4.977%、深 4.644% | 切换时间窗与渠道 360ms 平滑路径插值（可中断） | 5 阶段改 Arrived/Enrolled/Started demo/Plan picked/Billed，5 渠道改 Search/Paid/Partner/Digest/Direct，全原创数据与 SVG 样条自写 |
| 17 | `cue-tech-cohort-retention` | [Cohort Retention Chart](https://www.cuedesign.space/?c=cue403) | 页面未标注 | Inter 400/500（0 误差） | 1440 卡片 Δ1.8px / SVG 864×182 Δ0.1px，390 SVG 330×158 Δ0.2px | 1440：默认 2.709%、单月 2.993%、人数 3.244%、深色 3.132%；390：浅 8.265%、深总览 9.401% | 曲线/单元格 180ms 平滑过渡，reduced-motion 即时直达 | 标题改 Workspace retention、People 改 Teams、Joined 改 Cohort，11 队列团队规模原创，SVG 列中心对齐与 5 档蓝阶热力矩阵全自写 |
| 18 | `cue-tech-gold-coin` | [3D Gold Membership Coin](https://www.cuedesign.space/?c=cue402) | 页面未标注 | Inter 400/500 + Cinzel 700（0 误差） | 1440 / 390 全部 Δ0 | 1440：正面 6.2822%、侧倾 6.7812%、背面 7.2953%；390：侧倾 18.0061% | 信息区 0.7s 淡入、控制条 0.2s、按钮 0.15s 与惯性拖拽/180° 翻面阻尼一致 | 品牌改「LUX」、文案改 Charter member / Share pass / Use preset；纯原生 WebGL 硬币与 3 套程序化浮雕徽章自绘，支持本地文件上传转浮雕（零外链） |
| 19 | `cue-tech-airbrush-offer` | [Airbrush Paint Offer Card](https://www.cuedesign.space/?c=cue393) | 页面未标注 | Inter 400/500（0 误差） | 1440 / 390 全部 Δ0 | 1440：打开 6.563%、已复制 6.5793%、关闭 0.0000%；390：打开 37.994% | 遮罩 0.45s、卡片入场 0.62s `cubic-bezier(0.22,0.9,0.24,1)`、折扣延迟 0.12s/0.7s、退场 0.3s 同值 | 标题副标题改 A welcome perk / Save on your first year of Studio、优惠码改 STARTER40；确定性颗粒点彩喷枪 Canvas 自写并支持悬停/拖拽互动喷绘 |
| 20 | `cue-tech-orbit-pentagon` | [Orbit Welcome Pentagon Card](https://www.cuedesign.space/?c=cue379) | 页面未标注 | Inter 400/500（0 误差） | 1440 / 390 全部 Δ0（五球圆心与半径 54/108px 误差 <0.5px） | 1440：就位态 0.7024%、宽轨态 0.8809% | 升起→宽轨→向心收拢、文案 0.6s、按钮延迟 0.15s/0.6s 逐项一致 | 品牌改「Luma」、按钮改 Begin setup；5 枚油画笔触彩球离屏 Canvas 自绘，4 层 1/3/7/14px 分段渐进毛玻璃复刻 |
| 21 | `cue-tech-magnetic-sidebar` | [Magnetic Sidebar Admin Shell](https://www.cuedesign.space/?c=cue398) | 页面未标注 | Inter 400/500（0 误差） | 1440 壳 1384×844 / 侧栏 248×842 / 胶囊 227×31 全部 Δ0；390 壳 334×788 Δ0 | 1440：默认 1.152%、Orders 1.250%、文件夹展开 1.146%；390：默认 2.509% | 磁吸胶囊欠阻尼弹簧（k=620, c=25）过冲 ~16% 于 ~135ms 与实测一致，折叠 0.35s `cubic-bezier(.2,.9,.25,1)` 同值 | 品牌改 Northstar、栏目改 People/Catalog/Billing 与 Help desk/Editorial/Treasury、邀请卡与空态文案全原创；图标与骨架遮罩自绘 |
| 22 | `cue-tech-live-translate` | [LanguageLine Live Translation Card](https://www.cuedesign.space/?c=cue394) | 页面未标注 | Inter 400/500 + Noto Sans Devanagari/JP/KR/SC 400（全部 5 族真实加载，0 误差） | 1440 卡片 460×540 位于 (490,180) Δ0；390 卡片 338×540 宽/高 Δ0 | 1440：穿越 0.683%、定格 0.824%、下拉 0.872%；390：穿越 4.664% | 逐词去模糊 0.45s/0.7s、下拉 0.18s、状态点 0.4s 与 ~6.5s 双语交替循环一致 | 6 语种双回合对话全部原创改写（海岸列车站台问答）；SVG 发光波形、3 道回声细波、穿越字素粒子与双层径向边缘柔焦全自写 |
| 23 | `cue-tech-line-reveal` | [Line-By-Line Scroll Reveal](https://www.cuedesign.space/?c=cue367) | 页面未标注 | Inter Tight 400/500 + Inter 400（0 误差） | 1440 文档 3888px / 73.44px 3 行 Δ0；390 文档 3646px / 32px 5 行 Δ0 | 1440：Page 2 5.773%、Page 3 4.797%；390：Page 2 5.744% | 逐行滑升 1s `cubic-bezier(.19,1,.22,1)`、字色绽放 1.2s、错峰 0.11s、注脚延迟 `0.68s/0.90s` 同值 | 品牌改 Vellum（活版印刷主题），Page 2/3 主文与注脚全原创；响应式按词 offsetTop 动态分行与 0.1em 下伸笔画保护蒙版全自写（零外链图） |
| 24 | `cue-tech-pop-like` | [Morphing Pop Like Heart](https://www.cuedesign.space/?c=cue375) | 页面未标注 | Inter 400/500（0 误差） | 1440 / 390 四态全部 Δ0 | 1440：已赞 0.0134%、未赞 0.0112%、未赞悬停 0.2638%、已赞悬停 0.3750%；390：已赞 0.0529% | 640ms 挤压拉伸弹跳、0.34s 胶囊撑开、0.38s 数字上滑、0.32s 光晕缩放逐项一致 | 悬浮提示改 Love / Remove；心形双层 SVG 与深浅主题、Escape 关提示自写 |
| 25 | `cue-tech-physics-charm` | [Dot Matrix Charm Reveal](https://www.cuedesign.space/?c=cue370) | 页面未标注 | Inter 400/500（0 误差） | 1440 / 390 UI 与锚点全部 Δ0 | 1440：拉远定格 3.5846% | 四阶段矩阵扫描 → 白紫辉光 → 12px 像素方块显影 → 拉远紫罗兰地平线与 Verlet 悬链物理一致 | 提示改 Hover or drag the pendant；双层倒角枪灰月牙、44 节环环相扣 Verlet 悬链与点阵显影全 2D Canvas 自写，增滚轮/键盘操控 |
| 26 | `cue-tech-confirm-payment` | [SwipeSend Payment Burst](https://www.cuedesign.space/?c=cue365) | 页面未标注 | Inter 400/500/600（0 误差） | 1440 切换器 Δ0 / 手机卡 ≤1.9px，390 零溢出 | 1440：确认蓝 3.1009%、确认橙 3.0307%、完成蓝 7.6442%、发送蓝 11.0411% | 滑块 0.5s 弹性切换、上滑阻尼跟手、2.1s 云雾箭头冲天与 0.48s 对勾绘入一致 | 人名/金额/备注/标签全改（Devon Reyes / $74.80 / Studio session / Cobalt & Amber）；头像原创内联 SVG 零外链；时间戳 `tabular-nums` 加 `tnum-checked` |
| 27 | `cue-tech-glass-butterfly` | [GlassButterfly Interactive Sculpture](https://www.cuedesign.space/?c=cue366) | 页面未标注 | Inter 400/500（0 误差） | 1440 切换器 154×40 于 (643,18) Δ0.1px / 单键 72×30 Δ0.06px；390 (118,18) 零溢出 | 1440：Dark 12.3347%、Light 11.0887%（纯 2D Canvas 3D 玻璃雕塑对照 WebGL 原件） | 切换滑块 0.35s `cubic-bezier(.3,.7,.2,1)`、背景 0.4s、呼吸振翅 ~4.6s 与 0.92 拖拽惯性阻尼一致 | 按钮改 Dark / Light；纯 Canvas 2D 自写 3D 投影双曲玻璃四翼、软箱反射/RGB 色散边、11 根蚀刻后翅脉与暖铜躯干，增滚轮变焦与键盘操控 |
| 28 | `cue-tech-weekly-visitors` | [Weekly Visitors Report Card](https://www.cuedesign.space/?c=cue358) | 页面未标注 | Inter 400/500/600（0 误差） | 1440 主卡 520×777.5 / 雷达与热力图 217×147.95 / 底栏 486×30 全部 Δ0.00px；390 主卡 358×1619.72 Δ0.00px 零溢出 | 1440：release 0.6992%、plans 0.7307%、billing 0.8476%、hotspot0 0.7387%；390：1.9908% | KPI 双条 0.9s `cubic-bezier(.22,1,.36,1)`（次条延迟 0.04s）、热力光斑 0.7s 渐显、卡片边框 0.2s 切换一致 | 域名/周次/事件/轴名/路径与数据全改（northbeam.io / WEEK 42 / `/plans`、`/notes/release`、`/billing`）；全部千位逗号 `tabular-nums` 加 `/* tnum-checked */`；增 `?theme=light`、键盘巡检与导出/复制反馈 |
| 29 | `cue-tech-tactile-counter` | [Mood-Reactive Counter Pill](https://www.cuedesign.space/?c=cue357) | 页面未标注 | Inter 400/500 + JetBrains Mono 600（0 误差） | 1440 主列 498×231 / 胶囊 169.44×56 / 12×2 网格 498×78 全部 Δ0.00px；390 8×3 网格 314×114 Δ0.01px 零溢出 | 1440：joy 0.4448%、sleepy 0.4497%；390：love 1.5919% | 380ms 按位模糊纵滑里程表、600ms 五官弹入 / 420ms 淡出、600ms 主体色过渡、4.8s 周期眨眼与弹性挤压一致 | 提示改 Tap to step by 1 · hold to repeat · Shift-click for 10、初值改 1,248；24 套波浪云朵五官全自绘、文字对比 ≥4.5:1，增深色主题与键盘步进 |
| 30 | `cue-tech-morph-pet` | [GrassBuddy Morphing Fur Pet](https://www.cuedesign.space/?c=cue355) | 页面未标注 | Inter 400/500（0 误差） | 1440 / 390 展示行、箭头、舞台、标尺与 81 刻线指针全部 Δ0.0px | 1440：Block 4.8773%、Bloom 4.1841%、Heart 5.0545%、Spark 4.1915%；390：Block 5.2069% | 标尺滑移 0.55s `cubic-bezier(0.22,1.2,0.36,1)`、指针变色 0.4s、按钮 0.2s 与 3D 连续形变弹簧一致 | 11 形态改名 Block/Pill/Puff/Bloom/Dew/Wedge/Heart/Spark/Orb/Pointer/Peak；纯原生 WebGL 28 层 Shell Fur 着色器 + 11 组 SDF 网格与 Canvas 2D 降级全自写（零 Three.js） |
| 31 | `cue-tech-admin-panel-card` | [Split Admin Menu Button](https://www.cuedesign.space/?c=cue351) | 页面未标注 | Inter 400/500/600（0 误差） | 1440 / 390 面板 300×456.1 与全部子区块全部 Δ0.0px | 1440：浅展开 0.6762%、深展开 0.6658%、收起 0.0713%；390：浅展开 2.6543% | 面板展开 0.34s `cubic-bezier(.16,1,.3,1)`、四区错峰 0.03–0.15s、滑块 0.38s `(.34,1.32,.64,1)`、磁吸行高亮 0.42s `(.3,1.25,.5,1)` 同值 | 文案全原创（Workspace / Workspace owner / Launch console / Appearance / People / Usage / Insights / Preferences / Support / Sign out）；Web Audio 微点击音与图标自绘 |
| 32 | `cue-tech-nav-pill-bar` | [Magnetic Pill Tab Bar](https://www.cuedesign.space/?c=cue350) | 页面未标注 | Inter 500（0 误差） | 1440 / 390 导航栏高 66px、胶囊高 40px、底线 2px、音效钮 36×36 全部 Δ0px | 1440：默认 0.1577%、悬停第三项 0.1542%、切项开音效 0.1550%；390：默认 0.5310% | 磁吸胶囊欠阻尼弹簧（k=460, c=32）+ ±4px 指针牵引、底线 0.35s `cubic-bezier(.2,.8,.2,1)` 同值 | 标签改写 Showcase/Manual/SDK/Releases New；Web Audio 木质微嗒声与实心喇叭 SVG 自绘，增键盘方向键与 M 键静音 |
| 33 | `cue-tech-glass-color-picker` | [Glass ColorCard Picker](https://www.cuedesign.space/?c=cue293) | 页面未标注 | Inter 400/500/600（0 误差，替代系统回退 SF Pro Text） | 1440 卡片 352×535 与液滴 108×108 全部 Δ0.0px；390 卡片 352×535 居中且修复原件 4px 溢出达零溢出 | 1440：收起 0.0941%、展开 0.2345%、色板#4 0.2024%；390：收起 0.4563%、展开 6.7724%（居中修复 7px 偏移） | 卡片 clip-path 0.45s、舞台移位 0.55s `cubic-bezier(.22,1,.36,1)`、SVG 粘连色滴脱出 0.9s `(.55,0,.2,1)` 逐项一致 | 文案改 Accent color / Text color；SVG feGaussianBlur+feColorMatrix 液滴、10 色板、HSL 裁切渐变滑块与 WCAG 2.1 对比度全自写（`tnum-checked` 已标），增键盘滑块与 `?card=light` |
| 34 | `cue-tech-ascii-footer` | [Ascii Wordmark Footer Ripple](https://www.cuedesign.space/?c=cue349) | 页面未标注 | Inter 400/500/600/800 + JetBrains Mono 500（0 误差） | 1440 卡片 1280×682 / Canvas 1278×409、390 卡片 366×641.38 / Canvas 364×116 全部 Δ0.00px 零溢出 | 1440：浅色 10.4533%、波纹 10.4211%、深色 2.7970%；390：浅色 6.5895%、深色 3.5502%（差异均来自品牌字标与链接改写） | 主题背景 0.9s / 卡片 1s / 文本 0.8s、开关滑块 0.55s `cubic-bezier(.34,1.3,.5,1)` 与指针环形波纹衰减一致 | 品牌改 Vesper（© 2026 Vesper Inc），4 列链接（Platform/Studio/Library/Policies）与底栏全原创；2D Canvas 离屏采样 ASCII 波纹与 4 层分段底缘毛玻璃全自写，增 `T` 键切主题与画布键盘激发 |
| 35 | `cue-tech-dust-delete` | [Dust Delete Confirm Row](https://www.cuedesign.space/?c=cue307) | 页面未标注 | Inter 400/500/700（0 误差） | 1440 行卡 440×62 / 弹窗 458×435.44 / 尘埃画布 680×286、390 行卡 358×62 / 弹窗 358×453.25 全部 Δ0.00px 零溢出 | 1440：行态 0.4551%、弹窗 0.6442%、弹窗悬停 0.6457%、尘埃 0.4755%、空态 0.6313%；390：行态 1.7918%、弹窗 2.5933% | 弹窗 0.35s `cubic-bezier(.22,1,.36,1)`、桶盖 3.2s 窥视 / 30° 悬停 / 0.12s 扣合顿震、950ms 加载与 1.65s 左至右像素尘埃消散一致 | 徽标与文案全改（V / NovaVault broker / 4 jobs · 14 live queues / Connect broker）；桶盖三段微交互与 Mulberry32 确定性 2D Canvas 尘埃消散自写，增 `?theme=light`、焦点循环与删后焦点移交 |
| 36 | `cue-tech-agent-pr-merge` | [Agent Pull Request Merge](https://www.cuedesign.space/?c=cue306) | 页面未标注 | Inter 400/500/600/700 + JetBrains Mono 400（0 误差） | 1440 对话列 640px 居中于 x=400 / PR 卡 640×437.5（Δ0.5px）；390 卡宽 358px 零横向溢出（修复原件 519px 溢出） | 1440（内舞台 1392×720）：冲突 4.0412%、diff 展开 6.6213%、合并 4.5495% | 提交图展开 0.5s `cubic-bezier(.22,1,.36,1)`、冲突框 `grid-rows` 0.55s、冲突行收拢 0.5s 与 0/38→38/38 测试进度同值 | 提示词/PR 标题（#214）/分支（feat/key-cache、feat/billing-hooks）/文件（proxy.ts）/作者（Maya、Owen）与 38 项测试文案全改写；三轨 SVG 提交图与双主题自写 |
| 37 | `cue-tech-mcp-connect` | [MCP Server Connect Sheet](https://www.cuedesign.space/?c=cue310) | 页面未标注 | Inter 400/500/600 + JetBrains Mono 400（0 误差） | 1440 Intro 380×351 / List 380×543 / 展开 380×647 与 390 Intro 358×351 全部 Δ0.0px（完成态 380×443 Δ2px） | 1440：Intro 0.8327%、List 0.5924%、展开 1.4843%、Cursor 待连 0.8494%、完成 1.0088%；390：Intro 5.5283% | 抽屉高度 0.55s、轮播景深 0.7s `cubic-bezier(.22,1,.36,1)`、虚点流 1.6s/0.35s、数据包穿梭 1.2s、绿勾脉冲 0.9s 同值 | 品牌改「Meridian」（mcp.meridian.app/mcp）、12 工具名与配置路径全改写；全部 6 客户端与品牌图标换原创简洁几何内联 SVG（零 base64/外链），增浅色玻璃浮起主题 |
| 38 | `cue-tech-star-rating` | [Blue Shade Star Rating](https://www.cuedesign.space/?c=cue342) | 页面未标注 | Inter 400（0 误差） | 1440 外壳 400×75 于 (520,412.5) / 轨道 400×52 / 4 星填充 320×52 与 390 轨道 358×52 / 填充 286.39px 全部 Δ0.00px | 1440：1星 0.0326%、3星 0.0387%、4星 0.0421%、5星 0.0460%；390：4星 0.1656% | 帧率无关指数跟随（每 60fps 帧 0.22 逼近）与星标 0.35s `cubic-bezier(.3,1.8,.5,1)` 1.15× 过冲放大逐项一致 | 端点标签改写 Not really / Spot on；柔角五角星 SVG 全自绘，增深色主题、Home/End 与 1–5 键盘直达 |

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
