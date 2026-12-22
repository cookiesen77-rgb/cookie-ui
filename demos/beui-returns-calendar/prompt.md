# Monthly Returns Calendar (`beui-returns-calendar`)

Build a standalone single-file HTML/CSS/JS demo (zero frameworks, zero build tools, zero external runtime CDNs) inspired by the beUI Returns Calendar chart (MIT, © 2026 Saurabh Chauhan): a 5-year × 12-month + compounded Year total heatmap grid with magnitude-driven single-hue tinting, diagonal spring wave entrance, year-hover row replay pulse, click-to-anchor & lock compounded month/year spans, container-query responsive cell labels, and a gliding pill tooltip with a per-digit rolling `NumberTicker`.

## 1. Fonts, Naming Hygiene & Dual Theme Tokens
- Load Google Fonts with `preconnect` and `display=swap`:
  - `Inter` weights `400;500`
  - `JetBrains Mono` weights `400;500`
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', monospace;`
  - Warm all 4 faces (`Inter 400/500` and `JetBrains Mono 400/500`) so `document.fonts` loads all four.
  - Apply `font-variant-numeric: tabular-nums` ONLY on rules declaring `font-family: var(--font-mono)`.
- Use `.rtc-*` class prefix and `--rtc-*` CSS custom properties exclusively throughout.
- Support automatic `prefers-color-scheme` plus URL `?theme=light|dark` override (`data-theme` on `<html>`):
  - **Light** (default):
    - `--rtc-bg: #fcfcfc`, `--rtc-fg: #0b0b0b`, `--rtc-muted-fg: #636363`
    - `--rtc-border: rgba(11, 11, 11, 0.08)`, `--rtc-border-strong: rgba(11, 11, 11, 0.14)`, `--rtc-focus: #171717`
    - `--rtc-up: oklch(70% 0.18 155)`, `--rtc-down: oklch(62% 0.22 25)`
    - `--rtc-up-text: oklch(50% 0.18 155)`, `--rtc-down-text: oklch(50% 0.22 25)`
    - `--rtc-year-bg: color-mix(in srgb, var(--rtc-fg) 6%, transparent)`
    - `--rtc-tip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`
  - **Dark**:
    - `--rtc-bg: #151515`, `--rtc-fg: #f2f2f2`, `--rtc-muted-fg: #8c8c8c`
    - `--rtc-border: rgba(255, 255, 255, 0.08)`, `--rtc-border-strong: rgba(255, 255, 255, 0.16)`, `--rtc-focus: #f5f5f5`
    - `--rtc-up: oklch(70% 0.18 155)`, `--rtc-down: oklch(62% 0.22 25)`
    - `--rtc-up-text: oklch(70% 0.18 155)`, `--rtc-down-text: oklch(66% 0.20 25)`
    - `--rtc-year-bg: color-mix(in srgb, var(--rtc-fg) 6%, transparent)`
    - `--rtc-tip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`

## 2. Deterministic Dataset (Exact LCG)
- `YEARS = [2021, 2022, 2023, 2024, 2025]`
- `MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']`
- Deterministic LCG (`seed = 2021`; each call: `seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff;`):
  - For `yi` in `0..4`, `m` in `0..11`: `Math.round(((yi === 1 ? -1.6 : 0.9) + (rnd() - 0.5) * 12) * 10) / 10`.
- Compounding formula: `compound(run) = (run.reduce((acc, r) => acc * (1 + r / 100), 1) - 1) * 100`.
- Signed formatting uses true Unicode minus `\u2212` (`−`): `signed(v, dp) = (v >= 0 ? '+' : '\u2212') + Math.abs(v).toFixed(dp)`.
  - Produces annual totals: 2021 `+14%` (`+14.5%`), 2022 `−14%` (`−13.8%`), 2023 `+32%` (`+31.7%`), 2024 `−6%` (`−5.6%`), 2025 `−8%` (`−8.4%`).
  - Span `2-3,2-9` (`Apr 2023 – Oct 2023`, 7 months) compounds to `+25.8%`.

## 3. Exact Page Layout & Grid Geometry
- `.rtc-page`: `min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--rtc-bg); color: var(--rtc-fg); font-family: var(--font-sans); overflow-x: clip;`
- `.rtc-root`: `width: 480px; max-width: 100%;`
- `.rtc-grid`: `container-type: inline-size; position: relative; display: grid; gap: 4px; grid-template-columns: 32px repeat(12, minmax(0, 1fr)) 52px; user-select: none;`
- **Header row**: empty `<span>` + 12 month initials (`J F M A M J J A S O N D`) + `Year` (`padding-bottom: 4px; text-align: center; font-size: 11px; line-height: 14px; font-weight: 400; color: var(--rtc-muted-fg);`, turns `var(--rtc-fg)` when column matches active `hot.m`).
- **Row labels** (`.rtc-year-label`): `’21`..`’25` (`\u2019` + 2-digit year), `display: flex; align-items: center; justify-content: flex-end; padding-right: 6px; font-family: var(--font-mono); font-size: 11px; line-height: 14px; font-weight: 400; font-variant-numeric: tabular-nums; color: var(--rtc-muted-fg);` (turns `var(--rtc-fg)` when `hot.y === y`).
- **Month cells** (`.rtc-cell-wrap`):
  - Outer `<span>`: `position: relative; display: block; aspect-ratio: 1 / 1; width: 100%; transition: opacity 200ms ease;` (`opacity: 0.35` when dimmed, else `1`).
  - Hit `<button class="rtc-cell-btn" data-return-cell="${y}-${m}">`: `position: absolute; inset: -2px; padding: 0; border: 0; border-radius: 5px; background: transparent; cursor: pointer; outline: none;` (covers half the 4px gap on every side for zero dead space; `:active { transform: scale(0.92); }`, `:focus-visible { box-shadow: 0 0 0 2px var(--rtc-focus); z-index: 6; }`).
  - Visual tile `.rtc-cell-tile`: `pointer-events: none; position: absolute; inset: 2px; display: grid; place-items: center; border-radius: 4px; font-family: var(--font-mono); font-size: 11px; line-height: 1; font-weight: 500; font-variant-numeric: tabular-nums;`
    - Background tint (`RANGE = 8`): `color-mix(in srgb, ${v >= 0 ? 'var(--rtc-up)' : 'var(--rtc-down)'} ${Math.round(Math.min(Math.abs(v) / 8, 1) * 55 + (on ? 24 : 8))}%, transparent)`
    - Text color: `color-mix(in srgb, var(--rtc-fg) ${Math.round(85 + Math.min(Math.abs(v) / 8, 1) * 15)}%, transparent)`
    - Locked span endpoint ring (`isEnd`): `box-shadow: inset 0 0 0 1.5px var(--rtc-fg);`
    - Flush hover ring `.rtc-hover-ring` inside tile (`position: absolute; inset: 0; border-radius: inherit; border: 1.5px solid;`): visible (`opacity: 1`) when `on && !isEnd`, colored `var(--rtc-up)` / `var(--rtc-down)`.
    - Numeric label `<span class="rtc-cell-num">`: rendered ONLY when `Math.abs(v) >= 4` with `String(Math.round(v))` (standard minus sign `-` from `String(Math.round(v))`, e.g. `-4`, `-7`, `-5`, `4`, `5`, `6`, `7`). Hidden by default (`display: none`), shown at `@container (min-width: 424px) { .rtc-cell-num { display: inline; } }`.
- **Year total cells** (`.rtc-year-wrap`):
  - Outer `<span>`: `position: relative; display: block; min-height: 20px; transition: opacity 200ms ease;`.
  - Hit `<button class="rtc-year-btn" data-return-cell="${y}-12">`: `position: absolute; inset: -2px; border-radius: 5px;` (`:active { transform: scale(0.96); }`).
  - Visual tile `.rtc-year-tile`: `pointer-events: none; position: absolute; inset: 2px; display: grid; place-items: center; border-radius: 4px; font-family: var(--font-mono); font-size: 11px; line-height: 1; font-weight: 500; font-variant-numeric: tabular-nums;`
    - Background: `var(--rtc-bg)` when `on`, else `var(--rtc-year-bg)`.
    - Text color: `total >= 0 ? var(--rtc-up-text) : var(--rtc-down-text)`.
    - Text: `${signed(total, 0)}%` (note: `+14%`, `−14%`, `+32%`, `−6%`, `−8%`; wait: `Math.abs(14.48).toFixed(0)` = `14` -> `+14%`!).
    - Box-shadow: `inset 0 0 0 1.5px var(--rtc-fg)` when year-span endpoint, else `inset 0 0 0 1px var(--rtc-border-strong)` when hot, else `none`; plus flush `.rtc-hover-ring` when `on && !isEnd`.

## 4. Interaction State Machine, Physics & Floating Tooltip
- **Entrance & motion**:
  - Diagonal spring entrance (`SPRING_PRESS: k=500, d=30, m=0.6`, `scale 0.6 -> 1`, delay `(y + m) * 20ms`; year cells fade `400ms` at `(y + 13) * 20ms`; `settled` after `860ms`).
  - Fine-pointer hover lift (`@media (hover: hover) and (pointer: fine)` after settled): `scale: 1.15` via `SPRING_PRESS`.
  - Hovering a Year cell (when not anchoring a year span) replays row `y` left-to-right (`scale: 1 -> 1.1 -> 1` over `360ms`, stagger `m * 35ms`).
  - Click state machine: 1st click anchors month (or year) span; moving pointer previews compounded span; 2nd click on same track locks `{start, end}` (keeping tooltip on `end` and both endpoints ringed); 3rd click, clicking `start`, or pressing `Escape` clears selection. Clicking across tracks re-anchors.
  - Dimming (`opacity: 0.35`): month span dims cells outside `[lo..hi]` and years outside `[floor(lo/12)..floor(hi/12)]`; year span dims rows outside `[lo..hi]`; plain hover dims cells not sharing `hot.y` or `hot.m` (crosshair).
  - Full 5×13 arrow-key navigation (`ArrowRight`/`ArrowLeft`/`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`) across all 65 cell buttons.
- **Floating Pill Tooltip** (`.rtc-tooltip-pos` + `.rtc-tooltip`, `role="tooltip"`):
  - `.rtc-tooltip-pos`: `position: absolute; top: 0; left: 0; z-index: 30; pointer-events: none;`.
  - `.rtc-tooltip`: `display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; border-radius: 13px; border: 1px solid var(--rtc-border); background: var(--rtc-bg); padding: 4px 12px; font-family: var(--font-sans); font-size: 12px; line-height: 16px; font-weight: 500; color: var(--rtc-fg); box-shadow: var(--rtc-tip-shadow);`
  - Placement relative to anchor `[data-return-cell="${tip.y}-${tip.m}"]`:
    - Centered horizontally on anchor, clamped to `[8 - gridRect.left, window.innerWidth - 8 - gridRect.left - tipW]`.
    - Vertical: `8px` above the visual tile (`anchorRect.top - gridRect.top + 2 - 8 - tipH`), flipping to `8px` below if viewport top `< 6px`.
    - Rounded pixel translation `translate3d(Math.round(left)px, Math.round(top)px, 0)`.
  - Content (3 inline items with `gap: 6px`):
    1. `.rtc-tip-label` (`color: var(--rtc-muted-fg)`): e.g. `Apr 2023 – Oct 2023` (en-dash `\u2013` with spaces), `Jul 2023`, `2023`, or `2021 – 2023`.
    2. `.rtc-tip-value` (`display: inline-flex; align-items: baseline; font-family: var(--font-mono); font-weight: 500; font-variant-numeric: tabular-nums;`, colored `var(--rtc-up-text)` / `var(--rtc-down-text)`): per-digit vertical rolling `NumberTicker` (`height: 1.1em; line-height: 1.1em; width: 1ch; clip-path: inset(0); transition: transform 350ms cubic-bezier(0.16, 1, 0.3, 1)`), prefix `+` or `−`, 1 decimal place (`+25.8%`).
    3. `.rtc-tip-note` (`color: var(--rtc-muted-fg)`, hidden when empty): `${count} months`, `${count} years`, or `for the year`.

## 5. URL Query Parameters & Capture Target
- `?theme=light|dark`, `?static=1` (skips entrance wave, sets `settled = true`, snaps tooltip/ticker with zero transitions), `?hover=y-m`, `?span=y1-m1,y2-m2`.
- **Preview capture**: `640×400` (`@2x = 1280×800`), light theme, `?span=2-3,2-9&static=1`.
