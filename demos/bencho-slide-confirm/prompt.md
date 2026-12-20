# Prompt · 滑动确认（Slide to confirm）

> 技法参考 Bencho Block「Slide to confirm」（https://bencho.dev/blocks/slide-confirm）：只借鉴「墨迹尾巴 + 未到底滑回压扁 + 到底向左铺满确认」的结构与实测数值；文案、图标自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一条「滑动确认」轨道。Google Fonts 加载 `Inter:wght@500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 轨道：`280×56`、`border-radius: 28px`，浅色白 / 深色 `#0e0f11`，禁止选中文字。
- 墨迹 `.wash`：绝对定位 `(4, 4)`，高 48、圆角 24、与把手同色，宽 = `48 + x`（x 是把手位移），层级在文字之上、把手之下。
- 提示文字：铺满居中，`500 14px/21px`、`letter-spacing: -0.14px`、次要灰（浅色 `#868788` / 深色 `#8b8c8d`），文案如「Slide to approve」；`opacity = max(0, 1 − x/123)`，拖到约 55% 时淡尽。
- 把手 `<button>`：绝对定位 `(4, 4)`，`48×48`、圆角 24，浅色 `#17181a` 底白字 / 深色白底墨字；`transform-origin: 0 24px`；20px 右箭头（2px 圆头）居中；悬停 `scale: 1.03`，拖动时 1；`cursor: grab / grabbing`，`touch-action: none`。把手里另有一层「✓ Approved」（16px 对勾 + `500 14px`，`gap: 8px`），默认 `opacity: 0; scale(0.7)`。
- `aria-live` 区域在确认后播报「已确认」。

## 拖动
- `pointerdown` 捕获指针，`x = clamp(起点 + 横向位移, 0, 224)` 直接跟手（224 = 280 − 8 − 48）。
- 松手且 `x ≥ 223`：确认。
- 松手但没到底：约 1px/ms 滑回 0（时长 `max(40, x)` ms，`cubic-bezier(0.3, 0, 0.85, 0.9)`，几乎匀速、末段不减速）；撞到起点后以左缘为原点压扁：35ms 内到 `scale(0.92, 1.087)`，再 115ms 回正；160ms 后再向右小弹 0.8px、140ms 回来。

## 确认
- 把手位移 x 与宽度 w 用同一个弹簧 `a = 620·(目标 − 值) − 49·v`（接近临界阻尼，约 60ms 走一半、400ms 到位）：x → 0、w → 272，起步时 `w = 272 − x`，所以右缘不动、把手向左铺满整条轨道；墨迹宽度随 x 同步收回。
- 箭头 150ms 缓出淡掉；「Approved」150ms 缓出 `opacity 0 → 1`、`scale 0.7 → 1`。
- 轨道 100ms 后 240ms 缩到 0.974，再 180ms 回到 1（一下轻沉）。
- 1.6s 后复位：同一弹簧把宽度收回 48，「Approved」100ms 淡出缩回 0.7，箭头延迟 100ms 用 200ms 淡回。
- 键盘：把手聚焦时回车 / 空格，先 260ms 把把手滑到底，再走同一套确认；`:focus-visible` 2px 主色 outline。

## 降级
- `prefers-reduced-motion: reduce`：不做滑回、压扁、弹簧和淡入淡出，状态直接切换；拖动照常跟手。

## 截图参数
- `?drag=x`：用拖动同一个函数把把手放到 x（缺省 110），墨迹跟在后面、文字淡到一半。
- `?confirm=ms`：把手放到最右并松手，按 1/120s 推进 `ms` 毫秒（缺省 70）。
