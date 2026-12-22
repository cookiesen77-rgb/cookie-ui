# Spring Height-Morphing Modal (`beui-morphing-modal`)

Build a standalone single-file HTML/CSS/JS demo (zero frameworks, zero build tools, zero external runtime CDNs or icon libraries) inspired by the beUI Morphing Modal (MIT, © 2026 Saurabh Chauhan): a frosted-backdrop modal dialog that morphs its height smoothly via interruptible spring physics (`SPRING_PANEL`) across three differently sized views (`options`, `access-key`, `recovery`) with `popLayout`-style blur-fade transitions and a full keyboard focus trap.

## 1. Fonts & Theme Tokens
- Load Google Fonts with `preconnect` and `display=swap`:
  - `Inter` weights `400;500;600`
  - `Plus Jakarta Sans` weights `500;600`
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-display: 'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
- Support automatic `prefers-color-scheme` plus explicit URL `?theme=light|dark` override (`data-theme` on `<html>`):
  - **Light** (default):
    - `--bg: #fcfcfc`, `--fg: #0b0b0b`, `--card: #f5f5f5`, `--panel-bg: #fcfcfc`, `--muted-fg: #636363`
    - `--border: rgba(11, 11, 11, 0.08)`, `--border-strong: rgba(11, 11, 11, 0.16)`
    - `--row-bg: rgba(11, 11, 11, 0.04)`, `--row-hover: rgba(11, 11, 11, 0.08)`
    - `--cancel-bg: rgba(11, 11, 11, 0.06)`, `--cancel-hover: rgba(11, 11, 11, 0.10)`
    - `--chip-bg: rgba(252, 252, 252, 0.6)`
    - `--danger: #dc2626`, `--danger-bg: rgba(220, 38, 38, 0.10)`, `--danger-hover: rgba(220, 38, 38, 0.16)`
    - `--primary: #171717`, `--primary-fg: #fafafa`, `--primary-hover: #2c2c2c`
    - `--scrim: rgba(11, 11, 11, 0.14)`, `--focus-ring: #171717`
    - `--shadow-modal: 0 25px 50px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -2px rgba(0, 0, 0, 0.06)`
  - **Dark**:
    - `--bg: #151515`, `--fg: #f2f2f2`, `--card: #1c1c1c`, `--panel-bg: #181818`, `--muted-fg: #949494`
    - `--border: rgba(255, 255, 255, 0.08)`, `--border-strong: rgba(255, 255, 255, 0.16)`
    - `--row-bg: rgba(255, 255, 255, 0.05)`, `--row-hover: rgba(255, 255, 255, 0.09)`
    - `--cancel-bg: rgba(255, 255, 255, 0.07)`, `--cancel-hover: rgba(255, 255, 255, 0.12)`
    - `--chip-bg: rgba(255, 255, 255, 0.04)`
    - `--danger: #f87171`, `--danger-bg: rgba(248, 113, 113, 0.12)`, `--danger-hover: rgba(248, 113, 113, 0.20)`
    - `--primary: #f5f5f5`, `--primary-fg: #151515`, `--primary-hover: #e5e5e5`
    - `--scrim: rgba(0, 0, 0, 0.45)`, `--focus-ring: #f5f5f5`
    - `--shadow-modal: 0 25px 50px -12px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06)`

## 2. Page Layout, Backdrop & Modal Shell
- `.mfm-page`: `min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg); font-family: var(--font-sans); overflow-x: clip;`
- Background trigger stage (`.mfm-stage`, `max-width: 360px; display: flex; flex-direction: column; align-items: center;`):
  - Trigger pill button (`.mfm-trigger`): `height: 40px; padding: 0 20px; border-radius: 9999px; border: 1px solid var(--border-strong); background: var(--card); color: var(--fg); font-size: 14px; line-height: 20px; font-weight: 500;` — text: `Open vault options`.
  - Caption (`.mfm-hint`): `margin-top: 12px; font-size: 12px; line-height: 18px; color: var(--muted-fg); text-align: center;` — text: `Click a row. The modal morphs height to match new content.`
- Backdrop (`.mfm-backdrop`):
  - `position: fixed; inset: 0; z-index: 80; border: 0; padding: 0; background: var(--scrim); backdrop-filter: blur(10px) saturate(140%); -webkit-backdrop-filter: blur(10px) saturate(140%); cursor: pointer;`
- Positioning layer (`.mfm-layer`):
  - `position: fixed; inset: 16px; z-index: 81; display: flex; justify-content: center; pointer-events: none;`
  - `[data-placement="bottom"]` (default): `align-items: flex-end; padding-bottom: 16px;`
  - `[data-placement="center"]`: `align-items: center; padding-bottom: 0;`
- Dialog panel (`.mfm-panel`, `role="dialog"`, `aria-modal="true"`, `tabindex="-1"`):
  - `pointer-events: auto; position: relative; width: 100%; max-width: 384px; overflow: hidden; border-radius: 16px; border: 1px solid var(--border); background: var(--panel-bg); box-shadow: var(--shadow-modal); outline: none;`
  - Inner `.mfm-body`: `position: relative; padding: 20px;` wrapping `.mfm-view-stage` (`position: relative;`).

## 3. Exact 3 Views & Inline SVG Icons
All icons are inline SVGs with `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`.
- Close/Back button (`.mfm-close`): `width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center; border-radius: 9999px; border: 0; background: transparent; color: var(--muted-fg);` (hover `background: var(--cancel-bg); color: var(--fg);`), containing `14×14` X icon (`M18 6 6 18`, `m6 6 12 12`).
- **View 1: `options`** (~234px tall):
  - Header (`margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between;`): `<h2 class="mfm-title-sm">` (`Plus Jakarta Sans`, `16px / 24px`, `font-weight: 500`, `letter-spacing: -0.01em`, `margin: 0`) `Options` + `.mfm-close` (`aria-label="Close"`).
  - Row stack (`display: flex; flex-direction: column; gap: 8px;`), each pill button (`width: 100%; display: flex; align-items: center; gap: 12px; border-radius: 9999px; padding: 12px 16px; border: 0; background: var(--row-bg); color: var(--fg); font-size: 14px; line-height: 20px; font-weight: 500;`):
    1. `16×16` Lock SVG (`rect 18×11 at 3,11 rx=2`, `M7 11V7a5 5 0 0 1 10 0v4`) + `View Access Key` → switches to `access-key`.
    2. `16×16` ScrollText SVG + `View Recovery Phrase` → switches to `recovery`.
    3. `16×16` Trash2 SVG + `Remove Vault` (destructive: `background: var(--danger-bg); color: var(--danger);`, hover `--danger-hover`) → closes modal.
- **View 2: `access-key`** (~331px tall — **preview capture view**):
  - Top bar (`margin-bottom: 12px; display: flex; align-items: flex-start; justify-content: space-between;`): `20×20` Lock SVG (`color: var(--fg)`) on left + `.mfm-close` (`aria-label="Back"`, switches to `options`) on right.
  - Heading `<h2 class="mfm-title-lg">` (`Plus Jakarta Sans`, `20px / 28px`, `font-weight: 500`, `letter-spacing: -0.02em`, `margin: 0`): `Access Key`.
  - Description (`margin: 8px 0 0; font-size: 14px; line-height: 20px; color: var(--muted-fg);`):
    `Your Access Key is used to back up your vault. Keep it secret and secure at all times.`
  - Hairline divider (`margin: 16px 0; border: 0; border-top: 1px solid var(--border);`).
  - Safety checklist (`list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; font-size: 14px; line-height: 20px; color: var(--muted-fg);`), each `<li>` `display: flex; align-items: center; gap: 10px;`:
    1. `16×16` ShieldCheck SVG (`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`, `m9 12 2 2 4-4`) + `Keep your access key safe`
    2. `16×16` ScrollText SVG (`M15 12h-5`, `M15 8h-5`, `M19 17V5a2 2 0 0 0-2-2H4`, `M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3`) + `Don't share it with anyone else`
    3. `16×16` Ban SVG (`circle cx=12 cy=12 r=10`, `m4.9 4.9 14.2 14.2`) + `If you lose it, we can't recover it`
  - Action row (`margin-top: 20px; display: flex; gap: 8px;`):
    - `Cancel`: `flex: 1; height: 40px; border-radius: 9999px; border: 0; padding: 0 16px; background: var(--cancel-bg); color: var(--fg); font-size: 14px; font-weight: 500;` → returns to `options`.
    - `Reveal`: `flex: 1; height: 40px; border-radius: 9999px; border: 0; padding: 0 16px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: var(--primary); color: var(--primary-fg); font-size: 14px; font-weight: 500;`, with `16×16` ScanFace SVG (`M3 7V5a2 2 0 0 1 2-2h2`, `M17 3h2a2 2 0 0 1 2 2v2`, `M21 17v2a2 2 0 0 1-2 2h-2`, `M7 21H5a2 2 0 0 1-2-2v-2`, `M8 14s1.5 2 4 2 4-2 4-2`, `M9 9h.01`, `M15 9h.01`) → returns to `options`.
- **View 3: `recovery`** (~377px tall):
  - Top bar: `20×20` ScrollText SVG on left + `.mfm-close` (`aria-label="Back"`) on right.
  - Heading `<h2 class="mfm-title-lg">`: `Recovery Phrase`.
  - Description: `12 words you can use to restore your vault on any device. Write them down somewhere safe.`
  - 3×4 word grid (`margin-top: 16px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px;`):
    - 12 pill chips (`border-radius: 9999px; border: 1px solid var(--border); background: var(--chip-bg); padding: 6px 10px; font-size: 12px; line-height: 16px; color: var(--fg);`, index `1.`–`12.` in `--muted-fg` with `margin-right: 4px`): `mountain`, `river`, `candle`, `harbor`, `amber`, `violet`, `spring`, `ocean`, `marble`, `thunder`, `willow`, `crystal`.
  - Full-width primary button (`margin-top: 20px; width: 100%; height: 40px;`): `Done` → returns to `options`.

## 4. Spring Height Morph, `popLayout` Swap & Accessibility
- `SPRING_PANEL`: `stiffness = 420, damping = 40, mass = 0.5`; `EASE_OUT = cubic-bezier(0.16, 1, 0.3, 1)`.
- **Open / Close**:
  - Open: backdrop fades `0 -> 1` (`200ms EASE_OUT`); panel springs via `SPRING_PANEL` from `translateY(40px bottom / 20px center)`, `scale(0.97)`, `opacity: 0` to rest.
  - Close: immediately releases pointer interaction (`inert` / `pointer-events: none` on exiting layer & backdrop) and restores focus to opener; backdrop fades out (`150ms EASE_OUT`), panel exits (`180ms EASE_OUT`, `scale(0.98)`).
- **View switch height morph**:
  - Outgoing view is lifted `position: absolute; top: 0; left: 0; right: 0; pointer-events: none; inert` (`popLayout`) and animates `opacity 1 -> 0`, `translateY(0 -> -8px)`, `blur(0 -> 4px)` over `160ms EASE_OUT`, then is removed.
  - Incoming view mounts in flow, panel natural target height is measured, and `panel.style.height` springs continuously from live height/velocity via `SPRING_PANEL` (clearing explicit `height` once settled); incoming view animates `opacity 0 -> 1`, `translateY(8px -> 0)`, `blur(4px -> 0)` over `240ms EASE_OUT`.
- Press feedback: buttons scale `0.97` on `:active` (`120ms EASE_OUT`).
- Accessibility: background stage gets `inert` while open; `aria-labelledby` dynamically tracks active view's `<h2>`; `Tab`/`Shift+Tab` wraps inside active view's focusables; switching views focuses first control of new view; `Escape` (with `isComposing` guard) closes; backdrop closes only when both `pointerdown` and `pointerup` land on backdrop with `< 6px` movement; `:focus-visible` shows `2px solid var(--focus-ring)` with `2px` offset.
- `prefers-reduced-motion: reduce`: disables spring travel, scale, translateY, and blur; uses `180ms` opacity fade and instant height swap.

## 5. Deterministic URL Parameters
- `?theme=light|dark`: forces theme.
- `?view=options|access-key|recovery`: opens directly in that view.
- `?placement=bottom|center`: sets modal vertical alignment (default `bottom`).
- `?static=1`: skips entrance/morph animation and settles immediately.
- Preview capture state: `640×400` (`@2x = 1280×800`), light theme, `?view=access-key&placement=center&static=1`.
