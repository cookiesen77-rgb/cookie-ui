# Arc-Flight Card Dealer & Fanning Hand (`beui-card-dealer`)

Build a standalone single-file HTML/CSS/JS demo (zero frameworks, zero build tools, zero external runtime CDNs or images) inspired by the beUI Card Dealer interaction (MIT, © 2026 Saurabh Chauhan): a 52-card table with a face-down deck, a fanned hand, and an angled discard pile where cards stay mounted and fly along upward quadratic arcs with in-flight 3D Y-flips.

## 1. Fonts & Theme Tokens
- Load Google Fonts with `preconnect` and `display=swap`:
  - `Inter` weights `400;500;600`
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
- Support automatic `prefers-color-scheme` plus explicit URL `?theme=light|dark` override (`data-theme` on `<html>`):
  - **Light** (default):
    - `--bg: #fcfcfc`, `--fg: #0b0b0b`, `--card: #f5f5f5`, `--muted-fg: #636363`
    - `--border: rgba(11, 11, 11, 0.08)`, `--border-strong: rgba(11, 11, 11, 0.14)`
    - `--primary: #171717`, `--primary-fg: #fafafa`, `--primary-hover: #2c2c2c`, `--secondary-hover: #ececec`, `--focus-ring: #171717`
  - **Dark**:
    - `--bg: #151515`, `--fg: #f2f2f2`, `--card: #1c1c1c`, `--muted-fg: #8c8c8c`
    - `--border: rgba(255, 255, 255, 0.08)`, `--border-strong: rgba(255, 255, 255, 0.14)`
    - `--primary: #f5f5f5`, `--primary-fg: #151515`, `--primary-hover: #e5e5e5`, `--secondary-hover: #262626`, `--focus-ring: #f5f5f5`
- **Playing card fixed surfaces** (identical in light and dark themes):
  - Face: `background: #ffffff`, `border: 1px solid rgba(0, 0, 0, 0.10)`, `border-radius: 12px`, `padding: 8px`, `box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.35)`.
  - Suits colors: spades (`♠`) & clubs (`♣`) `#171717`; hearts (`♥`) & diamonds (`♦`) `#f43f5e`.
  - Back: `background: #262626`, `border: 1px solid rgba(255, 255, 255, 0.20)`, `border-radius: 12px`, `padding: 6px`, `box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.35)`.
  - Back inner hatch span: `width: 100%; height: 100%; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.25); background: repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.12) 0 5px, transparent 5px 10px);`.
  - Buried-card shadow suppression: suppress `box-shadow` (`box-shadow: none`) on buried deck cards (`0 < slot < deck.length - 1`) and deep pile cards (`slot < pile.length - 3`) so stacked shadows never multiply into a heavy halo.

## 2. Page Layout & Exact Geometry
- `.cdl-page`: `min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 16px; background: var(--bg); color: var(--fg); font-family: var(--font-sans); overflow-x: clip;`
- `.cdl-wrap`: `display: flex; flex-direction: column; align-items: center; gap: 16px; width: 100%; max-width: 576px;`
- `.cdl-table` (`<section aria-label="Card table. Select a card in your hand to play it.">`):
  - `position: relative; isolation: isolate; width: 100%; height: 320px; touch-action: manipulation; user-select: none;`
- Card size & constants:
  - `CARD_W = 84`, `CARD_H = 120`, `EDGE = 16`, `SPREAD = 46`, `ANGLE = 5`, `MAX_FAN_ANGLE = 40`, `MAX_FAN_DROP = 26`, `FAN_DROP = 2.2`, `HOVER_LIFT = 18`, `HOVER_PUSH = 14`, `HAND_LIMIT = 13`.
- Each card element (`.cdl-card`, `position: absolute; top: 0; left: 0; width: 84px; height: 120px; transform-origin: 50% 50%;`):
  - `.cdl-perspective` (`width: 100%; height: 100%; perspective: 800px;`)
    - `.cdl-flipper` (`position: relative; display: block; width: 100%; height: 100%; transform-style: preserve-3d;`)
      - `.cdl-face` (`position: absolute; inset: 0; backface-visibility: hidden; display: flex; flex-direction: column; justify-content: space-between;`)
        - Top corner: flex column `align-items: flex-start`, `font-size: 14px; font-weight: 600; line-height: 1; letter-spacing: -0.02em;` containing rank string + `<span class="cdl-corner-suit">` (`font-size: 12px; line-height: 1; margin-top: 1px;`).
        - Center pip: `align-self: center; font-size: 30px; line-height: 1; transform: translateY(-0.5px);` showing the suit glyph.
        - Bottom corner: identical corner stack with `transform: rotate(180deg)`.
      - `.cdl-back` (`position: absolute; inset: 0; backface-visibility: hidden; transform: rotateY(180deg);`) containing `.cdl-back-pattern`.
  - Overlay `<button class="cdl-hit">` (`position: absolute; inset: 0; border: 0; background: transparent; border-radius: 12px; cursor: pointer;`), visible (`!hidden`) ONLY when `card.zone === 'hand'`, `aria-label="${rankName} of ${suitKey}"`, `:focus-visible` shows `box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px var(--focus-ring)`.
- Controls bar (`.cdl-controls`, `display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px;`):
  - Five `32px`-tall pill buttons (`padding: 0 12px; border-radius: 9999px; font-size: 12px; line-height: 16px; font-weight: 500;`):
    1. `Deal` (primary) — deals 1 card from deck top; disabled when `deck.length === 0 || hand.length >= 13`.
    2. `Deal 3` (primary) — deals up to 3 cards from deck top; disabled when `deck.length === 0 || hand.length >= 13`.
    3. `Sort` (secondary) — sorts hand by `suit` ascending then `rank` ascending; disabled when `hand.length < 2`.
    4. `Shuffle` (secondary) — shuffles hand order; disabled when `hand.length < 2`.
    5. `Collect` (secondary) — shuffles all non-deck cards back into `deck`; disabled when `deck.length === 52`.
  - Secondary buttons: `background: var(--card); color: var(--fg); border: 1px solid var(--border);` (hover `var(--secondary-hover)` + `var(--border-strong)`).
  - Active press state: `transform: scale(0.97)` (`120ms cubic-bezier(0.16, 1, 0.3, 1)`). Disabled: `opacity: 0.42; cursor: not-allowed;`.

## 3. Deterministic Deck, Seed & Zone Pose Formulas
- Build the 52-card deck by iterating `SUITS = [{key:'spades', symbol:'♠', red:false}, {key:'hearts', symbol:'♥', red:true}, {key:'clubs', symbol:'♣', red:false}, {key:'diamonds', symbol:'♦', red:true}]` outer and `RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K']` inner (`id = "${rank}-${suit.key}"`), then shuffle deterministically with `seed = 7`:
  ```js
  function shuffleSeeded(items, seed) {
    const out = items.slice();
    let state = seed >>> 0;
    for (let i = out.length - 1; i > 0; i--) {
      state = (state * 1103515245 + 12345) % 2147483648;
      const j = state % (i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  ```
- Stable per-card pile tilt:
  ```js
  function pileTilt(id) {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
    return ((Math.abs(hash) % 17) - 8) * 1.1;
  }
  ```
- Exact zone pose formulas given table `width` and `height` (`320px`):
  - **Deck** (`slot = 0..deck.length-1`): `depth = Math.min(slot, 6) * 0.6`, `x = 16 - depth`, `y = 16 - depth`, `rotate = 0`, `faceDown = true` (`rotateY = 180deg`), `z = slot`.
  - **Pile** (`slot = 0..pile.length-1`): `x = width - 84 - 16`, `y = 16`, `rotate = pileTilt(card.id)`, `faceDown = false` (`rotateY = 0deg`), `z = 400 + slot`.
  - **Hand** (`slot = 0..hand.length-1`, `count = hand.length`):
    - `offset = slot - (count - 1) / 2`
    - `edge = Math.max((count - 1) / 2, 1)`
    - `reach = offset / edge`
    - `tilt = Math.min(5 * edge, 40)`
    - `drop = Math.min(2.2 * edge * edge, 26)`
    - `room = Math.max(0, width - 84 - 32)`
    - `step = count > 1 ? Math.min(46, room / (count - 1)) : 0`
    - `push = hoveredSlot < 0 || slot === hoveredSlot ? 0 : Math.sign(slot - hoveredSlot) * 14`
    - `x = width / 2 - 42 + offset * step + push`
    - `y = height - 120 - 16 + reach * reach * drop - (slot === hoveredSlot ? 18 : 0)`
    - `rotate = reach * tilt`, `faceDown = false`, `z = slot === hoveredSlot ? 300 : 100 + slot`.
- Keep DOM order synchronized to `[...deck, ...hand, ...pile]` so keyboard `Tab` moves cleanly left-to-right across hand cards.

## 4. Arc-Flight Springs, Interaction & Reduced Motion
- Single `requestAnimationFrame` loop with 4ms sub-stepping integrates:
  - `FLIGHT` (`k = 220, d = 23.5, m = 1`) for cross-zone moves + upward quadratic Bézier bow (`strength = -0.35`, perpendicular control point above chord in both directions) + 3D `rotateY` flip (`180deg ↔ 0deg`) + stagger (`Math.min(45, 600 / (movers - 1))` ms).
  - `HOP` (`k = 380, d = 30, m = 1`) with `strength = -0.30` for intra-hand slot hops (Sort/Shuffle), and straight spring (`strength = 0`) for hover lift/push.
  - Every move starts from the card's current rendered `(curX, curY, curRot, curRotY)` so mid-flight interruptions redirect smoothly without jumping.
- Hover gating: pointer lift/push only activates when `matchMedia('(hover: hover) and (pointer: fine)')` and `pointerType === 'mouse'`; keyboard `focus` on a hand card also lifts/pushes it.
- Clicking a hand card plays it to the discard pile (and shifts keyboard focus to the neighboring hand card when triggered via keyboard).
- `ResizeObserver` on `.cdl-table` recalculates layout instantly on resize so `scrollWidth <= clientWidth` at every viewport (including `390×844`).
- `prefers-reduced-motion: reduce`: disables arc flight, 3D spin, and button press scale; updates poses instantaneously.

## 5. Initial State & Deterministic URL Parameters
- Without setup query parameters: mounts all 52 cards in `deck`, then deals top 5 cards (`deck.slice(-5).reverse()`) to `hand` after `400ms`.
- Query parameters:
  - `?theme=light|dark`: forces theme.
  - `?static=1`: skips initial delay and settles all transforms immediately.
  - `?dealt=N`: deals `N` cards (`0..13`, default `5` if `?static=1`) to `hand`.
  - `?played=M`: draws `N + M` from deck top (`deck.slice(-(N + M)).reverse()`), placing the first `M` cards into `pile` and the remaining `N` cards into `hand`.
  - `?hover=I`: sets hovered hand index `I` (0-based).
  - `?sorted=1`: sorts the initial hand by suit and rank.
- Preview capture state: `640×400` (`@2x = 1280×800`), light theme, `?dealt=5&played=2&hover=2&static=1`.
