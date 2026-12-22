# impeccable

## 声明 / Notice

- 原作者与链接 / Author & link：pbakaus，[impeccable](https://github.com/pbakaus/impeccable)（文档 https://impeccable.style/docs）
- 对方许可 / Upstream license：Apache-2.0。许可允许改写；本仓库没有复制其文件，仍在此署名。<br>Apache-2.0. The license permits adaptation; no files are copied here, and attribution is given anyway.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-18：README、`crates/live/assets/antipatterns.json`（63 条检测规则）、`skill/reference/craft-floor.md`、`critique-rubric.md`、`polish.md`、`layout.md`、`animate.md`。2026-12-22：`skill/reference/` 其余文件逐份过目（排版、配色、降噪、放大、惊喜、精简、加固、文案、性能、适配、运营模式、引导、工作流与平台文件），判据取用如下。

## 取用

| 内容 | 落点 |
|---|---|
| 检测规则里的模板痕迹：单侧色条、圆角卡粗强调边、渐变文字、紫蓝渐变 / 暖米色底、彩色光晕与径向光斑、图标方块压标题、eyebrow 小标签、区块编号、首屏指标模板、硬偏移阴影、条纹 / 网格背景、发丝边 + 宽阴影成排、拼形状插画、多边形 clip-path、脉冲点、假打字光标、跑马灯、弹跳缓动、营销词、反转短句、破折号密集、「theater」 | `anti-slop-checklist.md` §2 |
| 质量规则：字号层级比 < 1.25 算平、标题上方间距大于下方、多行行高 ≥ 1.3、正文离视口 ≥ 16px（≤ 480px 时 12px）、悬停不挪位、正文 ≥ 14px、界面文字 ≥ 11px、字距下限 -0.04em、宽字距只给短大写标签 | `principles.md` §3、§5，`motion-and-polish.md` §7 |
| craft floor：浏览器表面（选区、光标、滚动条、焦点环、下划线偏移）都用 Token；真插图或不放；Unicode / emoji 不当图标 | `motion-and-polish.md` §9、`anti-slop-checklist.md` §3、`icon-design.md` §1 |
| P0–P3 问题分级、critique / audit 分开 | 与 `principles.md` §10 已有条目一致，未新增 |
| 拖到一半被取消或失焦（`pointercancel`、`lostpointercapture`、窗口失焦）：清拖动态、释放捕获、按进度落定，之后立即可再用（`harden.md`） | `motion-and-polish.md` §5 |
| 译文比原文长、按钮不写死宽度，预留 30–40% 空间（`harden.md` 的 i18n 部分） | `principles.md` §5 |
| 文案整句可译、不拼接片段；复数走 i18n 规则（`clarify.md`） | `principles.md` §9 |
| 减少动态要保住状态变化与层级，不留全局 0.01ms 一刀切（`audit.md`） | 与 `motion-and-polish.md` §6 一致，未新增 |

## 没采用
- 命令工作流类文件（`live`、`generate`、`shape`、`new-work`、`document`、`init`、`critique`、`audit`、`doctor`、`hooks`、`extract`、`visualize`、`component-review`、`onboard`、`region-map`、`routing`）：是该工具的交互流程，不是界面判据。
- 原生平台（`ios.md`、`android.md`、`adapt.native.md`）：通用层面向 Web，不收。
- RTL 逻辑属性、阿拉伯字母变体、土耳其语大小写、多历法：面向目标语言不含的语种，业务需要时再加。
- `colorize.md` 的 OKLCH 色阶（明度变化、近白近黑降彩度）：`principles.md` §4 已有 OKLCH 色相与降彩度判据，不重复。

- 把 Inter、Geist 等列为「过度使用字体」直接报错：字体属于项目层决定，通用层只要求「默认字体不是选择」。
- `kicker-above-heading` 一律禁止：通用层写成模板痕迹，需求明确要求时照做。
