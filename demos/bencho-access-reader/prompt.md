# Prompt · 智能门禁点阵读卡器（Access Badge Reader）

> 技法复刻：借鉴「硬件风格插槽式读卡器、钴蓝身份工牌阻尼弹簧插拔、嵌入黑底 LED 点阵屏逐行错峰字符乱码解码与点阵绿勾锁定」的结构、配色与时序；人名、组织名、权限文案、SVG 图标与代码全部原创自写，MIT。

做一个居中摆放的工业风硬件门禁读卡器（Access Badge Reader）：阳极氧化拉丝黑铝机身顶部卡槽里插着一张鲜明钴蓝色圆角身份工牌（带线框头像圆标、`Petra Kolar` 与 `Tarn Optics`），右上外缘伸出一枚实体白色侧钮，机身正面依次排布顶眉向上三角指示标（`▲`）、嵌入式黑底 LED 微格点阵屏与 8 道圆拱竖向防滑凹槽。点击读卡器、工牌或右侧白色物理侧钮（或按 `Space`/`Enter`）后，工牌以固定步长阻尼弹簧下滑插入卡槽（仅在顶缘保留 `24px` 蓝边外露），右侧白钮同步微缩入内；`220ms` 后点阵屏自上而下按 `150ms` 错峰对 4 行权限条目逐行解码——左侧标签从暗灰亮起为纯白、右侧以随机点阵字符跳动配 8 点环状 LED 旋转指示器，锁定瞬间变为目标权限状态并弹亮 7 点组成的翠绿点阵对勾（`✓`）。再次点击或按键盘即可随时打断并弹出工牌、清空屏幕回到待机态。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Doto:wght@500;600;700` 与 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`），并用隐藏占位或 `document.fonts.load` 保证声明的全部字重完成加载；`-webkit-font-smoothing: antialiased`。
- 字体回退栈严格限定为：
  - 无衬线：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  - 点阵屏：`Doto, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- CSS 变量名只使用 `--bg`、`--fg`、`--muted`、`--focus-ring`、`--accent-blue`、`--ok-green`、`--screen-bg`、`--chassis-radius`、`--chassis-shadow`、`--fade-opacity` 等语义变量；支持 `@media (prefers-color-scheme: dark)` 与 `?theme=dark|light`（`?theme=` 优先于系统主题）。
- 固定步长 `dt = 1/240` 二阶弹簧 `a = k·(to − x) − c·v`，全部交互随时可打断；`@media (prefers-reduced-motion: reduce)` 下移除过渡与高频乱码，直接切至终态。
- `1440×900` 与 `390×844` 深浅双主题严格零横向溢出，浏览器控制台 `0` 报错。

## 结构、精确几何与配色
- **舞台**：`body` 为 `min-height: 100svh; display: grid; place-items: center; padding: 12px 16px; overflow-x: hidden;`。
- **读卡器总容器 `.reader-stage`**：`position: relative; width: 284px; height: 368px; transform-origin: 50% 62%;`（内部整机热区为 `<button class="reader-trigger" type="button" aria-pressed="false">` 铺满 `100% × 100%`，`:focus-visible` 显示 `2.5px solid var(--focus-ring)` 且 `outline-offset: 8px`；另有无障碍 `aria-live="polite"` 区域）。
- **蓝色圆角身份工牌 `.badge-card`**（`z-index: 1`，位于机身顶缘后层）：
  - 位置与尺寸：`position: absolute; top: 0; left: 34px; width: 216px; height: 96px; border-radius: 14px 14px 6px 6px; padding: 20px 18px 18px; display: flex; align-items: flex-start; gap: 14px;`
  - 表面：`background: linear-gradient(180deg, #2b78ff 0%, #156bf6 56%, #0b5ee6 100%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.30), inset 0 0 0 1px rgba(255,255,255,0.08), 0 6px 18px rgba(7,40,110,0.28);`
  - 左侧圆形头像徽章：`38×38px`，`border-radius: 50%; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.38);`，内嵌 `18×18px` 极简纯白线性人形 SVG（`viewBox="0 0 24 24"`, 头 `circle cx="12" cy="8.6" r="3.1"` + 肩弧 `M6.4 18.4 C7.0 15.1 9.0 13.7 12 13.7 C15.0 13.7 17.0 15.1 17.6 18.4` + 底线 `x1="6.4" y1="18.4" x2="17.6" y2="18.4"`，`stroke="#ffffff" stroke-width="1.6"`）。
  - 右侧两行文字（`gap: 2px; height: 38px; justify-content: center;`）：
    - `Petra Kolar`（Inter `16px/20px`, 500, `-0.015em`, `#ffffff`）
    - `Tarn Optics`（Inter `12.5px/16px`, 400, `-0.005em`, `rgba(255,255,255,0.74)`）
  - 位移：待机态 `translateY(0)`，插入态 `translateY(66px)`（仅露出机身顶缘上方 `24px` 蓝边，顶部头像圆弧微露一点点边缘）。
- **右侧物理白色弹出侧钮 `.side-button`**（`z-index: 1`）：
  - `position: absolute; top: 104px; right: -9px; width: 15px; height: 26px; border-radius: 0 5px 5px 0;`
  - 表面：`background: linear-gradient(180deg, #f5f6f8 0%, #e1e4e9 68%, #cfd3da 100%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), inset 2px 0 3px rgba(0,0,0,0.22), 0 2px 6px rgba(0,0,0,0.24);`
  - 待机态 `translateX(0)`，插入态 `translateX(-2.5px)`，按压时 `translateX(-2.8px)`。
- **阳极氧化拉丝黑铝机身 `.chassis`**（`z-index: 2; overflow: hidden;`）：
  - `position: absolute; top: 90px; left: 0; width: 284px; height: 278px; border-radius: var(--chassis-radius);`
  - 水平拉丝金属高光渐变（左侧 `2.8%` 处清晰冷银高光脊）：
    `background: linear-gradient(90deg, #252629 0%, #585a60 2.8%, #3d3f44 6.5%, #222326 14%, #17181a 50%, #151618 88%, #212225 96%, #111214 100%);`
  - 倒角高光与阴影：`box-shadow: inset 0 1px 0 rgba(255,255,255,0.25), inset 0 2px 6px rgba(255,255,255,0.05), inset 0 0 0 1px rgba(255,255,255,0.04), var(--chassis-shadow);`，顶缘中央（`left: 28px; right: 28px; height: 3px;`）叠极细卡槽内暗影。
  - **顶眉区 `.chassis-header`**：高 `48px`，底部分隔凹缝 `border-bottom: 1px solid rgba(0,0,0,0.82); box-shadow: 0 1px 0 rgba(255,255,255,0.055);`；左侧 `left: 22px; top: 18px;` 放一枚 `14×12px` 实心 `#eceef2` 向上等腰三角形 SVG（`polygon points="7,0 14,12 0,12"`）。
  - **嵌入式 LED 点阵屏 `.oled-screen`**：
    - `margin: 12px 16px 0; height: 124px; border-radius: 10px; padding: 13px 14px; background-color: #08090b;`
    - 微格点阵底纹：`background-image: radial-gradient(circle, rgba(255,255,255,0.055) 0.72px, transparent 0.88px); background-size: 3px 3px;`
    - 凹槽边框：`border: 1px solid rgba(255,255,255,0.065); box-shadow: inset 0 3px 10px rgba(0,0,0,0.88), inset 0 0 0 1px rgba(0,0,0,0.65), 0 1px 0 rgba(255,255,255,0.05);`
    - 纵向等距排布 4 行（`justify-content: space-between; height: 100%;`），每行 `display: grid; grid-template-columns: 1fr auto 13px; align-items: center; gap: 8px; height: 18px; font-family: var(--font-dot); font-size: 14.5px; line-height: 1; font-weight: 700; letter-spacing: 0.03em;`：
      1. `Identity` → `Verified`
      2. `Clearance` → `Scoped`
      3. `Vault` → `Sealed`
      4. `AI quota` → `Limited`
    - 颜色阶：待机态左侧标签 `#565a62`、右侧空白；解码态左侧 `#eef1f6`（`text-shadow: 0 0 6px rgba(238,241,246,0.22)`）、右侧跳动乱码 `#6b707a` 配 8 点环状 LED 旋转器 SVG（`viewBox="0 0 13 13"`，8 枚 `r="0.95"` 圆点绕 `2.5/6.5/10.5` 顺时针拖尾点亮）；锁定态右侧值变为 `#9ba0aa`，最右弹现 `13×13px` 翠绿点阵对勾 SVG（`#0cc948`，`drop-shadow(0 0 5px rgba(12,201,72,0.45))`，由 7 枚 `r="0.96"` 圆形 LED 点排成 `✓`：`[1.6,7.0] [3.1,8.5] [4.6,10.0] [6.1,8.5] [7.6,7.0] [9.1,5.5] [10.6,4.0]`）。
  - **下部 8 道竖向防滑凹槽 `.grip-ribs`**：
    - `margin: 14px 16px 0; height: 82px; display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px;`
    - 每道凹槽顶为半圆拱 `border-radius: 999px 999px 0 0; background: linear-gradient(180deg, #0d0e10 0%, #141518 44%, #0b0c0e 100%); border: 1px solid rgba(255,255,255,0.032); border-bottom: 0; box-shadow: inset 0 2px 3px rgba(0,0,0,0.86), inset 1px 0 2px rgba(0,0,0,0.72), inset -1px 0 1px rgba(255,255,255,0.045);`
  - **底部影棚淡出层 `.chassis-fade`**：`position: absolute; left: 0; right: 0; bottom: 0; height: 74px; background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.58) 54%, #000000 100%); opacity: var(--fade-opacity);`

## 双主题精确配色
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #000000`；`--fg: #eef1f6`；`--muted: #8a909c`；`--focus-ring: #5b9bff`；`--chassis-radius: 16px 16px 0 0`；`--chassis-shadow: 0 12px 36px rgba(0,0,0,0.65)`；`--fade-opacity: 1`（底部防滑槽自然隐入纯黑背景）。
- **浅色主题（默认系统浅色 / `?theme=light`）**：`--bg: #eef0f4`；`--fg: #14161a`；`--muted: #555b66`；`--focus-ring: #1d64e8`；`--chassis-radius: 16px`；`--chassis-shadow: 0 22px 46px rgba(15,20,30,0.18), 0 6px 16px rgba(15,20,30,0.11)`；`--fade-opacity: 0`（保留完整圆角底边与精致落影）。

## 交互、弹簧与 URL 参数
- 弹簧参数：工牌插入 `k = 340, c = 30`（`to = 66`），弹出 `k = 420, c = 26`（`to = 0`）；侧钮 `k = 500, c = 32`；按压微沉 `pressSpring` `k = 520, c = 34`（`pointerdown` 时整机 `scale(0.988)`）。
- 解码时序：插入后 `220ms` 起 4 行按 `150ms` 间隔启动解码，每行持续 `320ms`，每 `42ms` 刷新未锁定字母数字乱码与 8 点 LED 旋转器；锁定瞬间点阵绿勾 `scale(0.55 → 1)` 配合 `cubic-bezier(0.22, 1.35, 0.36, 1)` 弹亮。中途再次点击立即取消所有定时器、清空屏幕并弹回工牌。
- **截图与 URL 参数**：
  - 封面截图视口 `640×400`（DPR 2 输出 `1280×800`）、`query: "?state=verified&theme=dark"`：纯黑舞台居中呈现阳极氧化黑铝读卡器，钴蓝工牌插入仅顶缘露 `24px` 蓝边，右侧白钮微缩，嵌入式微格点阵屏 4 行全部亮白并锁定 `Verified / Scoped / Sealed / Limited` 与 4 枚翠绿点阵对勾，底部 8 道防滑凹槽柔和隐入纯黑底色。
  - 另支持 `?state=standby`（工牌完整伸出显示 `Petra Kolar / Tarn Optics`，点阵屏暗灰待机）、`?state=scanning`（前 2 行锁定、第 3 行解码 `Se4kR` 配旋转点阵、第 4 行等待）及 `?theme=light|dark`。
