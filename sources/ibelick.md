# ibelick ui-skills

## 声明 / Notice

- 原作者与链接 / Author & link：ibelick，[ui-skills](https://github.com/ibelick/ui-skills)（技能目录站）与其收录的 [ibelick/skills](https://github.com/ibelick/skills)（`baseline-ui`、`fixing-accessibility`、`fixing-motion-performance`、`improve-ui`）
- 对方许可 / Upstream license：两个仓库均为 MIT。许可允许改写；本仓库没有复制其文件，仍在此署名。<br>Both repositories are MIT. The license permits adaptation; no files are copied here, and attribution is given anyway.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-21，四份 `SKILL.md` 全文。原来的 skill 仓库已改成技能目录站，四份 skill 正文实际放在 `ibelick/skills`。

## 取用

| 内容 | 落点 |
|---|---|
| 同一交互面不混用两套原语库，键盘与焦点行为不手写重造（`baseline-ui`） | `principles.md` §7 |
| 禁用态不只靠颜色（`fixing-accessibility`） | `component-recipes.md` §0 |
| 评审问题过三证（规则、链路、唯一改法），源码证不了层级与密度，报告前逐条试着推翻、同根因合并（`improve-ui`） | `principles.md` §10 |

## 已覆盖、未新增

- `fixing-accessibility` 的可访问名、键盘、焦点、表单关联、播报、媒体各项，`fixing-motion-performance` 的读写分离、FLIP、不用 scroll 事件驱动、CSS 变量作用域、`will-change`、blur ≤ 8px、离屏暂停、页面过渡只给导航级：与 `principles.md` §7–§8、`motion-and-polish.md` §1、§5、§6 一致。
- `baseline-ui` 的 `dvh`、`safe-area-inset`、不拦粘贴、`text-wrap`、`tabular-nums`、z-index 刻度、空态一个主动作：已在 `principles.md` §3、§5、§6 与 `component-recipes.md` §11。

## 没采用

- `baseline-ui` 的技术栈绑定（Tailwind 默认值、`motion/react`、`tw-animate-css`、`cn`、优先 Base UI）：属于选型，通用层不指定库。
- 「未被要求就不加动画」「不改字距」「不用渐变」：一刀切，通用层改用 `motion-and-polish.md` §1 三问和 `anti-slop-checklist.md` 的判据。
- 「交互反馈不超过 200ms」：与 `motion-and-polish.md` §2、§3 的分档时长冲突，以本仓库为准。
- `improve-ui` 的只读边界、`design-plans/` 目录和计划模板：属于它自己的工作流。
