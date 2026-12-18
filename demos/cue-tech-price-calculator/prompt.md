# Prompt · 自建明细定价计算器（Self-Building Price Calculator）

> 技法参考 Cue 组件 Self-Building Price Calculator（https://www.cuedesign.space/?c=cue313）；代码自写、文案改写，MIT。

做一个单文件 HTML（零 JS 依赖，通过 Google Fonts `<link>` 加载 `Inter:wght@400;500;600&display=swap`），实现双栏实时定价计算器：左侧包含拉丝金属滑块分段器、48 格刻度条座位滑块、月/年切换与 4 项加购开关；右侧实时滚动里程表总价并逐行自动增减明细清单：

## 整体布局与尺寸
- 页面背景：浅色 `#ececea`、深色 `#121214`；`padding: 48px 16px 64px`。
- 主卡片 `<section class="calc-card">`：宽 `min(980px, 100%)`，圆角 `24px`，浅色白底 `#ffffff`（深色 `#1b1c1f`），两栏网格 `grid-template-columns: 524px 1fr`（≤ `860px` 自动折成单列以保证 390px 手机零横向滚动），两栏间 `1px solid #efefec` 发丝分隔线，两侧内边距 `30px 32px 32px`。

## 左栏控件（`gap: 20px`）
1. 标题 `Build your plan`（`Inter`, `22px / 26.4px`, `500`, `letter-spacing: -0.66px`, `margin: 0 0 6px`）。
2. **套餐分段器（Tier）**：3 等分轨道高 `62px`、圆角 `14px`、`padding: 4px`、浅灰底 `#f4f4f2`；底部有一个绝对定位的**拉丝金属纹理**滑动指示块（圆角 `10px`，`repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0 1px, rgba(0,0,0,0.024) 1px 2px, rgba(255,255,255,0.05) 2px 3px)` 细密竖向拉丝纹理叠 `160deg` 六停靠点银灰渐变 + `::after` 斜向白色反光高光带 + 上亮下暗发丝内阴影，`transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1), width 340ms`）。3 项：`Core ($9 / seat)`、`Growth ($19 / seat)`（默认选中）、`Scale ($32 / seat)`；下方一行动态套餐说明（`12px #8b8a84`）。
3. **刻度条座位滑块（Seats）**：
   - 顶行左侧 `Seats` 标签，右侧等宽数字输入框（`64×30px`、圆角 `8px`、`1px solid #e3e2dd`、范围 `1–250`、默认 `18`）。
   - 下方由 48 根竖向刻度条（`gap: 3px`、高 `16px`、圆角 `2px`）组成的自定义滑块：采用对数刻度映射 `Math.log(seats) / Math.log(250)`（`25+` 落在 `58.3%`，`100+` 落在 `83.4%`，`250` 在最右端）；已选刻度为浅蓝到深蓝渐变（`#7684ef → #3d50e8`），手柄附近 2 格刻度按距离放大 `scaleY(1.45 / 1.24 / 1.1)`；上方跟随移动的蓝色胶囊读数（`18 seats`，`padding: 4px 8px`，`font: 500 11px`，圆角 `7px`，`#3d50e8`；静止态隐藏 `opacity: 0`，悬停/拖拽/聚焦滑块或带 `?badge=show` 时平滑显现）与竖向连杆 + `14×14px` 蓝环白心圆手柄；支持鼠标拖拽、点击定位与键盘方向键（`Shift` 步进 10）。
   - 底部标尺 `25+`、`100+`、`250`（`10.5px`, `400`, `tabular-nums`）与阶梯折扣提示行（6px 圆点：满 25 座 10% 折扣、满 100 座 20% 折扣时圆点变绿 `#1f9d55`）。
4. **计费周期（Cycle）**：宽 `220px`、高 `38px`、`padding: 3px`、圆角 `11px` 的 2 等分拉丝金属滑动分段器：`Monthly`（`13px 400`）与 `Annual −20%`（默认选中 `13px 500`，折扣 `11px 500` 标绿 `#1f9d55`）。
5. **加购项（Add-ons）**：4 行开关按钮（`role="switch"`，每行最小高 `53.5px`，底边 `1px solid #efefec`），右侧配 `34×20px` 胶囊开关（关 `#e3e2dd`、开 `#17181a`，`16px` 白圆点平滑右移 `14px`）：
   - `Single Sign-On`（`SAML 2.0 & directory sync`，`$4 / seat`，默认关）
   - `Activity Archive`（`Every revision kept 12 months`，`$2 / seat`，默认开）
   - `Dedicated SLA`（`Guaranteed 4-hour response`，`$49 / mo`，默认关）
   - `Expanded Vault`（`+1 TB shared project storage`，`$20 / mo`，默认关）

## 右栏：滚动总价与自建明细
- 顶部小字（年付显示 `Total, billed annually`，月付显示 `Total`）。
- **里程表数字滚动总价**：`$`（`28px / 28px`, `weight: 500`）+ `56px / 56px`（`weight: 500`, `letter-spacing: -2.52px`, `tabular-nums`）等宽数字，每一位数字用 0–9 纵列容器实现 `translateY(-d * 10%)`（`420ms cubic-bezier(0.22, 1, 0.36, 1)`），逗号原位保留。下方副行 `per month · $XX.XX a seat`。
- **自建明细列表**：上下发丝边，列出当前生效的每一行（基础套餐、开启的加购项、满 25/100 座阶梯折扣、年付 20% 折扣），右侧金额字重 `400`、数字用深灰 `#6f6e69`（常规行 `$` 用 `#17181a`，折扣行 `−$` 前缀用绿 `#1f9d55`、数字仍用深灰 `#6f6e69`）；未开启的条目通过 `grid-template-rows: 0fr → 1fr` + `opacity` 平滑展开或收起（`260ms cubic-bezier(0.22, 1, 0.36, 1)`）。
- 底部年付总额与绿点省钱提示，贴底（`margin-top: auto`）放置高 `46px`、圆角 `13px`、主蓝 `#3d50e8` 按钮 `Launch workspace →`（点击反馈 `Plan locked ✓`）与试用说明。
- 支持 URL 参数 `?state=changed` 一键切至 `Scale / 40 seats / Monthly / SSO + Archive` 供截图对照。

## 可访问性与降级
- 所有交互控件支持键盘 Tab 焦点环（`2px solid #3d50e8`）与 ARIA 角色（`radiogroup` / `radio` / `slider` / `switch`）。
- 深浅双主题适配；`prefers-reduced-motion: reduce` 下所有滑动、滚轮与展开过渡缩至 `120ms ease`。
