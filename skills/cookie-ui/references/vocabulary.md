# 设计词汇表：从模糊反馈到可检查的术语与改法

用途：

- 用户给出模糊感受（「太挤」「太平」「切主题看不清」「点着别扭」「AI 味太重」）时，先查第 1 节把说法落成具体术语和目标细则，再逐条修改。
- 给其他 agent 派界面任务或写走查意见时，用「术语 + 可检查判据 + 作用范围」下指令，例如：「Popover 改原点缩放，`transform-origin` 对准触发钮一角，入退场参数按 `motion-and-polish.md` §3」。
- 排查 AI 对话、智能体面板或生成卡片时，按第 3 节核对交互模式。

本词表按本 skill 的工程任务独立编排，只保留跨项目成立的术语与判据。颜色只写角色变量（`project-contract.md` §4），不写具体色值；动效曲线、时长、排版与组件数值均以对应细则为唯一出处，本文件只给判据和指针。项目层另有规定时以项目层为准。

## 目录

1. [症状速查：从用户的说法到术语与改法](#1-症状速查从用户的说法到术语与改法)
2. [交互状态、反馈与防错](#2-交互状态反馈与防错)
3. [AI 与智能体界面模式](#3-ai-与智能体界面模式)
4. [控件选型与表单模式](#4-控件选型与表单模式)
5. [动效、手势与空间连续性](#5-动效手势与空间连续性)
6. [信息层级与布局密度](#6-信息层级与布局密度)
7. [表面、色彩角色与光学细节](#7-表面色彩角色与光学细节)
8. [排版、数字与截断](#8-排版数字与截断)

## 1. 症状速查：从用户的说法到术语与改法

| 用户常说的话 | 先查这些术语 | 先改什么（对应细则） |
|---|---|---|
| 「太挤 / 贴边 / 密得喘不过气」 | 布局密度三件套、亲密性、渐进式披露、点击热区、边缘渐隐、多行截断 | 同步放大行高、内边距与字号，拉开组间间距并收起低频项（`principles.md` §5、`component-recipes.md` §1） |
| 「太平 / 没重点 / 不知道先看哪」 | 一秒与眯眼检查、视觉层级、按钮主次、语义令牌与强调克制、便当盒布局、分割线与留白 | 压低次级元素权重，单视图只留一个强调主动作（`principles.md` §3、§10） |
| 「显脏 / 显粗糙 / 看着别扭不齐」 | 模板味特征、卡片套娃、极细描边、同心圆角、光学对齐、图标视觉重量、多层阴影 | 删去嵌套外框和多余描边，修同心圆角、基线与图标线宽（`anti-slop-checklist.md` §1–§2、`motion-and-polish.md` §7） |
| 「切浅色或暗色后看不清 / 控件隐形」 | 语义令牌与强调克制、表面亮度阶、对比度、同色明暗阶、状态点 | 裸色换角色变量，暗色靠表面亮度阶分层，浅色补输入底或发丝边（`project-contract.md` §4、`motion-and-polish.md` §9） |
| 「排版散 / 数字乱跳 / 长名字撑爆」 | 左边缘对齐线、等宽数字、中间截断、多行截断、基线对齐、相对时间、窄屏重排 | 归并左对齐线、数字开 `tabular-nums`、Flex 链补 `min-width: 0`（`principles.md` §3、§5、`motion-and-polish.md` §8） |
| 「点着别扭 / 浮层打架 / 误关误触」 | 再点收起、浮层互斥、输入法与遮罩防误关、浮层贴边翻转、安全三角、悬停门控、可撤销提示 | 按五项微交互门禁逐项排查，可逆操作改撤销 Toast（`micro-interactions.md` §1–§5） |
| 「加载发闪 / 报错没退路 / 空着突兀」 | 交互七态、数据视图七态、指示器分档与防闪烁、骨架屏、加载态按钮、空状态、即时校验、长任务可恢复 | 补齐空态、加载、刷新与失败态，刷新保留旧数据、失败就地重试（`principles.md` §1、§6、`component-recipes.md` §0、§11） |
| 「不知道该用弹窗、抽屉还是哪个控件」 | 弹窗与抽屉、浮层与提示、气泡确认、Toast 与通知、标签页与分段器、开关与复选框、选择框与下拉菜单 | 按打断程度、生效时机和选项数量选控件（`component-recipes.md` §13） |
| 「手感僵 / 弹得突兀 / 动画拖泥带水」 | 可中断动画、按压反馈、原点缩放、缓动曲线、退场动效、弹簧、共享元素过渡、错峰出场、减少动态降级 | 先过动效三问删冗余动画，改合成属性、正确曲线与触发锚点（`motion-and-polish.md` §1–§6） |
| 「AI 味太重 / 对话或 Agent 体验怪」 | 模板味特征、动作微文案、展示视频零预拉，及第 3 节全部模式 | 清扫模板痕迹并按两遍法重做，AI 交互逐条核对第 3 节（`anti-slop-checklist.md` §1–§6） |

## 2. 交互状态、反馈与防错

覆盖交互 7 态、数据视图边界态、微交互门禁与反模板底线，详细规范见 `component-recipes.md` §0、`principles.md` §1、§6、`micro-interactions.md` §1–§5 与 `anti-slop-checklist.md` §1–§4。

- **交互七态 Seven interactive states**：每个可交互控件交付前必须明确 Default、Hover、Active、Focus-visible、Disabled、Loading 与另一主题七种状态，缺一态不交付（`component-recipes.md` §0）。
- **数据视图七态 Data view states**：数据区须覆盖首次为空、筛选无结果、首次加载、刷新中、部分失败、全部失败与正常态（涉权限再加无权限），每个分支都要有下一步或恢复路径（`principles.md` §6）。
- **指示器分档与防闪烁 Latency-tiered feedback**：按耗时选择反馈形式（极短操作无指示、短操作按钮内反馈、中长操作阶段或进度、超长任务转后台可离开），并通过延迟出现与最短停留时长避免闪烁（`principles.md` §1）。
- **加载态按钮 Loading button**：请求发出即锁住按钮宽度并切换内置 spinner 与禁用态，防止重复提交和相邻按钮横跳（`component-recipes.md` §2、`principles.md` §6）。
- **骨架屏 Skeleton**：首次加载用与真实布局 1:1 几何对齐的占位结构避免切数据时跳动；已有数据刷新保留旧内容，不退回骨架（`component-recipes.md` §11、`principles.md` §6）。
- **空状态 Empty state**：按首次为空、清空后、无结果、无权限四类分别写清「这里会出现什么 + 起步或恢复动作」，结构尺寸跟随容器大小（`principles.md` §6、`component-recipes.md` §11）。
- **即时校验 Inline validation**：字段在失焦后再校验、首次输入不抢先报错，错误信息落在出错字段正下方并用 `aria-describedby` 与 `aria-invalid` 关联；提交失败保留已填内容（`principles.md` §6–§7）。
- **禁用态 Disabled state**：采用无阴影的低对比平面与 `--foreground-disabled` 明确传达不可操作，不只靠降低可点按钮透明度；需解释原因时配 Tooltip 或旁注，需读屏访问时用 `aria-disabled`（`principles.md` §7、`component-recipes.md` §0）。
- **乐观更新 Optimistic UI**：重命名、收藏、排序等可逆高把握操作先更新界面，失败原地回滚并给重试；扣费、生成、发布、支付类不可逆操作严禁乐观更新（`principles.md` §1、`ux-flow.md` §5）。
- **可撤销提示 Undo toast**：归档、移除条目等可逆操作直接生效，再弹出带「撤销」按钮的定时 Toast（悬停或失焦暂停倒计时），不滥用确认弹窗导致习惯性误点（`principles.md` §1、`component-recipes.md` §11）。
- **危险操作 Destructive action**：永久删除等高风险入口置于菜单底部并以 `--border-subtle` 分隔，使用 `--danger` 角色标示；不可逆操作在后果前说明对象与范围，确认钮写具体动作名（`ux-flow.md` §5、`component-recipes.md` §13）。
- **长任务可恢复 Resumable job**：超过 10 秒的异步生成或导入展示当前阶段与已用时长（不伪造进度百分比），离开页面回来能恢复进展，失败时说明已产生或退回的费用状态（`principles.md` §6、`ux-flow.md` §5–§6）。
- **点击热区 Touch target**：视觉图标可以紧凑，但实际命中区须满足指针与触屏下限，用 `::before` 扩热区而不放大图标视觉尺寸，相邻热区不重叠（`principles.md` §7）。
- **焦点可见与防遮挡 Focus visibility & scroll padding**：键盘导航显示清晰 `--focus-ring`，滚动容器设置 `scroll-padding` 防止吸顶或吸底栏盖住当前焦点，模态开启时背景设 `inert`（`principles.md` §5、§7、`component-recipes.md` §0）。
- **悬停门控 Hover gating**：悬停位移、放大与预览须限定在 `@media (hover: hover) and (pointer: fine)` 内，防止触屏点按卡在悬停态；悬停才显现的功能在 `:focus-within` 下同样可见（`principles.md` §1、§7、`motion-and-polish.md` §6）。
- **再点收起 Toggle-to-close**：点外部关闭浮层的逻辑排除触发钮本身，保证连续点击触发钮严格执行「开 → 关」，不闪回重弹（`micro-interactions.md` §2）。
- **浮层互斥 Layer exclusivity**：打开浮层 A 时直接点击浮层 B 的触发钮，单次点击同帧完成关 A 开 B，不叠层、不吞点击（`micro-interactions.md` §3）。
- **输入法与遮罩防误关 IME & drag-close guard**：键盘事件先检查 `isComposing` 防输入法选词误触发；Esc 按栈逐层关闭；遮罩仅在按下与抬起均落于遮罩且位移不超过阈值时关闭（`micro-interactions.md` §4）。
- **模板味特征 Template slop**：工作台顶着营销大标题、卡片四角堆角标、紫蓝渐变与彩色发光、四角闪星充万能 AI 标、与场景无关的默认占位图等套路；交付前按 `anti-slop-checklist.md` §1–§3 逐项清扫。
- **展示视频零预拉 Zero-preload media**：营销展示与作品墙视频默认只挂 poster 静帧且 `preload="none"`，静止状态零媒体请求，按需激活播放且不无限 `loop`（`anti-slop-checklist.md` §4）。

## 3. AI 与智能体界面模式

按一次 AI 会话的真实生命周期排列：空态起步 → 组装输入 → 执行与审批 → 结果呈现 → 局部再加工。项目层有参考站实测时以实测为准，没有时按 `SKILL.md`「新设计」流程出方案确认。

- **推荐提问 Suggested prompts**：空会话在欢迎区提供 2–3 条贴合当前任务的示例提问，点击仅回填输入框而不自动发送，防止误触产生消耗。
- **语音输入波形 Voice input**：录音期间展示实时单色声波、等宽计时以及明确的取消 / 确认按钮，不只放一个静态红点；等待授权、取消与迟到授权见 `principles.md` §6，波形怎么画见 `principles.md` §8，波形盖住占位文字见 `component-recipes.md` §9。
- **幽灵补全 Ghost text**：续写建议用弱化文字排在光标后并附轻量 `Tab` 键帽提示采纳，不弹遮挡下文的列表；输入法组字期间不触发（`micro-interactions.md` §4）。
- **上下文胶囊 Context chips**：被引用的文件、画布节点或媒体以可单独移除的小胶囊排在输入框上方，不把原始路径或链接塞进正文。
- **引用素材 Media reference**：图片、视频、文件在输入框、已发消息、引用块、历史里都显示「缩略图 + 短名」（视频取封面帧，文件用类型图标）；加载失败换占位图标、名字保留、尺寸不变。界面上搜不到 Markdown 图片语法、URL、内部编号；复制出去的纯文本也用短名。
- **斜杠指令 Slash command**：光标处键入 `/` 原位打开可过滤的技能或指令菜单，支持键盘上下选择与回车执行，不离开当前输入流。
- **AI 输入框 Prompt composer**：支持多行扩展，把附件、模型与参数入口收纳在框内左下，主发送钮置右下；无输入时发送钮弱化、生成中切停止钮，提交与换行键位见 `micro-interactions.md` §4。
- **智能体状态 Agent states**：思考、执行、等待确认、完成、出错五种状态共享同一族图形，通过动画节奏与明暗区分并连续变形，不每步换图标，也不拿单一通用 spinner 应付全部状态。
- **人工确认节点 Approval gate**：批量生成、扣费、对外发布或删除等高影响动作执行前展示结构化确认卡，写清操作内容、影响范围与预计消耗，附明确取消与确认按钮（`ux-flow.md` §5）。
- **换型号时的参数重映射 Parameter remap**：生成确认卡上换型号，仍合法的已选参数原样保留；新型号不支持的选值换到最近的可用档（距离相等取较小档），并在卡片上写明换成了什么；用户特意选中的特殊档位只要新型号支持就沿用。哪些档位绑定在一起由模型目录声明，不写死在前端。验收：把每档参数换到每个型号，没有一项悄悄变成别的值。
- **状态只看卡片 Single status source**：任务卡、确认卡出现后，它是状态、参数、费用的唯一来源。模型文字不复述这些，也不写「请点确认」：文字落库后不会更新，卡片变成「已完成」时旁边还写着「等待确认」。文字只补卡片没有的信息（为什么这样选、下一步建议）。例外：看不到卡片的渠道（邮件、即时通讯、纯文本接口）必须用文字写清状态、费用和去哪里确认。验收：任务走完后刷新页面，正文里没有和卡片矛盾的句子。
- **工具调用步骤 Tool call steps**：每次工具调用单行记录「状态图标 + 一句可读说明 + 可展开详情」，不直接倾倒原始日志，也不只留一个无信息转圈。
- **折叠思考过程 Thinking disclosure**：推理过程默认收起，仅在回答前保留一行状态与耗时摘要，点击再展开，让最终答案处于第一视觉重心。
- **流式输出 Streaming text**：首字尽快呈现，收到分块后经缓冲区按帧合并匀速释放以抹平网络抖动；日常对话按词、长文按短语、代码与数字按字，中日韩按字且标点跟随前字，生成中不因整段重排引起滚动跳动（`principles.md` §8）。
- **结构化输出 Structured output**：天然带字段的结果（分镜表、参数对照、报价清单）直接渲染为结构化卡片并内嵌操作钮，去掉无意义寒暄开场。
- **引用标注 Citation pill**：正文句末用紧凑编号指向来源，回答底部集中展示带标题和来源名的参考卡片，不在正文中贴裸长链接。
- **生成版本切换 Response versions**：重新生成的多版结果收纳在同一张回答卡内，底部提供翻页切换，不在对话流中堆叠重复气泡。
- **划词操作条 Selection toolbar**：选中文本后在选区旁浮出精简的改写、缩短、翻译工具条，不在顶栏常驻一排低频 AI 按钮。
- **行内对比 Diff view**：AI 改写直接在原文上标注增删（删除划线配 `--danger` 阶、新增配 `--success` 阶），支持逐处或整段接受与拒绝。

## 4. 控件选型与表单模式

回答「这个场景该用哪个控件」及常用表单、导航与数据微件的做法，完整选型矩阵见 `component-recipes.md` §13。

- **开关与复选框 Switch vs. checkbox**：拨动后立即生效用 Switch；需点保存才提交或支持多选的表单项用 Checkbox（`component-recipes.md` §13）。
- **选择框与下拉菜单 Select vs. dropdown menu**：Select 保存并在框内显示当前选中值；Dropdown menu 放命令动作，点选后立即执行（`component-recipes.md` §5、§13）。
- **选项卡片 Selection card**：互斥选项附有说明、代价差异或「推荐」标识时，整张卡片作为点击区，选中态用描边加浅底标出，不只靠小圆点区分（`component-recipes.md` §13、`ux-flow.md` §3）。
- **可搜下拉框 Combobox**：下拉选项超过约 10 项（模型、成员、素材等）时在弹层顶部内置实时搜索框，高亮首个匹配项并补齐无结果态（`component-recipes.md` §9、§13）。
- **标签页与分段器 Tabs vs. segmented**：切换整块不同页面或对象用下划线 Tab；同一批内容切视图或时间范围用分段器，并紧贴它控制的区域（`component-recipes.md` §7、§13）。
- **拖放区 Dropzone**：替代裸文件输入控件，居中放上传图标、拖放提示、格式与大小上限；静止用低对比虚线，拖入时切 `--primary` 实线与浅底。
- **密钥脱敏框 Secret field**：API Key、凭证等敏感字符串用等宽字脱敏展示，把显隐切换和一键复制（带降级与 Toast 反馈）合在同一条控件里（`micro-interactions.md` §5）。
- **就地编辑 Inline edit**：可改标题静止时保持纯文本样式，点击或聚焦再显示输入边框，回车保存、Esc 还原，不常驻输入框配保存钮。
- **按内容配框宽 Proportional inputs**：数量、时长、端口号等短字段按预期长度配宽并同行排布，单位和协议头固定在前后缀槽内，不一律拉成通栏（`component-recipes.md` §9）。
- **步骤条 Step indicator**：多步流程清晰区分已完成、当前与未开始三态，配合明确的终点定义与中断续做机制（`ux-flow.md` §1、§6）。
- **命令面板 Command palette**：全局快捷键唤起、输入即筛的高频指令与跳转入口，右侧附快捷键徽标；作为高频入口不加冗长开合动画（`motion-and-polish.md` §1）。
- **浮动工具条 Floating toolbar**：选中单个对象时锚定在其上方、多选时浮在底部承接批量动作，不把上下文动作塞进顶栏；跟随对象移动时不加过渡（`component-recipes.md` §12）。
- **迷你趋势线 Sparkline**：小尺寸指标卡仅留一条单色曲线加终点圆点，省去坐标轴与网格，悬停查看具体数值；图表用色遵循 `principles.md` §4。
- **Toast 与通知 Toast vs. notification**：用户自身动作的短时结果用自动消失的 Toast；他人或系统触发、需要处理的事件用驻留通知与通知中心（`component-recipes.md` §11、§13）。
- **气泡确认 Popconfirm**：不可逆但只影响单个小对象的操作，在触发钮旁弹小气泡确认，不开整页弹窗（`component-recipes.md` §13）。
- **浮层与提示 Popover vs. tooltip**：Tooltip 只放一句不可点击的说明；凡需点击、输入或筛选的浮层一律做 Popover，图表与画布实时读数用跟随光标提示（`component-recipes.md` §6、§13）。
- **弹窗与抽屉 Modal vs. drawer**：需要打断当前流、等待确认或填短表单用 Modal；需边对照列表边查看编辑或表单较长用 Drawer，主任务表单用独立页面（`component-recipes.md` §3–§4、§13）。

## 5. 动效、手势与空间连续性

先过 `motion-and-polish.md` §1 的三问（频次、目的、代价），再决定是否加动效；所有曲线、时长与弹簧参数均以 `motion-and-polish.md` §2–§6 为唯一出处，这里只写概念与判据。

- **可中断动画 Interruptible motion**：任何动画都能被下一次用户输入打断并从当前屏幕值平滑重定向；可反复触发的交互优先用 CSS `transition` 或物理弹簧，不用每次从零重播的 `@keyframes`（`motion-and-polish.md` §5、`principles.md` §2）。
- **减少动态降级 Reduced-motion fallback**：在 `prefers-reduced-motion: reduce` 下移除位移、缩放与循环动画，保留短时淡入淡出；把隐藏初态写进 `no-preference` 媒体查询，防止降级时元素卡在不可见态（`motion-and-polish.md` §6）。
- **按压反馈 Press state**：在 `pointerdown` 当帧对容器本身做轻微缩放给即刻反馈，不等 `click`；文字与图标随容器同步缩放（`motion-and-polish.md` §3）。
- **原点缩放 Origin-aware motion**：Popover 与菜单把 `transform-origin` 对准触发钮对应一角从微缩态展开，不从中心弹出；贴边翻转后原点跟着换边（`motion-and-polish.md` §3）。
- **浮层贴边翻转 Viewport flip**：浮层靠近视口边缘时先向内翻转、再沿边平移，并扣除吸顶头与吸底栏高度，保证与视口边留足间距且不被裁切（`motion-and-polish.md` §4、`principles.md` §5）。
- **悬停显现 Hover reveal**：行内次要动作（复制、删除、更多）静止时隐藏，悬停整行或键盘 `:focus-within` 聚焦时淡入；触屏常显或改点击入口（`principles.md` §7、`micro-interactions.md` §1）。
- **安全三角 Safe triangle**：级联子菜单在指针上一位置与子菜单近边两角之间建立容差三角，斜向移入子菜单时忽略掠过的兄弟行不闪退；悬停浮层另配不可见桥接热区（`motion-and-polish.md` §4）。
- **高度展开 Grid-row disclosure**：手风琴与折叠区用 `grid-template-rows: 0fr → 1fr` 展开收起，不用 `max-height: 999px` 造成缓动失真（`motion-and-polish.md` §3）。
- **层叠堆叠 Card stack**：排队中的通知或任务卡片按前后层逐级缩放并错开露边，悬停时展开成列，不平铺占满屏幕（`motion-and-polish.md` §3、`component-recipes.md` §11）。
- **数字滚动 Number ticker**：金额或计数更新时仅让变化的数位竖向滚入滚出，未变数位静止；必须配合 `tabular-nums` 防左右晃动。
- **拖拽涟漪 Drag ripple**：拖拽排序时被拖项浮起并留细插入线，落点两侧邻居按距离依次外让、松手用轻弹簧归位，减少动态下只保留插入线（`motion-and-polish.md` §5）。
- **退场动效 Exit motion**：被删列表项先淡出收高，其余项随即平滑补位不瞬间跳位；退场期间禁用指针事件，时长比入场更快（`motion-and-polish.md` §2–§3）。
- **共享元素过渡 Shared element**：缩略图展开详情或选中胶囊滑动时保持界面连续性，元素从原位置变形到目标态并沿原轨迹缩回；仅目标态存在的内容等过渡过半再淡入（`motion-and-polish.md` §3）。
- **错峰出场 Stagger**：列表首次挂载逐项错开入场，步数与总时长受控且不阻塞点击；筛选、刷新与翻页不重放（`motion-and-polish.md` §5）。
- **方向过渡 Directional motion**：层级前进与返回、抽屉进出沿同一方向轴运动，交代空间来去，不做无方向原地淡入淡出（`motion-and-polish.md` §3）。
- **弹簧 Spring**：仅用于拖拽归位、甩动、跟手交互或利落的选中胶囊；菜单、弹窗与 Toast 不做回弹（`motion-and-polish.md` §5）。
- **缓动曲线 Easing**：入场快起慢停（`--ease-out` / `--ease-enter`）、退场加速离开（`--ease-exit`）、屏内两点移动用 `--ease-in-out`，不用 `ease-in` 做入场、不用 `linear` 做位移；具体曲线表见 `motion-and-polish.md` §2。

## 6. 信息层级与布局密度

对齐 `principles.md` §5 与 §10 的修图顺序：先定主次和结构，再调间距密度与滚动锚定。

- **一秒与眯眼检查 Squint & hierarchy test**：只看截图瞥一眼移开，第一眼落点应是唯一主任务对象；画面模糊后应只剩 2–3 个面积分明的区块，满屏等大块说明层级缺失（`principles.md` §10）。
- **窄屏重排 Responsive reflow**：任意宽度下 `scrollWidth <= innerWidth`；窄屏时宽表格转为两行列表、字段下移不删除，带动作的侧栏块上移成摘要行而不沉到页面底端（`principles.md` §5）。
- **吸顶层级 Sticky header**：吸顶栏与冻结首列使用不透明表面底，内容滚至下方后才显现底部发丝线与轻阴影；滚动容器同步设 `scroll-padding-top`（`principles.md` §5、`ux-flow.md` §4）。
- **便当盒布局 Bento grid**：按信息重要性分配格子跨度，主指标占大格、次指标占小格，避免所有卡片排成等大网格；列数按数据量选、不留孤儿格（`principles.md` §5）。
- **渐进式披露 Progressive disclosure**：默认只把最高频的 2–3 个控制项摆在面上，其余低频参数收进折叠区或二级入口，减少首屏决策数量（`ux-flow.md` §3）。
- **按钮主次 Button hierarchy**：同一区域最多一个实心主按钮，其余动作按重要性降级为描边或文字按钮；主按钮具体视觉风格由项目层定（`component-recipes.md` §2）。
- **视觉层级 Visual hierarchy**：组合字号、字重与文字颜色角色区分信息主次；同屏字号档数、标题与正文字号比及字重档位见 `principles.md` §3。
- **左边缘对齐线 Alignment rails**：一屏内文本块的左边缘起点不超过 3 条，同卡或同行内的右对齐数字落在同一条右内边距线上（`principles.md` §5、§10）。
- **布局密度三件套 Density triad**：行高、容器内边距与字号成套调整，不只单独缩字号；稀疏、常规、高密度三档尺寸及容器最小净距见 `principles.md` §5 与 `component-recipes.md` §1。
- **分割线与留白 Divider vs. space**：先用间距与表面色阶区分信息组，间距不足时才补一条 `--border-subtle` 发丝线；同组条目之间不画多余横线（`principles.md` §5）。
- **亲密性 Proximity**：靠得近的元素被读成一组：组间间距至少是组内间距的 2 倍，区块之间间距大于区块内部间距，兄弟间距一律用 `gap` 并遵循刻度表（`principles.md` §5）。

## 7. 表面、色彩角色与光学细节

通用层只使用角色变量（`project-contract.md` §4），不写具体灰阶或品牌色值；暗浅双主题同等达标，改完两套都实拍核对（`motion-and-polish.md` §9、`qa-rubric.md` §3）。

- **语义令牌与强调克制 Semantic token & accent restraint**：业务样式只引用 Token 角色变量（压在照片或视频上的固定黑白控件注 `/* theme: fixed */`）；单视图除状态色外只留一处 `--primary` 强调动作，导航与骨架保持中性（`project-contract.md` §4、`principles.md` §4）。
- **表面亮度阶 Surface elevation**：暗色主题下阴影几乎不可见，靠 `--background` → `--surface` → `--surface-raised` → `--surface-overlay` 的亮度递进与发丝边分层；浅色主题注意避免 `--surface-input` 与页面底同色隐形（`motion-and-polish.md` §9）。
- **光学对齐 Optical alignment**：以视觉居中与对齐为准：播放三角按比例右移、图标对齐字体中线、带图标按钮用非对称内边距、按钮内 SVG 去基线空隙（`motion-and-polish.md` §7）。
- **图标视觉重量 Icon optical weight**：图标线宽跟随旁边文字字重与图标自身尺寸调整，小尺寸略加粗防发灰；同区域统一库、风格与端点，默认走 `currentColor`（`icon-design.md` §1–§3）。
- **同心圆角 Concentric radius**：嵌套容器满足 `内圆角 = 外圆角 − 两者内边距`（下限 4px，胶囊与圆形不参与），大圆角可渐进增强连续圆角 `corner-shape: superellipse(1.25)`（`motion-and-polish.md` §7）。
- **遮罩层 Scrim**：模态弹窗背后统一用暗色 `--scrim` 锁定焦点（浅色主题也不反白）；抽屉视是否需要参照主视图决定是否铺遮罩（`component-recipes.md` §3–§4）。
- **多层阴影 Layered shadow**：浅色主题浮起层用多层低透明阴影加发丝环模拟自然景深，不用单层重黑大模糊阴影；阴影角色按高度分级（`project-contract.md` §4），暗色改靠表面亮度阶。
- **极细描边 Hairline border**：分隔与浮层轮廓用低对比 `--border-subtle` 发丝线（1px，高 DPR 下可 0.5px），静止卡片描边与阴影二选一；高对比偏好下补 `--border-strong`（`motion-and-polish.md` §6）。
- **卡片套娃 Nested cards**：避免卡片内再套带边框的卡片；内部改用间距与表面亮度阶分组，必要时最多一条发丝线（`principles.md` §5、`anti-slop-checklist.md` §1）。
- **状态点 Status dot**：列表行内状态优先用 6px 语义色圆点（`--success` / `--warning` / `--danger`）配中性文字，代替整片彩色胶囊；必须同时带文字或可读名，不单靠颜色表意（`principles.md` §4）。
- **同色明暗阶 Tint & shade**：状态标签与横幅用同色相浅底 + 同色相淡发丝边 + 同色相高对比文字（浅色深字、暗色亮字），不用高饱和实底配白字，彩色或图片底上不放中性灰字（`principles.md` §4、`icon-design.md` §3）。
- **对比度 Contrast**：正文对比度 ≥ 4.5:1，大字、图标、输入边界与焦点环 ≥ 3:1，暗浅两套在 `--background` 与 `--surface` 上各算一次；文字按 `--foreground` → `--foreground-secondary` → `--muted-foreground` 分阶，弱化色（含透明度叠合后的实际颜色）须满足底线，不可为了「淡」把时间戳或辅助文字压破阈值（`principles.md` §4、`motion-and-polish.md` §9）。

## 8. 排版、数字与截断

字号、行高、中英文混排、数字与时间格式、截断兜底与微文案规则见 `principles.md` §3、§9 与 `motion-and-polish.md` §8。

- **动作微文案 Action copy**：按钮写成「动词 + 对象」且从按钮、进行中到回执全程同名；报错讲清「发生了什么 + 怎么办」，禁止营销腔与生成腔（`principles.md` §9、`anti-slop-checklist.md` §2）。
- **快捷键徽标 Shortcut hint**：菜单或命令项的快捷键独立右对齐成弱化等宽键帽加发丝边，按平台显示 `⌘` 或 `Ctrl`，不拼在中文括号里（`principles.md` §3、§7）。
- **边缘渐隐 Edge fade**：可横滚的胶囊条或可纵滚长列表在可滚端用 `mask-image` 做边缘渐隐，避免文字被硬切并暗示还有内容（`motion-and-polish.md` §8、§10）。
- **中间截断 Middle truncation**：带版本号的文件名、长路径或任务 ID 省略重复前缀或中段、保留首尾可辨识信息；逐位核对的号码保留两端、整组省略，且复制与读屏始终保留全文（`motion-and-polish.md` §8）。
- **多行截断 Line clamp**：卡片与列表描述限定统一行数（常见 2 行）保齐高度；Flex 截断链路每级加 `min-width: 0`，真正发生截断时悬停与聚焦给全文（`motion-and-polish.md` §8）。
- **相对时间 Relative time**：近 7 天动态用相对时间并悬停给精确值，需要横向比较的列表列用固定格式右对齐，统一经 `Intl.DateTimeFormat` 格式化（`principles.md` §3）。
- **基线对齐 Baseline alignment**：大数字配小单位或趋势值时用 `align-items: baseline` 对齐字脚，避免用 `center` 让单位悬空。
- **等宽数字 Tabular numbers**：价格、余额、计时、计数与表格数字开启 `font-variant-numeric: tabular-nums` 并右对齐，列间小数点齐平且实时变动时不横晃；金额与精度按业务口径统一格式化（`principles.md` §3）。
- **排版节奏与行宽 Type rhythm & measure**：正文控制行宽与行高，深底浅字行高略大于浅底深字；标题开启 `text-wrap: balance` 防末行孤字，段落用 `text-wrap: pretty`，标题上距大于下距以贴合所属内容（`principles.md` §3）。
- **字距 Tracking**：大号展示字适度收紧防松散，极小号英文全大写短标签适度放开；正文与中文正文不调字距，数值范围见 `motion-and-polish.md` §7 与 `principles.md` §3。
