# Prompt · 光泽滑块呼叫按钮

> 技法来源：Cue Kit「Glossy Slider Call Button」（MIT）。借鉴的是「胶囊内滑块铺满 + 图标对穿替换 + 标签让位」这一悬停编排。

做一个单文件 HTML（不加载外部图片；唯一外部依赖是 Google Fonts 的 `Inter:wght@400;500`，`display=swap`，配 preconnect（原作所在站点只加载了 Inter 400/500 两档：声明 300 的文字实际回落到 400 字形，声明 600 的由浏览器从 500 合成加粗；照此只加载这两档才能逐像素一致）），页面正中一个深色胶囊按钮，悬停时左侧的荧光绿滑块向右铺满整颗按钮。

## 字体基线

- body `font: 16px/1.5 Inter, system-ui, sans-serif`，正文色 `#111827`；组件内未写行高的文字都继承 1.5。

## 结构与尺寸

- 页面：背景跟随系统主题（浅 `#fff` / 深 `#111`），按钮在视口正中，页面上没有其他元素。
- 按钮：原生 `<button>`，宽 410px、高 112px（`≤480px` 窄屏缩为 `width: min(332px, calc(100vw - 32px)); height: 90px;`）、圆角 999px、`overflow: hidden`；底色 `#101010`，4px 实线边框 `#333`；阴影三层：`inset 0 5px 10px rgb(0 0 0/.8)`、`inset 0 1px 1px rgb(255 255 255/.15)`、`0 18px 36px rgb(0 0 0/.26)`。按钮是固定深色实体，深浅主题下都不翻转。
- 滑块：绝对定位，`left/top/bottom: 8px`，静止宽 138px，圆角 999px，`linear-gradient(180deg, #a4ff3b, #72d80b)`；高光阴影 `inset 0 4px 6px rgb(255 255 255/.6)`、`inset 0 -4px 6px rgb(0 0 0/.25)`、`0 5px 14px rgb(0 0 0/.3)`；内容水平垂直居中，在标签之上（z-index 2）。
- 滑块里叠放两个图标（同一个网格格子），颜色 `#111`：
  - 点阵右箭头 46×46：viewBox 24，8 个半径 1.5 的圆点——横杆 (6,12)(10,12)(14,12)(18,12)，上翼 (14,8)(10,4)，下翼 (14,16)(10,20)。
  - 电话振铃 38×38：线框电话听筒 + 右上两道同心弧（描边 2.2、圆头圆角）。静止时 `opacity: 0; transform: translateX(-56px) scale(.7)`。
- 标签「Book a call」：绝对定位 `left: 174px`，白色 29px / 500 字重，字距 -0.4px，在滑块之下（z-index 1）。

## 悬停编排（`:hover`、`:focus-visible` 和 `.is-on` 三者同效）

曲线统一 `cubic-bezier(.22, 1, .36, 1)`（下称 expo-out）：

| 元素 | 终态 | 过渡 |
|---|---|---|
| 滑块 | 宽 `calc(100% - 12px)` | width 650ms expo-out |
| 箭头 | `opacity: 0; translateX(40px)` | opacity 400ms ease，transform 550ms expo-out |
| 电话 | `opacity: 1; transform: none` | opacity 450ms ease **延迟 100ms**，transform 600ms expo-out |
| 标签 | `opacity: 0; translateX(-15px)` | opacity 350ms ease，transform 500ms expo-out |

移出时同一组过渡反向播放，形成「箭头冲出右侧、电话从左侧追进来」的对穿感。按下（`:active`）滑块 `filter: brightness(.94)`。

## 状态与边界

- 焦点：`:focus-visible` 时外描边 2px（颜色取页面前景色）、偏移 4px，并直接进入悬停终态。
- `aria-label="Book a call"`，两个图标 `aria-hidden`。
- `prefers-reduced-motion: reduce`：按钮内所有过渡改为 `none`，直接切换。
- URL 带 `?state=hover` 时给按钮加 `.is-on`，静态停在悬停终态（截图用）。
