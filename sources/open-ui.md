# Open UI

- 链接：https://github.com/21ar/open-ui（画廊预览：https://openui.ar9999.chatgpt.site/）
- 许可证：未声明（`license: null`，按「保留所有权利」处理；本仓库只做公开视频与行为技法复刻，不复制仓库内 Swift 源码或原 App 素材）
- 读取：2026-12-23，公开演示视频（`video.mp4`）与 `DESIGN.md` 可见行为说明。
- 上游结构说明：`main` 分支在提交 `b7adeb25f3`（"Update catalog"）移除了 `snippets/` 目录，因此本批 `openui-stat-discs-flip` / `openui-priority-blur-picker` / `openui-plan-stack-fan` 的溯源链接固定指向仍保留对应 `DESIGN.md` 的父提交 `e58ad0df3a3f28c1c8ec5a1f7b40d9e1d6a5ac86`；其余 3 个直接指向 `main` 分支的 `guides/shots/*/DESIGN.md`。全部 6 条链接均已验证 HTTP 200。

## 声明 / Notice

本仓库的 `openui-*` demo 是**技法复刻**：仅参考 `21ar/open-ui` 公开演示视频（`video.mp4`）的画面构图、节奏和 `DESIGN.md` 中的可见行为说明，通过抽帧自行测量，所有代码 100% 原创自写为原生单文件 HTML/CSS/JS。过程中**没有**下载、阅读、移植或翻译仓库里的 `source.swift` 源码，也没有复用任何原 App 截图、品牌名、商标、图标或文案。每个 demo 的 `index.html` 顶部注释与 `demo.json` 均写明对应的 `21ar/open-ui` 条目链接。原 App 设计与品牌归各自权利人所有。如权利人认为某个 demo 不妥，请提 issue，我们会修改或下架。

The `openui-*` demos in this repository are **technique studies**. They rely only on observable motion and layout from public recordings (`video.mp4`) and visible behavior notes in `DESIGN.md` within `21ar/open-ui`. Every demo was rewritten from scratch as standalone vanilla HTML/CSS/JS. No `source.swift` code was downloaded, read, ported or translated, and no original app screenshots, trademarks, logos, icons or copy are reused. Each demo's `index.html` header comment and `demo.json` link to the corresponding `21ar/open-ui` entry. All original app designs and marks belong to their respective owners. If any rights holder objects to a demo, please open an issue and we will change or remove it.

## 方法

- 只下载 `video.mp4` 与 `DESIGN.md` 做逐帧测量（`ffmpeg` 抽帧），绝不接触 `source.swift`。
- 所有品牌、文案、图标、插图与数据均替换为中性虚构内容，图片类元素全部用内联 SVG 或程序化 Canvas 自绘，零外链图片。
- 补齐浅/深双主题（`prefers-color-scheme` + `?theme=light|dark`，不读 `?scheme=`）、键盘导航与 `:focus-visible`、`prefers-reduced-motion: reduce` 及静止零空转 `rAF`；全部 demo 均通过独立无上下文盲测（`oneshot.result: "pass"`）。

## 取用对照表

一行一个 demo，后续条目直接在表尾追加。

| demo | Open UI 条目（参考交互形态） | 取用的技法 |
|---|---|---|
| `openui-stat-discs-flip` | [Open UI · Stat Discs Pop and Coin Flip](https://github.com/21ar/open-ui/blob/e58ad0df3a3f28c1c8ec5a1f7b40d9e1d6a5ac86/guides/snippets/168/DESIGN.md)（参考 ChatGPT 交互形态） | 柔颗粒冷暖径向极光渐变底 + 7 枚倾角圆盘错峰物理弹簧弹出（`k=320,c=21`）与对角波次 3D Y 轴硬币翻面（`k=210,c=17` + 中段正弦抬升），正面含双弧 SVG `<textPath>` 沿边排字、原创像素风底纹与等宽数字指标，落定即停 rAF。 |
| `openui-priority-blur-picker` | [Open UI · Priority Picker Blur Popup](https://github.com/21ar/open-ui/blob/e58ad0df3a3f28c1c8ec5a1f7b40d9e1d6a5ac86/guides/snippets/165/DESIGN.md)（参考 Linear 交互形态） | 任务编辑卡片内点击优先级胶囊由可中断物理弹簧（开 `k=380,c=28` / 关 `k=420,c=34`）同步驱动底层 `blur(9px)` 微缩退焦、灰雾遮罩与居中圆角面板抬升，含 5 级动态信号格图标与红标紧急徽章及完整键盘焦点闭环（方向键/`0–4`/`Tab` 陷阱/`Esc` 归还焦点）。 |
| `openui-plan-stack-fan` | [Open UI · Plan Picker Stack Fan Out](https://github.com/21ar/open-ui/blob/e58ad0df3a3f28c1c8ec5a1f7b40d9e1d6a5ac86/guides/snippets/163/DESIGN.md)（参考 Joi 交互形态） | 锚定于固定底部主按钮上方的 3 卡定价叠层，收起态选中卡居底槽并显圆形切换箭标、后两卡微缩轻露上缘，点击后以独立物理弹簧（`k=330,c=25`，非选中卡 `28ms` 错峰）向上扇形弹开至 3 槽且主按钮零位移，展开态选中卡亮底描边高亮，点选后平滑收拢并立停 rAF。 |
| `openui-goal-ring-stepper` | [Open UI · Hours Stepper Blur Roll Goal Ring](https://github.com/21ar/open-ui/blob/main/guides/shots/1743/DESIGN.md)（参考 Habitastic 交互形态） | 原生单文件独立原创实现（MIT，仅观测公开视频与可见行为，零源码复用与零原品牌）：中性化每日专注时长目标步进器，含方向性纵向模糊滚轮数字切换（`k=340, d=28, m=0.75`，连点可中断清旧层）、弹簧进度圆环（`k=280, d=24`）及达标实心对勾弹出变形（`k=380, d=22`）、完整键盘与焦点边界归还；Google Fonts `Inter 400/500/600/700` 真加载（已注 `tnum-checked`）；`640×400 @2x`（`?static=1`）r1 盲测 `diff.mjs` 1.4113%，4/4 视口浅/深零溢出 0 报错、静止与减少动态 0 空转 `rAF`。 |
| `openui-score-gauge-sweep` | [Open UI · Score Gauge Needle Sweep Count](https://github.com/21ar/open-ui/blob/main/guides/shots/0602/DESIGN.md)（参考 Smallcase 交互形态） | 原生单文件独立原创实现（MIT，仅观测公开视频与可见行为，零源码复用与零原品牌）：AI 模型就绪度径向仪表盘，HiDPI Canvas 270° 角向渐变扇形 + 25 道内圈细刻度 + 阻尼前缘指针（`k=88, d=18.2`）与中央悬浮圆盘 100–900 同步滚计，Needs Tuning / Balanced / Optimal 三档色带边界 ±15 分平滑过渡，配连续滑块、4 档预设胶囊与点击/`R` 重播，Canvas 监听 `matchMedia('change')` 与 `data-theme` 即时重绘；Google Fonts `Inter 400/500/600/700` 真加载（已注 `tnum-checked`）；`640×400 @2x`（`?static=1`）r1 盲测 `diff.mjs` 2.2735%，4/4 视口浅/深零溢出 0 报错、收敛及 `?static=1` 0 空转 `rAF`。 |
| `openui-disc-player-swap` | [Open UI · Disc Drag Onto Player Swap](https://github.com/21ar/open-ui/blob/main/guides/shots/0734/DESIGN.md)（参考 Droplay 交互形态） | 原生单文件独立原创实现（MIT，仅观测公开视频与可见行为，零源码复用与零原品牌/外链图）：5 张 100% 虚构几何光学唱片（12 段 `conic-gradient` 拉丝盘面 + 内联 SVG 几何封面徽标），支持从托盘拖拽唱片触发悬浮跟随、唱盘井磁吸高亮与主唱盘微膨（`1.04×`），松手后旧碟弹簧弹出、新碟经 `k=290, d=21` 弹入主轴连续旋转并交叉淡换曲目元数据，支持井外飞回、单击飞入与完整键盘控制；Google Fonts `Inter 400/500/600/700` + `JetBrains Mono 400/500` 真加载；`640×400 @2x`（`?static=1`）r1 盲测 `diff.mjs` 2.3983%，4/4 视口浅/深零溢出 0 报错、`?static=1`/暂停态/减少动态 0 空转 `rAF`。 |
