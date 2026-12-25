# Bencho · 色温光谱灯光面板（The slider is the colour）

按 **Bencho Finds · The slider is the colour（原设计 Fabian Albert）** 复刻紧凑型 macOS 菜单栏灯光控制浮层，核心技法为「滑块即色温光谱 + 双胶囊弹簧形变 + 归零褪色 Off + 可折叠场景条」。

## 核心结构

- **紧凑竖向浮层**：`width: 344px`，`border-radius: 22px`，深色模式 `#1c1c1e`（舞台 `#0d0d0f`），浅色模式 `#ffffff`（舞台 `#ececef`），完整三层 `prefers-color-scheme` + `?theme=light|dark` 适配。
- **顶部栏**：左侧 `All lights ⌄` + 房间名 `Study`；右侧重置与总电源图标按钮。
- **3 行灯具**（`Desk Lamp`、`Wall Light`、`Window Bar`），每行包含：
  - 小标题行：左侧灯具名 + 折叠箭头，右侧紧凑 `Scenes` 胶囊开关。
  - **双滑块形变轨道**（高度 `40px`，间距 `8px`）：
    - **色温模式（默认 Row 1）**：左侧扩展胶囊即 `6500 K → 2000 K` 冷蓝到暖橙光谱渐变，细竖条游标与等宽开尔文读数（`2850 K`）随滑行并按 WCAG 相对亮度实时反转深浅字色；右侧 `72px` 紧凑胶囊显示动态饼图亮度图标与 `72%`。
    - **亮度模式（默认 Row 2，点击/拖动右侧胶囊触发）**：左侧色温胶囊弹簧收窄为 `56px` 圆角色块，右侧胶囊展开为带电源键、圆角填充条、竖向指示柄与等宽百分比（`40%`）的亮度滑块。
    - **归零熄灭**：将亮度拖至 `0%` 或点电源关闭时，整行平滑褪色为哑灰并显示 `Off`，重新拖动即刻恢复色彩。
  - **可折叠 `Scenes` 场景条**（默认在 Row 2 展开）：4 枚圆角渐变场景胶囊（`Evening`、`Focus`、`Amber`、`Reading`），带选中勾选徽标与播放小三角，点击以阻尼弹簧驱动色温与亮度同步过渡。

## 合规与无障碍

- 全部 CSS 类名使用 `.wsl-*`，变量使用 `--wsl-*`，仅依赖 Google Fonts `Inter`。
- 静止与弹簧收敛后严格 **0 空转 `rAF`**，支持 `prefers-reduced-motion: reduce` 与 `?static=1`。
- 双滑块完整支持键盘方向键、`Home`/`End`、`Enter`/`Space` 模式切换与 `:focus-visible` 焦点环。
