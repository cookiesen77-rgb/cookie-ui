# 唱片网格到 3D 垂直叠层切换（Vinyl Grid to 3D Stack）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts `Inter` 与本地 5 张原创 WebP 专辑封面外零外部依赖），忠实还原 `21ar/open-ui` 条目 `1419`（Vinyl Grid to 3D Stack）的 3D 垂直倾斜物理唱片厚板叠层与 2 列网格弹簧变形交互。

## 1. 构图与双主题色板

- **画廊背景**：浅色 `#f4f4f5` / 深色 `#0c0d10`，桌面居中呈现 `360×700px`（`border-radius: 40px`）圆角视口，无手机黑边或状态栏；移动端（`≤479px`）全出血铺满。
- **视口环境光底色**：浅色采用柔和雾灰蓝棚拍渐变 `linear-gradient(180deg, #cdd3de 0%, #8e97a8 52%, #b2b8c4 100%)`；深色采用深板岩渐变 `linear-gradient(180deg, #14171f 0%, #1e2330 52%, #131720 100%)`。
- 所有 CSS 类与变量一律以 `.vgs-` / `--vgs-` 为前缀，支持 `?theme=light|dark` 与系统 `prefers-color-scheme` 同步。

## 2. 极简顶栏与底部磨砂坞站

- **顶栏 `.vgs-topbar`**：左侧排序切换按钮（`⇅`，切换策展顺序与 A–Z 排序）、居中磨砂半透明分段胶囊（`Albums | Playlists`，内含弹簧滑动高亮胶囊）、右侧视图切换按钮（叠层图标 ↔ 2×2 网格图标）。
- **底部悬浮磨砂玻璃坞站 `.vgs-dock`**：居中圆角胶囊，含三枚图标键 `[Stack | Browse | Grid]` 与弹簧滑动指示背景。

## 3. 五张原创超现实专辑封面与 3D 垂直倾斜厚板

5 张本地 WebP 封面均通过原生 `<img>`（带完整 `alt` 描述）渲染：

1. `assets/album-1.webp` — `Low Tide Canopy` / `Maren Lind`（浅蓝灰脊条）
2. `assets/album-2.webp` — `Concrete Bloom` / `Kenji Mori`（暖砂石脊条）
3. `assets/album-3.webp` — `Salt Threshold` / `Clara Vane`（默认焦点，深红木脊条）
4. `assets/album-4.webp` — `Red Cello` / `Tomas Ravel`（深绯红脊条）
5. `assets/album-5.webp` — `Wet Stairwell` / `Hannah Cho`（湿混凝土炭灰脊条）

每张唱片在 `perspective: 900px` 舞台中构造成带 16px 物理厚度的 3D 倾斜盒体（正面封面 + 前沿配色侧脊与微缩专辑名/艺人文字 + 左右侧厚边 + 柔和投影）：

- **Stack 模式（默认）**：5 张倾斜厚板纵向层叠，经过中央焦点时仰角平缓展开（约 `46°`）以便更完整欣赏封面摄影，上下远端厚板倾角更陡（`56°–71°`）呈现纵深透视。支持纵向拖拽、鼠标滚轮与 `↑`/`↓` 方向键顺滑翻阅。
- **Browse / 展开细赏模式**：点击任意叠板或底部中键，该唱片平展抬起至正中（`rotateX(0deg)`）并浮现年份/曲目数/时长信息；再次点击封面、点击背景或按 `Esc` 落回叠层。
- **Grid 模式**：通过右上切键、底部右坞键或 `G` 键触发，5 张厚板按距焦点距离错峰（`26ms`）弹簧变形为 2 列正方形专辑封面网格。

## 4. 弹簧物理与零空转门禁

- 固定步长弹簧求解器：`k = 220, d = 24, dt = 1/240`，全程可中断。
- 初始挂载、`?static=1` 与 `prefers-reduced-motion: reduce` 下同步落位（0 rAF）；动态动画收敛至阈值后立即取消 `requestAnimationFrame`，静止严格 0 空转。
