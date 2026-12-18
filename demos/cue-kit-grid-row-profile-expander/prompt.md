# Prompt · 向上展开的个人菜单

> 技法来源：Cue Kit「Grid-Row Profile Expander」（MIT）。借鉴的是「`grid-template-rows: 0fr → 1fr` 给不定高度内容做高度过渡」，面板放在触发器上方，所以卡片视觉上向上长出菜单。

做一个单文件 HTML（不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`，`display=swap`，配 preconnect（原作所在站点只加载了 Inter 400/500 两档：声明 300 的文字实际回落到 400 字形，声明 600 的由浏览器从 500 合成加粗；照此只加载这两档才能逐像素一致）），页面正中一张 320px 宽的个人卡：底部是头像 + 姓名，点它从上方展开导航菜单和主题三段切换。

## 字体与基线

- `<link>` 加载 `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap`（配 preconnect）；body `font: 16px/1.5 Inter, system-ui, sans-serif`，正文色 `#111827`（深色 `#f2f2f2`）。卡片自身 `color: #333`。下文字号未写行高的都继承 1.5。

## 配色（由菜单里的主题切换写到 `html[data-theme]`，默认浅色）

| 角色 | 浅色 | 深色 |
|---|---|---|
| 页面底 | #fff | #000 |
| 卡片底 / 边框 | #f6f5f0 / rgb(0 0 0/.05) | #1a1a1a / rgb(255 255 255/.1) |
| 菜单白盒 | #fff | #262626 |
| 菜单项字 / 悬停底 / 悬停字 | #374151 / #f3f4f6 / #111827 | #d1d5db / #333 / #fff |
| 图标 / 悬停图标 | #9ca3af / #4b5563 | #9ca3af / #e5e7eb |
| 分隔线 | #f3f4f6 | #333 |
| 危险项字 / 悬停字 / 悬停底 | #dc2626 / #b91c1c / #fef2f2 | #ef4444 / #f87171 / rgb(239 68 68/.1) |
| 分段器底 / 选中底 / 未选字 / 选中字 | rgb(0 0 0/.04) / #fff / #9ca3af / #111827 | rgb(255 255 255/.05) / #333 / #9ca3af / #fff |
| 姓名 / 邮箱 | #111827 / #9ca3af | #fff / #9ca3af |
| 徽标字 / 边 / 底 | #6b7280 / #e5e7eb / rgb(255 255 255/.5) | #d1d5db / #404040 / rgb(255 255 255/.1) |

页面底色 300ms 过渡；卡片底色与边框 400ms `cubic-bezier(.16, 1, .3, 1)`（下称 expo）。

## 结构（自上而下，都在一张卡里；全页基础行高 1.5，文字不单独写行高）

- 卡片：宽 320px（窄屏 `calc(100vw - 32px)`）、圆角 16px、1px 边框、`overflow: hidden`、纵向 flex。
- **展开区**（在触发器上方）：外层 `display: grid; grid-template-rows: 0fr`，`transition: grid-template-rows 400ms expo`；展开时 `1fr`。内层 `overflow: hidden; min-height: 0`，收起时 `opacity: 0; transform: translateY(10px); visibility: hidden`，展开时归位（opacity 300ms ease、transform 400ms expo；visibility 收起时延迟 400ms 再隐藏，保证收起动画播完且隐藏内容不能被 Tab 到）。
  - 白盒：外边距 4px、内边距 8px、圆角 12px，纵向间距 8px，内含两组（每组一个 `<div>`：第一组是菜单列表 + 紧跟其后的 1px 分隔线（左右缩进 4px），第二组只有菜单列表；所以 8px 间距只出现在两组之间一次）；每组列表内项间距 4px。
  - 菜单项是整行 `<button>`：内边距 8px 12px、圆角 8px、14px / 500、图标与文字间距 12px；图标 18px 线框（描边 1.5、圆头圆角）；悬停或键盘聚焦换底色和字色（200ms）。
  - 第一组：Home、Pages、Activity stream、Site settings；第二组：My preferences & profile、Documentations、Sign out（危险色）。图标分别是房子、文档、上升折线、六边形 + 圆、人像、翻开的书、门 + 向右箭头。
  - 主题分段器：外边距 0 4px 4px、内边距 4px、圆角 12px；三个等宽按钮（高 32px、内边距 0、圆角 8px、16px 线框图标：太阳 / 月亮 / 显示器，`aria-label` Light theme / Dark theme / System theme、`aria-pressed`）；选中项白底 + `0 2px 6px rgb(0 0 0/.05)`。
- **触发器**：整行 `<button aria-expanded>`，内边距 12px 16px 16px，间距 12px；悬停底 `rgb(0 0 0/.02)`（深色 `rgb(255 255 255/.05)`）。
  - 头像 40px 圆，2px 白边，`0 2px 8px rgb(0 0 0/.08)`，用橙棕渐变（`#f0b27a → #b9714a`，135°）代替照片，不放文字。
  - 右侧纵向间距 2px：第一行姓名「Jordan Avery」15px / 600 + 8px 后一个「Admin」徽标（11px / 500、内边距 2px 6px、圆角 12px、1px 边框）；第二行邮箱「jordan@example.com」13px，单行省略。

## 交互

- 点触发器切换展开；点卡片外部（`pointerdown`）收起；Esc 收起并把焦点还给触发器（输入法组字时不响应）。
- 主题：选浅 / 深直接写 `html[data-theme]`；选「跟随系统」时按 `prefers-color-scheme` 写入，并监听其变化。默认选中「浅色」（与原作一致）。
- 焦点环：2px 前景色描边，向内偏移 2px。

## 边界

- `prefers-reduced-motion: reduce`：去掉所有过渡和位移，直接切换。
- URL 参数：`?open` 打开即展开；`?theme=dark|light` 预选主题（截图用）。
