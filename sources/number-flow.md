# NumberFlow

## 声明 / Notice

- 原作者与链接 / Author & link：[barvian/number-flow](https://github.com/barvian/number-flow)（[number-flow.barvian.me](https://number-flow.barvian.me)），作者 Maxwell Barvian。
- 对方许可 / Upstream license：MIT（`LICENSE.md`）。<br>The upstream repository is MIT (`LICENSE.md`). No files are copied here.<br>本仓库没有复制其文件，仅用自己的话提炼判据与数值并署名。
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的名称只用于溯源，方便核对出处。<br>Names are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-25：仓库根 `README.md`、`LICENSE.md`、`packages/number-flow/README.md`（该包 README 指向文档站，未逐页深读）。

## 取用

| 内容 | 落点 |
|---|---|
| 数字更新时只让变化的数位竖向滚入滚出、未变数位静止；容器按最宽值预留、滚动时不换行不挤动；减少动态下直接换值只保留信息到达；读屏只读完整新数字、逐位数位隐藏 | `principles.md` §3「数字原地滚动」 |

## 没采用

- 组件 API、各框架封装、格式化选项：是库的实现细节；组件选型不做公开推荐。
- demo 候选：技法复刻需单独 one-shot 验证，当天未做，只保留 `inbox.md` 的 demo 候选行。
