# Prompt

> 技法参考 Cue 组件 Team Plan Waitlist Card（https://www.cuedesign.space/?c=cue363），本文按公开预览实测数值重写，代码、品牌名、文案与旋转液态金属滑块均原创自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：带拉丝旋转液态金属席位滑块、计费周期分段器与右侧实时报价摘要的双栏团队候补卡（`Atelier Team — Team Plan Waitlist Card`）。页面顶部写明中英双语 MIT 原创声明与 `https://www.cuedesign.space/?c=cue363` 参考注释。

1. **居中双栏卡片与上下辅助行（`1440×900` 与 `1280×800` 居中展示）**：
   - 全页舞台 `.twl-page`：`min-height: 100vh; display: grid; place-items: center; padding: 48px 0; background: var(--twl-bg)`（浅 `#ffffff` / 深 `#0d0d10`），主包装 `.twl-wrap`：`width: min(860px, 100%); padding: 0 24px`（`<= 780px` 改为 `0 14px`）。
   - **顶部提示行 `.twl-heads`**：居中单行 `13px/19.5px` 暖灰字 `var(--twl-muted)`，左侧配 `6×6px` 橙色圆点 `#ff7a2a` — 文案：`Team access opens in small waves first. Submit only if your studio plans to join.`
   - **主双栏卡片 `.twl-card`**：`width: 100%; max-width: 812px; background: var(--twl-card); border-radius: 28px; box-shadow: 0 0 0 1px var(--twl-ring)`（浅 `#ececef` / 深 `#282830`），`padding: 10px 10px 10px 28px; display: grid; grid-template-columns: 390px 1fr; gap: 28px`（`<= 820px` 折为单列 `1fr; padding: 20px 10px 10px; gap: 18px`）。
   - **左栏 `.twl-left`**（`padding: 18px 0 20px`）：
     1. **标题行 `.twl-name`**：`Atelier Team`（`Inter 500 17px/20px`）+ `10px` 间距右侧虹彩金属渐变流光徽标 `Coming soon`（`13px w500`，`linear-gradient(90deg, #3a3a40 0%, #ff4500 22%, #ffb000 38%, #9a9aa2 52%, #0055ff 68%, #3a3a40 100%)` 配 `background-clip: text; color: transparent`，4s 线性流动，`?static=1` 与 `prefers-reduced-motion: reduce` 暂停）。
     2. **邮箱输入**：标签 `Your email`（`13.5px w500`）+ 圆角输入（`height: 46px; border-radius: 14px; padding: 0 14px; background: var(--twl-inset)`，浅 `rgba(23,24,26,0.04)` / 深 `rgba(255,255,255,0.06)`，`placeholder="you@company.com"`）。
     3. **席位数行**：左 `How many seats?` + 右步进器 `.twl-step`（`width: 96px; height: 34px; padding: 3px; border-radius: 12px; background: var(--twl-inset)`）：`−`（`28×28 r:9px`）、居中数字输入 `6`（`width: 34px; Inter 500 14.5px; tabular-nums /* tnum-checked: Inter tabular numerals verified without widened separators */`，范围 `2..50`）、`+`（`28×28 r:9px`）。
     4. **拉丝液态金属滑块 `.twl-slider`**（`height: 44px; border-radius: 14px; background: var(--twl-track)`，浅 `#f2f2f4` / 深 `#222229`，具 `role="slider"`, `tabindex="0"`, `aria-valuemin="2"`, `aria-valuemax="50"`，支持指针拖拽与方向键/`PageUp`/`Home`/`End`）：
        - 内部金属填充条 `.twl-fill`（`left: 6px; top: 6px; height: 32px; border-radius: 9px; overflow: hidden; min-width: 40px`），内嵌旋转超大锥形金属光盘 `.twl-mercury`（`conic-gradient(#fff 0%, #101014 8%, #fff 12%, #ff4500 15%, #ffd700 17%, #fff 24%, #4f86f7 38%, #1a1a20 52%, #fff 62%, #d4d4dc 78%, #141418 90%, #fff 100%)`，4s 缓慢旋转，`?static=1` 与减少动态暂停）；
        - 轨道上分布 3 条细竖刻度（`2×10px; border-radius: 1px; background: var(--twl-tick)`，对应 6/10/25 席）；
        - 填充条右内侧竖直指示条 `.twl-knob`（`4×18px; border-radius: 2px; background: var(--twl-text)`，拖拽时微伸至 `22px`）。
     5. **单席出价行**：左 `What could you pay per seat?` + 右双态分段器 `.twl-seg`（`height: 34px; padding: 3px; border-radius: 12px; background: var(--twl-inset)`）：`Lifetime`（默认激活，浅底 `#ffffff` 配 `0 0 0 1px rgba(23,24,26,0.06)`）与 `Yearly`（`height: 28px; padding: 0 12px; border-radius: 9px; font: 500 13px`）。
     6. **金额输入条 `.twl-per`**（`height: 46px; border-radius: 14px; padding: 0 14px; background: var(--twl-inset); display: flex; align-items: center; gap: 6px`）：左 `$` + 中纯数字输入（`placeholder="0"`, `tabular-nums /* tnum-checked: Inter tabular numerals verified without widened separators */`）+ 右动态后缀 `per seat, once`（选 `Yearly` 时变 `per seat, per year`）。
   - **右栏实时摘要卡 `.twl-sum`**（`background: var(--twl-inset); border-radius: 20px; padding: 22px 22px 18px; display: flex; flex-direction: column`）：
     - 标题 `Your team`（`13px w500 var(--twl-muted)`）；
     - 3 行明细（`14px`，右侧粗体 `tabular-nums /* tnum-checked: Inter tabular numerals verified without widened separators */`）：`Seats`（`6`，满 50 显 `50+`）、`Per seat`（未填显 `—`，填 `85` 显 `$85`）、`Plan`（`Lifetime` 或 `Yearly`）；
     - 顶分隔线（`1px solid var(--twl-divider)`）+ `Total` + `<small>once</small>`（或 `per year`）+ 右侧 `22px w500 ls:-0.44px` 总价（如 `$510`，50 席显 `$4,250+`）；
     - 说明段落（`13px/19.5px var(--twl-muted)`）：`Every seat gets a private workspace, full component kit, design tokens, and shared team sync.`；
     - 通宽主按钮 `.twl-send`（`height: 46px; border-radius: 23px; background: var(--twl-btn-bg); color: var(--twl-btn-text); font: 500 15px`）：`Notify me`（邮箱无效或单价 ≤ 0 时禁用 `opacity: 0.35`，有效后高亮可点击）；
     - 底部小注（`12.5px var(--twl-fine); text-align: center`）：`No payment now. You'll hear first when Team opens.`
   - **卡下可选备注行 `.twl-note`**（`margin-top: 14px; padding: 0 4px 0 28px; display: flex; align-items: center; gap: 14px`；窄屏竖排）：`Anything you'd like to tell us?` + 圆角输入（`height: 46px; border-radius: 14px; placeholder="A feature, a question, how your team works… (optional)"`）。
   - **提交确认态 `.twl-done`**（提交或 `?submitted=1` 时隐藏提示行与备注行，卡片切换为居中回执 `padding: 40px 30px`）：`56×56px` 实心圆章配白色对勾内联 SVG + `You're on the list` + 动态汇总句（含席位、单价、周期、总价与邮箱）+ 描边胶囊钮 `Change my answer`（自动聚焦该钮；点回表单保留已填内容并将焦点移回邮箱输入框，绝不丢回 `body`）。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（含 `preconnect` + `display=swap`）：`Inter:wght@400;500;700`，白名单回退栈 + `.twl-sr` 预热 + `document.fonts.load`。
- 专属前缀 `.twl-*` / `--twl-*`；严禁使用非专属前缀变量、本机路径、外链图片或原件品牌文案；所有非等宽 `tabular-nums` 规则块必须注 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
- 三层双主题只读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change`。
- 支持 URL 参数：`?theme=light|dark`、`?seats=2..50`、`?price=<num>`、`?plan=lifetime|yearly`、`?email=<str>`、`?submitted=1`、`?static=1`。
- 静止、`?static=1` 与 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`；4/4 视口（`1440×900`/`1280×800`/`800×600`/`390×844`）浅/深双主题零横向溢出、0 控制台报错。
- **封面截图**：`1280×800`（`@1x`），`?seats=6&price=85&email=alex@northstar.studio&theme=light&static=1`（展示纯白舞台居中的双栏 `Atelier Team` 候补卡、已填 `alex@northstar.studio`、6 席拉丝液态金属滑块、`$85` 单价、`Lifetime` 分段、右侧 `$510` 实时总价与全黑 `Notify me` 按钮及底部可选备注行）。

English summary: A zero-dependency single-file HTML Team Plan Waitlist Card (`Atelier Team`, `Inter` 400/500/700 via Google Fonts, `.twl-*` / `--twl-*`, light `#ffffff`/`#ececef`/`#f2f2f4`/`#17181a` and dark `#0d0d10`/`#16161b`/`#282830`/`#f3f3f6` themes). Centered in an `812px`-wide `28px`-radius two-column card (`390px` left form + inset summary card right) framed by an orange-dot heads-up line above and an optional note bar below. The left column combines a prismatic gradient `Coming soon` badge, email input, `2–50` seat stepper paired with a custom `44px` brushed-metal liquid-mercury conic-gradient slider (`role="slider"`), `Lifetime`/`Yearly` segmented switch, and per-seat price input. The right inset summary updates `Seats`, `Per seat`, `Plan`, and `Total` (`$510`) live with tabular numerals, enabling the `Notify me` pill once valid, and transitions smoothly to a centered checkmark confirmation (`You're on the list`) with focus-safe `Change my answer` return. Captured at `1280×800` (`@1x`) with `?seats=6&price=85&email=alex@northstar.studio&theme=light&static=1`.
