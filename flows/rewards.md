# Flow: Brokerage rewards (`rewards`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `c56598f` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

First-login reward (₹0 brokerage on 100 orders), Lemonn vs other brokers, and the brokerage waiver — eight versions of the Brokerage page.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/rewards · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/rewards.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|
| `rewards-01` | Welcome reward (first login) | — | — | Final version (9 Dec): the user\ |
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

### My designs (rewards-01) — final: V3 with the Apple Card folder

**Final (9 Dec):** rewards-01 is V3 with the Apple Card folder. The only settings are **Reward** (Brokerage savings ·
Brokerage credits) and **Replay welcome** — on a phone a floating Savings / Credits switch and a Replay button. Brokerage savings: ₹15 an order against
₹20 — Lemonn ₹15 / order vs other brokers ₹20 / order, "You will save ₹500 brokerage" on the next 100, and an ⓘ that
opens the savings sheet without the waiver row (Other Brokers ₹20 · Lemonn Brokerage ₹15 (Savings ₹5) · Net brokerage
₹15 (Savings ₹5 per order)). Archived
(code kept, no longer reachable from the settings): the welcome built here (layouts, looks, intros, claims, envelope
styles, savings strips — screens/Welcome.tsx), D1, D2 and V3's other envelopes (Black, Classic, Apple sleeve).
On load the closed folder (Figma 4375:27904: 226 × 140, its centre at 304 of the 800 frame) rises in and **waits
~2 s** with "Unwrapping / the best brokerage plan for you…" 33 under it (Heading/16, content/primary, two lines, the dots pulsing
one after another) and two lime stars twinkling at its top-right and bottom-left corners — the folder and the text centred on the screen as
one group — before it opens; the ticket then rises out of it straight to its place while the opened folder sinks 96 and fades — opening straight away was too sudden (--wait in the CSS, WAIT in
the screen); every later time below is shifted by it.

#### How it was built

The user's own Figma designs (file "🟨 Lm→ General · Playground", section "My designs", node 4340:17289), built as they
are, for the reward picked in "Reward". `screens/MyDesigns.tsx`, art in `assets/mine/` (Figma exports).

| Design | Free orders | Waiver |
|---|---|---|
| D1 · Dark hero — dark panel, light rays, curved foot, "✦ CLAIM YOUR REWARD ✦" / "✦ BROKERAGE PLAN FOR YOU ✦"; no Skip | 515 | 511 |
| ~~D2 · Light hero~~ — archived 9 Dec (code kept; a link asking for it opens D1) | 514 | 516 |
| V3 · Envelope opens first — D1 in reverse (below) | 515 | 530 |

- The lime notched ticket, sitting flat (0°) — label, tag (100 orders / Valid till 31st Mar’27), ₹0 with ₹20
  struck (free) or ₹10,000 (waiver), one line, a rule, the foot. Under it "Brokerage you pay on next **100 orders**" (lime
  squiggle) and Lemonn vs other brokers: per order for free (₹0 vs ₹20), the 100 orders' total for the waiver
  (₹1,000 vs ₹2,000; D1 puts Lemonn on the right), and "You will save ₹X brokerage" in a strip notched at Lemonn.
- The ticket is Figma's 292 × 182 box scaled with the screen (292 of the 320 content width); every element on it sits
  at its Figma position (measured with the tilt undone), in Figma pixels × `--u` (100cqi / 292). It's a 3D card in the
  Figma colours, like the titanium card: 8 deeper-lime edge layers behind the face (12 deep), the content lifted off
  it, a deep soft shadow, a slow white shimmer gliding across (masked to the notched shape), its shine following the
  finger / cursor. No tilt or sway.
- Dock: "🔥 Limited time offer just for you" + Claim now. Claim now → the ticket lifts and flies off → rewards-02. Skip
  (D2) → rewards-02.
- Load animation (ms): hero 0–700 (D1 panel drops in, rays fan out; D2 glows bloom) · eyebrow / heading 150–800 · ticket
  rises from the middle of the screen, fading in, 300–1150, and confetti in the card's colours bursts from behind it
  950–2700 · figure lands and counts (₹20 → ₹0, 0 → ₹10,000) · tag pops 1000 · sheen
  across the ticket 1150 · strike draws through ₹20 1350 · title + squiggle 1150–2000 · card rises 1300, its figures
  count · saving strip and money icon 1700–2500 · offer line 1600. Idle: rays sway, stars twinkle, the flame flickers. Reduced motion: no animation.
- Differences from Figma (numbers and grammar from data.ts): free line "Save ₹20 on every order" (Figma "Save ₹5 on every
  orders"); free saving "₹2,000" (Figma "₹1000"); waiver foot "Get ₹10 off every ₹20 brokerage" (Figma "Get ₹10 of all
  ₹20 brokerage orders"). D2 waiver keeps Figma's title "Your next 100 orders are on us".
- **V3 · Envelope opens first** (D1, in reverse order). On load only the envelope: it rises from the bottom of the
  screen to the middle, tipping up from far back in 3D and settling with a lean (0–800 ms). A lime wax seal with a % mark
  sits on the flap's tip; it doesn't break — the flap folds open (950–1600) and the seal lifts away with it, hidden
  behind the flap once past upright. The ticket — its content already on it, the price showing ₹20 big where the new
  price goes — slides out and on to its place on the page in one continuous move (1400–2900); once it's there ₹20 is
  struck through (2650), shrinks to its place (3050–3850) and the new price lands (3650), the envelope fading under it (2100–2700). Until 1850 every other animation on
  the screen is held at its start; then, while the ticket is moving up, the page plays D1's load animation (the dark
  panel drops in, eyebrow, confetti, comparison, dock). **Claim now (V3, Figma 4375:27030)** — no envelope: the page around the
  ticket fades, the ticket shrinks to 226 wide and glides to Figma's spot (centre at 304 of 800), its face empties and a
  big check_circle (content/primary, the check cut out) pops in, two lime stars twinkle at its top-right and bottom-left
  corners; "Brokerage Plan is active" (Heading/20), "Complete KYC now to use brokerage savings" (Label/14 secondary) and
  "Redirecting you to KYC" (Large primary button, under the text, no dock) rise in. A loader in the Lemonn brand lime along the button's
  top fills over 4 s (1.1–5.1 s), then KYC (kyc-01) opens; a tap opens it at once. L3 gap: no button with a loader — L3
  ProgressBar (Small, in the Lemonn brand lime) laid inside the button's top. Each envelope has a green glow inside
  its edges and a bottom edge for thickness. Setting **V3 envelope** (also a floating switch on a phone): **Black ·
  green shade** (default, after the user's reference: near-black paper with a hint of lime in its light, a deep green
  inside); Classic · V flap (white paper with pale-lime folds); Apple Card folder (the % wax seal in the middle of its white cover; opens like a book on its top edge,
  the ticket behind a slot in the lower half); Apple white sleeve (a soft curved flap, no
  creases).
- While My designs is on, the other welcome settings (layout, look, intro, claim, envelope, savings) are hidden.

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

- 2026-12-09 — Unwrapping: "Unwrapping / the best brokerage plan for you…"; the group centred on the screen in the desktop
  preview too (the scaled-down phone's distances are converted); the opened folder sinks and fades as the ticket rises.
- 2026-12-09 — Brokerage savings (was ₹0 brokerage): Lemonn ₹15 / order, save ₹500, ⓘ sheet without the waiver row.
  Unwrapping folder + text centred on the screen. The ⓘ sheet's Okay clear of the navigation bar.
- 2026-12-09 — Unwrapping state per Figma 4375:27904: folder 226 × 140 at Figma's spot, "Unwrapping / best brokerage for
  you…" in Heading/16 content/primary, two twinkling stars at the folder's corners.
- 2026-12-09 — rewards-01 final: V3 with the Apple Card folder; settings down to Reward and Replay (the rest archived).
  The closed folder waits ~2 s with "Unwrapping best brokerage offer for you…" before it opens.
- 2026-12-09 — V3 success: the loader in the brand lime (no confetti on the success screen).
- 2026-12-09 — V3 Claim now: the success screen from Figma 4375:27030 in place of the envelope — the ticket shrinks
  to the middle with a tick, stars twinkle, and "Redirecting you to KYC" fills a green loader over 4 s, then opens KYC.
- 2026-12-09 — V3: the ticket comes out showing ₹20; once in its place ₹20 is struck, shrinks and the new price lands.
  Apple Card folder: the % wax seal in the middle of its cover.
- 2026-12-09 — V3: the seal no longer breaks — it's a wax seal on the flap's tip that lifts away with the flap. New
  default envelope Black · green shade, after the user's reference.
- 2026-12-09 — V3 envelopes: rise from the bottom in 3D, green worked into the paper with a green inner glow, and a
  lime % seal that breaks before the envelope opens.
- 2026-12-09 — V3: the ticket comes out of the envelope and goes to its place in one smooth move (no pop or pause), its
  content showing the whole time. New setting V3 envelope: Classic · V flap, Apple Card folder, Apple white sleeve.
- 2026-12-09 — V3: the ticket flies straight from the envelope to its place (no stop in the middle), and the page's
  load animation (dark panel, eyebrow, figures) starts as it flies up.
- 2026-12-09 — My designs: new V3 · Envelope opens first — D1 in reverse: the envelope fades in, opens, the ticket
  comes out, then the page's load animation starts. A floating D1 / V3 switch on a phone.
- 2026-12-09 — My designs: the ticket sits flat at 0° — no tilt, no sway, no tilt toward the pointer (the shine still
  follows it). D2 · Light archived: gone from the settings and the phone switch; old links open D1. Replay welcome
  is also a floating button on a phone (rewards-01), and the CEO link presents it. D1's dark panel slides down whole on
  load, its curved foot there from the first frame (it was wiped in, showing a straight edge first). The sticky dock
  casts L3 elevation medium (0 0 12, 10 % black) up over the page, per Figma 4329:15930.
- 2026-12-09 — My designs: the ⓘ sheet follows Figma 528's update — "Other Brokers ₹20" first, "(Savings ₹15)" under
  Lemonn Brokerage ₹5, "(Savings ₹16.25 per order)" under Net brokerage ₹3.75. The ticket's tag matches Figma 4340:19740
  (through L3 Tag's size variables, set under .ticket so they always beat the Tag's own size rule: 18.25 high, 9.125 type, the % badge as its leading icon, 2 / 6 padding). The
  saving strip has no lime stroke.
- 2026-12-09 — My designs, claim on a phone: the card's move to the middle is measured once the claimed layout is in
  (the dock has lost its offer line) and played as a plain transition — it had used a measured variable inside
  keyframes, which iOS Safari doesn't resolve reliably (the envelope stopped high, then jumped). No sway or bounce once
  sealed: the heading and the envelope stay still.
- 2026-12-09 — My designs on a phone: two floating switches on rewards-01 — Dark / Light (My designs) and ₹0 / Credits
  (Reward). A presentation link can now present several settings (`?present=rewards.mine,rewards.reward`): the CEO link
  `?exact&only=rewards&present=rewards.mine,rewards.reward&o=rewards.mine:dark,rewards.reward:waiver#/rewards-01` opens
  on this screen with only those two switches (phone) or those two filters beside the phone (desktop), nothing else.
  Setting labels: My designs "D1 · Dark" / "D2 · Light"; Reward "₹0 brokerage" / "Brokerage credits".
- 2026-12-09 — My designs on a real phone: the hero is pinned to the header (Figma's 32 status bar + 48 header above the
  content), not to the top of the screen, so on a phone — where the status bar is outside the page — the content no
  longer slides up over the hero's curve. The dark hero names the phone's status-bar colour (`data-status-fill` +
  `--status-fill`, read by the preview's app mode), so the bar turns dark over it instead of white.
- 2026-12-09 — My designs, waiver: the comparison takes Figma 531's copy — "Brokerage you pay on next 100 orders", other
  brokers ₹2,000 (₹20 per order) vs Lemonn ₹375 (₹3.75 per order), "You will save ₹17.5 per order" (the design's
  figure, `creditSaveShown`; FLAG: ₹20 − ₹3.75 is ₹16.25) — and the ⓘ sheet is Figma 528 "Brokerage Savings": Lemonn
  Brokerage ₹5, Brokerage waiver discount −₹1.25, "25% off as per your brokerage credit", Net brokerage ₹3.75, Okay.
  The ticket's tag is a full pill. The envelope is drawn as paper (SVG): shaded side and bottom flaps, crease shadows,
  a lit edge, an inner shadow inside, and a two-sided top flap that folds in real 3D (its shaded inside showing while
  open) and lands with a small settle, its shadow then falling on the pocket. The seal: a light success circle swells
  out from behind, the success disc presses on, the tick draws in.
- 2026-12-09 — My designs, claim: one smooth move (iOS-style easing) — the card straightens and shrinks while it glides
  to the middle, the open envelope fades in under it at the same time, the card slides down into it, the flap folds
  shut, the seal presses on. The envelope leans back in 3D and sways slightly once sealed; the heading sits 24 above it.
- 2026-12-09 — My designs: the claim envelope is plain and minimal — flat paper, a hairline edge, one faint shadow,
  the folds shown by shade only, a flat success seal; the card sits fully inside it.
- 2026-12-09 — My designs, Claim now: the card first moves down to the middle of the screen while everything else goes
  (heading, ✦ rule, the comparison, the offer line) and D1's dark top gives way to the green wash; then it slides into
  the envelope, the flap closes and the seal (L3 success, white tick) presses on. The page ends simple: "Your brokerage
  plan is active right now", the envelope in the middle, and Complete your KYC as the only action.
- 2026-12-09 — My designs: the Waiver reward is the second iteration (Figma 530): brokerage per order + brokerage
  credits — ₹5 against ₹20, "Save extra 25% off with Brokerage credits", "Brokerage credits included ₹10,000"; under it
  "Brokerage you pay on all orders", other brokers ₹20 vs Lemonn ₹3.75 a order, "You will save ₹16.25 per order" and an
  ⓘ that opens "How your brokerage saving works" (a sheet: ₹20 · ₹5 · −₹1.25 from credits · you pay ₹3.75 · you save
  ₹16.25). Figma says ₹17.5; ₹20 − ₹3.75 is ₹16.25, so the screen uses data.ts (`creditPlan`). Claim now: the card
  straightens, shrinks and slides into a classic folded envelope, the flap folds shut, a lime seal presses on; the
  heading becomes "Your brokerage plan is active right now" and the button "Complete your KYC" (→ kyc-01). On load ₹20
  shows first at the price's size, is struck, shrinks to the right to its place, then the price lands. The hero is
  Figma's 360 frame scaled to the screen, every piece at its Figma position (the top glows had sat too low). The tag
  never wraps.
- 2026-12-09 — My designs: the free card takes Figma 515's new copy in both designs — "Brokerage per order", a %
  "Offer for you" tag, ₹15 against ₹20 struck (`offerPerOrder`), "Save ₹5 on every order", and only "Valid till
  31 Mar 2027" in the foot.
- 2026-12-09 — The Brokerage page and order sheet follow the ₹ journey: waiver ₹0 and "not earned" before the first deposit, ₹5,000 for 1,000 discounted orders right after it, the sample waiver once funded; free orders used and recent uses only once trading.
- 2026-12-09 — My designs: the saving strip's money icon is Figma's animated GIF (54 frames, 72 px); the confetti is
  thrown and falls smoothly (sideways drift, up then down under gravity, spin, paper flutter, fades only at the end) and
  falls in front of the card; the card's shadow is soft (blurred round its masked shape).
- 2026-12-09 — My designs: the shimmer stays inside the notched ticket (the mask URL is quoted); the card is sharp (no
  filter over the 3D card — its shadow is its own blurred layer); it rises from the middle of the screen, fading in, and
  confetti in its own white-to-lime colours bursts from behind it as it lands.
- 2026-12-09 — My designs: the ticket matches Figma's width and spacing exactly and is a 3D card (thickness, shimmer, tilt).
- 2026-12-09 — New setting My designs: the user's Figma designs D1 Dark hero and D2 Light hero, each for free orders and
  the waiver, with a load animation; the status bar turns white over D1's dark hero (`data-status-content='inverted'`).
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

### `src/flows/rewards/assets/mine/dark-bg.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="360" height="351" viewBox="0 0 360 351" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="Rectangle 34625083" d="M0 0H360V324.272C257 362.213 85 357.529 0 324.272L0 0Z" fill="#161616" style="fill:#161616;fill:color(display-p3 0.0863 0.0863 0.0863);fill-opacity:1;"/>
</svg>
```

### `src/flows/rewards/assets/mine/dark-curve-glow.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="637.4" height="386.4" viewBox="0 0 637.4 386.4" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Ellipse 6857" filter="url(#filter0_f_0_140)">
<ellipse cx="318.7" cy="193.2" rx="164.5" ry="39" fill="#EDFBBF" style="fill:#EDFBBF;fill:color(display-p3 0.9294 0.9843 0.7490);fill-opacity:1;"/>
</g>
<defs>
<filter id="filter0_f_0_140" x="0" y="0" width="637.4" height="386.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="77.1" result="effect1_foregroundBlur_0_140"/>
</filter>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/dark-glow-a.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="804.4" height="804.4" viewBox="0 0 804.4 804.4" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Ellipse 6858" filter="url(#filter0_f_0_197)">
<circle cx="402.2" cy="402.2" r="248" fill="white" style="fill:white;fill-opacity:1;"/>
</g>
<defs>
<filter id="filter0_f_0_197" x="0" y="0" width="804.4" height="804.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="77.1" result="effect1_foregroundBlur_0_197"/>
</filter>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/dark-glow-b.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="804.4" height="804.4" viewBox="0 0 804.4 804.4" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Ellipse 6859" filter="url(#filter0_f_0_190)">
<circle cx="402.2" cy="402.2" r="248" fill="#DBDBDB" style="fill:#DBDBDB;fill:color(display-p3 0.8588 0.8588 0.8588);fill-opacity:1;"/>
</g>
<defs>
<filter id="filter0_f_0_190" x="0" y="0" width="804.4" height="804.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="77.1" result="effect1_foregroundBlur_0_190"/>
</filter>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/fire.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="local_fire_department_24dp_E3E3E3_FILL1_wght400_GRAD0_opsz24 1">
<path id="Vector" d="M3.33594 11.6667C3.33594 10.2083 3.68316 8.90972 4.3776 7.77083C5.07205 6.63194 5.83594 5.67361 6.66927 4.89583C7.5026 4.11806 8.26649 3.52431 8.96094 3.11458L10.0026 2.5V5.25C10.0026 5.76389 10.1762 6.17014 10.5234 6.46875C10.8707 6.76736 11.2595 6.91667 11.6901 6.91667C11.9262 6.91667 12.1519 6.86806 12.3672 6.77083C12.5825 6.67361 12.7804 6.51389 12.9609 6.29167L13.3359 5.83333C14.3359 6.41667 15.1415 7.22569 15.7526 8.26042C16.3637 9.29514 16.6693 10.4306 16.6693 11.6667C16.6693 12.8889 16.3707 14.0035 15.7734 15.0104C15.1762 16.0174 14.3915 16.8125 13.4193 17.3958C13.6554 17.0625 13.8394 16.6979 13.9714 16.3021C14.1033 15.9062 14.1693 15.4861 14.1693 15.0417C14.1693 14.4861 14.0651 13.9618 13.8568 13.4688C13.6484 12.9757 13.3498 12.5347 12.9609 12.1458L10.0026 9.25L7.0651 12.1458C6.66233 12.5486 6.35677 12.9931 6.14844 13.4792C5.9401 13.9653 5.83594 14.4861 5.83594 15.0417C5.83594 15.4861 5.90191 15.9062 6.03385 16.3021C6.1658 16.6979 6.34983 17.0625 6.58594 17.3958C5.61372 16.8125 4.82899 16.0174 4.23177 15.0104C3.63455 14.0035 3.33594 12.8889 3.33594 11.6667ZM10.0026 11.5833L11.7734 13.3125C12.0095 13.5486 12.1901 13.8125 12.3151 14.1042C12.4401 14.3958 12.5026 14.7083 12.5026 15.0417C12.5026 15.7222 12.2595 16.3021 11.7734 16.7812C11.2873 17.2604 10.697 17.5 10.0026 17.5C9.30816 17.5 8.71788 17.2604 8.23177 16.7812C7.74566 16.3021 7.5026 15.7222 7.5026 15.0417C7.5026 14.7222 7.5651 14.4132 7.6901 14.1146C7.8151 13.816 7.99566 13.5486 8.23177 13.3125L10.0026 11.5833Z" fill="url(#paint0_linear_0_121)"/>
</g>
<defs>
<linearGradient id="paint0_linear_0_121" x1="10.0026" y1="2.5" x2="10.0026" y2="17.5" gradientUnits="userSpaceOnUse">
<stop stop-color="#E65300" style="stop-color:#E65300;stop-color:color(display-p3 0.9020 0.3255 0.0000);stop-opacity:1;"/>
<stop offset="1" stop-color="#F6BC2F" style="stop-color:#F6BC2F;stop-color:color(display-p3 0.9647 0.7373 0.1843);stop-opacity:1;"/>
</linearGradient>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/light-glow-a.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="498" height="498" viewBox="0 0 498 498" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Ellipse 6857" filter="url(#filter0_f_0_197)">
<circle cx="249" cy="249" r="164.5" fill="#EDFBBF" style="fill:#EDFBBF;fill:color(display-p3 0.9294 0.9843 0.7490);fill-opacity:1;"/>
</g>
<defs>
<filter id="filter0_f_0_197" x="0" y="0" width="498" height="498" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="42.25" result="effect1_foregroundBlur_0_197"/>
</filter>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/light-glow-b.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="804.4" height="804.4" viewBox="0 0 804.4 804.4" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Ellipse 6858" filter="url(#filter0_f_0_146)">
<circle cx="402.2" cy="402.2" r="248" fill="#B1E50E" style="fill:#B1E50E;fill:color(display-p3 0.6941 0.8980 0.0549);fill-opacity:1;"/>
</g>
<defs>
<filter id="filter0_f_0_146" x="0" y="0" width="804.4" height="804.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="77.1" result="effect1_foregroundBlur_0_146"/>
</filter>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/money.gif`

```tsx
GIF89aH H ��    ������x4G�fo،��֊諑�T�t������r�+�LS�sh('�D |:|� � �ړ������5�W�٩���#�=�:kˊ?����ʴ�� ���� ? z����V�{  pًU��,�J|ڣ�BU��??���|���ȳ(�H �U���Zʂ�ڤ U k���������iه���䧆Ԛ�����2�V�۶yڤvז[₎ۤ����ɰ��.�O3�3d�~b�~}ۣ���3�R���c�)�Gqʎ=�cvŢR�t����IU�U�֪��ձ�լ��������ٚ@�^V�x�޴M�o������O�n�涣�V�s������}㜯㹠�`�|c�ܫ|ʡ���b�u���/�Ncʀ6�S{�a��a�{b�zS�pP�o�@�İf�E\UUUf�����%{@P�z� ���:�X9�\������V[�y~9U�UI�`Z�x�˭S�r���wݒ�׸q֓e�����q��߯wԙ.K)}Dܡ�߷l6������ UU=�d                                                                                                                                                                                                                                                         !�NETSCAPE2.0   !�	   ,    H H  � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ *��$�$X2�$�I�
�9���//b �G����)�ŉ�9!~%�ӧ	��Z��	�I� �T`� ��"�< �z�(O �� ,�	|� �h��O�dP�@�t�� 	
?Ud��	 d�f��sb	�z��'`�a( 8�!@ t8���Т!�p:��]�@n����� % �5��k��$6��O Vd�U �H��_�n} �AO����N��.4���䤀Ep߂��\a�� .p��'� r,�!~�QPr�uЀ`��ta� $���4*�8@�u��7�[I�����G�����Q@� 4�E4�b� $Q���8���C<0� A ��y ؁@�ցi�k�&�< �% ��QLjH%�
&顂 P ��J% ���p`��� �旁�N(�4d:灝
� ���0b�Ʌ�gNZ骤 P�F*!Ĭ��j��@zR��+�� "�xl���j ����\�j $d��ݶK+{G����9p����짠��TB�]��6��w|)�m�KT���W C���J��)��B X�q�/�E��'G㐆pi�B,��� 1ǠêD�3 8�i��A';8��d=�"T&=�F9;�4��E��-���Y/C�S�ˑ`G�*�v�� :d���B��mgmt%�r4 Q�-����dP���g]( $27 ����u��Z�0��T�EJl$����輬0C� V�G�팂 p�:�`xK ��F��Q;����C��g�S!#�F}~�q (ڃ�<���b���Z������g$�#HP���)��G�j�  �6�/�~ �� �/ ��."x�}��` ZP ��
�ɗGpB�0�!�^�4 R	I��G`��U�[��3�I��6�W��l��!��&D�\�0��bPCB� p�I.��I�S܌�
�,2��]� �Ɨ\��h��o�+7���������?zL�� l��� ӕ���?TdԀP�����(9���
n��&��IG�S�d�4%\k�d+7�K�a�<�5�!��d'=�L&:�,�V�������%|�ـ=\FN�4�<@����`�#h�s!
x�$a�\��Y�y�S"��@JЂ��MhA !�	   ,    H H �   ������x5F�enٌ�諒�������S�t���s�Q�r+�Li('�D{� � �ڑ5�W }:���۩���!�=�������jʈ��Ɏ�?�  � ���:Z�����z٢��gڅ��������)�G??�B ?U�{U�U �U�䥇Ȫ�����U��j̉�����|���������ۥZʅ��ƿ����<�e-�K��ϳֳR�s�֛ o��?�?*�Ke��$�HU�UO�q�ۮ��԰�ӯ�Ջ�@�\V�xp���HT�uc�}vؙw֕O�mrٍt݋تU��[�z�೮�ǃؖ U ���{�`�| UU��,�Ur��������A�Zi�~@�Z�ۜ�ӿ%~Cf�yBN�u�߿�ۮ!~9�ܫ���d�}���&~@B�_�� < o�3f3?�g���:�WJ�nP�k~���������ڶK�a	[;�^bȂ3�3�ˤw̡~<�થ��f�f5�P;�ZG�]��Ҫ��~͢�ظ>�[�̕�޷UUUS�q3wU^ʀ���}ޡ�껭�ݨxޢoՔ�ԟ                                                                                                                                                                                                                                    � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ &H�$ ��p#�$GGT�ҥE�JT( Ƒ+��t�i"	J(U*C�
1v6�hQ�3 �i��`���!���D�$���R�5��Wc�$��` ��TP@��G�*�D�0h�W� h��#�g�0m��CM�|�\8| ��r= F<��h�?Q�D �@a�6p[)& �u����g{H\�-� d�-�@���.���T��{
A����o��`�H �M	� H $��}��T�~t �@���)���m0�����PB$!�x!�5�p�c
�Xcv�0 ��n%%P�  �4N@Dr�M@� 8PD.A�G	���F�h5^�`
8��� A�a�W�qy�F^@��P� � ��G$�J�rʉ�@���zBi �tD�;`��g�qL@(�4��$�B� n4�������f��d*�h�%� �&���Ķj�t9��}N.�g�x �F�	�Q����iz���,�P C� X����~��pƙ�g����� ā��^jA ��.��$�ƕ�d/�k�(�B��	�m���������.\v�Fc �J�p�\|n�H�,Y��  ��p8��6|���,���Z��Ư�D��1� |�rC�,�0�6T ���� ,7���`�5�3���`����������qJ�W
�����r�j��@O��'G�)A7����:��A��c
 ���EZܦ|�-{� P1�U�Ź�?R@"T�: �_� ct����EC��A @�����;�������
  �<�H%Ƴ`E�rpF�t}��p(���+���~���>q(��P�
<��@�F`�
���N��B� �A�."���` .P�<iMMI��GP����nq�"�P  f�W�E����#	�$��J���@ҒHL >�b���ŉS��`D�� @�I.s�`!�h����?-2�^�"( K��2;L��HEdq1���
8�8a�&)
� B��O#� �(i͐p+
JbQ�>r��q�(���K^W
't�)~� X%)���U��� O�R��d\ 
�2�@�&M"��b(�� �B�AH��&���%|D)JO`S:�4B��|a\� J���3�I �9$!�E �'C$��\� �}�L�І:����D'J��  !�	   ,    H H �   ������x5F�enٌ�魒�Q�rr㕓��Q�r���z�i('�E,�M � ���� |:5�W!�=�٪ ���;��ևڔlˉ�����ΰ�ѝ���{ڡ?����U�U??�B���lوp،�뺺����*�JT�zU�� ? �U�����U�Ue�{��O�o{����� $�EjʈH�h/�OM�oo�������Yɂyڧ0�U������sʏ���[�w��m݋�۬��Єˣ�◇ܥhǊ UU���������>�]�֜c�}�ݩD�e,�M|�[��;�b�ۮ�׫��3f3\�{Z�~��ѵ��� �;�`3�3����Φ���x֓rӉ~ޜ&�F,�G�ޠ�㯧��yܤ?�? �%{C��ؙ!~@��&D���7�`9�X���?6�V*UUG�_ U �ϯ�՞�����śf˄���H�ma�|���ԪԨޯ⨲�Գ��vȚ���U�v�۷�زm��X�uZ߂���D�gZ������@B�_E�hr6[�y^!�̙��������U��  �$}?��9�VC�_��ӈ���̲                                                                                                                                                                                                                       � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ 2��!�I 6�1!�I�Hj1 ���K� �@����VMf�dy3b [` X�S�O9A	��@��c��� (0<U��`U��  N���k�+��b�2ХZ�9W$x����#�Z �
O� ��;�����*>l�s�Za,""�Z%�[��Ϝ4`���! $(��S"�� %z(``q�sgõ�C�ڙ�����\/O@ ۢl�P�����ZX��ߛ(T"O?���	�XP�B �D
 ��G�7�`�}í�
D�i!E� vl�����P��7p���@� �@N&�xN7܇� �0�q
n&Q0A'�ѧ!up��Y  A� �	!1� 4�8��`���8�
 $ ��P\xY߆7�@�Q:��Wz4w �d:`��\  't�gH �xu�(��9�*xFi�̈́��Z��Ш���h�t �P�F��jꭑ�0#�	�ǁ���9���2����&+�,�x`;�{  �F�2p����:鑿�Q �j�h�V�m��z���v���M�@ �拫t�g,�$�ECP@�V�p()�٩8 ȑ:0�� ���.��g�eA �GO��o;0Bnh�q�I|��xj ��(���ぶ �$�o)(���=�4���U�|���$�t]�t�� �SS�YW]!@ d�u��x�tB��(Gl�Qd}�~�A�#���I(`��h@!e�rv�� H@K/������FGiA���� :���i  TF9��z�h���+�����r���P�Q>���D  |Fd��!O��G�� D?=FL�
�4��7v � �)��Hϑ �![������� av)�\` ���vñ����d ��З��i/���S4�4��o
��g X�0�� "�A�TEO"�q֦>"�W]�R���t/ �&�^�����P��P��(= ~�@�.����E�X�̨όT$��8DEY�%G�E�HG�1}O���G��X�*@�)�Hȫ��@��w�@IN,�BZ2������gV��|��X����&�(�M�2��@��-���Y�*5y�O�^��D����.!��_�-�f� 	��
%����$"�̈́P�����T�BJ f7�b�<����	i���'D2�O}�� �@JЂ !�	   ,    H H �   ������x5nٍF�f�ꯒ�P�rO�p���z����s�j)+�K%�D!|:7�W� � �٪����;���"�=����??kˉU�UA�^@�^ �BU�����pǋ��}���� ��Q�r���ڶ�������{٠���h�{<�^  m֋��R�v1�O'�G����ۚ�ڭ?�)�Ig؄����ި UU��dց ?&�G���U�UI�h��E�f1�PM�n�����U��[�v���S�kI�f�ޜ���2�X���R�p�����8�Z���؞{ޘ���=�c\�{�ݩg�}�����w̏3f3tԚ��ժ��[ׁ^Ȇ U g�����kጰݴ?`�{���!u9��Ԫ� ݥE�s��� f33�3 �U��㫛潿���꺉̢���V�rZ�|H�o?�__ၿ�����xޢ)�K_�����f�a������B�`m�Ϛ9�]iɄ�ĉ��Α�������8�^.�O1�]���3�f����?�>�̼�D�ٓ���g���צ�  �ء�ޠn��V�y|ٛo��                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ N��"�I&� #�ɍ.�@a@p��/)�l�"@�T��rÄ�'�@�#A�>��3���HF`*��Z�B}��zp 8�.0@wA�^�؈e N�E)�j�t׽�&�O� ��(&��">�Yq�2=őh��+PŹ�f	��l� l�OC��/d���X�ؼ�)T	& P ����?0��������� :	�l ��^{q׶�&���	��H)�hq�������X_�"� �e# ���7� w�@�#�� ��t�g 3H�Cp�=�an�P~!��^��ݐ�gA�@T &@�Xcfe` �� @!��)(�^<`f�`��@0���D^*�CH9�@@��� I���	@��@ $�Ѵ� D*�rܐA�;����pe� <*���Fj��e�d{����<�§F4ف���:�#���sj
k ����檬�'��߈w�	k q,$�춣^ ��A)-���q,5�����F
�t�: V�{���曫#ȋ��r�����������
^�[�Y o�

@�){̪� ph ���A!�f<*;(� 
vB��t����څ�@Xpp��,�jb�E���=�5�S@���(`�0�4�]�,��g[Xw݅ �1X|�3�5-w|��yjtb��y�4�1`�,p���%p�᭷���gF~4%�����>8pppy	� `�FP�	��g����\�� �;�+KĎ)�������@K &������%�0
 .4@ , ��QG�����'���[&�o�( ��RF���� �IO��W�؍� �;��bA��pDF�_CG �K���6�+4�h���`�#Xi�S� L Ђ
�)h��R�D@�Ѐ��`������^����%; ��P( ��I�B�`�X$���A �ӿ� ����.�b�t��� Kl@j���P7�I^4�/ @jA�(�6��gx �xC�g�9�&�hH�q�JH�y���iq��$!'d�BĢ&F@�X���b�A4�BjTW�H@�Z`KH@K ���0%C M.�"E(2�` @�$p	�U> v�&B�`��R�D3!���!��5� Je��|9���s"��?JЂ��M(B !�	   ,    H H �   ������x5l׌��;�[��y�N�nF�g���O�t���,�K&�Dp�j*!�<�;��� };���� � c�x���??�<�a ��  ���mʐ|��ZՅ?����@�]��U��8�aU��i׆U�U�׭D�g����٤+�H>�b���*�G�� ? ���X�x|���:�^L�i8�]J�r�⪊㫉�9�e��G�d���|ءlȕS�oI�gPǂ�ط�ܚ�ܝ���CU�U{Ք{ۗkԋ����ۿ��3f3���������٣����E4�\e��(�I�����R�o@�_�ͣ-�J UU\��v���ݧ}�\�z/�Q����� �Ue�~f�{UU�A�ϟ+z@���U�U������D�]o�^�~9�V.~JM�l�=f�x��C�a���wݙ�����3�3f��B�[���gЀ��Ш�ª��I�`<�f�ʻ���.g��y�O�oE�c U ���]Հ]�zUUU� |� |>�  ^���ڶ�୅Ж�ݚ�ߞ娶��l̋��ٴ�ٯ�Դ�����6�X����B�ݪgƅ}Ιh����d��                                                                                                                                                                                                            � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �XqCȐL����ɏ(b. ���ˊ.@� �T����� >����	~R�3s`��Fz �$��@ @�'��UR��*0EѬ�:�x�B(kV*
�	K �*��*F��lO,$�
x`�Gf	(�����4%����D�y��8@`G�xw���E�]�pM��]
Bk�M���p�'h(�q�� |�ۃ�ԍ���@���5l���lO�f-�@�(�|�uf\���� p�Q+xЄ{V�x5�f0`�Qh��l� dX�"|��)��$��
/�4�*j@@@~�r�/�qjB��A��A0�
*8� -�t 18�"m�B�	��� �� �!&��@mA2���L4y睴9��|P��� TZ�qd�Dv<>������@! ���L{�ꪔnAd�*k�ZA����9�( ��Q ��갪Z`m?&�䞌�i��,���ű��`!m��� F �F�Vk��"r��9 �n4�#Z�k/��@��}�!(�,P��ʃ�N�ƿAqA%\Q0�4����@1@��pF�S[q#�+�rT mp@BpQ��(7� ����[������a�l���	l>�ez� �(H'M�Xg)��<<Mm�>7`���v��  b'��B`��g�.H��*R�m�x0���17��*khk\.�G�>S��t�.@����bO��P@�+$�C(�h{�G0C��@�+  �Q(�>{�m�a��4��;G��!��N�8A`BA4� �e��ѰA�#L�Y� �P����P�E8�^]������ �E"��)�Z�/Q8��$@K,o#'
��R?�ѦJ
l�!" �qnl  ��|J}�@�n��\�n4 ����ڥ�|���>����������5�o[��Z$��6I��EHP`��h7��� ��@]=���H�؀��*�"����ex@�D�8��$�pBNp�o�c��L�(|��8�$ �n<�L�HDqip�$ �'j�e7��ъ%�Mfx�!;�E7:��(�ŉ��o
nP�+���N�R�L�L� e ��E\)�b����b�|	 \���e0_Y�k"�ji�3�(S�a��4�&�Nn����17b� ��ِ�����DU�IЇ|�m�ZC#��N��ͨF7�юz4  !�	   ,    H H �   ������:�Y��x�x4O�ol؏��N�tF�g���q�+�K���!}<�;k,'�E������6�]�!�=[ԃ � ���;�b ��?�?? ?��ڬe�{���:�[���pʔU�����V�x 9�d+�M���gօ�㣉Ǳ���)�I��M�kU�U���{�a�x+�H���,�Kzע���=�cD�f��Z΂���{��vא��  T�qoņU�����U�U �Uj��w͔��ߤջ�ښ|��t׏�C�工黚����̓Ԫ���N�k��������6�V�ݪ9�\U�w~͢���=�c���P�s:�]W��R�n�H��e�����Q�{��ʲ̿d�z^ʄY��{�������������ޚҐ�ۜ2�Q�ߣ�۠�ߪ�Կ�ֻ�ٛ$�D��ګ�ӯ�ҳ�ծ��ߥ���>�[yݢ U '�b UUB�[>�i'�RD�\3f3y��!}>_�}H�_*uD�?g�@�^f̙�D_�qΑ�㙙̙�ȣ��������ব��C�ex5(xB��\Ѐ@�_�ʸ������K�x?y�O�o                                                                                                                                                                                                                  � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ 2P�BCȓ
~P���F�\b��R0��.+������0H�*�$Ņ9��r����z j�J-�&� ���:X�P �ϯT�0 ��V� ��
�@�x4@p�'�*B�"\�E*�9�*Ƌ�����+�
 F4�l��@�7u��L��S ����k	b �`o��y���Ё ��B ����e��8�n��0�3� �����o��	 ��Pׂ�:��ͩz

�Ö���L8P�wҔW$@A �G}���}(`��@��
f��� X��wDІ�����0fh $4xXw��� j!]�1@:�u /�D��� �r�h��4��/�� X�B4�r�Z  Ȗ[&P�/y@L0����-�u�Y$����h����0�G�fJ �H�h�X"�F��� T���!� 	4�@��`���:�Ä�p� ���R�`,��j� �z�� ���G����	˚e��ꬣ��$��G��b�j#46k��6�k��J* x��o��P䢹>�IHP��Z���0�����<���Z�*wqC+-p���,R����<�����F� 0��(�1��+�[2@@n�j� ��
(��r��r@���P��eB�K/X,�<xL�����4��z�����*_���'T��/8P��`�FxP
�[�u��_��#��-�%`.��y�G��J�����<.8���FE ����0Bǘ��N5'$������6��<��� �  ^7o�t�i� 3pT{�{�;��N��4��c����'-��^A=́:/�@*j ��o`���$�7D��#K h��@�*��d �n$.Q�L^��>�
!!a�0�\a	�� B���� �|�:|�N����G����	8 � �ub���`��=ü��q  �&�9����%W1�P(@�b ���h�X h��� �kS�X�& �&�+���=]��!�E2�;� ��!a9�b��V�1l`< ��Hb��C�XRLR�ҕ�t�0'�*n���a@��X��r���ƙ�E5���˰=���f��\����i� ���t@%�s� H؃��FNV��8�Fσh F�&;��V�nM��		�d!�hD%���CJ%Ғ���(M�JW�R� !�	   ,    H H �   ������6�U��n䚊�i؎L�q���x�x5���&�D5�W7�\,�M"�=S�wH�k���;�c����U�U���\׈!}< � ?�iɎ??l+�:   Sȃ=�b�װ;�e��ѵ��U��0�L ?�ɫU������� ������������|��A�b����AP�qH�oO�oR�sN�m6�S0�O`�|r؏j؉��{ۢ�ܚ���~�C�[ �U��ѐبY�w)~E���٦tב��c�t?�?8�[���\�}���l�����%Ch��M�efÃ������P�oF�c�  ��x�s֋zەA�_!z=u�f�� U xݠ UU7|Mlȅ N���E�s@�\��D�V(Ct�UUU\�s3�U~={ȦP�uS�s�ؚ�Ֆ�ޟ�ٕ�ݘ�ܛ\�}?�_�ⳮờި������L�r��� �oʐH�f]ԇ���m�^ӂc�}`ʃ��6�d-�H]���ɔ��5�V  �������&�D:�]�ɴ���A�e�Ԫ������K�j�ַ�G��8�as�x��P��������wݙ6�Z���~�                                                                                                                                                                                                                  � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ Z������!I\���9 XD�H��GtX��� 0!@Pa( "R��	ԧ� Ip@���
E옔�ҒNb ��Ճ�� �hV���(86�A<*\={���غ-��;vZ  E���J��`�����81� .�E ဂʓQO>0���[ ������Ӹ+P�vr�V]�@eؗ�$(0��6n�@0a���?10��!��7��]Y�P����9��3��/���z�0��Ag�@�r �_��g�Zܗ^�� $�@��"x sLE�r�� "X'��s��a��W�Y�9`��@	��!H4  ��/&���a7  %�@LX��!�@lY$�\��� @�TR* �e tj���E0��0�i6Ѐ�� ��@�u��h|\nh�,�� Dp |�e��h��9����ـ��6����� �:j��	!`]��e~Z
4��1�� �6K+�)���ب�h0�� l�Ap����\�카�z�Ԗv+�z�ji\ �FG/���Bk `�Z��λ@t� Ӹ �����2zg F ��D  z$ %��l���&�l��F�2`��07K�`\l�-��@).�@A�0��Ȫ㱇�AI	x��	>�/7\�C�Ol̝F�F1g�5���,5�����F�M������mv�T��B"�s�/Ԑɢ��.u&������P�)ܠFHsT n ���*����Q3�E���	������9�����A	��E�)��A�͕�����G������ 뮫� 6pde
4/��k ��g0 ��Q� �b;��`2]d�?��SF�Y���'���R=�_h��ad.Q0�mH@?�`U�������LA5ᣠ�P�l x������L(D�.�A�[� ����4B5~��������pbP�4"�Z�"5B��D��X��XL����e9lN�J�F`|��@��2�f?@ t��5Mt&3�� ���� G9f9�3���E\��m{�G���#8`��d!� F~q:��  $� �ˤ*PHO�IPe�b����X�.5ɸ@��l )���0�X�Uv�J8SP'�d�<�8�`�T�3�i, �.����1���l�3)(6�`�0�x�	�<Ek�)[�u�Sk�4�^P���	��%���i!XAAJ�@V$"�@̇*$�fE�
��ӣ!��١"A�^JӚ���8ͩNw���  !�	   ,    H H �   ������3�S��hړn�v祈밚��3�V%�CM�r+�K���w5Zֆ������9�c � �D�j���;�bW�z!|;U�Ufǌ"�> �U?�6�\VɃ??1�N������ �;vۣU��*�H?�?r�����U��4�XL�o�ū���q׏��� �� UUn+��A  �ؖ6�b���������׺��x̌���4�NQ�tI�m��y�Ӽtّ<�XX�y��$|C���R�o U ���<�\M�nT�uJ�p�ݨT�q���N�ry�Q�oF�f�׫ ?r��|�wْwי������7�U����CvєA�a|�qՋc�y���}ަ~ۥxߢD�]���9�\=�XD]U�j�����ߌ㟉���㝀������籂�B�`UUU�㶣䰠岱���ñc�xY�4�TA�]@�]uΏa΂hˋ^Յ~Ȥ���I�i������d�t�V�q_̉W�xK�k����ל�ݔ�٦\��#D���~��d�w,}ED�]�Һ<�U?�e��ڳ��`�y������.�N������                                                                                                                                                                                                                                       � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ b����!+d��Oj���ZڀI� GB��`��H�QR)φ/�0P@��	TUmфdU��'�" K��T!�epk�-��h)�SlA ���ʠ@��B`{U�#F�t���@
�=�ׯ���z�
��� 4R_V}���U'� PW,�D� ֝���"����m�ύ�~ �ʀ�ݩ30�A���� ���7���̣� �缝���:zu��|~�������wjh  x���\�߂���Z�P�B�&
 #��! @�����Ti=`TAO9 ����c���s�B"�Hؠ�2�X��X��Y0�=� �(��C�E.x�(���e��1�0[�9P�D&�f[n�U0I@��@�@%H@�H���������:<���`�T �@@ �����n���,�(:�� @H A �j�*]i~��x:���@G� �"��ĺ*����i�j��4������GdK��J ,kZ�����n��� �\F���v�m� �)<�+�g ���k0���k�� 
�>��)e���+�+ ������Rd���&,��0�"G58��H���\p��gؑJ�0���8뼳�\��+�00G��q)�H�A(-D��ҭ
)&� �)�a[�b0���f�C-(�5�:�0����,3S�W�+d�l�m��=_`B2�B�FN  G�c�Z�-���&�=l3�PI����䉾��}��2 (\�D ��|GD�ؾ0���~8���@�	��MG� 0)G�bҼ��^�L�= �Б�q�_�� �n�AX�S�S��n�� �`=Go��T  6$� ����e�=@D`�:��@$!:ӓ ����x 28���"0�9�����x��ཎd���;.���@�h<�@PD�7��JH�;�#')�'h��D�|J@�X��4H ��r��8��\:��x���HN�����@i!�񫋽��� 7� 4!�	
 �Jҍ�!$"{#2. `z �@IK��ܤ�EF?�$�2�p�Z�1�� nX�4�&�# hЅJ6���l�2�D�: `vq
�P�5 3��4��"�D���i�e23j�
��^�N�!^�f9�����  A;�L�LP��\��xO�T@�q�6��q��XbAB�
�`�� v0шT��Bm:*
``'$M�JW�Җ���0EH@  !�	   ,    H H �   ���/�N+�Q���fڕ�����WՇv�m�K�s��Î�.�J���-�XI�nU�U;�f � S̓�����ȯ���?��E�H���t7���xۡ ��T�{dɋn��  U�� ?O�r���U��� �U ���??��9�R?�?5�U���J�qkʇ=�f����<���v֐8�WI�lI�nR�nX�xUUUT�v;�cy��㓓�5�];�T�רK�f}@ {<R�rS�qG�f��ݧ崜޴�ܪR��p֓t֕vޙ.�Lc�iE�[C�YL�b��̀띕�Y�fU�l3f�����������D�ZxКfؙe�����������5�]U�U9�aB�^��ńա)�M���̙�����KxZ��>�^ƛ[҂���������������f�w{��������ȟ������o̕\ƃ�ųX�ulΆ�����n��G�c�B)g7@�[ �=�`���A�^@�]z����p�{�r��A���<�O U &}Awޠ'�K7�Pxڕ                                                                                                                                                                                                                                                               � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ >�0c�
!AR8X�ʔ x��I+*
�� A̉,x��hQ$?u�I��˟% ��ÀV�@�c�/:y>�J�甫h@@Pa��l����c�J}!�l^�/�8]?�%;p�!��,��eʄߢEZ@^�- 8�1a�ɘ)������h��Iv�#(��#��f��o (��x�s�" �:}-e�h!TBN�q�������>A��h����(���9���yS6\B�0a  �)��|��'�m5� j��
�)�  �a�	� ���xU	�
 (��$
��&8Z,�� �5�
0� �$p��0y`uN0�t:L` ����
40��a~U`��B� H��$X��F`�N �� �)�qam6���X��恺e���w:��	g�F�)h��fy���f	(�8p	 �~$�`@ �Z�@�F����y �4� ����+���� �6�ik�j�e�
@ �V;�/PQ ��&�0�8�@{z��ֶ[��/���
:���� �D�. ��+���j �j���jA��*��Ī,�l�Z �
������'�[��'k��IqG� ��DAp���2��� s$ #TA%d����ꬳ �@ �
�`� ¯�`t
%\���N�8 F��d���0� v0�4Fx�pAzZ�.{�����m�n�M�J3�*�g�m	)v��#�j��V@p�}����}����?�ܠ#]l&@��%�]��PP�G<�����x��0�؈��9 tT�����8�� 0|G"`PC(�sߪ���D�AP�i��E���A��(�|�e����{�>�;��W9 NQ��4��܌u�\`�����������%�h�#��8���Oq�� ��`d�#9�B\���cw��@�CD�9�R��%�u�cZIKwF0Y��@�6�f7Bl��>�(�t�cv"p�4�� $Xb~ �� )��W�<
��i��d�� !@�4ȁ�B�A)|���#���	,`�����M�i
XA#EI�Q�eGk$���ʐ�DA�DzjILQ�I kc�p�',�/Ŭ%���6�< iC3�Ѓ�Dӑ�	J� �@3(A0	 d�ޤ%����r��@h�I�4 
��#ip�#�!�Ar����*=�C�sP�`@�� @���FĆ=$m<Z�����(M�JW�Җ�4# !�	   ,    H H �   ���-�L���J�tt�,�Reڗ���WՊ���D������m�E�m:�dT˄��.�JJ�j � C�[?�U�UL�e�2�[?? ��?�?6�X����=���T�yvܢ����6=�h�����E�ky�L�cU�� �Uh̍�Hnݝ�ıV�j���U�vH�h kƍ���H�mg���������㼇��k��v֑�׮e�x0�T  ��������Q�u����A]�oN�fO�d���������M�l����7�]���'�H8�Yr֏)}E|ޡ? ?���]�}���ްY�qI�qI�cG�gg�t������iɃ��������B�V��������������d�s U ���C�Y|�^�q��O�cZ����Ӿ��c�&�M��z��`����UUU�Ԫ?�Y;�_O�b;�bU��6�`�ԿY�xU�w��>�Z���W�|��� � ]�w4�cX�&}B �?oO'b:i��U�hL�_>�`���b�z����ߟ�՗�җU�U{�����7�a���@�`����٪w�                                                                                                                                                                                                                                          � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ V����B~Li�TfL�`Ȏ��$h�̉.��a`A@\Y2�G�2x�ٰ�D,X BүWV���S���|R	 �[� � ��HA�X�)�k	f ��@q!X̸.^��V��"G`� ����C����@#L 6]�  �׊DM���q`�*MW�8�s�ҾwAN X�� �ԃó' ���	��C��W�& �f�����('0���,�~D���8\4g� �&�T<���E螀Ķ]QH!��J= 0	� �F(����	G��7�L���I8�8�%�@Q�- �pxU .�S���:��_Qr-���4a  d�! �P�P���/"c�0�O `�J�m�
�I��P: R����H"�J>�"&z6�'��b�)N  "�����Q���g�x>)�9�g) ��QL5 �0� 0 *�
�����}�g�%@  ԁ�� ��������P!
����6:�L0�h @ݫ ��칲0��»(8�(��iA�!�,��Я�D�H��j[��������;����Pk K@	Lp��u7���/��� ��:�G���0�4�< ��2�~1E��k��#+1�qz� �� OS �#rMt�*a�'��ӱ�0q0<�3 ���J�@�" (�)2XLq �l� �N��F
kӬB3t�ZQ�w7.�$l'� �=�AϜ�)L�	!mpHݎ7^�b�GP.�噫�� U|R�V�`w�+ �hՖ@�}<-D!>@ �����7��+P�0�P���m�%L�E)ġF�o� �S��ļ3P@ ��] ��������R��}t������ x���J� B[`��	�!s�@�4�
 �!R�)��6?D�(�(����Q@�XX: Z@ EЁ�5�)�i�<\�)`� ^{U$ �#�
���Pd
@�K!����Ŝ� yZ ��6Q.@� �
2�)�"'��+Nqd��/��\@�#���
1�M%H�}$"1QN �!T� $� {[�(���Ml���h�qғ��,I��j��?�jb&�4�l����0iY!Ҹ_rcJ	|e��e�2���T -�MQ� 
�YKPAk�`�|f7-����@z�@x&��P1w��BA
A��"��4 (��σ\ 8B9/q�38� Z ���@��e8JxT0$��R�Җ���0��Lgꐀ  !�	   ,    H H �   ���*�J���VՑs�-�e:�qMȆ�8/�VH�w�����{1fښ���C�q���3�\U�Uoۢ � �FR�z���m�??����,�L�C ?��?�M�oK�ngː ����N�k/�Q�=9�Y��������ګ?�?n��C�f��±��U��O���¸,�P�Ʊ5�V7�\?i��E�c   I�h{3"�Gsؙ�� �U>��=�h/�TP�p[�m-��������cƄjŁJ�s0�MvۡC�\9�M+|GsלO�k������&y? � �;�I���)�W�9���f�r\�y���H[���/M}<������O�r3�hrӎrЈ�����Ĕ�ę��iی<�c�̻���^΀b�yNÂ���V�w UU�t�����F�^E�^q��|��D�jH�jZ�y��?�g���D�\��P�x\�q��ۮ��U���ߟ��_�zf�fP�g��������W�t�ܽ�ۢvě�ٲ�����Bf���B��ķ��u��8�c ??�                                                                                                                                                                                                                                                      � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ 	Z�"!AZ8h#�)3�d0�JF�A�ʘa dE��T��RA^m����f=� 7s�<9��L\�*X+ �*X̐�� ��) �rᭃ(��-W`I��[0 &}�Lx����r�b�N�!  	#���˔S���5��"�����c�Ug5`z���zP(JK
,��;7f���=9p�D ����	0�oN�@j�)_Ε VS} �s �}���on��y�	�� ڕŀ"J`߂,�[�5��i�qU � ����
2����&�V �� ��! �� �4""��`��ᶀ �	1Uws`��4&�����x%$�eH*�$}�^� ��^1���h��]z��Q,`��,�R1f����j'�#�h���Q��h���z�[ry�(P w�	@0@� i�6��m�y���q@�E��*j5T���*�������������b���.PlǦѢ�n���4�A p��F��* xP�ނ+�tP�>�m ����,�&���gz�@��
,� E ���� ���˰��B,��u pCLݽQt�P�-x/�O\qLz��� ����-o܁����( |�l(4��P7� d�2�|�m�w��n&l �"�@`p�T��z��l�v �DL|�PAP����Q���m��C;K��1�  #Z��7�Ba��`@f)�L��!9	�K^�& `BN�u88����`ߥ�^��4���'e���/���  ߲ �Ҧ���M@	0~q� �n��7�@	{�[�(��ܛ� &:���	h��Ħ_z��$�<$���}���
($���0�9�P{@"��]b V��f�6=�x�b�H�� �؀&t�� Bvz �>A�yP8�L 3@�Z�V%�y0 �Q�l�-�a�,�[H�BوFM���ޅ�` �S#�̀�@ы�(�6�2k)A��.@4"3`tc�0 (k*� H0�Q�aT@!��4�?`x�BD�Fhd�)P��0�$0%+�GHBy�4�	(0&���T@��\� �I*b���a���� !~ܥC@�|� ����ِ^Ơ�B�5-n���8�I�r��  !�	   ,    H H �   ���*�K���VՑ*�Y,�fx0���Mǈs�:�o���iܡG�oI�u�:�������gؕ�D � �OU�U@������*�L??���?���� ����>���� �U.�TF�n�Ǯq��7�Wr� U i͓P�xj)�ڭG�j ? t��1{J�۵"y<z6T�yO�nD�xY�r:�`��ז��  +�O5�]�����؋���ݶR�nB�{"w>I�bL�hB�ajҍF�f6�NH�aU�����䷥糤屒�$�I?�?.�V.�N������������������繹��E�g���s����R�{�감榭�Ԫ��>�n^�v���"�JN�u>�]9�V���E�_�� C�^���Z��p��~��d��R�w��ߢ��E�j]ԙ"�H���9�bU����ʹ������ ??6�i�7�g�ߴ.�H�ڰyǐv͏,�Y���căJ�_���[Ãz;����ڲ(sF�ߘU�w[�{��녹�I�_�E{=���Q�iUUU�לI�iP�ci�y���O��xڐ~=���sՔ`�~�䞮�6�a                                                                                                                                                                                                                              � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ Z���C!A20آ)5�d�	!+	��@#&� �<�@!Ct)�RJ�C0�r��U��hI��N�Pb ��ժT�@�� �:@�6�@) *��Z�@�^`۶�I;�b�LWa@H+�oe��&�EK O�^b02�
�1c�׀����'�) -������^�ul�9:؎��B� K�0F�08{@	 �17 ��5�޽���. F���{�R|
2�?�����gAs Q�$p	0ȟiE�]U9 �x7x��	t�@$d �~P�0`�ZX �ȅ 8ࡇ"�7�y�]�[� 0�OvX`E ��7�b=ZE�k��	�QB 4��J6��f��	 `h*�J	�<�@t��e�dVe�P�P
T C	�����i'�
r�a�\	�P��^.z�p ЁOx �� ��� J�$rX�	�0���@E��� �*x¯�9`顙�Y�#�������,4��'�����ҙ� �H��:�+�@	8p��pJXF���K*���(��D���+.#P���z0A� ��a����l���a��	�
*��� �{����x�@	��=���r���	 #@F	(0�����<r�;ܳ@��@"5P@A H0�(� 8�`C���p��Њc-3pH,4 �x��޻��m�N�*5f��J^����w�7>��{��,)�L�P�Ċ
:��+0�y4�݀.� ��=�0TA��B��6�� �_݀0�ј�����ͼ�{ �HXW����g��1T��\o�|��g6"tR�1pm���k/A<�R�7��@�Eǯ=� �KH��?��w�[^����\0����@�����$@��}�w_k���G�6 �0��^�k��C.X�DH���i(8�Op�	<��I�����P�3ᴈH��0&AS� R3�s�W'8 LN�Zh�2�� CL��v�Ø��h ��!k�(LP ,t?Ģ>�� ���'0`91�I$ Q�A:R�h#T,�O��	+��#�X�U  Pva �� '�	���#��4F$�@
rL�`�l��O�� �>EH	rȤ&#$7|�
a >0K�	(h�
p6����bYt�IF	����"�{�<�I�z�����@ !�	   ,    H H �   q�,�KJƈ.�g���x5;�s/�UoڑY֖���y�K�t���������F�p�E����M ���; �U � U�U?����)�G��iۣ ?���E�� *wFl.��2�Zq���� UUD�y'�J�ŷ9�XN�y  1�V���F�gM�g??S�uG�o�K�g���{;bʅJ�f���bËU���ئ�FF~]�ݛa�y�빟����ծ��(m>�㥇ݢ�ޛ��ו�ŇҲ U ?��kؐ<���?DuV'�Mnؕt����;�aK�zH�g �<��I�i}>D�fb�v@�{f�fy𵇧����k�����'yBU��������,L�豃ɖ �"�?�� �@#�J������������~<�涭���^�vD�<J�q���� �%�R}<�ܛ������)�W��كޝ�ڣ�ݠ}@���.�f�����G�^pČK�|�ݧL�h?�sK�i_�����A#u>�=?�?@�]A�^q�q�j�|؞���aӄa�{`�}                                                                                                                                                                                                                                                      � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�$h�2��h�`#T�����,-dx"�2�L�6<s��Q�@�8AP
̟7 �$��Q����QӧPN  $�U�T� A똜bv�w"�8+��_�Զ5��-�� b�p ����K� ��l%�# ]�F �YBZ� ������ �����0">������)x��̕o �J�@� ޽� ���Y7�WN�`�y�~��]-e�F/� b� *|oN@����GG�Jv�c	A=|�$h�}��%�i~U�� `0R 4����	N��x�`"j�g�H6��0� �4� "og�w@�T8SL����=D� �H*��Q�QG��"�5ǀCـX&I�K�( P�)�h��� ���a��T$/r����f�G�� q�4�&T&p�p��� d����P��H<@f@�h����!PAZ�'� �31��B�:�i�@ *Qi*��yd H� B�詭��
*�B�瑍*�!ZLb+�Ά*!@��XRr
	?��-������r E "` �+��û�F����|� bQ��.԰E�B�l�g� J �C� ��#<XB	5�@�źj\pO,LۻF4�@ ���ɗ��G��</I ����	(���hf�D����A̱� �a� p���OCځSW}u�A� �!���Js�td�L*��f�Vs�k�p���"5��t�P�y�e� ��5X� \��9 [T� c3�sD� y+� k ��L3<��f2-�팣�����"w3p7��?͂�3e��)�r�y���.� ��R������
p��� �y��!�=�ǿ2����|��O� �[?�Xp���|߁�����{E(T��I}�~�C�v  	*���i��N7��i	��7��āi@�p�<.?����tԀLP$LI�Ӂ��q�����0o,��|T��&f�~�  0B��DX��.��l�5� �@@z��6�048����6���xD��@F���T��<��> �#A� �>�#ۨ�J��p~��fC! !�t�ʠHF$�@{bVl��T���S*�A�A��
A���  mɐh`A�q��h���b�4�I�jZ��̦6 !�	   ,    H H �   i֋.�NHƈbݡ;�w0�V���0�i���Zטe⥬��I�pR�v�������C�;s�z6 ��%�GC��U�� � �L U�U�{� ??�fʉ����� �U��4�Xyۖ?��*xGU�����L�h#�>L�kN�h���K�s??�����ә��u���AP�v$w>c�~(�Ij1L�i)�L)�H UU��Їװ�ĵ��������;�kW�vH�jnӐvה*|DX�sC�\3f3$�E  �٘�ݤ����B���Z�z7�Y5�]��V�{���L�p����㫓�����ܢ�ݛ�۞3L3]ޠ�@L�fUUU?�?f̙���?h̒pȈ}��������fǍ�?u�����`��^�~`�rc*\�~!~Ac�|+nC&�Gd�~���f�� U  �~����&�MR���.�aK�l}@@�Y-�[L��E�\&�U��J��dАuܘG�e�����������~��J�o��A�Y������������@�[Q�q�ζ����ζB�^�➁棤ߴ:�p&l;�ۦ�ߡ���쭸�۷�۵�ٴ�ӱ�ڮ��6�g���                                                                                                                                                                                                               � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�IR` H|�P�� -/V QD	+?�$1�ë+ ��@A�Qh�x ��g�
 �4(*�"Dh���N>�� �R�F�F@�ր��8~ �3�PX��@k�*ۿm���*�n�P� �A� KA��& �d { (@���ȓ+K�  ̘#�p`�A�ѥK#�,a�_��F�p�C�Uv��}!wn��F�: ZƦ��A�Z4�@0�������, �R  x���? �s��U�{$5����]�5��D]u��6�R� ��6pA���U М$j��@B��"���$F� {� ,��&#�Xe� ��RI%<p������T��7@? 0�v ��c;�H �h*`�~�xSPS�Xf	P��@��%���S	 leC$��@`�! @P ����� ���&��4Z�!4�� � 1u�P��)�I����k��20�V�@+P@�#�註��(�0ęj"� �=@�	�(�h������6��I� ���2�,�����(�<�����n7�0��p 4��@�x����7���2p -��&ʂ�C�HZ��0� ���K(�z,�0��� �@�Ѓ
�����P Gx�I�D�P��g���X@A�PL��]���t������F� ����#R`�1�pG,���	8����.@� y���.b�
0p�	 ���--��k���n[�/pƖđ�-Up�)a�%�Ǿv΂���� �ALP����!H��iR�6������%-���.�s �W?�2�>( �C�`�n���3RA1�.�Ooi���/@��:2}}��g=��+��%�@�> �4��4��D@��i�R��:h�O��]΢V��� �$I�&%�H���m.���in?z�@
b��2h�6UCa
��C�v
 ��@8��	�I&d�ק&��DT*��@D�,EL&���x�.<� цB�dS|��\��6v�`,�W�G�
HA^���G/��^(��~A.|����cL�:%,y�%r�II*�^l���N�o�$i�!�
/� �@�.�A�p�[��� ��)�,� _l��x˂< k(�'���R� �,�BR���$�Ҍ�*��lz���8�I�rf3  !�	   ,    H H �   :�[8�X���R�iL�q���K�i�Ȫ������+�Jrǎ����˶�r��������=�a<�b�ӷ�ث��ɺ��?��:c�|z5��� � '�C����t���Ė ��qؒ�ƜXԃ���U�jS�w  �����ܔ��R�d�����nᒛԫ�ܞ�ɾ������ �= �Uh�y�ǽ����Ǳ���������i㑫�Ŋ��V�|������U�����}�q��9�]b�x\؅n׏h׎cևxҖ�̙�ͫ8wN��͇ˠs�� y���������K{Xd*?�U�U���@�_������ȧ_֊�����ɺ��F�][�w��������������ǥ�����f�f�엙��%i;���^΄G�^ �OW�}���mmm�����vȠ����U�������Ӣ�ע?�?����娢���ᥗ簖ѪP U��r䜱��������¯ξ������  ��ݮƱ�4�U ~:�����������`�{f̙dɄ�����Ӫ��p��yܨ���U~Ŕcڈ���ں�ů�ڵǔ                                                                                                                                                                                                                              � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�I�d�&A � BJ� ���K�+\�BD���!LyD��X*	� Tb, ]jp(0��!Q� Ĉٔ�JE�d� p������� h8BP��� �p�DO�n�EtajR��E���S  �<�)�,8@V��D�p�� p)�0��4�.  �b�'�N����R^�`�؟`XA( L?H���pر������K������(j�LA{렇,������K��B����q��f H@�{  �u�y6Fm�u��	 @A@GY	Y  ���_��q�2����� 3�a�T@yX`�ڐ�j ����� ��@@&��D�q��������d	X� 'C����� 4ॗ
d��s �t HR�p\��N����r��j3*��z0�$�o>��[tgW3ֱh�v*�8T]`H @��t�
8�B���� %���K$�j��p)P) �B��&�EU����B��M+k�wt��2���Ͼԃ�ľ����p�0��@�IY�����h��	� �
��ӂ ��$��v�QP
���
;\�`n��  I�������
�0�dn)�*t���-�#�/P�[Lq��ǌ�`z �%7wX $���pL ����QtS��*�.���] �7t�e3v�����X �-����jDJ/��$��o+��Z �}b�Z3Q�^	x�AS7�g,Y7��wX�8P�9q"��.���`�����K� �XvB��}�ڧ�j% ���m�A0y��eІ@���6�N��T<�� �dC/}�Wo�� `�����O,��'��!���3�	(�6�)�� ��`��
p�H32 (@��%�
WFA0�,Z0@"ؔ� 2 A��4��H� �V/�@
�B��0�g���~����!"�����&:�P�� !�	   ,    H H �   %�F���������������,�S����:%�B���x4���K�l�׹���mȉ����=�ǩ!�>���?��ˮ�B+�X��ԋե�����R�wU�Uj1�ʙ��չ��K�xx����� �����?�?X���E�r � <�a���:�d8�a������N�i ���������<�f���!z;���������������??�ܲ �U;�n �2yLo��U��+�Om�������U��������Z"vՑ������9�c��а�тٛ��ۻ����������  d�{w���؜vǠ�AZ�{�Ẹͼ���UUU��:�b\�z���_���̻�⸔�U����M�{ O*�R�̝5�_�����M�t�������S�l������-�V@�l�ݩ�� ]ȁ������U���ݗֱ��ڇ٥e�x�������ř�̶վ                                                                                                                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�I��ɓ@	RK�) �� �K�� 0�����'(�% . �(��8T8�T�R�P �Aj�T�^eX@-0�kX�c�0ۡ�
	غ�#6nAC����6@_ݚ��W��5b^�8A�.j�h� fP]A�� ���X��!�5�6��G����3��ܦ|���&��
��g��#.�m:��<s �P9������;:@���1V��F�pж|�<H`�{��'��Ív@4E |�P��@�st�Wy�u0�p� �A���� `� ,���N4��r ,�x�YG�J��� X��~3.��V��:N`� 4�� p�E��� 5 �0 i��U@�@1��
XP 8��gRif�8!�Y޴	Q��b�e���zt� }���x��(�U��������#��V�܁�
���7�@�z�i S������UR �C��R�c���+y��n�	�����bI�� ylp��	��N�! ,�Z��3,fD�"
@.�P`��ԭu��B+�@U�[@�ֆ�Z���
ʭ��r{��o���JBD"+�� 1����4��Ȭ-�G����˃@H�@����8��S%� D4�~)���0@{
�9_lH��L�- $9���ٗ@�l����N;'�VS6�p�@�qE��|MY0��bp @Vu�k����wi�<P@ ��XoRx-_c3��6P��^th��zyw�s>�� ���i�Tw���i����$;���@e>gi`�:�X����H��-P���3_Ж��.�*�g�A��� < y�|�hx�>B�������Ï������ �  !�	   ,    H H �   oՌ���v1l*t��Z�z���v����O�o�<]ҁmʌ����wה*�K5�W��� � ���   ��{��&�F���a�} ?U���ڭ����x9wՔxӕ���U����z�wՕU�U�՛ -�K�䧄ٛyՖ��ɡWc�~�֣�٪?����ם�A����ȑʕ���:zQ�ǘ�=��2�V~��$�K!wB? �U������B�a�՝�٥y<??{<���r�����`��f̙?�e U ^��X�t�ȶ]����&g<s;W�o�޸M�l���L�f�ٟ ����UUUf���������&�L�� ������;�^b�u���ߧ �J����������¯������������E�Bj�j���������H�UH�[xۛ�������ʢ��י̭���3f3��ԂΘ���A�͗~ѡ���~ҠZ��yݣ wA�߰������@�fƸ���U����k΋_ρ����y�N{� �DR�{+rH��d��                                                                                                                                                                                                                                                         � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�I��ɓ(Sj���	*/�pP�JL�Tx����^��� �21�����	E� `A� *�Z������C���ň �੄Ɩ퀖*�.Lumj� �O��+� �7  #[
3`�T.����p�qL H�eP�p���NЁw���^L����G��r�<����C��D�I����<��`�m+o��U6���N> 䵗�6`(I�)/O�����E���>$���'`W��\^P�� A @
FX`v�A�@'|��qE(�j7�b ��G�С��-��rxiP� ��QUpȢ�؍&� 3��Aw �CG�eÊ;��ݏ̀EX` �0��;-�$}�G@�Ye < ٖ&��%}�7*T�i�!m��|o���}�)(zh�WGG"�gylR��U���
ZnD�$L-��W��f!
 GxDS�5��|@� ���)�PQ
 Yu� �Lҷj �*���j�h ����*:��k	�k�� kf�� $����;9�$�R+@׶k�ږy�h:8ƈGFI ���l-�f��m�-�Xw�  B��.�WL�1X�p�t ��G@p�'	Pl����m���N1�&%�l�B40��:ў_[pB&����ݵ� ��`� �F���M�4�~��I�5�K�����A2�G'�Qs�h�ˢ��=H{��@ 5_�@}����F'��Ȣ� ��d�Z�
���q���K�  j�� 2p>؟K���"��C����  A*I��D�oj�A����'L��z H ��'= %���"��t@�/(�+ @�J!  I�qE��b�D,^@54!Zu@!xO��#���J�Hu�
:$?�����B 3�� |�A�r��&La p��,X�.b�1��H��
�d � LX�����8̡w����" !�	   ,    H H �   [�{cՄ���Q�o���.�L]Ԃ(�GW�|������k���8�Y � jԉtՏ}U�U���v3���]΀���???�e˄i��g)  �ȬU��qǌ!�><�a�Ⲗ��s֑C�f���wʏ �����ʜ jӉ0�Kr֎�ׯ`�yɒ4�O���UUUj͊4�Q�9U����9�Uzה��Ň�;�b?w��]��9R��ԗק�ߡ2�O���nˈW�sg�����;�W��ɴ�̛Ԫ���F�e=�`7�X���������!AP�m}ܣQ�lU��z��Ԫ�z��E�XD�_�Ǧ��̋ȣ�����Ϗ¿hˇ߿�{��!?-oG���������������_�|��� UUc�� ����Ī��Uv�����U�qP�p���<�_������R�u�岟��_��W�i                                                                                                                                                                                                                                                                                                                                                               � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�I��ɓ(S�t�c��4�`�̇2C�rB��.n&�Y�	8b@� A�
�I����I$���,T�`S儙m A�A����: 4�t`U�m��Kx�a$@� h�f7na��zEl+ ʮC�V̅S��v�g�zI6����ʪ�j6`��g�c�l @�`��QgF��9מ!;����˙7߮[ ��`��l��v��&0݀��"� �@9�}�o�G���8Ƞu�w߀3�^ �� 2 \<�x[<�XG/�!�[釀 (� 9��n�� z�A� �C� �p���	��������� �)�{�a�g(�WGĩQ���%`�����9�oQ����@�v ��G��p��\6C q�p @bGB'�i�0H���gj�A��8L���=��pAdp�{�ė�[�hW$�pi��� ����lԐ�G���ia�j�(�*���C� zD��6g\$`
B��j��*qf� �G
@p�i�Z�� �����zJć����Pp�����;���#�Cw|��
�T��p��^@�o�
��csT�m� �q� � �����+"��,�zp�n*<�+��1ˬm�''`t $�Y�+@!A�\�iF'p��`�u�]�< ���E���V�X�}�[[G��E4ۥN\��S�6�l�������@ T�% qD�@�V����}�m�W< B��` �6��x )?`�!� �����i��D�!�������^; /t���+r�H8@�����ϲ���S@ �p H ��3��	��A`�ǽ��G A4@Rcf0�i��C=�R��?>� /��	TG�4@A*���6�� >8AV`@\&xI"@�����Ʌ�b�f��	Av0B&drk@,�X��8̡w�����@H@  !�	   ,    H H �   u֐���(�ER�t������"z<�ؔ��I�h/�L�J�jU�x6�U����w8 � �٧��ϖ孂֚���&~At��d͂�դ|�U�U;�b?����U���ͷ���A�]<�a�Ԝoۙ���-�O �U5�Y}ǎ�̥���uҐU��"�>W�x\Ԁ���ೈס�׫�͙ ��??L�g�ص���+|FU�U;�h������������  �Ԝ�ԧP�t�ǬzҎ�ͥ�ͷ a�}�Ϝ�ʥ��ȖÚ���H�x`�~���������D�^^��P�{$v?��������� �ԪԺ��A�j�Ζ�ک  ��߬vЏ�ܾ ?xӍfЇ U =�`VҎS�t���p��D�o$}A���f�wgπ�Է���x��uϑ���)|FEs\U�pG}Y���ؿ��О񰿿�������J�]���/sD���^ˑh����ߟ���                                                                                                                                                                                                                                                                                                                                       � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�I��ɓ(S�4H�A6++�pɢ���w|񆠁0]�����
8m��a3��+h8p@��? >$� �)�,)�0�*U�g%(�d%�#E�)3v�ٳf�N�fJE8J�,ڻ3
+.+(+� �";㮄��3��뷤�/
�5+A�ͨ3rL� 0 ���tj��Q�\�! �9�@�m�L4 �y :  ��J�x���s7X�{ ) n����� 
d�V���P�{��$:�	 \ � �	�d����:PI>��~ 4��hasT�GR �� ��]x!}��DA	���_|"����姢�-��x"�Ǉ��xaf �߆�Ȝ�&� ��@$���J'd)H9�| !��!�` "h��w|  I  '�xfs�)w ��d�?��N�A�
l@�#�4G��ڀ��`� �
�	@�:(��qp)��n
��@�P ��@�F
B��f�j���i�0*������i�Cp*��jH7��� �Z��J-����( ~$�)��K� ��- �$+ ��K-X��%�F!��;.�T���9� ��|�>(��0 \@���o �d �x�
P��ܠ��� @	$A�B4;2������Hmb���9p���-b,�,�SW��V���ζN1Dma�k/ %�$I"e�Zu�	� �I�q��w�}��<�$�j4{��[&��C���n,��`�3�%�Cv3^`�#�B#B��}����ݑ� �(t�})-xF��Ym���A�9����G\ �c�C�4A�'�f	����:D}�I	4�H��|I�}�%�@�s�>BK3���/� ������ � H�$  !�	   ,    H H �   ������ڭ8�\������<�a$}Ah/'�E2�TK�p"x</�N���L�lw:o֋�����٦���TO�l � Z#��qȊU������ٙo���Ϊ�����»���Ȫ����ڸ��U�UK =�eU�|#l7��ݵ��[ׁkٔ����������Q�tf�{��U���5�ָ�ڲ �����ܷ�ר??-�S��ք��L�nN�u�͔PŇ�̳iדaӆ}@�װ���h�}������?��B2�N UU�岱ྶ�� U �D������c̀h�~k΁H�5�T���f�p�=�m4�e?�T�jf̙U�U;�`�Կ�՜�� ?̲̋��;�^'yB�̷���̳�ŭ�ؗ �U��۲⾱�dޡf�fyӒ�����õ�ġ̩��̵��@�Zl؊�ϭ��ϋآ%b7���� �t�A�t���P�`a���̑��T�M�v���@�Z������b�x����݂�H�nnΛ�����                                                                                                                                                                                                                                                                              � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�I��ɓ(-�@���)T1�fD �$A�G X�d(������A���f �j'���$I��iL_�Ju`��G��y��B"4���J>e�$H�֮n4�굁ܯd �Z@`	V�H� n�/"�V%�03�( �Ǌ����;8���p4PA��BQR �ǅDV85�3�زa˶��ɳg$���vq�`a���a ��5�I�
PF ����j�� �
0� �@@��@�wr�)�T�pG��� 9��&8��ݷA T`b z ��Id@� x �6`��(Q� <�8��� P�s�(#0�%�> �THR�G i$Z���P��c y�x҅9h��\")Ŏb��#B  �I���H��%�H�$:���wR  �%�l�9b��Vzh Y `%I5  ~�)A��
�v��"	I��'�l��Z*��ư�I���~�����zi�VRc7������
Z�"�[�%6��E��0ꥆ��:` KRc^ �k:+)����A� � ������� �@ ���B`n`���iH`������Z�R`�	8d�� Ad0qH�M� 0�� �>��%<���S 	�p�?0�(�o���t�_��o�\�4�����80}r�X��RP �OO`��a����!@&�=��l?}�	���k ��B:��w�MO� �> p�I'��@ �Շ��	��8����) M�� 0V�q�Os(�)0R�T#�@#���-����<�⁊K"
f� ��@��۲y9��?�u�9�YLH �駯�,��n����(�����K`9���z��"�"I5�ߠXV�<��@� U�;V� 
p�����7�؊}$��л�A����Bd �fd��4NQ01[�	R�Dp��`r!L�Y�(���F D �6) zW�o�/�؁� ����Cp��jf�.nZ�QhG��F����E���D��� ��[����-�a ��Q(� -0H;j
e��@j�HGJD������Nz��(GI�R"$  !�	   ,    H H �   1�O������5�V+�Hv7���I�j({Ch+���P�q��������W���FL�k* � �Ǩ���6���%j7oȋ�:o��H�fU�U�"w=��� ��uՐ�ԫ�׻7�\���U�����Z*���nԉ	@�]��������U��������H�]���9�a������e�y� �N�un�� ��K"Y�{  ;�a���?�O�u"�=������������������m֔�!]1���cO�t �U������gщM�rL�r������n�b�|�������B���xؔf̙�������׬�����^փ^ȁ:�`d�~��ſ��wޝK�n�ݻ�޸��Ը�º��R�m��� ?3�fT�qrʙ\�s�ǩ<�d����0�W�ꭃ��l����f��<�p<�c���`��������y��i���ɴ���������ΰ�ɯ�ʷw�X��l�| U u��̿m鑉��T�{���������|��t�yt�q�w诘��x줃ڙy��y����h�v\ˌ�ר����۠����??�j���                                                                                                                                                                                                                  � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ C�Ib��&C
 !Uʎ*�J�� 3^Z�!�G##8zl*��"�+ D12&X� h� gшB�P`���W��x ��Յ�<�U� W	zD
�� �@8���� 
�@�-<m��A�p����V8.�!DAR�LUd����t������p��c��ok P|g� �
(�'4n$ B��!��	�+�P=���� �`):�E�������O ��V x�a��z�T��3�P }�)�� �{���@@3 �}�U_W8�W�gI@B'(LP�� �mu��4��@f���'�"�x  �@�Y���w���@W�����I-�# ?(0�A0��t	9�,�Dc�����S������p�F�� 0A ����W"��wi�[R|��@"(�tq��v��D��p३��x!��g���Jqt��*]&,�@
I�+J��@V&pk���E���@ - `����J�	�6!*_:q P{l:<��	� �ä#�q� Ly,]��q$��p�hO$e����z���
P�h< � o�&�x�� pkQ{=��8p������ �N{q��\r)
��[ưm�A�L� �p�@|`�6���N1��EA�0� ��� dh��	<P��%p�R 0��H��@�D`�Y���s��j@ ��� 
0 ��E��w�h��Ih@ ���  @��Q`�Y���U*월�s�����4c}@¾�D�`�����F�VjL�ap�4H�E%�<(t�K�mj��Y<�q���^={ ���`릺�Z @DpPB	�w��	dϨ����7�J �Yh@p
l% ٣���%1P �Í f��`�8�8'��Ub��B��zBp��Mj @�x��PU�Z��F�«��V��	�4Ha��E1��H<ٙ�����4p�J0�Yn�-�m� ��,��64��`���I�BZ%�%l8G�Hj	�)��ǅ��j��
��p�1�l���JZ�̤&7�ɇ !�	   ,    H H �   &�C���)�J"�=���2�Uv5�;���N�gj/O�p"x;���U�U6Y'I��ըK�n?�5�Z���qʎ6�Z���N�l � �ƨp�����C�^�׶(,zE���U�����������ʴlՌ��̯��g�~I�o�K�`U�zV�ô����ʴeʉ�Ú<�cK�pJ�l ?���a�q��ͭ� ��ˉ�� ��?�?  ��֗ذ���>�a����ε�ų����ƴ�Cj�}Q�wJ$���|���� �U��iؙO�rO�k������$h4  ������3�f0�X���]Ɉkʎ'j��kא������ޙ.k@����EyҘA�\AuQ5�T)�I�������������������C�������ϹnÏhŐ������pυgсmє���z֣{Т���ۢ������w����?i�������FS�x���#@%��̖å\҉f̙$C)D]H�;�`9�c�Ի[Ȅ�̙��NoT[�~������f��������������������лj��f�����B�U���s��A�\U��\��U����_��J�^*�O9�_�  S�q��� ��嶨߻�ſQ�n]�j���U�U??������a�~N�p�۞�ߟ"`.�����ڍПv���Т�ԯ�Ю�ר U =�h���<�e���}��"u;x䮆�����                                                                              � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ 3Ir���%O�B	2 F� � `$K�� `�0�	 'o^<���"#l `@�'�xx%�ş6F��!Ӂ�'8dAAA (�@�e0�Ç(n�@qR9F�.t��� +lTa�@3T���� .0�׊��>���&�H �� ,�^��� �@ܚ|��W^�� �� �x*貁��� <�=pz��@ H�c:,<�)�L����� qj(�V) �'/����L�u �����C �8�@]t4`��)�F��F�� A	��1!d�%�0�N1�M�]  H���xҀ@� ���@"uP�B75`�� iD`@$@ ��A8 ��[� ��v@H@�  p ��! 3H
��Db&@ �  ��4P �}Y�2�@� U�	A�ZI���r��SA��J�'4p��  Yԉ�0� A��J� ��^J�9 ��Hp$k�eWE ��: �tٛ\ L��te�fV"�+� P����B�Z`@������: Cv� 8sC	t�d���� ԥ  
�&��`*��r[�8�>�	� � 
z)�m�÷�ћĽ?l�2�}|i� p3D��ˁ�*��F���{Խuǽ7�� (�T|Z灯�Fol� WD@�m�>=��$P5�&���0#�K�[ 4�cmB����� ��,� B�*s0F03iH
 M$ �4"qs FM��U�	��H���|Pu�@
_�EA����`@ ���*� � ��	.T��0`��L	A����*�tZ�� $�����q�!�@0�4R4n�r=0�k� a�1��?���^>KreÂ%;�x.	��Ql����	�&I`��,���� 4U��- ���
S�@	!AT:`?+ ����&��T��#�Aj!� �O�%�ɛ4� h�#��X��� �K��D� x50"D.M�ż��N�"�&P�bX��N ��Ɓ��,h\����q��]����y��8�.`#��,�\��� D�dBޢ-��r�D�M�ʆ��m�L�*W��V��LH@  !�	   ,    H H �   w5������������h*�:���(�N$�E������CUGr׍) {9kɊ���K�s.�T1�fS�u7
�\&���������G??���!�=�ܙ����׭���ڦV�x��� � Sʈ<�q��� ?�ǲ�ۧU�U��җ�P�u�����������Ӻ�һ����ϻ�όإ  ���t�N����Ѥ�U��������ʧ�ΦN�o���p���쳺�˼�Ȣ��4�P9�[/�S1�U)�L{�4�\?� ��wޝpӘ���H�l���ƛM�n�˞������cЎ�ڶ�ݡ�լ UU���b��_��*�M���������/�L�ٱ� ����\ӗW���������ۥ�����������v���� �����x٥�޻�Ͳ����ߴ �U���"e7��Ѩ�� �~۠��жȶ!{AM�uC�a�;�� U ��H�a���aΑ��eąsȎ~̒U��?�?qˌ�⠅�������������D�c���������@�gV�o�ǣ�έ̠b>�j�ϯ4�d�̞?�a���=�a ���������K�k>�bI�]                                                                                                                                                                                                   � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ 'I��I� @��!�@
'1n P`� &brIj��)�D�3R'E F!���A� �iT�� �)��P�<(6|�Y��H[<���ÂL�F���C$ �R,��@ǫ&(��p�*��1��&,�I�0|���*ŐTT�@:	 ��������%T���B�R��` � ` !��,$��7�Q |�� "���@"��]T�(����Z
�������$p� ���A�7LT�-�B�ݧ@}$@ L@�t�@;�0B	����M����d��!rh �:� �$� F� �
$� �Gp��8c ���cU��{B�A p�0�A�8��% 0�Sz PB�,fI@36`��D��|�@ �S� �K�E����E>���d�g�� .� �@�%@�@������D�@��.� id�Z �@�x�|	铭*` ���H9�Zk
�"P�G�h���.(� �pRQ�*�i)����!�X-	�$�I#�B���
9��\vY�a��-�«,�� ��y��d;�`��{��l�#�0�H�4�)t� ���@,��<��	wC"`
���H�TH@	x� �-w��,H1 ;�����rt�#�2�%�� ,���B A�/L=��`E&ٲ�oD�"bb�@@�@��l����I,�t��YBzO�B��v�o x��A.P�$	$��_�`^L0�g�A��,��+�"j%�"ӣ����d�a�M�0�	8 @���# 2P^����d��s���1�(�%�W^A�g����@�#���@��N��(�/��Dߪ/� ��#I4�'�`�@�§� 0IR�@є��E�dk:���@?/`D	� �4�U�B @�hPXP��'U�lR�;�@�R����H��8�����   �D.tA�������HA�`
C��� wp�@��
�J2�*�	�|��2 ,����|�r�Q� ���W>%U[��td �`�|r�nQ�=� ,�A	0 >��.��-�. ��{u,Z�@�C�� �  -8� (`�|�A`�	�Y ��ѥj �Nlm�C֥��d!-l�4�I�jZ��̦@ !�	   ,    H H �   w4������������i+�:n؋��&�O��ڵ��.�f,�VH {:M�sUZ$����C�G8!�=G�nq���� )&�D��ԫ��;�oU�U ��� � �����U����� U '�HLˍ��՚������U����� ��b??���iʅ���  ?�����R�u�笃�Zُ�ڽ���������J�l3�W,�S�Ÿ��㿿�{��������׮�ע�ޢ �U��ª��?�cc�|j֓��ȱ�ˬ�����?B�a)�J�綊ᰆ謈�rɚ��xϔK�o\ɇE�k� ?������w����������J�i���5�S���u�u������7�Z�Ҝ���b�����tƎJ�i���Y�}���UUU1�Tuݛ��qƪR�s/vJ=�]�ܜV�s��� �;�]I�lZ�yg��O�{>�a?�?��]��Z�����H�a4�[X���?��l��7�_ UU�د_���ۦ�ɮp�����ҦN ���>�ۙ�ݛ�˕�Ƹ�̣Ԫ�#i9�ΥN�k�ڶ�ط�ܻW�}����ƿ����ַ��c�~                                                                                                                                                                                                   � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ !(@"�ɂ'N~d �� P<c�J�,	3 ˁ2oV��˃�`b*:�@O� �A��I[QH0
�M���Z @@���h� @�%�:di���PX�V�T�Y�!kA��h�F�W�	YjY� �(@i�&��^�����e����A"D��
* iHy�lY�(h ��,"\� �n�R����@�� O�`V����2]u(8��E�� ^�`�	4�o��=���mb )�6�.�	����^�)`�t �$��0i,�1�	y!p�X aT`A � ;@E$"^,:P{�U`�T@F ��\��Z��eP��,����h@��(�H��A�eQ�@ ;�h%Up� �7��`R�b #�ɁfZ� ���T-�1�ox1]�f p0��}��	�4 n1� `� ����)�}��! d�
�i ��XA��eE�h�\Ъ��HU� �ƭ�.@�ot���i�
��Ѧ�2��U�9�畩L ��+� (q�d���~IA@^9�VB0� �a�H���xЀkNJ����Iz�J0�<Ѕ <����.H,������ȽQ��'m��_.P�L�L 
��A��S�" ��묳(=��H�0��)#�F*63��J���xA 6�l7� ������\s-K ���@9,�6^�&�P�Lw�I��� |��ڈR�[bI>x�.|��r~�$ hY'u `��)��o�D�0f�@$�{�K ,q��Bh�y�z��,6zeq{��T�� O�Rg�Q�n�|�����I��@���Xff����`�x�%d��La��z� f���x�0�� ��J�C�T���,8PO���H=`O���a��&���W<!��`[�l �	
�
� x��: )��O+����t���$6�� ���)��2X<M���)�Z � ���  ��#�@� ��� �XF6�xH(�>7�!�A~TG�� G(�������c��8�"5��� Z� @�@6B��V���ar n�C|�����X�)��^��:X���6˂�&�S �s�7E���\"��I|F�L�MZPH��<�1=�M�@
RxX7�I�r���L�: !�	   ,    H H �   ���v4������pڍh+���������:���,�Us�&�M���M�pV6F!y:�I-�e��ܗ���%�C�C���� � J�m ��U�U|�|\$[ۅ??�ݦ9�\��S�x��Ҧ�'�E:�oI�mbN�l�������U����pڑ���{�Mȅ5�Z�ܮ , �ҭ�ɚ����������᱓孍�-yH�؞��0�R9�[sΊ�ܢ  ���hɇ ?�گ���e�~���ץ`�|�֪]�:�a UU�䶤�'�JU��������t֔���q܏�� ������y��{䚳�Ѷ��[�z�����������Ȥ̯��V��UUUqڍ+�N�؟<�cޣ5�a���Ö׭��Ĝ�������"~B����š��D�S������?��U� U  �UoϟW��������{̠!�=¶�ݱ���:�[/�KO�i���UÈ�̙p�����H�bh��/�Q�t��������ϧ�矋�� �������U��ǻ��̛�Ü��ڶ���ݦ��v��>�kq��J�uU�l5�Zf��I�k?�?�翣�N�q������                                                                                                                                                                                             � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �x� �ɂ"JPy� ���$�A��-/v ���D	2�AN�� �ab�O"c�A!Ѓѣ� ��)�hp�* �X`Ɓ�a`!Qv�δE ���� 
�( ��ٗx���� 
@�8�4<D\Ml�h�ƄvP �	,7��\�
�#~/hP��9H@H�����&@�߷H�`��։; 4(�%xQ ��_0��r��`�bl�#@��$���!�nށ�
t�` ��U�= �&�� �9�g�
0����@ $F E�a
~�@�GaX��sp�z9u��~b�$V���9���`�"7a� �,P�{	.؀�W�`� h�	 !e�)(�$d@���0@�\)� � '��Cb�Y 8 ��i�j��@R�I%	�,����P�UZI��WKH	�d����
���0�W�Z蛂
  Z|�R�:@���Z �Za��j n�z	 t�
�R�j-����� �@�#�,��R�_������f�BS��V� ���K+�  E�%�����랒����ze� PB�UK�ſB�A�#���F�&��(#����~��Md�� T�2�`��w��� Ń+dp3�*�@ �~, (%u	0 ���
J@@˒KA-��UNXٰ(����^�,l �D� 4rȤ�N�Q�s�5�K��@O��.0C��A`��sM��*���@RwD�@p�=/��P`[_N8�H,sG��D�z~U#L�:�8�@",q$t��m��*�����*zCI���g�|�盹�p9��(�kt��_����R�
�k @|d��<v���oO�@��55�$���x���\OLP��&�7��y@ @@'�h����=L�M �8 �|$��W���M�J!�X����o ��_�
��Jl�$ �f�JIH 9�l	���W � BȄ8�A?���`�� �`�������(1N�MС_�E��%z����`	+[�%p��c,�D��$�	�E&��x�����qF�Q@@�����T�$ޤC�mN��l��E��^0��D7 01�I�:Q� ,���x4@�W%����@��� Ѐ	�BRrN�Q�i�%0�Y'7���$
L��;ũF ;<�_�DH�""`��P�� ���*D� �B|��`d=�f�dfT!�R:�ђ���(M�JW�Ҝ !�	   ,    H H �   ���v4������pٌ��ڒ��i+���t�*�W&�OV�:M�p���7Z#��DF � �ܕ!y9Q�v)�F���F�j��ײ�����{��H��U��U�Uj͇���Y؂!�=�����������/�d-�R�ٮ��'�F�嬖�I�n�켊ܢ���??<�bZɃ U 5�W7�iU��Q�nyږ ���� �׭ -.yIsݎ  9�]I�b,�K3�V�؛�٥���b�}kƎ���iņ�շ��γ��U����r��y�\�K�s�ʖ}����9�]o��2�S ?���wڕ���(�J�����⪪�������������Ü���]�O�����7�c[��s���?]�o�介ОUUU�翥�v7iˊ���S����C�����p�xD�`'e1B�`���`�zԔdׇvܖ_?eن ? uĜ���R�sE�U�ߞԡ3�f��ߔ��ɤ�Ʌߠ���i���������� `~ߤ�ߦ�����N�nb�o������ȶ��q�����[Ձd�� �?E�c��̗άc�}���\Ɔ                                                                                                                                                                                                               � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ R(BAȓWP@�� L�l�XB�
,/�r����
�p�s�J4
 @@��%3f� �BQ�+%%Ep`邯�����U�5eyI!�[`��4��ٳW�����[�HQ �]�q�) �kc�
��A��5�P8�X �U~$Uy�=@�J 8;\��@�D(E� P�$D��+!u��+�60���ǆVf�=��.�C�?���<P�qE��&��ݼC mO7�`DC0@�� ���
P���v1@Ё�1���`�^����� @�m8B04�@�� +��`�8�j���a��b�@x��5� �#�0Q@ T�@T�� �� &�� 2`��N��T���<PAp�@��y�Y����>	�# � $ Av
�KX��IU�ȟD��h��� :� ,* �	$��% 1) n��1��h�@B$�y&�Ur�(����h �z���o�������" ����@��r٨ j�iGf�����A��0-��@X���NT1� �"ʸ�*�¹��:Ż�k��r��@�ndR��F< 
�:Y ��N0§j{ �4�Q���i 9pP'��j�(T ���
�[�� ��v�L�Iav� Y�|�$�j�
{�ј\�`F��H��*�� �"k��~2(m��l���4�"��K�@�J!YT����k�Ͷ�;���b戒��@��~���@F��FcR�I%#Z������HN9�!,���ag��e�(��0xzړ�^yy �	� ؝�K���� ��@��x�@3<y��$���@���QlG���ɓ�#A�
��(�� c�Of�$n�c
rY�0?���&قGVb6qjW�+Qh'�	��6!�`�.��[ A�I[p��D� m� F\R�,y'�A�PX�p�KI�����ב�9G
�C�	@ŴRI@ ?���@���+��	�ĴX@p����2��(Y�-ಀ�,01���/	 A�b�
2rdI} ��n0 Nt��-P'$L^ rr�6�
8� Є����~H] �g��
04A�P���P�i��RA17�J�
@�bQL�@�t�� = ����	��8� ,a��YI&�0��l�18$���%�@ �w��XD!�����n(5����\�@l�hf�	� 8�e�)�Y �p�h�&�* ��|�ǀ*�@d�D.ڀ'��U�j�WA���CS���.���B�&M��P�JԢ��HM*H !�	   ,    H H �   ������v4���n،����Ȑ�h+�����p�O�rM�p-�U�;(�M y8H9W�zꦰ���Dh˃�㲮�� � L�m"�=����'�C�JU�UU�������[#�ڗ2�XO�kc�}.�d??�谋�Z׃;�e������wז����� ��� U (�IP�qS�w%�F�ש8�Xx֒�跔ܪ  �׻Q�t~����=�drɎbw6s؎���C�j��H�^�����������v����ط��b�~���g�����9�Z .���Ľ��Ԩ��9�\3f3���pɉ����ԛ ?lɓ�ܯ3�f?����UUU1�T��[˄.�N{Ԫ��� ��[��U��0�]�������Ϡr�<�[%o:_�?�����)�R�����0�[��½��[����Y�U�u ��A2�Q���j�B�\��Ҧ�����L�]���W�|m��H�m�仢�|ؔ��Ĥ������ⲅ�U�]����X��ԛ��́ӛ�ט�䟟����������ێݪ�ԠE�`\�{m��Q�s?�?K�hN�l��� UUU�U}�f�f�?���                                                                                                                                                                                          � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ ��@�DȓY@�q 8`ThA�K�M.iЀA�f
4��&Έ& 4�٠ �1�����ч� �`� �ϧb��4P�ʫWj⊠��Oax��&Z�+5p C�_
|]�P�g!���p�`RO�*x�֭�Jz��4��� #@A2F�����.Yp�J'�s;up�t�.��e��g�+m��]���{�����b� )��y����X����OQ� �p�h�sg^�AW�+  #� ��,�Fm8a  �% |
�Q������0�� ��U,`D (� d8��<�Bd��.b
 9e "�c�
2p�
� ���HB�����R�S��;ʧ S��B��e- ���4 @� ��&�<*�B(�����A��e���@��i�p�)� -�� 	� �,�GzvI �N)��TP@aB飧�9�& �Q�f��9�Ժ����A��磎F:@"�� '�!����(�_��Jk�V�@��-���x�O0+.�ș�Dpj�\�n����H)�n4�Ꭻ/$���R��֦������/ej��3����`��)l&ը�M�F,���n ;�����,s�\�l� �FG� ��3�l��H ��)�� etd�$1��@-. q�Hk�� ��  �
�u* ���q�p#���t��G�� 5 ���2��6�ps�-$���IQ$�c �E
qZw$ �,wd�񅪂S`i��7{�����M,�4� pb����@� ��T{��P m8@c�޻�	���!���\ O�!`��γ1��Q�}�S*x����!� �-`��Nb�"��H&<� v!�, 0�X�%�S_��@Q	a�@�^�`8 �|��
Ƨ �S�26 � n�E ����8 �v�g���� 3����$P�m C8���"X@'r�:�pxsH���9��@X  �x�@����ﶴ��M�HTa�ja~$)"�P�-j[�׶  ���#y @"�� �>��(@ɮ�jim�I�t�h x ��
"��_�� 9�`J(O:� �@pi�����@���(��L8!�
ЂHA
,`&F�J�r������]�0B��0��Ħ0��mJ`+���B�T�x *���
0Ac��v��\~r�����T�;��,�`P ��<#��!�?<�Cq�,XaP䳔� ��d�ԉ��	 �8]_j`�eFpEmJ�B���	9AR ЅV��^�E>�T�t�1�K���d�B\&ֲ���hM�Z�z��  !�	   ,    H H �   ������v4������n׋�������i+��M�p*�NP�tGo��:W-�Tz��B6jʅ�������I�k�� y:*�Hb�| � [؄ ��\$U�U�ښ��՜�њ����{����5�c ��!�<<�j�LU��{��3�Y��U��$�D??'�G���L�bb�{sד6�X������~�U�U������������������ U  ?�عN�p�٣�֣��S�rM�o�ۮ  T�w��ق՜�؝���R�t���?�V��sӗpэ{֔sӎ|<�㻌᭓源ꪄ��UɅ-�J��8�[��������6�V���������\�z���<�\���<�]U���� .������9�WG�o�Բ���wא���������y=������������u�����.�R}͕xΘ�ðq٠.�M��� �U��̝��2�P6�dZ��?�w�H�cu����>�atۡK�tU�r��̣켥ظ��H�c���H�^[�~�ߪ���C�`[�|���X���ڶ��׭ŭK�xf̙f�f�  ��m�y'k3^Ї                                                                                                                                                                                                         � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ � 1C��!A,y�� �pz�% �./� ���( ��d Μ� ��!B}A�&H!*e�4
�N��J ��Y*�⠩��+��R3�L�p �O),X W\
�B�Uh V�� X� ��o��iQX@>S�r,``�+!��2� !ř,�l���#�oĭU��<�A��2H}Rׂ �}�]�z�z� �&��M��9��i���BxZ�A��L���E����XЖ0DP�2L`��d R	$0����G8��0ADA1��	 �� zP���זS��a2�CS �� Q��*��by�Ж��@2T���On��.�U��B�h�<��(���@' �R�!��\
�A	�P��0@H�� 4�#H-����)d 4P� ����iV�J��� J �菍����N:�i��"��GY$�r@*�p� 
H0�
t � �$P�F	%� �F��x�+�@�0�����cd��5��Ѧ�%Ԧ� +�A�
*h��� ����|�+0���P��p��#(�p���D.F'�@��C���h��ǘB��I;�@�f�r�����B��Y��1��80/���� L�[.	�@@�*������ T�) �1��"��	4 ���� �aED����Z�5p;s�8� 	�k����G�L ]Í���IxoT�@��a�_�m����;���}��0�!P�a�B��h
������!�w��	ht0I�Bg���N@�T^y�\����w� �GGFT�D��9Xy�CC��#��	ܢ�E T��]�����A�/>� �oQ��-y��k��Zň��� �Jt�  6�[��׽�/@ߒ��9� Ds �H0�-�^���-�!G`�S�&O�Ka�6��|�k[4�,�� �1+�8�tL�C	-@C=�����o5AD�� `�2���	� ճ<` UL� �)����Kl���m=��
F�n�]�	�j�R2�	_#��"��-������`��rNi Ձ)Z`�b�"��L�� X���8���<��P�1_����7bL��*x��`6`w�� �4�	 XB�P���� S���eJ@P�W=06&@Ɨh%&1��v
j�i��+�Ɨ����销��O��<q���
Y���.��|~i6QLS��8�
D��O0�L� $:�qY� *x�@Z�Vr�&a�K^�� 7h\��K��I92�M� ��
a�\1�=Vb���@l�8�6��ɁM��ir��`�X�Jֲf%  !�	   ,    H H �   ������v4������l։�魑��i*���V�u���M�rV(�K2�W)�H��t��;8O�l�ğF �  ����ˇږ\څ�����֜���C y9[#!�<��U�UH�c�K����۪S�{%�Db�y���y��??��a�|����� ,�K ?z祑�+�J���� �U��ұ��sƋ4�d�ۭcU��{ؖN�h��� U �ٳw�?���̷�e����®�����SāU��tЏtҎrڑԥ2�Y�֝8�v����ګ��j̇kɃ0yI�ҽ?�ݱ*�K��ح��E�[j����Wၙ̙�������ӌnΗ<�\}Ò}Α6�Vsˋd�w��������U�U0�Uϯ?�h0�\ f3]����������F�] ? ��̌믏嫚�������C�^��ڵ�� � UU;�a  7�n���  ���A�av3~֔� ����uԍY��Z�����m��\�s���c�6�UR�s���_ƉR�|S�y����������ާ��=�\��ؘ��Ԫ�������цٛV�z�������ҝ�������ݳ�ҝ&zA                                                                                                                                                                                       � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ ^�`�Bȓ
�����F �ܘ!��#l��xAÕ-Zhr��HlL����4h��QE+j0fi�\�z8�À�d�qK�W�)��;��
vL� t�/!oP�ox��U�w�,n�||Ф�	&$Vp������$��N� L�
����0@�y�T�� F=f����.f̊����"�9��YD�����ᅄ ��L�������w}�;�R��I����}��|��*<� ��[��" ��g�4�PCp,��"�(�H� �B��$�ؠ�h �P ]tQE ���0l�J�<2���Ap@��
D� d���.Mf�=�ȁ@J�^�P�$5�� �UYe���� g$��=  	H611zj�i�����: g� P^G0���h��A�8���r�# ���+䱠��q ��Z��Y )1 	��� � ��� [���]�U�A�ڙ���
#
��	��vˠ(���$!A�zz�r�����J����f�����~�+g��m�0�Q�����`����
@K���ގ�����:��K���i�`l2�,���r��GO ���'�x� �����`P�� Ā@��
 �p� <X��,pp��!(� c4-B%�r4��\�%d]��_#B캠J�� ����W�l�Aض� w�_�1�C  Gz�~�͖��Ӱ R~,^ �u�h���y��z����w�A��r#P��0 �u�_�]��\zX�� �e���3��/��̇�< V�dR�֗� sF��7��]� '7�o��*��_�   �F��~�9 
5'j��f � �/ 0A�A�u`
�i$PԢ@��G�"������ G��Y�v� �*���  ������<F�
$`�rA��6 ��)�g��]шH�z���x���&2C��$� ��@��X�
d` YlL� �X |^��<.������XEűg��@��0У$�I5F �hc2`C-� K�X�G� jH�V�C�)���d�B�P�,$(�@-�J�!L�$!7���<;D`� �YL@�H�`�`ְ���`�"@#��e(h���*�sj�ৼ�+n��7���I� E���J��D$�`x��l$�E�A��%%�)��.D@�	 8��Đ"=2t��C�(j�Q {@����9 b�$E��)y�!���)�*DV hEu"J�.�6@�jT�h��M��T�JժZ��� !�	   ,    H H �   ������v4������l؊�譕�i*������V�uP�nR�u+�NUG��;��i˅ {:���2�T�ږ � ���8s⒱��*�GZ��C���Z"����H{��b�|U�U^ׂz� U  ����Wȅ??����uِ �UU��H�c�ݬ9�e�ܳ!�= ?���?�'�H)�H�Ⲕ洗ձ���  mҌ/�P`�~��䁼����C�]�ب0�O�벭�Ϲ��T�s3f39�Xvΐ��׺��I�h�ݳ���������6�Z���)�I������*xBnԑm��>�ai˄���� �}���� UU���S�r B�`|>qˊU�U|ǜ�杆�uĉ[ԃ���wԙC�a�����İ�7�gҎvЕ�±���z;W��ὤ깯忯�nݡ�HA�g������R�uN�i�����ʞ����������Ԕ١d�~[��������ܤD�^����B���Vƍ ���ڛ�ؕa��p��U��6�[?�_4�Z�ڶx�p䔙��q⠧߸J�f�����0�Uf�{�қ�ۙ~�_҄������>�u���`��                                                                                                                                                                                                   � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ J��!�I Djp��G J\�A�K�q�� � 1�X!�� r�p��A3��	@�0�6���R��0�'� �"պ�Ì��Ep���Og�R¨*[�E��;�p]N���߂EI�{��e�0����%h�����Z��t
���2�`������5S� � �� �
�]{Do#n7u��@M���\��O ʕ3�g1b*H����]�~y�#��l�ăF ��V�U��|���i4 B"� 
%�$S$�`xd C�` � �� �l��8f�AT��@>�y �K�-b���@A9(GA*0���P ~��$ �$�C\%x7<0��	0  �  ٴJ �)7&x�mP�m& (n��F���g}�'�
A$���# �БLY�ѡ��Q���`���&0i��N�{q�*���ʷ��"�����A�Nڦ��@�ʤ����k�䚧��*(���e� ,�췳�uy����j�BV�@/��K�r��I�Xp.�M �F6}!����@��b;@�R�Z��G<�8$�/ ;p� � q�i(p�Ŗ��F��2�|�mI(�@�Z� ot\�Ԇ�,�, 1��H�ܜ�F� ��'�-�X:�L0'�,�	�N���  "���vM]u�d��%��@'����qLH2^i����6 m��m�-s	cR
 �j$6{�=����˅.�O �C� @�}��f�r/�P��X� � v��'�x��0�/%�nEc�E{�ėv ���%\  [��o �&pB�p;�� sp�rU�$��n\���@ �[E>]�3w�;����_碷	p�|��\��?5�I_����9�i�8@�n`>��o m��"Al�A���ڍ��HЁX�X ��@��,`v����.|�R��aHp�V�0��! laD�@=�S�� e�!�����$��Ѐ6r���b1� �#	���A��$+ @%���%��m���G=F�PM���)��@fȌm)@����#!I,/!SZ	�(<�F������(=�VyA&<4J8��"T@Gh����T��7���� |�p@�P G+���u<���ɮǴ`-���%�XM6�:H&-���f.���P�`��?@'T�N�fd=8 � �2��d�'R6*�+��-��La��C"��$�F!�с��K#��vR�Җ���0��L[ !�	   ,    H H �   ������v3������mي�謓��j*���V�uO�l���n�&�DV�巵��,�L {9H�;�ۖ ��4�YX�z ; � �����C���?? ?���U��kʊ�۲���b�|���"�>�اZ"U�Uy����lɆ�I��|Ӕ��/�P���-�Lz��aH�h|夨����Ԁ��/�M3�3���C�Z������� U ��7�YU��:�d������������Ʒ UU���\�{ �U|Ց-�Jd�~�����ҳ�٪��*zC�嵫ٺK�m8�`  3f3:�d�֙nא7�Y����׫���f̙����  7�g=�c3�NW�B�[=�aG�c���������q؋}֙���WɁuۣA�jU�U[�p�̙O�{ݢ }A������=�Z��������f�f�����ᴋઠު��̪��M�f�����׮۴kɄu㒈ٜ]���ڑ�Ԫ�ޱnݡ���z� o6"�KL�k:�[���_Ձ\���������;�[u�u���{����Ƶ��W�{8�Xb��+�N9�UUԔ���_�                                                                                                                                                                                                                     � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ !bIR`1 8t ��dǖ `
4Qb�K� ���C	I29�h"��C
6p�A�9)B�fN�s�yj����Ou�H�CQ��X�j����B�D���h�i��V��lX�b�- �. @90�]���b�
n��LZr����Y.C q������^���d�~�I�Y`�Wr+��4e�PD�b��l�,�H�<7���b�ɠ�@�%���#����ܗ�>p�Ƃ�� k�:��r� �nؐ��0�+ x���!���!n��3|��)qp aHj �
���/&|8L@%5����SH 
$�B`� |p�Y5a%�t��?L��{��A�9@��!%�Zn�\�[�H�	@pfȱ�G0)e�Ňw����,j����R#��wA"x��e�]����zVਙ��RO��Ʌ�g@d�`�0�h�d�: Rl���jl{.�:��eh��������T��
�,TAfJ�L -�N��բE���w��k�f�pn�붫/��+��ڋ�F
tPJ��&��	䢪�*@�
+�]4<��5�� ��d��" ` l)nD �$1�-�@ ɮ" &F��l��߱����H���3��*ʽ.���5��S,pBg���O�0K���F� �F
EW�W,�@"��j�;?��sW�@��I��AU��r�N��3\ �F� ��x�!�6<H�����F�k���߅7� Q�.��mtD��NY<p�&8�=; PI�������e`f]ϳCo�D&\�#λ�e�	C���Ft����Z����� $�B�`��C���Qc�����w�d�I�s����	� ��HNq �tJw)H��X&
��� �jQ��pd$���[X'@,`O�6���ph�>��L<�s� x��g &��W	��`C' b��G��0�h*P�_L��U��yJ�� X`&<	����`7��hmt�'� �@��ӓ( �3^'$�q�AG�B�1��7 BTQ��B�M0�X�s��  .����I��$=$p!��� j e(9�GR`Z3JF	P�n�"���i;��Eȱ�(���OЕd���������` E��*ɀk>��c|��s�%�I Y��	�9�z>�x ��N΂`��@</��V^���)�Y t ���(2p:��jU�C� ��pu�C�0�\/�
��IQ�Җ���0��L� !�	   ,    H H �   ������v4������oً�����j*���V�tM�ln㏔��*�KV���;G���4�Xnˊ � �ڗ��C*�G�ڴ���!�=!x8�����Ӎ�8 ��Y�y��}���٬�+�Im̈���U�UU��???��� ?��Ϊ����Y!D�eyԘvۏ��� U -�L�� /�N|觱�῿��՘��ز��U��+�V{�\̂2�Ob�~\�y  ��B�[�ݪK�c���3f3[�~�իf̙�䵋חi��{ڒ��'�M8�\1�T�ļ;�g������ UU���b�|��_�y?�Ԫc���T�o_�?�[9�U\׀��Z�����]�����5�[���3�f���:�`��`�}xɌ�צ�ݼ�ݻ�ٛ�ݝ�מ�ߣ�ܥ���������@�_C�`���d��b������� ;�^7�Vo��  ��Gf��~�({Dn塪廷�����:�a�@��ƽ��������Y�r��������[��@��� ����A�a�������                                                                                                                                                                                                                                                � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ !�IR`' \��P���/� ��� �$ёD���T<i3b�~�)Q���l��fQ�G lqj�D��_l!��S�|Iʀ[��:@ �� �U[�ā,2�"�A�\�N{Z���@ !� cp��2g�kS�2�p���S_�0�f���  �@D�7�:X@@<�&nT@�@��
��~5�1�U� ��B�>T�����U#xk��pGT\=PcL)��ѧ�<YƂJ�� y��(�%x�o4�o ��<pG ��R
�A�� #F�[ <����1����'!*H@�r�[H���80  i�4 ��V#~�@P 
h0��h  (�t�觤�P�XX9@���%~t�K|h"�卙�p��	@�f	�K1�Ejw����h& )��9 ,u�%b��e''Ce��` ���H�f�����F/!ҩ ��*�zna�+���#��Z�j �A+ �볺�ȫ[�'"��*&�.�,���*�[��F��žz, 3x�l���*%��2pC���,˚�n� �*��� o ��F���Т�����K�L1�!�����v���ƅ�! ���v������� @&g�� 
�2�.+p��J��%�CΪ]��d��	
TM�"���n�Q��4g�U�(P�xTm�m�L�F�E����%V	XP�Ϲ
����@���F��@�z�`����r~�]�e �
G��uʖ5��8�!y�!1Z]������0�西��E�����*�@����7F�rA�٬;���mJ
��
PPc�St������(Q���j�B\�D�q��\Ax��e-�|pC���> z`�D #���l~�	~=A�M4H j @��D����ׂH��������ESCx�a\�A�y��T&0¢y�f��|�p..s��� ���#ԫ<��' �f��&�ǀ�a;ay�* =c!q�"�V��$+��b��62��� �n0��
cKR ���� �F@>���#�G=��-��t��,�c���hhGR�Mb$#c�"�B4����ECOB��y,�(+�G��	nD��� /��k�Ÿ��h�1a�r�F&�͗؀�)�Y9&+0��-�	�<�r�� ���8f{9d�YHT� �x`��T�1�ֹALKzӛp �9�9���s �lC$��Fp����*;Ą��D2�e"���HGJҒ���(�I@  !�	   ,    H H �   ������v4������oًM�k��i*������p�V�u���(�E*�KU���"|:���W�v??�ݗ<HU�U�ب�;5�X��������B ��{� � ���kʆ{���ܰ��5�X��C�]G�e���"�=�����?�������ݭsڋ]$�ا\�x���C�e7�j\ـX�w�Jnʇb�~U���Ƽ�⪖篱�����H�j���a�~ ���oǉ3�R|�\˂f̙�ט�Ɩ�ذ[�~�ٴP�iU�� ?` UU���� �9�Z<�c�������� �Up؊;�g6�U���n��3f3~�Y�yU�U�⪀���̙p��V��`�{U��ܛ�қ�鸇ߜ>�Z�Ԫ<�^����߭3�3q����ʙ��S�l ��⼿Ͽo�����_�~`�u����>(K�����ɻ��>�a<�c?-�S��,~G3L?�Z3�R�䨙��}��$�D{Ր���}ߔ�۾�ݰ�������  ���Ԫ�ǣ���}ݣ�̙�̧���                                                                                                                                                                                                                                                   � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �0��@7���`�C����"K3jp�Y!� �3hք��,\a` G<B� �ahC�U�a���L��)Ԅ��V��� p� �5�'I�=ȒJ۸�  ��= ����M�� pܤ�*�r1  DQ��@\��`��@����!@{�
P ��G��~�� �P�� A �'k��b�@HZ��eQ���3�o>��-�paf ��\<en�p
�?V���'�H_ �]s-AH�
 h��#���r�0A�V���s\HH`H j(#N�!m01�p@ Lbh��'��6~X�rD2� ������& #}�mX�
�7��@�	<�HH4Y1��m#�pf��  y�GH	�%�&}��7��x&p&�� �EG0��� ��c8�e͹�g��Yf'�r����j��i��li�
(8�C��� MlT��ĺ
*��)x`����>J	��pB��K@�Z1��\�jf�, �E��f���02� ��J. kl������;@�j4l������@�9 �)$Qp�",�ģ��hFP�n0q�"��@
��pF6 `"��ց
�,@�,P�%�z�����*��g@�1�p�@�����I�UpIw��8;]C
*s��Xg��t`Yp��_���O����	 �jO��@y� �d��VJ&ӝ�� ���{��7ᅫm�!��\����� � ���A(Q�⛏a�FS�^����P&Eн�$� �쳓��& G��0F����`��]������ �k�E�p�}���q�s�hG�/��ϝQ� �J����
	fTU%��MѢ7���I	���R��x ��˂�V��4�x��AS=�YQF�s�0�pq~PP�Q� �<��:��X�A�4��e.�� ��x�h`�e��@<� P���2/FD"�~����
.��\�!m�Pt:�`1O
���  +��/;D��)�1n4��h��Ў&a� E�A�x��pA^ a��a��"Ҙ�C�ᩒ	x�Y��	�%0�!4 U|@�4�:�q�`y�)���%/���Ř`��>�C4"3�1�A/�Y�H�1����\��c�Y�od��0�n��/40�@��!��� 6)�h�y	B�І:���(D !�	   ,    H H �   ������v4���oٌ���M�jj+�諓��������T�sr�&�D,�K??!|;V�v��V���6�WF�ۗ|磣���ګlʆ�; ���:�b����������� ;�AI�i\�C�f��� � ��Ԋ❙�Вܬ���:�Y�ڦ�ܱ��!�=��oً\$��  ���kɇU�UZͅ?����aB�^���U�U���M�ra�}|�uێf̙S�z=�`U��^ف�F\�{���г ?\�w�ܨU�x�ܯ8�c6�V{��|��ID�n�䯓�B�c�� �Ub�~������`�~���B�\rɌ���kłI�l����ᥨ趲⾷⿪�¤�� ���3�3"�D[����l�}w��UUUm��y���6�Z�֟�זf����������5�T��̅短�ŷ��A�\�ڝ���6�X�ҲU�� UU��ԙ�f���%xC�ĜzԒoԌ|>vѣ$C?�������0K                                                                                                                                                                                                                                                                                    � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ 2 �$ =a�dG�'d1B�K�2!1)��KG]��b��C��P1aBQt,�Q %�F����(	8�Z�	#9UCpȚ� &
��@���2-0�@�l	ʌ�!�\������O'�)�\l؜8q��*�8�*� X4g�:A	��5�$ �JˬB� ��dH�v�v�z�R�4� ���x���+wB
X����ʀA�S���u��� $+t5ҫW���k@p�_ ��Q�E�D~N����_H�oh��M2������G �] x 
���t�$Pb��G��;N��(��)�@ @��BMt<h�`Î�@�0@�<� ���" � �~ �hÔ�Y����9 ���M2�xf�g:��) 0g�@Hz$Sv��z��0'��'k�ّL> @��%� �E�&<A(�����	 Vp������{re��}�H;*g�� ��F���,�d�]>�fk챝(�Q�Ά+ꈖ`�o �q�@%� @��֋+����A������a2@"��쮖�z�"��-�,��@���{�,gt�����@�	0G�  Ch�z �[BtQr�k� 5��_�PB̢�@�H�"�+h�3�&�W@x�r�G#�d�sF;��Ԇ)Qu0˜��$�C�_c�scK-�Xb)q��i��6�l}�F;�Pw
L[��[�H��T` "������fjH}�!�n���P�EM @w�w�@<C�� ����B��[W��I��H�>7l�{�лv���`ҹ/߼Fе ��'`��ھ@��oE�vi�(���P��Ǌ 	T����A��]߃���b�I .���4�
�@}��M/V؁���Ĉ{ Cb���	�C 1�B9��a���iq���F�K ��K@;8A�7�0'�N# `�p �qG,yi�h,`@���pVA�ix��H5� )��	00���p3�Z� ���) #�X�`��"���8�$I��c/ 	8�K��
O��
����s	\��1��$%1@JT��ǂ��n����bl��@I�SV��Ԣ!%ÀM��
MTd0�ЀA��K|@&�����W��٥nq���[���)s����7�$���LF�s��<:��:�a
)� Ơ, �!��=Ј���a �$� �I"D'JъZ���(F !�	   ,    H H �   ���������v4oً��i*K�j��R�r���R�s������'�Dr�/�MV�۔ ?5�W|�!�=���I�㯜��I�f y9,�T�渐٪ � ���������??���;�AU����6�U.�Nn̉����?�������<]"����E[΄f̙]ہ�ۯ|ݤD�]���q݌W�}X�[�z���a�~xٕ UU���jшwڐ���nɉ�������ú �ݭ  �۪ ��i��9�e�����S�u������������ ��֩`�|U�UE�`������>�ax�m̈�����O�n� ���� �U���z�?D�i1�S???>�^@�]�Э�ٕ���ћ�ڶ�۠u���y��U��I�x�������䷬�]�}��ű��A�^ � ���Yfւb	o)}ݣ3f3i�����9�TC�c.E���+I�>����� �͔Es\���!�B`�}�ϯ��ˇ�c�����̔�U���ᠾ����ĸ���믷�Ѻ��bɃ3�RU�U�U                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �h� �I ^��1���K�J\��ˋ"65ڱ��U�d�ЛW H��SM����� -�!�6�� @��4����aK#�H@׀X!B�U�hۂ1�B(�ÇÎR@j( ~��2��\Ę�ZP� j�Nh"���� �NM8��ĝ;3p@�_�D LQ͛��6 �i�A� �m��S���Q�~�S�CZk�U���;5o�=T(�"�#�,O yRc��
< |7�$J}ڧ�0�y�U�80B
6����8�@��0����f@�A�  �K�!���	���(�f��cVX� �$�v ����$�W�������	!5� �,)��}���B
p���� ɴ��b"�������j� �ą�f�x�����y�z@�[v� ]���8
��H*H@ �o��I &�n�)�+�(�`�&8��*k�����F%�볹�j@����}$L�@��������Ж�� �Z t���#�K��f$.���+*	��f���*�lԬ�C�� �] ��<n�CKB{@�̎�HT\1�"o�o� Ѓ �+��4�0F'�G,  I���B�3P�,�����Q�F$@^���ל�KT�\n��RO]�WE�`��:���O��1�,M���5v �@t�c<�6�q|R�� Da7y���i$`���.���d� �P7�� ���YP�'m�\� E�3
������ �m��obKP�[�~ M������ �n&b��7L��F�i���g��ov���NlԒ���_j����d�� �k�*u��j( R �Aɏ4x���
��esq��&	t�X�� r�,  Á��,`�)��UXZ�. ���#-�a �*�%`q&�X� �v+)lS�.@�Y�#�Qv8�+�X`tv	K*`)�� �+l "aNA�c�ș2" l�Wj`���Z�XHl�0r��>#vp�
D����jP�M�Q�a;�R�P1"���"��;"��[c2� D"�!�@��H�*���P	��]����MJ�&�����T��*u���I�V�� #0!��#��?� K�$��n ��L.��H���Ӥ�PD ��"	C`�#��\ ��'A�I'�h�CPg��F�H�Q�
)�R"��!j� %�` ��i�
�0��B&���CB��r
��ѨDJ�,����(M�JW�R� !�	   ,    H H �   ���������w4��L�jo؋��i+Q�r���S�u������r�-�L'�E � 5�W�<�ܓ z:I���V�٫��{�j͈���!�= ?�� ������2�M]"�A+�U���F�d U �����??T�{������U��C�]uܐU�U�������¸f̙U�����gڇ?�  S�o�㬥ݱ,�L���F�iy�=�d��\� �U ��،ާ����F;�a���3�f��a�|\��a���sҒ� � UU7�a������;5�Rk_�z���[ن�麍ӧ�ۭo֑e�������]��{ݦ��ʙ��Q�����_ɌPώ6�S��ۙ�ٛ�؝���;�W�ߠ`�������`�~u΍iʂ3�Rs͑?�Ӻ�ݿ>�a:�`��֦��B�a����������:���q?b�zx= f3Q�gᨙ̙���J�m�坈㭐⭜䯕�B�_$Hc�}����￰�|>K�nq����K�l���P�u���S�{@�_����� �R�q���mӊhڊZ�}xݣ���ܥ                                                                                                                                                                                                                  � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ J؁�Aȓ-� �B�I�" 4�C���$R���C��!��M�$\���F�V0(
�������%Ӆ< �	J��d���g��^�$ ��
�-���ڠC5Q�#W� 5�E�W/��¨�V 14����7�+���02M����;d@F� ���ԩH& �Y� �h+�-#4h�r�I�2�d�j�L���8���:V��2��\�����;�&_iр#�'}��6~�Mp�� ��η� C�L ��:��@M��@�0P���%��	P�0�� ��N��!̘D�V�'4	��!�va@!	�C��@z��@A��!5���hI�8@U�I@{� +�d���c|��|&�	D�f�����w`�r:B{&`��DZɚ� @
8�jx_���䐉.zE�Z*%�����
 찉&�!�d	c<�k����F�k-�|��Ip*�Dਣ��j
  jT���{'���e��Jn�D1�F&���&
+���K 
 ��� 7|��p(n���˦F+�����aD�#�0�,���s��V\���@.p�A��ܮ#����/�� �2�r�݌�έ�����if�� �����@8o�#<}C|~���Ym	�Ywx��C��a?�@��k� 8��6x�����p�r�J��b�H�U�A*�-h\��W`�r݌� �������(�!`�
�ۍ����EDO^�H@70>{"2mD�߼'"{Z���\&�F�HN��#�@�&A�`�� L�]����P����O��� �cI����}E�@# ���؏�˟�l41���p9r�N@FA����'�*o�
&&ȑ5 @{a����p� �K�3�/
�A ��HJ� 8�(�z�����@�+  #Ы)�n#;@z��C��1f9�`DGY�I�zE����}H��"�t� UPAɕ�/$�\���I\2
4�N*P� @��)��5F=��.x`� i �@`4Pc!?@ �1 4S�F��l��L�
���\9
�`��f�HR2��� A�� ̃�rU&| `p�f`�0؂���T&��3q�LD Tq2��!b�� '0D�{��
�U	��G�D � M5�ӜH'�عTM ���,h!� H��P2��O�4`BH �� �`���p��P�4`�HlЎ>d$�THM:�p��0��LgJӚڴ� !�	   ,    H H �   ������v4��ّ�K�ioٌ��i*���P�pO�s���s�/�N���"{;�;4�U�ڪ(�D�ۓF���������z� �  ��jˇH�c"�=��??������  �❭���BU�U��D�]�\"�����՚��?� /�Y��W؁)�GrیM�n=�`U��Uʆ �U}��U��ӿ��+�K������媎ܣgɅ9�f����Fyؙ5�Yzݤ U ���U����������P�qzݤ���b�}1�S�ǭ"�AU�Uc�{���jʆf���ⷃڡ{�^�y�ݥd�zanאp��s،���3�f>|Rj��k��j��R�yG�lB�p�İ���M�mZ�{`�uR�r>�fy2���N�i��\�{�؛��̀ә�ٝ�ݡ�٣S�s)~Ba�|a�~ؙ�߷f��mЄ�־��ѭ����UUI�� >��������7�[:�W};7�n)�G<�e� �@�Y�̙���?�?`�}�䳥岳�s͋yΑ�ഷ��J�`������0�`����="x>>�c���ȶ[�p�{�                                                                                                                                                                                                                        � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ Fɐ�Aȓ�p��I�&maar ^^̉���9BI�)�G
:#� �%΂;|�L�C�Ё+K&e8��ppp��T5h�!�b�B[y�:(��@��f��E�mB���28@��v�J=�@��~>nD��\���Ƽ ӎ�� �����S#0����7v<e0�M�.A!�[��s��@����a�| u��K�:�M��o��u�g3���H�7g���}�Nm���	M�� @Tg�� �� ���O,1�o �TR䅱߃�w�����K��@�4��K0 ��~�X]kٙ�[  �
*$�� t�� �R�"`���x�*�����A�KB ��<�(�(�ț< � ��� �D�!B�Q ��p9@sJ�	 m}TSP��#�X� �tAg��dRF�!o~�%�	���ԂgGk�  ���㏻� �Qi�r��J�y����Zk�(dw �h�	{���HrL�ڪ��࣮���~%l�r�I ��I�.+n�����Q`��tʹ�K~���2�z�͉��౩���+𭠶6��J�	 >lt_�G�)�f;�+�jD�%�\!��(���\֐�Fu  �8�&��
D`��o� ,�p"�x�
(��:d�3G;�s�-��%�<p�F+Dr�,��<�����SP��3��!x�4 G�=��e�}����l�n�{����V�=v ��6o2 �2k(@s�
�� ��̈́�@���ZZ`� �̲B}��y负�� i8P `'^��%����{ @v�?��\&���ФF�A������@�	��;�;�QN6����W焋�W�C+�@���_O��� .E`_�@	�77#�tt���/���w���XP�.3pQ��0 � �H�:�Z����uX1p`�.ЮH` `�
�=� b0 �,3� r�@�� =�kN(!�B �'���,hQǈ�@�,ߵ��,��� xi>ҁ4@H4 @Ђ1&�-����G���K�B��E ~l����>����!���'`�IBd��1� x@X�T@	� %H��N~ �|		<!�Q(1�I��B�  ҐgТo��� 	d��)�3�-%0�� ���,e �@��y�	��� ,�n��13 M)��r`�����T�w�3�}Pхh"q�Ȃ"�O�4�y�`sf�&�eC�(�� |��@�цd`�:ADK*�����0��LgJӚ��  !�	   ,    H H �   ���������v3���J�hpٌi*M�n���M�qs����/�N���'�C6�V�<{릩��!|<����ړ��� � [քI�g#�=�ڬ����D� ���V��]"������D���~�� ��f�|���|ڣ?���U�U�� �U���  /�WTȂ*�Jkˇ'�F??C�]U���ݨ|����M�v{ۚ����ꭊ᝝����nʌ.�Nrٌ��ڈ�l����rې���o܋�Ε������zݣ6�bt��i��<�a4�]���?�? U d�}� ����E�ט ?�ٜ�ݢ�ݤ\�y;�\R�uM�kS�r����]�v1�Of�f���Ԕ9�c���U�UU��a�zb�| UU`�~j�iÖ{Ό��b̂#~@/KE�e�־ڣ���X�xzӛ > ���L�u]���캙��8�nT�w\�v�ŖV�sK�pP�t����̙��V�w�ߴ��h�|��UK�j���4�\FYjԊUUy6~�u�E�i���]ς�7�`��=�`���F��? z=UUU��£����������{<<�_                                                                                                                                                                                                            � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ ��A���!7�1"�I�U:@���K�xH´���!6�v����M @Tp�Q�D�(�4�TQr��0�$ӆ!�*`� ��2h"����&t��Z(P�lڪTN���܃@ ,�� �޾�R�[�* #�+��0@a�^
B�*���Q �h�!CѸ(�`v4�R�2��i�� �������;t]��رh��A�\ ��?�yܠ��&;<L�K2�u�������k=���@\_�4~�\ �� A=@�P�RL�d� v��xH��h��!�Y���t �t(#��
 �.� B$:��S0� �̨� 㝀��x�(����LF �ƒ`` NV1�
<@�=��� �ҋ�����A	L�p ���L �H!  �-�	f�4b�@Pj�=��Itrߌ�9:@<P�B(� hq\�� ��  �2I�zb�c��0i����( ���[�
����p�g�A� �J�
l��0K)�mtR�ˆ;k��B{~� ��� l�ѷ���|��\Ki��Q����kp���}�V
l����F��{����Z�V�mp�9o�������� `�F*�0�!N@`r�,�E�+�`(G���@1�P��7כs��>��xA�p� 8�4�0�B*G��I$�:TQ�/��,h�χN@����R�����]�-x�=6 h��a��5�x�}t���� `��XX�a��~��x�]�-0m�%0 �����׾i���T
f��_	����> �i^��W�H���۽� ���#>{���+A�p�^���g� J<F~�g���P���k��|i �/�c�jC	��.i$.x�i~C��$o��ۗ�@  
��]�D%@Y@e���H���PG�{�H)��++ ���Z����'���_���
ez$3g��D���E��C�:�J� J��  �|$QcH���F����ͯ���0��`�KJ6p�&(���  ��H�K�(F\ @�(�� �H�?�y@K�� vĄ�v�(%q��|@>��`R�^��	��t�)p�"�0�?�q��L�	���E� ���d�����PC/�H`��@�������I�@��5T����6Y�G��8���  �%�aSd�%)�X�Lj�$�d P b���> ?�)�	q �@�"�A�\�%`uK�&d4��@����tԣɀ<�3�"��KgJӚ���8��K !�	   ,    H H �   ������v4���I�h��oًh)��M�n���z�O�ts�.�M���(�E������3�T����ۭ:�c�; � U�U�۔ !z9���"�<����@??}�z�����]"���  �qʌ[؂U����ѡ��B�[?���X����G�᛿��O�m��rې2�Y<�e�۩'�G'�HxיS�w;�e���yզzݣ���^ʂc�z�䩕� �U�٬���?�?U����Z�xA�dv؏3�^x�xM�hV���ښ�ۥ�޸�峃ؖK>�k���\�|`�~|ݗ
`wȏ��S�q�ܱ ��.�T1�R��ߣ�ݡ�ڶ�ߘ�٬�֒�ݯ�ٿi����Ι��ћfфxݣ~=A�]c�y9�W'�M������:�Zj��6�UR�uO�`{=R�x���R�tf��_�~��� �Ud�|`�z�✃�V�a�~�澔骉槎�3�ff̙h��eʁM�sZ�z9�V���������Z�uV�t���]�����9�\������r��>����#~?d���Ku- ?!AU�U                                                                                                                                                                                                                              � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �X����!3T���I�= �"	��k���&E �4ڠ�Hlp�RA�χi2Q0�*D�Yu�ҒJ��`S
.(p��A��;�(!B�X�2�UЀ�߿n��-��݃y:��A%J����A�!C[L �p��=��@�ǥ����j��j <�,�� ��m �-X�Mk��&�kg�Ûw~+8`:Z�nP����m7���ќ��	�����)�GG���ɗߝ�q��@&wU ��%(�~���[g�`�=d@w(A �:ࡂ	�Z��v *#�X Bd�!Hn���x_h%�z`0�=|! $�����@�5���P&��u����t�
0X	�`^<�
�0@�#D�� ����Kf��P�}|1���F��0�J�݉�:� @J�   ��&	�x��Z�� @�D�Ga��	L� ����@f�:�����
��ƥ�� �"+k @���i�:�)���-��I�&+n�$pó7�7c
�m�{��BO�;���BPv�k��,+� @/F��p�H�)��F�!B�����.����6����R��������N���F ��U0�t�2�,0H���  ��aA
܌o�&,��s� (!�}"$`�ج4�4�"P��3G�5a ���łI���`��>�Q�W��e�g)�B��M7��,h߶6���]�
08��J���u� �{���3����g����9�t�` V4���i ����s.��h@�F��w���w ����� ��u����nD�:=��[��F+ �}�ͧp@�" ���p��꟦#����u^� Ј���a�@�/
�,U��_� ��(��1���>ƳH�	 G� �-\�w�O��i� ��F\�?��}"���"�
��N₏d ;���2���@�-=(�C��$B$�H�� �`:�q�n��5���W�"�~�q��Kx��H�0�2�q ��+5b���XH ��Tn��L��P�\�WH��pA�$}m��c��l���~H$�! �),�pa=�,@@������d�@I #��a�@�/2��A�H/D2P���gz�N��<dI�HJ2�Zr�8K�A
��f@��a W ]r �`
 �($H�[�9��턧<�9@AN��#<��>�%hA ���d	y@'>1�MM��@=	B	�d m�d 4�� )��Ӛ���8ͩNw�Ҁ  !�	   ,    H H �   ������w4���H�g��nًM�n��i)���y�O�u���-�Mr䖩��(�F {9����;�ڪ4�U9�b�U�U�۔"�=H�d���{�  � \ք??y������˛����
Y?����B�Z\!�A  7�Zkʈ|ڢ����䮊����F�c����ѵ��������U���ݮ�٤)�JU�� �Ur؎m܎ת���Z�y��Ɍݣ���;�i"�B��<�gg�y8�VQ�p5�]Y��{ڗu�{~<���N�q��x̏}ڞu؏^�� ��U�z��� ?:�`b�~|⚑߬:�f�ژ[ʂf�6�QU�U��§�� l23�3�ެ�Ec�y��H�t%}B[�pl��Y�vy?U�y��\���Q�c��v2�̙�Η]�}S�vR�t_����_�|�͝[�{Y�yP�r�>��ޛ���bՔz٦]ր��`�} b�~���ƛ+~Gfą1�^%�A������UUU���?�a;�^�ܝ>�[���?�?���A�b}䙲��};{��?�_�ݚ�忌۞                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �X�㇃�(�LJ�'��2S���6<2���@;�(�ĒM�?<���P��bQ�H������(Ӄ+ 0j� * ������':��
6�!�PE0��!�Z�F�< ]�:�m��������E�R# �<���$H` �ҍ?@���{ ����5�60�@Yj;� E*)@h��� �ݻ�8[��he�b���Ȑ�tC��Ic���C����Ji�k��7��<�d]P � G} ȡ߂������Y�<� �,�S	�q��_�E��TT�bU�&/��4����EQi�pA/\� �R	���Lި�Q�@ $^�B>�G��d�,M�y�l a~ 0� *� A8  JHH PÒb�@��A*�� @�G= Њ��)&��p��*0�
�
!�G���":	i��a�
�`� \@u�
�*P@��T&��y`��*�ªL�ʦ�Ă �6k�F!b� C��
:��t	 �6+.�P	��}.	�	H��bq�~��2��hA�ƛ«ɂ����R�!�p��N� x�v/��k���:��+ZV���\k*A�Fb�AJDp&�L�yx�-Ert K0��@s��.@�h; �Dpd @��
	X@�H7����m D���OX�te-b��_�MB��=��T��6���%�\��`��4هj4u�8"||�=]������A��w�;����5рc��'���g ���6ڔ"�q�GA(� 0N��Z Ba0�{;  �Fώ��iR����g�����~��3 PA��8�{��6�6>��i�@ 0= uj��+6��6?�$� �r�|��%�g�u�W@*�	ښ@�&M @Js�
��A� �b���q$Q5��hLhAwUJP�IũB��Ct�a��R��!�Ņ�Z�
0  Q7�yZN���J��r��@ғ ��hD@&�H��F78���UM�N��C�4  ��,@:0 D�V�5�<�1$:1��8�A
�-h�8�08�Q�Ԡ �HH�i����2�B^���J�9 G�)K�B!��@�Yz�4���S�vR/YtB��e4Y�	H��@2=���\H��?s��&�#��`6q@8�Y*�S���S��L���(��y����	�RAZ����)&qK�*ĝ��l#oY�!%X����я:�3�JW�Җ���0�M@  !�	   ,    H H �   ������w5���H�g��nً��M�oi*���x�r�L�t,�M���9�b'�D6�V���� {9����;�ڪ � ���|�U�U??kˉ�ڕz�� ���[ׄ���\"�A6�]?����"�=/�T���{ڢA�[��Αݪ��d�w ���黗۬����ꮪ����jڊQ�q=�h��̹���DZr܏|ק��������*�I��3�YD�e����U��  ��������9�V"�D�؛ UU<�c �U���\ˁ\��)}EM�kN�j~>Q�p�أlƇg��Q�s���N�o|ܗD�]w98�XY�ya�~b�z̙{Εbƃ U nȃ���Ö��a0�?�o�z�H�]B�q|5Y؀f�~�]�|��Q�sI�q}؞לf������й�۷ܡuآݡP�xA�_�ޯ%zC��υ��Ι��x�����]�|~>#~A� �R�{��ǂם��̉ۛ?����3f3]��3̙G�bg��w�wU�U3�3f��U��L9�Uf�?�^��b�z8�c+�K                                                                                                                                                                                                                           � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �P���!Aj0�ᅒ�)3� 0KϞ<7P\��BL����Á�D��$�dC��U `� ��F�� �N ^l�	5�T?�:`��@��z����ϲ}�p� A�l7xW.�D F�58�I��K����?�  Zl@�%4@@�@�8H�p`I�?���lW r�F` A�	T�e��j�5Qv���H����M� j���@iΕ�eQ���a����2(� E��hA�^f��?�	���@�5A_� P
^J `D��^[�ƀQK�	4 x))wC�$��U�[	K`�b|AVJ8H����}��[o���L�Fb1)�E 86�#���PC��B>��' <��6:�d�! �eP����Lx�$H@ 0�b晣	!��� ��� Ոx�'7��� C� rx�S��Qⓐ:z���^�ʥH���A ��� �!4�B���
{�	��ŜA�Ҭ4۬�fF{@�&�	�*0��H�)+���:{��4HK�8�
���b F��;n��:K �Y"�J�x�:�E(I����^ ù�;@�ł1
 PlT��w�p�2 ���nr	�%����^@ŃrR�m�� ����@r�e `�FE �H0����;/���: - �G5ΰB+ ���24�,	",@RW=�F.ع5���B�\A��|)� ��Q�Z�(Z@B:/|wތWZ5�`�:Z)����x8��.θ�\�q(Gm�Ay�K��u�4�2��y� GM `:��#��y�$Tp� ^� �����p	� _aTc�C�z"�E�� �F�����Pj��� �j�:P��:�_��g�� � �:� �KO�ǿ4m�� �@@�#�z!lRT�@A� 
����8ȣZ���$ �;�d ��i8ȟ�pjI@���8B�N��L�)�v��,��@N�V��mN8@
� $Ҁ7+�O�N� p���zaLѥ�<�Zܢ�(�� *�M&p���
���G�"
�q�1`��P��`'B� CJ hC��x�C2a��@�� �X�z!Z%�L��)��Q';	��@K{�^8(	�atey�!���YvҖ�k/��_B/3���.Ҙ��$�ʩ=�6 pA1A������6��** ��TP/�������RM	����0D+ġ�}Q���Єh�RƐ
TL`��0��yfL ؀N>�Q���YH^I�/���0��LgJӚ�4  !�	   ,    H H �   ������w4���I�h��m؋��N�px꥔��h(q�,�K!|:L�s&�D���9�c���3�W"�=������ � �ڬ6�]U�U�<[Յ� ��Л���ۗ|�����lʊ??y�����?�X��g�{]" ���A�ڣ����������E�e�븯��{94�X �U��hيd�zU��Q�nl��A�Y�ݰ���U���E{ܥD�s���7�\��q˘ UU���.�KX�|���U�U0�` �>{ܚ{ܗrڑ�浛毑��{إ���;�]���-�L���<�iR�ke�~oȊ�ڪQ�rP�qI�m�۝  ��&}@^���ެfƃUԔbǃΕ|9���g�3f3U�w��H�d]�x�����њ~=9�`+zC~=t���ڙ�ڛC�]�ݪ@�`�����Ǝߤ.Q9y�F�r%�F���)�Nf��E�^d�}Y�~���^�wvڠ?�?�̙Uπ�屭̭s��A�c�����f��לNy؛9�Uwԙ��:�U�����c�|���)}BE�_dǀ�Т����ܦ U ���R�r�ݽ                                                                                                                                                                                                                     � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ b`���	!Aj0�����)3�  ���+[P�bD̊148Qa�4��S`�~Bd �	8L8zTJ�5��j0q�Ԅ �����>$��0C�M��h��Wu�xuo��N�&�;����>0�1A* �Xp	�%,�����&�<������6P��N�MЊ��&�zF��s�$h�A��X�W��Ͻ(� �xNހ�
((�6k�$aH{��5'8q��s�
�� P@ �  p��~����ܦ�Q � 	d�R] ���` 0 ��� C(aVJ"�B���X��M6�	T��V��^)E��(e�%��@$�@�Eʀ�X }!��ǔh�H�h@��	 1��28�� 0�^�D���I��T0���:@	 )��'9<�'�Q��200��0`A <�� A'&�(�<"P������� �2* � @P�`>� 얬@�$�¬����F��� �R�k �e�m~n�B�����*�(M[����胶>�J�ǂ���!��I�.� �K@�Vb����� n,�JK,����? .�""����$S|��nʱ�<��%��nC�0 ΂l�.�@2M�
scr� W�AX����@{P =p$b#88I8�����op�u�����.~Ȭ�ڗ ��C������d(D=��k_=��
����Xp�p5 ]�K]-�k��F�r��������p�~cC�"X�����&����%��ۖ>�P���N+���捻��&lA"+ܾF �F"v���;��<p;���F"�RC����Cd�~��j�"5���w������
D� �a#>�B �#���`X� ���>p#���C<:���(�
 �| �Bn T9�/��T8�(4�t�������8��<\�)� (i�WA��<��Z��	9 �	 �#`�Lq7%�Ps�,�o���tB ���ʣw�=���¥E|Y�hIKITA�<80
� �ԍ-���C$2%�k���HG� B�0�D��|�"����$*��\)wIX �-�աvxȿ5�,Q!E,
0�]:�F��/eczf&��&��HgV ��!�"�
 �A6"���!0s�ߌf���c��;,`�@$@\�2����g�[ޓ �gP�4p3��,�&ʗPe Z0�(�P�S�� �E�|��:�H�P{��;+��0p�����8ͩNw�Ә !�	   ,    H H �   ������x6H�g��։�o؍��P�pwꤓ��M�t,�Mr�i(������;�c4�U����;"�< |:&�D � �U�U������6�]\ׅ�ڕ���{���??U��lɈ�׬�z�� �����<�c �U��{ۣ?�%�Ee�w ��U���A��4�Y2�X\!�⩦Ԭ  ��̣�4�S2�P�ޮ#�B������P�r���e��V�䵸��xܓR�s��ϯ��;�h��ZˀK�i�ڭ�ط���#@ ?�C UU����ݷ���yٖb�yhʖ�Ƚ���w̑qȊfɃmޏk֌h��T�u�ښ��ݡ@�_O�y�����vᓤ۫R�us碙��b�|>�V>�c��́���ۣ��٨��\���ߡc��ԡB�k U "z8{۟xأ�۝q٦�ߖ8U8���q�qf��D�[�Җk�x>�?�?!{@(}B��3�3�媦ﻂώA�b���^�y��3f3c�d�zK�s_����������Q.dƀcǀb�����B�cL�fH�c]�y���=�aG�fA�^<�Y                                                                                                                                                                                                                              � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ v�#��!A�,�!��)5���D�"�p��a0��3q4�h�D��c P�@����%+�R��	U� N�Ze�@���i��	Ae�:ת���� �]F ��-� ��%� <p`�D��b� �q����#���L�@��QZ��L0 Qrؽ��)��8���Y8�@ �7�'4��#0��/�Z�v`���I� 4���xu��s���A��
Ѱ�< Dx؟�?	H� |�U@	yA��4�`������WTZ4�E� `TH `E <h�~`��909T c4�RL9-Q@�'����Av^��@,�� t��O���T&`��D�PA\�@})� ��P���!���x� �pC���$H? 0�f�	a�!8x�jh��Vq�}�i"'`P�(1�x|��R�p�FJꊘb����çb��! �� l��땦B���X��9�*����@i�B�A�fvqB�찃�X�!@̖�,*:-��
l��Jķ��D���2[ ��#
	�o�D@@s�`o��K'�kA��@ ��Q�\4챹�>|�*�mk�S���p�V,I$wfD�PDP
.��
�Z(o ��F5 ��0��<����p"� : p� !��" �OG-5�,$!t�[k���=:�	]��
,���V��u��u�8�n\	�P6�T睷��!��د�@��P�۸�$Q��a\E�=��' q�M?�ގ�� ���% �b�&���#�Q����� ��/}�4��G�< �k�|�N/~�#*�zo�� ����;� <���C �5�t����Yh/��S� ��LG��������B ���d@=p��$H=X�0�)8�8�Nx�!��8p Z �(l�<ԑ�� �2l�MX�Bɠ<�H}�P�u�bRh(Ƞha �m�PC��p���g T���� <��<���c��� ��A@*`�"b l�i�B q�s��`8�)���KIc q����ijxF*�B�dJ|�9L�2H�^�JQ��)�P�)g9.5`�i|�+{�H��	r�%j�%��� 0A1�	eP�I7�Ҙ�@  �fd$m� Bq�`Ƒ���63�M���`~yH"ٲ�DP;�<He W(��0�	��Z�gC:`�@�
KI�BPb .��D#��m�� �HGJҒn4  !�	   ,    H H �   ������x5G�g��ֈ�o؍��N�ox�p╔��M�s���i(+�L&�C9�b |:3�U�<����������]օ�ڕ � �جU�U7�]��� ����??����A���{�?�|��lɈ{ڣ���� �U/�V]"����  ?U��U��f�x'�G�اc������緋����������Dڧ1�P�ݯ;�hxԖ��Ӱ�����Е5�Y�����c�xvۓ���lƆT�t"�>iٍ  ��̴��V�xf��N�pN�l�ֶ=�j:�T#�@eʁ��ˏ�3f3VUUU�����D�]B�c UU5�c7�X"~A������[�}�ܜ�ݤrޒ=�_%};U�U��>�nk���@ U ��N�h��fˇq�$z@�U����$B�̙c8���oʉKÇU�mf��^�t]�?��^�{��`�y���ڑa�|������_�|G�n�ۜ~ڡ���m�y\˂�  ���ܰ�ڰݬ�ݱO�����y՜"�Dyⓦ�|�>�]q�q>��Ȫ�����J�^��fY�rX1                                                                                                                                                                                                                           � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ jH���!A�,��Ņ�Q����︄YQD�#	�4z�ΜX8�(��'� �4�@U�Сq��@D�C�+�&|`�T�,8p�A�*Pd"�Rl�&S�&��@�_�6�m WF( M�|�(���J�x/VS )&h�����E�`
�Ql`"�#� t�,j$��m���P�> �*�:2���=�J���nH��H_�U[S�T]�/����:tP���(��q�ݗ�0@޼��
$��@* �`W���߃��w�o �A ) |�R t�����Ѐn�V��	�JX)�F8�H"�%` n	P`B��! � N��褓:b�ÔO�xb�&� d�)uP$7>i&�p�+��BPA�h�	b!]�(��'��q �P0���F0 �y�� ��~VZ��= �pZ��_ @������9>h�x� ��r�:@Iq���<�A�>h��r�C�����<���QIG�:�� �R�k jf�-���¡�ƀ� � ��F�0m���z������v*.����.N?��/��`��:��l��V �|̖Q���+q����~S�{�d�F F<��_��ƈ��B���	�0������J ,kT�IX�F�@[�B�6�H�) '���!d ��B3����(GJq'���<5�U3�C�0 @�F]M���`1����������:PZiz� ����� ж�9��:|xiĨxxW�
����v����+�+B a;�襗n�% h��咺>"o^��?�H|0�F% pĩ�W�:����H �� A���l� ghπ� "��O����`��$@�$�n���؀���}��_� 0��=��0�L�@� X׿+8@ŋ �B0�
��P�F� �Q�G"|	)8�	T ]  9ҔR�0��"@��v���@ x�G:#���g71�\jx�Z�$+�����@�D![zJ��)V�
~�H�"�-��	���( ��0�ե�>r��i�'��u|�
LP�
D���K����FB2�^��"0�	�͆sJSV�9K���! �"�ɾE�  �]���)H��$��|r���f��)l��T�"�LOF�~�� 1H�\��%w���=3��AL
� ,!�L��	*|�r�,�n�(��!��#xB�P�3����2XH!\� Zш/�!�9P��|��'A�VO�JD���HGJҒ���(M�@ !�	   ,    H H �   ������x5G�f���o؍���O�oy륔�����r�M�th(+�L9�b&�C�;�����3�S����"�=U�UmɊ!}:��΅ڗ�ث��� � ??f�zz��{� ���}<'�E��?�\؅ �U������ڪzڢ���c��;�b��� uؐ��  U�t&�IT�z���8�\�CWgׇק����ɱ��e�}M�n`�|jɔ�ھ���Tƀ,�K5�Z�����������{֣7�]8�^��R�{�Ⱖ�q݋E�\U��U���E�ۛoΏ��� U Z�x�٬���^�|�ت$�C���۞���{ؙ,�R=�W6�U[�����|F7�`>�g3f3������=�[U�U}�?�?�̙y֙m��0�P<�W��b�u��E�q�㨡ɡ���@�\}9�_F�q�繡ﻱỔ̯�������ף��������̙B�^�ݥ�ݢX�y\�}G�k�ߛ�ݙ���H�i�ޟ�̯3�3I�i@�_�٥�ٷ�ܪ���9�f}Ȗ UU_"��֦��};Q�po΄cɁR�uf�����A�^                                                                                                                                                                                                                     � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �`���!A�0��ą�QR±Ǔ%���Y1�	4=
9�`!G8z���'D �8�@5Q=��E0�	I�&� `�T�(0pՁW�$+6!�N$��B��-�
�tE�u�T� oc�%��l�& J�  L-(@��D�%"C6�#��U� p�Y�Kr@�� ��-T�5@�j81 ���R�n��6���j�V��c��u_�����k�?���v#T�@��KM �?����zY@@< @J]\��~��e@t�M� Q�wN�  *��`~����6��Mı�r!���*�(����@tl`��PC
����#Ԩ��70;P�@L�!� P�G` FK��$����!@�L �2LQ ��~b��`�0h *�\h��Je�`x�d�Zl �P� 8��D+��(���X IPj)����J1��S@�2�@|�h�x0��j��� �4��8i��ר�lP)��:A�[^�,�Ζ�,R6@��!2*,��z�i+-����lZ `��
�����ℯ�?���+��ަ���fdĽwl��PŁN�H �P/ wx����VJ�
�/��$/�\	�̈� � ������r�u�Ƒ Ġ�~|��8�,����Vo�u3�؀�,��d/`��n @�F���}c������M��	$�����FS����pZ�	��������@C,�r�[�-%�l`@̀��LC�9���-E ���&o�m�4��x0��q�F��W��(�< ��gCPo�����6,�< �f���_~��P�̳@����
����$�'�%�6������� ��	� ԁr�`��+ �������i�7��`�E%�Ǒ���x,a��3�
 �L� p��O�~J@�p�@�  ��G8�u��7%�A�((H� @�GN��?��LO$a�:P&˝f�6� &J��O�〒`F(���z�8�e�Pl	Y֐���	���`(1N ��	3�CZ2�"���GQo ����4�:�L��B d���@ɓ���Re*-p%	\Г�-���6aʜ.y		d��(��4s�	�a8t�f:�ҬAP���� 2YGo�QS�'AL�>DǌcLqA% Bo�\�X`M�A��@ dP�0����P��@P��UQ�� %�HGJҒ���(%H@  !�	   ,    H H �   ������x6G�f���oَ�諒�N�ny륔��r�i)���L�s*�K'�E3�U9�b |:����;���"�=������kɊ ���ٔ � ??[׃��U�U�֪|�|��{ڢ?��ꯝ���C���g�z��� �UsבS�v  ��U��6�Pb�}�����ܬ���U�Ul؋�� �����s֕7�_U��9�]3�V)�I����ۥ�Ų�۹L�j�׼��ӵ��3�36�f�ۛ�ԥ��� U [��0�S["sӕ��{إ"~@���g��,�J�����EH�g��� ?T7�d���iˆV�x]�{?�?Tɂ���?I�l&~C{�__,�I7�X~;��UUU���s����!>���>�n�̙�娯ϯ{?��� f3���  UUH�hO���ۥY�y�����ͤ�=�͢�̬Y�v���f��y�w2�ݖL�rY�v�ٕ���-x<6�V>�g��Դ��b����F�f��ϱ�Ҷ��@�]������E�_N�uf̙}͖���U�c�ܪR�xsގ������ߚ�����G�u��̧߯xՖ�浭�>�`,�RX�v!A����ݻ���:�d                                                                                                                                                                              � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ vH�b�!S�1B�J�(T�S���,]���A�\�>�f�́5jd����X�L�*���>@�0B�Q�S �� U����'�$�"\
���
��M[�A�K>P�!� �,	�>��X/����@��@ �<���&����"���` � \�@@��g	8� ����	g:A`�� =j+G�@��0@���o	bĖ�R�6,�W~���CI�^�F2�eZYц ���\����# @�#h�߂��W[y|�_Yb@ �'I ��K/ �Ă ����%`@ma��m$2J/m� -�b�ϕ�H��' �R�KԨ��7`�P&p@ $��d�| 9�AZ,)��z`���G���&����  ~c�Y@ x�g~0���F0Ɩ9p\���8B�� ���@6  �G7u�
7�ߣJpä4`�G(ڑ��� \ j~ a�@�g�x i�XL:(ļ� H�쳵:y�gnp��5���j�  ���4���^@eZ��
�¦�*���!��d.��:[�-�h���J U���6|�-\K��Ko0Tq�Fh,����֪n���k�( ���M���r��L(z��80�� /�\�	���+6o� 1�
%�pA����([�G�U�C���p 
4��R/�E�W`���\��@�4��e/��� PG ���M2 �vq�����p��3� �hʑ��by�g��W0���7��
^X"�� 0�$���A�j.]��T��x� @�� �1��z�Y�=Za�+T�
	_aDy�/}�=F`{�N ��E�O��ӗŠT�p{�w� l�=���'(�V�_A� @�F.9�z�^# (
*����������\ ��Z�������m/ z�7A����  �id)���g���9( p�H �rAI ��7<�09$��	 ��#��BZ:s�� �;<�* �
���od�G����\"@�,�t9�$H�:
�uc��P4G4ÀUG��E
	��"	p�3Q�<�����F�mS*�b�HE&��eDK ��`�5�TI>���u��!�  H0Sb�R� �����P0�C
`��;9����X�2��$�)35؈���.��_.2��f�  B�f H���
543�u�&Ʃ�s�Dx�@�I
I�1E������l̞A
���4pK� �@�Є8��H/�Pщ�S,��:�l��(M�JW�Җ��� !�	   ,    H H �   ������x5G�foٍ��֊諑�N�o{�M�s������i)t�)�I&�E�;3�U����������;�b��� |: � mɋ�ړ  �"�=[ׄ�٪|����� ����??U�U?� �U���X�w��zڣ�����oɊU��)�I ?d�z���W�x���|�qݏs۔���a�we������B,�I���;�p�ܴ�ݩ5�TU���ȭ���R�o|ڧ ���ݦ��ۥ缪涧뼇��o͋2�`M�j���Q�fC�`���-�Z;�^4�Q���3�_[$ ~>�۠�ڧ�ݻ��կ�έ��uԚ{ם`ׂ9�d��?����ڪ�ԕ����3�TA�_�ߥ(�K�ر���a�UUU����߯�׺���@�Z[΁��������f̙[��c�~��Ⴜ�3f3nք3�[3�RF�h�� f3x�� U T�o��P�lWO�s���^��.~EU��ɩ@�[8�\U�U&}B_ďB�]:�m>�f���?�?U�qf���F��_�x��cʃ-{?�@3�f>�d%�C�ڜ7�U��̌ݞA�\�ڜ�ޜ3�f���                                                                                                                                                                                                            � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ ����!=�T%G l������*\Z�  ǂ���"Ȧ�r�|ȳ�P1 ]����=|�`t)�=$H�!��!BL]���<�"D��X�!�����Z�;"����\�q.�L�@�:t��[`j >�����F�齒1��f# �6�ȴm�U���^�P�L���f�;n�VЗ��p�.+uB+�z�9� � ((�7�����2�`��^3 x�>������s�w ��\P�G}�wy�L�I t ����"��X6���AH@@(���WR�"X@6|�t!��A� Ѕ���1��	��VL�(1��\��`tP �� HAĒG�[�W�]vI��L�য়D�E�1p�,pX�s���%��	��� &Ę�/���� 4 ��K 1� \� #�Ġd1��e h�����	Jq��у �&k J6��w��x@��z��� ��Ft{l��"{A ��l���ډ�� Da���m��"k����>�����/ C�k0���ZߴD�.Hb\F_|����:n�J�� ��41F0���sЮ�b��FTp�P�l�#4��W�� ���/���6�s�\�( ��Q �pC}7�F#�� K��ép��U_��scq��(�0Bt'�A�@J3 F����Y�����;17��� f�7�Ƙ�y�'@ �XԜ��#.�+�r$䞂7��p�$�D�`�� ��� ��� ��z馋�{�L`��t�`"(Xh�|it����ƛQ��L8=����$o��j� �o�<�)�4`�g P�F<�an�{�B������ Ԃ[(����� ��@@ `�#o��*H�;/;�� �P
 � ��cD��gF�,8 >tDEE�h\�p ���<�\��,�q�����IM��H4c�� :�� �D�������E�@��X� h�"s�'`/(���t7	 	S(� ra4�я�9�c��i�ɉ~A# ��h�9��$��E�<���]���h�����& ��c � �������I	�h��iR%+�#�1� �W��hSj l P�U 2X��9Ib�@ x�	 �@oQ�!`9?Z3���ȸ	� ���/���:@Bt �T�<N�T �d�Z��a���g?��I 9��@ֹP�l 	�Q�C+�nq�� �HGJҒ�4  !�	   ,    H H �   ������y6G�f���nٌ�諑�M�nN�s������z�h(s�&�D,�K3�U���!}<��Ԣ��nʋ� � �;�ۓU�U:�b����ة  �|�?���γ��z١??�� ��g�y ?z��!�=����ǲb�|�����٬����ݬ��*�J�㦺��ZօnˋvٛP�o\ɃU��������X�v UU=�hI�kyפ �UsΏ'�H������2�P�Btݎ ^ـ0�SY�y5�a��U�v�������)�UC�^�ڙ��ٱ��!|>e���ݮ�ܥ�ޢQ�r�뺿��6�X�F��̦�7�VU��{ԙO�d3�3���������6�^|=f���Ԋ�UUU���㤊�D�\���f�f�����`�~�Ǩ?�?b�P�kQ�fb΁aȀ.�N���bȓ%�DN�v������<�ZE�^3�f5�[������ U S�yo��U�s!{9���)~EK�i���C�_D�^m�mY�}#�?�糙��N�q�ל�ޟ�ݪ�ٙ�ݫ�ظ��Ԫ��J�j�켝ܫ=�e������["WA���@u׉cۈa؁��U�U                                                                                                                                                                                                � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ r� C��!�R%� �`�RjA�0]V� ����
�<�C� 	6u>T ��P; �)� D U���Q
�M���S{=�� O��^j�Sj��#̞��k- �	3��6���*������ ��  =+0� �ϝ,� ��
&�SY��]bˎ}!�΢�:K� '+_�����fh�����cK�0�e�6i����ٟ<�x���Xg��Z��� ��˷@����
$�O@\��"߀�}W�� HQI�d Uh!w� �
������(9�������ɐ�
ng�Eh��E� o����(dn`�+� ��Tx 
(-�Aj9��ʰ��X�1D0��'U*�,����}yA�}@� |�� ����  �
�I'wD�A).�1�G6��H
,ʧ��\��D:  ��l� L��hwxi���%�������p���� �"k G6۬�qy����9@' ������N`��5+ÅH ��|����6y��P�mX�A���� ��m ,A��ߊ;���A)��.`Ip�d0�'���Jj�.61������z�'� ��F` D��ls-8l����� ���'|`�6�3d@lŻ� �/t��'`4�I�4`�� Hp$5��� �2��&����0P���eG=u�i?��Xa�p��:1��%@0�sDp�^��x~���%��� 3~8%��ɥ�(F�,N~�l7�	EW���sW�
 up���w��s�]x�F�z]p!F�������$���< �_�����~�|�P� �����C�����Q��F�ݑ�g��h���/  �
��ӻ�����
x@��a{��8 ��Z�A% 0���D;���c�h �`� &��hG�t�	~����n����z� `��s�־*�Ov���l#� �h�x���|�HI܁��'��J 9�/�H�6& `$��.P��Ld��Ɛ� \P@9H-��6���}�� F oЉs` P�Y��]̃GkA�	�TJ2@a�Y\���D~�t��!R�JBJ ���(`7�R`�IJx07�1��eX�G�S8�����,��˄ \���$$ț@��b�m���&E1oDlAbA�j�M�����;΄`��\@�	H ������ ��L�
C'��'UD�hDX�юz�� �HGJ҂ !�	   ,    H H �   ������y5F�en؍����֑�N�r������r�N�nh)+�K|� |:�;(�F��Ԩ���ۓ���"�=6�W � mʉX̃���??  �٨����ϳ��?�|���� ��U�U<�`zڢ7�\i�{����CU��S�j ?Q�w;�n�᪤� UU�ǰ�������0�Ox�|�ܧ������}�nٍ,�L��ѭ�����eل �Un̙6�T���Uځc�� U �D9�\U�U��U��"zCtِuՍ�ٕdׄإB�^�تV�vO�r��ٳ�����T�vV�tO�mF�d`�}��oʋ�Ɥ䧡�*�H%�C������K�t5�T�ܠ���ϯ�ܭ�ڡ�Ҵ#D�ޝ7�Zwԙb�~`�yb�~$�N��¥å"~@lϊx��iƅ���gˎD�f���7�`;�d  W��}�k���?<�g�͛�����3f3�ȱ��#}?UUU�謰绠汪����Ȼ��>�`��̆�">!~?a C�Z��� ��<�[��̡ں�߰Z�}@�^\�|^��̫߱L�n���0�Y�ޠ                                                                                                                                                                                                                     � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ *1BDȓ
��`��F ¤Is���
0]V4i%��H���DP�͜:���%���	h��B�G��F�H�t� �4ۀM~��]��K���Ep6��,�Դ�[P�,v00��q^g���HW�a�)�� g���v�@�z��X@	f� \�KA�
�%�a��-� ��:6<x�m`qY�B߾ۂ�&F-���b �����J�/�B����`".LZ���^[o�Dqפ+� &�\t���SPd�a% �C�p[.�� 0H�!>��S�� ���yg � C �.����8���B��B��P(3��@ap�]�P~g�TrpC 7p�� L� ��Uu|�#�QRiAw`� p���2 `�G
� @@�&�Ozg�P�s��dG0a
��g �P���"
g ��LG�!��c<�I�9`�d�Z(�x  �K
( � ��J��=v�r ����)q�z�F��$4�c�@8�,��)�� �Җ�k��`���( ���k��$�*e� �xԠ�,-�HX��qB���D��G{�����nT�FP�J�$Sp�c� �p� r0�!�p�������Yg&qlC��B5�ܫ�<�" $4 ?-dqЊ�p�`���D=u�z֙Xp����2�5�`��D�5h�� ������G�!��u�:�M�N���FS `���#�i��!P��-t�M+�q�lF�bc��A#���_�0�E�)�꼫(� ��� �W Z�޻�@��'� 6@�����GH��rzA��[�}F)�Bt�G�qN@=`\��'�7�z���&�q�� 0��@� c�'��+��  ����;���S� �_m� :Q���@k@Ac�ǿN c�_��Ց  �1c(�;t`K1��� ������#@8��Km�) �46܍F �K(�H�.6�jۡ�8���S����*  	�E��E�-� ����D�*��q!�!�HG:6��1 d��` ~0�  P��l@k�M!79Ǳ � �ȥIbђ P��X�2p�%b(I�&'�@�X��.���e0 .y�F����2��e$��'�� 0��"	>�A��#,E���	��@R���W�3P�X�2w ��ԉ>� �
D!Ɛ�D��?�*H흱H:�����6)*�\q�� �HGJҒ��  !�	   ,    H H �   ������y6G�foٍ����֑�O�r������r�N�oh)+�J|�&�E |:���5�V����;��ա�� � �٨�ړ���nɊ  "�=??�<�a�XՄ��U�U?�{�� ����{٢�C���h�}��� �Uoّ���Ǳrؔ ?U��W�w��R�j0�M'�E-�M$�G��<�lkʇ U ���[́��� L�kh׆yפU�x���9�^�ۘ��ۭʴu�{�ڨ�٦�����Ӗܪ8�\��Ӱ���E�������̴޴��$~C�䭦䶐ɔdׁ999���V�s\׀1�Tc�xP�o2�Sf�����������f�}O�q3f38�b���D�c��*~HA�^>�fU��C�k@�nH�m@�^u6���^�~]�x��Ԅ���ݙ��ڃӈ UU�繅ߝ�쾣汣�ȿ�ϝޫ���}=  f��;�Z ����wԙaӃUUU)�Y~ܢG�_3̙���;�c1�P���U�U�͛>�`f���⛖ʪ�宊���ƭݰ}B�ް�ٸ���"~>���}�                                                                                                                                                                                                                                       � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ ��0�Dȓ

����$G �XQ�`R���AA�3	������"n���� 	FH*��+���f`��d��4` �A	�	�� ����\� �I	Z�"``�j$���M8�ݠ(6 B���=# ��	�)���(=:o	+F(�C�Tf� 
� �^�vLA���` ���M`[��0(P@4�aG@%�e�.����@^�u�z!�j� �@ D�U�`����10��7wP&$0&q�R+�%��~��[PdA��ņE (�`n��	PЂ���I�.� �"�袆�i�cY��%�@)�.�"~?PG�� D< u����0B��F�g�`z�C 9x@� D�@Ё� <"^�sry$��h@ �D� Ny�� H���v���� �:('Vv���� �}���C�Zj)�= ��� Lц T�@��?lP�?0���z*�_  �F�)� �"k x�$u�%x�s�����mD�C$�m��8��h��h`�  �-}�~+o���\
�A��Z� 6�@���,��=�@�������k��JiÑ(�f�4q�${[������QN�\�D�4_�B) �n� ���P�ۼ@��	 �D@K�'}4�(� �j��F^ �B�	2�2C�E����4H�&ckTv����Wb5�F<��s/�Τd���5���s|U"�h0s��'>7l��xF[$*y���t�0��@��s_ �H��������Pp�_`�	m]�%���|�01 �\�EL� @�?�;S��_p *j� bt�=��0��qA�租QKO� ����M��p�T@߻�?����`�h�@ p�#JI �;F�D��h
r�%�Y�c<(�)�N -$�"*PA"�.�D���얮� �I�0�Č� ��HDA`g�O2F�Pǉ������p�i��@�Up� p�"g��(}�1���*� rp�|� ?��q�"�ǲ�q~�c i�7"����bF"�]�	�rs�Rrmx `�.�k�LiIp`�Z��"$#�P�G �-�XKP��裿 � ��e xC�b^�̥�6��t ��(�@� 2������n6S 8�\R� �����%.A? x�!
�����ǤDR�3�.Dz(lbO�B$��$jQ�Ч� �HGJҒ���	 !�	   ,    H H �   ������x6F�f��o؍��֑�R�s���O�pq┓��j*+�K"�={��;!|:������(�F6�W����ڒ ���� �   k̉{ڢ�٬���[ق����U�Uz������ ?)�I���U���B������S�y*�J(�J�����?��Ʈ =�c�᙭�͓�e�{sהm؈jچK�mU��3�O���罤�oʉ�C??���ܫ��� �U��4�[���fÄ[̀����ݝ*�I�إ�ۨ�ۨ�֪y۠إt܏X�t��� U ���e��t�Q�sU�U�� �3f3���H�p���N�plʍ-�P�꿟�߳ٽl��3�f���K�m���?�d�>����عaf��3�3q��
] W�i"|@H[:�Z�޲@�e UU�ܪx؞���nݙe�}�˭�⥎ʥ���e�~c�q4N�����̿�߰�Ġ�?��3�QY�t}�D�\� �_ʀ$HHڶ�!~<f̙��؟���۞<�]����߈̪@�]F�na�q�İe�U�N�p�ܠ}ޡZ�|���                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ �� �I fv@���Ɏ�HQ"�D�/)jP�*�O \�� h�9!
0+F�|��A�N d�&]�T��FD`0bD��>�$�t�A �|M� A���~�q��U�I ����v$�[`�g���0  �00`�.�Ϡ�6��@�:X�H�g@X���]��F�@�e" ��@\�  � ������2�x8��=�bβ���5� 
�[[޽�q�H]p!A�O��b 0����v!`\a	��2�������aǉ��. ��`�� ������g=@�lH� �@'�I�$�x@��h@�e@�<@ � p�I
`0�v8�Hb����*`�`�� J~)0	 X@(�:��eH������ `B�8 p�q��Hܔ��(� ���� ��G%� 	��a���.��
 x�Q�jPA;FX���j�ۅ�@��~x�e�df����
૯�j�ٰ���]��v�h�@�J�V�k�m6,�e���2+o�D�+�֦�k�'��A�� A �`. 誫/�v���2; �_p���&l���0�����aT�
g\m�B, Nx��E,(�`h�2'X�l�w@@�m�,� B5T���,70���a�F�-��vL =��k�����rK��0���J����7L oYo��z��|P}pC��`����`� Xۋ4 ���^ry%a�>���|�]B�8��Zn"�|�܊:�@�䕟M�# ���~�PZ)r���k�� �b�_����Ϟ����(  _�b_<�58��	%XN� ��zVH?�K0�cP����o�Y+�5��, ��PP�h���(B�
��,ͯ=����n�?�i�F�@@jw���~s��:p3Y`Lc<w@H�|jc�q�Ud�� �RA�@
K� `��#�)�f�
x�
�`�����
��#�D��'�ɋs���	�l{HTC���HP��u�	F`H"�,�,>� �E��G)v�9ɉ� '�@@`t�^�G(��it�c�/vi\�ʉ6P3>�P!� �Jvi��\N0�OH�%�,pH/Z�^�t�K�p�.��P�HY��J�n!� �#("���,K	�y�b�р�4�+<�<�,�)�7P�2�@l@�"A��83ч��3!$��2�8�(t�JB�{2DB�@0���̠�	�)(��F7�юz�� �H !�	   ,    H H �   ������y6G�fo؍����֔�Q�r���r㕓��j*Q�s,�Mz��;%�D���6�X���#�=�۔ �  |;�ꯩ���ج �����  ����zۤ���U�U���??���[݂��U�zU��{��?�*�J���U˂ ����ǰU��w׎��� ? �Uf�}p؉�B0�P+�I���զ�ީ�ޥnʈkȈA�_j���������Ñ��vإ���Z�x���m܊x٠/�K�֪�ݢR�s�Ȫ U O�r UUnɒR�p���R�m��ɛ��������s֏3�Xa�|sԖ,�M���mه ??!~@=�Z ����{ˤh��c�q��9�_3�f�D]$-|F���>�b���U�N�oq��S�|�ϫ���C�k��3�3���I�I�p�����J�t��·�^�yG�[0�`�仡�G�]�縠汪��'}@6�S���$�Kf���٧�қ�ڜ�ޞR�q����ޫ��Ԑ�3f3
Ze�{wݙUUUa�$HH���)�Ktˎ���޴�� eʂX�tr̥!x9~<                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ *�� �I &����ɍ xQ�R`�<����	
����&J�:w>�`�H�ʃSQ�6p*e�A���R,P��C���tk��f�&X���]c�:( e��ܾ�pc��۵[wA��O�@�����<������̑�"Q����b�s���V:T�� � �!'p�	��"�!�T
c �Yr���Ï#(�X�s�h�A���+M���/��u�($ �*�R \8����֯V Pp�[4 �D ����p���P�C��K�  I� ��
������@P@! �p~Hb��p�����0�� /����Lb�P�x� \����?|��!�=���,����Aـ� p�G
�  (�9&���� 6�f# ��QIOb���5�'�$J �D  !t�hL0��"ף������"h�� �})� +��Z����k�aw��ر*�w ��F�������:A	h����Ii�Tb,��.�췶�*j�:l�R �� x�� �<pn��^�Q�M��o��N�+��b�W��QI���0��Q0�k���E"(�Ch<�q.H01-q `�FL @�$��A	x�.�`�'�] ��F�	��pu�P��1�, �)q� � �G=���T]D1<�t]CY��4� �b9�E� �1p�5)<0 �r$ fH��ri�U�|Gt�Esw���" D�7��Qe _�r,�x�(@&��Ģ�.��z$P���TP�%&Lg~��Ψ�����)T�t���?X����� ��%�|��fXTP{	�c�QLVlP�b�@�YJ`;\\����o ����@�g��@uY����>���5p ����L�u�[�p
 �J���,�LAvѠpH �ML|��G|��̀��W %	 �$�À��������f�h� ��P 	��H�*Vm3���D�.��n` �$`	 �$# @'v`�*�ъ��_�����à| �Q�$�B|� ��
#vq2x@�6=�1���#�7�J���$�GVY��[�I`aEK�Q�[� ��d�tAq+.�PJK���@2`�KA�7Ȕ@@�Rl���l#*9�K( s�^�l��t�2��K� &��A<Ђ$�D`�11����:�B>�aJ�e�(�-C��d�d�l��s�0�LPρ�2��D'JъZ��ͨF !�	   ,    H H �   ������x5G�fp؍����֋�Q�sr㕓�����Q�r,�Li) |:{�&�E � ����ڐ"�>�٩4�V���  ��iɈ�����< ��������?����U�U��Ъ��??z٢z���B��*�KU�|[˅�Ƴ*�IU���� �Ulֈdك �� ?�ަ���jȉ������rڍ������R�r[���泬��>�a U ��xؖ��ö���F3�31�Vb�~إb�~���sӓyґ�٬������rԙb�~Q�s*�K+�I@�_R�x��۳�ՙ��N�mi��i��䰪֪�ݲ>�e UU������:�Sà $'{BB�Yf��!u3_�߻�����ť�΅͛O�oC�]U��;�\�˗.yH̙̞�������N�mF�l'bN}ڠ���S�{�柲��^�}7�W���b�u{��_�y�˩d��V�q��ډ�U�U�?>�_G�b%C/�N��6�W�ݟ3�f�İ�ޝ������׸^ր ??�䧔ޫU���ܮ�բmȚyؠlύ\ 7�U���0�`                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ N�� �I '��@c�I� �bӆ��\�����
܈d��@L8wFL�$�S�0�Q�(�)b*]���S�
)��P�N(�uk��W�|U`�.��d�����n��`EA��*V|7l�{] X� A��x1�@m�gDۭ��`�P7@ ���:Aю ���b��G��C�E?�����J �	N��gS+w��F�[L��C��y�ҿ6��k��!���������IpL��K��D $h�}�W@b�N8��i!�G��*X	<x\�8�Bjİ
x&� ��u(�X`��6�� -�! �`��q�`�3rX�5P^ 0� 8������ �� �P�� HB<p�p	 j�@ �b��&܂y�L9���
�4�,F�ɠ}���u<(/8ב�Y@|�f��L�A��b��3h��v�*���~
����i^�hZ�� ��2��&K+܅��Y ���1l� �춴F��y�@��^ �J� h�������u80&�Q `���~�l���B"IP�QI��p�t ���(��N���������&�3� �I "
���n�n�p�`�ɑ �k L �B,S��&���e K 6ܜ���)p[����B}�L	�N�|_X��F�-s�2}4�� �G..uu�|e`��AB��n�%tʑ' �r�y�h<����~�y 0� hѨ���vj(��(h��	Fe���� �y�M ;F4  ��3hB�Ⲁ�� }�
��߇<p����<��$
�V�`��5��!��V��D@��ա��2��F����g:�G��@�d@ pi#1AC��w? P� 4(�I ���H&��Ɇ	�
J�A`]`���Za����@�>AI� ��G��u�(�
K̓�g��a ���X}������D� c�A\`Jp �p�ˌbZ���h?0�1
 ��5	�b�/�L�H�La3w�!�((tAn;��H�Jކ ����(�G�M)1Y�*I��X)�>,�#�+��qDB%�`JM*���d`>0 ��Ad8"!iy�=�rI�Xe*P��DQ��%�hJhr:Yei :�A%�� MX�J�Y��Y�����E43�?�$$c'C�$�U���2�)w�ҟ���І:����D'ꐀ  !�	   ,    H H �   ������x5F�eo،��֊誒�R�ss�������S�s+�Ki( {:'�D�ڑ � |����6�V���#�=�;��ˍ۫�  ���hʆ�꯯�����?�����{٢ �� �CV�|*�H�ȯ??d�~��mȉZ�� ?[˅���{ӕ-�L{��j�����ک�٤U�UU��������۶ U ��� �U������ؗ���ᙬ֯�HhۇrԔvإv٠O�pU�U3�3U�xU�x UU;�gW�l�ٙ�գa�|���Q�pb�~P�o�����������������+�K+�V��լ�ɑ㡪޳��;�Yqُp܌��w̙3�Xh�|��0�`�� ��[�voӓ\�}a΅ < �����ݒ˭X�u��:�S��>�`���b�*}G���ɧ���_׀�̒��^ف���0�O${9/oO���!}<`�y�䞲�̮�Ĳ��}ޣ0�MD�[A�bS�}qⓡظ��.yHf��B�_B�j
XG�h~<<�[��ŚܪU���İ~�`?�bc�{%C ??���h�}                                                                                                                                                                                                                                 � H����*\Ȱ�Ç#J�H��ŋ3j�ȱ�Ǐ v@�$ {�3�$��, �J�a�`R��,�f�y�Cl$X�tE�<?	HB�T�	{ �唩2V�HP�M�K'������/�&P���
`�*j���@�m	� �HA��������/�x��e`�& 1\�.�Ϡ)4h�����$Y-^  �@�}`4�8 H\FR�Ǉ��[H��pƵ�Z��C��j�K��@��q�ZP���&��1�|���(H�h��"�@��˿>Ϲ��1�s.���%�_ H�B�G�
K,�\
8�gG��7��T@�} �*d`TL�UI5 Dk�H#䘣p�0�
�@Jn%M� o W�J��q�I@� 80�eR�` �ʂK�D��C<�cD  lu� �Y ���4*(��I� D�	 .x4�}��`y���<��+�R�Bsr TP~��`���HZJ�T��F��ʩ ���i <(bOvNg���J�'�� P��D���Z�p֓�I)��Tfp���.�l�����p�7��R � ����k+��m���fp����� 7�i�@@��. `��o�3["�f;�X���q��|l{� `�� d��	'l�A!�;2P`�qf4C 7�'���5�z39�� � �Ыt
4�5���80 vPiF�SW}5�_���G��E�-v	l�=G�����t�}%�z�� �J��w� 	����ӑ+bq��A�,�8�(|Є��
'��kE'�3P���p�E������;��c��}��/�AS>�C	w_� �i��'��T> ��k0���D�i�}���F�A�Ft��w���t�?@�TjA�槑�X���s��	hA" Х��D	���[S ��b� j@<�� ���F6���ī:���tfu�;Չ*�&6 `
 L��G�LK�2��h���a�@Ғ9� X,�;��^�8	�@+��'R)� �L��#$ �p,�X�0&��T� ��F6 D�#ЅR /4p@��?h {+�~pEAZRk P0 �mE'0y��h�8�@p@ʶH<���b�,§�@�&1 \�m� ��Xx�����.y��Ac�� 	�6�,h���"*��a)��AP���1��1���Tj�*gB8@�a.���%*L1,�x�s!X��
K��l��9́&t"�z�D'JъZ��ͨC ;
```

### `src/flows/rewards/assets/mine/offer-badge.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame">
<path id="Vector" d="M7.99994 14.6669C7.73327 14.6669 7.47772 14.6158 7.23327 14.5136C6.98883 14.4114 6.77327 14.2692 6.58661 14.0869C6.26216 13.7625 5.98439 13.5514 5.75327 13.4536C5.52216 13.3558 5.17105 13.3047 4.69994 13.3003C4.14439 13.3003 3.67105 13.1047 3.27994 12.7136C2.88883 12.3225 2.6955 11.8514 2.69994 11.3003C2.69994 10.8336 2.65105 10.4847 2.55327 10.2536C2.4555 10.0225 2.24439 9.74472 1.91994 9.42028C1.72883 9.22917 1.58439 9.01139 1.48661 8.76694C1.38883 8.5225 1.33772 8.26694 1.33327 8.00028C1.32883 7.73361 1.37994 7.47806 1.48661 7.23361C1.59327 6.98917 1.73772 6.77361 1.91994 6.58694C2.23994 6.2625 2.45105 5.98472 2.55327 5.75361C2.6555 5.5225 2.70439 5.17139 2.69994 4.70028C2.69994 4.14472 2.8955 3.67139 3.28661 3.28028C3.67772 2.88917 4.14883 2.69583 4.69994 2.70028C5.16661 2.70028 5.5155 2.65139 5.74661 2.55361C5.97772 2.45583 6.25772 2.24472 6.58661 1.92028C6.77772 1.72917 6.9955 1.58472 7.23994 1.48694C7.48439 1.38917 7.73772 1.33806 7.99994 1.33361C8.26216 1.32917 8.51772 1.37806 8.76661 1.48028C9.0155 1.5825 9.23105 1.72694 9.41327 1.91361C9.73772 2.23361 10.0155 2.44472 10.2466 2.54694C10.4777 2.64917 10.8266 2.69806 11.2933 2.69361C11.8488 2.69361 12.3222 2.88917 12.7133 3.28028C13.1044 3.67139 13.2999 4.14472 13.2999 4.70028C13.2999 5.16694 13.3488 5.51583 13.4466 5.74694C13.5444 5.97806 13.7555 6.25583 14.0799 6.58028C14.2711 6.76694 14.4155 6.9825 14.5133 7.22694C14.6111 7.47139 14.6622 7.72917 14.6666 8.00028C14.6711 8.27139 14.6222 8.52694 14.5199 8.76694C14.4177 9.00694 14.2733 9.22472 14.0866 9.42028C13.7666 9.74028 13.5555 10.0181 13.4533 10.2536C13.3511 10.4892 13.3022 10.8381 13.3066 11.3003C13.3066 11.8558 13.1111 12.3292 12.7199 12.7203C12.3288 13.1114 11.8555 13.3069 11.2999 13.3069C10.8333 13.3069 10.4844 13.3581 10.2533 13.4603C10.0222 13.5625 9.74439 13.7736 9.41994 14.0936C9.23327 14.2847 9.01772 14.4292 8.77327 14.5269C8.52883 14.6247 8.27105 14.6714 7.99994 14.6669ZM9.66661 10.6669C9.94661 10.6669 10.1822 10.5692 10.3733 10.3736C10.5644 10.1781 10.6622 9.9425 10.6666 9.66694C10.6711 9.39139 10.5733 9.15583 10.3733 8.96028C10.1733 8.76472 9.93772 8.66694 9.66661 8.66694C9.3955 8.66694 9.15994 8.76472 8.95994 8.96028C8.75994 9.15583 8.66216 9.39139 8.66661 9.66694C8.67105 9.9425 8.76883 10.1781 8.95994 10.3736C9.15105 10.5692 9.38661 10.6669 9.66661 10.6669ZM5.83327 10.1669C5.96661 10.3003 6.12216 10.3669 6.29994 10.3669C6.47772 10.3669 6.63327 10.3003 6.76661 10.1669L10.1666 6.78028C10.2999 6.64694 10.3666 6.48917 10.3666 6.30694C10.3666 6.12472 10.2999 5.96694 10.1666 5.83361C10.0333 5.70028 9.8755 5.63361 9.69327 5.63361C9.51105 5.63361 9.35327 5.70028 9.21994 5.83361L5.83327 9.23361C5.69994 9.36694 5.63327 9.5225 5.63327 9.70028C5.63327 9.87806 5.69994 10.0336 5.83327 10.1669ZM7.03994 7.04028C7.2355 6.84917 7.33327 6.61361 7.33327 6.33361C7.33327 6.05361 7.2355 5.81806 7.03994 5.62694C6.84439 5.43583 6.60883 5.33806 6.33327 5.33361C6.05772 5.32917 5.82216 5.42694 5.62661 5.62694C5.43105 5.82694 5.33327 6.0625 5.33327 6.33361C5.33327 6.60472 5.43105 6.84028 5.62661 7.04028C5.82216 7.24028 6.05772 7.33806 6.33327 7.33361C6.60883 7.32917 6.84439 7.23139 7.03994 7.04028Z" fill="white" style="fill:white;fill-opacity:1;"/>
</g>
</svg>
```

### `src/flows/rewards/assets/mine/rays.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="514.013" height="395.289" viewBox="0 0 514.013 395.289" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 1437256951">
<g id="Rectangle 34625086" opacity="0.1" filter="url(#filter0_f_0_180)">
<path d="M334.182 70.2L385.904 88.9042L267.113 358.58L253.007 353.478L334.182 70.2Z" fill="white" style="fill:white;fill-opacity:1;"/>
</g>
<g id="Rectangle 34625087" opacity="0.1" filter="url(#filter1_f_0_180)">
<path d="M438.943 119.2L479.813 156.006L268.208 361.089L257.061 351.051L438.943 119.2Z" fill="white" style="fill:white;fill-opacity:1;"/>
</g>
<g id="Rectangle 34625088" opacity="0.1" filter="url(#filter2_f_0_180)">
<path d="M179.83 70.2L128.109 88.9042L246.899 358.58L261.005 353.478L179.83 70.2Z" fill="white" style="fill:white;fill-opacity:1;"/>
</g>
<g id="Rectangle 34625089" opacity="0.1" filter="url(#filter3_f_0_180)">
<path d="M75.0698 119.2L34.2 156.006L245.805 361.089L256.951 351.051L75.0698 119.2Z" fill="white" style="fill:white;fill-opacity:1;"/>
</g>
<g id="Rectangle 34625085" opacity="0.1" filter="url(#filter4_f_0_180)">
<path d="M229.199 34.2H284.199L264.199 328.2H249.199L229.199 34.2Z" fill="white" style="fill:white;fill-opacity:1;"/>
</g>
</g>
<defs>
<filter id="filter0_f_0_180" x="218.807" y="36" width="201.296" height="356.78" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="17.1" result="effect1_foregroundBlur_0_180"/>
</filter>
<filter id="filter1_f_0_180" x="222.861" y="85" width="291.151" height="310.289" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="17.1" result="effect1_foregroundBlur_0_180"/>
</filter>
<filter id="filter2_f_0_180" x="93.9086" y="36" width="201.296" height="356.78" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="17.1" result="effect1_foregroundBlur_0_180"/>
</filter>
<filter id="filter3_f_0_180" x="6.55651e-07" y="85" width="291.151" height="310.289" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="17.1" result="effect1_foregroundBlur_0_180"/>
</filter>
<filter id="filter4_f_0_180" x="194.999" y="0" width="123.4" height="362.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="17.1" result="effect1_foregroundBlur_0_180"/>
</filter>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/squiggle.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="75.5092" height="8.52494" viewBox="0 0 75.5092 8.52494" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="Vector 6274" d="M8.02879 7.52494C3.56964 7.52494 -1.78155 4.88765 2.67779 3.64659C7.13713 2.40554 56.2508 0.840718 75.5003 1.01309" stroke-width="2" stroke="#B1E50E" style="stroke:#B1E50E;stroke:color(display-p3 0.6941 0.8980 0.0549);stroke-opacity:1;"/>
</svg>
```

### `src/flows/rewards/assets/mine/star-rule.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="310" height="12" viewBox="0 0 310 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame 2147225649">
<path id="Line 1729" d="M142 6L4.37114e-08 6" stroke="url(#paint0_linear_0_142)"/>
<path id="star" d="M155 12V12C154.998 8.68726 152.313 6.00234 149 6V6V6C152.313 5.99766 154.998 3.31274 155 0V0V0C155.002 3.31274 157.687 5.99766 161 6V6V6C157.687 6.00234 155.002 8.68726 155 12V12Z" fill="url(#paint1_linear_0_142)"/>
<path id="Line 1731" d="M168 6L310 6" stroke="url(#paint2_linear_0_142)"/>
</g>
<defs>
<linearGradient id="paint0_linear_0_142" x1="-21" y1="5.5" x2="142" y2="5" gradientUnits="userSpaceOnUse">
<stop stop-color="white" stop-opacity="0" style="stop-color:none;stop-opacity:0;"/>
<stop offset="1" stop-color="#DBDBDB" style="stop-color:#DBDBDB;stop-color:color(display-p3 0.8588 0.8588 0.8588);stop-opacity:1;"/>
</linearGradient>
<linearGradient id="paint1_linear_0_142" x1="155" y1="0" x2="155" y2="12" gradientUnits="userSpaceOnUse">
<stop stop-color="#161616" style="stop-color:#161616;stop-color:color(display-p3 0.0863 0.0863 0.0863);stop-opacity:1;"/>
<stop offset="1" stop-opacity="0.6" style="stop-color:black;stop-opacity:0.6;"/>
</linearGradient>
<linearGradient id="paint2_linear_0_142" x1="331" y1="5.5" x2="168" y2="5" gradientUnits="userSpaceOnUse">
<stop stop-color="white" stop-opacity="0" style="stop-color:none;stop-opacity:0;"/>
<stop offset="1" stop-color="#DBDBDB" style="stop-color:#DBDBDB;stop-color:color(display-p3 0.8588 0.8588 0.8588);stop-opacity:1;"/>
</linearGradient>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/star.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="star" d="M6 0V0C6.00234 3.31274 8.68726 5.99766 12 6V6V6C8.68726 6.00234 6.00234 8.68726 6 12V12V12C5.99766 8.68726 3.31274 6.00234 0 6V6V6C3.31274 5.99766 5.99766 3.31274 6 0V0Z" fill="url(#paint0_linear_0_120)"/>
<defs>
<linearGradient id="paint0_linear_0_120" x1="6" y1="21" x2="6" y2="-1.61795e-07" gradientUnits="userSpaceOnUse">
<stop stop-color="#779A0A" style="stop-color:#779A0A;stop-color:color(display-p3 0.4667 0.6039 0.0392);stop-opacity:1;"/>
<stop offset="1" stop-color="#B1E50E" style="stop-color:#B1E50E;stop-color:color(display-p3 0.6941 0.8980 0.0549);stop-opacity:1;"/>
</linearGradient>
</defs>
</svg>
```

### `src/flows/rewards/assets/mine/strike.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="42.9998" height="2.46738" viewBox="0 0 42.9998 2.46738" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="Line 1735" opacity="0.8" d="M0.0136434 1.55498L42.9862 0.912398" stroke-width="1.825" stroke="#455415" style="stroke:#455415;stroke:color(display-p3 0.2706 0.3294 0.0824);stroke-opacity:1;"/>
</svg>
```

### `src/flows/rewards/assets/mine/ticket-edge.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="292" height="182" viewBox="0 0 292 182" preserveAspectRatio="none"><defs><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86BE34"/><stop offset="1" stop-color="#557C22"/></linearGradient></defs><path transform="translate(-21.9 -21.9)" d="M295.65 21.9C305.729 21.9 313.9 30.0708 313.9 40.15V97.7027C308.104 100.752 304.152 106.82 304.152 113.81C304.152 120.8 308.104 126.868 313.9 129.918V185.65C313.9 195.729 305.729 203.9 295.65 203.9H40.15C30.0708 203.9 21.9 195.729 21.9 185.65V130.352C28.1747 127.473 32.5317 121.15 32.5318 113.81C32.5318 106.471 28.175 100.146 21.9 97.2672V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H295.65Z" fill="url(#e)" stroke="#8CC21E" stroke-width="1"/></svg>
```

### `src/flows/rewards/assets/mine/ticket-shape.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="292" height="182" viewBox="0 0 292 182" preserveAspectRatio="none"><path transform="translate(-21.9 -21.9)" d="M295.65 21.9C305.729 21.9 313.9 30.0708 313.9 40.15V97.7027C308.104 100.752 304.152 106.82 304.152 113.81C304.152 120.8 308.104 126.868 313.9 129.918V185.65C313.9 195.729 305.729 203.9 295.65 203.9H40.15C30.0708 203.9 21.9 195.729 21.9 185.65V130.352C28.1747 127.473 32.5317 121.15 32.5318 113.81C32.5318 106.471 28.175 100.146 21.9 97.2672V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H295.65Z" fill="#000"/></svg>
```

### `src/flows/rewards/assets/mine/ticket.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="335.8" height="225.8" viewBox="0 0 335.8 225.8" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="Subtract" filter="url(#filter0_d_0_198)">
<use xlink:href="#stroke0_0_198" fill="#D9D9D9" style="fill:#D9D9D9;fill:color(display-p3 0.8510 0.8510 0.8510);fill-opacity:1;"/>
<use xlink:href="#stroke0_0_198" fill="url(#paint0_linear_0_198)"/>
<mask id="stroke1_0_198" fill="white">
<use xlink:href="#stroke0_0_198"/>
</mask>
<path d="M295.65 21.9C305.729 21.9 313.9 30.0708 313.9 40.15V97.7027C308.104 100.752 304.152 106.82 304.152 113.81C304.152 120.8 308.104 126.868 313.9 129.918V185.65C313.9 195.729 305.729 203.9 295.65 203.9H40.15C30.0708 203.9 21.9 195.729 21.9 185.65V130.352C28.1747 127.473 32.5317 121.15 32.5318 113.81C32.5318 106.471 28.175 100.146 21.9 97.2672V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H295.65Z" stroke-width="1.825" stroke="#A1E600" style="stroke:#A1E600;stroke:color(display-p3 0.6314 0.9020 0.0000);stroke-opacity:1;" mask="url(#stroke1_0_198)"/>
</g>
<defs>
<filter id="filter0_d_0_198" x="0" y="0" width="335.8" height="225.8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="10.95"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_198"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_198" result="shape"/>
</filter>
<linearGradient id="paint0_linear_0_198" x1="167.9" y1="21.8999" x2="167.9" y2="203.9" gradientUnits="userSpaceOnUse">
<stop stop-color="white" style="stop-color:white;stop-opacity:1;"/>
<stop offset="1" stop-color="#A9DD7C" style="stop-color:#A9DD7C;stop-color:color(display-p3 0.6627 0.8667 0.4863);stop-opacity:1;"/>
</linearGradient>
<path id="stroke0_0_198" d="M295.65 21.9C305.729 21.9 313.9 30.0708 313.9 40.15V97.7027C308.104 100.752 304.152 106.82 304.152 113.81C304.152 120.8 308.104 126.868 313.9 129.918V185.65C313.9 195.729 305.729 203.9 295.65 203.9H40.15C30.0708 203.9 21.9 195.729 21.9 185.65V130.352C28.1747 127.473 32.5317 121.15 32.5318 113.81C32.5318 106.471 28.175 100.146 21.9 97.2672V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H295.65Z"/>
</defs>
</svg>
```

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
  "waiver.notEarned": "Not earned yet. Add money to get it",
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
  "order.notEarned": "Add money to earn the brokerage waiver.",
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
  "layout.heroSub": "on your next {orders} orders — other brokers charge {per} on each",
  "mine.eyebrowFree": "Claim your reward",
  "mine.eyebrowWaiver": "Brokerage plan for you",
  "mine.kicker": "Brokerage reward for you",
  "mine.titlePre": "Your next",
  "mine.titleOrders": "{orders} orders",
  "mine.titlePost": "are on us",
  "mine.validTag": "Valid till {date}",
  "mine.brokerage": "brokerage",
  "mine.payPre": "Brokerage you pay on next",
  "mine.perOrder": "/ order",
  "mine.youSave": "You will save",
  "mine.offer": "Limited time offer just for you",
  "mine.perOrderLabel": "Brokerage per order",
  "mine.offerTag": "Offer for you",
  "mine.saveEvery": "Save {amount} on every order",
  "mine.creditLine": "Save extra {share}% off with Brokerage credits",
  "mine.creditsIncluded": "Brokerage credits included",
  "mine.perOrderSave": "per order",
  "mine.howTitle": "Brokerage Savings",
  "mine.howOk": "Okay",
  "mine.howOpen": "How brokerage saving works",
  "mine.activeTitle": "Your brokerage plan is active right now",
  "mine.kyc": "Complete your KYC",
  "mine.perOrderSub": "{amount} per order",
  "mine.howLemonn": "Lemonn Brokerage",
  "mine.howDiscount": "Brokerage waiver discount",
  "mine.howCreditPre": "{share}%",
  "mine.howCreditPost": "off as per your brokerage credit",
  "mine.howNet": "Net brokerage",
  "mine.howOthers": "Other Brokers",
  "mine.howSave": "(Savings {amount})",
  "mine.howNetSave": "(Savings {amount} per order)",
  "mine.doneTitle": "Brokerage Plan is active",
  "mine.doneSub": "Complete KYC now to use brokerage savings",
  "mine.redirecting": "Redirecting you to KYC",
  "mine.redirectProgress": "Opening KYC",
  "mine.unwrapping": "Unwrapping\nthe best brokerage plan for you"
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

import { useInrJourney, type InrJourney } from '../../shared/userStatus'
import { DISCOUNTED_ORDERS, offerDefault } from '../../shared/data/brokerageOffer'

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

/** The welcome card in the user's own design (Figma 515, 9 Dec): brokerage per order on the offer, against the usual ₹20. */
export const offerPerOrder = 15

/** The waiver, second iteration (Figma 530, 9 Dec): a lower brokerage per order, with brokerage credits included that
 *  pay a further share of it. ₹5 instead of ₹20; credits pay 25% (₹1.25) → you pay ₹3.75 and save ₹16.25 an order. */
export const creditPlan = {
  perOrder: 5,
  creditShare: 0.25,
  credits: 10_000,
  validTill: '31 Mar 2027',
  validTillShort: '31st Mar’27',
}
export const creditPerOrder = creditPlan.perOrder * creditPlan.creditShare
export const creditYouPay = creditPlan.perOrder - creditPerOrder
/** The saving per order as the design shows it (Figma 530: "You will save ₹17.5 per order"). FLAG: ₹20 − ₹3.75 is
 *  ₹16.25 — the design's figure is kept on the welcome as asked (9 Dec); the ⓘ sheet still works it out from the plan. */
export const creditSaveShown = 17.5

/** Reward 2: the brokerage waiver. */
export const waiver = {
  total: 10_000,
  /** Share of each order's brokerage it pays. */
  share: 0.5,
  used: 140,
  validTill: '31 Mar 2027',
  /** The short form on the pass's tag (the user's designs, 9 Dec). */
  validTillShort: '31st Mar’27',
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

/**
 * The balances the Brokerage page and the order charges sheet show, by where the user is (9 Dec: the app's ₹ journey,
 * useInrJourney). Before the first deposit (KYC pending, ₹0) the waiver is not earned yet: ₹0, nothing used, no
 * orders. Right after the first deposit it is the reward just credited: ₹5,000 (the offer's amount) covering the 1,000
 * discounted orders, none used. With money (funded) or trades (trading) it is the sample above. The free orders and
 * the recent uses are the user's own orders: used / listed only once they trade.
 */
export type RewardBalances = {
  freeUsed: number
  freeLeft: number
  freeSaved: number
  /** Share of the free orders used, %. */
  usedPct: number
  waiverTotal: number
  waiverUsed: number
  waiverLeft: number
  /** Orders the waiver still covers. */
  waiverOrders: number
  /** Share of the waiver used, %: 100 when there is none (an empty bar). */
  waiverPct: number
  /** Has the waiver been credited yet? */
  waiverEarned: boolean
  recent: RewardUse[]
}

export function balancesFor(journey: InrJourney): RewardBalances {
  const trading = journey === 'trading'
  const freeUsed = trading ? freeOrders.used : 0
  const earned = journey !== 'kyc' && journey !== 'noMoney'
  const total = journey === 'credited' ? offerDefault : earned ? waiver.total : 0
  const used = journey === 'credited' ? 0 : earned ? waiver.used : 0
  const left = total - used
  return {
    freeUsed,
    freeLeft: freeOrders.total - freeUsed,
    freeSaved: freeUsed * BROKERAGE.lemonn,
    usedPct: (freeUsed / freeOrders.total) * 100,
    waiverTotal: total,
    waiverUsed: used,
    waiverLeft: left,
    waiverOrders: journey === 'credited' ? DISCOUNTED_ORDERS : Math.floor(left / waiverPerOrder),
    waiverPct: total ? (used / total) * 100 : 100,
    waiverEarned: earned,
    recent: trading ? recent : [],
  }
}
export const useRewardBalances = () => balancesFor(useInrJourney())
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
import { MyDesigns } from './screens/MyDesigns'
import type { Reward } from './screens/Welcome'

const VERSION = { id: 'version', default: 'v1' }
const REWARD = { id: 'reward', default: 'free' }
const REPLAY = { id: 'replay', default: '0' }

/** The welcome for the reward picked in the panel (or beside the phone): the final version, V3 from the user's own
 *  designs with the Apple Card folder (9 Dec). The other welcomes (the one built here, D1, D2, V3's other envelopes)
 *  and their settings are archived: their code stays in screens/Welcome.tsx and screens/MyDesigns.tsx. */
function WelcomePage({ go }: { go: Go }) {
  const reward = useFlowOption('rewards', REWARD.id, REWARD.default) as Reward
  // Replay (settings / beside the phone): each tap stores a new value; the new key plays the welcome again from the start.
  const replay = useFlowOption('rewards', REPLAY.id, REPLAY.default)
  return <MyDesigns key={`${reward}-${replay}`} design="v3" reward={reward} v3Envelope="folder" onClose={() => go('rewards-02')} onStart={() => go('kyc-01')} />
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
    { id: REPLAY.id, label: 'Replay welcome', group: 'Welcome reward', picker: 'replay', values: [], default: REPLAY.default, floatOn: ['rewards-01'],
      // On a phone: a floating Replay button on the welcome (the CEO link presents it, 9 Dec).
      quickSwitch: { on: ['rewards-01'], spot: { side: 'left', y: 0.835 } } },
    {
      id: REWARD.id,
      label: 'Reward',
      group: 'Welcome reward',
      values: [
        { value: 'free', label: 'Brokerage savings' }, // ₹15 an order instead of ₹20
        { value: 'waiver', label: 'Brokerage credits' }, // ₹5 an order + ₹10,000 brokerage credits
      ],
      default: REWARD.default,
      floatOn: ['rewards-01'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
      quickSwitch: { on: ['rewards-01'], values: [{ value: 'free', label: 'Brokerage savings', short: 'Savings' }, { value: 'waiver', label: 'Brokerage credits', short: 'Credits' }], spot: { side: 'right', y: 0.835 } },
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
    { id: 'rewards-01', name: 'Welcome reward (first login)', figma: '', badge: 'new', note: 'Final version (9 Dec): the user\'s design V3 with the Apple Card folder, for the reward given (setting Reward: ₹0 brokerage · Brokerage credits; on a phone a floating switch, plus Replay). The closed folder rises in with "Unwrapping best brokerage offer for you…" under it, waits ~2 s, opens; the ticket (showing ₹20) comes out to its place, the page comes in, ₹20 is struck and the new price lands. Claim now → the success screen (Figma 4375:27030): the ticket shrinks to the middle with a tick, "Brokerage Plan is active", "Redirecting you to KYC" with a 4 s loader → KYC (kyc-01). See README, My designs.', render: (go) => <WelcomePage go={go} /> },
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
import { BROKERAGE, compare, freeOrders, useRewardBalances, waiverPerOrder } from '../data'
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
  const { freeLeft, freeUsed, usedPct, waiverLeft, waiverEarned } = useRewardBalances()
  return (
    <Stack gap="24">
      <article className={`${styles.pass} ${styles.passDark}`} aria-label={t('free.label')}>
        <span className={styles.passLabel}>{t('free.label')}</span>
        <span className={styles.passHero}>{t('free.amount')}<span className={styles.passUnit}>{t('free.unit')}</span></span>
        <span className={styles.passMeta}>{t('free.left', { left: freeLeft, total: freeOrders.total })} · {t('free.worth', { worth: rupees(freeOrders.worth) })}</span>
        <ProgressBar value={usedPct} label={t('free.progress')} valueText={t('free.progressText', { used: freeUsed, total: freeOrders.total })} className={styles.passBar} />
      </article>
      <article className={styles.pass} aria-label={t('waiver.label')}>
        <span className={styles.passLabelDim}>{t('waiver.label')}</span>
        <span className={styles.passAmount}>{rupees(waiverLeft)}</span>
        <span className={styles.passMetaDim}>{t('waiver.ruleShort')} · {waiverEarned ? t('waiver.after') : t('waiver.notEarned')}</span>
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
  const { freeLeft, waiverLeft, waiverEarned } = useRewardBalances()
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
          <span className={styles.listEnd}><strong>{rupees(waiverLeft)}</strong><span>{waiverEarned ? t('waiver.after') : t('waiver.notEarned')}</span></span>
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
  const { freeLeft, waiverLeft } = useRewardBalances()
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
  const { freeLeft, waiverLeft } = useRewardBalances()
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
  const { freeLeft, freeUsed, waiverLeft, waiverUsed, waiverTotal, waiverPct, waiverOrders, waiverEarned } = useRewardBalances()
  return (
    <Stack gap="32">
      <section className={styles.meter} aria-label={t('free.label')}>
        <div className={styles.meterHead}>
          <Stat label={t('free.label')} value={<>{freeLeft}<span className={styles.statSmall}> {t('free.leftOf', { total: freeOrders.total })}</span></>} />
          <span className={styles.chip}>{t('free.amount')} {t('free.unit')}</span>
        </div>
        <div className={styles.dots} role="img" aria-label={t('free.progressText', { used: freeUsed, total: freeOrders.total })}>
          {Array.from({ length: freeOrders.total }, (_, i) => <span key={i} className={styles.dot} data-used={i < freeUsed || undefined} />)}
        </div>
      </section>
      <section className={styles.meter} aria-label={t('waiver.label')}>
        <div className={styles.meterHead}>
          <Stat label={t('waiver.label')} value={rupees(waiverLeft)} />
          <span className={styles.chipDim}>{t('waiver.ruleShort')}</span>
        </div>
        <ProgressBar value={100 - waiverPct} size="md" status="success" label={t('waiver.progress')} valueText={t('waiver.progressText', { used: rupees(waiverUsed), total: rupees(waiverTotal) })} />
        <span className={styles.meterFoot}>{t('waiver.covers', { orders: waiverOrders })} · {waiverEarned ? t('waiver.after') : t('waiver.notEarned')}</span>
      </section>
      <p className={styles.compareLine}>{t('compare.inline', { orders: compare.orders, lemonn: rupees(compare.lemonn), others: rupees(compare.others) })}</p>
    </Stack>
  )
}

// ── V6 · Stacked passes ── Wallet's stack: the two rewards as cards stacked one over the other — the free orders in
// front, the waiver's edge showing behind it ("next"). A tap brings the one behind to the front.
function V6() {
  const { freeLeft, waiverLeft, waiverEarned } = useRewardBalances()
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
      <span className={styles.passMetaDim}>{t('waiver.ruleShort')} · {waiverEarned ? t('waiver.after') : t('waiver.notEarned')}</span>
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
  const { freeLeft, freeSaved, waiverLeft } = useRewardBalances()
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
  const { freeLeft, waiverLeft } = useRewardBalances()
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
  const { recent } = useRewardBalances()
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
        {recent.length > 0 && <section className={styles.recent} aria-label={t('recent.title')}>
          <h2 className={styles.overline}>{t('recent.title')}</h2>
          <ul className={styles.recentList}>
            {recent.map((r) => (
              <li key={r.id} className={styles.recentRow}>
                <span className={styles.listMain}><strong>{r.name}</strong><span>{r.time}</span></span>
                <span className={styles.recentTag}><Icon icon={r.by === 'free' ? msCheck : msLock} size={16} />{r.by === 'free' ? t('recent.free') : t('recent.waiver', { amount: rupees(r.covered) })}</span>
              </li>
            ))}
          </ul>
        </section>}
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

### `src/flows/rewards/screens/MyDesigns.module.css`

```css
/* The user's own welcome designs (Figma "My designs", 9 Dec): D1 Dark hero (frames 511 · 515), D2 Light hero (514 · 516).
   Sizes are Figma's 360 frame in L3 spacing; the hero art is the Figma export (assets/mine).
   Load timeline (ms): hero 0–700 · eyebrow / heading 250–800 · ticket swings in 300–1100 · figure counts 600–1500 ·
   tag pops 1000 · sheen 1150–1950 · strike draws 1300 · title + squiggle 1150–1800 · card rises 1300 · figures count
   1400–2300 · saving slides in 1700 · offer line 1600. Then idle: rays breathe, stars twinkle, the ticket floats. */

.screen.screen {
  /* On the screen, not the page: the hero (in the header slot) and the dock use them too. */
  --ease-out: var(--l3-motion-easing-decelerate);
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* a small overshoot for things that land. L3 gap: no spring easing. */
  --apple: cubic-bezier(0.32, 0.72, 0, 1); /* long, soft deceleration (iOS sheets). L3 gap: no such easing. */
  isolation: isolate;
}

.page {
  --tilt: 0deg; /* flat, no tilt (design ask, 9 Dec) */
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 var(--l3-spacing-20);
  text-align: center;
}

.page[data-design='light'] {
  padding-top: var(--l3-spacing-08);
}

/* ---- Header: see-through over the hero (edge to edge) ---- */
.bar.bar {
  position: relative;
  padding-top: var(--os-inset-top, 0px);
  background: transparent;
  box-shadow: none;
}

/* ---- The heroes (behind the header and the page) ----
   Figma's 360-wide frame scaled to this width, like the ticket: the hero keeps Figma's 360 × 351 proportion and every
   piece sits at its Figma position and size in Figma pixels × --hu (100cqi / 360). (Positioned in % of a fixed-height
   box before, the top glows sat lower than Figma at 392 wide and lit the top too much — design ask, 9 Dec.) */
.darkHero,
.lightHero {
  position: absolute;
  inset: 0 0 auto;
  z-index: -1;
  container-type: inline-size;
  aspect-ratio: 360 / 351;
  /* Pinned to the header, not to the top of the screen: Figma's frame has a 32 status bar + the 48 header above the
     content (80 of 360 wide = 22.22 % of the width). On a real phone the status bar is outside the page (no
     --os-inset-top), so the hero moves up with the content instead of the content sliding up over its curve. (A
     margin's % is of the width.) */
  margin-top: calc(var(--os-inset-top, 0px) + var(--l3-size-48) - 22.222%);
  pointer-events: none;
  /* The colour the phone's own status bar takes over this screen (preview app mode reads it). */
  --status-fill: var(--l3-base-neutral-charcoal-900);
}

.darkHero > img,
.lightHero > img {
  --hu: calc(100cqi / 360);
  position: absolute;
  display: block;
  max-width: none;
  left: calc(var(--x) * var(--hu));
  top: calc(var(--y) * var(--hu));
  width: calc(var(--w) * var(--hu));
  height: calc(var(--h) * var(--hu));
}

.darkHero {
  overflow: hidden; /* Figma: the panel frame clips its glows */
  animation: heroDrop 700ms var(--l3-motion-easing-decelerate) both;
}

.darkPanel { --x: 0; --y: 0; --w: 360; --h: 351; }

/* The lime haze over the curved foot (Figma Ellipse 6857, blurred; its export has 154.2 of blur round it). */
.curveGlow {
  --x: -138.2; --y: 216.8; --w: 637.4; --h: 386.4;
  animation: fadeIn 900ms 300ms var(--l3-motion-easing-standard) both, breathe 5s 1.2s ease-in-out infinite alternate;
}

/* The two soft lights over the top (Figma Ellipse 6858 white · 6859 grey). */
.darkGlowA { --x: -235.2; --y: -676.2; --w: 804.4; --h: 804.4; }
.darkGlowB { --x: -229.2; --y: -646.2; --w: 804.4; --h: 804.4; }

.darkGlowA,
.darkGlowB {
  animation: fadeIn 1000ms 150ms var(--l3-motion-easing-standard) both;
}

/* The rays (Figma Group 1437256951): fan in from the top, then breathe. */
.rays {
  --x: -79.2; --y: -66.2; --w: 514; --h: 395.3;
  transform-origin: 50% 10%;
  animation: raysIn 1100ms 200ms var(--ease-out) both, raysSway 7s 1.3s ease-in-out infinite alternate;
}

/* ---- D2 · the light hero: two lime glows at the top ---- */
.lightHero {
  overflow: visible;
}

.lightGlowA { --x: -163.5; --y: -363.5; --w: 498; --h: 498; }
.lightGlowB { --x: -135.2; --y: -666.2; --w: 804.4; --h: 804.4; animation-delay: 120ms; }

.lightGlowA,
.lightGlowB {
  animation: bloom 1100ms var(--ease-out) both;
}

/* ---- D1 eyebrow: ✦ CLAIM YOUR REWARD ✦ ---- */
.eyebrow {
  display: flex;
  align-items: center;
  gap: var(--l3-spacing-08);
  margin: 0;
  font: var(--l3-text-label-12);
  letter-spacing: 0.29em; /* Figma 3.5 at 12 */
  text-transform: uppercase;
  color: var(--l3-base-hue-brand-lemonn-200);
  white-space: nowrap;
  animation: eyebrowIn 800ms 250ms var(--ease-out) both;
}

.star {
  width: var(--l3-size-12);
  height: var(--l3-size-12);
  rotate: 180deg;
  animation: twinkle 2.4s var(--tw, 0ms) ease-in-out infinite;
}

/* ---- D2 heading ---- */
.head {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  width: calc(var(--l3-size-128) * 2 - var(--l3-spacing-16)); /* Figma 239: the title breaks after "100 orders" */
}

.kicker {
  font: var(--l3-text-label-14);
  letter-spacing: 0.07em; /* Figma 1 at 14 */
  color: var(--l3-content-secondary);
  animation: riseIn 600ms 150ms var(--ease-out) both;
}

.title {
  margin: 0;
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
  animation: riseIn 700ms 280ms var(--ease-out) both;
}

.title strong {
  font-weight: inherit;
}

/* ---- The ticket ----
   Figma's 292 × 182 box, scaled with the screen: 292 of the 320 content width (91.25 %). Everything on it sits where
   Figma has it, in Figma pixels × --u (one Figma pixel at this width: 100cqi / 292) — measured with the tilt undone. */
.ticketWrap {
  position: relative;
  container-type: inline-size;
  margin-top: var(--l3-spacing-32);
  width: 91.25%;
  aspect-ratio: 292 / 182;
  flex: none;
  rotate: var(--tilt);
  /* From the middle of the screen, it swipes up into place, fading in (design ask, 9 Dec). */
  animation: ticketIn 850ms 300ms var(--spring) both;
}

.page[data-design='light'] .ticketWrap {
  animation-delay: 450ms;
}

/* The 3D body: sits flat (no tilt, no sway — design ask, 9 Dec); the shine still follows the pointer. */
.tilt3d {
  --u: calc(100cqi / 292);
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform: perspective(calc(900 * var(--u))) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform var(--l3-motion-duration-medium) var(--ease-out);
}

/* The shadow under the card: its shape, blurred, set back and down. The blur sits on a wrapper round the masked shape
   (a mask is applied after a filter on the same element, which would cut the blur back to a hard edge). */
.tShadow {
  position: absolute;
  inset: 0;
  filter: blur(calc(16 * var(--u)));
  transform: translateZ(calc(-20 * var(--u))) translateY(calc(16 * var(--u))) scale(0.9);
  opacity: 0.55;
  pointer-events: none;
}

.tShadowShape {
  position: absolute;
  inset: 0;
  mask-size: 100% 100%;
  -webkit-mask-size: 100% 100%;
  mask-repeat: no-repeat;
  -webkit-mask-repeat: no-repeat;
  background: color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 60%, transparent);
}

/* Thickness: the outline in a deeper lime, stacked behind the face, 1.5 Figma pixels apart (12 deep). */
.tEdge {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: translateZ(calc(var(--i) * var(--u) * -1.5));
  pointer-events: none;
}

/* The notched pass art (Figma Subtract): drawn with its shadow, 21.9 around the box. */
.ticketArt {
  position: absolute;
  inset: -12.03% -7.5%;
  width: 115%;
  height: 124.06%;
  max-width: none;
  transform: translateZ(0);
  pointer-events: none;
}

/* Light on the face, masked to the ticket's shape. */
.tFx {
  position: absolute;
  inset: 0;
  mask-size: 100% 100%;
  -webkit-mask-size: 100% 100%;
  mask-repeat: no-repeat;
  -webkit-mask-repeat: no-repeat;
  transform: translateZ(calc(0.5 * var(--u)));
  pointer-events: none;
}

/* The shimmer: a bright band gliding diagonally across, forever, slowly — white light on lime. */
.holo {
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg,
    transparent 30%,
    color-mix(in srgb, var(--l3-base-hue-brand-lemonn-200) 35%, transparent) 42%,
    color-mix(in srgb, var(--l3-base-neutral-white-base) 75%, transparent) 50%,
    color-mix(in srgb, var(--l3-base-hue-brand-lemonn-200) 35%, transparent) 58%,
    transparent 70%);
  background-size: 300% 100%;
  mix-blend-mode: soft-light;
  animation: holo 5.5s 2s linear infinite;
}

/* Where the pointer is, the face catches the light. */
.shine {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at var(--mx, 20%) var(--my, 0%),
    color-mix(in srgb, var(--l3-base-neutral-white-base) 45%, transparent), transparent 70%);
  mix-blend-mode: soft-light;
}

.sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 35%,
    color-mix(in srgb, var(--l3-base-neutral-white-base) 70%, transparent) 50%, transparent 65%);
  background-size: 250% 100%;
  background-position: 120% 0;
  opacity: 0;
  animation: sheen 900ms 1150ms var(--l3-motion-easing-standard) both;
}

/* The content, lifted off the face so it parallaxes as the card tilts. Figma positions (tilt undone), in --u. */
.ticket {
  position: absolute;
  inset: 0;
  color: var(--l3-base-hue-brand-lemonn-900);
  text-align: left;
  transform: translateZ(calc(6 * var(--u))); /* lifted only a little: more and the text is drawn soft */
  pointer-events: none;
}

.ticket > * {
  position: absolute;
  white-space: nowrap;
  /* Pressed into the lime: a light lip under each line. */
  text-shadow: 0 calc(1 * var(--u)) 0 color-mix(in srgb, var(--l3-base-neutral-white-base) 45%, transparent);
}

.tLabel {
  left: calc(24 * var(--u));
  top: calc(20 * var(--u));
  font: var(--l3-text-label-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
  opacity: 0.8;
}

/* Figma "L3: Tags" on the ticket (91.25 % of L3's): a full pill 18.25 high, 9.125 type on 10.95, the dark lime. Set
   through the L3 Tag's own size variables. Waiver: 1.825 + 3.65 each side; the free card's "Offer for you": a 16 % badge,
   1.825 gap, 2 left / 6 right. */
.ticket .tTag.tTag {
  /* .ticket in front: L3 Tag's own size rule (.tag[data-size]) ties with two classes, and then load order decides. */
  --tag-height: calc(18.25 * var(--u));
  --tag-padding-inline: calc(1.825 * var(--u));
  --tag-label-padding: calc(3.65 * var(--u));
  --tag-icon-size: calc(16 * var(--u));
  right: calc(20 * var(--u));
  top: calc(18 * var(--u));
  width: max-content;
  max-width: none;
  border-radius: var(--l3-radius-full); /* Figma: a full pill */
  white-space: nowrap;
  background: var(--l3-base-hue-brand-lemonn-900);
  color: var(--l3-base-neutral-white-base);
  text-shadow: none;
  animation: pop 500ms 1000ms var(--spring) both;
}

.ticket .tTag.tTag span {
  display: flex;
  align-items: center;
  font-size: calc(9.125 * var(--u));
  line-height: calc(10.95 * var(--u));
  white-space: nowrap;
}

/* The tag's parts sit centred in its 18.25 height (Figma: badge at 1.125, label box at 3.625). */
.ticket .tTag.tTag {
  display: inline-flex;
  align-items: center;
  height: calc(18.25 * var(--u));
  min-height: 0;
}

.ticket .tOffer.tOffer {
  --tag-label-padding: 0;
  gap: calc(1.825 * var(--u));
  padding: 0 calc(6 * var(--u)) 0 calc(2 * var(--u));
}

.tBig {
  left: calc(24 * var(--u));
  top: calc(40 * var(--u));
  font: var(--l3-text-heading-36);
  font-size: calc(48 * var(--u));
  line-height: calc(65.7 * var(--u));
  text-shadow:
    0 calc(1 * var(--u)) 0 color-mix(in srgb, var(--l3-base-neutral-white-base) 55%, transparent),
    0 calc(-1 * var(--u)) 0 color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 25%, transparent);
  animation: land 650ms 1950ms var(--spring) both;
}

.tWas {
  left: calc(var(--wx) * var(--u)); /* after ₹15 (515: 108) / ₹5 (530: 87) */
  top: calc(69 * var(--u));
  font: var(--l3-text-heading-20);
  font-size: calc(20 * var(--u));
  line-height: calc(26 * var(--u));
  opacity: 0.8;
  transform-origin: left top;
  /* ₹20 first, at the price's place and size (48, 2.4 ×); struck through; then smaller, to the right, to its place. */
  animation: wasIntro 1500ms 650ms both;
}

/* The strike through ₹20 (Figma Line 1735, −17°), drawn left to right. */
.tStrike {
  position: absolute;
  left: 0;
  top: 50%;
  width: calc(43 * var(--u));
  height: auto;
  max-width: none;
  rotate: -14deg;
  clip-path: inset(0 100% 0 0);
  animation: draw 350ms 1000ms var(--l3-motion-easing-standard) forwards;
}

.tLine {
  left: calc(24 * var(--u));
  top: calc(104 * var(--u));
  font: var(--l3-text-label-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
  color: var(--l3-content-primary);
  opacity: 0.8;
  animation: riseIn 500ms 950ms var(--ease-out) both;
}

.ticketWrap[data-reward='waiver'] .tLine {
  color: inherit; /* 530: in the dark lime */
}

.tRule {
  left: calc(24 * var(--u));
  right: calc(20 * var(--u));
  top: calc(140 * var(--u));
  height: 1px;
  background: color-mix(in srgb, var(--l3-base-neutral-charcoal-900) 10%, transparent);
  transform-origin: left;
  animation: grow 600ms 1050ms var(--ease-out) both;
}

/* The foot: 10.95 type (Figma, at 91.25 %), the amounts bold. */
.tFoot {
  left: calc(24 * var(--u));
  top: calc(151.5 * var(--u));
  font: var(--l3-text-label-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
  animation: riseIn 500ms 1150ms var(--ease-out) both;
}

.ticketWrap[data-reward='waiver'] .tFoot {
  opacity: 0.8;
}

.tFootAmount {
  right: calc(19 * var(--u));
  top: calc(152 * var(--u));
  font: var(--l3-text-heading-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
  animation: riseIn 500ms 1150ms var(--ease-out) both;
}

/* Figma: the % badge, 16 at the tag's 91.25 %. */
.tBadge {
  display: block;
  width: calc(16 * var(--u));
  height: calc(16 * var(--u));
}

/* ---- Confetti in the card's colours, bursting from behind it as it lands ---- */
.confetti {
  --u: calc(100cqi / 292);
  /* …and in front of it once the pieces are clear of it, so they fall over it instead of vanishing behind it. */
  animation: confFront 1ms 1350ms step-end both;
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: -1; /* from behind the card… */
  width: 0;
  height: 0;
  pointer-events: none;
}

.bit {
  position: absolute;
  left: 0;
  top: 0;
  opacity: 0;
  /* Sideways: thrown out fast, slowing smoothly all the way (no stop and restart). Fades only at the very end. */
  animation:
    confX 2600ms calc(950ms + var(--cd)) cubic-bezier(0.12, 0.75, 0.3, 1) both,
    confFade 2600ms calc(950ms + var(--cd)) linear both;
}

.page[data-design='light'] .bit {
  animation-delay: calc(1100ms + var(--cd));
}

.piece {
  position: absolute;
  left: calc(-3 * var(--u));
  top: calc(-5 * var(--u));
  display: block;
  width: calc(6 * var(--u));
  height: calc(10 * var(--u));
  border-radius: calc(1.5 * var(--u));
  /* Up to the top of the throw, then down under gravity; spinning all the way; a paper flutter. */
  animation:
    confY 2600ms calc(950ms + var(--cd)) both,
    confSpin 2600ms calc(950ms + var(--cd)) linear both,
    confFlutter var(--fl) calc(950ms + var(--cd)) ease-in-out infinite alternate;
}

.page[data-design='light'] .piece {
  animation-delay: calc(1100ms + var(--cd));
}

.piece[data-shape='dot'] {
  width: calc(7 * var(--u));
  height: calc(7 * var(--u));
  border-radius: var(--l3-radius-full);
}

.piece[data-shape='strip'] {
  width: calc(3.5 * var(--u));
  height: calc(13 * var(--u));
}

/* The card's gradient (white → lime), its lime edge, and the pale lime in between. */
.piece[data-tone='0'] { background: linear-gradient(var(--l3-base-neutral-white-base), var(--l3-base-hue-brand-lemonn-300)); }
.piece[data-tone='1'] { background: linear-gradient(var(--l3-base-hue-brand-lemonn-100), var(--l3-base-hue-brand-lemonn-400)); }
.piece[data-tone='2'] { background: var(--l3-base-hue-brand-lemonn-500); }
.piece[data-tone='3'] { background: linear-gradient(var(--l3-base-hue-brand-lemonn-50), var(--l3-base-hue-brand-lemonn-200)); }

/* ---- D2: the ✦ rule under the ticket ---- */
.starRule {
  margin-top: var(--l3-spacing-24);
  width: calc(100% - var(--l3-spacing-12) / 2);
  height: var(--l3-size-12);
  animation: grow 700ms 1050ms var(--ease-out) both;
}

/* ---- Brokerage you pay on next 100 orders ---- */
.compare {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--l3-spacing-24);
  align-self: stretch;
  margin-top: calc(var(--l3-spacing-64) + var(--l3-spacing-16));
}

.page[data-design='light'] .compare {
  margin-top: var(--l3-spacing-16);
}

.payTitle {
  margin: 0;
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
  white-space: nowrap;
  animation: riseIn 600ms 1150ms var(--ease-out) both;
}

.payOrders {
  position: relative;
  font: var(--l3-text-heading-14);
}

/* The lime squiggle under "100 orders" (Figma Vector 6274), drawn left to right. */
.squiggle {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(var(--l3-spacing-08) * -1);
  width: 100%;
  height: var(--l3-size-08);
  clip-path: inset(0 100% 0 0);
  animation: draw 550ms 1450ms var(--l3-motion-easing-standard) forwards;
}

.card {
  position: relative;
  box-sizing: border-box;
  align-self: stretch;
  border: 1px solid var(--l3-border-intense);
  border-radius: var(--l3-radius-12);
  background: var(--l3-surface-primary);
  box-shadow: var(--l3-elevation-soft, none);
  overflow: hidden;
  animation: cardIn 700ms 1300ms var(--spring) both;
}

.cols {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: var(--l3-spacing-16) var(--l3-spacing-12) var(--l3-spacing-06, 6px);
}

.col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--l3-spacing-08);
}

.card[data-reward='waiver'] .col {
  gap: var(--l3-spacing-10, 10px);
}

.colName {
  font: var(--l3-text-label-12);
  letter-spacing: 0.08em; /* Figma 1 at 12 */
  text-transform: uppercase;
  color: var(--l3-content-secondary);
}

.col[data-side='lemonn'] .colName {
  font: var(--l3-text-heading-12);
  letter-spacing: 0.08em;
  color: var(--l3-content-primary);
}

.colFig {
  color: var(--l3-content-secondary);
  white-space: nowrap;
}

.colFig strong {
  font: var(--l3-text-heading-20);
  font-weight: 650; /* Figma: other brokers' figure is SemiBold */
  font-variant-numeric: tabular-nums;
}

.col[data-side='lemonn'] .colFig {
  color: var(--l3-content-primary);
}

.col[data-side='lemonn'] .colFig strong {
  font-weight: var(--l3-text-heading-20-weight);
}

.colSub {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

.per {
  font: var(--l3-text-label-12);
}

.colRule {
  width: 1px;
  height: calc(var(--l3-size-48) + var(--l3-spacing-02, 2px));
  background: var(--l3-border-intense);
}

/* The saving strip, with a notch pointing up at Lemonn's column. */
.strip {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--l3-spacing-08);
  margin: var(--l3-spacing-08) 0 0;
  padding: var(--l3-spacing-08) var(--l3-spacing-16);
  background: var(--l3-surface-secondary);
  font: var(--l3-text-label-12);
  color: var(--l3-content-primary);
  white-space: nowrap;
  animation: stripIn 600ms 1700ms var(--ease-out) both;
}

.card[data-design='light'] .strip {
  background: color-mix(in srgb, var(--l3-surface-secondary) 50%, var(--l3-surface-primary));
  color: var(--l3-content-secondary);
}

.strip::before {
  content: '';
  position: absolute;
  top: calc(var(--l3-spacing-04) * -1);
  left: 21%;
  width: var(--l3-size-08);
  height: var(--l3-size-08);
  background: inherit;
  border-radius: var(--l3-radius-02);
  rotate: 45deg;
}

.strip[data-notch='end']::before {
  left: auto;
  right: 24%;
}

.money {
  width: var(--l3-size-24);
  height: var(--l3-size-24);
  animation: moneyIn 700ms 1850ms var(--spring) both;
}

.win {
  font: var(--l3-text-heading-12);
  color: var(--l3-content-accent-success-default);
  font-variant-numeric: tabular-nums;
}

/* ---- The dock: 🔥 offer line + Claim now ---- */
.offer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--l3-spacing-04);
  margin: 0;
  font: var(--l3-text-label-12);
  color: var(--l3-content-primary);
  animation: riseIn 500ms 1600ms var(--ease-out) both;
}

.fire {
  width: var(--l3-size-20);
  height: var(--l3-size-20);
  transform-origin: 50% 90%;
  animation: flicker 1.6s 1.6s ease-in-out infinite;
}

/* ---- The stage: the ticket, and on Claim now the classic envelope it goes into ---- */
.stage {
  position: relative;
  display: flex;
  justify-content: center;
  align-self: stretch;
  margin-top: var(--l3-spacing-32);
}

.stage .ticketWrap {
  z-index: 2;
  margin-top: 0;
}

/* Inside the envelope the card casts no shadow of its own. */
.page[data-claimed] .tShadow {
  transition: opacity 400ms var(--l3-motion-easing-standard);
  opacity: 0;
}

/* Claim now: the card straightens, shrinks and slides down into the pocket (150–850 ms). */
.page[data-claimed] .ticketWrap {
  /* One continuous move (Apple-like): straighten + shrink while gliding to the middle, hover over the open envelope,
     then slide down into it. */
  animation: tuckIn 1400ms both;
}

/* The card's own tilt and sway ease out to flat (no snap). */
.page[data-claimed] .tilt3d {
  animation: none;
  rotate: none;
  transform: perspective(calc(900 * var(--u))) rotateX(0deg) rotateY(0deg);
  transition: rotate 700ms var(--apple), transform 700ms var(--apple);
  pointer-events: none;
}

/* The envelope: ivory paper (the classic V flap), the size of the card shrunk into it. It leans back in 3D. */
.env {
  position: absolute;
  left: 9%;
  top: 14%;
  width: 82%;
  height: 92%;
  /* 3D: the envelope leans back a little, like it's lying on a table in front of you. */
  transform: perspective(1000px) rotateX(10deg);
  transform-origin: 50% 50%;
  animation: envIn 700ms 200ms var(--apple) both;
}

/* The paper's light: highlight, shade, the top of the bottom flap, and the inside of the flap. */
.pHi { stop-color: var(--l3-base-neutral-white-base); }
.pLo { stop-color: var(--l3-base-neutral-charcoal-100); }
.pTop { stop-color: var(--l3-base-neutral-charcoal-50); }
.pIn { stop-color: var(--l3-base-neutral-charcoal-200); }

/* The inside, behind the card: darker, with depth at the top (an inner shadow under the opening). */
.envBack {
  z-index: 1;
  border-radius: var(--l3-radius-08);
  background: linear-gradient(to bottom, var(--l3-base-neutral-charcoal-200), var(--l3-base-neutral-charcoal-100) 60%);
  box-shadow:
    inset 0 var(--l3-spacing-16) var(--l3-spacing-16) calc(var(--l3-spacing-08) * -1) color-mix(in srgb, var(--l3-base-neutral-black-base) 22%, transparent),
    0 0 0 1px var(--l3-border-intense),
    0 var(--l3-spacing-12) var(--l3-spacing-24) calc(var(--l3-spacing-12) * -1) color-mix(in srgb, var(--l3-base-neutral-black-base) 18%, transparent);
}

.envFront {
  z-index: 3;
  overflow: visible;
}

.crease {
  fill: none;
  stroke: color-mix(in srgb, var(--l3-base-neutral-black-base) 18%, transparent);
  stroke-width: 3;
}

/* A thin highlight along a folded edge: light catching the paper's edge. */
.edgeHi {
  fill: none;
  stroke: var(--l3-base-neutral-white-base);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  opacity: 0.9;
}

.flapShadow {
  fill: color-mix(in srgb, var(--l3-base-neutral-black-base) 16%, transparent);
  opacity: 0;
  animation: fadeIn 400ms 1850ms var(--l3-motion-easing-standard) forwards;
}

/* The top flap: open (folded up, behind the card) until the card is in, then it folds down over the pocket. The
   wrapper leans with the envelope and changes layer half way; the hinge folds in real 3D, showing the flap's inside
   while it's open and its paper outside once it's past upright. */
.envFlap {
  height: 54%;
  /* Same lean as the rest of the envelope, about the envelope's centre (this box is its top 54 %). */
  transform-origin: 50% 92.6%;
  animation: envIn 700ms 200ms var(--apple) both, flapLayer 900ms 1400ms step-end both;
}

.envHinge {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform-origin: 50% 0;
  /* Starts a touch past upright (falling back), then folds closed and lands softly. */
  animation: flapClose 900ms 1400ms both;
}

.flapOut,
.flapIn {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
}

.flapIn {
  transform: rotateX(180deg);
}

/* The seal: a light green circle swells out from behind, the green disc presses on, the tick draws left to right. */
.seal,
.sealHalo {
  position: absolute;
  z-index: 5;
  left: 50%;
  top: calc(14% + 92% * 0.54);
  border-radius: var(--l3-radius-full);
  translate: -50% -50%;
}

.sealHalo {
  width: var(--l3-size-64);
  height: var(--l3-size-64);
  background: var(--l3-surface-accent-success-light);
  animation:
    haloOut 700ms 2050ms var(--apple) both,
    haloPulse 2.4s 2800ms ease-in-out infinite;
}

.seal {
  z-index: 6;
  display: grid;
  place-items: center;
  width: var(--l3-size-40);
  height: var(--l3-size-40);
  background:
    radial-gradient(circle at 35% 28%, color-mix(in srgb, var(--l3-base-neutral-white-base) 28%, transparent), transparent 55%),
    var(--l3-surface-accent-success-default); /* L3 success (design ask, 9 Dec) */
  color: var(--l3-base-neutral-white-base);
  box-shadow: inset 0 -2px 3px color-mix(in srgb, var(--l3-base-neutral-black-base) 18%, transparent);
  animation: sealIn 550ms 2100ms var(--spring) both;
}

.tick {
  display: grid;
  clip-path: inset(0 100% 0 0);
  animation: draw 380ms 2450ms var(--l3-motion-easing-decelerate) forwards;
}

/* After the claim: "Your brokerage plan is active right now" — over the top of the page (the old heading fades out
   under it), on the green wash, once the envelope is sealed. */
.activeTitle {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(86% + var(--l3-spacing-24)); /* 24 above the envelope's top edge */
  margin: 0;
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
  text-align: center;
  animation: riseIn 600ms 2150ms var(--ease-out) both;
}

/* Claim now, step 1 (0–600 ms): everything but the card goes — the eyebrow / heading, the ✦ rule, the comparison —
   and the card moves down to the middle of the screen (measured, an inline translate). The dark top gives way to the green wash. */
.page[data-claimed] > :is(.eyebrow, .head, .starRule, .compare) {
  animation: fadeOut 350ms var(--l3-motion-easing-standard) both;
  pointer-events: none;
}

.page[data-claimed] .stage {
  /* The move to the middle (its distance set by the screen as an inline translate). No sway or bounce once sealed:
     the heading and the envelope stay still (design ask, 9 Dec). */
  transition: translate 800ms var(--apple);
}

.darkHero[data-claimed] {
  animation: fadeOut 600ms var(--l3-motion-easing-standard) both;
}

/* Complete your KYC comes in once the envelope is sealed. */
.kycBtn {
  animation: riseIn 400ms 2200ms var(--ease-out) both;
}

/* ---- The waiver's saving strip: the ⓘ on the right opens how the saving works ---- */
.stripText {
  flex: 1;
  text-align: left;
}

.info.info {
  margin: calc(var(--l3-spacing-08) * -1) calc(var(--l3-spacing-08) * -1) calc(var(--l3-spacing-08) * -1) 0;
  color: var(--l3-content-secondary);
}

/* ---- The ⓘ sheet (Figma 528 "Brokerage Savings") ---- */
.how {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-12);
}

.howRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: var(--l3-text-label-12);
  color: var(--l3-content-primary);
}

/* A row's label with its saving under it, in success green (Figma 528). */
.howLabel {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-04);
}

.howNet .howLabel {
  gap: 0;
}

.howSave {
  font: var(--l3-text-label-12);
  color: var(--l3-content-accent-success-default);
}

.howRow:has(.howLabel) {
  align-items: flex-start;
}

.howValue {
  font: var(--l3-text-label-14);
}

.howOff {
  font: var(--l3-text-heading-14);
  color: var(--l3-content-accent-success-default);
}

.howRule {
  border-top: 1px dashed var(--l3-border-intense);
}

/* "25% off as per your brokerage credit": light success strip, notched up at the discount above it. */
.howNote {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--l3-spacing-04);
  margin: calc(var(--l3-spacing-08) * -1) 0 0;
  padding: var(--l3-spacing-12) var(--l3-spacing-12) var(--l3-spacing-08);
  border-radius: var(--l3-radius-08);
  background: var(--l3-surface-accent-success-light);
  font: var(--l3-text-label-12);
  color: var(--l3-content-primary);
}

.howNote::before {
  content: '';
  position: absolute;
  top: calc(var(--l3-spacing-04) * -1);
  left: var(--l3-spacing-48);
  width: var(--l3-size-08);
  height: var(--l3-size-08);
  background: inherit;
  border-radius: var(--l3-radius-02);
  rotate: 45deg;
}

.howMoney {
  width: var(--l3-size-16);
  height: var(--l3-size-16);
}

.howNet {
  font: var(--l3-text-heading-16);
}

/* ---- Keyframes ---- */
/* The whole panel slides down, its curved foot visible from the first frame (a wipe showed a straight edge first —
   design ask, 9 Dec). */
@keyframes heroDrop { from { translate: 0 -100%; } to { translate: 0 0; } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes breathe { from { opacity: 0.75; } to { opacity: 1; } }
@keyframes bloom { from { opacity: 0; scale: 0.6; } to { scale: 1; } }
@keyframes raysIn { from { opacity: 0; scale: 0.6 0.4; } to { opacity: 1; scale: 1; } }
@keyframes raysSway { from { rotate: -2.5deg; opacity: 0.85; } to { rotate: 2.5deg; opacity: 1; } }
@keyframes eyebrowIn { from { opacity: 0; letter-spacing: 0.6em; } to { opacity: 1; } }
@keyframes riseIn { from { opacity: 0; translate: 0 var(--l3-spacing-08); } to { opacity: 1; translate: 0 0; } }
@keyframes twinkle { 0%, 100% { scale: 1; opacity: 1; } 50% { scale: 0.55; opacity: 0.6; rotate: 270deg; } }
@keyframes ticketIn {
  0% { opacity: 0; translate: 0 calc(var(--l3-size-128) * 1.4); rotate: 0deg; scale: 0.9; }
  45% { opacity: 1; }
  100% { opacity: 1; translate: 0 0; rotate: var(--tilt); scale: 1; }
}
@keyframes confX { from { translate: 0 0; } to { translate: calc(var(--dx) * var(--u) * 1.2) 0; } }
@keyframes confFade { 0% { opacity: 0; } 4% { opacity: 1; } 72% { opacity: 1; } 100% { opacity: 0; } }
@keyframes confY {
  0% { translate: 0 0; animation-timing-function: cubic-bezier(0.2, 0.8, 0.4, 1); } /* up, slowing */
  28% { translate: 0 calc(var(--dy) * var(--u)); animation-timing-function: cubic-bezier(0.45, 0, 0.8, 0.6); } /* then falling */
  100% { translate: 0 calc((var(--dy) + 190) * var(--u)); }
}
@keyframes confSpin { from { rotate: 0deg; } to { rotate: calc(var(--spin) * 2); } }
@keyframes confFlutter { from { scale: 1 1; } to { scale: 0.25 1; } }
@keyframes confFront { to { z-index: 1; } }
@keyframes wasIntro {
  0% { opacity: 0; transform: translate(calc((24 - var(--wx)) * var(--u)), calc(-27 * var(--u))) scale(2.4); }
  12% { opacity: 1; transform: translate(calc((24 - var(--wx)) * var(--u)), calc(-27 * var(--u))) scale(2.4); animation-timing-function: var(--l3-motion-easing-standard); }
  52% { opacity: 1; transform: translate(calc((24 - var(--wx)) * var(--u)), calc(-27 * var(--u))) scale(2.4); animation-timing-function: cubic-bezier(0.5, 0, 0.2, 1); }
  100% { opacity: 0.8; transform: translate(0, 0) scale(1); }
}
@keyframes tuckIn {
  0% { rotate: var(--tilt); translate: 0 0; scale: 1; animation-timing-function: var(--apple); }
  57% { rotate: 0deg; translate: 0 -38%; scale: 0.8; animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  100% { rotate: 0deg; translate: 0 12%; scale: 0.8; }
}
@keyframes envIn { from { opacity: 0; translate: 0 var(--l3-spacing-16); scale: 0.94; } to { opacity: 1; translate: 0 0; scale: 1; } }
@keyframes flapClose {
  0% { transform: perspective(700px) rotateX(180deg); animation-timing-function: cubic-bezier(0.55, 0, 0.6, 1); }
  45% { transform: perspective(700px) rotateX(95deg); animation-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1); }
  85% { transform: perspective(700px) rotateX(-4deg); animation-timing-function: ease-out; }
  100% { transform: perspective(700px) rotateX(0deg); }
}
@keyframes haloOut { from { opacity: 0; scale: 0.4; } to { opacity: 1; scale: 1; } }
@keyframes haloPulse { 0%, 100% { scale: 1; opacity: 1; } 50% { scale: 1.12; opacity: 0.75; } }
@keyframes flapLayer { 0% { z-index: 1; } 42% { z-index: 4; } 100% { z-index: 4; } }
@keyframes sealIn { 0% { opacity: 0; scale: 0.3; } 100% { opacity: 1; scale: 1; } }
@keyframes fadeOut { to { opacity: 0; } }
@keyframes holo { from { background-position: 100% 0; } to { background-position: -50% 0; } }
@keyframes sheen { 0% { opacity: 1; background-position: 120% 0; } 99% { opacity: 1; } 100% { opacity: 0; background-position: -20% 0; } }
@keyframes pop { from { opacity: 0; scale: 0.3; } to { opacity: 1; scale: 1; } }
@keyframes land { 0% { opacity: 0; translate: 0 calc(var(--l3-spacing-12) * -1); scale: 1.15; } 100% { opacity: 1; translate: 0 0; scale: 1; } }
@keyframes draw { to { clip-path: inset(0 0 0 0); } }
@keyframes grow { from { scale: 0 1; opacity: 0; } to { scale: 1 1; opacity: 1; } }
@keyframes cardIn { from { opacity: 0; translate: 0 var(--l3-spacing-24); scale: 0.97; } to { opacity: 1; translate: 0 0; scale: 1; } }
@keyframes stripIn { from { opacity: 0; translate: 0 calc(var(--l3-spacing-08) * -1); } to { opacity: 1; translate: 0 0; } }
@keyframes moneyIn { 0% { opacity: 0; scale: 0.2; rotate: -40deg; } 100% { opacity: 1; scale: 1; rotate: 0deg; } }
@keyframes flicker { 0%, 100% { scale: 1 1; } 30% { scale: 0.94 1.08; } 60% { scale: 1.04 0.96; } }
/* ---- V3: the reverse order — the envelope opens and the ticket comes out first (design ask, 9 Dec) ----
   While the envelope waits and opens (.hold on the screen, 0–3900 ms) every other animation on the screen is held at its start
   (the hero above the screen, the eyebrow, confetti, the dock all waiting); as the ticket flies up out of the envelope
   the hold lifts and the page plays its load animation from there. The ticket's own content is there from the start
   (no figures animating in on it). Three envelopes (setting "V3 envelope"): classic V flap, Apple Card folder, Apple
   white sleeve, and (the default) black with a green shade as the user's reference — each with a green glow inside its
   edges and a wax % seal on the flap's tip that lifts away with the flap (it doesn't break).
   0–800 the envelope rises from the bottom, tipping up in 3D · it waits closed, "Unwrapping best brokerage offer for
   you…" under it (--wait, 2.05 s) · then, each time + --wait: 950–1600 the flap opens, taking the seal with it ·
   1400–2900 the ticket comes out and goes to its place while the envelope sinks and fades (1400–2300) · 1850 the page
   starts. */
.hold *,
.hold *::before,
.hold *::after {
  animation-play-state: paused !important;
}

.page[data-intro] {
  /* The envelope's box in the stage (% of its width / height): the classic size by default; the Apple Card folder is
     Figma 4375:27904's 226 × 140, centred (of the 320 × 182 stage). */
  --envLeft: 9%;
  --envRight: 91%;
  --envTop: 14%;
  --envBottom: 106%;
  /* How long the closed envelope waits before it opens, "Unwrapping best brokerage offer for you…" under it (the user:
     opening straight away was too jarring, 9 Dec). Every V3 time after the rise is shifted by it. */
  --wait: 2050ms;
}

.hold :is(.env, .envFlap, .envHinge, .flapShadow, .ticketWrap, .fHinge, .tWas, .tStrike, .tBig, .unwrap, .unwrapDot, .unwrapStar) {
  animation-play-state: running !important;
}

/* The ticket's content is on it as it comes out (no load animation), except the price: it comes out showing ₹20, big,
   where the new price goes; once the ticket is in its place ₹20 is struck through (2650), shrinks to its place
   (3050–3850) and the new price lands (3650). */
.page[data-intro] .ticket :not(.tWas, .tStrike, .tBig),
.page[data-intro] .ticket :not(.tWas, .tStrike, .tBig)::before,
.page[data-intro] .ticket :not(.tWas, .tStrike, .tBig)::after {
  animation: none !important;
}

.page[data-intro] .tWas {
  animation: wasOut 800ms calc(3050ms + var(--wait)) cubic-bezier(0.5, 0, 0.2, 1) both;
}

.page[data-intro] .tStrike {
  animation: draw 350ms calc(2650ms + var(--wait)) var(--l3-motion-easing-standard) forwards;
}

.page[data-intro] .tBig {
  animation: land 650ms calc(3650ms + var(--wait)) var(--spring) both;
}

@keyframes wasOut {
  from { opacity: 1; transform: translate(calc((24 - var(--wx)) * var(--u)), calc(-27 * var(--u))) scale(2.4); }
  to { opacity: 0.8; transform: translate(0, 0) scale(1); }
}

/* The envelope, in the middle of the screen (--envY: its distance from the ticket's place, set by the screen), leaning
   back more than the claim's (a real 3D lie). It rises from the bottom of the screen tipped further back, and settles. */
.page[data-intro='folder'] {
  --envLeft: 14.7%;
  --envRight: 85.3%;
  --envTop: 11.5%;
  --envBottom: 88.5%;
}

.page[data-intro]:not([data-claimed]) .env {
  left: var(--envLeft);
  width: calc(var(--envRight) - var(--envLeft));
  top: calc(var(--envTop) + var(--envY, 0px));
  height: calc(var(--envBottom) - var(--envTop));
  transform: perspective(900px) rotateX(16deg);
  animation: envRise 800ms var(--apple) both, envDrop 900ms calc(1400ms + var(--wait)) cubic-bezier(0.4, 0, 0.6, 1) forwards;
}

/* (The V flap keeps its 54 % of the envelope's height.) */
.page[data-intro]:not([data-claimed]) .envFlap {
  height: calc((var(--envBottom) - var(--envTop)) * 0.54);
}

/* 950–1550: the flap (or the folder's cover) opens — over the pocket while it's down, behind the card once past
   upright. */
.page[data-intro]:not([data-claimed]) :is(.envFlap, .fCover) {
  animation: envRise 800ms var(--apple) both, flapLayerOpen 650ms calc(950ms + var(--wait)) step-end both, envDrop 900ms calc(1400ms + var(--wait)) cubic-bezier(0.4, 0, 0.6, 1) forwards;
}

.page[data-intro]:not([data-claimed]) :is(.envHinge, .fHinge) {
  animation: flapOpen 650ms calc(950ms + var(--wait)) both;
}

.page[data-intro]:not([data-claimed]) .flapShadow {
  opacity: 1;
  animation: fadeOut 250ms calc(950ms + var(--wait)) var(--l3-motion-easing-standard) forwards;
}

/* The ticket waits inside (shown once the envelope has landed over it), then comes out (a Web Animation set by the
   screen, with the measured distance: one continuous move, slow out of the pocket, easing into place). */
.page[data-intro]:not([data-claimed]) .ticketWrap {
  animation: fadeIn 150ms 800ms var(--l3-motion-easing-standard) both;
}

/* The dock comes in with the page. */
.dockIntro {
  animation: riseIn 500ms 700ms var(--ease-out) both;
}

/* Green in the paper: white highlights, the shade and the folds in pale lime, a lime inside. */
.page[data-intro] .pLo { stop-color: var(--l3-base-hue-brand-lemonn-100); }
.page[data-intro] .pTop { stop-color: var(--l3-base-hue-brand-lemonn-50); }
.page[data-intro] .pIn { stop-color: var(--l3-base-hue-brand-lemonn-200); }

.page[data-intro] .envBack {
  background: linear-gradient(to bottom, var(--l3-base-hue-brand-lemonn-200), var(--l3-base-hue-brand-lemonn-100) 60%);
  box-shadow:
    inset 0 var(--l3-spacing-16) var(--l3-spacing-16) calc(var(--l3-spacing-08) * -1) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-800) 30%, transparent),
    0 0 0 1px var(--l3-base-hue-brand-lemonn-100),
    0 var(--l3-spacing-04) 0 var(--l3-base-hue-brand-lemonn-200), /* the paper's thickness at the bottom edge */
    0 var(--l3-spacing-24) var(--l3-spacing-32) calc(var(--l3-spacing-12) * -1) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 28%, transparent);
}

/* The green glow inside the front's edges (only in V3; the claim's envelope stays plain). */
.innerGlow {
  display: none;
}

.page[data-intro] .innerGlow {
  display: inline;
  fill: none;
  stroke: var(--l3-base-hue-brand-lemonn-300);
  stroke-width: 16;
  opacity: 0.55;
}

/* The wax seal: lime wax, a raised rim and the % pressed into it; on the flap's tip (the classic V's point, the
   sleeve's curve, the folder cover's edge), facing out, so it lifts away with the flap and hides behind it once past
   upright. */
.wax {
  position: absolute;
  left: 50%;
  top: 100%;
  display: grid;
  place-items: center;
  width: var(--l3-size-48);
  height: var(--l3-size-48);
  border-radius: var(--l3-radius-full);
  transform: translate(-50%, -50%) translateZ(1px);
  backface-visibility: hidden;
  background: radial-gradient(circle at 34% 28%, var(--l3-base-hue-brand-lemonn-200), var(--l3-base-hue-brand-lemonn-500) 42%, var(--l3-base-hue-brand-lemonn-700) 86%);
  color: var(--l3-base-hue-brand-lemonn-800);
  box-shadow:
    inset 0 -2px 4px color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 45%, transparent),
    inset 0 2px 3px color-mix(in srgb, var(--l3-base-neutral-white-base) 50%, transparent),
    0 var(--l3-spacing-04) var(--l3-spacing-08) color-mix(in srgb, var(--l3-base-neutral-black-base) 35%, transparent);
}

.wax svg {
  position: relative;
  filter: drop-shadow(0 1px 0 color-mix(in srgb, var(--l3-base-neutral-white-base) 45%, transparent));
}

/* The pressed ring inside the wax. */
.waxRim {
  position: absolute;
  inset: var(--l3-spacing-06);
  border-radius: var(--l3-radius-full);
  box-shadow:
    inset 0 1px 1px color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 45%, transparent),
    0 1px 0 color-mix(in srgb, var(--l3-base-neutral-white-base) 40%, transparent);
}

.page[data-intro='sleeve'] .wax {
  top: 65.8%; /* the sleeve flap's curve ends at 50 of 76 */
}

/* Black with a green shade (the user's reference: a dark envelope, light falling on it, the flap open behind the
   card, a wax seal): charcoal paper with lime worked into its light, a deep green inside. */
.page[data-intro='black'] .pHi { stop-color: color-mix(in srgb, var(--l3-base-neutral-charcoal-800) 90%, var(--l3-base-hue-brand-lemonn-600)); }
.page[data-intro='black'] .pLo { stop-color: var(--l3-base-neutral-charcoal-900); }
.page[data-intro='black'] .pTop { stop-color: color-mix(in srgb, var(--l3-base-neutral-charcoal-900) 90%, var(--l3-base-hue-brand-lemonn-700)); }
.page[data-intro='black'] .pIn { stop-color: color-mix(in srgb, var(--l3-base-neutral-charcoal-900) 80%, var(--l3-base-hue-brand-lemonn-800)); }

.page[data-intro='black'] .envBack {
  background: linear-gradient(to bottom, color-mix(in srgb, var(--l3-base-neutral-charcoal-900) 75%, var(--l3-base-hue-brand-lemonn-900)), var(--l3-base-neutral-charcoal-900));
  box-shadow:
    inset 0 var(--l3-spacing-16) var(--l3-spacing-16) calc(var(--l3-spacing-08) * -1) color-mix(in srgb, var(--l3-base-neutral-black-base) 60%, transparent),
    0 0 0 1px color-mix(in srgb, var(--l3-base-hue-brand-lemonn-700) 40%, transparent),
    0 var(--l3-spacing-04) 0 var(--l3-base-neutral-charcoal-900), /* the paper's thickness at the bottom edge */
    0 var(--l3-spacing-24) var(--l3-spacing-40) calc(var(--l3-spacing-08) * -1) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-800) 45%, transparent);
}

.page[data-intro='black'] .edgeHi {
  stroke: var(--l3-base-hue-brand-lemonn-400);
  opacity: 0.35;
}

.page[data-intro='black'] .crease {
  stroke: color-mix(in srgb, var(--l3-base-neutral-black-base) 55%, transparent);
}

.page[data-intro='black'] .innerGlow {
  stroke: var(--l3-base-hue-brand-lemonn-500);
  opacity: 0.16;
}

/* "Unwrapping / best brokerage for you…" under the closed folder (Figma 4375:27904: Heading/16, content/primary, two
   lines, 33 below it): in once it has landed (700), the three dots pulsing one after another, out just before it
   opens. */
.unwrap {
  position: absolute;
  z-index: 6;
  left: 0;
  right: 0;
  top: calc(var(--envBottom) + var(--envY, 0px) + var(--l3-spacing-32));
  margin: 0;
  font: var(--l3-text-heading-16);
  color: var(--l3-content-primary);
  text-align: center;
  white-space: pre-line;
  animation: riseIn 450ms 700ms var(--ease-out) both, fadeOut 250ms calc(700ms + var(--wait)) var(--l3-motion-easing-standard) forwards;
}

.unwrapDot {
  display: inline-block;
  animation: dotPulse 1200ms 700ms ease-in-out infinite both;
}

.unwrapDot:nth-child(2) { animation-delay: 900ms; }
.unwrapDot:nth-child(3) { animation-delay: 1100ms; }

/* Figma's two stars (16) at the closed folder's corners: 12 beyond its right edge and 6 above it; 12 beyond its left
   edge and 6 below it. They pop in once it has landed, twinkle while it waits, and go with the text. */
.unwrapStar {
  position: absolute;
  z-index: 6;
  width: var(--l3-size-16);
  height: var(--l3-size-16);
  translate: -50% -50%;
  rotate: 180deg;
  animation:
    starIn 500ms 750ms var(--spring) both,
    twinkle 2.4s 1.3s ease-in-out infinite,
    fadeOut 250ms calc(700ms + var(--wait)) var(--l3-motion-easing-standard) forwards;
}

.unwrapStarR { left: calc(var(--envRight) + var(--l3-spacing-12)); top: calc(var(--envTop) + var(--envY, 0px) - var(--l3-spacing-06)); }
.unwrapStarL {
  left: calc(var(--envLeft) - var(--l3-spacing-12));
  top: calc(var(--envBottom) + var(--envY, 0px) + var(--l3-spacing-06));
  animation-delay: 900ms, 1.7s, calc(700ms + var(--wait));
}

@keyframes dotPulse {
  0%, 100% { opacity: 0.2; translate: 0 0; }
  30% { opacity: 1; translate: 0 calc(var(--l3-spacing-02) * -1); }
  60% { opacity: 0.2; translate: 0 0; }
}

@keyframes envRise {
  0% { opacity: 0; translate: 0 calc(var(--l3-size-128) * 3); scale: 0.86; transform: perspective(900px) rotateX(48deg); }
  40% { opacity: 1; }
  100% { opacity: 1; translate: 0 0; scale: 1; transform: perspective(900px) rotateX(16deg); }
}
/* Apple sleeve: plain white, a soft curved flap, no creases; only the opening's thin shadow along the top. */
.sleeveLip {
  fill: color-mix(in srgb, var(--l3-base-neutral-black-base) 10%, transparent);
}

.page[data-intro='sleeve'] .envFront {
  filter: drop-shadow(0 var(--l3-spacing-12) var(--l3-spacing-16) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 14%, transparent));
}

.page[data-intro='sleeve'] .flapOut {
  /* The closed flap's soft edge on the white face. */
  filter: drop-shadow(0 1px 2px color-mix(in srgb, var(--l3-base-neutral-black-base) 14%, transparent));
}



/* Apple Card folder: white matte outside, lime inside; the lower half holds the ticket behind a slot. */
.fBase {
  z-index: 1;
  border-radius: var(--l3-radius-12);
  background:
    linear-gradient(to bottom, color-mix(in srgb, var(--l3-base-neutral-black-base) 12%, transparent), transparent 18%),
    linear-gradient(160deg, var(--l3-base-hue-brand-lemonn-50), var(--l3-base-hue-brand-lemonn-200) 55%, var(--l3-base-hue-brand-lemonn-400));
  box-shadow: 0 var(--l3-spacing-12) var(--l3-spacing-24) calc(var(--l3-spacing-08) * -1) color-mix(in srgb, var(--l3-base-neutral-black-base) 22%, transparent);
}

.fSlot {
  z-index: 3;
  border-radius: var(--l3-radius-12);
  clip-path: inset(56% 0 0 0 round 0 0 var(--l3-radius-12) var(--l3-radius-12));
  background:
    linear-gradient(to bottom, var(--l3-base-neutral-white-base) 56%, var(--l3-base-hue-brand-lemonn-50));
  box-shadow: inset 0 calc(var(--l3-spacing-20) * -1) var(--l3-spacing-20) calc(var(--l3-spacing-12) * -1) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-300) 60%, transparent);
}

/* The slot's top edge: a thin shade where the ticket goes in. */
.fSlot::before {
  content: '';
  position: absolute;
  inset: 56% 4% auto;
  height: var(--l3-spacing-04);
  border-radius: var(--l3-radius-full);
  background: color-mix(in srgb, var(--l3-base-neutral-black-base) 14%, transparent);
  filter: blur(1px);
}

.fCover {
  z-index: 4;
}

.fHinge {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform-origin: 50% 0;
}

.fOut,
.fIn {
  position: absolute;
  inset: 0;
  border-radius: var(--l3-radius-12);
  backface-visibility: hidden;
}

.fOut {
  border: 1px solid var(--l3-base-hue-brand-lemonn-100);
  background: linear-gradient(170deg, var(--l3-base-neutral-white-base) 35%, var(--l3-base-hue-brand-lemonn-50));
  box-shadow:
    inset 0 0 var(--l3-spacing-20) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-300) 55%, transparent),
    0 var(--l3-spacing-04) 0 var(--l3-base-hue-brand-lemonn-200),
    0 var(--l3-spacing-24) var(--l3-spacing-32) calc(var(--l3-spacing-12) * -1) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 28%, transparent);
}

/* On the folder the % seal sits in the middle of the cover (where the Apple Card folder has its logo). */
.page[data-intro='folder'] .wax {
  top: 50%;
}

.fIn {
  transform: rotateX(180deg);
  background: linear-gradient(20deg, var(--l3-base-hue-brand-lemonn-400), var(--l3-base-hue-brand-lemonn-200) 45%, var(--l3-base-hue-brand-lemonn-50));
}

/* As the ticket rises out, the opened envelope sinks away and fades (design ask, 9 Dec). */
@keyframes envDrop { to { opacity: 0; translate: 0 var(--l3-size-96); } }
@keyframes envAway { to { opacity: 0; translate: 0 var(--l3-spacing-24); scale: 0.96; } }
@keyframes flapOpen {
  0% { transform: perspective(700px) rotateX(0deg); animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); }
  100% { transform: perspective(700px) rotateX(180deg); }
}
@keyframes flapLayerOpen { 0% { z-index: 4; } 50% { z-index: 1; } 100% { z-index: 1; } }

@media (prefers-reduced-motion: reduce) {
  .page *,
  .page,
  .darkHero,
  .darkHero *,
  .lightHero *,
  .offer,
  .fire,
  .dockIntro {
    animation: none !important;
  }
  .tStrike,
  .squiggle {
    clip-path: none;
  }
}

/* Edge to edge: the dock keeps clear of the navigation bar drawn over it. */
.dock.dock {
  padding-bottom: calc(var(--l3-spacing-16) + var(--os-inset-bottom, 0px));
  /* Figma 4329:15930: the sticky dock casts L3/elevation/medium up over the page (design ask, 9 Dec). */
  position: relative;
  z-index: 1;
  box-shadow: var(--l3-shadow-elevation-medium);
}

/* ---- V3's success on Claim now (Figma 4375:27030), in place of the envelope (design ask, 9 Dec) ----
   The page around the ticket goes (as in D1's claim); the ticket shrinks to Figma's 226 wide (0.774 of its 292) while
   it glides to where Figma has it (its centre at 304 of the 800 frame; the stage's measured translate), its face empties
   and a big tick takes its place; two lime stars twinkle in at its corners; "Brokerage Plan is active", the line under
   it and "Redirecting you to KYC" rise in; the button's green loader fills over 4 s, then KYC opens. No dock. */
.page[data-done][data-claimed] .ticketWrap {
  animation: none;
  scale: 0.774;
  transition: scale 800ms var(--apple);
}

.page[data-done] .ticket {
  opacity: 0;
  transition: opacity 250ms var(--l3-motion-easing-standard);
}

.page[data-done] .confetti {
  display: none;
}

/* The tick: Figma's check_circle (72 at 226 wide = 93 of the ticket's 292), content/primary, its check cut out so the
   ticket's lime shows through. */
.doneTick,
.doneStar {
  --u: calc(100cqi / 292); /* the ticket's Figma pixel (the ticket box is the container) */
}

.doneTick {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: 50%;
  display: none;
  width: calc(93 * var(--u));
  height: calc(93 * var(--u));
  translate: -50% -50%;
  color: var(--l3-content-primary);
}

.page[data-done] .doneTick {
  display: block;
  animation: tickPop 500ms 350ms var(--spring) both;
}

/* Two lime stars (Figma 16, on the shrunk ticket = 20.7 of its 292): beyond its top-right and bottom-left corners. */
.doneStar {
  position: absolute;
  z-index: 3;
  display: none;
  width: calc(20.7 * var(--u));
  height: calc(20.7 * var(--u));
  rotate: 180deg;
}

.doneStarR { left: calc(307.5 * var(--u)); top: calc(-7.75 * var(--u)); }
.doneStarL { left: calc(-15.5 * var(--u)); top: calc(189.75 * var(--u)); }

.doneStar {
  translate: -50% -50%;
}

.page[data-done] .doneStar {
  display: block;
  animation: starIn 500ms 650ms var(--spring) both, twinkle 2.4s 1.2s ease-in-out infinite;
}

.page[data-done] .doneStarL {
  animation-delay: 800ms, 1.6s;
}

/* The text and the button, under the shrunk ticket (its bottom at 88.7 % of the stage): title 33 below it, the line 12
   under the title, the button 48 under the line, 4 wider than the page's margins each side (Figma 16 / 328). */
.done {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(88.7% + var(--l3-spacing-32));
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.doneTitle {
  margin: 0;
  font: var(--l3-text-heading-20);
  color: var(--l3-content-primary);
  animation: riseIn 500ms 500ms var(--ease-out) both;
}

.doneSub {
  margin: var(--l3-spacing-12) 0 0;
  font: var(--l3-text-label-14);
  color: var(--l3-content-secondary);
  animation: riseIn 500ms 600ms var(--ease-out) both;
}

.redirect {
  position: relative;
  align-self: stretch;
  margin: var(--l3-spacing-48) calc(var(--l3-spacing-04) * -1) 0;
  border-radius: var(--l3-radius-12);
  overflow: hidden;
  animation: riseIn 500ms 750ms var(--ease-out) both;
}

/* The loader along the top inside the button (L3 ProgressBar, Small): the track barely there on the dark button, the
   fill in the Lemonn brand lime growing left to right. */
.redirectBar.redirectBar {
  --pb-color: var(--l3-surface-accent-brand-default); /* Lemonn brand lime (design ask, 9 Dec) */
  position: absolute;
  inset: 0 0 auto;
  pointer-events: none;
}

.redirectBar > :first-child {
  opacity: 0.2;
}

.redirectBar > :last-child {
  transition: none;
}

@keyframes tickPop { from { opacity: 0; scale: 0.4; } to { opacity: 1; scale: 1; } }
@keyframes starIn { from { opacity: 0; scale: 0; rotate: 90deg; } to { opacity: 1; scale: 1; rotate: 180deg; } }

@media (prefers-reduced-motion: reduce) {
  .doneTick, .doneStar, .doneTitle, .doneSub, .redirect { animation: none !important; }
  .page[data-done][data-claimed] .ticketWrap { transition: none; }
}

/* The ⓘ sheet's Okay: clear of the navigation bar drawn over this edge-to-edge screen (it was cut off, 9 Dec). */
.sheetDock.sheetDock {
  padding-bottom: calc(var(--l3-spacing-16) + var(--os-inset-bottom, 0px));
}
```

### `src/flows/rewards/screens/MyDesigns.tsx`

```tsx
// rewards-01 · Welcome reward — the user's own designs (Figma "🟨 Lm→ General · Playground", section "My designs",
// node 4340:17289), setting "My designs" (also beside the phone). Two designs, each for both rewards (setting "Reward"):
//   D1 Dark hero  — a dark panel with soft light rays and a curved foot, "✦ CLAIM YOUR REWARD ✦" (free) /
//                   "✦ BROKERAGE PLAN FOR YOU ✦" (waiver), the lime ticket tilted over it.
//   D2 Light hero — a lime glow at the top, "Brokerage reward for you / Your next 100 orders are on us", the same ticket,
//                   a ✦ rule.
// The rewards on the ticket:
//   free   (Figma 515) — "Brokerage per order", % "Offer for you", ₹15 against ₹20 struck, "Save ₹5 on every order";
//                         under it "Brokerage you pay on next 100 orders", Lemonn ₹0 vs other brokers ₹20 a order.
//   waiver (Figma 530) — the second iteration: brokerage per order + brokerage credits. ₹5 against ₹20 struck, "Save
//                         extra 25% off with Brokerage credits", "Brokerage credits included ₹10,000"; under it
//                         "Brokerage you pay on all orders": other brokers ₹20 vs Lemonn ₹3.75 a order, "You will save
//                         ₹16.25 per order" and an ⓘ that opens how the saving works (a sheet).
// Dock: "🔥 Limited time offer just for you" + Claim now. Claim now: the card straightens, shrinks and slides into a
// classic folded envelope, the flap folds shut, a lime seal with a tick presses on; the heading becomes "Your brokerage
// plan is active right now" and the button "Complete your KYC" (→ KYC, kyc-01). Skip (D2) → the Brokerage page.
// On load: the hero, the ticket rises from the middle of the screen fading in, confetti in its colours bursts from
// behind it; ₹20 shows first at full size, is struck through, shrinks and moves right to its place, then the new
// price lands. Reduced motion: everything is simply there.
// V3 (D1, in reverse): a closed envelope fades in where the ticket sits, its flap opens, the ticket slides up out of
// it and comes forward as the envelope fades; only then does the rest of the page play its load animation.
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Icon } from '@l3/components/Icon'
import { Tag } from '@l3/components/Tag'
import { MaskIcon } from '@l3/components/MaskIcon'
import { ProgressBar } from '@l3/components/ProgressBar'
import { msCheck, msCheckCircleFill, msInfo, msPercentDiscountFill } from '@l3/icons/material'
import { Screen } from '../../../shared/ui/Screen'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import { BROKERAGE, creditPerOrder, creditPlan, creditSaveShown, creditYouPay, freeOrders, offerPerOrder, savingsPlan } from '../data'
import { useCount } from './useCount'
import styles from './MyDesigns.module.css'
import ticketArt from '../assets/mine/ticket.svg'
import ticketShape from '../assets/mine/ticket-shape.svg'
import ticketEdge from '../assets/mine/ticket-edge.svg'
import star from '../assets/mine/star.svg'
import starRule from '../assets/mine/star-rule.svg'
import squiggle from '../assets/mine/squiggle.svg'
import strike from '../assets/mine/strike.svg'
import rays from '../assets/mine/rays.svg'
import darkPanel from '../assets/mine/dark-bg.svg'
import darkGlowA from '../assets/mine/dark-glow-a.svg'
import darkGlowB from '../assets/mine/dark-glow-b.svg'
import curveGlow from '../assets/mine/dark-curve-glow.svg'
import lightGlowA from '../assets/mine/light-glow-a.svg'
import lightGlowB from '../assets/mine/light-glow-b.svg'
import offerBadge from '../assets/mine/offer-badge.svg'
import money from '../assets/mine/money.gif' // Figma's animated 3D money (54 frames, 2.7 s loop), at 72 px
import fire from '../assets/mine/fire.svg'

/** off = the welcome built here; dark = D1 Dark hero; light = D2 Light hero (archived); v3 = D1 opened from an envelope. */
export type MyDesign = 'off' | 'dark' | 'light' | 'v3'
type Reward = 'free' | 'waiver'
type Design = Exclude<MyDesign, 'off'>
/** The look: V3 is D1's dark hero. */
type Look = 'dark' | 'light'
/** V3's envelope: black with a green shade and a wax seal (as the user's reference), the classic V-flap one, the Apple Card folder (opens like a book), or a plain white Apple sleeve. */
export type V3Envelope = 'black' | 'classic' | 'folder' | 'sleeve'
type Props = { design: Design; reward: Reward; v3Envelope?: V3Envelope; onClose: () => void; onStart: () => void }

/** ₹ with paise only when there are any, no trailing zero (as the design writes them): ₹20, ₹3.75, ₹17.5. */
const money2 = (n: number) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
const v = (vars: Record<string, string | number>) => vars as CSSProperties
/** When the ticket has settled and the new price has landed (ms): the comparison counts after it. */
const LANDED = 1900
/** V3 (ms): the ticket starts out of the envelope (once its flap is open), takes CARD_OUT to reach its place, and is
 *  clear of the envelope at OPENED — the page's own load animation starts then, while the ticket flies up. The envelope
 *  has faded by ENV_GONE. */
/** How long the closed envelope waits before it opens ("Unwrapping…" under it); the CSS's --wait. */
const WAIT = 2050
const CARD_FROM = 1400 + WAIT
const CARD_OUT = 1500
const OPENED = 1850 + WAIT
const ENV_GONE = 2900 + WAIT
/** When the claim's envelope is sealed (ms after Claim now): the heading and Complete your KYC come in then. */
const SEALED = 2200

/** How much smaller than its own size the screen is drawn (the desktop preview scales the phone down): measured
 *  distances are on screen, translates in the element's own pixels. */
const drawnScale = (el: HTMLElement) => el.getBoundingClientRect().height / (el.offsetHeight || 1) || 1

/** Thickness of the 3D ticket: copies of its outline stacked behind the face. */
const EDGES = [1, 2, 3, 4, 5, 6, 7, 8]

/** The lime ticket: the notched pass art and the reward on it, placed exactly where Figma has them (the 292 × 182 box,
 *  scaled with the screen), sitting flat. A 3D card in the Figma colours: a lime body with thickness, its content lifted off
 *  it, a soft shadow, a slow shimmer gliding across; the shine follows the finger / cursor. */
function Ticket({ reward }: { reward: Reward }) {
  const free = reward === 'free'
  const price = free ? offerPerOrder : creditPlan.perOrder
  // Quoted: the shape's data URL has parentheses in it (an unquoted url() breaks on them and the mask is lost).
  const mask = { maskImage: `url("${ticketShape}")`, WebkitMaskImage: `url("${ticketShape}")` }
  // The card stays flat; only the shine follows the pointer.
  const tilt = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    const el = e.currentTarget.style
    el.setProperty('--mx', `${x * 100}%`)
    el.setProperty('--my', `${y * 100}%`)
  }
  const untilt = (e: ReactPointerEvent<HTMLDivElement>) => {
    for (const k of ['--mx', '--my']) e.currentTarget.style.removeProperty(k)
  }
  return (
    <div className={styles.ticketWrap} data-reward={reward}>
      <div className={styles.tilt3d} onPointerMove={tilt} onPointerLeave={untilt} onPointerCancel={untilt}>
        {/* The soft shadow, cast by the card's shape (blurred on its own layer, so the card itself stays sharp). */}
        <span className={styles.tShadow} aria-hidden="true"><span className={styles.tShadowShape} style={mask} /></span>
        {EDGES.map((i) => <img key={i} className={styles.tEdge} src={ticketEdge} alt="" aria-hidden="true" style={v({ '--i': i })} />)}
        <img className={styles.ticketArt} src={ticketArt} alt="" aria-hidden="true" />
        {/* Light on the face, clipped to its notched shape: the slow shimmer, the pointer's shine, the one-off sheen. */}
        <span className={styles.tFx} style={mask} aria-hidden="true">
          <span className={styles.holo} />
          <span className={styles.shine} />
          <span className={styles.sheen} />
        </span>
        <div className={styles.ticket}>
          <span className={styles.tLabel}>{t('mine.perOrderLabel')}</span>
          {free
            ? <Tag size="sm" className={`${styles.tTag} ${styles.tOffer}`} iconLeft={<img className={styles.tBadge} src={offerBadge} alt="" />}>{t('mine.offerTag')}</Tag>
            : <Tag size="sm" className={styles.tTag}>{t('mine.validTag', { date: creditPlan.validTillShort })}</Tag>}
          {/* ₹20 first, full size where the new price goes; struck through; it shrinks to its place; the price lands. */}
          <span className={styles.tWas} style={v({ '--wx': free ? 108 : 87 })}>
            {money2(BROKERAGE.others)}
            <img className={styles.tStrike} src={strike} alt="" aria-hidden="true" />
          </span>
          <strong className={styles.tBig}>{money2(price)}</strong>
          <span className={styles.tLine}>
            {free
              ? t('mine.saveEvery', { amount: money2(BROKERAGE.others - offerPerOrder) })
              : t('mine.creditLine', { share: creditPlan.creditShare * 100 })}
          </span>
          <span className={styles.tRule} aria-hidden="true" />
          {free
            ? <span className={styles.tFoot}>{t('mine.validTag', { date: freeOrders.validTill })}</span>
            : <>
                <span className={styles.tFoot}>{t('mine.creditsIncluded')}</span>
                <strong className={styles.tFootAmount}>{money2(creditPlan.credits)}</strong>
              </>}
        </div>
      </div>
      <Confetti />
      <DoneTick />
    </div>
  )
}

/** V3's success (Figma 4375:27030), in place of the envelope: the ticket's tick, drawn over its emptied face, and two
 *  stars at its corners. */
function DoneTick() {
  return (
    <>
      <span className={styles.doneTick} aria-hidden="true"><MaskIcon src={msCheckCircleFill} /></span>
      {/* Two lime stars twinkling at its top-right and bottom-left corners. */}
      <img className={`${styles.doneStar} ${styles.doneStarR}`} src={star} alt="" aria-hidden="true" />
      <img className={`${styles.doneStar} ${styles.doneStarL}`} src={star} alt="" aria-hidden="true" />
    </>
  )
}

/** How long "Redirecting you to KYC" fills its loader before it opens KYC (ms). */
const REDIRECT = 4000
/** When the loader starts: once the ticket has shrunk to the middle and the text is in (ms after Claim now). */
const REDIRECT_FROM = 1100

/** V3's success (Figma 4375:27030), under the ticket: "Brokerage Plan is active",
 *  "Complete KYC now to use brokerage savings" and "Redirecting you to KYC" — a Large primary button with a green
 *  loader along its top filling over 4 s, then KYC opens (a tap opens it at once). */
function Done({ onStart }: { onStart: () => void }) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const start = performance.now() + (reduce ? 0 : REDIRECT_FROM)
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / REDIRECT))
      setProgress(k * 100)
      if (k < 1) raf = requestAnimationFrame(tick)
      else onStart()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when it appears
  }, [])
  return (
    <div className={styles.done}>
      <h1 className={styles.doneTitle}>{t('mine.doneTitle')}</h1>
      <p className={styles.doneSub}>{t('mine.doneSub')}</p>
      <div className={styles.redirect}>
        <Button size="lg" fullWidth onClick={onStart}>{t('mine.redirecting')}</Button>
        {/* L3 gap: no button with a loader; L3 ProgressBar (Small) in the brand lime, laid along the button's top inside. */}
        <ProgressBar className={styles.redirectBar} value={progress} size="sm" label={t('mine.redirectProgress')} />
      </div>
    </div>
  )
}

/** Confetti in the card's own colours (its white-to-lime gradient and lime edge): a burst from behind the ticket as it
 *  lands, then the pieces tumble down and fade. Spread and spin are fixed per piece (no randomness between renders). */
const CONFETTI = Array.from({ length: 34 }, (_, i) => {
  const a = (i / 34) * Math.PI * 2 + (i % 3) * 0.35
  const r = 110 + ((i * 37) % 70) // Figma px from the centre
  return {
    dx: Math.round(Math.cos(a) * r * 1.25),
    dy: Math.round(Math.sin(a) * r * 0.9 - 40),
    spin: ((i * 97) % 540) - 270,
    delay: (i % 6) * 25,
    shape: (['rect', 'dot', 'strip'] as const)[i % 3],
    tone: i % 4,
  }
})

function Confetti() {
  return (
    <span className={styles.confetti} aria-hidden="true">
      {CONFETTI.map((c, i) => (
        // Outer: the sideways drift and the fade; inner: up then down under gravity, spinning and fluttering.
        <span key={i} className={styles.bit} style={v({ '--dx': c.dx, '--dy': c.dy, '--spin': `${c.spin}deg`, '--cd': `${c.delay}ms`, '--fl': `${380 + (i % 5) * 90}ms` })}>
          <span className={styles.piece} data-shape={c.shape} data-tone={c.tone} />
        </span>
      ))}
    </span>
  )
}

/** The classic folded envelope the card goes into on Claim now: its inside (behind the card), the front pocket (side
 *  flaps meeting in a V, the bottom flap over them, the creases shaded) and the top flap (in front, two-sided: paper
 *  outside, the shaded inside showing while it's open), and the seal. Drawn in SVG so the paper has real light: each
 *  flap its own gradient, soft crease shadows, the closed flap's shadow on the pocket. */
function Envelope({ seal = true, wax = false, look = 'classic' }: { seal?: boolean; wax?: boolean; look?: 'classic' | 'sleeve' }) {
  const id = useId().replace(/:/g, '')
  const g = (name: string) => `url(#${id}${name})`
  return (
    <>
      <span className={`${styles.env} ${styles.envBack}`} aria-hidden="true" />
      <svg className={`${styles.env} ${styles.envFront}`} data-look={look} viewBox="0 0 200 140" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}L`} x1="0" y1="0" x2="1" y2="0"><stop className={styles.pHi} offset="0" /><stop className={styles.pLo} offset="1" /></linearGradient>
          <linearGradient id={`${id}R`} x1="1" y1="0" x2="0" y2="0"><stop className={styles.pHi} offset="0" /><stop className={styles.pLo} offset="1" /></linearGradient>
          <linearGradient id={`${id}B`} x1="0" y1="0" x2="0" y2="1"><stop className={styles.pTop} offset="0" /><stop className={styles.pHi} offset="1" /></linearGradient>
          <filter id={`${id}S`} x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="2.2" /></filter>
          <filter id={`${id}G`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
          <clipPath id={`${id}C`}><rect width="200" height="140" /></clipPath>
        </defs>
        {look === 'sleeve' ? <>
          {/* Apple sleeve: one plain white face, a soft light across it, the opening's thin shadow along the top. */}
          <rect width="200" height="140" fill={g('B')} />
          <rect className={styles.sleeveLip} width="200" height="3" />
        </> : <>
        <path d="M0,0 L100,73 L0,140 Z" fill={g('L')} />
        <path d="M200,0 L100,73 L200,140 Z" fill={g('R')} />
        {/* The crease shadow along the bottom flap's edges, then the bottom flap over it. */}
        <path className={styles.crease} d="M0,138 L100,60 L200,138" filter={g('S')} />
        <path d="M0,140 L100,62 L200,140 Z" fill={g('B')} />
        <path className={styles.edgeHi} d="M1,139 L100,62.5 L199,139" />
        {/* The closed top flap's soft shadow on the pocket (fades in as it lands). */}
        <path className={styles.flapShadow} d="M0,2 L100,80 L200,2 Z" filter={g('S')} />
        </>}
        {/* V3: a soft green glow inside the paper's edges (an inner shadow). */}
        <rect className={styles.innerGlow} x="0" y="0" width="200" height="140" filter={g('G')} clipPath={g('C')} />
      </svg>
      <span className={`${styles.env} ${styles.envFlap}`} aria-hidden="true">
        <span className={styles.envHinge}>
          <svg className={styles.flapOut} viewBox="0 0 200 76" preserveAspectRatio="none">
            <defs><linearGradient id={`${id}F`} x1="0" y1="0" x2="0" y2="1"><stop className={styles.pHi} offset="0" /><stop className={styles.pTop} offset="1" /></linearGradient></defs>
            {look === 'sleeve'
              ? <path d="M0,0 L200,0 L200,8 C200,34 150,50 100,50 C50,50 0,34 0,8 Z" fill={g('F')} />
              : <>
                  <path d="M0,0 L200,0 L100,76 Z" fill={g('F')} />
                  <path className={styles.edgeHi} d="M1,0.5 L100,75 L199,0.5" />
                </>}
          </svg>
          {/* V3: the wax seal sits on the flap's tip and goes up with it as it opens (it doesn't break). */}
          {wax && <WaxSeal />}
          <svg className={styles.flapIn} viewBox="0 0 200 76" preserveAspectRatio="none">
            <defs><linearGradient id={`${id}I`} x1="0" y1="1" x2="0" y2="0"><stop className={styles.pIn} offset="0" /><stop className={styles.pLo} offset="1" /></linearGradient></defs>
            {/* Mirrored: this face is flipped twice (its own 180° and the open hinge's), so it's drawn point-up. */}
            {look === 'sleeve'
              ? <path d="M0,76 L200,76 L200,68 C200,42 150,26 100,26 C50,26 0,42 0,68 Z" fill={g('I')} />
              : <path d="M0,76 L200,76 L100,0 Z" fill={g('I')} />}
          </svg>
        </span>
      </span>
      {/* The seal: a light green circle swells out from behind, the green disc presses on, the tick draws in. */}
      {seal && <>
        <span className={styles.sealHalo} aria-hidden="true" />
        <span className={styles.seal} aria-hidden="true"><span className={styles.tick}><Icon icon={msCheck} size={20} /></span></span>
      </>}
    </>
  )
}

/** V3: the wax seal with the % mark, on the outside of the flap (or the folder's cover) at its tip — it lifts away with
 *  the flap as that folds open, and is hidden behind it once the flap is past upright. */
function WaxSeal() {
  return (
    <span className={styles.wax} aria-hidden="true">
      <span className={styles.waxRim} />
      <Icon icon={msPercentDiscountFill} size={24} />
    </span>
  )
}

/** V3's Apple Card folder: closed, a white matte cover; it opens like a book, the cover swinging up on its top edge to
 *  show the lime inside, the ticket waiting in the lower half behind a slot. */
function AppleFolder() {
  return (
    <>
      <span className={`${styles.env} ${styles.fBase}`} aria-hidden="true" />
      <span className={`${styles.env} ${styles.fSlot}`} aria-hidden="true" />
      <span className={`${styles.env} ${styles.fCover}`} aria-hidden="true">
        <span className={styles.fHinge}>
          <span className={styles.fOut} />
          <WaxSeal />
          <span className={styles.fIn} />
        </span>
      </span>
    </>
  )
}

/** How the waiver's per-order saving works (the ⓘ on the saving strip) — Figma 528 "Brokerage Savings": other brokers
 *  ₹20; Lemonn brokerage ₹5 (savings ₹15); the waiver discount −₹1.25 (with the "25% off as per your brokerage credit"
 *  note); net brokerage ₹3.75 (savings ₹16.25 per order); Okay. */
function HowSheet({ reward, onClose }: { reward: Reward; onClose: () => void }) {
  const free = reward === 'free'
  const lemonn = free ? offerPerOrder : creditPlan.perOrder
  const net = free ? offerPerOrder : creditYouPay
  const id = useId()
  return (
    <Sheet labelledBy={id} onClose={onClose}
      header={<BottomSheetHeader size="sm" headingId={id} heading={t('mine.howTitle')} />}
      footer={<ButtonGroup aria-label={t('mine.howTitle')} className={styles.sheetDock}><Button size="lg" variant="secondary" fullWidth onClick={onClose}>{t('mine.howOk')}</Button></ButtonGroup>}>
      <div className={styles.how}>
        <div className={styles.howRow}>
          <span>{t('mine.howOthers')}</span>
          <span className={styles.howValue}>{money2(BROKERAGE.others)}</span>
        </div>
        <span className={styles.howRule} aria-hidden="true" />
        <div className={styles.howRow}>
          <span className={styles.howLabel}>
            {t('mine.howLemonn')}
            <span className={styles.howSave}>{t('mine.howSave', { amount: money2(BROKERAGE.others - lemonn) })}</span>
          </span>
          <span className={styles.howValue}>{money2(lemonn)}</span>
        </div>
        <span className={styles.howRule} aria-hidden="true" />
        {/* The waiver discount only with brokerage credits; the savings plan has no waiver row (design ask, 9 Dec). */}
        {!free && <>
          <div className={styles.howRow}>
            <span>{t('mine.howDiscount')}</span>
            <strong className={styles.howOff}>-{money2(creditPerOrder)}</strong>
          </div>
          <p className={styles.howNote}>
            <img className={styles.howMoney} src={money} alt="" aria-hidden="true" />
            <span><strong className={styles.win}>{t('mine.howCreditPre', { share: creditPlan.creditShare * 100 })}</strong> {t('mine.howCreditPost')}</span>
          </p>
          <span className={styles.howRule} aria-hidden="true" />
        </>}
        <div className={`${styles.howRow} ${styles.howNet}`}>
          <span className={styles.howLabel}>
            {t('mine.howNet')}
            <span className={styles.howSave}>{t('mine.howNetSave', { amount: money2(BROKERAGE.others - net) })}</span>
          </span>
          <span>{money2(net)}</span>
        </div>
      </div>
    </Sheet>
  )
}

/** "Brokerage you pay on next 100 orders" (squiggle under "100 orders") and Lemonn vs other brokers.
 *  Free (515): per order, Lemonn ₹0 vs ₹20, "You will save ₹2,000 brokerage".
 *  Waiver (531): the 100 orders' total with the per-order price under it — other brokers ₹2,000 (₹20 per order) vs
 *  Lemonn ₹375 (₹3.75 per order); D1 puts Lemonn on the right; "You will save ₹17.5 per order" and an ⓘ. */
function Compare({ design, reward, onHow }: { design: Look; reward: Reward; onHow: () => void }) {
  const free = reward === 'free'
  const plan = savingsPlan.free
  const orders = plan.orders
  const lemonnFirst = !(design === 'dark' && !free)
  const othersTo = free ? BROKERAGE.others : BROKERAGE.others * orders
  // Free (the ticket's offer): ₹15 an order against ₹20 — ₹5 saved an order, ₹500 on the next 100 (design ask, 9 Dec).
  const lemonnTo = free ? offerPerOrder : creditYouPay * orders
  const others = useCount(othersTo, { delay: LANDED + 300, ms: 700, run: 1 })
  const lemonn = useCount(lemonnTo, { from: othersTo, delay: LANDED + 500, ms: 900, run: 1 })
  const savedTo = free ? (BROKERAGE.others - offerPerOrder) * orders : creditSaveShown
  // Counts in paise so ₹17.5 lands on its paise.
  const saved = useCount(savedTo * 100, { delay: LANDED + 900, ms: 800, run: 1 }) / 100
  const col = (side: 'lemonn' | 'others') => (
    <div className={styles.col} data-side={side}>
      <span className={styles.colName}>{side === 'lemonn' ? t('compare.lemonn') : t('compare.others')}</span>
      <span className={styles.colFig}>
        <strong>{money2(side === 'lemonn' ? lemonn : others)}</strong>
        {free && <span className={styles.per}> {t('mine.perOrder')}</span>}
      </span>
      {!free && <span className={styles.colSub}>{t('mine.perOrderSub', { amount: money2(side === 'lemonn' ? creditYouPay : BROKERAGE.others) })}</span>}
    </div>
  )
  return (
    <section className={styles.compare}>
      <p className={styles.payTitle}>
        {t('mine.payPre')}{' '}
        <strong className={styles.payOrders}>
          {t('mine.titleOrders', { orders })}
          <img className={styles.squiggle} src={squiggle} alt="" aria-hidden="true" />
        </strong>
      </p>
      <div className={styles.card} data-design={design} data-reward={reward}>
        <div className={styles.cols}>
          {lemonnFirst ? col('lemonn') : col('others')}
          <span className={styles.colRule} aria-hidden="true" />
          {lemonnFirst ? col('others') : col('lemonn')}
        </div>
        <div className={styles.strip} data-notch={lemonnFirst ? 'start' : 'end'}>
          <img className={styles.money} src={money} alt="" aria-hidden="true" />
          <span className={styles.stripText}>
            {t('mine.youSave')} <strong className={styles.win}>{money2(saved)}</strong> {free ? t('mine.brokerage') : t('mine.perOrderSave')}
          </span>
          <Button variant="ghost" size="sm" className={styles.info} onClick={onHow} aria-label={t('mine.howOpen')} iconLeft={<Icon icon={msInfo} size={16} />} />
        </div>
      </div>
    </section>
  )
}

export function MyDesigns({ design, reward, v3Envelope = 'black', onClose, onStart }: Props) {
  const [claimed, setClaimed] = useState(false)
  const [sealed, setSealed] = useState(false)
  const [how, setHow] = useState(false)
  const look: Look = design === 'light' ? 'light' : 'dark'
  const dark = look === 'dark'
  // V3: the envelope opens first; everything else waits (its animations held at their start) until the ticket is out.
  const intro = design === 'v3'
  const [opening, setOpening] = useState(() => intro && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [envShown, setEnvShown] = useState(opening)
  useEffect(() => {
    if (!envShown) return
    const ids = [window.setTimeout(() => setOpening(false), OPENED), window.setTimeout(() => setEnvShown(false), ENV_GONE)]
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [envShown])
  const pageRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  // Claim now: first the card moves down to the middle of the screen, then into the envelope. Measured once the claimed
  // layout is in (the dock has lost its offer line, so the visible area is final), before it's drawn; the move is a
  // plain transition on the stage (not a keyframe reading a variable, which iOS Safari doesn't resolve reliably).
  useLayoutEffect(() => {
    const page = pageRef.current, stage = stageRef.current
    const view = page?.parentElement?.getBoundingClientRect()
    if (!claimed || !page || !stage || !view) return
    const r = stage.getBoundingClientRect()
    // V3's success: the ticket's centre where Figma 4375:27030 has it (304 of the 800 frame), the text and button under it.
    const screen = intro ? page.closest(`.${styles.screen}`)?.getBoundingClientRect() : undefined
    const to = screen ? screen.top + screen.height * (304 / 800) : view.top + view.height / 2
    stage.style.translate = `0 ${Math.round((to - (r.top + r.height / 2)) / drawnScale(page))}px`
  }, [claimed, intro])
  // V3: the envelope opens in the middle of the screen (room for the card to come out of it), the ticket staying where
  // it belongs on the page. The ticket starts in the envelope's pocket, rises out of it, then flies straight up to its
  // place. Measured once, before the first paint; the move runs as a Web Animation with the measured distance (a CSS
  // keyframe reading a variable isn't resolved reliably on iOS Safari).
  useLayoutEffect(() => {
    const page = pageRef.current, stage = stageRef.current
    const wrap = stage?.querySelector<HTMLElement>(`.${styles.ticketWrap}`)
    const view = page?.parentElement?.getBoundingClientRect()
    if (!envShown || !page || !stage || !wrap || !view) return
    const r = wrap.getBoundingClientRect()
    // The closed folder and the "Unwrapping…" text under it, as one group in the middle of the screen (design ask, 9 Dec):
    // the folder's centre sits half the text block (33 gap + 2 lines of 22 = 77) above the screen's middle.
    const k = drawnScale(page)
    const screen = page.closest(`.${styles.screen}`)?.getBoundingClientRect() ?? view
    const to = screen.top + screen.height / 2 - (77 / 2) * k
    const dy = Math.round((to - (r.top + r.height / 2)) / k)
    stage.style.setProperty('--envY', `${dy}px`) // the envelope's offset from the ticket's place
    // One continuous move, slow out of the pocket and easing into place (no stop on the way).
    const out = wrap.animate([
      // In the envelope's pocket (the folder is smaller: Figma's 226 × 140, so the ticket sits smaller and centred in it).
      v3Envelope === 'folder' ? { translate: `0 calc(${dy}px + 3%)`, scale: 0.72 } : { translate: `0 calc(${dy}px + 12%)`, scale: 0.8 },
      { translate: '0 0', scale: 1 },
    ], { delay: CARD_FROM, duration: CARD_OUT, fill: 'backwards', easing: 'cubic-bezier(0.55, 0, 0.15, 1)' })
    return () => out.cancel()
  // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on load
  }, [])
  const claim = () => setClaimed(true)
  useEffect(() => {
    if (!claimed) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setTimeout(() => setSealed(true), reduce ? 0 : SEALED)
    return () => window.clearTimeout(id)
  }, [claimed])
  return (
    <Screen
      className={opening ? `${styles.screen} ${styles.hold}` : styles.screen}
      // D1 has no visible Skip (Figma: hidden over the dark panel); D2 shows it.
      top={
        <>
          {/* The hero sits behind the header and the page (it starts under the status bar, edge to edge). */}
          {dark && (
            <div className={styles.darkHero} data-claimed={claimed || undefined} data-status-fill={claimed || opening ? undefined : ''} aria-hidden="true">
              <img className={styles.darkPanel} src={darkPanel} alt="" />
              <img className={styles.curveGlow} src={curveGlow} alt="" />
              <img className={styles.darkGlowA} src={darkGlowA} alt="" />
              <img className={styles.darkGlowB} src={darkGlowB} alt="" />
              <img className={styles.rays} src={rays} alt="" />
            </div>
          )}
          {/* (V3's success is plain white, as Figma 4375:27030: no green wash.) */}
          {(!dark || (claimed && !intro)) && (
            <div className={styles.lightHero} aria-hidden="true">
              <img className={styles.lightGlowA} src={lightGlowA} alt="" />
              <img className={styles.lightGlowB} src={lightGlowB} alt="" />
            </div>
          )}
          <Actionbar className={styles.bar} actions={dark ? undefined : <Button variant="ghost" size="sm" onClick={onClose}>{t('welcome.skip')}</Button>} />
        </>
      }
      // V3's success has no dock: its button sits under the text (Figma 4375:27030).
      bottom={intro && claimed ? undefined :
        <ButtonGroup aria-label={t('welcome.cta')} className={intro ? `${styles.dock} ${styles.dockIntro}` : styles.dock}>
          {/* Once claimed: no offer line, and Complete your KYC is the only action (it comes in when the envelope is sealed). */}
          {!claimed && <p className={styles.offer}><img className={styles.fire} src={fire} alt="" aria-hidden="true" />{t('mine.offer')}</p>}
          {claimed
            ? <Button key="kyc" size="lg" fullWidth className={styles.kycBtn} onClick={onStart} disabled={!sealed}>{t('mine.kyc')}</Button>
            : <Button size="lg" fullWidth onClick={claim}>{t('welcome.cta')}</Button>}
        </ButtonGroup>
      }
      sheet={how ? <HowSheet reward={reward} onClose={() => setHow(false)} /> : undefined}
    >
      <div ref={pageRef} className={styles.page} data-design={look} data-reward={reward} data-claimed={claimed || undefined} data-done={(claimed && intro) || undefined} data-intro={intro ? v3Envelope : undefined}
        data-status-content={dark && !claimed && !opening ? 'inverted' : undefined}>
        <span data-edge-to-edge="" hidden />
        {dark ? (
          <p className={styles.eyebrow}>
            <img className={styles.star} src={star} alt="" aria-hidden="true" />
            {reward === 'free' ? t('mine.eyebrowFree') : t('mine.eyebrowWaiver')}
            <img className={styles.star} src={star} alt="" aria-hidden="true" style={v({ '--tw': '600ms' })} />
          </p>
        ) : (
          <header className={styles.head}>
            <span className={styles.kicker}>{t('mine.kicker')}</span>
            <h1 className={styles.title}>
              {t('mine.titlePre')} <strong>{t('mine.titleOrders', { orders: freeOrders.total })}</strong>
              <br />{t('mine.titlePost')}
            </h1>
          </header>
        )}
        <div ref={stageRef} className={styles.stage}>
          {/* After the claim: the heading, just above the envelope, once it's sealed. */}
          {claimed && !intro && <h1 className={styles.activeTitle}>{t('mine.activeTitle')}</h1>}
          <Ticket reward={reward} />
          {/* V3: the envelope the ticket comes out of (gone once it's out). */}
          {envShown && (v3Envelope === 'folder' ? <AppleFolder /> : <Envelope seal={false} wax look={v3Envelope === 'sleeve' ? 'sleeve' : 'classic'} />)}
          {envShown && (
            <>
            {/* Figma 4375:27904: two lime stars at the folder's top-right and bottom-left corners, twinkling. */}
            <img className={`${styles.unwrapStar} ${styles.unwrapStarR}`} src={star} alt="" aria-hidden="true" />
            <img className={`${styles.unwrapStar} ${styles.unwrapStarL}`} src={star} alt="" aria-hidden="true" />
            <p className={styles.unwrap} aria-live="polite">
              {t('mine.unwrapping')}
              <span aria-hidden="true"><span className={styles.unwrapDot}>.</span><span className={styles.unwrapDot}>.</span><span className={styles.unwrapDot}>.</span></span>
            </p>
            </>
          )}
          {claimed && !intro && <Envelope />}
          {/* V3: no envelope on Claim now — the ticket shrinks to the middle, its face becomes a tick (Figma 4375:27030). */}
          {claimed && intro && <Done onStart={onStart} />}
        </div>
        {!dark && <img className={styles.starRule} src={starRule} alt="" aria-hidden="true" />}
        {/* Mounted when the page's animation starts (V3: after the envelope), so its figures count from then. */}
        {!opening && <Compare design={look} reward={reward} onHow={() => setHow(true)} />}
      </div>
    </Screen>
  )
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
import { BROKERAGE, useRewardBalances, waiverPerOrder } from '../data'
import styles from './OrderSheet.module.css'

/** Statutory charges on the sample order (STT, exchange, SEBI, stamp duty, GST) — never waived. */
const TAXES = 8.42

export function OrderSheet({ onClose }: { onClose: () => void }) {
  const id = useId()
  const { waiverLeft, waiverEarned } = useRewardBalances()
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
        <p className={styles.left}>{waiverEarned ? t('order.left', { amount: inr(waiverLeft - waiverPerOrder, 0) }) : t('order.notEarned')}</p>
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

### `src/shared/data/brokerageOffer.ts`

```ts
/**
 * First-deposit offer (4 Dec, PM brief "deposit nudge"): once the Lemonn KYC is done, adding money to the wallet earns
 * free brokerage worth the deposit, 100% (add ₹5,000 → ₹5,000 of brokerage you won't pay, 250 orders at ₹20; 8 Dec, the
 * user: was 120%).
 * It is not cash: it can't be withdrawn or invested, it only cancels brokerage fees. Shared by the Stocks home (the
 * offer card) and Add money (the deposit), which keeps the picked amount and repeats the offer.
 *
 * Sample numbers — prod would read the tiers, ratio and the user's per-order brokerage from the offer API.
 */

/** The amounts the card offers (₹). */
export const offerTiers = [2000, 5000, 10000, 25000] as const
/** The one picked to start with. */
export const offerDefault = 5000
/** The smallest suggested amount. Not a minimum for the reward any more (7 Dec): Add money's offer panel and the
 *  V2 / V3 banners still say "from ₹2,000". */
export const offerMinimum = offerTiers[0]
/** Free brokerage per ₹1 added. */
export const OFFER_RATIO = 1 // 100% (8 Dec, the user; was 1.2)
/** Brokerage per order (₹), to turn the free brokerage into a count of orders. */
export const BROKERAGE_PER_ORDER = 20

/** Free brokerage (₹) for adding `amount`: every deposit earns it, no minimum (7 Dec, the user). */
export const freeBrokerageFor = (amount: number) => Math.round(Math.max(0, amount) * OFFER_RATIO)
/** About how many orders it covers. */
export const freeOrdersFor = (amount: number) => Math.floor(freeBrokerageFor(amount) / BROKERAGE_PER_ORDER)
/** Orders the welcome reward discounts (9 Dec, PM copy on the reward ticket: "1000 discounted orders"). */
export const DISCOUNTED_ORDERS = 1000
/** Free orders for every ₹1,000 added (50): the home banners say it this way, so no one is asked for a fixed amount. */
export const ordersPerThousand = Math.floor((1000 * OFFER_RATIO) / BROKERAGE_PER_ORDER)

// The amount picked on the card, handed to Add money (one screen to the next in the prototype).
let picked: number | undefined
/** No amount (the V2 / V3 banners' Add money): Add money starts empty. */
export const pickOfferAmount = (amount?: number) => { picked = amount }
/** The amount picked on the offer card (Add money starts at it), if the user came from the card. */
export const offerAmount = () => picked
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

### `src/shared/data/wallet.ts`

```ts
/**
 * The ₹ wallet's sample balance for a user with money (9 Dec, the user: one balance for the whole app). Every screen that
 * shows the balance — the INR wallet, Add money's "available", the Indian order pad's "Balance", F&O's "Avail." and
 * option-chain "Balance", Profile — reads it through useInrBalance() (shared/userStatus), which gives ₹0 before the first
 * deposit and the deposit itself right after it.
 */
export const INR_BALANCE = 52040
/** Of it, what can be withdrawn today (the rest is from today's sells, which settle T+1). */
export const INR_WITHDRAWABLE = 48210.75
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
const PRESENTED = (linkParams.get('present') ?? '').split(',').map((pair) => {
  const [flow, option] = pair.trim().split('.')
  return flow && option ? { flow, option } : null
}).filter((p): p is { flow: string; option: string } => p !== null)
/** Several settings can be presented together: `?present=rewards.mine,rewards.reward` (each gets its switch). This is
 *  the first one (null when the link presents none). */
export const PRESENT = PRESENTED[0] ?? null
/**
 * A one-flow link: `?only=<flow>` (e.g. `?only=fno`) shows just that flow — the list holds only its screens, and a tap
 * that would leave it (a navbar tab of another flow, a link elsewhere) lands on the flow's first screen instead. For
 * sharing one flow with someone who shouldn't wander into the rest of the prototype. Every other link setting still works.
 */
export const ONLY = linkParams.get('only') || null
/** Whether a setting belongs on a presentation link: only the presented one (a setting it depends on — e.g. the
 * version under `?present=fno.timelineOption` — is set with `o=` and stays as set). */
export function presentIncludes(flow: string, option: { id: string }) {
  return PRESENTED.some((p) => flow === p.flow && option.id === p.option)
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

### `src/shared/userStatus.ts`

```ts
// Where the user is in the app — the prototype's app-level settings ("User status" in the preview panel, the phone's
// settings sheet and a floating card beside the phone). Every screen that depends on it reads it here, so they all stay
// in sync: pick "User account state: Active · money on the way" once and the Home's US tab, a US stock page and the wallet all
// show that state. Picking never moves on by itself; taps in the prototype don't change it.
// In a real app these come from the user's account (KYC status, US Stocks activation, wallet, holdings).
import type { FlowOption } from '../flows/types'
import { setFlowOption, useFlowOption } from './prototype'
import { linkedBanks, otherBank, type LinkedBank } from './data/user'
import { INR_BALANCE, INR_WITHDRAWABLE } from './data/wallet'
import { offerDefault as FIRST_DEPOSIT } from './data/brokerageOffer'

/** The settings' owner in the preview (as a flow id: where the picks are remembered). */
export const USER_STATUS = 'app'

export type KycStatus = 'done' | 'pending'
/** Where the Lemonn KYC is (prod's KycStatus), while the account state is "Not active · KYC pending". */
export type KycStep = 'notStarted' | 'inProgress' | 'processing' | 'onHold' | 'rejected' | 'failed' | 'addressFailed' | 'completed'
export type UsActivation = 'kyc' | 'off' | 'review' | 'support' | 'failed' | 'active'
export type UsWallet = 'empty' | 'onTheWay' | 'funded'
export type UsHoldings = 'none' | 'some'
export type BankLinks = 'none' | 'one' | 'two' | 'three' | 'sbi'

/**
 * Screens that change with the user status: the settings float beside the phone on these (desktop preview). The Home,
 * its US tab screens (each one sets the status to its own state on arrival, then follows a pick), a US stock page and
 * the wallet's US tab.
 */
/** The add-money screens and the wallet: the bank row and its sheet change with the user's linked banks. */
const BANK_SCREENS = ['deposit-01', 'deposit-06', 'deposit-07', 'deposit-08', 'deposit-09', 'us-stocks-21', 'us-stocks-22', 'us-stocks-23', 'us-stocks-24', 'us-stocks-53', 'us-stocks-54', 'us-stocks-95']

/** F&O home, one per product tab: the KYC card in its hero changes with the KYC and F&O / Commodities statuses. */
const FNO_HOME_SCREENS = ['fno-01', 'fno-08', 'fno-15', 'fno-16']

const STATUS_SCREENS = ['stocks-01', 'stocks-09', 'stocks-10', 'stocks-13', 'stocks-14', 'stocks-15', 'stocks-16', 'stocks-17', 'stocks-19', 'stocks-20', 'stocks-21', 'us-stocks-13', 'us-stocks-53', 'us-stocks-54']

/** Screens whose money, trades or buttons follow the Indian journey (useInrJourney): homes, wallet, add money, order pads,
 *  F&O positions, Profile. The money and trades settings float beside the phone there. */
const INR_SCREENS = ['stocks-01', 'stocks-12', 'fno-01', 'fno-08', 'fno-15', 'fno-16', 'fno-48', 'deposit-01', 'deposit-09', 'us-stocks-33', 'us-stocks-34', 'us-stocks-47', 'us-stocks-53', 'profile-01', 'market-11', 'dash-01']

/** The app-level user status settings. */
export const userStatusOptions: FlowOption[] = [
  {
    // One list for the whole way in, in order — one row of states (18 Nov, the user's call; was three settings: US
    // Stocks activation, then USD wallet and US holdings under "Active"): not active while the Lemonn KYC is pending
    // (US Stocks can't be activated until it's done), not active, the activation steps, then active with $0, money on
    // the way, money in the wallet, US holdings. The values are the UsJourney steps.
    id: 'account',
    group: 'User status',
    label: 'User account state',
    picker: 'dropdown',
    floatPicker: 'dropdown', // one select beside the phone too (4 Dec: the pill column ran off the screen)
    values: [
      { value: 'kyc', label: 'Not active · KYC pending' },
      { value: 'activate', label: 'Not active' },
      { value: 'review', label: 'Under review' },
      { value: 'support', label: 'Under review · contact support' },
      { value: 'failed', label: 'Activation failed' },
      { value: 'activated', label: 'Active · $0' },
      { value: 'onTheWay', label: 'Active · money on the way' },
      { value: 'ready', label: 'Active · has money' },
      { value: 'holding', label: 'Active · US holdings' },
      // Before US Stocks launches (7 Dec, the user: was a separate "US Stocks coming soon" toggle on Stocks → Home): the
      // US tab is a coming-soon page; everywhere else the account counts as not active. Last in the list (8 Dec, the user).
      { value: 'soon', label: 'US Stocks coming soon' },
    ],
    // The prototype opens on a user who's all set: activated, money in the wallet, holding US stocks.
    default: 'holding',
    floatOn: [...STATUS_SCREENS, ...FNO_HOME_SCREENS],
  },
  {
    // Money on the way, more than once: a US deposit takes 1–2 working days, so adding money again before the first one
    // lands means two or three on the way (20 Nov). The wallet's bar and Home's card add them up; their sheet shows each one.
    id: 'deposits',
    group: 'User status',
    label: 'Deposits on the way',
    showIf: { account: ['onTheWay'] },
    values: [{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }, { value: 'three', label: 'Three' }],
    default: 'one',
    floatOn: [...STATUS_SCREENS, 'us-stocks-28', 'us-stocks-93'],
  },
  {
    // How the oldest deposit on the way is doing (20 Nov). Taking longer: past its day, still with the US bank — the
    // sheet says it's taking longer than usual, the money is safe, and a failed one is refunded to the bank it came from.
    // Failed: the US bank sent it back — where it stopped, the refund, Try again and Contact support. Home's card and the
    // wallet's bar say so.
    id: 'depositStatus',
    group: 'User status',
    label: 'Deposit status',
    showIf: { account: ['onTheWay'] },
    values: [{ value: 'onTime', label: 'On time' }, { value: 'delayed', label: 'Taking longer' }, { value: 'failed', label: 'Failed' }],
    default: 'onTime',
    floatOn: [...STATUS_SCREENS, 'us-stocks-28'],
  },
  {
    // Indian stocks in Portfolio (26 Nov, user: developers need every empty state). Empty = no Indian holdings, no open
    // orders, no SIPs and no order history: Holdings shows its empty state and ₹0 on the IN P&L card, and each Orders
    // list (Open, SIP, History) its own. Positions are always empty in the prototype.
    // 9 Dec, the user ("treat it like a real app"): one of the four steps every Indian screen follows (see useInrJourney):
    // F&O positions and orders, Stocks holdings, a stock page's "Your holdings", watchlists, DASH. Only counts once there
    // is money (a user with ₹0 has no trades).
    id: 'inPortfolio',
    group: 'User status',
    label: 'Indian trades',
    values: [{ value: 'some', label: 'Holdings, positions & orders' }, { value: 'none', label: 'None yet' }],
    default: 'some',
    floatOn: [...INR_SCREENS, 'us-stocks-05', 'us-stocks-06', 'us-stocks-77', 'us-stocks-91', 'us-stocks-92', 'us-stocks-100'],
  },
  {
    // Money in the ₹ wallet (9 Dec, the user): ₹0 (never added) → the first deposit credited (the brokerage waiver lands;
    // the home celebrates it once) → money in the wallet. Every balance in the app (wallet, Add money, the order pads'
    // "Balance", F&O "Avail.", Profile) reads useInrBalance(), so they always agree. KYC pending reads as ₹0; a user who
    // has just finished KYC has not added money yet, so "Has money" reads as ₹0 there too.
    id: 'inrMoney',
    group: 'User status',
    label: 'Money (₹ wallet)',
    picker: 'dropdown',
    floatPicker: 'dropdown',
    values: [{ value: 'none', label: '₹0 · never added' }, { value: 'credited', label: 'First deposit · waiver credited' }, { value: 'funded', label: 'Has money' }],
    default: 'funded',
    floatOn: INR_SCREENS,
  },
  {
    // Where the Lemonn KYC is, under "Not active · KYC pending" (4 Dec, the user: every KYC case on the home). Prod's
    // KycStatus. The Stocks home's card (both tabs) and F&O home's cash card follow it. "Completed" is the green card prod
    // shows for the first few visits after KYC (the rest of the app then counts KYC as done).
    id: 'kycStep',
    group: 'User status',
    label: 'KYC status',
    picker: 'dropdown',
    floatPicker: 'dropdown', // one select beside the phone too (4 Dec: the pill column ran off the screen)
    showIf: { account: ['kyc'] },
    values: [
      { value: 'notStarted', label: 'Not started' },
      { value: 'inProgress', label: 'In progress' },
      { value: 'processing', label: 'Under review' },
      { value: 'onHold', label: 'On hold (KRA)' },
      { value: 'rejected', label: 'Rejected' },
      { value: 'failed', label: 'Failed' },
      { value: 'addressFailed', label: 'Address check failed' },
      { value: 'completed', label: 'Completed · success card' },
    ],
    default: 'notStarted',
    floatOn: [...STATUS_SCREENS, ...FNO_HOME_SCREENS],
  },
  {
    // F&O and Commodities activation, after the Lemonn KYC (4 Dec, the user: prod's FnoKycStatus / McxKycStatus). F&O home
    // shows a card per tab — Equity and Strategies: F&O; Commodities: MCX — until the segment is active. Prod has one
    // status per segment; the prototype puts both on one pick. "Proof received" is MCX only (F&O reads it as in progress).
    id: 'fnoKyc',
    group: 'User status',
    label: 'F&O & Commodities',
    picker: 'dropdown',
    floatPicker: 'dropdown', // one select beside the phone too (4 Dec: the pill column ran off the screen)
    // Also under "KYC pending": once the stocks KYC is submitted, F&O home shows the segment's card with its own status
    // (only Not started / In review / Proof received can happen then; the rest read as Not started).
    showIf: { account: ['kyc', 'activate', 'review', 'support', 'failed', 'activated', 'onTheWay', 'ready', 'holding'] },
    values: [
      { value: 'active', label: 'Active' },
      { value: 'notStarted', label: 'Not started' },
      { value: 'processing', label: 'In review' },
      { value: 'proofReceived', label: 'Proof received (Commodities)' },
      { value: 'failed', label: 'Failed' },
      { value: 'reset', label: 'Reset · activate again' },
    ],
    default: 'active',
    floatOn: FNO_HOME_SCREENS,
  },
  {
    // Bank accounts linked to Lemonn (KYC adds the first). None = the add-money screens ask for one first.
    id: 'banks',
    group: 'User status',
    label: 'Bank accounts',
    picker: 'dropdown', // a dropdown like User account state (18 Nov: five choices didn't fit a segmented row)
    // Three / SBI only: with an account at a bank US Stocks money can't go from (State Bank of India).
    values: [{ value: 'none', label: 'None' }, { value: 'one', label: 'One' }, { value: 'two', label: 'Two' }, { value: 'three', label: 'Three (+ SBI)' }, { value: 'sbi', label: 'SBI only' }],
    default: 'three',
    floatOn: BANK_SCREENS,
  },
]

const option = (id: string) => userStatusOptions.find((o) => o.id === id)!
const useStatus = (id: string) => useFlowOption(USER_STATUS, id, option(id).default)

/** The account state as a US Stocks step: "US Stocks coming soon" counts as not active. */
const journeyOf = (account: string): UsJourney => (account === 'soon' ? 'activate' : (account as UsJourney))

/** US Stocks hasn't launched yet ("User account state: US Stocks coming soon"): the Home's US tab is a coming-soon page. */
export const useUsComingSoon = () => useStatus('account') === 'soon'

/**
 * The Indian side of the account as one step (9 Dec, the user: "treat it like a real app, the logic should work for all
 * the things"). Every screen with the user's money or trades reads this (or the hooks below) instead of its own sample:
 * - 'kyc'      KYC not done: ₹0 everywhere, no trades; trading and adding money lead to finishing KYC.
 * - 'noMoney'  KYC done, never added money: ₹0, no trades; Buy / Deposit become Add money, the first-deposit offer shows.
 * - 'credited' The first deposit has landed and the brokerage waiver is credited: the deposit in the wallet, no trades yet;
 *              the home celebrates the waiver once.
 * - 'funded'   Money in the wallet, no trades yet: empty positions / holdings / orders, ₹0 P&L.
 * - 'trading'  Money and trades: the full sample data.
 */
export type InrJourney = 'kyc' | 'noMoney' | 'credited' | 'funded' | 'trading'

export function inrJourneyOf(account: string, kycStep: string, money: string, trades: string): InrJourney {
  if (account === 'kyc' && kycStep !== 'completed') return 'kyc'
  // Just out of KYC ("Completed · success card"): no money yet unless the first deposit was credited.
  if (account === 'kyc') return money === 'credited' ? 'credited' : 'noMoney'
  if (money === 'none') return 'noMoney'
  if (money === 'credited') return 'credited'
  return trades === 'some' ? 'trading' : 'funded'
}

export function useInrJourney(): InrJourney {
  return inrJourneyOf(useStatus('account'), useStatus('kycStep'), useStatus('inrMoney'), useStatus('inPortfolio'))
}

/** KYC not done yet: trading, adding money and withdrawing lead to finishing KYC. */
export const useKycPending = () => useInrJourney() === 'kyc'

/** No money in the ₹ wallet yet (KYC pending or done): ₹0 balances, Add money in place of Buy, the first-deposit offer. */
export const useNewUser = () => { const j = useInrJourney(); return j === 'kyc' || j === 'noMoney' }

/** No Indian holdings, positions or orders yet (anything short of 'trading'). */
export const useInPortfolioEmpty = () => useInrJourney() !== 'trading'

/** The ₹ wallet's balance for this step: ₹0, the first deposit, or the sample balance. One number for the whole app. */
export function inrBalanceFor(journey: InrJourney): number {
  return journey === 'kyc' || journey === 'noMoney' ? 0 : journey === 'credited' ? FIRST_DEPOSIT : INR_BALANCE
}
export const useInrBalance = () => inrBalanceFor(useInrJourney())
/** What can be withdrawn today: all of a fresh deposit; with the sample balance, what has settled (INR_WITHDRAWABLE). */
export const useInrWithdrawable = () => { const j = useInrJourney(); return j === 'funded' || j === 'trading' ? INR_WITHDRAWABLE : inrBalanceFor(j) }

/** Marks the first deposit as landed (Money added, from the claim): the home then celebrates the credited waiver. */
export const creditFirstDeposit = () => setFlowOption(USER_STATUS, 'inrMoney', option('inrMoney').default, 'credited')

export type FnoKyc = 'active' | 'notStarted' | 'processing' | 'proofReceived' | 'failed' | 'reset'
/** Where the user is with F&O / Commodities activation ("User status → F&O & Commodities"). */
export const useFnoKyc = () => useStatus('fnoKyc') as FnoKyc

export type UserStatus = { kycStep: KycStep; kyc: KycStatus; us: UsActivation; usWallet: UsWallet; usHoldings: UsHoldings; banks: BankLinks }

/** The user status as picked (settings under one that's off keep their last pick). KYC comes from the activation list. */
export function useUserStatus(): UserStatus {
  const account = journeyOf(useStatus('account'))
  const step = useStatus('kycStep') as KycStep
  const kycStep: KycStep = account === 'kyc' ? step : 'completed'
  // Completed: the success card still shows (the Home stays on its KYC layout), but KYC counts as done everywhere else.
  return { ...statusOf(account), ...(account === 'kyc' && step === 'completed' ? { kyc: 'done' as const } : {}), kycStep, banks: useStatus('banks') as BankLinks }
}

/** One account state as the activation, wallet and holdings it means. */
function statusOf(step: UsJourney): Omit<UserStatus, 'banks' | 'kycStep'> {
  const us: UsActivation = step === 'activate' ? 'off' : ['kyc', 'review', 'support', 'failed'].includes(step) ? (step as UsActivation) : 'active'
  return {
    kyc: us === 'kyc' ? 'pending' : 'done',
    us,
    usWallet: step === 'activated' ? 'empty' : step === 'onTheWay' ? 'onTheWay' : 'funded',
    usHoldings: step === 'holding' ? 'some' : 'none',
  }
}

/**
 * The bank accounts the user has linked, as picked in "User status → Bank accounts" (primary first). Money in the USD
 * wallet (on the way or landed) came from a bank, so then "None" counts as one — as in the real app, a user with money
 * moving always has a bank.
 */
export function useLinkedBanks(): LinkedBank[] {
  const picked = useStatus('banks') as BankLinks
  const { us, usWallet } = statusOf(journeyOf(useStatus('account')))
  const moneyMoved = us === 'active' && usWallet !== 'empty'
  const banks = picked === 'none' && moneyMoved ? 'one' : picked
  const linked = { none: [], one: linkedBanks.slice(0, 1), two: linkedBanks, three: [...linkedBanks, otherBank], sbi: [{ ...otherBank, primary: true }] }[banks]
  return addedBank ? [...linked, addedBank] : linked
}

// A bank account added in the prototype ("Add bank account" → verified). Kept in memory, so a reload starts without it.
let addedBank: LinkedBank | undefined
let addBankOpener: string | undefined
let addBankForUsStocks = false

/**
 * An add-money screen (₹ or US) or the US Stocks activation opens "Add bank account": remember which, so the verified
 * account comes back to it. `usStocks`: the account is for US Stocks, so it must be at a bank that can send money abroad.
 */
export const startAddBank = (fromScreen?: string, { usStocks = false }: { usStocks?: boolean } = {}) => { addBankOpener = fromScreen; addBankForUsStocks = usStocks }
/** "Add bank account" was opened from US Stocks: only the supported banks can be added. */
export const addBankForUs = () => addBankForUsStocks
/** The add-money screen that opened "Add bank account" (undefined when it was opened straight from the screen list). */
export const addBankReturnScreen = () => addBankOpener
/** The ₹1 check passed: the account joins the linked banks, and the add-money screens pick it. */
export const linkBank = (bank: LinkedBank) => { addedBank = bank }
/** The account added in this session, if any. */
export const newlyLinkedBank = () => addedBank

/**
 * Where the user is with US Stocks, as one step: KYC pending → 'kyc'; not activated → 'activate'; under review /
 * contact support / failed; activated → $0 'activated', 'onTheWay', or with money 'ready' / 'holding'.
 * (The Stocks flow's UsState uses the same names.)
 */
export type UsJourney = 'kyc' | 'activate' | 'review' | 'support' | 'failed' | 'activated' | 'onTheWay' | 'ready' | 'holding'

export function usJourney({ kyc, us, usWallet, usHoldings }: UserStatus): UsJourney {
  if (kyc === 'pending' || us === 'kyc') return 'kyc'
  if (us === 'off') return 'activate'
  if (us !== 'active') return us
  if (usWallet === 'empty') return 'activated'
  if (usWallet === 'onTheWay') return 'onTheWay'
  return usHoldings === 'some' ? 'holding' : 'ready'
}

export const useUsJourney = () => usJourney(useUserStatus())

/** Sets the user status to one US Stocks step (a US tab screen showing its own state sets it on arrival). */
export function setUsJourney(step: UsJourney) {
  setFlowOption(USER_STATUS, 'account', option('account').default, step)
}
```
