# Bencho

- 链接：https://bencho.dev（组件详情 `/blocks/<slug>`）
- 许可证：付费商业组件库（Pro 订阅解锁全部组件和源码），免费档只开放部分组件的在线预览；网站未给出开源许可证，按「保留所有权利」处理。本仓库不转载它的代码、提示词、素材和文案，只取免费在线预览里**看得见、量得到**的技法与数值，代码全部自写。
- 读取：2026-12-19，免费在线预览（未登录）；2026-12-20 复测并修正；2026-12-21 第四至六批只用计算样式、几何与逐帧截图，没有测音效，这几批 demo 不带声音；第六批的图片全部自己用 AI 生成，没有用原站图片。

## 声明 / Notice

本仓库的 `bencho-*` demo 是**技法复刻**：只参考 Bencho 免费在线预览的画面和交互，自行测量（计算样式、几何、逐帧时序），自己写代码；数据、文案和图标全部替换。过程中没有登录、注册或付款，没有调用它的 MCP，也没有下载或解包它的 JS bundle 和 Pro 源码。每个 demo 的 `demo.json` 写明参考的 Bencho 组件名称和链接。原作的设计与名称归原作者所有。如权利人认为某个 demo 不妥，请提 issue，我们会修改或下架。

The `bencho-*` demos in this repository are **technique studies**. They are based only on what Bencho's free live previews show and do. Every value was measured by us (computed styles, geometry, frame-by-frame timing), and all code was written from scratch. Data, copy and icons are all replaced. We never signed in, signed up or paid. We never called its MCP, and never downloaded or unpacked its JS bundle or Pro source. Each demo's `demo.json` names the Bencho component that inspired it and links to it. The original designs and names belong to their author. If the rights holder objects to any demo, please open an issue and we will change or remove it.

## 方法

- 只挑免费、能直接操作的组件；Pro 组件在未登录时只给静态图，不做。
- 测量：ego 浏览器读计算样式与几何，逐帧记录时序；弹簧参数按记录的位移曲线拟合。慢放录帧时只能用一种降速手段：CDP `Animation.setPlaybackRate` 也会拉慢 rAF 时间戳，再改写 rAF 时间就会被降速两次。canvas 组件读不到 DOM，就逐帧截图、统计图形像素覆盖率来量时序。
- 截图状态：`?xxx` 定格参数尽量驱动真实逻辑（暂停动画到某个时刻、用同一套算法模拟交互），不手摆样式，免得预览和真实效果对不上。
- 对照：同倍率、同状态截图并排比较。原站预览带设备倍率 2，比较前先核对两边图片尺寸一致；有的组件在原站预览里放大了 1.3 倍，demo 按组件本身的 CSS 尺寸做。

## 取用对照表

一行一个 demo，后续条目直接在表尾追加。

| demo | Bencho 组件 | 取用的技法 |
|---|---|---|
| `bencho-slingshot` | [Slingshot](https://bencho.dev/blocks/slingshot) | 皮筋包住小球的拉伸外形、拉满颤动、松手后皮筋尾端独立弹簧回弹（k1000 / c20.2）、冲过中心时喷出灰尘短线、重力飞行与墙面反弹、静止后淡出并在原位线性长出 |
| `bencho-wake-slider` | [Wake slider](https://bencho.dev/blocks/wake-slider) | 36 根竖条按每帧扫过距离饱和抬升（最多 20px）、scaleY 拉伸、150ms 衰减的拖拽尾迹 |
| `bencho-eye-tracker` | [Eye tracker](https://bencho.dev/blocks/eye-tracker) | 眼睛看向屏幕前 240px 处的指针（弹簧追随、球面透视与歪头）、空闲眨眼、按压回弹与逐字打出的气泡 |
| `bencho-like` | [Like](https://bencho.dev/blocks/like) | 580ms 圆环放大变色再掏空、7 根彩点辐条 200ms 后淡入飞散、心形冲到 1.385 倍、计数单向滚轮 |
| `bencho-heat-word` | [Heat word](https://bencho.dev/blocks/heat-word) | WebGL 元球热场：快速升温冷却、热像仪配色与红粉描边、热度平方胀大；点击后旧图形消失、250ms 后新图形长出，每轮随机 |
| `bencho-magnet-select` | [Magnet select](https://bencho.dev/blocks/magnet-select) | 选中项弹簧放大到 1.281 倍并推开邻项，皮肤朝指针偏移且随距离先升后降 |
| `bencho-label-input` | [Label input](https://bencho.dev/blocks/label-input) | 标签 420ms 上浮缩到 0.78、字母 25ms 错峰跳动、描边缺口瞬开与 220ms 加深加粗 |
| `bencho-step-player` | [Step player](https://bencho.dev/blocks/step-player) | 当前步伸展成 36px 墨条、墨点 300ms 淡入后以 12px/s 填满（每步约 3s）、播放与暂停图标 300ms 变形，展示放大 1.3 倍 |
| `bencho-liq-toggle` | [Liquid toggle](https://bencho.dev/blocks/liq-toggle) | 弹簧推动滑块（k220 / c28），拉伸量随速度变化，最大 1.112×0.90 |
| `bencho-pull` | [Pull](https://bencho.dev/blocks/pull) | 280·(1−e^(−d/280)) 下拉阻尼、卡片底边按 3.3·y^0.685 伸长、过 58px 松手刷新、新数据 480ms 补间 |
| `bencho-card-swap` | [Card swap](https://bencho.dev/blocks/card-swap) | skewY(6°) 卡片按 (34, −26, −70) 纵深叠放、最前一张立刻沉底再沿 600ms 曲线换位、拖动 160·tanh(d/160) 逐轴阻尼并按横移 0.05°/px 倾斜、拖过 70px 或甩速 > 0.8px/ms 送到最后 |
| `bencho-toast-stack` | [Toast stack](https://bencho.dev/blocks/toast-stack) | 收起时每层上移 14px、缩 5% 并藏内容，悬停 / 聚焦用 k380 / c34 弹簧展开成 10px 间隔列表；关闭 210ms ease-in 右滑淡出后补位，新消息从下方 24px 随弹簧淡入 |
| `bencho-emoji-reactions` | [Emoji reactions](https://bencho.dev/blocks/emoji-reactions) | 气泡宽度用 k1700 / c66 弹簧收窄成表情条（圆角 20 → 24）、文字 90ms 模糊淡出、表情 17ms 错峰从 0.5 倍弹起；选中后小表情抬高 46px 转 −14° 划弧 600ms 飞进 chip，落地播专属动画、计数竖条滚动，增删 chip 时加号钮 FLIP 补位 |
| `bencho-folding-bill` | [Folding bill](https://bencho.dev/blocks/folding-bill) | 按静止轮廓四角拟合透视相机；平躺在隐形桌面上的 Verlet 布料（重力、贴桌摩擦、弯曲记忆、弱回位），捏起一角翻折、松手约 1s 摊平；「左侧亮窗」假环境反射打出左亮右暗的缎面金属感（原件用 three.js，本 demo 原生 WebGL2） |
| `bencho-image-compare` | [Image compare](https://bencho.dev/blocks/image-compare) | 分割线是中点过把手、控制点取 2g − e 的二次贝塞尔，两端以约 30ms 时间常数追把手，快拖时被拖弯；点按 / 方向键用 k354 / c52 过阻尼弹簧送把手，靠近标签 12px 时 120ms 淡出，把手悬停 1.08、按下 0.9 |
| `bencho-rolling-counter` | [Rolling counter](https://bencho.dev/blocks/rolling-counter) | 每位一条 0–9–0 滚轮用 k500 / c20.5 弹簧滚到位、模糊 = 0.88 × 速度（px/ms）、进位从低位起每列晚 45ms、新位与逗号 320ms 回弹展开；按住 300ms 后每 100ms 重复且逐级加速，竖向拖每 12px 一格 |
| `bencho-one-time-code` | [One-time code](https://bencho.dev/blocks/one-time-code) | SVG 胶质滤镜（模糊 3px + alpha ×24 −12）；光标 k630 / c28.5 弹簧滑动、按速度横向拉伸到最多 6 倍；数字 0.86 倍带模糊浮入；填满 430ms 后格子收拢粘连，药丸宽度弹簧（k320 / c20.5、初速 1750px/s）配反向竖向挤压，525ms 浮出 Verified |
| `bencho-slide-confirm` | [Slide to confirm](https://bencho.dev/blocks/slide-confirm) | 把手 1:1 跟手、身后墨迹宽 48 + x、提示文字到约 55% 淡尽；未到底约 1px/ms 滑回并在起点压扁到 0.92 × 1.087、小弹 0.8px；到底松手 k620 / c49 弹簧向左铺满（右缘不动），Approved 从 0.7 倍浮现、轨道沉到 0.974，1.6s 后复位 |
| `bencho-dock` | [Magnifying dock](https://bencho.dev/blocks/dock) | 取指针横向最近的一项，按升余弦权重（1 / 0.75 / 0.25）放大到 1.32 倍并以底边为原点抬起 8px，0.42s cubic-bezier(0.24, 1.34, 0.38, 1) 过渡追目标；邻居不透明度 0.66；名字气泡 0.16s 横滑改宽、从隐藏出现时直接落位 |
| `bencho-tilt` | [Tilt card](https://bencho.dev/blocks/tilt) | 按未变换外框取指针归一化坐标，rotateX / rotateY 最多 10°、悬停 translateZ(−14px)，阴影随下沉从 0.22 / 20 / 44 收紧到 0.15 / 9 / 24；暗斑（42%×34%，0.33）跟指针、亮斑（52%×42%，0.204）在对称点；三个量共用 k520 / c20 弹簧 |
| `bencho-checklist` | [Checklist](https://bencho.dev/blocks/checklist) | 一根 k530 / c20 弹簧（370ms 截止）同时驱动填充 scale(s)、对勾 dashoffset 1 − s、删除线在 s 0.12–0.84 伸满、文字淡到 0.42；新增行原位换输入框，卡片高度 40px/行、0.42s cubic-bezier(0.22, 1, 0.36, 1) 补间，最多 5 行 |
| `bencho-glass-bubble` | [Glass bubble](https://bencho.dev/blocks/glass-bubble) | WebGL 整幅重绘：水泡内向外取样 k = 0.25·Bend·ρ⁶、红绿蓝按 ±Fringe 分通道色散、1.6px 暖白边；中心 k900 / c22.5 弹簧追手，按两轴速度 0.18·tanh(v/0.81) 拉成圆角矩形（另一轴收 0.6 倍）；只能按住水泡拖，可拖进照片外留白 |
| `bencho-signature` | [Signature pad](https://bencho.dev/blocks/signature) | 指针点按 0.625 平滑、中点连二次曲线，笔宽 clamp(4.2 − 1.6v, 1.4, 4.2) 再按 0.33 平滑；停笔 220ms 擦除钮收起、墨迹转灰，1.5s 后 0.6s 收成「内容宽 + 44」× 40 药丸、画面缩到 0.35 淡出、对勾 0.3 → 1.077 → 1 弹出；擦除按段数 300ms ease-in-out 倒放 |
| `bencho-time-scrubber` | [Time scrubber](https://bencho.dev/blocks/time-scrubber) | 每分钟 2px、每 5 分钟一根刻度，scaleY = max(0.55, 1 − 0.45(d/132)²)、opacity = max(0.18, 1 − (d/145.8)²)，两端 22% 渐隐遮罩；松手按速度 × 0.35s 投出再吸附 15 分钟，k80 / c16 弹簧带初速滑到位；读数每位 0–9 竖条 0.22s 过冲滚动 |
| `bencho-context-meter` | [Context meter](https://bencho.dev/blocks/context-meter) | 一根分段条画 token 窗口、悬停 / 聚焦时其余段淡到 0.22；压缩时各段按 55ms 错峰竖向挤扁（被压段 0.78、其余 0.93）再回弹 1.03、宽度 0.82s 收拢；读数按位右对齐，旧字 155ms 模糊淡出、新字从变化方向 5.4px 带 6.6% 过冲落位、每格晚 70ms；Web Audio 合成的下坠 / 上扬音效 |
| `bencho-stacked-bars` | [Stacked bars](https://bencho.dev/blocks/stacked-bars) | 20 列 7.7px 堆叠柱（段间 2px、最高列占 100px）加基线下最高 18px 的负向柱；悬停时其余柱混 38% 变淡，1.5px 描环外扩 3px 包住当前列，提示框贴边 8px、放不下翻到另一侧，二者共用 k360 / c32.5 弹簧滑动、从隐藏出现时直接落位；Day / Week 切换柱子 0.6s、每列晚 14ms 重长，总数逐字从下方 5.4px 带模糊回弹落入、每格晚 70ms，配 380Hz 三角波短音 |
| `bencho-budget-donut` | [Budget donut](https://bencho.dev/blocks/budget-donut) | 立着（R130、俯仰 0.6、厚 24）与躺平（R92）互变：厚度每块晚 28ms 塌陷（k360 / c38），半径、俯仰、逆时针整圈旋转共用 k36 / c12；选中外推 16px 加抬起 12px（k324 / c22.7），总数新字从下方 9px 弹入、每格晚 26ms |
| `bencho-todo-tower` | [Todo tower](https://bencho.dev/blocks/todo-tower) | 206×46 卡片刚体堆叠，重力约 2570px/s²；勾掉一张后上面的自由落体并带 ±48px/s 横速，拖动时被拿的卡保持水平、带走压在上面的卡；求解器自写 |
| `bencho-palette` | [Palette](https://bencho.dev/blocks/palette) | 四块 53×58 用 310ms easeOutCubic 捏成 38px 圆点、到底换色，再用 k217 / c17.3 弹簧弹开；整条缩到 0.965 并过冲 0.35%，图标 0.6s 累加转 180° |
| `bencho-particles` | [Particles](https://bencho.dev/blocks/particles) | 约 720 个半径 2px 的蜂窝点；指针 77px 内的点压进 39–77px 的圆环，按下径向炸开约 150ms 后弹簧归到下一个图形，点按速度沿运动方向拉长 |
| `bencho-liq-create` | [Create menu](https://bencho.dev/blocks/liq-create) | 胶囊 102×38 用临界阻尼弹簧（k800 / c56.6）长成 212×166 菜单，按钮 0.16s 淡出，菜单项每个晚 26ms 上浮 6px；收起不错峰 |
| `bencho-asset-swap` | [Asset swap](https://bencho.dev/blocks/asset-swap) | 选币时本卡 116 → 235 长满（k210 / c26），另一张 scaleY 压到 0.02 贴边；内容先出后进，列表行随卡高均分；对调只换身份、箭头转 180° |
| `bencho-ascii-wake` | [ASCII wake](https://bencho.dev/blocks/ascii-wake) | 划过处圆点按热量换成 ASCII 字符（半径 48px，时间常数 0.3s，约 750ms 退回点）；按下时周围格子按高斯衰减朝按点收拢，45ms 拉满、0.34s 松开 |
| `bencho-action-node` | [Action node](https://bencho.dev/blocks/action-node) | 四颗按钮从卡角内侧 (−20, 20)、0.82 倍弹到卡角外的弧线上，k430 / c28.2、每颗晚 54ms，收起倒序；右上角 131px 透明感应区防断开，悬停按钮 1.12 倍 |
| `bencho-drag-ball` | [Dragging ball](https://bencho.dev/blocks/drag-ball) | 56px 小球用 k360 / c22.8 弹簧追手、限制在 300×200 内；沿速度方向最多伸长 17%、另一轴收 0.65 倍，顶边往外拽时这一轴压扁、另一轴鼓出 |
| `bencho-picker` | [Assignees](https://bencho.dev/blocks/picker) | 面板以左上角为原点从 scale(0.86, 0.72) 用 k520 / c18.2 弹开（约 23% 过冲），行每个晚 42ms 从上方 8px 落入；头像 k670 / c52 进出和补位、k630 / c21 转正，间隔 18px 叠放 |
| `bencho-seek` | [Search](https://bencho.dev/blocks/seek) | 48 圆钮用 k400 / c27.2 弹簧展成 240 宽（两端各过冲约 6px），输入框展开过 45% 才 80ms 淡入，收起先 75ms 淡出；按下 0.93 倍 |
| `bencho-sound` | [Now playing](https://bencho.dev/blocks/sound) | 卡片高 92 → 209，封面 48 → 72、控制区从右侧移到底部居中，全部由一根 k300 / c34.6 临界阻尼弹簧插值，时间与收藏在 60% 后淡入；播放三角沿中线切成两半变形成暂停 |
| `bencho-aspect` | [Aspect ratio](https://bencho.dev/blocks/aspect) | 239² / 276×207 / 207×276 三种取景框，宽高同时过渡 0.52s cubic-bezier(.22, 1, .36, 1)，图片 cover 不变形；分段滑块 0.286s 平移 |
| `bencho-image-accordion` | [Image accordion](https://bencho.dev/blocks/image-accordion) | 五格 flex-grow 各一根 k300 / c26.3 弹簧：悬停 2.8、紧邻 1.19、其余 1（约 120 / 51 / 43px）；图片固定 225×300 居中，格子变宽只露出更多 |
| `bencho-carousel` | [Carousel](https://bencho.dev/blocks/carousel) | 五张卡站在 72° 间隔的圆环上，sin 给左右 138px、cos 给缩放 0.5–1 与抬高 19px；136px 转一张，松手 k200 / c28.3 临界阻尼停到整数位；三层元素分管位置、漂浮、倾斜 |
| `bencho-generate` | [Generate](https://bencho.dev/blocks/generate) | feTurbulence 位移 16 → 0、模糊 20 → 1.6、对比斜率 2.4 → 1，各走各的 smoothstep 段，4.8s 从墨团凝成画面；末段换不带滤镜的原图淡入，百分比按分段曲线不匀速 |
| `bencho-huddle` | [Huddle](https://bencho.dev/blocks/huddle) | 两人与按钮用 k480 / c34 弹簧让位，自己的头像在队尾从 0.4 倍用 k520 / c20.5 弹出（约 20% 过冲）；说话者头像盖 32% 遮罩和四根错相声波条，1.7–2.6s 轮换 |
| `bencho-voice-note` | [Voice note](https://bencho.dev/blocks/voice-note) | 216 → 300 宽的胶囊按住录音，每 90ms 进一根波形条；左滑内容跟一半、72px 触发「松手取消」且可反悔；松手把整段压成 28 格取峰值，可播放和拖动定位 |

## Finds 技法复刻（视频实测）

2026-12-22 新增：来源为 `https://bencho.dev/finds` 公开精选微交互演示视频，仅观测量取画面构图、比例、配色与逐帧时序，署名原作者与 Finds 链接，文案改写且代码全部自写（MIT）。

| demo | Bencho Finds（原设计） | 取用的技法 |
|---|---|---|
| `bencho-checkbox-notch` | [Checkbox notch](https://bencho.dev/finds/diegohaz-checkbox-notch)（Haz） | 跨浏览器原生 SVG 6 段对称三次贝塞尔实现 180° 凹缺口（主圆弧半径 r = check/2 + gap、肩部相切半径 r(√2−1)），选中以 k380 / c28 弹簧从标准圆角形变环抱圆形复选框，配合 ResizeObserver 任意缩放不破形 |
| `bencho-status-picker` | [Status picker](https://bencho.dev/finds/moiz-status-picker)（Moiz Arshi） | 底部居中带 6px 模糊与缩放的原点展开浮层（k420 / c34，收起 k520 / c42）配无接缝向下尖角、弹簧追踪高亮胶囊（k440 / c34）、三态专属 SVG 图标微动效（对勾重绘、耳机轻摆、弯月浮 z），以及触发钮宽度弹簧伸缩（k380 / c34）与旧新内容模糊互换 |
| `bencho-coupon-dissolve` | [Coupon dissolve](https://bencho.dev/finds/aethermaker-coupon-dissolve)（Mehran） | SVG 几何打孔全息券自左向右擦除（0–560ms），Mulberry32 确定性 720 颗全息星尘与四芒星芒沿三次贝塞尔彗尾弧线飞向总价，1350–1750ms 凝结为 50×19 迷你券标、1600–2080ms 驱动总价竖向滚轮降价与绿色节省提示，顶部替换为可撤销的八瓣印章已用横幅 |
| `bencho-caffeine-curve` | [Caffeine Curve](https://bencho.dev/finds/postiauxcharles-caffeine-curve)（Charles Postiaux） | Bateman 单室吸收-5h半衰期衰减曲线的 4.5px 正交点阵渲染：吸收上升段点径与亮度放大成垂直光柱、选中剂渲染电光蓝羽流并按 26px 距离避让近邻刻度，支持拖拽时间句柄、点图增删剂量、悬停游标读数及 23:00 睡眠 50 mg 截止时刻实时计算 |
| `bencho-bubble-toggle` | [Bubble Toggle](https://bencho.dev/finds/crisjav-bubble-toggle)（Cristian Javier） | 原生 WebGL2 胶囊 SDF 凸透镜着色器：按压与切换时肥皂泡从 136×86 膨胀至 194×138 溢出轨道，利用滞后分界线与 RGB 分通道折射弯曲绿/灰边界、叠加薄膜干涉虹彩边缘与曲面 2×2 窗格反光，支持点击、跟手拖拽与弹簧归位 |
| `bencho-storage-scan` | [Storage Scan](https://bencho.dev/finds/kshvbgde-storage-scan)（keshav） | 9 类 4.5px 聚簇点阵分段存储条：渐进扫描亮白波、存储条与 3×3 图例双向悬停/键盘聚焦高亮与头部洞见联动，以及清理缓存/废纸篓时在收缩前沿将点阵溶解为越过顶缘向上飘散的发光微粒云 |
| `bencho-week-scrubber` | [Week scrubber](https://bencho.dev/finds/tykadominik-week-scrubber)（Dominik Tyka） | 可拖拽轻甩的 7 日圆形进度环周历拨条配周间宽缝与橡皮筋越界阻尼，k320 / c32 弹簧吸附周页，跨月滑行时右上角月份药丸按连续进度平滑纵向滚替并伴随轻微模糊 |
| `bencho-add-funds` | [Add funds](https://bencho.dev/finds/doriannvdv-add-funds)（Dorian） | 快捷金额联动费用明细带微模糊纵向滑替，提交后顶部迷你钴蓝钱包卡经共享元素放大悬浮于 Mulberry32 驱动的椭圆径向渐隐加密 ASCII 字符矩阵云与旋转状态胶囊之上，完成后卡角弹簧弹出描线绿勾徽章 |
| `bencho-receipt-scan` | [Receipt scan](https://bencho.dev/finds/anuar-receipt-scan)（Anuar D.） | 物理锯齿热敏小票取景框配三层青/金/洋红/电紫棱镜扫描光带自上而下掠过，越过商户、日期、时间与总金额阈值时逐项反白锁定为黑底 OCR 胶囊，随后在径向全彩棱镜光晕中融解重构为结构化费用卡与原图缩略附件条 |
| `bencho-regenerate-code` | [Regenerate Code](https://bencho.dev/finds/moiz-regenerate-code)（Moiz Arshi） | 圆角验证码条点击刷新时箭头 k260 / c24 弹簧整圈旋转，8 位固定宽字符槽先 42ms 节奏扰动再按 65ms 错峰自左向右以模糊上浮聚焦波依次落定；复制时验证码背后 280ms 左向右扫出圆角选中高亮条，复制钮 k420 / c36 弹簧展宽并模糊切换为 Copied 与描边对勾，1.8s 后自动收回 |
| `bencho-team-sidebar` | [Team Sidebar](https://bencho.dev/finds/mouadirl-team-sidebar)（mouad） | 三栏团队侧边栏：粉彩团队药丸分组用 grid-template-rows 240ms 平滑折叠并在收起态将未读汇总为胶囊旁 7px 弹入圆点；频道行支持空/实心标签图标切换、74% 右缘渐隐预览与 2.2s Agent 工作微光，推送新动态时行内容先 160ms 模糊淡暗再 260ms 清晰弹入并联动未读徽章与右侧日志流 |
| `bencho-kanban-drag` | [Kanban Drag](https://bencho.dev/finds/a1x45h-kanban-drag)（Akash） | 三列极简看板拖拽：抓起卡片按水平速度与抓点偏置由 k240 / c22 弹簧驱动 ±6° 倾斜并放大至 1.035 倍，目标列高亮且落点张开等高内凹 45° 微斜纹占位槽、兄弟卡 240ms FLIP 让位、列计数 180ms 竖向模糊滚轮跳变；松手 k440 / c36 弹簧飞入槽位，落入 Done 列自动 400ms 封面去饱和并弹入完成对勾，拖出即还原 |
| `bencho-shader-icons` | [Shader Icons](https://bencho.dev/finds/kippe-shader-icons)（Petar Cirkovic） | 三枚重叠白底圆形几何徽章与圆角操作胶囊：悬停或聚焦时 WebGL2（带 Canvas2D 降级）径向蓝紫→品红→暖橙光谱光环从左一徽章圆心以 k190 / c25 弹簧向外扩散停驻（移出 k210 / c26 反向收回），每帧按世界坐标裁切配合序列化 SVG mask 同步穿透三枚图标笔画，点击触发全宽脉冲波并切换 Copied 反馈 |
| `bencho-auto-buy` | [Auto-Buy](https://bencho.dev/finds/bleap-auto-buy)（Bleap） | 共享 k340 / c30 弹簧形变圆角卡片从左下角圆形触发钮展为三行自然语言定投句式，点击金额、资产、周期或起始日就地过渡至 3×4 紧凑数字键盘、可搜索原创资产列表、带渐隐遮罩与 k320 / c28 弹簧吸附的居中垂直频率滚轮及迷你月历，提交后按钮内转圈描出对勾并平滑缩回底部操作栏 |
| `bencho-stream-text` | [Stream Text](https://bencho.dev/finds/kubai087-stream-text)（枯白 Kubai） | 双卡 AI 流式文本实验台：上方中英双语对话卡配合下方深炭五模式控制舱，连续浮点光标实时驱动 Soft edge 彩雾渐隐前沿、Decode 彩色乱码尾迹、Pixel trail 离屏字形像素量化与上浮微粒、Blur in 原地柔焦及 Rise 短语上浮五种流式算法，支持宽轨滑块、Letter/Word/Phrase 粒度与自定义追问 |
| `bencho-context-window` | [Context Window](https://bencho.dev/finds/shedsgns-context-window)（Juliette） | AI 代理上下文窗口卡：72 根按对话/文件/标签页着色的细竖条实时呈现 200k Token 占用与向右柔淡空条，配合三位数字滚轮、状态副词 260ms 模糊交叉切换与带粉紫底晕的弹簧追踪 Agent 指针胶囊；自动压缩时对话芯片亮虚线框收缩为 `≡ Chat summary`、琥珀条左缩褪色释放 37k，最终以靛紫环锁定根因文件并支持芯片与竖条双向悬停高亮 |
| `bencho-badge-case` | [The Badge Case](https://bencho.dev/finds/designbyaron-badge-case)（aron） | 纯 CSS 3D 金属铰链收藏徽章盒：双前置拉丝卡扣错峰 100ms 翻折解锁（k290 / c24）并驱动盒盖沿后缘铰链以 k190 / c22 弹簧弹开 102°、外盖配四角螺丝与 5 枚白边原创矢量贴纸；内衬深炭灰 EVA 海绵雕刻 2×4 异形凹槽，八枚金属镶边多面体宝石徽章以 k340 / c25 弹簧带偏移柔影空中落槽、右上两位数竖向滚轮计数，点击已入槽徽章扫出金属光泽与 4 芒星高光 |
| `bencho-blorbs` | [Blorbs](https://bencho.dev/finds/indurajaditya-blorbs)（Aditya Induraj） | 纯 Canvas 2D 多层液态光学玻璃球：离屏 148×148 凸透镜折射 Metaball 融流场与 6 枚按焦平面距离自适应羽化（6%–52%）的 3D 悬浮彩球层叠，覆以宽幅天光漫反射与 360° 无缝菲涅尔色散环；支持滚轮 k120 / c20 弹簧雕塑相位、指针拖拽旋球、Citrus/Lagoon/Solar 三组色盘 420ms RGB 缓动切换与双主题通透玻璃表现 |
| `bencho-tear-ticket` | [Tear-off ticket](https://bencho.dev/finds/justyna_framer-tear-ticket)（justyna） | 左浅纸卡（`460×296`）与右黑存根（`160×296`）以半圆切口、30 孔穿孔缝及 18px 银箔防伪微字条拼接，指针驱动银箔文字渐变与 3D 微倾斜；拖拽渐进拉链撕裂或点击以 k240 / c20 弹簧脱离微倾（`46px, 8px, 5.5°`），接缝显露带白纸芯底层的 Mulberry32 手撕纤维锯齿并在 200ms 后以 k440 / c26 弹簧盖下 `-8°` 双框入场印章 |
| `bencho-pixel-select` | [Pixel-burst select](https://bencho.dev/finds/vanjek-pixel-select)（George） | 胶囊触发钮配 5 套五阶主题色板，展开时由 Mulberry32 确定性 2D 噪声驱动 `4×4` 网格对齐抛物线方块像素瀑布自上而下倾泻并同步 `clip-path` 显露圆角下拉卡（620ms）；选定收起时以新主题色双瓣像素云自下而上涌过并漫出白胶囊顶缘（540ms），同时在槽内以 `2×2` 微像素散射碎化切换标签文案 |
| `bencho-dot-planet` | [Planet](https://bencho.dev/finds/khaliddevlog-planet)（Khalid） | 双层嵌套监控卡结合原生 Canvas 2D 纬度环点阵 3D 地球：内置真实大洲矢量多边形与水域扣除，按 `3.0°` 纬环均匀采样约 2,900 枚景深衰减陆地点与 10 枚全球状态针，活跃针配呼吸波、4px 厚半透明状态光环与自动防裁切浮动气泡；支持轨迹球拖拽惯性、鼠标滚轮调经度、`←\|→` 单步/长按及点击节点以 k110 / c20 最短弧弹簧定位并联动右侧延迟读数 |
| `bencho-toy-copier` | [Copier](https://bencho.dev/finds/justyna_framer-copier)（justyna） | 哑光炭黑桌面迷你平板复印机：拖入米白名片卡即以 k260 / c24 弹簧驱动 3D 铰链顶盖翻开至 +132° 露出压纸海绵与带 A6/A5 标尺的黑曜石玻璃台，原卡自动沿 Y 轴翻面朝下；点击实体橙钮后白热炽橙扫描光束自左向右掠过，以同步横向渐变遮罩在暖桃背光纸背上呈现水平镜像反转 X-ray 透字扫描，点阵 LED 同步播报并从下托盘滑出带深炭黑静电复印边框的可拖拽复印件 |
| `bencho-smoke-delete` | [Smoke delete](https://bencho.dev/finds/figmaweave-smoke-delete)（Figma Weave） | 深色节点工作流画布中的双喷口体积烟雾推进与爆破删除引擎：Mulberry32 确定性离屏预生成 6 枚三层雕塑分叶云团笔刷，起飞时主角节点底缘双喷口以 60Hz 高密喷射带卡门涡街横向 S 形卷曲与底缘横向融合扩散的翻滚白烟柱，节点右倾爬升并实时牵引紫色三次贝塞尔连线归位悬停；执行烟雾删除时双翼爆发浓密云团将节点推射出画布并支持一键复原 |
| `bencho-chart-wager` | [Betting on the chart](https://bencho.dev/finds/rndr-realm-chart-wager)（Rndr Realm） | 瑞士金融风交互走势图与嵌入式即时预测下注卡：满宽双色分段 SVG 走势曲线随游标切换涨绿/跌红，纯白圆柄上方浮动报价气泡由水平划速经 k280 / c18 弹簧驱动 ±25° 钟摆惯性倾斜并在停手后轻弹回正，大号价格逐位竖向滚替并支持 6 档周期平滑形变；点击曲线在卡内弹出双层嵌套下注浮层与方向下拉菜单，提交后经加载旋环与 6px 柔焦溶解切换为绿色对勾确认态并联动持仓摘要视图 |
| `bencho-access-reader` | [Access reader](https://bencho.dev/finds/kindlaar-access-reader)（Christopher Kindl） | 阳极氧化拉丝黑铝工业风门禁读卡器配右侧白色弹出侧钮与 8 道防滑凹槽：点击插卡后钴蓝圆角工牌以 k340 / c30 弹簧滑入顶槽（仅露 24px 顶边），嵌入式微格 LED 点阵屏自上而下按 150ms 错峰进行 `Doto` 字符乱码解码与 8 点环状旋转指示，逐行点亮标签并弹亮 7 点翠绿点阵对勾，支持随时打断以 k420 / c26 弹簧弹出复位 |
| `bencho-capsule-toggle` | [Capsule toggle](https://bencho.dev/finds/adi-capsule-toggle)（Adi） | 天蓝渐变空间中的全角度 3D 折射玻璃胶囊开关：WebGL2 解析外/内腔求交与 2×2 超采样绘制带影棚柔光条和菲涅尔双线轮廓的透明玻璃壳，内嵌前导（k215 / c20.5）与拖尾（k92 / c16）双球耦合弹簧 `smin` 黏性液滴，点击切换时拉出青苹果绿经暖琥珀过渡至樱桃莓红的沙漏液桥并伴随胶囊反冲，支持无万向锁四元数 360° 轨道拖拽与滚轮缩放 |
| `bencho-revision-folder` | [Revision folder](https://bencho.dev/finds/adi-revision-folder)（Adi） | 紫罗兰梯形页签背板与洋红渐变 3D 斜掀前盖文件夹（`JetBrains Mono` 倾角标签）：悬停前盖微掀窥视、点击后以 k360 / c24 弹簧右倾透视斜掀并按 24ms 错峰用 k320 / c21 弹性弹簧扇形弹射 7 枚错落倾斜的纯白圆角批注胶囊（末枚越过夹口升至顶层叠压前盖上沿），单枚支持悬停微抬与点击弹性轻晃，再点或 Esc 按 14ms 逆序快收合拢 |
| `bencho-card-flip` | [A card flips out](https://bencho.dev/finds/sergy-card-flip)（Sergy） | 超大衬线展示词前沿对称弧线叠放 10 张暗面线框卡片：指针悬停、扫过或键盘选中时经四通道固定步长弹簧（上浮 k240 / c24、翻转 k205 / c21、让位 k260 / c26）垂直上浮 `-114px`、归正 Z 倾角并在 `perspective: 1100px` 中绕 Y 轴翻转 `180°` 展露边缘利落的纯白实底正面与实心几何徽章，邻卡微幅让位，快速横向扫动形成多卡半空接力翻转浪涌 |
| `bencho-mantra-cards` | [Mantra cards](https://bencho.dev/finds/rauno-mantra-cards)（rauno） | 浅灰建筑画布上以 `rotateX(40deg) rotateZ(28deg)` 等轴测铺展 45 槽无缝循环叠卡长带（18 条原创设计信条、`34px` 步距右压左露边首字列，封面卡白带中腹点缀朱红椭圆点）；滚轮、斜轨拖拽与点选由 k175 / c24 弹簧驱动并在停顿 `140ms` 后吸附整数卡位，焦点卡沿法线抽出 `112px` 展露全文，高速滑行时按速度展宽的高斯波包驱动邻卡呈阶梯波浪张开 |
| `bencho-liquid-storage` | [Liquid storage](https://bencho.dev/finds/alimdesigner_-liquid-storage)（Alim Joldaspayev） | 深炭黑胶囊形五色液态存储卡由高分 Canvas 128 列 1D 耦合弹簧浅水波网格（`kRest = 170`、`damping = 6.2`、拉普拉斯扩散 `0.26`）驱动连续自由液面：悬停或聚焦任一分段时弯月面平滑隆起 `+15.5px`、其余段向槽底色暗化至 32% 并由 k360 / c32 弹簧滑出带尖角居中气泡（贴边夹紧且尖角对准分段中点），划动触发拍壁晃荡，点击清理带退潮波排空 `Temp` 分段并联动按位数字滚轮与一键撤销回注 |
| `bencho-matrix-orb` | [Dot-matrix orb](https://bencho.dev/finds/swami-matrix-orb)（Swami） | 圆形遮罩 11×11（可切 15×15）朱红半调点阵 AI 状态球：由连续数学场驱动 Idle 柔和呼吸、Listening 声波脉冲涟漪与 Thinking 三核利萨如轨道融球星群三态平滑变形，搭配指针磁吸微光、垂直模糊切词字幕与 k460 / c36 弹簧滑块分段胶囊 |
| `bencho-brick-stack` | [It builds while you wait](https://bencho.dev/finds/adi-brick-stack)（Adi） | 严格 2:1 等轴测建筑线稿积木加载器：8 块 2×1 圆柱凸粒积木按每层 90° 正交错缝咬合，每轮 5.00s 两两错峰以半透下落落定为实心隐线消隐 4 层方塔，下方流光等待文案随层数垂直交替，支持滚轮 k240 / c26 弹簧惯性擦洗与 L1–L4 步进 |
| `bencho-invite-tickets` | [Invite tickets](https://bencho.dev/finds/wabi-invite-tickets)（Wabi） | 移动风格邀请模态卡内双票 3D 视差联动：后排全息虹彩票以 SVG clipPath 裁出上下半圆缺口并配虚线撕痕、扭索安全纹与动态珠光，前排烟熏磨砂玻璃票以局部坐标同步折射全息底色并叠拉丝锥光与定向高光描边，由 k180 / c20 二维弹簧驱动悬停、拖拽与键盘倾转，配余量数字滚轮与复制分享反馈 |
| `bencho-concentric-corners` | [Concentric corners](https://bencho.dev/finds/maybepratikk-concentric-corners)（Pratik） | 6 组嵌套容器同心圆角几何演示器（单层内边距、三层嵌套按钮、粗边框加内边距、胶囊输入框、焦点外环与大内边距 4px 最小下限）：点击 `Before / After` 分段开关后以 k260 / c24 物理弹簧实时插值各层圆角、严丝合缝贴合拐角的 SVG 四分之一圆弧、整数像素胶囊与工字间距卡尺，并在玫红非同心态与钴蓝同心态间平滑过渡 |
| `bencho-quick-menu` | [Quick menu](https://bencho.dev/finds/nitishkmrk-quick-menu)（Nitish Khagwal） | 圆角药丸触发钮与正上方双槽半胶囊快捷菜单微交互：按压微缩并顺时针旋转箭头 180°，带无缝圆润底部尖角的浅灰包裹壳以 k360 / c26 原点弹簧叠加 `blur(10px) → 0` 高斯模糊绽放跃出，内嵌两枚 `30px / 8px` 同心半胶囊选项（`Private / Public`），切换后以 k440 / c34 反向模糊收拢并同步对触发钮图标与文案执行跨模糊切换与平滑宽度自适应 |
| `bencho-swinging-stub` | [A stub that swings](https://bencho.dev/finds/daryl-swinging-stub)（Daryl Patigas） | 钴蓝微细横纹蓝图画布中以顶部支点悬挂的北欧峡湾水彩纪念票根（纯内联 SVG 风景画 + 两侧半圆穿孔缺口与手写致谢句）：页面滚动、滚轮、指针掠过、直接拖拽甩动与点击 `Claim stub` 均向 k58 / c4.6 阻尼物理单摆注入角冲量，驱动 3D 透视摇摆、纸面斜向流光与反向动态投影；悬停按钮浮现 `142×38` 蓝图工程尺寸卡尺，底栏 48 格蓝图进度刻度条随滚动实时推进 |
| `bencho-ascii-button` | [ASCII button](https://bencho.dev/finds/MarceloDesignX-ascii-button)（Marcelo Design X） | 极简浅灰舞台正中的纯黑大胶囊按钮（`Start Building`）：静止态克制纯粹；指针靠近 120px 邻近区或悬停时，双 Canvas 同步驱动外缘 56 点采样多光谱虹彩光晕、84 段胶囊内轮廓高光与内部 60fps ASCII 双正弦波浪字符矩阵（`. : - = + *`），随指针形成径向聚光并在文字正后方铺设暗核护读遮罩，点击触发 `scale(0.97)` 微缩与径向能量涟漪 |
| `bencho-menu-mark` | [Dots become a mark](https://bencho.dev/finds/petar-menu-mark)（Petar Cirkovic） | 暖杏橘至钴蓝抽象渐变壁纸上悬浮的现代浏览器窗口右上角特写：点击工具栏最右侧竖排三点（`⋮`）触发钮时，固定步长 `dt=1/240` 双物理弹簧同步驱动中心点膨胀为圆核、上下两点旋卷 180° 经对向双月牙弧绽放为原创三叶对称轨道光圈徽标，并在按钮正下方以 `93% 0%` 原点弹簧展开含右对齐快捷键与 `Elena Vance` 账号胶囊卡的下拉菜单，收起时徽标逆向旋卷还原为笔直三点 |
| `bencho-project-card` | [Project card](https://bencho.dev/finds/flohoeller-project-card)（Flo） | 同心 `24px / 20px` 嵌套托盘结构的可展开项目任务卡（`Release checklist` · `Due Nov 18`）：头部集成 5 段式圆形进度环、垂直滚动完成计数、行内可展开的 4 态同色明暗阶状态抽屉与叠放粉彩成员圆徽（`N / K / S`）；展开后通过 `grid-template-rows` 滑出 5 条可勾选任务清单与外层上下文底栏（`2 left` / `All done` / `Done by Nora` / `Nora · 2 of 2 done` + `Open →`），悬停任务行或成员徽标跨组件联动高亮对应弧段、任务行与底栏摘要 |
| `bencho-glass-menu` | [Glass menu lens](https://bencho.dev/finds/edolunardi-glass-menu)（Edo） | 极简双栏文档侧边栏与原生 WebGL2 光学折射液态玻璃胶囊透镜（带 Canvas 2D 降级）：静止时以柔润磨砂药丸紧贴悬停项，指针快速扫过列表时由垂直弹簧速度驱动沿纵轴膨胀为晶莹圆润胶囊，通过圆角矩形 SDF 曲率法线对跨缘文字施加凸透镜放大、径向边缘弯折、RGB 分通道棱镜色散与各向异性菲涅尔高光环，并联动右侧页内大纲活跃竖条与快捷动作回执 |
| `bencho-bending-nav` | [Bending page nav](https://bencho.dev/finds/keviduk-bending-nav)（Kevin） | 极简留白文档页内目录控件：8 个目录项各自绑定独立固定步长弯曲弹簧（k290 / c24），共同形变左侧同一条连续 SVG 导轨并同步右推对应文字；选中项弯出完整电钴蓝圆尖弧峰，悬停非选中项在灰轨上形成 0.58 倍次级弹性微弯，切换时加粗蓝段以方向性前导/拖尾弹簧（k360 / c28 与 k230 / c24）严格沿实时弯曲曲线滑行并在掠过直段时自然拉直 |
| `bencho-theater-seats` | [Theater seat preview](https://bencho.dev/finds/postiauxcharles-theater-seats)（Charles Postiaux） | 2D 影院交互选座图与原生 WebGL2 3D 第一人称影厅视角无缝俯冲衔接：2D 态支持 1–6 张票数步进、点击连坐吸附与拖拽蓝座跨排移动（实时弹出排座浮标）；点击 Preview 后相机以 k72 / c17 弹簧由顶视全景俯冲落座，置身带 22 跨暖白垂直发光声学格栅墙、10 枚顶棚射灯、程序化原创 `MERIDIAN : ECLIPSE` 宽银幕与 96 把圆拱绒布座椅的 3D 影厅，支持拖拽环视并通过底部 3 排渐隐迷你选座条及联动视锥扇形即时换座 |
| `bencho-route-map` | [Route map](https://bencho.dev/finds/adi-route-map)（Adi） | 纯原生 Canvas 2D 透视 3D 暗夜建筑蓝图配送路线图：6×6 曼哈顿正交街区与约 86 栋退台线框摩天楼配径向雾化，点击任意建筑经 Dijkstra 寻路与 `r=2.6` 二次贝塞尔圆角生成带发光白珠的橙色街道光带，由阻尼弹簧驱动相机从高空总览平滑俯冲切入街道峡谷追随骑手光球压弯前行，抵达同心橘红靶盘后拉升回总览，并支持滚轮连续擦洗进度与拖拽环视 |
| `bencho-dithered-upload` | [Dithered upload](https://bencho.dev/finds/aadichowdhury7-dithered-upload)（Aadi） | 暖石膏工作室画布中的同心圆角图片上传卡：空闲拖放区内置半径 112px 光标磁吸 4×4 Bayer 像素云簇与可拖拽示例文件芯片，上传时经四趟自上而下扫描线由 10px/6px 1-bit 黑白、4px 四阶灰度、3px 亮度耦合保色相彩色 Bayer 抖动与 2px 细彩抖逐层凝结为 2× Retina 程序化工作室静物画（同步支持本地真图），配 3 行 2px 散裂边缘微像素进度条与 440ms 逆向粗抖动关闭消散 |
| `bencho-erase-words` | [Erase into piles of letters](https://bencho.dev/finds/ann_nnng-erase-words)（Ann Nguyen） | 灰石书桌上的触感手写纸张微交互：抓起桌左 3D 朱红蓝峰纸套橡皮擦拭或原地按住短文（每 55ms 震落邻字），逐个手写字母脱落翻滚坠落而 7 处五色斜切荧光笔痕完整留存于纸面，底部经 1D 休止角雪崩高度场（`MAX_SLOPE = 3.15`）堆起尖顶三角形纠缠字母小山；放下橡皮悬停圆形拾取镜可点击单字飞回原位，点击 `put all the words back` 将整堆字母沿逆重力旋涡喷泉错峰旋正归位，并支持就地改写与滚轮擦洗 |
| `bencho-resize-grip` | [Gooey resize grip](https://bencho.dev/finds/adi-resize-grip)（Adi） | 极简多行输入框右下角三点式液态粘滞调整手柄：高 DPR Canvas 2D 逐像素求解三圆多项式 `smin` 元球距离场，静止为锐利直角三角三点，按下经固定步长弹簧（k360 / c24）凝聚为饱满鹅卵石水滴，拖拽由滞后弹簧（k165 / c18.5）沿拖速矢量拉出带对称束腰的粘性花生形变并配越界对数橡皮筋挤压，松手（k295 / c22.5）利落分裂回三点，支持双击弹簧复位与方向键步进 |
| `bencho-drag-to-folder` | [Drag into folders](https://bencho.dev/finds/iamdavidoti-drag-to-folder)（David Oti） | 程序化分形海岸岬角桌面中的春载四级磨砂玻璃左向级联目录菜单：拖起文件悬停文件夹 120ms 弹开半透明目录链，已穿过父级保留灰药丸面包屑、当前目标行亮蓝胶囊、拖拽卡片缩为随水平速度弹簧（k260 / c22）微倾 `±5°` 的迷你文档徽章并配 160ms 斜移安全三角防误收；滑入叶文件面板顶部弹性展开 `30px` 蓝框落槽，松手高亮插入 `Now` 停留 620ms 后按 55ms 错峰右折关闭，支持一键撤销与窄屏单列面包屑重排 |
| `bencho-glass-loupe` | [Glass loupe](https://bencho.dev/finds/edolunardi-glass-loupe)（Edo） | 可滚动极简编辑文章页与悬浮原生 WebGL2 光学玻璃放大镜（附 Canvas 2D 降级）：滚动页面或以固定步长弹簧（k360 / c31）拖拽圆镜掠过真实 DOM 标题、链接下划线、内嵌提示卡、橙边引文与 6 层雕塑丝带波浪画作时，按需将镜面邻域逐词 Range 栅格化至离屏纹理，经球面斜边弯月折射（中心 1.24× 微放大）与 5 波段光谱色散着色器呈现「外红→橙黄→绿→内青蓝」棱镜弧纹与方向性菲涅尔亮边，静止零空转 `rAF` |
| `bencho-release-dock` | [Release to dock](https://bencho.dev/finds/arthurmonnet-release-dock)（Arthur Monnet） | 桌面工作台右上角的浮动检查器面板支持抓住右缘（或标题栏）向右拉出：按 `easeOutCubic` 拉距在右侧平滑滑开满高停靠槽并同步左推文档视区与工具栏，槽内渐显半透明停靠态幽灵预览并在越过 `0.48` 阈值时于槽底亮出 `Release to dock` 胶囊；松手经固定步长阻尼弹簧（`k340 / c32 / dt=1/240`）满高无缝落槽为右侧停靠栏，支持点击弹出钮、左缘拖出还原及快捷键 `D / Esc` 往返切换 |
| `bencho-agent-toasts` | [Agent toasts](https://bencho.dev/finds/pitus-agent-toasts)（Phil Pitus） | 六张内嵌高密度微型数据可视化 SVG 的智能体任务通知卡：收起态以三层缩微叠卡示人，悬停、点击或聚焦经固定步长阻尼弹簧（`k360 / c32 / dt=1/240`）舒展为等距列表；左侧分别绘制 64 格测试点阵、紫分支合并弧、点击 `Retry` 实时推进的 5 步部署管线、8 柱构建增速对比、点击 `Compact` 自右向左收拢转蓝的 30 格上下文方阵与 27 格增删方阵，支持单卡 `200ms` 右滑关闭、弹簧补位与一键复位 |
| `bencho-stock-compare` | [Stock compare](https://bencho.dev/finds/builtbysasha-stock-compare)（Sasha） | 全虚构代码（`AQX / VRN / KLT / NVO / ZRN / MRL`）移动端多序列百分比走势对比图：抓住底部悬浮符号停靠坞内徽章拖入折线图时，原槽转为凹陷空圆、排行榜同步高亮插入该行并动态重算 499 天领跑天数，`44px` 磨砂光环浮标磁吸贴合曲线前沿随指针左右滑动实时放线绘制折线；越过 `0.35` 阈值松手经阻尼弹簧（`k240 / c26 / dt=1/240`）拉满落定右端并做 `28px` 防碰撞避让，支持反向拖回移除与悬停压暗聚焦 |
| `bencho-fabric-map` | [Fabric map](https://bencho.dev/finds/adi-fabric-map)（Adi） | 原创 Caldera Bay 织布质感互动徒步地图：口袋折页经 3D 手风琴双叶小册子（含图例与日出日落时间表）舒展为 2× Bayer 抖动点阵高程织布大图；Canvas 2D 连续解析曲面支持拖拽任意四角向内卷起缎面布角并呈现丝绸折痕高光与背面投影，松手以固定步长阻尼弹簧（`k190 / c22 / dt=1/240`）摊平，点击途经点平滑缩放并弹出地标说明卡 |
| `bencho-coin-stack-swap` | [Coin stack swap](https://bencho.dev/finds/builtbysasha-etf-swap)（Sasha） | 全虚构工作室算力积分（`ARC / VLT / NRD`，零真实代币与券商）移动端三阶段互换微交互：底部抽屉配 41 格触感标尺拨条与超大等宽滚动数字；提交后 8 枚 Canvas 2D 3D 拉丝银边圆柱硬币逐枚沿抛物弧跃起并在半空绕倾斜轴翻转 180° 蜕变为目标积分落叠右堆、伴随落地压缩回弹与换算读数实时推进，完成后平滑衔接三步状态时间轴回执页 |
| `bencho-ai-autofill-glow` | [AI autofill glow](https://bencho.dev/finds/noechague-ai-autofill)（Noe） | 程序化印象派油画背景上的参考采集双栏模态卡与 AI 自动填充光波：点击重播或切换 3 套原创预设时，宽幅青碧→柠檬黄→玫紫多光谱柔焦光波自下而上掠过整卡，由同步上升的线性柔边 `mask-image` 将模糊骨架层实时揭晓为可交互迷你菜单预览、标题、描述与可增删标签胶囊，并在波前掠过底部按钮时染上瞬时翠绿荧光 |
| `bencho-quick-actions-sheet` | [Quick actions sheet](https://bencho.dev/finds/sonia-quick-actions)（Sonia Tkachuk） | 柔和粉蓝桃氛围工作台上的霜化快捷动作浮层：顶部居中圆形 `+` 触发钮点击后原地转为深色圆钮并经固定步长弹簧（`k380 / c26 / dt=1/240`）旋 45° 化为 `×`，底层工作台 320ms 施加 16px 高斯霜化失焦退后，正下方按 42ms 错峰绽放 4 张半透雾灰圆角竖卡，悬停或键盘聚焦任一卡即亮化为纯白实体卡并展开多层浮影 |
| `bencho-agent-citations` | [Agent citations](https://bencho.dev/finds/stoic-agent-citations)（stoic） | 原创 Webhook 签名校验技术文案与 4 条虚构文档源（`Vektor / RFC Lab / WebRef`）行内多源引用微交互：悬停或点击内联来源胶囊在正上方弹出带暖桃摘录高亮与等宽 URL 条的预览卡（多源胶囊呈底层背卡与 `< 1/2 >` 叠卡翻页），双向将正文支撑句与核心佐证词染为暖赤陶色，配合底部 `grid-template-rows` 展开的 4 来源清单与逐词柔焦流式 `Replay` |
