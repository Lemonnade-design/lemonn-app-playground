# Flow: Brokerage rewards (`rewards`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `c56598f` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

First-login reward (₹0 brokerage on 100 orders), Lemonn vs other brokers, and the brokerage waiver — eight versions of the Brokerage page.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/rewards · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/rewards.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|
| `rewards-01` | Welcome reward (first login) | — | — | Shown once, on the first login, for the reward given (setting Reward, also beside the phone): ₹0 on 100 orders (problem 1) or the ₹10,000 brokerage waiver (problem 2). Animated: the dark pass rises in, sparks burst once, the figure drops / counts into place, a sweep crosses the pass, the lines under it arrive one by one; tap the pass to replay. Free orders: Centred: “Welcome to Lemonn”, “Your next 100 orders are on us”, a huge ₹0 brokerage, “Worth ₹2,000 · 100 orders”, Lemonn ₹0 | Other brokers ₹2,000 under a hairline, one line of body (it applies on its own, nothing to activate). Claim now (the one action) → the Brokerage page (rewards-02); Skip (ghost, top right) closes it. Edge to edge: status bar and header see-through. |
| `rewards-02` | Brokerage · rewards page | — | — | The two rewards and the comparison on one page, in eight versions (setting “Version”, also beside the phone): V1 Wallet pass · V2 Balance first · V3 Comparison-led · V4 Receipt · V5 Meter · V6 Stacked passes · V7 Editorial · V8 Toggle. Every version: free orders (88 of 100 left, worth ₹2,000) → brokerage on 100 orders, ₹0 vs ₹2,000 → the waiver (₹9,860 left of ₹10,000, 50% off each order, starts after the free orders); then Recent orders and the terms; dock: See it on an order → rewards-03. |
| `rewards-03` | Brokerage · order charges (waiver applied) | — | — | See it on an order: a sheet over the page with one order’s charges once the free orders are used — Brokerage ₹20, Brokerage waiver (50%) −₹10, Brokerage you pay ₹10, Taxes & exchange charges ₹8.42, Total ₹18.42 — and the waiver left after it (₹9,850). Got it closes it. |

## Spec (README.md)


Two brokerage rewards and the page that explains them. No Figma yet (8 Dec 2026): designed in code, eight versions of
the main page to choose from (setting **Version**, also beside the phone and as a quick switch on a phone).

### The rewards (data.ts)

1. **Free orders** — on the first login: ₹0 brokerage on the next 100 orders, worth ₹2,000 (100 × ₹20). Sample: 12
   used, 88 left, ₹240 saved, valid till 31 Mar 2027.
2. **Brokerage waiver** — ₹10,000 that can't be redeemed or withdrawn. It pays 50% of each order's brokerage (₹10 of
   ₹20) and the ₹10 comes off the balance. Sample: ₹140 used, ₹9,860 left (≈ 986 orders).
3. **Order of use** — free orders first; the waiver only once they're used. Taxes and exchange charges (STT, exchange,
   SEBI, stamp duty, GST) are never waived.
4. **Comparison** — brokerage on the same 100 orders: ₹0 on Lemonn vs ₹2,000 at a flat ₹20 per order elsewhere, with
   the basis stated ("a common discount-broker rate").

### Screens

| id | screen | what it shows |
|---|---|---|
| rewards-01 | Welcome reward (first login) | For the reward given — setting **Reward** (also beside the phone): **₹0 on 100 orders** (problem 1) or **₹10,000 brokerage waiver** (problem 2). See *The welcome moment* below. Dock: **Claim now** (the one action) → rewards-02. **Skip** (ghost) top right. Edge to edge: the status bar, header and dock are see-through, the lime wash runs up behind them. |
| rewards-02 | Brokerage · rewards page | Per version (below), then Recent orders (each "Free" or "−₹10") and the terms. Dock: See it on an order. |
| rewards-03 | Brokerage · order charges | Sheet over rewards-02: one order once free orders are used — Brokerage ₹20 · Brokerage waiver (50%) −₹10 · Brokerage you pay ₹10 · Taxes & exchange charges ₹8.42 · Total ₹18.42; "Waiver left after this order: ₹9,850". Got it. |

### The welcome moment (rewards-01)

A dark pass that stays dark in light and dark mode (`--app-rewards-pass`, Apple Wallet's black pass), white text, the
brand lime. Under it, what the reward means; one line of body.

- **₹0 on 100 orders:** "Your next 100 orders are on us"; the pass: Free orders · "100 orders" chip · the price
  in sequence — **₹20** rises in first, big and white, where the price sits (0.6 s); a line strikes through it
  (1.15 s); it shrinks to Heading/20 and slides right beside the price, fading (1.5–2.1 s); then the lime **₹0**
  springs into the big spot (1.9 s). The ₹20 stays there, small and struck · "brokerage per order" · Worth ₹2,000 (counts up) · Valid till 31 Mar 2027.
  Under it, "Brokerage on your next 100 orders" as a two-column table (radius 16, a hairline between): Lemonn ₹0
  (green) | Other brokers ₹2,000 (grey). Body: applies on its own; taxes and exchange charges still apply.
- **₹10,000 brokerage waiver:** "Half your brokerage, on us"; the pass: Brokerage waiver · "50% off each order" chip ·
  **₹10,000** counting up from ₹0 · "brokerage waiver" · "Pays ₹10 of every ₹20 brokerage". Under it, "On your next
  order": Brokerage ₹20 · From your waiver −₹10 · You pay ₹10. Body: the ₹10 comes from the waiver until it runs out;
  can't be withdrawn or redeemed.

**Celebration (both rewards):** as the screen opens, 44 bits of confetti — strips and dots in the brand lime, gold,
green, blue and purple — fall from the top across the whole screen, swaying and turning, and fade out (1.8–3 s each,
starting within 0.5 s). Never in the way of a tap.

**Claim now: the card goes into a folder.** The text and the lines under the card fade out; the open folder
rises in behind the card; the card lifts a little, then shrinks down into the folder's lower half; the cover swings
shut over it on the middle hinge; a lime tick pops onto the closed folder and draws itself (1.1–1.7 s); a second
confetti burst; the eyebrow becomes "Reward claimed" and the title "Your free brokerage for the next 100 orders is
active" (or "Your ₹10,000 brokerage waiver is active"), both coming into focus; the button becomes **Complete KYC** →
KYC (kyc-01). Tapping the card plays the welcome again from the start.

**Card look · Reward coin · 3D ₹** (from the user's "You won £10" reference): the dark pass with a lime hairline and
a soft green glow; the label in lime capitals; the figure in lime; on the right a 3D lime ₹ coin (a face, a back and
eight edge discs, so it has thickness when it turns) in a blurred lime-green glow with four sparkles. Motion: the glow
blooms, the coin spins in two and a half turns and lands with a small bounce, then floats and sways in 3D, a glint
crossing its face every few seconds; the sparkles twinkle in turn; the card's lime glow breathes. The chip makes way
for the coin. L3 gap: no coin / 3D object.

**Page layout (savings)** (setting, also beside the phone; design ask 8 Dec: "show savings in a better way"):
the same information told five more ways under the greeting "Hey Rohan, welcome to Lemonn" (`screens/Layouts.tsx`,
numbers from `savingsPlan` in data.ts — free orders ₹0 vs ₹20, ₹2,000 saved; waiver ₹10 vs ₹20, ₹1,000 saved on
100 orders). P0 is the first welcome (card + table + body line).
- **P1 · Versus tiles**: Other brokers (grey, its ₹2,000 counting up, then struck) vs Lemonn (lime-washed, raised,
  popping in), a black VS coin between; a green "You save ₹2,000 on your next 100 orders" line.
- **P2 · Savings bars**: two bars over 100 orders — Other brokers fills its track; Lemonn fills only what it costs
  (none, or half) and the rest of its track is the saving, hatched lime, "Save ₹2,000".
- **P3 · Receipt + stamp**: the 100 orders as a bill with a torn edge — Brokerage 100 × ₹20 ₹2,000, the reward
  −₹2,000, You pay ₹0 (counting down) — and a round SAVED ₹2,000 stamp pressed on.
- **P4 · 100-order grid**: 20 × 5 dots, one per order, filling lime in a diagonal wave (the waiver: half of each dot),
  "₹2,000 saved" counting with it.
- **P5 · Savings hero**: "You save ₹2,000" as the page's hero above the card, then the two per-order prices under it.
The Savings (S1–S4) setting applies to P0 only. On Claim now the savings section fades with the text.

**Intro** (setting, also beside the phone): **Card rises in** (the default, above) or **Envelope unfolds (E7)** — the
page opens on the sealed E7 envelope (silver on off-white, grey inside, the green seal with the white tick): it pops in
small (0.2–0.8 s); the seal lifts off (1.05–1.4 s); the top flap opens up on the grey inside (1.15–1.7 s); the front
clears and the card rises out of it, growing to full size (1.65–2.45 s), while the back sinks away (1.8–2.2 s); then
the usual reveal (figure, sparks, text), 0.8 s later than with the card rising in. Claim now then plays whichever
claim animation and envelope are picked. Reduced motion: no envelope, the card in place.

**Replay welcome** (a ↻ button in the settings and beside the phone) plays rewards-01 again from the start.

**Claim animation** (setting, also beside the phone) picks what Claim now plays: **Into the folder** (above, the
default) or **Into an envelope · seal** (from the user's Airbnb reference). Envelope, 0 = the tap: the text and the
lines under the card fade out (0–0.3 s); an open envelope (Lemonn lime paper: back, front pocket, flap) rises in from
below, its pocket coming up over the card's lower half while the card lifts a touch and tips back in 3D (0.15–0.9 s);
card and envelope shrink together to 70% (0.55–1.35 s), the card's top half still showing above the pocket; the flap,
standing open above the envelope, swings down over the card (1.05–1.7 s); a lime seal pops onto the flap's tip and
its tick draws (1.65–2.3 s); a second confetti burst; "Reward claimed" and the new title come into focus (1.9 s); Complete KYC
rises (2.2 s). Then the sealed envelope sways slowly in 3D. The card keeps its look (flat or titanium 3D) all the way in.

**Envelope** (setting, shown with the envelope claim): paper, not UI — it keeps its colours in light and dark mode.
- **E1 · Ivory, gold depth** (default): off-white paper, warming to a soft gold toward the folds and inside; lime seal.
- **E2 · Gold-foil lining**: the same ivory outside, a gold-foil lining inside (the back and the flap's underside);
  a gold seal.
- **E3 · Classic V flap**: off-white paper merging into silver toward the folds, lined with gold foil inside (seen while
  the flap is open), a pointed flap deepening to silver at its point, and a V-topped pocket (the card shows in the V);
  a filled green seal (64) at the point with a large white tick.
- **E4 · Noir & gold**: a charcoal envelope with gold edges and a gold lining; lime seal (goes with the titanium card).
- **E5 · Burst envelope · green** / **E6 · Burst envelope · gold**: the Stocks reward sheet's envelope (V4 · Burst), with
  this flow's card going into it — a dark inside, a pocket of three folded flaps (left, right, bottom, each shaded
  toward its fold), a pointed top flap casting its shadow on them; in success green, or the gold card's brushed metal
  (`--app-gold-metal`); the filled green seal with the white tick on the flap's point. (Copied, not imported: a flow
  never imports from another.)
- **E7 · Wrap (burst in reverse) · silver**: the Burst envelope assembling round the card — its burst played backwards.
  The card shrinks to envelope size (0–0.6 s); the back grows in behind it (0.35 s); the left, right and bottom flaps
  fly in from where Burst throws them, one after another (0.55–1.2 s), landing with a slight overshoot; the top flap
  snaps down (0.95–1.45 s); the green seal pops (1.45 s) and its white tick draws. Classic V colours (off-white merging
  into silver), grey inside — no gold.
- **E8 · Wrap · ivory gold**: E7 in ivory and gold.
- **E7 / E8 depth** (from the user's PalmPay Wealth reference): the pieces are drawn in SVG, not clip-paths — rounded
  folds, a bell-shaped front pocket, each piece deepening toward its fold, a glowing rim along the pocket's curve and the
  flap's edges, the pocket's soft shadow on the side flaps and the flap's on the pocket, a soft inner shadow at the top
  of the inside. With Intro "Envelope unfolds", E8 picked plays the intro in ivory gold too.

**Opening sweep (~1.4 s, from the user's 1080x1350 reference):** as the page opens, one soft, heavily blurred band of
lime (a touch of green at its heart) rises from the bottom of the whole screen to off the top in one even, linear move
(1.5 s, same speed throughout, fading in at the start and out at the end) — a single smooth gradient, no separate blobs; it leaves a light lime tint at the top of the screen, fading
down, behind the content. The eyebrow and title then come into focus (from
blurred and faint to sharp), and the card intro starts.

**Card look — setting "Card look" (also beside the phone):**
- **Flat pass** (default) — the dark pass.
- **Titanium · 3D** — the card made physical: a body with thickness (a stacked edge under it) and a deep, soft
  shadow; a slow silver shimmer gliding across it; embossed figures; its content lifted 18
  above the surface so it parallaxes as the card tilts; a wider idle sway (5–6°). No chip, no brushed-metal lines.
  (Silver, Lime metal and Frosted glass were tried and removed, 8 Dec.)

**Savings — setting "Savings (free orders)" (also beside the phone; free-orders reward only):** the point of the
reward is what the next 100 orders save — ₹20 brokerage × 100 orders = ₹2,000.
- **Not shown** (default) — "Worth ₹2,000" in the card's foot.
- **S1 · Equation in the card** — the foot reads "₹20 × 100 orders = ₹2,000 saved" (the saving counting up, in the
  figure colour).
- **S2 · Badge** — a solid "Save ₹2,000" badge in the card's corner (in place of "100 orders"), "Total worth ₹2,000"
  (counting up) in the foot.
- **S3 · Saving as the hero** — the card leads with "You save ₹2,000" (counting up), "on your next 100 orders · ₹20 × 100
  orders"; the foot "₹0 brokerage · was ₹20 per order".
- **S4 · Strip under the card** — a light-green strip before the comparison: "You save ₹2,000" big on the left,
  "₹20 × 100 orders / on your next 100 orders" on the right.

**Card entry:** as the sweep clears, the card comes in smoothly — rising 24, growing from 96% and coming into focus
from a slight blur (0.9 s, decelerating). Once in, it **floats** (a slow 3D sway) and **tilts toward the finger or
cursor** with a soft sheen following. (The Envelope · Apple Card intro and the 3D rise were archived on 8 Dec; the
folder now only appears for Claim now.)

**Motion (once, ~2.4 s):** eyebrow and title rise (0–0.5 s) → the card intro above → a soft lime glow breathes in behind it → 12 sparks (lime, gold, grey) burst once from behind it
(0.38–1.3 s) → ₹0 lands and the ₹20 beside it is struck through or counts up (₹0 → ₹10,000, ease-out, 1.4 s) → a light sweep crosses the
pass (1.1–2 s) → the lines under it arrive 120–160 ms apart → the body. **Tap the pass to play it again.** Reduced
motion: no animation, everything in place.

### The eight versions of rewards-02

**Restart (prototype only):** a small black translucent pill floats above the dock — a restart icon and "Restart".
A tap starts the flow again from the welcome reward (rewards-01); drag it anywhere and it stays there until a reload.

Same information order in all: what you have now (free orders) → what it's worth against others → what comes next
(the waiver). One action at the foot. They differ in how the three are drawn.

- **V1 · Wallet pass** (Apple Wallet) — the free orders as a dark pass (₹0 in brand, "88 of 100 left · Worth ₹2,000", a
  thin progress line), the waiver as a light pass under it; the comparison as two hairline rows.
- **V2 · Balance first** (Coinbase) — one centred number, "88 of 100" free orders, then the waiver and both brokers as
  plain list rows with their figures right-aligned.
- **V3 · Comparison-led** (Linear) — "Brokerage on 100 orders" and two bars on one scale (₹0 a sliver, ₹2,000 full);
  the rewards follow as two stats.
- **V4 · Receipt** (Notion) — what the rewards do to one order's bill: Now (₹20 − ₹20 = ₹0) and After free orders
  (₹20 − ₹10 = ₹10).
- **V5 · Meter** (Arc) — the 100 free orders as a 25 × 4 field of small dots (used ones grey), the waiver as one bar
  of what's left; the comparison in one sentence.
- **V6 · Stacked passes** (Wallet's stack) — two passes stacked, the free orders in front and the waiver's edge behind;
  a tap swaps them (hint under the stack).
- **V7 · Editorial** — no cards: three short statements in large type split by hairlines ("₹0 brokerage on your next
  88 orders." · "₹0 here, ₹2,000 elsewhere." · "₹9,860 then pays half of each order's brokerage.").
- **V8 · Toggle** (Notion's segmented switch) — Lemonn · Other brokers flips one big figure (₹0 ↔ ₹2,000); the two
  rewards as one grouped card under it.

### Rules

- Brokerage only; taxes and exchange charges always apply — said in the comparison's basis, the order sheet and the terms.
- The waiver is never shown as cash: no "withdraw", no wallet balance styling next to money you own; "Can't be
  withdrawn or redeemed" in the terms.
- The other-broker figure is a stated basis (flat ₹20 per executed order), not a named broker.
- One accent: the brand on ₹0 (V1, V3 bars, V5 dots); success green only for what's saved / covered.

### L3 gaps

- No display size above Heading/36: the welcome figure is Heading/36 at 1.6× (Welcome.module.css).
- No spring easing token: the pass and ₹0 land with a local overshoot curve.
- No perspective / 3D tokens: the card's 900 px perspective and tilt angles are local.
- No fixed-dark "pass" surface: `--app-rewards-pass` / `-pass-text` / `-lime` in local-tokens.css name L3 base colours.
- No paper / envelope colours: the claim envelopes mix L3 white, gold and charcoal (Welcome.module.css).
- No segmented "dot meter" or stacked-card component: V5's dots and V6's stack are local (L3 tokens only).

### Changelog

- 2026-12-08 — The floating filters beside the phone are dropdowns (`floatPicker: 'dropdown'`), so they all fit.
- 2026-12-08 — E7 Wrap gets soft depth (SVG pieces: bell pocket, glowing rims, soft shadows); new E8 · Wrap · ivory gold.
- 2026-12-08 — New setting Page layout (savings): P1 Versus tiles, P2 Savings bars, P3 Receipt + stamp, P4 100-order
  grid, P5 Savings hero (P0 = the first welcome). Greeting "Hey {name}, welcome to Lemonn" on P1–P5.
- 2026-12-08 — New card look Reward coin · 3D ₹: the dark card with a 3D lime ₹ coin on the right, glow and sparkles,
  the coin spinning in, then swaying and glinting.
- 2026-12-08 — New setting Intro: Envelope unfolds (E7) — the sealed silver envelope comes in first, opens and the
  card rises out of it; the claim then plays as picked.
- 2026-12-08 — Envelope E7 · Wrap: the Burst envelope's pieces fly in and wrap the card (the burst in reverse), silver
  on off-white with a grey inside. New ↻ Replay welcome button in the settings and the floating filters (web view).
- 2026-12-08 — Envelope E5 / E6: the Stocks V4 · Burst envelope (green / brushed gold) as claim envelopes. Fix: the open
  flap's inside face was drawn upside down (its point toward the hinge); it is now mirrored, so every flap opens the
  right way up.
- 2026-12-08 — E3 Classic V: gold-foil lining inside (from E2); the seal is filled green (surface/accent-success) with a
  larger white tick (seal 64, tick 40). Fix: the flap no longer fades in with opacity (that flattened its 3D, so the open
  flap showed its outside, not the lining) — it now folds as a real 3D flap.
- 2026-12-08 — E3 Classic V is silver on off-white (was gold), with a silver seal and a green tick. Every envelope's
  shadow is softer (a faint contact shadow + a wide, light one) and the card's own shadow fades as it goes in. The flap
  folds in one smooth in-out motion (850 ms, wider perspective), after the shrink has finished.
- 2026-12-08 — The claim envelope is off-white with a golden depth (was lime); new setting **Envelope** with four styles:
  E1 Ivory · gold depth, E2 Gold-foil lining, E3 Classic V flap, E4 Noir & gold.
- 2026-12-08 — After Claim now the button reads **Complete KYC** (was Done) and opens KYC (kyc-01).
- 2026-12-08 — Brokerage page (rewards-02/03): a floating, draggable **Restart** pill (black translucent, like the F&O
  one; `components/RestartPill`) starts the flow again from the welcome reward (rewards-01). Prototype only.
- 2026-12-08 — New setting Claim animation: Into the folder (as before) or Into an envelope · seal (Airbnb-style:
  the card slides into a lime envelope, the flap closes, a tick seal draws, then the envelope sways in 3D).
- 2026-12-08 — The counting figure (₹10,000 waiver; the S3 saving) is smaller: 1.2× Heading/36 (was 1.6×, like the ₹0).

- 2026-12-08 — S2 badge: the card's foot reads “Total worth ₹2,000”.

- 2026-12-08 — Titanium card's shimmer is silver (a cool-white band), no green / gold.

- 2026-12-08 — Card look: only Flat pass and Titanium · 3D (Silver, Lime metal, Frosted glass removed); titanium without the brushed-metal lines.

- 2026-12-08 — Card looks: Titanium, Silver, Lime metal (3D) and Frosted glass; the chip removed. New Savings setting (S1 equation, S2 badge, S3 hero, S4 strip) showing ₹20 × 100 orders = ₹2,000 saved.

- 2026-12-08 — New Card look setting: Real card · 3D (thickness, deep shadow, brushed metal, chip, holographic shimmer, content lifted in 3D, wider sway) next to the Flat pass.

- 2026-12-08 — The sweep moves bottom → top linearly (constant speed, one GPU-moved layer), no linger or speed changes.

- 2026-12-08 — Envelope intro (and the Card intro setting) removed: the card fades up into focus as the sweep clears. The sweep is one smooth blurred lime band (was two blobs); the top tint a smooth linear fade.

- 2026-12-08 — Claim now plays the intro in reverse: the card goes back into the folder, the cover shuts, a tick draws on it, confetti, “Your free brokerage for the next 100 orders is active”, Done.

- 2026-12-08 — Welcome edge to edge: status bar, header and dock see-through (the lime wash behind them, no hairlines); Skip as a ghost button instead of ✕.

- 2026-12-08 — Opening sweep (lime / green wash bottom → top, a tint left at the top, title blurs into focus) before the card. Envelope intro redone to match the Apple Card recording: a grey folder whose cover flips open on the middle hinge to show the colours, the card lifting out of the lower half and growing.

- 2026-12-08 — New Card intro setting: Envelope · Apple Card (the card pulled out of an opening envelope, as in the user's recording) next to Wallet · 3D rise.

- 2026-12-08 — Welcome card intro like Apple Wallet: rises from below tipped back in 3D, swings upright and settles; then floats, tilts to the pointer with a moving sheen.

- 2026-12-08 — Welcome: one action, Claim now; See how it works archived.

- 2026-12-08 — Free-orders pass: the user sees ₹20 first (big), it's struck, shrinks to the right, then ₹0 comes in.

- 2026-12-08 — Welcome: ₹0 big with the ₹20 small and struck through beside it; the comparison is a Lemonn | Other brokers table again; confetti falls across the screen on both rewards.

- 2026-12-08 — Welcome reward for either reward (setting Reward: ₹0 on 100 orders / ₹10,000 brokerage waiver), now an animated reveal: a dark pass rising in, sparks, ₹20 → ₹0 or the waiver counting up, a sweep, staggered lines; tap to replay.

- 2026-12-08 — Flow added: welcome reward, Brokerage page in eight versions, order charges sheet.


## Source — this flow

### `src/flows/rewards/components/RestartPill.module.css`

```css
/* The prototype pill (RestartPill.tsx): small, black translucent (surface/inverted at 72%, the page blurred under it),
   a restart icon and "Restart" in white Label/12 — floating at the right above the dock (or where it was dragged).
   Under every sheet (and its scrim). Same look as the F&O Positions pill. */
.pill {
  position: absolute;
  right: var(--l3-spacing-16);
  bottom: calc(var(--l3-size-128) + var(--l3-spacing-16)); /* clear of the dock */
  z-index: calc(var(--app-layer-scrim) - 1);
  display: inline-flex;
  align-items: center;
  gap: var(--l3-spacing-06);
  height: var(--l3-size-32);
  padding: 0 var(--l3-spacing-12) 0 var(--l3-spacing-10);
  border: 0;
  border-radius: var(--l3-radius-full);
  background: color-mix(in srgb, var(--l3-surface-inverted) 72%, transparent);
  backdrop-filter: blur(var(--l3-spacing-08));
  color: var(--l3-content-inverted);
  font: var(--l3-text-label-12);
  cursor: grab;
  touch-action: none; /* drag it without scrolling the page */
  user-select: none;
}
```

### `src/flows/rewards/components/RestartPill.tsx`

```tsx
// Prototype control on the Brokerage page (8 Dec, the user): a small black translucent pill floating over the page —
// a restart icon and "Restart". A tap starts the flow again from the welcome reward (rewards-01: the card, Claim now,
// the claim animation, Done → back here). Drag it anywhere; it stays where it was left (until a reload). Prototype only.
import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from '@l3/components/Icon'
import { msRestartAlt } from '@l3/icons/material'
import { t } from '../copy'
import styles from './RestartPill.module.css'

/** Where it was dragged to (page coordinates), kept across screens; null = its default spot (CSS). */
let spot: { x: number; y: number } | null = null
/** Movement under this (px) is a tap, not a drag. */
const SLOP = 4

export function RestartPill({ onRestart }: { onRestart: () => void }) {
  const anchor = useRef<HTMLSpanElement>(null)
  const [host, setHost] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => { setHost(anchor.current?.closest<HTMLElement>('[data-part="page"]') ?? null) }, [])
  const [pos, setPos] = useState(spot)
  const drag = useRef<{ dx: number; dy: number; sx: number; sy: number; moved: boolean } | null>(null)
  // The page may be scaled in the preview's phone frame: pointer px → page px.
  const scale = () => (host ? host.getBoundingClientRect().width / host.offsetWidth || 1 : 1)
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    if (!host) return
    const b = e.currentTarget.getBoundingClientRect(), k = scale()
    drag.current = { dx: (e.clientX - b.left) / k, dy: (e.clientY - b.top) / k, sx: e.clientX, sy: e.clientY, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || !host) return
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < SLOP) return
    d.moved = true
    const h = host.getBoundingClientRect(), k = scale(), b = e.currentTarget
    const x = Math.min(Math.max((e.clientX - h.left) / k - d.dx, 0), host.offsetWidth - b.offsetWidth)
    const y = Math.min(Math.max((e.clientY - h.top) / k - d.dy, 0), host.offsetHeight - b.offsetHeight)
    spot = { x, y }
    setPos(spot)
  }
  const up = () => {
    const d = drag.current
    drag.current = null
    if (d && !d.moved) onRestart()
  }
  return (
    <>
      <span ref={anchor} hidden />
      {host && createPortal(
        <button type="button" className={styles.pill} aria-label={t('proto.restart')}
          style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null }}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onRestart() } }}>
          <Icon icon={msRestartAlt} size={16} />
          <span>{t('proto.restart')}</span>
        </button>,
        host,
      )}
    </>
  )
}
```

### `src/flows/rewards/copy.json`

```json
{
  "welcome.eyebrow": "Welcome to Lemonn",
  "welcome.title": "Your next {orders} orders are on us",
  "welcome.amount": "₹0",
  "welcome.unit": "brokerage",
  "welcome.worth": "Worth {worth} · {orders} orders",
  "welcome.body": "It applies on its own — nothing to activate. Taxes and exchange charges still apply.",
  "welcome.cta": "Claim now",
  "page.title": "Brokerage",
  "page.back": "Back",
  "free.label": "Free orders",
  "free.amount": "₹0",
  "free.unit": "brokerage",
  "free.left": "{left} of {total} left",
  "free.leftShort": "{left} left",
  "free.of": "of {total}",
  "free.worth": "Worth {worth}",
  "free.saved": "{saved} saved so far",
  "free.valid": "Valid till {date}",
  "free.progress": "Free orders used",
  "free.progressText": "{used} of {total} used",
  "free.orders": "orders",
  "waiver.label": "Brokerage waiver",
  "waiver.balance": "{amount}",
  "waiver.left": "left of {total}",
  "waiver.rule": "50% off every order's brokerage",
  "waiver.ruleShort": "50% off each order",
  "waiver.math": "₹20 brokerage · ₹10 from waiver · you pay ₹10",
  "waiver.covers": "Covers about {orders} orders",
  "waiver.after": "Starts after your free orders",
  "waiver.locked": "Can't be withdrawn or redeemed",
  "waiver.progress": "Waiver used",
  "waiver.progressText": "{used} of {total} used",
  "compare.title": "Brokerage on {orders} orders",
  "compare.lemonn": "Lemonn",
  "compare.others": "Other brokers",
  "compare.perOrderLemonn": "₹0 per order",
  "compare.perOrderOthers": "Flat ₹20 per order",
  "compare.save": "You keep {amount}",
  "compare.note": "Other brokers: flat ₹20 per executed order, a common discount-broker rate. Taxes and exchange charges apply on every platform.",
  "compare.tabs": "Compare",
  "receipt.title": "On a ₹20 order",
  "receipt.brokerage": "Brokerage",
  "receipt.free": "Free order",
  "receipt.waiver": "Waiver (50%)",
  "receipt.pay": "You pay",
  "receipt.now": "Now",
  "receipt.later": "After free orders",
  "order.title": "Order charges",
  "order.subtitle": "RELIANCE · Buy 10 at ₹1,393.80",
  "order.brokerage": "Brokerage",
  "order.waiver": "Brokerage waiver (50%)",
  "order.youPay": "Brokerage you pay",
  "order.taxes": "Taxes & exchange charges",
  "order.total": "Total charges",
  "order.left": "Waiver left after this order: {amount}",
  "order.ok": "Got it",
  "how.cta": "See it on an order",
  "how.title": "How it works",
  "how.step1": "Your first {orders} orders: ₹0 brokerage.",
  "how.step2": "Then the waiver pays half of each order's brokerage — ₹10 of ₹20 — until it runs out.",
  "how.step3": "Taxes and exchange charges are always charged as usual.",
  "recent.title": "Recent orders",
  "recent.free": "Free",
  "recent.waiver": "−{amount}",
  "recent.saved": "₹20 saved",
  "terms": "Applies to brokerage only. Not redeemable or withdrawable.",
  "ver.label": "Version",
  "free.leftOf": "left of {total}",
  "ed.free": "on your next {left} orders.",
  "ed.here": "here,",
  "ed.elsewhere": "{amount} elsewhere.",
  "ed.waiver": "then pays half of each order’s brokerage.",
  "compare.inline": "On {orders} orders: {lemonn} on Lemonn, {others} at other brokers.",
  "stack.hintWaiver": "Tap the card behind for your brokerage waiver",
  "stack.hintFree": "Tap the card behind for your free orders",
  "welcome.orders": "{orders} orders",
  "welcome.perOrder": "brokerage per order",
  "welcome.worthLabel": "Worth",
  "welcome.waiverTitle": "Half your brokerage, on us",
  "welcome.waiverUnit": "brokerage waiver",
  "welcome.waiverFoot": "Pays {pay} of every {of} brokerage",
  "welcome.waiverBody": "Every order's brokerage is 50% off — the ₹10 comes from your waiver until it runs out. It can't be withdrawn or redeemed.",
  "welcome.example": "On your next order",
  "welcome.fromWaiver": "From your waiver",
  "welcome.replay": "Play the reward again",
  "welcome.compareTitle": "Brokerage on your next {orders} orders",
  "welcome.skip": "Skip",
  "welcome.claimedEyebrow": "Reward claimed",
  "welcome.claimedFree": "Your free brokerage for the next {orders} orders is active",
  "welcome.claimedWaiver": "Your {amount} brokerage waiver is active",
  "welcome.done": "Complete KYC",
  "save.equation": "{per} × {orders} orders",
  "save.saved": "{amount} saved",
  "save.badge": "Save {amount}",
  "save.youSave": "You save",
  "save.heroUnit": "on your next {orders} orders",
  "save.zeroWas": "₹0 brokerage · was {per} per order",
  "save.onNext": "on your next {orders} orders",
  "save.totalWorth": "Total worth",
  "proto.restart": "Restart",
  "welcome.coinSymbol": "₹",
  "layout.greet": "Hey {name}, welcome to Lemonn",
  "layout.perOrder": "{amount} per order",
  "layout.vs": "VS",
  "layout.barsSave": "Save {amount}",
  "layout.receiptTitle": "Your next {orders} orders",
  "layout.receiptBrokerage": "Brokerage · {orders} × {per}",
  "layout.receiptFree": "Lemonn welcome reward",
  "layout.receiptWaiver": "Brokerage waiver · 50%",
  "layout.receiptPay": "You pay",
  "layout.stamp": "Saved",
  "layout.gridFree": "Each dot is one order — all {orders} at ₹0 brokerage",
  "layout.gridWaiver": "Each dot is one order — half of every order's brokerage is on us",
  "layout.gridSaved": "{amount} saved",
  "layout.heroSub": "on your next {orders} orders — other brokers charge {per} on each"
}
```

### `src/flows/rewards/copy.ts`

```ts
import { makeCopy } from '../../shared/copy'
import copy from './copy.json'

/** Every user-facing string of this flow is in copy.json: t('screen.title'), t('key', { count }). */
export const t = makeCopy('rewards', copy)
```

### `src/flows/rewards/data.ts`

```ts
// Brokerage rewards — sample data (= what the API must provide).
//
// Two rewards, both on brokerage only (exchange, SEBI, stamp duty, GST and STT are always charged as usual):
//   1. Free orders — on first login: ₹0 brokerage on the next 100 orders, worth up to ₹2,000 (100 × ₹20).
//   2. Brokerage waiver — a balance (₹10,000 here) that can't be redeemed or withdrawn; it pays 50% of each order's
//      brokerage (₹10 of ₹20) and the ₹10 comes off the balance.
// Order of use: free orders first; once they're used, the waiver.

/** What Lemonn charges per order, and the flat fee the comparison uses for other brokers. */
export const BROKERAGE = { lemonn: 20, others: 20 }

/** Reward 1: ₹0 brokerage on the next `total` orders, given on first login. */
export const freeOrders = {
  total: 100,
  used: 12,
  /** Worth: what they'd cost at ₹20 each. */
  worth: 100 * BROKERAGE.lemonn,
  validTill: '31 Mar 2027',
}
export const freeLeft = freeOrders.total - freeOrders.used
export const freeSaved = freeOrders.used * BROKERAGE.lemonn

/** Reward 2: the brokerage waiver. */
export const waiver = {
  total: 10_000,
  /** Share of each order's brokerage it pays. */
  share: 0.5,
  used: 140,
}
export const waiverPerOrder = BROKERAGE.lemonn * waiver.share
export const waiverLeft = waiver.total - waiver.used
/** Orders the balance still covers at ₹10 each. */
export const waiverOrders = Math.floor(waiverLeft / waiverPerOrder)

/** The comparison: brokerage on the same 100 orders. */
export const compare = {
  orders: 100,
  lemonn: 0,
  others: 100 * BROKERAGE.others,
}

/** Recent orders that used a reward (newest first). */
export type RewardUse = { id: string; name: string; time: string; brokerage: number; covered: number; by: 'free' | 'waiver' }
export const recent: RewardUse[] = [
  { id: 'u1', name: 'RELIANCE · Buy 10', time: 'Today, 11:42 AM', brokerage: 20, covered: 20, by: 'free' },
  { id: 'u2', name: 'NIFTY 25600 Put · Sell 75', time: 'Today, 10:05 AM', brokerage: 20, covered: 20, by: 'free' },
  { id: 'u3', name: 'HDFCBANK · Buy 12', time: 'Yesterday, 2:18 PM', brokerage: 20, covered: 20, by: 'free' },
]

/** The savings on the welcome page, per reward: brokerage on the same 100 orders at Lemonn and at other brokers,
 *  per order and in total, and what the user keeps. (Free orders: ₹0 vs ₹20 → ₹2,000 saved. Waiver: ₹10 vs ₹20 —
 *  half of each order's ₹20 comes from the waiver → ₹1,000 saved on 100 orders.) */
export type SavingsPlan = { orders: number; perLemonn: number; perOthers: number; lemonn: number; others: number; saved: number }
const plan = (perLemonn: number): SavingsPlan => ({
  orders: compare.orders,
  perLemonn,
  perOthers: BROKERAGE.others,
  lemonn: perLemonn * compare.orders,
  others: BROKERAGE.others * compare.orders,
  saved: (BROKERAGE.others - perLemonn) * compare.orders,
})
export const savingsPlan = { free: plan(0), waiver: plan(BROKERAGE.lemonn - waiverPerOrder) }
```

### `src/flows/rewards/index.tsx`

```tsx
// Brokerage rewards (3 Dec, no Figma yet): the two brokerage rewards Lemonn gives —
//   1. on first login, ₹0 brokerage on the next 100 orders (worth ₹2,000), with a Lemonn-vs-others comparison;
//   2. a brokerage waiver (₹10,000) that pays half of each order's brokerage once the free orders are used.
// Screens: the first-login moment (rewards-01), the Brokerage page in eight design versions (rewards-02, setting
// "Version", also beside the phone) and the order charges sheet (rewards-03). Spec: README.md.
import { msRedeem } from '@l3/icons/material'
import { useFlowOption } from '../../shared/prototype'
import type { Flow, Go } from '../types'
import { Brokerage, type Version } from './screens/Brokerage'
import type { Layout } from './screens/Layouts'
import { Welcome, type Claim, type EnvStyle, type Intro, type Look, type Reward, type Savings } from './screens/Welcome'

const VERSION = { id: 'version', default: 'v1' }
const REWARD = { id: 'reward', default: 'free' }
const LOOK = { id: 'look', default: 'flat' }
const SAVINGS = { id: 'savings', default: 'off' }
const CLAIM = { id: 'claim', default: 'folder' }
const ENV = { id: 'envelope', default: 'ivory' }
const REPLAY = { id: 'replay', default: '0' }
const INTRO = { id: 'intro', default: 'rise' }
const LAYOUT = { id: 'layout', default: 'card' }

/** The welcome for the reward picked in the panel (or beside the phone). */
function WelcomePage({ go }: { go: Go }) {
  const reward = useFlowOption('rewards', REWARD.id, REWARD.default) as Reward
  const look = useFlowOption('rewards', LOOK.id, LOOK.default) as Look
  const savings = useFlowOption('rewards', SAVINGS.id, SAVINGS.default) as Savings
  const claim = useFlowOption('rewards', CLAIM.id, CLAIM.default) as Claim
  const env = useFlowOption('rewards', ENV.id, ENV.default) as EnvStyle
  // Replay (settings / beside the phone): each tap stores a new value; the new key plays the welcome again from the start.
  const replay = useFlowOption('rewards', REPLAY.id, REPLAY.default)
  const intro = useFlowOption('rewards', INTRO.id, INTRO.default) as Intro
  const layout = useFlowOption('rewards', LAYOUT.id, LAYOUT.default) as Layout
  return <Welcome key={replay} reward={reward} look={look} savings={savings} claim={claim} env={env} intro={intro} layout={layout} onClose={() => go('rewards-02')} onStart={() => go('kyc-01')} />
}

/** The Brokerage page in the version picked in the panel (or beside the phone). */
function BrokeragePage({ go, orderOpen }: { go: Go; orderOpen?: boolean }) {
  const version = useFlowOption('rewards', VERSION.id, VERSION.default) as Version
  return <Brokerage key={version} version={version} orderOpen={orderOpen} onBack={() => go('rewards-01')} onRestart={() => go('rewards-01')} />
}

export const rewards: Flow = {
  id: 'rewards',
  title: 'Brokerage rewards',
  icon: msRedeem,
  description: 'First-login reward (₹0 brokerage on 100 orders), Lemonn vs other brokers, and the brokerage waiver — eight versions of the Brokerage page.',
  figmaFile: '',
  options: [
    { id: REPLAY.id, label: 'Replay welcome', group: 'Welcome reward', picker: 'replay', values: [], default: REPLAY.default, floatOn: ['rewards-01'] },
    {
      id: LAYOUT.id,
      label: 'Page layout (savings)',
      group: 'Welcome reward',
      values: [
        { value: 'card', label: 'P0 · Card + table (first welcome)' },
        { value: 'versus', label: 'P1 · Versus tiles' },
        { value: 'bars', label: 'P2 · Savings bars' },
        { value: 'receipt', label: 'P3 · Receipt + stamp' },
        { value: 'grid', label: 'P4 · 100-order grid' },
        { value: 'hero', label: 'P5 · Savings hero' },
      ],
      picker: 'dropdown',
      default: LAYOUT.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
    },
    {
      id: REWARD.id,
      label: 'Reward',
      group: 'Welcome reward',
      values: [
        { value: 'free', label: '₹0 on 100 orders (problem 1)' },
        { value: 'waiver', label: '₹10,000 brokerage waiver (problem 2)' },
      ],
      default: REWARD.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
      quickSwitch: { on: ['rewards-01'], values: [{ value: 'free', label: 'Free orders', short: 'Free' }, { value: 'waiver', label: 'Waiver', short: 'Waiver' }] },
    },
    {
      id: LOOK.id,
      label: 'Card look',
      group: 'Welcome reward',
      values: [
        { value: 'flat', label: 'Flat pass' },
        { value: 'titanium', label: 'Titanium · 3D' },
        { value: 'coin', label: 'Reward coin · 3D ₹' },
      ],
      default: LOOK.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
    },
    {
      id: INTRO.id,
      label: 'Intro',
      group: 'Welcome reward',
      values: [
        { value: 'rise', label: 'Card rises in' },
        { value: 'unfold', label: 'Envelope unfolds (E7)' },
      ],
      default: INTRO.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
    },
    {
      id: CLAIM.id,
      label: 'Claim animation',
      group: 'Welcome reward',
      values: [
        { value: 'folder', label: 'Into the folder' },
        { value: 'envelope', label: 'Into an envelope · seal (Airbnb)' },
      ],
      default: CLAIM.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
    },
    {
      id: ENV.id,
      label: 'Envelope',
      group: 'Welcome reward',
      showIf: { claim: ['envelope'] },
      values: [
        { value: 'ivory', label: 'E1 · Ivory, gold depth' },
        { value: 'foil', label: 'E2 · Gold-foil lining' },
        { value: 'classic', label: 'E3 · Classic V flap' },
        { value: 'noir', label: 'E4 · Noir & gold' },
        { value: 'burst', label: 'E5 · Burst envelope · green' },
        { value: 'burstGold', label: 'E6 · Burst envelope · gold' },
        { value: 'wrap', label: 'E7 · Wrap (burst in reverse) · silver' },
        { value: 'wrapGold', label: 'E8 · Wrap · ivory gold' },
      ],
      picker: 'dropdown',
      default: ENV.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
    },
    {
      id: SAVINGS.id,
      label: 'Savings (free orders)',
      group: 'Welcome reward',
      showIf: { reward: ['free'], layout: ['card'] },
      values: [
        { value: 'off', label: 'Not shown' },
        { value: 'equation', label: 'S1 · Equation in the card' },
        { value: 'badge', label: 'S2 · “Save ₹2,000” badge' },
        { value: 'hero', label: 'S3 · Saving as the hero' },
        { value: 'strip', label: 'S4 · Strip under the card' },
      ],
      picker: 'dropdown',
      default: SAVINGS.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
    },
    {
      id: VERSION.id,
      label: 'Version',
      group: 'Brokerage page',
      values: [
        { value: 'v1', label: 'V1 · Wallet pass' },
        { value: 'v2', label: 'V2 · Balance first' },
        { value: 'v3', label: 'V3 · Comparison-led' },
        { value: 'v4', label: 'V4 · Receipt' },
        { value: 'v5', label: 'V5 · Meter' },
        { value: 'v6', label: 'V6 · Stacked passes' },
        { value: 'v7', label: 'V7 · Editorial' },
        { value: 'v8', label: 'V8 · Toggle' },
      ],
      picker: 'dropdown',
      default: VERSION.default,
      floatOn: ['rewards-02', 'rewards-03'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
      quickSwitch: { on: ['rewards-02', 'rewards-03'] },
    },
  ],
  screens: [
    { id: 'rewards-01', name: 'Welcome reward (first login)', figma: '', badge: 'new', note: 'Shown once, on the first login, for the reward given (setting Reward, also beside the phone): ₹0 on 100 orders (problem 1) or the ₹10,000 brokerage waiver (problem 2). Animated: the dark pass rises in, sparks burst once, the figure drops / counts into place, a sweep crosses the pass, the lines under it arrive one by one; tap the pass to replay. Free orders: Centred: “Welcome to Lemonn”, “Your next 100 orders are on us”, a huge ₹0 brokerage, “Worth ₹2,000 · 100 orders”, Lemonn ₹0 | Other brokers ₹2,000 under a hairline, one line of body (it applies on its own, nothing to activate). Claim now (the one action) → the Brokerage page (rewards-02); Skip (ghost, top right) closes it. Edge to edge: status bar and header see-through.', render: (go) => <WelcomePage go={go} /> },
    { id: 'rewards-02', name: 'Brokerage · rewards page', figma: '', badge: 'new', note: 'The two rewards and the comparison on one page, in eight versions (setting “Version”, also beside the phone): V1 Wallet pass · V2 Balance first · V3 Comparison-led · V4 Receipt · V5 Meter · V6 Stacked passes · V7 Editorial · V8 Toggle. Every version: free orders (88 of 100 left, worth ₹2,000) → brokerage on 100 orders, ₹0 vs ₹2,000 → the waiver (₹9,860 left of ₹10,000, 50% off each order, starts after the free orders); then Recent orders and the terms; dock: See it on an order → rewards-03.', render: (go) => <BrokeragePage go={go} /> },
    { id: 'rewards-03', stateOf: 'rewards-02', name: 'Brokerage · order charges (waiver applied)', figma: '', badge: 'new', note: 'See it on an order: a sheet over the page with one order’s charges once the free orders are used — Brokerage ₹20, Brokerage waiver (50%) −₹10, Brokerage you pay ₹10, Taxes & exchange charges ₹8.42, Total ₹18.42 — and the waiver left after it (₹9,850). Got it closes it.', render: (go) => <BrokeragePage go={go} orderOpen /> },
  ],
}
```

### `src/flows/rewards/screens/Brokerage.module.css`

```css
/* rewards-02 · Brokerage (Brokerage.tsx). One rhythm for every version: 16 in from the sides, 24 between blocks, 40
   before the recent orders; figures in Heading, labels in Label/12 secondary, fine print Description/12 tertiary. No
   colour except where it means something: the brand on "₹0", success on what's saved. */
.page {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-40);
  padding: var(--l3-spacing-24) var(--l3-spacing-16) 0;
}

.overline {
  margin: 0;
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.muted {
  color: var(--l3-content-tertiary);
}

.terms {
  margin: 0;
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
}

/* A label over a figure. */
.stat {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-04);
}

.stat[data-align='end'] {
  align-items: flex-end;
  text-align: right;
}

.statLabel {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.statValue {
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.statSub {
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

.statSmall {
  font: var(--l3-text-label-14);
  color: var(--l3-content-secondary);
}

/* Two-column label · value rows split by hairlines (comparison in V1 / V6). */
.rows {
  display: flex;
  flex-direction: column;
}

.rows .overline {
  padding-bottom: var(--l3-spacing-08);
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--l3-spacing-12) 0;
  border-top: 1px solid var(--l3-border-light);
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.row strong {
  font: var(--l3-text-heading-16);
}

/* ── Passes (V1, V6) ── radius 24, 24 in, the dark one on surface/inverted. */
.pass {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  padding: var(--l3-spacing-24);
  border: 1px solid var(--l3-border-light);
  border-radius: var(--l3-radius-24);
  background: var(--l3-surface-primary);
}

.passDark {
  border-color: transparent;
  background: var(--l3-surface-inverted);
  color: var(--l3-content-inverted);
}

.passGreen {
  border-color: var(--l3-border-accent-success-light);
  background: var(--l3-surface-accent-success-light);
}

.passLabel,
.passLabelDim {
  font: var(--l3-text-label-12);
  color: var(--l3-content-inverted-secondary);
}

.passLabelDim {
  color: var(--l3-content-secondary);
}

.passHero,
.passHeroDark {
  display: flex;
  align-items: baseline;
  gap: var(--l3-spacing-08);
  margin-top: var(--l3-spacing-08);
  font: var(--l3-text-heading-36);
  color: var(--l3-content-accent-brand-default);
  font-variant-numeric: tabular-nums;
}

.passHeroDark {
  color: var(--l3-content-primary);
}

/* Dark mode: the inverted pass is light, where the brand lime can't be read — the figure goes inverted (dark). */
:global([data-mode='dark']) .passHero {
  color: var(--l3-content-inverted);
}

.passUnit {
  font: var(--l3-text-label-16);
  color: var(--l3-content-inverted-secondary);
}

.passAmount {
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.passMeta,
.passMetaDim {
  font: var(--l3-text-description-12);
  color: var(--l3-content-inverted-secondary);
}

.passMetaDim {
  color: var(--l3-content-secondary);
}

.passBar {
  margin-top: var(--l3-spacing-12);
}

/* ── V2 · Balance first ── */
.balance {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--l3-spacing-08);
  padding-top: var(--l3-spacing-16);
  text-align: center;
}

.balanceHero {
  display: flex;
  align-items: baseline;
  gap: var(--l3-spacing-08);
  font: var(--l3-text-heading-36);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.balanceUnit {
  font: var(--l3-text-label-16);
  color: var(--l3-content-tertiary);
}

.balanceSub {
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
}

.list,
.group,
.recentList {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.listRow,
.recentRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--l3-spacing-12);
  padding: var(--l3-spacing-16) 0;
  border-bottom: 1px solid var(--l3-border-light);
}

.listMain,
.listEnd {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-04);
  min-width: 0;
}

.listEnd {
  align-items: flex-end;
  text-align: right;
}

.listMain strong,
.listEnd strong {
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.listMain span,
.listEnd span {
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

/* ── V3 · Comparison-led ── */
.lead {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-24);
}

.leadTitle {
  margin: 0;
  font: var(--l3-text-heading-20);
  color: var(--l3-content-primary);
}

.bars {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-16);
}

.barRow {
  display: grid;
  grid-template-columns: var(--l3-size-96) 1fr auto;
  align-items: center;
  gap: var(--l3-spacing-12);
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.barName {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.barTrack {
  height: var(--l3-spacing-08);
  overflow: hidden;
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-secondary);
}

.barFill {
  display: block;
  height: 100%;
  min-width: var(--l3-spacing-04);
  border-radius: inherit;
  background: var(--l3-content-tertiary);
}

.barFill[data-brand] {
  background: var(--l3-surface-accent-brand-default);
}

.statGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--l3-spacing-16);
  padding-top: var(--l3-spacing-24);
  border-top: 1px solid var(--l3-border-light);
}

/* ── V4 · Receipt ── */
.receiptHead {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
}

.receiptHero {
  font: var(--l3-text-heading-28);
  color: var(--l3-content-primary);
}

.receipt {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-12);
  padding: var(--l3-spacing-16);
  border: 1px solid var(--l3-border-light);
  border-radius: var(--l3-radius-16);
}

.receiptTitle {
  margin: 0;
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.compareLine {
  margin: 0;
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
}

/* ── V5 · Meter ── */
.meter {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-16);
}

.meterHead {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--l3-spacing-12);
}

.chip,
.chipDim {
  padding: var(--l3-spacing-04) var(--l3-spacing-08);
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-accent-brand-light);
  font: var(--l3-text-label-12);
  color: var(--l3-content-primary);
  white-space: nowrap;
}

.chipDim {
  background: var(--l3-surface-secondary);
  color: var(--l3-content-secondary);
}

.dots {
  display: grid;
  grid-template-columns: repeat(25, var(--l3-spacing-06));
  justify-content: space-between;
  row-gap: var(--l3-spacing-08);
}

/* Small and airy (6, 8 between rows): left = brand, used = tertiary — a texture, not a wall. */
.dot {
  width: var(--l3-spacing-06);
  height: var(--l3-spacing-06);
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-accent-brand-default);
}

.dot[data-used] {
  background: var(--l3-surface-tertiary);
}

.meterFoot {
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

/* ── V6 · Stacked passes ── */
.stackWrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--l3-spacing-12);
}

.stackWrap .stack {
  width: 100%;
}

.stackHint {
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
}

/* ── the card behind peeks 24 above the front one. */
.stack {
  display: grid;
  padding-top: var(--l3-spacing-24);
}

.stackCard {
  position: relative;
  grid-area: 1 / 1;
  align-self: end;
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  padding: var(--l3-spacing-24);
  border: 1px solid transparent;
  border-radius: var(--l3-radius-24);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: translate var(--l3-motion-duration-medium) var(--l3-motion-easing-standard), scale var(--l3-motion-duration-medium) var(--l3-motion-easing-standard);
}

.stackCard:not([data-front]) {
  z-index: 0;
  translate: 0 calc(-1 * var(--l3-spacing-24));
  scale: 0.94;
}

/* The front card over the one behind (the back one is transformed, which would otherwise paint it on top). */
.stackCard[data-front] {
  z-index: 1;
  box-shadow: var(--l3-shadow-elevation-medium);
}

/* ── V7 · Editorial ── */
.editorial {
  display: flex;
  flex-direction: column;
}

.editorial section {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  padding: var(--l3-spacing-24) 0;
  border-bottom: 1px solid var(--l3-border-light);
}

.editorial section:first-child {
  padding-top: 0;
}

.edLine {
  margin: 0;
  font: var(--l3-text-description-18);
  color: var(--l3-content-secondary);
}

.edLine strong {
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
}

.edSub {
  margin: 0;
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
}

/* ── V8 · Toggle ── */
.toggle {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--l3-spacing-16);
  text-align: center;
}

.toggleHero {
  font: var(--l3-text-heading-36);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
  animation: heroIn var(--l3-motion-duration-medium) var(--l3-motion-easing-decelerate);
}

.toggleHero[data-side='others'] {
  color: var(--l3-content-secondary);
}

.toggleSub {
  margin-top: calc(-1 * var(--l3-spacing-08));
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
}

.group {
  border: 1px solid var(--l3-border-light);
  border-radius: var(--l3-radius-16);
}

.groupRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--l3-spacing-12);
  padding: var(--l3-spacing-16);
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.groupRow + .groupRow {
  border-top: 1px solid var(--l3-border-light);
}

@keyframes heroIn {
  from { opacity: 0; translate: 0 var(--l3-spacing-04); }
}

/* ── Recent orders (every version) ── */
.recent {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-04);
}

.recentRow {
  padding: var(--l3-spacing-12) 0;
}

.recentRow:last-child {
  border-bottom: 0;
}

.recentTag {
  display: inline-flex;
  align-items: center;
  gap: var(--l3-spacing-04);
  font: var(--l3-text-label-12);
  color: var(--l3-content-accent-success-default);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .stackCard, .toggleHero { transition: none; animation: none; }
}
```

### `src/flows/rewards/screens/Brokerage.tsx`

```tsx
// rewards-02 · Brokerage — the two brokerage rewards on one page, in eight design versions (the flow setting
// "Version", also beside the phone):
//   - Free orders (problem 1): ₹0 brokerage on the next 100 orders, worth ₹2,000, given on first login.
//   - The comparison (problem 1): ₹0 on Lemonn vs a flat ₹20 at other brokers, on the same 100 orders.
//   - Brokerage waiver (problem 2): ₹10,000 that can't be withdrawn; it pays ₹10 of each ₹20 brokerage, and the ₹10
//     comes off the balance. It starts once the free orders are used.
// Every version keeps the same order of information — what you have now (free orders) → what it's worth against
// others → what comes next (the waiver) — and one action at the foot ("See it on an order"); they differ in how the
// three are drawn. Direction per version in README.md.
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Icon } from '@l3/components/Icon'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { ProgressBar } from '@l3/components/ProgressBar'
import { Stack } from '@l3/components/Stack'
import { Tabs } from '@l3/components/Tabs'
import { msCheck, msLock } from '@l3/icons/material'
import { RestartPill } from '../components/RestartPill'
import { useState, type ReactNode } from 'react'
import { inr } from '../../../shared/data/format'
import { Screen } from '../../../shared/ui/Screen'
import { t } from '../copy'
import { BROKERAGE, compare, freeLeft, freeOrders, freeSaved, recent, waiver, waiverLeft, waiverOrders, waiverPerOrder } from '../data'
import { OrderSheet } from '../sheets/OrderSheet'
import styles from './Brokerage.module.css'

export type Version = 'v1' | 'v2' | 'v3' | 'v4' | 'v5' | 'v6' | 'v7' | 'v8'

type Props = {
  version: Version
  onBack: () => void
  /** Prototype: start the flow again from the welcome reward (the floating Restart pill). */
  onRestart?: () => void
  /** Open with the order charges sheet up (rewards-03). */
  orderOpen?: boolean
}

const rupees = (n: number) => inr(n, 0)
const usedPct = (freeOrders.used / freeOrders.total) * 100
const waiverPct = (waiver.used / waiver.total) * 100

/** The fine print every version ends with. */
const Terms = () => <p className={styles.terms}>{t('terms')}</p>

/** A label over a value: the small grey caption (Label/12) and the figure. */
function Stat({ label, value, sub, align = 'start' }: { label: string; value: ReactNode; sub?: string; align?: 'start' | 'end' }) {
  return (
    <span className={styles.stat} data-align={align}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}</span>
      {sub && <span className={styles.statSub}>{sub}</span>}
    </span>
  )
}

// ── V1 · Wallet pass ── Apple Wallet: each reward is a pass. The free orders are the dark pass on top — one huge "₹0",
// what's left, a thin progress line; the waiver a light pass under it. The comparison is two quiet rows.
function V1() {
  return (
    <Stack gap="24">
      <article className={`${styles.pass} ${styles.passDark}`} aria-label={t('free.label')}>
        <span className={styles.passLabel}>{t('free.label')}</span>
        <span className={styles.passHero}>{t('free.amount')}<span className={styles.passUnit}>{t('free.unit')}</span></span>
        <span className={styles.passMeta}>{t('free.left', { left: freeLeft, total: freeOrders.total })} · {t('free.worth', { worth: rupees(freeOrders.worth) })}</span>
        <ProgressBar value={usedPct} label={t('free.progress')} valueText={t('free.progressText', { used: freeOrders.used, total: freeOrders.total })} className={styles.passBar} />
      </article>
      <article className={styles.pass} aria-label={t('waiver.label')}>
        <span className={styles.passLabelDim}>{t('waiver.label')}</span>
        <span className={styles.passAmount}>{rupees(waiverLeft)}</span>
        <span className={styles.passMetaDim}>{t('waiver.ruleShort')} · {t('waiver.after')}</span>
      </article>
      <section className={styles.rows} aria-label={t('compare.title', { orders: compare.orders })}>
        <h2 className={styles.overline}>{t('compare.title', { orders: compare.orders })}</h2>
        <div className={styles.row}><span>{t('compare.lemonn')}</span><strong>{rupees(compare.lemonn)}</strong></div>
        <div className={styles.row}><span>{t('compare.others')}</span><span className={styles.muted}>{rupees(compare.others)}</span></div>
      </section>
    </Stack>
  )
}

// ── V2 · Balance first ── Coinbase: the page leads with one number, centred — what the rewards save you — and lists
// the two rewards under it as plain rows, like assets in a portfolio.
function V2() {
  return (
    <Stack gap="32">
      <div className={styles.balance}>
        <span className={styles.overline}>{t('free.label')}</span>
        <span className={styles.balanceHero}>{freeLeft}<span className={styles.balanceUnit}>{t('free.of', { total: freeOrders.total })}</span></span>
        <span className={styles.balanceSub}>{t('free.amount')} {t('free.unit')} · {t('free.worth', { worth: rupees(freeOrders.worth) })}</span>
      </div>
      <div className={styles.list}>
        <div className={styles.listRow}>
          <span className={styles.listMain}><strong>{t('waiver.label')}</strong><span>{t('waiver.ruleShort')}</span></span>
          <span className={styles.listEnd}><strong>{rupees(waiverLeft)}</strong><span>{t('waiver.after')}</span></span>
        </div>
        <div className={styles.listRow}>
          <span className={styles.listMain}><strong>{t('compare.lemonn')}</strong><span>{t('compare.perOrderLemonn')}</span></span>
          <span className={styles.listEnd}><strong>{rupees(compare.lemonn)}</strong><span>{t('compare.title', { orders: compare.orders })}</span></span>
        </div>
        <div className={styles.listRow}>
          <span className={styles.listMain}><strong className={styles.muted}>{t('compare.others')}</strong><span>{t('compare.perOrderOthers')}</span></span>
          <span className={styles.listEnd}><strong className={styles.muted}>{rupees(compare.others)}</strong><span>{t('compare.title', { orders: compare.orders })}</span></span>
        </div>
      </div>
    </Stack>
  )
}

// ── V3 · Comparison-led ── Linear: one plain sentence, then two bars on the same scale — ₹0 is a sliver, ₹2,000 a full
// bar — so the saving is seen before it's read. The rewards follow as two compact stats.
function V3() {
  return (
    <Stack gap="32">
      <section className={styles.lead} aria-label={t('compare.title', { orders: compare.orders })}>
        <h2 className={styles.leadTitle}>{t('compare.title', { orders: compare.orders })}</h2>
        <div className={styles.bars}>
          <div className={styles.barRow}><span className={styles.barName}>{t('compare.lemonn')}</span><span className={styles.barTrack}><span className={styles.barFill} data-brand="" style={{ width: '2%' }} /></span><strong>{rupees(compare.lemonn)}</strong></div>
          <div className={styles.barRow}><span className={styles.barName}>{t('compare.others')}</span><span className={styles.barTrack}><span className={styles.barFill} style={{ width: '100%' }} /></span><span className={styles.muted}>{rupees(compare.others)}</span></div>
        </div>
      </section>
      <div className={styles.statGrid}>
        <Stat label={t('free.label')} value={<>{freeLeft}<span className={styles.statSmall}> {t('free.of', { total: freeOrders.total })}</span></>} sub={`${t('free.amount')} ${t('free.unit')}`} />
        <Stat label={t('waiver.label')} value={rupees(waiverLeft)} sub={t('waiver.ruleShort')} align="end" />
      </div>
    </Stack>
  )
}

// ── V4 · Receipt ── Notion: the rewards as what they do to one order's bill — ₹20 brokerage, minus the free order, ₹0;
// and later ₹20 minus ₹10 from the waiver, ₹10. Two short receipts, nothing decorative.
function V4() {
  return (
    <Stack gap="24">
      <div className={styles.receiptHead}>
        <span className={styles.overline}>{t('free.label')}</span>
        <span className={styles.receiptHero}>{t('free.left', { left: freeLeft, total: freeOrders.total })}</span>
      </div>
      <section className={styles.receipt} aria-label={t('receipt.now')}>
        <h2 className={styles.receiptTitle}>{t('receipt.now')}</h2>
        <KeyValueList>
          <KeyValueRow label={t('receipt.brokerage')} value={rupees(BROKERAGE.lemonn)} />
          <KeyValueRow label={t('receipt.free')} value={`−${rupees(BROKERAGE.lemonn)}`} tone="up" />
          <KeyValueRow label={t('receipt.pay')} value={rupees(0)} total />
        </KeyValueList>
      </section>
      <section className={styles.receipt} aria-label={t('receipt.later')}>
        <h2 className={styles.receiptTitle}>{t('receipt.later')} · {t('waiver.label')} {rupees(waiverLeft)}</h2>
        <KeyValueList>
          <KeyValueRow label={t('receipt.brokerage')} value={rupees(BROKERAGE.lemonn)} />
          <KeyValueRow label={t('receipt.waiver')} value={`−${rupees(waiverPerOrder)}`} tone="up" />
          <KeyValueRow label={t('receipt.pay')} value={rupees(BROKERAGE.lemonn - waiverPerOrder)} total />
        </KeyValueList>
      </section>
      <p className={styles.compareLine}>{t('compare.others')}: {t('compare.perOrderOthers')}</p>
    </Stack>
  )
}

// ── V5 · Meter ── Arc: the 100 free orders as a 10 × 10 grid of dots — used ones fill in — and the waiver as one long
// soft bar. Progress you can feel, no numbers to parse first.
function V5() {
  return (
    <Stack gap="32">
      <section className={styles.meter} aria-label={t('free.label')}>
        <div className={styles.meterHead}>
          <Stat label={t('free.label')} value={<>{freeLeft}<span className={styles.statSmall}> {t('free.leftOf', { total: freeOrders.total })}</span></>} />
          <span className={styles.chip}>{t('free.amount')} {t('free.unit')}</span>
        </div>
        <div className={styles.dots} role="img" aria-label={t('free.progressText', { used: freeOrders.used, total: freeOrders.total })}>
          {Array.from({ length: freeOrders.total }, (_, i) => <span key={i} className={styles.dot} data-used={i < freeOrders.used || undefined} />)}
        </div>
      </section>
      <section className={styles.meter} aria-label={t('waiver.label')}>
        <div className={styles.meterHead}>
          <Stat label={t('waiver.label')} value={rupees(waiverLeft)} />
          <span className={styles.chipDim}>{t('waiver.ruleShort')}</span>
        </div>
        <ProgressBar value={100 - waiverPct} size="md" status="success" label={t('waiver.progress')} valueText={t('waiver.progressText', { used: rupees(waiver.used), total: rupees(waiver.total) })} />
        <span className={styles.meterFoot}>{t('waiver.covers', { orders: waiverOrders })} · {t('waiver.after')}</span>
      </section>
      <p className={styles.compareLine}>{t('compare.inline', { orders: compare.orders, lemonn: rupees(compare.lemonn), others: rupees(compare.others) })}</p>
    </Stack>
  )
}

// ── V6 · Stacked passes ── Wallet's stack: the two rewards as cards stacked one over the other — the free orders in
// front, the waiver's edge showing behind it ("next"). A tap brings the one behind to the front.
function V6() {
  const [front, setFront] = useState<'free' | 'waiver'>('free')
  const free = (
    <button type="button" className={`${styles.stackCard} ${styles.passDark}`} data-front={front === 'free' || undefined} onClick={() => setFront('free')} aria-pressed={front === 'free'}>
      <span className={styles.passLabel}>{t('free.label')}</span>
      <span className={styles.passHero}>{freeLeft}<span className={styles.passUnit}>{t('free.of', { total: freeOrders.total })}</span></span>
      <span className={styles.passMeta}>{t('free.amount')} {t('free.unit')} · {t('free.worth', { worth: rupees(freeOrders.worth) })}</span>
    </button>
  )
  const waiverCard = (
    <button type="button" className={`${styles.stackCard} ${styles.passGreen}`} data-front={front === 'waiver' || undefined} onClick={() => setFront('waiver')} aria-pressed={front === 'waiver'}>
      <span className={styles.passLabelDim}>{t('waiver.label')}</span>
      <span className={styles.passHeroDark}>{rupees(waiverLeft)}</span>
      <span className={styles.passMetaDim}>{t('waiver.ruleShort')} · {t('waiver.after')}</span>
    </button>
  )
  return (
    <Stack gap="32">
      <div className={styles.stackWrap}>
        <div className={styles.stack} data-front={front}>{front === 'free' ? <>{waiverCard}{free}</> : <>{free}{waiverCard}</>}</div>
        <span className={styles.stackHint}>{front === 'free' ? t('stack.hintWaiver') : t('stack.hintFree')}</span>
      </div>
      <section className={styles.rows} aria-label={t('compare.title', { orders: compare.orders })}>
        <h2 className={styles.overline}>{t('compare.title', { orders: compare.orders })}</h2>
        <div className={styles.row}><span>{t('compare.lemonn')}</span><strong>{rupees(compare.lemonn)}</strong></div>
        <div className={styles.row}><span>{t('compare.others')}</span><span className={styles.muted}>{rupees(compare.others)}</span></div>
      </section>
    </Stack>
  )
}

// ── V7 · Editorial ── no cards at all: three short statements in large type, split by hairlines, the figures carrying
// the weight. Reads like a well-set page.
function V7() {
  return (
    <div className={styles.editorial}>
      <section>
        <span className={styles.overline}>{t('free.label')}</span>
        <p className={styles.edLine}><strong>{t('free.amount')} {t('free.unit')}</strong> {t('ed.free', { left: freeLeft })}</p>
        <p className={styles.edSub}>{t('free.worth', { worth: rupees(freeOrders.worth) })} · {t('free.saved', { saved: rupees(freeSaved) })}</p>
      </section>
      <section>
        <span className={styles.overline}>{t('compare.title', { orders: compare.orders })}</span>
        <p className={styles.edLine}><strong>{rupees(compare.lemonn)}</strong> {t('ed.here')} <span className={styles.muted}>{t('ed.elsewhere', { amount: rupees(compare.others) })}</span></p>
      </section>
      <section>
        <span className={styles.overline}>{t('waiver.label')}</span>
        <p className={styles.edLine}><strong>{rupees(waiverLeft)}</strong> {t('ed.waiver')}</p>
      </section>
    </div>
  )
}

// ── V8 · Toggle ── Notion's segmented switch: "Lemonn · Other brokers" flips one big figure — what the same 100 orders
// cost — so the comparison is a gesture, not a table. The two rewards sit under it as one grouped card.
function V8() {
  const [side, setSide] = useState<'lemonn' | 'others'>('lemonn')
  return (
    <Stack gap="32">
      <section className={styles.toggle} aria-label={t('compare.title', { orders: compare.orders })}>
        <Tabs appearance="pill-group" size="sm" aria-label={t('compare.tabs')} value={side} onChange={(v) => setSide(v as 'lemonn' | 'others')}
          items={[{ value: 'lemonn', label: t('compare.lemonn') }, { value: 'others', label: t('compare.others') }]} />
        <span key={side} className={styles.toggleHero} data-side={side}>{rupees(side === 'lemonn' ? compare.lemonn : compare.others)}</span>
        <span className={styles.toggleSub}>{t('compare.title', { orders: compare.orders })} · {side === 'lemonn' ? t('compare.perOrderLemonn') : t('compare.perOrderOthers')}</span>
      </section>
      <div className={styles.group}>
        <div className={styles.groupRow}>
          <span className={styles.listMain}><strong>{t('free.label')}</strong><span>{t('free.worth', { worth: rupees(freeOrders.worth) })}</span></span>
          <strong>{t('free.leftShort', { left: freeLeft })}</strong>
        </div>
        <div className={styles.groupRow}>
          <span className={styles.listMain}><strong>{t('waiver.label')}</strong><span>{t('waiver.ruleShort')}</span></span>
          <strong>{rupees(waiverLeft)}</strong>
        </div>
      </div>
    </Stack>
  )
}

const VERSIONS: Record<Version, () => ReactNode> = { v1: V1, v2: V2, v3: V3, v4: V4, v5: V5, v6: V6, v7: V7, v8: V8 }

export function Brokerage({ version, onBack, onRestart, orderOpen = false }: Props) {
  const Body = VERSIONS[version]
  // "See it on an order": the order charges sheet over this page.
  const [order, setOrder] = useState(orderOpen)
  return (
    <Screen
      top={<Actionbar title={t('page.title')} onBack={onBack} backLabel={t('page.back')} />}
      sheet={order ? <OrderSheet onClose={() => setOrder(false)} /> : undefined}
      bottom={<ButtonGroup aria-label={t('page.title')}><Button size="lg" variant="secondary" fullWidth onClick={() => setOrder(true)}>{t('how.cta')}</Button></ButtonGroup>}
    >
      <div className={styles.page} data-version={version}>
        {onRestart && <RestartPill onRestart={onRestart} />}
        <Body />
        <section className={styles.recent} aria-label={t('recent.title')}>
          <h2 className={styles.overline}>{t('recent.title')}</h2>
          <ul className={styles.recentList}>
            {recent.map((r) => (
              <li key={r.id} className={styles.recentRow}>
                <span className={styles.listMain}><strong>{r.name}</strong><span>{r.time}</span></span>
                <span className={styles.recentTag}><Icon icon={r.by === 'free' ? msCheck : msLock} size={16} />{r.by === 'free' ? t('recent.free') : t('recent.waiver', { amount: rupees(r.covered) })}</span>
              </li>
            ))}
          </ul>
        </section>
        <Terms />
      </div>
    </Screen>
  )
}
```

### `src/flows/rewards/screens/Layouts.module.css`

```css
/* Welcome reward · page layouts (Layouts.tsx). Each section arrives after the card (the page's --d, set on Welcome's
   .page, is when the card is in), parts rising one after another. L3 tokens only; 1px hairlines. L3 gaps: no
   comparison / bar / receipt / dot-grid components — built from L3 surfaces, borders and type. */

.section {
  --at: calc(var(--d) + 1250ms); /* when this section starts arriving */
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-12);
  width: 100%;
  margin-top: var(--l3-spacing-16);
  text-align: left;
}

.title {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
  animation: rise 500ms var(--ease-out) var(--at) both;
}

.win {
  color: var(--l3-content-accent-success-default);
}

/* ── P1 · Versus ── */
.vsRow {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--l3-spacing-12);
}

.vsTile {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-04);
  padding: var(--l3-spacing-16);
  border-radius: var(--l3-radius-16);
  text-align: center;
}

.vsTile[data-side='others'] {
  border: 1px solid var(--l3-border-light);
  background: var(--l3-surface-secondary);
  animation: rise 500ms var(--ease-out) calc(var(--at) + 100ms) both;
}

/* Lemonn: lime-washed, raised, popping in a beat after. */
.vsTile[data-side='lemonn'] {
  border: 1px solid color-mix(in srgb, var(--l3-content-accent-success-default) 35%, transparent);
  background: linear-gradient(160deg, color-mix(in srgb, var(--app-rewards-lime) 26%, var(--l3-surface-primary)), var(--l3-surface-primary) 80%);
  box-shadow: var(--l3-shadow-elevation-medium);
  animation: pop 550ms var(--spring) calc(var(--at) + 1000ms) both;
}

.vsName {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.vsFig {
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.vsTile[data-side='others'] .vsFig {
  color: var(--l3-content-tertiary);
}

.vsTile[data-side='lemonn'] .vsFig {
  color: var(--l3-content-accent-success-default);
}

.vsPer {
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
}

/* A line strikes the other brokers' total once it has counted up. */
.struck {
  position: relative;
}

.struck::after {
  content: '';
  position: absolute;
  inset: 50% -4% auto;
  height: 2px;
  border-radius: var(--l3-radius-full);
  background: var(--l3-content-tertiary);
  transform: rotate(-6deg) scaleX(0);
  transform-origin: 0 50%;
  animation: strike 350ms var(--ease-out) calc(var(--at) + 1050ms) forwards;
}

.vsBadge {
  position: absolute;
  inset: 50% auto auto 50%;
  display: grid;
  place-items: center;
  width: var(--l3-size-32);
  height: var(--l3-size-32);
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-inverted);
  color: var(--l3-content-inverted);
  font: var(--l3-text-label-10);
  translate: -50% -50%;
  box-shadow: 0 0 0 var(--l3-spacing-04) var(--l3-surface-primary);
  animation: pop 450ms var(--spring) calc(var(--at) + 600ms) both;
}

.saveLine {
  display: flex;
  align-items: center;
  gap: var(--l3-spacing-08);
  margin: 0;
  padding: var(--l3-spacing-12) var(--l3-spacing-16);
  border-radius: var(--l3-radius-12);
  background: var(--l3-surface-accent-success-light);
  font: var(--l3-text-description-14);
  color: var(--l3-content-primary);
  animation: rise 500ms var(--ease-out) calc(var(--at) + 1300ms) both;
}

.saveLine strong {
  color: var(--l3-content-accent-success-default);
  font-variant-numeric: tabular-nums;
}

.saveIcon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--l3-size-24);
  height: var(--l3-size-24);
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-accent-success-default);
  color: var(--l3-static-white);
  font: var(--l3-text-label-12);
}

/* ── P2 · Bars ── */
.barRow {
  display: grid;
  grid-template-columns: var(--l3-size-96) 1fr auto;
  align-items: center;
  gap: var(--l3-spacing-12);
  animation: rise 500ms var(--ease-out) calc(var(--at) + 100ms) both;
}

.barRow + .barRow {
  animation-delay: calc(var(--at) + 250ms);
}

.barName {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.barFig {
  min-width: 6ch;
  font: var(--l3-text-heading-16);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.track {
  position: relative;
  height: var(--l3-size-28);
  overflow: hidden;
  border-radius: var(--l3-radius-08);
  background: var(--l3-surface-secondary);
}

.fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: calc(var(--w) * 100%);
  border-radius: var(--l3-radius-08);
  transform-origin: 0 50%;
  animation: grow 900ms var(--l3-motion-easing-decelerate) calc(var(--at) + 200ms) both;
}

.fill[data-side='others'] {
  background: var(--l3-content-tertiary);
}

.fill[data-side='lemonn'] {
  background: var(--l3-content-accent-success-default);
}

/* The gap on Lemonn's track: what the user doesn't pay — hatched lime, labelled, arriving once the bars are in. */
.gap {
  position: absolute;
  inset: 0 0 0 calc(var(--from) * 100%);
  display: grid;
  place-items: center;
  border: 1px dashed var(--l3-content-accent-success-default);
  border-radius: var(--l3-radius-08);
  background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--app-rewards-lime) 35%, transparent) 0 var(--l3-spacing-04), color-mix(in srgb, var(--app-rewards-lime) 12%, transparent) var(--l3-spacing-04) var(--l3-spacing-08));
  font: var(--l3-text-label-10);
  color: var(--l3-content-accent-success-default);
  white-space: nowrap;
  animation: gapIn 600ms var(--spring) calc(var(--at) + 1150ms) both;
}

.barNote {
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
  animation: rise 500ms var(--ease-out) calc(var(--at) + 1400ms) both;
}

/* ── P3 · Receipt ── */
.receipt {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-12);
  padding: var(--l3-spacing-16) var(--l3-spacing-16) var(--l3-spacing-24);
  background: var(--l3-surface-secondary);
  border-radius: var(--l3-radius-12) var(--l3-radius-12) 0 0;
  /* the torn bottom edge: a row of small teeth */
  mask: conic-gradient(from -45deg at bottom, transparent, black 1deg 89deg, transparent 90deg) 50% / var(--l3-spacing-12) 100%;
  animation: printIn 700ms var(--ease-out) calc(var(--at) + 50ms) both;
}

.receiptTitle {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.rLine {
  display: flex;
  justify-content: space-between;
  gap: var(--l3-spacing-12);
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
  font-variant-numeric: tabular-nums;
  animation: rise 450ms var(--ease-out) calc(var(--at) + 250ms + var(--i) * 220ms) both;
}

.rTotal {
  padding-top: var(--l3-spacing-12);
  border-top: 1px dashed var(--l3-border-intense);
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
}

.rTotal strong {
  font: var(--l3-text-heading-20);
}

/* The stamp: a round green SAVED ₹2,000, pressed on at an angle (lands big, then settles). */
.stamp {
  position: absolute;
  bottom: var(--l3-spacing-12); /* in the empty middle of the "You pay" row, clear of the amounts */
  left: 64%;
  translate: -50% 0;
  display: grid;
  place-content: center;
  justify-items: center;
  width: var(--l3-size-64);
  height: var(--l3-size-64);
  border: 2px solid var(--l3-content-accent-success-default);
  border-radius: var(--l3-radius-full);
  box-shadow: inset 0 0 0 var(--l3-spacing-04) var(--l3-surface-secondary), inset 0 0 0 calc(var(--l3-spacing-04) + 1px) var(--l3-content-accent-success-default);
  color: var(--l3-content-accent-success-default);
  font: var(--l3-text-label-10);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  rotate: -14deg;
  opacity: 0.9;
  animation: stamp 450ms var(--l3-motion-easing-accelerate) calc(var(--at) + 1350ms) both;
}

.stamp strong {
  font: var(--l3-text-label-12);
  letter-spacing: 0;
}

/* ── P4 · 100 orders ── */
.gridHead {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--l3-spacing-12);
}

.gridSaved {
  font: var(--l3-text-heading-16);
  color: var(--l3-content-accent-success-default);
  font-variant-numeric: tabular-nums;
  animation: rise 500ms var(--ease-out) var(--at) both;
}

.grid {
  display: grid;
  grid-template-columns: repeat(20, 1fr);
  gap: var(--l3-spacing-04);
  padding: var(--l3-spacing-12);
  border: 1px solid var(--l3-border-light);
  border-radius: var(--l3-radius-16);
}

/* Each dot fills lime in a diagonal wave (--i = row + column). The waiver: only the left half of each dot. */
.dot {
  aspect-ratio: 1;
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-secondary);
  background-image: linear-gradient(90deg, var(--app-rewards-lime) 0 100%);
  background-repeat: no-repeat;
  background-size: 0% 100%;
  animation: dotFill 300ms var(--ease-out) calc(var(--at) + 100ms + var(--i) * 50ms) forwards;
  --to: 100%;
}

.grid[data-half] .dot {
  --to: 50%;
}

.gridCaption {
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
  animation: rise 500ms var(--ease-out) calc(var(--at) + 1500ms) both;
}

/* ── P5 · Savings hero (above the card) ── */
.section[data-layout='hero'] {
  align-items: center;
  gap: var(--l3-spacing-04);
  margin: 0 0 var(--l3-spacing-04);
  text-align: center;
  --at: calc(var(--d) + 200ms);
}

.heroLabel {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
  animation: rise 500ms var(--ease-out) var(--at) both;
}

.heroFig {
  font: var(--l3-text-heading-36);
  font-size: calc(1.4 * var(--l3-text-heading-36-size));
  line-height: 1;
  color: var(--l3-content-accent-success-default);
  font-variant-numeric: tabular-nums;
  animation: pop 600ms var(--spring) var(--at) both;
}

.heroSub {
  max-width: 30ch;
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
  animation: rise 500ms var(--ease-out) calc(var(--at) + 200ms) both;
}

.heroBelow {
  --at: calc(var(--d) + 900ms);
}

.perRow {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--l3-spacing-08);
}

.perChip {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-02);
  padding: var(--l3-spacing-12);
  border: 1px solid var(--l3-border-light);
  border-radius: var(--l3-radius-12);
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
  animation: rise 500ms var(--ease-out) calc(var(--at) + 150ms) both;
}

.perChip strong {
  font: var(--l3-text-heading-16);
  color: var(--l3-content-tertiary);
}

.perChip[data-side='lemonn'] {
  border-color: color-mix(in srgb, var(--l3-content-accent-success-default) 35%, transparent);
  background: var(--l3-surface-accent-success-light);
}

.perChip[data-side='lemonn'] strong {
  color: var(--l3-content-accent-success-default);
}

@keyframes rise {
  from { opacity: 0; translate: 0 var(--l3-spacing-12); }
}

@keyframes pop {
  from { opacity: 0; scale: 0.85; }
}

@keyframes strike {
  to { transform: rotate(-6deg) scaleX(1); }
}

@keyframes grow {
  from { transform: scaleX(0); }
}

@keyframes gapIn {
  from { opacity: 0; scale: 0.9; }
}

@keyframes printIn {
  from { opacity: 0; clip-path: inset(0 0 100% 0); }
  to { opacity: 1; clip-path: inset(0 0 0 0); }
}

@keyframes stamp {
  0% { opacity: 0; scale: 2.2; }
  70% { opacity: 0.9; scale: 0.94; }
  100% { opacity: 0.9; scale: 1; }
}

@keyframes dotFill {
  to { background-size: var(--to) 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .section * { animation: none !important; }
  .dot { background-size: var(--to) 100%; }
  .struck::after { transform: rotate(-6deg) scaleX(1); }
}

/* Claim now: the savings section leaves with the rest of the page's text. */
[data-claimed] .section {
  animation: sectionOut 300ms var(--ease-out) both;
}

@keyframes sectionOut {
  to { opacity: 0; translate: 0 var(--l3-spacing-08); }
}
```

### `src/flows/rewards/screens/Layouts.tsx`

```tsx
// Welcome reward · page layouts (design ask, 8 Dec: "show savings in a better way — more structures of the page, and
// beyond the card"). The same information as the first welcome — the greeting, the reward, Lemonn vs other brokers on
// the next 100 orders, and what the user saves — told five ways, each its own section under the card (setting "Page
// layout", also beside the phone):
//   P1 Versus      — two tiles, Other brokers (grey, struck) vs Lemonn (lime, raised), a VS coin, a savings ribbon.
//   P2 Bars        — two bars over 100 orders; Lemonn's track shows the gap as the saving.
//   P3 Receipt     — the 100 orders as a bill: brokerage, the reward taking it off, "You pay", a SAVED stamp.
//   P4 100 orders  — a 20 × 5 grid, one dot per order, filling lime (waiver: half of each dot), the saving counting.
//   P5 Savings hero — "You save ₹2,000" as the page's hero, above the card.
// Every number comes from savingsPlan (data.ts), so both rewards work: free orders (₹0 vs ₹20, ₹2,000 saved) and the
// waiver (₹10 vs ₹20, ₹1,000 saved on 100 orders).
import type { CSSProperties } from 'react'
import { inr } from '../../../shared/data/format'
import { t } from '../copy'
import type { SavingsPlan } from '../data'
import { useCount } from './useCount'
import styles from './Layouts.module.css'

export type Layout = 'card' | 'versus' | 'bars' | 'receipt' | 'grid' | 'hero'
type Props = { plan: SavingsPlan; free: boolean; delay: number; run: number }

const rupees = (n: number) => inr(n, 0)
const v = (vars: Record<string, string | number>) => vars as CSSProperties

/** "Brokerage on your next 100 orders" over every layout's comparison. */
function Title({ plan }: { plan: SavingsPlan }) {
  return <span className={styles.title}>{t('welcome.compareTitle', { orders: plan.orders })}</span>
}

/** "You save ₹2,000 on your next 100 orders", the figure counting up. */
function SaveLine({ plan, delay, run }: Omit<Props, 'free'>) {
  const saved = useCount(plan.saved, { delay, ms: 900, run })
  return (
    <p className={styles.saveLine}>
      <span className={styles.saveIcon} aria-hidden="true">₹</span>
      <span>{t('save.youSave')} <strong>{rupees(saved)}</strong> {t('save.onNext', { orders: plan.orders })}</span>
    </p>
  )
}

/** P1 · Versus: Other brokers (grey; its total counts up, then a line strikes it) vs Lemonn (lime, raised, popping in). */
function Versus({ plan, delay, run }: Props) {
  const others = useCount(plan.others, { delay: delay + 200, ms: 800, run })
  return (
    <section className={styles.section} data-layout="versus">
      <Title plan={plan} />
      <div className={styles.vsRow}>
        <div className={styles.vsTile} data-side="others">
          <span className={styles.vsName}>{t('compare.others')}</span>
          <strong className={styles.vsFig}><span className={styles.struck}>{rupees(others)}</span></strong>
          <span className={styles.vsPer}>{t('layout.perOrder', { amount: rupees(plan.perOthers) })}</span>
        </div>
        <span className={styles.vsBadge} aria-hidden="true">{t('layout.vs')}</span>
        <div className={styles.vsTile} data-side="lemonn">
          <span className={styles.vsName}>{t('compare.lemonn')}</span>
          <strong className={styles.vsFig}>{rupees(plan.lemonn)}</strong>
          <span className={styles.vsPer}>{t('layout.perOrder', { amount: rupees(plan.perLemonn) })}</span>
        </div>
      </div>
      <SaveLine plan={plan} delay={delay + 1200} run={run} />
    </section>
  )
}

/** P2 · Bars: Other brokers fills its whole track; Lemonn fills only what it costs (₹0, or half), and the rest of its
 *  track — the gap — is the saving, hatched lime, labelled. */
function Bars({ plan, delay, run }: Props) {
  const share = plan.lemonn / plan.others
  const others = useCount(plan.others, { delay: delay + 150, ms: 900, run })
  return (
    <section className={styles.section} data-layout="bars">
      <Title plan={plan} />
      <div className={styles.barRow}>
        <span className={styles.barName}>{t('compare.others')}</span>
        <span className={styles.track}><span className={styles.fill} data-side="others" style={v({ '--w': 1 })} /></span>
        <strong className={styles.barFig}>{rupees(others)}</strong>
      </div>
      <div className={styles.barRow}>
        <span className={styles.barName}>{t('compare.lemonn')}</span>
        <span className={styles.track}>
          <span className={styles.fill} data-side="lemonn" style={v({ '--w': share })} />
          <span className={styles.gap} style={v({ '--from': share })}>{t('layout.barsSave', { amount: rupees(plan.saved) })}</span>
        </span>
        <strong className={`${styles.barFig} ${styles.win}`}>{rupees(plan.lemonn)}</strong>
      </div>
      <span className={styles.barNote}>{t('layout.perOrder', { amount: rupees(plan.perLemonn) })} · {t('compare.others')} {t('layout.perOrder', { amount: rupees(plan.perOthers) })}</span>
    </section>
  )
}

/** P3 · Receipt: the next 100 orders as a bill — brokerage, the reward taking it off, what's left to pay — torn at the
 *  bottom, a round SAVED stamp pressed onto it. */
function Receipt({ plan, free, delay, run }: Props) {
  const pay = useCount(plan.lemonn, { from: plan.others, delay: delay + 700, ms: 800, run })
  return (
    <section className={styles.section} data-layout="receipt">
      <div className={styles.receipt}>
        <span className={styles.receiptTitle}>{t('layout.receiptTitle', { orders: plan.orders })}</span>
        <div className={styles.rLine} style={v({ '--i': 0 })}>
          <span>{t('layout.receiptBrokerage', { orders: plan.orders, per: rupees(plan.perOthers) })}</span>
          <span>{rupees(plan.others)}</span>
        </div>
        <div className={styles.rLine} style={v({ '--i': 1 })}>
          <span>{free ? t('layout.receiptFree') : t('layout.receiptWaiver')}</span>
          <span className={styles.win}>−{rupees(plan.saved)}</span>
        </div>
        <div className={`${styles.rLine} ${styles.rTotal}`} style={v({ '--i': 2 })}>
          <span>{t('layout.receiptPay')}</span>
          <strong>{rupees(pay)}</strong>
        </div>
        <span className={styles.stamp} aria-hidden="true">
          <span>{t('layout.stamp')}</span>
          <strong>{rupees(plan.saved)}</strong>
        </span>
      </div>
    </section>
  )
}

/** P4 · 100 orders: one dot per order (20 × 5), filling lime in a wave (the waiver: half of each dot); the saving counts with it. */
function Grid({ plan, free, delay, run }: Props) {
  const saved = useCount(plan.saved, { delay: delay + 100, ms: 1300, run })
  return (
    <section className={styles.section} data-layout="grid">
      <div className={styles.gridHead}>
        <Title plan={plan} />
        <strong className={styles.gridSaved}>{t('layout.gridSaved', { amount: rupees(saved) })}</strong>
      </div>
      <div className={styles.grid} data-half={free ? undefined : ''} aria-hidden="true">
        {Array.from({ length: plan.orders }, (_, i) => (
          <span key={i} className={styles.dot} style={v({ '--i': (i % 20) + Math.floor(i / 20) })} />
        ))}
      </div>
      <span className={styles.gridCaption}>{free ? t('layout.gridFree', { orders: plan.orders }) : t('layout.gridWaiver')}</span>
    </section>
  )
}

/** P5 · Savings hero: what the user keeps, huge, counting up — then what it's made of. (Above the card.) */
function Hero({ plan, delay, run }: Props) {
  const saved = useCount(plan.saved, { delay: delay - 800, ms: 1200, run })
  return (
    <section className={styles.section} data-layout="hero">
      <span className={styles.heroLabel}>{t('save.youSave')}</span>
      <strong className={styles.heroFig}>{rupees(saved)}</strong>
      <span className={styles.heroSub}>{t('layout.heroSub', { orders: plan.orders, per: rupees(plan.perOthers) })}</span>
    </section>
  )
}

/** P5, under the card: the two per-order prices side by side, Lemonn's in green. */
export function HeroBelow({ plan }: { plan: SavingsPlan }) {
  return (
    <section className={`${styles.section} ${styles.heroBelow}`}>
      <Title plan={plan} />
      <div className={styles.perRow}>
        <span className={styles.perChip} data-side="lemonn"><span>{t('compare.lemonn')}</span><strong>{t('layout.perOrder', { amount: rupees(plan.perLemonn) })}</strong></span>
        <span className={styles.perChip}><span>{t('compare.others')}</span><strong>{t('layout.perOrder', { amount: rupees(plan.perOthers) })}</strong></span>
      </div>
    </section>
  )
}

/** The savings section for the picked layout ('card' = the first welcome's own table, drawn by Welcome). */
export function SavingsSection({ layout, ...props }: Props & { layout: Exclude<Layout, 'card'> }) {
  switch (layout) {
    case 'versus': return <Versus {...props} />
    case 'bars': return <Bars {...props} />
    case 'receipt': return <Receipt {...props} />
    case 'grid': return <Grid {...props} />
    case 'hero': return <Hero {...props} />
  }
}
```

### `src/flows/rewards/screens/Welcome.module.css`

```css
/* rewards-01 · Welcome reward (Welcome.tsx). Centred, airy: eyebrow → title → the pass (the one rich object) → what it
   means (bars or one order) → one line of body. Timeline (ms): title 0–400 · pass rises 150–850 · sparks 380–1300 ·
   the figure lands / counts 500–2100 · sweep 1100–2000 · lines under it 1300+ (120 apart). */
.page {
  position: relative;
  isolation: isolate;
  --s: 1400ms; /* the lime sweep that opens the page (below) */
  --d: calc(var(--s) + 300ms); /* the card is in by then */
  --ease-out: var(--l3-motion-easing-decelerate);
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* a small overshoot for things that "land". L3 gap: no spring easing. */
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--l3-spacing-12);
  padding: var(--l3-spacing-32) var(--l3-spacing-24) 0;
  text-align: center;
}

.eyebrow,
.title {
  animation: blurIn 700ms var(--ease-out) var(--d) both;
}

/* Edge to edge: the screen draws under the status bar and the navigation bar (data-edge-to-edge in Welcome.tsx);
   their heights come in as --os-inset-top / --os-inset-bottom. The header is see-through, its hairline gone. */
.screen.screen {
  isolation: isolate;
}

/* What the sweep leaves behind: a soft lime-to-green wash at the top of the screen — behind the status bar and the
   header too — fading down to white (reference: the user's 1080x1350 video). */
.screen.screen::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  z-index: 0;
  height: calc(6 * var(--l3-spacing-64));
  background: linear-gradient(to bottom,
    color-mix(in srgb, color-mix(in srgb, var(--app-rewards-lime) 80%, var(--l3-content-accent-success-default)) 30%, transparent) 0%,
    color-mix(in srgb, var(--app-rewards-lime) 14%, transparent) 45%,
    transparent 100%);
  pointer-events: none;
  animation: tintIn 900ms var(--ease-out, ease-out) 1100ms both;
}

.bar.bar {
  padding-top: var(--os-inset-top, 0px);
  background: transparent;
  box-shadow: none;
}

.dock.dock {
  padding-bottom: calc(var(--l3-spacing-16) + var(--os-inset-bottom, 0px));
  background: transparent;
  box-shadow: none;
}

.eyebrow {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.title {
  max-width: 17ch;
  margin: 0;
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
  text-wrap: balance;
  animation-delay: calc(var(--d) + 60ms);
}

/* ── The pass ── */
.stage {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  margin: var(--l3-spacing-16) 0 var(--l3-spacing-08);
  perspective: 900px; /* the 3D depth the card turns in. L3 gap: no perspective token. */
}

/* Apple Wallet feel, after the card lands: it floats (a slow 3D sway) and tilts toward the pointer (--rx / --ry,
   Welcome.tsx), easing back when let go. The float is the `rotate` property, the tilt `transform`, so they add up. */
.tilt {
  display: block;
  width: 100%;
  transform-style: preserve-3d;
  perspective: 900px;
  transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform var(--l3-motion-duration-medium) var(--ease-out);
  animation: float 6s ease-in-out calc(var(--d) + 2600ms) infinite;
}

/* A soft lime halo that breathes in behind the pass. */
.glow {
  position: absolute;
  inset: 12% 10%;
  border-radius: var(--l3-radius-32);
  background: var(--app-rewards-lime);
  filter: blur(calc(4 * var(--l3-spacing-12)));
  opacity: 0;
  animation: glow 1600ms var(--ease-out) calc(var(--d) + 300ms) both;
}

.pass {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--l3-spacing-04);
  width: 100%;
  overflow: hidden;
  padding: var(--l3-spacing-20, 20px) var(--l3-spacing-20, 20px) var(--l3-spacing-16);
  border: 0;
  border-radius: var(--l3-radius-24);
  background:
    radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--app-rewards-lime) 22%, transparent), transparent 60%),
    var(--app-rewards-pass);
  box-shadow: var(--l3-shadow-elevation-high);
  color: var(--app-rewards-pass-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transform-origin: 50% 100%;
  animation: passIn 900ms var(--l3-motion-easing-decelerate) calc(var(--s) - 200ms) backwards; /* not "both": once in, no leftover blur(0) filter flattening the real card's 3D */
}

/* The sheen: a soft light spot where the pointer is (top-left at rest), like light on a real card. */
.shine {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(60% 80% at var(--mx, 20%) var(--my, 0%), color-mix(in srgb, var(--app-rewards-pass-text) 16%, transparent), transparent 70%);
  pointer-events: none;
  transition: background var(--l3-motion-duration-short) linear;
}

/* The light layers, clipped to the card (so the card itself needn't clip — the real card keeps its 3D). */
.fx {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  pointer-events: none;
}

/* A light sweep crossing the pass once, after it lands. */
.sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 35%, color-mix(in srgb, var(--app-rewards-pass-text) 22%, transparent) 50%, transparent 65%);
  translate: -120% 0;
  animation: sweep 900ms var(--ease-out) calc(var(--d) + 1100ms) both;
  pointer-events: none;
}

.passTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.passLabel {
  font: var(--l3-text-label-12);
  color: color-mix(in srgb, var(--app-rewards-pass-text) 64%, transparent);
}

.passChip {
  padding: var(--l3-spacing-04) var(--l3-spacing-08);
  border-radius: var(--l3-radius-full);
  background: color-mix(in srgb, var(--app-rewards-lime) 18%, transparent);
  font: var(--l3-text-label-10);
  color: var(--app-rewards-lime);
}

/* Problem 1, in order (ms after the screen opens): 600 the ₹20 rises in, big, in the price's place (white) · 1150 a
   line strikes through it · 1500–2100 it shrinks to Heading/20 and slides right to its spot beside the price, fading
   to 48% · 1900 the lime ₹0 springs into the big spot. The ₹20 stays there, small and struck, so the cut reads.
   (--shift / --big are measured in Welcome.tsx: from the ₹20's spot to the ₹0's, and the ₹0's size over the ₹20's.) */
.drop {
  display: flex;
  align-items: baseline;
  gap: var(--l3-spacing-12);
  margin-top: var(--l3-spacing-16);
}

.dropNew,
.count {
  font: var(--l3-text-heading-36);
  font-size: calc(1.6 * var(--l3-text-heading-36-size));
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.dropNew {
  color: var(--app-rewards-lime);
  animation: dropNew 650ms var(--spring) calc(var(--d) + 1900ms) both;
}

.dropOld {
  position: relative;
  font: var(--l3-text-heading-20);
  color: color-mix(in srgb, var(--app-rewards-pass-text) 48%, transparent);
  font-variant-numeric: tabular-nums;
  transform-origin: left bottom;
  opacity: 0;
}

.drop[data-ready] .dropOld {
  animation: oldIn 400ms var(--ease-out) calc(var(--d) + 600ms) both, oldAway 600ms var(--l3-motion-easing-standard) calc(var(--d) + 1500ms) forwards;
}

/* The strike: a line drawn left to right across the ₹20 while it's still big (it shrinks with it). */
.dropOld::after {
  content: '';
  position: absolute;
  inset: 50% -2px auto;
  height: 2px;
  border-radius: var(--l3-radius-full);
  background: currentColor;
  transform: rotate(-8deg) scaleX(0);
  transform-origin: left;
}

.drop[data-ready] .dropOld::after {
  animation: strike 350ms var(--ease-out) calc(var(--d) + 1150ms) both;
}

/* Problem 2: the waiver counts up (Welcome.tsx useCount) and settles with a tiny pop. Smaller than the ₹0 (design
   ask, 8 Dec): a long figure like ₹10,000 at 1.2× Heading/36, not 1.6×. */
.count {
  margin-top: var(--l3-spacing-16);
  font-size: calc(1.2 * var(--l3-text-heading-36-size));
  color: var(--app-rewards-lime);
  animation: pop 500ms var(--spring) calc(var(--d) + 1850ms) both;
}

.passUnit {
  font: var(--l3-text-label-14);
  color: color-mix(in srgb, var(--app-rewards-pass-text) 64%, transparent);
}

.passFoot {
  display: flex;
  justify-content: space-between;
  gap: var(--l3-spacing-12);
  width: 100%;
  margin-top: var(--l3-spacing-16);
  padding-top: var(--l3-spacing-12);
  border-top: 1px solid color-mix(in srgb, var(--app-rewards-pass-text) 14%, transparent);
  font: var(--l3-text-description-12);
  color: color-mix(in srgb, var(--app-rewards-pass-text) 64%, transparent);
}

.passFoot strong {
  font: var(--l3-text-label-12);
  color: var(--app-rewards-pass-text);
  font-variant-numeric: tabular-nums;
}

/* Sparks: tiny dots flying out from the pass's centre once, then gone. */
.sparks {
  position: absolute;
  inset: 50% auto auto 50%;
  pointer-events: none;
}

.spark {
  position: absolute;
  width: var(--l3-spacing-06);
  height: var(--l3-spacing-06);
  border-radius: var(--l3-radius-full);
  background: var(--app-rewards-lime);
  opacity: 0;
  animation: spark 900ms var(--ease-out) both;
}

.spark[data-tone='white'] {
  width: var(--l3-spacing-04);
  height: var(--l3-spacing-04);
  background: var(--l3-content-tertiary);
}

.spark[data-tone='gold'] {
  background: var(--l3-extra-gold-200);
}

/* ── Under the pass ── */
.below {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-12);
  width: 100%;
  margin-top: var(--l3-spacing-16);
  text-align: left;
}

.belowTitle {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
  animation: rise 500ms var(--ease-out) calc(var(--d) + 1250ms) both;
}

/* "Brokerage on your next 100 orders": two columns split by a hairline, each a label over its figure. */
.table {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0;
  padding: var(--l3-spacing-16) 0;
  border: 1px solid var(--l3-border-light);
  border-radius: var(--l3-radius-16);
  text-align: center;
}

.table div {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-04);
  animation: rise 500ms var(--ease-out) calc(var(--d) + 1450ms + var(--i) * 140ms) both;
}

.table div + div {
  border-left: 1px solid var(--l3-border-light);
}

.table dt {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.table dd {
  margin: 0;
  font: var(--l3-text-heading-20);
  color: var(--l3-content-primary);
  font-variant-numeric: tabular-nums;
}

.table .tableWin {
  color: var(--l3-content-accent-success-default);
}

.table .dim {
  color: var(--l3-content-tertiary);
}

.dim {
  color: var(--l3-content-tertiary);
}

/* One order, line by line (problem 2). */
.line {
  display: flex;
  justify-content: space-between;
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
  font-variant-numeric: tabular-nums;
  animation: rise 500ms var(--ease-out) calc(var(--d) + 1400ms + var(--i) * 160ms) both;
}

.lineTotal {
  padding-top: var(--l3-spacing-12);
  border-top: 1px dashed var(--l3-border-light);
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
}

.lineTotal strong {
  font: var(--l3-text-heading-16);
}

.up {
  color: var(--l3-content-accent-success-default);
}

.body {
  max-width: 32ch;
  margin: var(--l3-spacing-12) 0 0;
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
  animation: rise 500ms var(--ease-out) calc(var(--d) + 1900ms) both;
}

/* ── The sweep ── as the page opens, a soft blurred wash of lime and green rises from the bottom of the screen and
   passes off the top (0–1.3 s), as in the reference video; it leaves the light tint at the top (.screen::before). Then the
   card intro and the rest (everything waits --s). Drawn over the whole screen (Welcome.tsx portals it into the page). */
.sweep2 {
  position: absolute;
  inset: 0;
  z-index: var(--app-layer-scrim);
  overflow: hidden;
  pointer-events: none;
}

.sweep2 span {
  position: absolute;
  inset: auto -30% 0;
  height: 140%;
  /* One soft band, no blobs: lime fading in, a touch of green at its heart, fading out — then blurred heavily. */
  background: linear-gradient(to top,
    transparent 0%,
    color-mix(in srgb, var(--app-rewards-lime) 35%, transparent) 22%,
    color-mix(in srgb, var(--app-rewards-lime) 70%, var(--l3-content-accent-success-default)) 48%,
    color-mix(in srgb, var(--app-rewards-lime) 45%, transparent) 72%,
    transparent 100%);
  filter: blur(calc(5 * var(--l3-spacing-12)));
  opacity: 0.85;
  transform: translate3d(0, 100%, 0);
  will-change: transform, opacity; /* its own GPU layer: the blur is drawn once, the band only moves */
  animation: sweepUp 1500ms linear both;
}

/* One even, linear move from below the screen to above it (the same speed all the way, no stops); it fades in at the start and
   out at the end, so its edges never show. */
@keyframes sweepUp {
  0% { transform: translate3d(0, 100%, 0); opacity: 0; }
  15% { opacity: 0.85; }
  80% { opacity: 0.85; }
  100% { transform: translate3d(0, -110%, 0); opacity: 0; }
}

@keyframes tintIn {
  from { opacity: 0; }
}

/* Text comes into focus: from blurred and faint to sharp (the reference's title). */
@keyframes blurIn {
  from { opacity: 0; filter: blur(var(--l3-spacing-08)); translate: 0 var(--l3-spacing-08); }
}

/* ── Card look: Titanium · 3D ── the same card made physical: a body with thickness (a stacked edge under it) and a
   deep, soft shadow; a slow silver shimmer gliding across it; embossed figures; its content
   lifted off the surface (translateZ) so it parallaxes as the card tilts; a wider idle sway to show the depth. */

.page[data-look='titanium'] .pass {
  overflow: visible;
  transform-style: preserve-3d;
  background:
    radial-gradient(90% 70% at 100% 0%, color-mix(in srgb, var(--app-rewards-lime) 18%, transparent), transparent 60%),
    linear-gradient(135deg,
      color-mix(in srgb, var(--app-rewards-pass) 78%, var(--app-rewards-pass-text)) 0%,
      var(--app-rewards-pass) 42%,
      color-mix(in srgb, var(--app-rewards-pass) 70%, var(--l3-base-neutral-black-base)) 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--app-rewards-pass-text) 22%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--l3-base-neutral-black-base) 60%, transparent),
    0 1px 0 color-mix(in srgb, var(--app-rewards-pass) 80%, var(--app-rewards-pass-text)),
    0 2px 0 color-mix(in srgb, var(--app-rewards-pass) 90%, var(--app-rewards-pass-text)),
    0 3px 0 color-mix(in srgb, var(--app-rewards-pass) 80%, var(--l3-base-neutral-black-base)),
    0 4px 0 color-mix(in srgb, var(--app-rewards-pass) 60%, var(--l3-base-neutral-black-base)),
    0 18px 30px -10px color-mix(in srgb, var(--l3-base-neutral-black-base) 55%, transparent),
    0 40px 60px -24px color-mix(in srgb, var(--l3-base-neutral-black-base) 45%, transparent);
}

.page[data-look='titanium'] .pass > :is(.passTop, .drop, .count, .heroLabel, .passUnit, .passFoot) {
  transform: translateZ(18px);
}

.page[data-look='titanium'] :is(.dropNew, .count) {
  text-shadow:
    0 1px 0 color-mix(in srgb, var(--l3-base-neutral-black-base) 70%, transparent),
    0 -1px 0 color-mix(in srgb, var(--app-rewards-pass-text) 18%, transparent),
    0 0 24px color-mix(in srgb, var(--app-rewards-lime) 35%, transparent);
}

.page[data-look='titanium'] .tilt {
  animation: floatReal 7s ease-in-out calc(var(--d) + 900ms) infinite;
}

/* The shimmer: a silver band gliding diagonally across, forever, slowly. */
.holo {
  position: absolute;
  inset: 0;
  /* Silver, not colour (design ask, 8 Dec): a bright cool-white band with soft silver shoulders, like light on metal. */
  background: linear-gradient(115deg,
    transparent 32%,
    color-mix(in srgb, var(--l3-base-neutral-charcoal-200) 22%, transparent) 42%,
    color-mix(in srgb, var(--l3-base-neutral-white-base) 38%, transparent) 50%,
    color-mix(in srgb, var(--l3-base-neutral-charcoal-200) 22%, transparent) 58%,
    transparent 68%);
  background-size: 300% 100%;
  mix-blend-mode: screen;
  opacity: 0.7;
  animation: holo 5.5s linear calc(var(--d) + 1400ms) infinite;
}

@keyframes holo {
  from { background-position: 100% 0; }
  to { background-position: -50% 0; }
}

@keyframes floatReal {
  0%, 100% { rotate: 1 0 0 0deg; }
  25% { rotate: 1 -1 0 6deg; }
  50% { rotate: 0 1 0 5deg; }
  75% { rotate: 1 1 0 -5deg; }
}

/* ── Card look: Reward coin · 3D ₹ (design ask, 8 Dec, from a "You won £10" reference) ── the dark pass with a lime
   hairline and a soft green glow, the label in lime capitals, the figure in lime, and a 3D lime ₹ coin on the right in
   the same blurred green glow, sparkles twinkling round it. The chip makes way for the coin. Motion (ms after the
   screen opens): the glow blooms (--s + 100); the coin spins in, two and a half turns, landing with a little bounce
   (--s + 200, 1.3 s); then it floats and sways in 3D, a glint crossing its face every few seconds; the sparkles
   twinkle in turn; the card's glow breathes. L3 gap: no coin / 3D object; built from L3 lime and green. */
.page[data-look='coin'] .pass {
  background:
    radial-gradient(55% 75% at 88% 38%, color-mix(in srgb, var(--app-rewards-lime) 26%, transparent), transparent 70%),
    radial-gradient(120% 90% at 0% 100%, color-mix(in srgb, var(--l3-content-accent-success-default) 14%, transparent), transparent 60%),
    var(--app-rewards-pass);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--app-rewards-lime) 22%, transparent),
    0 var(--l3-spacing-16) var(--l3-spacing-48) calc(-1 * var(--l3-spacing-16)) color-mix(in srgb, var(--app-rewards-lime) 45%, transparent),
    var(--l3-shadow-elevation-high);
  animation:
    passIn 900ms var(--l3-motion-easing-decelerate) calc(var(--s) - 200ms) backwards,
    cardBreathe 4s ease-in-out calc(var(--d) + 1500ms) infinite;
}

.page[data-look='coin'] .passLabel {
  font: var(--l3-text-label-10);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--app-rewards-lime);
}

.page[data-look='coin'] :is(.passChip, .saveBadge) {
  display: none;
}

/* Room for the coin: the figure and the lines above the foot stop short of it. */
.page[data-look='coin'] .pass > :is(.passTop, .drop, .count, .heroLabel, .passUnit) {
  max-width: calc(100% - var(--l3-size-96) - var(--l3-spacing-08));
}

.coinWrap {
  position: absolute;
  top: var(--l3-spacing-16);
  right: var(--l3-spacing-16);
  width: var(--l3-size-96);
  height: var(--l3-size-96);
  perspective: 500px;
  pointer-events: none;
}

/* The same soft blurred glow as the reference, behind the coin. */
.coinGlow {
  position: absolute;
  inset: -40%;
  border-radius: var(--l3-radius-full);
  background: radial-gradient(circle, color-mix(in srgb, var(--app-rewards-lime) 90%, transparent) 0%, color-mix(in srgb, var(--app-rewards-lime) 45%, transparent) 35%, color-mix(in srgb, var(--l3-content-accent-success-default) 25%, transparent) 55%, transparent 72%);
  filter: blur(var(--l3-spacing-16));
  opacity: 0.8;
  animation:
    coinGlowIn 900ms var(--ease-out) calc(var(--s) + 100ms) both,
    coinGlowPulse 3s ease-in-out calc(var(--s) + 1400ms) infinite;
}

.coin {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  animation:
    coinSpin 1300ms cubic-bezier(0.2, 0.8, 0.25, 1.05) calc(var(--s) + 200ms) both,
    coinSway 5s ease-in-out calc(var(--s) + 1500ms) infinite;
}

/* The edge: discs stacked through the coin's thickness, darker green, so it reads as solid when it turns. */
.coinEdge {
  position: absolute;
  inset: 0;
  border-radius: var(--l3-radius-full);
  background: color-mix(in srgb, var(--l3-content-accent-success-default) 75%, var(--l3-base-neutral-black-base));
  transform: translateZ(var(--z));
}

.coinFace {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: var(--l3-radius-full);
  background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--app-rewards-lime) 55%, var(--l3-base-neutral-white-base)) 0%, var(--app-rewards-lime) 35%, color-mix(in srgb, var(--app-rewards-lime) 55%, var(--l3-content-accent-success-default)) 75%, var(--l3-content-accent-success-default) 100%);
  box-shadow:
    inset 0 0 0 var(--l3-spacing-04) color-mix(in srgb, var(--l3-content-accent-success-default) 45%, transparent),
    inset 0 0 0 var(--l3-spacing-06) color-mix(in srgb, var(--app-rewards-lime) 60%, transparent),
    inset 0 calc(-1 * var(--l3-spacing-04)) var(--l3-spacing-08) color-mix(in srgb, var(--l3-base-neutral-black-base) 25%, transparent);
  transform: translateZ(4px);
  backface-visibility: hidden;
}

.coinBack {
  transform: rotateY(180deg) translateZ(4px);
}

/* The ₹, struck into the coin: dark green, with a light lip under it. */
.coinSym {
  font: var(--l3-text-heading-36);
  font-size: var(--l3-size-48);
  line-height: 1;
  color: color-mix(in srgb, var(--l3-content-accent-success-default) 85%, var(--l3-base-neutral-black-base));
  text-shadow: 0 1px 0 color-mix(in srgb, var(--l3-base-neutral-white-base) 45%, transparent), 0 -1px 0 color-mix(in srgb, var(--l3-base-neutral-black-base) 20%, transparent);
}

/* A glint crossing the face every few seconds. */
.coinShine {
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 35%, color-mix(in srgb, var(--l3-base-neutral-white-base) 70%, transparent) 50%, transparent 65%);
  translate: -120% 0;
  animation: coinShine 3.2s ease-in-out calc(var(--s) + 1600ms) infinite;
}

/* Sparkles: four-point lime stars round the coin, twinkling in turn. */
.star {
  position: absolute;
  width: var(--l3-size-12);
  height: var(--l3-size-12);
  background: var(--app-rewards-lime);
  clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
  opacity: 0;
  animation: twinkle 2.4s ease-in-out infinite;
}

.star[data-i='0'] { top: -6%; left: -8%; animation-delay: calc(var(--s) + 900ms); }
.star[data-i='1'] { top: 2%; right: -14%; width: var(--l3-size-08); height: var(--l3-size-08); animation-delay: calc(var(--s) + 1500ms); }
.star[data-i='2'] { bottom: -4%; right: -6%; width: var(--l3-size-16); height: var(--l3-size-16); animation-delay: calc(var(--s) + 1200ms); }
.star[data-i='3'] { bottom: 6%; left: -16%; width: var(--l3-size-08); height: var(--l3-size-08); animation-delay: calc(var(--s) + 1900ms); }

@keyframes coinSpin {
  0% { opacity: 0; transform: translateY(var(--l3-spacing-16)) scale(0.3) rotateY(-900deg); }
  20% { opacity: 1; }
  80% { transform: translateY(calc(-1 * var(--l3-spacing-04))) scale(1.06) rotateY(-10deg); }
  100% { opacity: 1; transform: none; }
}

@keyframes coinSway {
  0%, 100% { rotate: 0 1 0 -16deg; translate: 0 0; }
  50% { rotate: 0 1 0 16deg; translate: 0 calc(-1 * var(--l3-spacing-04)); }
}

@keyframes coinGlowIn {
  from { opacity: 0; scale: 0.4; }
}

@keyframes coinGlowPulse {
  0%, 100% { opacity: 0.8; scale: 1; }
  50% { opacity: 1; scale: 1.12; }
}

@keyframes coinShine {
  0%, 55% { translate: -120% 0; }
  85%, 100% { translate: 120% 0; }
}

@keyframes twinkle {
  0%, 100% { opacity: 0; scale: 0.2; rotate: 0deg; }
  20% { opacity: 1; scale: 1; rotate: 45deg; }
  40% { opacity: 0; scale: 0.2; rotate: 90deg; }
}

@keyframes cardBreathe {
  0%, 100% { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--app-rewards-lime) 22%, transparent), 0 var(--l3-spacing-16) var(--l3-spacing-48) calc(-1 * var(--l3-spacing-16)) color-mix(in srgb, var(--app-rewards-lime) 45%, transparent), var(--l3-shadow-elevation-high); }
  50% { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--app-rewards-lime) 34%, transparent), 0 var(--l3-spacing-16) var(--l3-spacing-48) calc(-1 * var(--l3-spacing-08)) color-mix(in srgb, var(--app-rewards-lime) 60%, transparent), var(--l3-shadow-elevation-high); }
}

/* ── Savings (free orders) ── how much the next 100 orders save: ₹20 × 100 orders = ₹2,000. */

/* S1 · in the card's foot: "₹20 × 100 orders = ₹2,000 saved", the saving in the figure colour. */
.equation {
  font: var(--l3-text-description-12);
  white-space: nowrap;
}

/* A long foot (an equation, "₹0 brokerage · was ₹20 per order") goes to two lines: it, then the validity under it on
   the right — never words broken across lines. */
.passFoot {
  flex-wrap: wrap;
  row-gap: var(--l3-spacing-04);
}

.passFoot > * {
  white-space: nowrap;
}

.passFoot > :last-child {
  margin-left: auto;
}

.saveFig {
  font: var(--l3-text-label-12);
  color: var(--app-rewards-lime);
  font-variant-numeric: tabular-nums;
}

/* S2 · a solid badge in the card's corner: "Save ₹2,000". */
.saveBadge {
  padding: var(--l3-spacing-04) var(--l3-spacing-10);
  border-radius: var(--l3-radius-full);
  background: var(--app-rewards-lime);
  font: var(--l3-text-label-12);
  color: var(--app-rewards-pass);
  font-variant-numeric: tabular-nums;
  animation: pop 500ms var(--spring) calc(var(--d) + 2300ms) both;
}

/* S3 · the saving as the card's hero: "You save" over the count, then what it's made of. */
.heroLabel {
  margin-top: var(--l3-spacing-12);
  font: var(--l3-text-label-12);
  color: color-mix(in srgb, var(--app-rewards-pass-text) 64%, transparent);
}

.heroLabel + .count {
  margin-top: var(--l3-spacing-04);
}

.heroWas {
  color: color-mix(in srgb, var(--app-rewards-pass-text) 48%, transparent);
}

/* S4 · a strip under the card: "You save ₹2,000" big on the left, "₹20 × 100 orders / on your next 100 orders" right. */
.saveStrip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--l3-spacing-12);
  padding: var(--l3-spacing-16);
  border: 1px solid var(--l3-border-accent-success-light);
  border-radius: var(--l3-radius-16);
  background: var(--l3-surface-accent-success-light);
  animation: rise 500ms var(--ease-out) calc(var(--d) + 1300ms) both;
}

.saveStripMain,
.saveStripEq {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-04);
}

.saveStripMain span {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.saveStripMain strong {
  font: var(--l3-text-heading-24);
  color: var(--l3-content-accent-success-default);
  font-variant-numeric: tabular-nums;
}

.saveStripEq {
  align-items: flex-end;
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.saveStripEq span {
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

/* ── The folder (Claim now) ── a folder seen a little from above: the lower half (warm colours inside, the pocket the
   card goes into) and the cover, hinged on its top edge — grey outside, lime / green inside. */
.folderBase {
  position: absolute;
  inset: 0;
  border-radius: var(--l3-radius-08);
  background: linear-gradient(100deg, var(--l3-extra-gold-200), var(--l3-surface-accent-orange-default) 35%, var(--l3-surface-accent-purple-default) 70%, var(--l3-surface-accent-discover-default));
  box-shadow: var(--l3-shadow-elevation-medium);
}

.pocket {
  position: absolute;
  inset: auto 6% 10%;
  height: 22%;
  border-radius: var(--l3-radius-04);
  background: color-mix(in srgb, var(--l3-surface-primary) 30%, transparent);
}

/* The cover: hinged on its top edge (the middle of the open folder); grey outside, cool colours inside. */
.folderCover {
  position: absolute;
  inset: 0;
  transform-origin: 50% 0;
  transform-style: preserve-3d;
}

.coverOut,
.coverIn {
  position: absolute;
  inset: 0;
  border-radius: var(--l3-radius-08);
  backface-visibility: hidden;
}

.coverOut {
  border: 1px solid var(--l3-border-light);
  background: linear-gradient(180deg, var(--l3-surface-primary), var(--l3-surface-tertiary));
}

.coverIn {
  transform: rotateX(180deg);
  background: linear-gradient(0deg, var(--l3-surface-primary) 0%, var(--l3-extra-gold-50) 20%, var(--app-rewards-lime) 70%, var(--l3-content-accent-success-default));
}

@keyframes folderIn {
  from { opacity: 0; translate: -50% 10%; }
}

/* ── Claim now: the intro in reverse ── (0 = the tap) the text and the lines under the card fade out (0–0.3 s); the open
   folder rises in behind the card (0.1–0.4 s); the card lifts a little, then shrinks down into the folder's lower half
   (0–0.75 s); the cover, open above, swings shut over it on the middle hinge (0.6–1.1 s); a lime tick pops onto the
   closed folder and draws itself (1.1–1.7 s); confetti; the new eyebrow and title come into focus ("Reward claimed",
   "Your free brokerage for the next 100 orders is active"); the button becomes Done. */
.page[data-claimed] .pass {
  animation: cardIn 1050ms var(--l3-motion-easing-standard) both;
}

.page[data-claimed] :is(.below, .body) {
  animation: fadeOut 300ms var(--ease-out) both;
}

.page[data-claimed] :is(.eyebrow, .title) {
  animation: blurIn 700ms var(--ease-out) 1150ms both;
}

.page[data-claimed] .title {
  animation-delay: 1220ms;
}

.page[data-claimed] .glow {
  animation: none;
  opacity: 0.25;
}

/* The claim folder: the same open folder as the Envelope intro, centred where the card sits. */
.cfolder {
  position: absolute;
  inset: 50% auto auto 50%;
  width: 64%;
  aspect-ratio: 1.6;
  translate: -50% -20%;
  transform: perspective(700px) rotateX(28deg);
  transform-style: preserve-3d;
  pointer-events: none;
  animation: folderIn 300ms var(--ease-out) 100ms both;
}

/* The cover: hidden while the card is still big over it, then open above the base, swinging shut over the card. */
.cCover {
  animation: coverClose 1100ms cubic-bezier(0.55, 0, 0.25, 1) both;
}

/* The tick: a lime disc on the closed folder, popping in, its check drawn from left to right. */
.tick {
  position: absolute;
  inset: 50% auto auto 50%;
  display: grid;
  place-items: center;
  width: var(--l3-size-48);
  height: var(--l3-size-48);
  border-radius: var(--l3-radius-full);
  background: var(--app-rewards-lime);
  box-shadow: 0 0 0 var(--l3-spacing-08) color-mix(in srgb, var(--app-rewards-lime) 30%, transparent), var(--l3-shadow-elevation-high);
  translate: -50% -50%;
  transform: rotateX(-28deg); /* face the viewer despite the folder's tilt */
  animation: tickIn 450ms var(--spring) 1100ms both;
}

.tick path {
  fill: none;
  stroke: var(--app-rewards-pass);
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: tickDraw 380ms var(--ease-out) 1350ms forwards;
}

/* A second confetti burst as the tick lands (the confetti waits --d). */
.claimConfetti {
  --d: 1150ms;
}

.doneBtn {
  animation: rise 400ms var(--ease-out) 1500ms both;
}

@keyframes cardIn {
  0% { opacity: 1; transform: none; }
  35% { transform: translateY(-14%) scale(0.86) rotateX(8deg); }
  70% { transform: translateY(6%) scale(0.5) rotateX(24deg); }
  92% { opacity: 1; transform: translateY(8%) scale(0.48) rotateX(24deg); }
  100% { opacity: 0; transform: translateY(8%) scale(0.48) rotateX(24deg); }
}

@keyframes coverClose {
  0%, 52% { opacity: 0; transform: rotateX(180deg); }
  56% { opacity: 1; transform: rotateX(180deg); }
  100% { opacity: 1; transform: rotateX(0deg); }
}

@keyframes tickIn {
  from { opacity: 0; scale: 0.3; }
}

@keyframes tickDraw {
  to { stroke-dashoffset: 0; }
}

@keyframes fadeOut {
  to { opacity: 0; translate: 0 var(--l3-spacing-08); }
}

/* ── Claim now · Envelope (Airbnb-style, design ask 8 Dec) ── (0 = the tap) the text and the lines under the card fade
   out (0–0.3 s); an open envelope rises in from below, its front pocket coming up over the card's lower half while the
   card lifts a touch and tips back (0.15–0.9 s); card and envelope shrink together to the middle of the screen, the card
   settling inside (0.55–1.3 s); the flap, open above, swings shut over it (1.05–1.7 s); a lime seal pops onto the flap's
   tip and its tick draws (1.65–2.2 s); confetti; "Reward claimed" and the new title come into focus; Done rises. Then
   the sealed envelope sways slowly in 3D. The card keeps its look (flat or titanium 3D) all the way in. */
.page[data-claim='envelope'][data-claimed] .pass {
  box-shadow: none;
  transition: box-shadow 500ms var(--ease-out) 300ms; /* the card's own (titanium: deep) shadow fades as it goes in */
  animation: envCard 1100ms var(--l3-motion-easing-standard) both;
}

.page[data-claim='envelope'][data-claimed] .tilt {
  animation: none;
  transform: none;
  pointer-events: none;
}

.page[data-claim='envelope'][data-claimed] .stage {
  transform-style: flat;
  animation:
    envShrink 700ms var(--l3-motion-easing-standard) 450ms both, /* done before the flap starts folding (1 s) */
    envSway 7s ease-in-out 2400ms infinite;
}

.page[data-claim='envelope'][data-claimed] :is(.eyebrow, .title) {
  animation-delay: 1900ms;
}

.page[data-claim='envelope'][data-claimed] .title {
  animation-delay: 1970ms;
}

.page[data-claim='envelope'] .claimConfetti {
  --d: 1750ms;
}

.doneLate {
  animation-delay: 2200ms;
}

/* The envelope: a little wider and taller than the card, so the card fits inside it. Back and front are two layers (the
   card is between them) that rise together. Paper, not UI: it keeps its colours in light and dark mode. Every colour and
   shape is a variable, so the envelope styles (setting "Envelope", data-env) only swap values:
   E1 Ivory · gold depth (default) · E2 Gold-foil lining · E3 Classic V flap · E4 Noir & gold.
   L3 gap: no paper / envelope colours — mixed from L3 white, gold and charcoal. */
.page[data-claim='envelope'] {
  --paper: color-mix(in srgb, var(--l3-extra-gold-50) 45%, var(--l3-base-neutral-white-base));
  --paper-deep: color-mix(in srgb, var(--l3-extra-gold-100) 70%, var(--l3-base-neutral-white-base));
  --paper-gold: var(--l3-extra-gold-200);
  --env-back: linear-gradient(180deg, var(--paper-deep), var(--paper) 70%);
  --env-pocket: linear-gradient(180deg, var(--paper) 0%, var(--paper) 55%, var(--paper-deep) 100%);
  --env-flap-out: linear-gradient(180deg, var(--paper) 0%, var(--paper) 50%, var(--paper-deep) 100%);
  --env-flap-in: linear-gradient(0deg, var(--paper), var(--paper-deep));
  --env-edge: color-mix(in srgb, var(--paper-gold) 70%, transparent);
  --env-shadow: color-mix(in srgb, var(--l3-extra-gold-800) 18%, transparent);
  --pocket-top: 48%;
  --pocket-clip: polygon(0 6%, 3% 0, 97% 0, 100% 6%, 100% 100%, 0 100%);
  --flap-h: 58%;
  --flap-clip: polygon(0 0, 100% 0, 100% 80%, 90% 100%, 10% 100%, 0 80%);
  --flap-clip-in: polygon(0 100%, 100% 100%, 100% 20%, 90% 0, 10% 0, 0 20%); /* the same shape mirrored: the inside face is flipped on its centre */
  --seal-top: 56%;
  --seal-bg: var(--app-rewards-lime);
  --seal-ring: color-mix(in srgb, var(--app-rewards-lime) 30%, transparent);
  --seal-ink: var(--app-rewards-pass);
}

/* E2 Gold-foil lining: the same ivory outside; inside (the back and the flap's underside) a gold foil, light moving
   across it; a gold seal. */
.page[data-claim='envelope'][data-env='foil'] {
  --env-back: linear-gradient(115deg, var(--l3-extra-gold-200), var(--l3-extra-gold-100) 30%, var(--l3-extra-gold-300) 55%, var(--l3-extra-gold-100) 80%, var(--l3-extra-gold-200));
  --env-flap-in: linear-gradient(115deg, var(--l3-extra-gold-300), var(--l3-extra-gold-100) 45%, var(--l3-extra-gold-200));
  --seal-bg: radial-gradient(circle at 35% 30%, var(--l3-extra-gold-200), var(--l3-extra-gold-500) 70%);
  --seal-ring: color-mix(in srgb, var(--l3-extra-gold-300) 35%, transparent);
  --seal-ink: var(--l3-base-neutral-white-base);
}

/* E3 Classic V flap (design asks, 8 Dec: silver, not gold; then the gold-foil lining of E2 kept): off-white paper
   merging into a cool silver toward the folds, lined with gold foil inside (the back and the flap's underside, seen
   while the flap is open), a pointed flap whose point deepens to silver, and a pocket whose top runs from the corners
   down to the middle (the card shows in the V); a filled green seal at the point with a large white tick. */
.page[data-claim='envelope'][data-env='classic'] {
  --paper: color-mix(in srgb, var(--l3-base-neutral-charcoal-50) 30%, var(--l3-base-neutral-white-base));
  --paper-deep: color-mix(in srgb, var(--l3-base-neutral-charcoal-200) 55%, var(--l3-base-neutral-white-base));
  --paper-gold: var(--l3-base-neutral-charcoal-200);
  --env-back: linear-gradient(115deg, var(--l3-extra-gold-200), var(--l3-extra-gold-100) 30%, var(--l3-extra-gold-300) 55%, var(--l3-extra-gold-100) 80%, var(--l3-extra-gold-200));
  --env-pocket: linear-gradient(160deg, var(--paper) 0%, var(--paper) 45%, var(--paper-deep) 100%);
  --env-flap-out: linear-gradient(180deg, var(--paper) 10%, color-mix(in srgb, var(--l3-base-neutral-charcoal-300) 55%, var(--l3-base-neutral-white-base)) 100%); /* silver toward the point, so the V reads over the pocket */
  --env-flap-in: linear-gradient(115deg, var(--l3-extra-gold-300), var(--l3-extra-gold-100) 45%, var(--l3-extra-gold-200));
  --env-edge: color-mix(in srgb, var(--l3-base-neutral-charcoal-200) 55%, transparent);
  --env-shadow: color-mix(in srgb, var(--l3-base-neutral-charcoal-900) 14%, transparent);
  --pocket-top: 0%;
  --pocket-clip: polygon(0 2%, 50% 52%, 100% 2%, 100% 100%, 0 100%);
  --flap-h: 60%;
  --flap-clip: polygon(0 0, 100% 0, 52% 98%, 50% 100%, 48% 98%);
  --flap-clip-in: polygon(0 100%, 100% 100%, 52% 2%, 50% 0, 48% 2%);
  --seal-top: 58%;
  --seal-bg: var(--l3-surface-accent-success-default);
  --seal-ring: color-mix(in srgb, var(--l3-surface-accent-success-default) 22%, transparent);
  --seal-ink: var(--l3-base-neutral-white-base);
  --seal-size: var(--l3-size-64);
  --tick-size: var(--l3-size-40);
}

/* E4 Noir & gold: a charcoal envelope with gold edges and a gold lining; the lime seal. Goes with the titanium card. */
.page[data-claim='envelope'][data-env='noir'] {
  --paper: var(--l3-base-neutral-charcoal-800);
  --paper-deep: var(--l3-base-neutral-charcoal-900);
  --paper-gold: var(--l3-extra-gold-300);
  --env-back: linear-gradient(180deg, var(--l3-extra-gold-300), var(--l3-extra-gold-100) 45%, var(--l3-extra-gold-200));
  --env-flap-in: linear-gradient(0deg, var(--l3-extra-gold-100), var(--l3-extra-gold-300));
  --env-edge: var(--l3-extra-gold-300);
  --env-shadow: color-mix(in srgb, var(--l3-base-neutral-black-base) 45%, transparent);
}

/* E5 / E6 — the Stocks reward sheet's envelope (V4 · Burst, design ask 8 Dec: "copy this envelope"), with this flow's
   card going into it: a back (the dark inside), a pocket of three folded flaps (left, right, bottom, each shaded toward
   its fold), a pointed top flap with its shadow on the flaps under it, all in the card's paper — success green (E5) or
   brushed gold metal (E6); the filled green seal with the white tick on the flap's point. */
.page[data-claim='envelope']:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) {
  --bx: var(--l3-surface-accent-success-default);
  --bx-deep: var(--l3-content-accent-success-default);
  --paper-b: linear-gradient(140deg, var(--bx), color-mix(in srgb, var(--bx) 65%, var(--bx-deep)));
  --env-back: linear-gradient(color-mix(in srgb, var(--l3-static-black) 35%, transparent) 0 0), var(--paper-b);
  --env-flap-out: linear-gradient(color-mix(in srgb, var(--l3-static-white) 18%, transparent) 0 0), var(--paper-b);
  --env-flap-in: linear-gradient(color-mix(in srgb, var(--l3-static-black) 25%, transparent) 0 0), var(--paper-b);
  --env-edge: transparent;
  --env-shadow: color-mix(in srgb, var(--bx-deep) 30%, transparent);
  --flap-h: 100%;
  --flap-clip: polygon(0 0, 100% 0, 50% 62%);
  --flap-clip-in: polygon(0 100%, 100% 100%, 50% 38%);
  --seal-top: 56%;
  --seal-bg: var(--l3-surface-accent-success-default);
  --seal-ring: color-mix(in srgb, var(--l3-static-white) 35%, transparent);
  --seal-ink: var(--l3-static-white);
  --seal-size: var(--l3-size-64);
  --tick-size: var(--l3-size-40);
}

/* E6: the same envelope in the gold card's metal, brushed (as the Stocks gold reward sheet). */
.page[data-claim='envelope'][data-env='burstGold'] {
  --bx: var(--app-gold-fx);
  --bx-deep: var(--app-gold-edge);
  --paper-b: repeating-linear-gradient(90deg, transparent 0 var(--l3-spacing-02), color-mix(in srgb, var(--l3-static-white) 7%, transparent) var(--l3-spacing-02) calc(var(--l3-spacing-02) + 1px)), var(--app-gold-metal);
}

/* E7 · Wrap (design ask, 8 Dec: "the burst in reverse"): the Burst envelope's pieces fly IN from where Burst throws
   them — the back grows in behind the card, the left, right and bottom flaps swing in one after another, then the top
   flap snaps down — and wrap the card. In the Classic V colours (off-white merging into silver), grey inside (not
   gold); the green seal with the white tick. Timeline (0 = the tap): the text fades (0–0.3 s); the card shrinks to its
   envelope size (0–0.6 s); back (0.35 s), left (0.55), right (0.62), bottom (0.69) fly in; the top flap snaps shut
   (0.95–1.45 s); the seal pops (1.45 s), its tick draws (1.7 s); title (1.65 s); Complete KYC rises. */
.page[data-claim='envelope'][data-env='wrap'] {
  --paper: color-mix(in srgb, var(--l3-base-neutral-charcoal-50) 30%, var(--l3-base-neutral-white-base));
  --paper-deep: color-mix(in srgb, var(--l3-base-neutral-charcoal-200) 55%, var(--l3-base-neutral-white-base));
  --paper-b: linear-gradient(140deg, var(--paper), var(--paper-deep));
  --env-back: linear-gradient(180deg, color-mix(in srgb, var(--l3-base-neutral-charcoal-300) 60%, var(--l3-base-neutral-white-base)), color-mix(in srgb, var(--l3-base-neutral-charcoal-200) 55%, var(--l3-base-neutral-white-base)));
  --env-flap-out: linear-gradient(180deg, var(--paper) 10%, color-mix(in srgb, var(--l3-base-neutral-charcoal-300) 55%, var(--l3-base-neutral-white-base)) 100%);
  --env-flap-in: var(--env-back);
  --env-shadow: color-mix(in srgb, var(--l3-base-neutral-charcoal-900) 14%, transparent);
}

.page:is([data-env='wrap'], [data-env='wrapGold'])[data-claimed] .stage {
  animation:
    envShrink 600ms var(--l3-motion-easing-standard) 0ms both,
    envSway 7s ease-in-out 2300ms infinite;
}

.page:is([data-env='wrap'], [data-env='wrapGold'])[data-claimed] .pass {
  animation: wrapCard 600ms var(--l3-motion-easing-standard) both;
}

.page:is([data-env='wrap'], [data-env='wrapGold']) .env {
  animation: none;
}

.page:is([data-env='wrap'], [data-env='wrapGold']) :is(.envBack, .envL, .envR, .envB, .envFlap) {
  animation: wrapIn 520ms cubic-bezier(0.22, 1.25, 0.36, 1) both; /* flies in, overshooting a touch as it lands */
}

.page:is([data-env='wrap'], [data-env='wrapGold']) .envBack { --from: scale(1.4); animation-duration: 450ms; animation-delay: 350ms; }
.page:is([data-env='wrap'], [data-env='wrapGold']) .envL { --from: translateX(calc(-1 * var(--l3-spacing-96))) rotate(-35deg); animation-delay: 550ms; }
.page:is([data-env='wrap'], [data-env='wrapGold']) .envR { --from: translateX(var(--l3-spacing-96)) rotate(35deg); animation-delay: 620ms; }
.page:is([data-env='wrap'], [data-env='wrapGold']) .envB { --from: translateY(var(--l3-spacing-80)) rotate(18deg); animation-delay: 690ms; }
.page:is([data-env='wrap'], [data-env='wrapGold']) .envFlap { --from: translateY(calc(-1 * var(--l3-spacing-96))) rotate(-20deg); animation-duration: 500ms; animation-delay: 950ms; }

.page:is([data-env='wrap'], [data-env='wrapGold']) .seal { animation-delay: 1450ms; }
.page:is([data-env='wrap'], [data-env='wrapGold']) .seal path { animation-delay: 1700ms; }
.page:is([data-env='wrap'], [data-env='wrapGold'])[data-claimed] .eyebrow { animation-delay: 1650ms; }
.page:is([data-env='wrap'], [data-env='wrapGold'])[data-claimed] .title { animation-delay: 1720ms; }
.page:is([data-env='wrap'], [data-env='wrapGold']) .claimConfetti { --d: 1450ms; }

/* The reverse of the burst: each piece comes in from where it would fly off to, fading in. */
@keyframes wrapIn {
  from { opacity: 0; transform: var(--from); }
  to { opacity: 1; transform: none; }
}

/* The card settles a little as the envelope gathers round it. */
@keyframes wrapCard {
  0% { transform: none; }
  40% { transform: translateY(-3%) rotateX(6deg); }
  100% { transform: none; }
}

/* ── E7 / E8 · soft depth (design ask, 8 Dec, from a "PalmPay Wealth" reference) ── the wrap envelope drawn in SVG
   (EnvFront): rounded folds, a bell-shaped front pocket, each piece deepening toward its fold, a glowing rim along the
   pocket's curve and the flap's edges, the pocket's soft shadow on the side flaps, the flap's on the pocket. E7 grey,
   E8 ivory gold. Paper, not UI: the same in light and dark mode. */
.page:is([data-env='wrap'], [data-env='wrapGold']) {
  --soft-hi: var(--l3-base-neutral-white-base);
  --soft-mid: color-mix(in srgb, var(--l3-base-neutral-charcoal-100) 60%, var(--l3-base-neutral-white-base));
  --soft-deep: color-mix(in srgb, var(--l3-base-neutral-charcoal-300) 65%, var(--l3-base-neutral-white-base));
  --soft-glow: var(--l3-base-neutral-white-base);
  --soft-rim: var(--l3-base-neutral-white-base);
  --soft-shadow: var(--l3-base-neutral-charcoal-900);
  --env-back: linear-gradient(180deg, color-mix(in srgb, var(--l3-base-neutral-charcoal-300) 60%, var(--l3-base-neutral-white-base)), color-mix(in srgb, var(--l3-base-neutral-charcoal-100) 70%, var(--l3-base-neutral-white-base)));
  --env-shadow: color-mix(in srgb, var(--l3-base-neutral-charcoal-900) 16%, transparent);
  --seal-top: 60%;
}

.page[data-env='wrapGold'] {
  --soft-hi: color-mix(in srgb, var(--l3-extra-gold-50) 40%, var(--l3-base-neutral-white-base));
  --soft-mid: color-mix(in srgb, var(--l3-extra-gold-100) 55%, var(--l3-base-neutral-white-base));
  --soft-deep: color-mix(in srgb, var(--l3-extra-gold-300) 70%, var(--l3-base-neutral-white-base));
  --soft-glow: color-mix(in srgb, var(--l3-extra-gold-50) 50%, var(--l3-base-neutral-white-base));
  --soft-shadow: var(--l3-extra-gold-800);
  --env-back: linear-gradient(180deg, color-mix(in srgb, var(--l3-extra-gold-300) 70%, var(--l3-base-neutral-white-base)), color-mix(in srgb, var(--l3-extra-gold-100) 60%, var(--l3-base-neutral-white-base)));
  --env-shadow: color-mix(in srgb, var(--l3-extra-gold-800) 18%, transparent);
}

.page:is([data-env='wrap'], [data-env='wrapGold']) .envBack {
  border-radius: var(--l3-radius-16);
  box-shadow:
    inset 0 var(--l3-spacing-08) var(--l3-spacing-16) calc(-1 * var(--l3-spacing-08)) color-mix(in srgb, var(--soft-shadow) 30%, transparent),
    inset 0 0 0 1px color-mix(in srgb, var(--soft-rim) 60%, transparent),
    0 var(--l3-spacing-02) var(--l3-spacing-06) color-mix(in srgb, var(--env-shadow) 60%, transparent),
    0 var(--l3-spacing-24) var(--l3-spacing-48) calc(-1 * var(--l3-spacing-12)) var(--env-shadow);
}

/* The SVG pieces replace the clip-path shapes. */
.page .envFront.soft :is(.envL, .envR, .envB, .flapShade, .flapOut, .flapIn) {
  overflow: visible;
  background: none;
  clip-path: none;
  border-radius: 0;
}

.softDefs {
  position: absolute;
  width: 0;
  height: 0;
}

.softSvg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.stopHi { stop-color: var(--soft-hi); }
.stopMid { stop-color: var(--soft-mid); }
.stopDeep { stop-color: var(--soft-deep); }
.stopGlow { stop-color: var(--soft-glow); stop-opacity: 0.9; }
.stopNone { stop-color: var(--soft-glow); stop-opacity: 0; }

.softEdge {
  stroke: color-mix(in srgb, var(--soft-rim) 70%, transparent);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

.softShadow {
  fill: color-mix(in srgb, var(--soft-shadow) 22%, transparent);
}

.softRim {
  fill: none;
  stroke: var(--soft-rim);
  stroke-width: 6;
  stroke-opacity: 0.9;
  vector-effect: non-scaling-stroke;
}

.softRimLine {
  fill: none;
  stroke: var(--soft-rim);
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

.softInside {
  fill: color-mix(in srgb, var(--soft-deep) 80%, var(--soft-shadow));
}

.envL,
.envR,
.envB,
.flapShade {
  display: none;
}

.page:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) .envPocket {
  display: none;
}

.page:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) :is(.envL, .envR, .envB) {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: var(--l3-radius-08);
}

.page:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) .envL {
  background: linear-gradient(90deg, transparent 40%, color-mix(in srgb, var(--l3-static-black) 14%, transparent)), var(--paper-b);
  clip-path: polygon(0 0, 52% 56%, 0 100%);
}

.page:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) .envR {
  background: linear-gradient(270deg, transparent 40%, color-mix(in srgb, var(--l3-static-black) 14%, transparent)), var(--paper-b);
  clip-path: polygon(100% 0, 48% 56%, 100% 100%);
}

.page:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) .envB {
  background: linear-gradient(0deg, transparent 50%, color-mix(in srgb, var(--l3-static-black) 10%, transparent)), var(--paper-b);
  clip-path: polygon(0 100%, 50% 46%, 100% 100%);
}

/* The top flap's shadow on the flaps under it (the fold reads); it turns with the flap, on its outside only. */
.page:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) .flapShade {
  position: absolute;
  inset: 0;
  display: block;
  background: color-mix(in srgb, var(--l3-static-black) 22%, transparent);
  clip-path: polygon(0 0, 100% 0, 50% 68%);
  backface-visibility: hidden;
}

.page:is([data-env='burst'], [data-env='burstGold'], [data-env='wrap'], [data-env='wrapGold']) :is(.flapOut, .flapIn) {
  border-radius: var(--l3-radius-08);
}

.env {
  position: absolute;
  inset: -9% -4% -6%;
  pointer-events: none;
  animation: envRise 750ms var(--l3-motion-easing-decelerate) 150ms both;
}

.envBack {
  border-radius: var(--l3-radius-12);
  background: var(--env-back);
  /* A soft, wide shadow (design ask, 8 Dec: not harsh): a faint contact shadow and a broad, very light one under it. */
  box-shadow:
    inset 0 0 0 1px var(--env-edge),
    0 var(--l3-spacing-02) var(--l3-spacing-06) color-mix(in srgb, var(--env-shadow) 60%, transparent),
    0 var(--l3-spacing-24) var(--l3-spacing-48) calc(-1 * var(--l3-spacing-12)) color-mix(in srgb, var(--env-shadow) 70%, transparent);
}

.envFront {
  perspective: 1100px; /* wide, so the flap's point doesn't balloon toward the viewer as it folds */
}

/* The front pocket: its top corners folded in a little (E3: a V), a gold edge along its top and a warmer, deeper tone
   toward the bottom; the card's top shows above it until the flap closes, as in the Airbnb reference. */
.envPocket {
  position: absolute;
  inset: var(--pocket-top) 0 0;
  border-radius: var(--l3-radius-04) var(--l3-radius-04) var(--l3-radius-12) var(--l3-radius-12);
  clip-path: var(--pocket-clip);
  background: var(--env-pocket);
  box-shadow: inset 0 1px 0 var(--env-edge), inset 0 calc(-1 * var(--l3-spacing-06)) var(--l3-spacing-12) calc(-1 * var(--l3-spacing-06)) var(--env-shadow);
}

/* The flap: hinged on the envelope's top edge; open, it stands up above the envelope (its inside showing), then swings
   down over the card. */
.envFlap {
  position: absolute;
  inset: 0 0 auto;
  height: var(--flap-h);
  transform-origin: 50% 0;
  transform-style: preserve-3d;
  will-change: transform;
  animation: envFlap 850ms cubic-bezier(0.45, 0, 0.2, 1) 1000ms both; /* one smooth in-out fold (was 650 ms, sharper) */
}

.flapOut,
.flapIn {
  position: absolute;
  inset: 0;
  border-radius: var(--l3-radius-12) var(--l3-radius-12) var(--l3-radius-08) var(--l3-radius-08);
  clip-path: var(--flap-clip); /* sides reach past the pocket's top, so no card shows at the corners */
  backface-visibility: hidden;
}

.flapOut {
  background: var(--env-flap-out);
}

.flapIn {
  /* Flipped on its centre, so its shape is mirrored (--flap-clip-in): open, the flap shows its inside the right way up,
     its point away from the hinge. */
  clip-path: var(--flap-clip-in);
  border-radius: var(--l3-radius-08) var(--l3-radius-08) var(--l3-radius-12) var(--l3-radius-12);
  transform: rotateX(180deg);
  background: var(--env-flap-in);
}

/* The seal: a disc at the flap's tip (lime, or gold wax in E2 / E3), popping in; its tick draws from left to right. */
.seal {
  position: absolute;
  inset: var(--seal-top) auto auto 50%;
  display: grid;
  place-items: center;
  width: var(--seal-size, var(--l3-size-48));
  height: var(--seal-size, var(--l3-size-48));
  border-radius: var(--l3-radius-full);
  background: var(--seal-bg);
  box-shadow: 0 0 0 var(--l3-spacing-06) var(--seal-ring), var(--l3-shadow-elevation-medium);
  translate: -50% -50%;
  transform: translateZ(1px);
  animation: tickIn 450ms var(--spring) 1800ms both;
}

.seal svg {
  width: var(--tick-size, var(--l3-size-24));
  height: var(--tick-size, var(--l3-size-24));
}

.seal path {
  fill: none;
  stroke: var(--seal-ink);
  stroke-width: 2.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: tickDraw 380ms var(--ease-out) 2050ms forwards;
}

/* The card lifts a touch and tips back as the envelope comes up under it, then settles into it. */
@keyframes envCard {
  0% { transform: none; }
  35% { transform: translateY(-6%) rotateX(10deg); }
  100% { transform: translateY(2%) rotateX(0deg); }
}

@keyframes envRise {
  0% { opacity: 0; translate: 0 140%; }
  25% { opacity: 1; }
  100% { opacity: 1; translate: 0 0; }
}

@keyframes envShrink {
  to { scale: 0.7; translate: 0 var(--l3-spacing-24); }
}

/* Sealed: a slow 3D sway, so it reads as a real envelope. */
@keyframes envSway {
  0%, 100% { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
  30% { transform: perspective(800px) rotateX(6deg) rotateY(-8deg); }
  65% { transform: perspective(800px) rotateX(-4deg) rotateY(7deg); }
}

/* Hidden (visibility, not opacity: an opacity animation flattens the flap's 3D, showing its outside instead of the
   lining) until it starts folding. */
@keyframes envFlap {
  0% { visibility: hidden; transform: rotateX(180deg); }
  0.1% { visibility: visible; transform: rotateX(180deg); }
  100% { visibility: visible; transform: rotateX(0deg); }
}

/* ── Intro · Envelope unfolds (design ask, 8 Dec: "first the envelope comes, then it unfolds the card") ── the page opens
   on the sealed E7 envelope (silver on off-white, grey inside, the green seal): it pops in small (0.2–0.8 s); the seal
   lifts off (1.05–1.4 s); the top flap opens up, showing the grey inside (1.15–1.7 s); the card rises out of it and
   grows to full size (1.65–2.45 s) while the envelope sinks away and fades (1.75–2.15 s); then the usual reveal (the
   figure, sparks, the text) — the timeline (--s) is later by 0.8 s. Claim now then plays the picked claim animation. */
.page[data-intro='unfold']:not([data-claimed]) {
  --s: 2200ms;
}

.page[data-intro='unfold']:not([data-claimed]) .stage {
  animation: unfoldStage 800ms var(--l3-motion-easing-decelerate) 1650ms backwards;
}

.page[data-intro='unfold']:not([data-claimed]) .env {
  animation:
    unfoldEnvIn 600ms var(--spring) 200ms both,
    unfoldEnvOut 400ms var(--l3-motion-easing-accelerate) 1800ms forwards;
}

/* The front (pocket, flap) clears first, as the card starts to rise, so the card comes out clean, in front; the back
   lingers behind it a moment. */
.page[data-intro='unfold']:not([data-claimed]) .envFront {
  animation:
    unfoldEnvIn 600ms var(--spring) 200ms both,
    unfoldEnvOut 280ms var(--l3-motion-easing-accelerate) 1650ms forwards;
}

.page[data-intro='unfold']:not([data-claimed]) :is(.envL, .envR, .envB) {
  animation: none;
}

.page[data-intro='unfold']:not([data-claimed]) .envFlap {
  animation: unfoldFlap 550ms cubic-bezier(0.45, 0, 0.2, 1) 1150ms both;
}

.page[data-intro='unfold']:not([data-claimed]) .seal {
  animation: unfoldSealOff 350ms var(--l3-motion-easing-accelerate) 1050ms both;
}

.page[data-intro='unfold']:not([data-claimed]) .seal path {
  animation: none;
  stroke-dashoffset: 0; /* sealed: the tick is already there */
}

.page[data-intro='unfold']:not([data-claimed]) .pass {
  animation: unfoldCard 800ms var(--l3-motion-easing-decelerate) 1650ms backwards; /* hidden in the envelope until then */
}

@keyframes unfoldStage {
  from { scale: 0.7; }
}

@keyframes unfoldEnvIn {
  from { opacity: 0; transform: translateY(var(--l3-spacing-24)) scale(0.6) rotate(-6deg); }
}

@keyframes unfoldEnvOut {
  to { opacity: 0; transform: translateY(30%) scale(0.92); }
}

@keyframes unfoldFlap {
  from { transform: rotateX(0deg); }
  to { transform: rotateX(180deg); }
}

@keyframes unfoldSealOff {
  to { opacity: 0; scale: 1.6; }
}

@keyframes unfoldCard {
  from { opacity: 0; transform: translateY(18%) scale(0.82); }
  30% { opacity: 1; }
  to { opacity: 1; transform: none; }
}

/* ── The celebration ── confetti over the whole screen, above everything, never in the way of a tap. */
.confetti {
  position: absolute;
  inset: calc(-1 * var(--l3-spacing-32)) 0 0;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
}

.bit {
  position: absolute;
  top: calc(-1 * var(--l3-spacing-16));
  width: var(--l3-spacing-06);
  height: var(--l3-spacing-12);
  border-radius: var(--l3-radius-02);
  opacity: 0;
  animation-name: fall;
  animation-timing-function: cubic-bezier(0.25, 0.6, 0.4, 1);
  animation-fill-mode: both;
}

.bit[data-shape='dot'] {
  width: var(--l3-spacing-06);
  height: var(--l3-spacing-06);
  border-radius: var(--l3-radius-full);
}

.bit[data-tone='lime'] { background: var(--app-rewards-lime); }
.bit[data-tone='gold'] { background: var(--l3-extra-gold-200); }
.bit[data-tone='green'] { background: var(--l3-content-accent-success-default); }
.bit[data-tone='blue'] { background: var(--l3-surface-accent-discover-default); }
.bit[data-tone='purple'] { background: var(--l3-surface-accent-purple-default); }

@keyframes rise {
  from { opacity: 0; translate: 0 var(--l3-spacing-12); }
}

/* The card comes in smoothly as the sweep clears: rising a little, growing a touch and coming into focus. */
@keyframes passIn {
  from { opacity: 0; transform: translateY(var(--l3-spacing-24)) scale(0.96); filter: blur(var(--l3-spacing-08)); }
  to { opacity: 1; transform: none; filter: none; } /* none, not blur(0): a filter would flatten the real card's 3D */
}

@keyframes float {
  0%, 100% { rotate: 1 0 0 0deg; }
  25% { rotate: 1 -1 0 2.5deg; }
  50% { rotate: 0 1 0 2deg; }
  75% { rotate: 1 1 0 -2deg; }
}

@keyframes glow {
  0% { opacity: 0; scale: 0.6; }
  50% { opacity: 0.45; }
  100% { opacity: 0.18; scale: 1; }
}

@keyframes sweep {
  to { translate: 120% 0; }
}

@keyframes spark {
  0% { opacity: 0; translate: 0 0; scale: 0.4; }
  20% { opacity: 1; }
  100% { opacity: 0; translate: var(--dx) var(--dy); scale: 1; }
}

/* The ₹20 arrives big in the ₹0's place, in full white… */
@keyframes oldIn {
  from { opacity: 0; transform: translateX(var(--shift)) translateY(var(--l3-spacing-08)) scale(var(--big)); color: var(--app-rewards-pass-text); }
  to { opacity: 1; transform: translateX(var(--shift)) scale(var(--big)); color: var(--app-rewards-pass-text); }
}

/* …then shrinks to its own size, beside the price, and fades. */
@keyframes oldAway {
  from { opacity: 1; transform: translateX(var(--shift)) scale(var(--big)); color: var(--app-rewards-pass-text); }
  to { opacity: 1; transform: none; }
}

@keyframes strike {
  to { transform: rotate(-8deg) scaleX(1); }
}

@keyframes dropNew {
  from { opacity: 0; translate: 0 var(--l3-spacing-32); scale: 0.8; }
}

@keyframes pop {
  50% { scale: 1.06; }
}

/* Confetti: each bit falls the height of the screen, swaying sideways and turning, and fades at the end. */
@keyframes fall {
  0% { opacity: 0; transform: translate3d(0, 0, 0) rotate(0deg); }
  8% { opacity: 1; }
  80% { opacity: 1; }
  100% { opacity: 0; transform: translate3d(var(--sway), 680px, 0) rotate(var(--spin)); }
}

@media (prefers-reduced-motion: reduce) {
  .page *, .eyebrow, .title { animation: none !important; }
  .dropOld { opacity: 1; }
  .dropOld::after { transform: rotate(-8deg) scaleX(1); }
  .confetti { display: none; }
  .sweep { display: none; }
  .glow { opacity: 0.18; }
  .tilt { transition: none; }
  .holo { display: none; }
  .star { display: none; }
  .tick path, .seal path { stroke-dashoffset: 0; }
  .sweep2 { display: none; }
  .page[data-intro='unfold']:not([data-claimed]) .env { display: none; } /* no envelope: the card in place */
}
```

### `src/flows/rewards/screens/Welcome.tsx`

```tsx
// rewards-01 · Welcome reward — the first-login moment, for either reward (setting "Reward", also beside the phone):
//   - free   (problem 1): "Your next 100 orders are on us" — a pass where ₹20 brokerage drops to ₹0, "Worth ₹2,000"
//     counting up; under it Lemonn vs other brokers as two bars that grow.
//   - waiver (problem 2): "Half your brokerage, on us" — a pass where the ₹10,000 waiver counts up; under it one order
//     worked through: Brokerage ₹20 · From your waiver −₹10 · You pay ₹10.
// The reward feel is motion, not decoration: the pass rises in on a dark card that stays dark in both modes (Apple
// Wallet), a few sparks burst once from behind it, the figure counts / drops into place, a light sweep crosses the pass,
// and the lines under it arrive one after another. Tap the pass to play it again. Reduced motion: everything is simply
// there. Claim now (the one action) → the Brokerage page (rewards-02). ✕ closes it.
import { useId, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { inr } from '../../../shared/data/format'
import { Screen } from '../../../shared/ui/Screen'
import { t } from '../copy'
import { BROKERAGE, compare, freeOrders, savingsPlan, waiver, waiverPerOrder } from '../data'
import { user } from '../../../shared/data/user'
import { HeroBelow, SavingsSection, type Layout } from './Layouts'
import { useCount } from './useCount'
import styles from './Welcome.module.css'

export type Reward = 'free' | 'waiver'
/** The card: a flat pass, or a real-looking 3D titanium card (thickness, depth, a holographic shimmer). (Silver, Lime
 *  metal and Frosted glass were tried and removed, 8 Dec.) */
export type Look = 'flat' | 'titanium' | 'coin'
/** What Claim now plays: the card goes back into the folder (folder), or Airbnb-style into an envelope that seals
    with a tick (envelope). */
export type Claim = 'folder' | 'envelope'
/** The envelope's style: E1 ivory with gold depth, E2 gold-foil lining, E3 classic V flap, E4 noir & gold, and the
    Stocks reward sheet's (V4 · Burst) envelope — E5 green, E6 gold — and E7, that envelope's burst in reverse (it
    wraps the card), in silver. */
/** How the page opens: the card rises in (rise), or the sealed E7 envelope comes in first and unfolds the card (unfold). */
export type Intro = 'rise' | 'unfold'
export type EnvStyle = 'ivory' | 'foil' | 'classic' | 'noir' | 'burst' | 'burstGold' | 'wrap' | 'wrapGold'
/** How the saving is shown (free orders): not at all, as an equation in the card's foot, as a badge on the card, as
 *  the card's hero figure, or as a strip under the card. */
export type Savings = 'off' | 'equation' | 'badge' | 'hero' | 'strip'
const SAVED = BROKERAGE.others * freeOrders.total
/** The lime sweep that opens the page, before the card (Welcome.module.css --s). */
const SWEEP_MS = 1400

type Props = { reward: Reward; look?: Look; savings?: Savings; claim?: Claim; env?: EnvStyle; intro?: Intro; layout?: Layout; onClose: () => void; onStart: () => void }

const rupees = (n: number) => inr(n, 0)

/** Twelve sparks that burst once from behind the pass (each its own angle, distance, delay and tone). */
const SPARKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1)
  const r = 120 + (i % 3) * 28
  return { dx: Math.round(Math.cos(a) * r), dy: Math.round(Math.sin(a) * r * 0.7), d: 380 + (i % 4) * 60, tone: (['lime', 'white', 'gold'] as const)[i % 3] }
})

function Sparks() {
  return (
    <span className={styles.sparks} aria-hidden="true">
      {SPARKS.map((s, i) => (
        <span key={i} className={styles.spark} data-tone={s.tone}
          style={{ ['--dx' as string]: `${s.dx}px`, ['--dy' as string]: `${s.dy}px`, animationDelay: `calc(var(--d) + ${s.d}ms)` }} />
      ))}
    </span>
  )
}

/** The celebration as the screen opens: ~44 bits of confetti (strips and dots in the brand lime, gold, green, blue and
 *  purple) fall from the top across the whole screen, swaying and turning, then fade — once (replays with the pass). */
const CONFETTI = Array.from({ length: 44 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1 // stable pseudo-random
  return {
    x: Math.round(r(1) * 100),
    delay: Math.round(r(2) * 500),
    dur: 1800 + Math.round(r(3) * 1200),
    sway: Math.round((r(4) - 0.5) * 120),
    spin: Math.round(360 + r(5) * 540) * (r(6) > 0.5 ? 1 : -1),
    shape: r(7) > 0.35 ? 'strip' : 'dot',
    tone: (['lime', 'gold', 'green', 'blue', 'purple'] as const)[i % 5],
  }
})

function Confetti() {
  return (
    <span className={styles.confetti} aria-hidden="true">
      {CONFETTI.map((c, i) => (
        <span key={i} className={styles.bit} data-shape={c.shape} data-tone={c.tone}
          style={{ left: `${c.x}%`, animationDelay: `calc(var(--d) + ${c.delay}ms)`, animationDuration: `${c.dur}ms`, ['--sway' as string]: `${c.sway}px`, ['--spin' as string]: `${c.spin}deg` }} />
      ))}
    </span>
  )
}

/** The opening sweep: a blurred lime / green wash rising from the bottom of the screen and off the top — over the whole
 *  phone screen, so it's drawn into the page (the screen), not the scrolling body. */
function Sweep() {
  const anchor = useRef<HTMLSpanElement>(null)
  const [host, setHost] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => { setHost(anchor.current?.closest<HTMLElement>('[data-part="page"]') ?? null) }, [])
  return (
    <>
      <span ref={anchor} hidden />
      {host && createPortal(<span className={styles.sweep2} aria-hidden="true"><span /></span>, host)}
    </>
  )
}

/** Problem 1: ₹20 → ₹0 on the pass, the worth counting up, then the two brokers as bars. */
function FreePass({ run, offset, savings }: { run: number; offset: number; savings: Savings }) {
  const saved = useCount(SAVED, { delay: offset + 600, ms: 1400, run })
  const equation = t('save.equation', { per: rupees(BROKERAGE.others), orders: freeOrders.total })
  const worth = useCount(freeOrders.worth, { delay: offset + 2100, ms: 1000, run })
  // The ₹20 starts where the ₹0 will be, at the ₹0's size: measure how far left and how much bigger that is.
  const zero = useRef<HTMLSpanElement>(null)
  const old = useRef<HTMLSpanElement>(null)
  const [move, setMove] = useState<{ shift: number; big: number } | null>(null)
  useLayoutEffect(() => {
    const z = zero.current, o = old.current
    if (!z || !o) return
    const gap = parseFloat(getComputedStyle(z.parentElement!).columnGap) || 0
    setMove({ shift: -(z.offsetWidth + gap), big: parseFloat(getComputedStyle(z).fontSize) / parseFloat(getComputedStyle(o).fontSize) })
  }, [])
  return (
    <>
      <div className={styles.passTop}>
        <span className={styles.passLabel}>{t('free.label')}</span>
        {savings === 'badge'
          ? <span className={styles.saveBadge}>{t('save.badge', { amount: rupees(SAVED) })}</span>
          : <span className={styles.passChip}>{t('welcome.orders', { orders: freeOrders.total })}</span>}
      </div>
      {savings === 'hero' ? (
        // The saving is the hero: "You save" over ₹2,000 counting up, then what it's made of.
        <>
          <span className={styles.heroLabel}>{t('save.youSave')}</span>
          <span className={styles.count}>{rupees(saved)}</span>
          <span className={styles.passUnit}>{t('save.heroUnit', { orders: freeOrders.total })} · <span className={styles.heroWas}>{equation}</span></span>
        </>
      ) : <>
      {/* First the user sees ₹20, big, where the price sits; a line strikes it; it shrinks away to the right and stays
          there small and faded; then the lime ₹0 springs into the big spot. */}
      <div className={styles.drop} data-ready={move ? '' : undefined}
        style={move ? { ['--shift' as string]: `${move.shift}px`, ['--big' as string]: move.big } : undefined}>
        <span ref={zero} className={styles.dropNew}>{t('welcome.amount')}</span>
        <span ref={old} className={styles.dropOld}><span className={styles.dropOldText}>{rupees(BROKERAGE.others)}</span></span>
      </div>
      <span className={styles.passUnit}>{t('welcome.perOrder')}</span>
      </>}
      <div className={styles.passFoot}>
        {savings === 'equation'
          ? <span className={styles.equation}>{equation} = <strong className={styles.saveFig}>{t('save.saved', { amount: rupees(worth) })}</strong></span>
          : savings === 'badge'
            ? <span>{t('save.totalWorth')} <strong>{rupees(worth)}</strong></span>
            : savings === 'hero'
              ? <span>{t('save.zeroWas', { per: rupees(BROKERAGE.others) })}</span>
              : <span>{t('welcome.worthLabel')} <strong>{rupees(worth)}</strong></span>}
        <span>{t('free.valid', { date: freeOrders.validTill })}</span>
      </div>
    </>
  )
}

/** "Brokerage on your next 100 orders": the two brokers side by side, split by a hairline — Lemonn ₹0 | Other brokers
 *  ₹2,000 (the table of the first welcome). */
function FreeBelow({ savings }: { savings: Savings }) {
  return (
    <section className={styles.below} aria-label={t('welcome.compareTitle', { orders: compare.orders })}>
      {/* Strip: the saving spelled out under the card, before the comparison. */}
      {savings === 'strip' && (
        <div className={styles.saveStrip}>
          <span className={styles.saveStripMain}><span>{t('save.youSave')}</span><strong>{rupees(SAVED)}</strong></span>
          <span className={styles.saveStripEq}>{t('save.equation', { per: rupees(BROKERAGE.others), orders: freeOrders.total })}<span>{t('save.onNext', { orders: freeOrders.total })}</span></span>
        </div>
      )}
      <span className={styles.belowTitle}>{t('welcome.compareTitle', { orders: compare.orders })}</span>
      <dl className={styles.table}>
        <div style={{ ['--i' as string]: 0 }}><dt>{t('compare.lemonn')}</dt><dd className={styles.tableWin}>{rupees(compare.lemonn)}</dd></div>
        <div style={{ ['--i' as string]: 1 }}><dt>{t('compare.others')}</dt><dd className={styles.dim}>{rupees(compare.others)}</dd></div>
      </dl>
    </section>
  )
}

/** Problem 2: the waiver counts up on the pass, then one order worked through under it. */
function WaiverPass({ run, offset }: { run: number; offset: number }) {
  const amount = useCount(waiver.total, { delay: offset + 500, ms: 1400, run })
  return (
    <>
      <div className={styles.passTop}>
        <span className={styles.passLabel}>{t('waiver.label')}</span>
        <span className={styles.passChip}>{t('waiver.ruleShort')}</span>
      </div>
      <span className={styles.count}>{rupees(amount)}</span>
      <span className={styles.passUnit}>{t('welcome.waiverUnit')}</span>
      <div className={styles.passFoot}>
        <span>{t('welcome.waiverFoot', { pay: rupees(waiverPerOrder), of: rupees(BROKERAGE.lemonn) })}</span>
      </div>
    </>
  )
}

function WaiverBelow() {
  return (
    <section className={styles.below} aria-label={t('welcome.example')}>
      <span className={styles.belowTitle}>{t('welcome.example')}</span>
      <div className={styles.line} style={{ ['--i' as string]: 0 }}><span>{t('order.brokerage')}</span><span>{rupees(BROKERAGE.lemonn)}</span></div>
      <div className={styles.line} style={{ ['--i' as string]: 1 }}><span>{t('welcome.fromWaiver')}</span><span className={styles.up}>−{rupees(waiverPerOrder)}</span></div>
      <div className={`${styles.line} ${styles.lineTotal}`} style={{ ['--i' as string]: 2 }}><span>{t('receipt.pay')}</span><strong>{rupees(BROKERAGE.lemonn - waiverPerOrder)}</strong></div>
    </section>
  )
}

/** Coin look (design ask, 8 Dec, from a "You won £10" reference): a 3D lime ₹ coin on the card's right — a face, a
    back and a stack of edge discs between them, so it has real thickness when it turns — in a soft green glow, with
    four sparkles twinkling round it. It spins in as the card lands, then sways and catches the light. */
const COIN_EDGE = 8
function Coin() {
  return (
    <span className={styles.coinWrap} aria-hidden="true">
      <span className={styles.coinGlow} />
      {[0, 1, 2, 3].map((i) => <span key={i} className={styles.star} data-i={i} />)}
      <span className={styles.coin}>
        {Array.from({ length: COIN_EDGE }, (_, i) => (
          <span key={i} className={styles.coinEdge} style={{ ['--z' as string]: `${i - (COIN_EDGE - 1) / 2}px` }} />
        ))}
        <span className={`${styles.coinFace} ${styles.coinBack}`}><span className={styles.coinSym}>{t('welcome.coinSymbol')}</span></span>
        <span className={styles.coinFace}><span className={styles.coinSym}>{t('welcome.coinSymbol')}</span><span className={styles.coinShine} /></span>
      </span>
    </span>
  )
}

/** The envelope's front: the pocket (one piece, or E5–E7's three folded flaps — left, right, bottom), the top flap
    (its shadow, outside and inside) and the seal with its tick. Its back is a separate layer behind the card. */
function EnvFront({ soft }: { soft: boolean }) {
  // Soft (E7 / E8): the pieces are drawn in SVG — rounded folds, a bell-shaped front pocket, gradients that deepen
  // toward each fold, glowing rims and soft shadows (the depth of the user's reference) — instead of clip-path shapes.
  const id = useId().replace(/:/g, '')
  const g = (name: string) => `url(#${name}${id})`
  const svg = (children: ReactNode) => (
    <svg className={styles.softSvg} viewBox="0 0 200 112" preserveAspectRatio="none" aria-hidden="true">{children}</svg>
  )
  return (
    <span className={`${styles.env} ${styles.envFront} ${soft ? styles.soft : ''}`} aria-hidden="true">
      {soft && (
        <svg className={styles.softDefs} aria-hidden="true">
          <defs>
            <linearGradient id={`gL${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" className={styles.stopHi} /><stop offset="0.55" className={styles.stopMid} /><stop offset="1" className={styles.stopDeep} />
            </linearGradient>
            <linearGradient id={`gR${id}`} x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" className={styles.stopHi} /><stop offset="0.55" className={styles.stopMid} /><stop offset="1" className={styles.stopDeep} />
            </linearGradient>
            <linearGradient id={`gB${id}`} x1="0" y1="0.4" x2="0" y2="1">
              <stop offset="0" className={styles.stopHi} /><stop offset="0.45" className={styles.stopMid} /><stop offset="1" className={styles.stopDeep} />
            </linearGradient>
            <radialGradient id={`gGlow${id}`} cx="0.5" cy="0.45" r="0.35">
              <stop offset="0" className={styles.stopGlow} /><stop offset="1" className={styles.stopNone} />
            </radialGradient>
            <linearGradient id={`gF${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className={styles.stopMid} /><stop offset="0.7" className={styles.stopHi} /><stop offset="1" className={styles.stopDeep} />
            </linearGradient>
            <filter id={`fRim${id}`} x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="0.8" /></filter>
            <filter id={`fShade${id}`} x="-10%" y="-20%" width="120%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
          </defs>
        </svg>
      )}
      <span className={styles.envPocket} />
      <span className={styles.envL}>{soft && svg(<path d="M0,7 Q0,0 6,3 L90,55 Q100,61 90,67 L6,109 Q0,112 0,105 Z" fill={g('gL')} className={styles.softEdge} />)}</span>
      <span className={styles.envR}>{soft && svg(<path d="M200,7 Q200,0 194,3 L110,55 Q100,61 110,67 L194,109 Q200,112 200,105 Z" fill={g('gR')} className={styles.softEdge} />)}</span>
      <span className={styles.envB}>
        {soft && svg(<>
          {/* the pocket's shadow on the side flaps, above its curve */}
          <path d="M0,98 C34,90 58,46 100,44 C142,46 166,90 200,98 L200,112 L0,112 Z" className={styles.softShadow} filter={g('fShade')} />
          <path d="M0,112 L0,101 C34,95 58,52 100,50 C142,52 166,95 200,101 L200,112 Z" fill={g('gB')} />
          <path d="M0,112 L0,101 C34,95 58,52 100,50 C142,52 166,95 200,101 L200,112 Z" fill={g('gGlow')} />
          {/* the glowing rim along its top */}
          <path d="M0,101 C34,95 58,52 100,50 C142,52 166,95 200,101" className={styles.softRim} filter={g('fRim')} />
          <path d="M0,101 C34,95 58,52 100,50 C142,52 166,95 200,101" className={styles.softRimLine} />
        </>)}
      </span>
      <span className={styles.envFlap}>
        <span className={styles.flapShade}>{soft && svg(<path d="M0,0 H200 L113,68 Q100,77 87,68 Z" className={styles.softShadow} filter={g('fShade')} />)}</span>
        <span className={styles.flapOut}>{soft && svg(<>
          <path d="M0,0 H200 L112,62 Q100,70 88,62 Z" fill={g('gF')} />
          <path d="M0,0 L88,62 Q100,70 112,62 L200,0" className={styles.softRimLine} />
        </>)}</span>
        <span className={styles.flapIn}>{soft && svg(<path d="M0,112 H200 L112,50 Q100,42 88,50 Z" className={styles.softInside} />)}</span>
      </span>
      <span className={styles.seal}>
        <svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 12.5l4 4 8-9" /></svg>
      </span>
    </span>
  )
}

export function Welcome({ reward, look = 'flat', savings = 'off', claim = 'folder', env = 'ivory', intro = 'rise', layout = 'card', onClose, onStart }: Props) {
  const envelope = claim === 'envelope'
  const unfold = intro === 'unfold'
  const offset = SWEEP_MS
  // Tapping the pass replays the reveal (a new key restarts every animation).
  const [run, setRun] = useState(0)
  const free = reward === 'free'
  // Page layout (P1–P5, Layouts.tsx): the savings told another way; 'card' is the first welcome's own table.
  const plan = free ? savingsPlan.free : savingsPlan.waiver
  const firstName = user.name.split(' ')[0]
  // Claim now plays the intro in reverse: the card goes back into the folder, the cover closes over it, a tick draws on
  // it and the page says the reward is active; the button becomes Complete KYC (→ KYC, kyc-01).
  const [claimed, setClaimed] = useState(false)
  // Before the claim, the unfold intro wears the wrap envelope (E8 if that's the one picked, else E7).
  const pageEnv: EnvStyle = !claimed && unfold ? (env === 'wrapGold' ? 'wrapGold' : 'wrap') : env
  const replay = () => { setClaimed(false); setRun((n) => n + 1) }
  // Tilt: up to 8° each way from where the pointer sits on the card; the sheen moves to the same spot.
  const tilt = (e: ReactPointerEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    const el = e.currentTarget.style
    el.setProperty('--ry', `${(x - 0.5) * 16}deg`)
    el.setProperty('--rx', `${(0.5 - y) * 16}deg`)
    el.setProperty('--mx', `${x * 100}%`)
    el.setProperty('--my', `${y * 100}%`)
  }
  const untilt = (e: ReactPointerEvent<HTMLSpanElement>) => {
    for (const k of ['--rx', '--ry', '--mx', '--my']) e.currentTarget.style.removeProperty(k)
  }
  return (
    <Screen
      className={styles.screen}
      // Edge to edge (design ask, 8 Dec): the status bar and this header are see-through — the page's lime wash runs
      // up behind them; Skip (a ghost button) in place of ✕.
      top={<Actionbar className={styles.bar} actions={<Button variant="ghost" size="sm" onClick={onClose}>{t('welcome.skip')}</Button>} />}
      bottom={
        // One action (design ask, 8 Dec): Claim now. "See how it works" is archived — the Brokerage page explains it.
        <ButtonGroup aria-label={t('welcome.cta')} className={styles.dock}>
          {claimed
            ? <Button key="done" size="lg" fullWidth className={`${styles.doneBtn} ${envelope ? styles.doneLate : ''}`} onClick={onStart}>{t('welcome.done')}</Button>
            : <Button size="lg" fullWidth onClick={() => setClaimed(true)}>{t('welcome.cta')}</Button>}
        </ButtonGroup>
      }
    >
      <div key={`${reward}-${run}`} className={styles.page} data-reward={reward} data-look={look} data-intro={intro}
        // Unfold intro: until the claim, the page wears the E7 envelope (its colours and pieces); the claim then uses
        // whichever claim animation and envelope are picked.
        data-claim={!claimed && unfold ? 'envelope' : claim} data-env={pageEnv} data-claimed={claimed || undefined}>
        <span data-edge-to-edge="" hidden />
        <Sweep />
        <Confetti />
        {claimed && <span className={styles.claimConfetti}><Confetti /></span>}
        <span key={`e${claimed}`} className={styles.eyebrow}>{claimed ? t('welcome.claimedEyebrow') : layout === 'card' ? t('welcome.eyebrow') : t('layout.greet', { name: firstName })}</span>
        <h1 key={`t${claimed}`} className={styles.title}>
          {claimed
            ? (free ? t('welcome.claimedFree', { orders: freeOrders.total }) : t('welcome.claimedWaiver', { amount: inr(waiver.total, 0) }))
            : (free ? t('welcome.title', { orders: freeOrders.total }) : t('welcome.waiverTitle'))}
        </h1>
        {layout === 'hero' && <SavingsSection layout="hero" plan={plan} free={free} delay={offset + 1600} run={run} />}
        <div className={styles.stage}>
          <span className={styles.glow} aria-hidden="true" />
          {/* Claimed: the folder comes back, open — its base behind the card (the cover and the tick are drawn over it). */}
          {claimed && !envelope && (
            <span className={`${styles.cfolder} ${styles.cBase}`} aria-hidden="true">
              <span className={styles.folderBase}><span className={styles.pocket} /></span>
            </span>
          )}
          {/* Envelope claim: the envelope's back, behind the card (its front pocket, flap and seal are drawn over it). */}
          {(claimed ? envelope : unfold) && <span className={`${styles.env} ${styles.envBack}`} aria-hidden="true" />}
          <Sparks />
          {/* Apple Wallet: the card tilts toward the finger (or cursor) and its sheen follows; at rest it floats. */}
          <span className={styles.tilt} onPointerMove={tilt} onPointerLeave={untilt} onPointerCancel={untilt}>
          <button type="button" className={styles.pass} onClick={replay} aria-label={t('welcome.replay')}>
            {/* Light on the card (clipped to it): the sheen where the pointer is, the one-off sweep, and on the titanium
                card a slowly moving holographic shimmer. */}
            <span className={styles.fx} aria-hidden="true">
              {look === 'titanium' && <span className={styles.holo} />}
              <span className={styles.shine} />
              <span className={styles.sweep} />
            </span>
            {look === 'coin' && <Coin />}
            {free ? <FreePass run={run} offset={offset} savings={savings} /> : <WaiverPass run={run} offset={offset} />}
          </button>
          </span>
          {(claimed ? envelope : unfold) && <EnvFront soft={pageEnv === 'wrap' || pageEnv === 'wrapGold'} />}
          {claimed && !envelope && (
            <span className={`${styles.cfolder} ${styles.cTop}`} aria-hidden="true">
              <span className={`${styles.folderCover} ${styles.cCover}`}>
                <span className={styles.coverOut} />
                <span className={styles.coverIn} />
              </span>
              <span className={styles.tick}>
                <svg viewBox="0 0 24 24" width="28" height="28"><path d="M6 12.5l4 4 8-9" /></svg>
              </span>
            </span>
          )}
        </div>
        {layout === 'card'
          ? <>
              {free ? <FreeBelow savings={savings} /> : <WaiverBelow />}
              <p className={styles.body}>{free ? t('welcome.body', { orders: freeOrders.total }) : t('welcome.waiverBody')}</p>
            </>
          : layout === 'hero' ? <HeroBelow plan={plan} /> : <SavingsSection layout={layout} plan={plan} free={free} delay={offset + 1650} run={run} />}
      </div>
    </Screen>
  )
}
```

### `src/flows/rewards/screens/useCount.ts`

```ts
import { useEffect, useState } from 'react'

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** A number that counts from `from` to `to` over `ms`, starting after `delay` (ease-out); `run` restarts it. */
export function useCount(to: number, { from = 0, ms = 1100, delay = 0, run = 0 } = {}) {
  const [v, setV] = useState(reduced() ? to : from)
  useEffect(() => {
    if (reduced()) { setV(to); return }
    setV(from)
    let raf = 0
    const start = performance.now() + delay
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / ms))
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, from, ms, delay, run])
  return v
}
```

### `src/flows/rewards/sheets/OrderSheet.module.css`

```css
/* rewards-03 · Order charges (OrderSheet.tsx). */
.body {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-16);
}

.left {
  margin: 0;
  padding: var(--l3-spacing-12) var(--l3-spacing-16);
  border-radius: var(--l3-radius-12);
  background: var(--l3-surface-secondary);
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}
```

### `src/flows/rewards/sheets/OrderSheet.tsx`

```tsx
// rewards-03 · Order charges — problem 2 on one real order, once the free orders are used: Brokerage ₹20 · Brokerage
// waiver (50%) −₹10 · Brokerage you pay ₹10 · Taxes & exchange charges ₹8.42 · Total ₹18.42, and under it what's
// left of the waiver after this order (₹9,860 → ₹9,850). Got it closes it.
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { inr } from '../../../shared/data/format'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import { BROKERAGE, waiverLeft, waiverPerOrder } from '../data'
import styles from './OrderSheet.module.css'

/** Statutory charges on the sample order (STT, exchange, SEBI, stamp duty, GST) — never waived. */
const TAXES = 8.42

export function OrderSheet({ onClose }: { onClose: () => void }) {
  const id = useId()
  const pay = BROKERAGE.lemonn - waiverPerOrder
  return (
    <Sheet labelledBy={id} onClose={onClose}
      header={<BottomSheetHeader headingId={id} heading={t('order.title')} description={t('order.subtitle')} />}
      footer={<ButtonGroup aria-label={t('order.title')}><Button size="lg" fullWidth onClick={onClose}>{t('order.ok')}</Button></ButtonGroup>}>
      <div className={styles.body}>
        <KeyValueList total={{ label: t('order.total'), value: inr(pay + TAXES) }}>
          <KeyValueRow label={t('order.brokerage')} value={inr(BROKERAGE.lemonn)} />
          <KeyValueRow label={t('order.waiver')} value={`−${inr(waiverPerOrder)}`} tone="up" />
          <KeyValueRow label={t('order.youPay')} value={inr(pay)} />
          <KeyValueRow label={t('order.taxes')} value={inr(TAXES)} />
        </KeyValueList>
        <p className={styles.left}>{t('order.left', { amount: inr(waiverLeft - waiverPerOrder, 0) })}</p>
      </div>
    </Sheet>
  )
}
```

## Source — shared app parts it uses

### `src/shared/copy.ts`

```ts
/**
 * UI copy. Every user-facing string of a flow lives in ONE file, `src/flows/<flow-id>/copy.json` — flat keys
 * ("empty.title") → the text. Screens read it through the flow's `t`:
 *
 *   t('empty.title')                       → "No search results found"
 *   t('group.results', { list, count })    → "Stocks (8)"   ({name} placeholders are filled in)
 *
 * Sample data (stock names, prices, watchlists) stays in the flow's data.ts — copy.json is only the words the app
 * itself says: titles, labels, buttons, empty states, accessible names. Porting a flow: this file is the string
 * table (Flutter ARB / iOS Localizable.strings).
 */
export type CopyVars = Record<string, string | number>

export function makeCopy<Copy extends Record<string, string>>(flow: string, copy: Copy) {
  return function t(key: keyof Copy & string, vars?: CopyVars): string {
    const template = copy[key] ?? key
    return vars ? template.replace(/\{(\w+)\}/g, (m, name: string) => (name in vars ? String(vars[name]) : m)) : template
  }
}
```

### `src/shared/data/format.ts`

```ts
/** ₹ with Indian grouping: inr(123456.5) → "₹1,23,456.50"; inr(1000, 0) → "₹1,000". */
export const inr = (n: number, decimals = 2) =>
  '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** $ with US grouping: usd(1234.5) → "$1,234.50"; usd(1000, 0) → "$1,000". */
export const usd = (n: number, decimals = 2) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** "9876543210" → "98765 43210" (how Indian mobile numbers are read out). */
export const phone = (digits: string) => (digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits)

/** Keep the last `visible` characters: mask('ABCPM1234K', 1, 5) → "ABCPM****K". */
export const mask = (s: string, keepStart: number, keepEnd: number) =>
  s.slice(0, keepStart) + '•'.repeat(Math.max(0, s.length - keepStart - keepEnd)) + s.slice(s.length - keepEnd)
```

### `src/shared/data/user.ts`

```ts
// The sample user every flow uses. FICTIONAL — the live screenshots contain a real customer's details; never copy them.
export type User = {
  name: string
  fatherName: string
  mobile: string
  email: string
  pan: string
  dob: string
  occupation: string
  maritalStatus: string
}

export const user: User = {
  name: 'Rohan Mehta',
  fatherName: 'Suresh Mehta',
  mobile: '9876543210',
  email: 'rohan.mehta@gmail.com',
  pan: 'ABCPM1234K',
  dob: '14 Aug 1996',
  occupation: 'Private sector',
  maritalStatus: 'Single',
}

export type BankAccount = { bank: string; accountNumber: string; ifsc: string; type: 'Savings' | 'Current'; branch: string }

export const bankAccount: BankAccount = {
  bank: 'HDFC Bank',
  accountNumber: '50100234567821',
  ifsc: 'HDFC0001234',
  type: 'Savings',
  branch: 'Andheri West, Mumbai',
}

/** A linked bank account as the money screens show it: the bank's logo symbol (companies.ts) and the last 4 digits. */
export type LinkedBank = BankAccount & { id: string; logoSymbol: string; last4: string; primary?: boolean }

/** The user's linked bank accounts, primary first. "User status → Bank accounts" picks how many the prototype shows. */
export const linkedBanks: LinkedBank[] = [
  { ...bankAccount, id: 'hdfc', logoSymbol: 'HDFCBANK', last4: '7821', primary: true },
  { id: 'icici', bank: 'ICICI Bank', accountNumber: '002101554410', ifsc: 'ICIC0000021', type: 'Savings', branch: 'Powai, Mumbai', logoSymbol: 'ICICIBANK', last4: '4410' },
]

/**
 * A linked account at a bank that can't send money abroad for US Stocks (not an LRS partner) — "User status → Bank
 * accounts: Three" and "SBI only" add it, to show the US Stocks bank step with an account it can't use.
 */
export const otherBank: LinkedBank = { id: 'sbi', bank: 'State Bank of India', accountNumber: '38201945520', ifsc: 'SBIN0000300', type: 'Savings', branch: 'Fort, Mumbai', logoSymbol: 'SBIN', last4: '5520' }

/** The instant-balance offer (₹, for intraday, MTF and F&O): Profile's row and the Indian wallet's card show it. */
export const INSTANT_BALANCE = 149
```

### `src/shared/prototype.ts`

```ts
// Prototype behaviour the flows use — the ONLY way a flow touches the preview (src/preview). In a real app: interactive
// is always true, `go` is the app's navigation, and useAutoAdvance is "when the server answers, go on" (a loader /
// polling step).
import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'

export type Preview = {
  /**
   * Prototype (true): real modal L3 BottomSheets, taps move to the next screen, loaders advance on their own.
   * Board (false): every screen frozen as in the Figma board — sheets are drawn as static surfaces.
   */
  interactive: boolean
  /** Go to another screen of the flow (by id). Does nothing on the board. */
  go: (id: string) => void
  /** The screen being shown — a new id gives the sheet a fresh mount while the page behind it stays put. */
  screenId?: string
  /** Back to the screen shown before this one in the prototype (any flow); false when there's none to go back to. */
  back?: () => boolean
  /** The screen was reached by going back (a back button, or a screen earlier in the app) — a page can come back as it was left. */
  cameBack?: boolean
  /** An `over` screen (a sheet over the screen the user is on): the screen under it — closing the sheet goes there. */
  under?: string
}

export const PreviewContext = createContext<Preview>({ interactive: false, go: () => {} })
export const usePreview = () => useContext(PreviewContext)

// ---- Which way the next move goes ------------------------------------------------------------------------------------
// The preview guesses a move's direction (a screen visited before, or one earlier in the same flow, is "back"). A tap can
// say it instead: Deposit opens Add money (listed earlier in the flow) as a page going forward; a back button's fallback
// (nothing in the history) is back, and replaces the page instead of adding to the history.
let intent: { id: string; direction: 'forward' | 'back' } | null = null

/** Say the move to screen `id` that is about to happen is forward (a page opening) or back. */
export const markMove = (id: string, direction: 'forward' | 'back') => {
  intent = { id, direction }
}

/** The preview: the direction said for a move to `id`, if any. */
export const moveIntent = (id: string) => (intent?.id === id ? intent.direction : undefined)

/** The preview: the move happened. */
export const clearMoveIntent = () => {
  intent = null
}

/** Prototype only: after `ms`, go to `next` (loaders, "Verifying…"). */
export function useAutoAdvance(next: string | undefined, ms: number) {
  const { interactive, go } = usePreview()
  useEffect(() => {
    if (!interactive || !next) return
    const t = window.setTimeout(() => go(next), ms)
    return () => window.clearTimeout(t)
  }, [interactive, next, ms, go])
}

/** How long a loader or "Verifying…" state stays up in the prototype. */
export const LOADING_MS = 1600

// ---- Flow options (prototype settings such as a design version) ----------------------------------------------------
// Picked in the preview (desktop panel, or the settings sheet on a phone), remembered per browser. A real app has no
// such switch: it ships one version.

// The key carries the option's default: when a flow changes its default (e.g. to a new version), earlier picks reset.
const optionKey = (flow: string, option: string, fallback: string) => `prototype-option:${flow}.${option}@${fallback}`
const optionListeners = new Set<() => void>()

function readOption(key: string): string | null {
  try { return localStorage.getItem(key) } catch { return null }
}

/** The preview sets an option (and every screen reading it re-renders). */
export function setFlowOption(flow: string, option: string, fallback: string, value: string) {
  const key = optionKey(flow, option, fallback)
  try { localStorage.setItem(key, value) } catch { /* storage off: this visit only */ }
  memory.set(key, value)
  // A link's `o=` value is only where the visit starts: once someone picks in the settings panel, their pick wins.
  linkOptions.delete(`${flow}.${option}`)
  optionListeners.forEach((l) => l())
}

const memory = new Map<string, string>()

/** Calls `onChange` whenever any option is set (the preview keeps the address bar's `o=` in step with it). */
export function subscribeOptions(onChange: () => void) {
  optionListeners.add(onChange)
  return () => { optionListeners.delete(onChange) }
}

/**
 * Showcase links (20 Nov): `?showcase` shows one screen as it is shared (e.g. the risk-meter page for leadership) — no
 * prototype controls over it. `?o=nudges.meter:soft,nudges.meterFill:split` sets options for this page only (never
 * stored, so several showcase frames side by side can each show their own version).
 */
// A showcase frame can't always carry a query (a packed, single-file page loads the app from a blob: URL), so its
// settings can also come in the frame's name: "showcase:?showcase&theme=dark&o=…".
export const linkParams = (() => {
  try {
    const named = window.name.startsWith('showcase:') ? window.name.slice('showcase:'.length) : ''
    return new URLSearchParams(named || location.search)
  } catch { return new URLSearchParams() }
})()
export const SHOWCASE = linkParams.has('showcase')
/**
 * A presentation link: `?present=<flow>.<option>` (e.g. `?present=fno.expiringVersion`) shows the app with only that
 * setting's switch — no panel, no settings button, no install prompt, no other floating settings. On a phone it's the
 * setting's one-tap quick switch (each tap steps to the next value); beside the phone mockup its values as pills (one
 * tap picks one). For sharing a choice between versions with someone who shouldn't see the rest of the prototype.
 */
export const PRESENT = (() => {
  const [flow, option] = (linkParams.get('present') ?? '').split('.')
  return flow && option ? { flow, option } : null
})()
/**
 * A one-flow link: `?only=<flow>` (e.g. `?only=fno`) shows just that flow — the list holds only its screens, and a tap
 * that would leave it (a navbar tab of another flow, a link elsewhere) lands on the flow's first screen instead. For
 * sharing one flow with someone who shouldn't wander into the rest of the prototype. Every other link setting still works.
 */
export const ONLY = linkParams.get('only') || null
/** Whether a setting belongs on a presentation link: only the presented one (a setting it depends on — e.g. the
 * version under `?present=fno.timelineOption` — is set with `o=` and stays as set). */
export function presentIncludes(flow: string, option: { id: string }) {
  return Boolean(PRESENT && flow === PRESENT.flow && option.id === PRESENT.option)
}
// A showcase frame sits in a page of phones: the app focusing its sheet must never scroll that page to it.
if (SHOWCASE) {
  const focus = HTMLElement.prototype.focus
  HTMLElement.prototype.focus = function (options?: FocusOptions) { focus.call(this, { ...options, preventScroll: true }) }
}
const linkOptions = new Map((linkParams.get('o') ?? '').split(',').filter(Boolean).map((pair) => {
  const [key, value = ''] = pair.split(':')
  return [key, value] as const
}))
/**
 * A screen's state link (the preview's Link chip): `?exact&o=…#/<screen-id>`. `exact` = the settings not in `o=` are at
 * their default, whatever this browser picked before — so the link opens the screen exactly as it was copied.
 */
export const EXACT = linkParams.has('exact')
const picked = (flow: string, option: string, fallback: string) => {
  const key = optionKey(flow, option, fallback)
  return linkOptions.get(`${flow}.${option}`) ?? memory.get(key) ?? (EXACT ? null : readOption(key))
}

/** An option's value right now, outside React (the preview's state link). */
export const optionValue = (flow: string, option: string, fallback: string) => picked(flow, option, fallback) ?? fallback

/** A flow's prototype option: the picked value, or `fallback` (the option's default) when none is picked. */
export function useFlowOption(flow: string, option: string, fallback: string) {
  return useSyncExternalStore(
    (onChange) => { optionListeners.add(onChange); return () => { optionListeners.delete(onChange) } },
    () => picked(flow, option, fallback) ?? fallback,
  )
}

type OptionLike = { id: string; default: string; showIf?: Record<string, string[]> }

/** Every option of a flow as it's set now (the settings panel's show / hide and nesting). */
export function useFlowOptionValues(flow: { id: string; options?: OptionLike[] }): Record<string, string> {
  const snap = useSyncExternalStore(
    (onChange) => { optionListeners.add(onChange); return () => { optionListeners.delete(onChange) } },
    () => JSON.stringify(Object.fromEntries((flow.options ?? []).map((o) => {
      return [o.id, picked(flow.id, o.id, o.default) ?? o.default]
    }))),
  )
  return JSON.parse(snap)
}

/** Whether an option matters right now (every option it depends on has one of the listed values, all the way up). */
export function optionShown(options: OptionLike[], option: OptionLike, values: Record<string, string>): boolean {
  return Object.entries(option.showIf ?? {}).every(([id, allowed]) => {
    const parent = options.find((o) => o.id === id)
    return allowed.includes(values[id]) && (!parent || optionShown(options, parent, values))
  })
}

/** How deep an option sits under the ones it depends on (0 = top level) — the panel indents it that much. */
export function optionDepth(options: OptionLike[], option: OptionLike): number {
  const parents = Object.keys(option.showIf ?? {}).map((id) => options.find((o) => o.id === id)).filter(Boolean) as OptionLike[]
  return parents.length ? 1 + Math.max(...parents.map((p) => optionDepth(options, p))) : 0
}

/** How many of a flow's options are off their default (the settings panel's badge). */
export function useFlowOptionsChanged(flow: { id: string; options?: { id: string; default: string }[] }) {
  return useSyncExternalStore(
    (onChange) => { optionListeners.add(onChange); return () => { optionListeners.delete(onChange) } },
    () => (flow.options ?? []).filter((o) => {
      return (picked(flow.id, o.id, o.default) ?? o.default) !== o.default
    }).length,
  )
}

/**
 * Typing on a phone uses the phone's own keyboard (a touch screen, `pointer: coarse`) — the prototype's drawn keyboard
 * stays hidden. On a laptop the drawn keyboard shows (for the look) and the laptop's keys type into the focused field.
 */
export function useSystemKeyboard() {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
}
```

### `src/shared/ui/Screen.module.css`

```css
/*
 * One phone screen: the OS status bar, then the page — top bar, a body that scrolls and fills the space, the bottom
 * bar / button dock — with an optional toast just above the bottom and a sheet over everything.
 */
.screen {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: clip; /* clip, not hidden: a sheet taking focus while it slides in can't scroll the screen */
  background: var(--l3-surface-default);
  color: var(--l3-content-primary);
  /* A size container: a sheet can be a share of the phone screen's height (cqh), in the mockup and on a phone alike. */
  container: app-screen / size;
  /* An app, not a page: swiping and long-pressing never select text (fields still do — see below). */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

.screen :is(input, textarea, [contenteditable='true']) {
  user-select: text;
  -webkit-user-select: text;
}

.page {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.middle {
  position: relative;
  display: flex;
  flex: 1;
  min-height: 0;
}

/* Like a phone: no scrollbar that stays on screen — the page, rails and open sheets still scroll (touch, wheel, keys). */
.screen,
.screen * {
  scrollbar-width: none;
}

.screen ::-webkit-scrollbar {
  display: none;
}

.body {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  overflow-x: hidden; /* a screen never scrolls sideways — only rails inside it do */
  overflow-y: auto;
  padding-bottom: var(--app-body-end);
}

/* Bottom navbar V2 (floating, shared/ui/FloatingNav): the body runs on behind the pill; its end clears the pill
   (14 up + 56 tall) plus the usual 24. */
.page:has(> [data-floating-nav]) .body {
  padding-bottom: calc(var(--app-body-end) + var(--l3-spacing-14) + var(--l3-size-56));
}

/* The body owns the page's end spacing: whatever comes last adds none of its own (no 24 + 24). */
.body > :last-child {
  padding-bottom: 0;
  margin-bottom: 0;
}
/* A page's last block nested deeper (inside tabs or a panel) is marked data-page-end so it adds none either. */
.body [data-page-end] { padding-bottom: 0; margin-bottom: 0; }

/* Floating toast: sits on the bottom edge of the body, above the dock / navbar (L3 Aerobar rule). */
.toast {
  position: absolute;
  inset: auto 0 0;
}
/* Top toast (toastAt="top"): under the Actionbar's 48 title row, over its tabs, 16 in from the sides. */
.toastTop {
  position: absolute;
  inset: var(--l3-size-48) var(--l3-spacing-16) auto;
  z-index: var(--app-layer-scrim);
}
/* With the floating navbar the body runs on behind the pill, so the toast clears it (14 up + 56 tall). */
.page:has(> [data-floating-nav]) .toast {
  bottom: calc(var(--l3-spacing-14) + var(--l3-size-56));
}

/* The prototype's modal L3 sheet is portalled into this screen — lift it above the bottom bars. */
.screen.screen > [data-contained] {
  z-index: var(--app-layer-sheet);
}
```

### `src/shared/ui/Screen.tsx`

```tsx
import { Fragment, useState, type ReactNode } from 'react'
import { usePreview } from '../prototype'
import { SheetHost } from './Sheet'
import styles from './Screen.module.css'

type ScreenProps = {
  /** Actionbar (or nothing on full-bleed screens like the welcome screen). */
  top?: ReactNode
  /** Bottom navbar, button dock (ButtonGroup) or the keypad. */
  bottom?: ReactNode
  /** A floating Aerobar toast — shown just above `bottom`. */
  toast?: ReactNode
  /** Where the toast shows: above `bottom` (default, the L3 rule) or at the top, over the Actionbar's bottom slot
   *  (tabs), under its title row — the live app's "order executed" toast. */
  toastAt?: 'bottom' | 'top'
  /** A Sheet over the screen. */
  sheet?: ReactNode
  /** Screen content: scrolls when taller than the space between `top` and `bottom`. */
  children?: ReactNode
  /** A flow's own styling hook on the screen root (e.g. an experiment scoped to one flow). */
  className?: string
}

/**
 * The frame of every screen: top · body · bottom, a toast above the bottom, and a sheet over it all. It fills the
 * space between the OS status bar and the OS navigation bar (the preview draws those — real apps get them from the
 * OS, edge-to-edge insets), so nothing sits under the gesture handle. The screen is the sheet's container, so sheets
 * and their scrim stay in the app; its SheetHost keeps one sheet open while the screen's sheet changes (no scrim flash
 * between two sheets). Mark a bottom part with data-surface="primary" | "secondary" if the navigation bar should take
 * its colour (the button dock and the bottom navbar are recognised already).
 */
export function Screen({ top, bottom, toast, toastAt = 'bottom', sheet, children, className }: ScreenProps) {
  const [el, setEl] = useState<HTMLDivElement | null>(null)
  const { screenId } = usePreview()
  return (
    <div ref={setEl} className={[styles.screen, className].filter(Boolean).join(' ')}>
      <SheetHost container={el}>
        <div className={styles.page} data-part="page">
          {top}
          {toast && toastAt === 'top' && <div className={styles.toastTop}>{toast}</div>}
          <div className={styles.middle}>
            <div className={styles.body}>{children}</div>
            {toast && toastAt === 'bottom' && <div className={styles.toast}>{toast}</div>}
          </div>
          {bottom}
        </div>
        <Fragment key={screenId}>{sheet}</Fragment>
      </SheetHost>
    </div>
  )
}
```

### `src/shared/ui/Sheet.module.css`

```css
/* Board only: the static sheet sits on the bottom edge of the screen, over the L3 Overlay — shown at rest, no fade-in. */
.scrim {
  z-index: var(--app-layer-scrim);
  transition: none;
}

.dock {
  position: absolute;
  inset: auto 0 0;
  z-index: var(--app-layer-sheet);
  display: flex;
  flex-direction: column;
  max-height: calc(100% - var(--l3-size-48));
}

/* A top sheet (placement="top") hangs from the top edge instead. */
.dock[data-placement='top'] {
  inset: 0 0 auto;
}
```

### `src/shared/ui/Sheet.tsx`

```tsx
import { createContext, useCallback, useContext, useId, useLayoutEffect, useState, type ReactNode } from 'react'
import { BottomSheet, BottomSheetSurface } from '@l3/components/BottomSheet'
import { Overlay } from '@l3/components/Overlay'
import { usePreview } from '../prototype'
import styles from './Sheet.module.css'

/** Lets the L3 sheet play its exit before the next screen replaces it (≈ motion/duration-medium). */
const SHEET_EXIT_MS = 240

type SheetProps = {
  header?: ReactNode
  children?: ReactNode
  /** The button dock — a <ButtonGroup>. */
  footer?: ReactNode
  /** Id of the header's heading (BottomSheetHeader `headingId`). */
  labelledBy?: string
  /** Accessible name when there's no header (loaders). */
  label?: string
  /** Prototype: where a backdrop tap, drag down or Esc goes. Leave out for sheets that can't be dismissed (loaders). */
  onClose?: () => void
  /** A screen's own styling hook on the sheet surface (e.g. a sheet that brings its own layout and no padding). */
  className?: string
  /** 'top' (L3 isBottom=False): drops from the top of the screen, for menus tied to the top (a market or sort picker). */
  placement?: 'bottom' | 'top'
  /** Under the footer, inside the sheet: the app keypad (<KeypadSlide><Keyboard/></KeypadSlide>) for typed prices. */
  utility?: ReactNode
}

type Publish = (id: string, sheet: SheetProps | null) => void
const SheetHostContext = createContext<Publish | null>(null)
/** Where the host draws its sheet (the phone screen), so a second sheet can stack over it there. */
const SheetContainerContext = createContext<HTMLElement | null>(null)

/**
 * An L3 bottom sheet over the screen.
 * Prototype: the real modal <BottomSheet> (focus trap, drag to close, scrim tap), drawn by the screen's SheetHost —
 * so when one sheet leads to another over the same page, the scrim stays and only the sheet's content changes.
 * Board: the same surface drawn statically with the L3 Overlay — dozens of open modals on one page would fight
 * over focus, so the board shows <BottomSheetSurface>, which is what the modal renders inside.
 */
export function Sheet(props: SheetProps) {
  const { interactive } = usePreview()
  const publish = useContext(SheetHostContext)
  const id = useId()
  const hosted = interactive && publish !== null

  // Hand the latest content to the host on every render; take it back when this sheet goes away.
  useLayoutEffect(() => { if (hosted) publish(id, props) })
  useLayoutEffect(() => (hosted ? () => publish(id, null) : undefined), [hosted, publish, id])

  if (hosted) return null
  const { header, children, footer, labelledBy, label, className, placement = 'bottom' } = props
  return (
    <>
      <Overlay open className={styles.scrim} />
      <div className={styles.dock} data-placement={placement} role="dialog" aria-labelledby={labelledBy} aria-label={label}>
        <BottomSheetSurface header={header} footer={footer} className={className} placement={placement}>{children}</BottomSheetSurface>
      </div>
    </>
  )
}

/**
 * Prototype: one modal L3 BottomSheet per screen, kept open while the screen's sheet changes (sheet → sheet swaps
 * the content in place, no scrim flash or slide). It closes with its exit animation when the screen has no sheet.
 */
export function SheetHost({ container, children }: { container: HTMLElement | null; children: ReactNode }) {
  const [shown, setShown] = useState<{ id: string; sheet: SheetProps; open: boolean } | null>(null)
  const publish = useCallback<Publish>((id, sheet) => {
    setShown((s) => (sheet ? { id, sheet, open: true } : s && s.id === id ? { ...s, open: false } : s))
  }, [])

  const close = () => {
    const onClose = shown?.sheet.onClose
    if (!onClose) return
    setShown((s) => s && { ...s, open: false })
    window.setTimeout(onClose, SHEET_EXIT_MS)
  }

  return (
    <SheetHostContext.Provider value={publish}>
     <SheetContainerContext.Provider value={container}>
      {children}
      {container && shown && (
        <BottomSheet
          open={shown.open}
          onClose={close}
          container={container}
          header={shown.sheet.header}
          footer={shown.sheet.footer}
          aria-labelledby={shown.sheet.labelledBy}
          aria-label={shown.sheet.label}
          className={shown.sheet.className}
          placement={shown.sheet.placement}
          utility={shown.sheet.utility}
        >
          {shown.sheet.children}
        </BottomSheet>
      )}
     </SheetContainerContext.Provider>
    </SheetHostContext.Provider>
  )
}

type StackedSheetProps = Omit<SheetProps, 'placement' | 'utility' | 'onClose'> & { open: boolean; onClose: () => void }

/**
 * A second L3 sheet stacked over the one already open (L3 allows two; the stacked one's header may show a back button,
 * BottomSheetHeader `onBack`). Render it inside the first sheet's content. Prototype only: the board's static sheets
 * show the first sheet alone.
 */
export function StackedSheet({ open, onClose, header, children, footer, labelledBy, label, className }: StackedSheetProps) {
  const { interactive } = usePreview()
  const container = useContext(SheetContainerContext)
  if (!interactive || !container) return null
  return (
    <BottomSheet open={open} onClose={onClose} container={container} header={header} footer={footer} aria-labelledby={labelledBy} aria-label={label} className={className}>
      {children}
    </BottomSheet>
  )
}
```
