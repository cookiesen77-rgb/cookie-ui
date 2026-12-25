# SpinKit

## 声明 / Notice

- 原作者与链接 / Author & link：[tobiasahlin/SpinKit](https://github.com/tobiasahlin/SpinKit)（[tobiasahlin.com/spinkit](https://tobiasahlin.com/spinkit/)），作者 Tobias Ahlin。
- 对方许可 / Upstream license：MIT。<br>The upstream repository is MIT. No files are copied here.<br>本仓库没有复制其文件，只复刻技法、代码自写并署名。
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的名称只用于溯源，方便核对出处。<br>Names are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-26，在浏览器里打开原站，逐个读取 12 个指示器的计算样式与关键帧（原站尺寸 60px、白色图形放在橙色底上，一次展示一个）。

## 取用

| 内容 | 落点 |
|---|---|
| 12 个指示器的时长（1–2.5s）、负延迟错位步长（.1s / .16s / .3s / .9s / 1s）、`ease-in-out` 与 `linear` 的分工、各图形相对 60px 盒子的比例 | `demos/spinkit-loaders/` |

## 没采用

- 原站的轮播式展示、橙色品牌底色与页面文案：demo 改成网格同屏对比，颜色走 `currentColor`。
- 折叠方块原站不缩放、旋转 45° 后对角线超出盒子：demo 缩到 `.707` 让它落在格内，`prompt.md` 已写明。
- 规则层：加载指示器的分档与防闪烁判据已在 `vocabulary.md`「指示器分档与防闪烁」，不重复落条。
