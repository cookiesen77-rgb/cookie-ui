# Prompt

> 技法参考 Cue 组件 AI Model Picker Menu（https://www.cuedesign.space/?c=cue303），代码自写、素材自绘、文案原创。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。

做一个单文件 HTML（除 Google Fonts 外零外部依赖），实现一个带搜索、开关项与二级级联子菜单的 AI 模型选择器（Model Picker Menu），默认展开主菜单与右侧「More models」子菜单（支持 `?closed` 参数进入收起态）：

## 字体、视觉与尺寸
- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Inter:ital,wght@0,400;0,500;1,600`；全局 `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`。
- 页面外底浅色 `#f3f3f2`（深色模式 `#121214`），居中一块中灰画布 `#848484`（深色 `#1c1c1f`，内边距 `36px 16px 40px`，桌面 `height: 546px`），内嵌宽 `560px`（`max-width: 100%`）的容器。
- 顶部左对齐触发胶囊按钮：高 `34px`、圆角 `11px`、内边距 `0 11px 0 9px`、间距 `8px`、底色 `#303030`、文字 `#f5f5f5`（`500 13.5px/normal`）、内描边 `inset 0 0 0 1px rgba(255,255,255,0.06)`，右侧 `14×14` 箭头随展开状态 `250ms cubic-bezier(.23,1,.32,1)` 旋转 `180deg`。
- 主菜单面板位于触发钮下方 `10px`：宽 `290px`、圆角 `19px`、内边距 `5px 5px 8px`、底色 `#303030`、发丝内环 `inset 0 0 0 1px rgba(255,255,255,0.06)`。
  - 顶部搜索框：`placeholder="Search models..."`，高 `38.5px`、`padding: 5px 0 15px`、底部 `1px solid #3d3d3d` 分隔线、字号 `14.5px`、无背景。
  - `Optional` 分组标题（`12.5px`，`#a3a3a3`，内边距 `18px 12px 7px`），下接 2 个开关行：`Auto`、`Multiple Models`。
  - `Models` 分组标题（内边距 `18px 12px 7px`），下接：
    1. `More models` 级联触发行（右侧 `>` 箭头，展开时高亮底 `#414141`）。
    2. 4 个主模型行：`Lumen Sonnet 4.5`、`Aura 3 Pro`（斜体蓝色 `BETA` 徽标 `600 italic 9px/9px letter-spacing: 0.06em #3aa6fe margin-left: 2px`，默认选中：行底 `#323941` + 右侧蓝色对勾）、`Pulse 5.1`、`Pulse 5.2`（`BETA`）。每个模型配 `16×16` 自绘几何 SVG 图标（放射星、四面菱形棱镜、环形结、空心圆，不用第三方品牌标）。
  - 底部一条 `1px solid #3d3d3d` 发丝线（`margin: 11px 12px 6px 12px`），下接 `Temporary chat` 开关行（左侧虚线圆时钟 SVG 图标，默认开启蓝色 `#3aa6fe`）。
  - 所有选项行高 `34px`、内边距 `0 12px`、圆角 `11px`、元素间距 `10px`、`14.5px`。开关轨道 `34×21px`、圆角 `11px`、关态 `#1e1e1e`、开态 `#3aa6fe`、白色圆形滑块 `17×17px` 平移 `13px`（`250ms cubic-bezier(.23,1,.32,1)`）。
- 右侧级联子菜单面板：与主菜单间隔 `8px`、顶偏移 `205px` 对齐 `More models` 下沿，宽 `262px`、圆角 `19px`、内边距 `11px 5px 8px`、同 `#303030` 表面。内含 6 个模型：`Lumen Opus 4.1`、`Aura 2.5 Flash`、`Pulse 5 Instant`、`Pulse 5 Thinking`、`Pulse 4o`、`Orbit 4.1`（禁用态 `#6f6f6f` + `SOON` 徽标），底部发丝线后接 `Request a model >` 按钮（点击弹出底部深色胶囊提示）。

## 交互与边界
- 点击触发钮切换主菜单显隐（入场 `180ms cubic-bezier(.23,1,.32,1)` `scale(.96) translateY(-4px) → none`，退场 `120ms cubic-bezier(.4,0,1,1)`）；点外部或按 `Esc` 收起并把焦点还给触发钮（输入法 `isComposing` 时忽略）。
- 悬停 `More models` 展开子菜单，移出保留 `220ms` 宽限计时防斜向移动误关；也支持点击切换，键盘支持 `ArrowUp` / `ArrowDown` 在列表间循环、`ArrowRight` 进入子菜单、`ArrowLeft` / `Esc` 退回主菜单。
- 搜索框实时过滤主列表与子菜单全部可用模型，搜索时隐藏 `Optional` 与子菜单并扁平展示匹配结果（无匹配显示 `No matching models`），保留底部 `Temporary chat`。
- 开启 `Multiple Models` 切换为多选模式（触发钮右侧显示蓝色 `+N` 等宽数字计数徽标）；开启 `Auto` 触发钮显示 `Auto` 并淡化模型列表，点击任一模型自动关闭 `Auto`。
- 响应式：`≤ 620px`（如 `390px` 手机）时主菜单与子菜单转为 `100%` 宽纵向堆叠（间距 `12px`），无横向滚动；视口高度 `≤ 450px` 且宽 `≥ 600px`（如 `640×400` 预览图）时整体按 `scale(0.67)` 顶居中缩放以完整展示主菜单与子菜单。
- 所有可聚焦控件带 `2px solid #3aa6fe` `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 下取消位移动画与缩放，仅保留透明度切换。
