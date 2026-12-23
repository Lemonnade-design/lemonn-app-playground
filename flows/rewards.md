# Flow: Brokerage rewards (`rewards`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `c56598f0` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

First-login reward (₹0 brokerage on 100 orders), Lemonn vs other brokers, and the brokerage waiver — eight versions of the Brokerage page.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/rewards · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/rewards.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|
| `rewards-04` | KYC so far (walkthrough) | [4375:27294]() | `kyc-21` | Start of the KYC walkthrough (Figma "Customised brokerage triggered just after PAN verification"): the live app\ |
| `rewards-01` | Welcome reward (first login) | — | — | Final version (9 Dec): the user\ |
| `rewards-05` | KYC · Personal details (walkthrough) | [4375:27884]() | — | Where "Redirecting you to KYC" lands: the next KYC screen, Confirm details (Personal details), as a screenshot that scrolls. The walkthrough ends here. |
| `rewards-06` | Brokerage plan · designs only (share link) | — | — | The brokerage plan on its own, for sharing the designs: the Apple Card folder unwrapping → the plan → Claim now → the success screen, where it stays (the loader fills, nothing opens). Replay and the Savings / Credits switch float beside it (and on a phone). |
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

### Share links

- **KYC walkthrough:** `?exact&present=rewards.reward#/rewards-04` (below).
- **Brokerage designs only (rewards-06):** `?exact&present=rewards.replay,rewards.reward#/rewards-06` — the plan on its
  own: the Apple Card folder unwrapping → the plan → Claim now → the success screen, where it stays (the loader fills,
  nothing opens). Replay and the Savings / Credits switch float beside the phone (and as two buttons on a phone).
- The reward starts on **Brokerage credits** (design ask, 9 Dec).

### Credits explained (setting, Brokerage credits only)

Feedback (10 Dec): Credits sells two discounts at once — ₹20 → ₹5, then "extra 25% off with credits" — across five
figures (₹20, ₹5, 25%, ₹10,000, ₹17.5), and the price you actually pay (₹3.75) is never stated. Four versions explain
it more simply; the flow, the coupon and the comparison stay as they are, only the words and the figure each leads with
change. **Current** stays the default. On a phone: a floating Now / A / B / C / D switch (shown with Credits only).
Link: `?exact&present=rewards.replay,rewards.reward,rewards.creditsCopy#/rewards-06`.

| Version | Coupon | Comparison (Lemonn) | Strip |
|---|---|---|---|
| Current | Brokerage per order ₹5 (₹20 struck) · "Save extra 25% off with Brokerage credits" · Brokerage credits included ₹10,000 | ₹375 · ₹3.75 per order | You will save ₹17.5 per order |
| A · Final price first | **You pay per order ₹3.75** (₹20 struck) · "₹5 brokerage, 25% paid by your credits" · Brokerage credits included ₹10,000 | ₹375 · ₹3.75 per order | You save ₹16.25 on every order |
| B · The sum | ₹5 (₹20 struck) · "**₹5** − **₹1.25** from credits = **₹3.75**" · Your brokerage credits ₹10,000 | ₹375 · ₹3.75 after credits | You save ₹16.25 on every order |
| C · Who pays what | ₹5 (₹20 struck) · "Your credits pay **₹1.25** of every order" · Your brokerage credits ₹10,000 | ₹375 · You ₹3.75 + credits ₹1.25 | Credits pay 25% · you save ₹16.25 |
| D · Plain words | ₹5 (₹20 struck) · "Plus a bonus that pays 25% of it for you" · Brokerage bonus ₹10,000 | ₹375 · ₹3.75 with bonus | With the bonus you pay just ₹3.75 |
| E · Extra 25% off (Figma 4394:28028, built exactly) | A wider 320 × 171 ticket: ₹10 (₹20 struck) · "Until 31st Mar’27" · dashed rule · a 32 square, "Extra 25% Off" over "On your next 3000 orders" · ₹10 struck → ₹7.5. Title "Example: Brokerage pay on 100 orders" | ₹375 · ₹3.75 per order (as Current) | You will save ₹17.5 per order (as Current) |
|   · Gift icon (E only, 10 Dec) | In Figma's empty square: a 3D gift — Lime (default), Dark, White, Open with a % coin — or L3's flat Redeem icon. It pops in with the foot, then wiggles every few seconds. Filter "Gift icon" / the Lime·Dark·White·Open·Flat switch | | |

A–D use the exact saving, ₹16.25 an order (₹20 − ₹3.75), which also matches the ⓘ sheet; Current keeps Figma's ₹17.5.

### KYC walkthrough (rewards-04 → kyc-21 → rewards-01 → rewards-05)

For showing the brokerage plan inside KYC (Figma 4375:27294, "Customised brokerage triggered just after PAN
verification"). Link: `?exact&present=rewards.reward#/rewards-04`.
- **rewards-04 · KYC so far** — the live app's KYC as nine screenshots from the user's recording (launch, mobile number,
  OTP, biometrics, PIN, email, "Let's start your KYC", PAN found, PAN entered), clicked through: a tap anywhere shows
  the next instantly (no swipe; all nine are loaded up front). The name, phone number and PAN on them are replaced with the sample user's (Rohan
  Mehta, 9876543210, ABCPM1234K — shared/data/user.ts); the phone's own status and navigation bars are cropped.
  `screens/KycDemo.tsx`, `assets/kyc-demo/`.
- **kyc-21 · Getting your details** (kyc flow) — the playground's own fetching screen with the Lemonn lemon searching
  (Figma 4375:27835's art, cropped, floating gently), PAN → personal → bank coming back one after another (0.9 s each);
  a tap anywhere opens the brokerage plan.
- **rewards-01** — the brokerage plan as below, cross-fading in from kyc-21 (`enter: 'fade'`: no sideways push while the
  folder rises); Claim now → success → "Redirecting you to KYC" (4 s) →
- **rewards-05 · Personal details** — the next KYC screen (Confirm details) as a screenshot that scrolls. The
  walkthrough ends here.

### My designs (rewards-01) — final: V3 with the Apple Card folder

**Final (9 Dec):** rewards-01 is V3 with the Apple Card folder. The only settings are **Reward** (Brokerage savings ·
Brokerage credits) and **Replay welcome** — on a phone a floating Savings / Credits switch and a Replay button. Brokerage savings: ₹15 an order against
₹20 — the same card as Credits: other brokers ₹2,000 (₹20 per order) vs Lemonn ₹1,500 (₹15 per order) on the next 100,
"You will save ₹500 brokerage", and an ⓘ that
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

- 10 Dec — **Final designs** (Figma 535 savings, 575 credits, 576 credits ⓘ sheet) are the default welcome ("Coupon: Final";
  the earlier coupon, its Credits explained versions and gift icons are under "Coupon: Earlier versions").
  Savings: ₹10 per order (₹20 struck), "Save ₹10 brokerage on every order"; comparison ₹20 / order vs ₹10 / order,
  "You will save brokerage of ₹10,000" on the next 1,000 orders. Credits: ₹7.5 (₹20 struck), "Lemonn Brokerage ₹10" and
  "Extra 25% off on your 3000 orders −₹2.5"; ₹20 / order vs ₹7.5 / order, "₹12,500". Each has its own ticket shape
  (320 × 156 / 320 × 184). The folder intro, ticket flight, ₹20 → price reveal, counts and the success screen are
  unchanged. Differences from Figma: Lemonn's "10 / order" (535) shown as ₹10; the ⓘ sheet's savings worked out
  (₹10, not ₹15; ₹12.5 per order, not ₹12.75).

- 2026-12-10 — New setting Credits explained (Brokerage credits only): A Final price first, B The sum, C Who pays what,
  D Plain words; Current unchanged and the default.
- 2026-12-09 — Brokerage savings uses the Credits comparison card: 100-order totals (₹2,000 vs ₹1,500) with the price per
  order under each, other brokers first.
- 2026-12-09 — KYC walkthrough screenshots switch instantly on a tap (no swipe).
- 2026-12-09 — kyc-21 → rewards-01 cross-fades. Reward starts on Brokerage credits. rewards-06: the brokerage designs
  only, for a share link (stays on the success screen), with Replay and the reward switch floating.
- 2026-12-09 — KYC walkthrough clicked through (a tap moves on each page); Getting your details shows the Lemonn lemon.
- 2026-12-09 — KYC walkthrough: rewards-04 (KYC screenshots, ~10 s) → kyc-21 (getting your details, animated) →
  rewards-01 → rewards-05 (Personal details screenshot). "Redirecting you to KYC" now lands on rewards-05.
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

### `src/flows/rewards/assets/final/dash.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="280" height="1" viewBox="0 0 280 1" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="Line 1734" opacity="0.2" d="M0 0.5H2M280 0.5H278M6 0.5H10M14 0.5H18M22 0.5H26M30 0.5H34M38 0.5H42M46 0.5H50M54 0.5H58M62 0.5H66M70 0.5H74M78 0.5H82M86 0.5H90M94 0.5H98M102 0.5H106M110 0.5H114M118 0.5H122M126 0.5H130M134 0.5H138M142 0.5H146M150 0.5H154M158 0.5H162M166 0.5H170M174 0.5H178M182 0.5H186M190 0.5H194M198 0.5H202M206 0.5H210M214 0.5H218M222 0.5H226M230 0.5H234M238 0.5H242M246 0.5H250M254 0.5H258M262 0.5H266M270 0.5H274" stroke="#161616" style="stroke:#161616;stroke:color(display-p3 0.0863 0.0863 0.0863);stroke-opacity:1;"/>
</svg>
```

### `src/flows/rewards/assets/final/edge-credits.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="184" viewBox="0 0 320 184" preserveAspectRatio="none"><defs><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86BE34"/><stop offset="1" stop-color="#557C22"/></linearGradient></defs><path transform="translate(-21.9 -21.9)" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V187.65C341.9 197.729 333.729 205.9 323.65 205.9H40.15C30.0708 205.9 21.9 197.729 21.9 187.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" fill="url(#e)" stroke="#8CC21E" stroke-width="1"/></svg>
```

### `src/flows/rewards/assets/final/edge-savings.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="156" viewBox="0 0 320 156" preserveAspectRatio="none"><defs><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86BE34"/><stop offset="1" stop-color="#557C22"/></linearGradient></defs><path transform="translate(-21.9 -21.9)" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V159.65C341.9 169.729 333.729 177.9 323.65 177.9H40.15C30.0708 177.9 21.9 169.729 21.9 159.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" fill="url(#e)" stroke="#8CC21E" stroke-width="1"/></svg>
```

### `src/flows/rewards/assets/final/icon-percent.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame">
<path id="Vector" d="M7.99994 14.6669C7.73327 14.6669 7.47772 14.6158 7.23327 14.5136C6.98883 14.4114 6.77327 14.2692 6.58661 14.0869C6.26216 13.7625 5.98439 13.5514 5.75327 13.4536C5.52216 13.3558 5.17105 13.3047 4.69994 13.3003C4.14439 13.3003 3.67105 13.1047 3.27994 12.7136C2.88883 12.3225 2.6955 11.8514 2.69994 11.3003C2.69994 10.8336 2.65105 10.4847 2.55327 10.2536C2.4555 10.0225 2.24439 9.74472 1.91994 9.42028C1.72883 9.22917 1.58439 9.01139 1.48661 8.76694C1.38883 8.5225 1.33772 8.26694 1.33327 8.00028C1.32883 7.73361 1.37994 7.47806 1.48661 7.23361C1.59327 6.98917 1.73772 6.77361 1.91994 6.58694C2.23994 6.2625 2.45105 5.98472 2.55327 5.75361C2.6555 5.5225 2.70439 5.17139 2.69994 4.70028C2.69994 4.14472 2.8955 3.67139 3.28661 3.28028C3.67772 2.88917 4.14883 2.69583 4.69994 2.70028C5.16661 2.70028 5.5155 2.65139 5.74661 2.55361C5.97772 2.45583 6.25772 2.24472 6.58661 1.92028C6.77772 1.72917 6.9955 1.58472 7.23994 1.48694C7.48439 1.38917 7.73772 1.33806 7.99994 1.33361C8.26216 1.32917 8.51772 1.37806 8.76661 1.48028C9.0155 1.5825 9.23105 1.72694 9.41327 1.91361C9.73772 2.23361 10.0155 2.44472 10.2466 2.54694C10.4777 2.64917 10.8266 2.69806 11.2933 2.69361C11.8488 2.69361 12.3222 2.88917 12.7133 3.28028C13.1044 3.67139 13.2999 4.14472 13.2999 4.70028C13.2999 5.16694 13.3488 5.51583 13.4466 5.74694C13.5444 5.97806 13.7555 6.25583 14.0799 6.58028C14.2711 6.76694 14.4155 6.9825 14.5133 7.22694C14.6111 7.47139 14.6622 7.72917 14.6666 8.00028C14.6711 8.27139 14.6222 8.52694 14.5199 8.76694C14.4177 9.00694 14.2733 9.22472 14.0866 9.42028C13.7666 9.74028 13.5555 10.0181 13.4533 10.2536C13.3511 10.4892 13.3022 10.8381 13.3066 11.3003C13.3066 11.8558 13.1111 12.3292 12.7199 12.7203C12.3288 13.1114 11.8555 13.3069 11.2999 13.3069C10.8333 13.3069 10.4844 13.3581 10.2533 13.4603C10.0222 13.5625 9.74439 13.7736 9.41994 14.0936C9.23327 14.2847 9.01772 14.4292 8.77327 14.5269C8.52883 14.6247 8.27105 14.6714 7.99994 14.6669ZM9.66661 10.6669C9.94661 10.6669 10.1822 10.5692 10.3733 10.3736C10.5644 10.1781 10.6622 9.9425 10.6666 9.66694C10.6711 9.39139 10.5733 9.15583 10.3733 8.96028C10.1733 8.76472 9.93772 8.66694 9.66661 8.66694C9.3955 8.66694 9.15994 8.76472 8.95994 8.96028C8.75994 9.15583 8.66216 9.39139 8.66661 9.66694C8.67105 9.9425 8.76883 10.1781 8.95994 10.3736C9.15105 10.5692 9.38661 10.6669 9.66661 10.6669ZM5.83327 10.1669C5.96661 10.3003 6.12216 10.3669 6.29994 10.3669C6.47772 10.3669 6.63327 10.3003 6.76661 10.1669L10.1666 6.78028C10.2999 6.64694 10.3666 6.48917 10.3666 6.30694C10.3666 6.12472 10.2999 5.96694 10.1666 5.83361C10.0333 5.70028 9.8755 5.63361 9.69327 5.63361C9.51105 5.63361 9.35327 5.70028 9.21994 5.83361L5.83327 9.23361C5.69994 9.36694 5.63327 9.5225 5.63327 9.70028C5.63327 9.87806 5.69994 10.0336 5.83327 10.1669ZM7.03994 7.04028C7.2355 6.84917 7.33327 6.61361 7.33327 6.33361C7.33327 6.05361 7.2355 5.81806 7.03994 5.62694C6.84439 5.43583 6.60883 5.33806 6.33327 5.33361C6.05772 5.32917 5.82216 5.42694 5.62661 5.62694C5.43105 5.82694 5.33327 6.0625 5.33327 6.33361C5.33327 6.60472 5.43105 6.84028 5.62661 7.04028C5.82216 7.24028 6.05772 7.33806 6.33327 7.33361C6.60883 7.32917 6.84439 7.23139 7.03994 7.04028Z" fill="url(#paint0_linear_0_172)"/>
</g>
<defs>
<linearGradient id="paint0_linear_0_172" x1="7.99995" y1="1.33333" x2="7.99995" y2="14.6672" gradientUnits="userSpaceOnUse">
<stop stop-color="#161616" style="stop-color:#161616;stop-color:color(display-p3 0.0863 0.0863 0.0863);stop-opacity:1;"/>
<stop offset="1" stop-color="#525252" style="stop-color:#525252;stop-color:color(display-p3 0.3216 0.3216 0.3216);stop-opacity:1;"/>
</linearGradient>
</defs>
</svg>
```

### `src/flows/rewards/assets/final/icon-rupee.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame">
<path id="Vector" d="M9.52 11.5C9.64444 11.3889 9.71111 11.2489 9.72 11.08C9.72889 10.9111 9.67333 10.7667 9.55333 10.6467L7.7 8.69333L7.72 8.64667H7.88667C8.48667 8.64667 8.98444 8.46222 9.38 8.09333C9.77556 7.72889 10.0178 7.30222 10.1067 6.81333H10.3933C10.5044 6.81333 10.5956 6.77333 10.6667 6.69333C10.7378 6.61778 10.7733 6.52444 10.7733 6.41333C10.7733 6.30222 10.7356 6.21111 10.66 6.14C10.5844 6.06889 10.4933 6.03333 10.3867 6.03333H10.0867C10.0556 5.86444 9.99778 5.70667 9.91333 5.56C9.82889 5.41333 9.72444 5.26667 9.6 5.12H10.3867C10.4978 5.12 10.5889 5.08 10.66 5C10.7311 4.92 10.7667 4.82444 10.7667 4.71333C10.7667 4.60222 10.7311 4.51111 10.66 4.44C10.5889 4.36889 10.4978 4.33333 10.3867 4.33333H5.72C5.58667 4.33333 5.47333 4.38 5.38 4.47333C5.28222 4.57111 5.23333 4.68444 5.23333 4.81333C5.23333 4.94222 5.28 5.05333 5.37333 5.14667C5.46667 5.23556 5.58 5.28 5.71333 5.28H7.82667C8.11556 5.28 8.35111 5.35111 8.53333 5.49333C8.71556 5.63556 8.84 5.81333 8.90667 6.02667H5.62C5.50889 6.02667 5.41778 6.06667 5.34667 6.14667C5.27556 6.22667 5.23778 6.32222 5.23333 6.43333C5.22889 6.54444 5.26444 6.63556 5.34 6.70667C5.41556 6.77778 5.50667 6.81333 5.61333 6.81333H8.93333C8.86667 7.03556 8.74 7.22667 8.55333 7.38667C8.36667 7.54667 8.11111 7.62667 7.78667 7.62667H6.65333C6.50667 7.62667 6.38222 7.66 6.28 7.72667C6.17333 7.79333 6.09333 7.88667 6.04 8.00667C5.98667 8.12667 5.96889 8.25556 5.98667 8.39333C6.00889 8.52222 6.07111 8.64222 6.17333 8.75333L8.66667 11.4867C8.77778 11.6067 8.91778 11.6667 9.08667 11.6667C9.25556 11.6667 9.4 11.6111 9.52 11.5ZM8 14.6667C7.08 14.6667 6.21333 14.4911 5.4 14.14C4.59111 13.7889 3.88667 13.3133 3.28667 12.7133C2.68667 12.1178 2.21111 11.4133 1.86 10.6C1.50889 9.78667 1.33333 8.92 1.33333 8C1.33333 7.07556 1.50889 6.20889 1.86 5.4C2.21111 4.58667 2.68667 3.88222 3.28667 3.28667C3.88667 2.68222 4.59111 2.20667 5.4 1.86C6.21333 1.50889 7.08 1.33333 8 1.33333C8.92 1.33333 9.78667 1.50889 10.6 1.86C11.4133 2.21111 12.1178 2.68667 12.7133 3.28667C13.3133 3.88667 13.7889 4.59111 14.14 5.4C14.4911 6.20889 14.6667 7.07556 14.6667 8C14.6667 8.92444 14.4911 9.79111 14.14 10.6C13.7889 11.4089 13.3133 12.1133 12.7133 12.7133C12.1133 13.3133 11.4089 13.7889 10.6 14.14C9.79111 14.4911 8.92444 14.6667 8 14.6667Z" fill="url(#paint0_linear_0_29)"/>
</g>
<defs>
<linearGradient id="paint0_linear_0_29" x1="8" y1="1.33333" x2="8" y2="14.6667" gradientUnits="userSpaceOnUse">
<stop stop-color="#161616" style="stop-color:#161616;stop-color:color(display-p3 0.0863 0.0863 0.0863);stop-opacity:1;"/>
<stop offset="1" stop-color="#525252" style="stop-color:#525252;stop-color:color(display-p3 0.3216 0.3216 0.3216);stop-opacity:1;"/>
</linearGradient>
</defs>
</svg>
```

### `src/flows/rewards/assets/final/shape-credits.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="184" viewBox="0 0 320 184" preserveAspectRatio="none"><path transform="translate(-21.9 -21.9)" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V187.65C341.9 197.729 333.729 205.9 323.65 205.9H40.15C30.0708 205.9 21.9 197.729 21.9 187.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" fill="#000"/></svg>
```

### `src/flows/rewards/assets/final/shape-savings.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="156" viewBox="0 0 320 156" preserveAspectRatio="none"><path transform="translate(-21.9 -21.9)" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V159.65C341.9 169.729 333.729 177.9 323.65 177.9H40.15C30.0708 177.9 21.9 169.729 21.9 159.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" fill="#000"/></svg>
```

### `src/flows/rewards/assets/final/strike.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="43.8663" height="3.85701" viewBox="0 0 43.8663 3.85701" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="Line 1735" opacity="0.7" d="M0.0424183 2.85791L43.8239 0.9991" stroke-width="2" stroke="#455415" style="stroke:#455415;stroke:color(display-p3 0.2706 0.3294 0.0824);stroke-opacity:1;"/>
</svg>
```

### `src/flows/rewards/assets/final/tag-25.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="34.3388" height="14" viewBox="0 0 34.3388 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="Rectangle 36396" d="M0 2C0 0.89543 0.895431 0 2 0H32.3359C33.8627 0 34.8264 1.64166 34.0823 2.97478L28.5005 12.9748C28.1472 13.6078 27.4791 14 26.7542 14H2C0.895429 14 0 13.1046 0 12V2Z" fill="url(#paint0_linear_0_476)"/>
<defs>
<linearGradient id="paint0_linear_0_476" x1="20.0664" y1="7.10352" x2="-10.4336" y2="7.10352" gradientUnits="userSpaceOnUse">
<stop stop-color="#0F9958" style="stop-color:#0F9958;stop-color:color(display-p3 0.0588 0.6000 0.3451);stop-opacity:1;"/>
<stop offset="1" stop-color="#DEF4EA" style="stop-color:#DEF4EA;stop-color:color(display-p3 0.8706 0.9569 0.9176);stop-opacity:1;"/>
</linearGradient>
</defs>
</svg>
```

### `src/flows/rewards/assets/final/ticket-credits.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="363.8" height="227.8" viewBox="0 0 363.8 227.8" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="Subtract" filter="url(#filter0_d_0_201)">
<use xlink:href="#stroke0_0_201" fill="#D9D9D9" style="fill:#D9D9D9;fill:color(display-p3 0.8510 0.8510 0.8510);fill-opacity:1;"/>
<use xlink:href="#stroke0_0_201" fill="url(#paint0_linear_0_201)"/>
<mask id="stroke1_0_201" fill="white">
<use xlink:href="#stroke0_0_201"/>
</mask>
<path d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V187.65C341.9 197.729 333.729 205.9 323.65 205.9H40.15C30.0708 205.9 21.9 197.729 21.9 187.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" stroke-width="2" stroke="#BDE931" style="stroke:#BDE931;stroke:color(display-p3 0.7412 0.9137 0.1922);stroke-opacity:1;" mask="url(#stroke1_0_201)"/>
</g>
<defs>
<filter id="filter0_d_0_201" x="0" y="0" width="363.8" height="227.8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="10.95"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_201"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_201" result="shape"/>
</filter>
<linearGradient id="paint0_linear_0_201" x1="181.9" y1="21.8999" x2="190.539" y2="209.359" gradientUnits="userSpaceOnUse">
<stop stop-color="white" style="stop-color:white;stop-opacity:1;"/>
<stop offset="1" stop-color="#A9DD7C" style="stop-color:#A9DD7C;stop-color:color(display-p3 0.6627 0.8667 0.4863);stop-opacity:1;"/>
</linearGradient>
<path id="stroke0_0_201" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V187.65C341.9 197.729 333.729 205.9 323.65 205.9H40.15C30.0708 205.9 21.9 197.729 21.9 187.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z"/>
</defs>
</svg>
```

### `src/flows/rewards/assets/final/ticket-savings.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="363.8" height="199.8" viewBox="0 0 363.8 199.8" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="Subtract" filter="url(#filter0_d_0_35)">
<use xlink:href="#stroke0_0_35" fill="#D9D9D9" style="fill:#D9D9D9;fill:color(display-p3 0.8510 0.8510 0.8510);fill-opacity:1;"/>
<use xlink:href="#stroke0_0_35" fill="url(#paint0_linear_0_35)"/>
<mask id="stroke1_0_35" fill="white">
<use xlink:href="#stroke0_0_35"/>
</mask>
<path d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V159.65C341.9 169.729 333.729 177.9 323.65 177.9H40.15C30.0708 177.9 21.9 169.729 21.9 159.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" stroke-width="2" stroke="#BDE931" style="stroke:#BDE931;stroke:color(display-p3 0.7412 0.9137 0.1922);stroke-opacity:1;" mask="url(#stroke1_0_35)"/>
</g>
<defs>
<filter id="filter0_d_0_35" x="0" y="0" width="363.8" height="199.8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="10.95"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_35"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_35" result="shape"/>
</filter>
<linearGradient id="paint0_linear_0_35" x1="181.9" y1="21.8999" x2="190.539" y2="209.359" gradientUnits="userSpaceOnUse">
<stop stop-color="white" style="stop-color:white;stop-opacity:1;"/>
<stop offset="1" stop-color="#A9DD7C" style="stop-color:#A9DD7C;stop-color:color(display-p3 0.6627 0.8667 0.4863);stop-opacity:1;"/>
</linearGradient>
<path id="stroke0_0_35" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V109.541C335.404 112.352 330.9 118.481 330.9 125.589C330.9 132.698 335.404 138.826 341.9 141.637V159.65C341.9 169.729 333.729 177.9 323.65 177.9H40.15C30.0708 177.9 21.9 169.729 21.9 159.65V141.509C28.2398 138.643 32.6108 132.592 32.6109 125.589C32.6109 118.587 28.2401 112.534 21.9 109.668V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z"/>
</defs>
</svg>
```

### `src/flows/rewards/assets/gift/gift-dark.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><ellipse cx="32" cy="58" rx="19" ry="3.6" fill="#000" opacity=".16"/><polygon points="10,30 32,41 32,59 10,48" fill="#262626" /><polygon points="32,41 54,30 54,48 32,59" fill="#161616" /><polygon points="19,34.5 23,36.5 23,54.5 19,52.5" fill="#BDE931" /><polygon points="41,36.5 45,34.5 45,52.5 41,54.5" fill="#94C21A" /><g><polygon points="7,26 32,38.5 32,44 7,31.5" fill="#262626" /><polygon points="32,38.5 57,26 57,31.5 32,44" fill="#161616" /><polygon points="18,31.5 22,33.5 22,39 18,37" fill="#BDE931" /><polygon points="42,33.5 46,31.5 46,37 42,39" fill="#94C21A" /><polygon points="7,26 32,13.5 57,26 32,38.5" fill="#4A4A4A" /><polygon points="18,31.5 43,19 47,21 22,33.5" fill="#D4ED83" /><polygon points="42,33.5 17,21 21,19 46,31.5" fill="#D4ED83" /><polygon points="11,26.5 32,16 36,18 15,28.5" fill="#fff" opacity=".35"/><ellipse cx="24.5" cy="21" rx="8" ry="4.6" transform="rotate(-28 24.5 21)" fill="#E4F7A1"/><ellipse cx="39.5" cy="21" rx="8" ry="4.6" transform="rotate(28 39.5 21)" fill="#E4F7A1"/><ellipse cx="25.5" cy="21.5" rx="4" ry="2" transform="rotate(-28 25.5 21.5)" fill="#A6D51F"/><ellipse cx="38.5" cy="21.5" rx="4" ry="2" transform="rotate(28 38.5 21.5)" fill="#A6D51F"/><ellipse cx="32" cy="25" rx="3.6" ry="2.8" fill="#A6D51F"/></g></svg>
```

### `src/flows/rewards/assets/gift/gift-lime.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><ellipse cx="32" cy="58" rx="19" ry="3.6" fill="#000" opacity=".16"/><polygon points="10,30 32,41 32,59 10,48" fill="#B6DE45" /><polygon points="32,41 54,30 54,48 32,59" fill="#8CBF1E" /><polygon points="19,34.5 23,36.5 23,54.5 19,52.5" fill="#353F14" /><polygon points="41,36.5 45,34.5 45,52.5 41,54.5" fill="#262E0D" /><g><polygon points="7,26 32,38.5 32,44 7,31.5" fill="#B6DE45" /><polygon points="32,38.5 57,26 57,31.5 32,44" fill="#8CBF1E" /><polygon points="18,31.5 22,33.5 22,39 18,37" fill="#353F14" /><polygon points="42,33.5 46,31.5 46,37 42,39" fill="#262E0D" /><polygon points="7,26 32,13.5 57,26 32,38.5" fill="#E4F7A1" /><polygon points="18,31.5 43,19 47,21 22,33.5" fill="#3F4C17" /><polygon points="42,33.5 17,21 21,19 46,31.5" fill="#3F4C17" /><polygon points="11,26.5 32,16 36,18 15,28.5" fill="#fff" opacity=".35"/><ellipse cx="24.5" cy="21" rx="8" ry="4.6" transform="rotate(-28 24.5 21)" fill="#4A5A1A"/><ellipse cx="39.5" cy="21" rx="8" ry="4.6" transform="rotate(28 39.5 21)" fill="#4A5A1A"/><ellipse cx="25.5" cy="21.5" rx="4" ry="2" transform="rotate(-28 25.5 21.5)" fill="#262E0D"/><ellipse cx="38.5" cy="21.5" rx="4" ry="2" transform="rotate(28 38.5 21.5)" fill="#262E0D"/><ellipse cx="32" cy="25" rx="3.6" ry="2.8" fill="#262E0D"/></g></svg>
```

### `src/flows/rewards/assets/gift/gift-open.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="-8 -8 72 72"><ellipse cx="32" cy="58" rx="19" ry="3.6" fill="#000" opacity=".16"/><polygon points="10,30 32,41 32,59 10,48" fill="#B6DE45" /><polygon points="32,41 54,30 54,48 32,59" fill="#8CBF1E" /><polygon points="19,34.5 23,36.5 23,54.5 19,52.5" fill="#353F14" /><polygon points="41,36.5 45,34.5 45,52.5 41,54.5" fill="#262E0D" /><polygon points="10,30 32,19 54,30 32,41" fill="#262E0D" /><g transform="translate(-9 -13) rotate(-22 32 26)"><polygon points="7,26 32,38.5 32,44 7,31.5" fill="#B6DE45" /><polygon points="32,38.5 57,26 57,31.5 32,44" fill="#8CBF1E" /><polygon points="18,31.5 22,33.5 22,39 18,37" fill="#353F14" /><polygon points="42,33.5 46,31.5 46,37 42,39" fill="#262E0D" /><polygon points="7,26 32,13.5 57,26 32,38.5" fill="#E4F7A1" /><polygon points="18,31.5 43,19 47,21 22,33.5" fill="#3F4C17" /><polygon points="42,33.5 17,21 21,19 46,31.5" fill="#3F4C17" /><polygon points="11,26.5 32,16 36,18 15,28.5" fill="#fff" opacity=".35"/><ellipse cx="24.5" cy="21" rx="8" ry="4.6" transform="rotate(-28 24.5 21)" fill="#4A5A1A"/><ellipse cx="39.5" cy="21" rx="8" ry="4.6" transform="rotate(28 39.5 21)" fill="#4A5A1A"/><ellipse cx="25.5" cy="21.5" rx="4" ry="2" transform="rotate(-28 25.5 21.5)" fill="#262E0D"/><ellipse cx="38.5" cy="21.5" rx="4" ry="2" transform="rotate(28 38.5 21.5)" fill="#262E0D"/><ellipse cx="32" cy="25" rx="3.6" ry="2.8" fill="#262E0D"/></g><g transform="translate(0 -1)"><circle cx="32" cy="22" r="10" fill="#F5C542"/><circle cx="32" cy="22" r="10" fill="none" stroke="#C9921A" stroke-width="1.6"/><circle cx="32" cy="22" r="7.4" fill="#FFD866"/><text x="32" y="26.2" font-family="Manrope,Arial,sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="#8A5B07">%</text></g></svg>
```

### `src/flows/rewards/assets/gift/gift-white.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><ellipse cx="32" cy="58" rx="19" ry="3.6" fill="#000" opacity=".16"/><polygon points="10,30 32,41 32,59 10,48" fill="#EEF2E6" /><polygon points="32,41 54,30 54,48 32,59" fill="#D5DCC8" /><polygon points="19,34.5 23,36.5 23,54.5 19,52.5" fill="#A6D51F" /><polygon points="41,36.5 45,34.5 45,52.5 41,54.5" fill="#86B314" /><g><polygon points="7,26 32,38.5 32,44 7,31.5" fill="#EEF2E6" /><polygon points="32,38.5 57,26 57,31.5 32,44" fill="#D5DCC8" /><polygon points="18,31.5 22,33.5 22,39 18,37" fill="#A6D51F" /><polygon points="42,33.5 46,31.5 46,37 42,39" fill="#86B314" /><polygon points="7,26 32,13.5 57,26 32,38.5" fill="#FFFFFF" /><polygon points="18,31.5 43,19 47,21 22,33.5" fill="#C3EE4A" /><polygon points="42,33.5 17,21 21,19 46,31.5" fill="#C3EE4A" /><polygon points="11,26.5 32,16 36,18 15,28.5" fill="#fff" opacity=".35"/><ellipse cx="24.5" cy="21" rx="8" ry="4.6" transform="rotate(-28 24.5 21)" fill="#D4ED83"/><ellipse cx="39.5" cy="21" rx="8" ry="4.6" transform="rotate(28 39.5 21)" fill="#D4ED83"/><ellipse cx="25.5" cy="21.5" rx="4" ry="2" transform="rotate(-28 25.5 21.5)" fill="#86B314"/><ellipse cx="38.5" cy="21.5" rx="4" ry="2" transform="rotate(28 38.5 21.5)" fill="#86B314"/><ellipse cx="32" cy="25" rx="3.6" ry="2.8" fill="#86B314"/></g></svg>
```

### `src/flows/rewards/assets/kyc-demo/kyc-1.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��             ��           ��    ������9n��"9�G%��s/5�^9������N,9��8t�N61��s����W2qG2qd��g)Ň3.Q�qes'r��drgr�Q�˅�ʜHs1�p��Ǐ��q-Ň6qq9��8c�8��c�8���#�᫘�f|�,{b(�9� xf`I�����X刔��Xe�XŅ ��B�e�F g�F2�%R����3�<b,�2�)P�b�g�c�1�%b�c���f�se6JŐ�&G͐Ő����b�X�C��X3���c�G͒�f1��͚�gre2�Յ�0�bb�b�1�c�V��b�X��c��X2f��YQC,r�E ��@2�"K cL��
,r����A@2�8�D�3�#@2�(�P�e�X��)q�
)q��.Xe�(xe�,r�E ��TQ2�� ��cJ�,B�,r�$������|;�����_��"�U1)q�	C,r����x�P��"�e�P�8��Ȣd�>l���e2�QD�cR��U�O�o��>M�>��S���1RE-�#��(U�'�����������Z��,⤙L�R"�Q.9BJ���1QE�<bL�J����B��K��YPep�1�P2�)`��卄,X���|{ռ��~~f���{g��ں�z�?#�G=K.�yz���N��R�w�׷�X�\�|�.|�>l�7^���g/���������۾7�nZ�E^��m~u��O�o>m�[A���w矿�X��7i,,l	@-ƑPep�V9bdP�XĢ)2��fQ��,Ye�g��=�W��u~ݟ=q&珫��z]�Ͷ}ci筗S�uO_-�|��xo��^�����=�U��,�~}������Fr<��|���aڵ������>���w��}�~vێ��v���}�����^o���9c��<`,K2� ST,r��A ���X(��B�2Ƃ�錾9��~��ӧ�^�٢|6ϯ-�������6�ӓ�\�Sl�z1�zG���|��:�k��|�����������fy���>���~?#s�����r�?���k�w��8���u\���a����K ��,�  �S2�#(�Ԗd��l�&LK�_<���eq�X���
�Ē��3�q�D�IY\2�**�QT�T!�7��&4��d��Pe$2�TU��11\2� c���E&X�`�PY���
,�j���[2�IJ�9K��c���Be,IDYK(�cU����E�X�����YL�,�X
��&R�Q,�Y�w�߅��}�����:7ǯ�_��yޟ����5�}���c�񱮛���n����+Z�Ǥ�[K�ǽ�ߞ���u������y�ϦoA6��E�ۿ�u���b��`�u������o�:Vɔk��㔈�`K2�e,YLVX̖Ė�2b2�d[�.XdK����j���<{�>}V[w� >�]��յ;� �J�.� _�3��8�]��q�~豳�t�n�.���m�w]]��ge��ѱc�1����㩲��^1��uϦ����1�o#�u�w��;_>�� .���~͈�r�%�"TFQ
��U��(H-��W,k�,�H�e) ��),��D���"�),��l�VRe VRJH������T2�,@���YID���͖^Z���� ,����E e� e�(,"��U1Q(,�*"�B,�,�J����(���"����D�������\ŝ�)VY�� ��J P X `QK(AP
@ )%�   	`A`%T���x��,��yk�;� ZX�PYb � R(, L�E@D�  �*"�B*�%� 
J��R�I���3`�l��@�R(%�J �%D���  XP �A@("�BXETXDQQD���q9|L��e;d�U"�(� H�
% �I�1d"��(�"�(�$�b�cj��҈,�J"�L�*"��� "��ǋ���%���Wl�,J�@�� EP �DT�I�D��(A` ��DQ%P P	aE�'/��+1�h� @��@���AYj"�@   b*��(�"�YB
(�D` YQ`Q8��Ps�4wȱ��	P)(
�Q*��DTE� E��Q J	DUIDQ%e%D�E��%	U'/����/lJ���,�)P� �( Q&B(�"��(�"��(�"�(���2�Y@�DUEaIU8��&n9�;b� 
 P� P RP� �      ���J"�TE��b��@��, ��(�NgY�Nz�S� �PIE�IBPP  �  � % "�e � K(�J"�*,"�J$�X�>g7�9�^؅P��

"�@  
%U�"�R�J"�  �"� *,��*�Q�D�@|��(�JE ��JAA@� 
E(�F<����-y�;^_�Y�s{c/>�Q @(@�U E�UI��e%$�A@R��,����@��(,E c����9�S������~�����<ۖ\�P�����~��ɽW�ϮH���,"�J"�(���E%$�B
�@�, (P ��
� ��� ��>�N��ӝ�^�>WI��2����;狷Bﱳ�w_:�g?�����w�UÞ�|�Q �(��J��J $�T%�@U�PRP�( Y�}9��ֶojܝ�>;��=���?�Y��e�q��4_���n�&�T�~�eg�˯�ö�L'k��s��Gat��uö4����u�p{��y� �H �2�X%�UIDE�Ah�`P� 
�@Og�]'+d�yzt]�5��g-����+Y���3�O��������zp��x���9ܳ���=��@
�G���wr�1@ 9��wι�8����P��Y���Y�	D TXE�Ub��)e i~9�]������\r8�   �^�}?��4��P���yˣ�� ?�r:y���<� G[����8��~݅u>���x{ro����   �"p:���>�Q���>�W8������,���
�K���=Ǐ�Q�}��      0�c����Np��ج�8� ?GU���i=����m���%��zL��z����y��Y���@q�     ϩ�Ε��:�wy���9%jID&P�E���� ��U�}_?�s�      r_s�u[��y����9��K�y��'x�tӻ������I�}q���cf��ֱ��w�7�Z<]��      �t��4l7=�p��z���X%U,,���끰s��7����        ��S��y��?�a�xW#���ci�|��<�:?��������rk�۟�p���E�t�yz�        %^����<�wq�}/>+:H*Չ��l�N�>ξo�1B�        8z�������ͯ�54�mr��y:p����:�'���}=Zg�9��<�P          �gh�t����}.t���>��|��#��                             �C^�ޯ�õ�@                                                                                                                                                                                                                      |��  ��|��                            :.�ʏ)��C�^�5� �����^�z͵���4׶��}B=�����!�>e��3ݶ�C�                         ��@xq������w��Q��ߣy���ݝ�נi[��黧i/��~#����#�ŭ�Z��͟f�?t�@                           (�ϐ@���/�{]ؓ�� p�t                                                           /����/�x���p�<'{8��k�O���W�������й����?C��=����r@                        _�����WW�zg��坠�ѿ�C'�~����K�>��>�x��x�����v��x�w�� �������� ;��w`                        ������C��m��>��wê�>���2OӲ�/Ͷ펷ޏdF��                   �;�O���g_�>��fo�g����:~��>���>C���}1�u|���}����r���)ؾx�g�|2>���}1�a��|�>ϟ�b}_)�8<�           �m}y���~��1�'W�ء�����]�g��N�g�fk�-��k]�e���ގ���}L�� N��~���;��F���r���}NG�vW��s9���ۃ����k��;�p��K��;3_˲�Ϭ������'ÿ�s�               0�    �r(       �                                                           ����)�W��P                             ί�t_OͰ�__��Kw&��/+�6�o\�                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            '\ms[���F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F��F�u���N�� '/X.͎@                             ֶ\N7/Yـ k[.�l�          ��  0����`3u��'�             ��k;0 ke֍�          y'�����G�v����^�g��?#���#�|��|���1��4�w-3�9?k�;�u�!�l^z�M��s6}S�=�          k;6��  ֶ]h�@         �u��4��ԇA�^��/��9��݆:~���<�|�F��z�����ۍO�%���1�~��l`          k[.��� �vn��wb                             �:����� Oع�޵n<n8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-8n-<l:�gހ  S�G��6c_�_���W��U��~�~j�_���W��U��~�~j�_���W��U��~�~j�_���W��U��~�~j�_���W��U��~�~j�_���W��U��~�~j�_���W��U��~�~j�_���W��U��~�~j�_���W��U��~�~j�_���W�~�xo�Gl  |~�a�]�                            �/�o����C�4#���@    ��3:����9\V�@       �              _�;懾b�B�t#���@   s�;�ym�Ϭ�|]��6OW�����Q�C��zt����k�=wH�e�,i\O{���[y+�:�қ>���ê�Z�[�����|<��z)�m� P�_+����ͻ�G����Bz��ݓs�S���4� ��˭g��o��k<߬��������@   ?@��� B�t#���@   oZ/;}����<���]6������|OS�ݼ�y8;�C�K�zA�ۿ���ǔ�Yٶ�4\�@�iK����z���ч�o�ەm�+����G[���)}�;-^�X�����u�A��罂��?��w�ni��~{�Wռ�����B�M�ϱ���r�k�<�c�(   �;懾c@ з���7�    ��Z�<����קaה                       ~��4=� ��qOɎӫ�                            گ��^V( ����R~T��j�)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Oգ��h���Z?)?V��Y~����`@(                                          �ۮ��WW���5��q8y�O0�����'�񵏑�s4ހ�i���~hcg�4-������o�-Od8=�
��6?#��:}��t�N��]?��>�c���Y����7:                 ���F���F��vC�ô׸A��C��và�m����#^� �;X�u���zݐj���t�m�u�.�:�'~:Oj:�ٍs=�uӲ                                           �� 7        A!15`0234@P"#$6Bp�%����  )2�@���U jdL�rdL���52�@���jdL���52�@)2�@���S jdL�rdL���52�@���jdL���52�@)2�@���S jdL�rdL���52�@���jdL���52�@)2�@���S jdL�rdL���52�@���jdL���52�@)23���S jdL���L���52�@���S#"��|�q.g˧��|�q/^G˧��~�z�#�Ӊz�>]8��#�Ӊz�>]8��#��нy.�Kב��Ĺ�.�Kב�/N%���x�/^GȽ8��#�Ӊs?^=8�3�Ӊs?^=�C!��d2C!��d2yd2�@�d2�C d2�C!��C!��d�C!��d2��d2�^Y�C!�"�C!���C!��e��d2!��d2���d2�^E�����|�q.g˧�|�q.gˡz�?^=8�3�Ӊs?^=8�3�Ӊz�?^=ב��Ĺ���K���!�ZL��t�^���N%���t/^G�ǧ�|�q/^G���}C���|�q.gˡs?^=8�3�iD�nG��Ĺ�k
�~1Ӊz�>]8�3�л2��e�c!���]����/��<��}��9	H?%�$:�q.gې˳���e�}��:�f3��|�q.��c1�a�/��5(��9��ͻ�)8�[��2�C�q݌v�Lعp�&Ŧ]��-���D��Wu^*���:��Fy��f�yEnI��y�6�%��MnZ�'�KE�Qo-Fݼ��IȔ����f3��s1��f3����x��\��������}�P�[����J�l�˫�!'��0�[�U�>��%N��C	L����gT̄��<$�i&8SjOe��E��N��*S>�,��bIeo�1��K���BfեGt�}&JH>]8�3�й���Kב��_��s�9��=ġ��Q���ξ��)����TDså���M����p����$���R����%3կ�o�4�,��4+��0|�q.gˡs?^=8�3迾'���4O�DG����A(*BE���~ȅ���~�=Z�(J=ăi96��31i�ߵ~>�~q��@���H��˧�~�z3��Ӊs0~���~����'q��N�Kt��Z�g�4߲!w�z�߇V�x�}�1�p�>d�d-=����_���i??�|Oك�Ӊs?^=���Ĺ�f��RHHv;/��!�UDA�)A!Fuƙm��y��&��e`�2ۡ�,��9
3�i��H?2ۡ�,��q�q��1۷C0���N%��ync1��c1���1��f3��g٘��f3��L�c1���f3���f3��3��c>��}���c1��f3����c1�#��c1���f3��3��Ӊs>]8���Ĺ�.�Kב��^���N%��t�_W��|�Ӊz�?^=���Ĺ�.�K���Ĺ�"��^��׏B��8�j#4��̺��4�U�}���F�y��2>�#
e%	d�3�nF�!��dc�$��Y^G�Da�I��'���Y�d`�T�
�K����^���N%�N��:U��:�����y1T�"DO�ry��NV��2�K��*B��}�B�'TN�g%��:�G\���"�8���R�0�5<�׿3*J 0�d�;�;�w!�<⛎���� d�x��Z9m���}żۉ6�<��S�ݒ�Ɍ촤�C�$Ȉ�kCjf7qo�����Y!�<���C�y!�<���C�y!���4�He�*���c�-�_��S���;�.2⥦��\��a�C1�����:�
vR�/=�\��p_�A+-<,��w_�"�y��Ym�����W��4��且O�+Ŕ��[���䧸��
q,�mk6�"�u^Z��j$e�J��T�v45����mm��<�<���C�C�y!�<��1�<����w����f@�ϳ���.�3 ff:fc�)D3>���C3���6�(�Y��üg��V@���%+�3ϰ�������y�#����|c.���?�ӉZ|����O����B�7O�|����� ?��'��d�� ������2�O����� ?��'��d�� ������2�O����� ?��'��d�� ����5�H�'�� ����<vǎ��65�Ca.%��_��.��+cL�Ҵ���o���44��4����a���Ց+��<�k>�2���<���/4��h�~+���;��tx�%j@������"S��He.=槻��W�#i�G�A�cn���C�0�Gd��Ğ�������hLh�M��x�ׄ��_$(�c:a0�
Eh����v-D���tW3�g��%�Kk}II�H0qZ0p�
��:@Т��-�A0�0�I	��Gt���e[�p�D��:�d8judY�x-J���_D�F;J
��
��6�� d�XD��$}�C�5��(���+R�"" �P�C���_@���F��a�X�\XnC��̅�226�Sj�-'���m�8~y7-�2>FdAɈJ��ꭆ�-��1$�7j�m"/�L��
#I�F�D�N��� @�$%H}�������nF`����>G���#��Ð֐i4� B�ֳnCHA\2t��6�
Je���v�)�W�6]!�8	�Bb>��r�Q�h�\O�����!6�����I�)/���xf�۠��Z��>�	�� �N�b�Sc��G��`��Z ��T+L�#�f����F���CkY��I%�L��yvg�ZIiz����#Cy�*c���I(��Fڐ�$���A(J��虪i�Le`�����As@9�u��
b�yX%���
����������n�������&��1T�m�6_ȗht�@�t����c���kw���C�����5/��dH�[��q�8OES]���(�Q�"R�Ea��ԃ�P�V
�A5� ��6-��� �mKTV
�@:���U�	�HLV��^��z*\4��������~��>��@M��
�Csd���-�V#�J� (R$%�P
�����7#
�xub:T�����BVO�4�6���o��Gm�r� �H8��]�	�!A��c�����9VaPd$w�x.�a�	�!A��c6�@�T�ڛ>,�S��Il��Ȇ_G"��ƒ�_������x����(e��z"�~!9� �o�#���$-Oí��*��͜=/WL3 R5vjc��1��-�Y��f@̈������]D�Ȩ�60�ݏ���p|���feI�
;
�p���"bWm��֞���c��u�{�>�^#��b�Í;:�ϒ���f���}v��mW&�p���QA���q�M�x���W/Oww�X0��_� ��g�o1�&v%��$�11��-�X��.�ܤ��5KQw����GPT7��<e�(}�ಝ6"Pל�m��bZ�Ŕ󫕄0{n6���p�n"m�i0o��g�n�$���!k��)R).a��誙b��
�-���s�0�l��Ő���L����|1IJ��,���f��C��(��}�h�� �XV�d�8l��� ��-M�N$�Z�� $�q&���؍鶢��ص�&~7�𧾚R���3��lJ�O�'���ǭ<8j�S蜻\�Ck>��YV1��;���1��]�W�EV�r�����]zQF���m�f��S��>	;��1�O�޴�3Vr�ZN�q�f���@���0�~��f���w��D�8P̮�
��"����Д]ȍ��i42#�X�HmH[_���S߮��^�ql1�N(�o��V[�r�dk� ꯫��ٿ���~̈́�����_|�u�&LX�p��Uge4墚�<ۗSbXJ�ilU|hK��U�e���i��,9RO9Y�%	B&T��pjaW���R\�#�b�W�Ɋ�1��",x�D�3
�Q�d�bU%l��K]_���ex6G~�3��#*Z�}��%�4%�,)���O�KJ�7�5$�n6A*J�n�K5$��њC�u&�D�h��>��G5��+C�n6��d�pJ��H�%jZC��֋�.���b���Dde��Ԗ�KA�]mbD��3S2�'[R֮�lKi�MI#R���%dJI��m�jI'�lֵ�	))T�2I%hp��ҹJ:��NI��y>v�����e<�q,`��¤OqN��-��{T"a0�؍�m�#�}�Ka��,t�m��LH��bHe��^.��mPIa2/T�aZ��bL�-�f��M�m�}�w���5B�ӖS�[Љ,6�cG;��72s�8
E\C�5�"ڮmd��`��dQ���1��%����"�TӋp�֔�.��4�Q2���U-�6cW!)�j�v��ώ��B�eج��%��1�?�\b\�[�Y()%?�qP?�!����&����iQt�-�xIe[gu:���D��6�M��Y@45̵�)P��s\�NJ� �ڠAK��~<�
Lg�6����#�.H��,�z�����]��}�-4����	�����(
7�q���1v�Q)�Vm2�WU~+���S�@it��LiQ�TG`�3.LD�SP{�����w�M����]簾Z�?��.�� Vg�%�V��-$�+.�y����mQ3!�r0����)�ą#��׭G�Q�BX�y&�$C�����Ҩ�G�L'� �ݙ�fC2�̆d3!��fC2�̆d3!��fC2�̆d3!��fC2�̆d3!��fC2�̆d3!��fC2�̆d3!��fC2�̆d3!��fC2�̆d3!��fC2�̆d3!��fC2���̞��P��=�!��������������������������������������������������������������������������������������������������������������������T)�D9ɓ�$<����+��H�4Gy2#�.�",��.�i�+���*����0�i+�STyh�[�m)Q)*RRI�K3"(�#KO��� �����e���Y\E�(ئ�ʘ�8ŋb�ŋ��i��]����N�V�1�&cb����
��lUa�+܋+�bDGt�X�I�b��ɴ�f���H�ݙ�� ��)5�m������� 2�����:ŭ0���:t�G��a����$�jT�">7�j-�u��oJ���0�8�¡F<&[{b�D,Lft�B(h?�A��V�!�u������2�U��(nR�l�����`?Q5��4ٹ�)ꝭ���v�2i�z��*��8[S3h�Ӗ�(u�����r�3�.7:��c7P�1%�c���T�mCxby�k��4���B��Mr��O�y\~�%�ndo�E�H�Í��a�?*��=b�>ߍ����6��������S�Ф&T?�L�����8���mڹJ�%�.<T!�md}�ἳ�<�G���#�dpl����86G���#�dpl����86G���#�dpl����86G���#�dpl����86G���#�dpl����86G���#�dpl����86G���#�dpl����86G���#�dpl����86G���#�dpl����86G���#�dPf�N��t�����8������Aj7�a�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q�ڍ��o�������F� j7�Q����&-�ڠϏa��%��,]���
�kf��]g�%uMQ|K:�h�b�c���NX����L:�������ѷ�aL��W�9b�c��c�L��ڌ�� o��)�c�;!�ϜR�,a�Ÿr�e)5�}d����\�mN�6�]x�Y2c����D��-����D�!�N�R��7�E�ͬ�^�����ݳm�*B�io�:�Ms�Ē�;!Wɞ�$ү��=��+�?�@�d'�z����ԙ�B�+�j�흭Un'u�""m.?L֥Sj�f�-�[��C�Sx~t8LJ�0W���M�n<���AKZ�I�S�]�m�J�k%�9>�}wwbt"e1�ۂ^��p�dXH�8�c\��D�:怫��cS:��uH�����E�����Υڹ��\���X�~e��%��kq	�.-���VX�Δ��L�j��sm\[į~�&�;��{Ņ��Ȱ�z���]d߫�=��+�?�@�vO��9DԆU_M�tּ*Lk|S�ˬ��b�i��bN�q)�U���s5`:5aV<�c͋Te�F�R���p�w�gP��ʙ��[���qlC1�p�+�că�� B�#^��lb�ג��\�1i��<�Ք��^��ۃ�l�M;�RdQ1_���QRa��*je?���W�P�+w���\F�+U�1w�bT����k��
�r��j��������_d����Ő��#�jKS��<�i0y�%��x�c�1)��K��?a"L�KW-�ˍ�U\ȫ;s�~���EZ[�f�[�"�U\Ȫ
�ҼE�<vI��{�f�>@~�C�5�N�I�5�	�\��-UԊ�6��͵�]���8�A̄ԜW1֙��S���s,$N�en�,n��]t�tZ�IU���ݕ-��w!Tշ/V�bB��if�G�by�q&-���J���~�B���ڹh��¾����i�XR��9��Uc��Nxr�?:G��W�9b�c���NX��]İ�f�.O����vψ@���l2�#󲪍f̼1egjOE0h����4S�`�L)�E0h����4S�`�L)�E0h����4S�`�L)�E0h����4S�`�L)�E0h����4S�`�L)�E0h����4S�`�L)�E0h����4S�`�L)�E0h����4S�`�L)�E0h����4S�`�L)�E0h����
�L1e!U�Q�� ⣵}�,�����}�vc��)1��<��ދ#t���>�$��Ĝ�ķewR�Y&2�H3ٚƪ?���l��*m�<��"$�,I{OE�R��۵�����+�*bL;�)v��LK&�E�%*���[Jz��75�'����ZXMD��>�R�Ύ�V�@v�tw��LBq�S�f��WZ��-e��|��t��[��٨�J�M&|&J�M��n*Ք�r��(�U�rܨ�z�6�D�ݝ{-N��i�mi+�e�Y�J3�DY-�ô�a&E�Vdx��,�� c)?����Ӭ��kZ�-��	��fZ�k%�_��LZ&��VM� ��?�=M�٫��t�2�H�fI5M�Di�N�i�2a3)�Uq�=xL�*�$*�:�5q�ȍ<V"ձ35�aoˆ��c�Ǝ����$B��K�ˮ��_cl���	�ѤTG�4͡R��8u��E<Wߍ<X�,�A�&4j�џ�US� G�܈1��zw�1O���ƒ�hlďP��뺜� �_�� +        P!01A "@Q2`pq����� ?�,�2̻.�2�.˲�.˲�.˲̻.˲�.˲�.˲�.˲�.˲�.˲���W��8��8b�WaF�b1��ĔpUc���ER�U5�Hc�lj+�T�",�QT�/��N�*��RL��G��i���d?b}�2�>�����4B~�y�M䄒3̱b�6BX"��yd$��� 3�^E
�"KJ
%J�"�R�VG%J�*S��w,Yw2����,�
^	c�,-�9x,dME�x�ڶն��m�m[j�Vڶն��x,X��ӌ�%&=Ib�|��a�K%VU�bX3���1@�0��NF�|��aG�_�Qb�*�:��?�#��>���⇦8����ќ>�ɡ{�-v-"�=̂�E�1ï}�)u*�v�>�Z.q6Aat�S:j�8�]���"8�3�Eג�,�>��c�^��F�9}��3A���11 �ה>���2%���g	!i��g�M	c�5�P��0���C�� m�R�!�3�]��O;V���NS�54���իA�,Omzq��� ��� 5  	      !1Q"02@AP #`aR34pq������ ?�g&>L|,��Y,�d����K8Y,�d���&>L|,��Y�#�d���g%�,��Y,�d���&>L|,��Y1�c�d��ɏ��&>L|,��Y1�Y��g%�,�p�Y�ɏ��&>L|,�q���_W'a~�vPH�:��.?�rĆ7��v���l�60�	�a��K)�������:W��2�R�'�	�w�;q��ը&����X6�<��u#m��t��+��z���	���!#��w�;,7��y�*�E��*1��I�+�X����M�l�u��a�r�g��Ã��}2C���P���)��Py�{&yG��P��:ʖ����2���T�ȓ�<XP��QS�_���[��;�wtuϣ�$�LΦ�Tb�EN���#	e(���S�_�h��ϩש�	_�m	���g�t&K�O����z��q:���Bl�h�Q��B�Q	؂/D&��n${��u�M��RK�zB��� ����Vy҂���]�_�t/:^�(�XByI����=AIu����s�/�]�` ���w(Is�(�h�S�.�C}�K���KJ�7;e�yB=A�9������ ������]�ƻo�v���5�|k���m���OƟ�w�P�Q7�,���Bt@��zv]nQK�K��5����P|�94P�(j����:�4T����]��=��ޙڦ�������8���I�Fg�nr=����9b�A�8��>� n�!;�n(���i�	폨t�jv+�S�s�+���Gm��6���+������+��n+��ek�5�~%�d�����딱6P���u9J9�x�rʈ����O �舯�=�����7�[�1 h����T�	6N���Bf��DRl� ]�r�cf�N���|&���G�G oo
LC[�O����2Aa!�]��a9X�֐��X]��b�2�/�r�P �9�(�v��{�5*I˴0�հ���u�3�+a[
�p�u�3��b#��ǈstLxx��K8n�9��ώɞ͊�{��O��;"IԦL�lP�;�.�xN��vD�j}\Zl(�����ލ��q5�������a危�N�O�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*U�W_�AY%=�W��,/�G�_z��z���RիV�Z�jիV�Z�jիV�Z�jիV�Z�jիV�Z����� J    !1"4��235AQq� B`ar#0@PRs���b��$CS�cp���ᐠ���  ?靽t�޺g�]3�����L��v��?z韽t�޺g�]3�����L��~��?z韽t�޺g�]3�����L��~��?z韽t�޺g�]3�����L��~��?z韽t�޺g�]3�����L��~��?z韽t�޺g�]3�����L��~��?z韽t�޺go]3�����L��~��?z韽t�޺g�]3�����L��~��?z韽t�޺g�]3�����L��~��?z韽t�޺g�]3�����L��v��;z靽t�޺g�]3�����L��~��?z韽t��� ➪�ᐯ|
rL{�#�tG�Wx�����.r�MU2X`������U� �`m~et���^�PЌ�#�e((/JF?%Q-?��⣼ �od�pb�p��/��AT��tL�~���-W\�Z�=U�8f9l�(�ˌ��-W-g��0h���*/�;O��`̪h�|�/�U��<`Bk�EH��3*���Ň$�7W��`���5�.e��q�Ԫ\Q��f;�UG�Fլ�2�\3	�5����T�*�t^��Qy̨���W$Roˑ�������ְX)�z{��#���g�?HR;�.B
w����;�E������,m/���j��aaA�m;��\��I����g�U��d�<����Gxr3��)<y
w����;�E��^{r]�xT$9R���U��y����?�7�������X*7���<���g�?HRx���?8�Bh��h��]a�Unx�5���.*�M�9)+/ ����B����+�6���B�W�9Ȉ�v��A����Z@rg~#����!e�i���ַ�r�l��%4�����^�\���в�����D|�ŗ.\���?��9�anE���Z2�]h�B(�������D�\G��$e�Dַ2堎���W�����n!L綣4�c��R+6��F.��h���&�
b�4Q<0�� {{��9��b�$m�'��!hq<K��h�hQ���dg�=��1WtM�U{¹��M���v���mU ��	�A\��;V�Fە��m���
^�5���#4f����Mtq_{���]p��Z�h��W�)�Q9^ZS��%���7��&]"�{t���5�8�/X�?xrD��h��$u������")��$��M����p�^y	�)�R��5MJ_��J vN�V��}TO�i!�T��k�.wh@8�w�I*�˿�r?R�����摖H�M^��n�K�na9�OC��6��bkɉXr`h�*��ZT�`}�%�ش�NA�E���'��Ó�Kǒ������{9pX��S����h�4~?���G����h�4~?���G����h�4~?���U�o%�Ƿ���.r�.r�f�Y�>oܟ�n;/b��ɭ�.��|��7�N���˭����9��r�.r�*=է&�\�j~��95U;~nk��5Ѯ�}��&��棤�s�9s�9s�j����?���X��Y.hYrT�9�������˗r���sB�`Vd�o�84�pZ�sV^��f�V�V'K�������_��X��Z�a�ſ�`լVK����F��md�Prk-W~��+�Y�V�X7�o�
�Ҩpw-ы��m������A�ğ�ūP�[�6k`���o�b�B�ҮI���,J��]��ժ�Xƺ/�XF��Z�)���TZ��G�:�U�`?	y��uÒ����^k�U�U�+�W0�b�r��+��
�+X~7 ��V��Ó+��o�偨Z�Y�s��z�UQ�����1
�Z��:�U�~@ZUc�,[�䲠_?�P�V`���Z �"��s]��΋cΪk[�k��[U΢��b���d
kX��_�bcT#�Uv`?\�Py9˞W<�yX��@9��<�8�y\��+�y����*���hUv'�e�f�E��\勖��h�q�k�c~V�,��b��ǉ���
���U�F��:��U�cB���\Ņ�yM�<��z�yXЬX�5�XP,^Si���8+��}�]��v�_f��]]�FW1k�j�M`��˘�2�7n]\���Z������W&��so�zMʃ�\U��rU؟�j�� �o���=��4W�������3���\��QI{5O&j蕗���wL���C���%gɚ�]0���A���gEg�y/H��~��8�)ඒ?�T�Gv�
�G�^�e��y��D�o{I�N�ϋ����o�V���i[��^�3˘{�
����>�h'q�p�Khw�ڧZ�s�Y��j����z�fk��ҥ��#}˺�zg�J��ʅEi��Ʊ��x�0��O��Ƭ�T&�,b�[w5�j��j�U�� �+gЭ_@�Q��E��kI$�cO{���&�ԇ�������9�e��֗��^�6�^�g�2jbj�d,o� ��f��v�fVO��ie��$���&1W��"ܡ��f�0v�:���E;U���Q�V��Ss�Z������:���1ξ�E��;k߅ኍ�Fꃉ�
�}�`Li�5,^�/7�CfĂq�A�!�6�#�q�(y�:�l���4R[facKn�{TS���`&Y4�pLy�¿�sC�q_e�{L�(�-����� ��}�[�����	�+A}�k�h�f�j7���%��洐�����b��i�-���k�o��n����y�G�Q1��&_�S���
?��B�B-�s[0�Dg�y���2A�s�0Co��֎k�
�*���U����r
O�1&���LS!�Z[ZQk����{/id~�$-�x�{�	�O�G�ރ#ӿ/���L�o{FD��nn]F�&7x�z�u����"�^p�c�d����>���_�� ��}���z� ��dn�w�d���޴^��66ƶ�Kne�{��� �?�>�rG��;��2�֒��AV��N��#pi
8�浴Q��/0�:�Zi#�S�p��)��6&_i4M|f�"������r�/|k5:�)�e� G+4�}��>)����7:74mf2�V+7��f��<թ������3��w�� ��¤�J�қo����N�'�R��z�m����W�F����{=&4�=�%�Y�v`9�����߁K�vi��>��&�Հ���1J��´�����1�Y#sY��0Q� �D ���}�:8�T���Y�#��Z;�����edn�hT9-$VF��6ǴG�n��-���kEw��!F�����"�l�8���^���+��x�nZ�w��6�h�M#r�� �(�+���;Kdр+[�4�p�*��P�����L�)�u�y��_�۽�W���������TpA�V:��W�{^;���F�i��kk�Jt�8`+J挰��Pex* iUV88|�s�{*�(��x�p ��2���ok�
�F�i�!���qFϥe@�oW��䪌B��m��⍒�7/�*3�-I�w�$p�9�����+���\;*�� �*�ypa~M% \9!y�W�U�$@ �5��k|J�\(���vU^{�Gy^��u/�Uq�������U�H���U-����ӣ��vOWs�x��z��v���E����o���Igm���v�m6�_���}Э�6j3}Y�� (�Iw��Y,��#1�I{�,���u]� W�l���6�S0�0��(X#��2�^����k��V������ob�G�[��^�� �0S:++�D���4Z���|�)4l�[ZEgk�`��;�L�qu�1ך2�B�;t�ͬ�w-n�َ4��Ez��$�
s_�S�hu�U���r)q}�+E�f�ߤ��
�4��&�!�O�����_dxvg4���t`�o�������tVrn���%4SZ���LUq�v���q�����b^O=C��>�%h�i�)��:�9�9�� ��p������x�i(]�0�����^�/5�1m{�V&���V�݄oV� �<k�t����vwڞ�^u[�
��n�t ���L-�,���Ah�m-a���h���{�P� ��S4��|p�f�DN��\��z>9] �^f�z9��ţ�װ�w����^5�D����Ef7��
�����:��|�{C࿋�ȩ.8���j����e�/7�J}a�i02��!n���f
�͙��ț��{��?�w#V�c���� �f��,�������vI����)�]+�m/�'��%����� �}�KK��PFI��؆\��r�N��C= �;/��Lc�\�����,���c情�&��L�Ă�k�a6KE��sA�;��Ҿ� �1IZw���h��f��7$�Ds:) ��5O�C�#�R+��ݫC�r���?�֞�h�W{(���"j����Lu����f�i�9���d��(FHG-�I!�F<�Z���.֦@*�,-���_#�u�%��/����GAhtM��{@�R@׺�}��,��C�*%�WC+E���ڌϒG6鼘��G#9�j��3����{,��,p�p+;K[���k�2���/S� ���X�w���{� ]l��Z��Uk��B��M�j��;>GW�6��ssU)�9�{�2+]5�K�J�!����"�\(���� ��f�Y��k5��f�Y��k5��f�Y��k5��f�Y��k5��f�Y��k5��f�Y��k5��f�Y��k5��f�Y��k5��f�Y��k5��f�Y��vؘ�-���¿m���(p� U��?��9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g7����Y��,��sy�9�Ŝ�b�o1g/��t�� Q_�[�ʛ� T�������>g��Tm��[D����E�ͅ�G��rd����"�V��@τH=��vG+�7�v�g������v�g����H�C�.q��%�f��iV�����W�j
����C	�U9"�4͔7w�kG�?���� �������i�眘�ЊX���"�m>��l�� R��#x��ԯ�@���<�#v	K�K��ֺ)?K�y,��+꣈
]m�ͤ,���+ޏ��LA��1z@�sA˹Nl>�_5F��r��l��#\�ҥ�K����M�H$��E�'��$4Q��ޢ������Z���w��U�nlv��~�� �n��������y.ڱh�ǆ�J����p�U9�6\�w|���է�?¶J��QhE��܍moGg���=��2N��-ψF/P�?�ό{�zH�1_��i��K���`v�x)[#C����x}*�{i� �>RuDJ����H�Ɨi)��e����m�� �۳��?���j�v�q��5�ҕ ����Cio�ޚ� Iی�nM^�/ٱ���T������4;5$c�.
[4�5��B�I#_�uuT^�41��j�Zm����c��r6�r���2�S�;�Q���1q�SC3�&���H}�!�\��&�g���� ��4���w�6�����;���h��kA?��� CU�	ג�<��[�_Z�	��&������G�?���� ����Y��w+����M��(��ۧ�ڟvh�d�ٸ�2EZ_ijtM%]z���~�� �n� ����9��3� �nF��5��s3�c���;�
6;�u��~���;�Y1�1��C(w����7�L��e�<Y��y����7�z3uj�N���}u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���u���kzN��	te�y��Ě[C��;J"��{�%m_趣�mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��j;��w-��[Qܶ��mGrڎ��� ���3{�	�}{�h��J�F�T�M!�4w�[3�N�2Vs\*=�n�]A�W�Kj=�}C�6�G�w�>��L.)Ҽ�� ��ЮsP#��m�P�������\���孞[��i&���n4��4Vw�6��00fM�4_�P��%���fx���W8�&��wod��U��IC�7@͊3G�spؙ�q�BKn�����-�G%��ϫ��i�E��I�ytpDdw���i�(�vVB�s�lV���+��k����^�3/bQi�}�~����},��rM�4���)�����rs�Q�,�Ԑ���<$wb���[�u����oܙe�ՒW��h�\�慮�.�.�4qZ���^� ӂ���m��8���O����e��r*v�]�O�`�)}"e!��S�|��6�Bw����e4�����#��6��>��l�RF[FDK���B��h�ػ�>_�6���}�fjh��_�����a+_��S݊m��kв��;еY��Bs�(,� ���`�f�'�\�Б݊1�9����[�B	}!I�lNu�?�����'�=���[m��j�[,�(n4�V��Y�Z[dO�
�#�&�e�����M�y�.���/l�c�Ghv�B*�ҡ����9��?�YYj��co5߫+!��3�'Ge�ޙ��g�Q�N�k�C��;�μ3i����G�w�>�X�s��z�����5h͒*})�A�����g��&[!��'7�����˥l��õ9�7����s	�K�Yc��Kƹ� *��*j��E���Y>�`mp#� �h�9Zb�U؊)^��ֆR�/H5Ծy�лВI5�wz��X�gs?Wj�q�Z}(���[l2{��|U���cmH���V��T��/��B��q8�a���3��x%Gn��F���Wn���d)�V���^
Q����U���t�V/�z=��s�V�V��۬v˒2��4�%��fƆ��
�i���8=6]�`V;t����U뀘4(~�����V��?kR��#�F}���I:P�z��ϼoi� �Y��>��Q����l�W�*o�w�>�uyD/h�1��b���腢'�Aڱ������N���7Ie�L�����vm*}]�h�õF��pSf��Ial@����0�iM1��3�w�n���pZ�f?R3�W��� mo-4b�EN��(Ob�ы��Nk�iV{H��=	�jl��2��/F.{�B�&�d�pD�+��F�$�Z�f:OԽb�껰w(Z��t}������D$�W����ӑZ�V5� �����ۢ����%��L����l�02��&�偳�*���F�8�������i��.uF�Loߢ��FpS�o�}�}C��D�ҝ�7�j��Nm9�d�(�h}���m�P�M�Q�姺A�N+�>��5��y�Je��[Z��	����O��0��O�虧g{U�^�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�I�
�&�+d����n�,�p��3���"�<�������g��qu1V�:G5�U�ɣ�cn<T}�� J�,�I��oҊ+5�Ǡ��u�i��顦5�Y��ͦ|����e�šd��x}qU�F�ī�pp�
᝗���tA�6GR�����x��A{K@����m���zf_�h|���Ui#K;��V�������*� f�^��,��q��Vk��MMZ�l�]�/��dKK�E���h{��L�e���Z/]�(춋9���z��B�+��X9ש��g��b�}��M�k��;ױ�}v�"��:�X�a������%��m0U��5I�0�9�2�w��k�Zg6�����b�}/5ת�-�1з�2QIh�Ɨs����n��$��3�=o0���e**�%d���(�^�yY^=%#[p�B�29�N��
�l��]km�NW�QzK����Ybl��Q�4V{�`��t���+`h�*�c�W�^��`�V��B�6����_������K"�٪���lQ��z:�7�t�h���͡�����M����x�zY�MoP�V+4L9�̚�e�Y��Zto���X%|r\`wcW���R0�Eͥі���ի���09^
�dv�;I���ܡ�C�cO��Z1�[ܞfM� 1"Umoo�9z{G�S�ME=_���9$��A����X�$�k��z��{j�Q�Y���4��Np����ӹ�<���Xf�Z�kiu˯�=��ͤ��jC�6Y_��i.5��:_�6At|����k����h�J�a`?j(��A��Z�FB����Nk�M��K3���բ���ߗ���:��樥}Z��Z�1/�\��hS�K�s�ĹNȍ��5���i�|8w�=�"��.�ҩ��.̧h�!c�.8�*^�GZ��j�4��g����ڎ������22:�^�zH�8�T����gx��|aϏ�{��5↊�_v�j�Q��ڴ���|�8����-��;/��K�{2{M
s����jQ���=���U�����5J�#�tw�P�����ӱi�|�d!����.W�4%9����.Ĕ�_w��V��f�1t����#�E���Hs1�Uh`Gj1�]g^$�O�w��� �g�� 0      !1 AQaq�0�����@`�P�p�ᐠ���  ?!a����Y�s���Z��8��)�R����)JR�F!J{ԐG6JR���8B�F!�s�a┥)J�C�9�)�!
Q�IcܬD�)JR����]�_���
�~%~9�
�~%~9�
�~%v;<9㝝,�]�_�w®_�]��
�v%v9�e�s�$��vt��v%~1�eؕخ3®_�]�w�~+���㝝,�]��3<*���خ3¯Ќ*�W������;J�.9#�9��9�g3�9��P�r9��̩r뜎G#�EC���rG1T9�]<�������r��*�3���s }���s9;��X����s9�G#�-NE�$w9����]��]��+���J�Wb̻��Ùv%v+�+��vt��b��®_�_���W�+�\g�\��ĳ�;:Y���¯�W�a��Uƛ���+���W.Į�%r���vt��%~+���eؕ���]�`f�뢻�X ̻�س/��/�I_��<W%�)�b�;��W⻮�G�nȆ�V3<Wt��س/���I��Ḯ�"D=z�r%�"�=rC!�C!��b9Ι�'�%�A*�d=d1�2�C!�9*Vno}������$S/6C!��z�r4C!��d9�B��$C���B�=z	RBZ!�C�G6!�CЖ��!�C��I$H���ܒ�z��z��%ȖK%��z��K$H�-F܎�{��ˍH�6��3%�7ɡ'�ND�S\�"[@�GD����A�I)H�)�-C��H��h�f]po���|(e'h�%4I(4�A(sD�A����S���#e"3Q�A��K%�䗩/RY,�&�K$H�!���%�Kԗ�/Q63�D�Ԑ�þ|b��x�/��{B5��YI�'�
t��j��p2�>ڛ)^;�Hy���%ʉ!�2�%Z�q��U��-[�TC� �v��t���%]o�M��J8BY��D7����kt�C��%$��bW`��u�3/��.�A]���=��rl_Щ�r�Q�����,�+(�ڿ�p��F�$5�t�oP�F��D���$o7������0Hc�
f�+Sq�m���t"�i�!K&>�N�bWb�؝��~ ��v$\_��C���3��r��b�G�Z!�w.=��O�����.檚�I�T��BUR,|N����{~�=����:]�]��vx���®\\=��o�i�؃����CCM�`�[l�Ο����>d�{���m��'�gFQ��Q7}>!�==����m��B���|�U��v%v+�Q�]��J�W⸺��۬GQB]F�9�I	��TVK�e�6\��E�Z�JLPMf�!̨��A*"�՜צCj,���艌���ФBTCS�D�Z$�:5*�nf.�p�K�+�]��j�N������bv8T���p8�bz8���5lp8:8	�C���p8[X�p8Hձ��p8�����'^��p8U����'WG���T���p8V��v�.�+�\;���x��+�\g��J�̻��.Į�p�2�J�WcwĮ�v;�\����wbWb��eؕخřv%v+�݊�ჰ�w��]��i�|���;EL����Ȃ��ӹ@����C�I����X��$LR�:8�2����Ĵj�:@Բ.!�6WM&t�Kh�47r@�Z�2�ͺ\J[5+e�$�&�6@���(s$:�7e#M]GUv+���<c���2�J�W��x�5�Fz�1�s���8JCCIH �K*&�"�r�
P����H곔A���{^Ь���ZZ��-[W~v!%^bd�)Eر0��±k֙+J�PrFOKW*��=sZ��:�-d� ;)nr���Mª��ZT�8����K�UP��#B!���r����3=�Z��ڱ*�Q$C��]�1+��T�v :�P�AN���F1!p��N���P�����e��q��Ңىx�	��aB�u�� jH��L�WffKUWT$'�*����],0��d2T�D�L��u���0<-��It�cBdy( .��%\��w;YT-�w�$��"s� �]K�<���RV�����˝#]�$\J�1�*�$���$��Q��S� �v8иx��+�+�a,��o_�F�5��.�6ۖ�%���X�仔(�B�AKf*�u�ؤ夒��Lj[1�D��%��j�M�8�O��3}�K��h&՜	��8i�u��r[��*vH�wr\�n�蒂�K�N�aS�m���Y�eXw#r�.4��=�����]����
��;�WbW��6+�Kw�+bW��'�_؆B�<N���%|n��ؕ�݉Y�W��+<J������,�%|n���%|n��x�����S!_Ĭ�+�w�į���į����7|S!*��d2�� �!��d2r ��5R�6!�B�C!�$�� �lEd2�%R�2�"�A	� �C!��d1F��y�X'�İOW�/���x�İOW�d+�x�ı�����X�7�,J��)��UlKŗ��,�,oX�7�;�V�^,�/���x���\�D?<y�����_���� �6L� ʏ�"� �+l���e�G̕�tx����t�l���6X{nbs��� ֘�a��oԓU�b�̣KP��'�l�Rb��X�6��Y��G��w��t�;���r�� 9�QdU/������7���'�I�x�"�3d��65��e�R��Y1M�gz N���N���7�z�yj:$MbpZ+�!���s�ݴ-q��V�d!�I6�FGC���\�D���B��t.^�����m�MW�w�\g���J�fDb�E�r���*��ǡ�J��R�	`�$	�Hk���Q�X�^˒�w��)7b�y�u��f�,��)��/z�$���sMX���-"芘�$�A��$�5�7hL��z�3�.ǐ�W_��!�~J,��$����jW�G�дգ�Ӑ���%f��(��Zq �!�΂�~+Iܲ�Fw�˥�3�s ��&�T	G�Ԩ��o�Ѝ�Z��1ܹ��Z�$�nY8?�D�|�f��^g�ᓍFۨ�O�hCR*����:�'���P&�� 	%�ċ��&��r�2/CYȴk�*�����l���11�Hr5U-���z9���/�&D�,� �N(�Ё)~��n3��͔ϑ�n��r��A���ؽ(Y�5ax�����č)�M��j��T�c��I~#����H�4��F$�Lz�!�92�F��3T=��C�D�e�CŞ&�8w�K񮊂���˸�%<�Z�Ա�3[6 ?���^n�:�1As�������m���&8�E>�6I��1D+k��r����/2��r�y�l�v��`��M
�+a�X=Cv4\��g�rG�j+~\C�%���q�t$��7G��8�e���ˢvfI*e��\!L��b����Z^P×�$������Y��2,~cR�.�}V<4�p��q�?-%��V�B4��@�+%�d�y��B�P��
&E�m'�e��S�^fF8/1��B~tD4H��M8t~,�'�>������.rጿ�ۋ�X��r��D:�� ��m��r�� �����j�,a�;"__� HM*�*2�� ��CO��!i�/��'��B�%�!"�U		(�TmC�k���� Ks��Ӫ��M�����L\ؖ��^�7UQ;��r��9$u��Ѵ���M�D�R���/� ��Eh��ҼByK$�6n%$W=�ND�t)���D�b���-�Z%9َq��\�x��ބ��]~q�-^�31��N�j��@���LZ��ɸ��[���0��U����]aQ��8�R�j<��Q-���nS�Qk�8�����)����"�`�A&��ݯ�%����b''ԡ�9V���	5J�SD1��e�g�jFaV����W��ܹ(id������N7��������>L��t]�t;�\�q�4#-qΦ�m�P�[��\S��(*K�gZ����U��GdŎT��(�y �X-3
�B��؂���5Rêd��iIij@�j����_�F�CF�J�tp �<'�{��}MC!����i8�$�Q~��jesiM�� �v�ߥS�I� f�x}04&!6�5�>�k)&tT�k���"s�� �[Mb��+�K� һyaJ�A����!^�s�fJ��C"<�'�� ۨ�ҿ!{.�@<R�.��.˫��C�^Iu̕�D�jGE݈6���W"���/��84�Z�_d�K������q��"�I���ˣ_S�X=�9��`GZ[�xG	�:��T� �΄�|!��14�)2�2܁ �H�d~���q�)�tJ�BM�Eʴk
�X���L��V[j��' Fޔ{�D}���sV�PT�_H��#K"����١>h�ʤ����e\��a���iѺ+#Ի�)�E���JR�������4��OW(S��:Kg��H�%K(h��S1�2���ӭ�1�Fs%^��1X���~��cU��/}���ԪP�� �$�F�I�@�r��z�`1[qw��yBJR8�Szcs!h��*[:	�$�J!!�fJ�6t��?dX�� ���q�P��\[�;F�~��|Jz�iJuy)���7��"�tM�.�;6�8�M2'��4�����'�:IZ=	Q9�\��T���q�7�D�7�Y����d �umY'������i!y�[��-FK�Tmd�O@��(��0�ܻ�
Q,ɨKH�e(��ʭ�RC�[t��T��n��B꫍"`}UWm��d"X�l|ȩQ�ऺn��*�A\~��&�k&�)ƀZ��E��^�,�����
}�8�DT~�8R�PH��?���[�FG���5�.��M�j�T�Ex(o%�M�2A7j�C^F̓Aw4BRc�vۢfD:"jMFb�T}�)��� ܳ�i:�l�����L�u<s�̇�["P�č���h����h�ĸ��I2&嚷3��K��#M�RIyNm8VpAwp�%J��c	+�2�*U���Or�BP����\8d��+�~�|�����6���A�^_�4N����-NO�R:�'K��oQJ���؉^����ɒ�*�B�P����`���C�Կ�G7�A��ޕO�����Qȧ�:K"n�F��H=ML<�]��7��A�jCF�{�-�l�y��aY���A;�td�H����U��k�
�T�6��
\�'��a�"�]�B^��/�*�������U}}�y'9�U�R�Jq]"{�TH����"0>ن��_Ȍ�afT���Д{pj�CmP�y$�i����$4��r�2�#^�7� Ȕ��-�f�-j4l3C+�͑�BIɸ������J9T���v��*�t�A(��yV��j���I(�lR�C��P���%<�,�W)����E*�^CY�����N��UM�^���І�y\<���YCU��a��Ytp��6L��$�%	~3j4Z(U�kIK64h$��%܊%ۮ��M$�)���­�`�%f��Uz;��-Ѹk^��Pf�Ky���o�W�`�m�TP�]��ơK�e�{��9�� �{q`l��6��`l��6��`l��6��`l��6��`l��6��`l��6��`l��6��`l��6��`l��6��`lh�6�e�w�ݭ��p�j��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;��C��;�Jr�TăP��f�A��u���<��7������(�4Ƨ��D]���Q]����	<E��?�Տ�~m枺�Ppr�$O��JO�a�FB٬�5U�plaQkt"���a� ��ڱ�V��g�FB��0="
u� i��
�q<�U��À��Х4�RR�|�s�-�#0T<�&�[5J[��?�I$�in%PW8}�cMф)�X���-��
<��iM�U�����j�d"A����]��h�ߩ�������l	�f=9>%�����贉�U�1VF�FU
��R����/������1��4ƞә@��Y%����j��ܫRB7�)�*"ћ����jy�4��A���W���v�U��ZNRU)���j�󑄶�5P�s�2�X4of��)ѷ�"�
��\�KH��d;���磹��JZv5e83R�5s��q��~�^$癅F��j���e���VEŴTc��Ķ0��%��6v�!~o�j��Z?��ꬡ�e~��d������j�bV�h�ë�i*�J�;�c��ޟ��'��ыRW�ݛ�(i�?��7��nȗZ�^I>��q�Kz'U��{ۚ��K;�~���B�ķ�����;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�c���;�a1�����d�m��#��Y�$Cc�~�!�c�1�c�1�c�1�c�1�c�1�c�1�c�1�c�1�c�1��3�jA������&l\�'o�G������ι�'����M��k��g�k��5���B;ĹW��C�!4��5�����]腇L�o��o�8Y��̓ޓ�,����nI�gq<l�Y�ȭ�|�NdY�9�Z�c8� ?�.�YOV'�-'4���G����o�ՉK�����J8��5~��ކ���5gqVADCe�\:��B2����|f[T��+1�<�BY*��_�Fd_EV�1�MR!i�"9�֏�)�����(�X�,%��j,Jn�%y*�R���A����,nb3�MS%
8(�X���#�Z��*�*Z��?�w(� ;w��I��kW��3T��<n;���J���\�I=������LX��F�fP24�u+"�BH�f�eQ{J��+� Q:_��$D�"2�MXlQ�=)�"miDV[n�Z�QrWX�k'�ޣ��!E�B{DT{�UN�֔8�lktT�H4�R�A�ӵ�x�Q�?���EM[]r�:ul�-���5>�DoI�L���I�a�I�X"ߨ��Sr��)m։��J�I�Iq��<�Ljͮrr��NL�!�"�ʠ�a��uMБ�B�c���hl5��8k��t�M�O@��z�rJC79G���'D���3�I��L��L��E=P�1����@��Jf�=)�R�t�yQ��VMd#l�e�i�B��i��sj�1L��p{h�A�A�E�U�֝�ycb4��YfH�*� ��5����]j�%ޫ5�Ul�Z�s�l�D�u^i��y�"�ձ۝��QTZ,�d�"J���wU��V,�4�N�5	�+JW�� ��6]�HڨZ�HS��Dc�(��Z5�I���y�8��!�y,ي=G�ɪ�G#�3oq#7cݶ�=����]�� ���"�[Eh5�&�����QL�&E���W݀�6��#���-j563s�./6>	Ho��^���g�o^��O�$j��5����F�
#�`ì��t��=��5������w,���l�����pڼ��-{5~��"�!F�D�T��c���>���3,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,�U�z�ݐ��?������xO�cs�<�!��X���MC�Y��R-�N�y(���������d�JR��J�H�թB�����k�[9,�D�j�"f�z�Z��!�i&�=7��L"J���U(Il�����P����B�j6@�'�Q1�R\+B���dO�wB*��;$0����Y̾Z�_ALo#2�J9/9̲�)T3�*s_\A(I���*����{�����ꄸ�լ�x�������!6���8ҙ�|K�] v�M��LL���G����8�Z�����z��h]T�u1�ۑc����l��W�uC��s4e)��=(̈l�T!H(C�p�mE\�g��$
Ymz�]�㩄2�oCBğ���J�ΡȦHeT24�cY�F�
��%��nLV�U*݈��W A�M� !5SA�]8��DH,N�vH����a)H):s�[w����^����$����B�^��-gEYLmF�KS�P{��:WQ�M�L��Z2����CT�;KM4"'�q�0	7L[rZ�c�g)�z!�["�DY��(�AA�(�S#/cӑ��~8ɼ��R��ޓ��%#�SSYbW\��4�,|�"�̳��+Id�o[(��U^����D"��qЍ�l!�����m�2�lmC�D�*5���B'|ɡm^cսI��5�?�o�����      ��Y?��>�O/_}t��S�dTq�S���m<�O~�M�L���)���PAa] .0@F �$OO:��>�׼�l<��� )"�C�1*�W�G�CC�r0�>��k�<�B,  � @�Ϻ��  �� � )O/��. C�Ca}n�GW���޳�γ0�+��`=��A0����|%_��rp���������q�����;o[	����x�[l��������2ɠ���q�zk��hoj!�Z�Omh:>�?��ώ[o�΀����|�{o)�*��T�W�P`$��=� ����o�������	������,fOrO8�=�[���L9������ـ`n � x �	�Ҙ��X�;��{�C�$�-T|�����EF�;j�9��U<��>hB_x� �Jj���\�&�QW�O�L���U�hV��#��0� ߒÞpĐ@�0�5����&X�_ 	�In�1��+��"8� BN<�K A�1`��Ϭ+ �d�Y�c���� 0�0`�[ *z�9�Ѥc.���
8  ��0�<��� � !<z@ O>� � ���.[_}�x�� ���6��{� �
�%+��`�pG/�8��P�$PUGS�� � "�
s�(C��w�A�0�!�8�D���ϰ�0�!�2 2b�s�s �SM4�[��q�b�>�w�䰄�  H��M�H[�Q���YR�O{x�Qͽ�� �,�A<������PSq�A5�aN�ր���s _�C,��ɄPM<�� �� � � �Q�����$1�ͽX��G�߹�8aW� � �(�;n���ME� ��Sn�� ۾Gg�MA�� ��K( Co���6TI��j6� ���lo�A���#�.� ��/,:+�4Rw��O���m�D�a� ��/���:�N��|Y?K!��M� � >��A��a��`�p���� D�S�2C\\��E�w����:[��mw� ,���Q�_j?%�G��>z� }��	�9V���<��OK~�$�w���m�G� ����<��<pH#����|��<���ZrI&[��1a&���<��<��M>sm���<��<��e��pil����<��<�p絇�j�;�<��<���)U]�I)<��<��<��IΜi�4�<��<��<��'�*�� ���<��<��<2TL5��<��<��<��<����<��<��<��<��<��<3�<��<��<��<����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<�"*�)���<��<��<��<��<��<��<��<����eh���<��<��<��<��<��<��<��<��,��-6��1�<��<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<�¤�&��.:��<��<��<��<��<��<��<��<��01h�j���<��<��<��<��<��<��<��<��2�,2�0��<��<��<��<��<��<��<�0�4�M<�L8�<��0��4��<��<��<��<���<1��Cb�G�@��<��<��<��<��<��<��<3�<��<��,��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��;�O8��<��<��<��<��<��<��<��<��<��<h(#�<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��,p�0�0�0�0�0�0�0�0�0���<��<��<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��4��<��<��<��<��<�<��<��<��<"(�h
2)i�;�<��<��<��<��<��<��<��<���<z��o<��<��<��<S�8S�<��<��<��<��<��<��<��<��<��<��<�L0�0�0�0�0�0�0�0�0�0�<��4��<��<��<��<��<��<��<��<��<�<�� 0�0�0�0�0�0�0�0�0�0���,,A� �AACAAAAA�<�AQp����0#�a�! �:����A���AAz�k�׆� ��7J������A~�πAs�0 ���A �AA��(� � � � � � � � � � �U�<��M4�M4�M4�M4�M4�M4�M4�M4�M4�M4� <��<��<��<��<��<��<��<��<��<��<��<��<��<��<������������<��<��<��<��<��<��>��;�2�>����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�� %         !01aAQ@Pq�p���� ?�=�s��=E�����z����z����z�v����z����z����z����z����z����z��ֵ�_&���(��o33�21q>#�Ը�n+�eе�|Բ�L�Bf}�&5>|��Q2�61�L�tV�8W(���8Q����!	�v:����f�z��ls�t�
m1��T����!5��G����1�����E��ڃ�ugr��S�2t��ϴlc~�;��L�& �BgM�A|0!�T��1P�r����q
�%;b6
kD!LLM�tL�b���^.�=D)32����!
R�=3TҞf..��i�!$�*4� ��]�{{�J�jt�l�Bկt5}��蒩���>��q7���	�6v�!Q<����!�b�%���� �7n���Z4��6_���;�DIB]�R�-�H�5�0��k(�x���J�]H���=t6�yXZ��M=��b��Y����!B�!8�	��!?���!B�&'nO�&���b�!38a4��Ms�М0��M	��HN>ل&�O��v��?�pv����!B��	�	�8��&(���!4��Z&�4��*>�]E��S�i���&w���[��3-�:A)YkD�Y������%�Q1O`�D��Bݐn�6�|�38&f�L1���$���
�4q�J�.(�����h�>pN��k�N�/�k����:�b�5w�k��CWCMw��bM�5񁲱���L��Z-|<����0z�i���=��Cf1']!�6)i����j��F����;s&�#t!����7�Z�D��a��;�������%ؑl��i�'؄����锓��_������d�����^�s��JR��)JR��)JR��)JR��)JR��.���b_D%_�x��DoF/�V�� БLB�!�4B���=�G�%�]	�b�VqK�4�7����� ����!B�!B�!B�!B�!/�o�� +         !1AQa0P�`q�@�တ����� ?��z��z��zf��=s�=S�=Qx��z�\��P��X�T�G��ꞡꞩ��=S��zg�n�=3�7����=K�q���/B��y�//΅����K�eEEV��)QDR������ܥJ6�JQ2������T]ʊ�vDDEa�A���!�vDlE��DD4�B	I�#�"!���,Q��S�2|O��X����{�.�(��*EEX���h�C6E)�黍#��n�)u�q/b{R��e2��2��r��7!.\!3r	�Cp�k�+�eХ.��h))�ؐ��� �+�����W���'U,���3��|�������V�(fg"��og uw��t3Ó�5^_�@�� q		V=QKke��Qg���Q���݆���+�7�Ի�VI�!����� �;�]'�ըz�_^PĿ$oJ}(��Sd�S!L�����A(�30�;�؝�ej��;)t<��efo��<�j�jgy�e�����!�@݊�]J=;n�����xr!�C�(���m�$Mؐl���Jp{[�Nd(Ŋ6)1��V9����|[��߱[;>CW����길�=�����������6j1���;B����2ot&[b��#�(�����]�*�F��I/��m�D'h����z��6�d�����U��Le-�J)���p�V6z;���.}��y�G��\�&!E.{�ЗB�x�iK�b�E�w7�(�YJ]�)JR��)D\"���.�ҥ�(���ԥ/�u�7E)J\Ҕ��)u\җ7AK�\��.iJR��)K�R┹�)Fй���.�R��)sJ\��E��.)sK����4���)qK���iK���.�R��֒��)quR��)K��4��8����)~*R���������/�E)qsq�����.iu\�.�\���.������#��I
]!4�.�\�R��c.�����p���jn�"�U؂�b鹸�..Yt\�[��yOȑ
T>�H{E�{*��J��Z��K��R�<R��Ӈ��v�~&��d1�䛿y� t-��g�x9�����E���mrs��C�cߝ+��w1�b���E�r��Ҷ��Js��<ܢ�7����N]�s���K�*�$Ͱ���~F�� �;�!���½��h���ˢ�J�h��^bQ\bqXH��l�o����|Ow !+��vw#n�Т��y��:b�Alg � 1�b���M�R2�Qe5G��Ds!�G�C��9��n�8(u���-�X�S���6۴#��oֳi��c�<��_'[2�{����'*Ǹ�Bo	�%�ѧ�>p��/�+0j�����gx!�]��/넛�/���������	���!O��.�R��l(��(��(��(��(��(��(��(��(��(���!/�kk�rMm92�����u�AX�
7�|�	�R��:R��{	��F�*(���W:�A(���Ti�`����#&�d�i䌄#!���~�":��/�oJeQEQEQEQEQEQEQEQEQEP���f���'�� /     !1 AQaq�����0�`�@P��p�����  ?�~ܴ� jU� l�$�$��?�r�z��������b���:>�}�}�}�}�S]����g�'�g�g�aK�2�z��������wϴϴϱϱϴ�գ�,�ٟi�i�i�i���ʇ�ϰϼϴ��s>��]ѳ�ϲϲϲϲ��x�� f}�}�}�}�يQ�g�g�g�g�g�c�c�}�}�}�}�}�S0x�o��r�{�k�����ʡ�f_s>�>�>�>���wx�R�d��w8v49pV��T�Q+CrT��V�\�J��w�+O蛞<�Ǐ_��wx���C�Ǆ܇����Sc@���a�oQ�]���Ο�7<xM�)�G����!2�+Ss��YjF?���GM��ñ7a���+B�7ҥpq��#��c�[^<&���5*T�?�;�Nz�E*�Zo��u�Pa���R�k�j%?h�ʘ�78x�Z���
e�*T�~9z1͓yx[� Io�%��	c�<	n�o�%����z�
��tz��Ktz��-���"���D�G��D�Dݑ�Ǭ�D�DG��-�!����D�R_�!�ܒ��I~�~�X;0����}I~���S�_��/��3-�-�-�-��-��9��Z��-� ��D��{!���	~�~�~��R^�"d�RxR��������YI{�/�/�;I~�:adKB���KtKu"P��M���?���맜�t�]I�����y�Ke��zk��٧����љ�_����39��2��[�����z�=�|g��X��nx�Fn�ߊT�de�+Bl~f��
f�ܕ*T�8ӧ��fƿ]{�<�M���e�xKt9M� �kE����������Q(�(А�@�t��1��r�Ye�M�FU#DeA� ٔt�t�(�K�c]��7O�=BS65jZ�;�c�r���f|n���}@���p3ix�؏�A������� �Os���]�%j�J�L��1p����J�I��9M�R���t�C}Mɿ�"4Ug`��1�T�N���nM�K';d�~Âd|\Cĕ�p������\wxM�)��b1�,3���;�%&Q]��3�;��N�R)��[�;�!B�s� \��ga�&')f�n���ت�3�D�N���ڔ6T��;S�;3�3���aB��7l9�P�p�| PL(���;Q�3�Ǭ�� �-�N�;�3���#'u:�3l��y;��N�w�9cs��h;���Q��v�ݺwS���G`�,�q��;�����i�{��vD�:�\_Iޝ�ޝ��EQn7���ݝ�wamA���|�>o6c��R�"
�����\���t��F���x�8To$j�	�bA6��1���s�&�7:���i͆Q�����H]�q�1Q�t�k��`=e�t�*I:\M2*����,G�C��ǐ��!A���u!օ�;{��Qy�}n�#U�� ii��򏒽�>'Ro���`�gy;��gy��Z.w�܈s��w�c~�;��KfX|Z���Y��=X�����ܕ��ZcO�J��%:��R�d�O��z�W���n�R�h%��C��dt�:J7n��
 %;��v��F��{�7ta���z�f�z�R�؎k��2��I�	,m�0g�bW�we2��f\v�u�@��,���C6�ى�3�h�^��1�U�l8��+�v��9}��T�7���7|��0u/#+��g3F�J�T.RV�Z����CF�.d{�S)���75���*T�vp&�����������	k#*�$��S劊��F3���� ��P��Va��^��U~qC���%����&A�e:��;sa��ak��� 41�a(��$/1�Kw�Q���f���7[õB!@V5wx�-13�+Lc����<cwxÀ�ni����=����4� e>��ĕ-b��_��w��Ȅ���ƾW�� a������Dؐe�����>���~�[�|D�+�0T��`�ݹL��vE][������>/�V��y����5�4��/������ڼ�roh��|`W�7?�=Ή(�b��av�����pen����ל8��G��f����.�K?��:!�0sH�?j&�_*A
KpfK�o�3����'.��.�n��[|�T�y��y%���3��t5����f�J��-h�xM��ZԨ�Mݾ<&�J�Z:t����ffgPl��cJ��|�:܃bn�˫���Z�P�b��0ƀh�Φ��M��۷�;Q�"�6�C7���������� ���@�J�	,�"���]��l�.�ś�)h Q�fk��� �]�@��	�Ch�R�s+��E������`6!������S�p�bR�Z�gjc�wh9�ݤspG�-�-�<fa+�g�<	�OxĦ'�<	�G�<	~�sD'�=��M�!��N��'�<	���)�<	�O=�n�b��x��i����Ox����xIn��JtK�U�OxS��rA.��%:'�)�)�<	�	�'�-�<	�K)H����'�<e�S�7l�x	n��NDM�������1�i�iZo_�����H�PV	R�ww	����J�?���0�2�ʔjo7t�3��{��p�u��T��|�0�ZT2�eJ�R�dѢWƗ.:V��$W��w�ܛ�i�M��Zʛ12Ү:���2�N�!��6hf;���+AZ֣�*]Ff
�:���r�y�zV����Z�sZĩ�o�v��2�\�5� �ܪQASk�&NQ�Q�t�I��\l���Ү��]ʙ�נ��
$�D��&��d7Ġ!(K�&̱t.2�a�m�b�xAS,�����T�hyJǈ�X1b���s�Q+����Q��`�D&	��˸��̵H�\Dl"O��"[��mE�����h�1ظ��G�A�hD{��=6o�"���D�+AS3���wt!B7��Sin�	��ʜ�4&&�
4%>$���f�6W�n��U�iv*�86�;n�B���.f�eH�̹LԠ,���u�Х��z%�MtK�*x�DsA��T3.c�o0(7��=AV��֢�#0���{j;�r�!@A�� ���*��h�,
�!� ����s��õ�v���L�&��]_��r.���Z��0� ,��x��aL�K���&a��S�r�T�r[��8a{t%Q�� �7C���9�)s���ˁ����4����E��y��x盶g07<��<�3�ŲjxY]���WC+���q.��\?�[n�e1TY�m�[R��q\Y�	Q&��gR��l�ҁ�#��EFs<��M�1
-UF�;����+��� � ����F�!�R�)��U��Q�S��V46v�D����.#u�O1z��O��м�Է3W�$]�ٌ́Xݺ����]��7���#\<۩q�[���Ёft��P[�"gm0�p�#�F>Q���ݛ��b>k�!9��â�C�R�u��(Tu���hs�����*�+ ��͛3f���x���+��as~��Y�e��ȡ��^�y�]vb�[�67Ot8SJҥh+���xbwJ��ė��g�(���HNks��U;ѥs�s��Aю��L��D�N��U!��z��D@�]��a�� �P�]���ޝ� �7�bz��[�{v�>� ��oN��RZ�9��[-5(!^��o>8�N�0[p-�BҺ��b��U*�ws�y��[W��6˪ܰ�ݳ͠y�q�|ɺ�,.��ģ��1o�W)��^1�0�wWC�$»�%����xA�����*V���'k��q=jm_;w���3*T�3��qn._cG@wC~�4qI�T�Z���τ��Zo>�]�p����xk</������5
�i;�T�Q_�U*L��J���T�Q!��.gM��o7ʕ�Ct��w�+Sx"�J����c.�*T��j�pɖW��J�*eT�ݕ�J�7��Si�i�T�Z�����w�o�~C"d�v'bv'bZ�,�Iyn�ӱlN��N��Kt��\��I~���W�Gd:S�//�+��iڝ��gyd�]�bv��Kt���.	~��Fv��K��N��N��N�Cc6��S�S�+��{N��K���"�K[�%�Kt���9��~��'jv�m�.ӵ;�k��Di�u���1oYoYoX���[-��-����2޲޲޲޲ޱf[�[�{�u�����[�[�[�[�f�=e�:����޲޲ٚ����#g��n[�[�[�[�[�&�e�e�޲޲�f[�[�+-�����޲�l�YoYm�{�z�z�{������A߄�n���kS}
�+^n ̬ʕ9�Q��*T�n�Y��\ct�]�NR�߯9�:;&�Y��!nm�J�f;�J��n�3	Y�\��R�7��J��#t磥A������%W	�G~ҥp����bn��-���t�TNZ`̧J�+�o���������7q+Gx�+�ݢp�Q��n���t؛��㾤��7kR���V �n�����<F����R�7kR�!W1�J��h��Vt��n֧���+:V����<��bT&ц�qT�	\&�3+�Mj��S�S�B<5�%NL����;ʉ��%G@��J������\����ћ:T��E�#��È��Q4���-��iSi�8�7�������x33�J`i�@ҥqS+1%~3��	L�R�6t�S�T��)R�����֧=/��g��ʕ(�V��~
�t�V�\|���Z1�J������p��@�*m.\!̩�RbY׆�w�jT�R�J�*T�Zԭ+Z�(�\7:޵VbiQ+����ˉ�T��y�Tx�T�e@�	R�J��jT�R�DҥJ�*T�Z%~
ҸoWFT�w�?wN\{4�PӞ��@nWJ�*T�:�*T�\/J�*W�K���L���߉%i�?p�A+�J��R�*T�R��ZWJ�R���T���J���7�GO��P�T�Zg�*V��\U+ԩR�J�+J��R�J�*&��J��8jV�*~�*T��*�+Z��pT�+Z���T�R��R�p:<+D�Y�Z�cZҴ��W�u�ֵ�_���V�+��J�ZWM+��Z������McDebNF�|k\$�R�/�T�kZ�����+֥p:T��SCJ��+��R���&ߌ�*V��?��ҴtN}q���Ӟ�5�Y��ҿ�jÆ�)R�ˎu�
��뾠f�a��(�T�**ԕ*�*T�k_��T�R�O.
�*Wp'J�*V���Q8ܵ�L�
-�p=]9hhpr�548��Ԯ:�+��q�֩9p�J�J���+@̨4��R�
��ޡx"!�W,��g<T�~�+��J��4���I���hkP�+J�R�7ֱ�R�JҥJ�����7�-*Q�'IX�P7�%�J֥J��J�	��V��45�jJ�8�*���sS���%w�F����"�Ror���i,�}�$���?K	)
�2C�1ԯ�R�J��H�W��Ho�R�+�֛�R����Z/8R@�ن�Y^	�弮+�/�+!�!�z�\�[�\�壣ᣥJҸ��M �Ҵ7�v!��3�J��L_q+*�s@ �a�6y���9�)��P-Q-k��T��[��ü'?yy���
�u�1��V��Z��s)��|&�|�?��.�JC�7;XYw|��cP)�w�s˺uX��퐃C��u����C4e����%��&ܴ�p����V��kQ"~������]�ظ�7�ww�钶o�P�
� �xD+��Ô�=`s��/G(����=7����,�$a� U7Q�K{�R^���?�N��U�Di��Y��\8�+Z�tx;J�D�+CJ���%.*%��B�{�W�Rl*�:V�ͳk�ud�H!�cߥҖJ�2=�@kQ�Mˢ@5�q���d"`"���(r^Rz��Gі4�����D�S�p&�p&8
���ҵ8��1@����O�K�@v%kρ�I	e�0��t\h�Q��A�j ���2�G��n�u�"�֗�p�^(K�W")v�B����� �c+���q�Z�SCC���":�XhX��(��v2�ۡ�*���wN�`�&W=Jr�(�)Km+��0#.}%��aFm.��P�sXN�U�p?(�&��Tb�ҁ�""�4ej��x���5 hhq�T�����F� ���Q0�P�%��d���E��d��v���N̥7J��R��(�d<	QQ᯴��c����X�̴�%(����Cl��r�a��%����HU��V�+W�4t���5�h�!��r���H%;E%�X�T����`��ĲB9���]��Qk�2��X�Z�_2{�@Z�p��x"ay ��y�#����E��:�Ru]�X�9p:&�.�58���r�� C�C�4�Z��r��8s��xe~K�s���S�1f����	
ul��H�։�Wb��6��^f�j� ��z�Ni_h� �+�4tt���
ҵ�!��X�<�]�`�A�"��▍ٝ].�%�� �3�Psy�Q�n$�fz��3(��/f���� b�R3����Qΰ�X���\8
�й�ް����� �~�)y�w3+�1�	H9o�:#���{�=,�$c}Y{�1�/$1C�c7=!ǘ��zL|��"[!q{���0���?��D&^�d�7�h%ԖJ������"�=��<}H�� A��,\K7 F+��� j}��z��@R-X�2�W+۪�x�Q�6'.r��)���e�<���Z��aW��LNver{;���q����:���`���؀ ��<� �h�"?��2��N�cG��8���ɖB v#9��g�z�G4L; �-�ĝ�-���@ ��-�a3N�a>L�Tz��c�,Xو���8��hmJ�Q;�LBt%�P�ʈ�R=K�����<��նQ��K1#�-D��@�r�u0��p=H�@x��u�Hvjl��ݮ�}�R�a��������X�������1
�]�˵ߑ�� ((����#�w''c�Pei�[7k��k̲:�tT� �2�{��J�!ܜ����/Z�0n3O���f
�2!��{����������\�6c�3�&:T��s8GW����ۇ��}%;IGI\)�uϤ�)V��Ur� H��Nb$Xp3^:0q�ȍU��C 
�'���5+�2r&�,c�G�z��<��݈ Q�]/xS����r��Z'Ž��� s��H	c ����<-^ ������Ik��9���Z�3q۴�):Ň���M������^��
s���X�ǖ��=�<�U.#*�TL�ʰ}%Į�l���KѴ,l��W'#޶C����j:�7�~�,�)0�Y��J��
��rl�A�[_��t���̂X�]^j��_�Of߱����$�V�I���ؾ�>G�B"��m˻��m[͒��:��KJ����)�fp�Gγ}�d��.w��EF���i�B�����z�����po�=�v���GQ�����%Y��\�7��;���v� Y�s�����/�Ve\?1�av�ﴯ��y�㹗��9L���/('*���x%u���'I+�B�i���Ƿ��/`�T�ue���C ��I���a���\�]a#	�A�q$`V.U������1"z,̶�Yx�q�����x�\��IR�q�TC�	oL����n�Iw�p}��a����av
!��m�l^ݣv8	K�P�
��~�o(L �,;�VvM�UY�J]K�64C������S(8&�$� qi�@:DˀZ+��W�͗���h�qI2o���W�"^�q�ۓ|j�  r�%Ry{@�v�`�@����� )���_� )�.�L@\�1aވЙi@��*iI��r^U��勡s�u��Y�4ד�F5 ոf�w/��/[�����P\tP����((y�NP"a��%��%�I���T�ĸ�R��cP��es��_A�m\ ��U�h�BԼ����h%e Z�� T�9
����a���C񋗄��U���5)RB[sc,J�hH{����G8�A'R�ۺ���@]''�/�u�/�E��ܶ���B�ⷀpmظ�6�@��7�T�[�LE��z�oo�)B�لE���d��G6�1�ڒ'��#�R&p'V��B1Iy��M�b�{�J�m�ڄ���̈́�|m�k� v ���"����s0	hd�G�W��dW�]]����� m�1$.6����t�q����ք�[���de���2
��:>�|G\
�3�����L':�p�q�E�9����G�J�M�Y�3���>�Q�:��&DhKG�r��*]�6�q��I�ʷ?Sr�� ֒�g�;U3-.E�AY*.�������C˔��5Z��a��H��b���k�S0u���3M#dp����C�q�;"v8��_^��`Wk(Ac&<�J������Q���oq��A�Y��0��A��G*w�E�;� �9���A	{��lx���tL�9�43�tj-E���ncaI&�^l���s��T�����5��e�����	6Dȼ+\��ՍKj��2��ۭ\��ۂ�Y��sC����|��[h;�1��՜�� �`Ŕ�Ϥ@!h���;�Ǌ�w�?W�ظ�Dooh�k�j��B���@�j/&�ق�t�]gJNm��LD,L.��e�S���6R��[C�����؝������'�l��_�M�E_8���6��;
��t��Z�"*�:-~�k|�j�y�����A͛"������,ܲ6��+��;d�����
e�=�c@�Ƶ����6d!/dT<b�eǜT��������82[ی8��0�� G���Mg?�f���e�� ����>!��.�spY��V��l�nq�hS�]�#*�v��ߗlEr�Ԗ��"y�ܨ���1��L˙�M	ȠTw"Fg(�*,T"B��8e���p
�S��#R]v����K���a��`�8���f�h����̨���6�[���M�@	���Hl]ٽ~B�*�8r�֜�ul8�"9�qnt`���:��Y�.�r
j���U�!j":�ߴ�\�z�o+�Yk���6ɲ���i&��q��l��q�&J�.�yx�{��zv��a�^�('n� ��I��3��ʼ�/�ۣ�g1
$��֖`ĳٺ�������T�7��kw^���`{@��]T/�0��(��h�#-Q�����P�v��)�����@�%�f��7��v�a/�t�`�{�-���6vm�`��v�@���V)����j���r�[Sa�� JwKR�%\5�I=+zyD'!���1u�1�Τ�����;s1��J�Kj�����쏇��yS9�Vﬧbw�X�
]0/��#c���ͬ�Wude� c^^C��wqC� ��O\$��G�P�<WSw�W�%\ǒ��otD�y��r$��-�#;B����
E� A�r|V�@<��TD���R��Gj�*��.^�'�C�� Q�mܗz(�
�sc��`��/���+N؆�7JY�'�\�R���`���0P�1sy��uU�r9C[e	~{�Q���!�桂�b��7��d��'yT$=D� �8�eNLj��6Of��64�ur�����A��!l^�}X7�o�Ŧx���J��Y ��%X2�6��)����X`�")�0ޑ�x��0�7t�ٵ�t�J&��vzq`8�e�8��V��r����TO[7\������l� ��]� '܎�.	`P�xWH�
��� �jPBZFW�)�
)��+ԣ�3� F���>t���F��R1���]��܄@��=t��@
�n�@���#���;=�d;��=�_�3�Lqz��d2A렇���t��,]U}��r��_� 1�,����"}�>��`O�'��	��}�>��`O�'��	��}�>��`O�'��	��}�>��`O�'��	��}�>��`O�'��	��}�>��`O�'��	��}�>��`O�'��	��}�>��`O�'��	��}�>��`O�'��	��}�>��X�`K���0���y�)��?;�ͨ�v�Î8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�"�!�̝hx�Um���n�S���B�s�ݗT2�X�|� �;L��YO=�Ks��
��χ+�:�HYQ��D"�Q)��;jh<��Ε:��Q��GGj��T��������`]��2���fL�U�_�c�Y�q^���_: ���D���u�
�m��p�U�ڝ����Uz�X�� ��4Yu����6�n_.ձ����6��7"�[-��PNH/�q�Хz��@5�*����P��/Z��_�h�����Q"�չ�:��F���<�.۬���/j�<U�����m8EXʺ\��@)U5�Up	�4����\a?��t����=aS�������7�o�&�ן�� W��RP`������p�����Wֈ�0ϐG������0;sAlNXw�� c6�'����F��#�����핕���6��q9-U�b��Ox��*�%�*�{�w��='	�F�<�����[?��t���*�����s $a���s����`�mA�	x����&��=�G�!���JPj6v��%-Sgx}h����cgk�6:XV'],�T���u�Ϗ
*^^-� !z̆��kmۙ7�<`r�t�t�����1\���&��z��V��5�.�C4�&��@6���T��0���m�ʯ7�+�A�):9"B�rU�F�~R�'�;���v�x�*��w]�%&���&�x��[�Xv��_�]X�1�����u�a�\e�:[Qwi� ��&���U� ��L`�JA>?��k�V��D+�ʺ+#.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r��`Ќ��VXY<�n��E~���\ޭ�|e��&?;3�����������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������������M��tf�=�]���� ����o����cQ�.�>���>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�>�	ۮ� ln$�����g���S�-�@E�:����l��u�W���-平����;��Y���-8�7�b47�*�!̃q���C���������� �|�W�tG�奄� ���F&�T���� �G������]jW~$a�yiR��T�R�G/���_������́��L݂D9z����`|y�u�������Z�M���JF��$�-D��C��TY���w�|{�߃�'��cA���5!��X��	B��:gtu�N77�Iy%ZP@p�9���SA.����n�:�b8ZΙ���D���m�2uD��ЗB Lv1z���ipWYTR�yCa"�$"�,/'|J�����R�G$������:?1F=�x��� q\zf[+0���T�3}�j��z�c@tqw�(U�u��&z�R�3Qʫze+U7���������V��lSs���A�QCX�C��jz�V�!�GHCFv�^�Y�Cz�C� lK@w��7W$P����z~�a hR�z�󎞎��YTԔ�v�E���m߲
G�U�|*]�y�>D��tw�ojɂ+�H� ���,� %ő��̈́���6d�7���fx
�����N9�.��[�=2���0L)�7��E���X��D��n/{�L��ܜ�>�#9����CfŠ8Y�)�T��eO(�Ʃ�z ��V��q!^�=����\(~��i�jsw�6Ԭ|@�e�Y������[���RJ��[�/�uq�gG�Z A�
�?k���Y(��^+�_c��vB�c�e���Tohiv�s���V�ت̻;��juaNhIP��r���U̯�GJai+��*uP�!Н���؏<	ʹ��X�XZ_�+���X�
�*8�^�sǞ �S[�T�n�xn��3("�l啂�ȴ� p��+f�jw�C�YRa�a�^��UL`�m��D�'�V���ڻ@ �l��f
�BJ�ۘ���p`un�Ŕ_=��h��jv�8���_kYEP��6b���c�;��7����L+�jV��©� i6��Ryv%�k�^V�(
���J�{�+�YAV��r�|Kp�0c�?�1�������\��w�<*��!���y��~s���:?3�k�X!�R���I�_�$asqϓs�Q&�a7��i!��'+���yE����ӊ�S��g{�|�0]6ַ��V��B#����Y��Ӆ<�LǴ�L�Re��t�m�W��͙�`��{Ů�9�Q�ǽ�YU�r�z�x];�|g�o��|`�DT&f�ɵ~5�˫6|��p��[z������<�����ÕIDj�쵿�3�7~c��+bb��*�G��ӏ���6����)`_Z���1҅�9����г�&�Y��(�l�xJ	G��������_�V]�p`�F%0\T���s8�.�=`p��&�(��X�M0@P67R���g�1+	l
���fZ�o� ��iOԢ��t����\���:�+a�9� �,<��T�a��"���Y���r� [_���W�t7�|̸�H�U�b_�r, !ޯO���X%Y|Ȑm�Xx������m���,~�?C�[��e�����C�C~��6�P���}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}�$(�z�c���yg�bF�2��J�ʕ*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�+J� �LV"g|M��Y�!eV���҅[Y�-y)J���jX��V
Ĩ�m���i5�V;���]S{
U�E8B޳c>d;n�q���ˤW�y6�^C
|�fC����X(��| w�[3����S�-\Fĉ�9�8U�yF�O��W���7��x�#W�h���kG��T��-W�c��s��� $-�k��۬W��;X�d�ɩO���*FH�ˆ�wK _3�5�XG"�Vw� ���;t�m��6K^W)x��a�k�	<؁�s@0����10 �W՜����o�ΝD
m�ټ��S�B�QQ�Z-��"R�S'O��E�[O���ӓ�#�&E������{�Ƙ+��͈+�� �;��國A� ��C`d�,m,[| ���Yv��������*�G��l�<��]m����A��R�̻�»��P(K�dʡk��"��.��{���/�p����ʒ�+}뜺����݋��H�@Lo���aC����_6L�|O��͠��N%�Jt��U�5��|���US���*��P�KU� *\R��2F���4c��*���=����o�DL-��O�j��0�j�h@�.JJ.]���=��r� �p���pi9gk<,��T�ņ1U�~
��O�bt��R,J<$��x\-�\K���-�����}�/8��`����Vv%"(s��r�K�m�H�R��e��ϙ�Z6Sg�;�3hi�L˥aW���Q�R�1�B��=`�������� �A�)��-�2#�T���D�kquC�g3ゕ���	^T�z˲!��U�;��4m�Ƀ�
��.�P���t���uS����o�|�9U�SoyS}c��e�`y���\>wV�سd�P	3`T�D���d������ɬBdR�E6{�:h�w�)����-̛��^��tMm���0Ja�/�� ���
```

### `src/flows/rewards/assets/kyc-demo/kyc-2.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��              ��             ��    �P                                                                                                                                                                ���q����t�e��e��\K�U�\6�                            
;Ʀ
���b�٩ֱ^�o8�O?@P                                                                                                                                                                                                                                           &�j��                               QoPD  �� `  �VIv����� t�0O��	��QH]��nA�'�>{�u�,~}/�� ~�w��C�	�(            
�z� � ;���<���n;7���CS/s�%� X�\K�u����뺽�~v�+�� ��ꚝcvN����Y��oc<w�z�������&*ޭ��Q��@�OL�x����Wy��=��}�?;�\�����&��_7�������8�            E�A\��{� r�f����h��^sO��>;t�|G���U��	ؽW���w���|� ��7�WW�;��^�G[� :}�/�tZ��� �W�ļS�rWP�~��y��o�G<�!Ռ�)�G�Z�v��.��}J<W�z�R�            ���"�     @P@P   @P   @P             *-���9��z�%��K��%��T��k�)�]�_�9.������Y�0��<��gJ%�:��Z0-��qi����v�-��5+K�="�K�;:̫��K)c��%�G@�Sn�*�eۊu�V�.Ux��(���Z)��F�"^a��]��� �Ar :�͹*u{���iv,�[rqIy��ðpR�l�.o80���Q�Y��>�juo�)�t+u��1�^
=�1U�Ǆ��fZ�N�9���U��p�;�e����m�)�����D.�J}���s�M+�
(vm�I�e�Yf��J�Y�bː �ArM-�*��>M�^cySq��(                         QoPD `ό�ַ�sW�����)��
���Ԍ:۠                          ���"�                               �ޠ�.@                               
�z� �                                *-��dy.�                                `�� D���g�����Hu�'�=k?͟D�N�\zoa��ڍ�o��s�m�>{�'���~�F���s���:�h�N�}7��Y��ǋH��;�;�h�[��x                    ��6�%�}\��8}xg{��C<��_�~�7��־l=W�y�ӻP�C�W����6�w���H�h�[���|�я%���g�Rt�W4������ڪn��=�����                    @��gU�K�w�/���z������ϧw�ޟ�z��}�=�����Ք^��-��~�꧘zF��ҩ�&f읿��'��#Ю�/z>t�ޏ���                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   �f��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n����( �8�                             �E�83� ���+�8989 �7���  @                  �  �  5�5��+l���͛U�#,pd\���Vn4rI�Yg�nM�����ӗ4��M���[���2l�������P                qΉ��8�a��� _c\��EM�BU��6�p3���[I��ϴJ������&�"��쒯kha�(                ��� �}� �ʰ                              Xlb�  Z��Ň�|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7ƃ|h7�+��r�                                  $D�DI$D�DI$D�DI$D�a���2��C+��2��C+��2��C+��2��r$��"H�"$��"H�"$��"H�"$��"@          |��          �2                �    1��     pH    ̣     �8�         �`��|z0    <r  L�W���Y1K�����/:7y�    �Q�   ���Y=�@         1y������    |��  jc�w.9Mq�[��y�S��޲T�@    s(�    `2����ػ]-�         2     >x�  5u�,�#�n��l���    9�d    �7                 c�@          �Q�          LA1�LA1�LA1�LA1�g#(��12�L�(��12�L�(��12�L�(����\Ȃb	�& ��b	�& ��b	�& ��b	�          2��         s�ģ                ��     ��    �˫��L9�   s�ģ     
J���9P        ������    �2    aͨy�u��ҲWX�   8烉F@   
��u��Ь���T[�        �v�$������r�   F@   9�e�C{�47�   s�ģ    \�p:�j�~ޏWh               F@         9��Q�                     e          8烉F@          E!�RHE!�RHE!�RHE!�x��$��"��B)�"��B)�"��B)�#��!$��"��B)�"��B)�"��B)�"�           #(�         �<J2               ���,	�}�    �2     ��c�Xs    8烉F@   ��@�=�8         �=����P    ��    ��:�~w����)�e   �<J2    u�ŨP_���?D�N          ���S��    2��   �C������{�,�   �x8�d    �[��Xw�y                #(�         �<J2                      ��          �q(�          �"��B)�"��B)�"��B)�"��C�"��B)�"��B)�"��B)�"����RHE!�RHE!�RHE!�R           e          8烉F@                     �d    1^W���=�   �x8�d    �,=5���?4�Om
              F@   
+�W�Pߝ�|��@   s�ģ    ����P�z����u���(              e    4�����b���   9��Q�   �}k�3��t���M��              �d          �%           DI$D�DI$D�DI$D�DI$BX�I$D�DI$D�DI$D�DI$x9�9DI$D�DI$D�DI$D�DI�� 7      "01 3@P`!2546$A#%D������  � ���D�LɨN-�ۈ�Z��X�eq���`�T6�qM�RM&��������	�r/�����8F���}�����ÇJ�(����L��y,v���� �X֒��a��{a~7�W�{e~7y��AZ��Z�*��2i�)�(��Y�K��+5֩i�����uhOB����ӧ��uU��W5�������9�
f�\��y��3G�
�K�V��U��&�~7y��
ƥu2Nn���%h���NՖ�5"F7ΝO�,��CP�=uMCN].���+4�U�M6�U�Rjp�4�4�Wk� .	���EP�)�F�c~��e�Q�9 ToQŮҤ�F��Η[:�X�W9hV�~����nԤޟ�.��OS�׵5A�*�pi�T[�@z���W�Q��ѓC����v�T�7PԲJ\���z*�n�?�թ�}>J�T�g8ޜ�Wu��4��G��N�ѪI��x@z$���Q����H+?nv��>]R{���jy�JW!�ޤ������u:�$��%��
k
U?M� bʵ63�j*���fP�OM�e�4��i��6���K�9�K9ִ��5���G�5R��W��=~7y�Q�fȦ�ڮ'��m�]�i������jU>��"C�2�_a��өj�Uڥ&lM$ӈ�
�1�}F&�kj���RkMR�%z���z�/g�Wj3�U���N���T2�g1.�XkXF6j3��Ta����~W]�X�Rrf1�<�MMn���i��E!9E�OE*����j���25t~ͧ�S�#U@q��=Y��g�J�ρ���P�n��� D�C��P��Bt�%.4�l6�M���zI����Be*�kMRZRRHHZ����.�-�A�Z}�i�J�hm�'��)�!�bDf%6�/IR�ӡB�L�S�."5SiP�-�mR�*]:�e��%�i��K�M)Pb�Bt�%.6�l��M���I�t*Q�""�U���_�������,����t��ᝈ�"aO�qd�i<��qĶ���[�K)Q).��C����V?�ׂT�P�(��/4r�Pn2۪Z�R>*q)RՂ�\��'��C�X'�� ��_��RrB\�S�!`��4���$�&cO-R����.�� ���N��������Q�YJB�{/�!1���5��ƻC�Ś��n��M$�7�"��H3u��s3��ȭ�n�&;���t�KJ�8��B،�m��n-�W|z�w�n1������[��{qp�'}H���K�����rB�.�5�VHWha/����0?�)�B�m))/%a)��Fsj-�&;��:��O0�x��a�	JDd:jV�nJ�fBV��Ku��Ǻ�����f�X�pIl�l���J4�Dmñ���=�����Cn9��6�O���sB�3�7#���v���dd�d}���A�I��Zi�P�K�a�:ڞx�m�������mY�O��R��n���Ѣ��ʾ��S��,��ћf�L�I�G�2��]� fm)p{_����J�rq�nCy*"u���A�呜t���/%�m�m!��:$��M�p��R�f��2������I�^ө#�������-�*&xwW�{e~7�W�wL�G%������c�Y#T���j� �2YdDRYR�iI��/��x1Zl��b7�Q�"m���pW��8�}�kZ�8���3JP����wVY6�6�m�AFy!1�1�� �CxG8�qN;���gyA�r?d/����ol�����ol�����ol�����m6ce�o��L7�6�i�Î6�g���TyQ�6�e����:(�Z�K�$͉(�4e�K�R���Ҙ>iLʍ'�R�b���؎��S�)��Q��$�)��L��fDK�Td-K����HD��O�ا͕C�����̪��^S�.�Wy6��X����enW�sJ�M�uv�#G>�(�i��ƍL�?Uw����y����٩�Frz��R��:a��a�b6��9='OȪ7V��)miz��#j��z�.+��C���B���$5�+��\�����­��bl:���h&��o�JB���`fT]?U�J��f�pgŨǮ�
��)���&��#Ύ+�U�!�4
d9�g�5-nS��39�u��h�FjmO)�h�9
:��Կ�!���+:a�Ј��ς�:U/��O�+M�؛2�ɡ���)pT�BVnV�hKM��P(�I��i�E��܉\��У���R�ЗL�\j֣�ةN��g�m�a:�����B���-M��f=)�ۨ�
�6��2Կ�!���*xT�.�JCd9X���19Rk��in3_��J�KaQi:�oe�h�WpjH��C�5V)�ͯS�F��rez�2L
mT%�ԫ�"D�Q&���j#�ЛJ�NN��%uJ�VM)�F��.>���v���Mv��Ze6t*���ƉV��xj_�� _�}6�E�����#R�U�Q���t��zb<EV��������Tt�2kF�5ө���̉I���h�&�0#S�|+4��G�|��3)�Z9�Ț9[�4��4�ͦ}>�}=򙂥�>cRe��� �8�,�����������������������������������������������������������������������������������������������������������������������'A+%r�Fw?h���]�i5�w��=����w�䚉?��rN]ֿ��O�e���g%J�I���l��ɠ�N�n;�0�*��)Ġ�$�M��ݻCx��\�%!�(ԢA�]K$�}��[%��˺���w�����'?�2�#{�l%I�F%~.� �� ���r�N�)o8�^E#���a)6c�n$�,��\�����NFQBv�8㑙���M��_�y�ùٕ������6�	e�6O6�	i54�M�/�iŵ�Hi��`��[�N˦IiD�H46�jB�����	���h�-��-���qo��ږ���k��;�s٩�b��w��=����Y]�AY���m�	1������������������������������������������������������������������������������������������������������������������������������������������������������������HI�$1!�HbC�Ć$1!�HbC�Ć$1!�HbC�Ć$1!�HbCB�������������������������������HbC�Ć$1!�HbC�Ć$1!�HbC�Ć$1!�HbC��.�u==l�y������S��˧6�@��秧6�.^v��ęZU�W�]9�8�����D�$�sT��Q��SӘ��?N(Ta�3���ħ��<-)�s��!N���'L�Í�֣�j+^n<.��J槧6�S���|W<���9�Ӿ�����B\�!Gi�Z�B���ONm��j2�}�Ȣy�<-+�s��}��^4��,R�G�TS�)IL	�TX槧1�Z��\r�+��f��S|�<�w�M�*���DM�`��9=9����f4x��Ӑ�n6�	dt�I��e�Χ���O:��w"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!�1qqqqqqqqqqqqqqqqqqqqqqqqqqqqpG�ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��ϗO:���]<�zz�t���e�Χ���IBcK�1�qt檿GJ�����C��Sӛ2�
 ��i�\��5$�&,���]9���ӱ#H���xJR��Sә6IC�B�"KS)������0�k�*5�.��8�vkK����E
[S�sSә_��M�T��j
ji�B�Z�ך��kMS�U+I�2�8���Nc�!���jS�ٴ�빩�̮!NP���ȗl4��ّ�"��3H���Ә�%��^���_�H�C��ONa�)'O��$8z������˧�OO[.�u==l�y������S���!�8��C�q!�8��C�q!�8��C�q!�8��{q!�8��C�q!�8��C�q!�8��C�q!�8�+ۈq!�8��C�q!�8��C�q!�8��C�q!�8��t���e�Χ���O:���]<�zzT��o�jA�O5���q�it�ɮ�����୷�\���t+�;,�u(Ki��g�U��5�+4�s�����3]q�Qt�V�5=9��V���(�C񴫪8~m�R�}8Ҟ>qt�-D�mC�[�T�s�M6[Si����HacF�3O��/�[�(6��z��x�&4Nqt�NB���w�:L�ڏK6�Q����f\Ib\��a�D6�RY�Nl�>˲KM%�sSӛ/O��i�[�JP�K.�u==l�y������S��˧�OO;aaaaaaaaaaaaaaaaaaaaaaaaaaaaa`E������������������������������"�XXXXXXXXXXXXXXXXXXXXXXXXXXXX[ϗO:���]<�zz�t���e�Χ�3��ln�7[���˧1kKm����u�uV��t�T �SәV��N���H}(C�d�L=GԞ�]9�s�"�DZ}���_��Sӗ]����آV��Ό֧q�T83	���� J.��������4��9����4Ù�R*��Q4ȥ��M�D�.X�� o���̒�H�J��(�:�!G�B\g5=9���VԴgG�t�Z���$�n��=(�sdD�)1鰢�9=9�BOa�;1�a�F�ҽ(�y������S��˧�OO;��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȁ["ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȆD.@����dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"��             !Pp���� ?���"�-%����jE�]��ׂ?�� & 	           P"01AQp����� ?��&��X[�
��-1����A��$�a��2}�(f9
 �$�tӣ��� L 		    !1AQ"2@a #B`q�34PRrs���$05b����Cc�����Sp�����  ?� �ck��T�5���r��N{�c�s*���T�j�#�ͷ��n��R� �����Tbڶ��{�4�_T╣��S���\��5�bō�)�v����6gz�X�{gt�� ��n]����i�ýZ�O��F^ݑ�gʍ�&3mS*�0bܤsu$&�U�	6�o'f����<(����X ʶ���b�Q	���>�3�g:́�9�� �;N;�H|>$)�Dlc+,C<��!���-|"��q��-��=�1mZ��#?�g��NN�d_���	����s^0�0f�������d�вS�,���=��')WF�݇�iy6�^��rk�q�w=�*0�8]�]ZC|rg�B8�Ѹ"ֆ��e�F�;^�� h�=8���V݂b�n�h󾋸���d�78r��?%�B�z�u~Qb􅹥|��	q�;���?�~I�[G4;tj�.L�<gY�X�C�G싩�*6@�ч,�%'��N����d�-U��\8oT�m� o�d-�a��̕Nbl�:?;f"y4<�l���^�[6�NM��S�����!�6vv�#��ӿ�嶇l��k2[Z����#?�g��O#uk	B��m����0��X�S��k�J��9�U<e��^�b�:���BZ,;3�Hѽ�4?ż��I+i/��OmEL��3G4�n���x�#���6��ό�P���~�W�>��7�5zJ�|������:8&�7�e׿�d�V��7?b�OJ�~��/����������I��7PC)����w&.Ц������q��L���uE�X�����[�Kq彗�d� � �:0����vO��)ݵ#~���,�7�KoP��_��Wii��Tə�x�N����1׶��̲�K�'���O{�{���:�y�;#�(6�c�w��M��kģ<ʹ���L�u�mw����ڍ�Vɰ1ѓs�d)��r%4u �ɝ��S�[{f�ⶍ�`��x^z�����z,j��{Ye����q	�q%���=����%�8��PR`��Y0����'�*��Z7�����=�x)�$�,n8�������ޝ�S�ry�����WMc|ܚ�4U1�V�e��� ��G�G����#�\�J���,"2�l�T�� ��I�'$#����1���AX�N�&��f�Xs^� �|���� �n�Z,1k�⯰,��4���9�ø�[<�l�lc�X�f���cN�3�gQdo�l�<�_�@�<�I��I��S4��bI_�É��ބ����B��I�����&��D�t�l0���2I�u-��╤c��a����b]�NHGC4�`{��{</�o�l���F�O�i�Q}�e�h�E�����)i	��k��r���v���x����A�B���|��F�_��	>�쮋� ��%ֽ�-��.ِ7x��o!�'7h�X�b��Co�'D���b�'-� ��[�9��U������l�����Pv�X��"�{��~.��9�7*���fA��@�>��~j0�ױ[]�� e0������7��b>pF��~;�N�@)�Hn�7U�xKW���f��k��ɣ-ܶs�[�B�)D�6'�u��<�Lv<��Rc�U4�\ h��i�@F@�SF�HH�6(�ڷT�8��r�古��ʉ��JG:K�������/���5�7�1-��M�f���h�	.me�����q��Tmgm�he�7����y��a];�1�'��Э���	�x�3U�����{��,})��Ջ~�����J`�����7�Y5�?\��a<S�-���S��p�69�==�ꀜ6�;z+���|��x}����B1��Ɵ���u<l�`�X:�V�df��j�s<6w�sM� f�Ɵ��M�xN+�'{/6gdX�:��3ؤ� �	�G��rN����ۖ(�n_���D�c�h�`�4ׁ���ٲ2\|4Mo ������k�V8&�^٧���S��f;��G���ڷ1���!�ah��̦��YA���O�kg�[�S,3nvYF�|[A�����Őv�QIk��Ӌ3P��|:��������� �Ǵ؛�����;T��dX�����X��Χ�:����	s\-��1�M�(�e�Ca��F<ݒq��I�ۓ����	׾�o�?է��� *���~��4E��j��X�ӽ��\���.uG	��H�� b�����$�b�ڻ#�u�u	��# �J��h�T~�՚-�C��7�k	����񕅓Z4��v�����wܛ-M�ЏKh��5أ����� V����Z�O�iޭco�}���|�4���{���/�]�!$26F�7�2J���R�`�����[Ji�+d��!�18����/���w��OOU�Gh0�lUU��uXEso��{ӡ��5�2N��ƛ�֯�4���Q�u���s8��M�*�=�6 o��Q3"m�w����7��_�i��j=�9������=c�fG�`����@z���\� �h�����������A��v���Y���2���.�X���n
�������:Zֲ_�{}���H���
H��"x�C�\/�_�� ʖ���q��Z� 5����9��U-Q-Qģ��!��v�����H=�7DO)s�̲�V*��˾�$p=�,8��)���U;y#~��_u� n���*2���NPx�>�=�� �Ǚ��=�sd���1O�?����x�l�l�*&fO���� �e%;��6np��g2a��{�8�M�\�S�j�Htq��'ӗ���;f���:�p����.����w�Q����A$�3m��u<��&��?�Y�)d�VWmX�6�҉w��ȹ���ݐ�#4[���Hp��������*�I�dyZ�J��87����[jY1�{Ua��)啎y{l���h\��k���cg���Y���8�zz��b־q�#5$�F��#?��ܝN�]i7�؄������jl�89�!5S����L��a��$/#�V��U�",'�?�F;[�*��� hT� V߻���sq�����b�*��\Ho�4�᠛*/�g�U�o��8��/;U)��me�����c���F�[�.q�Fd��������M���h�
/��ry��Z��wCa�`:�bA��B��e;7%,���j[�.���ǹ��z{�Xa���b$;ޣ��n~��ܜ֛K?Q��:���IR}"������G%\X����Wk��M�(�n�u��Ǜ>�����J&��uq�!9�\�y��w��S�[~�cmK�����V��BG �rt���g���(�F��6�Ξ\����89�>崃8��O�������_ڌ->r���o� �5{�gͳ��I�tGie,5'S[���Hʘ�}���׺���7m\}��4�6RӞ-Ê|\����n����'�j#�b:����E Hz�?r��m6x�u��(?�o��va��*��zx����� ��S�@�b�z%a��8*����CK+fs��[�TV8Y��7Ǌ��U/ѣ��]W��n�\	B
j���8s���*6����5W�� �*�o��ɩ�S�]��:�|<n�Ŷ���i���N�q��Uթ�-�o�&�TI�%og.�y�,�O`cp�����0��9��Q��#�� �UB�����S�^�ήE�PQ��a� �~����\Mo�w+aL����x��6;2Ogө��lO�|8w�:	��ET�?6]�hA��-�=�������4X �Q��8Y��1o>>+���?�Y�� )�/m��-�����-gN��-����[��+�Co� ��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�_�]_��� �\͹����-zĝ![��ޚ_ua|��Į�zw�X�SP��t_�oWY"J���oX� 8��pz�awhw�轫(�Bu�$&��A9�D�
w�x��u	��-�Y#t�2)��6�g m����+��gn㨲�U�����t,�F�4��@"���M^!Y��o+	N'zǹ��W��\
�����~P=Ea�C���s��Ǫ7?����?£2� ��V����@CGZeT&���k����Eʒ�j�AF��oF�������nЦTZ���ǽ����j��JNR���w��ڣ�y6�O|�V�x�V��9���vE6���)���hiN{���.�R��K.���P���v��w��o��|#���f��Z?�W�����A�h�w�F6Mw�7#����*߯���
I�..�G*��&v"h��vf��m��nk��dS�9h=����#C�mt��ս�QSo?o}�[��/|G���r�7ܲ�e��!Z[�+\-U����6z��J$f�����e�|}��6H݉��������[16ů�YA�Ԝ?b�������|D�@ם��!|R?rh����.�6�~T�i�7�#�kN�4X�����{�Ί~Rx�P�cTp���w�>�\"��|� ��w=��t�O�`ohS*b=Ww�Ϡ����ABΕ����
��{M:�TǕ�{�`�\�I�Ój��mJ�����LVp�-����l/׽�l��Sg�ؘ�
�g	���mNg{�c�X��x�ڝ},�������d*	!��&',�ۘ�v�X��M����3譄�
(o�L��Y��d
�NJ���7؝ˣ�E�N:�SE�w�� Y%c1���h޿SK�+ܔ����&HE�۾:���zK��v��ʜ��#�0�ɲ�n���K�4�)��粛�S��D}6�6X�����KɃ6GבXw����UD�6�S�oUb3nAS�5�uRFl��T;=^1���!TS�v�%�{��y�X.�9R^����;��Eʖ��� p�n�B��F��fX��-����o�Av�X�GWN����H��?%��w�x�
�3�l�.�'E�.�����n�;�aB�&�����W 0�����H�dR6L�	��Z�25�n�9JI���f���ҩg}$�R�鮯�	���E�1�F���Y�I)Գzl�����ѮA�h��>k��_�z�F��U����l֋��#���4ٸur�Tu����ѿ;�ʖe}G���/ �xY�������ߔ&��TT�UH��k�>?,T��K|�'�*q�cް��r`[i���7<�d������UBzk:�qO�*�]����&�����O�T�AI�J���ޅD�1m�e4y<,Xq�����Q�\5�8���*�UE�������X����_)����<�Bt4O��X��_�y����R�a4��#BFH�f.����J�H�NU��yk,Ǐ�6���
�S1�����8p+� _����_�(�c��:� �� 0      !1aAQq0�@P��`��� ���p������  ?!� ��#���$��\��2`I�!�Gʶ|8��/���y*7�'	�U�V*H�DZQ���³�R����8�9/�%���s��"+F����rV�u`��K��I\�?�%���g&Cwb����b��w�^.U���9N(Si���߈%J]*�*.�l���/S{�,MV���@6d��J)@R���Ԭ ���`�DI�!=%�h��v�p�F���'��r"�uC�߷�(G�ZYo`�~5�DڦH�(��^�����bcf(V��jؕS���PK��$���1�s �L_� �1X���݈I'��.�Y��y6C��)E-z���Ey�H��Gؑi̒��c6���e%f�(j�TUS�ds�Bu�#��d?A�r7[E���*TI.�����`F�wȪ}�0_��#�BO4�b�ʃ:&!4N�-C�zz��
�(�ҷ]�؀u�������c�<�[� �U΍���T��4�!��^�d�u��D
ԑ%Q����mޥ�;	�B_���h4���>�źj
"ϋ�{	M�7H�*M�X�����B|�7�"t�I�U�����U�G�P�l�^DD���F>0��T�M�J�i�I�%Z���{k�ѹ���50��u��%�i��UE�SC��Ja��J��N�څޭ��śfI1)����ȕ!G�RO�(�[�?;����EYN�S��8hR��Kå���u�C͐�Yg�8"�P��m�"@�6H(1+%l�5q@q&�N�9��幒B�bA\�a$䴌ò��<�?C�?K#����NQa��ޥl���ԕ)����D=�u��DJ2U������56�K5���mB�e*=��Q�)�������V�xh�aA۳ D5�%����2v���ثທ'�n��L.4��Lf|9t������Mk�]_���d�mv�)��%�t�bHlx��z���[B����z܅"*r7��Ъ=��(I����	Q��ߴ!G�Bڄ���IL4!]�)2��0�Kz/�7�D%��\t٨�Ao���Z�$� &�@1<���$]]����Gcq�R��'*W����a�{j�E.4�kѩ�.d�X�9��Buޏ�A���9E��*zO��*�\�ᑵ�3���G�Ju�����Ԙ��!H`gg�K,^4���j����ϒ?0H���Sw*�OA���U]����#��ۨ�*��DH��Y4#}�KW*E(��L�-DrNZ�n��LB%X���Bou�Ú�x���đ̔��6g���!i!
�<�ut��KT#��F9��\�2@�^U{�^�{	~�B&����@�WN��EލlO���R��Y�״��5zM;�]�mfהi�Xf� ���;�w�J6�a�Cl��BKe2Jl�� B��7d�J�z�c�|�lXhi�( ; �v3�e�KH��hB�H���U;I�}� �lhq�b�qQ����PYO6)��/�7����}��3iʅm�ЭR��Z�6ڨ�l������,N�l�
t�]���G���L��B	U�A��p��m/r�{�)\������h��C��G2��/ �����*�zI�b�2D&� �8&!KĈј0$'S���3"cy�	r�V�5eX�h��%
;t��b�z�	S�
I	I*���*9`oVUä�.PWS�&�ەai��'ġUR��du���-[� ع:�tLAq�#[$ڃ_H�%� �fFi�B ��*5�13I�efDj<2��-��<��3�4�ׄ)������'u�aL�VK�$����B��c�B����oJ����'u>�c��W��W�$���Buk�4����!섪��Ҥ��#6[Q=}�a�e��=Ae*��.$Ԉ	�h(/R>�_*$KiY��'�4�n��� ��F�wk>IeT�U4y�՚�g���4���8q2%�$�3M"�H��buI7��F�$lZ[���`+�B�	�U�y���RI5r�;?��KS����ҫނ�tY�E+w&��^��!��N�L
[�Q>�����������]�<��ځ�[���~2�v~��?F��W��i�<�yH���-��ρeoig�ߓ�oɥy����1]T��(�[pH���d%�d7]��}� @v���R�c�!b��o����j���'��tM��1`��֨�Ď�F�di���U�/�-��)�P�E1��h�9�.n�T9e�	��Z$"u�$' O��7�%e�gvq+��nf��O�rm�-&R�[���?*.���Uv^�H٥	'�#��m*�C��m@�+6�s���2�§�y2i*������v�~Q축./eq;��� ���m���[��n���؝�2TUM��T	��R۟�Y?�r��1�.���[��7ˤ�)E^�\�ײ����O��%��J��� S�l�'��)?eQ����C�Q��͚?`%�-�b��W���yf��^7Q��f�~�M�׸��j����!8�n�*����ܱ!��uD���h�H��Kzr:�9γ����6�G�\�2���&Y��+�_�� ���.��]�%�W�����8�T��]��QRH^�b���>��zۥ͏t��pj�E�[!�����B���QxtR�Q�����IX��b�/���Q&!!��۸/�:����FM����"[���z�%���'�K�~�e�ѕ$<��+���h!M�� q�r��o�D�� �#m���*�� <O���Yjh��l1A3	��7���&Q_
	K�o`zr�fژ+��<PE-��X]�٪��EC���S������Z��J���Щ����;i1d!L�|���<єp/��vܱ�H��6��A퍞� ���Fi��� �L6�5�4q��3�d�;q��o]t7R�7�PG��W)q�W�(��6�΅6R	�� ��
�gv���>ԉMVW�� ���(�5�M�
:�~�[h��qi���3+d�^;�W����)J�j�!��4�-��2'+y��ߋ�,�K���ܟf�,�UK����!)�F�[N��"�85�� j��nߎ�a��wQ,,����CO�s�(½7��i�3$i<��ɘx�u�tid̼l��l`�0�� ���{Y`�2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2nVE4��	�{�������M����W-�$p�~��[�}#F$i�$���L�D��V=�.�"�J1�Ӣ|��ӛ�3��iW�[��RS��l��	e4֌r��'�!�4�rM�z�ߧ�n ��3a��C�*(@�9)]�PN5d�a1��T�����H
��$%UC���Qm^m�����d�lnDq����I��
���M�n�N!iV}=��P%����7w�}��;������^��4z��%$��L��%T}ܐ)C3�E)j�
�,��{AI����%4�mC`�HT�f~M���F^���	$"�>��_�����q΃&:k���t��Ô�9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��9C��-��2        � @� @� @�rL�      ���M?L�}54��΍	B��z�zؾ�?��vs�'�:�"�Y��>�C�č��(�| C�гժ�"V�� 4k�5�h2�s���ϝ�)�����{���Є�F�A�A(F��^\j����z�	�/�&����&��U�>w�|��ˎI\b�^J�K=��H��dT�VLW�aut,����tB9�dV�纣�|���Ϸ�>�? mjj@2���.��B엥^����E��F9����b�VJg>W�z[/.?TBR<
j9��I�i5����`K
L(��Y�0����d��K�{����$��г�ɡg�BϞ�9C��9C��9C��9C��9C��9C��9C��9A�������������������������������!�r�!�r�!�r�!�r�!�r�!�r�!�r�~ߝv,��:�Y��~uس���g�Yym��*'߯o��J]���(���� AM���zʔ��0��� �INS󎕺r��.4������������\Ye�&�Wb�Vj$P5"����*)�_��������#�︲cs}u���sa-\n�{�-�&�=��Ş���
?P3l�N��S�����ܨlP��� �9�'�e�����\Q�@�UwW��=V�q	ja�qS��%�U���A���8��qַ�RFz����uil@��9�z�Q�d��a�#FMM���~uس���g�-��bϮ[�ş=�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v�a�v��h;ð�;ð�;ð�;ð�;ð�;ð�;ð�;<��:�Y��~uس���g�-��bϥ�۫���uwD@Е8:��ҁP��� �,�p�u]�=V�Kp��,Ð����a���k�E��I%�o����P/�4~ȉ�.�	���;OUسՖ�Bh=�=�m���4�ğ��q:3b>�R�_^�U��3K��*nU]X-�֝Wb�Vi΢b��!dL���1	��մ�NbW��׷ն�,�V$/_�n���	T��Uس�n���R��D$)b���e�>Ag�[�5�6��I��#N��g��6�}��F�"�ze�:�Y��~uس���g�-��bϞ��������������������������������GvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGvGv:nɯdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdwdw~~ߝv,��:�Y��~uس���g��Ih[��A� � |`���}Y�0�[��zmA^h��Uس�~��l8Ч��"]h'`��N�v��i�̌	L߻+C��H���g��6hK��rn���x,<�r$Z��D|_��v��:~�Y����v,�&�dɱ*������"8��s���K�գ�d�%B�`Q��1;�@�پ��g��hO^�0�6#b�d�C?K�ր{��^c��v,�X_wD���bN��.ߝv,��:�Y��~uس��C!��d2�C!��d2�C!��d2�C!�Z�!��d2�C!��d2�C!��d2�C!��dW��d2�C!��d2�C!��d2�C!��d2���      ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�O<��<��<��<�<��<��<��<��<��<��<��<��<��<��<��<�-4��<��<��<��<��<��<��<��<��<��<��v�n���<��<��<��<��<��<��<��<��<��s���<��<��<��<��<��<��<��<��<��<����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�<��=��?��5��<��<��|��<��<��<��<�<�x_�����Smj~k��<��<��<��<�� ���e3�=������l�c'�<��<��<��<��(�<�ϼ�ϼ��<�ϼ��<��<��<��<��<��<�<�"���/�X享~��|�[Ƴ� M��O�,��<�� �z����1c�1��{������&9�1w��� ��8��0��<��<��<��<��<��<��<��<��(�&�-:��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�� ��<��<��<��<��<��<��<��<��<��<��83�<��<��<��<��<��<��<��<��<��<��<��8SM(!��L,� ��<��<��<��<��<��<��<�4ps� �<��<��<��<��<��<��<����<G0�q�<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��0�0�0�0�0�0�0�0�0�0�<��                               S�< A �                      �<�'��+���I��                 <��<�$�D��                   <��                               ��< C0�0�0�0�0�0�0�0�0�s�<��<��<��<��<��<��<��<��<��<��<��<�0�0�0�<��<��<��<��0�0�0�0��<��<��<��<S�<��<��<����<��<��<��<��<�<��<�O<��<��<��(S�<��<��<��<��<�ͼ��<��<��4�M<��<�O<��,��<��<��<����<������4��<�<��<�/<��<��<��<3�<��<S�<H����<����<��<��<��<��<��<��<�O<��<��<��(S�<��<��<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<����<��t��<��<��<�?<��<��<��,�O<��<S�<��#s�<��<��<����<��<��<�m<��<�O<��<{O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<����<��<��<��0�0�0�p�0�0�0��0�0�0�<��<��<��<��<��<��<��<�O<��<��<��<��<��1��<��<��<���<��<��<��<��<��<��<��<��<��<��-��<����<�δ��<��<��<�O<��<��<��,�<��<S�<��2s�<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��0�0�0���0�0�0�0�0�0�0�<��<��<��<��<��<��<��<S�<��<��<��<��<��<��<��<��<�<��<�O<��(� <��<��<��<��<��<��<���<��<��<[?<��<��<��<��<��<��<��6��<����<�����<��<��<��<��<��<��<��<��<S�<��<��<��0�0�0�0�0�0�0�0�0�0�0�0�� "           0P!1@pQ`���� ?��X�J(��OGE�lܦ��*�?8:���c�ʗ�E�㐆L�%`�!��%}�]N�C��òC&�Y��C`����Çx"0`����ǌ�}a\b���%qu�}���/o�i��x�a�� %           ! 01@APQp`�a���� ?�����Q�ž4�ih{����mcx�,j?�@��� ��+h�u�k�\3Г1��huD���_uT��=��N����(�"��LN	��	����~		�LBfb	��f�qK���K�qsK��_uqq�kD��LB����]A���^9�6S<��9�ZC��o�N�G����>|~����3�9�~���9��;�#���$���>v���� .       !1AQ�aq�0� @P��`���p�����  ?�u�5��u� �z��_���:�|�����Xe��>{o/S�������y|�����h�� �5����fca��2c�M��%�Ek)��\��N5`����5j�/��@�ذ��Xo���Yc�#K�	�z��7#�)Z�[	��%�x�/h��5�zz��_���	�D��A\XX�B�7�]��9h�?�c��b��@���#GDH�Xb����_�,�B+���S_���}=&��_����k�~ï����_�	������_�_
�Wƽ~�|�𯖾�|���½#/�:��_���-�{,��+��4 �-����>�qM�����:����_�|�GݠOg��RJ5�-�t��أ�6���4ù.O�$��r��7�J���lY�a� �x��d��S�,�J��2�!Y|k�طq����(�2�?����Q�cA�U��X�$�񿆿E��S���R|�'�
�����U�пM��~��9Oy�@U���ت2��̱
����4гY��`�	eN�}�H����!�1�{]�	�ƻq�	���%]X_ť�������ռ�*�~�րE��4�NɼE^,������ ���2��2��X��a� �(Xc� F��2��K�G�ar����>� mY�C+�
�d��4���Nqa�(Y0�-*���q@��o��-K��Q-�B'��k�)u��:h"�<���"�Ő�3i&64m(�:�
r�+����V��Ls��b��n[�mg_�^i�ڙ�]ءC�>=���3޶�����{���\�i�*��З�n�j����}1�J훧�g�L�c$���1�|�j�#w�o4,�u�<��͠�K�Kgɸ-�zL��{��\,���H�H
�&(����*%)M���Ph"���S�����\k�3�����1��e�4��X��&��Ga�  U*Y]�h)��
����,�7�� b�X��bW�1IRX޻p)Y�p��J�:2J	41������>g(���$�_�G���ޅv���=j�8��97�\�i@��0�2��I_��w��)�� }\��Ǔ#X��m��L��Q�(��GG��%B������Y^UX�P�'h���t��J�C��1�a�����(�\1f:����gYc&f�ڍȍ��`�XIʹjtc>�u�%Lk�Ng�ß�����|�;_I]�~��ţ�!r�c�PTg�oQ���ne�p�vġ��"�!M�����hY��j��A�];���rQ՞Qm�#T�+6��� ��	��d�x�u�.j�kbB:_X�V��n�޶����D�Ӭ�� ��c`�5k!��-�}� �C��8Jo��%n����y��P|�
�`���a����; �;J�d�clP���"����� L�boR�XpH�$S�;F�Teq����0��%+��0��s��| a�+`KU��[�ά�lCxV%��z ٣�"�[���L.�m�nΤ*�,r�o�f���P�Ҍߥr"��~�Pa�cܡ��}��C_���~���_�|¯-���,iV�W�+?]���;�-{B,v�g�����X6� =�\�0CA�̳��x9��d�'W�b��x�0~�MM��~Q����H�%���Ю�G����t�2��.U��1���#`@��N��8_D����I��
[N�� k�+e
9����g�_�".-�iL���WB�փ�~��e��������G�/3�e�e-�S��U�A2� ����]KX�����1 �\I��h�u�]�3�5�[hp���D�w�@CPA���%�7�dQ�{��=�/|랧6�U㈛v�K�]�fP�PN*�`����򈲈�-/�(T�ڜC7W�:u�D��g{�Q�WJ�]�Vݔ��<�K��h�j�`���$:x�hj� \cT�ԜOB���u��Z2�*Nt��x ���+���+�X�lɛRb����C$+����'������)�Ա��L� �#7����Pȁ�f8Dhhܝ9�f;a��"�X
Ae�ܡ�C��C$����f,8{	�#B������"��:Jm/�Z:J����]S��,�EE����[�����&8D9J#,t,%��b�bM�~�7�=3�Q����im�fIQG�Qr-9�ߎ�?��.�P�@�� �G�:U9�W����AY�0`l�O�åK���2%���;J]¢��*D`9L��q�*� 0�H��i]+O�?ePd8�0q�Z��j+r%|j:�u��S�Z�SI1x����=�xI6�ՉM�w�Ѩ0��eX�@�����Q��4t�;��'��%2�QVt�x��ϭG�U�k�z�`�wh3N����U0�3.�ӊ�n# -cʔ�cxi-�Vn�`�i��� �����k�JZ�N)��0�QJM6�>� ���J�1�dL ���X�!Z̦��0�����v�%��h'm�s�96Բ�؃+����q~V:�]|n���iw�jk^w0~�Ѐʀ�à
��8�-��tK�
a̧p�a��e01�"�J�G�>g�>�+�~���h���XA�φ��f�y��X �V|����?�k�|�-�/c†&� � ��W�4 ��ƌ�5�:���&� ��JA6`
 �>�Ή_(R E�
j�1�X�/�uW���@6	Eܯ��
d�ɓs������5s��h�ec�eJ��$�P^bL�݃{b؏�
�^�i�ܮ����V��x�����qj�ӵ��A�����K�e�X�+١Q���P�@ͬ�ໍm;W{���m�2����"2Z���e<&��r����t¿�~��)"r�YŃ!�}}C"ULU&�:o�U1�5WVYǪj� ��#Iw�V�8�.Tf��36�D�+f���'��_������ƿp�5��S����>�;	f���Ț��O�t����� ���KS���fw��JƯ��C;�9j���L6��`b�4˶Ϋ V�h/�K���!H����������_�J/ g�$D�!j8 ����Fc,�Wj�����ʍ�] ��d|��P(-]�7n�3�fZ�Ν�t��l�1��[$]�>�/@f���
l��)0�y�!q0L��:2���
,�ec�Ws� �J��󀴃$����g�B��Ki�m2ɪ��
Ͱ���L���Sk�Z[��f�K,pIy��q��j���]����X.�����&@#����!�t�^���E[Y�: bu	�l����KN��Y:����2�)��@�� �phsᬓ�t&U^Oª�;cY|���Ɯ�8�����p�v4��k{���;��&�%�@pcݥ��K�-�25KE�fB��C��v���]4�XH���<���0�Z�s5���T8�m
�1aPT��c5��.y�/ �5�#��j@����
�9��a[���,:� ���o������j��:�
T70�]�u�-��!-�1��� _
1&i��q�L�,�%���ܿ�:�T� �]pz�ư��ʟ�'�#��H�~����"��
֗�d���ޮ��uwb=�������;�����S��zQ�����E�]V? m�vuPL)�x�=���b��P2�B��
��]�c�0,��qqLn$Ӡ.�6��tɸ	8�,���5��~�4f���VA[qY�&K��)6¤ss��.u�|<�����|���"_�Y����ET)�ڥ�M!f	�� o�����A�@%�#n.y�fL� ���奘��B�s���|�I�P���Ʃ~������rR��Q3�� ���{GE@�U�����2���e�W�3jU����ц���:���I����L@�bU��A^lq30\�U�n�Ŏ�V�ʵ�,�����ѽa��cC��`���Ҷ44��{�1e��J�b\hi����f�*\�5�@�
�:���i��n����2۱�p�n����@�Ax�e�s�2p~&WW� /�T���i�S��h�i4z��LPp��16�h���w��5�.����ѿ�w��m���E�+xB� �8���J,9�R�
�f�n����u�l-'Tb첻����"�+�Lj���J ���cщ\��
Ut��4>A �T� �����}灐8& Z�	{r��:o{4��w���66���V�h4�O��� �z�32��~�4`k�*@.���+�'Z+�ܾȈ����V��Y����SLDް�m�(��A���T�Z���g� �ղ�I� (5W�4�fS�*�x�JQ���W��?�� �Q�m
uUw� �H�bi?��Bwi)зA�*����y�����2 ��y�
�:�����	j��,&���f"b#H��d�S��nAH��F��h잤.��<����-Zg������	h��<>�T��<��qуZ����� �ܳyf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf��������EM�y	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�#��F�נY`\Lm_�)�$"2�F��Mt_�7��O'����>K���V^� BV�pD��x^������C4>{.����@E�̞�ϛ��d�k]cU�s��hPW�0�a^�m-V1c�:���0�vL
cH�@4��dR݆��Ah�B���c/r�).�k8�ؘ��H �S#@�%��v����W�����qxS��j� e{�����09�}�������ϒ��1hԢ�v �� %�ذ"N�8^0�6��@��1�AMe�k,�Z��%��0ŧ� ����@�/Y�ܼA))��i�9p���Bp��ŀ�ׁ	�Ť�"}B�X��Ә&$_��]�xK�b�m��
Z��+TL;���2{�>os�A�pc���!A��J(Ǧ�tX1Wʩ%�2�e�F([�d7k1bVΦ�K)�k�H��P�qY��m�I_�у���:LAZ��Eu�f1�rmz��+�?�Ŏ2�7�6���*a���K�4t�_p4 ZV P|�=ߟ7���a\�d�~|���<���D�VL����g���@���L���P�a�u��P�lϔ��^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyN�)��:��W���^S��uyB��D�;q� �N�3���s;���3���s;���3���s;���3���s;���3���s;���3���s;���3���s;���1�^b
�3����;��� 3����;��� 3����;��� 3����;��� 3����;��� 3����;��� 3����;��� 1�Ϙ�z��3���s;���3���s;���3���s;���3���s;���3���s;���3���s;���3���s;���?\�2������e�k�������7o�!쩳~�����A��?@����ݽu�SĠq��_lX+�����B�A��g)��ܹGB��`C�(d����4�T*c��������?Ϫ���*���X�"����<�� �y�?As��W�S���-h�U�����P�!ځ\FD�ՙ�A�ް�x�5@r�&4V<?�U���@���\&b��M$ �&�Y�;�r��_��R���X�uy�>� �/`j��4
�X'~M (=W7o]6+�A�4 e;L���/_��]Х�n���_�q����-��(�~����0`��d#@QPL�x/'�����#T��3���J68i��#S`Ws>�W��8��X�S�A���=g)��-r\�3%���Ё9"��c=��Ou��f4C�깻z�>3�t��r�~���E뒅C
Y��}�������7o�')���n�^��{��	��'�Op��=�{��	��'�Op��=�{��	��'�Op��=�{��	��#W�A'G�����txN�	��:<'G�����txN�	��:<'G�����txN�	��:<'G�����X`�����	��'�Op��=�{��	��'�Op��=�{��	��'�Op��=�{��	��'�Op��/��������fv��r������go��zG(��f`/�r��6�Z���'��mM����v��h=��	��Xq�]�\�&�؟X_�Ul��'/��� ���~���4o��"�X���- ��s;zȮIim�~��¥,1�h�������a>��=W��CHh,kaE)���Jz�d:���^��f��we���ab�Q�!g	��\f)!Ve�������/�@���SEi������iĳ??W���H[���� � ��P ��h�U�ֆ�da
%X5��$j%Ml�Uz���eP൴F&t����1�iUcZ	��wպ�d���@)q�(E��^���+��(��gAes��M�Xſ��m֫����v��a�"RF���o��)�������1y�ߵ�}t�������3����L��|N_]3;}z�����/g9{9���^�r�s��������/g9{9���^�r�s��������/g9{9���^�r�s��������/g9{9���-9̉N��s��������/g9{9���^�r�s��������/g9{9���^�r�s��������/g9{9���^�r�s��������L9�)�^�r�s��������/g9{9���^�r�s��������/g9{9���^�r�s��������/g9{9���^�r�s����������_]3;}�9}t�������3����L��lBC�P
Տ�� �b�keǹ�^���r��y�f;à�?50�9l������$&���{+� �%�x�o��%}�����W6��[�������r�����_�X�N���*�����
K38�~�\�޲A�Y�h&�R��P���d�	�[�W��SF�#h�Pvp���hTMׂ1L,�5��R�
-�d�!d`°���v���p5���K]�����$��KZCV ��Y|�K� ������X1-����,�=3W��$H�?_�T���\Y��ѷ��s;z�(X�3`��2��c �8�J����8�F�i}w/^.R�z9K��x��] �4 �s;z�,�+*Q��Ӏ����8� J�4��[��L��|N_]3;}�9}t�������3�ׯ3<��3��3<��3��3<��3��3<��3��3<��3��3<��3��3<��3��3���vg��fy��g��fy��g��fy��g��fy��g��fy��g��fy��g��fy��`��(vg��fy��g��fy��g��fy��g��fy��g��fy��g��fy��g��fy��g���/��������fv��r������goY= b��w�=���w�� κq��/Z��@��E>b�h�;��ӑ����B�`=���v���� �b��V�--�y�O�hWl�+�*�2�}��։ҊθLmV���`X�=ѶDlQ��v�S���3�LpӬT:�� �e��ᱦ�و.�e�5�%�P�M���f_ir�	���t��W3���k��q{�S�~)2�`Sf�Q�]·Wb�RCcAS.M���k2�K���+qYɜ�p�}`-I�B�Y��	���v�U�L��i��,�3� kz�Y&2�+���[q.�.�p��_ir�����B����'����Y*,Ӹ�d����G�0�U�]��N_]3;}�9}t�������7��m��m��m��m��4~���m��m��m�֫L 4~���m��m��m����
```

### `src/flows/rewards/assets/kyc-demo/kyc-3.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��             ��              ��    �(                                                                                                                                                                                                                                                                                                                                                                                    �                               c5�Ϛ}˻ߋuQ���+�}//�K�l��>��w�A��z�
Pn�O�%���	�+ꎗ���S�|N� �k�~z	~���'~�#��^�V���G��痽ͭJ���ɝ�U�j��             �mF�]�Oq�|G�?�?C��%��,���� �#�?������Ym�YY��y%�7׹~�qo�\�o\���>�B���� D�uO����>����]m6h���3�f�<R�=�5_g���~/e�'�~�U��־|��� S���C�%���3�bKA(             *-��� q9�����v��S��R]�� )�:A�Kϯ��{����x�_<����������c�ݧZ>/������4���t�W�|�~_�=��� ��             QoPD �#מ�     �� B`}=<= �7�&��   (           T[��3�*rb�<Wm����%���M�Ul�z0�o�hY�4vF�v2�xӲ�7�jb.5E�.ٽ]�SSv�c)W�v�Z�F����?��x`�.5��6�2zXT�U���         QoPD c�0��մ&���t��4'�![j4�����V����42�m[1�,²�#Yj4�މ��e�5�0�Z�x�F�i��х��ɰ5��B��h�p          �ޠ�.@a����js���t.���N�I�x����:�#`_9^���s����-e����O�
                  T[���(�M�Y�\u���OY����ՉY��L��1�x,1�ݖ��w�Ei���x���o�8�v�=ۆ�߸�tA�                 QoPD 
        <� 
                  QoPD                                E�A\�                               �Ar 8��_TN��U����w0�S|v��˅��%0Ԯ5�����K<M�6��n�\tXr��
#����K��l���H�(                 �ޠ�.@����Y�=պ��J.�-�*�֮�8�l����[>#��$�9�����������9�����ͮ��ۋ�8��ɏ$p��	ݓ
                  ���5��� ���1�t����Y�K
��s�TZ�kv5�Q�d����䶮K.o�׊k*,U���Z�����y�m^��e�yicZ��}��                 �;     @     @                                                                                        ��a�nGA����L��ޖ����]�E$��>�}��km,'OW��d�Lɏ.�n��Yr��X�QM.e�d[�B�F2�]�g��c�[�%��g:�jU������y~��            �s`j���z��ZYƇ���ֳ���ѳW؍V���d��R�6F�7I[��Z�����f0���8gm����ֆ��ͲJ� P                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        1iJ�n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��n��2� {�Ј                             	D[��8 }�r�����y� ^^^@                   <� Xlk�  ���+����d��#>�nT�.��f�G$���~֖Ϲ���{f���o�                  �D�Ů\ �}� ��xz*l�
���i��\��Ŵ�Vي�F�l�_`                    M�@ Xlk�  ���U�                             �c@  �ո�V,<4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A�4�A��_���                                   �"$��"H�"$��"H�"$��"H�"$���"$��"H�"$��"H�"$��"H�"$����I$D�DI$D�DI$D�DI$D�          �d          ��%                @    �d    	�   ��y(�    "O=          ���>>�     ��    ��l}	�{���   =��Q�   A�r]�2}
��@         1|��?>>�     ��    �c��'ߝ�Z�p   ��y(�    k���gâ�).�         �     #(�   L�    {��     5��                2��         {��            ��b	�& ��b	�& ��b	�& ��b	�~�"	�& ��b	�& ��b	�& ��b	�'�^Ȃb	�& ��b	�& ��b	�& ��b	�          2��         {��                �`     ��    �뗉�0�    y��    )+�         	�p�A�     #(�   �6�����'ҲV�    <���F@   
�`�:�
��j-�        '�D�-g�����2    2��   sb0K�^��@��    y��   �G��q7��@               #(�         �J2                      ��          ��y(�          & ��b	�& ��b	�& ��b	�& ��c�Ȃb	�& ��b	�& ��b	�& ��b	�C�dA1�LA1�LA1�LA1�          F@         =��Q�               4��̰Tk�    F@    ?�>���   �J2    $����}�         �~�A�    e    0g�|���K;����P   {��    ;�j�� ͷL�D��Ӏ         >�T�    F@   
�1����e�1eP   {��    ���|����                e          <���F@                     �d          ��%          �RHE!�RHE!�RHE!�RHc�DRHE!�RHE!�RHE!�RK�H�B)�"��B)�"��B)�"��B)           2��         {��                      �2    ����>���    y��   ��ϧ>q#���	��               FQ�   �����(o��?>�   �|<�d   �bžy�v>N�����@               ��    ���m�]�Vu@   �|<�d    �/ֱ~��g-�܋�               �2          y��          "$��"H�"$��"H�"$��"H�"$��!,r$��"H�"$��"H�"$��"H�"$����Ȓ"H�"$��"H�"$��"H�"$��"H��� 6       !01 34@P25`"6#$%A������  � ��"KZV���P���ʕ%��>����i`�e,�MN4�EHW)O,Hy1���P�N
�V-10�6/u�C��N��F~-E�p)��u'����*�t���o��iH�o��S2D��e�'OCU�?��蒾sG�J�)�Z-'N#�%�i�^<�}cN|�&���s��֩+U3SH�̯0��S�Ք���
�%�fdV�ˇ����N|�T��J��6�˥Q�C��6��]5���@�)JJ#USY\*�:r�8���f��
���g���6'�`�͝WMqm�ۭ̬@���IN�������2;�w*gjV�BN�*�%R4��Hւ��)�)��Et%�i�T�٫,LJ�F����l�.-8��͊mb������ܫ=M�G������O�.6��|��*^������9J�1]�晞�R�	���(�xI��&'�(�Jm"#k��0`;��2���@���[�Tt�B���-2����b#���%Q걜݋���ߋK�tz�o4�5Q���Wo�#Y�^��J�5�iM8��R5d]�[5L4����mTґ[���!��BD��ikJhϴS���~����%�?-��4�h�Z�I��)�fj���ä�͉\����(��Ʈ��E�=������P��HU�9[�� ����_�jw�}�~7z�@f�OW4��]a��0 i�QkQҥԅ.;�i�l&T?���Sj��j�է+Q�L����nͤi�T�bD=?Pb�%�;O�f�f��r5�:�:�Lf�Zn�t�,�I�RT��#R0�:Nf�6��
���Sh��Y���E��RҮo�NV�*�Kf�PQ'Tj1[SQ5uJ|F��?g_����o�W�w�O��w.]��\�d�r'ڗ�w]�X�ۑ�3B��N��S�Ke-�7CA�Z�}So!�fI.��[�B{cW��-4�-=��n�iqR���]ͦd!��u��6Jmĸ�JQ%,���r�̎3km�cAմ�%;�m�p�)Js��f�}���)f)Ch�JSn>�ͷ��B�<���<�7����c��NHm�i�;��w^�XnA��v�;���x5N��ё���kt�Ck�So��e�cJK�;ƞ��h��4)�$��^U�+�i�����dU4�e��4��n%�E`��Y��2	=����������?�L��̓KMM�ٛ�Q����Y9%����:��.[��~7uE�F�FW$2����-�-��F�#��n1!nFJ��	hԒR{���hͽ��4��8d�l$�B�KCQ�ͦ����K��Y6�ZJЗ����˱��(h�m�m���s��Iu4m�����0��	�-�['PEb�K�j96��J��m-6M!و���\���	h�j�oe2#"���/���!r�\_���w�u��ʦĨuM�_;#�L�lJ�Tߕ&��gD�v��*�X�ߪ7��Jj�ͪIb�MA�*�R�̪�Fr*�UwJ_����I��*�vϋ���2IR�J�����7� �G�{��n��e2�]M��L�up�ȓ���_L�up�ȓ���ܯ�3)uo�jU�|��_�R�}A��iS�ՠ� �W(�]���'Ɩ�g�̇~uQ�a_�Z��q$�-��v�;Yy·j�U����X�SZ��)Ҿa2�*�Z��)Ҿ`�}F$�m=ȫ�	֪*y�B��9�
wm�O�u����D�4���F�S�=O��r2fBvER�Oy�(�ϓ;�	kDrJ��(��%[dN��R�VO�/��e~7�+�Y_����o�W�~���W�+�Wl�fDNϱ�����;�3$��%Px1-|�B\�ʠ�bR�-iBWP;�A۳%|q-�u]5n̄<A�P�P]�Pr켇���ڿ�?��rɋ}G�-
i���A�co@g%4�Kͩ�qb��kɧP��=�7b�'R��J�ө<�9̟�.!�-��ͧK��r#�J�z
6�m���ڿ�/��<z�&��^R�� �Q/�C�|�($y��Z_���C�a�G���Þ*~Ǽv�}��O��k�ڿ�/��<z�'y�^R�� yQ/�C�|�*$y��Z_���C�a�G���Þ2~Ǽv�}��?o�����ڿ�4?���%�T�I/9��da�����!�%������=BR��i	37m879���JP䖐�.:�����Q��Є���p)H4H�)��BF���m6ce�ϛS���zR�KK�\I�I<,L-	qBu'�$�0�iuBu'�$�ɳ����O$�$�8�	��̥�.�2� �<Rg��	}*��L��g2X/�,>��]�Ԓ�� � ���h���m%i5$�I�)&I FFY��Z��23��)JR$�J��T�����R�HjFnH|����Ĥ�5���	i1�A[�BXsu�d��<ܐ�a/>d�2�^'����@#�y�h4��{��Oh��M��2(�G������m�m��.2q~Z�XBܔ���N--/�)~Z�,��V���Y�L�I����˳�4�u*��37�Z[�%;,GmF��)��NF�M����}w����M%��� ���iq!�H�E.i���*�)���h�A~I�up��$g1�[r�pq�/��#G���]ABj�4��q	���R��R��KCL%����\m���6�c6��hABd��R�<�N	�(L���4�4�i+[���"�)9�&��It:�]'C�j;m���-�H�����I���	�6�&��v��i�8�:�Km�ɤ��6�[������j;m"��e��3r""� �lR� �Q����������������������������������������������������������������������������������������������������������������������qD�W ��gs�@��Gr�;�~����w��I������5~/�rN]־��g�IX��VrQt����ݝ6�9�l�!d�n'q�`�4n��L�N�7��om��%���ݝl�w.�_gy߳��rh�� T���m��$FA�����"�A��T��,ڒ�g�k̽෿�m(���̈́�4�K�5�w��;��Y�IH�y!��K-���f�-&��I��EŴ��R6�&jmIyĚ�i&���m�k"�w�;����6jw�V���g�M}�����
����(o�hI�������������������������������������������������������������������������������������������������������������������������������������������������������������BK��1!�HbC�Ć$1!�HbC�Ć$1!�HbC�Ć$1!�HbC E��Ć$1!�HbC�Ć$1!�HbC�Ć$1!�HbC�Ć$,@��$1!�HbC�Ć$1!�HbC�Ć$1!�HbC�Ć$1!�Hb^��z������S��˧�OO{.��2 JI��ӛr/[R]bL�,㫋�.�������D��sT��P��SӘ��?M�Ta�3���ħ��<-)�s��1���Q���7�mi�sSӛ^�H��m>+���Jx��͗-�Q�b^���%�sSӛb1Y�̪f�}r(���J���̕!1b�R=B��QIB`Ob��5=9����J�P�79�\>�M��D\����6�6������u�_K1��O�OZ���]=jz{�t����r!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"#��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"#��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"�.��==�z������S��˧�OOkR��Ɨc\���:�*���q��ONlʤ(6��Is��Ԓ���b�qt�:vgNċ"'�)�)J�ONd�%��-̤B��f
4oTfDT������W
W8�s$\��٭.+�>�)mN��ONe��2MRt��)���n��j^j�M�5O�T�&T�|ҟ�]9�8����RXͥ�ONem
r��v�D�a���̈�	hI�DE�.�š.6P��w\Ez���Z�����"Q>�H���
�`Bj?k.��==�z������S��˧�OO[�qG�qG�qG�qG�qG�qG�qG� W��qG�qG�qG�qG�qG�qG�qGW��qG�qG�qG�qG�qG�qG�qG^]=jz{�t����e�֧���OZ���!�3�*�sS�e,��c�]9�+��j�u8Km�<�5=9�+�;,�u(Ki��g�U��k�V.it�:Fl�e6L�em<����ONeiձD��i�<���m*��}԰ƜiO8�s�CmC�[�T�s�M6[Si����HacF�2��?QoH�m�W�QǊ�cE�Nd�)�~�y���}��4�kE����eE�%ȏ�a���j��u�yt����%:su�!-�����z}�d�N�JR�{Yt����e�֧���OZ���]=jzz�.\,,,,,,,,,,,,,,,,,,,,,,,,,,,,-�˧�OO{.��==�z������Sә�n�7[��RU�eӘ����UJ����-4�ȨA槧2�-��O�d��P��ɺ�z��=��s*�j>�"->��ҾC�����O��4���OvtV�;�¡A�NV� ��Qt�V?@�����|�5=9z��s"�*EQ�W�&�:~t��J��
��� j.��,�����R���"z%��sSәPi�a�KFt}WK�h�rL�꺣ڋ�5���&=6S�'�1hC��0�a�;0���W�OZ���]=jz{�t����r!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"#+dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȅ���!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"��                ��� ?g�� %            !1APp0���� ?��=���'�hqh
�v�Q�5��ڙM��L/��uDƨeʂ��>?�� I     !1"AQ2@aq BPr�#34R`s�0���$Cb���5pt�Sc�������  ?� �t��$��T�S���[��ʪLL�����I��i7�R_�Q�.�i���cPc1���:�3�Z�SD����7=��É�KBn"�w�����m.�N�B\���Z����p��]���+K�W�A8��+�^4p��3r�P��ɝ����T��W���^]�qj��u\	��M��[�@���U
,K�R4�V��0��;����a4�to�P������0�����&fJ����#.��Jv"w[u)ؿH�@Ҥ'�
��Hl�.� S����#�"��?GOԧ;?��T�ـ�i����h�U��_����uȹƀq*�_5>�2K$>ː��x�%�3:�g�1ad.ph��0v�安�>�2V�.� �
��/�7�4�	��e���Yy����,��.�M������� �<��eՊ�fT�� +�������P���^�CF�E±��2�E$�ڜ���o���4�i#��+l�dM���E��0��QI+�M]�l���1�O�O�{a������)��7�nM���S�;��I%��6�X0����E'����Ѥ\���w9�
�8}w��Qz6�b��#�#��t�t9W�e.�g�Vlc6���z4̺=쑗�"��8�VȪ�v"Ch�yO�	sd`����[����L�\�$�謉�-�9G'�m}��ZH~�H_L ����x��34���rX<z�����P�(u�9���u88�֊�'z#���:���<�S⏴m���4QG;1/5����75Å2�S�a�Z��_�z���������	R|
9i�X�1�Z��K!�Ԍ<;�v�������@v�j�a@n�|V�G�Y�f��ρH�
�e��i�n�K,���	�i%C�c��?�_���  �C�}�n�OϚ�7n� �E~>P��)���X�Sq�����ӪE6V�4P�/m�����wh��i�pƗ0gEc�doeȶտ�}��\3��I�Æ�iJ��w�KMz�1�=�л�����6�>\M���u�R1��Q>lE���u�[)2p컒-��o6�����x�5��5�6Id���K#?��F�l���.r�;L`iO� �Z�v�!>\s�ae_\�g��`m7�Dȟ��(����a4��ۿ�}V͛�=��Qχ�Ʋ�΢�7jրS&�Yhm7�EO�5�>������_��k��j=�� Y�I�5�R�Z�2@��G[Ί�wP�Ex�wfa܊�Wr�Q�T�G[Έ8���Nj��y�9+ Hh���V�4iZ�P��i�>
�@����)�i�ƈY&���:��HOf��ESP9�5έ������i�0��JȐ�uF)�aB<�D�8�`��ki� �O �;�Vf�����eR���'\w�����V���*G�� Y�I��P'���Jk����!'%���]��x�S[4b�
kk^*�����e�5ڎ�rQ��杒iF���̷�H.�2��zo�,@j�2Ϛ��^J*�r���
aY�jJ���TSSL����^aG��<�rUSK��>P�|��_���l��%2!?f[�#���t̩���/��7Ħ��U������y��kDB�v�������4���s��̂4!^痟xqc��uK�̫]�������vCQg5�9�k#�9�#��H�27�-:��"��DZ��>��VH�W�Tj��$.{��B�dpo�N���o�]�p�ڦ1ƜU�}a���P���J֊��j�h��uK]�+ˋ�̫��0�h���VT�W��l�ou^�ښ�+Ë�+�\�g�?��*�1�7��V�������i�և�<.��QX�@��Q�Ⱟ�b������3��G�vB�֜���p��∺ƚ���~�8�8x��dъɾ�X�0�n*��3�|����S�MPbf��I������G+�%��v^>t�7��� J�ŵ���4N���V������d[i�}�ei�Otq�Z�����z0A������i���@�;suܔX~������F���<�xac�����U�Ӛ�B�F&^�LL�c�/��/����w��"��*G3TNv�����v	�O�,�e�5��tN�K˾���咛�#�?!�8E��G���$�?�	;Gt���7HG�~*C@p�70�ѲI�~;dv���c��}��2m�d�r����v�yS��Gd���]���[���8&b�X�c0������I��"8��q�DΎ�	[�4�)��N\S���?���Ħb�kZ���U/M3�A��H��|b�{	�j���p�YD�O���.�����G� G� 讉� �g�Bh�uS��d�>�� ��	dvu�)�t~&&۬r�u��h���v��21�����9��b������'G�bm��+w]����IN�'kmc#�S��sAf!׾9������L�lV ��@)��Ĺ��cF[�h�|R�q:�߭l�I����]����ޏ�Im��Z�;����IL�'km���/��;��\;�f"l�,.?%�3c���E��4�?��Ѳ�-��EG���Ѭ��}h�?�43_uu5X��TB��V�r*OJ�	� Ҽ�}K���UЫ����
��_�i� ���i� ���i� ���?��*۫U&�o��T�W�h�i�wUN����Va���s��6��04w.��hѷ�Y�VY]W8�Ə��h+-yu\���h*��=�� ]���B1�U�d,�
-�\�5s�!n�N-Mw4#�enT�҃��� �e}EWB<ռ��E�y���ܕ�q�D&�z��g���P�N��(!�}NME�<��:��L�Ry�u;�$� 4�$|�������)�I�}E<�ϩɩ�uI昞��'�g���3��hy'��y#��=�x�������
l�$Z�
������-��U�$]�5�?�[7�Ȫ��'��kU�
�<Ӓ�������ټЅ��|ITN��<Єm78���ݕ��[.�l�U2�׵��Z�
�=ྫྷ���:�v�sx/�*�3=V�n����{�wU�[��
�f����v(�9��<�5�n�]�y����Y�
�����|`:�*�$��Cw����j�C�T�V��'� ,���4���+"�p�"����I��] ��E�^�(�4���]�ٽ��6��rXmo5Z� �U��]��5D�Tp��*�lm�VK��L�uW:[J�lj�%e��u]��@R�7�b,�;���F�R�������m~�7�B1E-�M죻����T�N�Gx&���v�M�t�)62WÒ`?z冻Z�����ts�icO޹gڵS��2��<��Z��� m�/h�QSZ�C(kC�(�մ��Y�q �Z%�FM��akY��R���f�N�ٿ�j�;�JcGj�_�_F���ݧfQ�T��Ч��r����lK�)�֫��U�W�ҁ{��h���Vk� �Z��\� �ȵ�m'�!ժׅp�>*�P|`Us�c�������W?*�]��[���U�� �On�P���8����Eي�+eM�vd��H5r2q*�����*�g�+�I�V�YV7N���}�ӭ��Un�*�P|�/j���?�MڭV�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��k���������ӫ_�6�>�׫��+��\SK�+��ʡl���{ܮi�_v���'�Uu�l�Q�z�Gk�C���E沍�'Td�Jj>H'4�!ED��幢��?{V�*��Ν�QEiTk�G:��x�DZ5A�7�Q}�euz����i����T�8����?������5?���~��Q�ȃ�uZ���0@CF��&���J����EJ�6!�`���(�/%����
f"�v�=�*��ؔ�&��8�[��^j8g�i ����,o���F�V�"��6����44�=G����9�ˣ���$f6NԒ��� %����f���41�Ài܏��
4d|�)nh��滒�����w�y,o���'p�`��s�,�Dђm��#6��L�{sX�]L�v��� 9IMQ��[]4��֚(��@�Ͼ�)�{�a���S�[4mx�
�alc��is� �mp҉�G}-v9���������������p��x���f�x�}f�ěr�÷���ǟ��h�vd/�G� ֊��ĻH�TzSݴ���#�kO4P����*��S����>����;n�O�|��Sa�|챇��v�^���6���3�w{�|
<7G��t��� b�26��uL���Q���v%���3:7H�jV
OC�=��Qô��Ý-~����F�T��u�v�If�U5;So�{ű��,Pl�k�](��?��n���d,��b��,�ۘ�V�P����q���+a4C�s)�xE��AЩ$�M�y���^��
'v�uL�E����Qd����mCG� ��*�z)񷛲L��\+N��E�=%��;�o�N��#��։��j�
����'�����M����D}��6X�s�=�э͑�Ȩ;��u��b�qq)���m�͹�k��RFh��T;=^.%I��HX�95l2Q����4UbzR^�����{�h�R����H�����1oĜsḇ�)�����{�	Z�B��|�aؑ�?E�d��r�P�a5-���"�辳�rQ��)�'cu,(a�l�9�i%pҮp�{���F�a��|���E.&L�!�S�7�����Q��C�zVw�&:�qMv?�&�5�ːc4�ⰳ�	)Գ�l��l��tk�cE4�O���������o�\��#�kEJ|���F۫��`���5��7�P��fU�r=��y }c�Ϥ&�W���U?hM_5��Ŋ�햕����O�����O��@�1�T������}�l�P8y\�c77=S��B}5��sO�t����r]�_��O°���+�ǽDh�1N(]�����_���3�[�y��N�b�[��_ѿ���������_I���<�Bt8'�D�����ow{oIa�N_�hCh�L�X����Z�ݩ�U��ז���x����<¬f4����W�b��X��}�/�
���� ���� 0      !1aAQq0��@P �����`��p������  ?!� �tnFꍋ
{M{\!.�%����~���	+��EQD��ɓHc�MJr���.�I('ѺTi$b�I"����M]2��	4I��`�� �R�����ʽͬ�	k�O�[�����b�ܪ�]Ĉ2�5-�`K��+�v9�V/L'Nn%m�dK��&d�O<gaCKJ�, [�;���u�"��Q*"�a�^J�*��� F����m�j5T����W^�L�"4�P��"a`�\�Cu�����BE��%䠚)j�� D�Z[(�I������GSwR�G����	v���V`��`�oi��\��G�L)K�m�SZ"��06-ȏ䳉���Tݘ���c�	Y}��;Z	~����\{�H���C� c5[G��ѫ-$R�j�x��r߄,ҝ���.$y$n�
�,w��۩_M��("����dlZl�� `x	�$�v(J�J$��	1�[�<�%���������H�kP��t)3C%�ƞ�h�~B�N0E��N��>!_թ���(��-螥b�"G�D�H���������k�g�iL���hIi�U)}�"�ԵmQ�(��k�g�f܍�FD8�TA��B��� !��o�l~�O�l~�Id���cw���X��!����%x�QL�E�UK�E+II�}<�dw,&�����\�$��,�(sC�[��@�a��'��sꔙ!z���Z�a�*�}l�+���+�X2����j��b�/��+�h�.��m�e��hQ��g�I�n؈)Rn.jSPEԑlӕn���L�wR�����%T�pl1�qw��/�B\�HvF�����ˋA|ĽD�����ud�R0�K��t;�nWE�z�� N�n J��d��P�4���&���f�vs���H�?E	�&���Ѵ�����.O�
sK��/�^d�(�FY�6z�Je��aEH�E�ʌQ#�ԡ�"��I���C��.���l~�(S�Y�phi,Y�Q����)h��Q!�qB	*4�%t�6���m��+���(=�b�H�3��Z�V/�m%.��%.���r��	�Cb�+\0�H��2�����	��4C=*�q�B��D�j(�q)��2VH�?ȋ��H�,��2N�u��?ȋ��5��X[�6�Ȓ�p
��$d��� ��+�QE��I��ԉ���EmU�T"��ꚉidGJ_��-���8f���� 9z��T(�3izM�i��5H�ȃC<S�0LaL�{`yI�0�/_m,LM������f� ���	sT�h����J�Z��a���q��Ӽ�(�e���ս��7�C`'\ƣ�d�I�1R�,,��X��B���?���H�E�flPI����A5Q��o��z	-.��=��y��>HoxfD���核6Ĩ��H�J�%D�F$��4�Tu��NR@���*��<�܆Y&����9��lOF�D�CSݎ���O�DKi�Kdb����h9'+�*t� .�� nY�����@��RU|�3d`��nĖjŽ�ikb���~�\��Q�W����)��NEl�&��	=!15!15��֮�,�:}IM�C�Ĕ�q����H�-���%7�Q�SxE�`�R;)j5�����q���>��K�	������P)jX�R�|��@�� ���:*v} RNӹGs�)eƦA����#q�Y��d�DYm	�.��vވz|�j�~�咁%Y�J�od&U&��V�J�t,-+�ͩV�P ��E,�V��!�B!F�B���4�JzQ�
5* ��P�(��	�!3T�Z}��5?���� ��	m�o���U�/��P,w^D<�,u4)c{����7�i��(lP�զ�8��}�I���-���7+���a�&2Dm�Q�Z"Hn,%�����[S�%P31���x��?�
�"ؚ��*���=%��ղŰ3Q��=��ܚ���W~!�:���b��z�ZV.,��ޗp,;�v���D�	�!�51Nċ8V�"��-%":^F�����N�����%f��9�;��U�83!T��!~FМ��+��CJc� K	$�z��ɜ�L��Ĳ��RU���N�_	vERA"�p8����J�p��\3ю0R���Z;W7oFh���'K��$�f���1BTU]�������G�n�J7��t���V��v�%�K6G�q���F+`�⮅,B���}�u��X�9"R:sܮ=�j6�gr)^j#eH��.�AJ��i�̉�!�iM�%V��	AF����
a��~m~�vx_���G���/O$��ϡ�_��<�?+���}#̞0�yc�l���������O�Ϯx�_����'��<���� ����yH�'�hy��l��.�xk�UʰH����n�2�"�Z�N��#"��^�&1���S�i|F�U�O�J��(���:&�$"�Ѹ�A��ɥ&��f��%G�wh}��D��PLvh�O/Qd�!$:e�J_*�Z���(^�ѫ��2f�z�h|}
ɵd�z\�� p�� ��&�i���~��Lq%Ȥċ%e���{m���μk��ڳ؂��,&�2����Ca���>Q09n� ���"�FB�u$b��z�q'A�h�Td��!���I6Դ��0�,�<�(�C<�2@��Bt�#� 6�b����i-���{�K)[R�1'2�N������Z��%R�ԇ1�)�TVh���N8��tM�<N2 of�)��p�k���'�&F� ש�T��Ѝj�b�C��PFn�Y�p��Sm��"���Id��z����Mr+R������0}�����m�6�#@wH]ĻdD�6B�I+�(�	hΰA�Z���*�{'UFK�+ƌpH�5<���7�@���Gu��|��Wֽ6� �(:��H��5�����RE��!;p
�8r��,
�P�
��B��ܝ�-�)�`�n�?v"��uj��YCИ���R�B�c��~�+�ɢ�����ʫ�ζʓ��U�Mph�m���j�}��$�RIT���J�*�U4��/�M�Ҙ9bZ$���Q�Z�$�7�	S��
G�b�U'2��`�y@��wj�ud�W��[d�T�(86��xҪT�W)�Q��q�cj�d�P!!�[����mb��4�=��ܫ���D�i���p�!��S�5֕R��J�H���j�b��j�Vp��Fj��R�Rt$BV� �6��^íA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�dA�9���iG�BA��� rЁM~��� z���r��G	'�m+�N�I[��%nJ��"�g�v24b�IUh#�nI�Ec�4��E��c��D�
��iM�

�����@̡a,�-Bc<���l���n �`͇���P@�9)]�@��Y-��i�n$CiIgSPʡ���d����3�t�=��+�Ѯw�!H�!�讍��mmL����<�X���UƏR2����[	�]C�#I����b�#AP�`��ᕷ�)�4�B^��Sk� �� ��1�U�"鎛t�� a�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�!�r�� �       	.^�      K��      o޻~r߽v,��z�Y��ӳ����	d�O���Y�b����vs�'�:�"�Yӯo����$6�I��⎥U.u]�=Z�A�Z�1���ݴF��j���S�׷Չ6�t&�t��su%��v,���_�M��/i�M5*����)����%u���*�+&/��4]Wb�Y�7Dk��VE{�{�=��s�׷�ajjBa���@BI�d�*�]�=YE테K;��Q�X�Ւ��ϕ�힖˯o��HjVO��<)0��Ş��I�!H�6߽v,��z�Y��~�س�C��9C��9C��9C��9C��9C��9C��9A(r�!�r�!�r�!�r�!�r�!�r�!�r�!�P�Z��r�!�r�!�r�!�r�!�r�!�r�!�r�!�����b��[��ş���]�?9o޻~1G��z!�$�O~���p��irQC��� ���@�u]�=h�=�a���I)�~�N�j�k��o�����*��q%ք��Wb�V� ,�DV�M	�_�����������Y1no���Ur0��3p����|[�M�{u]�=_�ȃ�6��J���OO���#ӗ���r1�2S�ѓŊ:�����	�b&�P�r��ӱg��.!-G}/�T䤗iWF��"k'��	
B%�Z�UA!ꄴJ^�I�ץ� W��YꬹD4#�W���4�Z����~�س���g�-��b��[��ş}�v��i�v��i�v��i�v��i�v��i�v��i�v��i�v(;NӴ�;NӴ�;NӴ�;NӴ�;NӴ�;NӴ�;NӴ�-����v��i�v��i�v��i�v��i�v��i�v��i�v��i�����b��[��ş���]�?9o޻~-�]^i�w�@Е8:��ӢP��sj05]Wb�U���$H�Ü'q�=�(X�z�R�N>�I%�o�r�9@��H�~ȫ�.�h�S��]�=W�}	��D��.3��*���73b*�R�_^�U�C��R<ʛ����e��Uس՚3�r����/(�����O�IUf%�]{}[f��	����i��А�m��v,�[�,l�Ԑ���	
X�����V?g�[�1�6��I��#E�v,��O��'���jՄY/���]�?9o޻~r߽v,��z�Y��ݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݑݒ\�����������������������������������������������������������5̎���������������������������������ş���]�?9o޻~r߽v,�[I-s�A� ��y�O��깙a�?��tmAh���Y깛˶�>���D�2�Ed���}W8��@�~YZ��Eu]�=E1�B]dk�5��t�PLJ��_�m���x�����|��Yg�6�}سԒ��&�b��[G�
�� ���'��V���~.�V�̞��Q,
H;�'r�7�v,�^ "�k�����c�Yĕ�g�v��iy4��Yس�a}]2�����G3/T�����ş���]�?9o޻}�C!��d2�C!��d2�C!��d2�C!��d2ȚC!��d2�C!��d2�C!��d2�C!��-S2��C!��d2�C!��d2�C!��d2�C!��      ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��W,��I�<���i��}5��<��<��<��<��8��2ez���0Ilt�"�į�<��<��<��<��<�<{��ˬ��_��~��9�<��<��<��<��<�<��<��<��8��<�<��<��<��<��<��<�� 򉋊��y�X�Ki���預�<��<��<��(�5���<��,3�
q�,����<��<��<��<�ӏ4��8�<��<��<��<��<��<��<��<�<�0����4�&�{�<��<��<��<��<��<�� ��<��<��<��<��<��<��<��<��<��<��(�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�<�w��o�V�r�ߟ�<��<��<��<��<��<�� ��T�M���%�i�<��<��<��<��<��<��83��á�
�|E�w���<��<��<��<��<��<��<��<7�<��<��|��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<jo�*6�ۦ�1"�
e��f�o<��<��<��<��<����]��<}��Ü��3�|��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��0�0�0�0�0�0�0�0�0�0�<��                               S�( A � A                     �<� ��jR4                     <��8#�$��                      <��                               ��<�C0�0�0�0�0�0�0�0�0��<��<��<��<��<��<��<��<��<��<��<��<�0�0�0�8�0�0�0�N0�0�0�0��<��<��<��<��<��<��<����<��<��<��<��<�<��<��<��<��<��<S�<��<��<��<��<�ȼ��<��<��<��<��<�O<��<yO<��<��<����<��<��<���<��<��<��<��<��<��<s�<��<��<��<��<����<��<��<��<��<��<��<��<��<��<��<S�<��<��<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<����<��<��<��<��<�<��<��<��(��<��<S�<��*��<��<��<�μ��<��<��<��<��<�O<��<�<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<����<��<��<��<��<��<��<��<��<��<��<S�<��<��<��<��<��<��<��<��<��<��<�O<��<��<��<��<��8��<��<��<���<��<��<�<��<��<��<��<��<��<��1s�<����<���<��<��<��<��<��<��<_O<��<S�<����<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��0�0�0���0�0�0�0�0�0�0�<��<��<��<��<��<��<��<S�<��<��<��<��<��<��<��<��<�o<��<�O<��<	/<��<��<��<��<��<��<���<��<��<�����<��<��<��<��<��<��
��<����<�����<��<��<��<��<��<��<��<��<S�<��<��<��0�0�0�0�0�0�0�0�0�0�0�0�� !          P 0@`�Ap���� ?�<�4�fi�4ƞ���Q�(��	u���c�խ4ƙ���E���aĄ!��<��ޓ�Α�	�VQ�֟�]i�_�� %          !01@ APQ`p������ ?� ���2$�ƈG�	1!d��d�%�[�b�$���a	�[,b�ae�E�%���(��6�QzS��YD�Q����N����^��x�U����j��r��#UsV��u�|on�a�F��6�=RQ}�b�
1,��4-���G��	SS���q�=��B�cވxT�F�ŕ�<�!�sa8D7&���!;�N�B�{�������F��R�����=e�����k��^~�5��ל�o����Ns�Y�F��� /    !1QAaq��0� @P����`���p���  ?� �N?� �|��>Ǣ���|?.oOS�������>_����O� �����x� ������� �U��¾Z������_
�ף��_�W�_
�k�_�W�_-|+�4� �����o�@�gH4B��0��`����ȷ��X�� ��Y�_�G&3$��,���f8�Bene����FT���XfUƶ�V��pQ3���(
���P�cR����)�v���1WZ�΄MY��+8k���HB�Z��SIy��T��<���v�����V�����QZ*a��E�&� �.YԠ^qԜ���䩩r:�tl�5�˕MG�(H�n��=*s��2Ƭ3
�~"�	�@lu�⟈��5T����p��^;����"���� j!z�����f���L�Nn-��
�lF�5����o�Z��x\���g�� �VA�C�q=hI�������T1i�� ��y��/H�U��L���L�Q\��v��9氆J۬�1w�5�`�?=R�~F�j��,��!��Ϊ
Ԕ��~X��6�!�yK�E���.W<g�yEsp� ۝[���l�6�
�d�'����� �t6V7��a��q�gjQB�7���vr� A9�`7�YR���0�~�J(��}�ɠ���&�`Mл�|es+\,��fJ���k�-�T+=�t;QK�� �L����e�\����hU]Q9��7�#_�����5��$2�as=P�p�ơ���x�!�jU��q���� ��wM�k�E��x�OW@?m����j��f'p�dq��o��|`r��x��� Xi�9u�%���"$ړ���BT�>jW9j�� p ^�TU:��\�c�XQSaSF��R1��������{�D5�Dv&_��X`w��|(p�֟�$v�����i���3K�A��,o�d8Sp�Yz��p+�������.�����O�� S߷O�Cz�&)ڠi&���p�q���X�K��hbCY4�K�	������2���b|0�yƵn��C _���>�X�PP��L���P (���� �{v�h���3pAc���<	�F��A;[G��#R}b\ofWBk��s�H���3}�	���.#��?u(Z��l ����*�Z�w[Kø;̍ ���?�Ap��c{rz�x+R%�*3SF��YY�,!lC�<(��TZQlD���(�YeG��3հ��`�%�7"��mK�㴺nDx:�,�E�k�b�u�T& <I��Msy"<�y�v���mBt�#�c�:Gϼ����!/�;�-e�+�V�������D�M1ƺ��L�ݲÃ���>���?��_�|��x��dV�,D7�0l��/!8�A�Tt� ���CKZ���P.b�x\���#C/ }�����jj�fn6���Z\��и6��)��n$U��^���¼�!��6�
��m4	�Z�j��B�^�{�E�^�ъ%�T�iP�`\+Nڊ��c͚���px� FKu�-
	J�*�t��k����:|̦��a�F��	d�b(���5�}���:�*�Wa��h�V���4@��w�Y��� �˽娺JpXmY{��ͧ��B��S�PM��	�&�	���"M�Ԫ9B�z��9�?]="���8J��s��^�K;%�]�C�p���i�Y�p�-Zc������0��������5 u�� X]q3���P��h\���&��������oAHg�Kb\��m*gu1��iى}:�?�B(��ip�j�`4&���r��B���P�����J�q1�\����I�� n(�Q�b[�+�fP����$����K����b�T�m�)|�J��S�Q0�Z�Dzsֳ���?�.d򌂣�wgU��lg�C�R(Ǎu� &%~-5�Gu�?��V�e8j�WG\8Q:�߸|�6��J���UA�p�ZV�k�⎲�F1��{�Q�e�$5��@�����%"��R����������Z0����Y9	�YO89`�,Ƴ�%�W.O\�]Z&%@D���P�h�a`�Z�DY�x��q�mu[��ʃ��^9�  Ѕ �[�a⚑�u�Xv�Sv��.N�+��7E]�Ա�#�Gk�_��<GrN.d��(��e@d#�T Ӵ%Sh�D�Z6#*K��!։���h/2���]��W'�8����zG8�J�6���>�mMHa�����>������ދ �t��r^e�\����߸|�~F�5�Z�d�$�ֺY�՗�@��k��ѽ]5�L����7��ek���],���� {M5�]hޮ�{��QFk�Mk�O�2P�ժ�[��T*�����q��M��td�it��)�KUq�j����)>�&�i�=f���`Q1��
�-���؅µ�2�Ҋ��GmckBl��}�7���&S[�T����ۆ��=���(Ҋ���ӎa�/�.�h�k�i}�%�nC�8�C��z����\H/|�e$�(��F�qj�5'S��F8oC�~M��B�ⶔZ4ࢌj��'��)�y/ɲYh[VҋF�Q�Z��^1��5�C�<-w"O r��uf�\!�K?�	l�fh.�#R������X+6)�����
��K:��0[9e�w���փĬ��#Cy�NS8x!�.mU�Gm���^Q�� � 6��Zc#�X
`��6��s h�NG�r���!X*��� �@�z�˅� ��H� 18������q�g�t�F0DX��Qp���-P[j���]qBjҮ��b��Dyª���Am��
[�u�g+��q��8�a�� h���6��5+Aa�nU���k�_CR��q��&�C�(�)��FkS7��ȵ1-��8��l�7"��/��$ʍX�9\�n��PՃ���)zW�Ym�r�5wADiWi��e�&T̅�%��|�|9�P��d~.�qD/#�q���-���T�4��]L�������5��O��� p�뜧yN��;�w��)�S��yN��;�w��)�S��yN��;�w��)��~�� 5������_�|����mJ��xp�e�i�B*p_�-����]A�8����p����������ο��w��:g�ĺ�!�ª��5��7�cѮ�o� ;u��֬�7�
.�v"XOG%������Ä�؈v��,�rL3s��_�z��iJ���-v�����/k�(�8��Mu3a�0��3�R��{G#�5]7&�X�o�0��:�~#P��@ZXX .b�$!�?�Q qQbXө��M)b�� ׇtԂ=����uh�w1�rFeU�\H'h�pW���iH�07�F�����X�&莱 4r}��C׵m?_�`����?C�f��bv��E�'���S�n�������"���:�!�u��O|�{��6����r����=^մ�/�� ��y��=����}�Pv��������?C����Od�{���V��6����r��B�z��%��5�r�0:�fƤe,	�
.�?�@F-��-���C��rpF� ِO=̤%���B(*
6\����2V�%4Σ1p5B��Iu�����Aa���+UXx����"X�k,��9^��.�L֫��m�:�Չy�{KP�!���Ga�Rn0�M�bU�6`5�8�7@�� ��F�.�'!�� ��* L�����Pi�M9I(i�Z��?'�棍�9�����Gi�4:���� ���2���+G�܊hg
��і�Os&��5R�i��\�Ex�7
k�����Q�xi� �U�(���l���1��H�j!_�}��v� Z�#�G���  ����yFPF�p<�*�=`1�Y�%"�M���*:E��d�
V�Mcx m����¶Ew������sve����p"�q�D�Y�w4
u�hZ�X�&�+F��+Fň��jEٳ�npA%-�<���o��_�JB��ա�+ �F`.7Z���# %��N6��b��BWY�GY2�O
��-��?���a�;��p�T�h��3�,&����"�L�-�4����X�N�;^�c2��cv0|r��T���ak����,���km���(U�_	v�K��X��2id/
�N/d��1KJ4��U!E��Q�q�b5j�#���ֶ���tN�娨nش��¼X�(�&7�8
FPZ,�ؔ�g7�ɱ*�g뿲�u���C����e,
�B}4-TeD9�X��7b�����y�\7j��P��`�{�Wk�/C{���S�Y���ʰcEv���B�����k��h&;H�2�`�Fꯌc+"�iR��:(�^.K�H����pg��ྗ�q�p*Ԝ�̥�m�0��#ԃ����' Ts��lY��5���F�՛�J`*�R�F�7���0����AeB��\Ezٖ1b�MBF%����βɧ��@ 
Ttl&y�.n1���*Z/�n�&Jq,f��Q�J���CU��.YY�FA�D�Ȍ��1Y��/S�a?y�C�0�7���1��Ў�R�Brͮ;"���؀'� �@����T�Mm��UF�"�n~�����s��P�/,b��u�&ݘ:E#�;����'�� ���Hg�@��![7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf����7�o,�Y��yf��U��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By	�'��By3�ξ�����ڿ�/�$- /�j\S�M�~����~�|���K.����J��\),q��?&��l�rb��9��S��tG��(������� ��2鉨�Wh�r�+�����3���*��<�קT<i�8		���S�u2�@����i�p%�b��\"D����u���-��#u�3x������ ��1��>�Q|F�'��>YGh/0��@,� �p�b����H�2�k�4J?�$�TTM���$y��5\�g��b�B���<3��ݲ���j��~Y����� �� ��pƀ-A�t�"��*�3�	k��YmQ�2j뵚��ꛐK)�0�!H�2�-T���� 
�fP9�2�t^�dL�����
��``������ ��U�B�� ������O�=>����VJ���V��=�[��Y�c�a�q���o����������������������������������������������������������������������������������������������������������������������������������������������������������q���)�s_�)��:��S��w�N��u;Χy��:��S��w�N��u;Χy��:��S��w�N��u;Χy��:��S��w�N�G�*��Χy��:��S��w�N��u;Χy��:��S��w�N��u;Χy��:��S��w�N��u;Χy��:��S�ju�
��Y��:��S��w�N��u;Χy��:��S��w�N��u;Χy��:��S��w�N��u;Χy��:��S��w�N� \���S����MN�|N�]5:}�\7�:z�TLOD�筩��^<J`7���ł�5��1hZ��~���.XÑo�b���oQ8�!�R��N!R����_WS���7�KdQ4[zɖٺ #�����Y�;�r�=hi�[Va!IE�|<U��;� ��?�WS�����p��vnp=
Ț?Y�;�r�=xq���,sr�t8���4A��t��➄���S��ɮ����g��-t�X��DK��NMt���@�<@*:�����u:z�� Z���a%�p����+��Y��gjr��A)�A���=gOZ=2j��{���3D�WS�����8�Zl:}t�������S����MN�^��{��	��'�Op��=�{��	��'�Op��=�{��	��'�Op��=�{��	��#W�������=�{��	��'�Op��=�{��	��'�Op��=�{��	��'�Op��=�{���� j�ӕ�=�{��	��'�Op��=�{��	��'�Op��=�{��	��'�Op��=�{��	�\���S����MN�|N�]5:}�:}t���ԭJ����(
50/�t��2P���wI�|�R9�u:z��e�i��Y����0,F���*-��Ӈ�� .#+�߬��L�_�P�0"(5��K�5 �=]N��&��އ�!2*PP�<6�?��������~�T4��#d�5��.��VC���t�����A����Ņ�f��6�����fVB�K
����=e���\]���i�n�8C"��%�����x(= 9L^�s� H*�QWu���4��}WOZ��8�t*8�k����%������u:zʣ�l��u��._�KW��U�3�����!,��.z�n�W���M�R�1��g����%b�qb�� P�U�\W5ϫ���@Q�h�I����d�O�B�T�X�:�kt�����릧O�'O���>��>�jt��{{���^��{{���^��{{���^��{{���^��{{���^��{{���^��{{���^��{{��N��Js���^��{{���^��{{���^��{{���^��{{���^��{{���^��{{���^��{{���k;�)�^��{{���^��{{���^��{{���^��{{���^��{{���^��{{���^��{{���^�� �t�����릧O�'O���>��>�jt�b ^��`�=��B�/6�^{�au�z�h�1���3�� ��Q��ö�=]N��F�-W�w��a�AdR�(�~�*���Z�H��.�hr��Q�z����_�_-�N��R�&�2e�M�}�kO׫���\z K ��Z	��R��m^���֦�_X�~�0c�Dt�P�
�=gOZY��Z�#;B�<ƪ8�(�	"���V9z��=d#� ڗ'zWn��/��C��7�![��Z�� �"�`��m��=ig鉪�?0B�@n����!(�J 8唨V������ D�-b�͒��E�����
�G_�:p%[����=i�[p����j���(��
�@h����H%1R��V�ř��Ay֧(`�M@>����S����MN�|N�]5:}�:}t������3<��3��3<��3��3<��3��3<��3��3<��3��3<��3��3<��3�Ư��+��g��fy��g��fy��g��fy��g��fy��g��fy��g��fy��g��fy����E<��3��3<��3��3<��3��3<��3��3<��3��3<��3��3<��3��3<��:}t�������S����MN�|N�A/����'�,����� g������^��N�jt���I8�b+�q�y��ӑ�+�̺PnC�WS�����5���Ҁ�n��"}SC������Tӄ4�K��%��WEQ�� 2��󍙊6(�u:z�1X�gZ��!�\��e���Mqٌnl�#�q�q�؜��f�it����n�����t�Q��t�Z�8��i�`��~�{ۅn��`P�
�9�&���[4�K��z�!c����_����*�ưX�ȇZ�WS���Drm)�mu1��t`�oUK"fP^�}�`!QE���K�����.���pR��J�m��E�����-�)�g����{#���U���ڝ>�jt��t�����릧O�&�m��m��m��m2����6�m��m��m��@�3����m��m��m����
```

### `src/flows/rewards/assets/kyc-demo/kyc-4.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��             ��             ��    ��                                                                                                                                                                                                                                                                                                                                                     �0��1�k��   �b�H��3.��H |���׼W�nx��&E=�     �T�VoH�K�Hg�t�           f�1�����sG�OXwR�#��6��@��*�F^��ߚTgt\�N_Q�6tyv�qO-GZ+ؘ�v&cw���^L��n3�e
�9���.�|9ٔ��kO6X�yCa�;w��4�KN��}1�u	&� ���J�b��ָ�j(�OY��ڊ�c��        8�vXy�� 5������N�#����TX�������=M6C��m��e�[o�-<C�i�`O�����&7��Q��{:x�)4�y�I�[3{EzG���5Xm���6�"��(����N�vu���55�5�4W�����(���k�xV�˘���kIb$  I^*��    �h��G.R����0"|�G��2�9I�Xy� w�@'�I�I$9u&<��X}���r�$!�>z;� 0�\���E�!�{�V<� � QoPy�                               QoPy�  t�l��Ko��]Ԙ��B�Y!��PEo���UٟUމ���_rj��`�&*��TO$!�,9G�H�U(��A#�>E�8��%o�z�[ s,�Ŋ]+$�z�|,���}�9]�6
�d�w��[잭�{ 
�z��.@  x�&!����_��IH~{�#G��s��QJ�`x���r����'ﲫ��N�z��z�G�#�̱����1_o̦�,A�ۘ�a���b4{�������� G��F�0B�� ����o�����[&R|�K�@��Q_뤒�|y�� ���<��       ��                       
�z��.@                               
�z��.@                               
�z��.@                               
�z��.@                               
�z��.@                               
�z��.@                               
�z��.@                               
�z�3���                                2@                                                                                                                                                                                 @$                                p��d{q�Z-kB*ւ�h+u���}�       ֖�ZR}�ueV�KQV�B�A��M���               
�֗5ݎ�p�  @       	  i�'�at8w               �5��wc�;      '��E�Ǻ�      i�'�at8w               �5��wc�;    >P�o[�9�]9ZW�t�WՅk;i'�:s�g�y��|���   ->��.��               W洹��v��`  �[z������⻃� ր   �Ʃ���q}�uרl��[���  e���݅���               ��)` 㜕S���        	<��m���� 
�3��R�                  gk,�=N@ր 8˳;O��Qr�4��h��������+�F��B  �U-�O`                     ��:�S�5� y�n�kl��jkM��t9n��@���U/��b����*�TYT��y=�                     gk,�=N@ր�랬��z�]'HV΁]HҲ_%��Uc
�}��NkI���x�7��TYT��y=�                     gk,�=N@րq����[��7�U��6���O_!�K.��~V��U^�(�l�Tkm������mX�{                      ��Y�z��� ���Q_s�o\<c�����[%�Z�`���n�7	���V�y�y�?��X*,�[V<��                     3��u�� k@�>{\�"r�cE��io9�1� |���I��]�w�WM��8�k0;�O��@�ʥ�c��                     ������������8���饀�a�zLD�Ƌ�Ӻ���ht�z����u�C��'A����u�                    /��vs����nr����Ҭƻ���4���n�������]"�k^�:ۢ6���z� ��]˯a��                     ��>��>��y UZ�9M_϶cne�z-��� �{�vN�K���R0�b7ް�E� ;O��h                      B��e��9��@��|�q��Ɩ��p��F��<����"Kz�];�?�                       F�F;��5�sr� H �Ԃ  ���o��3�"@                  �Y�����@  �e���p�{�و   ��E��.��=  �zFwC�@               +�Z\�v;Qð    p��4�)�����6� /3�]���@e�    e���݅���               
�֗5ݎ�p�     <{"��i�,���NUv�y�����     e���݅���               
�֗5ݎ�p�              ��vC�p               +�Z\�vwݜGg��vr�@       r:����vq�Fr}m�v7C�p               "�7���7�k�oF	�&�a���\2�       1���7��`�тoF	�-U�;>�                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           x�����{x�����{x�����{x�����{x�z �_����}|_����}|_����}|_����}|K�@  �����4�0ӌ�N38�4�0ӌ�N38�4�0ӌ�N38�4�0ӌ�N38�yԌ��쁯:>z��U}�!��{x�����{x�����{x�����{x��Z/���G��� OY�5�            AJXH�*����s
�            ��������  !���    4����:�Y)����N�S6~���    KuJM�UY��9�@   #z�K���6����4�h����Z�}d   goQo�7F@ C_�5�    �_��zel%�&?.��&�KI����3�     �T��QeU��T   G����\� ��p���jt�~m�uF�x�   �ޢ��n�� �� k�      $�      )n�	ңI�0>'0�    @$       ,��-����H  ��z�ugp            3�������wK�4�9            		vO������  ���f~�Fi���f�Q�iFi���f�Q�iFi���f�Q�iFi���f�Q����@�vj�NH�Y
Ր�Y
Ր�Y
Ր�Y
Ր�Y
Ր�Y
Ր�Y
Ր�Y
Ր�/�y�                                   �� 3      4 03P12@`!"#56A�$����  � �W���q�1>T�"bv�J`Dl$����D����[�Ϸ3��/ag��8����#ɳ����{j�׊�o�xȖ(�;��i'.�sI}��E"w��娯Q�w���O��9�?6��;�d������3�,�<÷F���؇��֯u�.�O�Ր01��;����:tN\a�T�Ɯ����݈�Q1;bՆ��u�1e�=C�f��k\-��svx�,]����ik��SE^˘��%�WHG�q� �V�N�X�[x���`H�ٸP|[��	��g��p[�Sa�w�����@S;1%V�̭U�9:ݵ��@mI�r,��{�'�\7e�n�ųKO/�����p��)0%z���}w�b��l��S���/wT�<�]@�X5,�f��*��mU�iai��_��P��n�f�ۡ\g
1w���\=����{Cy�W	M�*�79Z�0X}�=$�� ��^����^�q=���A�{[=ʿt��k�6��kW��j�`�ӣ&��kք�?�Gq�`yj{y�C�Ӿ�F'4�&_(����W��}�����q����IcΝ4W^�"u�O��P��ww���_��=)����	D�Æ�0��Ɇ!���G�&1�U����dg���匨�jnwu{C�ղ�ee0�þd$$3W��ܪ���e*��mW�(���cq�$Lq�Q)Yc��.r�1�nRD������P�L1,矺 nb�
]��k�v�{�g�����cq�$Lq�Q)W']l$�.]�v�=|��R�!��Y_���+��(����#{k���%̘͑�#͘��|�k�+_`�*�2��r��î�H�HI)e11)T��I��@���H�LD��D�)k��AG+_9Z�(H�`��Xr��@B0��!5� ��rșɈ������������ �.p�LE	�8�+�,�!�N�V�,�o�O��d�o�O�����[����8X���L�%����|<{���o����o���4���1&�2n�(2�R	sL#i�^b��Ȁ�W�`�B�A�f��� �{C l)��e���������:Æ���"�6͢��m	n �̃,��M�*���>#����0�mv�!S���`�l"�ڥ���3�+�	���s�6%K��:b���K$[,�8r�ݱ\;��X�6���	��n?u�1L��Gl���o(�`���(�1)c�wM�3�v��!�;C%]jQ����ޒ� ���r"c+L�&�ls�\5i���(����b�I��+�v�ݯ;�n?л����v�G}H�1��k�{?U��>���_�`1%��Nɝ8LIa;�[���ٽj��� ��3��ϣ"&h��,Ǒo�J��T��4�JLD�rIP�pB�(@8�(5e��	��YWQH(��fV�5� ��X�"��$~Y3""��;3Qʧnr����Y;E`2hQ�,��
૨��J�"��n����Ĉ(���ߑ��1�."" �
&�f`bDDyT����4,��X38K���ə�dEuFn��*��1#ʧl�H���#<�r@Hyd��������O��d�o�O��d�o�O��d�o�O��d�o�O��d�o�O��d�o�O��d�o�O��e�;v�5*\�_�T��JꇝP�uCΨy�:��T<ꇃ��~����d�:��T<ꇝP�uCΨy�O+���l��RP:�N��:�t��ӫgN��:�t��ӫ`Ю%����N��:�t��ӫgN��:�t��ӫe��Fi���\�4��ڵ_����e��L�=�U�齯�\�4��ڵ_����e��L�>�f#
ڇ� ���U�齯�\�4���6�ô�øs�d_)lk,���W����s��;�8�0��0��!��q�mE�b|�W����s��;�,ްû8Ma��fJ0,���W����s��{� ްû��ڋL0.���������ET�(g����,1��@�/�hx�U�Y<����yT�_�},��ɻ^3��:�r/W�����Ͼ]���`.���s0R�dP�9ӛ�9�4U�j�Z��޶Ǒ_��˾����V�S�Y+���?B��ӲV՚w�>:�Ͼ]���h.��a^yd�ş�9���F���Աn[|��Ͼ]��dP0�C?�ƽ8��k�,��LaRH�C��`���>�w��5��}�yW�L�P.&``� 0�"�:��?#R<�<��8�Cf-�A��<<U��|��xX�X9��T�b�/�q.��M�+�!_M	�Qp`��*����`H��8^�~��.��D��F����)Ec|���nPg=_9���[��SDչ!1����A�&6|5��|��xdD���Z���<.��`%����9:{����5X� ����ux%F���я~��.��+�`Nr���,��mz"9�}�X�U�0j�.��2<U��|��x�mf�����-�>�hPL�õ	�Mi�1�)�
$Jl���%�Pa�+j��n��_��˾���oZ�;���Z��Y�A�J�N6TjY�|,��e��X��y��w�������~��R���c��'}��ڱ˅[���f��M���8~�X�c�/G������/KM���5s�z�^�_�,�̆Wb���!�X�7G�Q���dw�����k㶮�[,��ݵL���_�vp�������/��� bœ|Я;|T�b��cl�è��iǵ-���N��:��ƞ��ˈ�6���H%A�E�)�>/��w�a�o/�_N����p�A��0�,���χ����4/��XI�����*������\�����ZO*a!�1`[�� 3CQ`$b�;	�y���E��e�+���d��e[2��5�"Ěu-��������� �\�Q�i�U�����Jj朲k��$�k���-T4$�"&e	��nL4L	e�P2R����( E��/-�k����l����X
⦋��;M7��6m�ԉ�	�"&eU2<�W����s��{�8�,�� ��\ًH.<�W����s��;ϰm`f1F��ʪ�����{_l��i�����Ci����UP� #�u_����e��L�>͉dҜ�E���MW����s��;�j�~zok�;M3���W����s��;�j�~zok�;M:b-��E�y�^q�E�y�^o��Ɍgy�^q�E�y�^q�E�BS�����#������l�#g99���F�r6s���J�>_of������F�r6s������l�#g99���j$�� �Aooooooooooooooooooooooooooooooooom��{:�E��a���gC���t:9���C���t:9���C���t:9���C���t:9���C���t:9���C���t:9���C���t:9���C���t:9���D�!�P�֕m?(;S�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�Y�X.1�>�ԭMJt)�:��`zv��{7��>R��_�~w�e�H�;�K��j���� ��]W����}>�S�����r�
�]�ƩQ,&��ŋ�W����}>ث(y��1�gS������?���u����{���/B�o%�uP���z2����yگ�5{"�|�2�
�f��h�����z�J��^ˏR�w5US�Q
83�|ڟW�s���rtMn�B����Ebmh	�~���dh:��f��Ӡ�����v��M^Ⱦ�;���74oӯ����t��}>��?R�5�`!��RP��5o:���\� ���ӑb�� L�s�}"u��!��Y�-[�5��o���-A�v��+L��j�������z��l��MCO�
���aW�o�����g�]�)Р4��Li��}^U��?���F�J�nR���� �W�/�٪}^U��e�ɫ����>~V���욹o� '�c�^�Xv�C"l��n[�ح�H���7��z��bb}�J������D�4zf}"3�Ft�Α�#:DgH���"3�Ft�Α�#:DgH���"3�Ft�Γ�#:DgH���"3�Ft�Α�#:DgH���"3���z5j�Ibyʎr����*9ʎr����*9ʎr����*9ʎr����*9ʎr����*9ʎr����*9ʎr����*9ʎr����*9ʎr��\#"6�W�� )         1@ !0"2BaAPQ`��� ?� 5oq��u��֛��錗Z�]k�4��n��m�n��:~v��A�.;��D4<���0�;D^t�E�0���s���c��n�\0�@\*0���	RJ�¡ID�mo�\ )�Y�+5*06���
T�+"�����}pQD���*�k~��j5G$���N��߾�ھQF�w�omo���{W�*�E�Y"g~�g~�#*�n��FA�o� Q@������9����/��n��h5��#T[��h�-# i(0;ww#��\7g���n��m�n��l;���%���~�/���Mo��+��r��_������ '��O��Z?�?��� 0        @Q !"01234APR#Ba����� ?� ������#�6��Ci� �����}�>���EzϢ��O����֯��W��+�}�>�VG�}�x�e��x�v����/���cs�l��66�c�k���'F���x�p���l��6&������6�ѹ�xO�p���b�{�D)Q�}�n���-��a4y*�k	��FN	=N~A���W��!w��� u�U^��/pI�s�������U��G�6S��X:Q�OS���m`m⺤+�4eq��%x�$Tte=��'����6���m��^�Q{[ɫ�J�����ji�(��OS���m�T�u=Jn��1��X��=���Q:�%���:����=`L�R�)}B�.UA�7\�o;���l��9�3�6�y���0�Tz�QWW8ܺ� �sOu�]��ʙ��u���B��ƨu��7]4)�-7�k��t)��>󿀂J���骒��	�S�W��pL�����E(x�I j$�S�dAїqE��݉-��M|����_���2P���)`�q���wi��99c1Ih�&���x�e��x�e���^)�b�oG@���[��-����;���oG@���[��-����=��!UUUUUUUUUUUUUUUU\�������v�ڬGj���v�ڬGj���v�ڬGj���v�ڬGj����$f��c��xf]�;�N���˼'y<vk.0&��T>��[1k�X��@hB�҃�b���˼'y<p�q �i��W�|�;�����֩֨����b���˼#�'`�Fd�L'��1���T���s�G-���p�E�A�� �nh�4[�-���p�E�A�� �nh�4[�-�p2?Q���� A 
     !1"023APQq� 4@Ca����B`r�#�Rbs���S����  ?� ��X�Yc�e�Q�*E�U~��Qk��e��e�Q���,O��q�TZ��D��@,Ӽi�
Nl��Q7�_��3���@V�N�ZZT͢�ݩ��z�FU�I���,m�=Җ�~���(x��x���I�,�&�o¨mY� "MS
&��ŖN���Dܙz�/:N+��9��ܡ�YC�46��t XeZu353b�<��Tb�6��Z�Rm]�8U�j|�2%`�B��'�i�M�ئ�Pk�܁a��qy�t!�$\�"�\�Q�Pڳ�Ry��HX�8uKJ�7�3H �a�/ܤm�	��u�/9r�%4z���N|�� ��D�H&(��j�֋��	�Dܘ�P�pt�.:�S�y���ͻ�a4�@	��=mXV*�HXT��U2&JFr@:�[D)l(�L��jҤ�.:�*��f4+�b�`NAi���KT'4�v�.U6��A��u��L��r��;rn�\-R��������oLܞS7���A���R1�D�Nw��C�x�57zzc�'����z;�P�}��L���F5e9��׆���\P��.xL(�M`>{ԬpA��]nYc��hY�e� �I�fi�v���j��[%�iLQ7�"���+6.U�r��1�+�AR���XF�y��p�,����5ʸKbn��[࿤�)��%SP�}��b��JsS8Ea��2�V�5�7���,:T��5��rjF�H��;IA��U޳"�Af��&6ARt0J��!z|��72�0�570�*
e�k	�L0^��0U&� ޑ6��0�Af����=�X��=�Y�&�W�=��E�AI�T���b�ͬ~e�j�YZ��0�� oQp�T�zNY��'	����1n�i� M?��?n���a�<֊3�h?5H�b�x�S�F�v#��)ߙm��YP��KJZfF��C4Z�Jm7Sc�\�#-�K�Qf�'9��tmrs�>�r�bQ��'C~[P{t�rg�G�B,��.Q�ތg�jA��G�z����'�!�J.��	�%m2�N�t'���*t�6���Y���r���&U����lҧN�ذ�RLp�u��yEr��;mP� r�UU�%'ҩ4�*�'C~[S�.V��$�U=��UՕHő�$�� �V�-�B�G�>C:5�R����g;
�+]d��H�R���}rT�Z3�%(�������T�jR�S\ф�!n�$�Dv�HE�vI0�#�lT�Y��\�m*�cR;$�eEΪ�
�b�;$H�$	����O+L�F=��V���;&�K�!Hځ68"'YP7� ����O0�:&�N�ۛH5�P_�S&��Ԑ|�WA�)������ϽF씕����iH���M5�4i�+Q!�iMB`5��9
��G�l�n�t��	���ɛ�m��N� ��&���J<Ae��/ܣ�R.pp�M	^;��S>�x�j:!�D;J%ē�e\�46�Nu(1�@U2jPbV���܇���8��jM1�R/��I�:G9�ɖְ[%���Ԟ&�Z���JYe��Rh��,����Y7�EEQm��EM�Je��0IL��&�)�֤�%76�$�9a*.
�,��%5NXH�Qp�E��!b.���� T��T�U*T[b2��%L���$��4F�]�4T�EQh�Rp��T%R�TH�N��EJtU*Y*�,�{��B_@���4� �������O�i� M?��4� �������N�j����J�� �K��f�ͅ�6l,�Y��af����\Ʋś6l,�Y��af�ͅ�>RկT*��>+$����O��>+$����O��gY��ֲO��>+$����O��>+$����ɉMqկ_����qկ_����qկ_����qկ_�T����u*���.+��z�z��ܰE�g~�%^�Tg�aq\uk�㏶e`	,'bpL��J�t.+��z�q��`5a;��,15l��!q\uk�㉭��*�u\,6�ebaq\uk������*��S����DȄ9�P޺�z7c0�\ՎV9eI`��kѻ7�JP�Ī�T��U�+B�AU���(��xXĳ^�؃+Q�8�]ʦ_�Z/�0)�<
� ����3^�ة��_�٪����/�e�e�~�<��f��q�T`��.*qe-��_�`+&[��}�VJ�\!�Ra�!��n��q_۱R���&6Jd�U��`��Z��*���m3Rp�T��*��S��^����X�x"E�E�NXD��eް�J��
�y
�!ܪ%��L^�ڞ�a
���f����*�b׌8VmUTݪ�3���YK)U^��S��U�;T���?ڐ��f��Չ��Xw�����H)��R-X-%hB�a*caUT�DT�7 �E���kѻ�]�B�����SӡmqT��v*�2l�r��W�k�(�bH���z7s�b1N���Щ�(�������0�)E�mT�f�:B"B����kѻ��ޘ;���Bv
�r"�j�꘰X�`*�2W$MF�!�"��Nori�y�׭=���ޞo8�%5��L�j���[���x�C�;��O<�Mܙ�<^;�Ora�Om��Ҩ�ŀ���;ʗ8�zy�釹OaR�/;�7���V��T�(��VlXX%eOr�݋�x��.ۯd�vs���Y��7hA�
!h�gM錗.E�u�M�r�Rܬ��Ry�y�A��?�1kQ�+���@��Xt�i
0�9Wf��ŬmX/
Ք1�_��s���,T� �ئ2��UNب�L)�<
��|��/��W>�O����7���4�*M�깴�(Ê�x7��L�>��Rщ�L5�ޓ���:}�V��1�QAH�'��*��RwS�
g+\�-mG'-��Ի��~��5k�㎜:�����
q<�����ׯ�'6�1{�W���qկ_�Q���!ϓB��=F�V�~=JD)��R<ɾ���ԡq\uk���+ʷ-��B��ׯ�U���ׯ�U���ׯ�U���ש�*�q�+8��o��7�gⳍ�Y����|UO=f� ���Y����|Vq�+8��o��7�g���ڸ��0ZVmf�mf�mf�mf�mw��8
@��ͬ�ͬ�ͬ�ͬ�}���v��PYAe�PYAe�PYAe�PYAe�PYAe�PYAe�PYAe�PYAeQ�� �����D�v3z�v��	��F�V��\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�oU˶�\�n,xg�)T���dk]��X.��/̬��*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*ҭ*Ҫ*F��.eqh3yA��uovөYuêsB+{���SO����̿SG��IAv�u9������O�T��GS�_���u	Ŋ��2_���T��k�)���Gxcv�"0ͮ��t��@� �z�Y��R��B�[jtD#mP�����G��;�̑9(WG�#פ9���*�� ���ɃJm�w\�s���P��@<�&N�(\q�%�;�?�}���m�Ǿ)��i��j�����]�� �]��@�'�!=���M���V=C���K��P�a{� 2����� ��A����ߘT�tܗ{�'�U����\p�+�0rcB��mP~֨M,g&Y���35<}���m�����K�?�}�RN�m�Uݿ�����WA�[�肠=��Ю+�_��RWe����+��	�;���� ��C�w��h���|J�1�ߕB��Dlä(9@��@�$ۂ5������t&�&�		�f�hA�2+\�<'�m��?aP?���|�(���Z�%��'䕊<S?���=�b������7<nF6���9z6���OJ�9u2r����J��8������199��;�:�)���*���#��/��D�55��(`����kfnw�;���a�\&5,;��q�)�+�ji�Ŗ�L����8�qT�<=�A�t��6Cee:�+�ctC/�Z�u'r�2DL*l���̗O����~e��?���_��t����}���]>���.�u���O���˧�~e��?���_��t����}���]>���.�u���O���˧�~e��?���_��t����}���]>���.�u���O���˧�~e��?���_��t����}���]>���.�u���O����캝��� ���y��j��J��J��J��J��J��J��J��J��J��J��J��J��J��J��J��J�� ��� .     !1AQa�q�� 0@P��`��Ѡ�����  ?!� �F�K�	B[*M<�D-j!%�qjl%؄�k/i)n9=>G�nl�n��_ӱ�q�f��F2�ݒ�J<�6�y]T�	�y �Hk%s[qHA��T��L=
�{db-&w�IE�T?b��N����#��&�ڼY�����m$۲�&bu�J���XgUPB �9Ak�Q��
_��؊��O�O>ě�|N��$a%A��c�5q1z�7ِ�2S#.�yEq1�1�e�M�$������U�SW�"
UF!��E�g���2�dl�R\L��R�4��k�sT�Bl���Ċ�Q}fsq��'���$Kxp��Z�tH��	�x��4�Q��QZY����tO��#��h�I�#z�LE+���ȰiT)� þ�tNWF�Kxp�W�g��|'�Cո��C#Y\�fH����\����ؕ� ��+Yd6l�Y�I@�B\R� {rʢkJy�C�&%)��u�ؽ�JO��t,~(K��%G!�� '�,Y�%DE�Ju�TQc��ӥ�>��1�	���1t|����dT�N�:ae�!�,��Y�L~D��З���Jh�|eD��N�"VP�n�N
NS��;|���Y# 7h�W��XM���[�j�:1�a"UD��h�Yf>H���Q:�@���������g])�Qq�x�>��S�UM*��*4ȧw�JکS�:�
��&��ג��N��C����%#nDAδM��Q�J�R@é�OD���mJ�qC�'8!���f9����&;>�)N�=B҉X�h*�֌�2�(1� �\� Z�΅��B,5(���I�c�@�ō��Hf�?)�d7v|����"S��N�^�941bd"�i#N�IMp���F�,�7MY.*
����9g��e0�r>�.�α�������w� ���"�tᯋb�3D��f�ipo7Q$�Jȁ	�FS�:pHI&$^�j�$߃#Ib�BjV���<�!E5�̰�� i)�^����{�0g1�j��%`K�P�JI�(Q	���0���3�����3�!�����1�ER��2,��̲8�!�C�T�T�	���g��5� ��X�麒�@�+X��T�R�j_D�(��t1�Md+J� �y�X)��/@0�&�
[)w% �$�R��8���iTcb�(�s"C"��I"�&�$�Qk�@t�^P!j#\�j���ǎ�ȓ���Qi`�E���CR�O�U�(�	U�A+�A&MXP&��8�Rh�d�%$�%p�̐Ά���*�`��[��Rc1rT8U��%b����>AtJ�QS�$7��4\|�A��n{k:d�L�U��TP���*B�@��U�UYz�Д�dY�����9�J��#KD��xIT]1���w�PU"`��A&�r%bR@�u��"��7�3"����q)l��pf�Kc֭����H	�W�o�OKT
���<�ܖbi�dY�I�t�_e�M�!��k��O)7�38��]L��.��HB��%Z.fd"Ώ�Ah������D�B�Z��,���Ri1\Y%�p��	�&�)�J���h�$Օ��$-3"m2%�4̓+b��E����N|B�R�
��ڄ%��ܡ����9�k�Bj&wduv�Ϝ�(|�H/A;U�u;�.m�;�
#��ʑ�q�e^�Ѕ?��z���\��Ƌ5>Sʄ ���ڡ�8�.�$��%&(�-6�ć�Q#��@ɺ��$�%�d��}K�hFC3RHST% K�gT���L�������*tN�&(�Ȅ��)K�T�����F��&PB�uZ��A�����0E�mIڵ�)�.�Y��z�M��tn�2�Y�)��(���e��XRi� 0�$�I$�QW*�#��i��;��*R�Lf��o��o��o��o��8�I��5��^6�%������K5��U����n�v�݆�7a�jś�ޡҵxpn�v�݆�7a��3VU�rX��ތ���y���>ǶE�om�ϱ�g��z3�zD���u	�c�J�=,Y��ތ���Kp��
j���[��_�Q��-娾T�z(�����<��Ud���I:��X��r�GT�˨��O��y���>ǙO��5H�e�zy�*
R2�\&���̋<��ПsɱӒ0~aw�/J���4Y �bi��1g��R�� Sf�Q�f��yZ2dYD��Ďl�d�~��J}k�Z��A��<CM�,��|Ⱥ�MJs����$~)tGF�����M�ǆ�ܾB��X��y��l�����?NAP��" �Nl��4��5�w�y�i�;��u��$)�S���l�)�C	nz39��ĠN��fR��7jJt'u>OY�*3��X�h���e(�J������!d�q���1��Ш�?#���i�_8��(őx#�5)��uHY(�y�����&��M��*��ݲ�bZ
���?F3a��(9"G����Uځ�A#�093�MI����,~y�9k��K�BM�x���Ѷ(�V��R���R�!��
�s���^���q/���8~��>�Z|��2C%2Q�.-��.��4���(T�]�U�[%ǘ���a��-�C)�D�� p�������jy��1�s����a���^.��D_#sIVՋ{�ٙ"s���!!-8���G*̃���
/,��!��0ex�g��:$�$�t��dJ�(��)����]�ꅜ��ёpkQS�F�b<��	M�%
R�|�gt:����R�T(��q:�V������D1�x��������TI��j�j1�|]g�p;�1!zg*�����
MB%5	*?�')2l�f�����5�E��{�&��;	�� c˳[&>!�Z��q�&TE�S���!�J����>�H*eViE�{å�ʾ8�!3�	�"c���H��F@�1@M!�>���D���
�y���B�_ߏP�"ؚ��EJ�n;]��%ZMI2	�J�>z1������l�~���]A+E`*(V�$Зf�/~�U��2�cO���dU��-
�:=F&� %>�>YzT_!*|�$�wGȚjS��mb�[O��k��%�+s�
Q�45�a���D�^3vM���Ǵ��ҏحY����yx㡊�  ��~JY���!Af-�,�]���")��_ВYx��;�1���Ԩv�B`kČ�A(� T�8�3I��V5b��F4�c:a�5��Kb䩮� �:%��~�U��y_Oynp�d�"��� ��D�5}ei�J���%��/��ބ��kD�������`D�=�4"�/:,�{oF}�>���~]V5����<��џcЬ|�/��]�D��P���<��џc�EC��C\Rm�"yv$</Gy���>ǤG��;RU����Şom�ϱ�g��z3�{dY��ތ��y���!�'V͠mh@��6����=I�>՛@��6���mh�p9,�{m�J�vY�ge��vY�ge��*��iS��i����vY�ge��vY�ge��*���� $�n�n�n�n�n�n�n�n�n�n�n�n�n�n�n�n�+��%fJ̕�+2Vd��Y��%fJ̕�+2Vd��Y��%fJ̕�+2Vd��Y��%fJ̕�+2Vd��Y��%g���O6�
�|����ן� ������jkv�5�Z�ݭMn֦�kS[�������jkv�5�Z�ݭMn֦�kS[�������jkv�5�Z�ݭMn֦�kS[�������jkv�5�Z�ݭMn֦�kS[���3'�L�3�Y��7F�b�>3�������nF�nF�nF�nF�nF�nF�nF�nF�nF�nF�nF�nF�nF�nF�nF�nF�;������?)Y�e]�Z|V5,�eM���>]�3��da���ivz ��پ��wز;�C���ݒ.�����M?aeJ�Ӕʲ��#� b�b������e	�lA���I����$4�4H���J]	bQU��J�C��4�Z1�T=I�sCUX��%Bѧv���Y�!ѿ>�9��Dҩ4`v��@�ᨾ=�"hfJ:"0�A�ȓy���4'Z����#=�1S6�&�TS�,I �gv�b���#���%Wb�����1##��-�m�#�Qk�N�Q��
g����q3��d���CX������>�o,50�o�xȘ��S15V�&�mf��L��AW���0��I�v�^b�����R�e&����A[�➘$��BZ�,ƝZ��_##2KJ�l���*4<���6���S�j*'�v,����߳�>Z5�|��gKU���އF���`�� f���kq]+�,�Id1�ٟ+�A��<Q;�ԽZ���ױק����!�/��,7R C�D��)<�$��3��s!���c��68��c��68��c��68��c��68��c��68��c��68��c��68��c��68i�\��-���φ�1潋3333333333333333�S�BBQ� ���      ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�=<���<�qts�<��=��,��<��<��<��<�Vxh�gwa(��Y��Ik�͉Qp��<��<��<��p��@��M'/�0d�u�Wց}IZ<��<��<��,7���\s�|0�-����|��<3�-��<�<��<��<��<��<��<��<��<��<��<��<�<��K���M��M����i�[��/�k���.��� ��<p��)���h*�B�63�>K϶��3k���(�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�� ��<��<��<��<��<��<��<��<��<��<��(�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�� ��<��<��<��<��<��<��<��<��<��<��83�<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�ͼ��8��<��<��0��<��<��<��<��<��<��0�M��<��<��<��}?<��<��<��<��<��<��<��<��<��<��<��|��<��<��<��<��<�<��<��<�<��<��)��<��<��<��<��<��<��<�O��(��M<��<��<��<��<��<��<��(��0��A0�<"�O<�<��<��<��<��<��<{�<, �0�0�8<�ϼ��<��<��<��<��<��<���H�0���<��<��<��<��<��<��<��0����0�S�<��<��<��<��<��<��<��(1u����҃O<��<��<��<��<��<��<��<�0��-� <z5<��<��<��<��<��<��<��<�Ð�ڂ�2(0���<��<��<��<��<��<��<��Cj2�U���S�<��<��<��<��<��<��<�� ?	�X��SCO<��<��<��<��<��<��<��<�0�Cq+%k4|��<��<��<��<��<��<��<�R�Jc��1���<��<��<��<��<��<��<�Ǩ0�;fA 0Os�<��<��<��<��<��<��4��<z��0�0ɻ�<�O<��<��<��<��<��<w�<���$0�1Ms�<��|��<��<��<��<��<�<��<r��3o��<��)��<��<��<��<��<��<��<��@�O��<��<��<��<��<��<��<��(��<��<����<��<�<��<��<��<��<��<�� � � <��<��<��� � �|��<��<��<��<��<��8����<��<���8���<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�̾����������<����<��<��<��<��*�0�0�0�0�l<��<��<��<��<��<��  � � � � ���<��<��<�;0��<��<� � �@� � �[�<��<��<��Hy�<��<�� ��U) �	o<��<��<��<��<��<��  � � 0� �$|��8C�<��<��<��<�, � � � � ���<��0�0�0�0������}��}��}��^��<��<��<��<��<��<��<��<��<��<��<��<�� %         1 !@0APQqa`����� ?� r)w]�_���E֌��JR�J](��.��W�it�&�I�!M ��&��6Bd�k7M'����� .Oa0©�0�;�碟?�Ԃ��}�����$}�E�޳�l����e�����L�ڳ�h޶=8��ϒ�G�/�����z7Dك��bDz���Z���1w���r9hp�h�I�qw��*���ѵ�C�u��˪��ܙpiH�8���5��˪Vr��#��Ї��\�\�����"Q�	�5�a���)��q���A$�)__��e�i�i�U���WfS�!�dG�4xh��[+����1���tM��q	q�~ۚO�:��Yݜ|�����9{Y�����3W"�#����X��7,���/���)����������FD,g�~��~�^�� ��B+++++++++++++++++/���z���Xy�M����?�v���'n""""""""""""""""/��� +        !1 Aa0@PQ��q��`����� ?� r�35%�"xO�@�H��4.�a,�j5Q���������qܰ�@���FGlV�W��jGCCLJ��V��jF�����W4�e�k�����	c<aFH��i�<	�O��\����|$A��$�e�to���%�S��ߡt�09\/���F�DBZDj9v\��בر�,�I#�'��]�ޖ�K��w�G|�&��V�&0�F�wEτ��*�� n`�¨�Q��].n*�`j��ؚ�b*�VO�ВM��Q`���$�\1���KY&��y�Q�a,-��]	)�
P��(6����l~�BU����&
�åh�5���s�"��f����	:	�R��"��c�=�Or��Z�Am�Q��pˊF������r���!��4���!V��mi���x�HEA�{�֓o�>�ͥq�	��N,^�H�~wCu��(P&�����<� ����z:{�T][��n��6��d)L�m�|����<2�G�2�Q7~]�I������?8p�IGn#`$�O�?8���&I%�� !�D�$H�"D�$H�"DNmͼ̈́��^Mדu��y7^Mדu��y7^Mדu��y7^Mדu��y7^DOc,>f�q�N�77H|� ��nP�C��~F'e)��4Ӈ��54���
��3B���P�=�Χ2�HJݿ�m�/�k���GC�)��%���C!��d2�C!��d1�v�j0J��d����'�OL��=2zd����'�OL��������� 0       !1AQaq��0P��� ��@`��p������  ?� �M�w�ۍ���x,<O��ۍ��z}�����������}�� z��C���k�:����� ! *�>->=>-4<��R$H��6?Q�{M�>�q��3V�|3��
� e�.��:�l�`�� �8�Z��k � �E�vf�՟;�?��&	�<"dà�z���}o���E������"]��JBA���[j£@��������z@�����q�(�7�����W�;�� ]!I��!5���Y���F�@f�	�V� ����;t��(���m0���&���Ր���S�j8�r s���N����sʛi�qŰ%��rt�Vp���� eZ�g�%�f�Ѵ%�j�3ڞ�Z6�������oIK����w��V&�n��"������v��"Q���3��A�*�,�t���zL[E64��$�ar߻E�8;K�cJ�^���`qWT��
M��
�|1�b}H��-p���Z� ��(���qW�	!�X�&�� �w|6�T.��Wtrf@2���k���1dR b���l��Nٴ�Z�V���і�e1�Z k	cq�c��ÅT?$���$f
�y�JV��.%�(�Mr1͠Kq�u��� ��\h��t5���@� ��(*����m�ӯE��jϗEAG,+��{����g~ݎ)a�!<	=ZE���R(u�o\f;^�鶡�%f	V������Dt���I%f��@\RY�E� ��T���D�:^��]:�j����/8�����ο�}9g� �o�\`���U����YFcU�z"H�q���e������� "����ݟ�L���:�坻ft_�e+w`����RM{&c�5[fs���(��O�23�D��CE�:���a[ŰM��� ���h�L�U_N�;>� @պ��/jb\�g���v0�X��֜~���F�pHʃ�v���~gI�3�m:	տ0�ݗ ��[���J4�}f���g}���� �(e;Nϧ���Q�����p��02��ȼ; [h6dȮ�+��u�
}S�N��g�x��f0������8d�ȃC	����Y�6gE��J�{�F��-c��Vf�ggŁj.	��(E�p��a1xλ;>Y���a��0E ��!�] ��-
�	�@�R� �t���DA9
��7p�����3�nʊ3�"��w-�ptV˦k|�+1;;��״����� �v��A:��Q��,�xÕ�1`��*��M�h��Z�i`�K������ ��};NϢ4���Jl�#�\��qe��\e1����yAQF�!w�>�������)�(t���vO�;���ԛnLʝu����"v���Վ8>� �)q�1�	�2X��Q �e����BD7]�q�   Ѐ V2H������x��.-b���\Wp��o�I�N�� gd� ���� 0 ��,���Ҷ2�#�3Ѷ5�}� �xC��� S&�� �X�H�j�x����؏��|Wk�b.��՚�1�̰f�Lɦ�n�V&_J��0��,�=g�E�.���1�#s�\���6P��m�<�%��]a�k�<5�	lޘq�lt?� J�ߴ>�2��V[�8[�i`&����ڜd.1	Ѭ�R��4�J�����r��k�^���6֍.gA���HL���%�v`�"�m�.d���]\��)� �� ��r� ����d���kĔKcy@y���¶�B�Ɍ �m^
N9�p8���¢�
ހ#�k��I���X!�I�w��$H*�q�V��0�]o�+���d�	��4KT��Wud�b�y�7f�*�Ǜ���;�mI]5kXYM;�j���[�q�@�u��BL�P�ٚ���_C	�.��N�\@p9�.���ݕ��T��91��`���%4eu�2G�2��B.z^͙9(!���7Z�t�C?�� �7��pmU��赘���,Q�nr�
�(�������^�0\h!�A�'hF��Y�݂���3�G��#P��ƚ`���+P�˾l�Z������>��Y�yL�!���&�՘y����bB�m������涅�t�HT�D0j�Z���N0��li��ª�nJfFI�k/"3�����C�t���mEC#Q�=M*h.p�(��c���>�"h�0j��`�cP��-0I�Q׶��v�eU7B$�p�K��6�]�Ǩ��84Xp���c4a׼"�#bD:%�Yԇ�r4��j�vݓ�,�@�� ֊���I�1��t�Rfp'd�#	�#ƶ����5Ɖ����$ekl��,Mp[��)����,�p0��sEUi:�器X+�rӥ5���e�@��\��-��nG&_}rb�"3��`��i��u�H�Y���;��.X�L#Kb��g
��C�Q��1�(�T���xA-j��+�Y9��S���&�mݡ%q��d��� ��>�~h��c�D���2��s�B�/1�a�2�W*ɶ^�;
�Z��w�e�
��L���  A�L��H`�Xa���{UaSIm�b�2��`�Pܞ�H�RY�[hB��DF�l��1
��k�VS8��R��mj�W�*�����x��
�������z��JJ����Yd��1M.QĨ�V
��)z�uE�Y��7-�T;��KZ�4/ � �L���h��ͨ��0�xr�H�'�j��G��)����^l$�i̋ 'R��T�˖�c&�a��	Qv�z1T(6m�qyV��k]kA�aP��6$�H�-K0�$؄zBF�f	 ����T?`1�H A��u��J���X� A��]a�k�?�u�������ֺ���XZ��]a�k�?�u�������ְ۪ZbPg�a,����RY��Y��'��� 蟯�i�\�Q�T���{���,�9h�+�ҧ��{��<��rٺO.1��"1*�>	EQESL^�ǳ��A��QEQE&A�Z����.<�ܼ,����'x�ˏ'�/+�I�7��������w����{r��h��T�7Ze�HLӎ)�=?�����o�Ǔۗ�Z3V
�yb���\����m�GNi)��]1�[�� �����o�Ǔۗ�p �j>�c�+�������ُ���(��P&��9x��;��\y=�xv�Kp.�w�Nv�����Q�SUr`���'x�˿+�/��Z�,�([ѴA�F�*��� �������!?�X'_�����o嵢5���#�N� z_����,��;���Pu��'-���miG?�JAPeo��m/���[�g_=�?��h/B>��E�2K�HǨ����s��a�  S���>{�/��ܷ�+����էH0!�a"�~z.�Q�H�}	������Y����9�g��ޛ�|X~��6TG������C���` p>��>Jv̳(��8Ch�S	w{�at� ��!������>{�/�$�,�e��yg�m�h�r�������Jl��b(ѕ �� Ns����Ԟ�a
bYu��|=鿗�
�jTE��� �O��ʨR:��{C(xW��K� Ȕ��v��Զ�>�ݹc�󃳑��͎��v|=鿗�$@�R؋F&������v*��ؠw5QCt{Ǫ�.��['`��Gf�U��dh,�!�}]��Z�o��r���H) c�����|=鿗�%�v���OC����|��3 :Dh��r���x���x	�AtI�g�2)8+�K�V/'�"0;�AV:����"k��%5W���|���_��x ��d�����`��q��/����j���g`g����q
y�)����`�&#�h
M0Ys���L� �X�$70����Cw���>{�/���� S"f����6!X �� 2 ����qb<W�/�
��P�1�6�`qK ���c�	E�RY���ٗ��FN�<4��1~�σ�7���F�(�6顫@U��&������7���o���\��4�@��S� �"�^$����qh)�Q�xр�B�k��|=鿗�kn�����-Ak�8��h[��v!� -���OG���B�0���v֒T�l��
��iw\a���'c���K�)]/���>zq�/�D���]����*���c����V��̇Wh�*(�V*�>�]��q�
[���e�9w�`���et���e��9�֠���w|=cyN�v��ë� �"	�ߴX>�����u�F�C[� *��� �7����Ű �@	��0S$��9�VS80�k���5�}�����s1<��H�n�zH�/����&	4���9p�#�`��,�ۇѨ%$�+���K����;��[U�'�<ݠ�H��� ���6�ڈ�����qc�f�\��HbO��z���PjǤ¶���P�n��'�0�
�ԁ*
#){�e�����$[L.�f���`
�}�PǦy��$v����&����q�`�ځΠ�]�.aɍl9-��Og���"X�|»:�0f�f�Jq��NR���ܯĪ�J� � i���*���π]�~剬���6:�ngR���O�^�!CnQo��eD[n�`���܈[d� ��p��q�$�S��փq�V$��o���~~b��a�KOڂRY.1�>���h6�5 ���*�{6��Kz�`���b3=�3?�.�t�E�<��H	��O� �#�����Uh�h��d�E�Y�n@H��98X\F�~��������K��P�\Z��pNGޡ���� 
2�����0�U��� ���>��4�p���V�:}���E��`38 �H��/��$_cx�b���	�Q�i�-�o�@�!�Fލ�@J���k���F����'NO�&�F1O���y�%�rnx~����p��2e��&ky�w��4��k>�e�v������jd�I�$�y1HN���an�	�Q]y�fy�����q�v���S�b����p|$˵>PPZ�����z�w����{r�	L ��/�49?yW���� �t?���q����3C�H¬�_��xdO� UИ��5 ���� ��'x�ˏ'�/�������a�4U81�F��*�?�����o�Ǔۗ���z�_�� ��'x�ˏ'�/+�I�7�������?�w����Q� �y�߹�߹�߹�߹�߹�߹�߹�߸i� �0�G�c�w��w��w��w��w��w��w��w��a�-]2�w����,�� ����W�q^��{'�W�q^��{'쎅��� .� ��6tA�q^��{'�W�q^��{'�W��d0�n�� �A��Nȟ��������������������������������d;��P�'8	�Np���'8	�Np���'8	�Np���'8	�Np���'
r�(��t��=����Yv:�X�H�"D�$H�"D�$H�"D�$H�"D�$���w���w�����2�r�Z��>��cűY�KS�>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i>i,�l�4�i��^�%�x~�p#���x$�8;�I�@dcC��M#��C��J��X��.���ɘ+�WɀSG@������S�� Z�oɟ3�vݼ��n�`�[y?BG��� r�VV�AٍzBiFaD��&d���Ȅ�\�2��7}0w-���Q�mWw4�	�4���
3�M�� �G���x�P6%��`]�L).�DF#�$���P�t�t,.��"�${����)�����L�ռEΧ�`4��f�巎EZ�z.��Du����+bzLQ���	�gH �nם�b7b�焪r��Z���T�~�E 
y���|.۷��+�p�����qJ��G2� 6!{�U��S1g d�;+�SlC2���4&C��훾�;��=�s1��14�;K,3'����x(����.���@�*�j.p��M�';��XrcF~�)�����Q�n��������(
;�I��DҨ6�3�I@����i��<W)>u�%�V�.f �[�+)� #O�n�`�[x����V�ta�
I��UQ�j�Y��9K�</�\s�숴V�)�P���#,��fWk�(ck.,&Ƣ�� %(9� ��]v�����Q�n��.?�EpRSpK:���w�r���|$y@_R��ɬ=�Q!��[y8m҈xW��01��oH^�]Qg��}�0NB��� P
?�B����"*U��3�L�'��3;�j� �����rY�,ܖnK7%����f�rY�,ܖnK7%����f�rY�,ܖnK7%����f�rY�,ܖnK7%����f�rY���^l1͂'�M����e�*Hf>IXs5�W�=���a��[�LN�����`��0`��0`Ճ0`��3�\��
�ǙV��C�M��>B|��	��'�O��!>B|��	��'�O��!>B|��	��'�O��!>B|��	��'�O��!>B�b����'��
```

### `src/flows/rewards/assets/kyc-demo/kyc-5.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��              ��           ��    �P                                                                                                                                  F��� ��                               �+O������C��e���K7�/P                             �Y�kd�_\��t���-�                                                                                    # P                               SA��n{M�)��n=��@                              `�w��qV�/V�w�����                              �W�x|���'��:?����%*                           �?4ܹ�|��1��6�a��x|���;/ڋ���z������>�           �2���             �.��`��<�v[�}�6�sW�������o�]�d������           j6�� ܀            ����;-_��y����7�Fw������nCt(             ����7             _���� 1ĥ|�ڶ���F^n��ޞ�)��t�1�}]�           Q���             s�>��y�%���k�ۿk�MKw�M���&�����n5�N+����@��            �m�A�             �}�9��'���7K�軼�b�v��9��oiO�ի�            5}An@            )��X�o�r���t62�ަ��u8�>y����������}�            �o�"�             	��jz���� f��n%_J�Z P            F�PD�                              5}An@                               F�PD�                               Q���         �ѵk�    �be��b�
  D�`_\�p��,��0L�       Q���         !���7]�=�e���U{���G����H�Ǜ�`�%Þ�gw/���5纝'�����]�X�K��D2r<ñ6��_O;���3�����k��o$nt;�V��ƻ.6Oj�       5}y��M�         <S���S׼�;{�v\�m��ոj����\�[������:�./�{'���>Y�O^���{����<��wk�'��?���<[�|����/�~Q�^r^����+��|N���h        ��             @ 
     (   @         #m��f��m#�q�N�����ѝ�Nt.sTwOzg�	k�;�;�;W/�qهJ���ٝ5�-��!�y�ԧ{��;�^tVv�n��s�s������bKw�ԧs��j��I�;�\�ط�����y���3���@       �X8LI�f�Q�f�>K�&r6�KQ���
��v���.��=�p����h�L��#��bW-��ێ:}m��'�^9YuH�;���^��Q��9��̳��M��M��g%�9�K3�=J)��\^
�iT�.��=]�_Ns�,���X��\'y�� �          �T              #%                                                                                      �N3�9{>��F���%+ ,Z�Ӧ��+]�I���L�^^������
(5�m]�fˁ�;4e(                    ���#��No�|hkI�����q]�������7�D3X�x��5 �vz��h                    2�� ]�,�cֽCb�Y�{J'w��X"P��-w�l�:�ՀP9�e8m�A�T�(                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      �J6ڒEd�DI$D�DI$D�e.B���                       ٜ5����=3�F\�PUAS[f��k�h�ٶs�ղj�M���3��                       ,������6?O-���cX�j▮Oh��,I��:}W���4�j)���s�����/\��iF�(                      K7�e�i�O�jk6`� +Kў(J                        ��TLA1�LA1�&@                                                                                                                                                                                                                       DI$D�DI$D�DI$D�DI$D���}`_X���}`_X���}`_X���}`_[�$D�DI$D�DI$D�DI$D�           X�*          �F@               �@    +J�    R��    %     DIJ�         pV{�>=    b��   ��'�dz�y��I �   \�d    ���v���[�T         ןz��     �ZT    a��qݮ�u���v�	@  .J2    ��2:.�K�          F@     �ZT   J�]��6d�[.l�_P  ���    Ɔ`                �@    Bc��    \�d          LA1�LA1�LA1�LA1�[�,/������,/������,/������,/�ȡnU��LA1�LA1�LA1�           e          )Z�d                [�3�    �d    (U���o    )Z�d    �֝j�         N��:��     FQ�   ��C�{_0ܞ�s[�    R�)(�   ���9�p[#���m�        )���]_����qJ�   F@   7�e�U3}<   JФ�    9�����8�^�}^�                ��          +B���                     #(�         JФ�           "��B)�"��B)�"��B)�"��B4��$��"��B)�"��B)�"��B)�#IЄ�"��B)�"��B)�"��B)�"��@           ��          +B���              �e����|�    #(�    ��IY�    �hRQ�    �W`�e��         4�.�     FQ�   ��g�t~yr���M��   �
J2    s�!����y?D�N          ���Sр    e    5�!��<�)w��t   JФ�    *5��þ�p               2��         �
J2                      ��          +B���          �B)�"��B)�"��B)�"��B)�-�")�"��B)�"��B)�"��B)�t!$��"��B)�"��B)�"��B)�"�           #(�         JФ�                      �2    ��+�z{O�    R�)(�   J�a�7����M	�               ��    �{�1z��}Ͻ   JФ�    Bݬ✇i�U������              F@   <��^���    ��IF@   %��G�_-�L�               FQ�         ��IF@          DI$D�DI$D�DI$D�DI��DI$D�DI$D�DI$D�DJ�	[�$D�DI$D�DI$D�DI$D��� 6       "01@P3` 5!246#%�$p�����  � �C2"#%I����W�&�P���ޘ�+bR8ߕ;��܏���Hl�%�D����,�F��IJkC����'[e�e�N�R�F�6"��Dt"Dx�~C1�`�0��A� �s�d�R~0�o�;����������g�*�_�]NM����Y�`�����G['di1;�I"
u�Ld��qJ�F��y�����KP9��!�	�M�KB�y�6��h$'���І��Դ�����R�
�=3�Ҭ")��]�~�h��w����U����#�H
2I%���v�1��)*B�#M׶�����KD$)���H�C.��D�(����ݚR�o���K�$&Y��vu�ݚ_���?-c�X��4?�V���s����Ӊ�VG�Fi8Ғ�xh@�A����� de�Ͻ��vcI(�C6��'BC�����ڐ#�vE�ݙ�r]0dFx��#�HJq4IZH� �W١J����1���0_/8��d	IWg_���o�BԴ+�P'OV�C�8�Ä*/����ٗ�v������0ۋiL�B��cB0���� ��Q������I�v
	�i�6ܐ�jS�	=K����І��~��W�|e~��W�|e~��W�|e~��W�u�M����"tG�u��KRX��DJ�K��j��e�fDMˌ�ݐ��[y#8�N�{��Nw���B��Ě��g�eYB��^i���3�nt7�R����rVۭ���f:=T%��}�"\XO9Qmi=1+�`�ɮ��t&�k#%���R���э.6�ڙ�"\gE��l��D�3*�/�Sl��6�ۢ�����R��_��]���yDT�nؖ��rśU�&��D�Rj�P��NvD��m�j���m7� A�h��?O�6�h�$�8�7]\�I��f�~{��ڏ��~/j���1�B��Q���_�jڼ����)�vT��~cj��k����>�/��w�z��\`LX����SΗ�RB��?��ͨ��g$7����o����<$*6���5W��n�JJY��P_��'*6�Īd�����m��
Z#l���$����mW�L��E)���(�+Π�lǒ�Wo[=�OO�b�����)RΩ���re�C.�WuU+�UK�zu�1�Vw��SK'��F~T
(�Ł���I]65����ԕ*�YR�!wZ���+�jv����e���k�Ƴ�)�F�F�jb��dk=��&Z*r=]�yO�OY:=���n�#��Ըڕ���c�8���2Rx/Ka�<}S��,��fIK2��+J����c뵁R�LGgFf9(��e3!]T��<D�p�̘�8�6�L�SInm�d�I\�s�z�ΰ�)�Μ4O�u�\�X�1�e�坚gZ�jnU�uOb�հgN�$�lG\�v�f�"z�h˙`�dř92ܰ�"L~�[��n[���ek10�ɒ������a�#U+�һ:B!۝�ԧ�����r�Je�)�&���&��,%�
�o��NM�c��ų�����*���$�ݰ����Hsi�K7_D�I����3el���[��2��Ok�݂s��yqܥ�OUz�.;�.\����B��(�-�f�v�|�j;W\�U}:D�\S8I���h�C:W�����tv�1��H���=h*�o!�ճ����$m�v�	N�ѕ�wfVHj�,��\���^�$����P^m����+y���+�$�ʉ�N6�����W(47Y��i�3���ni�15K����~2a:�X�Ĩ�K�j���盃=�Iڨh7S:3U�o%�U���RHeUw�b��q�m�	���������mN2�����C�f$f��>M0�	vW�6�=3s���֐�m�!DuiJR���&J��
JV�A�����
++u��K1��OE� 6�l��q�Ri�6�m4�:�8ϬyM���jqm6�q��BbFK8�-���n�[	��	葟46���(�-�ڛi����)JP��X�#0ڒ�m�Ӡ��V\&i���q�yhC�""%�. �iH��_п���[e�����#�=S�J����u��ײ�˟{�Ylz�Bmϻ]���L��D��n��Z��z�O�۰�s/--jZ�!�5��$�<P�!Q���%H7���edyz�w���N�O�`��|YV/}�+'�k�����c섭cw����4�$F�V��<l����$#	5���y9��DF�ё]���22	J�t;:�]�l�m��2a(R�4%?d��rT�!A�x�m-7�J�yr��KW}v���q���<�BR���JT<�G/�M��L����Z���51��LjcS��Ʀ51��LjcS��Ʀ51����}9���/����ɖ��*J�R�Ԇ�CR�x"VrB��9�y.���MQL���i�
m�ɐ��)����x�)��3a�T�������b��1��j��Z��MIb����� �*J/�y��{8���FS%x�?�+���-���H����m�DbjLg"�s|���d��}�i���KL�M/�L2�gL�����QI�G�~|��nF�����F]9�q�F#��b1�F#��b1�F?��bC�Ć$1!�HbC�Ć$1!�HbC�Ć$1!�HbC�Ć$1.���Ć$1!�HbC�Ć$1!�HbC�Ć$1!�HbC�Ć$1!�����e?��)��	Ԉ�����]Hj]m��$��W\N�ť���3h\�I"����a_�O��(�O�⅌5Fz�3�+��=���:�C�G��V&<��h���u���o��Ab�m|W:�=���:�]KE��/顠!y?�����̺͟}r):�=���:�/�,Z�˱�� ۩u!���o�Z��x���ns5p�oXDE֭$�t/� Wxi��WXe��<r�N#$�hbFF��1.o$c�@$�qS�~2����C"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2/F�Q��j5�F�Q��j5�F�Q��j5�F�Q����dC"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"^\����e˭O.�\����e˭O.֥%	�.<Ƹ�ˊw��W�(m�:�<��-!@���K��ͤ��Ń0���ѝ��D?�W��(O<��d�H4UȒ�ʈSX��F���a}Wh,lW
W�q$jqiٺ\W��TP��:'<��� ��d�N��{AZ����B궁ך���j���eL��S�qK���q�5)����+��*yq/�(�s����e��̈�	��4���\��B\l�[�:��[&$V��⧗ȔG_gQ!��4���}��u���˗Z�]�u���˗Z�]n���xo�7����xo�7����xo�7����xo�Z�7����xo�7����xo�7����xo�7������xo�7����xo�7����xo�7����xo�7���֧�{.]jyw��֧�{.]jyv�)���VAͧ��YY���qd޾�������C�qSˉ�H�y�gwe	m:������7�Z�q���e6L�-�R��\M<��n��J�1O!�?e]Q���u,1��)��."�M��9vvTs�Ml����Sˉ!�I�\� ���-�����}F�V/�q'!NW��L�ڏe�Z)����f\Ib\��a��"V��.�\���}�d�����	mT�����]���%����e˭O.�\����e˭O.�\����t�A��h4�A��h4�A��h4�A�"�4�A��h4�A��h4�A��h4�@E�h4�A��h4�A��h4�A��h4�yr�S˽�.�<��r�S˽�.�<������[k`��v���Z��m��h~�֭ӑa��\KiO��� �$����d���N�\���=l����_�qSˇ{g��T5��%�{�����3
��r��j.\K���_{��_�qSˇ�5�2-%�X���MdR���c�[.P���ڋ�K%"-U�U��D&(��g<��9Ep���:?���m-2\�1�]��Eˊ�Hғ�S�'�hC��0ǡ�=0���Wj.]jyw��֧�{.]jyu�ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!����ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!�2�"ȆD2!��dC"ȆD2!��dC"ȆD2!��dC"ȆD2!�� !           P1 !Ap�a�� ?�mͅ�,��G�TU�2f9s3���k�,�CE��g��"J2�H�*��4��e�Q�1e�kI�
�l��Ke�%�"��V%�#�H��H�E�e��=|!?�{�hJ?G� �� 0         1P !"2AQ3p@`�BR����� ?���<.� (����h毄cm��R�v��ܟ!w�;�x�Š4,6��m�K�儗Ĉ��Ť�p϶v�11ǩG�D��	�)S����G�1G��Q�BuX!3�w�f���O#ct��G0�_G7��6P|�'p�m7�B�i�6R�5X�F�;Oṵ��<�&��hv�|��Yr�ZBpШ��EĚ}i�ݛ�!� ��i�S\�����'�T�i#������+)�=��"X�)�M��x蟯e����3��R���G~q�2!Rp׏I_O(uR�@bg�h T��l&�^�mr��h���H*ʳ�VT�y?[����{dZ/l�
�^�� ���U�]�[������/�� ��T�R�J�*T�b�z %5�ː������#'����� *캑���������BF� P5g#���k�&��;�V�Z�j�� �z+Gk�R;e� 8� �� G 	    !1AQ"2@Paq B`r#34Rs���0b�$5C���p�c��������  ?���&�]��!~�C��|+'�h.�`�s�Z:�����H+��������A���\k���c�5¦S܍S�zo�L��P��-��%wdx���N�^�S,w.����,h���ܬ� ��y�;�� ��|,G�߅��8�^�ǚ���f�ȫǁ�����T.��-WY�#��,�����y��{�Xd?�g��+�y��/w����j�[9[�%�]�����?�p�u����ܵ�ЇqZ�V����>�Y
��o�Eku�#���v��j�+��+Ok<���+������avO�4Yd��f9���{�>ϱ�\�v:��aurY��ݢ�U{-�Ev�[���d}�����-���,����<�l��+K�Ǳ�����9��f2��v+?�y�Z.�����³
�ꕐĬXWW��%^���4� ������O�i� ?���Nֻ�_ig�;\�� ��+�G��V��9�ً�� ��I������� r�9Z�B�V�k��!��2�V8��.m�&k�ü?���l�[j��ԇ`7�6Ҷ;�(>J��t�U�)�]�m&xcx����춺�ed#��7��bq�XzKV8��!c�F��.V�l͟޺�����~���xFV���1��c�J�4���a-Wi�A�����P{��B��f�N���5���-�v<�lVɓ�����;�&��71}_�#���ǵ����O�2����w��������b���]�p[EN��LX��4�����1X��1\�mCj���]7Y�6�(m+,� +.�_�����g�&����<�~a[͹9AL\_��Ѓ>໊�}N_�|5���HIc��*�S����*?�F
c֗��P��:�s@�Knt�;�"�q{�?�*��A_�Ӡ��,c��w�c�ￛP�����k/�*uM�r�R~74�����\r�K.P��i�oL��w�� "�
;F���b��"� �-�hJ�� "�#�Xlnj?�F���>�5�(f/��S-�nOkE�j�U?��7���}���a5�n{�ev{�悝�n��� �Bjv�+��T=%���)[���G��ml��faxܝWN������d��-����n��]��!SYvX��)���^�w�F9�,v+��H[I����^cQB�M�5j��l�-�� \wp@�����!l���ύ�H�E�L����-de��X��_.sl3	�����5!:I�,f����d�s��)���r-��S%���`�� W]K�����Zׂ[�Oa�ga��#� �]���,�����G��vE��:.?�"�R27\�l�b�[x�x�胘���:i]��ԯ��(���	�Ihߡ�#b~#��#���ꋔ��2]ߚ5�pP������Ք,���y��ӹG};Kd�:=�Ԝ�\�v���Uѵ����,|�Xb6&C��Z�o�Q�
���u9���L�	f!{ʢ�p�9[xR�-�����4f��1�z�Q;Y�xY�E3�Nm�]C�qD� ���5�{�;��2�ҧ��`3-�Z�)#f9&�51Ք�tN6�=Bt1	'"��5
j� .�=�)!��XDF�{�N���GP�|�r���ynJzCl�8'�h#�As�S�ck+"�t*�d�v�K���O�}���](�0fC#�|� 䩬����/� T�0?.ǪmLt���jɓ�,[�����2��ZK�	�aa�3b��R�<{:�uP�P1b#%WL�0B���gU�sΜ���)��(J�uwV�RS�lLv˴��ң���m�V��l.����>�X�r�{���ն��qcd�l]G�U?*�h#��^���0�U�B��a	ܙPz��3���/��qQ�۝��N�J�v�5ST ]�wY��J$�}�U(J��\���(b&g��7*�������X:6�W�v�p�H�*�s7��^��1Dln�F������}��)f{�jR ��=T�r���M�g���'4�T�clʎ�h�L�X���8�o�'I	���'�կ��ë�\�VE�ؼ�0;l眚���:����,7��f��U-S�o�qx.�qE�*����7���Y,}��e9� �r�� �A��0�-~gr`m�M��N���eK����F�`�evLl��Pcxx�L�!� |�E\�֧uͷ�U�}gQ�ܟER픱��TUC�A�1}�%K�rD��	[��ߊ�+`���%3�#��~4!��6; ��Am!���VSԻf�o�&���2.�V1�r���\9�r��rp��H6�-ު~U�F�����&�hf���X�UO�D9�5[).���bG07C�Z� �mN��6Xdhsxxak���5��1�%�X��F���iљ��d��h��A�&��e�H�q���a�mM;1�s`5ڄ�`7"���
v�-����k��2�<y�����_M_�����K^|�&Fml��4�FP���J�,-s��m��K��X��C����V7�F��ի�Xchh�����:�(��W����1�4p�5�⋙i:�a���\��\.
h��M_ꃙZFB��c .��?��{�3N][�M,���:�Kmo�d-k��ǷN� �"ǷN���kt9�́��6�GO��2J�ƍ�`|�mnK	��|��MǗ��u�������v|��E�u��կEl¸7��J�f�\��"�o;i�v*w�|���-��'�}������s�ω��b߿����� ˼ G�Ʉظ����~�������?e���sx�a��^73Y�o[��'P������=�a���e���v:'Tѷ'2��ŕ�	>I��̵�lg�,+1�k4]\���q�
���e���2F=Bϛ�����KϛUᦍ����}[WT[����j���0� � ��{" �<۶���U�Z��3������� ��M���Č9aN���{ �[T�-�ܚʆ�;��v"��ϐY����q�u q͹&�瞮�=�8�nR����#�r}+�KS�7�A�r��2� D��5�S��ߝ����	කFςe{�E� [K��3s�c�i���R�;[Ӷ 9�Fy�e:X���R���1��U#���Um�Gj,~�־⋜�O?��3+"}�k�_ID0�u�U"i!l���4\�*&�t`ٍn�j�2�LL���
eE��<��]�T�RRr�ME[���8g�i ����*����vE6���)d���� Í���ةbs��G[E��H��;RJ;��o��ޱX��Ev��F6Mw�7#��w�z*���N�p�u5eO`uX���b;˚�aq�NZl��%�H��[]4��omT���׾�-�o`��'�a�6�y�h!lc�x圵Vo�:Eb��mi�3K��Z��2޾���M�7bk��y�5�wzى�8�-~��~�����T��F~����TI4yۻ2�#�kE��sT�H�tyR�m���b܌o��;��b .���΁O�OEV5GX'~��%�.p'��� t�>�{��������:�T��w{��tܟh"�Yһ� ��WL����S*c����˰i.wW%0�ڢGh�R���sǱ��;Kn!|9���fI��Jl��Rc��7S}ͩ������w(6~w�N��U�?��u{�k���b��]��x�\,S� �@��q����a4B���S)�k{�B����5;��'r��Q��ӎ���h7����J�cs[p�+�_ЬSrS�od�!�/n��>J��/giۓ�9;G�a��e�ݮ�:��izS���e7�S��D}��6X�����KɃ6GבXw����UD�6�S�oUb3nJ�I�{��3gj����$r��QNM��o||�6kE�G*J:ӻ����d.T����uro�5͋2Ǩ�am���{|���:�w�LRFi�.�K�g+ŀUѓr�@� n�'E��.���h�n�;�aB�&�����W 0�����$wǲ)&g�_��E-L���|�$�qh�Yl�~�T���c�f��W��T���A�Z4��R��IN���d�����rh�F���澱������������H��r�$s�Z&�7�]*�����7�p�R̯��{�y"����>P��_o��V�К� 2����G�[_��}�Io���J�p���1�Q.Lm6uf⁧�̖>�s�>
�OMgT)��]+��{����� όT����R|�T~1�B��A���1e4y<,A��~Lj(�.ǜmju[*���ro���$����<��E�=G�N���"w� ��K��8����T�&�_�hCh�cqv/�jt�d�����PKHז���y�ͧ��z�x)������8�X�`_e���X�`W�0�7���� 0      !1AQaq�0@ P`��������p����  ?!� �F���#�sNO�*��0[����+�ˤ�1D�4}B`�/���H2�,u]7�)"�6�<�*�HrUV����"��}�a�g��Á�6����FF|�͹�ǡ�$��i*��~پ�I_����5��Z�(t��U=���14���x}׍��9������&P�kA�k���rq���x.�)��6X1�pׄ��C��Ƶ6F�LKW$�����^������2��/��17Z�B��֌��"iLŤ�'	���͹��y��|�m9N2@��!�C+HA�I OC��u�|ѫ@Xc{����ąq$�$/h��� �M�)����i�^�V��E&���`^CB&`W�MA�E1l���
�FMj9
=Qa߳����h��y�5�[�� �*m9N@6`d����VX6�$Y|&"d_aBF�-*;�F����e��x��&^)��8b���3ʢ���2k2ڢ^�M��	l6�K�њQ�T��#���1hߑ�)�S�Ē,ǽ�B֡��&;M�J���X�1�(j�e�aQ��B�y��\y[4Ŋ��z�$`��'�Q_d��h�T5�2���:�t�h����v�XeKa��&�?܊���?k�H��_$�I3�.�Ro).��ϡ��d	[��R8��=-8L��S鱉��[1�R
�J�ZF�M�#K�u�UQ��L��.�H��k��K��e������L�-�)�	���ys�X^nbȐ�u0�OU�k�։eH�S����Դ�1;С�� �ѡ��
z��2�	@R�R"2�1G�R	_JR�@�g)4#v����PGW
��&�����,ϓ�-��_�W�,o��V�7"T5�Xn>3�8����S��
j�����)ĩT���GI�	mUT�m3�fV�L�U˲���̢�)�+3�@0�BZ��G��§O42W�����O�揔�=�T�$G�MU+�����!P�1e��Xh��>O�P�ᗱ�����r�Gg�"n����A�#�"R|f/�͊ժ>#�(�/��M`& ��c|Ф$/��|���]�4���C��>��
�l�X䥷���
�XF�cJT�Yvv9K>Px$�_�� Z�5b�����a>��?E��B�0M1��#`�
u�i-O����@�?J>�!��A��[�K��l�s);�0�s��`�nbP�؊c����S��)4�o���,���:�CI��%v@��&�'q+��a >�<!���Di��/X�1R��mwP+�C�x,�e$;.Bh�A�cȠ�հ1�o�)�9f����Ȣ��W�w���r{!8��$x2�])C7�5#�1v)�����a�ի^Kܵ�)��s���ǟ��&*P���VGC*��)F�݈a�6�U�-��X���e��$3c�^c�En����4�f,��h-�<��S�8�����Ya6�Z]t���g*� a�$�,,�b�)��!CmG�.�7)�(���E��5�V���K'�ũ��j�;�DpB���Yc����G<��UV��l@����X<�2��&N�JO-K@��� \R $&Q�,����W#ȥ�9��9�Bh���z���£��ҭs&(��&�S��U�b�4�A&VHL�C�dU�MH�TS���Ґ�2'4ZȦ"�YA]� )4��C"BP�4]�������;�C%z�8k���^s�P�E�<�j1/y��$%V�?�2�Uʵ���>��L_LU��r��!�/�1��Z�H]S�K���Qʩ$�&��D^%	���1�u�EV��.M�%X���4V�!b�Mu:���Z3�\��cKm5,����;��ĔkAs�ɋ�%`�aC������8�h������U؈FZ�@��Kc���$(����#�np�JM�ȕ%��R�I/7<DgB�	�Ґ]���h� ǻ�೎B�I�3K�NKt�%��({�����Ӑ���"X1E ��S�����c|�Q���tu`H����VCm5��))0(9�T�I"I	`I
#iX�T$��T+�"DR��Z�F-:Гe�E�8p1�M ҏ�}A�L�d�+44����(5�If@��B"{ J!�^
�k�D��9�`���J1%U"�4*�d,_���K;���PTU�A�v!2�"J��3x,����[u�%��6���K!�a�^Z�(�ư�@i�a���T[k��Sp�K!}�[bG
fBF���G��'���� =ӊ� j�g�"C�		�ͧ�2@s��(�d��*�MF)�L��h�Јѵ�#=F�D��rKL��l������<P�B9O�ŉD�+&��?-�=�r��bQ5�7
X���Pi�����1�J�|�V�,���I<�b�<�?�ȃ�-�<�Y�[^3
-���X2�[�D��>G�Tu?#����v2����d�����M�u�rU�lJ��Lt�q��Q�D�H�s�����c
s���]���U�mj?>��6����|�ɦ��hHećXx�B��&����PH�ם�����.m����y��w!)ʛa$����grC�}�� �����5�cX�5�cX�5�cX�5�cX�5��G�L��a<.��{�~p!�r"�V�IIKe�+���$|��[�TL�Ϙ^W�G7��㢲�O1Җ,�*����ũ5��K�G��L�)T���I})�g��������1�BLcq��*�M��0�݅m֏�]Kt����A�H�u&��Jϒ3�䦴ؗu�%*3or�uё�%`�*�dEvJ�NuA�$:�#�m�.�t�D�X|��v�C3a�JϰRWE���Xc������!��&�=�@�n7���q��n7���q��n� Դ        � � � � � � � [V�p      V�z�}c�����vs�V�4%v|9���i� &��&�����K^��$�p�u^<=���{�Q��ЇYc�U�59����ͰZ��j�ϙ�>S뮭Չ6�4"�P����,KV�ZA"�%���b��R��|���]un��	�,�C�8�pJ]<
��c����fY�9��>o��Ϯ��U����tEh�I$H8O	�|"νKYE��Wi
�h�K�%3�U��=,�][��jMj""����VQ�FYu,u�_xLh�"��n�"Q�?ڏ��,z�^��º�=q[���n��n��n��n��n��n��n��n�g#���r9�G#���r9�G#���r9�G#���H�p�7�p�7�p�7�p�7�p�7�p�7�p�7�s��޻}r�z�Y��}�g�-��şLYe�~I:'�^�U���irQC��� �SD�b��Ş�Rf�� 2� &�4�>��NWX�Ɩ]{}V������C����BK��g�{�@�-ZY0��~�t�ݽ�-��_<œ���U[�	b��V(+ȇ��%1�ѶO.��g����?3y+��B�*(��<R\;�	�Q���cFO:�}X���N�"��2�R����Y��K�߱Sr�]�[1wh!Z�ӈ$] �Kn����8C����C�"'�7ת�YꬹD4"���B������l_�[�]�>�o�v,���س���b�}��p8���p8���p8���p8
���p8���p8���p8������p8���p8���p8���p����ş\�޻}r�z�Y��}�g��mҗu����BT4�u���B������,`�u]�=V�Kp��,Ð��� ��{ֿ�Xm��I(]k}T��n����E�ݽ	�Qn�OUسՖ?B`=�<�m���4ʓ~�׼M�L�QgR�_^�U��3D%4y�3*��B���ê�Y��9�L��-D�<�$� }ᾶ�cX��wu��m�kZ�/9���\hHZ���z�0sbHc|h��,Q�<,�ϔc��-��ىT��_Fe�v,��O��'���iՄY/L�޻}r�z�Y��}�g�-��Ş�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�9�k�������������������������������dsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsdsds}���س���bϮ[�]�>�o�v,�[I-3�A� ��|`���}W3 ��c �XB�W�?��z���톲�9�^����Ed���}W0��F�,YC��dWUس�Ca.���k��x,<�2 Z���>/��v��:~���F]k�z���L��\���� Wc��#�GV�|_����l���BT(���r���z� f���~��o�V!����D=̎K�=gb�U��t��8���'�v��bϮ[�]�>�o�v,�چ��j���j���j���j���j���j���j���ơ�j���j���j���j���j���j���j�+�\j���j���j���j���j���j���j���j��      ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��1Ï<��<��<��<��<��<��<��<��<��<���<��<��<��<��<��<��<��<��<��<��<����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��2��<��<��<��<��<��<��<��<��<��<��3k/<��<��<��<��<��<��<��<��<��<��<^�|��<��<��<��<��<��<��<��<��<��<��ӯ<��<��<��<��<��<��<��<��<��:�ٞ��|��<��<��<��<��<��<��<��<��8�_uc�,��<��<��<��<�<��<��<��<��<�Iď<��<��<��<��<�<��<��<��<��<�_������<��<��<��<�� ��<��<��<��<��c<!5�<��<��<��<��(�<��<��<��<��<��+���<��<��<��<�<��<��<��<��<y���<��<��<��<��<�<��<��<��<��<�ǋr���<��<��<��<�� ��<��<��<��<��<��<��<��<��<��<��(�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<��<��<��<��<��<��<��<�<��<��<��<�O8��<��<��x�N<��<��<�� ��<��<��<��6{�*+�[��h��<��<��83�<��<��<�������A�??����<��<��<��<��<��<��<��<��<��<r�=��<�ϼ��<��<��<��y� =�� ���� ��� ���<+�q�'<��<��<��=�R�Ŕ�����,?qܲ�n�ϞW���<��<��<����<��<��<��,��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��1�O?g�1�� <T�<��<��<��<��<��<��<��(?<s�<��<�o���<��<��<��<��<��<��<��<�|��W�����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�k���}��}�<��<��<��<��<��<��<��<���Ӟyϯ���|��<��<��<��<��<��<��<��4�����Bo�x��<��<��<��<��<��<��<��<�_� � � � ���7�<��<��<��<��<��<��<��<�Ì0�0���<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�0�0�0�4��<��<��<�0�0�0�0��<��<��<��<�          ��<��<��<��<��<�<��<�          S�<��<��<��<��<�ɼ��<��    )@   O<��,[�<��<��<����<��(    ��   <��<��<��<��<��<3�<��<�   
�0   ��<��<��<��<��<��<��<�         S�<��<��<��<��<��<��<��0�0�0�sO<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<����<��4��<��<��<�<��<��<��,;�<��<S�<��:s�<��<��<���<��<��<�%<��<�O<��8SO<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<����<��<��<��0�0�0�p�0�0�0��0�0�0�<��<��<��<��<��<��<��<�O<��<��<��<��<��2��<��<��<���<��<��<�-<��<��<��<��<��<��<�� ��<����<�ʴ��<��<��<�O<��<��<��,��<��<S�<��&s�<��<��<��<��<��<��<��<��<�O<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��0�0�0���0�0�0�0�0�0�0�<��<��<��<��<��<��<��<S�<��<��<��<��<��<��<��<��<�<��<�O<��(8�<��<��<��<��<��<��<���<��<��<�����<��<��<��<��<��<��4��<����<�Ĳ��<��<��<��<��<��<��<��<��<S�<��<��<��0�0�0�0�0�0�0�0�0�0�0�0�� #          1!PA Qap0@���� ?����]8V����z������rQ����U��V5X����-W�6�&nG�z��$t԰��"i�w��(��	B^��L�DWxh���Ca{tΊ�,�pL7ӾHh�%t?a�'RՊ|������)K��4�˄Ǣ�����q<��b�~����)JR��)JQb��)K�R���!B�!B�!B�!/�o���K�^�t����Bf��JR��)J^���l��8؝�ׁ��xI6/�J|�b��r_%�uB�tQA)1	����Uu� ����/��][�I/�?�� *         !1P0AQ@aq `p��������� ?�]������ �xU�"��J�+��Hi2Xm﹎��ܼ͢c���d콙x���9�绮.�l=�J�/��ZqQ�~�{.�	{��tޱB��1�K�&9{�*w
�<|�о$�!Y?�$N�)��ꙍ��Z�#l�q�#���K���-*�g��� �8�*uw�MRM�#�/yc��%d���ҹ�D�0
f�s�4.�\3�p��W�୑�S���|BH�0�d	�����	\dYE�T�D*Tx"y%*��(��&n2n@J_W��X�a�uC`n���=�����(H�x	�54�&�H��Bj��Mf�Hɘ$LQ��X(�JQ:�Q�&6R��wE�攣e�Ѳ���U5J�CZ�x��z�@�T���S� id��AA5c���E�cة�I�oG���qZ.8�<�LdSz}��W��"�*x�e� !#�!t�I��<$��H�;���[����BP��a�+
(��(��o���ףǭ�א&�$��	���8���?)N��ο�^z��={���K��W��/[߯����� /     !1Q�Aaq 0@P�����`���p����  ?� �^��Nߧ���zvo�y�����wޝ����� ��-JX}�!ԉ,��?97�^����'���A,U+��\0*-���֜ʟ�-�<Jj�Zs����DP�0t�1<i}aڭ	|"��������AT\/�:����ʖѩ�l[�yl��_�&y�E$+�-Ƥ9��'��#ˢq^?��p��\��]ˤN8��Y�3��D���Y��ŵ^8����2�?���~E��e��z�Ś��:��?*��~+�R�vk�_��+�_���0G3͇�{~��5���~+�]��䲢��GC�qe� X���������U��b�����Q/�~^��4r��Ҥ���<���O�b�n��� hb\�:"6^��D0N����d���i� �\q�����n.+�Q��8X��͜��%���~$3H�Z�v������/#M�i��3�����Ft"�� q��/�:A��[��B�Zt�f����=��9a����uɤ ���WR�2ꀐG$��W�'P-h���\�BX�$<��a9����b��I��� L�hߕ{���MMaV��ڨ��ɩ\ 8�F��m	�������t�R�̽f�?��k������	A�cf�{�*���_xy;v����f��Kj�� ���T�*��`,�<q���<j����s��8��,�_�1�G�<������z3� ��O��Ha'�ru���q��s�>��y�[�fE�y��5����p��%�iS���ا����A�f�Y8�e���e���<o���9���W������IKm�]��ҵ"e��#�P�ʺ>O�( Kn?ߙ�6��/ൣƑ\�Jn/`ˁ��O&��������%���q8uB��ۛׄ2�d��#��B��1S:��jN7�	y?�<��ܰD����� �]]V�ƍ�@m#�v@��qoQ)l�o�yG�<��,�'#� '��{��jzyg�?�{��׼?�{��׼?�{��׼<oS�O��UT�\�44��1.x�/��#Zߋ+�[�� bY�"-�:,��A�=s��#�aVP3��t�ǎ82����s�����=��\0�"�ڿyI��_ʦ,)Wxg.p�B\�j`v�@8H��p���щ�UKѕEZ!��c)K�.�J"l�~�4���h���/����C8t�p�Y��0���$��1�s��p�%�V������v$����VKP�5�p&+�Yj�ײUJ�ţ�������	�e�|�ڐ`8鈍�)�?Xx_Nb�8�&JÅ������|J�m�4!��9 g� %K�}�+�����l*N4��%�3��[$�d�P�0"�����+1�`��+�g�9�H��o\�7�#� L��A=��h�G��d���Hǃ��_�Ep/��Z%Mv�פ�F5��V����(�_u�40v�3�ڿ�_�%d]0�Hup���3G�t�_ֆ�0 )S"b  /�O�AH�?S�tρ�.S�c��A;l�Xs&O�Q�Q@Ϭ�Y���0K�5��+8B�k+��:�*��h�]����fVd�'�bS��X��ť`"4�1*���_
Q�6R��0T���P�z���^� �fw��eČ#!e�v���	�O��	�@�<_�
:����8X5�DC�N>��2�>gL�Pѥ�# �ZJ��u����-��RY.��Y�����Ź�1�[ �����:�F �O4�����g���݃ݓ��b�mSj��ƫ��8��Dh&I�;E ���p��� �^d3	Up,�X�&tEanY0��RjFJ��&���41��tq�ՁRwִƅ&�����x�0��(�*f,!���V�O���,��<_��T�<�-
�0`l�AG�"D��qr�f��S�B��Z��6��������� ����&t�>�9��C.�"�s�F�x�Z6`�Z9���V%��me��5�ؠ�s�ͺ�E�襉���� �tªY4�*�7K8��̀E�F<a���U�ԓU��&�����L�.�粅�&>�(�q���.>�r@Ų��<���-��:<H\[j�N�H�[�`0��}��Y��B�3��Ѩ1�ԻUu���11]%�H�`-���Sȷ�W��V�D0���r��(3AN�ix�l`f/ �b�*K��]aBa�<e��L8���8�S#���Y��EP;tW>r�ʱȓ2i�� )Eۜ9b�m��@��y1�0.�����A��aѬZ6����d��Q�)`)T���qq�+:n��B��,jq����e�\i6����B�:��C���	��Q.X�*$���Q�;�����E����Z����31��[B�q��x%� ��/\aP4]��	�<!Uqp�҇ *ZE��b�X��E#L:�RB���lZ�,�{l�^����-��Un�e$j39�nn4kW>7��{��1Z%L��3���,���R�,�b��v d�	�C+x�� ��<I����<�W6<�!]L�%\J�To�Οԯ�Į�g�c�m��h2�;a(��X�I��ڒ[j-�� ���Y��O�<"٭jc(.jU�\��Kn��J�Q`�}�N0��H
�Oᔡ�=	x�R	X.3*����;V�B�/��F1�P��S�3&�.pD��z���(O[�1g������H�$��Wm:��č�L�h$g���H��9��:[8D.H��d{��f^u
�NZ�bP? 
@T-���d�Y�@�kmvhqc�Ĭڵp��Y
�Dpq2q�D[���jE���:��@l��a+ά.{�� �%z�@*�\g�I�k�(����bO��Jxe��㋎%���&�� �bR1�vLG& ϦS4,�34�cw�rD^��Ɖ���V�w!qjE�=e�(u@(.��j�$��N%g0��A t�k�z�Q/��+���8J�uV�t��s��#)A�T}�����:��P��Z��8�4S�)��dc,o���)�
�`B`2Wuk ���"�������9�u{�$�3jm�>���s  ��3T(�63C*���ܴZ2LTZ�%cw�3�B=��u�vW2�%��ٿ�:�J��~kg^��ad��	if�F'��2�X�?�UhÆ�C�Y�,�W_pU]��B	�
�����,WI��\��|�
()��F`z���PfE������]-�_��+���u�c��./B�˥�"��d|� ����`�zv��1U����U�F����~x7��Q�RQ�8��^����9���AS�^�C��(��L$����쓄V9��"�*�j0IM���%k�(=_��M&I�J���>�3OS���1�}
��Wa�}��}�� C�p�𙿧�a�Z��NáO�ò���t�;��>�ء���6K阋�`�6�v"�' �V#�b�9ǰ���5LH-RRh����r��6T�c����mH���Q^��.���<+N��c����1K�������F�d�ţF0B�I��0X%iW�R.0cz���L�*�^Q�����  P<� �f~,Qg0��Ҧb\����M���0�Y(����C +�nn���#2(� �t�Y�L���      t�3'�&7_�����
f��q?������ )`k� H����LJ��7�P V���=#�o�K ��<�P~���k!\E4ADMH�,:�ˈ�`F�01)�EX[*LI�R��`I�.B j�������C
tDt=�	�qx\E��*U��9� ]��
�)-h�d�$#�%�� Hq�#���D.�9.�K���h@	�W$]PBx1�kЇVx�ñ���=��P�`����C������(�S� �(��E�
�-��.�Ek#������2��u�h��IQ�����u���Au�AXv,Z?�ۑG���M�(����~/�ϴ
�)�?���RW�B���q� RW+%uJ��+�WT��]R��uJ��+�WT��]R��uJ��X ��� !�M�Sy��u7�M�Sy��u7�M�Sy��u7�M�Sy��u7�M�Sy��u7�M�Sy��u7�M�Sy��u7�M�G�&7��=�9�)�yN{�s�S����缧=�9�)�yN{�s�S����缧=�9�)�yN{�s�S����缧=�9�)�yN{�S���-�:�Φ��o:�Φ��o:�Φ��o:�Φ��o:�Φ��o:�Φ��o:�Φ��o:���)�<k���~����r��ƹ>[2 �TѾ��~���@=�g�w�O>�>� ����p�ł�ᙬM)T��r����ҎE�������bq��4�2�7��Y�=��}��La�Vv*Ȳ��y��j�u�As�:����E:ij�ɉ��B�$ �U@RŲ�a�:���9=�,��9l����n� AE���|���)�;�6TghCE�"ޝ:�ƆTK�P�n.s�iݹ=�xQȁ�M1 e:L���/?�K��;�����ϧ����V�a��a3�E+�L�d;�'����Ճ��yq%8h����Ϭȧ�c�NW�Jq!2���N��~����`��vݤ=�����QHk\����|: g�O�S�wβ&#/a_�/D�63s{�'�#�����l�VFw�O�G)�<k����O��!>B|��	��'�O��!>B|��	��'�O��!>B|��	��'�O��!>B|�j� C'iM6Ji�SM��l��d��%4�)��M6Ji�SM��l��d��%4�)��M6Ji�SM��l��d��%4�)��M6Ji�SM��l��h1]���O��!>B|��	��'�O��!>B|��	��'�O��!>B|��	��'�O��!>B|��r��3��'/3:y�r��3��'/3:yjE�r�-X�
��3}�}��>���i=_��@�4��=�gN�X�_�2���q�C����l|a�%�[�z\.���z��9w�+۔\�c��@��P{�ӾE��E���Ɇ((pǆ�#s���} ���!��1�����RS�!�k�9w�f���AՖqŅ�cTr�Z�ϸ�2�vU�`��{�Ӿ^��BK��.��8�-THP��Y��//HP�U?�� h�p
0+87޹w�F"́��C��YzD�@ĸk(ތW{�ӾU[DbF��㋋�"��9Uc>	��-�E'�c�� �Ǭ��w�]��U�RD��Ş���63,Rߴ ��W�q�s:w�
0̑)#w3
�7��~.4B�T옼ί��x�������<�9x�������<z����/F�z7�Ѿ^���o��|����/F�z7�Ѿ^���o��|����/F�z7�Ѿ^���o��|����/F�z7�Ѿ-2�0��9z7�Ѿ^���o��|����/F�z7�Ѿ^���o��|����/F�z7�Ѿ^���o��|����/F�z7�Ѿ^���o�e�����Ѿ^���o��|����/F�z7�Ѿ^���o��|����/F�z7�Ѿ^���o��|����/F�z7�Ѿ^���o��|��s����<�9x�������<�9x����� qg�� �Ab��l��<��rnQ@�o:h�Xu\�� o۲,�s:w�	�j��n^��?���O=xI���ƿ��Eۯ���p��˾�6�ԫ�V���qƬ�Jsf,�k���&���gN�!� �A�eL>�J^Y@��ٓ�$mjA^�1�4`a�D{V�%
�þr�AQ8��ujP�8�c͈��Ăq# ��.�3�|�ˉ�� j;h���L���$��KP� Q[��Ad���C ]B�����}�13W�� TL�{zJ�E� qej���s:w�(X�3d��R����ls�6�=�+��.%���ܻ���KI�\�[�o�9r������t�YLVt��ͧx���fr�;�2�ܼt�����LΞx��t�����LΞ=}����3�g�Ϲ�s>�}����3�g�Ϲ�s>�}����3�g�Ϲ�s>�}����3�g�Ư�+�3�g�Ϲ�s>�}����3�g�Ϲ�s>�}����3�g�Ϲ�s>�}����3�g�Ϲ�s�h�Ϲ�s>�}����3�g�Ϲ�s>�}����3�g�Ϲ�s>�}����3�g�Ϲ�s>�}��?��gO<N^:ft����gO<N^:ft��*h'˿����|;���6u�o*r�	I8��Y�	*�cx�r�z��Ɗ���
N!��۽���+�~AL�8�/�Z[�����Ь��"�*�2���˾����sQTU��X�z�c��B��3�z�����9�C�H����[��C��D�03(G�3�:�bhr8~5�yK���+�O���s:w�U�/Q��Wy2�0)�^��]�5WB�(�CC�S�h�Ƴ/)r�W���b^l�����>��!W���glKj�s:w�����6���t`MUK1�|z°�B��n7�E�#� He�.]��`P��s!�V��K����,��)�g�?����|#��s��.��N^:ft����gO<N^:ft���m��m��m��m�B�m��m��m��m�4|sm��m��m��m���
```

### `src/flows/rewards/assets/kyc-demo/kyc-6.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��              ��             ��    ��(�(�(�(�(�(�a����c��+c��-ʅlN�Y,���R����H�J�R.R.R.TKUT������*�B�B�P\�\�j�B�B�B�um���^�R�]����WI�O�         �G:��^5�}C<B�*�  P� D� 	�J&� �R b6+Y��a���k����        N�K�ɘk�k����  %P @�0$� LM  �g���^o�x1���|U�^w�0��z@         Ǜ��r�t[W�	C<S  �@ 
 Ā"D �%@<��6�Ψ�旰��=_,�;VX��_f3�m=��`�Ǥ         
���\yF(լ,@  Bb� (  �� %�U�{�1ߗ����~+�^�<nY=ϗ�+��9���ν7��"X���zQ�:�wj�b�       �=;�xx�Bb� �  �@ 
 	@�"` ����W��l��3��,�&}d|����g�r>a�N���i��;���������7�      寮ik�O �"% $�J$  1@  � �� �� !0�J&��;�r�26u�q��      ���x%�a@   �	�  � LH& 
LJ $B`E��B�M]����     ks�4��D�e $B`L	D��b�!1@  ��v�7�J2D &	@�]���        
����J�98"c(�@  I#</ɔ�Vv���5ưD&( @�<�-����)��p����"��!0&$�Ϡ        Õ���cπ��$  lkٓ*�#;��
��� @��cWc;V7S�Y�����9+����D�|v}        ���Ӣc��, P� "`g�K,��   P �,�m؄lecVa!1 J$�(H�Ϡ       #����cˈ  "DP	D� ��@ P�  	���H& L)-Ccw���      :��Z�X@Q0�  
L	D� ��%@ �B`  � �H  I�t9�1�b:��     #�����Ɉ L  Bb�@ � $  �B`  � �H& �;);�GWx     ��4�8�  `  �)0$ 	��	  @  ( %"D&;���	���uw�     c������`   X  BD%Q0$  0  	� �Q ��sk<%�/^:�@    ��jU1�� �@   �@ J3�5 D���ܭ�j��  @ htyٙU�̽h��     0���rq��  X   L  "D&+(�  H�����ʝ�+5�k��`bD�  @&�����e���    ٣�jU.<��  ` ��g��)(� "D
�	  BDLaM�2����@��  (?�ϬFw؎��   *��h�1���    Wk�m��ƃ  D�
�	  "D��H %P @ 
s��q���n   U�y�NX� ���    X      �Ā &) b@ "U  ?����3{��   \ݍN4�h�L&�   @�  `  �(�D� & @$  %P @��?+���G[p  �4|�{��� `BU     ,   F  Z��  !"&�@ � #���e`f�#��  ��~�"S�ǚ  �&    `  �V�'m�e��@	 T�H   	�� *�9�J���G[p  �-]SW��*�  P    �@ `�@  T�H   �$ 1@U+�;[� �nhr⛨��F�        P    X  Bb�H  �b@  �T�;{� a�N��-}�|6     	��
    (   ,  "BJ$2� L ���  !*��� kl����č}�+�          P    X  BU �L �I	�1  ����;sK����3      	H���      � ��T��D� & D�� xw7 ���CP
�٣&#0      !0       �e�9d�g^�    �H ����V��?�@ U^�)Ld
     &
     �@   �H�^��ʼ�Q�8@�  "D& @$������M1��  3c����X$@�    
  @  (  
   T�J$ H�����;��kl����@     ��,��1�1�1�1�1�1�1Z�T\�#`k6c&���x�*B  @� �����  �;㹸V�s?                0�Tc�Mu�� P   (	D� ��;��Ч�����                  �ɬ����d (  ��&�@ D���m ��hs#c_��`                   *�e5�W� $"b��H ��� M��.:��jp                   1�k��[q�f  "&$ ��m   �_}䜸���M�<�FJ!0!2b�,���6�k<�M��s��^t�[�ɥ;�ړ��V��X�I���Ǣ�̎�js
��5��`��  ][8l���  D��R`J$���    �LX�lX3F���Pd

 (      #
vZ\����'9�G�B'H 1�b2�鍰,   �I�;ù�                     !�5e2�+rƈ�K�GW3�����#�@�6#)����  W|w6�                    0�^ȷ�r
�}��F��<S�أ���5�q�P7@@ ;û�                    -�<o�

  S՞;4^��f=-.D�y�S�^r��  ���                    ]vӞ;#

  aM�g���$J4��������Jp٣d�g� ���                    �٧,s�^�dJ ��,63�0� �}>��:i&9�^65�b�;û�                     u�獹ke��ImS�YZܱXa�( ������,s�l�]N�B�����                      0�f�aeؖ$�    5u:����]�|�[V�B�ý�                              #O[����^�^�<6����                              "Q�GSK����:��2                               J4)�irq�|���                             (

�e&qFS]&��B�                            U�`���f�,�                            �b&��	���                             `, �8���@                             c�9H���xg �                              Qz���                              ���f1�� %                               ��@                                                                                                                                                                                                                                                (                          )��},)�"u^�zF��>����ލ4��6��4���6Š                        ���|:Ͻ<8>��J������{�'ۄ�K]Ѿt�wݎ���_�ǿ׫g���u<���                        �þ��=�ݏ�}+�{������|��>=ȕ�o?�[���Ğ��]����>���@                        S���>�<O�5|'�J[d��t^]���tj�-���>���                              D�D�f                                                           i�y>��jl��[{��Fj���{�VFli6w��կ�Ol��R�B�t�c�Z��M���ӿ_�s��ej�e�׍�rk��8�               �~G�eg��8�y��]�C<3.ٳT���]�x��<��~e��<���� KO!��Z����|q�����k��=/��v{:�9�{>7/�����Q�2�w�����2�]����?��oVڕ�<��Րyv�              R�k]�9�S��L�v�G#�^~���v$�m���$��th�]]��7��?`S^���mWh(�q�4ͩi�EZ��*���^@(                                                                                  js{���.坭}��yznqڣ�6q�u2Ìvs�b�M��<]�ss�&]N��<�=�6�GJx{i����׷�,v"�i�ώ:��Rom�N���b9�G�q�]�Z�N�P             r���7G2zD�c�+��M���uE|���g�%<���c�[�c�_h�]�̫�G�^U]�_;�8�u~����'>��a�����3�             rj/@�d�u�DXÝ]F5�¢�8�*�9��c5qe�mYSa��IS��                   �ã��w2�*�ӪY���N+cX�9�ƌ�#[v��s69]n9�w�kv��#�����/5�ڔ���-[23���(�c�                   �                                                                  �7���c$	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	@�	���;�wF�   W�;                           �B�s�(  wGz q��~n�^ۨ���{������#�v�� @��:�A   ��j6�!S��� 
9�       ��z�t�ѫ����|G����~���ޘ�   D����ހ�Fk�=�GS��g���~����<>�+�W��lyCw���A���k��§�-}O�{Y5�x�z�^��}^>�Oc�ʛ|��β}�~`�g��O'���f���\D�{Z~b�����H����{�[�K      8|N��⻷��Ǟئ�F�|�A���w�&�  0pw�w��p��K��ٖ�o�����OV�����G����c������m��<��I��}��_7t����|V� �r�cW�{������>�>�w�_����ե��	<��     S��]~�;����}̻=�9^����ޘ�   D��u��                         �e�RJ   ����mkj�M�'4t���sGI�'4t���sGI�'4t���sGI�'4t���sGI�'4t���sGI�'4t���sGI�'4t���sGI�'4t���sGI�'4t������5��u     ��������������������������������������������������������������������������                                    �� 7     1@P` 035!4"2#$Ap6�%BE���  ��5y'3Z��j�5�I�5�kP֡�CZ��j�5�kP֡�CZ��j�5�kP֡�CZ��$Z��$Z��j�5�kRE�kP֡�CZ��j�5�kP֡�CZ��j<����RE�"Ց^h�5�'9 �//�颟����l�Sm��Y�?=+l.M������S�ꙫ����..��tx�g��_]%��_\%��_]%��M�:��g��K���ұ*��3��/E����A���Qt��^Z���y(��6>��W��J�)��~�����t�j�s��S��'���N�l�Y�)�)���O��ޭ��nϩmÿ���L�i�*�����յ-WuD35\�,W��"#-���Dqyܹ�x�L����h&��F*if*
�3�K������ ��k�1/�R/�R/�R/�R/�R/�R/�R&��YQ��;f�d��r��n���H� b���� �-#����ɓ� ەwɉ�	�e��:.�7��K]e�۱�t�|���f�����۞���$/�&��i��m�md] �&7���Q�?��e$��?�ߔn�$Ͱ�3��ߖ�\��Gf[3WtyK�f����7�!e�����		�K&��,߰���,��K����o�%���۰���]�c,߰���e.�/s.Q�&7�����%.�/u���I�c|ߝ� ���rr�=��ٖ[�\�?�W��	�b~}�wuv��K�M��]5��⛃����M�b~Q��s+v*^�#)}�A���r��5���/w�7ɉ�V}��@��BB��l�}D��\�!'��}s,���A{���L��^�o�e���/�e�z�>n�:&]��P�&E�ۤ��H� t��,�����o��:&}#Li�+�.�'��v�����{X�2��{T�&��{VW�?�7̶��.B�Y_��~��7')7V�[Η3�U��.d�����f[�0��vYu6�w5'���Yvl�=\��Փ�L�9,�L�ej�Z�V�U��V�U��j�Z�V�U�'Yu	xt��J�oK?��2V��;��y+z4��u[V]�6��,���m�Du��A֝�] ��8;u�n��nc'V��Մ��i��ZKIi-%�����u�J�Y? �Эd��ua,���Z��Zn��i-6Zl�ek,�����-%���oQۣd��V�����ek,��Z��Nޓ�}���œ��~wl�9�f�rN	��g�v�}��&ےqD'o3�}�ﱛ�vV�l����K��]���v �v;�M��.-�y�l��݌I��E�k�:!v�;v)&��)^Gn�.�&��0�;v�C�?�g�~�&��79�{]��Gl�y&|��[�#��g؎�3ur�]���0��ؖ�VN�uk�}s�ݰa�۶6�v��[]�`�-�ݰa�mqFv�a�p93?l������?�o���6wB�7�����ݴ'���7j;����˶i�.�,�o�vown����6l#�� �ל�'�g&y]3�7cJN�=VSl�qj�J�>�ꨱ�ڪj�y�(�$x����������E	jG��J/�]�Q��~V�s�po�����Z)�炷�(~C�(dlZ����"PO!i����Q��VM���0U�MYW�|_�3�� [�?!�s!LZ������}��<��M����o���k��j�����o���x���6�F�HI����[&��ص��l�>W���g��:}=� �w��َn��P�?sT��(��Xͳ�**�p�s���0��g��$����妦�ꡪ�q���h��dN�58Yj�
�dp>}��,���b�Xn!ˇc�K5	�M<d$&�3��"# }�����bl� ��U9�y H�E����p覅Tb��,�G���D2�Ԏ�&���HI�#�݅���V7v&��@�F�S4���`L��N��ϊ�$��6ĺ^7�Tx�l��u]TRԕ/�����	��Ī���!����p*��,S����>{)��N�$t��N͊�oTu�x�f,aQCX�5T0�{������\�oM_�V0aW�Q`��Ra�KE������7�0�9k�<OO�{��b7w���j�h��꩚��Q�T�i��E����K��+���%E9���*�,i�ɩ�*���!|�<n�r��&#]�A�b1RG5[VcX�n쫾���c��n!��]�BqbAC��ybO���]=T>�<B��|F�y��լ��yh(1zh�hX���G:<w����~þ��}����zL3�7��~�S��ېA�*/Ο�:\��aKS���I��JqC ���!�G�t��*L6�Y7*Vy"�`.��Ƞ�t��#��*x`S��Դ���4)i�334�44�7<2�C�(�	����(�S�QS�Ê9��@#֔z�H�8, ��x�s�SR��?JH�#�8C��J3:Χ]�p�mvt7j���vt�ͳ6�G�)܆�b&���̘��l�P3Z����1J�JDN�"���3���7!�ĝٔ^�ff0-��ɌIf̵9���m.)�E3��&�$�l��֠gO!tw���jp8`m*�/ � b�/����� ���'���^�B�*�ޥ������[c'z)�()󎢕�`8I�0j���� � �l�QE�@&4��H�Z�zp�8�����'�"
����E����7�Қ�t��N���TN7���ON�iQ���ݟ��4��N���L�֬��O:�"j��'��o�eg�ggz0��	����g֗��2��]�I���⊜�Qt/%3�SI#��3��D�=aK,rD�u(��L&9$�` �N9��U�7� /�G4�Gd�/%+��qU�$�ϿO�CQ �#?�i�[c�jǞl������G!Jd`HI�&1&*��V<�l�� 
bbk��[Bz�F"�ē��i �I�������,l�l�#fn�TBsg#<p=,Z`nTtߍ琉$`Lz4N-Y#[S��Q��O�t�DNTt��ohS�2�6�f�I]<c	(�A4�S^P@ǈM�ELAN�$�SG�f�GM�M�,! �iWuP����'�7��c��h���R����-!V�G,lRT�����KnRn���L혃�L��x��ʶwDq�A��%4����k��3�M[;�4F�iebp��ۄ]����!}� �Ӂ3� ւ1�!�|�o���5�F�����#[�k|�o���5�F�����#[�k|�o���5�F�����#[�k|�o���5�F�����#[�k|�o���5�F�����#[�k|�o���5�F�����#[�k|�o���5�F�����#[�k|�o���5�F�����#[�k|�o���5�F�����!BbM��=��f�3v>L������g�N(�&�B�MH�J��?fS���7G�I��r��wVFPTGP=rIB&*�M[+<UA'�>A�7E�q��8�9L0���a�Q�58�$�p��)��<�$r)� ���w�i���3y� ��&+��qM�炶��nNY8Ȝ�8�Rv��$�������m�FG��ͣ��Q/�D���g�j��|�0��_��(���LO��I�)�"R�xed�Մ58�,�t��*�ޫp�Y��L?z�ʬmƪ��j&#0�Hk0�+IR�EWQE^G�ᵵ�Wc��~!�Z��*�_�K�=&5+�b�Bp�����PS���5p�
�Kž�.	��XۅU1�T�5Ų9
# 
�ݲx	�}���/��b��d	����)#x�o���<sE,r�x�8bP��2�3���a����L����_��>K�cuv(xOܼ����%~#��[4������Գ4��F	O��xg�O��_���_���$�zs�K�Tַ�<N��7���x~������>g�p|����]4�M��^F���EȚ�Ȝ��}���/��_8�1Ba_�k���$�E�����Ӥ����a0ה>|C@.������UW��\��`WOQTSS��A����|;	����j�*9�FN%�a��Q"�v8|5���KWҸg��O<T��t���*�X�y���i�h`���8�: �)׆�F��:��
9�hpH�*9�Չ����2"2Tp���t_!�����ޒvCE9()B�B�2xj������Vjq�$�gx�� ��zn���]��oR�.�P;*S�)��=Bl�H�3	��$� Q��b�7�C����iH*�ճ�gVέ�[:�ul��ճ�gVέ�[:�ul��ճ�gVέ�[:�ul��ճ�gVέ�[:�ul��ճ�gVέ�[:�ul��ճ�gVέ�[:�ul��ճ�gVέ�[:�ul��ճ�gVέ�[:�ul��ճ�gVέ�[:ѐ�t�(G.C%k+X��V2����ec+X��V2����ec+X��V2����ec+X��V2����ec+X��V2����ec+X��V2����ec+X��V2����ec+X��V2����ec+X��V2����e���� +         @P!1 02A`p"a����� ?�Ye�Ye�Ye��l�[-��e��e�Yl�[-��mzj(��ѽ*�V����,oB�Ƕ������/�/�'�[R�P�w�=����ŷ_u�W�ێ
\���k�kJ�	q/ܫ�K�̵Ŵ�N�5>}���T%���K�)��$����1>�������Erc�/�^�H��E6�7d��d|���eP�N|'�"/���#�%̓����)J��'����y�+�G����_��B���C?����� 0        0@P !1AQ"2B3`�#Rbpq�� ?��5�-+�� �*;�s�\�+ܯwʽ�*�+ܯr���+ܯr���+ܯr���+ܹ�\�.c�1�=Ƚ�� �"�g�my	��*��A�T�i�J��
��\��7�7ƕ���D��A�2�CKK�R����s�U79�M�4��B����cW1��>:,*���Q��S~vd*��^-ݭC��[)��.��~�ik>��-S�P
P2����MDJ��PN��}���\��%N��6�1�QֶTɝ�fb_&݄e�u��L��F^%�F��MW��Ӏ��X���Ӟ�졓Y�7-�4�#�2q/te��u"��j ��>���:�>ơ󲎼UIt!���������Βzq��P�ɀ�:�J^%ֳ���F�X���X��ސuM]�9����*T�� L�J�*T�R�J�r�\�L�-�u��������:���Oia���Ԥ�T��kA�D��f�;
��NB��
ҹO�C�0�C�t0KѵzF/IMzZk�S^������#�xF����tv5r��L�\��+�g�N��'�� �:���t4��/
S�1ʮ��N�=Wwjs 샫�>�^ ��;�i�ǎ���W�Gv�i؂='���j��إB��=8��W��*�9��P0�و�SP;a�b([� cl"|�F��r��;mC��Gn�D� 'qX�RhsS�d=��P � P�£�6���X��r.�eRƖ�-�X�)v�������J�SuX|q�~�ڱf�U):��*TT�B��[v�0;�����dL� � �����o�>�M���]��&���8����� �@{��������&�U+G`���Lw�P�j�ixX�5����\N!ҨS����[�ӹ�� ��e^�rwvw�u+M�B�����07]��Y��No��Ĉ����� @     !123AQ��"`qr 0Ba�@P�#Rp�$4bs��������  ?��k����+X�b���+X�b���+X�b���+X�b���+X�b���+X�b���+X�b���+X�b���+X�r���+X�b���+X�b���+X�b���+X�b���+X�b���+X�b���+�5������eV�l��l��l��c�G��{�^q�¨ZO�'��W��6Z�#�{k�ܬ�m,p�O��lD���F����^�;�1��
���'����g�ٙie04�潟,Q�����I�M!�q�W��k�FO����A��g�K��r�&��qM�i/J܉RJ�
ɬ��ay6:�,vyƌ��(�Ƥ��	���0�-Ú=�[�֕y����V1��٭�٭�٭�ٮ�@��S� Nt���V������N��<�;�N�ӿ-O;�N�Ӽ4�;�N�Ӽ4�;�N�Ӽ4�;�N�Ӽ4�;�N���἖_
��
�AQ�6�����f�Y�� Z���,�_����V��,?m���4�Xxn��u���G�����)�o��O� ���T"�?���F�<��Me��]L�]mah�4��x&6	��|�/u�ʒF�У��e�e�ݽ�<
1;X+�0���zswf<'�3�� }��
4j�9����ͺ��SzT��� ڡ�j�ܜ�.��+�i=(;����;��wR3�]���ҝ�SzT���+�\+��
�䩹Tf)���zPoQ�wJ� 4�`�M�5�;֦��=c�,�8*Ҏ��tf���4���_����(�~��Z~�R��h�߮�+�Y���?qǱ�~{d&��t�}�h����6._� �� ���IspQ���F���^i��iB��َgU��
��r� �K��]Q�L|�.w�1HXonP�椷5u�45V�G�2!+�0��w��U�3+��WV8;�]/h<*��@��f���u�h<*�� >���'�i4�rR��m��բd{4$�S�o��Tδ�Mn*�����}��W����"��f���P�i{�U\h��G��FӍUZj[^h�h�ݍw��Uk�
����ic��*���N�?�!6p��Ml�h�<Nf��@��-/	�fI~d��P��Win�>	nd����V_!� *��tM�%���Ld����(mMͦ��]�.*f�h��Ԓ�w���V��	�@�\$(��7�����SE�y��5�B���8��8�(n�,�4��ן�u��
?�)��� t�����4�Zj�[�]���yƁ8q��5�GܨĮ���9������L�LQz�71-Wmp7J���;C`����P���iuK;��
hۙj|6��pP��� &2K(�'o+Idu%?*�˝7�Y��k��a
H{����X�>j9_�j
��%�T���T~�${�
�dvL)�1�Ɖ�LHs<ӭt�M��	��0Թ��� u?��d�#���}�P�-ꣾ�)�t߷�$m��W#m��We`p1�����*�����Zc�qP����h��Pv_| �4�[V�H���U�g�:&��5�7"�Q�06��Mrsa��vh��VS%A�|��R�5�e�Y�U��>���܀b�L`;��06����l�,kh
�6�Iw��Q���[�U�q����Ы��?��4-}8�N�i�UȘ��N4oZ- �{��p�5�p�X����Â��,V&��F��<Uoc�&�S|�%`�V%R�����4�¥`��k���,{05T�+��bS�`pU%`�ى����J�����^�U���,V&��U���ऩ���� ����T��͡���QtO�N������Oa�f
�&��+�V�U��(>���8oB���j���]�9¤��\��竊*�;���_��:��[�^��*��B}�օh�F����Bk���u�It��V]�f�]� ^*J�*���\j�sUە�__��� ��5��B:1J��;ԣ��"��I�N4cDD��7Q:[�ð�U��L��pLSE|�����c��ԨpN�Mh�W#��D�LPk�?D�(\�fQae��W�n��n���_{iP��^f�-(e��=�a55�	�����Ĕ7-3�-c-�Q��*ALPk�'�|�
"ۅ�܄�mַ$繅��u�6���Q�W�0R_5���i�Pj�|*��Uڊ��DK���w��Uk�A���5T�P�{;�U������{��Ggy�.�X�.�TX��Rh�xUU�Zk��Fm�^�p�/f�w*F���3�K��P�KF!���kH����nW�u?Қۢ�21v�M�Ɗ@w&�ؔO��^%5��~��rL�>�=�v9��1е�o
�ʉ��&��骊*�q(�#z��®;ԑ� *.x�*�uO������7%wBo"ì�1L���ң���>�E�9�׹�F��Ϣ�4&�x}CK\2���7����&(�E�2���H.��R`�A\{�r0�'��r�ی��i�$(+�d��j�؈'�ьJj��4j)�i��Y�<P���j�E�'�,�ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJ��+'���ҲJđ�ZA����^U�M�,��W�7�H(���k;?�n�rA�6}�#>� z}ۭ�軭kW�#�U����x��h��T=��O��sF�ݽ]`�]�9*��� ES�}ۏ�0;�_�@��=��é�G���4o�$�N|�n�ZׂFi�iC/�
��.>���5~��|	"��tzߔ.W����R�{4n8�p�~(���8U�(��Z�Z�D�N=�Y`u;�T$ZG�b?�]��!cӻ&���3g��)��ҳ���?�-v(t��/+`�i���5�X�%��:GR��Ttw�&g����l�+���#NJȻ�hu�n�l�1���n�M����S���p �jsC.����\1��l����k%��͒�����[�i^��muW�敷N��p�iY��?��DZ�QY`u;��d�H�b����vl%c��;�`M��d6{�����$���d̿�*V�ϳ{=�@ߙL�����-��m�[�_��@l��$���/�Э$xL3U
i}������������+�4������V������l4/{��)t���Uw�~�u{<M�QT���t��J8H�Z�k���+ ���F��Ef!`{M�ߗ5i�5��Ͻ�Ĩe��U��ϖ��Q[�������k��`��'HGzZ��G��{GԬ��"�;�<��Ã���J���1�k�aY��;DҀo>��l�ܪmi~�u{/�;:
���r�Sg���ϣ�.�潣�կ��i�5h�[�(wxS����VI31�?�a�EJ�q�۸"�L����O�}�oW���j"1���v��y�R��	ca�Q�$��rl��R�'�6[]�KE܃�Mt�=�::�(�d2:�)��m�BjZ�GJA��,��R��3O��_������(���[	�B��H�	7��,��!�����%t�3�#���9����G�]5!uCn�#l���{�U��%����-/���wQ[!}MjS�����K?�%�3���Ior�1Lߝ��Z�O���9heDnA���|#�_��!��Ὤ�A^�AV��y� �8����S$m6y�g��wz�L��y��w�߹P��(�Ƥ�i\<�������ވ��+䲢�n��)k�AD�Yciͭ8-�� ��W'qYW�jS�VL~����X����|\3*����ܱ��i#��+����'��I�?!����<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���[S�mO%�<���]����� �� .       !1AQ�a@P`q� 0����p����  ?!�yn����w��-�[��yn����w��-�[��yn����w��-�[��yn��H�0�}(C���硩����J6$�=9��NzsӞ���=9��NzsӞ���=9��NzsS����=9��NrsS����=9��NzsӞ���=9��Nz � 4�����%
�����x�u�9�w$��e3����a~f��J������4ޕ��_����D��U��.F�A��3�3�3�3�3�3�1� Bͺ,l|�2k�`�4Z~Ո�TX�Ѻ�[OP�́��)xs�����]%hv:�X?������\�Fw����~��f�%�LJ
ղ����Lwŭ�/�� �v�9��@C!5?s����y����C�P�B�x���V1gh^aJ�<%Ja���Z�'���1��e�x��G��!���M��4��iL�Oĩ]�;Jv�1mjg��}c��"�>[V#f#�?C?C?C?C?C?C?C�� �e�ـ��7k68���Tz���� [�!�[���fc����9lOY�ڈ��T�5�_�Q�a� C~|���V'� g��V롯)]CH��<1Q-��9x7�F-z+ ��,Yc�CgA��)��t�5Դ�$J|�B+|%Xt��������N=�L�e�=�o�X�@�GdU�j[|����đO�*������Y*N�����L͔����-��� ��W��Ě��xzHUH��aX1��"��m�"�~�4��5�u��B��x&'��8�ɖ5�gഈ����K~풒�.S/P��3�;�\���s��,
%2�n|;��F�p���O����>[ :kl�`:-<�YM��L��%��@�Gg�oS�
�=��o�/� ���ߦ�c��C>��t[}0��:�E\X_�/[b���x��2���ȡ�J�+����X�o&,��E�~����Z.X�3z^��� �X�m�<���68��J�~�ds󊸰�n����	������(��Vr�5Ztq�A���I�/�W)��=���K�[y��(GdU�/�ey������c
�W�2<6���%e%%%%:�������=�V�W��m+�ҝ��ߘ��Vy9�G?3C�vDO%�<�Y�Ky-r�(��	e1��y�\����(��ȱG��i>r�)��Q���?؝�m��R���R�V�\GH�����y��YGI��S���im��Cc�އt:X:N��J<�"�Dh�O揹lJ�J'jvgo�����ԣi^>��@�4iI����Lk�9�O�=$[��	��n���C�3���R�Q����{L����&�������pbo����J}�������o�XJ�C:����t�#"����I�}�ϩ8�{}ǡr�/�:�&3<e�U��k��D�>�8�A��Ee}�v���\e�,��A��n��4]S�f�L��"S�$���%����:Q���jMi�(A1�t
{g�.*����˷&].�"�ZN��N�7�/�(h�zb��u�K�˔˭x�],��˭~�A)�l��H
bc2����̽4��Z��..Y/�*�W��`#��P-j�zA�7���Hj�H9@���A���r�Áp0�r�)�zk��_�_L�ދ���Cw*W��fC�5�� �R��MT��c�p�鹦$2�>��	%ĥC3~��0D�%�*�+E{��\2*_N�픆������2n@�����O������d|!G
�Lg�O�o��fcd\� ���[��"��8��ȋm6_��Z`�?3�NAf����S�'�7�����y�eظۭ�t���a����i�u���8TWD����!�O���߮R��K
�0E�	A��{�G �7�O�������?���v���׹�0C��32>�i��M_C3@Aq)X�ߩm����P.I�������\K�W� ־c8K�e)��:��Dp��dA�͢�ʘ�"�t���L����u,B����[����+[�f���/Z����2���.U�숖bG�թD&��E��#)j�;QC��^H;�%R�s,p�:7P�{�p89�,c�XC�d�C��_�Z%�ޝ�� �ڍ��+�#�j�
�,AD`Q���Қ�$�KZKo���Q����N�}��F��ﻣj�q�6[%�X�=h".,�F�垖&*�z�����(�ҥ$,ܮ4��;uf�N�l��d�`��8 ��i1������oG�0�[W�"b��?�ŅE�Y�7�N}�F�Bք`ܙ4%4�f�C������6g�D���� X��건dXc9�(YY��F|sU6��5�1D�_m=��Ј���;�uH&l���������4Z�g����!9���#��R��Y�V�N�eYF,\z��ۊe���E�ʆ�nnc2�0�o�wa�X�0mco�P|a>	?s�|d��'�%�p��Nj�6�i��.�U��!b#�J��'������:GH�D܁π���O��|&N.G;�=���[�L���BRX0����{��vGpEa���a�jsa`A�3�*) u��-#�+  j⦳92@ X�h��M���.�2��Z�y��T0	�*�S
�%�ˆ��	�%N��t��P�	�z("��p`�D�SH� 	���%J���jTRU͂ʏ3 '%r� 
�>�"C�G��g�.#�.�P��2c�X��=�&q�{�����-p�	B&���у�(c�� �9Lvb�r��^�7��#K�z�-Y�^0\��`�C�@,i��.|�0�/d�;���#@x�1����0�hc�yM���z��qM��Փ硃�Ы?s>:]������#�{�;��(��O���\�H��,�ӏr 	�yT�VK9O;.�q����	�RS�5�.�0bZ,b���Df3!tfQ�*蒡v��a�$�R�b\
��2Q��	��I���1�ib'V�J�Մ�PN͗f�`��������R�H�k-���˽�Y�v�siDÆ�b�`eS7��0���1��Llc���E%�8¤�
{�UnñTō|���̦	�DAr�0���<K&h��&a�UC6��iƈ���)�]� �h��d&�@ؘ�H�]�G �La�LT"1n;��f���A��Dɋ�W,'
���@���T����7v\*)J�ҨH�I�G��:�i�R��W���!Vv�F�O�n�r�>�&7�~�� :�D0̹]Cv�fs�)��g�K*���-9��1��� ��XѼ���'JweP�Ȇ"ՎQ:S��+�:~����X�3�)w�l�^���D�������x�)���;y�v��Ox��❘{�QnwF���6��=4L�!�#�L6U��wLHUc�w%��B�vW����GYh� �L�Sxl�>ȕ}��ª"b��x�P��tL��C�z�7�X�fĄ�1@0�r�Te��3�.��G�Y_��+�t.kj���ČS�1�*e�)�.!�� #�SٷXL��d�g$����������ˠ)��(T�$��H3	��Žʏhx�dE[3�E��%%I2�	��t���8~���K�W��M�I��i����i�',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',��r��',���Q���9m6��}̈��:
C?��Lv�m����i��<�^�Q��P��M�����V?�o$���m=�!0�1�|�6s5�緜M�������-���y>�O�DXf�!���c�2����̱b��(�D�ٚ �m]�B�Pmu0=ջ��)f:5;̓J���۫�nNy��Fտ�b}B�����z���Au�N�����N��y>��r�Q���!ń�r~�,�+��Fa/ub��-��E$fƯ��r&'w�ѭ�\�v�҃l�$.lf=Ɍ�bcM���.��W�C��1T�.���Qf-S2��%�����[� 4��C=ݸ3D��,R�`�`)����8�Ø�14E3	x�̈́��j�� �/���`�r3�[X廩^��P�w��-���FA�B�{<v��#q%H�I�C6};����u�T\Gl�2	5��b�3��L��S�XlԈ�0��.� ��z����x��P�6��2�� �|���d6��?�e�D^I��	�&& �K""�ل VN�D����
3�8_�J�~�h��ym��2��`_��ღ�P��~&K��U�,]���M�V�aB������]�Ѩ��ᚧ�X؊��<�j�bd�af�� Gӹ>�O�G��������$'J�V�?�-{7�#���f�����1bw��P��p���D�
�:#� �ɫK���!�HE��*�:ݠ� �D�g�?��]&�?²��b��ڠcV⫴l�|�i^b걃�g�*7 T �e֓KO��ӓ3#X����{a�Xs0 ��PW��F��{�j�gAVX�x-�,aRi(��H��OF�ܟo'�(
K��vQ���F1'��?�y(`#�I�q[�
�;��W+;��(
2�w'��*��F�.������{���g�b���řb��� �o}z'	��5Y���[�y�F��!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���N!8���6�-f-��
�N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��@��?���      ��<��<��<��q�T�0A<�,=��
�,�����<��<��<���0C��D �  �  	�?<��<��<��<� �0B0A�@  Ţ0���<��<��<𣁌0���h � � �*h���<��<��<�Ɖ�=B0A  C�P �| G����<��<�ηB}0� �H �� <� ��<��<��-� $�0B0AD@ �"A0  <�<��<��<�  A0Ӕ �`  � �` �� ���<��<��   ��$8B�0A ��P� �<��<��<���  O�2C� �T�`�(/<��<��<�̀U   )���B0A� �1�<��<��<�˃ �D�  ��0í(�xO@* ��<��<��  J�  F0��0�D [�<��<��8$   ���  O0ш0�H �#'�<��<��>L   
@ 10��0A�0_|��<��<��   @ �0  �C0��0�B=��<��<�   � @  )68��0A@�+�<��<��� @    �� @PC:A0� �<��<��0�  IU@  ܀#�0A ;���<��`0�@ �  �0  �0�0�� ��<�Ͽ0�0� A  Q@ =,8��0B��<��5�0C0�   @ Š  �S0�80��<��<�1���0     
 @ 40��|��<��0C0�   O ��   K0�(5=��<���0�0�0�  j0 �@ �2����<�C�0C0�  0@ �   �G0�<�ɿA4�0�0A    �@  9�0���Ͽ�A�0C0�     @ (�0  �c0���!�0AC0�0�0A    �P�D���<��KA0�0C0�    @(�   C?<�� }�AA8�0�0     �  �0���}���A��0�   @A|@   �C��}��}=�KC �8��0@   �q ��/��}��}� ��� �����A�0  @ E   _<��}��}��}��}��}��}��� � � |�����}��}��}��}��}��}��� @ (   ����}��}��}��}��}��}��},0�  �<��|��}��}��}��<��}��}�۩   ,` <��,� ~��\�� �si�>�l��� ��}��  ��<��<�ϼpÌ����<��<�Ͼ��0��k  !h��<��<��<��<��<��<��<��S�6���  ��<��<��<��<��<��<��<��N�� 8�_  /<��<��<��<��<��<��<�� w�<�����  <��<��<��<��<��<��<��<C_<�ʜ�-b ��<��<��<��<��<��<��<�ռ����ώ�P��<��<��<��<��<��<��<��-O{�� �<�<��<��<��<��<��<��<��<��n��<��6� ���<��<��<��<��<��<��<��<��<��<�;���<��<��<��<��<��<��<��<��<��<��9��<��<��<��<��<��<��<��<��<��<��<��<�_<��<��<��<��<��<��<��<��<��<��<� �� �<��<��<��<��<��<��<��<��<��<���	|��<��<��<��<��<��<��<��<��<��"X�|��<��<��<��<��<��<��<��<��<��( ���<��<��<��<��<��<��<��<��<��<�@�<��<��<��<��<��<��<��<��<��<��	_<��<��<��<��<��<��<��<��<��<��5W<��<��<��<��<��<��<��<��<��<��<�����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��>��<��<��<��<��<��<��<��<��<�9�_<�|��<��<��<��<��<��<��<��<��ߊż�,��<��<��<��<��<��<��<��<��ԯ�bC� <��<��<��<��<��<��<��<��<���{�z&���<��<��<��<��<��<��<��<��<��<�����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��9�^0�<�|�\��q��<��<��<��<��<��<��NsT�Rff��>��<��<��<��<��<��}~�p�]���7�/0��� �<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��hs���y�A	p�(ÕA<��<��<��<��<��-p�<��Mt�7�,2�m7�|��<��<��<��<��4Î6�N<��:��8��<��<��<��<��<��<��(`�0!� 0
#� <��<��<��<��<��<��<3�<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��8�8�8�8�8�8�8�8�8���<��                            m<��((��@   � �       l4���<���n�8���y�M����9�     ?S0�S�<�@� �(0�ъ0�#B      �;�YO<��.  @                       ��<��<��� � � � � � � � �$<��<��0�0�0�0�0�0�0�0�0�<��<��<��<��<��<��<��<��<��<��<��<��<�� %          0!1@PaA`Qpq���� ?ڣ��ѣF�4hѧ�}'�}'�}��}��}�Ǐ�_h$�y�U��S�w���ʊ*�1�F�P�v����β��8B�<�VUT�8pn-
ʪ�bD�!Y��V�eUQ]��yج�(<
�B�/�V �*+(`0��3�.�� ���p�.UtQGuA�	��R�a���a/$UU]YEE¡��b�6������6��*���"-'*(��⢢�*���`�qQT�YA�a��*Ϊ���I:\qUEE�Th0�"*�8�*�hVVTZE��*�Ҵ,�S������Р���-&�8�A��RЪN���j�����h1UQ�U��ZUTZI�TY"��ZH�� ��+�(����
*��EUUT>R���QZ������"�G��a
�R�+���(��
(��+�e�H�
��8��0F�%`2[���OP�h{e`�z �B`��`�/@B��;�*�a^����.�������e��O?T0��^�C�����@(`�����g�y1� �!}!��Rq� G�z3V
 ��;�u:�/F��ʅp�AL�L_�V	I=���C�.<��#�q�p�	?2ˏ/�I@�è_�"��
(��ʋ*(�M؀HM�   u����8����VQE�Qaz'�W�J�s��R��)���� 8��8��P�3È#i�Ǉg����}�8q�Ku8C��
,+,�\H��`�w�� &          !01Aa@PQq`�p���� ?���U�~�3��=Ǹ{�����{�q�=Ǹ���{�q�=���>�<���%�$4�a��^K��8ͅ�<�t��yX]��zD�w��;h�7�.��Il$����I��?E4��/��kF��$�u���<�Y�ZhZ�n���%����{�)�\�Jm����.w����e�5O"D��p��.��~�=����$�'z\.)��+���[�q�I��j�<�w��yd/KK�ѕlH��]�����o���t�u�	���ѷ6}�WCw�熞;���S+�[��)s�ݲ����Ν�6��iG���n}��
���x.7�~?�����ǹ��A��җ���n�ce���4Q�v� K��}h���h�{pH���{�����w���&���D5��u��;��at�.�Q����i߂����K�q�����:G��ʗ���;�u�f�X��D���\n��#aq�kaH5��\n��C�{�iq�\k�q�V=
w��r��[��o�s%<nW�/��uyy�W+���x /���q�\�7�yܛ�����ʗ��(ƣ���cu����\����Sr�n�GeBQ!u���}�mȷ�EeQEQEQD	D����������BqG����~��L��.7�p}��+a�M1<o� �窏_rd�B�W��Fn�c�X��#� ��?HL��3�<���ؔzP��~#�c�R:�ΰ�ž7��6v�^����J��[q�~�ݣ�CV��A��6ѨN�~���t=�:�-��q���7��Tb^�J"%���|V���o�����p�3�֓{ٗ�_����6)�j>�m��}��-������x��ZE�����P�1���T�j>�����}Z��2��B@ƞڤ�C����9��c_U4���'��+�>��_���[��>��h��v���Su���8��w��{�Y� ��(�c׹
]O���kc��������d:.����:t�ǥ��?E��������{iO5?G�u��ǟ����"�����lA����)n���bo�;��L�(��,g�_��<h��D�CzxZmH1_�GН�#[�)߂����
&7E�Yq�'�ҕ�1!�4���N�*&R�2�P�BiBY��iM'ƥҗJR���.�JR��R��)JR��)JR��)JR��)JR��K��%�Ҟ�l�8�w�p�'5��5��O��p1U�s����Cc�ѩ�&�f�D%��BQ� ��� �W�q�,މbwd-�ΚR�t�G�O�_�oaF]��GZQu���!B�!B�!B�!B�!	�?�� .     !1A0Qa @q��P`����р��p���  ?�};��N�wӾ���};��N�wӾ���};��N�wӾ���}
������X�D�b-q�sKl B�_�G{����s�9�s\���oy�q��{���9���H`�	kX��A�ά*<��+ׁ��nq�Ȳ�M&no��ۆ���.�q�  �E��H�F^��Oc�o�4���_"����3R:�Q�h&��P._�{!��/(��p�>: "b!ԀDf�G����ʮv�&�^���Lh��MQ� ���u���/������ؘ�,�ͳv3���;H�#��ˁ���\sU��æ�����=x-~�M�h�G!�^^P���3�C>����X��1�2�/
�L��(VX0b��:�E��A���(��A�H"_= +B6�� ��.���?�~�OJ�j,Ṃm*�\_;Wrm�|^Q"�6�>Ml�z� �n$	A(-�v� :�(b_jي=3 ҟV:��)��*�/5��6k�WTX����u�c2O������^�����ภ���i+�g�	T�)�|��o �#/�IK� 4�I���^[WW�
pV����K���*"���	[�x�ӏ�i�|�����ˮ��� ؈d�%u?S���=_�OW�[�����J�~���Q&��d.A�ύ�עR���5��u��b��g�8w��{��.\�/��Y�;*'{=����Oy=���vW����V�P���\�kXc��<+�ǋwד\1/�������.����O,xzx/�9���__..0����Ԯq�p5��&�~���cr!8�|� �.�����<L��yO���Y��!�_G)8�Ӎ���s���K�	xMa�|BP�*�,��G�ܳ�\4Bv	�LӉ�&�	�^V�Fo¹˛y�z��k������ח��)� (8 ����v�bu� ("50j��D�������t�_�3x(�4-X�p�D�%)䯮�p\m��a�M�/�I�̿�*>lw�����o�����:�<b�Q�6��)a+�i���u�a.Fw�o�� c���|.����/��i6�.��ag�ed���Tg<3�J����Q�����~7��c�8FQ�v瓎>���Or%���@2͸��`�����c�˥�W���k��`&�z�E��[�W��獓Q�j�37����|���ľ��OI����
C��}�r�ח��Թ���7����U�=Kn���/,n�n��!��c�Q��$x�f�^`Tk�|K�9Ma��Syې��\&�����ˊ=̞ �S��F����2�̯s�i�'y������D�f�I|�Neso����Į� c��˩R���
����<�@��".�Q����痼u�\�"�����Z6��ᙿ%���y�+Wo�܎�%#ɋ�/_1X��W~+�\��� iVU䖝1^��c��ㇴh��a�Rj>�|At.#� �a�E�%m�mc���R��4B�����ݺ@t'b	x1O�z�9�%��o���h��9\.Qm�˿/�
	@B���b ��� q�ݯ"��t�ۻ�t.$Z<�ep��c�F#�3�O��ӂ+<��t��=:A(�9���ͦ�iT7	� ۘT���W�O%`+(rbD��NK*^EN��H�p���[|���D�9t�����.b�6Y��uyV�7��3�ώ�9�yb�+�h�Wx�癷�,�:M��+������.#�n��4�r��ۑ\��9�Eːn��]8T�9;�o�f��i�'�X%I��;���ʮs��ӝ�r��x=<;�����q6�_�s�#.�e��~�y�z����g9j11���y�h%��x��3ʯ���U՗0��3_8Q �Z ��m��/��\�	ߐ�1�Nh]i�+o�ƛ�,�w�����^�N9厨�'��K:��a�]uF� �:���$�EJ�$��'ƹY@��T�Q�3/��:��p<�*�']x=<����q/�rjT��\���9�w�%p���n7ʮ]�hq����$�7���!�r�K>�:�W!Z�X!�8�LA��k}T��i;K��SiX�_=h���
��ǟ`w�|�<[py��EgW� �[Io��� �|8*�X�X�$�oͥ.��C]7�����31�� �yO���&#��$&"�>R���up.S��#~7/���Q�_1���J�-(Q ���]�ɡu�f�f:�O�5Fm	�>Cy�"�w堔���5"U}C@����K�>�]��5b�Pf!��������m9�F��M����Il)�v���^w��g}�����g�����z��YN��1�-�{��G��>��!e���:]D_j�TG�KTL��y㼸<��r��OAԛ4FjD�s��P��x,vCL���z�a�)I�'!�< ��TI�0��_��7\�ZԈ�:�V��ޖy
���䲙��Z���)��s��q�p0X�Y��@���s"&��|�Idr��D(S��l���3�m�b��Z���DD��L�F����aI��S��0� Q{���!��u���R1QvW� �1����D59�eK��%5�f�;�--c֒�:D����y;����3=�Aw�qD��"�x-X�جo���hJ:s��j\ut��������MJ�f�'3YSi�_��b)��jb�gm;N���S����C�5�(�\�C�Y�rDtc���<��:.j��SP=`�׬��� o����i��.�I��t8R�,3�L��ɟȣR"X�N�%O-���v��ݚ̻��-� hT��+�M�q.�p4��:�a9��qƯ
Js��	v�&s�-I�
7�S̬}mh�[FA��v�J;G�5d"#O����>Ƹ��¨�cQ�X��|5�a���ؿ���a��^5�����v���ءR��� �4z�N5�q�v��\��4���`�`�&���k����z�DF�� �;O�캥SLε9+E��f���<w�IH�8	��юbF���TYM� J��� Ʃ�hġ�f\?I�S� ��]��*��+a���)8�Ȉӷ�U��'^[���� �d�a�^��(T"���f�ccO�y��h=C�;�/D� �AhW5�!�^6�k���LmɿmO��Jt��nʺk��+k��7�e3H��pA,����	L�f�k��v�9>�r1/�������@)/�53���h���-�qޥJ�P�8T����� �.�?�)�,ï�N�%��)Hue����D5	���pʶ��[��hC�(EV ��m��^,��6���N�4"Й^��N�4O�� �i:p��)>�t�0�R��2>�t��4��?i�x�u&��7F6��Iz����
+�J.込Y-:���8�H�@�1� �ZE�{���Pѭ��D���we�ϱ�1
�a]JYM:͸@˹�˶�
j�+!��F-��#�	��Z�c��oؙ�+p���'f�[2tnD��c�1	��_������i���'��(����6*�k��u}|
�mF��fz�ܲ�ȟ�m�ܗ�f�@d�M��7��$��j�O�{O�{J	'��'��?����8�W׏����e�kb���`LL[]��@�v�j��
���޵=����D���ً�~��=�P;$�z�w��� I��h����@��+� /���S� Prԃ׿ _�&T�5��V������i���'��?����#
�����:��߆~��^뻺����k�ʦ�x�Jzp.����J�iQHYE�M���X)ЖL�*��9V��a�SEf���:�
[7�G^:e��F:dh��m�t6�ŕ����:���C����	c�2�F��r��r��Xhw`G��Z��V���L���۽�����Rl�7��g+2�%��&�v $p��p�^��6"�`� A2&� ���ƀ�#?��`-�+zL�'�׷� L�.�A�`�R�Q����f�ZB�p��%��Q���кզ�B�6�jE�p蕯������Ax(W֥�����d-A��"V����W2����f�o �LFA���nh���B �[
�лT�(�j�W5� (��� �Z�t�a�l����vx�h��q��L�ޱ��[�F(k�Ue����[/�Έ��혂E�%X6�>��� �]��ܻ�Y�e�n*�U;D�_��� �O�BH5���b��x���%�z
nT�=s���]��Y K��~����=.1�M�n9hI�E<i){D0�U�Gy��={��VB'�K+R�F(/܂P �Z�z%
��-���B���.-)�ej��$J �,�t��8R �l]�^����s�A6�����˴U50����*QUꊢ�̉�4�UY�C�����ؓ�� �/�~��c�G|:� ��da0��<~e0��=�EF��7�r�]*R\�U���Y@���ʍ�2;����i���+pHU5*�� 1��x�U�$����\�z��qվ��*�;=��R�`������_���-��TRʭH���S�z@ac.`����[gLW�V疶�bc�a|�öF*���1���qQ�Sm�ǂ�O	(��� ��K7S�:3����~����T���t�� )�� �?��?LH(.��G+�&Ɩ��\R�:EKU��$ M�W��+ݶ�V�]���9��ѵ�)oC�88@��C��@ղl�
� ] ��e�j`PDK����� ����s��S�R;�W*��J�k	�34����3��kůT��CTZ�o�F�OA,U߲ ��.`mI_A��ES��[Xk=H<�u��.>f��cA;��;8-�J�چ���)��@X�0��i� Q���.�4j޲�YKR���+v~����Z'�\���:��w��ҙm vF��DT��X7VCz�Z��{G@ް+���Q��.� %���a������-U�D��.X�*Ew���p�} ��Me�w��݅a{��ee�0�[EY-�ˢ٬�@�t+���,xn���^+�I��Q�\�2�Y߁�'`�ݸ*#�΀��h�[�L���7�=i�0�Dlg�`	�f+�Eu�~����.�
q����}5��Ht>����u�&�h�����?Ch�RDc,0M�d�@��������7Fq��'�t!���H��ǂ�Mv���[QW:�b��'��ڀ���v%p�\�;�?��*�C�1�f ���t��j���b��!*��z�h[��_qK��3�a�^6��C���	��V�P]M	�@�k&*�������$�q��A�&�\)棭h�lB� ���a �Ǡ	j������M+v̎�g|}#c�?q!�#'+�S
� )�:�p68��.� ���-�M�+0�1�*^� b�ػ4{����̀ΐ�JK�~[a�D��?0}g�H*��f��/X茷�T)�S.��H�� @R��*�i�(�3gn��W�!\@ (5(�����Z:����ؒ٫hI�PZԠ�BF�&?�Z�[�TB��A
�[|~"Xhҷ&��K$ٵ��8�D���Ɠ,��/HM+�;"`^�HU@,5�2��� %j"�L������ѷ� DТݢ��A���p�=/z��DyR�e,BX�&v6OR:?ݢPC�
\��t �O�V����0ղ�k�l���Ի�W��X�bZ�Tİj���i[`�öGCY�~�Q���/�F�8 ��!����;ΰcCS��*Ǥ��M��b��[D>��`$���ӛCZgp<��-���@�Eߩ)�f�s-��ꮱn+&l�+����"�Yt"L`���b�!�_�5	 S��-ժ���Ӆ�:3����r�wJTT���{D�G�����/�
S������1�:Cl�K�"ػ@��0Nma��!6c�.j�@{�:����)k����3(5-�m��=����)����T��R0E������^��ˣW[��J�6M-���`-�J5q��T�~b�6�L�����Jw�0uв�;�-�H�j�-��z�]��4ĠQP���A/�Y����D���e��L>�u0�.��L,V� �,�^�)�� Jh%]�mi�)�Yꔧƅ��0/eG�:j� �6����`jJ?����J����UH�T4"iR�G�[-� ����F�\Z��0�0�0�0�0�0�0�0�0�0�0�0�0�0�0�0�0�1�Ż	bowg=jM&��*5���!��J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:����(�J:��x!�%��5�D.�͇���\+�hEmz����-��_\m�e"�F�1h�n���4l�����Xݯ��&�?c�D� ��r�O�%�П���m��oc#� %������>�� !g5���
�&����m���ZT3�z�R]Z���O��:x U��++�M � +�V�;ʒ�+�i�|�Θ� �]�U���P���JZ	�w� ��ND*�Q��e~SJ�rHɥ�(��(uv�����;lD��QH�iHf���x?��������R���&w�N�a�Ʀ|���'��<n����]`���m��2�!�qYR�j\3fZ��9���޴?�&���Z��B�=�3,G@8�nK��ثf=_�H�������P4�ʚ��4�~a����]*;�	eWC/�۬��JX����7��Α�lD�Ғ��\��B���?Sv�Q57)	�%��kh�[ԩ0��8���f�Ħ��F���F��w�����0Qute:~&<ڂ�jZ Z�0�s�,�S��A��L�U+�5�0U���+<����(��P
a	p�sT6���lK:����ᱯ���D͐�8>���ф],��"pu(�eJ/G����_�� ��U��f���R�Q�{�Ű� \q��,6U����DHC��	Һ���oC�
4!(��?/��7��R�� U��5PH*{C2��\�Tfˋ�c!et�P��Pa�)s��H�Cc��lʫ�桦�%6Ӫ	�j;1�`���>E�cҮ#Z��+�����-^]a����e=!�/D���S��K���8�:0GYR��1]�.��Yo�i������kE��e�)����¬6���ma)g6~ț�:7{���]\٥�6���W,������	~w|`�5��4����,dKv:����_�� ��Bq� �pp��l��<+B�G�3i����N�G�U�:��%3ɽL}tzv�Yj>�/�B��L�t1�2/�<ӱTzLw^"���@��WH�`Y��G����A[9�3ɪ�?/��u��un���n��E�u�����E��U@��k���Y���I�� R��Dau]Q��9̌�ۮ�CB��"��[�J� ��tb�¯���c�N�: \eW�������__H�T�$4�]��*Cmq]�@W*��E-X�\��E��*o���xR�Mu������ �+t�u{�!4�;�.�QH�6dW��E-8&F]���� �5Kmb���r`R;����%��*AW�+��*�Q�}(��)M��W���k���_YZFЫ_įq��A�L�W�  ����w�sW>
~�>�-wM�y��,b�!���P��b���Z����c�j9vA� aOF���&^�V��28z#��"��q�%w� �~`��J���g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g��g�B�!V�J��+��@�~�Dl���'i;I�N�v�����'i;I�N�v�����'i;I�N�v�����'i;I�N�v�����'i;I�N�v�����'i;I�N�v�����'i;I�N�v�����'i;I�N�v�����'i;I�N�l	��/��
```

### `src/flows/rewards/assets/kyc-demo/kyc-7.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��               ��           ��    ��*P%P%P%P%P%P%�<�o�X�#̔E4w�ڬ+"q���ZeueW�Iyd^Y�QyeW�E�]ZVE�^YE�]ZV�ը/,��3WV�աuh]��v�ت�]Yf^����6�ԝ ���        JMu��O[�~�!��"U   �&@� Dā@ 0$P�j�d�\�q�	(�j��\��{H         �6:�&S��č�  D�  P &�DH�&	(�  !0(� ��Bɤ�7���@         �[��yr݋��LH�@H D�  @&$  H@� ���h $BHL��} $       k_���K4��4�RP%P%P��A($�J(�3H�a�JHY(�(	�U3H�T�IA	�~=��M8ܗn�5�1ֹ�:� :� :� :� :� :� :� :� :� :� :L>~ϑ:8c�s��s�tnptNttNttNu]���\��\��\��\��\����������\���':N�έ��:)�D�B�B���觞��4U��QT���~�[rㇴ~��@            �         ��    \���34���}U�M_6��1�}y��9�|H�o�       P                  F�K���]T�ǭ�L{E�k������|��S��Ub��_^]���<�M��^Ew���uwy�=��i��uڮwY���ig��F��a�/=o'�;go��m�ao<���/ �4�s�odл\w�����N���r�'e��<��sO=ju�;��>�         3�Y�ݶ��������n�����u�M_��1�}�����τ���2�W�Ӧ�ɥ�19��<[s���3w[�)�(��k����r,���r�s����_�9��Yώ��F�;B�3���Gg�и�ws@힆�.�]�s�]�̬�ꏫ�         ��b�f��U'|�n�����w*���[��>�\�I�w������  P@P                      �n�۟��u�Oŭ�K��-`lm��=7K��\c�u��G�G�G�G�G�G�G�l��:&':�:�:�:�:�:�:�G<�G<�d�]�]�]�]�]�]�]�]�]�
��B9�B9�B9�K6�����	9�B9���U�E��};����/�a|X_Ņ�a|X_Ņ���<��>\�^W�exY^W���exY^W���eyVW���K+�Z]���+���,����eyW�eyW�exY^��H��fE8^�z��      D�sacK��	D%P�!" PHH��J a"!*��J!1@�  HH� $k�:�JI����      "5Y��70>L��@� ���$  �0$   T&  
 	@�  k��Jf'w��p     N')�bc��     ��ID���  �B`  � �J�Dk��)�n�z��     )������� X     ���@ � L@  B`  � LHk�Zꪉu�^=N�    ���Lx� ( @  ,  !"&*&*��@��% UwV�"��3 P   ���k�Uj���G��     �S�����   �   ,&  D�T@�H �U�k���s�Sn�����    ����'����    �`��Ba   � ��WԷTՁ� &b��@ ��Y��Q\Sd[9��*�  P~�_T����`   -k2p���'�1@  @�U�j��n�h1  H�R�(� !"J$   
�  S_���L���[�   Wp>y�f�|h�Y"�0       � �(�  �%H$  �T& @ k��Zf'n�z݀  -�o�x��� L%A$   
     LI�  L ��   *� ��5���N݀��   -����{�<X `�@       ���	�-LJ  �%   "U k��Zf'n�z݀  �5����j����  @�   � ²=V"�y@ ��(  ��	(�  �_�ë(���z݀ 5b���4
        (  �(  ���	  L	�&�  D�n��ߏk� ��.,ݳ��@             ��@  D��  ��7��� ���LxX����     @�   �   � D�LI�
� `�   LV�{}�����e��E��P6           (   ,   P���"	!0��  L��v 
u��^L�-܃t      �       $B`&��b@ D�L ��  ��; ��]C�V�l�@�       @�   �   � ��wvի�-�̢@ D� $�@ �s�
j����� j�MYLh          P    X�c]ݪV���y�ID� ��%A��`/�p��x0  Eb�dF���մ�          @� 
Q  "DL�~=��1�q�y�<(     	�U1X�X�X�X�X�X�X��-�yVb��dƘ���i]5�   � D�b@ D�L"Poǹ����kb�?��                �.*�91���F�
  �@ D��@ D��{�@�����3�                  E��Le�[�� 
 H�I�(� #|=Π �̎ddc��                   �Y�e�{�� �	(	D���P b�95q���3h|�                   SPǌ�=s@� @ D����:�  X��|�W;?�dQ�-+�J �L���-�U�;*����m���].�v.�	�i�9��j�e-Ō��q��
v.mdm)��3��0���P��  ݬ�w,&:�  R`J�{�@     �52�+eB�Q5*���AA@     @P@Er\X���I�dX��"x�,dF�:c�  H�@oǹ�                     !M6�*���͈�K�gio�kj��󤏊�2#Lt�l�  �����                     ��{)�M�@Ƃ��DY�FMώk�8�B4Xȧr��  H�w�                    6.��oɚ
 b垙ɱ}��e;,/&Z*�96�-�  �w�                    �wl�9#  ���7���"Q�����"c������)�@�o���                    1�l�5׏~Y� ��뷑�# #i��L$Ǚ,S�c�`h��P                    H�_��ݫ���ͺ�E\����1�P i��L*k�2c/Y될�|=ޠ                     M��,FB��KJ    �{\O.b۸��2���7���                              a�mp��=���c.[����                               ac�0��b���ڏ�h                               (�����3�=� -���                            @Qj�Rf�U6�J*�
                             )[�`���fԗ�                            �,Dث�LTH�                             �` (�,�3�                             
)�5)����tW �                              X��tՐ(                             &MK)��5(                               (����(                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     ó29-W�˾��v�vv                              4z�<�t>�˨��3�u�lO��f�                             Y�z.{���=U��Q��zzC���iy���),W����=��                           ����{?L<o�b����7Wg�o���@�,l4�����                           ��[��~N�x�X�3���V���[�}	B9ml��_Z<_�                           g�g��o����闋��:��E�VJ��q?W,~מ�>�a�}                            ,�'����͝��ٗ�\���/1�^Fç�����@�                            >�x�f:w\h��[[                                                                                                                        -�T   (   
           7I,���. �z�Z�n��       ��?����� ���<w�� *�q��Q�~�/�{O�V�����\�E(���7��N�.�˫�7�;��F���G�zI�s|���wz����I�*R��OK�=_Pj��=u�=�ձ������8M�t/9�=M�!�>=�Q�X��[����+�����M��\�ca�u'���_D      ��agPFo���{��d��ã�e���|�W�c�Y�ky�OC�<��r�½㙫5�{/��o��_���$sx�ʷ��v��?q���6���g�n����[�3��������N;�j� �{��G��� �y{��qYj�����pޣ/�Y���d�~'�1�������N�S���x�x���w���;��      y>����t�,����ɥO3��M�g���]7��:�+�-��:�w�Q^V�W��;��?eQ�ze��n��Ҽ�}�i�<��'9���,l����x6o�%x��u�޵���{^��z����_l�<�[�Z�w�ǝz��i(!�8;����d�[ؙk�ݶnm�<�J�÷ޏ���Nק�@J       @      @k�}��V(@  @P@                                                                     �� 3       1@P` !03425#A"$p�����  �{cXƱ�c1c1c1c1c5C5c5c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1������������������������������������pf,%Ńqc1������Xư�3\�N�y���|<��V0��[��l>y��|:��ϟs�ê\b�������+�k��
�� ����;ײ������������������������3��T���g`ff��pu��$k	�F���$k	�F���$k	�F���$k	�F���$k	�F���$k	
���ԈƢCQ!���Hj$5�D��CQ!���Hj$5�D��CQ!���Hj$5�D��CQ!���Hj$5�D��CQ!���Hj$5�D��CQ!���Hj$5�D��CQ!���Hj$5QHjCoy̮r&#�jq}��˙�y��O���r򙊧��(?\��!R?�;J�/)����<R��X�%�I)w�a���K��3^yO�fF(����:a��f��m��&�I�L5�F�͓q��T%������b��6�|�Ș��F�QK2��m�����4O�ŲqI�'��vg��Ѧ���F��F���}�R�6k,�1?��b��ÊI�t��T�y�8�L$��l�qET�Fn\�
<��CԲi(�-���qБ8�F[�B)��S��4b�q�K�J����*
B�T>�;�a����$���*�S�PRT�S�;���|�j�9I8�<*p�p^R&���娎�n�U�Hٗh)L):D[��G9�Y)�B����v�q�����T��a�RSMכ�-ƊK�-��>e�U�J��H�Pu%!�N2��MD��):<�$�jRt;��%`e/��@��&�̞r)����\�#�NQ��`��1T����/)����(?yLU>�iA����<ˍ�����������4�%���4�����ZKCIhi-%���4�����ZKCIhi-%���Mi#qln-�ű��7����[�cqln-�ű��7����[�cqln-�ű��7����[�cqln-�ű��7����[�cqln-�ű��7����[�cqln-�ű��7������Cqln-�ű��7����[�cqln(�cqln��C~ͅ���aF�aF�aF�a^���jI�r�����m���.�}����uV.�W���p�}����q^�����?BY��	_'*�_/(gbY��_)r���U�><��ĳ���F2�[rn����ȅ�[��Q� (�������3�+�W��u]4�����r��y��G�m2�p�W*���q^��v>�����+��v%*G����^A�\�k��|����Q�J�_}j��d����vJ�)_'�����J�=՝��-_'���χD�FW��(�A]�B�Oq���a�WS�l���D�H�A��{N��v�����\{Yù�>�Qض��p��ǵVwV�q�Ez'Ȯ�t�:����ʢ��y�q�uT��s*�}�.�\E�a��d-�ӳ�2���vk�=�#��K�9;��C�0�#�C�0�#�0�#�0�"�A�ǦX��źR� �a�[���bE�+�c�E�����-МOY�-�V�u�.��u�!n���A�Z2�&�4s1��e�e��C(e��2�P�1���ŏ�4�+6�e�������
jf2�Q�a!nJ��D2�a2��5�a!��R0��B�а�6����2��h�����̅�4���l �d/�>�3�I/!������F{��!�[�e�'�%쟮��%7�2�up��W������]��\}�p�i�RL��]��\}�p��v"�{j�ʴy��	���֋��E�(���_m��2�#�#��հ��Z/�˱�\�!�b�E�-�eؖE�X�}��i�l-T]��m2텢�L�ah��.�Z-�kE�k�R-��#�MϷ�Tf}�ôO�N����$�_�j�w�]�K��Ij�߶L��۪�˶��?�n���ʊ��� ��N!G��Ii�v�ꂜZ���Օ; 35Q�t"�A�m]�:VY�nDDEڮ�M4���63�\}��n%�veI�D �q	$#e^d�j���Yr�����M.�����.��Rv���s]�	�������BkmEd�V}�#��??%Q��QbC��OL�6�� 8� g�%'�a� /��+��8�%�5-�3,إ�WfTQg⹗'masY�
���J�sJ�X��s2M9�&��B5���Ԇ���LPB���;&?�Ȅ�\~͛)֝S.0�G����uO9>s���iu#��!Ŷ�j(PJҢإ�$�E)qn)��}m�����B\K��$)D
K�K�JP"36 )AKi�%�ہT֌1@��Nh�i��7�#%��0G��[!�fkc1%�[sZط�jPn���W?gC�g�I�bś-SG�)�)��٬J��J��ݦ�i�
d�O�g}�F�Q(�����3i�v��"KiԼ�nnLz\M�eFz ��$�{G�)a�I�o<�s��?�l�ԑT缦ꓙU>z'3R��D�-M���;�aK�L�-";U���S�ҩ�"���ӄ�� <B�>��s�L�$��.3�oKf�RL.�=�7W�ҩ�9����ŏ\Z#"�5�
��}��ȭN7�;�r�PbK.��w��P�2l��0�bk�MN{gM����Lf*��(Vd=%l�2*�]�-mİU��?�	�}�ȅIi��"�n#�)�=E,7%�˗M�P��_�*hif��C�Jm�R��J�6MyO̧ɥE�S�M���R��g!^vC;|D�T��C[�mM�LDp+�
#i��Zs��!���i)MN��j��	@�K�)l"u9Pd����׈>�>&�-�t&�sM�P������l(21���'��+/��5=��U>4��<��M��G�~������b��m�a4�����:����l��d�y�0�k� ӿb'��럴����А�
�6�Ƣ%��}8{k�Қ]$�*�*h�w��bS����H%Ƀ"��:��(��iν.-K��ڃ�� w�GÿhN�?c��y�L��O��̨D`�é��S�8NS�RVN�Jv�22�
�u��ۯ���� l�"�R�d�Ty�ces�tOՊ��B�(��%HDX�k�뼥s���r���Oy�&;Y�-.ĪJ��u)3
�F'Q����y)��Rx�+�u��	s+�b�nK �jC/Ē߈$%���P�8��ԙp���j�9S����*��HbT�5�� �������6?�F�߈3/R�U��T(���=O�dBT�ĹR����誉)���}�3U��_�w�����zѫ�3�O��/��lW?gE�X�ӷƒ��*��H�&b���4|���r]ѩ�F��cDPv��5J���H�P�i��ű�\Ԛ==*JR��y��N�OB�b�C��i�q�1/GfB4Zx(�D�¤FfR#��[$@�(�F��m�<NM�GɁ��l9
E"I$�z;2���E�L��"32��O�{WI��Д��Tb31��C��,7��E�!:-<1$~����COL�%$�ޟ�� (         !1P 2@A0`"Q���� ?�Ye�Ye�Yl�[-��e��l�Ye�Yl�[-����?� MrH�&q3��L�g8���&q3��4d���2FH��4d���2FH�#$d���2FH�#$d��k�.���Į�����۟��F����8>�l�``5�p5�ƉC�5�[(Śـ��ف5O�#��8�����y��deC����ffJVffl23�C������.�N�{s�{|T{sd�.��j��F��j��F��k��F��k��F��k��F��k��F��k��F��k��F��k��F��`��l��� Y���Ex��~��Oñx��~2�� ��e⛮���<%�%^+����+�r����.�����}g����8s�GTp���%���ͨ|W�F]_�pL�A/�c�� 3       !PQ 01@R"A3#2Bap`����� ?��5ԫV���ګn�o��Vܭ�[r�9[r��r�9o��o��[r��m�ە�-���x�rr/r���^��Fe��������������M�M���y�x
8�1����]�h��4Wx�+�M�&��Ew�����]�h��4Qd����Q�U�?����W8����\����Us��q�U�7����W8ު��\�z��oUs��q�U�7����W8ު��\�z��oUs��q�U�7����O���WHP��
��4Pehp�S,�Z6�?��ʧ3�ˏ�n�֬�f]�� �28u�
(��:j�c�&̃��6�T8�6� �
f�&ۍB�x�Am6m��8�8��(��Bl�\h���BdW\~Лi4Fa�sl�R�.eOY��ս|C�� �6N�gm����w��ev=�l�j�A�A	���FZ�
�&�w�M�f����@�*Gڅ�I)��P�l�0�J�UT � b[M��{�84W���J��	Z�!,A�dS���[�Y��w�;l��T��v֚�s�-�+�%}�������W�J�	_a#?���R��%/��R��%/��R��%/츔���R��%/��R��%/��R�ˉK긔���K긔���K긔���K긌����긌����긌����긌����긌����긌��/���㊈�n�z�/���W�N�GYmQ55�Re�6rӈ��&���̾Ѳ2!Ҋ�����)��u<s�;��F}���G�
����D��t�E�@�G}��������(��CrQ�5��(��-��k��į,�� �Y4
#�:�es.�̓+�uM6�)���,��j<��MX"z�� a檪�K�UUUUUUUUUU�iZU�*�#�Ȫ����2ü�H,=�S�Xh|��$ ��$3���TIf�:U�0�;�C�Ed���B]�J=	7}�$�mWF+�5u����шɵ3��0�;���j�7E�f�t����t9>O�:��r���*��c�Yg7���yP�Z���C��sB|6�P��1�ӑ��ö�+��-L[��"�I������VUdyf &����үBb�j�e�)�j,8��qe�UG���s*e��*퐎\ʉ� ��	�&�<�Th[�L��/45���Q&�n	�.��R����Q����m|��v�w�e���O����Dv7�/�O'�3���Wd�n���_�2pi�P�Z�f"|�8�\��&/Qf[Y���')lW��W���E{���� �M�AJ#�
��;>����6����Z�@�����UTN����� @      !12"3AQ`aqr #@R��0B�4p��P���$Ccs����  ?���̳,�f+1Y��Vb����f+1Y��Vb����f+1Y��Vb����f+1Y��Vb����g+1Y��Vb����f+1Y��Vb����f+1Y��Vb����f+1Y��~2��Z� k��Etep���+�W�\"�Ep���+�W�\"�Ep���+�W�\5�\5�\5�\5�\5�\5�\5�\5�YE�dYE�p�p�E�dYE�dYE�dYE�\5�Yp�p�E�dYE�\5�\5{
�7���I��ԞѴ�P�|�k��_^���9�����Ub��D�գ��;k%���E��iD��KE>:�ɧ�ƇZ��_�׉+!7��l��Yo(�=�r�{�k��B���k�lϔ�诽�u_������F�~_��l�i��E� E��i,���;H�=���hŭ�[z�Y޷��S {�J������3�ѥ����y�ᆎ��hJ�3tp[ZU�cƁl��lDp+Ic�l����
/Rs?SW��"7������Q���'�J��3���TC`׾���t�chl��������V�a�=�-�P����B���/����hJs[����y�z�E��WQ�����M/qPL#��4,F6@�1�ylV֎�7�wD�,�m)U�E�H�RO$��;-Y-M��6G�x���6�i��C� �������p9U�?�L)��_gF���Lڈ��柣�A$�cED͎H�6��������F�� z!4:X���E9���'j�����R�)�s�{(��&��5�4 ���x<֒ڊ��D��REV��Z+����V�
~�J0Ҏ	�}1�CL���f����Z�����i��	���u��h�1�e��U��Mc���ĥ����[M- ���Y)��w"&��"4���E9���H��E9(hV�D��T����(�zH�F
M4�,���rn��c��V�R٪�ܭx�p�6֐	h��ZuÐ莏��Q��F�~_׶���|�iўh�⇴l�T���������;�w,�Yܳ�gr���;�w,�Yܳ�gr���;�g,�Y��9fr���3�g,�Y��9fr���3�g,�Y��9fr���3�g,�Y�����f+1Y��Vb����Y��9fr���3�g,�Y���fr���3�g,�Y��9fr���3�g-�۷�����6Gm;���N�zv�i�N�wm;���N��vӾ����wm;���N��vӻiݴ��wm;���V�m���X� -��61X�V+g���ó0X,?�Wh+�n�����k�u�Q�u����$S� ���=��o�7B�q)�=���7URjV�~��?�A�^;Wf��[IeA���.<����_����l_T9���YdR������C��,��Ni�׳]�r��b��i>!Z|L.��-�
�т�2��Z��o�ݛ'�I��>��x�[H͗*���#�Q��6O4��{5[p {J�0p��`�~}���r���;dr���S�#cl�>��O`�a��"�vi�-�Uf�1��A{��V�����Z(���+�����A�V��{uv<���h�og�8+��0ЪK�z���뫜�B��<ԫ��U���B˅B�[â�W.!\B�$�UYwGEe�����
�q
�~��~�x�-���h^�5��m[�� �^�������m�-�����U^��5Oı{��/�w�C�۔�B�k��.�����愄�!�E���6��S#��}��esMj���d �TZ�i�J@[Ͻw�R�?��a�fT�Ŧ�+C���wߏ���ʺ���oH��Wa�W�D����0=~�A=tԧ ��p�jjH��\��>��l���05\�d�z&��,���U�y�Q)o�Uv��(��̭�kt:.�m֕v�A�I�μ�l�=���˙�������Z��N܏ �e���k��5���9�%wB`�	�)�{�a�d���P�/=F��歒�#MC��^�2-���䭾��u[�َ�Uۻ�R���H�lv�������j�F�1x[HMj�G�ۿKSE��N\���y`�3=ؔ"�y������|���i��\n	��f�)j��f#�I}|5:7�G�lϑ�-5�� �w�C�\��4m[�9��H�(�rgG�T�,����p��k��(&��h�k�tVD��Վs���tDH��o
���*8'Hɪ�}��M��kz��!0�����@�Fg�cwUa�1��iT?k��*Qթ��"��B�6�eL��qZ87��o���@?�	�<<�4a�x��'��[��&V9�W�-ـy�>7'?�^����/�XM����s:��&�y
%X�����_�:'�Z���<N�����>!�A=E<���#0���*��S&E�^����^�lԱ⋴= ��<U�0CE���v��d���V� �	��䣛�	ސ���|!�F�J ��D��6M�s˨��L��}:����=����k�h�s��/�h�C�Sכ���+���{ps��s٨���TsQ���UK�C��>�ޥ�t�`��B�\�,f��I�z�e.�Bkk���+�&�$�4�~�Al�-��f�l�Q��t�[V�0��[Ы27�_���l|�T�uD�0������ESf���-+c�i�$����0�
��M�Y|myꋩjG�Q�qhBzn�Ql�Cڜ�2�
�й��(1�Zp�S�sw#@��L�)}:�����)�0�������8����4�E\3vGͥl�iƈH�H�}z�<��"�KgP�0�N�J��=�҇�'z}��J@GI�{�����BF��w�L��n>+~��Q�,�!�u��!��(��߅�M�u���E����#�]���:_�������A�+��T�>_�D?ue��̱����so��248x���� �08.�lDCfy+QFPd��z.�;$ݎ��'�c���#�����_�Ԑ��\�o�*���p\�؈�����%l�m����a��^�*��4P����y�V!m����M�y��M�ޚ�4A˃�^�<q� s�
�i��v$ ��?���� /      !1AQa `��0@Pq�������p�����  ?!��/R^��Iz��%�Kԗ�/R^��Iz��%�Kԗ�/R^��Iz��%�Kԗ�/RZ�Ƈ7����ߎ�,Ρ�ÆWP��~;�ߎ�w����~;�ߎ�w����~;�ߎ�w����z;�ߎ�w����~;�ߎ�w���~;�ގ�@� a��z;�ގ�R� Au���(��½;g��[�Z�''����Cdx4�=CՖ[�l���>�"D�?@��M�Z.�O_-Oi0�W��O��\��.  2#��I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�IĒx��/�nwþ��|;���wþ��|;���wþ��|;�&�S6u7�M�Sy��u7�M�Sy��u7�M�Sy��u7�M�S{���7�M�Sw���7}M�Su��u7}M�Sw���7}M�Sw���7����7}M�Su��u7]M�Su��u7]M�Sw���7}M�Sw��u7M�Sqԕe���\�'�s���~�Eu���f.�5�����LL���v=�Le�Il�?���*og��Ժ��rg�j0QvJ"I5H��A"���<�U�0�W�F�AaRx�H��x��p-�ڹ�0�LO/;4W$w�DseY�b�l;9bT\o	���g8MP�޴	/k� ��%`�i�f)�Z	��[�kE�>dJS"��EZ���������
b*<��T��a?�.O�W#��r�u'="�֤.��ޓ�����M�x�1��F �0�QL����9���4�U>�՜���Q��R�̂��r�$�#Zga�������+��K�5=�B�o`bRj���չn4�{u�O�fS����Ir�pϷ��^�pd b	�0@�C� �8&����*�/�f=�U'cqɎmƼW���R㸣��ȍ�w)�j7��5��TD��`$�U�d˓�M^d�F��^2P[���pM�R�fi�W�����h��!�[Rv/��+.FG+��-ƒ~$˞B��P��DL�&Dv$t=�(�ZFb�ʨ�	:�2�Ϊ���E�8ȵ E	T�S:�1t~vRf-٢��>��ֲ���x/�9NϿ	���?��Z�9M(��1�&>G�G(��.����wfIm!������������������G��UUUUUUUUUUUUU�����UUUU&�j�H����Ȅ"��q!.&��� A"��� � � �q� ��� ��XYTl8`� � � � � udF$AAAAAAAAAAAAAA��Ỳ�4^Y���0�h�=FP~(� Г6�r�����c_�.�Ȃ)>R���-�)��"���I7����˸3]�,�:��@���A" jƣ�(!�d���2g��c����(D8�%'�-�����2 �������I,3��NP�d0l�M�ܿ)`�3w�HG��"x�#�E$7/�&D�5Y҇�����O��\�7/�!��N=Q�rƯ��BC��?R�����<�Eb�:�O
e��lh�Rd��GlK?��S�ۅ$�����]�V�cr�����.ZR�4�n_�ʶ<-J�b$�S�掜Y����P�CR�G�r]�D�z�e��V|�C1ߎTh�	¯2x	,l�M�6�����v�=A6�O���4cBF��,y8F���@�0 @�ő"D>[!i��^��ޢь�^��ÿ��d=e�bэע=���cu�P�*zː�zR�cJ�����I��M:��X�z̣�Z�z�Y*4�ח�6E�m�#����(�d�4�F!���Л���4Y�CFD=|P�6�c�a`;x(hG��m�<�5ڣ�^$�P��l|m�h��~��d̘i��e��3�ȇ�d�5>���!O��ԉ����J��]��wn$��>I�a���MT��k4r�G$4ȑς�3D�*��H��Fh�$<`EJ�^��kQRx��*Z�v��\�j-���I��Vpg�DA���<$��S��HJ�I�j<�C�Ȝ9��d"�HQ�"�q�q�F��Ԩ$	�d,"��J�g\$DG!4��5`�{Oh�!��Ĥ���BB尛���FѰ ZؒV�X�˖�5r��W���r�v�%[���&��e[���cʷ-4��nZ��!��RD�A$�Zhf@	��Ie���J�N��.G<j�U�|���J��W|�����.,�S��O'� O-t$16�+�ˮ�p�� �A��IK,<�F)�lm������|��Yq�J�a��{�s̹Z��c�<���ƴj�6΁��'<�Q�"��Ȥ�#KNV�\}�]\�<�$�Af�cK:��<~F3bIV�4�;ȇ"�h�1��Qɴ`m~�,$�$؀HL����@d
��i���p�+��E���������5�<�%3z2:z���T(:����.�F���I��"���u����e�*��`za݉]H��x�����M=��!N�{�m�!���L! �Yb�;)a<L�&�C��-�U�HJ磍��`tm_��aQB��	&B�^�M��� ���x���&��Û ���9A�6n��&ьe��-�݉�� 6|�2T����LLM���|ɒ�@5��� ABh�#�5^p�k ��^��i&�i%9O�4�ʳ��6�<IK�;@�Hb�rM�!�}yo����6�`�Y
�D�j��'�@$�~֞��F�Z�M��^4�B�8Ƈ�@�M�J�$G�f��Ǡ�h�B�ZK ��y� 4�8�'62*�h���őA�|��h|�+5wcCʢ��Y��g�Z�q��FJ��3qA1%�cB��+f�]$%�w�%���__����&D8���%D%*��C��@!��eJ,�!E�YT!5k�L���2.�%�B*w_�XI{����v��B�Q��F�\MDP�.���v��S1wm3�dz)(�����E�����e
�L��b�Z
`Ɠ�TQ��!W��A.N�Tx|�I��ī͙~H�c�5�
;l�F=�}��P�HhVy�ڤ1x੖L��|!ʑ\=���h|�į���t��t�F��PM�t�TR���VP�E�l�"�!��J��TV�b[�X+�%Ж�i����1�_�Q�_#�*�%�"o���B��sXs��쌚2�	 �G���@���}؉fts����1"��q�E���9Cu��Oj�y��nY����CLN���bT���~��g�}3���Er���x',��'���吖Z���xJZl�Xڂz��~�i�����8T���i�M,�M�BG�+�:|?���U_$ᩂd`)Ģ�Kέ<WN�8�����d�����;�%�b��Ē�2¾ ��>C��T���d:��d)-oq�ٓJ�F��i$�QN��X��i��T�rh^����ǿ�	�@���+l�3&]��������̓2r����P�VZ���-�Jn����3��6|����%H��wM��C99\��'��A�v{�2U:�-��=W���VD���B�wG���^Z4:K2��
�M	���Q"P�Is�g
�����zK�.�#��P�ɤ>豢7K,�O�Юv�|�c(b�#<�ro���D��/��W&�D�����?�,~&��J�{-���M�)�Ϝ��l�toFhB-�S#-����2�ʴMiQc�EEG#I�jQ�N�PI���I$�%�4��1k��-P������b� �֫VvI��dW�b��������$r�� d������R����(���iD�Z
Z�� ''�&���E��V%	%e��g���ޜ��6���)U#�U�F���wXօ�����.Q1Q�d���$xe��ph�N��m2�c�����oI��6���3�+ԯwYq+ʯ�\CD�tU��AzB�/����      ��<��<��<�шt�C,�����	�,����w�<��<��<��u�0C �D (  �)� �?<��<��<��<`��4J0AB�@   L0���<��<��<�0���`   �"  d�0�0�0�'�2��<sM4���A 	0BW���<��<��<�4���;�<����?��0�O�#�� � � � � � � � ������� ��������ﾺ�(g����� >��>��� � ���������~� �,���K?6����,�����O������Ｕ��"���� �5�^5�>�� �v�?��~��������������<�����������������
��� � � � � � ���q�?� �,��,���<�ϴ��=�)��G      )q�Q��� � �1IA � � �0�0�g,;�,�s�0ˬs�s�0�82�<��<��>, �  H@ 1�0��0A@�|��<��<� @  @ �t  �HC0��0�I )��<��<�   �@ $0�0A�;�<��<�� @  A �6� @RC:�C(0� �O<��<��0�  H�   � +�0A@?���<��h0�  [@ �  ���0�0�� ��<�ϫ�p�0A _  � H ,0��0B��<��=�0g0�   @��  �E0�0��<��: 0���0     	@ �0��
|��<�p�0C0�@  O  �   C0�(0)��<���0�0�0   �  O@ 0����<��C�C0�  @0@ 	�   XC0�<�ʫA0�0�0A    B  940�P��Ο�A�0�0�     @ -�0  �C0���%��AA0�0�0@    6�$0�_�<s��A0�C0�  @!�� �C?<�� }�AC0�0�0    *� )$0���}���A�0C0�    @�U  �C��}��}��K$C,1� �0@   @ !��?��}��}��_�� � � � �:@A 0  @hq� D<�_}��}��}��}��}��}��O    <�����}��}��}��}��}��}��� @ +e   ��w�}��}��}��}��}��}��}d�  & �<��|��}��}��}��<��}��}�ۥ  @"` <��,�_������s��t���.� ��}��   �R<��<��,pÌ����<��<��>��8��K "A��<��<��<��<��<��<��<���V�6�� ��<��<��<��<��<��<��<��l��(��   /<��<��<��<��<��<��<��w�<���� <��<��<��<��<��<��<��<S_<�Ƽ�-  ��<��<��<��<��<��<��<�ռ����Ϯ���<��<��<��<��<��<��<��-����<��+<��<��<��<��<��<��<��<��n��<��6�0<��<��<��<��<��<��<��<��<��<��<�O���<��<��<��<��<��<��<��<��<��<��ٻ�<��<��<��<��<��<��<��<��<��<��<�� <�_<��<��<��<��<��<��<��<��<��<�˼� '��<��<��<��<��<��<��<��<��<��<�H)���<��<��<��<��<��<��<��<��<��"X�|��<��<��<��<��<��<��<��<��<��< 0���<��<��<��<��<��<��<��<��<��<��� �<��<��<��<��<��<��<��<��<��<�I�<��<��<��<��<��<��<��<��<��<��65W<��<��<��<��<��<��<��<��<��<��<�����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��>��<��<��<��<��<��<��<��<��<��<����<��<��<��<��<��<��<��<��<��<����<��<��<��<��<��<��<��<��<��<�������<��<��<��<��<��<��<��<��<��<�������<��<��<��<��<��<��<��<��<�>#N(��<��<��<��<��<��<��<��<��<��V��2��<��<��<��<��<��<��<��<��<��?S���� <��<��<��<��<��<��<��<��<��<����<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��8�4��<��<��7����|�8[߿���|�}�� �+l���m<��<��<J��HǬ}J$�t�2^���G���$�� t��<��<�1䰸��Ӭ�F����k'V����W��<��<�Ͼ��>��<�Ͼ��<��<��>�ϼ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<�� $         a0!1P@AQ`p���� ?�ei�QEQEQ��l6qn7����,�8�p�� �s=��L'RC�g�S)�'Uc���e1�,���D�c	���<3f�q��n7���q�� Q��o7����i��o7����i��m7�ͦ�y��o�p�j� ��_�M�=F�Z|zrA� Ђ� G��������bm�4#��9(��h){�A�
�Ј�掍 ����/&��G�ࢉz��;�=�V��;Q#��5�����:M�dQz=�� J�t�~<����Oqϧ�'�^�R�"�F�Q��j5F�Q��h4�A��h4�A��h4�A��k�(S��U)pD�n�?<&+���d&S�G�L���v'	�)1�ΔN��&�RtBs2�!>����_3(!t6<�|��2]-�ƹ�&S	�	��l}k��v.���k)��tNVl|ΘL'T�,��tN�Ba: �yΈ2sI��w>��ǌ��:&-�Ά���c:�\�yL)1�O�t�f�Ζ�gD�r���/�|�fO�B������b� $!9d�aI����X�)0d���Ɖ���Ɔ��Rt2~�Nf����!	�!Bd���Z1��푾/�!0��� �u����~ɋ��k������ۘ1�$�6���p��5*�%1��|����ƾ\�[��sR/̗�_���_3����~j��Q|������|T��)[2� �|��Dp_������/��� �!c�p���G��c�V��{�`)$��>�pz%� g�)K��e)JQqx�/�R�JOȹx�sp�L�K�8�'0D!B��!Bs	���O��� *         !1a0APQ@q����`p����� ?�S=��+�N�w��q�v��a�v�q�w�a�w�a�v�ϑg��}|�=|�q��8͐��>y�����K�	��cm��B�����rO^<���e1����}��;�|��w���;�|�(�_`��w��;�x��v���;Gh���w���;�h�������ZV�DDDDDDDDDD_����!�-}�8����g����l�mP��֛�ѡ�IǱ}�liBm��u݄C[�I����s����5�4��bZ}?b�V�c����XҐ�G��DsQ?�f����U_e
��Q�x6�j��]tpm��Rhi���sz� Ϛ�NQ)W���ؑM?����clj�����9�x+(�TC��i����r��оO����_�߬�s�o��a�t�B�����$�Ԝ������8=O�jU$� �� ���k�|��Q�
w�J)���h�����eѪOB�v��i�v��i�*��� � �Jl�M��m��롏�x=���OE)JR������)JR��)J)JR�E���0�7,�=)|Z\is�?&�|r-(������pPn^��n\�J,�7�Ɨ�3��u�����tC[ctk,�E�÷�X�.��E�ݍn	��3c�]e���5�?tC[�8�n7Nb�l.t��F"E���9��u�es���o������#���K���n���q�7�tI�o��u眥�O%�l)������*e���\)r��7�q�V<*.�_��n71�C�9⟎�p�����u{e9⋅�⼷��Fz�*\�R<�M���=_l�W+��mV(�CQ�qj1�ocK���uoEAM��4vT+Y��sϊ��"��(��(��(��M1aK���	~:m	ЬH�������K��|K��� ���4�$� a�~&��6�����Fn�c�X��#� ��?BL��3�=���ؔtG@�G���)Xg}�_#Hl�h��W�+�O�m�����n�
7CV�}H4�&�=r'q��m�h�h�6��i��bw��Ce�=���J"d���v�K��H��������J�I�Sf_�B�Tئ���(�n��X_ �b@ء9�k��_`ݡd_�O���˕	�j�-��|A'V��#�kz�7�)c��T����-&��9���|TҿC#u��%pc��� M��[��>~*h��r���'M�#����w��± ��)'����vկ^�m��,js��w�٣���!�?��v���S���|:���5#p�(�b�[E����ˑ�m�Q����?�������s�Y�kBM��F�Y'$Ђ1!���&��M�4%HM��l��9p�����.��Ȟ�C_cC�tf%����(�-��#�����7��|�Ɛ�����'4.iP����d4p��iV��H�����n��Bz]��eL{"���s�_�� .      !1A0Qaq @�`���Pѱ��တ���  ?�};��N�wӾ���};��N�wӾ���};��N�wӾ���}��
w��c��Yqq1��GP�"��s����s���s��q��Y�s��y�Ӝ�8��l�!I��X�b��� y���X��m������i�)�k�yZ�����yzJ�e��zǦ�bz��w�	s_^����T��Ԧb�qߧ���_ۜ����~���"X�:@Yf4{�M놼uyT�w��;����Yۘ�P�6}��R�o��_ ��� F:�i����rXp9z�����7�s~kͳ���2��/��ڥ��j����}���o5�2�˗.\�r�˗.\�r�˗.\�p�m�C�y}8_�|.\Y��|.\�|/�r�gY���\�u/2��_yr���/��˗.���.��x�j�'	�i�S�yO)�<���S�yO)�<���S�yO)�<��0K�s�9�<��s�y�9�<��s�y�9�<������ez�����������t����s�y�z�)�kໃ_	[�V��Z�۝AS�>޵�kZֵ�kZֵ�kU$F4��$c B�!C��Z�1kZֵ�� J������[ZֽkZ�ֵGCr����H8��h�����!6Z��S{lH�溚�g���+s_�}&��� �P�4B��?������-N��l�������B�o�D�������%u.(����-4ߘ���۵"2�/�8 2\W@��:�E��Po�$)v�5���a��˴�f.��e�W�
��� ��{�<�Y�t8���7���n�Q�/�Oπ�ig�u�(�����n�ŧ�1�H_
(������{�7 k��%,]������L�j�4cu�e~Ots�>�v�	�_���|0�4����[�vꪦ��N�^.a&mt�\KQ�/bϽ%��'�Ä�hR�2k� "��2�H����F��*��7T���-����V z�� �.�Y��-�L	t;()�MN�iE��C��N�^$ј�@�-~��Q�\�K!E��RrA�W�2�ĥ�SYK�v���8d�]�@������ �|2�	nڛ�4�?R���?>N:&��}��"�h֑��N�{��c���=�!�.vB���(���VᤤK����2�u��=-�sK0�3zD���K�e�
W�_j���ȴ@x;�f,�ՎM�(>�3��f`=F�t�	�uɠ�iSPT�u�Py���ipJ���ۡ�O]q�L���(83DK�./C�1E�m�c�}�n�K�u��7�d���b-�-�S�R*�����[�;�*^:N�u�C:���U5�L�	M
sZ�\ UCua? L!��6�a �5�M�p�,Y4_sޟP�t�
�� �:�y�$ �
Ωx�i�͓hp�4ϔ��
�m(��R�%8��Q�+�tF�]xp�㦒����������/�f�C���|�_�����i�4�A�g��6�5u����7p�+���ŪuN�ϤUr46�g[��4��x2�a448r-�p�d��!B�!Ehwxn���	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�I�I�I�I�I�I�I�I�I�I�	�  � � � � ��� �ʿp?��S��A>>!>!?�������m���}VW�x�B_ Y�I��	�<'���xO	�<'���,M�x����>�<=?NJJ�xpVW��g���)��)�S��N
tࠫeݧ���)�S��xC���D)3��$a��� � �G.�5�l�I�JJp�W�YYYZ��_��)))++�W��II��S��I��IIOV�)�S���RRW��I^��V�_@��-��� ��R�J�*T�R�J�*T��@����*T�R�J�*T�^��*T�R�J�+��T�R�J�*Vx+��T�R�J�*T�R�J�*T�R�ʕ�-��p*u�[w~�щO��o3F����oO�}���#�z�Lm�ɯE�:J�9��+�?t�k�n�H�����5�Ǻ8�/��}���/F�g���u*W�^ƥq�は�Ě��o7�o�u�ߥ����C}�����o��>���?t�\%/�}%����������ͮm�t������y�����p�m�SO�~F������\f�*ܢ~���6�V����SQ�4AQl\�׉���t�i)��1>��Ꙣ�E:ͮ�ƀ�>������dЈ�i�'�@@&�w�,!����~���=��v�ߴй���:q�KM8@���WW���pY=����1�+�kZA0J:JNA�
�i�F�[pL�[Ԁe�yߺ{+�����f$I�)�Ԏ��<o��Y����m�����n]�ȋ���ױִa��P��9��/��8�P\>�c��=x��ϾC��_1����םp�\D�xcѷ�Ϥ���~��כa���{^��y�3}8�����y���Q���oɮC����ט�\�L�o�_�߾�は0:�H������ez�x�k��4b\��W��J� &/�s+���^X;ye�����7�$`
-���	�0�>��8ya]�-�nP�TH���M���T�/��`���b��PS�ɮv�UqڣA�lO�r�C��0C�+�~�m޼4?��6�~��>��9c�_�J�x�r��.g�\6�iK���'S���,�7�I� �����h@7j"�=�Ȭ�z0_˜/��1��OǠW�m�Ӌ<�^B/_E����'���Ip���_��`�/PZ�&��M�O��ަJ}���W@ ���%�
�<�48��ZOh�k~�
LEVi+�K�1M�'W/X�_������)"��_��6_X����D�����K��7�'E�l��vUԚ�j7	ߋ��o��:~Z	NgDM��H� �"�}w�x����X����Q-�E��<�����x���ʎ�gB-���N��;�ﳾ�%��/ﱻ�X����M�����Ӄ6�������v��hT�α���Q�<J]� ��٠l͞�M}�r�}T*�CL���=S�#��i�y]��Pu&h�3�~Ƹo�/kR"����;k��:�p9��]#��YL%f#91�x��y �x�:�M� �BR\]a���� ��>ov��U��GF3�������b��vX�� 0��G5����d���9I��Ђ8PB����C�Ej��x�R4�Eb��������D5���*�����:M'xqy�C�KU.;D5�m��vON4�����L���84�ޡ �ـ�Z� �%9�jE�,�o�C��5+��cT�����_����-�b�e�����̺ e	�Jt���Md���:���9#F�Nf~�B�/�̵.jEA7����9�K���6�{��
v�+���d��уy􀤋S��:=Kw�ո���[� hp_Q��:�β�W%����S����˜�
s���(��oh�!�
���י_͸3�@�`�.�DD;F�uF����M�)R}a[�9^q*{�4���b�W���x��_���a��<j�1SW��4��_܈�/��C�ۍ(Y%j}��(�o��F��)bÿ�����"#IO��4���S��l�v�^և�h�D@���#��#��㑻y��\��N��uO�@��J6�Y��a���@��^?�eem�PU�@Rp.�RG�*�dʙ%����;�o�ϝ����P[x�B)Nl�%4��g��:�!�w�W��B�N��3+�d���7&o<6�.�S��V��),����P���BY�'�K���,b!_���c*._M8�*�i���6w�A4~���\w�R�`T:��� L���PSFY��L,��������A"��^Q�Z�8�[��H �ҥQ�u ��k��ϣS���P��Kg֢-N��~�������n�n�Il�+� �a��e�Og��%ƥ�ѡ�����T�Q��Y�M�ԃ��қ��F^v8����R��/�kA�u��ө. �1� �Ƹa��)�uW�{��u6k4���-U�x�~_�����x�Ե��݊���7?q������i����U����}�`m@(�Y�����F�ܻv���u�9*[o�N��5��crViCZA�08x�ေi��� �Q=O�S՝��&�������D������ZPqih_�Btr�,L���'�d�(G@:=���l0_@%�5�:� ��� ��ԛ|[R��J�P��F��q��ӧgg�r|.*o�;�ܣ>"���>�3��u� q�J_n���~��M:[��l�ѵڦ�J�7!aZ�� ��N'*v��馝�P[̏�/�{v�X�qgW��pPЄi��b廨��>�tM��2=�}��l���c+���	t��0�A�]He ���V�D�ݙ^�0`��}��dCXnܔTL��H�j�b�qK_`AЀp���   �8��q�E�63o3�>c#�S/��e�é�yެ�i��:���(�tc��{�HmD�=ݗ���u
gy,���A�E-ެ��BYnZ���& �M��z��Q�8��i��E����&�7Hޭ�� ��	��!�D�g��T�c ı��ol�R�C&�؜�4����A��~��� U��� p@D�7���?a��;/�n�� �d��=mY��V�A��#�6��C�f|wG(�0����Ja�ѧ�� t��c��@u���]%������~��ѧK��8W�>���U)����v�J�%O����;F����]&�ؖNwa-�4!X����yScv��+�cF��{_��-��v`�Ԃ���skɋ��9z=N�5�EK`���:���0\��աRY$��6�i2��}��Q�� PY[���Ce�+�0���U��]
vMz*67u�� c�J�cK�`P��>��(�)����E����p�1	#V�b���2�ٓ��ن�$K��^�ѕ�f*/x3�r׳YTy(��@��T��t���t����w#�Fc�3��]���~�+���<%�q'�x�]@��ݷ�LN�(Ymb�z=�.�����@&��wa5��h�#��4[�C��EỀ�S+�#�t��5M���&�Rë\���Dcyz�n��)�BƀF?�� Q�$�/�;�ŭ]J	\�Ͷ�i� c�S�q1��[Aӿ�j�vi�G��a��]]f���tO��pT���aDރA)o,�e�m�Us�uh˿ q��@��r�n
0�6���  ��B6c�`Z��2������j�o�w6
��a���A�90������ǘ�)�l��i�^�4ѼQr᫜k��A���Fa}��Q�-��t�ku��xS�:1	��來{��oqK}	ʵ�DĽ�@�� ����i����*��r��P9 ������M�ٺ�Fk��_x���Yi����e�*t�L�M�/����^^' ����c��W�7��  PGN(�@s0�Ր�nq:�'�,1�ś>���1� ��t�+��ϴ��|�D�n�HҢ�@���hc�zS'�m�x!��Pe��|��L*�����β]��Uї���b����V�ǢB_w[�w��Lo����'����z�jJ)UaZ�0�cH�u�P�i��Ϝ��8�8��ϟ�8�0�R�5S|`w�@B�[��!9�[����������X�S����U�_2��_��I4��d7Q�E���|5�����N�>�ëMr� P�� Ȑ� �6��w�J@]� ��[����A��}�6��փ/����k���j:�V�6�����N�\-Ž��� sF��T;�by�N�Eh�Ǥ?�����	p.��L�Y�$������;u����_C®v�t�^��߳	�N�B&j
���^sZ���v�֨ؒ��j{���h�
�K�]�i��01�y��rv��1�@m\j�r�WWԄ`B��V"f�<�5ݴ��� ,��\��r�d�pS"a��[�.�*� �� �Z̖z�v���jܓ������3���<Jmu\��Z���zA�0���x}zAU�o0�f��@ؾ�/���N�Gy������ ����z�l�G ��O��¯j����ŗ�7 r���|��A<��.���j��03����� d�6lՈ��"a#�J��Bhr���H�@/�$/�`S��ʤ0tuAZU��P��t�_���D������}��;C��F�v� ;<5>9�8�͡_��B�]��$qXd��}��G���E ��/JF��m�:��x�P.�/��o-/�)��cF������r���~**-���}���S��=8�­T <�����.��Ï�;]�y0:�%t��h���&aҗ�}��Y��W=����8K"�a�|�H2�k5¹�ZQ�]?��/w���*��1KTt� �fo�͓�Ƽ�-h�#Fp[u:Q�&�=���v� �G��
```

### `src/flows/rewards/assets/kyc-demo/kyc-8.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��             ��           ��    �9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�9�玃�:x�g���                                bH                                 ��  	�)�                               q�US��Kj��^�      +^mYU����E�L����{N��/��yݳ����,ު����w�|-���,ZՏ1p�O�q�|���s�҅�Z�(���           ��a�W,
      $����W+o�v��Uz�����t�������Bl
w���1��0+�OO����>r�b�Ǩ��8�?gI�w�Eq�W"ѧ�;��@         ���        � `J � 	�0�0��(          a���                                30f�"@                              0"c2bF������CkP��6��CkP��6��CkP��6��CkP��6��CkP��6��CkP��6��CkP��6��CkP��6��CkP��6��CkP��H���  N"&�J�J�J�J�J�J�J�J�J�J�J�J�J�J�J�J�J�J�FQ��� � �                           b�b2X �00 �I
                       ��2�:s3&sc���3��h�<wo�ʺ�y|����غ�'�W��g�5�                       ={5�c���5�M�[Vrz;�<�zrx96-RG�����ɣ�2@h                       ={5�c���5�M�R"(� 	H�H$� H��LP@@               g�f�c,r6������k�a�����,�C���[E\5Wl�ˎ@�l��/��zf���[:U�Qޚd��vΒ��-x�E�+ܒ��S�)�Nxf:               3׳\��9 ��\�خآ��k��/}�iN�בU�]1��NȪgg]�l
գ���d��IS�6��l)��&ҹ��+ۻ�Um��Ƽ��h              ���匱��L�&�          

                ���,e�F�"`�16     R*@        �       T�� ���,e�F�"`��#�讱���<�]��n��.�@���4�oM�#K{��7��ni������]���^�5+kP��6��CkP��6��CkH��&�6x����חnt�M�%��74��#sH��74��#sLI:���o��9zrz�j��9 ���K#�ӄ��쳞<�Iw̎�広�=1���ZŒ���2����s�������N�����������V3(����9.ߢ�$��d\YYYYYYYtzf�t��cV�t�V�r�X�l��1`      P J P@       &0@P      @Bc-{5�ᑰ Dd5�Y�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�1�R����2�#`                               �nc��                                3                                                                      ę"T         A($ I���R$   "@��          |��̱ٺ��K|P�I�Wr��Nν�K��/��MA�t��dV8)�M�;�Ϳ:�*�����̮Gk����ƨ��{c��ϟ�7E|(�t������k����ד�_�u�;���Kҏ7���O+S�<Lu;��:������=���߲x���z|�\��v(f�       	�>i{��J���̖�E�R,�Ro���D�G��x-u�9��$�=t𮟎�@K�W�m*�C�s���p�U|G#���3���|�>�Z�� GK�l�y}��6�|�'g���yze��c����4�O�$��:��^�;��=�x{��A�v�^�:p�N����ƻ0y:�        	�	�� J��ѩ�"Bq��!0b`J� 8�` D�J!*�3B��               	��               @         �bJ(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(��Z�3  1�`@  @                      e�9@(r�ě!��w'�XNY�s������0���u�]�Y����rz�                     e�P
�1��+�o�?�Q������o�ɺ��3v����x�WÙ�@�]��O_���                      �,r�P��                             I9c���1                            H�"H  "@                                                                                                                                                                                                                                          I	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	� 2���i�U}�e!v��RWqH]�!w��RqH]�!w��RqH]�!w��RqH]�!w��RqH]�!w��RqH]�!w��RqH]�!w��RqH]�!w��RqH]�!w��RqH�~/ʼ� [��1�\/|K��(                             ��>�D���ײ��                              r����,                                �                                                                                   ����Y�M                        %�ߩ�x���yY���=�y���c��r�|����cvA��`                       C����{}���w��y5����c�=_'�Ӕ��G/׬�D5��2�ГG�	�ۗ�����4                       9]_&����:Zh��*�ˉ�&O6���7#׿N����_Y�@����^�^�b�� �p                        �'|8~k����J 	�	�y.�~��zu������\��l�����                        <^�Y�����Y9ڵ��̴�vݱ�L`�V�r�����?���_��y�i�s���b�p�                         +\���������9x��/'�)��`�o�O�z5V�t����<۰x���K��ה1�                       z�T�����ǧ���d���f�o�k�=�fzW�6�ב��9��6��^�?���u�>��ƀ                       �7#~~3������sמ��_,v��=Q���g�(/�g�WEA �                          @P                                                                                       �>�ʮ���+�w����H�C|��w_"�/���b}���d|c��JQ<��c���_��
����j� �[�������ym:Ϟَ�{3U1-�g��(]2����~��f���s/�'(�82֪z�
��-�M���7�����c�9�C      �}�.�|����Ϲ�I̦��UOw����V�'�;_@�G3���V�[��$��tG/������>2U~���%����Qo\�9<ߠ�R>��ZO��c����)�KE��ܸWk>wp�A[w}�T�X��B����S�ɺy�g���+8w�-ie�����;?.��+1�9�[�k+��};�XE�             L��F,�,�,�,�,�,�,�,�,�,�,�,�,�,�,���                  	��D�           �                   ��D�?��&>>���B>��|������K#���ϔt��Ŝ>I|;�_�����.- �˗�c� ��W��0̌3���                  �H���m�-�O���n�#��ߐ���Tn5��w�>َ_��8�d�_4�~����σ��֯��Ċ��?G+��� ���S������'�W;B��(                  xg�j_��;�>3��x����ȯ���j�}��>5�P|���A���u��   ���w�C���<,
                  �3�,�J���(�(�(�(�(�(��X                                            33x4��U�a�rGY�g$u���rGY�g$u���rGY�g$u���rGY�g$u���rGY�g$u���rGY�g$u���rGY�g$u���rGY�g$u���rGY�g$u���r�m�a��  ���?=&�                          	�������  _S��(:         	   
L� L�L          OO���_x��  <<��/�p>l         T-�Z�R��� ���=����^��|��ܟ2���W=��a����P��}§��y{u�o��P����8�[h�  <p        ������?c@ 3������`        �b����/�j������-�HT�:ϟ*�o�=o�s�L�}i�P�ޜg7�c�k�~/�=�}[{*-�c�8        ��t��x��� /�����            P               >g[�}���  �'s��:Z;����=c���#�<�X�=c���#�<�X�=c���#�<�X�=c���#�<�X�=c���#�<�X�=c���#�<�X�=c���#�<�X�=c���#�<�X�=c���#�<�X�=�t�v���@�t                                �  }�SnVl���+8�,ⰳ���+8�,ⰳ���+8�,ⰳ���+8�,ⰳ���+8�,ⰳ���+8�,ⰳ���+8�,ⰳ���+8�,ⰳ���+8�,ⰳ���+1g���ZM�  +�՜                             0���%�  b�X��       4��h>����͆����S�Y.l5G��+k9�i�kϔni�^����V�����G�>�[Z��       �g�p  �=b�        �}G����[�?���/�C��r���C�p+mP�����ϡ
� �Q:�g+���i���{�g�u��I�۟��l��8� O���H        +z�g  X��,�        �  �	�0  �	� � 
��NoJ$@       �g�p  ��h                          	F5��/�X  O7�*�,���j�,b�����+��,b�����+��,b�����+��,b�����+��,b�����+��,b�����+��,b�����+��,b�����+��,b�����+���h����                                                                     ��	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	�	��� 7      !01` 2345@"6P#$A�%p�D���  ̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔3%�C2P̔2N��/?L���K��%�����^�q�2�	�)?�2d���e�i�!2c�?�d��m�����ڍ숳�VZ7��Y\O�ȍ�����S?�W���pvm�$�n�)/!U�Z���97O�q3X��������u�,p���U����6+�"SU�1!i%�V�m���Y̐��;ȨrB���S�"�n4�6T����l��:턇NB�d���yW�H��#�e�T��"U���NE��Ȭz���r�"C5�R� �� �M7?Y�7�H�˯R�$F��M̥Ay�M`���:x��\V&7!bY��֧�*[d�g��i
m�骾�k�,>�Y�����|�����3e�OD��}���5����K�h�]C��&�M|�v�
D�s�$@�%Γ6�m�u1��3k��!���T���A!$��c)LGj:��I&j;o�fJQQ+[H[,��z3R�Iu�YCb2R�a�EDd�l4�SS����T��6"�;�5�W1!LW�O�jJRD����� ��� ���� Ye�LZ��F#mn��Ѥ�䖛RC��gd8�!.�0w��f���,�o�#�g�^~��h�q��q)���H�:f��CJ�4�_
�b�ogQ��)y��m.�#��SQ�N.T���Z���M%���KD�Rҝeq����C-�m���o����y�d�������4���g�iR�Gc���R��:a�$�h���*�����Jy�l��6
>C��ܕJ%� .^~��ќ��lGXQ����L�-�l���k~|���Ŕ!B���d�S�
F$�5��Q�y�W��(�j���i��1��H��Ẃl�J�W�j�t�c%l�Pe4�$dU�bL��^�� ���o�h�mCC��W	�U��$���7̃�D����O[�řR�Rj[�Y�q��X}�_7�g����+r)�� Fr�9^k��Z[�A�����zї9h��b9�UQ�L���o����2#)������{)PJI%�}��If�Cb��>�Z8�!)���f�����㸇w�e������ ���K����܏�/?}ג�Nk��/��H�#t��7H�#t��;�G�G%$�Y�C�p%�^��xH(�A����4ϝ� �*/��23
3Kn�l����(�f�n����/�$�O�^~��MĚL3N+	����da20�L�&F ��G��lCa��l6؂� I)e����JW	؆�6!��lCb؆�6!��lCb؆�6!��q�/��kp�؆�6!��lCb؆�6!��lCb؂�P���������dG���f
3\�iI�FiD�!�~!$m��������y�d��2^~�?0^~�2�/?Lm���!�F��� �r����(@��y<I#5� ���L9n��Z<���b���4��##Z��̒IRIH%�F8�#���b"4�$Ү�_4��Z6��D��n	_g;��E��_�����̈w��t�$�n����$v�@����1����țֈE%�UX"�T����˝��D�Pҥ=2B��Cur�j���ؙ<�A�юlJg���{�<2­BdY?"�[,�7/��?�m�r\E|Gb$J��RyRV�D^�f�I�L����iB'��D���|�\�6���>�� "W����WiJ����F�����Xa�J�s�(an����5q0ڕ�,�
���J�pb6��i������~���n����ƶ��"M�sl0dJ&���<g>�иk�����
�|�_tO������Կd����ILEn��e�p-����W|������9�_t�����_S/�?ȕ���%�|��2Wʋ���@��W�B4)��%&��~g�l�r3l�t��H�mgb��l�����������)鐞bB���5��J�ҵ=��.X����K�s+�rDɢ�3V��o"tԠ��K�$g_N�$�%w���%�a��� #�%|L���&1TI#4�-�}�4���>�1[����$�s��n).In�b2B�\�}�=�k���Ƈ�]Z�fc����;�;�;�<�wg
7�n�r#<����;�N�����������5P����� q��n7���q��n7���q��n7���q��n7���q��n7���q��n7���q��n7���q��n7���q��n7���q��n7� �����{�$��r�8��T�C���
LՔi$�j\׉�KS�L5�R��-O�s]rT�JC�Ks��R�I/>��4kS,H[�%oI���Q)�[h��ߙ%���JK��CD�7�i���M
7�=��q8���M ˊl�,�F7#�w��$-�7IȤ�G���Sz\��Ki�B���T4�u$h�mPq��v�1b/�eƝu�c1�o<��I�ܤ?;��ek�MJ���%,�G��� �Bu�E\��Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw�Gxtw���$8˭��I5Z��%	AzIIJ���0��Ly��M#�ӡ�?:��ǽ1g���p�1=�r"L8\M� ��Ȃ�4�s6�8�I�@�4@�Ht��G�^��%:�T��%���椤��*`T�T7?~:�^���!)e��!iI$�MhHT���
}����ZR�RF��sBOe$�O���6Q���=�R�AR����.N�e�avnI��=�܌�&}}Ӥ���nϼfD9�5��.dcA#���A��'�/#-Ң�@�D9�j�\�X����Q����K��3�{?�i	�yi�N2B[B<4Gqd��i(�VN�(�j�Oe�^������j><1O#�])<Lv}$�g�5$��� ����\LZ�T�JI�t�ר�B��]ޅQn��5)(%Md�D��T����Km����T�B-e��߄���8� ό{=���!</-��"Kh��R�6�������v2�_<�ֈV� �&0��R�SQ�4��A�Oy��a't0�aO����ۏ�~$�&;�M��G��Rwd,�x�,"$tI�IQ������.Ǖ��b�i��+�k.$q��(&3��Gl�$��[�@�R�ɴGG
=�p�����L2�ix*a
[�i&��^��ٚ��&#�
"H-�ؿՅ� �	����U�V���JfjaXX�}�e�p�L���~����Xu�9Uq���G5�Z��Ʈ�=,ÙY���u+I~��J�x�E�ӱZ��-)aC����B���o8�2�A��G�v��~��=$���Oh��U�D��y-��b����m�XlV{D���t���ݦT�7�+�ڞ��g�[r��.$K�p� !�cx��[>�2�*��u*I�7./R����	��I�*�eJjϛ{>�e��+� I~\{h�M��t����᧮'�M��t������R���=��������f]����}�+^:����fjZ
XVU��\jWV�y��N�u/P]Gr3�iԿa���-��wami}J�_�gMV�#R���=��G��� xː�R̹�H��Z�?۰�,]�:�k4���Ib�P�i{,QM_��mσWq#2�\[��RѱQNiF�[�:��4��\�T).�$�uܿ�W� x��V���v/c�Ƚ�ӟ�uKm�M���4�R�W�YQ5��\A�MI+\�f]���O<��3���'�I������Aq�Yi���]s3d���V�NW2嵅{QW���-]�x��b�����뙛%5̦�C��H�U��]S�V5��Ɲ=�5�YF���h~��*ؒ议f�4��f�+��j}s6-��"lF��a�ǌ�I�4�K��]���ј��Z��pb�t�j\JR�Ϧ�b�Ы�6���VD�DJ�aIr��-��e�iu�͒�s.[M���X���k�f�F�B�y�)�a��O��b��aQ��ӕ�8�s.[+�r�;\��FD���**Xi1�E����n����V�o��6AD��Ip��IZ55�����Z�Uڊkvf3'X��ys5E`��j�=�ų��U�9Yښ�mx��;�}.5�'%������K��7�P0�Y�q+��2�ftw���)�q-�Η��� Y)im��ikp�4���۫�r�U��v���G��}�K5�N���/�"�*!W-	q��J���5"���cO�]m��h�伴�e�����HM"����kA_ʵ�a�֢�Sj4tÑS"e��a�_��{'����3W�� �.�I)/�H��B��&k1M�?]q����O�o�T
�����[��ة�N��x�핳��4TB�Y�W����ն,���?�˱��ڡ�zE�L��ɯ�:�,�!�M?N���:���m{AB��5�(�J��r׬�5lY2DH����z=���&J���Ux:���4���Ά݇y��\��?���3�q��n7���q��� �!RB�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�B�H	Q+�3ؖ�R���(�r�=���<	�#�>�����	�^K~-,�}z��Zh6�n��m�m�]
߂B��{PKf\ɱ�eG㘕*z]D3�+#ܯ&?2OQ)�k7f�����*����;yP��!/@����?2?��'���M��}4o�vI��E6|�I�q葥�[���z{���&��4�į�\�!Y�=0�k�����Z���f�ZF�lU=rt�ė�0���sL}'�F��$|?�q��n��34�e&L�qfWG~U�Ȳ�홓i:YyY$�[B��UzӋ��J�S{!Tܤi�gL[t�R��!�A&��n"����x]/P:�����9�4�N5�#yx>HF��$�>����H-���<�%�үG!J"ؼ$�Gr9
�B�!C���P�(r9
�B�!C���P�(r9
�B�!C���P�(r9
�B�!C���P�(r9
�B�!C���P�(r9
�B�!C���P�(r9
�B�!C���P�(r9
�B�!C���P�(r9
�B�!C���P�(r9
�B�G	I$���^i�������WC��q]+��t8����WC��q]+��t8����WC��q]+��t8����WC��q]+��t8����WC��q]+��t8����WC��q]+��t8����WC��q]+��t8����WC��q]+��t8����WC��q]+��t8����WC��gˎ}�-�+Y6�VN�e��,�s�Z\o��3Tt���G)$���?�e��������![����~C3�U5.z�=��1�u4�Q��JJ	��x)hI��	R^&"�ڪt)(Je�RЃ�#��I#����P��-�u���-2c�JZ8�d�+��jJ����)�F��G�I�(����߭�,���#��� :��Z�����)WO�#���xXi������i]=S
|�i~�K�#;��R�US�c��-}+3ih�J�4)8��mWu:�ZkQZ���智��'y�E�.{�y�tH�ϞM/�� �֮���������[�Y}w�Ge�l��i��j�y���H�["}��z��W.�*U{5Y*e0��*=�lmfIԬ��#&�ҥS�!hӚ]�E{��h������5+�8z�S6�*��?3M�gh�}9%M\��i��X��a��4v]��SE�V�h�q?�[����-~ܧ��(�"��|/��o��ߥ{�?�T~�x��؃%L9��Ҕ��e,1�ʈ̶ɻh�*�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�h2�]�˴v�.�e��A�jͬ�#1� O�� (          !P01"@A��BQ�� ?�&K��Ό͋x���[�Q�qܢ��~�I�3��wN��#;�fe�Or�oF��՝����Ȍ�Q�-Oo2O7��"�O���/b�6K�&^�c8�&Y��}䌣F�~Jܗ��ؽ��� Bel!�������w��!���4�f��&Pڈ���Mꋵ��>Σł�<2��buI)B�ӿ�%hz�H�"��sYh��𘪥�.���g���u{�B�b��#Ӌ(�����!`ɋ�� ��5�R�0-/�Z_ܯ:�����EQEQEQEQEQEQEQEQEQ_��� 3       QR!1P "@A#023`pq��Ba�� ?� �I9��*t�#�?R�PS\���R����x�_/�� � ��AAAI���AA@�R�W���!�]B�I$�IO	$�I$�I$����I$�I$�{��A����)�/�EI(SJ-4�,�}ô{�]3R!w�tF�VT�$�Sh�+kz$�%-��Sw�3�;ġQT�j�Q
�(H/"�Q�	W�P�b�.y��Tm|�"���f Z��3%+(��|I=ʲJ�I$�t��gAAAAAAAAAA���:�R<]Q.!\���'1(R�uB<+�iXR���?�ᯟC�����a�v��q��R��uK�,{w��uq�}�ҵ�T�z#g�*�z����L![�R@�'ڥi	�/AyI�/���⧵ҵ�ШXQjB��-K��i���?�����'�_D��}u�TN*Unf�s0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cS0cQ-�/��"�����8i�;5��a���:����?�~��]DQ�q�ƈ�����ĳWr���"���Wu>�J�Y�£��*0�%�(o�U�cA�)Fa��MM�w�l�)uQ>������οY�պ��*��r��-��B ��/�STUx��u�A�M�n� �[*UT�|G��ߙ}O����%>)oSR{��]�a���{I>H�Ҫ�G��e�INeVWi�0�`;��wi���ݦ�Lv��0�`;��wi���ݦ�Lv��0�`;��wi���ݦ�Lv��0�`;��wi���ݦ�Lv��0�`;��wi���ݢY�U�X��)5s����� N    !13"AQ25aq��#0@B`� Rrs����CPS�����4b��$���Dcp����  ?�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z�z��^@�d�!�BY��U��T\�Ė��Eo�|�䦎M�s�+�C�[�6.�KD�U4ť�_O��'7{I�q�c7U�� ��W����c��U�n�Oa�6Zy�5� �Ȼ�N� ç�ÊEl�\� �B����zs��uw�z2��ce�S
k�&5�zak���L���B��!��Ɋ��	Na��UصA���%�8�cC�.!�uMɤE,�۫�@yQ�"�9�T8��Y�����68&�@uqZ�Q��2�赑�,��Q��SV����Z�=D�b;��^]d��ad�L"%�.⠺�m�];��T^1�g�Z�f�V�x�'��}�T�^@mj��C"�j+9���b9$�60/'��L|��5<��֠���0����9��[�ɏaب�'���ن�V�3�����+zoiP;T_���OL��V����E�Ql�6<x��Tޣ�mT%�GhĨ�"l���8�]U.ú�3�L|Q�(6#�u��Jb���Z�6�Upb1�sz�^6��:�#��ZB��UisU�C��b�Vb���9Â����4&�����7�Jፐ�����1[UR�8pZ�7c���p���B���K_�#
�u�(�U��ճV��V�Ӹ�Lhܝ��v?���T�P�Uݫo3uX�LEdԞ�i���Zj��ޡ��P��CVÍ���86(�r1aD��� wޜaٮ���"�D����sQN�D�j��6�=Q�w��\���*�y#��\Z�f�LU�e��-�6w����<U�K�_��[� a�h54�[t��"7��Em!�<�s9�U< �ir``�8 ]��򖆝�^O/ӆ5P�!Uǜ8+�Aw ��١�g��F� p�֯Qu�U:˪��7:wR��h7�&�9�"5��^��n�:3bm�d-����92-��0uژMޙ��װ�Q��'čۜ;�v��|����(7U03�������Ƌ��V��y�}����Kjj7�;ZYB��)��s޵�9��� h
�e��(��[?����[�q QL�`�]�U�����G���s'e #xQ D�1wX�a�ՈP���4�e�h��ƄbCu��{T�=�/j��P~���
�� �gZ���5� �%��Ep�Tߴ�
0 �K(q��Vӭ"�%����?IE�wx���J��X-�
��J8��%�
+�K�
�
�^KVEy6Z�U���%����
ܝ�\}B�]@��\��s����8.pW�.�������m����}Z�U}=7Sт҇�Ɗ��<ت��z�j�L:��}Z�@z{M�,�^�z��׵޽���w�k�{]�z�������f��5�}R�
�*P�z�5Z"�^�x\�
z����,B�݃���oz��QP�-���Vˁ�[O�@D��~%l�ªVk;�6�iU.Ui�v���*��-�v-�ڨ״���B����C����A֪����{9jo
�B��X(����d�y�����\�LG'�s�-�+�%�c��Vˍ�'�Z�6U�pZ�_�Y��xLx�dpZ��u��C�)���&�h ޭ[ip܌�K�&v+v�7U2��s�zt�ބ���v.F���\)Ū���G�r;�༒�[�A�k�+v�h5E|Pr	����NP�@�� ��o!��U��j�@�_�1��jܨ1*�(+]J�1(�޸���Y�Va�4u#�;��ߠ����M]f"�9�M�H��7�B���!i��&�Z|�^�b�y�D�U�O�DI�܏�AE�(��VӮW+X�Q&�҈�j��	�����#ؾ(��'�/��q����׋������٧V���gb�ZN�P���[���>h�Z���	n7nZ�k�k�9�nmS(�nܡ}VG�:1�	Н�D�����p�{�Z�`�z����u�k!�� ��
��kM#ypM�����j��`���1�����Ev!pV����+��4Y��ە؅E�����L9/XrsG�d���{���9p��./ך�3o�����;����oCkIj4��Z�í[d��ֈ-���a�a����z|�H��� �1���;�(A��q�3ÎN�Bag�Ӄ��#x���MtJ
47F�� j��q�h�\��oik�4*^�54�1��^@R�n�y���K�%���1!���b�����<b�Ԧ���(�p �rdF������^H�i��^�,Thn�7QMX���zn���4X���oU�e�W6�*�n�ƃ�6on�Xk� ԝ+�Erp��y&���֢=ݍQ��@�r�7`ʣYXC���l>��X�����-�rs˟W�=���e���=�/7u�2�p]����ь%_F���,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�,�+���G0��A��y����=�T_¨E��B+���=�ֳ�>�C�e���5ɣy�ݗu^�x{����SyX���=Ӽ�j�Z������fU^�d7�^W���X��� �1<����|�ܮ�\���� q�
��wm�ت��7�T��["��|��yh�o��#��FG|�ʲ��ۥU���Ж���G%����Na��j j�$���P*�?.��:��=j��Vٴ�Z��
�h��Z�mJ�@Mp@����z`�Nm��+�ˊ=\��c��}��*��{~P�E��P�\(B���D"o��**��Tm\z��r��r󑬎[u���cZ�~S���hs���V�4=���ռ����J�qOZ��UpkU�/�^f]���^����{Ֆ
�	�6^K���̠^u�9�������*E�蝥l�mDh^m�`[P�7�\T�NG�jCh�W��s���T���=�`���WB��9�=�#�\�W5\>M�W�
��T�}�wɸ.h�o��Pl �D���������� ����� �o&�/m��%@4��R�3�Tiu�m�NV5l>���t��x���#��������`{��B��Lk� ikz��s��F��� 8(�^~�Z�� ��b04u�-�*�fv wc�?�B���J|���r�.� P���� S�/�t��3�y���	��ˁ��G����lH���e���5��0lZ}�䘕�[�};�lV��D������MA�[fwR��p���K�??�M�ȇjZ%ݟ��ɦ������w�/�(|Hmq!��ZfJ4SJ��k�
�A���0�j����&<���K�GY�)Z� %���į�k� �Fߘ�j���#�_��wrn�s�	��b�"�h��e��!6#��T+���73�c7/#��|��!�ޟ+#%v$>}�|	���П������F�
!`km���b˾Ve��ܡKF���t��㵂�0���k�э12�n7^�+]ϵ�-7����i	��.��Nv"���Ba�.3���������7� 9�'a��D�b����� �ԬA�E�}��T�Z�9yg���X����%�)3�c���/SMS-�-c����<��+j�o�l�Iw>�;`��[�1&$�*�Tq�qRr��a�/��#�$#Ņ�7�?S���-��;fu�k�'�T������&�}�	��7�� ���"��"�u���x֒� �}��{�'��{�]9�J��f��(V��x�.������e�b��[���0�i���|y�v�BݓM�h�&��#��5��Rz>'G5ֺ}����4�Tʾް��˱KFg5�Z��*��r�[�ش�vsbD����*,՚�Ͱ��??j�3>j`Ey�:�D@6$B�N��;5���8U����lH���e���5���B}�7�4ܼ��*5@4҇�U
jbE�m��kS��&�|X/cbF�K�KW�5��x)w�NE���i�a����Ays�$�R�p*��N� �"3-��?f)g�6$�qh�^���4�ham�a�P�UCl���u���l�|���������Z&nD�"�[�a����zf[��/%���R��fƲ9���-5ќ겿6��2�?,���TS�b���� �*����;�-4�^#S� ��N�Z�k��!��ք�� �j��5��k�~�T�� ���_�R�����ҐG��}O[T] ��K2�>��+KC�tg:��ͯ�Z*�5�}>m���ka ޻��-����7�R¾f��N�.�@� s�|�KF���[��Pd 7na����?!6W�,A�k�V�>	�;��W�Ъ��M��c�M�)���[�u�z��x�xt�����1��!�8մ\EoL��\X�лj�i"��a6���+��-[@����ײ��Ĭɋ2��A��!��t{��[�R����ζ�;�ǹ?H�{���(pob�/��J���6��QkWZ-p�;�c,_�iP�橰#��k]oa6�6Z��e�9�c]hXPLx�Y���Y�?���� �?'#�VPՔ8�w#�@s��:�ڕ���u��߆=܏d=��m�~%1���j�m�f#�f3"Dq�u�n�ޟ+�1��n8�B�ʖ�h`�R�����N�$ 1 �F���U�3]���.����1�U��۹��h��/{�j���|�w/"t�)K�h���k@ ��lQ��4(Ă��ۈjV���E8��Q̽��:�T�xNyt˭���p�P��s���`�� I?[	� ݿ�R����ζ�;�ǹB�E���m�7o�S�b�>�-�� ��z�UwҔGF�����8���%a2�.����iƷ(-"��w����{p�
1 �Ί}���5�Ú���+L]d'����wj������� n���B�E���m�7o�y Ͻ�/�(��(����h�lmLGZ�T}�JT�Cz�Y���}��e���+� s��O��Jc�Lڇj�m�X&���p�R�GWnխ�k�ؐ��c�Aղ� �	-,�M�E�KJ|�s���O��0n`ô���0����E�"���NNb��Ca�:�6'�&~IiFP�ٵK%��Jym]�V�A�SbD5�͘���K#V!��d���?6�|��$��<�r�N���� U��(�J��Q�����)Ü�CE[���H3q���Ii�p��ʜ[�7PUM�d�d�kU�����^^�u6K��R��3V+kX��Q�1���JĶ�U��I�[ �Y��(Ĉ�ցRJ�}S o,�j��<���;� ^C��ο�~B��g�0�]���T N�/6�ؤ�T��v^�mk��cN�� �A���Rҵ��/�˰R����E�hs\(Aޝ1b#����&�t/��JK^�5��;�E#�� ҙ5��߶��i���q;���~���T�8�Df��w�ٸr�Oʾ�ȢC�"�mqwZ�-'��f)�0��G�������ҟ�y\V�-�Rsq%<�we_z�Y��E��+!䭂��;� ��!�����aB�������v�:Б��,�����ץ��P(˾�T�D{,�.Q�	�#mФ�T�x��n$6��u)x���u��QHO٠� ~?�A�a�{A�0 =��[�qQaC6^�CkOd/��� ��M���"�e�kp���� �Z;HC�ƻ����R2P��s���Z2U�Ck�n
K��}/�yɚBD�A>���#¹�=�4��{�Y�Ĩ�ZNMԥi�q=k���52fNN#�Z�P� o|T���čf�l4�`���#�6���r���o��u���h�H�C ջ��:8&$��l� ��̕s뎭����_�L�ďdpB;%c:��i����yx��ۭ��L	Y�j c�q(Ѧ��%�a#�x�'���#Y�[&�)F=��l�7�����*���3��B
��A�3�5��p)�l>��{hG�ޮ��ފ��UW�1��#��G��t�.u
a;�Y2� 4��k{J�7�݅V#�GZ�qZ��S���V�Aeh�.�B��εg^��b&�Թ�DX�3�uj�:3�UT&>��h�f��P�A�m"��>�نݫ��Ư��w��30��P��;����O���_D(� �iD2���Nt��E>�G�3K,Pc���{\<T��ڤ���Q���#q�|G�Ҩ�s(h�[f�� 3����(p�&�X�UM�	���NL��kd�%mTV�L��k��ѳ&����?]>�z�8�ڼ�$�s�pu����N.��� m��hM�'OJ�ֱ���́ci����RZ�״����9��:�v�i�Q!��n�f���CW�ZN��њ���)�=�桼1��[���(lAas��@7�5��*o��e���u��B�`���Z�C�C�TQ���� ]>�{�}�D��_v��U��ݢ�� ���+�[ֿ�dK���ʗ�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�˗Yr�.]eˬ�u�.���\�����ͥ�������q�h��@��#�q�<����C8������R��]7��Z(��E�?��[��:;�}��[�tw����>�������f'����9��F)pc9�y�}�\�F0�:�����p�y��w� �Od�`w
��j4�|i�����pV���į7��(Zpmx�6ŮUq�@���V���j�Ǉ��"5��Vû��k�U��aw
��ګ�l��e����i�JvH���Z7��$��u s�{
�^>��>��������˓Fv� PR�L��/'�햇�[�A�����k���%���^W+���J���0H5���c����	I��l�+�j�D����H���ȑ\���j�c�3�1(l߂�ٸ�
�mT֏&w'�Hi����aɹ���B]�,� 4P��"<m_~
V)��_��䣚�k�sϚ�~b���;U�i��T^��]��T���;ި7zƐ��C����b��;WNu.ÓF�����6����}pM�CJI���P�+��	��^�!bu1�:�v��&.ac�hP����ωW��L�Ґ5�����4Bڴ�&��}��أ���L�������p�ʿz��X氃GR�2���=�k���>���Ű� cK�A��\m�� ��`:�� <�,�iM˖�C�)��D:$�y�b�L�+6��G�sX���TX��X�;v�[s�ͥHƽ���!���G}o�&��^b;�B�,�Y�[�t����>����~�('������$zB~_��f�[���sΎ�5���ф�,�S�Y���B�(��f��ޯ���D]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�th�5ѣƺ4x�F����]<k�G�]�[�Ō�hGt;�ެBoi����� /    !1AQaq `����0P��@���p�����  ?!��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��5/� e  ��;�2���,
]�F*��!�Ж��#��t�2�C����\��^�WW�Yǰ@Y�%�Zq����[bʔT:>ވj�����k|P/<��<��q%K�^|�Y�}P�/�&�ñ\X�a�DXHqCmT� ��?�lq{y���S}`�;`^��<&HĻ�P$�����fTtJ-U4��jy�&4���)�%%��Ƈ�k��ב�^���c7��-�5M�O5:E%,�n��|hE�RƱ�ƣ(a�g:��	�Q"V"�zL� ڛ��Q$��\8�$���T,wH��Σ�~��6Fuї �x��4o�(Spf�|�bYo�B�P0���󋽰nR�х��=%�Z�y^�WX�\h�ߌ�:�#�Y]���|/p֌}���O����~�hA�"v��Y3d��51]&��� o9�0�3�������\G�E�q�؞I�Ϳ�K.х!G�1ɏk�h��m0X�xW�L�b�PfG+�آ]�Եm��ZI�E��>���u�[q�tj�4��e[p�����7��Q�,$w��ek�!9��c�k\Kc��M�v�tjh(��X����4�_�\<29������ʁ�R��c�r��IS32�l�[-��e��l�[-��e��l�[-��e��l�[-��e��l�[-��e��l�[-��e��l�[-��e��l�[-��e��l�[-��e��l�[-�ʕ�w�W�*Wt�߃��wW�#�;���{�q�;,��{���*m6�!�^�}�N�#@,�n�"�Q��Z�]F׍F���V�Yn訧2%��Q�1�Z�|M]�Ӹ�w"Y�fu�o:\!Bnlf���ŰM+�X͖~'g�ne��)�_����du�N���i+�r�P(��u�/��o.�%�VU��S��0ʖ�"`4��֜#�zt��m��3����}��ǀ��ޝ<&G^���2:��N�~�{GH5��{Ypꉋ~ӐTX�b09R���k���J�.�d���pk=���Wc�B�]�CO�9�a{ӧs�Sy�K�������(gP�������e�+h^r����D��5f3�_Y`�J�U<��*�ɴ�ܾ<�
А-�%h��\C&�B�<��гF�ɨ���6�r�L�#Q��:�Enp%��*�N���-tqeQ��Oj����:��Nᾗ�+����[�����m��M�at�� 4*�9ˑ.����ԩ��(8EA�?����U�9ZTԜ�s��e������)��8T"�U��t�H��%Qy���2-}%�RXk���d@�I���1���;v�2���:��N�D�t��(�y� 6w�W�� �(2��y��ND�ӡ�
4���T}Q)����X@(��A�uj�SG=SR���� (�s��*��Y���5sq��p1�J�|k�u�N�#�N�#�N�#�zt�e(�>��5��#�zt�k5t#oW�\��tI�3�g�O��1>b|���/U������"�i�F�Ĺr�.a)o�k��#��"��6�\2aMIC��#�zt� laٴ�g���g�<���6-�Q�;n\�r��a8�y��f��D_9r�˗.\�r�˗.\�r�˗.9��
�L��-@`J�-�.\�r�˗.\�r�˗.+P�N3Y`lw���N�`��0nY�	Y��D���#OU�mVVVVW��B 7����0��Ù�j�������B����&R��UUUUV͑��}Ǡ����Owu!��AԸ.G�Ȁh�$Z��!����	�p�������#�~��c�Г��k�ҪT�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�����[��O� ~z|�@�� .�2�=��S�e��m�i�n8�+8�c�,���d�,1��ƫ����\ad�Z��m�F__#� 5Y{E�=�$�Q+�İ,w%��nF�-VZa��U���r�@�<��J���n*ȷU)@j�����Q�$5�&�s0���Ǧ�3\�3��p�?�{w���?Q�u�����uAF�o�m�_X�� h�M~I�q؞��h���F]���d�}p̻|��T���A���/f��s���m�^�l�E*Uc%z�򒺑�VV�7`��)_��R��\��˧I{2�Ї����po�؁���/k�x�"M����<2�5��.j�^Q�Lr��=!P`+�T:.& �+7
e�s��_�Sۑ5:v?^s	�~S?#?!�:��Q��t"�)�a��ükUK�V��	��&4�QN?r�o\U�O��v��`��Ȥ(��SIM�O��L�+��)�Q��T�ܑ�#�M�0�����A��	}P����͌1�fC�1��=�8K�!ت��2��4�6��M[�$Kk2�v �ًO)��ɰe�����r�1���Ǭ�g�%n�>��I@�3�\ ��)��s5(	[�!/���TNi�h����1XM@�[��+d�	f9I�P����f;hj�O!�e+Wjj�g���i�W�4}A}�Y��D� )c��S��l�}�-^��l�9	��P�h�*%�ajWt� �]B���f����o(�����P�S�D�{X��[Ձ�KLHa��
̴X�b+�*.��eK6<c��dT\͉����W��t&YB�"�=�hR �QJ�U�q��:�����u����i�Xh�2�R�f�/����#N�n7/���b\����˝��J4�vQù��ī���)j Ю�4>�{��� ���<         ��_��|&w�	�H��;��Ѐ�G������+� �����L�Y7?�;��%vS�,�T"&��jea=_�P�e�l�B.��ѹf
��}r��]�p�i��dk��j��_O�H\�h�w"�T��B�Va�$_�Y����i/�5��m��`Tڍ*0I���輏�.�v�f4�p��s����[=gf�}���R�؍B��Z�u����8$C����3ϫ�:L8��b��byY#O�o6�	�t��vU����C�*�ncy�djv���!ZP�o����ƜB%<8Щ7��Q�L�J��$ilv��??���U�S�i*T�R�J�*T�^�R��ӝ�m�r����L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L��c���wM���D��'ʕ*T�R�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�vB9��ӯ�E4��`�j˱i_��B�H(���~���xc��Q����8l�ڜ:�=������r�q��
O�i��I�/nf�"�:Eㆰ��-U��bM5�D� i�(�je��{8�#[�mlt�v�@;�dv+���#�Yj��:y��`�mg�S�A�RN`�5��7B��("T^�j�V���E���A�u�2�TF;��x��\4#�xu 8�%�j`�]��a������j��]3F\-�"������Z/��7�E	���:�	;
�$��kR4�W:<���˙G��C/\��C����(�j�"��W@�IB*�9z���l�r��2�Tȩش&�g.Νǁ�\3���:�p�n>�1�6�tEH�	���� ������Jj<�VpWM�%B�-�
ݨ�˽�X2��ޚ^.2�v�F��2�4��(-�m����9��%��)S��W��
�����yY���ZC���y��(��qvfD,�ӡ#��ea�
��e9�L_ ����Lh�w?SRX�j�+��ɘ�,�Q�a#�`�Xx���/��,᮳����F��҉��C������l��s���8۬
��C<T�u�G��)Z�;���s�zM(y�H�ȵ��rׁ��b�4�`νF���4� �@�#K��^ћ�D��N:8Ӌ� SS�v

Ӝ�^�m���~�_5W�2d�k��z���t@~��"�aԯ,���d:��|;��U��o�g�-��F�4zV]��{_�-_|�;���'�8���N1�59ڣ(��P<v?7~{��_p◩�1�YwF�iF��Yrח���2��82��
�Yl٬?3? �
�7�B� �ج?1��ő�q��QgL�W�����!��!Kp?6��k_jV������t�ϋJ8��+_� �-��~��f3.�����Q�c�B@i�[�&U5���&�ݞ�z�^/�`߮�:\xq��8�]X�m96[�<HV��~m?�֗�~M��_�ю��?QJ[�oӤ��	�-n̮M����tq����<���8��z�A�6�^��vO�&�+��������z��k�;^�\	�����Ί�-�g��h��~3��70�n����/�Ugl�{N�qQ�����
 ���ۇ%�����ޒ�s~������v���ʳ�\��Ϝ�7�,ᢍ�f��xޠ��� ��Px쑤-Ӽ�<�1toٳ�u���Q�<��nZgR?��<�탸W��?�̓5Ɨ�r���SN��Qn�v���1�e����Ɏ�ܠ<��^i,���\68�d/+q��cx���A��v[笵:!��� 4��{g�!�.%���>ܬ���}{�!y��ֽYz�;�������L��|����o^�� Yq,~N�p\&��Ξp;���kV8B��i��mp�/ɲ��\�U[��o+{c�(���Z��@+Z�N̈�J�V�	�z��;�\�*��0@��1�nToeg�:�x� ��f���f>z�h	\_�kQ�yܕcEr��E�~oD�p��pJ�"m���~W=B��MǌD`��������7f(�G��Ih�+[3�J�|�J�6��P
֣������F�
 �c�D^e[U��=D0��P��h(��'�SQ^0*�-�q����_�P�+�x�y�2�U_[�$*�2�ݚ�U������ ���h�f'п��A@p�1h�a�q�����3yz�\_�EkA�}�K�E^���is��߼�/���䃾��"�~�<��n�*8��u�.}�1��v�<��l0�9��0L�������!i��k���	��A�LmPw�4��U�߰w�4��U�߱)��MsUw�;��܄$�]lhv_�'�QqF�	���N>�i���?u�R�J�*T�R�J�*T�R�J��T�R�J�*T�������7O��ct���[[�����`Uۓ�)l	�g�O:,�a���:VK4�_=!���-	�_�zC�w�;��a��n�����V�=�+r��POĞ,t<XOQ�W�\�ﲰ���
�f0������R1�t�F���L��9a�����������Z�1ZCS�X���*88cKuk)qz�������Q�GSr���^��l��xڇ��6d1�Ӥq�;4}��튿U<�nS%�_�vv] :F:0�ӗ�/�J-U����%�L�b^ Vn8�\��۷`6��Gg'~Z���(/��D��:�*Kj��w�_*��֌��P��,����|*F�`��� �4�
���o	��^(jk�h�D߄pifI���Y�vb~X��Z����(x�x���vt�:� s����:��p;t}�{$Sv�|ה{�zOsK=�g7�в�҃eR�cf����d���Y=b��A�M�07*tA�b�*D������Qd��(�>�O��&�6�����}��}4� �u�/y�Mx_��G�L*ֽ�hfa*��T3��=��MW���%��x�����7h(�j1�ނ6�ME
?�%�I̬��
`�1+I�s-�*�g
�=�a�n�Cz�kz1(���d���7P\t�؟H��;	�� =�t�0�� �sܺ=�<4�� �.\�r���d�Y,�K%��d�Y,�K%��\�� jQ.��Ό�N��N��N��N��N��N��Ό�΄�N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��N��΄9�jn����*]<Դ�c��o�/�0�L����󿛶M���Iv�p�]� ����s*���tE��U�P4��m
b����l6�j/l�rN�!�	c����G��f��ّ�3QQՄoд�a��V vąc���L������u警 Ν5U5�@nԐg"�?-?)Q�X�A�-x�b�*L��+[�C�SR��|S�dCmYz����pj;2��	�0;��������+󿚢�u��s)�Ț�q�Y��n�S[���E�x@��R�3m`��Z��97�Z�;���s���$,�  ��bH�]n��%d��0zgK�V`VT�fSK��h���rp��h5�ٗ�}�ߡr�{�ݿ�/���PM�"���"���ǃЊ�#}*Q3�7S�j������������������ӏ�Q�~�Kx��
^Pb�J��Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y���|�>u�:ϝgγ�Y�ǆ�l���C��%��FC2�oI���
9x6��Įx'��aQ>���Ҏ��xp#��� ��Z�x�-6F�S�0�(��ƫE���"5gT~��-�E�Z��*���S�.��%t���sc%����b�pZW��nR݃��fH�`�m�\>���#�W��)��$�U73u͚x�y�9�s8{z`���C�cRʜ	��p�{i5o?�K�� ���\�j�0�3h�5���!�xT�&V�mCRY�m�����5����`M��7C^����˓���ca\yyJ��Y���j\bjC}Q\1���?���5�j=������^��Ќ[���zB��4�"��#�]����$�Mn����C�����Oi`�̵�
����SDә�#���WMf�&�
��8O@ �8�-f��36�
��7*dq�)s���pab�|�yw�Q��-H�T+�W���,l`7�/�/={7�F07L8@�L���e�����i4�k���o}��S�h��]�2ϧ�إ��� ���*��m�Ck��)��8�?m43}���R}+vQ�R�ju�?��T�,9�s��9�s��9�s��9�s��9�s��9�s��9�s��9�s��9�s��9�{q��0=yL���*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T����                                                                        @                                                                   �      *a%(��(�+�           ̀     (�:#�8'!)�           �      H     � @          ,                                ( @                              �,�0�0�0�0�0�0�0�0�0� �@ #�8�8�8�8�8�8�8�8�8�� �AAAAAAAAAAz 
E8Sp� � � � � � � �%>� )�I�&� � � � � � � � �[� �^S��. � � � � � � � �	o �Ȥ��"�( �  �  � � � � �%� 
D)�����e��(� � � � � �� )B"�⩶�a����� � � � � �[� � � �0� � � � � � � �/ ��A �k � � �, � � %� E�dqަy��q�q�q�|��<��9� ����P�83�8�c��<��<�?��0�0���[� � �  �B � �!_      -�!� 
�4�M4�M4�M4�M4�M4�M4�M4�M4�M�0<                                �                                 @                                                                  @         @aH8   ��        Pk���|���o�����;��R�      @8��t����hb���.W�.�U3���        � � HI 1� S���,� �               "                       P (�0�0�0�0�0�0�0�0�0�	@     �                     
� S��<��,�� � � � � � � �*�J{}6ӭw� �0� � � � � � � �P��� � � � � � � � ��@ ��8�8�8�8�8�8�8�8�8㊀5  (                                                               P                                @                                                                                                  P                                @                               �O 0�0�0�0�0�0�0�0�0�������<��<��<��<��<��<��<��<��<���%���}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}�����}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}�ͼ��}��}��}��}��}��}��}��}����� w�/�}��}��}��}��}��}��}��}��h���/:��=��}��}��}��}��}��}��}��o��9����h���}��}��}��}��}��}��}��}���q�w�b��}��}��}��}��}��}��}��}��{�/)W�S'<��}��}��}��}��}��}��}��}�|.5_|YT w�}��}��}��}��}��}��}��}���;��7���}��}��}��}��}��}��}��}���
��� �}��}��}��}��}��}��}��}��}����}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}�������� ��� �� <�� ?;�<�߼���}��}��}��T m(K�z�`˥���<$UX�K��O}��}��}��}��}���� � �<��� � � _}��}��}��}��}��}��}��=��}� �}��}��_��}��}��}��}��}��}������<~�q�t��}��}��}��}��}��}��i����U�_����_}��}��}��}��}��}��}��m��]��~��5�}��}��}��}��}��}��}��0�Nq� � � � � �����}��}��}��}��}��}��|��=��}��}��}��}��}��}��}� #�<��<�8�8�8�8�8�8�8���}���0�0� � � � � � � � o}��� � � �(��<�{i���8�8�%���q � � �	�N�����$o����ﾸ ���}� � � �,� ��l���B � � ��}�0� � � �0B �  � � � �
�}��78�8�8�8�8�8�8�8�8�9�}��}� � � � � � � � � � � � � � � � � � � � � � � � � � � � � }��}�AAAAAAAAAIw�}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}׿}��u� \i-�}��}��}��}��U��}��}��}G��W�E�yEU4���}��}��}��}'�}��}��}��m��}6�}6�I��}��}��}��}��4�M4�M4�M4�M4�M4�M4�M4�M4�M�/}��k4�M4�M4�M4�M4�M4�M4�M4�M4�M5?���}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}��}�q�q�q�q�q�q�q�q�q�q�q�� %         1 !P@A0Q`apq���� ?�oz��e)JR��)JR��)JR��)JR��)JR��^�J`�J�f7�T�H�98PfI���f4��Y��T�	��K�6;�>��o�~�Z��&<��{Ғ�?��?��=R�Lp5N2V�R��)JR��!�4�R��)JR��ȱ��H���~��b0!$P��B�!BsE�d!B��6A"����-��"��!B�!B�!B�!B�!B~��u��*�D]iv0qTlY��5��T��Q���Z�fp5C_�i4�&��1�G7�SɊP��x�p�,�Rm13b��BǙ.��Rq�E�2sHDz�_A��}ʶ>�l}J�����+��JR��)JR��)JR��)JR��)JR��.������7ծ���F��=��N��3���ݖ5-蟁S��`oِe�؜i�K�V�̪�dd)5�k'������[�,�_�2m�;(H�)vq�R��=)�[��
ڄA�6��!	�g�����,7]1��1��
AD�pBSV���c���7�i7�|�J]�e�U�^�ׄ��֯��P�����!	�a|d!�l���pkX�!	�|�φ�=��S���L�2�ZY�	Ӏ    �7�w:��+�� )        !1a 0AP@Qq`p�������� ?���ɤ��!B�
�R��-.���ڄB�!B�!B�!B�!B�!҉��J�����hU
D�{��~��-!Z$���O��5��!i4�sV"L���Ѕ�/b�ŢDb~1�.����л����D��Cp�Iv�l{	U�� Й=��@2`��z�H�#��8��(���ʹ�;�u-~�QEQE
����G��җ[�Z(R��)K�(��JR��)JR��)JR��)JR��)JR��7���gb2=ؓj�]�4��0��0�B&��!%�;�ߤ"$����
�����A��e).�����F����Ə�tB���jt����܆��#f�[E�M�у��&�v�?�)D&N�����ع�(��4f��D�N�EH%)L�`�M�>4��k�OԾ��_B�}Ծ��3��    M ��tɓ&L�2dɓ&L�2dɓ&L�2dɓ&L�2dɓ&tj�B�����$��d��_��\���tL���H�o����l��dy��	Ln�֍U��B�Q�>��LB��Fx<].��z���1|�4���n��C�X5�:����<��m�@�¹��-p�S�x���e��ݍC<�t�݈xzHm[�y+z�6��?gh�)~�R┹�)J˘R�	�	Ң��R���/ng"D2�A�LѢ�FBdh�I��	4G�0BnB`�H�Ʃ>�O�JR��)JR��/�	;�؆�l�.��)JQ���i�v}�[�BQ�=�?��-��A�d'KT�6|��&u��YY_�?D��A�~�d�Km��m��m��m��AJmoLw��}u������������������������������q��Ӹ�w�p?� �I�����y����� B� ���P݋d�M�]���ռ���&.����%���*�N��D���ʢܦ^���o�=���F.�򿮟�/���-Hm�z]9/��DR��a��1��?"��j� �:����#������Ak?%�����륉������r�g��P�79�0�Øsa�9�0�Øsa�9�0�Øsa�9�0�Øsa�9�0�Ø-$�m�TDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD~���t���}5/T�П�j********************************************?�� .     !1QAa��q�� @`���0P��p����  ?�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L�L���K�.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�ˏ������kK�B� ��3Ij�"ݠ����jcy��Ӹbd�x�%oZP���`4��.�7B�הc�&�<�6KR+��*Yfb�Lo
�]��� n�4i��HmJx��X�����@5��`*s���@h.�ʢ�"�2Ù�_�f"��h�-�`� XN5�]`��q/B�W���*�$jPie%��b�۶*ŧkӂaZ�Ft�6��M����BS�h��t�-W\7�����Ŕ,`B;�d ������
>�d
�A+��eh�[�2� &�%MB��[H��k}����^I��`����� wn����]/h���:j��H�s�i� HE/�5~ � �I�/�� Q�2�Nc��KY���U�:�V;� ��z���Nd� ��^D�nW�{T�ͳG�@o@������(��w���2V�zc�@s��>�p������,cj�a/����81�A���s�)0�8���Jx��F�Dclߜ�������m����jʉXz4+]˴Ւa�G7k���y$b��J<�}\f~� �&C�l����1\4��52�/%L� ����m�KU���L�^���%oRֺ����R�|2Ci2�cˌ`^>�������q<d�vYZS��D�\`0�豫�kXh� ���XC������1a�|�~"�@"�`	 �o�$m���<�j� �@ug7g����V�`n�7�p���`���U%lt��̀��_���k��4�Xn����D�Z��5M�Ȏ���8�u5�=w��/��D ��t$��
�j��a����ٓIg,��z���r����eCkQy�$H���r�s85fa��)��)�B�[s Ŭ:J�<����@9s���Tyv��VT�;��u[� �)�,�-������W�kt�U��:ʿ0p� �YJ���Z�kD�d��j������ds*��¾����R�
�K�W�J�~m��E_��˗�r�;�.\�r�˗.\�r�k�*,W� �:�g��DfU2��P�(KX*҈+��N�]���u��^�f��F�R�R�	�X��C�ڪ������������������!�9e���D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D� '��o���333333333333333333333333333333333333333333333333333333333333333333333333330R� ^r��5�u>6��I��G�1eD��t~|B����mq���,�b�)���V�,�,��#_�1γ��ϊLD�{`�AD�2�#��-g_)U�_�#k�T�#I�j9���	=Q.�)j�
�5u�D:
	�P�NW����4~�a@0��K���6j�S5~�ݲϗ���s_��7$�4i-ށZk����A�$Vӧs�#f�qb������h�3��n��0O����,PA�_(�'G��g�XJ�.Ԛ����l�p�L4#ŗAf����ψ���hKx� ��%�/������CX����5�4~�<n_�r�
�*T�R�
�*T���f����ω�|'�i*Tp׆�]\J.Y�~~:���h�~�%,Ch)oPu0��U�k�g�h��^
�T��E�#\-^/��I�4U�QM�.7#����d�- �IV��J~&i��A��L�㔠���uT`��l�w� ���dM��u2���x���G|X"�/������b�JaIc3�4KY��f�G���ρ��h���n���`. ��ȇ"���j՜y5�5�8 ��R�s�bh�0�!;4��*s��q�%1"(pa_z�&2�F_�K�&F�n�o��ԬߞxR�Ag��ÅK�^�E-�H�x#��o�,�e��8�2s��E���z��AP�{�;�l4/H�"k@sǌ����ް�j,jM�ͯ#��eR�5A�zE�lգR]2�S9�0�K6�H;J"Cp���O�f�G�1��()4)��I:�+m��aY�ׂ��8�(����)�\WT��+-W���W�(4@�b
ߜOh`��ī�<�Ⲷ�����-�A)k{���L�<G��5�P�#/��,��6�Z��(�(��;�g`1��'cuعs��u��\��TM��k�J��_��h�u��v���9�T�F��d�y1��/��ة��c����(p���h�~� 
�?3y�� �PO�$��] ��W�X$���!-Pӕ�Pq"�:`2���'z��M;�ǀS��Ir�Ur�R/�
m(k�/P98A���AL��c|Z�3���G�4��X[ֻ�*���6	lzD�A�Ko(�Jz�yr���\���g�+��Y�kxh�3��5�4~�8|��&�,k+��Q���h��?�4����~d,�[�~P�R<.V�Ɏ�&�G���̩s����E7[
��k�g�e:������������V���W,ܖnK7%����f�rY�"c���ɹF4j~�Y,�Y��rY�,ܖnK7%����f�rY�,ܖnK7%����f���o,ܔ8�SSX�q��*H��"���,�Y��yf����7�o,�Y��yf����7�o,� Š.y���HEh/��h�?�|1+�|β���5)� ����?�e?��� �S� IO� ?�`U�/N��e�R����#F���(��N�v4����R�-qm巖�[ym巖�[ym巖�[ym巖�[ym巊�e���[yaW	V*�pH�+,�1"�J!W�����o-�����o-�����o-�����o-�:F�$�m���S�MqG����~�s�ÈD�G�T������{�O�  ��!`�ui*V��'�l�g�<���������D��p����js��g=��s��g=��s��g=��s��g=��s��g9�qg-��\ �Xsaf��:�.��k<��O2y�̞d�'�<��O2y�̞d�g1�[����;k�u����GHk4x��T|[4j$$�,�6�*T�^7�X22�c�g������p����"�U�05��ip�a�q����&�D���_J�k��2E�#�.�Y����5�).4�����K�����Q5�1/�J�
�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�exk	C+++�_� � � � � � � � �U��ѫ���Jxh�2���g�F�M�4k�ѯ�F�M�>��Ո�\��R��Y^+��g-��:#�дrր�~(8#�r��Z�|�8"X��P�]�ɔ�w5��gk�5�#��\��AK��"�=o��'����ut�ˤ3Ti����)��0�K8�,j>ҙA�A����������?xM������8K�i�}�\{�/�]�Bj����T��.h��1Ƴ���~�(�*z�#츳_V#�C�2EMG�ZJ�!�2	d�c*�k3B������!���:��_xi���5��</W�w(@��j�ᕙ�-R��d���\��K���R���l�W��d�1��Ă�D�ݐ0+?��5P�h���Y��H��ƾ$ɨ6��5Kq�����Zޑ���.Q��~�%a�
� �pK�S��-���e�7��vŊ5ב�#���.�MF���Nqh����zW̆	�����Fo���姘� �|� Pվ��Z ���2E��0?�<�� ��$�Ȗ0,��%���ʐ҃.�LW�3r�<,�X�Y�H�j��V2HJj�{�H�67�s�}�5�P��Q�M�:Lj���	�����M���Ӳ����[�؉����ͮBeP��C��;[���,�ڸ1�[؛e-e����6H���d�]�jY������ƾ$5���ٓX�8F�T\�,�&�<���q7��E��쪉���v��v���"{%��Z�Vm?l�gtޥ�$O���&��ݥ�zǘ�����{�	F0�� &���Ʊb�.;�@Gq��
tߟ�0�C���6pƂ+l�9���g���V�����8rx(X�r��q	3w9u�A��z�j4U���� QchW�]%�x���*Z~їxL.��R�ˌW�Y��tSPPˁ|#�c��[��$5��f����h��@z��}��@� ��	�^ZK�P)!)4G��7
|@i�Sr��u��R@3R�4���'U%�еi�T@hR5���5
g��H�U1�p���(�u��Z6��]�G���+�D������+#]���k�i
���(���t� ��)s6B�CK�)tJJ�V�AAi��1Q@��N�Ӭ�;Ԯ$���ZCP���<.�M��R� \�|��ݥWLW�1%��hX~�u�D@1�eC�Ah�E6�iPj�E7�]hM��5,c�T�m	\'!gI~%� D�]�ٜI��$��{�A�2e��"s#�7K�

'����ZX�A#
��7����r�h��z�C�`>҃jj�e���4��ů��+T�������%��c���Sb��&�Z*qIE��f1,
 9KfroQ�	��<�%�!/��X|� cM� �qU��+��������
4��),�ZP���q���x%��4xr ���	�G_�5�k�._Ŧev!z�4�Yo�_�14k��?B� Y�u�gY�u�gY�u�e���gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�gY�u�~_�j5��������������������������������������������������������������������������������[�5�DG_�C����������Xk�h�����x
��i5�ސ���+��*�.DC���e]H�R���C�p&�X_By!����|Ś5|D��0�Z�3v½3��]C��Њ�p7��hٻr��8h��l2�@�;d1�:�MK7�x��c�>f%
Q�7Ä_��VEd-ģnii�p�a	�[!J�U|��(��/���m�j&�}?��!*>�I����Cj�@�]i���r����K���ߔY�%�ya   �q
�&�`%�~Z*
}��eL��n��Z�1���3L34�$~�+�a�L<��B�
Pk�!�::P� �1��t�e�zF�)�M6�����`S��#�� �k��R����W����+W��~5�4C�K(8p��4`�b��o� #޲/+Fm9E�֯"QX(d�l��Na5�P�Hy�!�x>�L%b�(q>=2H��ل���V��t>���ZѬ��T�|+n��ȫ7vyi8��瑖j�|� DP�8I`R� ��1YՁX
��kfa��-Y�C�0��@#d�k���,]p�����k�h���� �i�r�d�Y�Y,���C&�k>�5�_�.e�ZZZZZZZZZZ[iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��ih8;� G��㯤�~�5�h��_��~�5�h��_��~�5�h��_��~�5�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�^&�$�_J����C6n!G�u̿��Y�W�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�{�m7H:��U}盚����YDhm�Vd���<�*���VVVVSiM�6��Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�Ȝ�ȕ��Ct��|��)"S�p
���4L�������5���3dR<�F�p��K[��0<�A�!\I����\ɶs�5�PxK��馭�<��-�=�	c��}
���>R� �E,ݗ&Cdϒ�V$�/?>K3y��&f�7��P�ʊ`�����o���q�/Pk�K���(u�Y������f5-��D�/�2	cvY2(�6<l5g�	�SW"5B9�(M��Fn��w3�-F�-�Vq
���X"�ՙ������b�t�m``��&QQZ�\�G�ܱ}���~mX��q̊��<me �k2�-`� 
�� `4<	Ku��3h�V�P:D��W:�? �KUU
8q��H`�hL���/��XA��4�Į�ӄv�!i`�U[��@7T��tr�zG�^NSC �?�@��� _�/J J�9��^o�PE�=Hk�)���>��N~&��*o�B��|*��	q��Q���L��1wY�2�7s���Z	u�C��� 2E�MTr�v��{ ��0�c���]�_aU vR�M@%��4 ��1��(��[�j8����DNai�A�
a�F�ao8���D�޼����!�aB�*F�������b^.�d�h��k��2���\\�?�F�5 �e�Ud~���:YPƆ�����6֘5�ȼ���p*r�U���O�T��z��4\����2���5���g���DB��]U�~��/�"]��u0�j�"W�	�2D��ub�H2�l�F�]��+O�И^���S�xQy �D�l/݀���FP��~P���"���KB��5���>�D�'�wj�K���`o���X��E��zDǋTݗf0`GP+��᫔%��v�!�d�F��aA� #��	�J�����Jq#�ڒq��|?�dO�!�sl%}��B"Q�$LX@�`�:r�:�J3��М%#a���
�O�:Hy��ݰ���P�3�R��.,p�J
*P� �� Gеa�c#�#yh|�� ��J%}&�R	� h� �=�ж�%[%�MkLڜ_[z�n���\��r� ��Ȋ��< ��lAf]1��8��c��z�*�eόb�]��Ջ��&f�GP ��h�~����t�<0�m��0o@�`�w��7O�py�/58F�^2cs(y<&����s~���o[@_C�����i������;Jk{�Ux?�6R�x�s�SkH�8$��6�����!�|"�pGp��V-�ne��	�n�P*A ����9��؝h>���K��Q�mXl�-���4�ŧ�a�( l�.�8�]R+��Uk���,�~n�aX;"1�Ӏ��G
���]^נlK�sDXH��E���^-ao:*�
Q`��%��̀�`ӡa�ծ�(8P��K,il��$�PEP�� ��1W$~^ʭ����[��d���F��30�o���WʄxP�l�Je��e�m�H��uk���"<�f��aV�خ'�6��Z����_��YR#�B*Y-����nE�r,Zg�jUt>m�3�'���*������K%N��5����&TZ��,���/�i���ʣ ���b�o�
�֏8�`p0�|�H�n��,r��S��XP�ig7�x�ɽ��uY�(�h@������l9�@��֓�]�oR��pq�Ss#�sq�k-�� �6
��}iZ�,�eMa�<����_*��-�5�f�h-5�K���i�kYPpi<0�����M,�ݺE�ʣ��a�d�#Ұ���ē���Qa5H��(x4����8=��#��#x�|��V�����z�%����I��4���p�k@48gUUOx)���T.��ip�+GW�PZQ�",�ଠ�A��K�,҇!F�U�(�KAF��ak Sqx�M�	���qNZT��m�u:J�uyԹ[�$6��!u(Uf3S�uP/�y�(g�Uq+��!�h�Du~�ʡ�	}>������At(�O�����+���<�T�������d�(����h]*كr奱,q��.V�)J�Ya*h\��r��f���<��W�� �At(�O�N=�dX:�/�lu��at��(��eA�|�(=���(ũZ�+�xIT�����#'l�A���ҐքR��W;N9N��@����(� ���*�hUv�5�d ��2(����J�0�7�:T��z���\�������pITxo�� ���&�v��.�ԗB�ZDQ�BJ� � �;�j)��h��n�C#%�:�B@����|6�|X$b��������x���	�kʮ�W�áj���U��%Q�f��>�"�����,AK�p��B���^����^����P� ���4�튈J�6�G�E ��qq���U��]�xp�5d�4�c�+-�T]`�y��X�FW�s��5��Ako��v��+ɺ lEj��w���J@J8�2��͞^���7`s��nW7yT�.�� ��v���5��8D�"�5 �([�ѩS�V���w^�4(��iH�@!zˡ��Q�*�;C�J v�Q'`hc[ҐքR��W;�hUv�5�#���jx8����W���S%�Ac!c2���A��b��__�i�/	Ŕ���a������p�Ngh��A ��+�l���"^K1mU�<5p�,�҂Q�*�;C�	DЪ$�ks[�y�C!��a�bjt(j��<8XJ� Z���/]^����J�/�-�s 

?��o����K�/�����������K�/����K�ᴴ���������?��.��	�'�C��h�T�0�M �!��ٝ�숮k0f��a� ѬX�;3E�E(@�f���������m	�7��h���tn.�b#�G!a�tR���኏�ۃX2����4�dEp�X�KP��� ]<�Aa 8
�:AQ%�EY�(̳\ul�V���5��Yh%@��d4q28�إJQ.dq��j���L�|,� 3J0:�5�F�1k�i�K��9AA*��+�@�k�G9jQ"����Kj�R�w�"�Ъ�I�E��D�u�k!E�pkl6H(FP ���&�xSδ!�S0�:Y�O0��T��U�G´>��H�R:�+ejO���nGȣ��4RB���Q�Xq	J8��T)QYY���+��.¢�@��xUk���{+ik�CW㪇Y��uG�,�q�7*���X�e<I] ��uV��7�J��Ne�e���yTĢ��KR��2�
bAPT,�C��UB1-Khд�`*\�C�n0ӝ��l%��m��/,Eh]R�H��Z�mak9�b��X�@��z�+�Mފ^BD҇�d���4x��#M[Yt!���t'�ñ�x�5�;0�X-c ᥗ)b�7������*�@���1�����T���[�U����`� �(�,L��Tg��T,��Ns�V	�ޠ��� �"�G��8�~��Y[�N��i��oc�_+��⭂�V��l�rh����hZ��5X3�� �T��O�(aֱ+�'ꤶ���zӴ0�c���6l����Z�3�2k\M	�]B��H�U�<HR��MWY�Ѳ��H��sJ�֖��s�`�oޞ?���Z�U�N�YC�$"X;�H����D�+g1�ΚWM^�ƽ�MhdDDt�#�<:�P4�s7��W؆��z�e�E�ېjxS8N@i�8�"=K����б��n5+�������	IO�����������|"���ܹr�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�o�3�Py��l쓲N�;d퓶N�;d퓶N�;d퓶N�;$쓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;d퓶N�;$쐷'�-ZWj�nn%�<���P.5Y�E�:οE\8��x��
��|�x�fZ���|��ʕ*W�s�+���4<������s�R���jT�R�^@-bD�-���L��J���.\�r�˗.\�r�˗.\�r����T��Yp��-�,*�u"�Xhf��݉ܩJ�h�����,D�����c�4\C�D;��]`�M�5��j/i�_�ve`�H��Y�2?0:�ı��e����г�P�V���ÿF��]1ʴJ�֞P����`��ͨM>Lm�l
�R�J�*T�R�J�*T�R�J��g��� HN�W��CӍD����DsUų��0juk���+67��$���T� �.NU����*P�����6�i�9��8b���W8����W��d��a�#��Sl�D��ny�%���b΅ʐ��b��u\�����N�˗.\�r�˗.\�r�˗._���N�4kqf�F���B�A��n��KS����j�F��(�s�^ή�[C�j��&������������`�>�AїR	�L��F�� ������GyU�F�����֭�����*�}��d�W�U�!)Q�Q���vr�$�b���*�
���p�m.YA�)��9�?�P�U)T�*��P�E��c�6ႉr���P���R���1wŜ��n��1.��[��������[��v	��*"M��Wѕ+s4�ĔM��z�T,�9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9���Na9��sd6�G�n?F��k�v��춦\7ܥ�ws]nw/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�w/�f5���[�/�@XA;V\�I��"袸п!���KhPJ%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�D�Q(�J%�5�Q����e��\p�����,D�N��Q�!,H���GXSV�؏��¿�}z�xQ?s��C�.(5y��/�d.���P�Ø9��ǔ?���>a���g��>c}�������وc7i��&N��~b�4�I��eyoXy��B�
G=4����d����O�3^2N�5|^��v��w3B��:�:7Apu�y�cU��S�¤��(-?�
� 7��8�p��P�^�	5J����Di��hA�l�N?����
��F��G��ݘE�!�Ui��� 6%�˺Nǔ?���>_��s��(�k؎��!�a
�0k�@�0Y����(��	J0�V���ClM��p�$��|�Phׄ	�*����fᑩQW�fLrp�H�J��(c���r��e(^�Ş�)9ž� �cF���SV�Uc�Z*�Z�!� %�AA�0?�0��V�a�BvY�=5�e�s_,C�mN��4���CeX�A��ΛdfH#��[�B��[G˺Nǔ?���>]�:��a� �YC!�Ef�(��� �dxƌ8��iR��EW	���ZЖ�����4@- �g��¦����g�L�5�sS��[徚�g�~ў��5^w��bg��nD�cO����i3�Q�L@)�����$t�6�L��X#7̺]�b<Ŭov�8Y��e4�ɚ��]E�E]�S�Ú"P)�)��ylY���5X�r�l����������*P��6c���A��n+���c�V� �-��+�Pe��ޚO��Am.Q�AԸ)F���.#iR�S�EՅ�X���NP'4�r���d������'c��m��?���/��#;�?���M/�`�4�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�uh ��K��u���%�"�a+�F����TD��1�ք%c�u�����=Ƹ�� ��c��#'c��	M١�N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;���>���N��;��̤�h?��h�`uGğW�����`        .�[�� �:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���:N���S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��)�S��iNҝ�;Jv��?��
```

### `src/flows/rewards/assets/kyc-demo/kyc-9.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��             ��           ��    �(                                3�                                 ��                                c82  �                              c82 �O�y�V}b_.��      ͹����u�/�>���O�y��=�Ǌ����{��/1��J��o=~ɏ	�{���F���>�����xc�K�y���u~�������������        3� ��W���$      �gg8����<O��L�����:����^*;����>Aw��>A��/�]^��<���y��9�ߔ(�}�kg��'[�^�a~w�^<��z��>���        gP�                                1��[d                                ݮK2�r�@                              DY�df(��3f������j����j����j����j����j����j����j����j����j����j����j����j����j����j����j����j����j����j����j��Q!,��e@�a,�L�2��,�2��,�2��,�2��,�2��,�2��,�2��,�2��,�2��9�Vy���I `�lj�@                          +̷���e@c1)�a@PXa P                      [8i������@��R7o��&<� G�f<�ۺ�a�y���o����t�C<�^O�xɟ�����                      ������/d�%#s:�f|�sy3���N����{�k�/=2r��
[                        ������2�H� (  ��     (                  y}N_;��#(����}W�����.�g�e�N�L����M��(��Ͼ�^f�/��7|cP��+�f� ��ϩz������5���/�G���;�}B>������"}�?+��d����6��              ����v!{ FQ)&~o�xI����/���S��EgԬO�����~�U��{~�#���c��������>o����d�������b>5��m�|�K�:g϶>���� S���2ʋ�`�               ������2�H�L�P@�p3�,       (                 ������2�H�,f�      
         1� (      �E��_S���/d�%&w1����<c��N/�g�Y��쯍d�#�c쏍��Y�oi��ݠ���h���hdގ�Iϳ;�[~w���L[���1���1���1���1���1�̷_-M�.��:2��i�Ƙ�i�Ƙ�i�Ƙ�i�Ƙݎ�$Ά5~__KeW}.xo/���b�e�ṏ)�!9�g���9y|�.w��=(�OJ<�ҏ3��kUf��V�V�W�EZ��O7���Nz���+ZT�T�T�T�T�T�T�T�T�T�Q��S1�^�v��Xt�akX+X+X+X+X+X+X*�����/:���`[y}N_;��#!��7�2        #8(        �  (       ��8������/d *��/�R�e+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�+�ve��u�v@                               G_�k";`                                (�v$�                                #(�                                 ��H @�Sp         "I�"I	�re��"I&  @�e  
       �$���~^��w�U��~W�c��o��� a��վ�n���L��~/�>�N��=���3�	@m�z�I�=��)�����O��� ^=���>7э8��O��g����������Õ�����|7�|��|u��??���p������_6�9�Ws�O�S����^��{O��c������:��x�q/�_@���Z�      �ID���� �w+�	�^b>���|X���>���� ���⎔8��<��>g��Svϒ�I=3�
��� ,�}T�g�?��"��|[����7�~�<g���klzM�c��}C��t{�WSo���c^?o���i�������gя3��zn��K�#���K��}_���s�Wt��|�I��g^�h�I�x~��y���x{       ��H V�CFc��3]�BY+�]^�Fb�2!V��R�#"c"�9&#1	db3ċ䐖D��1!LC�!��`       �I                                 FQ$ 1�ɠ��&��h	�&��h	�&��h	�&��h	�&��h	�&��h	�&��h	�&��h	�&��h	�&���yE�Te@FQ*��                             K~c,�V@FQ)�����y�\"}�|��7���J|m{�����`�O	�;��c�{0                     �s��+ #(��ϚQѬ����4>��xǷ����x�����������Ǳ���t�n|��u�w���
                     �Q�:����H����                          .�e���� �b�J�Y�RHE!�RHE!�RHE!�RHE!�RHE!�RHE!�RHE!�RHE!�RHE!�R��+&H�+                                2��                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��H                                2�                                 �$�                                #(�                                 ��g0�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�8�1���\�C�ŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊŊň`�]��Ɍ�dcj]xm�<n�<n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&��n�&�ӳ`U)�%Y�$�"H�"$��"H�"$��"H�"$��"H�"$��"H�"$��"H�"$��"H�"$��"H�"$��"H�"$�d����I U�9��~v[����b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�b�r�����}+�[�
��� 9=^Κ��/��          A@             2������K��Q��@����3[���           %+K��������.�\?+�����voI�n��|�R�	�[�vuq�x�           ������G�Y� ��[���           %�#�</Ӳ���=7�;;D��ש^;���V�A>���C��<������           k�����y���,��������p��@          �&��"$��8��$���            e%������H�?b�-�q�f~g�l��2L20��#�20��#�20��#�20��#�20��#�20��#�20��#�20��#�20��#�2�������ZFQ�� 79�1�y�A\�@s��t=��@s��t=��@s��t=��@s��t=��@s��t=��@s��t=��@s��t=��@s��t=��@s��t=��A�I�Ќ��                                 ���� 6        `13!456@P"#02$%&Ap����  � ��KB<fL��Gi38�Ⱦ����͌[�.8�:+�"�H�FFHűXh��K�r���Zڙ�a[yf��p���.YefnΗ�WTɻ��J��b��|߻��S�g8.Y"����dM�j�C}��*�ް?�]��8�wzиm�F�u��O%���R_~�60_�w�f�U����j9�Qh��ҝm/1���Ko6C���dV0킥p�cW�q�#��P�v���^TV�?���|��?Ac�]��DyM�ɓa�^�P�W`U�̧^�N�I��w��y���vxjt�9��1LM5�Q�[E6�7~u?OD��V��7k"���k��:�9ѻ�
5R�2�xR��+�P-�X<,���)����֑О+�[K����c�(�]������,���xQc][/�,�֔׫S�k�%)+��(�)�^SQ�%5(q;f�,��~��
},y�K�/�Σ�a �Z����ٌ��n�K<�
xv"7@������Lv�3�)n���^ПY�0�ǯbut[��Z�8�F^�#0�L��9r#7&,H�B�UqJ�l��o�+���#H���mȕ�!;cI�p�څ
|z���B��
P\�]Ŵ����qcM�R��	>2�oc�������療W���v`d��Ga�>�rɌ�lcc���61���lcc���61���lcc���61���lcc���61���lcc���61���lcc���61���lcc���61���lcc���61���lcc���61���lccʇ�01��#>����3�>�����"�kIU��ٱ�##>A�0x�a�s�yƣ���)�յ���=c��)��;x���}���)�͛E)rf�K��aOM�"|�������C�Ͳת��k�+��&�l���eP�~�j� Jo��/_[8��`���H/��?nr#�%���t�h��ת�q��4Kb���X����r�)�e� ������dJ&#�A7i�x��ݧ��D�v��;�'k"��7[`݌>Y��5O�)ŵ��VQ.-W^���0\��X��6�YY˓d�dd���d:�M��?�3b�#.Y.�?�����O۟�W����rJj��yN������ZS3=�H��']�ym
�m��J��$�� cŖVJ�j�ߥ��9[��dr�rL&j��#��Ż�vo��S6�I!���D��QT��8�Kj]���r��,V,�?��!O����e5e�J1�FŐ_��~�����x�;P��U��T����c"���s�;*2� �P�7qo_�d8��φ[S��a5���e����8D��������'d�}�IC�z|�7*>���3�k6��� T�$��#��|8���%�D�|���� W�d�v��5%*�@�D];�F��8�PD�%Ki4�d	P$%!m��C-�Q�hH�Ѳ��}�+;jFH��$�J���m�@��(���FIBR^�	_ǐ_��~�$A7i�x��ݧ��D�v���)�$%iQv_��~���n*s(�
��W���[�c�lz��U��=VǪ��������z��%q&G�����Ĭ����F��:�D![#��ݧ���љ��1�1�1�1���\[�ZMA�Z}X\���T���43�4^߲Q�'� 뾠l�o��ݧ����I���HH_Ѣ��EF�>�} �4A�h���GѢb��4!�hCBІ�4 �B�/F[� }r]S�І�4!�hCBІ�4!�hCBІ�4!�hCR��]x�(�u�hCBІ�4!�hCBІ�4!�hA�<��Q��\iY� ������h0I"���*3*/���H���4ڃ��8�#����!�@Sd�c����v���_��e�%�7~<<���o_��+��e�}��i�x���������������BVF�����K�y�g<�_��~���,;2�쥨���]9O4�.C�i��ʹ�=�����N)).�!�S�6f�iI(��M��+J��i��[h�&;�C	P7�J���)u��\B�Z��Z����=�1h��4jfIJ�����9�W�(Z|P$�n�7�&�����$���Ϫ��`�l�� �z���7A*J��cd�����<��q����aqC�7~���1ߙKiuT�f��:ƚ�ʙV�,��M��g�� ��b�+���2��x�QY�S}X�[7҇REQÍ7e�S&�O�o�-�c�F\R���3�M�?u{�2���\�i���B����ib3���Y3��sԋk��iM6̂~%w�ů��M
O��o�mֿ����nuoAu��S��\� ��b�JT��t�
R���&�l�zI)/@yK�!��D8δ�폰��Zm�"�-Pb;1����-aqib�'��=��Vz8Kv��8�Z�+��c�ꄒiÈ'����i�;�&�ti���t�&���������dmܨ���E��ȷ�i��@}hEZ���4���U!��>�O�e�� �q��X�����D�R���ҿ��0?��2Y��?����}L{�Y��35M�$ń6��V���۟a�k:5�ָ�PXZʝČ<�G�7GyۨH� �u�����2m$�SL�9|Ap�\;]`����]�XF��\]��Tب�е��"���P�}6/U<�1�nd�X&}��.e֗��&o�/�#Q�
2zs��J؟f�)Qg��\��fFmW��Y��v��e2k���ct�� ��FЯ�H��V�I�bF���ia�;��:�Rdn��=* .�S�N"�!E#��۪F�"��ԏ��*�����X#���;�S��D`���2�3�pDE���1�\��x.Z�`�`�`�j�z��r�~�� j�5{�|�h�h��2222222222222222222222222222222222222222222222222222222222222222222222222222223�}��%�}���E����ċۑ����#�>vӎ�����.��׸���"�c-rmo�E]�,J%�Nn��C��]��뮡�i�^�Ln �&�����"\�+	�o��Kk>�U���k�.C���ߗdլ���͗�#�?n\D�oX�&3]���H����Ƀ�"e��I���ӯ�a�XY���^m-ʟ�����Z����z��T�Ue̿�n'��~e��KnMJa������}��4�wgìt�P���y�9HӔH�S���b�ðeA�++�3iOH��eD�.�x�������-.lk�,kkf���1�ND����ū0'UZ6^܏��L��a��{r>�/>�������������������������������������������������������������������������������v������������������������������������������������������������������������������������ C3�~*]��Lj��T5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT5P�CUT4� �s��Z�Rc�P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�Cu�7P�A2A˙�-d��f��(�hV��}�U���u� W#���&~^G����ˊ����A��Kd��7#�{��
�י�������/D�L����%sӒ������^�&d��E&k�X�(�"��n.�Ú��L|܏���)�ŏ�0�"�L�m��� ��qθi���3>
�i�p���E2IE�d��� ���r>Ǿ_�Fj\��Zt�׮uޝ�vB���U���1��rUS
�U�V*�0��5b����9� G������c�/�1�r>����$�w��>���L#	�}���i2��,���>�!*:GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL��$t�2GL���������� ,          !"10@`2B� APQ���� ?��3�Lv9�#���O^'�q1����X$r��hJ#B	����N4\l��x��q�8R��5�5=ǚu/*�a��H_�,u(/�98��NN''p�D!4g�[y�n$�7�5M�?>�[Q���Cf]�2�LYv��ŗ�,��cX�w�g�X#%^�i�.�uv&�+�����G�b���ku�,4�)JR��)JR��)JR��)JR��)J_d�jҔ�����Ox�� 0        Q!1P"2@A #3`p0DR���� ?� |S�����z�aS�(����ܮz7ԆdwolTE�)���BH��n�]����i4�M*��wB�(��(��4�N�5S���i4�M&�I�V������f١hCB�B�,��v�=,��,��,�V҅�Q-KRԵ-KRԲ�K�ƞ�e�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�����zX�+��P�4IWN���c軌e1Ȥ)r!�F�3IY���6�=aԪ���Gť���6��Qй��OD^�!WM+��7� ��؍�������>5jZ��kGD�� �"	"$��褎D��$_���_��K�N?�%�_T:F��>$]IC�z�5�Ģ�(��(��(��(��(��(��(��(��(��+���/���,��,��,��,��,��,��,��,��,�� 
���Q׹�L�g����ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ���ɸ웏ɸ웏ɸ���ɸ웏ɸ�?\�Zx�#��ϯuE�ڼ5ʱ���/��(zf���RHt���^�q�4�Z��7�����G'�/J蚎�/��ĿO�i�֪Qe��sQ}Pl�1�M^������/P�'q�Ʒ��N��6��}�|���)�^��'���1ZK�Zw�E�Zi[M���wg(ppa���ppa���ppa���ppa���ppa���ppa���ppa���ppa���ppa���ppa���#k;7�?�� I 
    !1"A2Qq� #0@BPR`a�3r�s���4Cb���$5��S��������  ?� G��߷�M3��!P�b����oTeQɉ����֢��1�QGaY�|����K��ɇ{�fG4��k����*lG'Y	"�dq���� 	\.l�燠?o���#codʷ��JOU8�� �p��j9�&l���O�u풓���>�wy��g4n�1�)��Ȳ5�@_�y|
~։�a��N
����I(��b�rܐH�YpRK�\����G��WH���g'��M`���kMK/�	�F��1���5i\��P������)i��]z�����������\*Z�c��G�r�@�9�^St�ne��}\n�&���?�afW��@��ss���:�T�����4r��V�s�) �?g��%%Q;��r��ϒa�U�A���km[��:��Z*�O��ؙ�e�GӤ�o�㢝��|�8����y&_5)
Ve��� �L��*�jy\�n�w!WQ^�)�S�}S���.�M�Ꙙ#��U�n��g�z�+� 04\��~9`p��r�D`��q�Y]Z�z��6:O�n���'��Z�h+����&�K��sE���q��-m�'E$P�8�抷H��U|����G���C.xڱ��3��U�tN�z���Ϊv����E\���ۙ���4�SFK6��r++��-ۈ�ʷW�.��nOr����k���Jz*��}�*
*w	]Â����o���r����u!�)Xo��U�SoP���:����k���,M�F4� ��2��,3X�m��$q|�i�j�;���x�pجls�[:v[����R�p�ce��i�2�T2���,O/�vi\�DE����ڣ|��<Ŋu4���b�O�7��;l~�gP��V'9�	]H�ˀ�Ws䑿	9)$�ii�\��K�O�'ҵ�{_�әN77+j�Y'�յh/�{NL��n,l��%-\A�Iz�?�+3r�z~O�=DnÈؔ%��.��-��Bbyq���%�� �21�U����Y��h�18�9AN�k��&�Jc�������D��[p�j)�-�������-�5#�&��Us�b�pҤ.kI�j���4T��=�#c3��VPtc��|��E�Auc;�{.�>�Z�fqo��ѓ�.��?j�o[%�?��pi'����^nn�~DhB��G/�#�9B��,5�)�-;�z&M�]m�&y�qX�<yp#�ə�Q����I���>I���
!C������3�8uR~�`a�푠��H��3���߈;K�����"��`���T�s^��w��������q)vo���v'��\�؟�4�TS�.ձ�J��ܠ�\&�	잡���櫚��|����a�-l����鎤�*�#��
(5�~��n���ȹE�yG�B�Gy�FC��2��ӱV1�3k�)(zK�o�����u���P�M��+�!Wc�Q�¬����\Q�ܳz���&�i�ۛ�6O��>,/����Ǒ�����Yx�\��Z1��s����Ӝ��8@S�eC�i'Ov;�E��ȅ<��`j�
��X�F�.�����B5U�o�T��'rsƟ��r����4Nt2�	�R���.wj^Q���Ur��y���U���7Q2��C��r�������UU����EI��O,MŲ̄;�E�n
)_ȹ��ob1QS:J�72F��OMTǇ�d�8��O[q�F�~��
��I �B�J������A�_���V�Ųm�l�[���Y�Ep�r�`wz�`ow6�A�Vk@�V{C��y�����sA#�u�w,XF.�-�ެ�lY~�b.�Mef�;�'D�{���m�VX�L�r��Y� },"�����Zw�N�i�)�8���N�X��sB��f��]v���|W]�+���o���u����]q��y]�x�%�k؃NN��~�y�f���j��T�m��,��AݾK�i�7�U��j�Z�V�R��@��d� :Ĕ<��x���r��9΋Y����m̔��y.�BFu��Ջ
�����^׊��W�⽯�x�k�{^+��Xc��#�CN��d��F��ꛍ6D��Ьu�]��h�\�lA�^��fЭ�{��a� ��)�-;�|��ӾZ�>[ꮯ��Ǌ�7�j=s_#_T�܏����y�����E:Z�4�����4�U���?R�܍qG�a�W+gQU������?B��a�V1� 5�+Z~�bs����p��oyX�A�bq v��#_�n�����f8�sa30;���]3��'84v�v=�B�n���8h~�HA�x�F;�����;�}��޶n;�����#u���5lB�<Ux��uǏ>nn�l�
�"��jKq`�俱��
���k1�t���ٌH1Ăg7�QI�`�����{�RO%Kdie�]
��G|!��2���x�4..�IP��B\xa��P���de`ߋ?�}+�wG��L�c��9�'��7߽���C3}�S%�o��	��o4|{B?�'~v����u�#���./7˙�ɛ�D.����1�}O������}��ޛ0��.��Q����p�ؓdd.��5� ���.�d��%�%l�9+7�Vп��x��c�W"�8�\J���_�b�[8#g`V� T�`�_�`�r?D̦��
�K�����y�5T�ld�T���3��,�nɘ���cً�X#ɭ��{x�F=0�m��'�	�v'��
~એw;{�pp�y��#l���X,��1;�Ni_nf��'C�ңAF_�O�N�_t����͗ƛ܁�M��1��9����뮨�'��+�� �E������cdNp���Q~P����1�P0���IӶ<î���c/p�mIe�n�+���Ȑ��H��@�%E����ੁ"1�k)RV�i���w����p�\
�	i�Z2~3�B�����:�F�b#!��������kE�J�in������M���s�Px!�m{&X]2�F�Y�������X&]�e�E�/�[W���	�'�'\[%��ųN-i�l�液,��`��0�os�E��ި]Q�Zsi͛AY4n�|9��!�o⡇��y�Y4�?Q�E��z]<��^�N}=��$�׽���Z~A��*xj�dr�bE�T���7�rF� ���5'D ��a� �B��͸��]m��)��ũ�i�3D}x�s�h��kM���ܟ��
�.0�T��;Xֵ�ldq��4��`�U�O�lF��PS�V�ٷ8��M����N�=m*�%��[��Q�@�a��~��JVTC����=���:p��,�QITֶW��
��V�2��ioy�zFib�I�	����䑬�9�������$u������r`����������UG<�sc�����c+��<-a�y�����Y�U+ ��jÝ|L�_�~ի�4�clֻ],�R��i'��*����VY�� � ��H�U�k�.O��� ���ozR3P�Ee!�����0�\�W�Y�$���QRkOI�� �� v
��F�2��[�S�\���ᔉ\5Qtx�$�~F���:3�C���b�|5p#|��W'MOM�X�����N���X�����J�����ͯ� ����HH��Z��v�r�{̪�f�>�0x}9�NZ�m�8s�U3�7F�=˔Q��Y�7̪:�Ex#e�댺��a��#-�c� �A��x�� �#&����9:]�,a���T�77ok5��T��Yäqq�����V���N���1��r����p܃�\����2����^�E��h�Z-�E��h�Z-�E��h�Z-�E��h�Z-�E��h�Z-�E��h�Z-�E��h�Z-�E��h�Z-�E��h�Z-�E��i� C9���U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��j�Z�V�U��u�Yg���]\��/�v���c�>��j�Wi}9�{����)�6@dn�a�/��A�q����؄�U;l�E�RG,����jjanˍ�Q���n�ٚkd�{�'V7�0���w������uh��^�ZUDl���ﾩ�;��ݣ)��X����ϸ�W�n�B��wFa�'M.գ��iԓ��F*�/����kwTؾ���h�i��%�[*ƍ3�U_�E�� �ϸ�2����~P���fs��it�J������]�F��E��}�~Q.��:��Z�
2����P�D���
j�(p�ٲ����ٲmL3l�j�S6����c�?)������N���Y��wz,������ ,       a!1QA` q0@����P�����p��  ?!��OƟ�?~4�i�	�#ER�~�.:{����"�;|��
l��-������g���!��w���N��&�\�q�QBU;��lLI���&�S�!7dR�	�5C>���J�H�3�!D�7�Q����2zn������<74�͚~���M=�m��3J����B��� @?�?���&�_��v�;���6��ۥ�lN��VL��V�
K��v0T�21�S<�J�-�ii �ջ���uM/�!ܿ!��^�)��E>���:��2�U���I9�ho�.�����"4�ā��~E���P��'��F�>�rq�ho�֔6!w���TՕj8mkp�4�Z��o��ŷ�{>���w�>�>j�!`�5�5g��� ��G}�5�A7b��rgjB��_�`8��@�B�pR��j^������ਏSk� �%���Þ��i�A�E_�� ���9��.ݡ� <�m�JQ!}��)}:���KA�{���>���~�J�o�Y� v�����D5��vbB��M��E%}��_�[��zcF mQ�i*-6<x�m�'ԉ���[44J��~�ﺬ����T�;�t��MF�d�L'
ZUz�Oz{>Ə��r � u3B�D~��.�&ԧ`����M�k��>�����B��VՇ+:�0�V���goc��@~�5w��v���!��w4D�����N� !�x}CE�������cOFe3L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S1��K��BÀ         �"��0�eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee}	��O�{�Im�����x����&��_M*Lh��|h�o����>�1�![��R�H�z�����=Χt#�~���X�߰*¶4^�v��[4�4�7�;x�S>��M64ǡ_�-����T{�q\� ˣ��:�ۇ���}�)5��h��w�׹{���~�gv��Y4EN�%��6h��b���=,�	�#�^��J.M��eI��)#v�o��:m�F9\>�	��Z��Z����Dz�X�m69{_pڻ�h���]�Q�*EB �F�_'�,�P�+Eٍ���Թ�?Ww=��:r0��F@GJ��t�*�Z�1	���≡��C����	���M��~��cMf�m�%!K����M;d�!_���Y��b���3�j9L��)�]����C]���3I�q���
�O��;�\cM8�o`����Ň;��6F�tHK`�\bn�Okq��"� ��A��N}���[_�f�oK��'/�Ug.9uC�h�n�N$�2��%3�J��Uo���c �=��-���j���f.J����(Z�E�AS)8F�_�Tl���7Qh��5��.֕�������t�J���Ȏr&ku����3Ihh����˳�i���~�xFD��A�Ң2�6�JtDɋ͌ӰHV�0�jZ;���#��[�oQ��2ջc��
��� B�����5X'�{~�������p���oxn��s^A���Z��*��6��xH`%?^�V��� x�D~�#�;E'cN��swC&�o�/	Dha���*�0*~�GI�0$�	���5z��m�m�m�m�z�-�v��
d&=;~�B����Ӂ(���e�� (D?����C�!���%*B�J�*䫒�J�*䫒�D%�r�F�$cS1XG%\�rU�W%\�rU�W%\�rU�W%\�rU�W%\�rU�W%\�rTZa��Ft-���R^�$�ܫ��.K��.K��.K��.K��6��p��@�We�m�Z�l��U�3��8�3��;�?�a��S�&���kɯ&���kȟU���n>T�(�^���)JR��)JR��)JR��(��>���j�k�Љ|�CES|�Q=~�¡��tJ��{�E���c�y�/��� �uV�I�JcJ���     H�^E�^�J���    
I�ݍƒ�｟#�m/>��MֽA|�&�O+頯eٴ�$J/���0t�wa%~~NSd��7F_}����zg�$_K_O�����{�MB�!B�!B�!B�!B�!B�!B�!B�!B�!B���G~H���eZx�l�5�ƶx����i� H��C'{?�h�h����k�M�#[gߣE�HM5���ti��${;�ZU��Z�>� ?�ѺF"�&���(�	��(mB�Lj�4(}m���Mb�ֺ�m|H�ً�m��p)3f��&�i�,6�eCJovD��v��c�a/��v�����	���C��v�_�s�jAh���9џB�X"�-��1IM��M��طb����v��t���^�n��ϻ���rʥ&��X��NP�pLhq�v��5�9.����$j����?�*܇g���_g�ps�f���E>Q�:1�2qq4��o�
h��2Ϊ�@��[��kh٭4��l#�?#���k�t0��:N�S�-/��k�S��Q���pˮ�%�v�i 7�Bq��e_�����aUY�b8�^�au;�sP�h9��z�]���T���l�3U�v���{��M�x�C�3w埔6}�PZ����B3�V��#_L�/�y�Vu���b�x�h4��U 4�l�lJ����~	��}���4�Z=zmM�\E.H���+e��[ެ������T�^���W���7H�C%[�艫�{�\W�494⤋�$��a�:�^E�dit���M��� (� ����T����4�j2�6�IF|�U����X�4����P��uh~�_n�Fpm�̱��b��?!������M�o@����M���8�m�S��)�}�a�Ѹ's��ѳWx��,����pdکpƦ֋7�`��ښ$<�1�n�A�g떇Jչ)!�i�ӣ�J^� �?F������;!U����Ӌ՞ˁt@�.�+��RD}.�`7���S�֞� ����>+�����SIte�N����G�h�Ar�]�d���hz$�v�=/}��`SA-��5z1!z̈�J��zr&\��&ݐ^������l�RlŪO�!��*U.{�wZ$>�Q_q�ӗ�l�� ]ы\�{!�j��C�5~�)�B��!A��THw�:=��BI(�����N^�T؟Z��X��_n�j5P�IAMZ?��H�dم캴{�Iѣ�.���Z�X��D�Q$��tĺSuCI%�5�D6Ph֨H��֭��B���	[$�%l��l�U�P�m���l�5��`��Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�X��'}=-_��Oѳƣg�V�F��z6�B��k���V�M����Df5oU�F�}��&�h��T���`������
'��?�|�7}��K����ҟ�)~��;}z��u�����pLإ� ��o�ǩ�[��bd*jSz5h�{��DԦ�=.����~����J�Z��s�i�����B>����ힻaCp�����4��f�6��P^���c��K���-�/�I"ID�
�ѓ�o�b�Jd4Zhť��Wv�ۣv'%Ʒ�CB�1�z��L����&��gB�F���KGVO��N�ҭ��K�URȅ$�:�=94n�q}�  ��j4�k^�󄼋�
��{���z6�����Oyh��׋�w�g� %h����Oc���� ]��N�mM�ì���T���A��^?_cI0���Ernw`���ɱ���[����X+I���nH6�U췰rפ��[P���˖��Q%� &���EE�$����jڸ�7�ڈ�\��������hإ�h��~������BU���K��E�]�����}UUUUUUUUUUUUUUUUUUU"��l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�5�ƶx����[<kg�l�6�)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR���JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��/VR����)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��z�)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)D�Ζ��f0�2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� �2� T��%D�%��b^B���J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�*䫒�J�.K���MXyچ׫�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�d�&I�eD��[z=.0����^�hJ��z��WHW�]���=u�ί�2���h)�����nĥz��h��{���et��� QUӸ�t/����6�o�3xѽ]`�Kđ
:��c.����^��qݏA� �^�$��HD�=Y�§�� WM�_�e.��-7U��W.J"�w����U{ ю������N��V?	Υ�Q�Ђ���B%������ �+�ί�2�Ҽ�T#^��/B�lSU��=k������F�D��"�Z,�	��4�B1!�;y�Ծ�)Z�t��2.�^����� �+�zf֏�:R��/K�2��Ų;t��Ֆ����7}vz��np1�B�!B�!B�!B�!B�!B�!B�!B�!B�!B� ƈm������VefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefVefWЉ���[<kg�l?��      ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��4��<��<��<��<��<��<��<��<��<��<��s�<��<�"9���.8�(�����<��<��<��<�G<��<���Sw��(�����<��<��<��<��<��<��<3�<��<��<��<��<��<��<��8��<��<��<��<��<��<��<��<��<��<��4#<��<��<��<��<��<��<��<��<��<��8��(��<��<��<��<��<��<��<��<��<����,Pk�� � � � � � � � � � � � � � � � � � � � � � � � � � �A�<�� ���<��<��<��<��<��<��<��<��<��4�Ϲ˜t�/���}��}��}��}��}��}��}��o3�>���-���}��}��}��}��}��}��}���(��8���}��}��}��}��}��}��}��}��<�����y��u��{��}��}��}��}��}��}����/� g�U���}��}��}��}��}��}���<o�%�Q��h�XU����}��}��}��}��}�(����}7�}��}� �}��}��}��}��}��}��<��z��=��}�����}��}��y�� }��}��v����	b�	�8���SM4�M4�K%V}��}��M�.~-<��4�z�/<��<��<�-��<��,����<��}��}��}��}��}��}��}��}��}�߽��<���<��<��<�O<��<��<��4��<��<��?� ��<��<��<��<��<��<��<��<��<��<��8�<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��8��<��>�<��<��<��<��8d�Y�?X�(����K�۞�Z�c�μ��<��<�� cb�>��� �̓��k������j���<��<��<��3�|�G,2�p��~�o~�]}�� ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��'4�M4�M4�M4�M4�M4�M4�M4�M4�M4�K��8s�<��<��<��<��<��<��<��<��<��<�<�������>���}��}��}��}��}��}��}����0(8�%8!}��}��}��}��}��}��}��W��<�� }��}��}��}��}��}��}��}��}��_�<�� � � � � � � � � � � � � � � � � � � � � � � � � � � � � ��<��<��<��<��<��<��<��<��<��<��<��|��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<0�0�0�0�0�0�0�0�0�0�0���,0�<��<��<��<��<��<��<��<��<��4�q�0�0�0�0�0�0�0�0�0�<r��=��}��}��}��}��}��}��}��}��|�/,���0�0�0�0�0�0�0�,2�2�nV��|0�0�0�0�8�<�C0�0�0�0���� � � � �åK� � � � ��O<\0� � � �	�N�00� � � ��<�� � � �!������ � � �(���;0�M4�M4�M4�M4�M0�M4�M4�M4�M4����<4�0�0�0�0�0�0�0�0�0�u�<��<��<��<��<��<��<��<��<��<��<��<�� #           !P01@AQaqp��� ?��s�4�K�)JR��)JR��)JR��)JR��)sl�5��VjT�l\f�ѥ�I_�(S���=�� ��B�Vi$cj��T��0BL�+�%��VI��I�^2��t]�������JTTTU�{uV�t�����ĩ��~O��� ��4�ж���)JR��#�����)JR��'a�tX1V���>��>��Kr �n!���7l������������5�vbD!B��UKJ=���.� ��!B�!B�!B�!B�!BK�EX]oB��*T�����`I�����2A����?��4QУsq#�����f{Kq�^�74����v�wCR{�B�1U1���JVB$��"�"�PI"""�Eܜ�)JR��)JR��)JR��)JR��)JR������k8%����Ĭ'�B��)JR��)JR��)JR��)JR��)K�m-Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye��<_�Bx�OZ?�k�P�c��E���&�w&��>������&.�?!-}�e�������������������FFFFFFFFFFFFFFFFFF"�x���� �� '          !1a�@APQ0pq������ ?�o?$!	�&0�!O:��.JR�K�22222222222222222222222222222222222222<�	��L��JR���	��N'��=�, j0�D~	�D�s�-�e.+Ƌ"�9��&+Ȳ$�
�^3�O�<��a~<^DIJ5 ��QElɄ�,��,��,����'��Ī�x<�ZF%O\�*(��"]߱�DQEQEQE�X���� 	�ԓ�C���"���9�s*s��� �� �c�ME�ƹo�L!0�&EI	�.n	�{�r��R�ҷ6�P�����$�inL}L]��C�e���S�7�H\}fh�Wѿѭ�h$955�T�ﲌd�71�Q5}�Z�dD֏t�B�:��=Y<oS2�K6+دai��V��r�xW�W�|@    ��%��)p�/�=�#\6�eՋ�{�X_�c�"
������������������������������������������ � � � � � � � � �	�ᴆ�j���gg3������vs;9����gg3������vs;9����gg3������vs;9����gg3������vs;9]���gg3������v/2�������w�X�m�E\�Z+4TO<%�	�
��w}v�^�4���k^8��b��
�����-H�;�1*��e��T�j���MH׿���6���'4Ctn���&��*c�qAB�!B�!B�!B�!B�J�ҙ¯��$�I$�I$�I$�I$��B|��� .     !1QaAq�� `���0@P����p����  ?�e��实� -t��k���]=�Z����O�� Y-�W���G����S��_D�lP۵j�����W�lΔ�J&0�j�ޡ��]֭X�/�	H��cJ��	�I�����ߪb�ȍ����D4L�SL�1܏TMh�9IGX�1C�:��]��[O8�h1��H�܌�(ϼ\O"fgƭ��fn���)u�E�����K��BU�8#�&���h��+p6(SЃ�$�m8',m�({$hѻi	SY�&4R�G��ҢV�������dn-Y�*̔�̶�P�4�HF�&���	��,0�%�+��J0����= �I���=���q"��'RM��`���oqay+�ɫ�Ll�YWc*CP����3^å�gn���[hr:��h��Æ��0h�o��a��%ަ��K�S��@\����2�Afm�ԏ�Bœ}~�c����Z����!!��	L��� @�r�G4$�d��,�,�}\�G6ī�b�)W�x�	�|�m���gqr�`���蒝)j0�ͥ�d�V��4o���m����_����S���0y��Mǡv�R���}=�.���l�f�^EA�b��֯پ�p�j��j˕�K��d1XKt]�,��S�x��oIGI]�MKb���:��m+Z�=4$I˦'4�X�_q2
k	2��ևi9V��=�A���J��Y��]&�\L�mI_Dԥ����l�#��;�� b� �#�7�.K�6[�"U�"L��m��������XVޚ��v��>�t��#�E�Jm&)*ݡ\d��~������Nw����)�E��M:��?����A�,la�=�A*����D��bd�]�����a;�#��W���p�o"�V��_%��b�]�>w-1]C/��B ]r��2{�ۅ�J��;v��G���.����6��ݳ���\1)�Ѯr?=�ڦ�����&t{uO��c%����iteՕ�3�9z�_�z��>����w��a�bUnbN����H��S�]*�ONhIǙ�Ĝ� S5v��՚�RW4�1슦�e5\
e����Q~df`�닦N����'���2OI�	�B�������0�$%'��{�c�i��(�Y��B�_�Е��a�S��W�ͤ�:(BH�����OO��IV5�=X�<p4[ΣQ�n13F�)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR���vLi:�^�E���2g��\8�yG(���r�Q�9G(���r�Q�9G(���r�Q�9G(���r�Q�9G(���r�Q�9G(���r�Q�9G(���r�Q�9G(���r�Q�9G(���r�Q�9G(�	�C��7c��Z~lkF��I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�H�+��Q��bPǠ�+��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��9�c��'�)�.�����������%�F��s���Sv"�PJ����m-M1�ȑ�Ыr�ʊ�����8OTG�<C����!39W����5�k�1����jԣ� �|��[�i��<�s��:�$U�-ܚ����\sVٮ�qQN<X'�:��*�qN��ʤ�����=�E��2�Kӣ�5�2��[ш:�,x�_С�Q5�]S�Z��#�L�/A�o��" ��ޕ�w��O����Ѝ�(��&�k�����(Y�%�o_�Ͽ^�o�P^�Q|�۫n�⯂m��Dd��9�������^��m�!��܆�ĵ� �����ó2U��+��.3��s_"z�:>����n�I�Jj,�¸j�\�dy!B|�}����|���	�R��}����|��:��N��K�}o��o�i8\��i�?�>�zt}�Az����l�;T�crx�V��2�P���4�t'�iZ�Q�*�,�4�����SO�)R�������I���
~N=�i^��iQM��hi6��U��-ُ��R4�6rt�\�s��"Q)ʾ�_$6�YE�V��[�&�d�!ϱ�M��I߹��I;-/U�
��n�Mzj��}d�z�7��I�a��ӣ��j�jj�@�0��9��VFV;f��H���E����ky}���lt�ʂ��5�9�Sq�]���c�{�;˧9G�m��SK��4b
�'��4��}92!5u�0��5�K7Mp5F�b�Q��b���� �����VLA?�U���fMEuy�6-���iȪt�o8g.vѺ�+���Ԉ��U>�J���KQ�Q��'YFT�����X�{��:��^va�����Q�!Yi7r�U�����8�tLm�R��]Q.�"����W�G�����b�����*I¡�`�3V�I��:� 1�M/qR殲k�f��~�SO�����^��g�W�����
�c�1$W���э`��m�F��f�x:mk7��H]�e��{Tނz��RZ	�SĴ��^�_16�T<՞�&�>���uX\5u�E�=
(�3�ۜ�����V��
۷�Ymԇ*Hk�F���&��o�Ɉ�:䊿ʰ�|�\E�'G��7�&I��!	5���	}����|��[\�E�#v���XK�!%�H��~���>�j���bO���w����4_�H-�N���fa�R�G	���N�:��4�q�ck*�A�)�:�?�e�o�����;Q����i�6�M��?���W�f���ͻi�����*�΃��Tod@�m�4T��h��`D�o��������W�G����K��K�R��_Ϥ[&}����|��L������5���ӣ��j�ƢV$��[���-�\�zM/�C�l��~�W�G����Df{u}��oy�f ���c�_s������_���?�g�/�� E��뿲���s�q�9�8��ͤG\��<:��,B�����9�Tț�p<�'���p<�'���p<�'���p<�'���p<�'���p<�#WT&k$ѫ��� �F�2K�hZ��$l�F�$l�F�$l�F�$l�F�$l�F�$l�F�$l�F�$l�F�"i�y$��la}s�v����^�o�P^����6��#�S� V�q=���yg���Y��GB��(3��^�{�%��]�%��]�%��]�"{��R�]Ň[
I�K�a����;�n�ە�EQEQEQEQEQ[�l�))�*1�ku,,*P�:Ez%�e�$�{���^�vW�+ݕ���e{���^�vW�+ݕ���e|��ƨ�Z	N��LIT�L�p����ӣ��j�-5���24i��EZ������r� ��'���� ������?�� �� 7�3e?����2��g8��p3�����n��q3���8�����q�'�q�'�q�'�q�'�q�'�q�'�q�'�q�'�q�'�q�'�q�#�~G��͉2�����Am��y�M-��ӺwN��;�t�ӺwN��;�t�c�M�ʌi	�VW�e�5��S��}����|��j�,ʥ�WZ"�d$�����T5Kn����v���!D��OۻԮ�;�D{���e�,�o�lSB���'U�$Hڮ�	�kӣ��9�'�lN	?i=/�/�e�������X�>Q��������P��YY#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏b=��#؏a�R	L/O�^�o�	$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I$�I�zz�:>�+���'�G�Ⱥ��_�vb��y�a�Q�gm������� ����Z�� �?�_��|-��u�Ļ�{hIevw��@��	�����8]!�ӣi*1��d����8/��;�=�����]A�)���j�`�]��!�:��<����@���S�]�#-]�r:���W�ʑ��7ub�R�& �T��z
e~D*tOF���Fŭ7 ϫ���S4��*9�&�vh�EP��8N�H�1�$��V$04k}/S-[���T��ǄSK2=0�5Q�h��JQ2�-1��i��q�W���(�gR{���b�(�u��CK�1~����Pb1Z��&Ňk�]����'�4M��5)��[�Sw��5%EGV�J����"�z�k΅�l�#A���� ���IcUP�n�KXH�� DeOF�z/����Z��x�d�q!�NuI�ʫT_����at
'����N��Q�����J�zP�Ltl7*�&Ҽ��.�K��#�ǯ�L�q�sD�����	7�W��i��X�R�`�z��DOsK��R[��.��R��m�Um<���/���1���R}��#"^Ⱍ���l�tIi���,|��R��s�c��I���	I�hQ�� IDV��D�h���)Hu�>��dSM6t"&�"���I�̬�V�� ��&���2��S_��{��$L��Լ?�4�@�!�Ru����g���U������ `�A��vv�1r�#Ĳ���W-��� �ܬx��ij�DuCzNQS�G-w[�#��m�X����5�;A�Ɠ��,��&��;���h,4t�z�3_dp�)��{��¥5��Ja7�d���S�c�F�-Ur�h��7��b;�C=�F�_�!b���m�ZD����mw��;&)��Z�������$�Y"�������&�x)FLw�S1����&���H�n�G�dJV�2ʹ�V�oR�*�]i�m}I�ʯ��xi��FFSJ��q/�њ_��+�g�А��щ�&e�z2�&6[y���ETK>�^�P��[ɕ�v��)��cy�Sd����xl�%˽��ZA���W#
]ăl�HE'[�O���AD&��u3�l;�/ѣ���ES%��Sil�"�X�[MF�+V��
^ʃV��̸[�*.Ri��Fǔ͝u֚]	�6��&��O��}C�:�m�tmD����S��VҰ��o0H�]-w%ʋȩ�+5tF?<�����QNrg�l:��Z�O��"��վ���;��.~���Q���BY�]o�X.��ն�K�2`�i����~��L���T�&Y,�OQ�*�f�f#4��j�&R!h�S��x�6�B�k�Jc�-Ft��C6u�u+�`�#Uua�p�<K��rjN�
Q�M)!}fZ�{qb.[v5�R���Y�zğ��Ge>�<�l���2*Ai������g�����Uv��J%��t1 DIa%�Q��m_�6��]���U5=ҟ��- ޺]P�h��������ďE#�U�=GYO�\u~�ԛ5MTˮn�� U˫F��6���X+��֟*�qX^��>� �K��,��g���$�CD�T0��K�q]ʑHM��	n�>. ܭ�hAE���B�V�h�j��Kp��5�T�R\(&�[���}��*Z�˔g�qCcUjO�/�$���NII$��4� ��Q72�<                   �!*�	��� �L+�&i���I�_���OH_,ސ�F��CmAF�M��h%meH*OT��女iU�U��hin�����Q�QS<��gլ�}�qs�t�Z5�A��4�J�q<4�h������S�熇���)T<�2i=&V���&56��K+L���j+��W;�u3L��-�[��F6�,5^�>!l��I��n+(�w8S�U.�M-6�LguK`��QJz0��/�ڼhe͟�;5J��o1�ič���E2��t��y֖i�l,��]�꒶nT,�Vǣ_���J�\��(6�$֧f� ����Ir6b�~ջ�xN=f5��=�J�٬p|R&+}a-���D�$�|�F�ԍ&�p���W���Ъ@Z
"d�̒�.5�f��8���}� �����[V)Y=��IID���h�[�D�đ%�I=��ZDe����^
�Uꆌ�Z�:��[X�{�jN�+M��
FX"ݩ��%�&�~VՅ��ƍ�6����k�Ia/�4�J�m6�b�#:*�'I��"p5Ua��=�x���H�zk�*7��)�G�T0��v|�\ٮ��W��N���׽�Zn��h��	$�,k٣�j)��o��L4�p�Q�n�S��5#�i��qkq��^�P�,���2�J�$�Jx�cV��,	�Fmo�b_*�F�QJ�k(QkiL(ۤ�$�z�tG�tuR7iV�l�Y�4����x�i4���g��MSQ/�_-^��ҙ������N���;����_��E���HHǎ��8��8��8��8��8��8��8��8��8��8��8��8��8��8��8��8��8��8��8�j�����UUUUUUUUUUUUUUUUUUUT�Z,>X          }}�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�w�q�j�zz`Q[���sYgy�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��y�w��yC����i1�(��;�P         �&zq�M0==!�Ѩ�w�O����� DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDiR��E��=�	�~P���B�//�ij�8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/�����8�N/��䍄n�MF���|NL���� �Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=��S�Ou=�Sǔ���	�%AT��L�"���b�)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)JR��)}D��P�j�/�2�2���(��a0'W�1������ddddd!B���"c������?����e�-Y��K]�I(�ꈈ�HM�ӄ�E�4�A�c�C�F\��}�F��Z�~�}��G����Zp�cSi���F�/Bk��̐����f�ܔ�]�X\j4�y2Ly,*4�Q����Y�Lv��NB)�b���c5������(b���a�V+*"}g��_�V��Q����+8��7<!����]��+A�}Wy+��'�Jɬ�o���dҴ1�3~���l���Sgj�����z	8KkV�L�#G�g�~>%�}��e�C��}C�J�ѥ�C���'������T�BR&M�4�Lu�.zֳ�w<ܶ���*���D�m����1�v}F;��.�e�e>åܶ�U�*�,�z���jt�F��b�#�]ٿ�����|GQ���1QQQQQQQQQQJR���CL����24X�����(��/���/�H�5���_
b�������șE�ȸ��J�.&�_'� � � � � � � � � ����؈�O	��9�'qg�a�Wf{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���{��'���/��Lj��Q����!B�!B�!B�!B�!B�!B�!B�!B�!B�!?��_��
```

### `src/flows/rewards/assets/kyc-demo/personal.jpg`

```tsx
���� JFIF      �� C 	#!!!$'$ & ! �� C                                                   �� ��" ��             ��          ��    �( �(~��|&�=���g�X�-)�|!8k	%�RF��׺�,�Z�/��m����0F�Z��?W94}6#�4�hfP         �OE    �� �YgP�j���((���5e�C�b/d$8l��'��H����N5f�A�Њ�3�Y&�L0�       [�q6r� �z�@   <��%�z E��/0���6p`lg�(�"8ͬ �2�_a}�,	��ğ=Y��{���ϔx�g�a��!��dL        P   =��J  ��9�|�a���r���Ǟd!�ч�Y1�b�y�C�2�����,�>�         ��   /��i�o~_�GT P     `r5P�-9ފ����>Y��d�t��Yq]�K}����|����V������5O��g}j��f<��Q�Ѕ"�>qZ}g���      ���@   ���r�V��Ǩ�̕�!�!�!�!�!�!�!�����F.L����Vs��}QK��:��>�_r|�����������(O�t]��k����W�ኚϢ�2uy<��jN'�ܟ[2V,�,�,�,�,�,�>�<z    1�                                &��                                )u̒DN�`                              y)�9q�ܠ��k����Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl���Xl�C,�  c�b?%�������������������������������������{ �܀   �$@�tttttttttttttttttttttttttttttttttttttttrf� ���A                            
g�]��\���P��HGX<��2�!�\X�`P                         MUkU�X���HG\�#͌%�7���}Ir���Ȟ{�Gm��B�P 1��T�C0c��F��           5U�W-b�r�!r�/#cӞ���xk*�^G�C7_ם3�h'ҭ�8x���3����}K���>2�t�c�l�f���o���4����'E�ӕ���o�-�ҷ���          �]�7�>�s�� 9tj�Z�z�Kr9b���y�'��9��E����}�\ղ�����ޓ���|��/�^J3�C�����C������ůd7�@���>[����=����Z9/:��Ǥ�X          =G��PUZ�s�"[�1��u�I����ŕ�=�                        &����D� c�)�                          	��j��-��B:�E��fy3��X�0�������\����ĕ�D�"Y�F��đFH�_P�z�S�Y�����#�bw�1đ�3E"��`�d�k�2H�ő��$�#IX�H��*j�Z�z�Kr9b���     A   @  @  @PA@   ��֫��܁�X�#�@	G���                     A  	��j��-��B:�����gi>���Yc�l�GwЖ0s�Gj,                �=�R��ak�M�^KQ���[)o�]g����/� T�V�\����r�!r�${e�,�9	���Y3`                ���K��r��"��B<��� T�V�\����r�!r>}/�\��8aܜ��>_�3���_DY>q�wnj�rv��}�d���@�          a���o!���kӹztﵸ�3������9M�u���8�C����Bun3�P�P$�V����-��B:���K�X�|ﯶ)i���^��9Ҳ栧��<>e��r���� ��Y�j� ���P�3lX          ����{�Nc���yo��|�/��|���9�.��n[�8-��%���18:��ȘH(Y.x��Z�l�9b���                            	��.Z�X�#�@              AA      &��h9b���R]�1�SQ̽�5�{���P��r�6a��*-c�������^��          �:>&^�:J��]}C���4N�C��Mm�V�Ӳ�w��B�ZW�\O�؝\V���A\v�s]*M�9r�(r�!r��F�Ť���Y
̬F������Tmn��[�]��
          ��4a�-d��KF�in�E��S=�Ia�5��ڊ���4��|56�
�,r�P�B:�q�K��#�Q֯\��:��;ԿP�@              ���#j�-^x��v��9+"��ۗh����A�֯h�*j��q}b��ɲ�.Z�X�#�Tw��U_�������qGU�k%'y�� P              �zn^Z�u�K^�pЭ�h"�}=���ܞ1��+��ج+q��c���u�\�e]liU���\/t�e�\�
�H��!@�_t��                         �.^{΂�q�a����<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<z<{錞�g@                                                                    ���	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	Q	QzH��@  1�����                           ��:�b��!0y�E�                         �c�-��!0�^K����_\|���cهY�j 

                    6X��` �,R�/=�6+-j9����ז��x�T����<9��%7Q�j��۟����_K�}?�k�+�'��'�_-�Ϣu��)�O����|zE��� ����?nf�P               e�\� r�!r�/#f��W��u^��5��w7,HX��?8����9� ���}/��<�P�����>[�����y'�o:��U�����P�y�|#�H               �c�-��HG\���f���ׯ03�{���(   
                    M�9r� 1��u� �=I��� (                         &��l �B:�BL�(��$�"&a�*1",̐Lzל�fh�$a�3��sa�$�1%G�$'�&_P晢��$�b'y�<�&c�*?L��dמ�k������0Y�ē���y3I^zM�9r� 1��u�             ��H�   ��     (    e�\� r�!r                             6X��` �,R�   (        ��                 e�\� r�!r4"_������qI֠�^�MN��<-�e���������?�:g1�8M��=�:��t�\�N�Ω�u�X                 M�9r� 1��u˂�k���b�jk-:�����c�f|���-*��5�cC�ֳ�	{���{=}![5�W�u��'��N[S���nv�G蔷@X                 M�9r� 1��u� �����g��A��                    e�\� r�!r5ͅkR�[)�3@       �B�%j����                &��l �B:�����nvk9�W�ǡ�ȼ��|�n;�0�s���M�J}C���Q��F,E N>��9B���]�3�,���~~�Kr���?ʾ0�?�6�L(             &��l �B:��t|�nv��^f�EoG�=5m��n����uoC�Y����Ӛt�B�8�ޢ#����� �/������a��_2�m'��[��*auC� P             M�9r� 1��u�Kue?�.����(s�       EWr�i��nS�H�� P@             l�˖��X�#�@                             &��l �B:�@N�no4d���                          6X��` �,R�.g��{s�Z�5V�}�tC��9{��S�X��Kdt�|��/�+ؔE�q�m��
������������W�[�뉽����b��hW��j��V�����\��^�rg{�Ԗ
��U^e��cuM�o�     	��.[ 9b���s�7۝�����P�P��K���rsX�/q�hs{y&�;��/scR�l^�-��󄵽,e.�uJ�3lإ>zƞ�ܧ�����C��s�C����F�髡sɛ{WU��5JW�����+�r]��SU�.|���l���2�+��K��u�    �c�-��HG\�7�Q�vܣ�� c`    
     ��`��`            e�\� r�!r<�X�&>��                          l�˖�@c�)��K�u矝����Ww�����'	m/J�� ��fj��a�i3��{��p�S$9#{�R^�&ӊ��T�*�"��d��2�l��$��@Z��ɞ@l1�,��;I�     e�\�c��9b����t|�nVQZC��/G���C�^y������u�
k<�k~�"���������.?��� �;Yv�}�v�uE�x����YAg��[T���<�C)C��y�73�4�F�/+��Z��z��y�oG�Qi����\R��>^�b�     	�v��j/3-��B:�Op����]y�Rt^/�x���	B�|%
{��P*.<    �=�(Y�� Z P (      �V�\��[�1��u�� V�jL��63sA=� U�k9	@                   	��j�k� c�)�� G �r�/g��3f��Xjf�Z�1s&�|�6և�}���ï3s�������                    &����B܁�X���   �_D2dN0�ri㾨���B"��                    ��֫��r9b���                              ��֫��r9b���<�                           &����B܁�X�#�U6��Lz蚜�wT;�F��/cG5�
{���DI*�ys��`���5�$kl�DY�F�m�w�(  ��p`A      &����B܁�X�#�\�G�v��:ؾ��<�lt�%��f�9I�^VIB�Z���=�-�PG�Ԭ4v酿;:Ϸ�td}�%՜_��F�ܽ���E1gQ�det'G��Ӕ�u7��/wHX�t\��Ht�WgΓ��U}|;��6\b�:��&:�W�����q��     UZ�r�!n@�,R�.o�o<���9�>������,�K�� �&�S�Ⱥ�d"��$	˥<��/&�L5&�G��#��$9�����(C0��B)DPn�9�$8����-��   ��5U�W-b�r�!r� 01��W�2�zq���3�ա��s��;��s��^��
�P���2Ê��e���vr|��{\x�C��Q��|>'~庣���������Jzs�ѩ���㬎�EPvy����d�l���SP�2��N�>"�~���}'���(�"��O�8+����:�` MUkU�X���HG\� r�^7W���j��I8�K�W���;-���<9�����u����㺹�>w��ڜe��5gV9mN�sV��������?[�xSktC�ܿ����|9M��Í��>�L)4:�C��æ(t:��k�C��qݠ�`�G#�n2���@5U�W-b�rĄt�X �_��Kp�,�)y,N�nC3�R�_���YFvRd\��N�Gs�;�
�R`_0厱C��9݂�^@�f��:�q׹�S�Cʝ����y�Du�#�S�[����ѝ����(2/\�HJ,    	��=�v� ��9b���  f�OC��y�{�����9�;����9��ϜuUg)�v�w���nc��+�^����{���K��8�;�~k�NB���9|{�������F��L����+���n[�5���g7��D��=M��U����G=��m�`    M�9r�(r�!r   y짞��|��    P      #��,        &��h9b���  �p���ˣ�e�7�ƶ�CRiù�i�mםo�(                    l�˖�@c�)�   P@���G�                     6X��@�1��u�J{�                          6X��@�1��u������'�Z�S�yQ��e�X{�                  �c�-��,R�.s��;s�պ�Ժw�����^ܷC���ҾojZ���%��<����ӗ����@ՖOM|�x䵇bR� wGz�               �����˗��`e�\�
�HG\���C�'�G˛:-��Ka��W�#���ͱ9m������t��5�
�G-mfLu7D3 P               G�
6X��@�1��u�J���                          M�9r�(r�!r*l�s���D�e/G.��           @( (X           M�9r�(r�!r�:>s�>��w�柧�D��/mM�N٫g%�_�oN���j���c穎�w�;ښZ㽧ǘ;��9����촪�NҧGD�w����O��O��Y�MQ{Gמ޽�5��:[�m���a(          6X��@�1��u˝蹮ط��o���g���'�F��=.�SIՊ�_�z�/�}Nk��מr��Y�n�:'-��
�cF�`��,�nO��8�;3��`����8~�cir���Yǜ�[�;-�y���>[�g@          �c�-��,R�,rDIZ���@  P�        B�          l�˖�@c�)둦n*Z�ʙ��cA`         (                e�\�
�HG\������ս�=i�okz8�C����R�[ff� ��gI�)�֢�Ӻ�z�5ʫD��5�B��-���,���a�v��5�k�	�cA��sB����|���ΑU˝�m�~������,        &��h9b���s�5�z�i7��~��|ݹL��e���B9�:j����̡��#J}ݚ�ڬ�4gκ��饫(7�b+�:hӘ˶��j�Ƥʣw|��ݳ9������j��t>K��w�]s�_2h��V1�^~�I�U=�m�x,        &��h9b���j���?zf�]�{��g��Q�{�{�z<+� qE���| (#�=��
z� 
=��e�         M�9r�(r�!r ("9!�;~�yu��,�1!��ԭ��P����5�w)㘓GW����)���}���uGW�_�鳩�MX�g���s�M'1�s����F�斑�9te�r�B         M�9r�(r�!r (#����=�O|H�¼�y�y�<�<�='� Z?�z@�  �         	��.Z�X�#�B@                           &��h9b���U�s�1��\��\P��D��7sWn<kl/��u#hP �_X�l���f�힞
  3�Wh 	M]�!F�Q��'����  &��h9b���s}'9۟A:�ך�=۟@{����U�5W��k��ܾٿ�y����Xnk�'Q�����iZDm����<��%��K}�nr�Y_�����m�k��
�M� ��wG^�Ϊ��,�3�^�GG`��ץ;+o(l�.4`�7:�M�.Wl����Ġ��$߶��]�l�:)�C���K��=r6X��@�1��u˛�1�i��f����S/N`�D��ҍ�I�<����=�[d46',��ׇxy�RĚ��]}����~�Gw�kI(�R�C�b^;���o"�A�ML7��d�۲����ϲH�B}�A�` NX'(	��.Z�X�#�B  @�g�ݗ������������NΒ�p�<��S�j�+��qi��"����l���S�.�oa�͡��E��g�����;\y�U�_=�;,���O��'u'��9rP����9=3���r;�u9s�p��?��?��\�v*��=�N���|@^���&��h9b���  f��������;}L���*ˣ'/�U�ۖ��һ��M�P�vާ3k`^*Ǥ������ⰰ�0á���n4_��p�f�=N"æ/?R8����[t#�ǣT�0��!�_�(0�=��������g������k�:1�� T�c�-��,R�    �     (   
  �        (    e�\�
�HG\�=K�;�n}��:Qè(  ��            �  (      �c�-��,R�.s��;c��SZʞ�C�ˡx�v���'���症R�;2G�u�*c�����M?�[s���΁ھ{ܛ.S�p;�����i�Bw����8������
m�jS�q�e�U�չ8��Dw2к����D�f����ٝ3m@tU�ނ�문~�p���D
  &��h9b���s�?�:��c�籇s�z������ǯ���ir9z���u��7m��+�V>sc�z|���:�����q���֏����)���>�M�	�C���'o��/r8{�� Ng�v�t9L:��kv�F���/w����S.�T����k��cَ
ۨN P 6X��@�1��u�G�@|�s|�.ھj�êUm�J�Kl��sw�	��*p.�r�W懦�2��t��|۵-�e[�m*wM�tE��� A   @   l�˖�@c�)� �x���ۚ�8���3:]�C�ܶ�9}��"�+�B�>��髮*�nШչ��Ի��ݓ|�빞��j�c���H�n76Nui�hiut��ASl�           e�\�
�HG\�     ��QOs�    SbO%               &��h9b���<�(                          l�˖�@c�)�y����}輳�ֻ��Ϣ/ACv��^��ha���o0��WfL2OX5v��d��'��_�f�H�kLf���h�x�.�xd���0L���F�cq���������&b�A �,r�P�B:���\�^v�Y���OC���D��7nOq
�������GMm�TMsDli^�u>��]�`S͝���y�U�%F�M�Wh�����[;����]�ܿI[�4ƽWKNv�й�b:����z�n�|�),�z�CF^�����}Roj	$���Ӿ��������.�B�|6X��@�1��uʞ�κ&����(8�5�\��ƹ���1�y�@����<�x�x�x�����<���Se�a���~�#�|��Op=x�P�^ �@   &��h9b���  g�p{:��q�a.�F��%�Dޖ��s��A������u�$�U���\e���T��*jzx���ӡ��=2�����9��3��,��t�Xl鋝:��ܢ��M��XN��=@�       �,r�P�B:�  y���%���&�;�����Z:�ᯎ���6^���к�M�4���0�Ѻ������u}���c����S
��	�� ��        �,r�Pz �X��                            ��W/Nz  �"�e���������������������������������������(�2@                                                                     y�6I�L��+66666666666666666666666666666666666?pK7�I�bP y�)�H ���              �7}�m}�
       ^%�c�:
�H�\��ge;66��nz,             �{.����~z͂ʲ˦r        6X��@�0��u��\���u����~5eS�Ek���Nb�7��A�xzx���.G�9p��*��
   =�.5v�֦9�$^{@    �E��r�4�(��<�c�-��H�\���yS�T�4��ی�s>����H<���kK��$ޥ��9��*����N[����y�������,��Wk�N^��既��Ѷ��~���@   ��`    9�z����$��1��;�{�C����l g�D:�%�������%���E%Ϻ�=7��  
  (              {�P@ 
�,r�Pg�B:�Oq�.RB͛<��A`                        ,�c�:
�I�ǹ��         
                �s}�� 9���0�0�0�0�0�0�0�0�0�0�0�0�0�0�0�0�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�(�"P    
                                                                                                                                    
  P                         �|�F$F����e��畗�^^ @_�����2.,�,�,�,�,�,�,�,�,�,�>�<z<z<z<�<z<� ׃�q1{�ɇ���6��vv P                              4��9_?/=[�GV�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V�V��?S[�@�Z%��o8r                            �K��_a����+l�|�G�8           G�� <=a�z2
            謫l���}[e[��:>q�           i�s^�''G�~ֱ�o9/��:�?��O�W��<%���t�r�}��U6���8�          �ʶ�������U���           r+��	�ڡ�>����ܧ'ZҖ��aI[֣���W�X�          Ee[e�@{�
�-?��ͼ�                             �Yin����?1K�W�������~L�[�l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V¥l*V§�r�o����������Z�c���$��"2H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�H�K�bDe�I�OOxy�[ͬ]�G�������������������������������������Ld1�idȞ=�� 9     10345P`!6@A"#%2$&BCD�p���  ���TM�Dz�TDG�sT�T�T�U8�UUD�{W&���Q1U�n#�ٽ����ɮq������G�k^�ő���f�~ֵ��Y��#1��(� 6}?{q������r�ߜ��#W�dO�c�5���~��#�$O����y��VT��35����Ik�{���� ���\��_�&��SaF7cډh��o�6$kxq��� ��ҹ���s�<��ɱ����3vp�U���f��6��ܯn湚��*������mV�k�������G+u~��ܜ7�� o��V�ƵȜ7&#�~�cZ�������k6�5D����+��&��g���l�~�'o��Uˢǈ����qcj�~I��\Usq���5Mȸ�D�SDz/���G#�q^����ۮ�֋�"껓7�5��=�彺��3r*q��1���LEE���?L��+�1��F������ �׳������� ���� Ⱦ��� ƪ�v����K�?��M���YY������ ������� ��V�wgv�/y#� X�}KO-?=��6�mE�ډ嵹����ksO�DLzk嵸���&i���LTE�4��L�\TE�3ku�\ښ*"戙����{��$� �4�ا䟵��t��!�+,�{:n,$
����C�:��:+7Z\�����?*y|�y�d�^\>q�R�AR���� �X�C<~&3*�%�_ٹto�ѳXdU��d�kjXe�Fi�_v�ԓ8�װ:BQb��N�`E�1���l<s� �Km�*~1r#�L�����ilDҥ���`e�KXϕ�������i�5/��gH�;Pð���!����l��V̔��<8⫷&�­��G�����x���%�u⿌� �xG�(R���^���s���22/s\<YȄ8?�[F;O�8�'�yb�K٧"�ޢ����^�7�?��:+��Y�/��aH9ħoڝX%�� Q� ��S�e��`�,HLa�oKl����S`5�� Ղ�ab�h�	C	V(3�V!�����1̍�GaN�	������FU�8�M��@D�׏p��U�^�<	����{���ٟl�;/��q����]q<�1���:3ULG'�*��Uq�L�?<�ٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹٹ٫���3Oc�i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f�� ?���}���(�j��qc�bi3L�:�^��}����W�V�ڙ�3f~i�Bv��^�ꉧW��������{t5?/+J��F)�G75D�|�Ɯ�؊���b��� j�X��ܚ�=퍑<��T�����J��_7��%�+oL?)V�mW������A�O�;I/���=m��l��c.�Z��X#�����p|X̆`�špk.���+�+__� ϟ�� 6ɀ����4������U7��d��=pW\���+S��q$i�+$J���"��`��(�DdDY���Ň�;?�t�o?��Ό3gá�O�� �x��!�r5S��(�ׅX�<E�㫪�_4�?��d���^���;Ӽ$<N6�jKs:����7��ゞ�����`�T�~.�(Q /�d������j8C��Z�!��TG$��_0�>yzS���J��_)ed1KgipBx\�3𤨜{�7�dG��\վ������l�&�i9	a��/Zֲ�U����"�i���� �ikV7�I���2�f�!L�����3��Oj��,���p�����BR�N�ꖎȘF�|U�RSQP��X%EBV7��u�g�������� G������}����W�J;�]��	����{uj���vj��}����W��I����{}����W��I����{y�?T�Ek��6��#�]U�Lr9q���G*��m~���꽑��QɎG.7T�Gj�������W��QɎG.5Qڦ�*?_�G꽑���rc�ˍELr9U5�k��6��#�]tj91��Ƣ�*=U5�G�d�����5�G.51Qڦ�*?_�G꽑���rg�束�W��I����{}����W��I����{}����W�����,#��8��=��n�X$e,��������R_VGF�`�����O*H���8�Z��Ie����\�yX���1�4��v�����k$1���I�QVaal�N���+��ō��J1��_ȝ����Y��ڒ������_���Z�Zr~�{d��-t|���H�Rc
{箰:"D�fv��v�7-��I*i��3N>���ǚv��^�z"�mn��jnV���6�n�戙������k~��b.#Z�V��[����DDM�ݢ"lf�&�ַ�LF��;?�t�o�����J���7���.�&|��>nr5��PyL!���4��d�y�L#��;?�t�o5�c�D�&��YK�� ;
�l�t��E,��Q�%��EELl��],���$�C^	M4K	���LO�`�XgY]�O�,4�W�sW1r�}9&���8�$�$s�ak5�E�1�2f_����w"@YVt�a^���MWa4�^1�%�)����Z�)W
�nO��5H$�*�\� �c.d�J� QwBv���^����2o���J�$F5q���6�D�(�*PJ��s��(�猛O�;�m!���8no�a֠srHg��*�Z����L��؜�׳��	^$�1F��� ��|���*��*�����UԔ�e`S �>�C`�k���Z���+���5��e���X��z���W�@��l�~m�k����aE�$�Z)�����5���(x�q�;Z�`U�W�`Q� �((�y�0�\	�G�V`�D#�
)O�&O �4Q�k�&�"�*vN{�3���c����(��{�#�����kZ�8�*"���R��I�����M�Խ��on����{u/o3��߹6�w8�0e��CԶ���:!��M��:�,�L��k��i�P�#aςxRF,\x�1��,�Id�d1�͎�w��!q��q�2GK2B� �!cĨ���ː�L�1�2<BWԄ!H�K�$,�� �<\,g=���e"1�d��on���ce3�/�K���٭�j6�d~�R�煹�5.s$Ȧ���5��~a����D�Vz	&�Z�/���_呤������-��f$S<	"rײ6F�B�Es�pL��l��6r&���g�|-"�fO��R���mqGƄKc[�����K��H#�^^.g��_Ko+A�b���: �����"��p��6r�.��D,0�8P���;ƀ��c8��XI��9ey��h�!�}X�{����k��H���8��獕b1yx��`dH#B%�����H�)E�x�����<C3ͽ����M�Խ�h��sZ�
�����K���sI�G](��qԛf8�~3�4���<@6��s-G@� 2O�d��m̑L㴹&n\I�S�laa�͂��.0�ܐ>`���l���~�{Vs�Z����6R$��Xw��1�+Bl��ȭl���5����m�Խ��((��Q`�%+��I.�I}(�ľ ����L3�Z$�����%�N{������A���x҃�茷t�@JZ�y��i&�%6������)�!�t�?P"��>��a�&�*�1�x���� $�� �pʂ��ͽ����B@l	��p��
pc �Ca�Z�^�hȔ�8ژ����F�{N&+{X�+�t���+ $p6�����d]G;w��l�:�<�Ұ�Q]0�	N�g_�D���gO��pJs�}��RH��~to���) �uJm=$BM���K��N<$�5P����
��(��L�~��4� �v��n�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7f�ݛ�vn�ٻ7{5_�Q~�^�i'n�����mvmv~i�Jv�^�(ޕo�	۩{t55�9�<Y4�~$��ė9Q��+�c�n��渟�X��g��x{�|���,�DH�q������z���4�쳍\֣^��ll��|JaA��
M��"on9�b5�~[[H	[��T�ɮs��k����T�%vqbW}5;u/o?�,�U�?�/��<V��T�1�_��|?./X���%a��A�x^a��	*f�$�*ѡ&y	�U5T�At4R����o�AY6aUZ?���QE��f���z��i#�AkE�cQsxLp�&K_LN�K��|��Uᘝ?���e���G�w�VC[)S�g��Ũ�Ѩki5E���b}�d��x����;fp>#��(�K�V��5*Q�hW�ݛ�(�mk�}Hƪ�e3Æ������g��V���:#E��q�>�����CWT..0t������G�*��(�YqWDO=��j'���z"��"y*"�n����۩{tv\�1fsk�k��u_���R����7�j��+�1UW��Խ���>�N�K��$�Խ��N�K���#Ur,�E���U]�5��#Q�Gc��ƹ���]Ȳ���U]$k��ڍ��z7�v:F�QuE�������$�r���k���q�G#�F�.�YZ����n��#dk��F�^�W=�z;"5Qw"��_��U�V�\��ף��F�\��H�T]Qej/��n��"H�+��F��z3�r:Dj�w"��].+uU�#\�v�k�˯�杺���I۩{}������I۩{}������I۩{}�����Dv!JW��55Dl�S<��E� ��`ǆg�G5W�i۩{y�:0��d"	�����&�Z��ɔa,�t���_wí��V�vQ>��k��E+&���E�t��,m�)��L���I��W�t�,��7ﯸq&�t�pd+�9���9�*�5�G�(��n����v�^�~'������Pt�7�^�Z���7� �)k<8��T�L�Z�(���b"�Q�~(E������ؙl�C:�� �4�H�H4Z�#�y�A7��O�����T� �V���#���9����yc��ՠKb��w��Խ��y��\E��M�Hb�*	 Q�p��`�tl��dE9��\ �2����B��	Q^�cb�]w5c^"���!��*�9FQ 8�0F�©�͘��̈:��_��n���W��##�4��v�^�i'n����v�^�rOY������*	�g9�o<6s�g<6s�b*9>������G�rCg$6rCa12?���ꙹ����bwC����H�0`~5L�3TO.٪/��R�����qL�|Bv�F��IvƄ]Q�Y
�d)�E�C�1pN�CV�<D��>)����h���,��tC�^�^�����y�3\��<,Xx�*A��\�,Q�~Aa�ER$��;u/o9~o;eE���F4��c�����S�p�JL��`���
�Qd�����C�}��x���bݸTѕT�&�6����V�^1>���!��a��(7W�L5e��&xm���A3b�5����۩{yΨ�^b����C�=�!;a��3`����`�����R��nL(�V��8<��V�Q���9��>�H8�k�C�M��� ��ST}� �PI��q�6��t�Խ��9�ӡ�N�=:`P�� �{#=>��3���O��c~������I۩{}������I۩{}�������<���l|��Ƒ��Rv�^�d�$�������O�'���}�������8��>yN�����{�<��<pYD�4Gh�=����lq���)c�)-A�Î!k��"c��d�{da�{�G&�7cb!/-�K�X�]n��K��4PC�dHA���9X��J�6C��(	���I%�����p�;K�ĭ�H'���y"�)�u�-��	-�Y#���J�������0qPsG+`#)���Vx���@S_f0s)��N�K��_���c���c�;���G�֒@�o0������̍�]��5B�ѕЅX(恵D��1�,�dc�=�R*�Y�:�<"�f6O\�O�W�7��.�� �k(����Y�e�wͩڏ�� �`�����v-s���H$��.J�_� س��D	��6�8c,kH�
p&����v��
���@6r]ƒ�8�aǊ{�C�ŋ$^�Y1�l#��9l�c`�'��R��Q��hq%�3��������y�>��+��e(\[�4|X�p[�F`�D(���9D��e\�����x{���^CT�yB��� �.�Ӓ@. saq�R�4������8|���Fa�mk�&*�Y3A� � \�5��;�1�/I��h}"f�+��=UI��`�O4�����au�<�V�'�>	�W��\��"�y�4g�,G%�R!�^�;u/o9Ŏu�س�b�M�#?��6�0��ߢ'n����v�^�i'n��ѹ����f��Zv�^�en��N�N\�����H�):׷��7�|겝�	�]4���)m{�ۿ��{�h��=YԎ4(�s\�K�.z�<�q�ݍ�'�ʍFK�����3�G2X�S�c��&^ ��%LS��㜍C�Ai�`K���GKy�iŏF,��剋�*,𣊝#T��K�5EEE�k\�!� ���L�ƅ�5���d�Z�f��/o9~o4���N�,16&�	��`��aԘ�Ԡ���	���B0��������h�+�2�H�Q��� ��f5ރ<2K!{ʵ8v�9믈�������Z88Ќ��Q,�Y=�� v��0F�Q�� k+�,Z�: g@��!����E4M��R�bc�T,�f�g�Z����".:�НmrW�#
��d	��_ք���$ɤV晵:���7TG$p�$þ#�w����A�S�3�,0ˎʼIG!���XA���Ė+�h�D�h�!>���Y1l�ඏ_'"�n#�����|4	�7&q��"P슖QeuŐҒ�f��8�G8O&Ъ��`g��a��p�5H�w�yP�al��X�
,cJۇGi�VJ�2>XP�ʪ��H�h�A(I� ��,���	��*R��Z�GL3��L��^�d��I�Ϝ��ȑ��Ok-ipAhQ�m1���{}��� }ҽ��L��^��Cac�#$l�E♓7�kb����)��**9>��� }ҽ����#�H�w��V��Ha{�t�̮t���!�4�9�I<�@�J���GE����M�S�W�����Af3F���a�s�S"�Q�m\��A,{��U �������Y"7�؟XL��^��b�˦����DDL�Ǯ��HbD�v�,|!��kZ�Kﬦ?�t�o���W��I���+��$������c��J��I1���{y�_Nt��H�t�a��}��� }ҽ����i�{�|Bv�J�x�""b�F�32x��{b�M�1��t:�<sG+��lq�4dD��8��2"�{�QQɄ��T07��H�	O�K/����J���؏�V���t�;�?���Z��Ű��V�� t$S	1��q
b��B>w�a���x�q��YF��ɴp\w��J�09����|��*�� ���cȐ��ĩƐDFK%|#*e&�P�!�P�|2����g-��j��7���/�~ds��cdpӴ�a1뵐XY�<�(u�Y	��	9sS�)��f%��C���e(#ey�2YZ��qvrI^g9�S���J����P=�þ!;g���+ת~PT�5��_ ���Ka��K��v=�"�GVM�\ɥ`f�Va�����'��b�kC����H�Z��y���_��E��_���f�����D�Wx^��%"b�ן/����/���d��?����9&�p�ɭ1�@���S���a���:�� ��Td.��P��اg����^��,�%�R\|�(�팍���׷��č�k(�M�MrG_�g�G��ŵ�[�dw%�����Q�ō�{�d�������$1L��M�h&T�4��c���dl��>(�j��b1�dcA����7n{���tlz�#dmlq��y���F�vʑ���F�K3dq�Yq�r���$�� }ҽ��ͩ�[�S4���� }ҽ��4v��ď\�ǻX�e�9�#&�W4�UU#���y�����&b2��`���y�I��$i�������幸��EEE�4]SE�6��TП"�V22����	|�ʨ�ױ؜�=��I�+��������SE�6������sZ��.nL�4l��Q�1��jc^��:Hۚ�=ڢf���cR��I��;?�t�ob�U���jxy��7�:1�b��j�GµK�!a�;X� w*�&��j��C��I� �K��P<b���沺�	���3��Ҡ� �h$�lO`��T�@���ӃY	u�r��4�܁S��-Cmy�l��mCa����0�3��X�倡���$0����*_Y	`�=ܸ߶�?Q�xqv�9�Y� g%�ƶ�9�.Ȧ&.j�h[g;�C�g���
d�},�@�	��M��'g����\��¶����=÷�WV1j�],e��BX�&I����4��)1X!
�[�1�M$�f\���4b���$c1C<�d���[��5�9 � u��0.��	ĭV��mƎ*�AY_� a�0�#°	K��\�����v�W���`���m'%�ʗ3�dV&�IL��d�,��d��F�	� B��W�!A�����!&m̀O!Q���p2�+m1���x�K��c�=<�+��J�t) ��l<Ub�$I����{{3F��cv��&�>N/b��j&��By/��O�S���J��L��7���X�L�H�Of��Nt<aCH�b�#�29#�=�I��H�?�i�f�����_��ϒ!=�F�g�A��ѩ��	m����kA�Yގ�g�c�Li\�θ����zĨ��2 �7����$-���9����� � ��y�Y죍���.78�ǱW�E��P�!Y_<*2�K#idkA�i����+q&Y*�!F�VC�K�S��{��S�եc��hr%��7;��Fr��c=bG���WTRE�(�Y��&Ǆ@�i�o��r�?l��`fr��^�����)t�5� �b#\�0	*�GIF#��8㠭Dmm����܊����V�<7tЙ!K�3�^|)�(��2U�X᢮� �w�L��;/R]bC���y"�Υ�$T����F5AX����ԧ?��1k.���D`��R�J�O���㲎H�7�:���ب(n�,���ז+j�S�-$�@��BW���}hx��j�� /�ӷR��=�"��R�V�EP���T��`�uH/��B������D|6�<1�� #��D�'X���Q4Iǈ��6>&U��PFtS�DDl#�,4pFH b� ���G���� Ў�ԃ$���kb���*�`�Q�~���8#����a5,>q�%�d5�c�����_##dlJ���'p�>r�1��ǆ)}�v�^�X|l���N�K��/1	ic}};u/oc+�P�,�Q��Wեa.��7��/�G,������iE�m��m')�|�\N�K���Ē8T���X��0v�9���ϓ�y� �6��y[[X�A"��֐q@��΋�۩{~��e X#H`��v�^�i'n����v�^�i'n����c�9��9��B��);u/o2�Y�#�">r#�2?��S�R����K+��N��+��瓂8O�����\��f&��B$(��AO���H�Ów)�Q�$�1y�7!$Y�f� ����b��?�2���~�g� �\F@}�a��H:�R������ū��w��'��̭����L�U<P���l�'=P��p�@#c��H�L3[��+�mv��biwe+b��7���R�H�P	�KTEB���z���N��Խ��]-��bIs�渏��`�9r1$�:��MI`������ɐZ�,B)6��0W[�&6�#��|�U�<��!���>!a��Z�4��b���ӷR��X�_N�=:��q����8���������I۩{}������I۩{y�g�����?#?t�e'n���/ʹ�1�cp߈�2"%�ɒ2D��?Y��=�2KPb�9�?Y�����X�dv���9�j*9.7�X�)`4RU�H��2�h��k��i�sr"#����4r��|fj� ��n���/���t��&G�y����?�4�lJ�sOX$���*{��,+���+(L���u�V�<��� ��Eck��*����4��z���tWl�Z�ԝ�mk�XKbqK"�����b�3�h�t2]���?��Zw�&�~.�E��?�̯DX䅒�o��n���/ͧ����$�þ!;i<���D�r�C8���3Ը�h<�3!��ㅎ���Q)&�����%�h�{R3�.�Nr�J��4������s�dT���D���e�-�!�e������C��G�E�Ú�ǷtH�!�VH� r,�����	۩{y������$�RL�nh�(����b#Y,1L�D|�Q�Ƞ���<�5����-z"598�k^�L��� W�6F�L!��k����DsX��q�(�O��E��9�d1�
>
����w͍͍͍͍͍͍�v�^�j���fpٛ�֧�i۩{}������I۩{y�DP���>z��� �� e'n���:#�yQ�9Q���"��j�䪈��Tס\����TDG�ت�䊋ժ'N���S�R������j+�y����?����-���.6���]r3_i<sҥ�Ѳ9,vg9��lr�b�k���q����#��$�E�q�������ģz���Sb6)fu���d�X������}���r�u�pu��ƣ� B��H�yH�iǶy�:0�c*����h��pu�K�$�ƾ�r'(����"Yl��x&I���v�^�r��x�����Q�|Bv�)>��^�K+]��W��1�@�4Sxz("Z�O�Z���|�?����Ǳ��-����\��Yз9&w�8-�� ��+l�)#���1ki�t!�B��F�i��X�\BEj��#�pdP�謧�{%��ƿėkf���-�D�D��R$^�Y�ԩ�����-��.~:��X
u���7�S�R��!Q��������T�����2h�40�!�+��礪^��ƍ�AZ$��0d��sZ�3�g>@�t�5�	QCQR�_	j-d#H��M#s��� WCpD]dfO;"���ȩ�d�±�H�
0�X1��O�Cb�Pl+���e<,�%���,B�����qA��&`�p�*�?�)۩{y�sg">r#�">0H#w�I۩{~ܒ��$��o�/;	i)��N�K�ؽ�q-��!e\�ۺX�%��@d}��(钜�ى	��bʙ��� �ؖL0�Fy��3˟�v�j��\�`���$2Q
c�>�S�1,�%�yVEN���A��$v�l$��m�����y6�Il�5$4;!H�,�"b-��P�q��̃%�{�}�N=L��"o]��N�K����,�%lOiV5m�{Ep�A����s]�p�=|;l�:�Ŏu�Sr�����2��F��-�r�k,�$��2�&kt�T�]f�Y(�dL�I%c�\5��	�9Mm��R�m�����)�&��hE1�zk\�'��ip���0,@ی���YD��\�k�%�/�+Z�4k��%��ӷR��Zk姵��=VPJN"h���ӷR��I;u/o���R��I;u/o2���M����ˌ=VO���R����y+��;�?��x�nM<c�T�B"q=���9$�G5W"")���vvHH���8ȊIw5W�sQ�sO��1�{$�Խ������V���t�;���Þj�"�RMA��q����l&�r�j��KG� ���^hc�q6.��SHW/3Ch%��(���>Y�)�K�mOƖB�:ٛb�fu�pL�D�R��e�� 6�=L��=���SU����Yjl��b���3�j�^�#�i�*+V��Yn�&��:	��'����1�dYs@�X�Ҍ��Y���"�`ѡ� ׍����������Pi�dY�z�Q�8h=H�m�ƝmJ�vX��)۩{y��y��p�#���?�O���ٷ�0��� rX�D��B���d���[9�OO|Q2�H�u�I�T���W���<E,ڔbZ�,p\k�U|m���c��ci�� wE�b�]aT`�V�5�\�BC�����L���b,U��?����v�8%�<X\p0�܂��,F��� �4PܞD�t����lW;e�VVp��Kn`��d��{y�$� �+��L �$l��,Yea_7�������n���R�=F<���c�e��(�G��5+�j:69��,/�8�lB�(�W�,�6X���<3�C�cC�6�"���1e{!�7J �=Dd1F�"�V4Ղ'=�G#��)|��8Z�bc�Y\�66�1���h�6F��Ȣ��{��Ѵ!���+7�S����lB�6��Cg�45�,N�A"`"F���5 ���H�!k��8Q���$Y_1D�"�f B5�N{�G>�^��Խ��s���63�O�ӷR��J���{5UD����U,� 9�aeK	ڢ"9��W�U,�����U7�\��UQ3T�{g� B�H�8��{4EE�s[���&nn�ۮ���'�������9�����k�T�TL��Z�	9%5D�s]�����{1\�M��QqUQȊ���������)۩{{�0cC�(24$׺Z)������F��Q��k�9wX��ĳ����kg��(-����By#éQ�[	�Z"\�MB0M�'0k��T�:[�*�c+U���Z��Vw��y�P�	���M^n����q����+^9�"8V�#R[!��B�E7�-�ƛ���a��C�����rG��L�H� d�1����6��8���E].�u����vqK�_+��D���uM���g�[Н����{Q�d6��2j�Ea0g�$4nm�Z�H�,M��I �=KG�hd!�6�be���v�6�'`ҏ�����@`�%Kn�)�����ps�_4.���h��+*��p���mXҍBʗ��	*8��j<��b4�ך4�T�:IWE��ƳVQ�=k֫K��������,2Rq��!Hs��$�*�؍,�ٍ<��#�#��>w*��)rj���z��+F��M׸@��t"�Q�u�(�J��Ӆ|�QF�$V:ʣ��n���lEy��6�ڞ3��!��� (�2�aF������۩{}������I۩{}������DL�����G8�E7�I۩{y��)&djw��dxam���0�d'-	�2��.Z��p��a���҆�f�b]�R="�#�b�O3�֝�ΉK���X����0���6��b/�N�K��_��v�Y�H��N���ٗ,+d9��asD�}F�#r>8�`Y��TG���)!C�K������pD�<��I�c�����t����8��%|�:��9ouyj�j�x�%d76g�Pd!����H��v�R�bv��څXd|�p��G1/�6i�<���)��1�n����ζ �}�rHdS�]\�"�Y˰0RI��7�Q��c4ճ�����e���G+�cY��N֨�e�+F�jI8U���اn���/�卲��k�|Bv�)Z�k�[�я�dqFIe,��XǶ��r��	d��6�]��Pnڻ�X�4�c�3�ª#{ i�aj�f�FBݐ*F�
�;�����rx�Ų�|$���Ųo�%F��ٴ*��C2��+��s��
�.7�Y`d;%P-�G>̔�Y$�ԭ��Gi�i�m&��Ϛ����%3\��:J�G�m\�%��w��%��O,���Z,�P�k��GN�Up�,^�W�d1��)۩{y��W0~s�0~m(��4O-:4��^��D��:��y��姖�բy���tw��<�L��D��۩{}������w���<>�1	�`��)d6n�V!�,�B3 8R]!����NX�$v���l������ǒ+�h\�G4��.�0apr�%&�	`�-m�f�F���.��B��<P�s�Б	��8dl�>xM�؇����v�^��� �Zӏ˵�D�MZ�ce���=�)2$��p#�ĥ��F�oȆ(���-�0�|�J��MJ�uY>%��${/�i�,NQ)#�B�������W�'.k�]�Ɣ��#��*�k����4i���¬CN�K�تj��.$�2�2UC�ϯ〕S���:�%:k�$��#�`J�BBR0F<ԉ�*��@��y�����-�h`���0k-���!C�,':�vN1�w��G��G���d�Z�Q� MX�dJ�2���z�\p��Z�#��_CN�K��� 9�-p�;ې<d�֣[���Խ��N�K��$�Խ��N�K�̵|�z{��ߞ��s$���Խ����������eaR�܌�Be77�\G5ت����W53TT���9��mfT����(�5LG5q��Ry�S��UDDTTW5����T�!@�󃽺�G*$2�aW��&��H��`��U��I���v=U"�)Ӆ����\G�W\�d�B�p7�Rf���(Us[�jeqR��s:k���$�Խ�����:'�:�`�"i� �e'�����+�}�NJ� EN�3�J�������Y�#L���� ��5ƈ��Ak5u��9�鬰� �qar�:W�*��E�K�d+[s<�&��+U�"���e����#ew0��:�-��p�C�	f��u𼍝�����$� �����M
�'������"Q��;)����5ϔ�Z �o�f�#C�%W���h����(k`x�`��ִ�h۱�J��V��&��ʟ�e�3�%u�>I��2��Խ���¢9"��&��U0��	)��NĀO=?��#4ލKbg B�8T����c-C��0�i�ci�����b
i�,lP���ᦘ���w�2��4̹,i���S8F�8�hE�ø�����J"W>Jo�+#I5`|��4V"40��V	:P��T�X���5a8;�%��c�-���8U�dQ�hB����Ě+3��$|�D�� 2G4oux�ʔ�0�E6@`��!e�l���j4�0�����y���|�k� �;u/o2Et���g,fr�cC���1�X�)�)R~�;u/oeǇ��<��Wy�خG5�j��i�߲I�t����y��zf�+QQS��۩{{����	F��o�N �F@�[�e�A��{V�pό���E|�{�d��>�A�Ȯ���
�㶜�C���\j���T3���8��K[t�G�-|b�#-������m�Y�����#b�ְ�5��T����4\:�N#�SteDXT�lu����chP�F�[�Lqp�?YѮ���6�I?p������W!�\�G��WB-bQ5��CN�㑟��3��9��z��e��	 �4���[ ��c������P�?(�rzhQʤP��!K�&�A9D��Z��@?OR9=.��q�7�ע�7��SQ��%hq�D��t����6��a� Oӓ~�{�ң��gM�h3�������~�;u/�����!O,B�0ѴXZQ��F�X!2 �>!���T�4����<$��`X�!�X��*CGB<#����A���f4B� �؅�}8/���xL�B40Ch�N��OE
>0F<S�-�"(Z�e�8"�G�V�s�(p8^'D0�����5�l�	���v�^�W@�I?t�����O�Q=���i�.i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��� �u�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\��*��������U]��9���t����W湱sb�O�ʺ1��|��\��p����J7�[��� �;yI����N�K�����<ܟIrno��E�{S#j�߹N�Kи���VR^��k�]߇|&q2�� 9qk�Q@Dd	Y`�t,����z�|b��	'�[a��0� i�j���Gg.�����H3�#WT���M����N�K���_�-��Aj�j�;��_'�� �x����>��R�pl�Ă)�Ě8����S��6���K
�pϺ�:IfPa��z)�ؤ��E�O� j{k$���N�<	?�Bԓ+��蹹����2���TS��㨲ō�������v��i۩z���z�]u}l�S��!�R령��w�<A��⻟�	������&
p"����H�3����gP�:�Z�	��Ȑ��VK$Ħ=��1�*�ɰ�qej$���>�9ᷴt�T��Um�U[�,����	T�ȷ?@�U��V8"X��G����@���Н�����[S�l�A��G<UT�UM`C��'��۩z{*.�K�K�2v�^�ٿ7&j���� d'n��M>�T�E�i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��i�f��� �&��ɛ�7�7�ononoLޙ�L�&q8��D�"g8���&q3��L�g8��E�"�s���\޹�s���sz�����7�o\޹�sz�����7�o\޹�sz�����7�o\޹�sz���"����E�"�s����&q3��L�g8���"g3���L�&q8���7�7�7�7�7�7&p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�<��8y��p�� �7�����Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�.q��<�Ǘ8��\�˜ys�60ǦG+doZ���E�� hG"������A����F{����=F{��k�k�Wl��5������=��I��
0��d�XT��kF�A_��ƣ��zD��%Ջg%AqƧ���{A&�&�׫�訩���Q���7mWTP�����Go��WF��R���Z���F�]�q����T�B�^lL�� ˺h�kWZ����:��?A{#��)�Py��[�����%m03�2V���Ƽ�l-���@�@륯�����E���XO����:��i�:��i�z�n�~��a�"c�Ђ{������c���Is�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��95�Ms�\��9%�Iq�51�p/��i�V��z5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s\�5�s_=��~�LN��� -        1P!2@Q` "0Ap�Baq���� ?� I�ůhg�ǯ��'�_��k��D��(�J��U�z���(�^wSa��Պ��� !l�~u�;�N���Os��X����I\^��w��*%��n�_����(�����IJ��SS�.)�nwh����)��d����O��K�g�.G����d":�l%���.�r�2�T�z��W�.+%(�~��'��N��A�ߋ�ر����K�2�J=��E����������R��%�o���b�ɩ�x����<d�Ě���!q��\^{Fq^��6�5�!qMI��S�Y�Df7�<^��l�_(����39?�M���#�\^{��.+=��2�d�~_���ђ�+���rjx8����S�AAAAAAAAA~�7���zH�~ٙd�Y,�ND�ND�NG�ND�ND�|��ND�ND�ND�ND�ND�ND�ND�ND�ND�ND�ND�ND�Y,�K�$�t]E�t]E�t]E�t]E�t]E�t]E�t]E�t]E�t]E�t]	�����=���k���Q.�G�[v����I=�O�[v�������*ʲ��*ʲ��*ʲ��*ʲ��*ʲ��*ʲ��*ʲ��*ʲ��*ʲ��*ʲ�X��w�� 4       PR!"1Q @Aq042`a#Bbp���� ?� �L�2dɓ&L�2dɓ&L�2dɓ&L�2dɓ&L�2dɓy��y8�
�Pl����ˆ�_u2`�jj<��=��y2�j-F��j-F��j-F��j-F��j-F��j-F��j-F��n �	�@ɓ&L�2dɓ&L�2dɓ&L�2dɓ&L�2dɓ&L�7�ABj�Z�E��T��d5�Qj5�Qj5�Qj5�Qj5�E�e��� ��,]�u���:���G�I͝���D��Ў3�&_���ROS���E �~�7t_�&� ���Q@H�h��>� r⇡^4}�Q��>��Z�ErE�e����RA�~�3��f&�ٍE$�?�Xw���j(	B�"^$]�Ƣ�|�z�5.(����,���
�^cٍE ��\/�F�Q��y�����H�}i�1���]����C1q(lȀa��U?6N$z�Q�x�Ų�E��Z�E% O��^Y���j)'��@u ��1����Y�mBl�1���Q���Q���Q���Q���s)�� jr��ٍE$�?@O%���K�Bx���@`��{1��� b���c�f5���.*@��R�%���B�"Y}�	����P�k3)2�,�z(NR��5�� ��&��S�1���Y"����j)'��Y�����ٍE$�??e �1��$t^,}׉{1���Q���J��g�j�Af��I�~�uR"y�cQIqe.�_e� /��Q���Q��0���� ax'�ٍE$�?	��9�Ƣ�z����T9"sf5�Qj5�Qj5i'���R�#�+1�������K1��1K��Kňt��Q�� ��t�ӧN�:t�ӧN�:t�ӧN�:t�ӧN�:t�ӧN�� 	�&L�2dɓ&L�2dɓ&L�2dɓ&L�2dɓ&L�2d��u��OOD*}K}�a1<���E� ��r����~� (��q�d�S��|γ'N�:t�ӧN�:t�ӧN�:t�ӧN�:t�ӧN�:���`�&	�hW*�\��r�UʹW*�\��r�UʹW*�\��r�UʹW*�\��r�UʹW*�L�0\.�l�?�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J�d�+]���vNҵ�;J������:g�,��M���qZ%�e�"�a�x����� Ə��5Y7��~4���G��p���Jn68'"Q���.bd����`$����ɑ��(�|���~��E+�+����^~�t�oC��h>+�Ə�Ђ�V�7�~��O�&J�+��͊�?�_���G�(1�!�@=����L�g�Hcf��S#3"1�C��h>+��Ň�֬# =�����;�i؝�N��Zv'bӱ;��ش�Nŧbv-;�i؝�N��Zv'bӱ;��ش�Nŧbv-;�i؝�N��Zv'bӱ;��ش�Nŧbv-;�i؝�N��Zv'bӱ;��ش�Nŧbv-;�i؝�N��Zv'bӱ;��ش�Nł�Df,� 0�9�� P   !12A"Q#Baq 03@PR`r��$Cs���45bp�Sc���t�����DT������  ?���Up�u}��hU��uVZ�k�V� �^�U�ԭ
�6�En���\�d��o������U�����7Z�!̴?F�Wk�)��7Mw�z��TՠL�@���?�q)��t,���k ��^m�Ǣ�kw\z.@S�ȡ�}�����Ѕ�uՖ*�|�����1�?Jɦ�d�r��A��X�g���g��Y��Y��b���bn�����Z�S�d5U����� *�����ī�e���,��#����w�#��;���o�o�ֿ�5jn��\�@!�ѳ�臝࿂����-J�D/�?>�]:�[��|����߹�ڭ�Z�n���wl�����_�햫n��������ֲ�i�W���?�.�w�ơP��h�w�z�}���3�?�.+�o� �%n��Ll6��l.����<�O����~�&?�MW���踱� ��$��{&φ7�ݺ�-�G�:�j��e�߃p���(�a�]�#Z݀�%�E<IF�|7�	Us8����UF�$?�*i�q��d*��.`>k��2�Z��@O�����2��;���S���͓tˢ��J_gu*���r.�<�M�K�%�mD���,���1ꡈ��/�^�����hôԩ(����0V�Y0+�2�̏�|�EP�ױ��&GH�[�:��G�w�nۣS����E�<���*�ުh*+|;[�SDsq�z��T�έ��=��}�[4�����M5_������f?53YE#}���:��w%:���I!H,�^ʞޝ�?�_�g�]�� �U:������ ������ѾG4u)�x�<��Ӻ��)G�h�UM=tϧ�\����Fs�@씱Cr����6f2i7
��9��'���*.NG����ʻ��Cww-��V��ӭ���8�3�o_��S����,�o�������q���H��p�$i��}4M��ݮ��,�?�E��-��-e �Cssu5T!�I��S���ɴ�\1�\�g�;9y�TSN�\�=Ƣv���:�.���tCZ6e;,��Е�L�H��v�k&��44���n��3��Z�;/ ����U�`���H�p�d�����C�j�6�J=��+�[~��б�+���}\���ݷ�}f�U��h��﫷��}q��ظ�{t!�h1����sM��}����l��#� ����ֲiC����1�йy$k�G�X~���4uFh�`܄L� �߅;�M�S& J�于�=��
�?|;�t�G'P�6ꮂI3l;�1���7���EQM;\�_U� �c�� �Pl�����⤐�{�|<�_�x�]�-t!�����͌����/�j�b�d;uT?���7*�Q'��2�� ���E�A$��RVAy��j�2��6��������cM(o�O��Xo�URh�t1��q�ETN٧28$�7w5qiݶ���� 3$µ��f�����N���8͜S���	g��$l�=�~�ш�tע��ɝK�7pR>�8s�26�����o6R�[�u��BH�K]���6>����a <* ƕ���3���v�?�o*���vv�HȆ-�	�vwg6z��yT&�F�IыuT?���6gW �v�W��!ࢦ1�ەU%CX'@Ux�꿬@&�٬RQCMJ��F�� '*����V4��)qV���3`��4�����B��kݫ���N��n��K#�cu%:�id#��eQ_w����z��O�uM���O�w��d��_P����,�\.
|��[�k�juD�wU7j�[ >Kj�E�8j�=Gh�@:&�;���}������I	�j��I�l�:����7�[U%wgU]'0p���Z�$�vO$o�T�f�EЍ�����l9��]��v���JY�q�s(�GOMS���W�9>����.~਩��Ǯk�[�!э�Н��V�������5�}��)��V�%=w��#wB�s��K'3�w��>�[����ٽ�V���T�؛�U�D;�,~�����-�E��ӿM;�Ӿ�GYjn�w:�j����^Se�7Z:�Su��δZ��Ce�uֆ�Su���Z?���W]hl�uו�Z��e������E���6^g]yM���GYjn���֋W�hl�uֆ�Su���Z?���W�hl�uֆ�Su���7Z?��h�uֆ�W_�;�ӿM;�ӿM;ꩣ���	��|�6��&�ck��AP�ǔ�[������&ɜb���yg��8(d�:G;K�C5;�{�rꥎ:W�c68�$4����}'��NP7(G=3�.�˯�SA���ށ"���5�lS*����u(G=4�r��9��ϟbމ�5���lt�㖠/�#��������rw�Y#n�	�S��� E,�B�:;R���x�nP�x��;��(�_#�6�CK\�g4��.��&<]��)Y�e�^�`#n��� U�%A��N��|q�z�F�"w;��R���Q������ �	|�3��IQ=��N��B
�0�����Nl9I'岤{�]�u�D��k��6�R�T]� ۙ	��/�T�Cs�i�k���E�`��헪���(�_d�Z�܎��O�u�m���-.���m�Sk�����U���v����調N��X�-�e���W��V+E��6�����h������@?.�+@�/3A��[� %� p��+�/��#�����>K@�!����ӿ@IJ�Iet{�;��%;5�~�a�9�^���.;&��0��t�%���#D�#vMv��	_�f��]�U���c�0�E%�*0+f����76c�5$暞�I$o3��N��������,����i�v_o];�̲:Lj^ё���J�L�GM3as��b�$�G1�9�ǘ'R�iW�� �t+�X��1���wPY��y��QT���C�Q�S�����mrN��GH+* ���쟎�)�� I�ɉ�|�v�N��65�����GF���6(H+���-�2bcd�Z����-7Dx�I+biq|��=T^2g��љyM����5�����#�p�Vɑ-�Wg�af�uvu;��~��t�)��{2�E-<_c<�z)&��O�� T�#c��kͮ
�_8.�1R�
ȩ`�؋�T�UNc��\������ ��/�to���K�5�^v�#�^,�����tZ*y���6o�d��S��0��H1i�>Z���̰��|x���1[����j�X������ڵ���sU�>��s���.jT�y"fpi�O����$�G��o�@�����WeA%�L��q|��Ӵ?�o���e$��;����_�u�|����ǯ�'���c�a�S�� �����]�<F�y���U����Ul��&i�/�ի��7��X�d��\ia��|�v'�� ������&Av�53��gؿ�B|�:�[�K���� �܅4a�}C��Eͺ�Yb���M#Ã���D״ݮ�v�� �-k�a~v��]��*ю�S>��OV����� E�m��Wuk���KClL��7��.eM�1-S����<�k�' ����óf���2j1���Ԅ��o�R-���P��e$o�p�6.�/�?�bwTut���ss�G�ǓYRT�������y�kY�d���uG��PO�M�}.U��ֵ��N p;h���H�[�I�f�����g�&�z�݄��es��A ��wKIė�,�gj7��n�|��?���ߢ����q��N����M��9�P���� �@����H�}Sj�ED2a쟎��� HVɉ�/���Z�q' 8�F�g80��w�ѹǏ!��z�k�g!��|2r���;�61`]����׶��+ue������,^�^f�|°���we�o�n뵍�E՚�>K,[-E� ����y��,���ͳXt+�&n^���_U�-�K�`������xp�&�E��=4!������E�sFW��!�u��X�+ZQ� }>+<����qC���И�0=U�;�)����gW�g拣�8�� S�"������u�o�t��M��e�ΚҜ�A��ָ�Wi�SC,"3�(x�cs����ֹ�N��@̮���Y�!L���� _��W��5�1�	����%ip转��&88|>��7l���3^6X_�U�o�e�?1�[�� �\p��Z�ar�[�hE;e�����[���g�Rf|5��W��͚��+*�(��L�zX한�J���u��� ���Tc�ּ C]��d�͎r���*�O������qs`�ll.o,j�`ޝa{��������e�1�s�TqH��i�Jō<��jC��;p��f�U|�������er�n�J��'��TD��aS�O��I��
^3���Ht]��4>��7��;˪�|lvCP��19������'�by�����3p�F>�ֺ��ߍ�ubG��6�1����Q��!� ��
s�m�����r7��4D��OS�� ��;��H�p�:6+��w6�%�ץ�M�ͻ��f�K�\o��e�!�C�5n�&��so[�;��I;o���Uk�sqE�~��m�#7m���i;�mt#���)%m�tc��i@���pIF�\�����3���dɞ<�أ)8�c�� �/6�S>�&g!�Y��/Pl�����X�V��Wq��CK��O�p��1��^�踝�&3�v�תq���;6�!��l��>����g�^7A�]�ѹA��4Oq�k��?��Y��l(���ټX���r����F��bCf�,�t���sE��� ����.��`�k[K��#�ֿ�j;퉺��`�*z�x�@��c�� q�!�7I�,�6&jIA���-<'�@���TP5�AU{?-��� Au_�����[({9���n$�]t� ��9���nd�]4� Q/d��2�0�U����]6��ù#�R���9_k3���;�'jT٢�B�<\?�R�8e���x\'�Ŏa7�����[v�m��IWG3�������i�̬���vkN�>�f����~L<��T�[�����?䫸sG�}�o��j��L��m����21��d�pB.���!'�͊��� �Ug�/� %�/�6�3a�����m�_#8��\�ͧ�r���_���1�v8c	�;��`���QE;�fCB����̠::HNC�.Œ�!(�p� ���(����o�_� b�M�O	���������c� y������2y�qp��!I��%���<P�j���|3�˘v�����ϟ��;�Q�b�8���Y��� �Rvgt{��~Ъ`�*��o�����d��A�U�$C�2�t�gn�.q�e���.�(�_�7��U#"�}\�Z�!S�9�86M���{�:�6N�c���[k�=����󣗄��:8	�<��(+{=�mD_���#�c���=��H�*jH�Lÿ�������E�Z�Q�׽���_�A� �5AWG'�/��|��'R���Hd�O��s�� �_��7 �)�������`g��e~�\_� %�����RV{O�W�u[���;&��q���]� hx��L���H	��TLe�?7_k�Sb�|Nh*xen/c !UTv��Y���z詪�*��� �g�z�~�b�0��q)��z� �G�;�[~���:~��.;��wg��޺��)�E�O�(��@`�={��R���T�-�7�M�U���o��:s�off�_o�TE��on��ۺ9)�n�[��FYk�����g3U�@��#��Ej��O�Si�Eϱ�c�z+	��6C�5�����5�pwȪh����~���{t*oRه�g^���ߙWk��+��"F�������#���7��k�~k�&��S[���@����gt�?z���J��i����U�
H���C'e�I,d�F�eMٔ��@$��d��V�(:墡d�[&�:��h.�z.%'hI%P�X.,��,Ԫzꚧهٰm�.��A#n�(���|�����%�w��y���u��q�*�jjȣ: ��dΒ�n�R���� �B���GH�M�����c�C[� ��6O(��s���T�¦��p��z �$� �S)�0|��Ĭ#��N�g��E-c&p���-'��2�.�y{[�*NҮ�M�z)+|'������SvLq�9�۲��)Y��Bd44.d���� �L�؅I#_9���;�v=�,q7�k*pE�Uv�#��]k�:�`�������2����xwE�z�ֽ���u+��C�
��a���vy6��������q�H�pFvE���uP�S��ƥ��4�%m<��{���fnf�6C��9��v����jy��k]��mߠ��w�;��wj.����s9i��z���K#����)��3X�\+j�������Z-V��\+j�������X]j�V7WV׻�����h�W
���[UumUՅ���j�V7W
��[UumUՂ�h�n���wUumU��j�V7W
ګ�j��.�V����4ut��ﻈ5��E�H�mq�,\��u61�G�N�-���ߏ�;�cUk��e��>I�2� By;2Vӟ}0�0?q?�Zz3窨����F�v�_���5N�q�cfFqWP��I�\U/�gy�� �>��&����Mٲ6��z&��\.}��:�g衪캘�{5pa�&S���~�je%u#���SСIO�*�����z�$��}t��P<��N���AU�1�:�����5��KCJ�G�F�K������){:I\�cm�ώ���w���2��9�VߕEM;���_�:�gA6���;?iP�[�/-LQ���~n��ɝ#LvD%��asH�$�]
����Ҹ�� �s=�mT}�L�Þ�G{���v��$��ٲ;F�n�����e'o��9wP������whS���\���]�.�������J$g�A�J�9{fZ�ruRj|�a�q]�؞[{�L}#� E��
���*�$�(e��򩙽����&�TYʯAk��l�$�P��/����@�A4����T���)������y�i�q�7���Da���:Y<��[����ۋI�u�^��.Ly�#m>�徫�SmN��?f�r��)�׾�+�LA� �8 ާUé�<"�x,��꣋�i���EI�	�Cr��V�{gu�p���{�B�l�`n��!��F��OcN� ��ۋ\r:�RU���Ncuƞ��&�Qpnި�hq'���}����Vcߐ� �~��_h��}�ů���8�/�_h��}����1ڵ}�_d��E�n=����}AM&=l��}�{��L��n�=ڭ�q�\�fKco_Us�w+�5��H#'���k�t�R�����S[3��٣R��_�n�:a.s����%��!��
�{���a{&��c��]%3,?�����J�~G����4.Ғ[�nuL��Yrw��i�q-o��e3��Y�'5���t���#�ֈ���#�G:ֳ�����N#$�0:؅s6;覒i��8݋�l����CO����M��8_�(Ж#{n�U��"��X�X({�#o3� (���HP�)�J�Zs(��5TbϒM���My�Q����R�]w5ۅ�<o(���i�k�걞�rQ[� �$%v���sϚ��<�� � l	� $ɇhTEu��5�.�Z��)�k�6\=���qܩ;��TI��)����������n�o�.q�>�
���kY�z5#��)]�R��� (
ݸ`�I�:��h���
,]~�OCV�7����53��~�Dj�+K#����U���H�����|�5�Rq5p�O ��|���GM�X]U�ʛ�|�ʣ�n��uWU���mm�ED{����g����l�M�x�����e|ھ�'��Jgs�����+�A����K�2�9��s~u�i�},�w3�l��o�{9r�~'w�WU�uY���p�]WU�uA�����/���@���fF�R����ب�z~�g~0�F�����s�\I_�W9|�Y1u�������).�B��l�r�x���7dҰt����;����y\�7N���a�OU8���<�
�����qM�W���"���U�i�]n�&?g�k)���^�v��WW�ߊ��/��i,OE�d��V4��6UR����;!$f�)�#|M����>6�{�2O3�7�rtw�n�S��{wZ���,�~Aa$�o���Ú�3k�\\��a������fA1[N�"M�*x|D����R����c�ؐ�8�c~��d��)�q1�t�d��~�{.}����e�N�[����������X���+�|����|iI�S�%; �im�;^.1T�� E��Tf6��{)� aY>0��u]�{1�
7:6��y����6;ʤ8��
{��T� @�Cbsz��<1h�l�Me\��r�����+U<д2\��UB��8p�8{P����{&9�-��ȶ
O;����ln,�5V����U#��3f|S�w�ʞ,�2��5/��TU0���긭vr?����;�B���.��O�F���kuYM���N�������T^�ε��ō�7TPJw>d�ch�h������Q�]3c7�|"l��tQ�alZy�;��#r�`����ٔԆ����UT���!ѯo�X����̈b�7o�0�`�տ�i#�_j�����������2FIÑ���R_#J��>Ak(���PTgnD��l��a�+uU;!1��
�2#�?��YCRDE�'D�W.�`�����Q���-n�<�+vpM����a�P�gnD+3�k&��1�@,�����vYz���׳��6J��M��:�����s!Rf/}��U4�߉�I��3u[�������nh��\� ooTj�~g��I"}�������'k�����9Ե.��Ե=������:(�؏��՞���ט�*�F���-k�΁2+�e%^|�����)�_Q�q��'�S��~/D���+z��g��%���sݽ���ew�T��~)�K����R�f.k�o������nV�jm��u2?M~���㖿�u��o�Y��ae��}�_lTv����gx����
�Q�)��թ�u�q�u^W[�a���_����>�#l>*�pp�)x�1��Cz,���۫��P����*�p=�?��v<V��~�[#I�]��y$k�Ea�����V%���Y�5�"����gkʼ��)%�����ۓtC'Uw�q[���]f׷,/`vBJ�ZI�Ev��g�֟�W���F��S���<tgUg���ʸ�be`>�O���h	�1İ=��*n,�{=��³�k~e\,����]��O�� 4\Y�X����X[���N6���uԮa�Aּ}W
I�ފ�~�E��{b�t�Ȝ�hI�����Q�  UBl�k�����<,r��5�]IH�n@*ӗl](7c�R�Ud�Xk���䆛j�����a�o�ۭО7y���\绌�|ė��]O#�����<6��UM)-�Y���O�j�u�Y��l��%�~$*Wc��Y��-�&A{q�&���1�H
���� �Q�G��+�,�G�t�1 _e[E͆�F����y�]�e	qsX	mњg���5�o����d{\|�
N^L�>�~�y�E��gF�b����z�ѓ�UU���w�ʦ�2�3V�J� <�]T�ܖ7Qt��j�p�T-����!#��3��l�#�QT��t����-ܭu��+fwC�B1�5.%M����~JI(q1���N��!�P���j���ʥ�$u�5V�xYUJ���l����p�om��I��q��g��Ԩ�g&^uo�䦣���B�+\������x�)���F�n�:�W�h�z��n-�3|GUU!Fib��|��U {6���8�_��; �Lw�2IZ	��N�C��˅6h� )�~)�Ա�٤.�ْ��(K�tT��"n/�M$��ywNd��]KRG�s,��"xݶ]C%pO��xL#c-lө_�7	��1��*��<���L_��褚we4��.�䪊�#ƊX����I.��XXY�jJX��;��7n�o�;ꄌv%}��u��I.V���MXc�S�ٽ���uߦ��i�q�S�Y0�,uq�+���n��7�W��}��t�!���lyz'������yE�6A�nG�q��裿ټ(�g3�+z�2fX���Fl�E� ��}�ٳ�?�H�l�|r�u�|��v^^�����d�4G��I�s4]�9E�-����8�1�=Šج]u��nz~4����y�
��� %������85��w��Y���ź����iߦ��iߦ��i�T#k2r� g_`���7��g��C��#u���\XM�����ԡ,f�=���(U{#��=�~�k�7r�c%���훩BX��Q{�F�K�O��G�ԫ�q�Ĕٷ�c�u�͆�P^톫����e���RD�招�N���a>e��o��E|��2�Yb�불U�pz��]�s�l�RCs�q�xJ�%�T����i��'RVF&�ʣ���e�=W�m;x;۪v�ٿ��x/n�B�F��� �H��=�h~26`�o/EQ0?1��V��ͮ;���}��Q�[r��N��cIg3��4�l��uR����3c�U4�Ä���د+@�5>Sx.n�l�3�/�g|z�EW �=P�u;x�P�08�>��p�:[�x�tЃ�����p�`k��1Q�Yq�A�q�
��˹Rq�E̝%$l�ܩ���F�W&��i�F g���c��9�#S�:��0�7N��cIg3��u%Sf�lT�C{��� �v��?���1���.-��6#�n���K{8lW�܍�t=����/� i�*���S�R�"kn-��8s������T��� jj#���n`�\�sZ��̶*5Ed���2xQgt��WuC�*?܇�T�vdD������n�|Ck\���M ��X9��[�J9����ƽٱ����7qvK��c�f���]Q6x�ۨ�!��R��-�U%��OlN�a�C�Ʀ�����C����+�#oP�j��)Zun��hD�p"����A���ʫ��A�J���>;��:��s+��e[��������<:� f�߻�n��͍������*;FE��Ɔ�\.��ᆌ}k�转mw�60�"��;r����TZ�pW����,�苄��.E�so��B�n��Asv*�48|{���HX3U��;汍���$Mq\0��c@o�˂���h�\Nr�X���`�v�,F>�(�?K[�dhp�����lPs�	nɥ��n�X���E�hv�d�Z��c�cl�4?�9�hv�	1�����X����D���w�ܽl�����W��m�5�qļ_�N���}������/�Q`����ꡂ�ᮐ�z(�j[Ŀ�ޫU�x*��Sp,���TqM�}��lf�GX�F p.)��$o��N�^��
�<~��/3�W
��� 5u��壘3f��G��r��{/�-�2�]�-J��~Oo��JclZ9����hy��-\��y���Z��QR�t�ޮ����½�^W��W�����/+���<�x���jU������ϰ��}�㺑���B~Ӣ�s񛥜�k����]F���8]{*Z�5�n��3�!��4�#�(���=��*�O�>eq�4<()��7j��ʎJZ��i�7PQ8��r�|7Im��U�*޸��<9���ck��F�l�w�O�k�]5Ut�2=[t�ਚGunʪ6AG�0�S+�Hw�_e3�Fd�sT���Cv����9����'��Bi�̇mvRF�_����C���E�vq:�a0�1Т�q{tpPЗuL��WGm��S��X�����ct@�MN^AЩ+�lH%��	�U�Q3�wnʲ�fhM3�\v�e,Nu�n�Uu�8$8��B�_t���# dUOA|.�����R��+OQ�����2ܜ�nTRQSTF�u�nbq-ie͕1�.�B	RH7kn�US���쥎J��ߕ8��x׋�S<�6CU%S\�LY�J��\�d^�V�?��/k��h�a�����{�O��#�/��i�n��P�%�N :��d���;����{��%n����ic�1�Tm��U�;��3������GWJ�&�ת��6��{���\��c�j��<��j�t.f����D�|[�;��+X��l�YjNSM�tT�I�.�V�Mđ�=�Q��I�,�7�EPʛ^}��<<73���K 9K&����V�k�K�n�|��#T���+��ccz�nP���~+�8dm��X��ݫ��������>�퉌�ú��ۆ���F���C�) d�?T��n�.�aSM��8��Q�$N7tS6yx��ӠL�Q��T�O>]V2�hM��Dfy��x�vkz)��75Q���=�8�lo�꣩�~3���0�����N�UXp�|`Z3����B�.��2褆i���  �+�L��ު
pm:���ib�>�=�5�]}>��r0����O���3��� TZ�pU�ܛ$U���B��wO ��>����������i�u�xpi��&�/����,c��w�?TLoM;�������%���1���z}�>�pw�`�t�k�)��`S�%+�k7u��F.o3OE;ݠ�CD��=���:72Q�
I��dc0: ؠq��ћ��q�D���w�Yq_D��L�cx�qtC!p���U�p.= LTn����E�V�F�%�/�lZ:.1�w��2�8��;}vP�[�|���b�t�|����c��;���=L	��559�F��Oc�1���T�6!�}�=�Q9��~�y]�s% �t��~������W:':���SDd�ʡ�������l֮+h�`��\zX��t�M�������O�&�7E�u�`ǘP�ښGB���H�[!v���aly�C�/q�	φ��B�}q�b2�B?*�{��-�Pd&Y�B4�Ba��xx!3��:#O4&	�)R@�r�l ��7zz}˯�;�z���Lf�,${X�u�U�G�EVo��ZdkK[�%U�9)��O����U)L����� ~T����Q\6[��p�Vh.�� Q��T1G�2�d�.-o����7���#+E͂t�Wq��Mtܸ�����l�ٓӺ��x�'�9�!��ݠfx�]?�Ti�G5�*jYK$-m���C7�ɠ���lB��~r�i���i�=�)L�s��Y1�8i� ��,�d��tԦ�Fh�[u!;8��ϙQ�;e!��D�-o�ܫ���� �c9�O��#�L��mt�ikuU�#��9��,�U_%JGV�PRi��T���y=o�6XD�E�+g?u�|^b�Q�5�[l	�Y�E�d,Ť��3�p0?D�f�Õ�5p�嵬�,g��g�G#.ѭ���fd�W�� �Y����ݧK-!�i�:;��+.��;��dnU��9^�>�9c��Q�}�lM�8ܬ�;�ș�+3 ��僇�W-�e���g����\�V\ �`yv����Z�r� ��^��7��1��d��u-��O1��faA�m�:.8�νӧk|�ܦ����دmqW��5>V2�~� �1�����&^z&�э�~�|��F�J�����3<H�l¼C�d�[$�2��6$,��u+��-u�(T��N&7^I\�2�㪎����^��Ժ8��ʜ�\�07�QSF�����;g'S����ݮj��n��գ�x_\�^'Din8��xO쭎ge$'q��S��vRE#\��h�x �i�V���c�}�y�}d����~�tQ��Ȇ�� �o;�W�5}�WڵY�K27l�W*�Qp��-~0����|�8�9�>_�.��d��������a��čW���\6���2������"w�{�t�8�&Z��F�]�U){�0{��5��ڪ��y���:Xlo�R��sC�yJ�4�/v���C3[��ˉ\����R����p�����,qg�����EniN�M{ك����#5hݫ����Ū�yB&�Hm��(�%��k�L����[#Z�[}�'X:j�t��->^�nX�7l�S?��7��$lB��� ����ժ
v�!x6T_��r�,8;��:�0�:,-7�u��X����<�^6��)٧��XJ����X���hvW7QN�g�S���o9���GF=��ϗR:&�<��BV�� ���ϑ���Uf3:"ӸN���+��DS��d֓�S�mK�_��{����$�2�mt�>[t%6+�o��O��&Ǿ"ߏ�ۭܷ?�nPv��Y$�)9�� ���ܜ����+�
|x���;��yt.�o��>��f���� �͎����Eč���_o����Y����V�U�� �*�����&��v�dc|�p�Ehe>����\H]�Q�Cf�*�� dz�}��.#[��@B��-G�pVAa�=d�1���k�z,���m�C�/�(p�2=��&2��1�؄� ��3�z&�YO�~�'S���s9�|U1p�f�Σ��u=T�ጱs4�4T���i��sOEfD����jk*1/��~Ĝ��,e���)���(��航�+�\J`1>��_O�!D��\&�H��y�F%���^܉��ӡw4N��↟���fO���P����
H��r�����#2��X(�}�i�q�Oc7h�{��!����+����gQ�a�|���i�/�n� eK����ډ����I�E��誢�8:��QON��7DY5d�=�V�VI����|�9��*�q�e$�:'<�6S~�����p�d���-�ҿ����n�Vi�᭢"����Ƙ�ãTdŔG�މ�n<Ow�Ǫ��X�B����G{�::�^q}6��_��S�{yǳ%M�
�x��0U]�/4���6� �c������'T���`�;��<'�:�������ٱ�_dW��EG��y04��������8/cj���b`h�,䅮*V1��K .�Uf��෉{��\��Ջ>9 i+45������c���,�N�V$\'BZqh�#�w�b�#g;s�#�w7b�\.
�1�g������@c1�U��ۻe�ẅ�(\�h?�+�V��-�ܬZ�K1�_d��M_d\6�ߡ����\�}u��������M����M��7�V$}__�c��+��&�����;���)���ɔ���_䪸A�����xn�D�bu�HMn/p�l��7iP��F��淼�;����˕Ί�i�(�-��Ŀ�ϊs_;9�q%v�>(FC�'l�����;4.��\��;�a��qf��TѶ�˙��ǹ��D$��ҡ�NR�ױ�&�̥c�-�k����sdo�}�6C����m�U�g)�T"-tn;e�p���u���q�$3�q١Qb��=ŀ:KnZ�Lw{GA��H%�94� �6Y���6s�$8��;4n�Vto��O�BA`��6V���4%���OU�F:z�|���꛼.���q��?.����r�v�['�)"�����E�j���&|ʠ��3��w.<4̿�hp��uJlo�3MN��l���Q��/*�0:�\��hroF�UW�
rt�V�>jY���S8r@#ǨX��}1PE!!��7���r��������#��TOH����$
s��<p�Iέ�`��L�喍b�8\b��ge�;�nO-�6�=~J\w�lܮrU������B���F�s����o.{*wK<!��������X�h,��}��E߽�c�����;g/5m��L7
iC�2��sI]�B�m�X�]-e�a$|Pk�v#�t��5ߙk,����Y�
��V��V� ��� ٥p�l}��t��e�:�lท2I���U����L�i���c嵬�2��>�B8�f�&t�i�&��$6A��{�g#�1d���`셑���:'5����Mq%�n�g+��o�M�������`n�u��d�G��7��.�GŖ᫇Fx�|d��:������es�᛫����:W�.�^G"-o�|���\��d�k��;D��m�O���;7L'?#m:}����覧����y��O@���)$�g�a����;�d�%n���#ㅗ����`ETg�ʳR}�d��P��eB#~-��#$O��T���i7��T��#}��Q�c�v�:S��n�D��EDn��ʆSCnb��uKf�d
�����y�m�3Y.�u�}S(i/:�z(�D�x�l~
:zg�1�EǨG!����p��U�3* �2|�F��
�{e���p��*�P\��l��بi��ǈ)�@���#e3�q�7�OKP��b����[�VL�n8��i�+�1�YiݏG!�q���y*D�y�m�O#bg���m�d�i�:�?e��U�!�k����Գӽ�>RѺ�I&���Y8�c��F9����|�67��q9p�����Y45����!��7EIQ�;��Tҋj���iЋ� \�vu�M���|q�E�c)����+�b�H� ���qYLa��Ae4����BЩ�8�������k80�����
�؜CN�����٩�����I���͒|m��!O�d�4c��F��7���-���'�4�?UH�M�U!$BCI�**蹙�A�yE4�2s��SYd�n�f����8\7��ť�Ӣ���n�7Ա禮�T�S���|S݉�j�\Zl@�!,m���V?��03'/�b�ي� f(6H���fw���=��:�iݜ������0{A���ʻM��c��o�;���r����oet]��X��빛��w��S�3��m�>���]����X_̲r�M���|���ٹ����T���\�����jg���7dɌ��Id�jdUt��
؟-a��h�EÖ-ڛ���_6�/IA��^��>*Na�/�Q��87纪e<YQ����&�))8��⦉�cQ�ꨲ�9��a��_u]���63#� ���<cq��2'!M%��Q���D�67D�xj0�N���Fp�0N�T�H�m�*C_���S��ï'�Ͳ'৙�6<:7����]���:��9��AE�>�^)�8��n�M=1��̋>*k��0��A�0�	���Gm7I��m<qfwD�z�nv�*�EN��� 2�,�k�O�eʣlT�IӠL�����n�<����IQ�v���UQ��Ɏ`�:NA�ʚQK���$�ih��ܝ��.�n�|5E���#8rG��%.q��'uV�7m�͑M�	�2�Fǝ8x�D"���-���q�b�X�<��GM�t=���j]�m:�G��/EG4�� ,Kz&7��6G`�Z�߂�裊3�.��� ݩ�]i��u�����̶�۫� ħmT�@�\��i��A&�L���x�I~UX�� j�eMg6�b�8ns�m���+�27W
��b7X��7��)#��vw�P� x�zw�I��]���'x�F�UM[G�:���W�8�N��%W�TZt]�7�4>@�0jӺd�Å���,�k���E��p���G���ZN/�o��EP��b��!<�ѽ��A�'�j��3#��T�~N��R��7�R�]Q��E�PN�e]�,���������^zj�R���>JZ`k������M����U�oP�H#|d�9V��`H��(��:��3�T�侾k��=P��E����KN+����<t�l�b��7Ы
v%��}Q�֟��F��(Z���0f}��iw�s�Av� �L�Zh��j�����6���H��{�>�JX��g$-s�VL��v�9!k�����on�	>(�@��k�.g)�Ms�[��D8���k�c�'=���n}VR@�[,X�����Y:6D��ndmh��q�彺��N��Ṁ�� e��Q�3˖�6@��[,e�<|Ph���uX����^�&���0;s곒�ި6H���鶅�Sq��c�l`3�f��X���Э)������4��ȹ��,��v�f�]�E��֗oe��X f'����\͏�k���݉�d`qn���B��.P��|��{����jl���Ϻ��� Mm��U���*�[�Se�p?.���U��I���>�;��f/�W&�ٶ� >�d/�Z�+_Ub��|��Q{_t�4iw�u(��w�����u�p2�!jl����[!K�\]jm�b�Ϻً����W&���~J�Z�������C��׾�B
�y\�Z�h��w;��p�_!n�+SepAZ�+�5b�����?(�uUT�s�t�)c��N���υ��8��S��1#U�b{��nY_t��Q���w�l�<P��{hU2Ŀ�m]#�N��8��)�/�4\�uP�&�ָ��pRM�B�UR9�I�
����4��G7��js��N+�dw��Y�8˫��n����c�wYe�/�K6���C#�~H��dsuy�疢�2Ow: q*�}���o�Lg{�6j��.Ɍ-MS����UE�v:j��ɕQ=�k�����5���K��;@|�OH�v�;���M��>Z��8"�����H%w�:�uMDe�I��K1�@u'�O~15�u��$�{��\����L�"�Y��;��C$8����g��ٻ�P���k�uP�J��Y�*(�-n�T�S8��b�JgJ]�ͅ�R��G<Fqh�ʮ�Ļ��/��O�a�r����C�:��
]�UlD�[�Ч����B�GsJ���M�����������_�Ŏ��;[$d��I�e+���/��mb}T1;G�!LXư��Et�q��ǪÂȚ=�UJ�{eTتآ[uTrF<�P���~Ů���6�oT蝳������?t�#�7�MJ��f���I��^1��9��n.S!c�����e��/��a��Q���{N�:ؖYxFӱ�[����G:�6�X[�o�����W���['��8{'��FS5���q~���n'[.B�lQ�E�`��#��'�K�>V��� l\�/
�v7�>�mM����ӈ���TE�q�����me!��Y��TO�kc�3{���v.�O<�hw(M�����1��������ث�E��em!V��5����UH�6��.�D|��X���Ql�p�L�ټ��0>Ȟ!ƶ��/�iL��h�f���?���[�?%�:&�y��1�8��&�u��Dlpi����}s�a �T��բ�V�)j����ߜ��?A�D��;K��G�>�=L�|�[�� �a;��]��Y�.�碇��,��^�+�\/mw��}3]����'c���E�t�~�@OK$->��В8�ɛ������&N�l�w��=�Q�!s�����Gl�u�G���d6h\O/�/�;=C�� �T�w�N�)(�c?1^(4���.�cXG	����A���U��;œY�({���G=���D�5O����U=5?��7�M��<x�g��UGRXƝ��ߝ�A�_?ͮ:�;>����l�x�c� n�z�	���*y�M����5O�]�Oʱ��[�Ll���A�:iy#��5�~sJtˢ��D��d��Dx��B67ԩ������S5�E�c��hf���4zy��H���I�y-s���d�ذuF���IE�1C+b�<���L�#K�<+��2�'{��Kc�tni��n����QF��� ���Z)i�u�o,ފ���s�y���M���o��4����r��q�������䢊����J���Gk��٥E��S�&1�.m�!?�qaf��L{��m;�r�Y�1E��T(j��˕��lgU%	��Ǽ�T�u/�����{�)�����Y�D�D� �]�'C��Am�)�v[j���A�y�9��b哎N�\�G������!tҏ0$��k"f\!�Si`�{nu.L��*�Z@%_��SG%;��v��W�3`b�T�I�Ƕ����UqsH��]���ƾ�I%��K���a��F4�&xrg�1_���g��&7�����2Ho���N���n�Ud�/'UT�M�T���L�{�ReL릊셍>�(�PǾ��7�S>���;�tc���CU+�c㥶�ު���yд,�RUI4�9�٪2�I+%.*r�]$3�jq�p�n�L�<�Sp@T/kM��kb2D�gY@�3�.Mv'ꌆ�b���ӝ�Ѫ��F��m�w��N%1��6M7;���E&��6����i�UXKHV8��UK�6-��]g����%�B5�L׳��e�裈��qm�BFD�s��p�E)u��\74�{�|�q1���	��Qo��x����_b?�������ۻo�����mݷ�l�0��o������mߧ~�O��ҽ������N�Ž�b,��ǩ��A��ˏ�?̰d��)1��%Î`\��@���P]��&kKw��C��in�����!Ɛ6��d�D��m�ot����P��pU#C�'��҆����\9%z.?�z�ډ����{\Z�5��|��hLd���Q�1��kdx�,e�賅��`��K�׃�kD������Cu�Oo��T�=��B3>V���K��@'������Sn��c��Q��ZT3���w��g�5���R�S����$nM��#�h�-�<@ˆ<�*�������v�Y�\vL��2�عM�J��17.��~�*4D4~&`5��"a�9[��VӲ��7>�Lآ-��B�,du���>�9Kd�ÁL|��k�z��8�4t��UD��eC����Y��An�k������'�B���&N����ʔ�x��qߨO��s5�5��"ث�i7�*H�Y�����x[����O<�=�<&
��,lٻ(*�"�a�X�dʊy�S4c{(�%��F��d��'0�6PM�ǅ�ۦ�O��?⩸�y=��M<��}W��s4����&�qv����1�����P�gnD�J�	0�׊t��k~���U���t�]�����*�	7���w+�FV�N}�&��B����y��Q����9ۧ�YL�I�(�ilݶ�x���m�M��+_T�RV���Dd��޿�A��P���oS�����[�� �F��!}�_nWە�.��h��Q����{�:�Y������).�u�����M���WpT�� 3��u4�p�a�L|GR�������)�#�m}V��n�M�����ҽ��&K'1V�]>k\��c� 0����'���|��h�(�~�mʰp=�B@o���+�AN#�	gx��wj�;�s�q:]7�F}U�O�|z(�ظ^�W�b�u?�~!7�5�����@��>��p��ǯ��=J��_�S�u~���+\�OE�8��M|S�ٷ�*���l��:�奨{H:���t�(�F�m/��`���?�F�=ΆV�*xX7mSX6*�{㔦C.�E Sе�p���UM+�u�q�P�9�7�P2	���q:�W����������<G�Ĩ��G�8�EQ���lhEO�0<l�Նb֛5��C�E�}�6.6�t�G�1����n������V�T�q�ɛ�Nn�*N5L��O�}[��{]"�A{�/oE��Jy��N���B:*�ߖ,�U�sa��:��,yĵ���%ŖG�H �lv~dۣ-[�#�.�I�-a�z*V5Ź;��Tҿ6�u@�;<���\.I)���#R&��~dډ/�GB�Z2�a�5i��;�lX�D2ar��!�� �C7�K(,m�
�6��!ceE<�sX�{�i���_���Y���x*^ww�c%vNS�+��wE����Iq*��]���82+:�j�O?�V*m>+o%�3@������7ñ���e.�a\Z�E��U���I��(�V_�o�u],BQ �]4����UR��1��2zf���U4��E��1�1�bi��uI$l�q�O���6]����*gD̃�*��d֐J����nK3v2�)�TM	9�Q���3��'�F�+$݅:Z� ю��^ǡF�дin%�L���#uS�ޜD�r�[k�Q����vS1������F����.�YE.�����jfEc��@z)f��L�~6�m} Ky�꣚��(��4'����x?U9�7�~k#16h��迭I�ο%I����6�x[~�ꋂ˶'j��1w�h)��j-�ш>6��d�B����m�ӡ���E�E#+d����h�l��_}�� y����Be��U,�e���k!nG P��Bp�u�_�C�︉cv.��ۯ�A��{}eD��qz[o��~x������?�+���/��B��C����۾� f��~s�@]���|��.ޝ�k���>�W���|���,��	�ПdE���jgώ�ҴY���0G�]���+��W���w��E�H��Q�����E<��lU_
.�T��L��7sW>���S�K�r|�@�|��Q��M��iyB��ϋ�;�w�IX����'�}4���p.>ע0������,���r�*InktW��I]��0���CI,�|/ћ}���:�A����|8\�S�t�6hY�I?�:zv��N�Tu��������W:��D�,����'��n=oѭ�ym$��N23&kp��d$Gї�g�$��u⋽��:�QG!V��D�=,���8��s�X�Fg��1���=��;�ժ����ӈ��Qo�5R�Hl��R:��RS%p��T��E�j�E�sZ�|�O�Z��2
���:���)��A�k�'6�\@rŗN�5,��_+UE���p�"��<;��z���i1 ��R�t�Ю�䃛�|&�_E?~+I�co��<|�}nS�����ePN�+(�C�4���Ҋ+��m��]��}������ T�9��l��*౶�5NA�j���՚(YT�ب�飪���u°�Y��w����bf,;�B�N���%g$~oP����#���8Y���R>6��n��tz��q7�&fAeÿ̮�vz'p����*��~[�țf��	�ik�}�rG���&Xю�Ҝ؅������g�� �=�����lW6ٞ�K �]�pV\?�u���kY�hM���YHcm���Y��~�qb���'�����3Y��D)K}��.�k'FY�Z6�9�_��V���� �	��?�33/[�Y�W�r����� �~��`~~��_�}���oݑ�!�@�d����x�x��� UQF��d��;��UEA���~�Rpx���[Y6�#v�]J��!f��.�x��c��F���s�Oٜn�$=xZ�M?F��|T.k���N�z^=�c���i�Yqͯ}���0��$v���؛}x��;	Xrj����[�,�N)��r����R���x�w�-�Ѣc���N˔�	|�;�h�o��6B������X��Y9�E=�\+�h�=��Z��^���l��5�J�2
�X�p��n���Hv��(�tT�E䖣���t��Ǚ��N�Rxg��U�u6����K���N�2A�����v}C��3��S�c��H��.��Lqp=
�%�˫S���)�%B��3�7e�������˳?r��J�RR��1ԧ�ZںOu���)�z�B�vh�����R^nZ�Δ���R�|��g�v��-��s~�� U�����H@e���� T���H����:����.����Qp�]i5����~fYK;K#�7�
;9�|~V�lUt���Swb#sdc{u��RC�vyr�΍��湗�v5�q��T8Gy���B��h���R�O\�}��)��7������>�d�!AQS����z�;N:_m����C7sƪ�����<�2X x��tgBBt��.�b�e��leům��籄��S豖��T.�IUOJ�ZLm��Ţ��9�*Hu��tatd�bG��O�č���X����=�3/T�a`c�ΊV�1�T�C#���z)+!�����W�[�֟����V�e��l�[-��[-��l�[-��e��l�����ۭ��u��n�[���[���u��n�[���u��n�[���u��n�[���u��n�[���u��n�[���u��n�[���u��n�[���u��n�[���~���u�v�ۭ� �N�^]:�+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+��r���+ͪ�~��� �n���&?�&�O�{�� ���ꙪLQ_�d�i�t�&�!<��Z��;�m�ɖ����������d{��I��r��tك��7;���y6Wg�׿E�-��p�;�+h�6�&=5L�7A�<4eM��;�Y�f����&�f�yf��9X]IB��Tvcu:麘1���dbmK���s�B���*^M�=���$p��m�S������͜`z����cz� �)�^����N����O�RG67s��N�����UM<x��)�El��F�������ͷ�GZ1�㪧|8�=�W����P��d����n��L}FC���/�i��\�s�uι�:�\�s�uι�:�\�s�uι�:�\�s�uι�:�\�s�uι�:�\�s�uι�:�\�s�uι�:�\�s�uι�:�\�s�uι�:�\�s�e̼ګ�m�� .   !1AQaq����� 0P`@��р�p���  ?!� �R��y�t���TG�,�3.A�rJ|
��#�7�p=�AmQ�C8�wDn�7�ܸ�rq���`\^U�,pD�īmB��)`�%�&F��%�h���iD?��ͨ�_�<��|��T} �g�m�w�CG�-�H���� � ���s�v��� 6�P�^Q�]D�Z��߈��tJ�hG,_WP�J8G�F��%m�f�3���7�fV��g�P������гW1n;�S��/ 1�#�e6!�,�JN��uigz����Jji5P.�m�=��H[�����삺���f\���4T���or�c�p���/7�Xܟ��;� �3�G�A��z��	��o�� �w2 ?�()� ��
�A�����I��X�/F�Ī�5��Y����0���ؕ_�r�R��h!�d�>(3W+啯6e�n��l�1��@u<� �D3����2�#�Y���5,� ��ɛ!�̒�L��[��]56��W��H�c��̲x��0-+�C������7*i-OP/���|����&�^&�JM���Ϙ�]=G�>a��8�*��;�~Or���*�=�,0\bi�bθ�[�0m<� &�ץ4e�6�����iZQUX�����)�2�3ZEUb �.R��(U����QU l �p6�@hz
�NT�X�(11j#bi P��K��O�P��@

�hW���B���$ ���a�������:a6.�	F\�?�}t���ڗp^  
��ʜ|=z�m	e\��~�ߡE+�+B9� p^7K�5t����r�+��C�
7V�̲�Zθ���:̰�GO�kI�� ����� �����]�4�� ��asG�\կ��V�g��,�}�z���T��ݲ��M��ۧ�;�>gD$@�(�<�[����?IUb�d���;��9�^ѵH�a%� R0J�� �'vU��b+�@|�r޲�N�TH�l(6�-^�s�,�i���#ť����뷱���� ��R�J�*T�R�J�*T��͌�ݟx�r]��W�8��U�zn1��q
�~��&��O���~?���ѓ�>��>S�o�w"ރ��ت)��!�F�AW�R�~��D`�M#ՙ3�����^����7�|�F,��V��ʕ*T�R�J�*T�R�J� ���� ���>$�urq�C�t�R�'n�	˸�	`ue��y��l�����q[���6�b�MYl0�V���W��>o�;U-hO�(C��V$T=Bp�ۃ����VE=R��I/�.�nH�����V���1��~�7W��P�_���.�[��Z'$?���	���{�>�_�K��D�c�]������%z�a�e\�$�O,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��,��/�䔶�H�R���� � � � � � � � � �+׏ة^�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J��?b� �����=e��m�� O����o]~�Z?��#R��>���ʝ�'�{�и[/�xQ�������B�J	LF�?�NZ%V������sD	��?�Q��rzb&�� �
r~�Vg�q݀H�{~��RC��>�q<
=?M.�N�N=�Ո��/{dKp�n�l���@�EM�b�)�fn�� Q��4���[��Y�y�&�"�Ml�����Ȫ�̭���R�(�VT�w	3g�<�Q�<���U�l�
����#s~�!��,_��p�$�An��Np�gΥnäu1tv��@}B��32�����z���q�X�����""7o�'s~��>�ܻi�<����/A�����|��a�s��j���3�3��!8���
�����F{ E�P���&�k��6#����� �������9Z�]���Y=ͧ���%���[�V5�B�:Y��U��-�����3<#ՌX7h|N��0���wT�n!��;K�e���S'��S�����K"�M{���Nܞ�m��۫7� ��0���=7Z_���R��K~R�K�%�4m�,�G3�߃��u�<���X����ù|9���TXt��ES���U��{���� P;h<}S��)dn���̀��e�\,��K���հ���ʖ�b������:�?�BR\1��g3��9�c����Bks+�l
?�NO������2���I�0�l��/� ��ӧ:պ�E.w�T/g3-���S�5�uPԽ~�PEe��U��⪨{L��6�{K(T�T*�;�h{J	�oGڷU[�J�uP����{K&a�K��R�q�%&��ohA��)4Tg3{N�V��kVꡩs���J��3i��K�lP�������,�S�huP�\�%��(&
k�n�Poqu����2u���{�����~�PN3�[��V�qI��vs���h
��K�����Z�Қ7����t�ӧ]F���� �_���A�8ܸQă�ts*2���|#H��]ʽ@�$�F�,{�KO�	���m�l+��VzI�h��kV�*��W�n����-H�_�&sBQ��3�խ�*�u�	l�`�����8͋���=�_�82�+�EI_z�ߔ�?���_SNv���(���g?�����A8ն���T��	f�[iid����ɺ�� ���i���ԭd�"..Z�O(.*\k
͞���Qfh˅��N&���3ptO��'�i�~��ĝק�3��'���aJ�@�l,Jp�bBv�p@%�Jl:%�G�#�vM���J��R�3��̴O'�iNC�S���V���6�p�zW2h���e� ���ʠ)g	�W���8�� �9�����{=y����Wp�
�?���{Ü�R9ɼL�_p�2��6OȔ��T7O'eRY��}=ܡh�,��VD5���2Dt$�ط� ݳ�0���aj8��݋�����ہ�#�AY��}X������,��TS���n�!��?gd�0en����� d;|� �y��`g�95��}�>�N�P$��j�yc@q�P`�+w+	��|�bP�������������牉s��������x��M��q(N����oe�=�L�������y�} �LY
�e"�Fy�P�`[�`R����PF�Q�5 �W[;S��D���+؁�P<��?*�����1]*��	~V�Rߎ@�8�7Q�������C~��G�z�;�ĽڙOiwe�����I.pM�27U�L�N�v1��ooU����8�����*%��>q)l��  ��X�*.rF�?$.�H�;b|3/]���K5��U�����jc�Q�r@�S��W���0��F>�{m��L'��z�������7�f��E;V�+��F�u�U��O�~�c�?�3� R�V%�aw�fI� ��-}����$Ӆ�Wc��-�{8}� � ���S�!�;��)��@�x�YBM܁vU��3/�Sϗ�2��٩[wRؽ_0+�Ѣ�8�)Eb �%���˫iuF�(�"����`�n�R��S#N5� hm�@�"�Yb�*iMJ 0
 �=�pz?aS� ]��$� tzXv��T�q�L� J2���@�/�4^�� ������d�����l�k�C�zB;{*��ܵ�R�����v��
�� �]��у����<,���
P`�4
��	Xڸڟ���k\����|,�Q��2��|��3P��i�f�p�b=�#D0�SI1��e��EՌ�ώ��JY�
�|0��=��|J\���݂���,#�+h���n<��� ��9t?,L#`<��V@]���00� �!�*��l����Ĺ�g���8�L}[�N�4O�cS0�]2x��Ú��I�hΦ0���Q|%�^��M���֚�X��z+�2��i� �R��T�:��\&A^��X/�eV\DRR��̹j�^!��Ux`K������C�9�^���?K	k��h��u�%9�a�EE]�:�L.n���tK?�{`��*�~	��;�X�E�M$�G%��K������h�c5���l�G���{��;)gqB������w?����Km��e����t�V[�	�+�ু��AA�g��_�ǌ+�}|�N2.��H�"��@eY�@Ťv�Xd�F��5:an��	쇅 S�jF/R���Mh�����@��AB��W������[���6]�����H���r��S�T���,�K~IgK�7�fkۄw�^z��]���)���Oe�h���cZث�ͣ ^:��,��xy�����_�5�=���Q���u(7���AwS��9�-��Qh>% �}��]H^d!�}�G�T]Ui��h�}`��(ç�'��y��:�#oV>�Y��YdQMqz����:�L���±�/��?���;vw���M9L3������>�_�7�f1?ٯ��X���d�)�e+8^�1kH~{��+��#X{|Fn2�z��ǻP1��,��F5�����I|���3pH.��آ�.F�ł8?��>���6+̖�ئ��l�͟��^I����~O�w��/uO�����S�`|r�����RH� ��}(���|�|#�;�rZ�d`��8��4V��ݦ�?�<����S�D7T�]3�G���C� %��R����y_��|e���twY��Ҡ{^�eW�.���F�+ ��N��a�q�}KC&4̈́V�v�|�w͕�Q�����o��+A�!��+.��p9�l��u��ِ�UZ@L������,�,o'}�.k���*":�~��''�0��9��<ߴ�0��OR��=Jz��)�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��e2�L�S)��z��-�;� �j��iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiio@��Q�CR��u��#�g��9	�N���KR��n�� S�����L��g���sЖq���m�l��Z{��3��%���Y� e�Z�s��R�1��HQ)�����YRoj���b(-�< �K�y��Ue��R��jS�l3*���N�:#!�cMK��������ƖR�}F�X~��f����;_Dݎ4q��a*�
�����>(�)`�3�1�j̫��b�>
��y�WMLY�Fg9�h���\ ����8�'��~��.\g���͎^[~r�\Ϯ�)}�{ͯ��Q�ޥy�)�ie۽���*��O��}@��Dk�B�Gv�J�x:����U^��Z�Z���D^�����2ۄ�aiy}�>��͈����%���aUtJ�� w�/�1�O���F
�J�]�)1��i�Y��u�V��ccZ/2�NՕ���_8��2��Ͱ��\v�ڥ�PTY���%��H��ɚ{�1�l$k�������3�/{��14�G;'��R\���b|"�G$@Ҋ���:��J:"	IsN{�` y�
 J:�=;��j�7D�x�b`�c�b�?�Qm����JvNR����ZK���Q� �UG-��:��h�� �-�։I-�Q���q�*r�D5m�ɓR������x��D2> e�ī*r�D���f4�����U�@E�0�dEx����*��eG�S�x!���ǈ����D���L���vJ�9脭��(��C�<ː�%�J|��h�Ig�W^%8~$��=[��SKx!�"ǈ7i�_$B.!�Y������+��DT��(�F���ǈZb��\JIo$�x��c�P�� *����'x߭p���w/����Aj� G���p�?��F��?M!�|�&P��#P%�1d�M�g�7XY�u�V�i׉ɕ�c�Z,\8�k����m�jR�|c�dS�QP�R�n"	�o`�$7Ȃp��y�^B�!��;%
F�©�����d��ӱ�ag����J{��J;��O�7jt� �o&f$�L�����Ըk*��C��.�����D��ט�QDo�vq�љA�Z��)����SV�YN�ΈQ`�iY�ذQXh��J����e7j��
���m�ԅ�R��{�v`g�Aݒ�qW�/�ʉ���|���y2�����
Q]�R�O�Q٘����q�hm��xJ-����g	� m��W�p�R�/��S�0)�� �D����;�ǵΠ��`f�V=�f!c��@:��<���Z����}$��״e�o�q	�s �(��V��u
-򄑩h|a��k|����?���� {���o?��3�2u���6���C?��0�����6�	� Q�͞7͛�9�i���K��;1�e��Y�����,o���C���g��g��`���7�����f:���(-4��N���z%��c�f����_���\ ������������+Yf�@�[|冋PAkGS��0*�uA
-[<�G�UZ����vT��R��Tz�������op0v)�fY�<�"�n`���Y�`?���>ѾS��A��@�	�����	�ǵa#��nW�P��6e���3����rᨯ��V���k�̻6?�j�5�-�^�"T |8��[ǑN_�&	>@�����>�������	�C�Q�u�{I{�Z9Vs���0es��՚4��*Ch����4��ҵ^&�Kp���!p�h{֐���<��0�r� R��潕n����A���O�_�["1bL�^�� ^��J�����TB�H�.��x���}��з��|` X��h�x�3u����������'IF~&~&~&B5o��O�??#;��h?�����s������ ӗ)z���k(1�O������=�O�������>�E�O�?�ꡤv��l�0r�6��2��̜F�R�+�®2up�6ދ'���*�0�Ϝ�g=.��@WDyp5v8I`�(��MA_���N���B�ZF(��	>�Ʒ���ַŕ��M�4�%j�)wS6�����̷��Z.V��̽7U̥�H� ZSW
���`0|e�p�k�OD��W�#�CVX����ۊ��ʴ��`���q �Ꭹ���l����KM��.��a��J>��
�9Oirr��x�K�H��C7	?1�� 2���2�&�Șcٷ�@�]4Gi�n��m|�Ӡ�M>с��M/�s�L�P�"h���aL�r��b9R��M��Y��Z�˅��2���2�q)�V�j���O�}��kU�% `�E��Kcە1�Þ%�>��X�cf��ef�gkDQ�b	�7���y�}�Q��)�����aqi�Y:�W,��I׉X�/y��w��C,5>�w/�N �i�O��Xeu����F/߱��NR����H�J��.�k��!�}�$m�z����s�X��Q��i��w=�'s����w�s)�P��)���;7����$
!ĥ:�X v��-o���<k�m���#�o�O�����T��h�6;]D�
�����>I�O�\�uP �(4��
�&�n1U8�_[]1��F�l�^�;���^t�hCT{��`���9�R�g��"���0�)�Am��2��Z� �ج���<3����<��Z�������� �?�̍t���U���Rʙ��k�� �*�@�S����<�A��Y��R���.0���n�s��4ˈ2hDa �x�@;Ћ��k����Y�6iK\3��WF���<΅pD���Ƥm�j勎K!����^�f<5���t�q�Y����^%�'y�Uo?<��U�q�#��(Dl�
m���j�s@Z��:���-W<��Q�nv�� ͱj��������� ��0��a�<�sr^��@��G���4��� ��B�� G�P
�i��ڹW2\)]���]�H�cqKk�Z�����u������ϴY]�6BkC�&կ�>�h�P�ޱ �
l��8'�\q�Ȅ�.����3��u��x����e�x��p ��B�>h�4�Xo&�E
��ώ$|r[UFօ����*G���8R����Q���5py �w�äAtm�#XW��A�W�`�Y>1f�#�]��!OAg��j�t�
��Y����|�9!���,"�M�%�
���!z�@!d]ET �3���Z%��2����Y/1t��5�U�+�=e��W�����O�B<1&K��!��H#�C�T´���R�6����a)w��p�7�
�bE��Ow���Ǿ���[K+���Uplrā4��E�Gr����@px��Z
���h����$��`��!��̤|
1���đ�G2��9n��b��\�A��QW�H4=2���"����0o�&�e❇<GSX�k�>t��&W07��� @�pZ �k�b�����4aW��W�*v�f1J���;��ڪҕs���������+�~����4�s��֝���k��;����K���u2Y�צ��`$�?c��8�L�� 3��.�;����/��fAT /��>-�M\#�����R��Eb��:h�KK��^����u� 	���!+;a�f:��B��aKB�L�5�*�f�sw	���B!e�����5�H~t�������w����,5���G�o���/" ��Q���#����Ē�GA�@�
J�g_�N��ӵ����;_�N�����]~��7���^���>ұ)*�D:h�_ID�PZ_����q=i�^�X<G;��Ο���n]�͚CEg��4������8\���?.�2i9�����1���;L�e����-�N���$�>ҥDXD��w+��Y#����MǼz�2��S���.�DT�NQ�J��I������a�Y���J�di��5+�%�`���h
E�J
N��h#+�/�a�]����XL4��x�3x�=p���T�.�c;�UpN��\�`v�쎏 �/+1,��iO�w.E멧w=���3��b��b�������� q��"ڄ�vIc��6C�� ���=,$��G<P�ʔF�̥X����N�G�a;a�����M�~�N�?��ڟ��Cb�B��,�*�~����HLI\M�:&/a�F���.p(.���n��H�E��C�ou
���>�l=Ʋ�5�H� =X�$D��9��T@Ð���+}E��̥|R��W��I�f��~#������Fό���\�2A��
Ml>��e�3�_&��~Ї9��,��a�t��g7��C�P�>Ub�_����	o� I� BؙRSG��mGC}����Z� V�@�8����D�&� smE�0��7�q865^'�41c		ƫ�POH�ľ��l!�q\M�7NX�9ÀΓ���xIkĪ����J���|s�	d2
aR������J��6&�  0c�6M����Zxb���xƕ s<��<����O"fk�1El2A�'�$"[G>��˃n�t����vO
x�X?��j�`;\�V�2��YW,wЁn����*�A��`��FΙJC�;�%��L)����)豾}Sb��ox<E��Q��M\�bTߖX;%�1FB����[�"X��Ҥ.�:ȟ�q�9���Sͯ4�;g�u(L#. ���-:S'Ȋ�X:��b`���yJ��phNȺM��"�e.{T�nʷ�Ǽ�!M�e��}J�@��q���V��`����:}��d��0h�r��?ȜIU\0$0���@l�z�A>���;��G��n����8����;y�>fj`&�2�NWd��!�v�� M�t)н��Ҿ��k��J�W��\x{Dз	<G��Km��#27���!����Y�Cק�~��?��5M�1�Q�{�-��N^pJ_e�G}�5Ǵ�D��5�YC��f ��u/�B8��6��lJ@A�*��$�����V"g�>���b�BIY� 5 5]�W�.�lEZ��G��J�v&͈&/�_x��_�Ȇ��u�O�'(銳���i2BUV�8܆)?�)��@��|��\��k�9�)˵��Ո%��Iz3j�xT���!�>��|n�`I֜n]J�0g��*ҏ��c[���F�x@�mqŇ���{���������^�ZL�O�0���`���ej=��������0�̓Ҁ7�@�P��6Q��G�ΥxA�D"�*�Q�V��3�|��i���2��`�Ө���:qm��cM��tՕ[5@p�O���|r�y��/Ipä�\�eJ�g.ΦH O�T_Ӥ|c�� 	���+��r�.d��zW����@?��~���G�  ����c��/����7����jΈ��e]1@�)fYWO�10-^'��ݡ��:-��,��^/�$5J�غ�I܇����S�����P��Eh�����5���6_-�,��)55x%�NpO/���p?�r��W�{�J���ҰNi�����E����#���Ч��䔱b�J�v��h/�X��@�wR�v���{6p{̕|�#,#P5���-jmuh���EM^	�U��LA�f�����i0�)+��J��Yr-~u*PF��]��ր���"<�ݙ�E�T֎?�M#Pa�v���M�"%�Zpߢ�5�V�#n�y����xA����
A)��'�<�?�_P�����ʊy�ں��1�,�͛qѸ@�nS�:�l,XȠ%�`�Q�d;���ƣ4r��LxX�F�M �Y'Ȫ�y�J�(E0����J��o��J�Q��w<\�7ݼD4��f�[�E�pb��m7�ԋ!JZ�{Ę����ԅ�l�vWGd.%Mq��}D>%?3p�8?Y���xrNdQ�H`�O$,�\����`+7z|L 2sz�ly��G.V�|�_�U� �L�;T���%"b烷6��/����$<	V��`��e{{`�+o�Q��f���!���	��ǜ�հh�TS����*A������>s� �AS��LQ����*1�p�u�����էK��o��{7�C��J���O�8�++S,<����:�������*�d���a�����%q���),�� "P5Rt��vO�B�:ꄜaȇ���X&��� P�=�  ?����e՗��P���v����~?Ө�X�d�4��y�s�"#�8�#ؘ�b��j14�`2�.h�;�����IuK&1R��cP�.~ޙ���PK��	�)�Z),JSYl������ �+�`8V��o^�QX��UMe|��V�!�f��G�ad������w���t?�U��1<����s���Ǔ?���g��r����O��#�@�ܾ`�����@�ֱ~i�J� ���� �V�%�Q���94*�DD�̪���&ˈΣ�l/�c�P��%Ꞣ�$�����&��UU\Ϸ���>�Bc��}d�?���>�_e�2��H`h'�CH�?=�$�`�3��1[�~�÷E��3)�9B\~�)�P��:�>;�O�MD18�`��_�`���H10\Y������������af�4�N��u2S'��m@}�s�aXI� ^W�\C_G�o9S�|����ŷdB&�a̿?76�\ 5VU���B�.�{�8b�o���PTR����ޥT]=�#�f��f4nVDr�*82Ր�h�7e?�Qsi�Ώ��/�� M-���{���b��P��s�&*��?ի�ϴ�R�@D����ze��?��*�J&طr�����NB6�*\�Q��;��E�\�<�Չ��Q� Ner}Wr�r�sJ�-{�ӳ�
]W7��*s]]@��f��G���+��D<i������ҟh�DY�O�w�>�h���]�[�wP�
p�r�[M9��D{��i"�:���zI8�s��6\U����)
�Y��+=L� '/)��.0���^"���s2㛵N� �������J��c�\4���CQN�/���݋�32��J��=0� �o���e�VmS�*J��R�l<Yk*(�����&g
f}��릈�?ܼ���0zќ���be��u,�Io�1��EZ���%�D����U	rϩB&��w�m0�ͬj!���B�3���m�A,�����J0������ݒ���T�]j[�(;�D�.Y�^'�:��5�9��p���!����Fq��܄jX�#��ݡ�5�mq&� ����g�Y� v.H!��Z������0�y�F�w�R`���ys:�`]�~��;��Z	����5�I��� �
c������P���O2�s)�P�;��#0r@I�8���h5�Jj:N�VT�A��Qݳ� (1��x>��3�������E�P8� ���"�'���?��UN�k��O���48�j���~X�O�S�D����k������ץ	����Ӌ��^��I{B>�BC��Iv�=v������.]���</?���oFG,�C��L���~L��	tu��*0��%ڲ��0�2`e�*��X@6[.������V�����
��9�VP��/:
�lk �(-�S!�0J��|�K(U�"�}���$�Lߢ��L��1��G6���e�%c���Щ�ϡ���q�0)�7�n�,�7���q��9ꃄ���Gc���^�p��YE]iaNg���:�m�%}1��+����䠓��]4Gi�.����(7�G��G��m�.�����C�∼��%���2W�S
��3㍮���ˮ!k4����/�,U��b��R���1(ی� I=*��lZa��z�~��%~�b� �+�o�H���&fU;��L.�ʞ�#�9�9a&�������d��`�<VH\�4�CK�bP�Or1l!��TIT�nr��b� 6{�8�a\�i��Ңl����b���� ���F~��C�<?�����Ch��O�sb��ŷ������6�
�X"�3��j�#�^�n
�b�ݜC\Z+�|��ne����kq��a�䬗?����=�v1�>�,�-lN5ԕJ�J
wK�6��6փ� 4l6 �`y��"�fݭq2Äeaus.w�daf]���0&*ц`�ڻgD��^�*.�Ms+��*������5h�~v~v~v 9��K��f�tխN��*�$]��� \��:�W�C��n~۩��I�nW�U�Ac�[��!��qb�5ķ��oS$]\����w)�D�B����JӄCƤ�N[2b��� 	-c��j:ʕ��5�d�U@[!sN������e*��#L8Zbh;�`[<�ט���+
N1��8�R:�5��ǘ 7`ψ3R,N��=�#p�q[oQ��\�Nt�� 4Z�с��v����z΢�Ty�V���a��vni��n�Mc�����4�&�4��Z��P���Q�GYD)��,x����'�y�Ђ9?P�S%�0b=��K��ّa3�:b\>����Uż�%���*�w
�t#`���d!�0���0iw��(�/�I��
�i����ft��?d�.H���:����/&�B���K��� h�� �����v����,�zQ�g�ق� �
=)wE���+� �ꪮ���� %���� �6������RQ*���COK�K{�j�[�����~�����=���=~���z[#����)�Ө�-�Rϟ����@v�U������$���s���'���ϴ�#b�4J8;�¾B}d�4g㻂7��Hm𔯀y��+!��G���Ef^BN����X=�*N��,�ղk ���L�V�>$b��&.������|%}]q|S �xKLi'����UQ�r&a�3L���[�(a�O�/�cVy�X�D	ɅJ�-��Ghj��u��H��ĻW᠙G�I8��x�ZfAtt��sEfC��CDYCiCy�O�l��@�4�0�
�#��������x�[ݡ�Vm3�e�>�W��؟
L�N��ĢVV��QL{�,���p��,h%4���WE���E
q�}9��/�a�<>����i�廂��0�fJ2�D��'��l�o�}��B��/��m�jy��0mW�h6'�����'���0ڲ�`�Y��1o�b�~�� �m[9�7 	c5,±Mƒ�L���}vug�>������@��Dҳc¿�$ �3>������1����,Q|ܤ�יִ���x�f4�B<Y���i٨%���S�P�>��)k9j�%��0�X���lVZ�U�Q����
ʂFOyY�n�'�K��9�� ���+�SJ��h$�\�s24a������?i��>w��H��4� �񥬶͐���h6�nҍ�ՌO0ԅ,|	��Zʐe'l��ѫ��DF�5�wOA@-Ԛ�ff�ҙ'��7��(C�����D����NSt��"ûF�o-�u(Jtǉ��Y��~f<�T1�T
[�3(эMP0�M�GJ��yl��������c�P�bx�H�)�jEI�'��.\�<���F`�#3�֚����8)�j{^'���)q�C��  PO2ٴ�l�=lmM!2�)Y���*�%�E�)��faݒ�[�J>��� �?�ElOc�����5K�GMϤ*A�=�K+~��K�3K�΢�� @c�n\���~�K�A)0��
����j�(Hv�*���Cԙ�5,�x\jg�%�/
�Ɂ�ڑ�ˎ�y��H�ǩR��ye��[Do��}^`�~�<.Dz}-R�F����$;Xe������.[����p�������Ah���\N�z�}��މ�� �N�(�;^'�<7��J�;��S����5�m�#@/H� ���H��U�J��&d[A���Yj�	@߄��[G�n�<b�>��H�1�l�o��� Fm ۈ��ΞG),�`�G��f�/q��]��9��_�&4�d9�y�fb�0�Im�K�ujV�� �x�����n�û�ģ�W��A��n�f�<O��i� H*����j.]���r�2���i�cH�C'6�lc�Չ���	�湅*+|���g�u�`�Sׁ��0��K��&�=���[�:�S�5��QW��ߝ'<'�a��ӊ�&�i�e�,?=�=@�1�[�J����|��%>v��JWȋ��� �DBB�78E�RX�G.��N�w�9Y�#� �8A]�Nun"ѧ��z'��2]0���&���EBܑd�XqaGTSWj`�N�%l>2�\W�5N��D�E��v�8���<W4�Z��[�*f�{J�F�!��:KEz��$_s!�Jr����P٬�a^�++�':���&�]��̷�<�x�����nY�x��O0*I��v����!a�Ou���wm|M*P�:�5�����]K��A��n<�0*Mn%"c�� �B*��`~�Ea�aB��+�\�\��_�)�J�Ч/�(� I� ��UT,"�/�_�K�B���g��};�*T���'�CH˧�Uߡ#Uܭ�/��)��8��
����4������Aϥ�-R��^�ueT��l��עң�t�� O>��e�-Xa�x+���d�t�e�����C2����U��aJa��*���B��Z�����6>�h�����o%%�H{*D\#c �����K���û^�%b�%·-��3�G�Es5��~ѝ�>4�{���
H���Y:��UK�kt��� %U�1��� TPn&�?u�%y_�u�\b`@F���X�0�����(�Y�q�3�smJ�fN-���bKu+yJ`��̹J I��fA��nS�-��5LSa:�hh��r�/AV���'�7���D�R��|�N!|��:=��F��lyqsR���)��ᕗ���J�uF\������ߤzI	�_��ӟh�������}T���.�s/c��Pj�GD�-�`��,]���M�mRpbP�r�3�$
��@�Ss�����n�	��&|��D>]"�:*�/� �&ȭK6䮨���R��Z�� ��Y���ǝ�(�	<I�H�_����Ӱ�����q3F+�e��!�p�,�es���]������B��x�i(����!�Ů�M-��AJ��KFb��
�\��\!eFnSy�AXS��a�V��&%y�D�Rp%�D�h���,��Զ�U	���a�� WWS��w��7uPץ��+��z�Ǡ�E�1��b#`}��J��2���^�f�l�z,�rQ� �3Y���1�Qw�Ir��1�x�����A��`���(�>䣢 �. (���(� (	� ��ǥu5���>� ��AĢ�u��R���J�O��)%��UJ��n����J��.��}xז%�B,���[2E�BK�;�5|ϮzM	BK�8��1��XjsC�dۑ/���ދ(}�����.�Ĭ5b�91��)68��1�Z��}�GEr��,]��ګyTY/E�G/�t�\J�����P��f�-*W����s�����}Aj͇�.����.�I�b���4���GWl�b%n�d�@h` 2I����4j�5Q,����M/�,��mW�p��c�~ҥ,E6a-����fm"W\/�;��
 �q "�E��X��
<FrXZ~I�L@����|Gc��# �U�<E��!j\�� *W�XТB����|��Xԓ3
)�����6�ԕ�B^���::����9-4����k�G�jId?��A�8Mn��	�� �i�����T�r�n�4�eY]�雐j-��/riZv
<E�5{�0�>�{�(�9�Ķ�=X�)�z�F���yR�uC��B�٘�D&����V+��jYW��F,(��qAA�� �*��� W�@��������_L}�Sq=�}D5����+e��2���-m��n#���vìǆ���P�[[pnlz�aM��btN8:b X�Tn��8n�P���'v1�U���r���d"���m	��Yn��Qڄ��s�e�`���)��d����v�\bJ�,8x*Mm �E�#7$$����e��TǗ��"e �sB#�p�����o��B�ܠ��x{f�#4]\��AX��_/)�ˋ������^��9BVx	G۞��P�:���W(�� r��s���=#���j�2��N���D)�.�;��N�}�t�R�i��X��nbt{�w,�+�w<�4e�X�1%C�mtK� >���Qq'kb[EQ?Y�+>���-*����@��X�@��M*�*� � @{[�Qe��5ӕF��DsDp�����7i��2��	p��*�Z�R:}���~ 'fR�DO�/�r_�5L �U�<H/9
/f:h�d�sܗ���k�\yn�빰B��(2��d�ϴ͸�T�2�M��{�'�/S"��-ZV��ѡ3O�{f�x,QF9��})����qM�}|4�JT�]�-��#�L��9��o�R[��JոPs�2\+�0�P�6XGU���6�*ťK{�3�y���j��
�W�%��n.��0�&~��^���D
��P���!=G]�2EU���&9@;���G��{]��^�)�hr�-�IK��K�./�i&o}bUND߼jwl��`�
�e�M��`HLl¢�+�� �N�	-*̫��=��Bԭ�]�������Y�1ȫ�c�W���4�Y�i�������D$�	(j��<���U��(J�T���Q��.
N����(-?��z����YgvN�����êK�Z�� Ҕdv��%*Km�Ѐ�ݲG �z���jx��� �� %�ėV��=���ע�n'��]e�,���'#g��"�1��zF�y�<��ѻ�|Q��ө��=�S���ǐ?y-�~��0L�-[
�Z� ��gE��`�9jK�bRP���2�@؜��{�ǍIIA`�u���rX��<0�F�%�� q��X��6���<q`�y�*��S/H�}n�{�QO<GтM�%���h�ĪŃ�̭� �,&��Q6�,��p��4�}؉7��������(����p����
Īs[��R�Q,��-U]YD��\�S5$���>Q:���u��{XB_��_iz��aY�Po��*SO�]��/x�x�W1`�1��D����ߘl\A�!��)��S:38��@�+��0T-Pu̻Tѱ�PdB^ڟT��G#d1�B�����Ss>݇Z`M�&��
�Q��� 'p߽��v�i^#d�-�S
����̐F�����������w�ч8^� �o�������|%\KH��sZ��������k��q)�īZ2~t*4�Z�R�ϼ�{K��<�)0O����\��B��[��^c(�,LV����V���^"%���VT:@�y�f��TYT<,bqQ��h�Ve 
�Tl�آ��jN�U9嘵�探�7Zk���63��9���Yh�Cm��C�� ��2��C��l��aG�sQ����r�O�R�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�Ku-ԷR�A�����.^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^��?�ُ�c���Y�Q�?~��ɾt�(f�>����#ԗȃ�_T���{1X���s���Lndi��%�;/��mf#�_�Ļ/MDC�_�idK�6C?�
)�
��%O���_ѥA@�ɔ|�M'���(�oZ�����5_O]3�`d� �d�O<�K�l����D�Is��c�ැ�մ2�;���B6�H����Rd-oP�_����K��[��_���b,�ω��9m~7(t��)M�b.Ϟ}vz�Q�
��D�]����@�W]�D7)�Ї}�b����JV\��r�e�{E�>l(��m�J�2��Y�B?��A� r��Ү�-Q��%�X���K|�S��m|M��&k�Ws�y��_���Qy���o��K���F$�\z����Ɓ(�{n��aL%o�X���L��� �Ȳ��aF�Dt��ެ��}��F�|,GwԪ�nPwu�&!�Y�C.f晞����L�Eq�: ���KiӒ/��3Y�a�S�&!_�x����w�2��{�=���!hA�reV:�(�@�,3�;A4Ж��@x���`p��Q�����ܜB��Iu�Kc�۵�	eK������^�˿�}�c�7D��BT�&bi����v��6��@����k��WEAxJ�@���>��>��'_�����_�g�?i������������������������������������������������������������������������������� �����y�Y��7�y̞G���A얋E���O<��O=��Of{s�� #� � � � � � n{sٞ�����x	�%�Kt��-�[��yȞ)�g�����y=@��� �E���E��                E��-�����\����� �wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwV$�Y���-T�pQ&��?�ks�M,q����?�����h����(-h�G���?������ �dk��hW��ף��bK�ږK�Z�[�d�-�ԟc/,�2 �� �_qA!֊I@�d������ Z3E�R�%mX^��X��9\6��/
n��+A�v#W��f��g�y�%�� 5j��U�D����8��
����� Q�I#=�P�i^_�"8a�� �/���ɥf�B�3���ڼGs=��r{��3�-{2�t���=����L��10�7,����������������;�� S�����rTF9}?��,3� +�ץ˗ i���� �??!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?!?	?	�T
%˗�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�pߪ\�_��˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r��r���"K�._��        r�N�U�t��      ��  �)M0x���@          <��< (0� @�@C �A0�        � ���<�  H  2�R�P#��,�         ��<��      � C�  �          #�<��*     ��Lj��rXt�      =O<��,pN��0�0��ln�qZ�x=��0� ��<��<��<��<��<��<��<��<��<��<��<��<����<��<��<��<��<��<��<��<��<��<�� �<��<��<��<��<��<��<��<��<��<��4`��L0�0�0�0�0�0�0�0�0��,�0�0�0�0�0�0�0�0�0���<�zAAAAAAAAAAW�(��<��<��<��<��<��<��<��<��<��?�|������� �}��}��}��}��}��}��}��}��}MO+���J����<��������}��}��}��}����5<�����Y&�^v�� �9���}��}��}��z��T�k��� 9�:g_=� ��>��}��}��}��o��AS����{��|��}��}��}��}��}��}��}��}O+��|��}��}��}��}��}��}��}��}��}�<������=�����~���ﭾ�~�� /��.�� �T�}��=��}��}��}��<��<��|��=��=��AS������}��}��}��}��}��}��}��}��}O+��������}��}��}��}��}��kꪚ)� ��<���z����}��}��}��}��}��|��� ���T�~뎾�n:�m���}��}��}���{��[m��OU�����Ɔ=3�
��}��}��}��~� �>��X����+��}��}��}��}��}��}��}��}��=��}�<��|��|��}��}��}��}��}��=��<��}����{Og�o8���}��}��}��}����?s��W�����;�9�=��}��}��}���;����o�_�+����� ���}��}��}��}���-����l��<���l`���}��}��}��}��}��kµ=oC,[����������}��}��}��}��}��}��}��}�ޝ��9���,��,��,��,��,��,��,��,��.!��<�Ͼ������������������3�<��<��<��<��<��<��<��<��<��<��<��<��9��}��}��}��}��}��}��}��}��}��<��-��<��<��<��<��<��<��<��<��<��|��<����_}��}��}��}��}��}��}��}��}�O<�� k0�w��=��}��}��}��}��}��}��}�ռ�o��,r�2��O���o�}��}��}��}��}��V���� <Sśݰ��4��}��}��}��}��}��}[�+���{�|��}��}v�}��}��}��}��}��}�o<��|>����}��}��}��}��}��}��}��}�ռ�}�� �}��=��� ��������<� ���}�� V�����}��}��}��}�����}��}��}��}��}[�+��}��}��}��}��}��}��}��}��}��}�o<��}��}��}��}��}��}��}��}��}��}�ռ�ϳ� �l�� ��o���}��}��}��}��}��V������图�>����}��}��}��}��}��}[�+��=�ˎ�� ���=��}��}��}��}��}��}�o<��>��}��}��}��}��}��}��}��}��}�ռ�{:�� ���}��0�W���}��}��}��}��V������ϝ}���G����}��}��}��}��}[�+��~��}��}��~q� }��}��}��}��}��}�o<��}��}��}��}��}��}��}��}��}��}�ռ�|�}��}��}��}��}��}��}��}��}��V���������� ��_��n�K����ۭ���}��}[�+���"j�y>��%�J-�H��L�+䖋� }��}�o<��l��}��}��}��}��^��}��}��}��}�ռ�{ǟ}��}��}��}��}��}��}��}��}��W����}����}�˯��.��)�ꮲ�-���}��}_�+��u��Ϳ��:�M�������� �����}��}�4<���׽{˾;�>���߽y����=��}��}����=����?>�����}��}��}��}��}��}��C�� ��|��`{���}��}��}��}��}��}��}*��}��7�7�}��}��}��}��}��}��}�0<��}��}��}��}��}��}��}��}��}��}������}��}��}��}��}��}��}��}��}��C�����O|�o�����o�����̶��5��}��}+��I������t�l1�?��Ù��}��}�0<��9[Ӟ��|��:㞾��lw������ }��=����~� � �i���#�|����.��覆�c�����C����j 4�8k��x��.nʼg�K����?�}�*� �}���ˬ�{�[���+>��6�����}��}�v<��}��Ƌ0�	��^{Ҿ���m��r��g���}����}�������}��<��}��}�ӽ��}��}��W�����{��������}��}��}��}��}��}��}_�+��}��=�ϝ��}��}��}��}��}��}��}�<�ߴ� �}��}��}��}��}��}��}��}��}����j=���|����}��}��}��}��}��}��W����΢����ʾ� }��}��}��}��}��}o�}_�+�� r��#������}��}��}��}��}���<�߼��}��}��}��}��}��}��}��}��}�����?=��}��}��}���� ���}��}��}��W����IS�n�آ�k$�*/�5���}��}��}��}_�+��S������:oxc���p__}��}��}��}�<���?�}�׽��}��}����}��}��}��}����~락��}��}��}��}��}��}��}��}��W����i�K���-��6��7�� ��ˬ2��}��}��}_�+��]�}����N7�n}��(�ً�}��}��}�<���e��� �� � ����n���v��}��}��}����}�����9��ns���a�-}��}��}��W�����o��.�����{����ܹ�}��}��}��}_�)�� ���}��}��}��}��}��}��}��}��}�<��P�O��=��� ��<�̾��=�/>�}��=����yCfn�'�!����0�z��ʷ��a�{�_�W����E<��� �������}������� ��;� }_�+�� �論���&�
���ⶏ�������ʟ$��<��}�����y��l�^%�����:�� ���}��}��}��}��}��<��}��}��}��}��W����]���|��}��}��}��}��=��=��}��}_�+��~7p�^e��o�-��{*�٫�;h��5��}�<�ە[��"��=����}��+`��������� }����m����<��.�u��o.���}��}��|��}��W�����n�㦬��8.�ɤҋ���}��}��}��}_�+��}��}�Ͼ��}��v��}��}��}��}��}�<��� �}��}��}��}��}��}��}��}��}����Nִ��>� ����o��-�ۤ��?�˯���}��W����5n�=>|�:m�Y=a����;�}`��4��o}_�+���o8\�5�鼲�z�^��?߼�|����}�<��}��f�)�9����[b���Ǚ5���}��}����}��~?��y瞻�;�9z���}��}��S��3�� � � � � � � � � � � � � � � � � � � � � � � � � � � � ��<��8�8�8�8�8�8�8�8�8�� �<��<��<��<��<��<��<��<��<��<��<��<��<�0�0�0�0�0�0�0�0�0��<��%�<��<��<��<��<��<��|��<��<�����=��~� �}��}��}��}��}��i��}��}��}��<��=��u��}��}��}��}�߂s_}��}��}����� z|�{?�� �� �~���}��n2?}��}���˯V�����s����V;��8���}�ߞ��}��u E�[�?��0����}� ���}��}��}��}��}����<��N�S���}��}��}��}��}��}��}��}������� �� � � � � � � � � ���}��}��}��}��}������� � � � � � � � � � � ���<��<��<��<��<����<�ϼ��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��<��>�=��<��<��<��<��<��<��<��<��0���QNG<3߾�����8�8�9������$�����<��<��<��<��<��<��<��<��<����6�����������,��,��,��,��-���/ AAAAA0�0�0�0�0��<t � � � � � � � � � � <�Ђ � � �!y��f��� � � � ���B � � � �
�B,� � � � ��  � � � � � � � � � �.?2:AAAAAAAAASҳ�� =��}��}��}��}��}��}��}��}��}��kK��<��<��<��<��<��<��<��<��<��0�?�� $          1!@0PAQaq`p��� ?�o��Y�?�kK���(��w�yJ]�u/��QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQy?�O�.��ůPx�ِ�!=���.�_��*�V����)F&7�_G�V�����oЭ}r�H�����8N�!2��L�N+_[J^W��JR�)J\�˔��������k�'�R&�}m�}y��x�}l&Bd��+��I�_[r�i}�\����w��_[2d'�2l!	�u��&���&Bq�C�־���)JR�ѥ)K�����}p��&BfBj�_\(�u���.���B\�%�  ��������������������������������������������^i��_7���Om���Q�'_m���^7��ߪ}zs'�ω��ܼo�~'�־�ώ{���Kg��ٔ���/��۴\�K�>�������j��	�'������
��E���� JВ^9���tQރxS:/��{�[B����쾱	I#�>7���=�����_X�^Y�Bw��Ծ������H�ɐ�!B�!	��!O���W�4����J�)r��R���\�JR���X��o�9��}g����&��閱�D�nB�B�!B�!B�Z�ũ��3��R���|4�v��^- ��� p�!r��)JR��۔�JR���Z��;�e<&?�>��7���>U$�_�+	��_�"p�׺��b��Ɠ��D�~���K��WZ��u��L�׌@@1E�&Bdɐ�B�B���.��G����K:,�r���vr�'Ƶ�E<��<E&�q�)~
]��8-x�cT]�Ґ�8���L�!B�Z������)r�n\�)I��/�B�&�mɓ!N�Z���)J^iJR��JR��Z��e'R��oʵ�'�-|�r���ג��ּ}��"��M�=�:?�4�WM�	�&Ojj׌i��	x)r��/�uk���*׈J�_��� w��V�� �$�B�!B��S�^���,��D��j��ĉ�.R��)J\��y�H���7����?�?4�~{�x�]��N���z�^u�N���&B�	�YB�*ם�� C�i�r�'�2�*׈H��%~6�'�2|�^���|o����R��JR���R�)~u�<�$�e��/�*��ԞB�	��!Bl�B�!	�kΏ�4�/3�&^��K�&R�&B��׏�)�FĢ�/�r�/��r���k�4L�2!2d!6�!L�	�_\��R�)re.R��)JR)uk�~Ɣ�-���?�:�1:�6zs�����v;kbxY	��!L��B�!HBd��k���y/�)K�g
R��)
R��'5�<>ȿD_�0�&NP�!8^T���)K�)K��/���T��/���]环�-yM?�� �d��	��	��!B!L�&�Z��Gq	�k!6��!>)�&ݺ���3���b�e�R�/�ܥ)y�|�	�^.3����W)J'�e)JR��)K��\��\��    	��)YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYK�����&��x�B!���#*׈K��fNH}����KBuQ;�	�W���._��F��/O�]��Z��4�d]u�Y1��4-c[~��!B�!B�!B�!B�!B��������g�?� V��f�������O�3���O�h�'��        87�E���W{�W�=.����I�x�B{��5�սޗ�/�x��n�=[��^Yw~�UUUUUUUUUT��r�!B�!B�!B�!B�!	�>��� ,        1!@APa 0�Q���q��`p����� ?�g�r�}�{T}�wI۞�BHH����b�Oz�(E�.'��,��,��,��,��,��,��,��,��,��,�Z���������	ݕ�;f�	64�.ɶv�7F7�����S���Rty%:��L흲�g ���"3�9�D���-Q����gnնv�[gnնv�[gnնv��NǶv�)qJ^�)D��;�v�!)>�'�D��m��V�۵m��V�۵m���R���)s�v��&zepe�/��tQJR��)JR��)JR��)JR��)JR�C�AEQEQEQEQEQEQEQEQEQE�h��lY�����o0��}��;zӨ��=Z����|�Q)�.l�22_d�;v���j�;v���j�;v���j�;{Ϝ�;v���m�\[{��S�4��m���9}G����*��ۤxD� �8��.Wl텪_P�-19��~�;p��l��� �1�v��ўXڣoq$��c1�v�[gl$ۉw�5qmٶ��br��4�f��>˶v��/���Z�G�e�;a�9��ͳ�c�{6�[�q��g���m>�|��6��>�$�\P���߼���Q�N�S�/�vm����ZU.w��q��p�#��v�ߥptC:��� �"1�p�F�ѡ��?�U?�)>}z��÷N�����|+j7�M�14�q=�\��m���;v�����m���l����/��v������5_���흱�J�������goTǶv�^>��6�ޭ{+�7�v�?es{gnնv�[gnնv�E��gl&ml��0�F�.��|}GeZ$� �gl8�Zh�'� 	�?�m��	ٶ��y�<���������8�*���#������3.��흰��Ŀ�H��c�x`E&�y�BjH�#�v«�<�g�6��"p��ٶ����`�+�p|?���}����}DT،:?����x{�gl1��� �b���흹5�|9m��j�;z/f�;a��&ω�R��]��>�2�� D	��v��M������@�}��m��'��흻V�۵m����e�7��m��>�'4�QIR}�{:�e�����d��M	�������}��흱=�|�������m��V�������.�3�W��8N=f�;c�ĵ?��~�/+�v̚���!>Ͷv�'1�v�[z��zS��Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�Ye�X�� �Ђ � � � � � � � � �z�輲�p�`�[��ԧ(�k���l�x�q����|�b�����=\�8Ƶ�ۓ�e��~&x{��N74�ڤ!0����J�.ފv���(��,��,��,��,��,��,��,��,��,��߮�4���S�yO)��AAAAAAAA\>S�O�����	��u>b��!~ϐ�g�_��/�����|��>B��!~ϐ�g�_��/�����|��>B��!~ϐ�g�_��#�#�#�#�#�#�#�#�#�#�#�#�#�#�#�#�#�#�!
����S��8
�)JR��)JR��)J^Q�F�GUs��F,!\�br_h�ݹ]6��M�����8����
ɴ$�S%�����('�N� �#7ç����'����[5���?v�X�6��ug�TQN����L�����5���R�L�N'ϧ� M��|��3�&�Q���FѨͫO�_��8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�8�8��D��J4!����T��� .    !1AQaq�� ���0@P`����p���  ?��?�Q�A*if�W[%�p2���p��j�l\�8	��ǖ*+ n�|p���	�)��S�:thXt���I^����H�L�4`!؅V�v;HZ��fӸR6E,��0,���$����eԻ�.��<4X	BnY� �8��4�q7wP���YN�����]�=Z�v -ˈ�����u.�`P�¥��Б6�+q�j̺y'x�&	HT��f�-�,@a]i�����QY#k'�C�Y18�4�A؊ ���Y��Z�hK%��"
KA�%�i���]�pי�mK�
]�_0n��������/@7C��k>�?�������P)�R̺֬d�Dd�zw���2��@�]n[��İ��~C���:�)��pRtN��s��7���
P�6
�.�U�`2Vj�H���W+w�P`��X�V/bm��#�r�gL��U�l$5U�G�<_Ж^z3P"�9�)t锈Ŕ���+0I��#FN���h��@\*���%f��)N�]X�G�C����p��5[�ٺrn�n��B1PU�)���2!��	�Sш�����4�\���]����D��.�>U�Nە��n�g�*�ե�n�*���$���yo�̼I�T�Қ�u+��.�.���Z>g��Fo,�f�L�Қ�����J��J�
I[�զ�Ʌ�a|kq�T��JX��DYtY�] EKA�*T;)C�x���[�4r�z�f�P�`����W��=�5��y��A��Չ�&�A�,�tX�j:� mf�i�[�΃BU�|���+&�0r�t��iQ�:�Ap"P�E݂�<���0�i��%@��O?����;,cd�U+iJ��M�B�b(�B�s���4�1\@�  ��*gԳ�U9����r�T�B)fم\,�8�YC2∔�N5��2�mp�kp������C�����Q���� s:JTw7�4�����G�C�<|@Ḵ�*��� �16�I\g�� ��QQEJ��B��3�eJ�r���K�0KUo �.	�cJ���R�GpR�D�U��A),��y�ME9�H�����Ұ�Uf�����R��J��`  6�Q��F�qBð�(�M���C�mQ@���-�eE++�E�z���V� ��j�?�Q��f�}�ET+v}�7 ��
"'$�ZAf����"gKg4qRى�5w�ľ���Ӗ��W7$7������q�X`�JM�𘠵�}����j
�X�G`������x��m�Y�0Ї����A�m�� �N��<]��MVc�e^`)����v�}�i���҉v�~�1U��&>��_)�4��R�;`�h��j�^�������X�Όh-�&�h}X�4.Ȕ|M�{BH*ƞ��W�0]�T^%Zq��SXF��)hy#�.GF�A�Ȧf��볹�,Fb&I\恀�����h�uf�!���,�?�GR�P����	��	�uf���1uX�T�/��Y�hE�����S�1@�h)B�����Iֿ���J��P�if�~l�}�_Ѽ��J�*S�N%8��S�N%8��S�N%8��S�N%8��	��)ǹ�2/��iXi�00� {f�x�O�N�������-i�<
CM�$���J��݀p�c|"ٸėL����k~�͘ЃF|ůop��*� w�
s&����c�5�[��9*�@��P�`�s�D�����+������4k�+K�^�5�V��~l�]��1����/.giT�Hg)zJq)ħ�Jq)ħ�Jq)ħ�Jq)ħJ�W���'T]{̚�-��R�J�*T�R�J�*T�R�J�g_�-�,H]̘���Wv�Q����UtKk��<�Z�ҝ�gTS��5�쯲Y�C���k�S�]��Tq�����|���e�@_xc��5��c�C�6��+3H�#|���0���=���$��� ��rH�u��GQU���ޑ��y#}�]�M3Mo��u�"n�5x0[�q�Wt��˸/y5ׁѕ*T�R�J�*T�R�J�+�����+��u�f�ԢƫC��r�*'f &��pEЗs�^i-n4��|�G�炱-��6`�G���n	ѷa�&%��g�0.\0���z�jëu0kG�� >�	�ܻ����h�C�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�u=�S�[��/��7"N���u*/��(�'���'���xO	�<'���xO	�<'���xO	�<'���xO	�<'���xO	�<'���xO	�<'���xO	�<'���xO	�<'���xO	�(B
|_�D����IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIG�>g�`��rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%���Ig$��Y�,�rK9%9%�����ٞ�mV\���/�}K�_R��Ծ��/�}K�_R��Ծ��/�}K�_R��Ծ��/�}K�_R��Ծ��/�}K�_R��Ծ��/�}K�_R��Ծ��/�}K�_R��Ծ��/�}K�_R��Ծ��/�}K�_R��Ծ��.أ�{�ϑ�V`�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R�J�*T�R������'�,�����m� Q1���9y�[����sId�� Iw
��P|ҭr��|��@
��+��^ڦ	���?�������Uӻĥ���|������4��}i�>M���'�C0��ک�5;R���]�.��o��!c��6Z��Q�� j/�� :�̱ [꽾�R��]";�N;�q^������ )��ؒ��d�*�-�IuaMۇ�M�k�O��k����
�	�E�Us�K�ٍ�i��v��<�Tv�Y���ps�4k����-'����+��V�����Au�d�Cs���	��� ��@sQ�Q�������v��� �HXD������h�j�W�8@Wa�s��Ӄ�t<�pS!��e�J@�G�a�ࢀ��c�]�g��j�˪�	uܥ�� ���:�z9b��k�5ц�5ܘ�A�7%l����mU�h����4�i�~�?�� �(���u����0�����2��+}Z��}i�>M��4���[��h��"�C//D`(�����>!K�C
T�FDT�5���puT���k,*F�*��{ʋZ����'������eL�-�(j��C�W�x���l�z� ��Vg�B�t�0��y1��{�*b#UWx��75�$~�X:�&�]#P��/2y���HAk*�PBtJ�:�e�U�Λ&ڝ|ĭo�����ժ~����8K�V�6��[M�M���mĔ&�A~N8����l� A��}i�?B8pn���6�S�P��RWT�MՖ6}���+��t7�;(#)5O�v�ʵ
��D	�*��5��fͅ<�����%ڹ�����)"�� �骾*�H������C"�￼y�� �3x8�*Um��&F���0�6��9+��y�C\�E��2�Q0�i*^:�i)���O.�Ǥ:AE����j������t�zƠւ�rb��Zi���j����Odz��qr�܇;Kt�܂#�0&_L��^��A0���_��n �9B��G�}i�?BTqW�� �OuU��ݕ�F@�T)v�	��7�/������O��5�07�D���G��@���/5����~��b5���1���9k��j��7��}i�?Z��W֟��}i�?��_6?�����T�5��xU�2m2T /0ѹ]q�l�SH<{�.V���)��M����$銨 U�@|��q����V���B �n��f8A�:๯���j��@2渻�B檕a�%\�iW��l@e2�d��K� ��๯ݲ��C
�*&����Z�W��֕ph;�� YM{�[z#��wpMr}�"kJ�d�n�
�!U8�@|��t6@pmM{�(!ɾ!���|�e�)��Ts\]ąݚ����!�>���#�lEhe�ji��[�i�!��w�qSU�¢�6���WUB����C��2T )^P;%��e�c 1��.k�l��:�aQCP]��o�>�����X��>�����~�����~:M����֟�"���,��(� Z���Cz+e��������+ᕵ�cq�kt=\}�����":������������DR���:�D�:����/Ѱ}�>���^�_���^�9����e*�1�)��<�ܭ���F �������j6<E"j8-WsYU[���Z�F^kyF4�n��+KJ�o�S[�P�Ja�A������0 q]�]F��B�l�����[�O���aQvo�,Ĥ\�k Ƒ�vN�� �Y�3>6
l��+X�-�)����@�IQL��b!3���)
9����d����roW�Y�pn/l֍r�DDCZ�GЩ1X&M>kDYL� ,T������yO ^�](�R�NVh��5 :��3� �^���l���f������7U����W֟�'��B�����tU�u��V��!T1P��M/Z��  s�8-HX�%�+4��`�#�K`+��sT��z���N�[M���*u �B qL�i���-YF�.Q�UU@�O`B�ķ�؅m�Hh@bdg�i����y�`��fY~�+����#؈5-1\���H�y]�[�O��b����BQ��%��Z�IIƏI��z{�g�r��EV�~��C�}U��5H�*�C��ξ# sK�hi�a�G5��G�#��*��͸�s��5��ox��Ƅ�:
E2#��x{�]g�\e����(���Bh�i�M�&��-�vB� �D
>�����X�6X��#��[�8���QuWDB�������S��!<S�f-`L8����h�v�JP�x8��޾��6��kNՕZ3|fBDs�7��h���D��U��vmGS�dѺ: ��@օhm��~��G���֊��=�G;��Ģta@ׂq��V�J?���pi���-{��Ȥ旁�7�Pڕ��#l�u��0b�*h�blg�Ҫxt��N��X\����])ۭ�a�P2m���QjA�B�o���C`mFeG�ht��*ԧHB���P�6\ѭ�K��i>X3��}�v	NOЇU�������,ۡIW�v �a4۷,��0H���T%Z����~���Kz���8��A2�� �O� �L�`b)�,z�R�T�)�6''9��>�l̰��T�q�������#��TB��ڡ��/��k�t
v��EwҺ�m6�g��q�~dحTQ*�h�-- >�Yz�����Hhd	ʠ� JL#��e8��!GFP����%�o.���Di�.fN�VTMu��Sl=A��9�4��!�t�3N��ش1+� s#����J��E9D�����k
�f�ta���^q9HB_�R��Y�!����{P�t@��i���J�R��gg��(��>QG#�J{xR~E���#:�L��G�Ga�IhR��qMq�qA���K&�� �l��Q@��aN��[ )�#U^ �@R��-�à�GԠVesO��	�WB/K� C%�:fo,k`�+1tfϑar��S�2�5���k"Ĩ�Vή<3��]��8؜*�A��ϑiR�����Y=B�#J/���a����@qG��P(0`?��)(˿�E���;�#��(�>�87�(!S���[B� 5���w���� ��%U��-n���V�3�h^�@�;�Z������1R�hB�M�E�Pha�*>�B������w����P��䀢�[�.��ݖk^4��ڡ׋� 8��uoH���³�4�M�`ֶ�a�k��F�Z��3�!�Z� l��e�Ya�eQMz�b�h��>���Ѩ%��
˕���3R��ծ�22��p�:�Ǧ��\!585R�u����	���k��JL�X�~	����BN����BB:��@ض��_k�š@���������}ISdh,��A�gn�u�#���И��V�^�:��B��Z��:��!ӊ*�-��Go����?1��DdK?��HE_N}%��g�Y�}�?]��Q�4Tfɪ�i�lͱb�a� ��njo0�טT8�0q(�3�毳i�����.K���� �)�B�4k��� �:7h����8���b�i� Ӭ����	��������P��J����%��>��S���Xs��Z3���c�V�pYT��V=aF�0X�H��AZ��;D[[m�cyh7q��-����w�p�.6�^:ne��\�-6��D����Ve��r�t���얅B.DB� ޗ���	��]]	C/��3����K�a����n����g��v[D- �d�Y�SW���p��ia�)씗>t�����*����!.��C1B�4r�kK.����(��[��
2�p�P��T�؛���ME�G!�g�җ�:��d�k�t�d:��w4琺Br�QG.���r���fje�j���_m&sBO`8v�QFҪh�rޑ�l�.��=P�
=3*��[>�Yp�gU� Y�B�6�j�e����RJ�:��v��s
�<K-�pWtQ�-[�؏$���������H�&Һ��$�(�`JJ�
kZ�����#�@��A6��LIP!x����a�x_�l�^]�f��0Z'l^� j��bt�b�G�8[t&o0~ڼ��:a�7ȫ4�3� }a��M����Cs��թ`���sN��·�h07ז�M����i=湍#WUt���Ɏk�]�WcN~��u<�p�:�kB7e�$].�(/e�ie�aB~��1���9�o;[�`-_����y�k.<iQ��h;�[�)n�p�ҥ�cym�����j��YNf���g���G��=͜�a��yy׉m:�cq4���h�Ԝ˔za��Mq-��JaxЫM�]�CK�X��кۘ�����F`�94�����i{��w/���n=�2�*�Ya¬q-������׺
�ȼ��d�ܙ���2o�z���h���}&�u�`����[��SX�Ԁ��j4�����E�e��|V��P��3eO���_Q�:�n*�������(����*�X�O���V��o�ȅޖ���%��7.3d^��X4娭uo�O|t�)�q5_�K�Ƽ�/��|+�J��D�q��]��?]���MF"�A60��
U�HA��ܶ�Q��=Z���1��Ŧ�xQ�е�}`��'P������طZyƆu�3�b6x�e�E�����>���!��N�Y�(�ME�`�zA�P�NK��)�K�kGn�ҨTه�zJG�d;ja���Y�QL޻j0���l���Z�3=k �X8w��N�ܝ����?����UVҾ�{��7U�fVp�:��4�H1��vi�f٧��
��ӹ���p6r(`ky�6;+�-Bi�ױ��>�L
J�\ZZ���Fj�DF�������E������J��՚���O�AmJ��6�9m�E�N��;�;�;�:�Άt3���gC:�Άt3���gC:�Άt3���gC:�Άt3���gC:�Άt3���gC:�Άt3���gC:�Άt3���gC:�Άt3���gC:�Άv'bg)\~�%���r����K�N�t���$�'I:I�N�t���$�'I:I�N�t���$�'I:I�N�t���$�'I:I�N�t���$�'I:I�N�t���$�'I:I�N�t���$�'I:I�N�t���$�'I:I�N�t���$�'I:I�N�t���Y&���5���_�~�U�2�p���ı���H��S�?5� I�q��Q֦��3����$d����v+�  ��#���J��Թh�[�%����bH�8�3��������Gzͥ�|�̇�R�cR�����T �Z��+(�.��pI�)�"��xw��Q+�p��M��s𧣦5�)"��d,��,�ϥ=oG�{�ʱ�j����^9�=�V� �0�ܼ�V�Ve?Ճ�q����$��c��AH��+tn_c(�L�/����#i`��1<�ZM�AX�`:%oy��#�� �����VˍZ��>��ώ���$����Z�^bV7�,:�4�~!7౒�n��~"�����i)�������X�Ⱥ//[�ʜ 8�b��i< �x�%��:��e��b_3�!�.���Iv��5������	�:[���6��zu����*�����z�F�L>�ۯ#��!���E���|�v�hij0"�7D�(F�0���˙S��Yжk)C�=���ٷ\o����X�˟��,Nԉp+{0ۂр�e����`#5��,̬P�ct��&>��+n#�i���G�ǠT�i�mcA�K0s	�k5�yR�+N�)u�Z��d�)�_A��46QGr�:n�E�-��.#�� j�V`��U�c�\��\>��#=�\ar�����Tzh1vk
��2-l�5�,f�0q-�(�=���hT�H<䉓VZ�B���r�ȵDds'&�HFTW��3(5ٸdR�"u��IN�1����\��)��:T�b���}+hB�YkB�k�n&-�k������a�
(�@W������)����A�.Q����RY"u@3@$P�Gf0L�6qX�0 荍>�54��ƒ���9ւ�
�Az@\�EB�D(A8e iE^)��� *լ�Ek�/Z���:J�o���Ux=�W�~;� 7�e1lRb.��y� Zh�pD��0F��|5ǧ��M?��� ֽ�^��l�^�
�\)�����F]�ΰ�ָa�[E�Q���X[���}�Y �ENT��\)�p��IH]U��-��B�-��u"pV�-��B� h��#�!�*XcV��B�e�.�u �^`�^��X�h�X�ԕ�Z���[�*�$` ¥�)z�:�<jSM!1v/0(�k]K�B�-��]$��Յ�SQn�̐1"�8���.Ū�V\�i����֋p�H[E��4.�Lh5��Ш^�ïfHĀ5�D��	kf��ƭJi�2:%�	M�Z�P���ha%dE���pD{2BLXT�E/P��\)�������f7��P�P[E�Q
�IE��a�QzF
c�?_�{�O����� Z�� �z� ֽ�^�ʸ��G�X�?��=�P�2�Fn5��P�ɠ'�x�z�޲h�|b�m����c��1\�אi�߯�'����T��[K_#���E�,�T4���[J̩b�-�9j*�fJ��ɋsC�|�"|�gwDw�n��f]�:��q'WӈٔE�}G��Z+v���%�!q7F�kߤ��V��T�N�0Ӟ�.eS��Hń���)��D�am��∱o�A\��k��1CPk6�D�Щ؂�@�.�c�걀��	�`�~(	���	�`�����g��)��� ���"����"Ehj���	A�<�Ԅ�˲j�� �ms���lpPM+�,鄥�*5��R-0H�Xy	�)W���Zu�K�
���m�׺�#c���HuGp톄�]��Yu({X��/H�����*�hh��VŹtj)֖s�p7���։,�B{���l+��I�+}B?GP�"/���EZ
�Q8�����>�ȕ��,)����
GD�=9��-�OF�{�]T��A�Tqq�;�ˈ�FEޭ����/;/.e�tھ�H's�Ž�ZJ��I�2BF��7�(1��0�����
� '� d��h�9j��k2�x̞�[/���kl��}�!"r�Xy��LQ�%T\؝6D^\E&�&�=ӑ����R�Ym���6˩
0n�`�iɈ�iv��-�
 ��kEᧃ 3���˗���Y�+{C�� �z� ֽ�����}�O��t� .�G��j�A��pz���˩����˨#U���d�'�޿�H���&Z~G�������o�b�{��_ǀ��r��P-@�	b���h^`��������&'�<���΁l��	�A����������,g�D���|��A�pj��"��J�9Z��>�� _���)�@�kU�B�ی�c�P�� �>�;��p[���$�R}���l|�S�Z�ʦ�8������,&�,��������5��¹.]O(�����>�ը:�Ⱥ�8�J��&ُ3�j��~�s��M,?#j���&Ѝ�3���Ԋl�a���X=�s�����"&Ub���(5�e� ��w����B����'��������b/)5V*U����� 8���H�ωuƼ��V/x�(�u��T,gɰk�*�qs[��Dڶ��>����eA�E*+���)X\�l��
�Z���&&�@,���� �����ʲsѕ�;�Y�=��>��b�J�^"�3A`#��@jn��bR���Tըî5�,���z�<khsW����Bgk�2�*�6�v���Q,n�Y�A(Jt���7y����=�*^54Q�'(d�x)�C���:8��[H�c{�m�;�E�R��������4cU�ni��#����8���6������^��`v ���-e����2�M�>���_�A �1�40-rpu<�w�_V3��^� �gy�,
 �m�w��=�h�Ǉߟ�Ο~7ݴ�zC~�/�T�Ώ~f�߀��&����o_�ׯ�k����� Z��A�*_�?�FpÞ�'��/_�`�P���>D%4in��ӯ�������)5��Z�gb� F�A}%<��O�^ғQ?���[��e]�13Q�Hw�� S�>,4��.n��+�݇�k:|���Ԏ��EY:e-Ŀ�!w ]���E��5qc}7Wc7�j�F��Y,��� WL� ��|1,��y�C2/A�荑Gk���U�A�		#�bs!���D$������F��f�T+ l�¥58m���uԽa�:
Ӛf�z�'4�)��OHt��¢Ƈ������^�Pw�L�S����J�.���+�9/Yg-þ�8�D0uY�q
�U��l�G5�֌R��C�,�`�|1���5�G-�KTR�e].�-=OH�V�XY�bkUW[�e��z��.���1�+��sQb�0e���!ceۚ�zȓ_4�3Mk�r���W�)��	��r5Jz���=�������IxC�:?���)����a\��������m�"�KYE>Ђԙ�<40_������zJ����M�gV$H�/�"�!Z����诬k'�^��#���Q:���f� 9���a�R.l��"��cBΒ�o8�Pk�֠�(��lib�Jhw
�Aì
Q'���1LA�L�F!�=X��
��U�.d��(11mf��f��C���=ܸ�;�����ftm LW�!�[N�̼Ǩ��]
�c.x.���rO,��W�P��SX��ޕ0���&
�ü���+���V�,hf���
��h`�"���o�t#vFS�Lkl6 ����ˍ����|A�21������hr��Zן�z� !7�[�k7=	��X�x�4�S�"Z9*��V�E^���FS�6�h~�d*���[�X��g.p"� �w/UU5m����*Z%���8R�VK�:���1I2y`��
����K�U��]�lR2�L����!�J��J���4�QYn�m����Vq,iw����!����ɶ������V��%C�>�:���nS�d �`�J�}L$�D�S��eQ��b�����G�A��U
E&M�"fZ"� `��z��ɴhq+�`h��ȇU��Zͨ�5�<����� f� ;��X�������V��4���@�M$�O��5�����:�� ܮ����ҩ����� !�MJK�����O�鑁a�<���ߞd���l|��|D�d�mk��=�^����_�v��)� ?���M� K��+xN�N
*�#���� �� �� � r�|�f=�P�@��x���޿N��\�Q>LG|���&���?��|w�����Ul������ ie�jj*S�C�x��J�v�u�f"m^��XTS��o��o ��q~IRt�p<3 ^��rh����ί�w�7�!��2BA�xf�35��C]UcJ�w/�ɵ��⪔���
�� fR��<���'֨�(��j5���z·����.�=�Ht=�a��Td�0{K�&i��0�.��� " ZA>ՏȚh=��h��VRS�Z���-�
*۵���S�'�a�\�o�gM
)p;�A<(�z�����x`Z�c� #B�>.+u�I�Ϥ8�m���+T1�3��d��V�,O02�Q�w����EPP9#C����b�Ӎ&B>n*����v��g���z+Ȫ�|�����e���|�2�jW�5O�����G1�@n��gC&)�Ih-ij��8��NbP!
���
��bV�$�O�
�k����A�C�;!m�-#a�m������%k33�ql�b�������0��n�0������a��q�}j�[&RhE�~�X��:�嚅Sd�ڙ��#d���"� r�k�p�S%�@qLZ�/N�۷Q������h���5��^e���i	諢����P�s(��ZQ��8P|�ciaDx<}�(�^n�m�y��Dʋ̀�@���oH��0P.�,�����(	b٬rl�ʖ{z8�xH��
�~%q٢Z�Γ4� \�Dk$Ӭk1�B�$l_nY�L�I��\E�t� x�~�N;�|���з� ����l,��f���y��]�Д%�bl;:�>�~³/_,x�o��pK���\đ�o!�,]��B�|��3- ڗs?6�Ӊˊ�"��."�Qo�@`��jX�.��J���u]�\#��Zb��W�h����Zt��z���� '��%VfE��X!NҜ�N���TRw�3fF�F#�����.�!�]	�~�P�nt�G�%%ۺ2Nu��+`��ʓ�2�\30�ê��RvXT�(ݧyV�!�l� �ϧR�����7h!��d:Ef͑��v&s�q��Y�������ouZl�FYn�Xڍed�Ct��6XS�^����tzª����dLg+FhX���Uz���Wx�r54:.�C��������:�I��(�4�_��w?<� 2�K��Q�̕�`�6�(��U𿒦���0OS�s���r���8�>8��P���.�.o;��i��U 4'�S]a�'��t�֟�Q��s�O�6�����q�R�a��l����B��Ke����A�3?虛��\�����/�`u�gN}i�}�� c��J�Q�����A� rh-���:\\�����#�B^m�H!�� J�����g�^�篈�Y����`�o�V��+�p7o�t�֟=�˟�v'�6똖�w+T�YD�X2ʢ��#@�5��l&F�*�X��h��0���� /��r��F`f�Y��c�Ud�J���35�����9�����KLΩSXT�`���&�,#�PD%�6R�b���
x�+H�H�q��t�X1�Ҧ�������IN?�ӟZ|�{��UK���s�O��SӟZY��֟�m9����������3���9���TBKt��g�L���
5{?�'%��h� JӟZ~���5� �&��y]��������]���ua�H�E	V4�K>M�Tu/��:!_[a>����B�k�P�V��1�A��U�f>6:1���\�h4�"j sL��|U#�.��� A�Lc�����[U�z2���](.�`{]���	f�VQ�)���iC�����_P�q�u
ַr�'B��H���Y��ُ���-)��ͯ��~_�nEԝ`W�^�mϙ�Ϧ���j@,���wKYE�',.�C�
�<�(����4��C�Ŵ\�WeU���:��*�x��U!TaV�;hC[^	v� ��G�����u���#(e8���J�%�j�@Q�Y�^�^]�#0���suɮ�
����q5��ɿ�(O/��Db$V�Y��8������Ƹ���0ö՜&�a}[�_��KI�9f�匣^�8��UG���� ,����a�ƀd�ˌJt��]����4�]�E�x�X��g�@�jY��4L��H�޵���X��U�n,7�) �9��+9��,F��
z�:9����1����ɖ�(�o�hy*MCȬ�t�.���n�e������O�_䥟���9H����C��4�7�>��L�m��Jp��ŰiA` [�ն�?��(]�}5YE�h����Z���Բe����Ú�+�L�Q�7�# X��B����to�4b��Y=�(�������0+�Aw��F�B[�w)3�/��S�8��� v]��9��:��1�`�Z��3}��s+K^���[���5yCu���i��4�!(N���#�e�u�!.��ƀȮ���:�ƥ��*��ͧ�`?t܁Y�X���D�k�J����u�݆�
7��i�@�
z�M�p�j�*u5֡+&C�';�(SE~�Eߖ���`����{&�͗��/�>����;�F��'����Ժ��� R��Զ_5��t�
�&��ռ��4+V�g�*f��4qP��0{���ǀ�$,���!R�CJl!�<�ko�S%�y�q�L��Z�= '�� �XO4�h��HL߈�ҁ`� (0*��D�]��La�2�C%L����M�2��GՐ��p5;�z�҃���>O�""�	�)Abq M�C�uH���6��K�����6&�^�s����Wo1�
GrV�.(�S�=e���
�JqP >�D&F�Z��vl��;F��:d�X$��(����:�a7(����j����ϭ>m�:�k�� �&=���&�_%����*o+�kQ�5����~}i�k���g���>�gq��s�8�YY�à�.$� ]�Jo��4eX��ĴA�פE [E������&�@��uZ&N2婧Qbڿ�I�*� ���� r��įr�j�U]��\fB�V1���
J�����ڌs!``%��U�Ble[��zHd�V|
lhZ�,�$�D����պ��"]��"�b�"Ԡ��}hj7�%<,���U5^�����&u.������1���D�xz۔fj,K�ۻ��N��-q��T�A^b�{�%�CX��T��#H+GB�v�V� ����Md���B��-Y �o�FF��U>�>���� J҃gh��R��/ť~�!qKm�Ŀ���e�BS��4i�����%Ҿ[%��F�s�7���q[��8���C�):�JxZln��K��+�GNJ�ȳ���3:�� H(�6�1jۓ���D4��}j�|�����Kj�@a��+j]}Oh6��=+/�,�&	�u(Fγ{��j��҈��E]j�]����(�ɍ�[�[�H��0(F�Z��]#�tm�mZ��Q^%@ү�Uٌ�s��� ���Ր�ԭ��}%�Nhqfv+�&0���((X\%X�j�d(ն3�+HS]����kjX�NVw8��;Z �(�H�D�q���"h����S��]�c�*膀#�U�4��o�����S+�u*ޭ]��-2�e����.���HjP��z�D�ſ�B��+�A4]C*y\�e�!�H��6��T`%�����+����O�_���F�w �s=D��R�(b��D�d%<��\rΞ�D���M^�Q	�M"�Z<WK�0tx7��f�e���u�e����[EU���q�3w�~��!���z����x�ɞ
˜�+����Bg�1T?�Kilv]�bb��sC��*[3p2��D^6����b�;�3��Ǘl3W�Ԩ���cQ(m�]XʏH�SL��t`�l�s�0.����ՊGp��_E�����+�K�a%�Gܫأ���93 j�E���@T�8���UPD�+y<K�C\�Q\�YI�Y[��7������ύ��^5yb��,6(�h -r��3�a8�4.���F����"<Z�1�sʱ�02��R\+��q��0+`n�B����݉�� 4�*d�F%�[��`�/��D+^��>�����\˼5Y���oj�������Sy�s�[�[~[��3�Ғ׋*2ۖ`���4*[���g�̩�-M�����)��mS��U���º�>;|J�*�%ކ�sk0sͥ�β�J*��O�/�ͣ��HR��v�S�+K7��0��JE �kx� V(�����"�bTXH=� �Z`}��Q ����"@j5�@� �v��fF���]���D����/J�o6ҹ�ıp��5s�6��߇���-Y������Q�Xgw����#{F��Z�f�U'��� `����Piዀm�W���T*5���7H�E���X��t)CUmk1٥%s���n^�/�rÄ=����j���R���r���[�BM��n�V!Jt6Hb�l��
\��ru�0)W��<�T�P6-@�Z��B��:�̷�AUzc�	n�7m�l���0��,�ΰL��kZ�-y�$�L�0��QR��9(��sU0��Ef��x�M�d_U�7˨'.w�l8A.(�m�L�4PUn+^���!�<�(V��p� [�+�B�5P����{J��0Ӻ���4�Q��
Ϥ8{���2��u��S���ݻF?�,�ʃ�
�b�g�u;��c7F J�S����f.��?�~���*�Z7 4��-���ǳ��:�)�����U䄥�͑�&p�2ӯu��p�h��p� ���PO,���~`�;Uc&4�T,o����J����rZ��
���
U�q�N�+���������N.��4
_I�5y��<�P�WO�fW}!L�:�P&�ՎpL!O+M���0�)}u�H�DL�י`憠�� LZgp(�V��Ү�E��r�Kʡ@Hu԰��Yt��Q�h٪�i*7���&P�)�U����4��,�����'G-�yoP�	[>�t�s�S�S#`��ǭ�cDTZ-s��j�����p%ؐ��9u��T#Bie��CB:x��u�{36�!�7q�@.	�q�R��k��� ���
N�$�v�����wm��B���8T�6j̃H9��8-+y�:�����R��'�m2	���H���f5Q���U��5��h���`�!��W#7���L�7��A�5CFS��c�(/�39�0�E�T0�`��	������F|a�(���
>.y���¶P͚��*75�O�a�'dEB�d8t��Z�S{��ZyK(��3[ �9��y�PPR�3�SHVٕ/ME�������j!��(:�A�����E &ц`i9�W\V�B�[����|G$�.���/Ri_>FV�)ֿ��� ����X�6���P�~� 쥁Ge�Y���P-h��U��`@��i	�D�-%��K�X�e�A������VCV����Pm��ŒCmkX�U�Z�����a��>�Cv�\�N����-�&�5Sd��\c�i ��S���R���s^��IP�F��}� �ֽz�i* He���b��1�!��o���kv��\Mqh�;��6��B���EPkJ�^�Yxf*��XfT�*�6���Pl }�?�}� �[���ŋ��U�U��0����u�s�� Z�� �����R�� L�� �t@_X��Fޟ��e�,/�W��+V2m��K��g�� ���]s{�y/���y��k�)5�����[���E,m� �v����)�]�)���9�V8P[��.�i�E���4J.Xj�gv�91�d�kj�W>�B2���q)���ܕ^A��Wu���̧(p�<�@�#-i��!h˾eǚ�kV"K��ˀ��P݈^�ގL�C�v�,oPJZ��`xL�˭�a��(X����j��� �o4����f^Gp�W����p�;� �v�L��_��;�~�J��#�����ܞ0|1�)F�[.��C4�|Ա#�H4�Z�з *���Bzޥ�A�P�>�����N�R@((�h K8�j��[	mMcB�_�v[B\9��
J���.��Í�W�o����
�4°R߇S8�\������� JсZ��EJ��$m&����>��D�#�T���
ƭ���[1;�bE��B�Q�� �@EQ�36��v(ʳҎ Կ�.B�2�� ț�	 Z�� }~<�Xz�7�8���B�Jwи�dR��w
/���1V'/���l����M�V���P��,eք������XJN��� m?��|Z򁆕U�L5"d
iF���� ֱ+�/�� Z�� �����etT:J�/W�K��s��� g`t}����c?��������uRK� za0���=�2 p��%*��c�Z�%կh53�D����,R<Y4Z<�bh�� ץ�� a�!!0N�[�/<1r��� 8���q��o,�Ǫj�J���X����˥W��H4.�Ix?���!�Kh��9��z@��L�"S�:C&K{K��yjъ�IbQ� 9\��t�e-1{�G����`�\:�4�0YI�)O��� J����Q9IU��-�!�����_�Y��}3��S��v_ �W����vN,l�����F]���R��="9\�Z��Q+������W������ �� C�a��Ȱb�v���G#:} Pa�3hWLb{Ƴ��9�K@��HbU�%>�����<��ȰX
��K�I���q d^{`x�GO��\��������&�*⼿�f�u:kβ�[|@�j�V0�e� rbwM��P�̱xڅ�T�Z�!��L��!_��� ҷ��h- xz�i���d?���s�ش4��K�Fs��Ľ5Et/�� z֥3�e�"<���o���r��RN
9z�H�9��q=Yr��X�ik�<�?�d@(�3a&$
�U[\@������M�� C�$��K��:�P�9W���l꾙v�C��ќ�*�&�������m#���u��� ҭ]�ظ�F�Uk5����y�̷??�m�V�}��W�b���q�
bZ�2��)a�� ����&h����f�ճmmJat�d�D����� �o)�UoBW�q~/�� 7�Gk�Թ':�
'��D����XT1�h���thޱJ� ���U�o�������3�l}���⾚�g��d�5�S��"��]w�Ϟނ ���Ajr������u�0B&����ZL�F�ez-Jj��N*"��sj9�?��{m���[�κiqaŪ��C��B�5@iNШ=؉�]�g�A���IG��� w���w��j�W������X"����J�yA<�>� �[��=�?�> �If!�b��  ������� �_����ء��A� ߅����VQ��W��8N�9E��FV_���K��.�|Q�)���+��F� :�>�D�7���B��O'�M�%������ �#���ed�����F�M{|�M�]s�ӯ�Ň5���V���4�y��Z�	i2��S�}��O�f�h�=�z��p*��wW�(��� )GAW�Z�3~ �|�1N��&r%g]jT$OrZ����	Z�1�*E�k�aS�`����Yq�C%�����}��5��P]XǄzr#��Pֈ9"���(�1�(�\B��%5=&S�q���v�3io
����2!�#P%4����#�̬	ܲ�1H���e[k�
�]��c��c�,6���׉4w��y�b�,�@V<�%��l��*�.����@}�
��9���M�$S_��,���i�%| j���4<�������=T}xҞ���������6��&��gҳ��K�W�-W�HlD΍���3��5E�fn�PwcI,�=����n������X떋�
C��PՐX:+����m�5��o�L��³DY�S_S�Ph' ��j�+��ߠU+J��d~�Y�Db� ���@-��#��P[v�f[�Gj_��u��і����,��cTU�%l� 9�����qo͠ު��pC@�ΐ<����+ �KX4�()f�
G:p�^4�uİ����ѼD����w�Cbơ�ӧ�̍ń,ĥ���-��,'Z�)��Q�����tA�6�$�Q����u�״���h �� �l���45�BVa���%Da�[���ե�4X9����
]�{B�J؊d�u�Q,��p���UWZ�L�/8K��1�a��'���4�&R�a*X�ȍ+��1>)�i��%
�%z�L-8_�5 Rh��'��V�����(T���)��0윓U{O�	�ؚ�n���1.Z� �F�oy35�g�����<o450�6z��n$��1�m�x=sG1+2ЉЬ����
#�}��]���k�d�5K���6���k^VP\�[~a��Z���d�o3v���(����W�*�
����� �X0 ����/t�{��J��~��_�O���}� ֬���������SI�җt߂++�.��1���쎙������R�>�W��=e|�|,�s��2ױ�7HK���}� ԫ�_朼6=��+�nЃk���3�/8�(�O$�<H�����%b[�ewX�&`�d�����U*��R�G@��gMX�`�2�`b�jx˴0����C��é�v�U ����]�H�ät�J��Z��'F1TBp�𘍃e�ǦaC-�
��m[��@=f�\��n��o� k;Pc:�*A�X���7�\4���6��5f1� ʍ�CHZ��(��8�fKB������iFh�l"�\��
<4�tJ���w�+���>*"]@��3+I�ؘ��&`%,z���J`[sQ�)�z��~/�>� �j���+AiB�x����s���bepi�"�7�c�U��iZ�k���+���R|5�*d����j�bV!nCoH)W<6P������Eildl�#��ů8�x�Ֆ�ǥ�Sı
dC�#R�(ݰ�Խ��� p%!�-�� #HK�W^&�U�#*� jaK� "�4c-B��m����5I�蝽�I M�����p�QM�#���f%0��ˑ��+^W�F���^����b;X�FR2���;�f>�Cxp��`�*���%
��� �X��w	(hM��5���_����d�����5Ąѥ�@�+`�Y�*g���jT
��R�f�-َJ�d5��OU4����c��J�- tTھAgpM �Y��U�x�9*�̨�鎨�C҈]̧nU�e5����PZ!�@iį��� �G���}� ׽��� ӆ�P�m����CQ�>����B-��9�a�+�����;@'T��k���>�-�چ�S�N�B0�vr|��gˬ8�4���WP���o�W��¦!K[�������sY��X�]Qu�c@���x4���Y��u��ZNu1�����և^�� �^�K0<�&� �O�ϛ�����'�"�/��o1��#��C��{��	��.�<���
�{�p'�G�@-r����3�A��H4',��]��R����q�E)�du�g��f���f���HL"T=��y~e�9b�4���*зX\�5?�`����P���3.NJ%�w�!���@Z��`��Z�ϗk����`�.O�y������u=#�()�^�%,�-Ia�VU�1�͹�&UF.�sQl�R�ԓ0^�@��\M�� e7%L��m�4��pT�-�_i��X��㹖��s�\!���Zy������ �;���h�Xn�� �����Xj���@|��\t�0l�'{vXф�s`�؀/^�� 0^���0E{h̝N�8\k2O¥j!m�$G\�F�+Y��8�Ձa���Kg��J�q$>}�be&Kw��5�7[�D���������E���������1������En�  UM7�3��3i��h���7�� �s|k��Ҩ��;��� X�]�g�2���S��2���L��u]�b��E� z�R��Rb/�QH�0f<���@��RoG�B���E���VU��n`�a\�[�2� �]�+D�\��u����9����L�L�Q��HY�
����Yw!��Їp'ڛ������^W�
��XĚ��h�O�0������'�CЉ�-R��9�{�vM"�l��I��d�ܨ2\09�Ct���4~��1:����K��%��Kq�+�S�� ��6q�-&�̼���c�ߙ	V;0`�:=�H���b"6j���Yk?(I��b�It��EN�#)s�%�����qN/^%c�V�/֢������.��[^�|�5KK>fks?�/��+x����~�_��*����P�<MDُ�5!5f�`2�dQ.�EH&�N*4�sY�j���H��#�=0n�X�ݼ��LO�͍u!Ղ��_	���f�9�X��3`��������w�_�0KCCĤ�V��+����"�(����SY��Ɛ��X��3hIC�:�(�H�V��u�V���r�����|���@#0b���]!s�J�`|}����Pp��y�TX��J�ap�X(���4-�	��g�9Qb�u0j04����� ��6 �y�*>� 5в�B��]̘�]蚽�^�����V/��0�4	v������_y]L7"�6?vyٖ}i-�)�ٵt�������%�Ƌ�a��k�;�\�F��>o��qU�W6>���� 7/���p�����V�ᥗQ3�� ��s�<�t��4}X �tL�G�j���%g�M��\P@5]�m�V{yu+�1NҹΪ>���;�8v�5��P=��v{,NZ �3`�Ot�>��[�w:��{���)���.���k��	�����6��O�ˢAK���Wn@�s���_~"W���_pJ��GԂ�4}����c�dX\��.�:E��M��ư�5� ��D�܁6����F��q���v���2��Չ��Oi��/5��h��X��F��"�ƪ)���_*��
$=�̫T �e�Zi�0�n�k��u�fms&&��Y���$"�Ƚt�j���Q�n}�X�oQ�� 2�*<b(T�G���k �[�<��K�7����z��&� q_�V�-}K�=���ռr��V�s����P���)z�g�3���ˁ�_��	� ]�Sg�n(1	yK�u헼��˽��h(TUh�ش/�#�L�^M�"����9�����县Y|�0��W���@�淕������{�TS�e��pX�^ �y0t��:!�iS�4�y����E^�i���:�eӝ%�>z�VJ�c0
J�3)�1BT$���nK�`�u�J	"jԿq�^h�
�-��q��>��T��k�%R�F��	�� �5�%�^F�}�fU�F�bl��޲%] ]��1�
��0l�0�ŋW�НS�����{�=q;����e�lrus8ӫ���@vև����M�V���bkβ��� �0��	WCv+)!�� ��L5�x�YM�ע�.1�V�)�pep�*}�-��=]e#*�*�}�/���lDim5o�.y��(�!�j��~O��Ն<����"��(�4��i�{�6��@�;fm�iC���{X�����ī�*=��=�q��9(�l�������Ѳ�]�C�ɲ��-Űց�X�	��2��`���W|���n�r�Xg��O����i�@U��k]KP�7q0�czPM� 8)Le`��]�(eՒk}�vFR������eK��)|�V�o�r�W2!5��nA�32�p�h��&Ce�!6觹;T�X��X�U�-a�X#b��\-����[rA�ѭ�S�a5�����	�B�X����� 3B���3�',���� �z�u��析n%�Q�b6yK�}��ᯐ�1vU*�~�C�5PYh)�N$�0��&��boPX�׭��B�1.'Bp�Xz@���W6�s��U���P��j���_��X�~�����$<�iR\�Ot�:zW��� g�ޱf�����
��B�֓]g�ڭ�o�~K]_���?�R����N.9ؗ*�e|����݂ z[G�Yt^��y�X��R����ĸ�F���n|M~�K�v���%��
	�Qv��_�ο~_��6��~� �����r��?��� өP�v_���tE� ҆�F�к����� N�� C����=0[|�s�P׀�����P)^&*��mU�������k�"c1kiwT� 첕K �Ɔ4.��.J��L�A&�R��/8�7�7u/��m=b	 2�j`���R��t�d��(β�.P+�.�;��h���ڢ�����x����`n���2k<MH6�qIw��l��"�a�Bm�����h��*�2���k�=A�������Ɉ9v�Ѕ_x��I�P��:A.S-����/��V�_��vq3x���3��5��8!��̵O��� ����!�±���A4���F�_��Ul��\�qF#cQ�Q�&�\�=��9y��PR�Wa�_2���`.�P/ڢ{	o��)��Ug{f���� �k�c
���Yq�<C&�<.�P�gc,�:٭��&��'�G��*���D�/���֚���V%�ҢI�9��b�k�X}D�32�4��m1{Vf��%	^z��Q�ykYg�(?���8J��w���+}!��Sh���2�|�����bـ�1���Y'3����R,�)����Q�p�;G�7	b�4�Qb�k$d�#UW5�ݐ�X㲟K�2ޠ���%B� B4�qp� ��l3M1��;�i�
N��'�-f#*5�SQG���]L��[.�ziw��V���r��/��V�W��^@j�!*��x^����Ө}�6LR[9��޹^�7�k ��Я0s��i	Bڧ�}F5D��>�;Ū��b\H�`/��N(7¬]���^��%��CKt�0���;/H(�Qs4�!Jb�3ań�Ds�n�t	�Q�G�*�oi���j��5	|
Ɛ	J�����L�F�!�+�j�0U@@U�韬̢��D
'D��C�΀_T"���;Ջ�1�l���gb)ȸ��!�⭖�um�T�ݸ#��k���%�}��଱or������ڍ*XiRpb�B��`�MկB�V�V��ToK�f�{A]]�|�'Yv��e��j� 
F�qPB�X�͞��j�t�O�B
|��)1|�������*(�n�V�c;�7U��OV*�l��H`�r�= �Z�2����m<D�N)c W��_���L��+'�����'���� q�MU��D�	�@<�j�t��C0
�ľ?�.oP/Z&�v���^�@��� @J�F�����{Q H-ޢ[�|:,�3����k�Y�� �E@f�oY���ZN���\)� C�� h+H]��  lvP�EJ�(EEAM,�Ѽ� R�����l4Ɛ�r2�^@��1FЦ�i:aB�!Q�$�  ڠ�+��\  l(� ujdQn�����\BRYü��4�<qX�l'�@�$С,�w�_���(��)))��`�O�5��߆�M>M�F�~���ن��_�5�nߤ[ݘ�x#D�������k��-��|�~	s�h���
@��*ܮ������&��N#��S��ٵρ�rx���7�#&�ϸJ8�� � �r�٪ѳ�
t/`tcG0H2jJe���1��U�>q��=��y�Fs�"�x���Q�Y	箫:��3�Z[u�����%S�R��5.���w������ �T�(��D�Ԭ��5.8�����^��2G��j��x�d���PS
Y��� �ئ�Ě�r�4=��u�ĉJ d��)_�2SD���f��Shu0H�Q3C�k��`D�MJP��V9�
���&`�>��	��G�ݩJ!x�=��}�c���������в�B�~>�f4�(Vj͐�m-H��}��E�v�Eǔ�=�Z�}�ta��l��q%Y9m��RSE6���)6A��G��S>t�V���6M���`�[�f5a6/Xp�aG��&�m��s؉Қ[�[���J��ϝ/�"%D)J1�41h!�n�Vr�\�����m)�����ͬ�P�@0P�du����@�X��OeSJ��+N
��"�N6��kmJ&�E:e!N.j*cMXtiΕM�^��
�����r�'2'��Z�U9�+P��D+�����#Pi]�s"��w���"�P�1ZIP��rӇ+��1̪Z,:z�U�^MYҔ�V�	�� {>Y[H�MI`SWW��Z75��@h�� ���Ͽ�j�� �(k,��))̳�����V�-�!N}��������ܬjV*	ƱX��/�����\�ѩO��� �>���u�AZ�#6��W���D�kL�F=@Աq���a�X9^��ޘ��v�����P��&�r�R��v����@�}̱,����� ��K�*�v-5�#X� �jd�(��SqT�� �c`4��3OʁIRUcV�+z�Q�:y��k�܍h�tKވ �^�K����Wd�`�<N��ߴ-9Ma_X[�P-���@Ō)�1}E�61�I�E��[IPU��GA�Tx�DP�b�^p	{a��� (GD�_�X"��:[�ԃ@R�.�t��m���.�*f���, eS�9/p��T���_�A}&�ul.�3z���W�EBZ��@S��� �����i�9��]�2�ݭ\���ڃ/;:��q'�?�;�7���q5%��M��� �yˆ�6���R�Eb^��p�kf]	��^��� C�T_�m���7q�
×V]��-��8�1�<3��U1(E��T2��Řq/q���jP�4uG�+R���B��[f��ћ ��Ys���ƾs��W��h,nP]m�Ds@!�fy�,��ob�u�Iw���N3Hi�3u���j��)C㖡PW�6d���0 #�Kc��ͥ��W*�{�=�����K�a�y�9gĤ�U��xo)� �C3�Y�_iz�)� r*R�u����Y��D��8�	iM[`ox�5��E	�r-d����̕��$�`	�1��K��m����I,ou.Un'[���SΕ��V�,�i_��ò3&�й���È��ڞ���@�(�u�~�5�s�4�G����-�\�?�UǨվ_��sï���IJ0��k��e����&��ܘ>�,�K��q��y#��B��e޸�)�u��0aѦ!�������kjb��b�)K���gp����1�Dv�)ԭ����
f�{ˏ��4��V�u��Z�5��C����E��r�J�EY�N���[M�γ�EEk4�B���ʾZ��-�L1d�����9Hj<��&n��u����0��fѲ8v��D,Lf���
##-g����((�!b|aF&(���u5,�5v^��2���T.�Ynb79c�K�ӂz%d΍+�V��1	Ʋ�ߞaFR_u{��oX�����F�����gB�P�Ų�Ё�k6c2=�L�]6�ڠ���ه	Ug7SVU���t�	M�P��\0�ع��g{��G��`-/v+L�y�ޡ? "Xȭ3r�S�A̮*��G,��Ae�P�>���߹]��u<|���a��ƕ1��%G��B��R�/B��V�w1Ģ��dy��;�V��Z��r'0����A1y%��,ܘ��� �(�R|h�᮲�T�/�ΐ����c�!��C�Mf`��Xk����ʔ�Z�4?��;T��%��A���Ԏ� �MF�Xԋ�i�֓��ΰ�Vd�����si�Us111q*f�L�هYR��q/a
U���#�pD�&�CE(F�њk��U�!g&�r � ]��͌[���C��ٿ����$��� ��yii".0a��3����B������X��+�D��V�n�r�D��g^�d��-�,���81㜫��L����o	ݓq����/�`5Y,�m�P�;��p����D4��k��J��+�i1���b��X��8G��Mײ���ٛ!���8� j�CT��7�@-k@WSM���IH���-+��@{�&��=ΜuqSb��=,58��
��.LM�F�\��!Z�w������u8��rZ��*�X(]a�v��Ac
�[�����xY��V� (�4��y���0��Ĳ�`Uj�yz��tj��{ԗ�Nna�U�:Bk{���Q�U�*S�V�/y��y�����N�����;688�ł�����޳.��<���e.���B�XquC�/�ej8��P$NK
P�p�	UQ7w�C�kQܳQ�ܮ�c
e���L�*��9%}s)�q|M�%]���,�\ ���mr�P5�b�s���Q����܅Ån������4��%�S�$Z�U��ߘA������:���C�lpC��uVފ���Q�sp�L�S(ѺJn�Z������@6�`F�XEmĩ|���N* �i������a�SJY�6���mB�b���۬enn̟14e�]V���R��Z�>�e|��mhȿ*�]l�g�3,��2�q���h+Q�����+�ԅ�����Z(Ҹ���p!k���lnMEk��J�۹��m�I;�`�D�m++��B��Vz��9d�*��~j\'��"=K7�3+�]�U~%��Qk�X��l���el�V*Y�6�xcOX�)#"B�j�c��A�!�U&�7��b��]6�[�D����w�OV�����!>.Km޹�/�reYL����𪹊�
�=����dY6���/'�#�珋��������~֞~}�L���)�gQ���� (�%��u�������A��#�O�(��[��|7bv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�jv�.J��/� ;\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\�r�˗.\���\�X'�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�x�v�-K�g�ifV�� �ܹh�5�AP�Zc��ԯPz�4G�K$T?:����w�b�n����d�e�CsX����Oе�a3�r�L��~Be�G�OyK�7�{��Q���7?p�>��l -v�{g ���˖�(:_�����nΧ�հ0B�ֿp����iq/�b���$Zѭ������94�H2K�&��	��~���/Ln�6>)ƨ&Cޞ��R��SQ�m
-��N1W}�]�S�t�,~(�8�gF����:b�Ꭳ4��W���k����[ >��b�ؚ�z���K.Vf�m�h<�\�"#����iI��L�{q5)��T���=��hyU�f447��@7�8�F.s*B��
�2�S+"�%J�3g����Ʈ^��o>��nv��Y��Yn���ۗI��Te�p�FY�M���/�/�B���X�TՈ�q������C"�hAV#]��"(U�Xh������r�$,�OZ8q�C��"-Kqjj��
=�_$�r�%b�D�+5AcMg���d���t��8����n)�8*<.^n9VK�f0���x�!(k��ɇ���*�0D�[MX�fX�:Ћ�1�-�
F]CIt��_�P���@�A��V���� ��ݐ� w�]�.u5�"d��!!�	*��?Rո�F&�S��9�,�įV����ޘ"�,�^�Aa�l%ё�6c�g	�phy�������K,����	~��R�P
l)�łd���Zһ.��s�l⹏]��1�wQ���Ȩ
��Vu�/˂_�7֖�Y�X�%�c �0���U�@Pkn�v�@8��fx��ҚF��oi��J��aC�7���Xۊ;��A����'��D�6�E� rg��M�I°��i��� �Qm��%"�oP֚�Ε~��H�e�3�M��/�1].��.��d�jm JE(���׸,Bu }��D��-[A�{0!�Z��:h�
-Z�CB�k��֩_%�����WR�����miW� ��zX�%?�:~��2x�a�3@��=ɣ
���F�ӣ�8��J�GiG���+�1��$6�O�I��(��5�����u�'Y�#��3�tΙ�:gL�3�tΙ�:gL�3�tΙ�:gL�3�tΙ�:gL�3�tΙ�:gL�3�tΙ�:gL�3�tΙ�:gL�3�tΙ�:gL�3�tΙ�:gL�3��9��VZ�J�� ���z|�.zOO�f�����3������e��oǯ:_{�ӱ�;�i���i��#��� �;���)� R��-�_��N��~�ru�\; ���N�v�����'i;I�N�v�����'i;I�N�v���D�'Q:��:�9>H���O�����:���;�?�s�y� b؝��gK;Y����$���N��B�� Ŀ�K� Ŀ�K� Ŀ�K� �����$���i~��=��{K�����/��_���i~��=��{K�����/��_���i~��=��{K�����/��_���i~��=��{K�����/��_���i~��=��{K�����/��_���i~��=��{K�����/��_���i~��=��{K�����/��_���i~��=��{K�����/��_���i������ ������� ���� ���� �o����� �vs,����na���w>�8~���~a?0��O�'��	����~a?0��O�'��	����~a?0��O�'��	����~a?0��O�'��	����~a?0��O�'��	���B~!?��O�'��	���B~!?��O�'��	���B~!?��O�'��	���B~!?��O�'��	���B~!?�7�  w��@]����Xֲ�>>��zOI�='�����zOI�='�����zOI�='�����zOI�='�����zOI�='��0�H��X��FJ�v��_�i���OG���M�w��*��jw�T�O����Ujec��B�M����_y��i5�?�ι�j��k`�Ps.<s]��`���0n��v�w^�&4G� V�K���	�t9� �S6���u0�SsB���ػ̭/����x3-c���udne?�[��􆤠4G�-/���4���<�(p�R�ޯ�Ю���` o�R�@j�nms+�D�H�{}b3y#���(sָ'��j�}R20*������N�ԃ-4�V�\=@I2h�:a/`�����Z���u�����m�M�����u�m~8�o�"���4�2��n	��>��m�C��LO�?���`����ƭ�a�Y�p��m�h����&x��3]�a���O��k�ӁM������g
�@f����:_y�˼����o��_y�˼�����O�m�>:�
zf<T�����f��ˀE�D���w�� �ܸ���F\�Ⱦ��Q���^��� MDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDErJ�/� �
���Xg���m/_�?� � � � � � � � ����^_�w�q�| T�φ��y��� �s�y�?�� ���s�y�9�<��s�y�9�<��s�y�9�<��s�y�9�<��s�y�9�<����tx� T>(8Hm�����E�����yO)�<���S�yO)�<���S�yO)�<���S�yO)�<���S�yO)�<���S�yO)�<���S�yO)�<���S�yO)�<���S�yO)�<���S�y|����-��W)�W�����ϛ��
```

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

### `src/flows/rewards/assets/mine/ticket-dash.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="280" height="1" viewBox="0 0 280 1" fill="none" xmlns="http://www.w3.org/2000/svg">
<path id="Line 1734" opacity="0.2" d="M0 0.5H2M280 0.5H278M6 0.5H10M14 0.5H18M22 0.5H26M30 0.5H34M38 0.5H42M46 0.5H50M54 0.5H58M62 0.5H66M70 0.5H74M78 0.5H82M86 0.5H90M94 0.5H98M102 0.5H106M110 0.5H114M118 0.5H122M126 0.5H130M134 0.5H138M142 0.5H146M150 0.5H154M158 0.5H162M166 0.5H170M174 0.5H178M182 0.5H186M190 0.5H194M198 0.5H202M206 0.5H210M214 0.5H218M222 0.5H226M230 0.5H234M238 0.5H242M246 0.5H250M254 0.5H258M262 0.5H266M270 0.5H274" stroke="#161616" style="stroke:#161616;stroke:color(display-p3 0.0863 0.0863 0.0863);stroke-opacity:1;"/>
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

### `src/flows/rewards/assets/mine/ticket-wide-edge.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="171" viewBox="0 0 320 171" preserveAspectRatio="none"><defs><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86BE34"/><stop offset="1" stop-color="#557C22"/></linearGradient></defs><path transform="translate(-21.9 -21.9)" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V111.989C335.404 114.8 330.9 120.929 330.9 128.038C330.9 135.146 335.404 141.274 341.9 144.086V174.65C341.9 184.729 333.729 192.9 323.65 192.9H40.15C30.0708 192.9 21.9 184.729 21.9 174.65V143.958C28.2398 141.091 32.6107 135.04 32.6109 128.038C32.6109 121.035 28.2402 114.982 21.9 112.116V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" fill="url(#e)" stroke="#8CC21E" stroke-width="1"/></svg>
```

### `src/flows/rewards/assets/mine/ticket-wide-shape.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="171" viewBox="0 0 320 171" preserveAspectRatio="none"><path transform="translate(-21.9 -21.9)" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V111.989C335.404 114.8 330.9 120.929 330.9 128.038C330.9 135.146 335.404 141.274 341.9 144.086V174.65C341.9 184.729 333.729 192.9 323.65 192.9H40.15C30.0708 192.9 21.9 184.729 21.9 174.65V143.958C28.2398 141.091 32.6107 135.04 32.6109 128.038C32.6109 121.035 28.2402 114.982 21.9 112.116V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" fill="#000"/></svg>
```

### `src/flows/rewards/assets/mine/ticket-wide.svg`

```tsx
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="363.8" height="214.8" viewBox="0 0 363.8 214.8" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="Subtract" filter="url(#filter0_d_0_223)">
<use xlink:href="#stroke0_0_223" fill="#D9D9D9" style="fill:#D9D9D9;fill:color(display-p3 0.8510 0.8510 0.8510);fill-opacity:1;"/>
<use xlink:href="#stroke0_0_223" fill="url(#paint0_linear_0_223)"/>
<mask id="stroke1_0_223" fill="white">
<use xlink:href="#stroke0_0_223"/>
</mask>
<path d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V111.989C335.404 114.8 330.9 120.929 330.9 128.038C330.9 135.146 335.404 141.274 341.9 144.086V174.65C341.9 184.729 333.729 192.9 323.65 192.9H40.15C30.0708 192.9 21.9 184.729 21.9 174.65V143.958C28.2398 141.091 32.6107 135.04 32.6109 128.038C32.6109 121.035 28.2402 114.982 21.9 112.116V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z" stroke-width="2" stroke="#BDE931" style="stroke:#BDE931;stroke:color(display-p3 0.7412 0.9137 0.1922);stroke-opacity:1;" mask="url(#stroke1_0_223)"/>
</g>
<defs>
<filter id="filter0_d_0_223" x="0" y="0" width="363.8" height="214.8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="10.95"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_223"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_223" result="shape"/>
</filter>
<linearGradient id="paint0_linear_0_223" x1="181.9" y1="21.8999" x2="190.539" y2="209.359" gradientUnits="userSpaceOnUse">
<stop stop-color="white" style="stop-color:white;stop-opacity:1;"/>
<stop offset="1" stop-color="#A9DD7C" style="stop-color:#A9DD7C;stop-color:color(display-p3 0.6627 0.8667 0.4863);stop-opacity:1;"/>
</linearGradient>
<path id="stroke0_0_223" d="M323.65 21.9C333.729 21.9 341.9 30.0708 341.9 40.15V111.989C335.404 114.8 330.9 120.929 330.9 128.038C330.9 135.146 335.404 141.274 341.9 144.086V174.65C341.9 184.729 333.729 192.9 323.65 192.9H40.15C30.0708 192.9 21.9 184.729 21.9 174.65V143.958C28.2398 141.091 32.6107 135.04 32.6109 128.038C32.6109 121.035 28.2402 114.982 21.9 112.116V40.15C21.9 30.0708 30.0708 21.9 40.15 21.9H323.65Z"/>
</defs>
</svg>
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
  "mine.unwrapping": "Unwrapping\nthe best brokerage plan for you",
  "demo.shotsLabel": "KYC so far — tap for the next step",
  "demo.personalLabel": "KYC: confirm your personal details",
  "mine.cv.payLabel": "You pay per order",
  "mine.fin.saveEvery": "brokerage on every order",
  "mine.fin.saveEveryBold": "Save {amount}",
  "mine.fin.lemonn": "Lemonn Brokerage",
  "mine.fin.extra": "Extra {share}%",
  "mine.fin.extraOn": "off on your {orders} orders",
  "mine.fin.perOrder": "/ order",
  "mine.fin.saveOf": "You will save brokerage of",
  "mine.fin.howDiscount": "Extra brokerage discount",
  "mine.cv.untilTag": "Until {date}",
  "mine.cv.extraTag": "Extra {share}% Off",
  "mine.cv.extraOrders": "On your next {orders} orders",
  "mine.cv.extraPayPre": "Example: Brokerage pay on",
  "mine.cv.priceLine": "{base} brokerage, {share}% paid by your credits",
  "mine.cv.stepsLine": "{base} − {credit} from credits = {pay}",
  "mine.cv.splitLine": "Your credits pay {credit} of every order",
  "mine.cv.plainLine": "Plus a bonus that pays {share}% of it for you",
  "mine.cv.footCredits": "Your brokerage credits",
  "mine.cv.footPlain": "Brokerage bonus",
  "mine.cv.subSteps": "{amount} after credits",
  "mine.cv.subSplit": "You {pay} + credits {credit}",
  "mine.cv.subPlain": "{amount} with bonus",
  "mine.cv.stripSave": "You save {amount} on every order",
  "mine.cv.stripSplit": "Credits pay {share}% · you save {amount}",
  "mine.cv.stripPlain": "With the bonus you pay just {amount}"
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
/** Credits explained, E (the design's own version, Figma 4394:28028, 10 Dec): ₹10 an order instead of ₹20, and an extra
 *  25% off (₹10 → ₹7.5) on the next 3,000 orders. The comparison under it stays as in Current (₹375 / ₹3.75). */
export const extraPlan = { perOrder: 10, orders: 3000 }
/** The final welcome (Figma 535 savings, 575 credits, 576 the credits ⓘ sheet — 10 Dec). Brokerage savings: ₹10 an
 *  order instead of ₹20. Brokerage credits: ₹10 an order (Lemonn brokerage) and an extra 25% off on the next 3,000 orders
 *  (−₹2.5) → ₹7.5. The comparison is per order (₹20 vs ₹10 / ₹7.5) and the saving over the next 1,000 orders:
 *  ₹10,000 / ₹12,500. */
export const finalPlan = { perOrder: 10, extraShare: 0.25, extraOrders: 3000, compareOrders: 1000 }
/** What the user pays per order on the final welcome, per reward. */
export const finalPay = (free: boolean) => (free ? finalPlan.perOrder : finalPlan.perOrder * (1 - finalPlan.extraShare))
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
import { KycPersonal, KycShots } from './screens/KycDemo'
import { MyDesigns, type CreditsCopy, type GiftLook } from './screens/MyDesigns'
import type { Reward } from './screens/Welcome'

const VERSION = { id: 'version', default: 'v1' }
const REWARD = { id: 'reward', default: 'waiver' } // Brokerage credits first (design ask, 9 Dec)
const REPLAY = { id: 'replay', default: '0' }
const CREDITS = { id: 'creditsCopy', default: 'now' }
const GIFT = { id: 'giftIcon', default: 'lime' }
/** 10 Dec: the final designs (Figma 535 savings, 575 credits, 576 ⓘ) are the default; the earlier coupon (with its
 *  Credits explained versions and gift icons) stays one tap away. */
const COUPON = { id: 'couponLook', default: 'final' }

/** The welcome for the reward picked in the panel (or beside the phone): the final version, V3 from the user's own
 *  designs with the Apple Card folder (9 Dec). The other welcomes (the one built here, D1, D2, V3's other envelopes)
 *  and their settings are archived: their code stays in screens/Welcome.tsx and screens/MyDesigns.tsx. */
function WelcomePage({ go, alone = false }: { go: Go; alone?: boolean }) {
  const reward = useFlowOption('rewards', REWARD.id, REWARD.default) as Reward
  // Replay (settings / beside the phone): each tap stores a new value; the new key plays the welcome again from the start.
  const replay = useFlowOption('rewards', REPLAY.id, REPLAY.default)
  const credits = useFlowOption('rewards', CREDITS.id, CREDITS.default) as CreditsCopy
  const gift = useFlowOption('rewards', GIFT.id, GIFT.default) as GiftLook
  const final = useFlowOption('rewards', COUPON.id, COUPON.default) === 'final'
  return <MyDesigns key={`${reward}-${replay}-${credits}-${gift}-${final}`} design="v3" reward={reward} v3Envelope="folder" credits={credits} gift={gift} final={final} onClose={() => go('rewards-02')} onStart={alone ? () => {} : () => go('rewards-05')} />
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
    { id: REPLAY.id, label: 'Replay welcome', group: 'Welcome reward', picker: 'replay', values: [], default: REPLAY.default, floatOn: ['rewards-01', 'rewards-06'],
      // On a phone: a floating Replay button on the welcome (the CEO link presents it, 9 Dec).
      quickSwitch: { on: ['rewards-01', 'rewards-06'], spot: { side: 'left', y: 0.835 } } },
    {
      id: REWARD.id,
      label: 'Reward',
      group: 'Welcome reward',
      values: [
        { value: 'free', label: 'Brokerage savings' }, // ₹15 an order instead of ₹20
        { value: 'waiver', label: 'Brokerage credits' }, // ₹5 an order + ₹10,000 brokerage credits
      ],
      default: REWARD.default,
      floatOn: ['rewards-01', 'rewards-06'],
      floatPicker: 'dropdown', // the floating filters as dropdowns (8 Dec, the user: they didn't all fit)
      quickSwitch: { on: ['rewards-01', 'rewards-06'], values: [{ value: 'free', label: 'Brokerage savings', short: 'Savings' }, { value: 'waiver', label: 'Brokerage credits', short: 'Credits' }], spot: { side: 'right', y: 0.835 } },
    },
    {
      id: COUPON.id,
      label: 'Coupon',
      group: 'Welcome reward',
      values: [
        { value: 'final', label: 'Final (Figma 535 / 575)' },
        { value: 'earlier', label: 'Earlier versions' },
      ],
      default: COUPON.default,
      floatOn: ['rewards-01', 'rewards-06'],
      floatPicker: 'dropdown',
    },
    {
      id: CREDITS.id,
      label: 'Credits explained',
      group: 'Welcome reward',
      // 10 Dec: "two discounts at once is too much" — ways to explain brokerage credits more simply. Same flow, same coupon
      // and comparison; only what the words and figures lead with changes. Current stays the default.
      values: [
        { value: 'now', label: 'Current' },
        { value: 'price', label: 'A · Final price first' },
        { value: 'steps', label: 'B · The sum' },
        { value: 'split', label: 'C · Who pays what' },
        { value: 'plain', label: 'D · Plain words (bonus)' },
        // 10 Dec: the design's own version (Figma 4394:28028), built exactly: ₹10 per order, and "Extra 25% Off · On your
        // next 3000 orders" with ₹10 → ₹7.5 on the coupon's foot.
        { value: 'extra', label: 'E · Extra 25% off (Figma)' },
      ],
      default: CREDITS.default,
      showIf: { reward: ['waiver'], couponLook: ['earlier'] },
      floatOn: ['rewards-01', 'rewards-06'],
      floatPicker: 'dropdown',
      quickSwitch: { on: ['rewards-01', 'rewards-06'], values: [{ value: 'now', label: 'Current', short: 'Now' }, { value: 'price', label: 'A · Final price first', short: 'A' }, { value: 'steps', label: 'B · The sum', short: 'B' }, { value: 'split', label: 'C · Who pays what', short: 'C' }, { value: 'plain', label: 'D · Plain words (bonus)', short: 'D' }, { value: 'extra', label: 'E · Extra 25% off (Figma)', short: 'E' }], spot: { side: 'right', y: 0.775 } },
    },
    {
      id: GIFT.id,
      label: 'Gift icon',
      group: 'Welcome reward',
      // 10 Dec: "place a gift icon, it can be in 3D" — on E's coupon foot, in Figma's empty square.
      values: [{ value: 'lime', label: '3D gift · Lime' }, { value: 'dark', label: '3D gift · Dark' }, { value: 'white', label: '3D gift · White' }, { value: 'open', label: '3D gift · Open, % coin' }, { value: 'flat', label: 'Flat icon (L3)' }],
      default: GIFT.default,
      showIf: { reward: ['waiver'], couponLook: ['earlier'], creditsCopy: ['extra'] },
      floatOn: ['rewards-01', 'rewards-06'],
      floatPicker: 'dropdown',
      quickSwitch: { on: ['rewards-01', 'rewards-06'], values: [{ value: 'lime', label: '3D gift · Lime', short: 'Lime' }, { value: 'dark', label: '3D gift · Dark', short: 'Dark' }, { value: 'white', label: '3D gift · White', short: 'White' }, { value: 'open', label: '3D gift · Open, % coin', short: 'Open' }, { value: 'flat', label: 'Flat icon (L3)', short: 'Flat' }], spot: { side: 'right', y: 0.715 } },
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
    { id: 'rewards-04', name: 'KYC so far (walkthrough)', figma: '4375:27294', badge: 'new', note: 'Start of the KYC walkthrough (Figma "Customised brokerage triggered just after PAN verification"): the live app\'s KYC so far as nine screenshots, clicked through (a tap anywhere shows the next, instantly) — launch, mobile number, OTP, biometrics, PIN, email, Let\'s start your KYC, PAN found, PAN entered. After the last, a tap opens the playground\'s own Getting your details (kyc-21); a tap there opens the brokerage plan (rewards-01). Name, phone and PAN on the screenshots are the sample user\'s.', render: (go) => <KycShots onDone={() => go('kyc-21')} /> },
    { id: 'rewards-01', name: 'Welcome reward (first login)', figma: '', badge: 'new', note: 'Final version (9 Dec): the user\'s design V3 with the Apple Card folder, for the reward given (setting Reward: ₹0 brokerage · Brokerage credits; on a phone a floating switch, plus Replay). The closed folder rises in with "Unwrapping best brokerage offer for you…" under it, waits ~2 s, opens; the ticket (showing ₹20) comes out to its place, the page comes in, ₹20 is struck and the new price lands. Claim now → the success screen (Figma 4375:27030): the ticket shrinks to the middle with a tick, "Brokerage Plan is active", "Redirecting you to KYC" with a 4 s loader → KYC (kyc-01). See README, My designs.', enter: 'fade', render: (go) => <WelcomePage go={go} /> },
    { id: 'rewards-05', name: 'KYC · Personal details (walkthrough)', figma: '4375:27884', badge: 'new', note: 'Where "Redirecting you to KYC" lands: the next KYC screen, Confirm details (Personal details), as a screenshot that scrolls. The walkthrough ends here.', render: () => <KycPersonal /> },
    { id: 'rewards-06', stateOf: 'rewards-01', name: 'Brokerage plan · designs only (share link)', figma: '', badge: 'new', note: 'The brokerage plan on its own, for sharing the designs: the Apple Card folder unwrapping → the plan → Claim now → the success screen, where it stays (the loader fills, nothing opens). Replay and the Savings / Credits switch float beside it (and on a phone).', render: (go) => <WelcomePage go={go} alone /> },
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

### `src/flows/rewards/screens/KycDemo.module.css`

```css
/* The KYC walkthrough's screenshots (screens/KycDemo.tsx). */

/* rewards-04: the screenshots fill the space between the status bar and the navigation bar. */
.shots {
  position: absolute;
  inset: 0;
  overflow: hidden;
  cursor: pointer;
  background: var(--l3-surface-default);
}

.shot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

/* Only the current one shows; the switch is instant (no swipe). */
.shot:not([data-shown]) {
  visibility: hidden;
}

/* rewards-05: Personal details, the full screenshot, scrolling. */
.page {
  display: block;
  width: 100%;
  height: auto;
}
```

### `src/flows/rewards/screens/KycDemo.tsx`

```tsx
// The KYC around the brokerage plan, for a walkthrough (Figma "Customised brokerage triggered just after PAN
// verification", node 4375:27294), clicked through page by page: the live app's KYC so far as screenshots (rewards-04)
// → the playground's own "Getting your details" (kyc-21, animated) → the brokerage plan (rewards-01) → after "Redirecting
// you to KYC", the next KYC screen, Personal details, as a screenshot (rewards-05) — where the walkthrough ends.
// The screenshots are the user's recording; the name, phone number and PAN on them are replaced with the prototype's
// sample user (shared/data/user.ts), and the phone's own status and navigation bars are cropped (the mockup draws them).
import { useState } from 'react'
import { Screen } from '../../../shared/ui/Screen'
import { t } from '../copy'
import styles from './KycDemo.module.css'
import shot1 from '../assets/kyc-demo/kyc-1.jpg'
import shot2 from '../assets/kyc-demo/kyc-2.jpg'
import shot3 from '../assets/kyc-demo/kyc-3.jpg'
import shot4 from '../assets/kyc-demo/kyc-4.jpg'
import shot5 from '../assets/kyc-demo/kyc-5.jpg'
import shot6 from '../assets/kyc-demo/kyc-6.jpg'
import shot7 from '../assets/kyc-demo/kyc-7.jpg'
import shot8 from '../assets/kyc-demo/kyc-8.jpg'
import shot9 from '../assets/kyc-demo/kyc-9.jpg'
import personal from '../assets/kyc-demo/personal.jpg'

/** Launch, mobile number, OTP, biometrics, PIN, email, "Let's start your KYC", PAN found, PAN entered. */
const SHOTS = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9]

/** rewards-04 · The KYC so far, as screenshots, clicked through: a tap anywhere shows the next one (it switches
 *  instantly, no swipe); after the last (PAN entered, Submit) a tap goes on to "Getting your details". */
export function KycShots({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0)
  const next = () => (i < SHOTS.length - 1 ? setI(i + 1) : onDone())
  return (
    <Screen>
      <div className={styles.shots} aria-label={t('demo.shotsLabel')} role="button" tabIndex={0} onClick={next}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next() } }}>
        {/* All nine are loaded up front (stacked); a tap shows the next one instantly — no swipe (design ask, 9 Dec). */}
        {SHOTS.map((src, k) => <img key={src} className={styles.shot} data-shown={k === i ? '' : undefined} src={src} alt="" decoding="sync" />)}
      </div>
    </Screen>
  )
}

/** rewards-05 · The next KYC screen after the brokerage plan: Personal details (Confirm details), a screenshot that
 *  scrolls. The walkthrough ends here. */
export function KycPersonal() {
  return (
    <Screen>
      <img className={styles.page} src={personal} alt={t('demo.personalLabel')} />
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

.card .col {
  gap: var(--l3-spacing-10, 10px); /* both rewards: total, then the price per order under it */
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
  0% { opacity: 0; transform: translate(calc((var(--px, 24) - var(--wx)) * var(--u)), calc(var(--wy, -27) * var(--u))) scale(var(--ws, 2.4)); }
  12% { opacity: 1; transform: translate(calc((var(--px, 24) - var(--wx)) * var(--u)), calc(var(--wy, -27) * var(--u))) scale(var(--ws, 2.4)); animation-timing-function: var(--l3-motion-easing-standard); }
  52% { opacity: 1; transform: translate(calc((var(--px, 24) - var(--wx)) * var(--u)), calc(var(--wy, -27) * var(--u))) scale(var(--ws, 2.4)); animation-timing-function: cubic-bezier(0.5, 0, 0.2, 1); }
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
  from { opacity: 1; transform: translate(calc((var(--px, 24) - var(--wx)) * var(--u)), calc(var(--wy, -27) * var(--u))) scale(var(--ws, 2.4)); }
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

/* ---- Credits explained E (Figma 4394:28028): the wider, lower ticket, 320 × 171 — the whole content width ----
   Positions in Figma pixels of that box × --u (100cqi / 320). */
.ticketWrap[data-shape='wide'] {
  width: 100%;
  aspect-ratio: 320 / 171;
}

.ticketWrap[data-shape='wide'] .tilt3d {
  --u: calc(100cqi / 320);
}

.ticketWrap[data-shape='wide'] .ticketArt {
  inset: -12.81% -6.84%;
  width: 113.69%;
  height: 125.61%;
}

.ticketWrap[data-shape='wide'] .tLabel {
  left: calc(20 * var(--u));
  top: calc(20 * var(--u));
}

.ticketWrap[data-shape='wide'] .ticket .tTag.tTag {
  right: calc(20 * var(--u));
  top: calc(19 * var(--u));
}

.ticketWrap[data-shape='wide'] .tBig {
  left: calc(20 * var(--u));
  top: calc(36 * var(--u));
}

.ticketWrap[data-shape='wide'] .tWas {
  top: calc(65 * var(--u));
  --px: 20; /* the price's left here, where ₹20 starts */
}

/* Figma Line 1734: the dashed rule, 280 wide (2 on, 4 off, charcoal at 20 %). */
.tDash {
  left: calc(20 * var(--u));
  top: calc(105.6 * var(--u));
  width: calc(280 * var(--u));
  height: 1px;
  max-width: none;
  transform-origin: left;
  animation: grow 600ms 1050ms var(--ease-out) both;
}

/* The foot: a 32 square (white at 50 %, as in Figma), then "Extra 25% Off" over "On your next 3000 orders". */
.tExtra {
  left: calc(20 * var(--u));
  top: calc(120 * var(--u));
  display: flex;
  align-items: center;
  gap: calc(8 * var(--u));
  animation: riseIn 500ms 1150ms var(--ease-out) both;
}

.tExtraArt {
  flex: none;
  width: calc(32 * var(--u));
  height: calc(32 * var(--u));
  border-radius: calc(4 * var(--u));
  background: color-mix(in srgb, var(--l3-base-neutral-white-base) 50%, transparent);
}

/* The gift in it (design ask, 10 Dec): a 3D box a little bigger than the square, so it sits proud of it; it pops in as the
   foot rises, then wiggles now and then. */
.tExtraArt {
  display: grid;
  place-items: center;
  overflow: visible;
  color: var(--l3-base-hue-brand-lemonn-900);
}

.tGift {
  width: calc(36 * var(--u));
  height: calc(36 * var(--u));
  max-width: none;
  margin-top: calc(-4 * var(--u));
  filter: drop-shadow(0 calc(1 * var(--u)) calc(1.5 * var(--u)) color-mix(in srgb, var(--l3-base-hue-brand-lemonn-900) 35%, transparent));
  transform-origin: 50% 85%;
  animation:
    pop 500ms 1300ms var(--spring) both,
    giftWiggle 3200ms 2600ms ease-in-out infinite;
}

.tExtraArt[data-gift='flat'] :global(svg),
.tExtraArt[data-gift='flat'] > * {
  animation: pop 500ms 1300ms var(--spring) both;
}

@keyframes giftWiggle {
  0%, 70%, 100% { rotate: 0deg; translate: 0 0; }
  75% { rotate: -8deg; translate: 0 calc(-2 * var(--u)); }
  82% { rotate: 7deg; translate: 0 calc(-2 * var(--u)); }
  89% { rotate: -4deg; translate: 0 0; }
  95% { rotate: 2deg; }
}

@media (prefers-reduced-motion: reduce) {
  .tGift { animation: none; }
}

.tExtraText {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: calc(4 * var(--u));
  font: var(--l3-text-label-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
}

/* Figma "L3: Tags" at 91.25 %: 15 high, 3.65 + 1.825 each side, 9.125 type on 10.95, the dark lime. */
.ticket .tExtraTag.tExtraTag {
  --tag-height: calc(15 * var(--u));
  --tag-padding-inline: calc(3.65 * var(--u));
  --tag-label-padding: calc(1.825 * var(--u));
  display: inline-flex;
  align-items: center;
  height: calc(15 * var(--u));
  min-height: 0;
  width: max-content;
  max-width: none;
  border-radius: var(--l3-radius-full);
  background: var(--l3-base-hue-brand-lemonn-900);
  color: var(--l3-base-neutral-white-base);
  text-shadow: none;
}

.ticket .tExtraTag.tExtraTag span {
  font-size: calc(9.125 * var(--u));
  line-height: calc(10.95 * var(--u));
  white-space: nowrap;
}

/* ₹10 struck, then ₹7.5 — on the foot's right, 20 in from the edge. */
.tExtraPrice {
  right: calc(20 * var(--u));
  top: calc(135 * var(--u));
  display: flex;
  align-items: baseline;
  gap: calc(3 * var(--u));
  animation: riseIn 500ms 1250ms var(--ease-out) both;
}

.tExtraPrice strong {
  font: var(--l3-text-heading-16);
  font-size: calc(16 * var(--u));
  line-height: calc(22 * var(--u));
}

.tExtraWas {
  position: relative;
  font: var(--l3-text-heading-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
  opacity: 0.8;
}

.tExtraWas img {
  position: absolute;
  left: 0;
  top: 50%;
  width: calc(24 * var(--u));
  height: auto;
  max-width: none;
  rotate: -14deg;
}

/* ---- The final welcome (Figma 535 savings, 575 credits — 10 Dec) ----
   Its own ticket per reward, 320 wide (the whole content width): 156 high (savings) / 184 (credits). Positions in Figma
   pixels of that box × --u (100cqi / 320). */
.ticketWrap[data-shape='final'] {
  width: 100%;
  aspect-ratio: 320 / 184;
}

.ticketWrap[data-shape='final'][data-reward='free'] {
  aspect-ratio: 320 / 156;
}

.ticketWrap[data-shape='final'] .tilt3d {
  --u: calc(100cqi / 320);
}

.ticketWrap[data-shape='final'] .ticketArt {
  inset: -11.9% -6.84%;
  width: 113.69%;
  height: 123.8%;
}

.ticketWrap[data-shape='final'][data-reward='free'] .ticketArt {
  inset: -14.04% -6.84%;
  height: 128.08%;
}

.ticketWrap[data-shape='final'] .tLabel {
  left: calc(20 * var(--u));
  top: calc(20 * var(--u));
}

/* "Valid till 31st Mar’27": Figma's lime 800 pill, 18 from the top, 20 from the right. */
.ticketWrap[data-shape='final'] .ticket .tTag.tTag {
  right: calc(20 * var(--u));
  top: calc(18 * var(--u));
  background: var(--l3-base-hue-brand-lemonn-800);
}

/* The price: 40 on 48 (Figma), 44 from the top. */
.ticketWrap[data-shape='final'] .tBig {
  left: calc(20 * var(--u));
  top: calc(44 * var(--u));
  font-size: calc(40 * var(--u));
  line-height: calc(48 * var(--u));
}

/* ₹20 struck, at 70 %: 62 from the top; it starts at the price's place (20 from the left). */
.ticketWrap[data-shape='final'] .tWas {
  --px: 20;
  --ws: 2; /* the price is 40 here (48 before): ₹20 starts at its size and place */
  --wy: -20;
  top: calc(62 * var(--u));
}

.ticketWrap[data-shape='final'] .tDash {
  top: calc(103.6 * var(--u));
}

/* Under the rule: one row (savings) or two, 8 apart (credits) — a 16 icon, 4 gap, the text; the amount on the right. */
.fRows {
  left: calc(20 * var(--u));
  right: calc(20 * var(--u));
  top: calc(120 * var(--u));
  display: flex;
  flex-direction: column;
  gap: calc(8 * var(--u));
  text-shadow: none;
  animation: riseIn 500ms 1150ms var(--ease-out) both;
}

.fRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: calc(20 * var(--u));
}

.fRowLabel {
  display: flex;
  align-items: center;
  gap: calc(4 * var(--u));
  font: var(--l3-text-label-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
}

.fRowLabel img {
  width: calc(16 * var(--u));
  height: calc(16 * var(--u));
  flex: none;
}

.fRowLabel strong {
  font: var(--l3-text-heading-12);
  font-size: calc(12 * var(--u));
  line-height: calc(16 * var(--u));
}

.fRowValue {
  font: var(--l3-text-heading-14);
  font-size: calc(14 * var(--u));
  line-height: calc(20 * var(--u));
}

/* The final comparison: per order — the figure (Heading 20) and "/ order" (Label 12) on one line, 2 apart. */
.finFig {
  display: inline-flex;
  align-items: baseline;
  gap: var(--l3-spacing-02, 2px);
}

.card[data-final] .col[data-side='others'] .colFig strong {
  font-weight: var(--l3-text-heading-20-weight); /* Figma 535 / 575: both figures Bold */
}

.card[data-final] .col[data-side='others'] {
  gap: var(--l3-spacing-08);
}

/* The ⓘ sheet's "Extra brokerage discount" with Figma's green 25% tag (Heading 10 white on the tag art). */
.howExtra {
  display: inline-flex;
  align-items: center;
  gap: var(--l3-spacing-04);
}

.howTag {
  display: inline-block;
  padding: 1px calc(var(--l3-spacing-08) + 1px) 1px var(--l3-spacing-04);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font: var(--l3-text-heading-10);
  color: var(--l3-content-inverted);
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
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Icon } from '@l3/components/Icon'
import { Tag } from '@l3/components/Tag'
import { MaskIcon } from '@l3/components/MaskIcon'
import { ProgressBar } from '@l3/components/ProgressBar'
import { msCheck, msCheckCircleFill, msInfo, msPercentDiscountFill, msRedeem } from '@l3/icons/material'
import { Screen } from '../../../shared/ui/Screen'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import { BROKERAGE, extraPlan, finalPay, finalPlan, creditPerOrder, creditPlan, creditSaveShown, creditYouPay, freeOrders, offerPerOrder, savingsPlan } from '../data'
import { useCount } from './useCount'
import styles from './MyDesigns.module.css'
import ticketArt from '../assets/mine/ticket.svg'
import ticketShape from '../assets/mine/ticket-shape.svg'
import ticketEdge from '../assets/mine/ticket-edge.svg'
// E · "Extra 25% off" (the design's own version, Figma 4394:28028): a wider, lower ticket, 320 × 171.
import ticketWideArt from '../assets/mine/ticket-wide.svg'
import ticketWideShape from '../assets/mine/ticket-wide-shape.svg'
import ticketWideEdge from '../assets/mine/ticket-wide-edge.svg'
import ticketDash from '../assets/mine/ticket-dash.svg'
import giftLime from '../assets/gift/gift-lime.svg'
// The final welcome (Figma 535 / 575, 10 Dec): its own ticket per reward (320 × 156 savings, 320 × 184 credits).
import finSavingsArt from '../assets/final/ticket-savings.svg'
import finSavingsShape from '../assets/final/shape-savings.svg'
import finSavingsEdge from '../assets/final/edge-savings.svg'
import finCreditsArt from '../assets/final/ticket-credits.svg'
import finCreditsShape from '../assets/final/shape-credits.svg'
import finCreditsEdge from '../assets/final/edge-credits.svg'
import finRupee from '../assets/final/icon-rupee.svg'
import finPercent from '../assets/final/icon-percent.svg'
import finStrike from '../assets/final/strike.svg'
import finTag from '../assets/final/tag-25.svg'
import giftDark from '../assets/gift/gift-dark.svg'
import giftWhite from '../assets/gift/gift-white.svg'
import giftOpen from '../assets/gift/gift-open.svg'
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
/** How brokerage credits are explained (setting "Credits explained", 10 Dec — "selling two discounts at once is too
 *  much"). `now` = the current design, untouched. The others keep the coupon and the comparison and change only what
 *  the words and figures lead with:
 *  price — A · the final price first: "You pay per order ₹3.75", how it's made on the line under it;
 *  steps — B · the sum: ₹5, then "₹5 − ₹1.25 from credits = ₹3.75";
 *  split — C · who pays what: you pay ₹3.75, your credits pay ₹1.25;
 *  plain — D · plain words: the credits are a "bonus" that pays 25% of each order for you.
 *  A–D use the exact saving, ₹16.25 an order (₹20 − ₹3.75), where the current design shows Figma's ₹17.5. */
export type CreditsCopy = 'now' | 'price' | 'steps' | 'split' | 'plain' | 'extra'
/** E's gift on the coupon's foot (design ask, 10 Dec: "place a gift icon, it can be in 3D"), in place of Figma's empty
 *  square: 3D gift boxes in the ticket's colours, an open one with a % coin, or L3's flat Redeem icon. */
export type GiftLook = 'lime' | 'dark' | 'white' | 'open' | 'flat'
const GIFTS: Record<Exclude<GiftLook, 'flat'>, string> = { lime: giftLime, dark: giftDark, white: giftWhite, open: giftOpen }
type Props = { design: Design; reward: Reward; v3Envelope?: V3Envelope; credits?: CreditsCopy; gift?: GiftLook; final?: boolean; onClose: () => void; onStart: () => void }

/** Splits a copy string around marked values so they can be set in bold: fill(t(key, { a: '\u0001' }), [x]). */
const fill = (text: string, values: ReactNode[]) => text.split('\u0001').flatMap((part, i) => (i ? [<strong key={i}>{values[i - 1]}</strong>, part] : [part]))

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
function Ticket({ reward, credits = 'now', gift = 'lime', final = false }: { reward: Reward; credits?: CreditsCopy; gift?: GiftLook; final?: boolean }) {
  const free = reward === 'free'
  if (final) return <FinalTicket reward={reward} />
  const cv = free ? 'now' : credits
  // E (Figma 4394:28028): ₹10 instead of ₹20, and on the foot "Extra 25% Off · On your next 3000 orders", ₹10 → ₹7.5.
  const wide = cv === 'extra'
  const price = free ? offerPerOrder : cv === 'price' ? creditYouPay : wide ? extraPlan.perOrder : creditPlan.perOrder
  const M = '\u0001'
  const share = creditPlan.creditShare * 100
  const shape = wide ? ticketWideShape : ticketShape
  // Quoted: the shape's data URL has parentheses in it (an unquoted url() breaks on them and the mask is lost).
  const mask = { maskImage: `url("${shape}")`, WebkitMaskImage: `url("${shape}")` }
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
    <div className={styles.ticketWrap} data-reward={reward} data-shape={wide ? 'wide' : undefined}>
      <div className={styles.tilt3d} onPointerMove={tilt} onPointerLeave={untilt} onPointerCancel={untilt}>
        {/* The soft shadow, cast by the card's shape (blurred on its own layer, so the card itself stays sharp). */}
        <span className={styles.tShadow} aria-hidden="true"><span className={styles.tShadowShape} style={mask} /></span>
        {EDGES.map((i) => <img key={i} className={styles.tEdge} src={wide ? ticketWideEdge : ticketEdge} alt="" aria-hidden="true" style={v({ '--i': i })} />)}
        <img className={styles.ticketArt} src={wide ? ticketWideArt : ticketArt} alt="" aria-hidden="true" />
        {/* Light on the face, clipped to its notched shape: the slow shimmer, the pointer's shine, the one-off sheen. */}
        <span className={styles.tFx} style={mask} aria-hidden="true">
          <span className={styles.holo} />
          <span className={styles.shine} />
          <span className={styles.sheen} />
        </span>
        <div className={styles.ticket}>
          <span className={styles.tLabel}>{cv === 'price' ? t('mine.cv.payLabel') : t('mine.perOrderLabel')}</span>
          {free
            ? <Tag size="sm" className={`${styles.tTag} ${styles.tOffer}`} iconLeft={<img className={styles.tBadge} src={offerBadge} alt="" />}>{t('mine.offerTag')}</Tag>
            : <Tag size="sm" className={styles.tTag}>{t(wide ? 'mine.cv.untilTag' : 'mine.validTag', { date: creditPlan.validTillShort })}</Tag>}
          {/* ₹20 first, full size where the new price goes; struck through; it shrinks to its place; the price lands. */}
          <span className={styles.tWas} style={v({ '--wx': free || wide ? 108 : cv === 'price' ? 157 : 87 })}>
            {money2(BROKERAGE.others)}
            <img className={styles.tStrike} src={strike} alt="" aria-hidden="true" />
          </span>
          <strong className={styles.tBig}>{money2(price)}</strong>
          {wide ? <>
            <img className={styles.tDash} src={ticketDash} alt="" aria-hidden="true" />
            <span className={styles.tExtra}>
              <span className={styles.tExtraArt} data-gift={gift} aria-hidden="true">
                {gift === 'flat' ? <Icon icon={msRedeem} size={20} /> : <img className={styles.tGift} src={GIFTS[gift]} alt="" />}
              </span>
              <span className={styles.tExtraText}>
                <Tag size="sm" className={styles.tExtraTag}>{t('mine.cv.extraTag', { share })}</Tag>
                <span>{t('mine.cv.extraOrders', { orders: extraPlan.orders })}</span>
              </span>
            </span>
            <span className={styles.tExtraPrice}>
              <span className={styles.tExtraWas}>{money2(extraPlan.perOrder)}<img src={strike} alt="" aria-hidden="true" /></span>
              <strong>{money2(extraPlan.perOrder * (1 - creditPlan.creditShare))}</strong>
            </span>
          </> : <>
          <span className={styles.tLine}>
            {free ? t('mine.saveEvery', { amount: money2(BROKERAGE.others - offerPerOrder) })
              : cv === 'price' ? t('mine.cv.priceLine', { base: money2(creditPlan.perOrder), share })
              : cv === 'steps' ? fill(t('mine.cv.stepsLine', { base: M, credit: M, pay: M }), [money2(creditPlan.perOrder), money2(creditPerOrder), money2(creditYouPay)])
              : cv === 'split' ? fill(t('mine.cv.splitLine', { credit: M }), [money2(creditPerOrder)])
              : cv === 'plain' ? t('mine.cv.plainLine', { share })
              : t('mine.creditLine', { share })}
          </span>
          <span className={styles.tRule} aria-hidden="true" />
          {free
            ? <span className={styles.tFoot}>{t('mine.validTag', { date: freeOrders.validTill })}</span>
            : <>
                <span className={styles.tFoot}>{cv === 'plain' ? t('mine.cv.footPlain') : cv === 'steps' || cv === 'split' ? t('mine.cv.footCredits') : t('mine.creditsIncluded')}</span>
                <strong className={styles.tFootAmount}>{money2(creditPlan.credits)}</strong>
              </>}
          </>}
        </div>
      </div>
      <Confetti />
      <DoneTick />
    </div>
  )
}

/** The final ticket (Figma 535 savings / 575 credits, 10 Dec). Same 3D body, light, shimmer and animation as the ticket
 *  above, in the final layout: "Brokerage per order", the price (₹10 / ₹7.5) with ₹20 struck, "Valid till 31st Mar’27",
 *  a dashed rule and, under it, savings: "Save ₹10 brokerage on every order"; credits: "Lemonn Brokerage ₹10" and
 *  "Extra 25% off on your 3000 orders −₹2.5". Positions in Figma pixels × --u (100cqi / 320). */
function FinalTicket({ reward }: { reward: Reward }) {
  const free = reward === 'free'
  const art = free ? finSavingsArt : finCreditsArt
  const shape = free ? finSavingsShape : finCreditsShape
  const edge = free ? finSavingsEdge : finCreditsEdge
  const mask = { maskImage: `url("${shape}")`, WebkitMaskImage: `url("${shape}")` }
  const share = finalPlan.extraShare * 100
  const shine = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  const unshine = (e: ReactPointerEvent<HTMLDivElement>) => { for (const k of ['--mx', '--my']) e.currentTarget.style.removeProperty(k) }
  return (
    <div className={styles.ticketWrap} data-reward={reward} data-shape="final">
      <div className={styles.tilt3d} onPointerMove={shine} onPointerLeave={unshine} onPointerCancel={unshine}>
        <span className={styles.tShadow} aria-hidden="true"><span className={styles.tShadowShape} style={mask} /></span>
        {EDGES.map((i) => <img key={i} className={styles.tEdge} src={edge} alt="" aria-hidden="true" style={v({ '--i': i })} />)}
        <img className={styles.ticketArt} src={art} alt="" aria-hidden="true" />
        <span className={styles.tFx} style={mask} aria-hidden="true">
          <span className={styles.holo} />
          <span className={styles.shine} />
          <span className={styles.sheen} />
        </span>
        <div className={styles.ticket}>
          <span className={styles.tLabel}>{t('mine.perOrderLabel')}</span>
          <Tag size="sm" className={styles.tTag}>{t('mine.validTag', { date: creditPlan.validTillShort })}</Tag>
          <span className={styles.tWas} style={v({ '--wx': free ? 97 : 107 })}>
            {money2(BROKERAGE.others)}
            <img className={styles.tStrike} src={finStrike} alt="" aria-hidden="true" />
          </span>
          <strong className={styles.tBig}>{money2(finalPay(free))}</strong>
          <img className={styles.tDash} src={ticketDash} alt="" aria-hidden="true" />
          <span className={styles.fRows}>
            {free
              ? <span className={styles.fRow}>
                  <span className={styles.fRowLabel}><img src={finRupee} alt="" aria-hidden="true" /><span><strong>{t('mine.fin.saveEveryBold', { amount: money2(BROKERAGE.others - finalPlan.perOrder) })}</strong> {t('mine.fin.saveEvery')}</span></span>
                </span>
              : <>
                  <span className={styles.fRow}>
                    <span className={styles.fRowLabel}><img src={finRupee} alt="" aria-hidden="true" /><span>{t('mine.fin.lemonn')}</span></span>
                    <strong className={styles.fRowValue}>{money2(finalPlan.perOrder)}</strong>
                  </span>
                  <span className={styles.fRow}>
                    <span className={styles.fRowLabel}><img src={finPercent} alt="" aria-hidden="true" /><span><strong>{t('mine.fin.extra', { share })}</strong> {t('mine.fin.extraOn', { orders: finalPlan.extraOrders })}</span></span>
                    <strong className={styles.fRowValue}>-{money2(finalPlan.perOrder * finalPlan.extraShare)}</strong>
                  </span>
                </>}
          </span>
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
function HowSheet({ reward, final = false, onClose }: { reward: Reward; final?: boolean; onClose: () => void }) {
  const free = reward === 'free'
  // Final (Figma 576): Lemonn ₹10, the extra 25% −₹2.5 (credits only), net ₹7.5 / ₹10.
  const lemonn = final ? finalPlan.perOrder : free ? offerPerOrder : creditPlan.perOrder
  const net = final ? finalPay(free) : free ? offerPerOrder : creditYouPay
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
        {!free && final && <>
          <div className={styles.howRow}>
            <span className={styles.howExtra}>
              {t('mine.fin.howDiscount')}
              <span className={styles.howTag} style={{ backgroundImage: `url("${finTag}")` }}>{finalPlan.extraShare * 100}%</span>
            </span>
            <strong className={styles.howOff}>-{money2(finalPlan.perOrder * finalPlan.extraShare)}</strong>
          </div>
          <span className={styles.howRule} aria-hidden="true" />
        </>}
        {!free && !final && <>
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
/** The final comparison (Figma 535 / 575, 10 Dec): "Brokerage you pay on next 1,000 orders", per order — other brokers
 *  ₹20 / order vs Lemonn ₹10 / order (savings) or ₹7.5 / order (credits) — and "You will save brokerage of ₹10,000"
 *  / "₹12,500" (the saving per order over those 1,000 orders), with the ⓘ. Counts in as the other card does. */
function FinalCompare({ reward, onHow }: { reward: Reward; onHow: () => void }) {
  const free = reward === 'free'
  const orders = finalPlan.compareOrders
  const pay = finalPay(free)
  // Whole rupees for other brokers; Lemonn in ₹0.5 steps, so it counts ₹20 → ₹7.5 without odd paise on the way.
  const others = useCount(BROKERAGE.others, { delay: LANDED + 300, ms: 700, run: 1 })
  const lemonn = useCount(pay * 2, { from: BROKERAGE.others * 2, delay: LANDED + 500, ms: 900, run: 1 }) / 2
  const saved = useCount((BROKERAGE.others - pay) * orders, { delay: LANDED + 900, ms: 800, run: 1 })
  const col = (side: 'lemonn' | 'others') => (
    <div className={styles.col} data-side={side}>
      <span className={styles.colName}>{side === 'lemonn' ? t('compare.lemonn') : t('compare.others')}</span>
      <span className={`${styles.colFig} ${styles.finFig}`}>
        <strong>{money2(side === 'lemonn' ? lemonn : others)}</strong>
        <span className={styles.per}>{t('mine.fin.perOrder')}</span>
      </span>
    </div>
  )
  return (
    <section className={styles.compare}>
      <p className={styles.payTitle}>
        {t('mine.payPre')}{' '}
        <strong className={styles.payOrders}>
          {t('mine.titleOrders', { orders: orders.toLocaleString('en-IN') })}
          <img className={styles.squiggle} src={squiggle} alt="" aria-hidden="true" />
        </strong>
      </p>
      <div className={styles.card} data-design="dark" data-reward={reward} data-final="">
        <div className={styles.cols}>
          {col('others')}
          <span className={styles.colRule} aria-hidden="true" />
          {col('lemonn')}
        </div>
        <div className={styles.strip} data-notch="end">
          <img className={styles.money} src={money} alt="" aria-hidden="true" />
          <span className={styles.stripText}>{t('mine.fin.saveOf')} <strong className={styles.win}>{money2(saved)}</strong></span>
          <Button variant="ghost" size="sm" className={styles.info} onClick={onHow} aria-label={t('mine.howOpen')} iconLeft={<Icon icon={msInfo} size={16} />} />
        </div>
      </div>
    </section>
  )
}

function Compare({ design, reward, credits = 'now', onHow }: { design: Look; reward: Reward; credits?: CreditsCopy; onHow: () => void }) {
  const free = reward === 'free'
  // E (Figma 4394:28028) keeps the current comparison as it is: ₹2,000 vs ₹375, "You will save ₹17.5 per order".
  const cv = free || credits === 'extra' ? 'now' : credits
  const M = '\u0001'
  const plan = savingsPlan.free
  const orders = plan.orders
  // Both rewards show the same card (design ask, 9 Dec): the next 100 orders' totals with the price per order under
  // each, other brokers first in D1. Savings: ₹2,000 vs ₹1,500 (₹15 an order) — ₹500 saved; credits: ₹2,000 vs ₹375.
  const lemonnFirst = design !== 'dark'
  const perLemonn = free ? offerPerOrder : creditYouPay
  const othersTo = BROKERAGE.others * orders
  const lemonnTo = perLemonn * orders
  const others = useCount(othersTo, { delay: LANDED + 300, ms: 700, run: 1 })
  const lemonn = useCount(lemonnTo, { from: othersTo, delay: LANDED + 500, ms: 900, run: 1 })
  const savedTo = free ? (BROKERAGE.others - offerPerOrder) * orders : cv === 'plain' ? creditYouPay : cv !== 'now' ? BROKERAGE.others - creditYouPay : creditSaveShown
  // Counts in paise so ₹17.5 lands on its paise.
  const saved = useCount(savedTo * 100, { delay: LANDED + 900, ms: 800, run: 1 }) / 100
  const col = (side: 'lemonn' | 'others') => (
    <div className={styles.col} data-side={side}>
      <span className={styles.colName}>{side === 'lemonn' ? t('compare.lemonn') : t('compare.others')}</span>
      <span className={styles.colFig}>
        <strong>{money2(side === 'lemonn' ? lemonn : others)}</strong>
      </span>
      <span className={styles.colSub}>
        {side === 'others' || cv === 'now' || cv === 'price' ? t('mine.perOrderSub', { amount: money2(side === 'lemonn' ? perLemonn : BROKERAGE.others) })
          : cv === 'steps' ? t('mine.cv.subSteps', { amount: money2(creditYouPay) })
          : cv === 'split' ? t('mine.cv.subSplit', { pay: money2(creditYouPay), credit: money2(creditPerOrder) })
          : t('mine.cv.subPlain', { amount: money2(creditYouPay) })}
      </span>
    </div>
  )
  return (
    <section className={styles.compare}>
      <p className={styles.payTitle}>
        {t(credits === 'extra' && !free ? 'mine.cv.extraPayPre' : 'mine.payPre')}{' '}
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
            {cv === 'now'
              ? <>{t('mine.youSave')} <strong className={styles.win}>{money2(saved)}</strong> {free ? t('mine.brokerage') : t('mine.perOrderSave')}</>
              : (() => {
                  const [pre, post] = t(cv === 'split' ? 'mine.cv.stripSplit' : cv === 'plain' ? 'mine.cv.stripPlain' : 'mine.cv.stripSave', { amount: M, share: creditPlan.creditShare * 100 }).split(M)
                  return <>{pre}<strong className={styles.win}>{money2(saved)}</strong>{post}</>
                })()}
          </span>
          <Button variant="ghost" size="sm" className={styles.info} onClick={onHow} aria-label={t('mine.howOpen')} iconLeft={<Icon icon={msInfo} size={16} />} />
        </div>
      </div>
    </section>
  )
}

export function MyDesigns({ design, reward, v3Envelope = 'black', credits = 'now', gift = 'lime', final = false, onClose, onStart }: Props) {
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
      // The final ticket is the full content width (the earlier one 91.25 %), so it starts smaller, well inside the
      // folder (design ask, 10 Dec: "the coupon is big inside the folder"), and grows to full size on its way up.
      v3Envelope === 'folder' ? { translate: `0 calc(${dy}px + 3%)`, scale: final ? 0.66 : 0.72 } : { translate: `0 calc(${dy}px + 12%)`, scale: 0.8 },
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
      sheet={how ? <HowSheet reward={reward} final={final} onClose={() => setHow(false)} /> : undefined}
    >
      <div ref={pageRef} className={styles.page} data-design={look} data-reward={reward} data-claimed={claimed || undefined} data-done={(claimed && intro) || undefined} data-intro={intro ? v3Envelope : undefined}
        data-status-content={dark && !claimed && !opening ? 'inverted' : undefined}>
        <span data-edge-to-edge="" hidden />
        {dark ? (
          <p className={styles.eyebrow}>
            <img className={styles.star} src={star} alt="" aria-hidden="true" />
            {reward === 'free' && !final ? t('mine.eyebrowFree') : t('mine.eyebrowWaiver')}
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
          <Ticket reward={reward} credits={credits} gift={gift} final={final} />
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
        {!opening && (final ? <FinalCompare reward={reward} onHow={() => setHow(true)} /> : <Compare design={look} reward={reward} credits={credits} onHow={() => setHow(true)} />)}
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
/** Brokerage credits left for a user who has been trading (sample): the ₹5,000 waiver less ₹1,740 saved (348 orders, 25% of ₹20 each). The wallet's
 *  Brokerage credits row (prod wallet_card_balance_breakdown_section, 10 Dec). */
export const CREDITS_LEFT_TRADING = 3260
/** Credits take 25% off each order's brokerage (the reward ticket's "25% brokerage off on every order"; prod applies the
 *  highest % discount first). */
export const CREDITS_DISCOUNT = 25
/** When the credits expire (sample: prod reads brokerageCreditsExpiryDate from the backend; it sets no fixed period). */
export const CREDITS_VALID_TILL = '9 Mar 2027'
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
/** All pledged (User status → Stock pledge): the collateral the pledged holdings give (prod collateralBalance, sample). */
export const PLEDGED_BALANCE = 18_450.6
/** Open MTF positions (User status → Open MTF positions): what Lemonn funds (prod totalLeverage, sample). */
export const MTF_FUNDED = 1_24_500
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

### `src/shared/padMarket.ts`

```ts
// Which market the order pad opens in (23 Nov, the user's call). One pad (us-stocks/screens/trade/OrderPadV2), two
// markets: Indian (₹, NSE / BSE, leverage, TP / SL + trailing) and US ($, stop loss only). The page the user leaves from
// decides: a US stock / ETF / order opens the US pad, an Indian stock page the Indian pad. The prototype's "Order pad"
// setting (US Stocks flow, Trade) shows what was picked last and can still flip it; opened straight from the screen
// list, the pad shows that setting (Indian by default).
// In the app there is no setting: the pad takes the market of the instrument it was opened for.
import { setFlowOption, useFlowOption } from './prototype'

export type PadMarket = 'india' | 'us'

/** The "Order pad" flow option this sets (read by usePadVersion in us-stocks/screens/trade/version.ts). */
export const PAD_MARKET_OPTION = { flow: 'us-stocks', id: 'padVersion', default: 'india' as PadMarket }

/** The preview's order pad screens (registered by the US Stocks flow), so shared settings can tell a pad from other screens. */
export const ORDER_PAD_SCREENS = new Set<string>()
export const registerOrderPadScreens = (ids: string[]) => ids.forEach((id) => ORDER_PAD_SCREENS.add(id))

/** The market the order pad shows now. */
export const usePadMarketPick = () => (useFlowOption(PAD_MARKET_OPTION.flow, PAD_MARKET_OPTION.id, PAD_MARKET_OPTION.default) === 'us' ? 'us' : 'india') as PadMarket

/** Floating-card rule (useFloatShown): on an order pad, only while the pad is in this market; anywhere else, shown. */
export const useShownOnPadIn = (market: PadMarket) => (screenId: string) => {
  const pick = usePadMarketPick()
  return !ORDER_PAD_SCREENS.has(screenId) || pick === market
}

/** Floating-card rule: never on an order pad (the pad doesn't read it); anywhere else, shown. */
export const hiddenOnPads = (screenId: string) => !ORDER_PAD_SCREENS.has(screenId)

/** Call just before opening the order pad: it opens in this market. */
export function setPadMarket(market: PadMarket) {
  setFlowOption(PAD_MARKET_OPTION.flow, PAD_MARKET_OPTION.id, PAD_MARKET_OPTION.default, market)
}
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
 * Several flows that play as one journey: `?only=login-live,kyc-live` (comma-separated, in any order; the first is
 * where the link starts when it names no screen).
 */
export const ONLY = linkParams.get('only') || null
/** The flow ids of an `?only=` link (empty when there is none). */
export const ONLY_FLOWS = ONLY ? ONLY.split(',').map((s) => s.trim()).filter(Boolean) : []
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
/**
 * Archived versions (11 Dec, the user: "we have finalised, all default versions are the final ones"): an option marked
 * `archived` is hidden in every settings list and reads its default, until the preview's "Show archived versions"
 * switch (preview.showArchived) is on — then they all come back as they were set. A link's `o=` still sets one.
 */
const archivedDefaults = new Map<string, string>()
export function registerArchived(owners: { id: string; options?: { id: string; default: string; archived?: boolean }[] }[]) {
  owners.forEach((owner) => (owner.options ?? []).forEach((o) => { if (o.archived) archivedDefaults.set(`${owner.id}.${o.id}`, o.default) }))
}
export const SHOW_ARCHIVED = { flow: 'preview', option: 'showArchived', fallback: 'off' } as const
export const showArchivedNow = () => (picked(SHOW_ARCHIVED.flow, SHOW_ARCHIVED.option, SHOW_ARCHIVED.fallback) ?? 'off') === 'on'
const picked = (flow: string, option: string, fallback: string): string | null => {
  const id = `${flow}.${option}`
  if (archivedDefaults.has(id) && !linkOptions.has(id) && !showArchivedNow()) return archivedDefaults.get(id)!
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

type OptionLike = { id: string; default: string; showIf?: Record<string, string[]>; archived?: boolean }

/** Every option of a flow as it's set now (the settings panel's show / hide and nesting). */
export function useFlowOptionValues(flow: { id: string; options?: OptionLike[] }): Record<string, string> {
  const snap = useSyncExternalStore(
    (onChange) => { optionListeners.add(onChange); return () => { optionListeners.delete(onChange) } },
    () => JSON.stringify({ ...Object.fromEntries((flow.options ?? []).map((o) => {
      return [o.id, picked(flow.id, o.id, o.default) ?? o.default]
    })), '@archived': showArchivedNow() ? 'on' : 'off' }), // re-render the lists when the archived switch flips
  )
  return JSON.parse(snap)
}

/** Whether an option matters right now (every option it depends on has one of the listed values, all the way up). */
export function optionShown(options: OptionLike[], option: OptionLike, values: Record<string, string>): boolean {
  if (option.archived && !showArchivedNow()) return false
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
  /* Its own stacking layer: a z-index inside the page (timeline dots, sticky rows, badges) ranks only against the page,
     so nothing in it rises over the toast, the dock or the navbar (16 Dec, the user: "all the body elements should be
     below the nav bar"). */
  isolation: isolate;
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
import { optionValue, setFlowOption, useFlowOption } from './prototype'
import { hiddenOnPads, useShownOnPadIn } from './padMarket'
import { linkedBanks, otherBank, type LinkedBank } from './data/user'
import { INR_BALANCE, INR_WITHDRAWABLE } from './data/wallet'
import { CREDITS_LEFT_TRADING, freeBrokerageFor, offerDefault as FIRST_DEPOSIT } from './data/brokerageOffer'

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

/** Every screen of the add-money flow (16 Dec, the user: "in the entire deposit flow, always show the prototype setting"). */
const DEPOSIT_SCREENS = Array.from({ length: 40 }, (_, i) => `deposit-${String(i + 1).padStart(2, '0')}`)

/** The app-level user status settings. */
const STOCK_PAGE_SCREENS = ['stocks-32', 'stocks-33', 'stocks-34', 'stocks-50', 'stocks-51']

export const userStatusOptions: FlowOption[] = [
  {
    // Where the Lemonn KYC is, under "Not active · KYC pending" (4 Dec, the user: every KYC case on the home). Prod's
    // KycStatus. The Stocks home's card (both tabs) and F&O home's cash card follow it. "Completed" is the green card prod
    // shows for the first few visits after KYC (the rest of the app then counts KYC as done).
    id: 'kycStep',
    group: 'Indian stocks',
    label: 'KYC',
    picker: 'dropdown',
    floatPicker: 'dropdown', // one select beside the phone too (4 Dec: the pill column ran off the screen)
    values: [
      { value: 'notStarted', label: 'Not started' },
      { value: 'inProgress', label: 'In progress' },
      { value: 'processing', label: 'Under review' },
      { value: 'onHold', label: 'On hold (KRA)' },
      { value: 'rejected', label: 'Rejected' },
      { value: 'failed', label: 'Failed' },
      { value: 'addressFailed', label: 'Address check failed' },
      { value: 'completed', label: 'Completed · success card' },
      // Done and past it (10 Dec, the user: KYC was the first value of the US Stocks list, "Not active · KYC pending").
      { value: 'done', label: 'Done' },
    ],
    default: 'done',
    floatOn: [...STATUS_SCREENS, ...FNO_HOME_SCREENS],
  },
  {
    // Money in the ₹ wallet (9 Dec, the user): ₹0 (never added) → the first deposit credited (the brokerage waiver lands;
    // the home celebrates it once) → money in the wallet. Every balance in the app (wallet, Add money, the order pads'
    // "Balance", F&O "Avail.", Profile) reads useInrBalance(), so they always agree. KYC pending reads as ₹0; a user who
    // has just finished KYC has not added money yet, so "Has money" reads as ₹0 there too.
    id: 'inrMoney',
    group: 'Indian stocks',
    label: '₹ wallet',
    showIf: { kycStep: ['completed', 'done'] },
    picker: 'dropdown',
    floatPicker: 'dropdown',
    values: [{ value: 'none', label: '₹0 · never added' }, { value: 'credited', label: 'First deposit · waiver credited' }, { value: 'funded', label: 'Has money' }],
    default: 'funded',
    floatOn: INR_SCREENS,
    useFloatShown: useShownOnPadIn('india'), // the US pad pays from the $ wallet
  },
  {
    // Indian stocks in Portfolio (26 Nov, user: developers need every empty state). Empty = no Indian holdings, no open
    // orders, no SIPs and no order history: Holdings shows its empty state and ₹0 on the IN P&L card, and each Orders
    // list (Open, SIP, History) its own. Positions are always empty in the prototype.
    // 9 Dec, the user ("treat it like a real app"): one of the four steps every Indian screen follows (see useInrJourney):
    // F&O positions and orders, Stocks holdings, a stock page's "Your holdings", watchlists, DASH. Only counts once there
    // is money (a user with ₹0 has no trades).
    id: 'inPortfolio',
    group: 'Indian stocks',
    label: 'Indian trades',
    showIf: { kycStep: ['done'], inrMoney: ['funded'] },
    values: [{ value: 'some', label: 'Holdings, positions & orders' }, { value: 'none', label: 'None yet' }],
    default: 'some',
    floatOn: [...INR_SCREENS, 'us-stocks-05', 'us-stocks-06', 'us-stocks-77', 'us-stocks-91', 'us-stocks-92', 'us-stocks-100'],
    useFloatShown: hiddenOnPads, // the pads read only the balance, the same with or without trades
  },
  {
    // How much of the welcome waiver has been used (10 Dec, the user: "add a state where some part of brokerage is used").
    // Only once the first deposit has landed: before that there are no credits.
    id: 'credits',
    group: 'Indian stocks',
    label: 'Brokerage credits',
    picker: 'dropdown',
    floatPicker: 'dropdown',
    showIf: { inrMoney: ['credited', 'funded'] },
    values: [{ value: 'unused', label: 'Not used yet' }, { value: 'partly', label: 'Partly used' }, { value: 'usedUp', label: 'Used up' }],
    default: 'unused',
    floatOn: [...INR_SCREENS, ...BANK_SCREENS],
    useFloatShown: hiddenOnPads, // the pads don't show credits
  },
  {
    // A user back after a week or two away (16 Dec, the user): the free-brokerage offer welcomes them back. The home's
    // reward takeover (stocks-53) and the waiver credited screen after the deposit use the welcome-back copy. On the
    // whole add-money flow beside the phone, so the deposit's end can be seen both ways.
    id: 'returning',
    group: 'Indian stocks',
    label: 'Returning user',
    picker: 'toggle',
    values: [{ value: 'off', label: 'No' }, { value: 'on', label: 'Back after a week or more' }],
    default: 'off',
    floatOn: [...DEPOSIT_SCREENS, 'stocks-01', 'stocks-12', 'stocks-53', 'fno-01', 'fno-08'],
  },
  {
    // F&O and Commodities activation, after the Lemonn KYC (4 Dec, the user: prod's FnoKycStatus / McxKycStatus). F&O home
    // shows a card per tab — Equity and Strategies: F&O; Commodities: MCX — until the segment is active. Prod has one
    // status per segment; the prototype puts both on one pick. "Proof received" is MCX only (F&O reads it as in progress).
    id: 'fnoKyc',
    group: 'Indian stocks',
    label: 'F&O & Commodities',
    picker: 'dropdown',
    floatPicker: 'dropdown', // one select beside the phone too (4 Dec: the pill column ran off the screen)
    // Also under "KYC pending": once the stocks KYC is submitted, F&O home shows the segment's card with its own status
    // (only Not started / In review / Proof received can happen then; the rest read as Not started).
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
    // MTF (Margin Trading) activation, after the Lemonn KYC (16 Dec, the user: missed cases; prod MtfKycStatus). Not
    // active: the stock page shows prod's MTF card (AssetPageMtfActivationCard) — Not started asks to activate, In
    // progress says it takes a working day. On hold reads as Active there (prod hides the card for both).
    id: 'mtf',
    group: 'Indian stocks',
    label: 'MTF',
    picker: 'dropdown',
    values: [{ value: 'active', label: 'Active' }, { value: 'notStarted', label: 'Not started' }, { value: 'inProgress', label: 'In progress' }],
    default: 'active',
    floatOn: [...STOCK_PAGE_SCREENS, 'us-stocks-53'],
  },
  {
    // Open MTF positions (prod MtfSummaryCardWidget, totalLeverage > 0): the INR wallet shows "MTF Summary · ₹X funded
    // by Lemonn" under the instant-balance card.
    id: 'mtfFunded',
    group: 'Indian stocks',
    label: 'Open MTF positions',
    picker: 'toggle',
    values: [{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }],
    default: 'off',
    showIf: { mtf: ['active'] },
    floatOn: ['us-stocks-53'],
  },
  {
    // Stock pledge (prod PledgeEntryPoint on the wallet): stocks that can be pledged → "Get ₹X instant balance"; all
    // pledged → "Pledge Balance : ₹X · Manage your pledged holdings"; none that can be (or no holdings) → no card.
    id: 'pledge',
    group: 'Indian stocks',
    label: 'Stock pledge',
    picker: 'dropdown',
    values: [{ value: 'some', label: 'Stocks to pledge' }, { value: 'pledged', label: 'All pledged' }, { value: 'none', label: 'Nothing to pledge' }],
    default: 'some',
    floatOn: ['us-stocks-53'],
  },
  {
    // Bank accounts linked to Lemonn (KYC adds the first). None = the add-money screens ask for one first.
    id: 'banks',
    group: 'Indian stocks',
    label: 'Bank accounts',
    picker: 'dropdown', // a dropdown like User account state (18 Nov: five choices didn't fit a segmented row)
    // Three / SBI only: with an account at a bank US Stocks money can't go from (State Bank of India).
    values: [{ value: 'none', label: 'None' }, { value: 'one', label: 'One' }, { value: 'two', label: 'Two' }, { value: 'three', label: 'Three (+ SBI)' }, { value: 'sbi', label: 'SBI only' }],
    default: 'three',
    floatOn: BANK_SCREENS,
  },
  {
    // One list for the whole way in, in order — one row of states (18 Nov, the user's call; was three settings: US
    // Stocks activation, then USD wallet and US holdings under "Active"): not active while the Lemonn KYC is pending
    // (US Stocks can't be activated until it's done), not active, the activation steps, then active with $0, money on
    // the way, money in the wallet, US holdings. The values are the UsJourney steps.
    id: 'account',
    group: 'US Stocks',
    label: 'US Stocks',
    // Only once KYC is done: before that US Stocks can't be activated (the app counts it as "kyc").
    showIf: { kycStep: ['done'] },
    picker: 'dropdown',
    floatPicker: 'dropdown', // one select beside the phone too (4 Dec: the pill column ran off the screen)
    values: [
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
      // Activated ahead of launch (11 Dec, the user): the US tab stays coming soon, with where the user stands in place of
      // the button. Activating from the coming-soon page lands here too (setUsJourney keeps the user before launch).
      { value: 'soonReview', label: 'Coming soon · under review' },
      { value: 'soonActive', label: 'Coming soon · activated' },
    ],
    // The prototype opens on a user who's all set: activated, money in the wallet, holding US stocks.
    default: 'holding',
    floatOn: [...STATUS_SCREENS, ...FNO_HOME_SCREENS],
  },
  {
    // Money on the way, more than once: a US deposit takes 1–2 working days, so adding money again before the first one
    // lands means two or three on the way (20 Nov). The wallet's bar and Home's card add them up; their sheet shows each one.
    id: 'deposits',
    group: 'US Stocks',
    label: 'US deposits on the way',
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
    group: 'US Stocks',
    label: 'US deposit status',
    showIf: { account: ['onTheWay'] },
    values: [{ value: 'onTime', label: 'On time' }, { value: 'delayed', label: 'Taking longer' }, { value: 'failed', label: 'Failed' }],
    default: 'onTime',
    floatOn: [...STATUS_SCREENS, 'us-stocks-28'],
  },
]

const option = (id: string) => userStatusOptions.find((o) => o.id === id)!
const useStatus = (id: string) => useFlowOption(USER_STATUS, id, option(id).default)

/** The account state as a US Stocks step: "US Stocks coming soon" counts as not active. */
const SOON_JOURNEY: Record<string, UsJourney> = { soon: 'activate', soonReview: 'review', soonActive: 'activated' }
const journeyOf = (account: string): UsJourney => SOON_JOURNEY[account] ?? (account as UsJourney)
const isSoon = (account: string) => account in SOON_JOURNEY

/** The US Stocks account as the app sees it: "kyc" until KYC is Done, then the pick under "US Stocks" (10 Dec: KYC is its
 *  own setting now, first under Indian stocks; an old "kyc" pick counts as not active). */
const accountOf = (account: string, kycStep: string) => (kycStep !== 'done' ? 'kyc' : account === 'kyc' ? 'activate' : account)
const useAccount = () => accountOf(useStatus('account'), useStatus('kycStep'))

/** US Stocks hasn't launched yet ("User account state: US Stocks coming soon"): the Home's US tab is a coming-soon page. */
export const useUsComingSoon = () => isSoon(useAccount())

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
  const journey = inrJourneyOf(useAccount(), useStatus('kycStep'), useStatus('inrMoney'), useStatus('inPortfolio'))
  // A returning user (16 Dec, the user: "he must have done the KYC and even have some trades") is a trading user: the
  // home shows the P&L and holdings, never the first-deposit banner, whatever the ₹ wallet pick.
  return useStatus('returning') === 'on' ? 'trading' : journey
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

export type CreditsUse = 'unused' | 'partly' | 'usedUp'
/** Brokerage credits left (the welcome waiver, prod "Brokerage Credits"): null before the first deposit (no credits at
 *  all); then the full waiver, part of it, or ₹0 when used up ("User status → Brokerage credits"). Not cash: it only
 *  cancels brokerage, so it can't be withdrawn. */
export function brokerageCreditsFor(journey: InrJourney, use: CreditsUse): number | null {
  if (journey === 'kyc' || journey === 'noMoney') return null
  return use === 'usedUp' ? 0 : use === 'partly' ? CREDITS_LEFT_TRADING : freeBrokerageFor(FIRST_DEPOSIT)
}
export const useBrokerageCredits = () => brokerageCreditsFor(useInrJourney(), useStatus('credits') as CreditsUse)

/** A returning user (User status → Returning user): the welcome-back offer copy. */
export const useReturningUser = () => useStatus('returning') === 'on'
export const setReturningUser = (on: boolean) => { returnClaimed = false; setFlowOption(USER_STATUS, 'returning', option('returning').default, on ? 'on' : 'off') }

/** The welcome-back offer was claimed: money added after returning (the deposit's Money added). The Stocks home's
 *  takeover and the F&O home's offer card stop. Reset when Returning user goes off (or stocks-53 opens). */
let returnClaimed = false
export const markReturnClaimed = () => { returnClaimed = true }
/** A returning user who hasn't added money since coming back: the offer still stands (takeover, F&O offer card). */
export function useReturnOffer() {
  const on = useReturningUser()
  if (!on) returnClaimed = false
  return on && !returnClaimed
}

/** Marks the first deposit as landed (Money added, from the claim): the home then celebrates the credited waiver. */
export const creditFirstDeposit = () => setFlowOption(USER_STATUS, 'inrMoney', option('inrMoney').default, 'credited')

export type Mtf = 'active' | 'notStarted' | 'inProgress'
/** MTF activation ("User status → MTF"); a user who hasn't finished the Lemonn KYC can't have it yet. */
export const useMtf = () => useStatus('mtf') as Mtf
/** Open MTF positions: the wallet's MTF Summary card. */
export const useMtfFunded = () => { const mtf = useStatus('mtf'); const funded = useStatus('mtfFunded'); return mtf === 'active' && funded === 'on' }
/** Stock pledge on the wallet: with no Indian holdings there is nothing to pledge. */
export const usePledge = () => { const p = useStatus('pledge') as 'some' | 'pledged' | 'none'; const empty = useInPortfolioEmpty(); return empty ? 'none' : p }

export type FnoKyc = 'active' | 'notStarted' | 'processing' | 'proofReceived' | 'failed' | 'reset'
/** Where the user is with F&O / Commodities activation ("User status → F&O & Commodities"). */
export const useFnoKyc = () => useStatus('fnoKyc') as FnoKyc

export type UserStatus = { kycStep: KycStep; kyc: KycStatus; us: UsActivation; usWallet: UsWallet; usHoldings: UsHoldings; banks: BankLinks }

/** The user status as picked (settings under one that's off keep their last pick). KYC comes from the activation list. */
export function useUserStatus(): UserStatus {
  const account = journeyOf(useAccount())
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
  const { us, usWallet } = statusOf(journeyOf(useAccount()))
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
  const kyc = option('kycStep')
  if (step === 'kyc') {
    // KYC pending: keep a KYC step already picked; from Done, back to the start.
    if (optionValue(USER_STATUS, 'kycStep', kyc.default) === 'done') setFlowOption(USER_STATUS, 'kycStep', kyc.default, 'notStarted')
    return
  }
  setFlowOption(USER_STATUS, 'kycStep', kyc.default, 'done')
  // Before launch, a step stays coming soon (11 Dec, the user: activating from the coming-soon page must not open the live
  // US tab): under review → "Coming soon · under review", activated (any money step) → "Coming soon · activated".
  const now = optionValue(USER_STATUS, 'account', option('account').default)
  if (isSoon(now)) {
    const soon = step === 'activate' || step === 'failed' ? 'soon' : step === 'review' || step === 'support' ? 'soonReview' : 'soonActive'
    setFlowOption(USER_STATUS, 'account', option('account').default, soon)
    return
  }
  setFlowOption(USER_STATUS, 'account', option('account').default, step)
}

// An older pick (before 10 Dec) kept KYC inside the US Stocks list as "Not active · KYC pending" (account "kyc"). Moved
// over once, on load: KYC pending (from the start unless a KYC step was picked), US Stocks not active.
if (optionValue(USER_STATUS, 'account', option('account').default) === 'kyc') {
  const kyc = option('kycStep')
  if (optionValue(USER_STATUS, 'kycStep', kyc.default) === 'done') setFlowOption(USER_STATUS, 'kycStep', kyc.default, 'notStarted')
  setFlowOption(USER_STATUS, 'account', option('account').default, 'activate')
}
```
