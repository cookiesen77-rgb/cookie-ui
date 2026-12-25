# react-rewards

## 声明 / Notice

- 原作者与链接 / Author & link：[thedevelobear/react-rewards](https://github.com/thedevelobear/react-rewards)（文档与在线演示 [thedevelobear.github.io/react-rewards](https://thedevelobear.github.io/react-rewards/)），作者 Develobear。
- 对方许可 / Upstream license：MIT（`LICENSE`，Copyright (c) 2018-2025 Develobear）。<br>The upstream repository is MIT. No files are copied here.<br>本仓库没有复制其文件，仅用自己的话提炼参数与模型并署名。
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的名称只用于溯源，方便核对出处。<br>Names are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-26：在线演示的 Confetti / Emoji / Balloons 三页（ego 浏览器读计算样式与几何，点按后逐时刻截图），仓库 `src/effects/{confetti,emoji,balloon}` 的默认参数与注释、`src/core/math` 的阻力积分式、演示站 `tokens.css` 与预览组件样式。

## 取用

| 内容 | 落点 |
|---|---|
| 三种粒子默认参数：彩纸 100 片、宽 10px（高 0.625 倍）、锥角 60°、初速 1500px/s；表情 20 个、25px、45°、1500px/s；气球 16 只、宽 30px（连绳约 3.1 倍高）、90°、300px/s、重力 −300（浮力）；阻力 3 /s（气球 2）、重力 900px/s²、寿命 3000ms（气球 5000ms） | `demos/rewards-burst-button` |
| 初速 ×U(0.5, 1.5)、寿命 ×U(0.85, 1)、最后 20% 寿命淡出；带线性阻力的速度解析积分，末速度 = 重力 / 阻力，与帧率无关 | `demos/rewards-burst-button` |
| 彩纸过顶点后逐渐从自转切换成左右摆（落叶型 / 翻跟头型两种之间连续取值）、按余弦压扁表示翻面、每片重力 ×U(0.8, 1.2) 让下落时散开；表情 150ms 弹出；气球随摆动倾斜让绳子拖在后面 | `demos/rewards-burst-button` |
| 触发钮：高 52px、内边距 0 26px、全圆角、同色光晕阴影 `0 12px 40px -12px`、按下 `scale(.97)` 120ms；点阵舞台 20px 网格、圆角 20px | `demos/rewards-burst-button` |
| 粒子画布全屏固定、不接收指针，发射点取触发元素包围盒中心；减少动态时跳过发射 | `demos/rewards-burst-button` |

## 没采用

- Fireworks、Pop 两种效果和 WebGL 渲染器：本批只做三种基础粒子，Canvas 2D 足够。
- 原作的气球 SVG 和图标：自己画，不搬运图形。
- 原作在减少动态下完全不给反馈；demo 改为给一行文字提示，读屏可听到。
