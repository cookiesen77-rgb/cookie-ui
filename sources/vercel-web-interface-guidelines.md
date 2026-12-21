# Vercel Web Interface Guidelines

## 声明 / Notice

- 原作者与链接 / Author & link：Vercel Labs，[Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)（同内容的 agent skill：vercel-labs/agent-skills 的 `web-design-guidelines`）；同仓库的 [`react-view-transitions`](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-view-transitions)
- 对方许可 / Upstream license：MIT（Copyright (c) 2025 Vercel Labs）。许可允许改写；本仓库没有复制其文件，仍在此署名。<br>MIT (Copyright (c) 2025 Vercel Labs). The license permits adaptation; no files are copied here, and attribution is given anyway.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-18，README 全文；2026-12-21，`react-view-transitions` 的 `SKILL.md`、`references/patterns.md`、`references/troubleshooting.md`、`references/css-recipes.md`（MIT）。

## 取用

| 内容 | 落点 |
|---|---|
| 加载指示延迟 150–300ms、至少显示 300–500ms | `principles.md` §1 |
| 状态进 URL、前进后退恢复滚动、桌面才自动聚焦 | `principles.md` §1 |
| 拖拽时禁用选择并 `inert` | `principles.md` §1、`motion-and-polish.md` §5 |
| 表单：Enter / ⌘Enter 提交、不预先禁用提交、不拦输入和粘贴、去首尾空白、`autocomplete` / `inputmode` / `spellcheck`、验证码 `one-time-code` | `principles.md` §6 |
| 链接就是链接、按 `Accept-Language` 定语言、平台快捷键符号、焦点不被吸顶遮挡 | `principles.md` §7 |
| 写请求 <500ms、Web Worker、只预加载首屏图片 | `principles.md` §8 |
| 动画实现优先级 CSS > WAAPI > JS；SVG 变换包 `<g>` + `transform-box: fill-box` | `motion-and-polish.md` §1、`icon-design.md` §2 |
| `color-scheme`、`theme-color`、彩底上同色系边框和文字、渐隐色带 | `motion-and-polish.md` §9 |
| 桌面端 `overscroll-behavior: none`、macOS 常显滚动条下测试、超宽屏缩放 50% 模拟 | `motion-and-polish.md` §10 |
| 图标线宽配合文字字重（lockup 对比平衡） | `icon-design.md` §2 |
| 弯引号、不换行空格（含 `⌘ K`）、货币小数位不混用 | `principles.md` §3 |

## 取用：react-view-transitions

只取与框架无关的判据，React / Next.js 的组件写法与 API 不收。

| 内容 | 落点 |
|---|---|
| 过渡要说得出交代的空间关系；后台刷新不播 | `motion-and-polish.md` §5 |
| 方向滑动只给层级跳转与有序序列，同级切换只淡入；方向滑动 150–250ms；浏览器后退与界面返回同一动画 | `motion-and-polish.md` §5 |
| 共享元素名同一时刻唯一；有共享元素变形时旧页不整页淡出；过渡快照滚不动、点不中，浮层隔离，骨架与真实页同位控件同名 | `motion-and-polish.md` §5 |

## 没采用

- 「标题和按钮用 Title Case」等 Vercel 品牌专属文案偏好（原文也标明不通用）；通用层用 sentence case。
- 「对比度优先用 APCA」：通用层仍以 WCAG 2 阈值为底线，APCA 可作参考。
- `react-view-transitions` 主张把共享元素、加载揭示、列表重排、增删都交给 View Transitions：通用层仍按 `motion-and-polish.md` §5 只用于路由切换，组件内的增删与重排走 §3 的进退场矩阵（快照期间不可交互，与「可打断」底线冲突）。
