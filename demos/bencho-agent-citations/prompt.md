# 智能体行内引用与叠卡浮窗（Agent Inline Citations）

编辑质感 AI 回答中的行内多源引用微交互（技法参考 Bencho Finds · *Agent citations*，原设计 stoic，全部 Webhook 签名校验技术文案与 4 条技术文档源 100% 原创自写）：居中阅读栏呈现 4 句技术回答与 4 枚内联来源胶囊（含双来源堆叠胶囊 `Vektor +1`）；悬停、点击或聚焦任一胶囊即在其上方弹出来源预览卡（多源胶囊带底层背卡与 `< 1/2 >` 翻页器），卡片内以暖桃底标注核心摘录并同步将正文对应支撑句提亮、佐证短语染为暖赤陶色；底部 `4 sources` 折叠行通过 `grid-template-rows` 展开编号清单，悬停清单行可跨句反向高亮正文，点击 `Replay` 可逐词柔焦流式重播整段回答。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下结构、双主题配色、精确正文与 4 源数据、叠卡浮窗定位及 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500` 并调用 `document.fonts.load`。
- 字体栈：`--acit-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--acit-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 所有类名用 `.acit-*`，CSS 变量用 `--acit-*`（严禁 `--ink*`、`--toast*`）；所有非等宽 `tabular-nums` 规则均附 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名 Bencho Finds「Agent citations」（stoic，`https://bencho.dev/finds/stoic-agent-citations`）与原创 MIT 声明。
- 静止态、流式结束与 URL 定格态严格 `0` 空转 `rAF`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。

- **浅色主题（默认，主封面使用浅色）**：
  - `--acit-stage: #FFFFFF`、`--acit-body: #5E5E68`、`--acit-dim: #767682`、`--acit-focus-text: #141418`
  - `--acit-accent: #B8523B`、`--acit-mark-bg: #FCECE7`、`--acit-mark-fg: #1F1816`
  - `--acit-pill: #F0F0F3`、`--acit-pill-hover: #E3E3E9`、`--acit-pill-active: #DFDFE6`、`--acit-pill-fg: #34343C`、`--acit-pill-plus: #737380`
  - `--acit-card: #FFFFFF`、`--acit-card-back: #FAFAFC`、`--acit-card-border: rgba(20, 20, 26, 0.10)`、`--acit-card-shadow: 0 16px 38px rgba(18, 18, 24, 0.10), 0 2px 7px rgba(18, 18, 24, 0.04)`
  - `--acit-url-bg: #F3F3F6`、`--acit-url-fg: #666672`、`--acit-muted: #6E6E79`、`--acit-row-hover: #F7F7FA`、`--acit-ring: #FFFFFF`、`--acit-focus: #2563EB`
- **深色主题**：
  - `--acit-stage: #111114`、`--acit-body: #A5A5B2`、`--acit-dim: #7E7E8C`、`--acit-focus-text: #F4F4F8`
  - `--acit-accent: #F08A6C`、`--acit-mark-bg: rgba(240, 138, 108, 0.18)`、`--acit-mark-fg: #FBEAE4`
  - `--acit-pill: #23232A`、`--acit-pill-hover: #2E2E37`、`--acit-pill-active: #34343F`、`--acit-pill-fg: #E2E2EA`、`--acit-pill-plus: #9A9AA8`
  - `--acit-card: #1B1B21`、`--acit-card-back: #16161B`、`--acit-card-border: rgba(255, 255, 255, 0.11)`、`--acit-url-bg: #25252D`、`--acit-url-fg: #A4A4B2`、`--acit-muted: #9292A0`、`--acit-row-hover: #1B1B22`、`--acit-ring: #111114`、`--acit-focus: #60A5FA`

---

## 3. 精确构图、正文文案与 4 条原创来源（基准 `1280×800`）

- **舞台 `body`**：`min-height: 100svh; display: flex; justify-content: center; padding: 248px 18px 48px; background: var(--acit-stage);`（`≤ 520px` 视口 `padding: 196px 14px 36px;`）。
- **阅读栏 `.acit-column`**：`position: relative; width: min(636px, calc(100vw - 36px));`
- **正文段落 `.acit-prose`**（`font-size: 16.5px; line-height: 1.74; letter-spacing: -0.011em;`）：
  1. `Verify every incoming webhook payload against the unparsed raw request body using a `**`constant-time HMAC digest`**` before decoding JSON.` + 胶囊 **`[◆ Vektor]`**（Source 1）
  2. ` Reject deliveries whose timestamp drifts `**`outside a five-minute window`**` or `**`drop duplicate event IDs`**` at ingress.` + 多源堆叠胶囊 **`[◆ ∷ Vektor +1]`**（Source 2 & Source 3；对应高光短语分别绑定 Source 2 与 Source 3）
  3. ` For high-throughput edge gateways, HTTP message signatures `**`bind the digest directly to the covered headers`**`.` + 胶囊 **`[∷ RFC Lab]`**（Source 3）
  4. ` Persist each processed delivery key in a short-lived store so `**`concurrent retries never run the handler twice`**`.` + 胶囊 **`[W WebRef]`**（Source 4）
- **3 枚原创 18×18 内联几何图标 SVG**：
  - `vektor`：深炭黑圆角方底 `#18181C` + 白色空心菱形星标
  - `rfclab`：浅灰圆角方底 `#ECECEF` + 11 点三行圆点矩阵 `#2C2C34`
  - `webref`：深炭黑圆角方底 `#18181C` + 白色粗体几何 `W`
- **内联引用胶囊 `.acit-pill`**：`height: 23px; padding: 0 7px 0 4px; border-radius: 6px; font-size: 12px; font-weight: 500; gap: 5px;`，多源胶囊内两枚 `15×15px` 图标负边距 `-3px` 叠放并带 `1.5px` 胶囊底外环，尾部弱化 `+1`（`tabular-nums /* tnum-checked */`）。
- **4 条技术文档来源数据**：
  1. `Vektor` · **Webhook Signature Verification** · 摘录：`Always compute the HMAC over the exact unparsed byte stream, <mark>comparing digests in constant time</mark> to block timing leaks.` · `vektor.dev/docs/webhooks/signature-verification`
  2. `Vektor` · **Timestamp Replay Window** · 摘录：`Enforce a strict tolerance check on the signed header; <mark>any delivery outside a five-minute window</mark> is discarded before queueing.` · `vektor.dev/docs/webhooks/replay-window`
  3. `RFC Lab · Jan 2026` · **Spec 9421: HTTP Message Signatures** · 摘录：`Signers cover the content digest alongside request metadata so <mark>gateways reject replayed or tampered payloads</mark> at the edge.` · `rfclab.org/specs/http-message-signatures`
  4. `WebRef` · **Idempotency-Key Header Guide** · 摘录：`Record every incoming event key atomically so <mark>concurrent retry deliveries never execute twice</mark> under network flaps.` · `webref.dev/guides/http/idempotency-key`
- **叠卡引用浮窗 `.acit-popover`**：
  - `position: fixed; width: min(356px, calc(100vw - 24px));`，锚定于目标胶囊水平居中正上方 `gap = 26px`（顶部空间不足时自动贴边翻转至下方，并附 `32px` 不可见桥接安全区防指针移入途中关闭）。
  - 多源胶囊时显示底层背卡 `.acit-pop-back`（`transform: translateY(-7px) scale(0.955)`）与底部 `< 1/2 >` 分页器（`tabular-nums /* tnum-checked */`，点击或按 `←`/`→` 切换第 2 张卡并实时更新正文赤陶高亮）。
  - 前景卡 `.acit-pop-front`：`padding: 14px 16px; border-radius: 14px;` — 头部图标 + 出版源、粗体标题 `14px / 600`、带 `.acit-pop-mark` 暖桃圆角高亮的 `13px` 摘录、`JetBrains Mono 11.2px` 圆角灰底单行省略 URL 条。
- **底部来源折叠区（`margin-top: 28px`）与 `Replay` 按钮（`margin-top: 18px`）**：
  - 触发钮：4 枚重叠 `20×20px` 图标（`-4px` 负间距 + `2px` 舞台色外环）+ `4 sources` + 展开旋转 `90°` 箭头。
  - 展开列表 `.acit-drawer` 用 `grid-template-rows: 0fr → 1fr` 展开 4 行（`grid-template-columns: 18px 20px 1fr auto; min-height: 36px; gap: 10px;`）：序号 `1..4`（活跃/悬停变 `--acit-accent` 粗体）+ 图标 + 标题 + 右对齐出版源名；悬停或聚焦任意行反向高亮正文对应全部支撑句与佐证短语。

---

## 4. URL 确定性参数

- `?popover=0|1|2|3`（打开对应索引的内联引用胶囊浮窗，`1` 为多源堆叠 `Vektor +1`）
- `?card=0|1`（多源浮窗内的当前叠卡页，默认 `0` 即 `1/2`）
- `?sources=0|1`（展开/收起底部 `4 sources` 列表）
- `?hoverSource=1|2|3|4`（悬停高亮底部第 N 条来源并联动正文高亮）
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?popover=1&card=0&sources=1`，视口 **`1280×800`**（DPR 1，浅色默认主题）。
