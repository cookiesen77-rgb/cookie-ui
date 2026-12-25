# 天文锁屏行星滑动选择器（Astronomy Lock-Screen Planet Swipe）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts `Inter` 外零外部依赖），参考 `21ar/open-ui` 条目 `shots/1881` 的极简天文锁屏壁纸自定义交互独立原创编写，搭配 `assets/planet-1.webp`–`planet-4.webp` 四张纯黑底高精度行星摄影素材（Mercury / Mars / Saturn / Europa）。

## 1. 视觉与双主题规范

- 全部 CSS 类名使用 `.aps-` 前缀，CSS 变量使用 `--aps-` 前缀；支持 `?theme=light|dark`、系统深浅偏好及 `?index=0..3`、`?static=1`。
- **桌面展廊视图**：浅色模式为纯净展廊灰白底 `#f5f5f7` 居中托起 `344×704px` 极细黑曜石边框纯黑 `#000000` 锁屏画布（同心圆角外 `48px` / 内 `44px`，柔和右下方定向投影）；深色模式为纯黑 `#000000` 舞台配极细微光描边。
- **移动端视口（≤520px）**：铺满 `100dvh` 纯黑 `#000000` 全出血锁屏。

## 2. 锁屏层叠结构

- **顶栏**：左上 `Cancel` 与右上 `Add` 半透明微胶囊（`12px`，`rgba(255,255,255,0.14)`）。
- **自定义细线框**：`Thu Feb 5` 日期细线框、`2:06` 矿物色调半透明大时钟（`Inter 700 82px`，`tabular-nums` + 微弱矿物描边）、`⊕ ADD WIDGETS` 细线槽；行星顶部自然微叠于 `ADD WIDGETS` 细线框后方形成景深层次。
- **主星体画布**：4 张纯黑底行星 `<img>` 以 `mix-blend-mode: lighten` 无缝融入 `#000000` 深空，零星空噪点、零 HUD 遥测文案。
- **底部静默控制栏**：左右圆形半透明手电筒与相机图标（可切换 `aria-pressed`），中间居中显示当前星体名称（`Mercury` / `Mars` / `Saturn` / `Europa`），下方 4 枚 `5px` 分页圆点。

## 3. 弹簧手势与零空转门禁

- 二阶弹簧（`k=210, d=26`）驱动连续位置 `pos ∈ [0, 3]`，支持水平指针拖拽（两端 `0.26` 橡皮筋阻力 + 速度预测甩页）、滚轮/触控板切换、点击圆点与键盘导航（`ArrowLeft` / `ArrowRight` / `Home` / `End` / `1–4`）。
- 切换时星体沿轻缓轨道弧线横向滑移并略微缩小淡出，同步插值锁屏日期与时钟的矿物色调。
- 初始静止、`?static=1`、弹簧收敛及 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF`。
