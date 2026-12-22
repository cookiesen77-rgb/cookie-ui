# Prompt · 粘连验证码（Gooey one-time code）

> 技法参考 Bencho Block「One-time code」（https://bencho.dev/blocks/one-time-code）：只借鉴「弹簧光标 + 数字浮入 + 胶质滤镜里格子收拢成药丸」的结构与实测数值，代码自写，MIT。原件在预览里放大了 1.3 倍，本 demo 按组件本身的 CSS 尺寸做。

做一个单文件 HTML，页面正中一个 4 位验证码输入。Google Fonts 加载 `Inter:wght@400;500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。容器 `165×44`、`position: relative`。
- 胶质层：绝对铺满，`filter: url(#goo-filter)`；滤镜 = `feGaussianBlur stdDeviation 3` → `feColorMatrix` alpha 行 `0 0 0 24 −12`（`color-interpolation-filters: sRGB`，区域放大到 200%）。里面 4 个格子 `36×44`、`border-radius: 12px`、底色浅色白 / 深色 `#1c1d20`，用 `translateX(i × 43)` 摆开（间隔 7）；另有一个宽 0、圆角 22 的「药丸」格。
- 数字层：4 个与格子同尺寸的 `36×44` 槽（不在胶质滤镜层内，叠在胶质层上方），数字 `500 20px/20px Inter`、`letter-spacing: -0.4px`、`tabular-nums`。**每个数字槽必须全程同步跟随对应格子的水平位移 `translateX(c.x)`**（静止、收拢和散开每一帧都一起更新，确保收拢过程中外侧数字始终居中在各自移动的格心内）。
- 光标：`2×18`、圆角 2、墨色，垂直居中，`translateX(槽位 × 43 + 17)`；聚焦且在输入阶段时显示，`1.2s ease-in-out` 在 1 与 0.25 之间呼吸。
- 「Verified」：铺满居中，`gap: 8px`，14px 对勾 + `400 14px/21px`、`letter-spacing: -0.14px`，默认 `opacity: 0; scale: 0.92`。
- 真正的输入框 `<input inputmode="numeric" autocomplete="one-time-code" maxlength="4">` 透明铺满在最上层，`aria-label`「4 位验证码」；`aria-live` 区域播报「验证中 / 已验证」；键盘焦点时外圈画 2px 主色环。

## 输入
- 只收数字，最多 4 位；退格删最后一位。光标始终在末尾。
- 新数字：`opacity 0 → 1`、`blur(3px) → 0`、`translateY(9px) scale(0.86) → none`，`300ms cubic-bezier(0.22, 1, 0.36, 1)`；所在格子 `scale 1 → 1.04 → 1`，`270ms ease-in-out`。
- 光标弹簧 `a = 630·(目标 − x) − 28.5·v`（约 11% 过冲），横向拉伸 `scaleX = min(6, 1 + 15 × |v|（px/ms）)`，所以起步时拉成一道短横线、到位后缩回。

## 验证（填满第 4 位后，时间都从那一刻算）
- 430ms：格子 150ms `easeInOutCubic` 收拢到中间 `x = 64.5`（同时 4 个数字槽按相同 `translateX(c.x)` 同步内移保持对齐格心），圆角按进度到 60% 时已到 22（`12 + 10·min(1, e / 0.6)`）；数字槽同步在 60ms 内按 `opacity = 1 − t²` 淡出（至 470ms 时 `opacity ≈ 0.56`）。胶质滤镜让靠近的格子先长出「颈」再融成一团。
- 476ms：药丸格出现，宽度弹簧 `a = 320·(128 − w) − 20.5·v`、初速度 1750px/s（约 15% 过冲，约 520ms 稳定），始终水平居中；竖向 `scaleY = clamp(1 − 0.6·(w − 128)/128, 0.85, 1.066)`——变宽时压扁、回弹时拉高。
- 525ms：「Verified」50ms 淡入、`scale 0.92 → 1`。
- 已验证时点一下或按回车 / 空格 / 退格：清空，「Verified」淡出，药丸弹回 0，格子 420ms 带轻微过冲散回原位、圆角 200ms 回 12，光标从右侧滑回第一格。

## 降级
- `prefers-reduced-motion: reduce`：没有弹簧、补间和延时，状态直接切换；光标不呼吸。

## 截图参数（走真实输入，再按 1/120s 固定步长推进时间线，并暂停全部 WAAPI 动画于 `min(ms, endTime)`）
- 示例验证码固定为 **`4719`**。
- `?typed=n`：依次输入 `4719` 的前 n 位（缺省 3，即 `471`）后推进 600ms，光标停在下一格。
- `?merge=ms`：依次输入 `4719` 后推进 `ms` 毫秒（缺省 520）；`470` 时格子已内收粘连出胶质颈部、4 个数字随各自格子同步内移居中并处于半透明淡出中（`opacity ≈ 0.56`）。
