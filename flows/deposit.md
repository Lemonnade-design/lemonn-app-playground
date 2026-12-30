# Flow: First deposit (`deposit`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `bf82b9aa` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

Add money after account setup: amount, payment options (UPI, net banking, bank transfer), confirmation, receipt, pending or failure.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/deposit · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/deposit.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|
| `deposit-01` | Add money | [5436:7952](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7952) | — | First deposit, ₹1,000 typed. One big amount on the app keypad (L3 has none, drawn locally); "+" chips add to it. Perks only on the first deposit. Groww-style layout, not the busy live screen. |
| `deposit-28` | Add money · first deposit offer | — | — | Where the home’s first-deposit offer banner goes (Add money, no amount: not everyone can add ₹5,000 up front). Nothing typed; chips set the amount to the offer’s tiers (₹2,000 … ₹25,000); under the limits, a progress bar to ₹2,000: “Add ₹2,000 or more to get free brokerage · 50 orders at ₹0 brokerage for every ₹1,000 you add”. V1’s card passes its picked amount instead. |
| `deposit-29` | Add money · offer, below ₹2,000 | — | — | ₹1,500 typed: the bar is three-quarters full, “Add ₹500 more to get free brokerage”. The deposit itself is allowed (from ₹100); only the offer needs ₹2,000. |
| `deposit-30` | Add money · offer, ₹5,000 | — | — | ₹5,000 picked: “What you get” — In your wallet ₹5,000 (yours to invest or withdraw) and Free brokerage 250 orders (₹0 brokerage on each, worth ₹5,000, not cash), so the brokerage is never read as money in the wallet. |
| `deposit-06` | Add money · empty | — | — | Nothing typed: amount in grey, limits under it, the button is off. |
| `deposit-07` | Add money · below minimum | — | — | ₹50: the line under the amount turns red ("Minimum ₹100"), the button is off. |
| `deposit-08` | Add money · above maximum | — | — | ₹60,00,000: red "Maximum ₹50,00,000 per deposit", the button is off. (Between ₹5,00,000 and ₹50,00,000 the line reads "Above ₹5,00,000: you’ll pay by net banking" and Add goes to deposit-22.) |
| `deposit-09` | Add money · from the wallet | — | — | Opened by Deposit on the INR wallet: no first-deposit perks, the user’s ₹ balance available (₹52,040.00 with money, ₹0 before the first deposit); after the receipt, Done goes back to the wallet. |
| `deposit-10` | Add money · no bank account | — | — | No bank linked (User status → Bank accounts: None): the bank row and the button ask to add one first → Add bank account. |
| `deposit-12` | Add bank account | — | `deposit-09`, `deposit-13` | From the bank row or "Pay from" — the ₹ and the US add money both come here. Verify account → the ₹1 name check. Opened from US Stocks (US add money, activation, the USD wallet) it is deposit-16; from the ₹ side any bank can be added, no check. |
| `deposit-16` | Add bank account · for US Stocks | — | `us-stocks-21`, `deposit-13` | Not in Figma: opened from US Stocks (US add money\ |
| `deposit-17` | Add bank account · US · bank not supported | — | `us-stocks-21`, `deposit-13` | Not in Figma: from US Stocks, an IFSC of a bank that can\ |
| `deposit-13` | Add bank account · verifying | — | — | Not in Figma: ₹1 goes to the account and the bank returns the name on it. Moves on by itself to Bank account added (deposit-14), or to not added (deposit-15) with the setting ₹1 name check → Name doesn’t match. |
| `deposit-14` | Add bank account · added | — | — | Not in Figma: the name matched PAN. The account joins the linked banks; Continue goes back to the add money (₹ or US) that opened Add bank account, with the new bank picked. |
| `deposit-15` | Add bank account · not added | — | `deposit-12` | Not in Figma: the name on the account isn’t the user’s (₹1 check). Try another account → Add bank account; Back to Add money → the add money that opened it. |
| `deposit-02` | Payment · approve in UPI app (external) | [5436:7954](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7954) | `deposit-05` | Handoff placeholder: the UPI app’s own payment sheet is not built by Lemonn. |
| `deposit-03` | Payment · confirming | [5436:7953](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7953) | — |  |
| `deposit-04` | Payment · money added | [5436:7955](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7955) | — | First deposit (the user had no money yet): not this receipt but the waiver celebration (WaiverCredited) → Start trading → the Stocks home, user status → First deposit · waiver credited. Later deposits: this receipt; Start investing → the Stocks home. Opened from the wallet: Done → the wallet. (The prototype remembers the entry; a screen opened straight from the list assumes the first deposit.) |
| `deposit-05` | Payment · failed | — | `deposit-02` | Not in the live screenshots — the failure state the flow needs. Change payment method returns to the Add money screen it came from. |
| `deposit-19` | Payment options | — | — | Not in Figma (live app “Payment Options”, a whole page where the “Pay from” sheet was): opened by the method row on Add money. “Adding ₹1,000”, the refund notice; UPI options (up to ₹5,00,000): Google Pay, PhonePe, Paytm as radio cards, More UPI apps (sheet), and the bank the UPI app must pay from (“Use only this bank in your UPI app” → Pay from); Net banking: the linked banks as radio cards (one choice across both); Bank transfer card → deposit-21. Select keeps the choice and goes back: the row reads “UPI · PhonePe” or “Net banking”, and Add ₹X pays with it (UPI → deposit-02, net banking → deposit-23). Back without Select keeps the old choice. |
| `deposit-20` | Payment options · more UPI apps | — | — | Not in Figma: “More UPI apps” opened — the other UPI apps on the phone as radio cards; picking one selects it, closes the sheet and adds it under the three. |
| `deposit-26` | Payment options · UPI bank | — | — | The live app takes UPI only from a linked bank: the UPI bank row opens “Pay from” — the linked banks as radio cards (picking one closes it), Add another bank account → Add bank account. |
| `deposit-27` | Payment options · no UPI apps | — | — | No UPI app on the phone (live app “No UPI apps found”): the UPI section says so, net banking is picked; bank transfer still works. |
| `deposit-31` | Payment options · pay from the claim | — | `stocks-01`, `deposit-12`, `deposit-21` | Where the home’s claim sheet goes (“Add ₹5,000 & claim”, 8 Dec): the amount is already picked, so it skips Add money — pick UPI app / net banking and the button “Add ₹5,000” (brand) pays straight away → UPI approval or net banking → Money added. Back → the Stocks home. Above ₹5 lakh: the net banking version. |
| `deposit-22` | Payment options · above ₹5 lakh | — | — | Not in Figma: UPI is capped at ₹5,00,000, so for ₹6,00,000 the UPI section is gone and the page says to pay by net banking: net banking is picked (on the UPI bank); Select → Add money, whose row reads “Net banking”, and Add pays by net banking (deposit-23). Bank transfer also works. |
| `deposit-21` | Bank transfer | — | `deposit-19` | Not in Figma (live app “Bank Details”): Lemonn’s own accounts to send money to — notes (add Lemonn as a beneficiary; no UPI apps), Primary (IMPS only) and Alternate (IMPS, NEFT, RTGS) accounts, every detail copyable. The live app collapses the alternate one; here both show. Return home leaves the flow. |
| `deposit-23` | Payment · net banking (external) | — | `deposit-05` | Handoff placeholder: the bank’s net banking page is not built by Lemonn. Moves on by itself to Confirming (deposit-03) → Money added (deposit-04). |
| `deposit-24` | Deposit pending | — | — | Not in Figma (live app status page): “We’ll notify you when this is done.” View transaction details → the INR wallet with its “payment pending” bar (us-stocks-118); first deposit: the Stocks home (no transactions screen of its own in this flow). deposit-18 is the longer version of the same state. |
| `deposit-25` | Deposit error | — | — | Not in Figma (live app status page): “Something went wrong — Please try again after sometime.” Try again → back to Payment options (above ₹5 lakh: the net banking version). |
| `deposit-18` | Payment · pending | — | — | Not in Figma: approved in the UPI app, but the bank hasn’t confirmed yet. Up to 30 minutes; if money left the bank and never arrives it comes back in 3–5 working days. Done → from the wallet: the INR wallet with its "payment pending" bar (us-stocks-118); first deposit: the Stocks home. |

## Spec (README.md)


> The spec for this flow. A developer should be able to build it on any platform (Flutter, iOS, web) from this file,
> the Figma links and the screens in this folder — without reading the rest of the repo.

- **Prototype:** https://lemonnade-design.github.io/lemonn-app-prototype/#/deposit · one screen:
  `#/deposit-01`
- **Figma:** [User flow – auth, account setup](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=2103-86)
  (screenshots of the live app, old design system — this flow redesigns them in L3)
- **Status:** ✅ · last updated 2026-11-30
- **Entry:** Account setup → "You're all set" → Add money (`kyc-20`). Or **Deposit** on the INR wallet
  (`us-stocks-53`) → `deposit-09`, the same screen without the first-deposit perks.
- **Exit:** first deposit: "Start investing" → the app (Stocks). From the wallet: "Done" → the wallet.

### Screens

| Id | Screen | Figma | What it shows / when |
|---|---|---|---|
| `deposit-01` | Add money | 5436:7952 | First deposit, ₹1,000 typed. Top bar "Add money" + "₹0.00 available"; big centred amount; limits line; "+" chips; first-deposit perk; UPI app row (Change); keypad; "Add ₹1,000". |
| `deposit-06` | Add money · empty | — | Nothing typed: grey ₹0, limits line, button off. |
| `deposit-07` | Add money · below minimum | — | ₹50: red "Minimum ₹100", button off. |
| `deposit-08` | Add money · above maximum | — | ₹60,00,000: red "Maximum ₹50,00,000 per deposit", button off. Between ₹5,00,000 and ₹50,00,000 the line reads "Above ₹5,00,000: you’ll pay by net banking" and Add goes to deposit-22. |
| `deposit-09` | Add money · from the wallet | — | As deposit-01 without the perk, "₹1,100.00 available"; back and Done return to the wallet. |
| `deposit-10` | Add money · no bank account | — | User status → Bank accounts: None. The bank row reads “Add a bank account”; the button is “Add bank account” → deposit-12. |
| `deposit-11` | Add money · change bank | — | The bank row (chevron) opened “Pay from”: linked banks as radio rows (picking one closes it), “Add another bank account” → deposit-12. |
| `deposit-12` | Add bank account | — | No intro header: title + description in the Actionbar. Opens empty, account number focused with the number keypad up; the IFSC field brings up the text keyboard. Confirm number shows “don’t match” as it goes wrong; a valid IFSC shows the bank (+ branch), an unknown one an error. Verify account (on once all three are right) → deposit-13. |
| `deposit-13` | Verifying bank account | — | Not in Figma. Loader: ₹1 goes to the account to check the name. Moves on by itself → deposit-14. |
| `deposit-14` | Bank account added | — | Not in Figma. Success: the account (name on it, bank, ••last 4, IFSC, ₹1 refunded). It joins the linked banks; Continue → the add money (₹ or US) that opened Add bank account, with the new bank picked. |
| `deposit-15` | Bank account not added | — | Not in Figma. The name on the account isn’t the user’s (PAN): Try another account → deposit-12; Back to Add money → the add money that opened it. |
| `deposit-19` | Payment options | — | Live app "Payment Options", after Add ₹X. Actionbar "Payment options" + "Adding ₹1,000"; refund notice (Aerobar); **UPI options** (Google Pay, PhonePe, Paytm rows, "More UPI apps"); **Net banking** (the linked banks); **Bank transfer** card (IMPS, NEFT & RTGS; "add Lemonn as a beneficiary" ✓, "do not deposit using UPI apps" ✗). Tap a UPI app → deposit-02; a bank → deposit-23; Bank transfer → deposit-21. |
| `deposit-20` | Payment options · more UPI apps | — | Sheet "UPI options": the other UPI apps (BHIM, Amazon Pay, CRED, Navi, WhatsApp Pay); a tap → deposit-02. |
| `deposit-22` | Payment options · above ₹5 lakh | — | UPI is capped at ₹5,00,000: for more, no UPI section; note "UPI works up to ₹5,00,000. Pay this amount by net banking."; pick a bank → deposit-23; Bank transfer also works. |
| `deposit-21` | Bank transfer | — | Live app "Bank Details": "Transfer via bank", notes (beneficiary ✓ / no UPI ✗), **Primary** account (Axis, "Only IMPS transfer accepted") and **Alternate** (HDFC, "IMPS, NEFT & RTGS transfer accepted"): beneficiary, bank name, account number, IFSC, account type, each with copy; footer line; **Return home**. |
| `deposit-23` | Net banking (external) | — | Handoff placeholder: the bank's net banking page. Moves on by itself → deposit-03 → deposit-04. Cancel payment → deposit-05. |
| `deposit-24` | Deposit pending | — | Live app status page: "Deposit pending / We’ll notify you when this is done." View transaction details → wallet with pending bar (`us-stocks-118`) or, first deposit, the Stocks home. |
| `deposit-25` | Deposit error | — | Live app status page: "Something went wrong / Please try again after sometime." Try again → Payment options (deposit-19 / deposit-22). |
| `deposit-02` | Approve in UPI app (external) | 5436:7954 | **Handoff placeholder** while the UPI app's own payment sheet is open. Cancel payment. |
| `deposit-03` | Confirming payment | 5436:7953 | Loader while the payment is confirmed with the bank. Moves on by itself. |
| `deposit-04` | Money added | 5436:7955 | "₹1,000 added" + receipt (paid with, reference no. with copy, time). Start investing. |
| `deposit-05` | Payment failed | — | Not in the live screenshots: what happens to the money, Try again / Change payment method. |

### Navigation

```
deposit-01 ─Add ₹X (≤ ₹5,00,000)─▶ deposit-19 Payment options ─UPI app─▶ deposit-02 (UPI app) ─paid─▶ deposit-03 ─auto─▶ deposit-04 ─Start investing─▶ the app
                       └Cancel payment / declined / timed out─▶ deposit-05 ─Try again─▶ deposit-02
                                                                            └Change payment method─▶ deposit-01
deposit-01 ─back─▶ kyc-20
deposit-01 ─Add ₹X (> ₹5,00,000)─▶ deposit-22 ─bank─▶ deposit-23 (net banking) ─auto─▶ deposit-03 ─▶ deposit-04
deposit-19 ─More UPI apps─▶ deposit-20 sheet ─app─▶ deposit-02;  deposit-19 / 22 ─Bank transfer─▶ deposit-21 ─Return home─▶ the wallet / the app
deposit-24 Deposit pending ─View transaction details─▶ us-stocks-118 (wallet) / stocks-01;  deposit-25 Deposit error ─Try again─▶ deposit-19 / 22
deposit-09 (from the INR wallet, us-stocks-53) ─back─▶ wallet; same payment screens; deposit-04 Done ─▶ wallet
deposit-06 / 07 / 08 are states of deposit-01 (same screen, other amount).
bank row ─tap─▶ Pay from sheet (deposit-11) ─Add another─▶ deposit-12 ─Verify─▶ deposit-13 (₹1 check) ─auto─▶ deposit-14 ─Continue─▶ the add money it came from (new bank picked)
deposit-10 (no bank) ─Add bank account─▶ deposit-12 ─Verify─▶ deposit-13 ─▶ deposit-14 (or deposit-15: name doesn’t match → Try another account)
```

### Data

From `src/shared/data/user.ts` (fictional sample user) and `data.ts`:
- `MIN_DEPOSIT` ₹100; `UPI_LIMIT` ₹5,00,000 per deposit (live app, 1 Dec: "UPI Transfer limit Min ₹100 | Max ₹5,00,000"; above it the money goes by net banking); `MAX_DEPOSIT` ₹50,00,000 (the Max, net banking).
- `upiApps` (3 shown), `moreUpiApps` (the sheet), `beneficiaryAccounts` (Lemonn's primary + alternate account for bank transfer), `setPaymentMethod` / `paymentMethod()` (what the receipt says it was paid with).
- `firstBalance` ₹0, `walletBalance` ₹1,100 — the "available" in the top bar.
- `quickAmounts` [500, 1000, 5000, 10000] — each chip **adds** to the amount; `defaultAmount` ₹1,000.
- `firstDepositPerks[]` — shown only on the first deposit.
- `upiApp` `{ id, name, detail }` — the UPI app and the verified bank it pays from (`HDFC Bank ••7821`).
- `receipt` `{ reference, time }`.
- API: create payment intent (amount, method) → open the UPI app (intent / collect) → poll or webhook for the
  status (success / failed / pending) → receipt.

### Components (L3 → any platform)

| Where | L3 component (Figma name) | Props / variant |
|---|---|---|
| Top bar | Actionbar | title "Add money" + `description` "₹X available" (left-aligned) + `onBack` (no back while the UPI app is open) |
| Amount + keypad + dock | `AmountEntry`, `AmountDock` (src/shared/ui, shared with US Stocks) | `currency="₹"`, `decimal={false}`; `typeAmount` (whole rupees, max 7 digits) |
| "+" amounts | Button | `variant="tertiary"`, `size="sm"`, `fullWidth`, 4 across in a Grid `columns={4} gap="08"` |
| Pay with | ListCell | plain, `as="button"`, UPI icon left, "Change" as `trailing` |
| Pay button | Button | primary, `fullWidth`, label repeats the amount ("Add ₹1,000"), "Add money" while empty/invalid; off then |
| Perk | Aerobar | `floating`, `placement="inline"`, `type="success"`, heading only |
| Waiting / confirming | Loader + `Intro` (src/shared/ui) | `size="lg"`, centred Heading/24 + description |
| UPI app handoff | `External` (src/shared/ui) | filled Card + "External" Tag + the steps in the UPI app |
| Result art | **Illustration slot** (`Spot`, src/shared/ui) | lg 96 + halo: success / error tone |
| Receipt | KeyValueList + KeyValueRow | `variant="card"`, reference row `copy` |
| Failed buttons | ButtonGroup | vertical: Try again (primary) over Change payment method (secondary) |
| Layout | Section · Stack · Grid (Figma auto-layout frames) | Add money: Section `paddingBlock="24" paddingInline="16" gap="24"` → Stack `gap="12"` per block; "+" amounts Grid `columns={2} gap="08"`. Status screens: Stack `justify="center"` filling the body → Section 24 / 16, `gap="24"` |

### Rules & behaviour

- **Amount:** typed on the app's keypad (no OS keyboard), whole rupees, max 7 digits, Indian grouping (₹5,00,000). Min ₹100;
  max ₹50,00,000 per deposit; UPI only up to ₹5,00,000. The line under it reads "Min ₹100 · UPI up to ₹5,00,000, net banking above"; above ₹5,00,000 it says "Above ₹5,00,000: you’ll pay by net banking"; below the minimum it turns red ("Minimum ₹100"); above the maximum it turns red ("Maximum ₹50,00,000 per deposit"). Empty or outside the limits → the button is off.
- **"+" chips** (₹500 / ₹1,000 / ₹5,000 / ₹10,000) add to what's typed (₹1,000 + ₹500 = ₹1,500); they don't replace it.
- **UPI** pays from the verified bank account only (the payment is rejected from any other account). Over ₹5,00,000
  → Payment options without UPI: net banking (a linked bank) or bank transfer.
- **Bank transfer:** the user sends money from their registered bank to Lemonn's account; Lemonn must be added as a
  beneficiary; UPI apps must not be used; the primary account takes IMPS only. Credit follows when the bank confirms.
- **While the UPI app is open** keep the screen alive and poll; coming back without paying → deposit-05 after the
  timeout; "Cancel payment" → deposit-05 straight away.
- **Pending** (bank hasn't confirmed after ~2 min) → treat as processing and notify on completion (not drawn).
- **Failed:** say that nothing was added and that any debited money comes back in 3–5 working days.
- **Money added:** the balance updates at once; the reference number can be copied.

### Differences from Figma

- **One clean add-money screen** (layout of Groww's add-money keypad screen) replaces the live app's busy deposit screen (`references/2026-11-03/wallet/2-deposit-inr.png`): no field box, no UPI/NetBanking limit paragraphs; the limits are one line under the amount. The available balance is the Actionbar description, left-aligned, instead of Groww's centred one.
- **Perks** reduced to one inline success line.
- **Quick amounts** are four small "+" chips that add, under the amount.
- **Max** is the net-banking limit (₹50,00,000); the UPI limit (₹5,00,000) shows in the range line.
- The same screen serves the first deposit and the INR wallet's Deposit.
- **The pay button repeats the amount** ("Add ₹1,000"), so the last thing tapped confirms what's paid.
- **UPI app** (third party) is a handoff placeholder (deposit-02), not a redraw of PhonePe.
- **Payment options (deposit-19/22), More UPI apps (20), Bank transfer (21), Deposit pending (24), Deposit error (25)** are rebuilt from the live Flutter app (`features/deposit`), not from Figma. L3 wins on look: ListCell rows and Cards instead of the live app's bordered cards and radios.
- **Tapping a UPI app or a bank pays at once;** the live app selects it, goes back to the amount screen and pays from its button. The "More UPI apps" sheet has no Select button for the same reason. The live "Use only this bank for UPI" expander is not drawn (the app pays from the verified bank, see Rules).
- **Bank transfer shows both accounts open;** the live app collapses the alternate one (no L3 accordion). Section headings are Heading/16.
- **Net banking** lists the user's linked banks (as the live app does) and hands off to the bank (deposit-23), then deposit-03 → deposit-04. Above ₹5,00,000 the UPI section is dropped.
- **Deposit pending (24)** shows the live app's two lines and button; its "View transaction details" has no transactions screen in this flow, so it goes to the wallet's pending bar (deposit-18 is the longer pending state).
- **Payment failed** (deposit-05) is new — the live screenshots had no failure state.
- **Receipt** on the success screen (paid with, reference no., time) instead of a bare "success".
- All customer data in the screenshots was replaced with the fictional sample user.

### L3 gaps

- **Illustrations:** L3 has none for payment results; `Spot` slots stand in (marked `data-illustration-slot`).
- **UPI app logos:** L3 BrandLogo has no UPI apps (PhonePe, Google Pay, Paytm); initials in a rounded Avatar stand in.
- **Accordion:** L3 has none (the live Bank Details page collapses the alternate account); both accounts show.
- **Section heading size:** SectionHeader is Heading/14; the payment screens set Heading/16 via a className (Deposit.module.css `.heading`).

- **Amount input and number keypad:** L3 has neither; `AmountEntry` / `AmountKeypad` (src/shared/ui) draw them on L3 tokens (flagged there). Needs a design-system component.
- **Plain ListCell in the dock** adds its own 16 side padding inside the dock's 16: a little indented against the hairlines.

- **Bank picker:** `BankRow` / `BankSheet` (src/shared/ui/BankPicker.tsx) are L3 ListCell, Avatar, Radio and the shared Sheet — bank logos come from the company logos (HDFC Bank, ICICI Bank).

### Changelog
- 1 Dec: Add money limit lines — the ✓ / ✕ is centred on its text line (it sat ~4 lower).

- 2026-12-01 — Add money lists the deposit limits under the amount as two check lines (like the live app): UPI ₹100 – ₹5,00,000, net banking ₹100 – ₹50,00,000 (live app). UPI limit back to ₹5,00,000 (the live app now shows 5 lakh); the line under the amount reads "Min ₹100 · Max ₹50,00,000".
- 2026-11-30 — Payment options (deposit-19, 22 above ₹5 lakh), More UPI apps sheet (20), Bank transfer (21), Net banking handoff (23), Deposit pending (24), Deposit error (25), from the live Flutter app. Add ₹X now goes to Payment options. UPI limit corrected to ₹5,00,000 (was ₹5,00,000); Max is ₹50,00,000; above ₹5,00,000 → net banking. The receipt names the method used.
- 2026-11-28 · Screens reached only inside another screen (a tab, filter, sheet or setting) are marked `stateOf` that screen, so `npm run where -- --unlinked` lists only screens no tap reaches.
- 2026-11-28 — Setting "₹1 name check" (Add bank account): Name doesn’t match makes verifying (deposit-13) go on to Bank account not added (deposit-15), which no tap reached before. Floats beside deposit-12, 13 and 16.
- 2026-10-16 — first version (5 screens).
- 2026-10-21 — layout moved from CSS-module classes to the L3 layout blocks (Section, Stack, Grid); nothing moved (measured at 392).
- 2026-11-03 — Add money rebuilt on the shared AmountEntry (Groww-clean, in-app keypad, "+" chips, limits line); states deposit-06 / 07 / 08; deposit-09 opened from the INR wallet, receipt returns there.
- 2026-11-03 — Bank accounts: the bank row shows the bank (logo, ••last 4) with a chevron that opens “Pay from” (change bank, add another); no bank linked → deposit-10; Add bank account (deposit-12). Linked banks come from User status → Bank accounts (None / One / Two).
- 2026-11-04 — Add bank account finished: Verifying (deposit-13), Bank account added (deposit-14: the new bank joins the linked banks and is picked on the add money that opened it, ₹ or US), Bank account not added (deposit-15: name doesn’t match PAN). `shared/userStatus` remembers the opener and the added bank.
- 2026-11-04 — Add bank account: intro header removed (description in the Actionbar); fields start empty and are typed on the keypad / text keyboard, with match and IFSC checks.
- 2026-11-04 — Add bank account for US Stocks (deposit-16 / 17): opened from US Stocks (US add money's "Add another
  bank account", activation's Add bank, the USD wallet's Add) it shows the five banks that can send money abroad (ICICI,
  HDFC, Kotak, IDFC FIRST, Axis — `shared/data/usBanks`) and takes only their IFSCs; another bank's IFSC turns the field
  red ("State Bank of India can't send money abroad for US Stocks…") and Verify stays off. From the ₹ side (INR wallet,
  ₹ add money) any bank can be added, no check. The mode ends when Add bank closes. The bank typed is the one verified
  and added (`bankFromEntry`).
- 2026-11-04 — Pay from: banks are card rows (bordered, 8 apart), as on the US Stocks bank sheet. Back on Add money returns
  to the page it was opened from (the wallet) instead of opening the wallet again, which looped wallet ↔ add money.
- 16 Dec: User status → Returning user (a toggle, beside the phone on every add-money screen): on, Money added ends on the waiver celebration with "Welcome back reward" in place of "First deposit done" (the returning user gets the waiver whatever their money). stocks-53 turns it on as it opens, stocks-12 off.


## Source — this flow

### `src/flows/deposit/assets/upi/amazonpay.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><svg x="3.36" y="3.36" width="17.28" height="17.28" viewBox="0.0 0.0 24.0 24.0"><path fill="#232F3E" d="M14.3781 4.9945c-.3732-.3227-.953-.4843-1.7401-.4843-.3895 0-.779.0355-1.1684.1054-.3901.0706-.7172.1636-.9824.2797-.0993.0418-.166.0849-.1991.1304-.0331.0456-.05.1267-.05.2422v.3352c0 .1491.0537.224.1617.224a.337.337 0 0 0 .1061-.0187c.0374-.0125.0687-.0225.093-.0312.6385-.1904 1.247-.2859 1.8275-.2859.4968 0 .8451.0912 1.0442.274.1991.1823.2984.4969.2984.9444v.8201c-.5799-.141-1.1023-.211-1.5667-.211-.729 0-1.3088.1804-1.74.5406-.4308.3601-.6467.8432-.6467 1.448 0 .5642.1741 1.013.5224 1.3488.3477.3358.8201.503 1.4168.503.3564 0 .7147-.0705 1.0754-.2109.3608-.1404.6897-.3402.988-.5967l.0625.41c.025.1574.116.236.274.236h.5343c.1654 0 .249-.083.249-.2484V6.4987c-.0006-.6797-.1872-1.1809-.5599-1.5042zm-.6091 4.6c-.2734.2072-.5593.3645-.8576.4725-.2984.108-.5842.1617-.8576.1617-.3233 0-.5717-.085-.7459-.2547-.1741-.1698-.2609-.412-.2609-.7271 0-.721.4682-1.0817 1.4044-1.0817.2153 0 .4369.015.6647.0437.2278.0293.4456.0687.6529.118zM8.7726 6.402c-.1204-.402-.292-.744-.5161-1.0255-.2235-.2815-.4969-.4975-.8202-.6466-.3227-.1492-.6834-.2235-1.0816-.2235-.3727 0-.7378.07-1.0936.211-.3563.141-.6921.3483-1.0073.6216l-.0618-.3982c-.025-.1654-.1205-.2484-.2865-.2484h-.5468c-.1654 0-.2484.083-.2484.2484v8.3662c0 .166.083.2484.2484.2484h.7334c.166 0 .2484-.083.2484-.2484v-2.9086c.5387.4887 1.181.7334 1.9268.7334.4057 0 .7746-.0811 1.106-.2422.3314-.1616.6129-.3876.845-.6778.2323-.2896.4126-.6416.5406-1.0567.1286-.4144.1929-.8788.1929-1.3925.0012-.505-.0593-.9587-.1792-1.3606zM5.982 10.1369c-.5642 0-1.111-.1985-1.6409-.5967V6.0724c.5218-.3813 1.0773-.5717 1.666-.5717 1.1271 0 1.6907.7752 1.6907 2.3243-.0006 1.5417-.5723 2.3119-1.7158 2.3119zm13.0005 1.963l2.735-6.9612c.0575-.141.0868-.2403.0868-.2984 0-.0992-.058-.1491-.1741-.1491h-.696c-.1329 0-.2234.0212-.274.0624-.0499.0418-.0992.133-.1491.274l-1.6784 4.8228-1.7401-4.8228c-.05-.141-.0993-.2322-.1492-.274-.05-.0412-.141-.0624-.274-.0624h-.7459c-.116 0-.1741.0499-.1741.1491 0 .058.0287.1573.0868.2984l2.3992 5.917-.236.6341c-.141.3982-.2983.6716-.4724.8208-.1741.1491-.4188.2234-.7334.2234-.141 0-.2528-.0087-.3352-.025-.083-.0162-.1454-.025-.1866-.025-.1242 0-.1866.0787-.1866.236v.3233c0 .1161.0206.201.0624.2547.0412.0536.1074.0936.1991.118.2066.0574.4432.0873.7084.0873.4725 0 .8557-.1242 1.1497-.3732.2952-.2478.5543-.6585.7777-1.2302m2.7113 4.4233c-2.6276 1.9393-6.4369 2.9704-9.7174 2.9704-4.5975 0-8.7375-1.6996-11.8701-4.5283-.246-.2221-.0269-.5255.269-.3532 3.3798 1.9667 7.5597 3.1513 11.877 3.1513 2.9123 0 6.1136-.6042 9.0596-1.8537.4437-.1891.8163.2921.382.6135m1.0928-1.2483c.3364.4307-.3738 2.204-.691 2.996-.096.2396.11.3364.3271.1548 1.4094-1.179 1.7739-3.65 1.4855-4.0071-.2865-.3539-2.7506-.6585-4.2548.3976-.2316.1623-.1916.387.0649.3557.847-.101 2.7325-.3276 3.0683.103Z" /></svg></svg>
```

### `src/flows/deposit/assets/upi/bhim.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><svg x="10.00" y="40.11" width="80.00" height="19.79" viewBox="0.0 0.0 32.169999 7.9569997"><path d="m0 0 4.466-8.881-9.388-8.88z" fill="#008c44" transform="matrix(.35277777 0 0 -.35277777 30.587739 .009974)" /><path d="m0 0 4.462-8.881-9.392-8.88z" fill="#f47920" transform="matrix(.35277777 0 0 -.35277777 29.48358 .009974)" /><path d="m0 0c-.343-.722-1.036-1.245-1.863-1.35h-.612-12l1.015 3.632h9.259 2.856.618c.464-.115.828-.482.934-.947.014-.105.023-.21.023-.319 0-.055-.003-.11-.008-.164-.001-.023-.001-.045-.003-.068zm-11.478 9.387h9.25 2.897.61c.35-.086.643-.314.813-.619.062-.214.097-.439.097-.671 0-.126-.012-.247-.031-.368l-.033-.116-.123-.444c-.328-.773-1.052-1.336-1.918-1.441h-.588-11.995zm13.288-13.678c.438.337.727.754.866 1.251l1.485 5.322c.136.484.076.89-.177 1.218s-.627.492-1.121.492c.494 0 .961.168 1.401.505.437.337.725.747.86 1.231l1.483 5.315c.145.517.096.943-.145 1.282-.241.338-.618.508-1.131.508h-19.37l-4.922-17.63h19.371c.494 0 .961.169 1.4.506" fill="#6d6e71" transform="matrix(.35277777 0 0 -.35277777 7.06808 4.555754)" /><path d="m0 0-1.947-7.081h-13.974l1.948 7.081h-3.474l-4.835-17.57h3.475l1.941 7.05h13.972l-1.939-7.05h3.475l4.834 17.57z" fill="#6d6e71" transform="matrix(.35277777 0 0 -.35277777 16.557589 .034104)" /><path d="m0 0h-3.498l4.864 17.566h3.497z" fill="#6d6e71" transform="matrix(.35277777 0 0 -.35277777 18.140289 6.252135)" /><path d="m0 0-14.513-12.3-5.062 8.413-2.34 3.887h-.063l-1.102-3.992-3.732-13.523h3.475l2.616 9.479 5.543-9.502 9.176 8.41-2.301-8.387h3.476l3.391 12.293 1.442 5.222z" fill="#6d6e71" transform="matrix(.35277777 0 0 -.35277777 28.43664 .049594)" /><g fill="#414042"><path d="m0 0h.171c.213 0 .371.028.473.083.101.055.168.147.199.277.034.143.016.243-.051.3-.068.058-.216.086-.442.086h-.171zm-.274-1.148h.154c.156 0 .274.005.355.017.08.012.147.032.2.063.063.034.117.081.161.138.044.058.074.121.091.192.019.083.018.155-.003.217-.022.061-.062.109-.122.143-.038.021-.083.035-.135.045-.053.009-.123.014-.214.014h-.135-.154zm-.524-.354.622 2.6h.695c.197 0 .341-.01.431-.031.09-.019.162-.053.218-.099.071-.059.119-.137.143-.233.024-.095.022-.202-.005-.317-.035-.139-.095-.255-.185-.348-.091-.092-.204-.157-.342-.194.155-.023.265-.093.329-.207.065-.114.077-.258.035-.432-.025-.105-.069-.206-.13-.299-.062-.096-.136-.176-.224-.243-.092-.072-.197-.123-.316-.153-.119-.029-.31-.044-.573-.044z" transform="matrix(.35277777 0 0 -.35277777 .287798 7.385575)" /><path d="m0 0 .622 2.6h.447l-.229-.959h1.353l.23.959h.448l-.622-2.6h-.448l.303 1.263h-1.355l-.302-1.263z" transform="matrix(.35277777 0 0 -.35277777 1.199688 7.915445)" /><path d="m0 0h.768l-.14.593c-.008.038-.014.081-.02.131-.005.048-.01.103-.013.164-.03-.057-.057-.111-.086-.159-.029-.049-.057-.095-.084-.136zm.993-1.021-.151.669h-1.091l-.48-.669h-.47l1.98 2.702.685-2.702z" transform="matrix(.35277777 0 0 -.35277777 2.917079 7.555085)" /><path d="m0 0h.081c.237 0 .4.025.491.077.09.053.151.146.183.277.034.144.016.245-.053.303-.069.059-.217.088-.442.088h-.081zm-.106-.329-.279-1.163h-.419l.622 2.599h.624c.183 0 .323-.011.418-.033.096-.022.173-.06.232-.112.07-.063.117-.145.139-.243.023-.1.02-.208-.008-.327-.05-.208-.143-.371-.278-.49-.134-.117-.308-.188-.522-.212l.665-1.182h-.506l-.638 1.163z" transform="matrix(.35277777 0 0 -.35277777 4.219679 7.389025)" /><path d="m0 0h.768l-.14.593c-.008.038-.015.081-.02.131-.005.048-.01.103-.013.164-.03-.057-.058-.111-.086-.159-.03-.049-.058-.095-.084-.136zm.993-1.021-.151.669h-1.091l-.48-.669h-.47l1.98 2.702.684-2.702z" transform="matrix(.35277777 0 0 -.35277777 5.398239 7.555085)" /><path d="m0 0-.537-2.241h-.447l.536 2.241h-.732l.086.358h1.907l-.085-.358z" transform="matrix(.35277777 0 0 -.35277777 6.845859 7.124785)" /><path d="m0 0 .622 2.6h.447l-.622-2.6z" transform="matrix(.35277777 0 0 -.35277777 8.267309 7.915445)" /><path d="m0 0 .646 2.702 1.369-1.589c.037-.045.074-.092.11-.143.037-.051.074-.109.113-.172l.431 1.802h.414l-.646-2.701-1.397 1.618c-.038.044-.072.089-.105.138-.034.049-.064.1-.091.153l-.433-1.808z" transform="matrix(.35277777 0 0 -.35277777 9.062437 7.915445)" /><path d="m0 0-.536-2.241h-.447l.536 2.241h-.732l.086.358h1.906l-.084-.358z" transform="matrix(.35277777 0 0 -.35277777 11.066818 7.124785)" /><path d="m0 0 .622 2.6h1.536l-.086-.359h-1.089l-.156-.652h1.089l-.089-.371h-1.089l-.201-.84h1.089l-.09-.378z" transform="matrix(.35277777 0 0 -.35277777 11.665549 7.915445)" /><path d="m0 0h.081c.237 0 .4.025.491.077.09.053.151.146.183.277.034.144.016.245-.053.303-.069.059-.217.088-.442.088h-.081zm-.106-.329-.279-1.163h-.419l.622 2.599h.624c.183 0 .323-.011.418-.033.096-.022.173-.06.232-.112.07-.063.117-.145.139-.243.023-.1.02-.208-.008-.327-.05-.208-.143-.371-.278-.49-.134-.117-.308-.188-.522-.212l.665-1.182h-.506l-.638 1.163z" transform="matrix(.35277777 0 0 -.35277777 13.082519 7.389025)" /><path d="m0 0 .622 2.6h1.536l-.086-.359h-1.089l-.154-.648h1.089l-.089-.371h-1.089l-.293-1.222z" transform="matrix(.35277777 0 0 -.35277777 13.969998 7.915445)" /><path d="m0 0h.767l-.14.593c-.008.038-.014.081-.02.131-.005.048-.01.103-.013.164-.029-.057-.057-.111-.086-.159-.029-.049-.057-.095-.084-.136zm.993-1.021-.152.669h-1.091l-.479-.669h-.471l1.98 2.702.685-2.702z" transform="matrix(.35277777 0 0 -.35277777 15.336309 7.555085)" /><path d="m0 0c-.103.102-.218.178-.347.229-.129.05-.27.077-.425.077-.301 0-.569-.092-.801-.275-.232-.181-.383-.418-.452-.708-.068-.28-.031-.511.109-.694s.35-.274.63-.274c.162 0 .324.028.484.083.16.054.322.136.484.247l-.115-.479c-.14-.081-.286-.143-.437-.183s-.31-.06-.475-.06c-.211 0-.397.033-.56.098s-.297.161-.403.288c-.104.124-.171.27-.204.439-.031.168-.024.349.021.539.046.191.125.369.237.537.112.167.252.315.419.442s.347.223.539.29c.192.065.392.098.598.098.161 0 .31-.022.446-.067.136-.044.262-.111.379-.201z" transform="matrix(.35277777 0 0 -.35277777 17.276589 7.221245)" /><path d="m0 0 .622 2.6h1.536l-.086-.359h-1.089l-.155-.652h1.089l-.089-.371h-1.089l-.201-.84h1.089l-.091-.378z" transform="matrix(.35277777 0 0 -.35277777 17.716538 7.915445)" /><path d="m0 0 .622 2.6h1.536l-.086-.359h-1.089l-.155-.648h1.089l-.089-.371h-1.089l-.292-1.222z" transform="matrix(.35277777 0 0 -.35277777 19.670248 7.915445)" /><path d="m0 0c.032.131.036.256.014.374-.023.118-.07.224-.143.316-.071.091-.162.162-.272.21-.111.049-.234.075-.37.075-.134 0-.269-.025-.403-.074-.134-.048-.26-.118-.377-.211-.117-.09-.215-.196-.294-.314-.078-.118-.133-.244-.165-.376-.031-.132-.036-.256-.013-.373.022-.117.069-.222.142-.314s.165-.164.275-.211c.11-.049.233-.074.37-.074.134 0 .267.025.4.074.133.047.258.119.377.211.117.092.216.197.294.315.079.117.135.241.165.372m.467 0c-.044-.185-.122-.359-.236-.524-.112-.164-.254-.311-.425-.44-.173-.13-.357-.228-.551-.297-.194-.068-.39-.103-.585-.103-.198 0-.379.035-.542.104-.163.07-.299.168-.406.296-.11.129-.181.275-.215.438-.033.164-.028.339.017.526.044.186.122.36.235.525.112.165.254.312.426.443.17.129.353.226.547.294.195.068.391.101.59.101s.378-.033.54-.101c.161-.068.296-.165.406-.294.109-.132.18-.281.214-.446s.029-.338-.015-.522" transform="matrix(.35277777 0 0 -.35277777 21.73386 7.458635)" /><path d="m0 0h.081c.236 0 .4.025.49.077.09.053.152.146.183.277.034.144.017.245-.053.303-.069.059-.217.088-.442.088h-.081zm-.107-.329-.279-1.163h-.419l.622 2.599h.624c.183 0 .323-.011.418-.033.096-.022.173-.06.233-.112.069-.063.116-.145.138-.243.023-.1.02-.208-.008-.327-.05-.208-.143-.371-.277-.49-.134-.117-.309-.188-.523-.212l.665-1.182h-.506l-.638 1.163z" transform="matrix(.35277777 0 0 -.35277777 22.664699 7.389025)" /><path d="m0 0c0 .02.005.075.016.167.007.075.014.138.018.188-.025-.059-.055-.119-.09-.177-.035-.06-.075-.12-.122-.182l-1.051-1.385-.382 1.413c-.017.059-.029.115-.037.169-.009.055-.016.109-.02.162-.014-.054-.032-.112-.055-.171-.022-.06-.049-.122-.081-.188l-.601-1.28h-.412l1.298 2.71.42-1.641c.006-.026.015-.069.027-.13.01-.06.024-.134.039-.223.045.074.108.169.192.284.023.03.039.054.051.071l1.186 1.639.017-2.71h-.415z" transform="matrix(.35277777 0 0 -.35277777 25.272649 7.462405)" /><path d="m0 0c.031.131.036.256.014.374-.023.118-.071.224-.144.316-.071.091-.162.162-.272.21-.111.049-.234.075-.369.075s-.27-.025-.404-.074c-.134-.048-.26-.118-.377-.211-.117-.09-.215-.196-.293-.314-.079-.118-.134-.244-.166-.376-.031-.132-.036-.256-.013-.373.022-.117.069-.222.143-.314.072-.092.164-.164.275-.211.109-.049.233-.074.37-.074.133 0 .266.025.399.074.133.047.258.119.377.211.117.092.216.197.295.315.079.117.134.241.165.372m.466 0c-.044-.185-.122-.359-.236-.524-.112-.164-.253-.311-.425-.44-.172-.13-.356-.228-.551-.297-.194-.068-.389-.103-.585-.103-.198 0-.379.035-.542.104-.163.07-.299.168-.405.296-.111.129-.182.275-.215.438-.034.164-.028.339.016.526.044.186.123.36.235.525s.254.312.426.443c.17.129.354.226.548.294s.391.101.59.101.378-.033.539-.101c.161-.068.297-.165.407-.294.108-.132.179-.281.213-.446.035-.165.029-.338-.015-.522" transform="matrix(.35277777 0 0 -.35277777 26.895278 7.458635)" /><path d="m0 0 .646 2.702 1.37-1.589c.036-.045.073-.092.11-.143.036-.051.074-.109.112-.172l.432 1.802h.413l-.645-2.701-1.398 1.618c-.038.044-.072.089-.105.138-.034.049-.063.1-.091.153l-.433-1.808z" transform="matrix(.35277777 0 0 -.35277777 27.54193 7.915445)" /><path d="m0 0 .622 2.6h1.536l-.086-.359h-1.089l-.156-.652h1.089l-.089-.371h-1.089l-.201-.84h1.089l-.09-.378z" transform="matrix(.35277777 0 0 -.35277777 29.043668 7.915445)" /><path d="m0 0 .285 1.19-.59 1.41h.47l.366-.882c.008-.024.019-.053.031-.089.011-.037.023-.077.035-.119.026.041.054.08.083.117.028.036.056.069.085.102l.801.871h.448l-1.285-1.41-.286-1.19z" transform="matrix(.35277777 0 0 -.35277777 30.385878 7.915445)" /></g></svg></svg>
```

### `src/flows/deposit/assets/upi/gpay.svg`

```tsx
<svg viewBox="-1.5 -21.5 67 67"
   fill="none"
   version="1.1"
   id="svg4"
  
  
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:xlink="http://www.w3.org/1999/xlink"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg"><rect x="-1.5" y="-21.5" width="67" height="67" fill="#fff"/>
  
  <mask
     id="mask0_7332_2569"
     maskUnits="userSpaceOnUse"
     x="2"
     y="2"
     width="20"
     height="20">
    <path
       d="m 21.2993,10.1765 h -9.3605 v 3.638 h 5.385 c -0.1717,1.3369 -0.9758,2.5375 -2.0329,3.2469 -0.8855,0.6003 -2.0149,0.9641 -3.3521,0.9641 -2.58411,0 -4.77967,-1.7554 -5.56574,-4.1201 -0.19877,-0.6002 -0.31623,-1.2369 -0.31623,-1.9008 0,-0.664 0.11746,-1.3006 0.31623,-1.9009 0.78607,-2.36471 2.98163,-4.12005 5.56574,-4.12005 1.4637,0 2.7648,0.50932 3.8038,1.49159 L 18.5887,4.6103 C 16.863,2.99139 14.6222,2.00003 11.9388,2.00003 8.05362,1.99093 4.70154,4.23741 3.06616,7.51162 2.38852,8.85768 2,10.3766 2,11.9955 2,13.6144 2.38852,15.1333 3.06616,16.4793 4.70154,19.7535 8.05362,22 11.9388,22 c 2.6834,0 4.9332,-0.8913 6.5776,-2.4193 1.8794,-1.7462 2.9636,-4.311 2.9636,-7.3579 0,-0.7094 -0.0632,-1.3915 -0.1807,-2.0463 z"
       fill="#ffffff"
       id="path1" />
  </mask>
  <g
     mask="url(#mask0_7332_2569)"
     id="g1"
     transform="translate(-2,-2.0000025)">
    <rect
       x="1.09668"
       y="1.08154"
       width="21.684601"
       height="21.8281"
       fill="url(#pattern0_7332_2569)"
       id="rect1" />
  </g>
  <path
     d="M 26,18.669498 V 0.99999755 h 5.998 c 1.0566,0 2.0156,0.23032995 2.8771,0.69098995 0.8615,0.4442 1.5442,1.07761 2.0481,1.90021 0.5202,0.80615 0.7802,1.74392 0.7802,2.81331 0,1.05293 -0.26,1.99069 -0.7802,2.81329 -0.5039,0.8226005 -1.1866,1.4642005 -2.0481,1.9249005 -0.8615,0.4442 -1.8205,0.6663 -2.8771,0.6663 h -3.316 v 6.8605 z m 2.682,-9.4270005 h 3.3892 c 0.6339,0 1.1703,-0.1316 1.6092,-0.3949 0.4389,-0.2796 0.7721,-0.6334 0.9997,-1.06112 0.2438,-0.44421 0.3657,-0.90486 0.3657,-1.38197 0,-0.47711 -0.1219,-0.92955 -0.3657,-1.3573 -0.2276,-0.42775 -0.5608,-0.78147 -0.9997,-1.06116 -0.4389,-0.27968 -0.9753,-0.41953 -1.6092,-0.41953 H 28.682 Z"
     fill="#202124"
     id="path2" />
  <path
     d="m 43.4403,19.064398 c -0.9103,0 -1.7067,-0.181 -2.3895,-0.5429 -0.6827,-0.362 -1.2272,-0.8556 -1.6336,-1.4807 -0.3901,-0.6417 -0.5851,-1.3738 -0.5851,-2.1964 0,-0.9048 0.2275,-1.6699 0.6827,-2.295 0.4714,-0.6252 1.089,-1.1023 1.853,-1.4314 0.7802,-0.329 1.6418,-0.4935 2.5845,-0.4935 0.5364,0 1.0241,0.0411 1.463,0.1234 0.4388,0.0658 0.829,0.148 1.1703,0.2467 0.3414,0.0987 0.6096,0.2057 0.8046,0.3209 v -0.6664 c 0,-0.8226005 -0.2926,-1.4806005 -0.8777,-1.9742005 -0.5852,-0.4936 -1.3411,-0.74035 -2.2676,-0.74035 -0.6339,0 -1.2353,0.14805 -1.8043,0.44425 -0.5689,0.2796 -1.0321,0.6663 -1.3898,1.1598 l -1.7798,-1.4066 c 0.3576,-0.51004 0.7883,-0.94602 1.2922,-1.30797 0.5202,-0.36194 1.0972,-0.64163 1.7311,-0.83905 0.634,-0.19743 1.3086,-0.29614 2.0238,-0.29614 1.788,0 3.1696,0.45243 4.1449,1.3573 0.9753,0.88841 1.463,2.13876 1.463,3.7510605 v 7.8723 h -2.5358 v -1.5547 h -0.1463 c -0.2275,0.329 -0.5283,0.6416 -0.9021,0.9378 -0.3576,0.2961 -0.7802,0.5347 -1.2679,0.7156 -0.4876,0.1975 -1.0322,0.2962 -1.6336,0.2962 z m 0.4633,-2.1717 c 0.6827,0 1.2841,-0.1645 1.8042,-0.4936 0.5202,-0.329 0.9266,-0.7568 1.2192,-1.2832 0.3088,-0.5429 0.4632,-1.127 0.4632,-1.7522 -0.3738,-0.2138 -0.8127,-0.3866 -1.3166,-0.5182 -0.5039,-0.1481 -1.0485,-0.2221 -1.6336,-0.2221 -1.0566,0 -1.8124,0.2139 -2.2676,0.6416 -0.4551,0.4278 -0.6827,0.9625 -0.6827,1.6041 0,0.5923 0.2113,1.0776 0.634,1.456 0.4388,0.3784 1.0321,0.5676 1.7799,0.5676 z"
     fill="#202124"
     id="path3" />
  <path
     d="m 56.5878,23.382998 c -0.0487,0.1152 -0.1056,0.2304 -0.1707,0.3455 -0.0487,0.1317 -0.0812,0.2221 -0.0975,0.2715 h -2.8039 c 0.0812,-0.181 0.195,-0.436 0.3413,-0.765 0.1626,-0.3291 0.317,-0.6581 0.4633,-0.9871 0.0975,-0.2139 0.195,-0.4443 0.2926,-0.691 0.1137,-0.2468 0.2275,-0.5018 0.3413,-0.7651 0.1301,-0.2632 0.252,-0.5182 0.3657,-0.765 l 0.9266,-2.0483 -5.1934,-11.8948105 h 2.9258 l 3.5598,8.5880105 h 0.1219 L 61.0985,6.0836875 H 64 L 57.5631,21.087998 c -0.1138,0.2797 -0.2438,0.5758 -0.3901,0.8884 -0.13,0.3126 -0.252,0.5923 -0.3657,0.839 -0.0976,0.2633 -0.1707,0.4525 -0.2195,0.5676 z"
     fill="#202124"
     id="path4" />
  <defs
     id="defs4">
    <pattern
       id="pattern0_7332_2569"
       patternContentUnits="objectBoundingBox"
       width="1"
       height="1">
      <use
         xlink:href="#image0_7332_2569"
         transform="scale(0.0416667)"
         id="use4" />
    </pattern>
    <image
       id="image0_7332_2569"
       width="24"
       height="24"
       preserveAspectRatio="none"
       xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsSAAALEgHS3X78AAAD/klEQVRIiYWVT28cRRDFf9XdszuzXsd2HMlOiCUQAiFuHLjnykfig/EJOCEu/BESQkAgCthx/N+7O7sz0/U4zHp3HcmhpNbUzPS8qnr1qsf09cfiuoQmQja4qaALvd8kEIDB3UUAATAUBkBGGFiAWGHKyBKWGwQk9uf9x3WCeYKy6YHbCNlBBm5LcOujWAQiRsBjiSz0AQBZxDCUKoSR2JuDA+0W7C2DXQUovAfOoc94Bb7M1iJYgpD6b0LBnQkQhrkTVuVvL1YbqNq1f/f+fbbM/l1TSCSezCC1PT11hOgwG8DMl31Qv9q44h7rC9IKeJ2EVveGLBB43MLBHJLD0xoOakiCJ3N41EAUVLl/tmRJK1ix0fnVc4BsARFY17a/QdFdLwDKbu0H3WdM78Let2xGYhQhASNBmyHVMGugriG2+MkT3qZDTqpnXGoXp1eQLPJR/WaloJfV0UZVAAFZIJESBIcOGAG5gyJDU8CjBW3nvFw855vBV/wWPqFhsOK4z38pYYwgEXBMIilz0FySVvWMgAaoBFGozsxvh3TbNdfDxOtwyF92RGPDBykxCaNfyTOvyqckebPUM1hp4KAhXEwe80f5Od8tXnASP+SMPTrig+B33dCyuhwCBn0AC6kv2QIKgiyuy11+Lr7gx/Alpzznkv0l/+8xe2dmpA2KNsyTYaOW43TE23TIaX5G6w9T82BFZiQBpg4RcDkNQgqcy6h2f2IvBurZp1zffkbbPEYqlnQ4mxNh9/S79pMAl+OImcSNYCaYFceMdr7lg+3vmV++YN5WtO0OqNgAF/93lCSATk63IT2Aebhhu5yy7yXH1VNimGHowbG6H2p9lyZuTCVqxFxwIiMT+MWHXGjIhVecquRm/DsTG+Bekn0ASlgeYV5gKujMKXLFIA8BEdS3N506XEiUBn87TAVXGHNl/vWSS9/iZDDhYvcHbnd/JWtAbg6g28YWh1g3JnZjYt4i+IStxS6YGLZbBIW1is58eVXgUpErCs685EolF7GhHr2i06hf0aG7hcEtVh8R24bYZar5Pk2qGeSyb7UC6aWLM8FExhTjlVdcMeRaJSd6xNTHZCVayr5lKghpipQgzsGH5LDA44IiD4k40zjHzamaMelPwZmMIcZrDflHY0TgjXa58h1EpGGMNEREUmjJbuSwIJjj6QbaHRhcUqtAYY/OAjk4QbY+ri+0ntKJ1kPVbPhhQ0MhbBzpxdV6f5qvdtXFhHTsxjkDpiqYqeBMY6YaLdcWLSWdBkvVByQw67AgkKOwANuCOEOxRkq4TehyQcBJ5yTONUQErhhzo21aFdR6xEIVIi3PoP7PZSZMwkkEy5AmuCJSQdYAzGmVyBjejvkPWPkXjnWLlXgAAAAASUVORK5CYII=" />
  </defs>
</svg>
```

### `src/flows/deposit/assets/upi/paytm.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><svg x="5.00" y="35.88" width="90.00" height="28.25" viewBox="0.0 0.0 16.837998 5.2849998"><defs id="defs392" />
  <g id="layer1">
    <g transform="matrix(0.35277777,0,0,-0.35277777,16.777056,1.5610286)" id="g52">
      <path id="path54" style="fill:#54c1f0;fill-opacity:1;fill-rule:nonzero;stroke:none" d="M 0,0 C -0.433,1.238 -1.613,2.127 -2.999,2.127 H -3.028 C -3.929,2.127 -4.741,1.752 -5.319,1.15 -5.898,1.752 -6.71,2.127 -7.61,2.127 h -0.029 c -0.792,0 -1.516,-0.29 -2.072,-0.77 V 1.601 C -9.73,1.844 -9.93,2.035 -10.177,2.035 h -2.126 c -0.26,0 -0.47,-0.21 -0.47,-0.471 V -9.981 c 0,-0.261 0.21,-0.471 0.47,-0.471 h 2.126 c 0.237,0 0.432,0.177 0.463,0.406 l -10e-4,8.288 c 0,0.029 10e-4,0.056 0.004,0.083 0.034,0.37 0.305,0.674 0.733,0.712 h 0.079 0.223 0.09 c 0.179,-0.016 0.33,-0.079 0.449,-0.174 0.185,-0.147 0.288,-0.373 0.288,-0.621 l 0.008,-8.247 c 0,-0.261 0.211,-0.472 0.47,-0.472 h 2.126 c 0.251,0 0.455,0.2 0.467,0.449 l -0.001,8.281 c -0.001,0.272 0.125,0.518 0.346,0.664 0.109,0.07 0.24,0.117 0.391,0.131 h 0.079 0.223 0.09 c 0.46,-0.04 0.738,-0.389 0.737,-0.795 l 0.008,-8.236 c 0,-0.261 0.211,-0.471 0.47,-0.471 h 2.126 c 0.259,0 0.47,0.21 0.47,0.471 v 8.858 C 0.161,-0.521 0.093,-0.264 0,0" />
    </g>
    <g transform="matrix(0.35277777,0,0,-0.35277777,11.699676,0.85374862)" id="g56">
      <path id="path58" style="fill:#54c1f0;fill-opacity:1;fill-rule:nonzero;stroke:none" d="m 0,0 h -1.216 v 1.97 0 c 0,0.002 0,0.004 0,0.006 0,0.237 -0.192,0.429 -0.429,0.429 C -1.673,2.405 -1.7,2.401 -1.726,2.396 -3.074,2.026 -2.804,0.159 -5.265,0 H -5.32 -5.504 c -0.036,0 -0.07,-0.005 -0.103,-0.012 h -0.002 l 0.002,-10e-4 C -5.817,-0.06 -5.975,-0.246 -5.975,-0.47 v -2.126 c 0,-0.259 0.211,-0.47 0.471,-0.47 h 1.283 l -0.002,-9.015 c 0,-0.257 0.208,-0.465 0.465,-0.465 h 2.102 c 0.256,0 0.464,0.208 0.464,0.465 l 10e-4,9.015 H 0 c 0.259,0 0.47,0.211 0.47,0.47 V -0.47 C 0.47,-0.211 0.259,0 0,0" />
    </g>
    <g transform="matrix(0.35277777,0,0,-0.35277777,9.0012361,0.85374862)" id="g60">
      <path id="path62" style="fill:#233266;fill-opacity:1;fill-rule:nonzero;stroke:none" d="M 0,0 H -2.126 C -2.385,0 -2.595,-0.211 -2.595,-0.47 V -4.866 C -2.6,-5.138 -2.82,-5.356 -3.093,-5.356 h -0.89 c -0.276,0 -0.499,0.222 -0.499,0.498 L -4.49,-0.47 C -4.49,-0.211 -4.701,0 -4.96,0 h -2.126 c -0.26,0 -0.47,-0.211 -0.47,-0.47 v -4.818 c 0,-1.83 1.305,-3.135 3.136,-3.135 0,0 1.374,0 1.416,-0.008 0.248,-0.028 0.441,-0.236 0.441,-0.492 0,-0.253 -0.189,-0.46 -0.434,-0.491 -0.012,-0.002 -0.023,-0.005 -0.036,-0.007 l -3.109,-0.011 c -0.26,0 -0.47,-0.211 -0.47,-0.47 v -2.125 c 0,-0.26 0.21,-0.47 0.47,-0.47 h 3.476 c 1.832,0 3.136,1.304 3.136,3.135 V -0.47 C 0.47,-0.211 0.26,0 0,0" />
    </g>
    <g transform="matrix(0.35277777,0,0,-0.35277777,1.7417071,2.2279886)" id="g64">
      <path id="path66" style="fill:#233266;fill-opacity:1;fill-rule:nonzero;stroke:none" d="m 0,0 v -0.992 -0.32 c 0,-0.275 -0.223,-0.499 -0.498,-0.499 l -1.349,-0.001 v 2.629 h 1.349 C -0.223,0.817 0,0.595 0,0.319 Z M 0.187,3.896 H -4.46 c -0.255,0 -0.461,-0.207 -0.461,-0.461 V 1.352 c 0,-0.004 0.001,-0.008 0.001,-0.012 0,-0.01 -0.001,-0.02 -0.001,-0.029 V -5.37 -8.117 c 0,-0.256 0.192,-0.465 0.43,-0.471 h 0.04 2.126 c 0.259,0 0.47,0.21 0.47,0.47 l 0.008,3.231 h 2.034 c 1.702,0 2.888,1.181 2.888,2.89 v 2.999 c 0,1.709 -1.186,2.894 -2.888,2.894" />
    </g>
    <g transform="matrix(0.35277777,0,0,-0.35277777,4.8535941,3.9887686)" id="g68">
      <path id="path70" style="fill:#233266;fill-opacity:1;fill-rule:nonzero;stroke:none" d="M 0,0 V -0.332 C 0,-0.359 -0.004,-0.385 -0.008,-0.41 -0.013,-0.434 -0.02,-0.457 -0.028,-0.479 -0.094,-0.665 -0.28,-0.8 -0.501,-0.8 h -0.885 c -0.276,0 -0.501,0.21 -0.501,0.468 v 0.401 c 0,0.005 -10e-4,0.01 -10e-4,0.015 l 10e-4,1.067 v 0.002 0.118 0.214 l 0.001,0.003 c 10e-4,0.257 0.224,0.465 0.5,0.465 h 0.885 C -0.224,1.953 0,1.744 0,1.485 Z m -0.338,8.875 h -2.95 C -3.549,8.875 -3.76,8.677 -3.76,8.434 V 7.607 c 0,-0.005 10e-4,-0.011 10e-4,-0.016 0,-0.006 -10e-4,-0.012 -10e-4,-0.018 V 6.44 c 0,-0.257 0.224,-0.467 0.5,-0.467 h 2.809 c 0.222,-0.035 0.398,-0.197 0.423,-0.45 V 5.249 C -0.053,5.008 -0.227,4.832 -0.439,4.812 H -1.83 c -1.85,0 -3.168,-1.229 -3.168,-2.955 v -2.409 -0.063 c 0,-1.716 1.133,-2.937 2.97,-2.937 h 3.855 c 0.692,0 1.253,0.524 1.253,1.169 v 8.067 c 0,1.956 -1.008,3.191 -3.418,3.191" />
    </g>
  </g>
</svg></svg>
```

### `src/flows/deposit/assets/upi/phonepe.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><svg x="1.92" y="1.92" width="20.16" height="20.16" viewBox="0.0 0.0 24.0 24.0"><path fill="#5F259F" d="M10.206 9.941h2.949v4.692c-.402.201-.938.268-1.34.268-1.072 0-1.609-.536-1.609-1.743V9.941zm13.47 4.816c-1.523 6.449-7.985 10.442-14.433 8.919C2.794 22.154-1.199 15.691.324 9.243 1.847 2.794 8.309-1.199 14.757.324c6.449 1.523 10.442 7.985 8.919 14.433zm-6.231-5.888a.887.887 0 0 0-.871-.871h-1.609l-3.686-4.222c-.335-.402-.871-.536-1.407-.402l-1.274.401c-.201.067-.268.335-.134.469l4.021 3.82H6.386c-.201 0-.335.134-.335.335v.67c0 .469.402.871.871.871h.938v3.217c0 2.413 1.273 3.82 3.418 3.82.67 0 1.206-.067 1.877-.335v2.145c0 .603.469 1.072 1.072 1.072h.938a.432.432 0 0 0 .402-.402V9.874h1.542c.201 0 .335-.134.335-.335v-.67z" /></svg></svg>
```

### `src/flows/deposit/assets/upi/whatsapp.svg`

```tsx
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><svg x="3.36" y="3.36" width="17.28" height="17.28" viewBox="0.0 0.0 24.0 24.0"><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg></svg>
```

### `src/flows/deposit/copy.json`

```json
{
  "addMoney.title": "Add money",
  "addMoney.cta": "Add {amount}",
  "addMoney.tooLow": "Minimum {min}",
  "addMoney.tooHigh": "Maximum {max} per deposit",
  "addMoney.range": "Min {min} · Max {max}",
  "addMoney.quickLabel": "Add to amount",
  "addMoney.upi": "UPI · {app}",
  "handoff.title": "Add money",
  "handoff.groupLabel": "Payment",
  "handoff.cancel": "Cancel payment",
  "handoff.heading": "Approve {amount} in {app}",
  "handoff.description": "Keep this screen open — we’ll update as soon as you pay",
  "handoff.provider": "{app} · UPI app",
  "handoff.step1": "Pick the bank account (it must be your verified one)",
  "handoff.step2": "Enter your UPI PIN to approve",
  "processing.title": "Confirming your payment",
  "processing.description": "This takes a few seconds",
  "success.groupLabel": "Next",
  "success.cta": "Start investing",
  "success.title": "{amount} added",
  "success.description": "It’s in your Lemonn balance, ready to invest",
  "success.receiptLabel": "Payment receipt",
  "success.paidWith": "Paid with",
  "success.reference": "Reference no.",
  "success.time": "Time",
  "failed.groupLabel": "Try again",
  "failed.retry": "Try again",
  "failed.change": "Change payment method",
  "failed.title": "Payment didn’t go through",
  "failed.description": "If money left your bank, it comes back in 3–5 working days. Nothing was added to Lemonn.",
  "pending.title": "Waiting for your bank",
  "pending.description": "Your bank hasn’t confirmed the {amount} payment yet. This usually takes up to 30 minutes. We’ll add it to your wallet as soon as it does.",
  "pending.refund": "If money left your bank and doesn’t reach Lemonn, it comes back in 3–5 working days.",
  "pending.receiptLabel": "Payment details",
  "pending.status": "Status",
  "pending.statusValue": "Waiting for bank",
  "pending.groupLabel": "Payment pending",
  "pending.done": "Done",
  "addMoney.available": "{amount} available",
  "addMoney.change": "Change",
  "success.done": "Done",
  "bank.method": "UPI",
  "bank.addTitle": "Add a bank account",
  "bank.addDescription": "Only from an account in your name",
  "bank.sheetTitle": "Pay from",
  "bank.addAnother": "Add another bank account",
  "addMoney.addBankCta": "Add bank account",
  "addBank.screenTitle": "Add bank account",
  "addBank.description": "Only your own bank accounts can add or withdraw money",
  "addBank.accountNumber": "Account number",
  "addBank.confirmNumber": "Confirm account number",
  "addBank.ifsc": "IFSC",
  "addBank.ifscFound": "{bank} · {branch}",
  "addBank.note": "We send ₹1 to check the account is in your name. It comes back to you.",
  "addBank.cta": "Verify account",
  "addBank.actionsLabel": "Verify bank account",
  "verifyBank.title": "Verifying your account",
  "verifyBank.description": "Sending ₹1 to {bank} ••{last4} to check the account is in your name",
  "bankAdded.title": "Bank account added",
  "bankAdded.description": "{bank} ••{last4} is verified in your name. You can add and withdraw money with it.",
  "bankAdded.detailsLabel": "Bank account details",
  "bankAdded.name": "Name on account",
  "bankAdded.bank": "Bank",
  "bankAdded.account": "Account number",
  "bankAdded.ifsc": "IFSC",
  "bankAdded.check": "₹1 check",
  "bankAdded.refunded": "Refunded",
  "bankAdded.groupLabel": "Next",
  "bankAdded.cta": "Continue",
  "bankFailed.title": "Couldn’t add this account",
  "bankFailed.description": "This account is in the name of {name}, not {you} as on your PAN. Add a bank account in your own name. The ₹1 comes back to it.",
  "bankFailed.groupLabel": "Try again",
  "bankFailed.retry": "Try another account",
  "bankFailed.back": "Back to Add money",
  "addBank.accountPlaceholder": "Enter account number",
  "addBank.confirmPlaceholder": "Enter account number again",
  "addBank.ifscPlaceholder": "e.g. SBIN0001537",
  "addBank.usIfscPlaceholder": "e.g. KKBK0000958",
  "addBank.usBanks": "For US Stocks, add an account at one of these banks. Only they can send money abroad.",
  "addBank.usBanksLabel": "Supported banks for US Stocks",
  "addBank.usNotSupported": "{bank} can't send money abroad for US Stocks. Use an account at ICICI, HDFC, Kotak, IDFC FIRST or Axis Bank.",
  "addBank.mismatch": "Account numbers don’t match",
  "addBank.ifscNotFound": "We couldn’t find this IFSC. Check it on your cheque book or passbook.",
  "addMoney.netBanking": "Above {max}: you’ll pay by net banking",
  "options.title": "Payment options",
  "options.adding": "Adding {amount}",
  "options.info": "Funds transferred from any unverified UPI ID or bank account will be refunded in 7–10 working days.",
  "options.upiTitle": "UPI options",
  "options.maxLakh": "(Max: ₹{lakh} Lakhs)",
  "options.upiLabel": "UPI apps",
  "options.moreUpi": "More UPI apps",
  "options.noUpi": "No UPI apps found on your device",
  "options.netTitle": "Net banking",
  "options.netNoteAbove": "UPI works up to {max}. Pay this amount by net banking.",
  "options.netLabel": "Banks for net banking",
  "options.transferTitle": "Bank transfer",
  "options.transferDescription": "IMPS, NEFT & RTGS transfer accepted",
  "options.beneficiary": "Add Lemonn as a beneficiary or payee in your registered bank account to transfer funds",
  "options.noUpiApps": "Do not deposit using UPI apps",
  "options.select": "Select",
  "options.upiBank": "Use only this bank in your UPI app",
  "options.transferHow": "How to pay with NEFT / IMPS",
  "options.pay": "Pay {amount}",
  "options.upiBankLabel": "UPI bank: {bank}. Change",
  "method.upi": "UPI · {app}",
  "method.netbanking": "Net banking",
  "addMoney.upiNote": "Use UPI for payments ",
  "addMoney.upiLimit": "up to {max} only",
  "addMoney.netNote": "Use net banking for payments ",
  "addMoney.netLimit": "above {max}",
  "moreUpi.title": "UPI options",
  "moreUpi.description": "Select one of the UPI apps available on your phone to complete the payment",
  "transfer.title": "Bank details",
  "transfer.heading": "Transfer via bank",
  "transfer.beneficiaryNote": "Add Lemonn as a beneficiary or payee in your registered bank account to transfer funds",
  "transfer.noUpi": "Do not deposit using UPI apps",
  "transfer.primary": "Primary bank account",
  "transfer.primaryNote": "Only IMPS transfer accepted",
  "transfer.alternate": "Alternate bank account",
  "transfer.alternateNote": "IMPS, NEFT & RTGS transfer accepted",
  "transfer.listLabel": "{title} details",
  "transfer.beneficiary": "Beneficiary",
  "transfer.bankName": "Bank name",
  "transfer.accountNumber": "Account number",
  "transfer.ifsc": "IFSC code",
  "transfer.accountType": "Account type",
  "transfer.footer": "Deposit funds into your Lemonn wallet securely from your registered bank account",
  "transfer.groupLabel": "Leave bank details",
  "transfer.home": "Return home",
  "netbank.title": "Add money",
  "netbank.groupLabel": "Payment",
  "netbank.cancel": "Cancel payment",
  "netbank.heading": "Pay {amount} in {bank} net banking",
  "netbank.description": "Keep this screen open — we’ll update as soon as you pay",
  "netbank.provider": "{bank} · net banking",
  "netbank.step1": "Log in to net banking with your own account",
  "netbank.step2": "Approve the payment with the OTP your bank sends",
  "success.method.netbanking": "Net banking · {bank}",
  "depositPending.title": "Deposit pending",
  "depositPending.description": "We’ll notify you when this is done.",
  "depositPending.groupLabel": "Deposit pending",
  "depositPending.cta": "View transaction details",
  "depositError.title": "Something went wrong",
  "depositError.description": "Please try again after sometime.",
  "depositError.groupLabel": "Try again",
  "depositError.retry": "Try again",
  "addMoney.limitsTitle": "Deposit limits",
  "addMoney.limitUpi": "UPI: min {min} · max {max}",
  "addMoney.limitNet": "Net banking: min {min} · max {max}",
  "offer.earn": "You get {free} free brokerage · ≈ {orders} orders at ₹0",
  "offer.more": "Add {min} or more to get free brokerage",
  "ftux.tiersLabel": "Pick an amount",
  "ftux.startTitle": "Add {min} or more to get free brokerage",
  "ftux.moreTitle": "Add {more} more to get free brokerage",
  "ftux.rate": "{count} orders at ₹0 brokerage for every ₹1,000 you add",
  "ftux.progressLabel": "Towards free brokerage",
  "ftux.progressValue": "{amount} of {min}"
}
```

### `src/flows/deposit/copy.ts`

```ts
import { makeCopy } from '../../shared/copy'
import copy from './copy.json'

/** Every user-facing string of Deposit is in copy.json: t('addMoney.title'), t('addMoney.cta', { amount }). */
export const t = makeCopy('deposit', copy)
```

### `src/flows/deposit/data.ts`

```ts
import type { LinkedBank } from '../../shared/data/user'
import { addBankForUs } from '../../shared/userStatus'
import gpayLogo from './assets/upi/gpay.svg'
import phonepeLogo from './assets/upi/phonepe.svg'
import paytmLogo from './assets/upi/paytm.svg'
import bhimLogo from './assets/upi/bhim.svg'
import amazonpayLogo from './assets/upi/amazonpay.svg'
import whatsappLogo from './assets/upi/whatsapp.svg'

/** First deposit (and any "Add money"). */
export const MIN_DEPOSIT = 100
/** Net banking limit per deposit: above the UPI limit the money goes by net banking (deposit-22). */
export const MAX_DEPOSIT = 50_00_000
/** UPI limit per deposit, ₹5 lakh (live app, 1 Dec: "UPI Transfer limit Min ₹100 | Max ₹5,00,000"). Above it: net banking. */
export const UPI_LIMIT = 5_00_000
export const quickAmounts = [500, 1000, 5000, 10000]
export const defaultAmount = 1000
/** Lemonn balance (₹) before the first deposit. From the wallet, Add money shows the user's ₹ balance (useInrBalance). */
export const firstBalance = 0

/** Welcome offer shown on the first deposit (live app copy, reworded). */
export const firstDepositPerks = ['No account maintenance charges for a year', 'Lifetime free demat AMC on your first deposit']

/** `logo`: the app's real mark (square, on white; the live app shows the icon the phone gives it). None = initials. */
export type PaymentMethod = { id: string; name: string; detail: string; logo?: string }
export const upiApp: PaymentMethod = { id: 'phonepe', name: 'PhonePe', detail: 'HDFC Bank ••7821', logo: phonepeLogo }

/** UPI apps on the phone (the live app lists the installed ones; three show, the rest sit behind "More UPI apps"). */
export const upiApps: PaymentMethod[] = [
  { id: 'gpay', name: 'Google Pay', detail: 'HDFC Bank ••7821', logo: gpayLogo },
  upiApp,
  { id: 'paytm', name: 'Paytm', detail: 'HDFC Bank ••7821', logo: paytmLogo },
]
export const moreUpiApps: PaymentMethod[] = [
  { id: 'bhim', name: 'BHIM', detail: 'HDFC Bank ••7821', logo: bhimLogo },
  { id: 'amazonpay', name: 'Amazon Pay', detail: 'HDFC Bank ••7821', logo: amazonpayLogo },
  { id: 'cred', name: 'CRED', detail: 'HDFC Bank ••7821' },
  { id: 'navi', name: 'Navi', detail: 'HDFC Bank ••7821' },
  { id: 'whatsapp', name: 'WhatsApp Pay', detail: 'HDFC Bank ••7821', logo: whatsappLogo },
]
/** The method being paid with, for the screens after the payment options (the prototype's memory, see index.tsx). */
let chosen: PaymentMethod = upiApp
export const setPaymentMethod = (m: PaymentMethod) => { chosen = m }
export const paymentMethod = () => chosen

/**
 * How Add money pays (the method row on its dock; picked on Payment options, kept until changed — the prototype's
 * memory). UPI: an app, and the linked bank the UPI app must pay from (the live app only accepts that one). Net banking:
 * a linked bank. `bankId` undefined = the first linked bank.
 */
export type DepositMethod = { kind: 'upi'; appId: string; bankId?: string } | { kind: 'netbanking'; bankId?: string }
let method: DepositMethod = { kind: 'upi', appId: upiApp.id }
export const depositMethod = () => method
export const setDepositMethod = (m: DepositMethod) => { method = m }
/** Every UPI app the prototype knows: the three shown, then the ones behind "More UPI apps". */
export const allUpiApps = [...upiApps, ...moreUpiApps]
export const findUpiApp = (id: string) => allUpiApps.find((a) => a.id === id) ?? upiApp

/** Lemonn's own accounts for "Bank transfer" (live app, static). The primary takes IMPS only. */
export type BeneficiaryAccount = { id: string; beneficiary: string; bankName: string; accountNumber: string; ifsc: string; accountType: string }
export const beneficiaryAccounts: BeneficiaryAccount[] = [
  { id: 'primary', beneficiary: 'Nu Investors Technologies Pvt Ltd USCNBA', bankName: 'Axis Bank', accountNumber: '924020049838623', ifsc: 'UTIB0000004', accountType: 'Current' },
  { id: 'alternate', beneficiary: 'Nu Investors Technologies Pvt Ltd USCNB Account', bankName: 'HDFC Bank', accountNumber: '57500000922845', ifsc: 'HDFC0000060', accountType: 'Current' },
]

export const receipt = { reference: 'LMN2410161146', time: '16 Oct 2026, 11:46 AM' }

/** The account added on Add bank account (deposit-12): a second bank. Verified, it joins the linked banks. */
export const newBank: LinkedBank = { id: 'sbi', bank: 'State Bank of India', accountNumber: '38291045526', ifsc: 'SBIN0001537', type: 'Savings', branch: 'Bandra West, Mumbai', logoSymbol: 'SBIN', last4: '5526' }
/** The sample account added from US Stocks (deposit-16): it has to be at a bank that can send money abroad. */
export const usNewBank: LinkedBank = { id: 'kotak', bank: 'Kotak Mahindra Bank', accountNumber: '7412589630', ifsc: 'KKBK0000958', type: 'Savings', branch: 'Lower Parel, Mumbai', logoSymbol: 'KOTAKBANK', last4: '9630' }

// The account being added (typed on Add bank account), for the screens after it. Opened straight from the list, they
// show the sample account (the US one when Add bank account was opened from US Stocks).
let adding: LinkedBank | undefined
export const setBankBeingAdded = (bank: LinkedBank) => { adding = bank }
export const bankBeingAdded = () => adding ?? (addBankForUs() ? usNewBank : newBank)

/** Indian bank account numbers run 9 to 18 digits. */
export const ACCOUNT_DIGITS = { min: 9, max: 18 }
export const IFSC_LENGTH = 11

/**
 * Banks by the first 4 letters of the IFSC (name and NSE symbol, for the logo), for "IFSC found" on Add bank account.
 * Real app: an IFSC lookup API.
 */
const ifscBanks: Record<string, { bank: string; symbol: string }> = {
  SBIN: { bank: 'State Bank of India', symbol: 'SBIN' },
  HDFC: { bank: 'HDFC Bank', symbol: 'HDFCBANK' },
  ICIC: { bank: 'ICICI Bank', symbol: 'ICICIBANK' },
  UTIB: { bank: 'Axis Bank', symbol: 'AXISBANK' },
  KKBK: { bank: 'Kotak Mahindra Bank', symbol: 'KOTAKBANK' },
  IDFB: { bank: 'IDFC FIRST Bank', symbol: 'IDFCFIRSTB' },
  PUNB: { bank: 'Punjab National Bank', symbol: 'PNB' },
  BARB: { bank: 'Bank of Baroda', symbol: 'BANKBARODA' },
  YESB: { bank: 'Yes Bank', symbol: 'YESBANK' },
}

/** The bank (and the branch, for the sample accounts' IFSCs) an IFSC belongs to; undefined when it isn't found. */
export function findIfsc(ifsc: string): { bank: string; branch?: string; symbol: string } | undefined {
  const sample = [newBank, usNewBank].find((b) => b.ifsc === ifsc)
  if (sample) return { bank: sample.bank, branch: sample.branch, symbol: sample.logoSymbol }
  return ifscBanks[ifsc.slice(0, 4)]
}

/** The account typed on Add bank account, as a linked bank (once verified). */
export function bankFromEntry(accountNumber: string, ifsc: string): LinkedBank | undefined {
  const found = findIfsc(ifsc)
  if (!found) return undefined
  return { id: `new-${ifsc}`, bank: found.bank, accountNumber, ifsc, type: 'Savings', branch: found.branch ?? ifsc, logoSymbol: found.symbol, last4: accountNumber.slice(-4) }
}

/** The name the bank returns on the ₹1 check when it's someone else's account (deposit-15). */
export const mismatchName = 'Priya S Nair'
```

### `src/flows/deposit/index.tsx`

```tsx
import { useState, type ComponentProps } from 'react'
import { WaiverCredited, markWaiverCelebrated } from '../../shared/ui/WaiverCredited'
import { creditFirstDeposit, markReturnClaimed, useNewUser, useReturningUser } from '../../shared/userStatus'
import type { Flow, Go } from '../types'
import { AddBank } from './screens/AddBank'
import { AddMoney } from './screens/AddMoney'
import { BankAdded, BankFailed, VerifyingBank } from './screens/BankVerify'
import { useFlowOption, usePreview } from '../../shared/prototype'
import { addBankForUs, addBankReturnScreen, newlyLinkedBank, startAddBank } from '../../shared/userStatus'
import { BankTransfer } from './screens/BankTransfer'
import { DepositError, DepositPending, Failed, NetBankingHandoff, Pending, Processing, Success, UpiHandoff } from './screens/Payment'
import { PaymentOptions } from './screens/PaymentOptions'
import { defaultAmount, findUpiApp, firstBalance, newBank, setBankBeingAdded, setDepositMethod, setPaymentMethod, UPI_LIMIT, type DepositMethod } from './data'
import { linkedBanks } from '../../shared/data/user'
import { offerAmount } from '../../shared/data/brokerageOffer'
import { t } from './copy'
import { PAYMENT_CASE } from './paymentCase'

/** The INR wallet (Wallet · Indian tab) in the US Stocks flow: where "Deposit" there comes from and returns to. */
const WALLET = 'us-stocks-53'

/** Where the add-money being paid was opened from, and how much: the prototype's memory for the screens after it. */
let origin: 'first' | 'wallet' = 'first'

/**
 * Money added (9 Dec, the user). A first deposit (the user had no money yet): success doesn't show this receipt but the
 * waiver celebration (shared WaiverCredited: coin, confetti, the waiver balance); Start trading / ✕ credits it (user
 * status → "First deposit · waiver credited") and lands on the Stocks home, which doesn't play it again. Pending and
 * failed keep their own screens. Every later deposit: this receipt, as before.
 */
function MoneyAdded(props: ComponentProps<typeof Success>) {
  const newUser = useNewUser()
  const returning = useReturningUser()
  // fixed at arrival: crediting turns newUser off. A returning user gets the waiver too (the welcome-back offer, 16 Dec).
  const [first] = useState(newUser || returning)
  if (!first) return <Success {...props} />
  // The returning user's offer is claimed once the money lands: the home's gold pill goes.
  const done = () => { if (newUser) creditFirstDeposit(); if (returning) markReturnClaimed(); markWaiverCelebrated(); props.onStart?.() }
  return <WaiverCredited returning={returning} onStart={done} onClose={done} />
}
let paying = defaultAmount

/** Where Return home / the pending screen's button leave the flow: the wallet it was opened from, or the app after the first deposit. */
const home = (go: Go) => go(origin === 'wallet' ? WALLET : 'stocks-01')

/** Payment options in one state (₹ amount from Add money; the default is the sample amount). */
const paymentOptions = (go: Go, amount: number, state: { aboveUpi?: boolean; moreOpen?: boolean; bankOpen?: boolean; noUpiApps?: boolean } = {}) => {
  const toAddMoney = () => go(origin === 'wallet' ? 'deposit-09' : 'deposit-01')
  return (
    <PaymentOptions
      {...state}
      amount={amount}
      onBack={toAddMoney}
      onSelect={setDepositMethod}
      onAddBank={() => go('deposit-12')}
      onTransfer={() => go('deposit-21')}
    />
  )
}

/** Add ₹X: pays with the method picked on Payment options — the UPI app's approval, or the bank's net banking. */
const pay = (go: Go, method: DepositMethod) => {
  if (method.kind === 'upi') {
    setPaymentMethod(findUpiApp(method.appId))
    go('deposit-02')
  } else {
    const bank = [...linkedBanks, newlyLinkedBank()].find((b) => b?.id === method.bankId)
    setPaymentMethod({ id: 'netbanking', name: t('method.netbanking'), detail: bank?.bank ?? '' })
    go('deposit-23')
  }
}

/** The Add money screen in one state: `from` decides the perks, the balance, where back goes and where the receipt ends. */
const addMoney = (go: Go, from: 'first' | 'wallet', initial?: string, state: { noBank?: boolean; offer?: boolean } = {}) => (
  <AddMoney
    {...state}
    initial={initial}
    onAddBank={() => go('deposit-12')}
    first={from === 'first'}
    balance={from === 'first' ? firstBalance : undefined /* the user's ₹ balance (9 Dec) */}
    onBack={() => go(from === 'first' ? 'kyc-20' : WALLET)}
    onMethod={(amount) => { origin = from; paying = amount; go(amount > UPI_LIMIT ? 'deposit-22' : 'deposit-19') }}
    onPay={(amount, method) => { origin = from; paying = amount; pay(go, method) }}
  />
)

/** The ₹1 name check's outcome (prototype setting): matched → Bank account added, didn't match → not added (deposit-15). */
const NAME_CHECK = { id: 'nameCheck', default: 'match' } as const
function VerifyingStep() {
  const check = useFlowOption('deposit', NAME_CHECK.id, NAME_CHECK.default)
  return <VerifyingBank next={check === 'mismatch' ? 'deposit-15' : 'deposit-14'} />
}

/** First deposit — after Account setup: add money over UPI, confirm, receipt → the app. Also the "Add money" flow (from the INR wallet). */
export const deposit: Flow = {
  id: 'deposit',
  title: 'First deposit',
  description: 'Add money after account setup: amount, payment options (UPI, net banking, bank transfer), confirmation, receipt, pending or failure.',
  figmaFile: 'sG24GPizTdwbMBxLm0IpTA',
  options: [
    // 8 Dec: the cases Payment options can be in (live app logic, see paymentCase.ts), beside the phone.
    {
      id: PAYMENT_CASE.id,
      group: 'Payment options',
      label: 'Payment case',
      values: [
        { value: 'first', label: 'First deposit · 1 KYC bank' },
        { value: 'many', label: 'More banks linked' },
        { value: 'noUpi', label: 'No UPI apps on the phone' },
        { value: 'noNb', label: 'Bank without net banking' },
        { value: 'transferOnly', label: 'No UPI, no net banking' },
      ],
      default: PAYMENT_CASE.default,
      floatOn: ['deposit-19', 'deposit-20', 'deposit-26', 'deposit-27', 'deposit-22', 'deposit-31'],
    },
    // 28 Nov: Add bank account's ₹1 name check — so "not added" (deposit-15) can be reached in the prototype, not only
    // from the screen list.
    {
      id: NAME_CHECK.id,
      group: 'Add bank account',
      label: '₹1 name check',
      values: [{ value: 'match', label: 'Name matches' }, { value: 'mismatch', label: 'Name doesn’t match' }],
      default: NAME_CHECK.default,
      floatOn: ['deposit-12', 'deposit-13', 'deposit-16'],
    },
  ],
  screens: [
    { id: 'deposit-01', name: 'Add money', figma: '5436:7952', note: 'First deposit, ₹1,000 typed. One big amount on the app keypad (L3 has none, drawn locally); "+" chips add to it. Perks only on the first deposit. Groww-style layout, not the busy live screen.', render: (go) => addMoney(go, 'first', String(defaultAmount)) },
    { id: 'deposit-28', name: 'Add money · first deposit offer', figma: '', badge: 'new', badgeNote: 'Not in Figma', note: 'Where the home’s first-deposit offer banner goes (Add money, no amount: not everyone can add ₹5,000 up front). Nothing typed; chips set the amount to the offer’s tiers (₹2,000 … ₹25,000); under the limits, a progress bar to ₹2,000: “Add ₹2,000 or more to get free brokerage · 50 orders at ₹0 brokerage for every ₹1,000 you add”. V1’s card passes its picked amount instead.', render: (go) => addMoney(go, 'first', '', { offer: true }) },
    { id: 'deposit-29', stateOf: 'deposit-28', name: 'Add money · offer, below ₹2,000', figma: '', badge: 'new', note: '₹1,500 typed: the bar is three-quarters full, “Add ₹500 more to get free brokerage”. The deposit itself is allowed (from ₹100); only the offer needs ₹2,000.', render: (go) => addMoney(go, 'first', '1500', { offer: true }) },
    { id: 'deposit-30', stateOf: 'deposit-28', name: 'Add money · offer, ₹5,000', figma: '', badge: 'new', note: '₹5,000 picked: “What you get” — In your wallet ₹5,000 (yours to invest or withdraw) and Free brokerage 250 orders (₹0 brokerage on each, worth ₹5,000, not cash), so the brokerage is never read as money in the wallet.', render: (go) => addMoney(go, 'first', '5000', { offer: true }) },
    { id: 'deposit-06', name: 'Add money · empty', figma: '', note: 'Nothing typed: amount in grey, limits under it, the button is off.', render: (go) => addMoney(go, 'first') },
    { id: 'deposit-07', name: 'Add money · below minimum', figma: '', note: '₹50: the line under the amount turns red ("Minimum ₹100"), the button is off.', render: (go) => addMoney(go, 'first', '50') },
    { id: 'deposit-08', name: 'Add money · above maximum', figma: '', note: '₹60,00,000: red "Maximum ₹50,00,000 per deposit", the button is off. (Between ₹5,00,000 and ₹50,00,000 the line reads "Above ₹5,00,000: you’ll pay by net banking" and Add goes to deposit-22.)', render: (go) => addMoney(go, 'first', '6000000') },
    { id: 'deposit-09', name: 'Add money · from the wallet', figma: '', note: 'Opened by Deposit on the INR wallet: no first-deposit perks, the user’s ₹ balance available (₹52,040.00 with money, ₹0 before the first deposit); after the receipt, Done goes back to the wallet.', render: (go) => addMoney(go, 'wallet', String(defaultAmount)) },
    { id: 'deposit-10', name: 'Add money · no bank account', figma: '', note: 'No bank linked (User status → Bank accounts: None): the bank row and the button ask to add one first → Add bank account.', render: (go) => addMoney(go, 'wallet', '', { noBank: true }) },
    { id: 'deposit-12', name: 'Add bank account', figma: '', note: 'From the bank row or "Pay from" — the ₹ and the US add money both come here. Verify account → the ₹1 name check. Opened from US Stocks (US add money, activation, the USD wallet) it is deposit-16; from the ₹ side any bank can be added, no check.', render: (go) => <AddBankBack usStocks={addBankForUs()} fallback={() => go('deposit-09')} onVerify={() => go('deposit-13')} /> },
    { id: 'deposit-16', name: 'Add bank account · for US Stocks', figma: '', note: 'Not in Figma: opened from US Stocks (US add money\'s "Add another bank account", activation\'s Add bank). A card on top shows the five banks that can send money abroad (ICICI, HDFC, Kotak, IDFC FIRST, Axis); only their IFSCs are taken (e.g. KKBK0000958). Verify account → the ₹1 name check, then back to where it was opened.', render: (go) => <AddBankBack usStocks fallback={() => go('us-stocks-21')} onVerify={() => go('deposit-13')} /> },
    { id: 'deposit-17', stateOf: 'deposit-16', name: 'Add bank account · US · bank not supported', figma: '', note: 'Not in Figma: from US Stocks, an IFSC of a bank that can\'t send money abroad (State Bank of India here). The IFSC is found but the field turns red: "State Bank of India can\'t send money abroad for US Stocks. Use an account at ICICI, HDFC, Kotak, IDFC FIRST or Axis Bank." Verify account stays off.', render: (go) => <AddBankBack usStocks initial={{ account: newBank.accountNumber, ifsc: newBank.ifsc }} fallback={() => go('us-stocks-21')} onVerify={() => go('deposit-13')} /> },
    { id: 'deposit-13', name: 'Add bank account · verifying', figma: '', note: 'Not in Figma: ₹1 goes to the account and the bank returns the name on it. Moves on by itself to Bank account added (deposit-14), or to not added (deposit-15) with the setting ₹1 name check → Name doesn’t match.', render: () => <VerifyingStep /> },
    { id: 'deposit-14', name: 'Add bank account · added', figma: '', note: 'Not in Figma: the name matched PAN. The account joins the linked banks; Continue goes back to the add money (₹ or US) that opened Add bank account, with the new bank picked.', render: (go) => <BankAdded onContinue={() => finishAddBank(go)} /> },
    { id: 'deposit-15', name: 'Add bank account · not added', figma: '', note: 'Not in Figma: the name on the account isn’t the user’s (₹1 check). Try another account → Add bank account; Back to Add money → the add money that opened it.', render: (go) => <BankFailed onRetry={() => go('deposit-12')} onBack={() => finishAddBank(go)} /> },
    { id: 'deposit-02', name: 'Payment · approve in UPI app (external)', figma: '5436:7954', note: 'Handoff placeholder: the UPI app’s own payment sheet is not built by Lemonn.', render: (go) => <UpiHandoff amount={paying} next="deposit-03" onCancel={() => go('deposit-05')} /> },
    { id: 'deposit-03', name: 'Payment · confirming', figma: '5436:7953', render: () => <Processing next="deposit-04" /> },
    { id: 'deposit-04', name: 'Payment · money added', figma: '5436:7955', note: 'First deposit (the user had no money yet): not this receipt but the waiver celebration (WaiverCredited) → Start trading → the Stocks home, user status → First deposit · waiver credited. Later deposits: this receipt; Start investing → the Stocks home. Opened from the wallet: Done → the wallet. (The prototype remembers the entry; a screen opened straight from the list assumes the first deposit.)', render: (go) => (
      <MoneyAdded amount={paying} cta={origin === 'wallet' ? t('success.done') : undefined} onStart={() => go(origin === 'wallet' ? WALLET : 'stocks-01')} />
    ) },
    { id: 'deposit-05', name: 'Payment · failed', figma: '', note: 'Not in the live screenshots — the failure state the flow needs. Change payment method returns to the Add money screen it came from.', render: (go) => <Failed onRetry={() => go('deposit-02')} onChange={() => go(origin === 'wallet' ? 'deposit-09' : 'deposit-01')} /> },
    { id: 'deposit-19', name: 'Payment options', figma: '', badge: 'new', badgeNote: 'From the live app', note: 'Not in Figma (live app “Payment Options”, a whole page where the “Pay from” sheet was): opened by the method row on Add money. “Adding ₹1,000”, the refund notice; UPI options (up to ₹5,00,000): Google Pay, PhonePe, Paytm as radio cards, More UPI apps (sheet), and the bank the UPI app must pay from (“Use only this bank in your UPI app” → Pay from); Net banking: the linked banks as radio cards (one choice across both); Bank transfer card → deposit-21. Select keeps the choice and goes back: the row reads “UPI · PhonePe” or “Net banking”, and Add ₹X pays with it (UPI → deposit-02, net banking → deposit-23). Back without Select keeps the old choice.', render: (go) => paymentOptions(go, paying) },
    { id: 'deposit-20', stateOf: 'deposit-19', name: 'Payment options · more UPI apps', figma: '', badge: 'new', note: 'Not in Figma: “More UPI apps” opened — the other UPI apps on the phone as radio cards; picking one selects it, closes the sheet and adds it under the three.', render: (go) => paymentOptions(go, paying, { moreOpen: true }) },
    { id: 'deposit-26', stateOf: 'deposit-19', name: 'Payment options · UPI bank', figma: '', badge: 'new', note: 'The live app takes UPI only from a linked bank: the UPI bank row opens “Pay from” — the linked banks as radio cards (picking one closes it), Add another bank account → Add bank account.', render: (go) => paymentOptions(go, paying, { bankOpen: true }) },
    { id: 'deposit-27', stateOf: 'deposit-19', name: 'Payment options · no UPI apps', figma: '', badge: 'new', note: 'No UPI app on the phone (live app “No UPI apps found”): the UPI section says so, net banking is picked; bank transfer still works.', render: (go) => paymentOptions(go, paying, { noUpiApps: true }) },
    { id: 'deposit-31', name: 'Payment options · pay from the claim', figma: '', badge: 'new', badgeNote: 'Not in Figma', note: 'Where the home’s claim sheet goes (“Add ₹5,000 & claim”, 8 Dec): the amount is already picked, so it skips Add money — pick UPI app / net banking and the button “Add ₹5,000” (brand) pays straight away → UPI approval or net banking → Money added. Back → the Stocks home. Above ₹5 lakh: the net banking version.', render: (go) => {
      const amount = offerAmount() ?? 5000
      return <PaymentOptions amount={amount} aboveUpi={amount > UPI_LIMIT} onBack={() => go('stocks-01')} onSelect={setDepositMethod} onAddBank={() => go('deposit-12')} onTransfer={() => go('deposit-21')} onPay={(method) => { origin = 'first'; paying = amount; pay(go, method) }} />
    } },
    { id: 'deposit-22', name: 'Payment options · above ₹5 lakh', figma: '', badge: 'new', note: 'Not in Figma: UPI is capped at ₹5,00,000, so for ₹6,00,000 the UPI section is gone and the page says to pay by net banking: net banking is picked (on the UPI bank); Select → Add money, whose row reads “Net banking”, and Add pays by net banking (deposit-23). Bank transfer also works.', render: (go) => paymentOptions(go, 600000, { aboveUpi: true }) },
    { id: 'deposit-21', name: 'Bank transfer', figma: '', badge: 'new', note: 'Not in Figma (live app “Bank Details”): Lemonn’s own accounts to send money to — notes (add Lemonn as a beneficiary; no UPI apps), Primary (IMPS only) and Alternate (IMPS, NEFT, RTGS) accounts, every detail copyable. The live app collapses the alternate one; here both show. Return home leaves the flow.', render: (go) => <BankTransfer onBack={() => go('deposit-19')} onHome={() => home(go)} /> },
    { id: 'deposit-23', name: 'Payment · net banking (external)', figma: '', badge: 'new', note: 'Handoff placeholder: the bank’s net banking page is not built by Lemonn. Moves on by itself to Confirming (deposit-03) → Money added (deposit-04).', render: (go) => <NetBankingHandoff amount={paying} next="deposit-03" onCancel={() => go('deposit-05')} /> },
    { id: 'deposit-24', name: 'Deposit pending', figma: '', badge: 'new', note: 'Not in Figma (live app status page): “We’ll notify you when this is done.” View transaction details → the INR wallet with its “payment pending” bar (us-stocks-118); first deposit: the Stocks home (no transactions screen of its own in this flow). deposit-18 is the longer version of the same state.', render: (go) => <DepositPending onDetails={() => go(origin === 'wallet' ? 'us-stocks-118' : 'stocks-01')} /> },
    { id: 'deposit-25', name: 'Deposit error', figma: '', badge: 'new', note: 'Not in Figma (live app status page): “Something went wrong — Please try again after sometime.” Try again → back to Payment options (above ₹5 lakh: the net banking version).', render: (go) => <DepositError onRetry={() => go(paying > UPI_LIMIT ? 'deposit-22' : 'deposit-19')} /> },
    { id: 'deposit-18', stateOf: 'deposit-03', name: 'Payment · pending', figma: '', note: 'Not in Figma: approved in the UPI app, but the bank hasn’t confirmed yet. Up to 30 minutes; if money left the bank and never arrives it comes back in 3–5 working days. Done → from the wallet: the INR wallet with its "payment pending" bar (us-stocks-118); first deposit: the Stocks home.', render: (go) => <Pending amount={paying} onDone={() => go(origin === 'wallet' ? 'us-stocks-118' : 'stocks-01')} /> },
  ],
}

/** Back to the add money that opened Add bank account; the US-only check ends with it. */
function finishAddBank(go: (id: string) => void) {
  const to = addBankReturnScreen() ?? 'deposit-09'
  startAddBank()
  go(to)
}

/**
 * Add bank account: back goes to the screen it was opened from (the ₹ or the US add money, the activation sheet);
 * Verify remembers the account typed and starts the ₹1 check. `usStocks`: only the banks that can send money abroad.
 */
function AddBankBack({ usStocks, initial, fallback, onVerify }: { usStocks: boolean; initial?: { account: string; ifsc: string }; fallback: () => void; onVerify: () => void }) {
  const { back, interactive } = usePreview()
  // Opened straight from the list in its US state: the account added goes back to the US add money.
  if (usStocks && interactive && !addBankForUs()) startAddBank('us-stocks-21', { usStocks: true })
  // Leaving Add bank ends it: the next one opened (₹ or US) sets its own mode.
  const leave = () => { startAddBank(); if (!back?.()) fallback() }
  return <AddBank usStocks={usStocks} initial={initial} onBack={leave} onVerify={(bank) => { setBankBeingAdded(bank); onVerify() }} />
}
```

### `src/flows/deposit/paymentCase.ts`

```ts
/**
 * Prototype setting "Payment case" for Payment options (deposit-19, -31, -22 …), 8 Dec. The cases a user can be in,
 * from the live app's logic (lemonn-prod-source, features/deposit):
 *  · banks = the accounts linked to the user (backend `banksList`); a first deposit has one, the bank checked at KYC.
 *  · UPI apps = what the payment SDKs find installed on the phone (none → net banking is picked).
 *  · net banking lists only the linked banks it supports; none → the section is gone.
 *  · no UPI app and no net banking → bank transfer only.
 */
export type PaymentCase = 'first' | 'many' | 'noUpi' | 'noNb' | 'transferOnly'

export const PAYMENT_CASE = { id: 'paymentCase', default: 'first' } as const
```

### `src/flows/deposit/screens/AddBank.tsx`

```tsx
import { useState } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Aerobar } from '@l3/components/Aerobar'
import { Icon } from '@l3/components/Icon'
import { msInfo } from '@l3/icons/material'
import { Button } from '@l3/components/Button'
import { Card } from '@l3/components/Card'
import { Stack } from '@l3/components/Stack'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Section } from '@l3/components/Section'
import { TextField } from '@l3/components/TextField'
import { isUsSupportedIfsc } from '../../../shared/data/usBanks'
import type { LinkedBank } from '../../../shared/data/user'
import { usePreview } from '../../../shared/prototype'
import { SupportedBanks } from '../../../shared/ui/SupportedBanks'
import { Keyboard, keypadFieldProps, typeKey } from '../../../shared/ui/Keyboard'
import { Screen } from '../../../shared/ui/Screen'
import { TextKeyboard } from '../../../shared/ui/TextKeyboard'
import { ACCOUNT_DIGITS, bankFromEntry, findIfsc, IFSC_LENGTH } from '../data'
import { t } from '../copy'
import styles from './Deposit.module.css'

type Field = 'account' | 'confirm' | 'ifsc'

/** IFSC: 4 letters (the bank), a 0, then 6 letters or digits (the branch). */
const IFSC_FORMAT = /^[A-Z]{4}0[A-Z0-9]{6}$/

/** A text-keyboard key on the IFSC: letters and digits only, always capitals. */
const typeIfsc = (value: string, key: string) =>
  key === 'Backspace' ? value.slice(0, -1) : /^[a-z0-9]$/i.test(key) && value.length < IFSC_LENGTH ? value + key.toUpperCase() : value

/**
 * deposit-12 · Add bank account (from an add-money screen's bank row or its "Pay from" sheet). No intro header: the
 * Actionbar carries the title and the one-line description. Opens empty, on the account number with the number keypad up
 * (the field focused: L3's Typing state). Account number twice, then the IFSC on the text keyboard; a valid IFSC shows
 * the bank (and branch). Verify account turns on when the numbers match and the IFSC is found, and sends ₹1 to check the
 * name (deposit-13 → 14 or 15).
 * `usStocks` (opened from US Stocks: add money, activation): a card on top shows the five banks that can send money
 * abroad (ICICI, HDFC, Kotak, IDFC FIRST, Axis); an IFSC of another bank is found but refused — the field says that bank
 * can't be used for US Stocks, and Verify account stays off.
 * Real app: numeric inputs and a text input with the system keyboards.
 */
export function AddBank({ usStocks = false, initial, onBack, onVerify }: {
  usStocks?: boolean
  /** Filled in already (a state of its own in the list), with the IFSC field focused. */
  initial?: { account: string; ifsc: string }
  onBack?: () => void
  /** The account typed, once it can be verified. */
  onVerify?: (bank: LinkedBank) => void
}) {
  const { interactive } = usePreview()
  const [account, setAccount] = useState(initial?.account ?? '')
  const [confirm, setConfirm] = useState(initial?.account ?? '')
  const [ifsc, setIfsc] = useState(initial?.ifsc ?? '')
  const [field, setField] = useState<Field>(initial ? 'ifsc' : 'account')

  const accountOk = account.length >= ACCOUNT_DIGITS.min
  const mismatch = confirm.length > 0 && (confirm.length >= account.length ? confirm !== account : !account.startsWith(confirm))
  const ifscDone = ifsc.length === IFSC_LENGTH
  const found = ifscDone && IFSC_FORMAT.test(ifsc) ? findIfsc(ifsc) : undefined
  // From US Stocks: a bank that can't send money abroad is found, but can't be added here.
  const notForUs = usStocks && !!found && !isUsSupportedIfsc(ifsc)
  const ready = accountOk && confirm === account && !!found && !notForUs
  const ifscHelper = notForUs
    ? t('addBank.usNotSupported', { bank: found.bank })
    : found ? (found.branch ? t('addBank.ifscFound', { bank: found.bank, branch: found.branch }) : found.bank) : ifscDone ? t('addBank.ifscNotFound') : undefined

  const onKey = (key: string) => {
    if (field === 'account') setAccount((v) => typeKey(v, key, ACCOUNT_DIGITS.max))
    else if (field === 'confirm') setConfirm((v) => typeKey(v, key, ACCOUNT_DIGITS.max))
    else setIfsc((v) => typeIfsc(v, key))
  }
  // Each field takes focus on tap; the keyboard follows it (numbers for the account, letters for the IFSC).
  const focus = (name: Field) => ({ ...keypadFieldProps(), onFocus: () => setField(name) })

  return (
    <Screen
      top={<Actionbar title={t('addBank.screenTitle')} description={t('addBank.description')} onBack={onBack} />}
      bottom={
        <>
          <ButtonGroup aria-label={t('addBank.actionsLabel')}>
            <Button variant="primary" size="lg" fullWidth disabled={!ready} onClick={() => { const bank = bankFromEntry(account, ifsc); if (bank) onVerify?.(bank) }}>{t('addBank.cta')}</Button>
          </ButtonGroup>
          {field === 'ifsc' ? <TextKeyboard onKey={onKey} /> : <Keyboard onKey={onKey} />}
        </>
      }
    >
      <Section paddingBlock="24" paddingInline="16" gap="24">
        {usStocks && (
          <Card surface="secondary">
            <Stack gap="16">
              <p className={styles.fine}>{t('addBank.usBanks')}</p>
              <SupportedBanks label={t('addBank.usBanksLabel')} />
            </Stack>
          </Card>
        )}
        <TextField
          label={t('addBank.accountNumber')}
          placeholder={t('addBank.accountPlaceholder')}
          value={account}
          autoFocus={interactive && !initial}
          {...focus('account')}
          onChange={(e) => setAccount(e.target.value.replace(/\D/g, '').slice(0, ACCOUNT_DIGITS.max))}
        />
        <TextField
          label={t('addBank.confirmNumber')}
          placeholder={t('addBank.confirmPlaceholder')}
          value={confirm}
          status={mismatch ? 'error' : accountOk && confirm === account ? 'success' : undefined}
          helperText={mismatch ? t('addBank.mismatch') : undefined}
          {...focus('confirm')}
          onChange={(e) => setConfirm(e.target.value.replace(/\D/g, '').slice(0, ACCOUNT_DIGITS.max))}
        />
        <TextField
          label={t('addBank.ifsc')}
          placeholder={t(usStocks ? 'addBank.usIfscPlaceholder' : 'addBank.ifscPlaceholder')}
          value={ifsc}
          autoFocus={interactive && !!initial}
          status={notForUs ? 'error' : found ? 'success' : ifscDone ? 'error' : undefined}
          helperText={ifscHelper}
          {...focus('ifsc')}
          onChange={(e) => setIfsc(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase().slice(0, IFSC_LENGTH))}
        />
        <Aerobar floating placement="inline" type="discover" icon={<Icon icon={msInfo} />} heading={t('addBank.note')} />
      </Section>
    </Screen>
  )
}
```

### `src/flows/deposit/screens/AddMoney.module.css`

```css
/* Prod's deposit footer note above the method row (deposit_footer.dart): which method suits which amount. */
.methodNote { margin: 0; padding: var(--l3-spacing-12) var(--l3-spacing-16) 0; font: var(--l3-text-description-12); color: var(--l3-content-secondary); }
.methodNote strong { font: var(--l3-text-label-12); color: var(--l3-content-primary); }

/* Add money · offer (first-deposit offer panel). */
.offerTitle { margin: 0; font: var(--l3-text-label-16); color: var(--l3-content-primary); }
.offerText { margin: 0; font: var(--l3-text-description-14); color: var(--l3-content-secondary); }

/* The wallet notice sits 16 below the top bar (16 Dec, the user); L3 Section has no top-only padding. */
.notice {
  padding-top: var(--l3-spacing-16);
}
```

### `src/flows/deposit/screens/AddMoney.tsx`

```tsx
import { useInrBalance } from '../../../shared/userStatus'
import { useState } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Card } from '@l3/components/Card'
import { ProgressBar } from '@l3/components/ProgressBar'
import { Aerobar } from '@l3/components/Aerobar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Grid } from '@l3/components/Grid'
import { Icon } from '@l3/components/Icon'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msCelebration, msCheckCircle } from '@l3/icons/material'
import { inr } from '../../../shared/data/format'
import { usePreview } from '../../../shared/prototype'
import { AmountDock, AmountEntry, amountValue, typeAmount } from '../../../shared/ui/AmountEntry'
import { BankRow, type BankPickerCopy } from '../../../shared/ui/BankPicker'
import { Screen } from '../../../shared/ui/Screen'
import { newlyLinkedBank, startAddBank, useLinkedBanks } from '../../../shared/userStatus'
import { freeBrokerageFor, freeOrdersFor, offerAmount, offerMinimum, offerTiers, ordersPerThousand } from '../../../shared/data/brokerageOffer'
import { depositMethod, findUpiApp, MAX_DEPOSIT, MIN_DEPOSIT, quickAmounts, UPI_LIMIT, type DepositMethod } from '../data'
import { t } from '../copy'
import styles from './Deposit.module.css'
import noteStyles from './AddMoney.module.css'
import { PageNoticeCard } from '../../../shared/ui/AppMessages'
import { useWalletNotice } from '../../../shared/appMessages'

/** The amount typed when the method row opened Payment options: read again when back lands on the same screen. */
let resume: { screen: string; text: string } | undefined

/**
 * deposit-01 and its states · Add money: one big amount typed on the app's keypad, the limits (or the error) under it,
 * "+" chips that add to it, the bank it's paid from, and "Add ₹X". Empty, below ₹100 or above ₹50,00,000 → the button
 * is off; outside the limits the line under the amount turns red. Above the UPI limit (₹5,00,000) the line says it goes by net banking.
 * The method row (shared BankRow: “UPI · PhonePe” or “Net banking”, the bank under it) opens Payment options, the live
 * app's whole page for how to pay (deposit-19); Select there comes back here with the amount still typed. Above the UPI
 * limit a UPI choice pays by net banking on the same bank. With no bank linked (User status → Bank accounts) the row
 * and the button ask to add one first.
 *
 * `offer` (deposit-28 and its states) is the first-deposit offer's own version (4 Dec, the user: not everyone can add
 * ₹5,000 up front, so the home banner just says "Add money" and this page does the explaining). Nothing typed to start;
 * the chips set the amount to the offer's tiers (₹2,000 … ₹25,000) instead of adding to it; and in place of the perk
 * line, the offer for the amount typed: below ₹2,000 a progress bar to the minimum ("₹500 more to get free orders"),
 * from ₹2,000 what you get, in two rows that keep the money and the brokerage apart — "In your wallet ₹5,000 · yours to
 * invest or withdraw" and "Free brokerage 250 orders · worth ₹5,000, not cash."
 */
export function AddMoney({ initial = '', first = true, offer = false, balance: balanceProp, noBank = false, onBack, onPay, onMethod, onAddBank }: {
  /** The amount already typed, as typed ("1000"). */
  initial?: string
  /** First deposit: shows the perks. */
  first?: boolean
  /** The first-deposit offer's version: tier chips and the offer worked out for the amount typed. */
  offer?: boolean
  /** The wallet balance shown as "available" in the top bar. Default: the user's ₹ balance (useInrBalance, 9 Dec). */
  balance?: number
  onBack?: () => void
  /** Add ₹X: the amount and how it's paid. */
  onPay?: (amount: number, method: DepositMethod) => void
  /** The method row: Payment options for this amount. */
  onMethod?: (amount: number) => void
  /** Shows the no-bank state whatever the User status says (its own screen in the list). */
  noBank?: boolean
  onAddBank?: () => void
}) {
  const userBalance = useInrBalance()
  const balance = balanceProp ?? userBalance
  const { screenId, back } = usePreview()
  // Back from Payment options lands here again: the amount typed before is kept.
  const [text, setText] = useState(() => { const kept = resume; return kept && kept.screen === screenId ? kept.text : (first && offerAmount() ? String(offerAmount()) : initial) })
  // The first deposit repeats the offer for the amount typed (shared/data/brokerageOffer), so the promise stays in view.
  // Back returns to the page it was opened from (the wallet, KYC done); `onBack` only when there's none (opened from the list).
  const leave = () => { resume = undefined; if (!back?.()) onBack?.() }
  // "Add bank account" comes back here once the account is verified.
  const addBank = () => { startAddBank(screenId); onAddBank?.() }
  const linked = useLinkedBanks()
  // Just added on "Add bank account": it counts even on the no-bank state, and it's the one picked.
  const added = newlyLinkedBank()
  const banks = noBank ? (added ? [added] : []) : linked
  const amount = amountValue(text)
  // How it's paid (Payment options' Select). Above the UPI limit, UPI turns into net banking on the same bank.
  const chosen = depositMethod()
  const method: DepositMethod = amount > UPI_LIMIT && chosen.kind === 'upi' ? { kind: 'netbanking', bankId: chosen.bankId } : chosen
  const bank = (added && (noBank || !method.bankId) ? added : banks.find((b) => b.id === method.bankId)) ?? banks[0]
  const methodLabel = method.kind === 'upi' ? t('method.upi', { app: findUpiApp(method.appId).name }) : t('method.netbanking')
  // UPI: the paying app's logo (PhonePe…) leads the row; net banking keeps the bank's.
  const upiApp = method.kind === 'upi' ? findUpiApp(method.appId) : undefined
  const upiLogo = upiApp?.logo ? { src: upiApp.logo, label: upiApp.name } : undefined
  const bankCopy: BankPickerCopy = { method: methodLabel, addTitle: t('bank.addTitle'), addDescription: t('bank.addDescription'), sheetTitle: t('bank.sheetTitle'), addAnother: t('bank.addAnother') }
  const tooLow = text !== '' && amount < MIN_DEPOSIT
  const tooHigh = amount > MAX_DEPOSIT
  const error = tooLow || tooHigh
  const below = tooLow
    ? t('addMoney.tooLow', { min: inr(MIN_DEPOSIT, 0) })
    : tooHigh
      ? t('addMoney.tooHigh', { max: inr(MAX_DEPOSIT, 0) })
      : amount > UPI_LIMIT
        ? t('addMoney.netBanking', { max: inr(UPI_LIMIT, 0) })
        : t('addMoney.range', { min: inr(MIN_DEPOSIT, 0), max: inr(MAX_DEPOSIT, 0) })
  const notice = useWalletNotice('deposit')
  return (
    <Screen
      top={<Actionbar title={t('addMoney.title')} description={t('addMoney.available', { amount: inr(balance) })} onBack={leave} />}
      bottom={
        <AmountDock
          method={
            <Stack gap="08">
              {/* Prod's footer note (deposit_footer.dart): UPI up to the limit, net banking above it. */}
              <p className={noteStyles.methodNote}>
                {t(method.kind === 'upi' ? 'addMoney.upiNote' : 'addMoney.netNote')}
                <strong>{t(method.kind === 'upi' ? 'addMoney.upiLimit' : 'addMoney.netLimit', { max: inr(UPI_LIMIT, 0) })}</strong>
              </p>
              <BankRow bank={bank} copy={bankCopy} logo={upiLogo} onChange={() => { resume = { screen: screenId ?? '', text }; onMethod?.(amount) }} onAdd={addBank} />
            </Stack>
          }
          onKey={(k) => setText((v) => typeAmount(v, k, { decimals: 0, maxDigits: 7 }))}
          action={
            <ButtonGroup aria-label={t('addMoney.title')}>
              {bank ? (
                <Button variant="brand" size="lg" fullWidth disabled={amount === 0 || error} onClick={() => { resume = undefined; onPay?.(amount, { ...method, bankId: bank?.id }) }}>
                  {amount > 0 && !error ? t('addMoney.cta', { amount: inr(amount, 0) }) : t('addMoney.title')}
                </Button>
              ) : (
                <Button variant="primary" size="lg" fullWidth onClick={addBank}>{t('addMoney.addBankCta')}</Button>
              )}
            </ButtonGroup>
          }
        />
      }
    >
      {/* The server's notice ("Payments delayed"), prod's DepositPageWarningSection: at the top of the page, 16 below the
          top bar (16 Dec, the user). */}
      {notice && <Section paddingBlock="00" paddingInline="16" className={noteStyles.notice}><PageNoticeCard notice={notice} /></Section>}
      <AmountEntry
        amount={text}
        currency="₹"
        error={error}
        below={below}
        chips={offer ? (
          <Grid columns={4} gap="08" role="group" aria-label={t('ftux.tiersLabel')}>
            {offerTiers.map((q) => (
              <Button key={q} variant={q === amount ? 'primary' : 'tertiary'} size="sm" fullWidth aria-pressed={q === amount} onClick={() => setText(String(q))}>{inr(q, 0)}</Button>
            ))}
          </Grid>
        ) : (
          <Grid columns={4} gap="08" role="group" aria-label={t('addMoney.quickLabel')}>
            {quickAmounts.map((q) => (
              <Button key={q} variant="tertiary" size="sm" fullWidth onClick={() => setText(String(amount + q))}>+{inr(q, 0)}</Button>
            ))}
          </Grid>
        )}
      />
      {offer && <OfferPanel amount={error ? 0 : amount} />}
      {/* The limits per way of paying, two check lines as in the live app (1 Dec, user). */}
      <Section paddingBlock="00" paddingInline="16">
        <Stack gap="08" aria-label={t('addMoney.limitsTitle')}>
          {[t('addMoney.limitUpi', { min: inr(MIN_DEPOSIT, 0), max: inr(UPI_LIMIT, 0) }), t('addMoney.limitNet', { min: inr(MIN_DEPOSIT, 0), max: inr(MAX_DEPOSIT, 0) })].map((line) => (
            <Stack key={line} direction="horizontal" align="start" gap="08">
              <span className={styles.noteOk}><Icon icon={msCheckCircle} size={16} /></span>
              <p className={styles.note}>{line}</p>
            </Stack>
          ))}
        </Stack>
      </Section>
      {first && !offer && (
        <Section paddingBlock="16" paddingInline="16">
          <Aerobar floating placement="inline" type="success" icon={<Icon icon={msCelebration} />} heading={amount >= offerMinimum
            ? t('offer.earn', { free: inr(freeBrokerageFor(amount), 0), orders: freeOrdersFor(amount).toLocaleString('en-IN') })
            : t('offer.more', { min: inr(offerMinimum, 0) })} />
        </Section>
      )}
    </Screen>
  )
}

/**
 * The first-deposit offer for the amount typed (Add money · offer). Below the minimum: how far to go, on an L3 progress
 * bar. From it: nothing (8 Dec, the user removed the "What you get" card).
 */
function OfferPanel({ amount }: { amount: number }) {
  if (amount < offerMinimum) {
    const more = offerMinimum - amount
    return (
      <Section paddingBlock="16" paddingInline="16">
        <Card>
          <Stack gap="12">
            <Stack gap="04">
              <p className={noteStyles.offerTitle}>
                {amount === 0 ? t('ftux.startTitle', { min: inr(offerMinimum, 0) }) : t('ftux.moreTitle', { more: inr(more, 0) })}
              </p>
              <p className={noteStyles.offerText}>{t('ftux.rate', { count: ordersPerThousand })}</p>
            </Stack>
            <ProgressBar value={(amount / offerMinimum) * 100} size="md" label={t('ftux.progressLabel')} valueText={t('ftux.progressValue', { amount: inr(amount, 0), min: inr(offerMinimum, 0) })} />
          </Stack>
        </Card>
      </Section>
    )
  }
  // From the minimum: nothing more here (8 Dec, the user: the "What you get" card — wallet + free brokerage rows — wasn't needed).
  return null
}
```

### `src/flows/deposit/screens/BankTransfer.tsx`

```tsx
import { Actionbar } from '@l3/components/Actionbar'
import { Aerobar } from '@l3/components/Aerobar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Icon } from '@l3/components/Icon'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { msCancel, msCheckCircle } from '@l3/icons/material'
import { usePreview } from '../../../shared/prototype'
import { Screen } from '../../../shared/ui/Screen'
import { beneficiaryAccounts, type BeneficiaryAccount } from '../data'
import { t } from '../copy'
import styles from './Deposit.module.css'

/** One of Lemonn's accounts: its heading with what it accepts, then the details, each one copyable. */
function Account({ account, title, note }: { account: BeneficiaryAccount; title: string; note: string }) {
  return (
    <Stack as="section" gap="16" aria-label={title}>
      <SectionHeader className={styles.heading} title={title} description={note} />
      <KeyValueList variant="card" aria-label={t('transfer.listLabel', { title })}>
        <KeyValueRow label={t('transfer.beneficiary')} value={account.beneficiary} copy />
        <KeyValueRow label={t('transfer.bankName')} value={account.bankName} copy />
        <KeyValueRow label={t('transfer.accountNumber')} value={account.accountNumber} copy />
        <KeyValueRow label={t('transfer.ifsc')} value={account.ifsc} copy />
        <KeyValueRow label={t('transfer.accountType')} value={account.accountType} copy />
      </KeyValueList>
    </Stack>
  )
}

/**
 * deposit-21 · Bank transfer: Lemonn's own bank accounts to send money to from the user's registered bank. Notes first
 * (add Lemonn as a beneficiary; no UPI apps), then the primary account (IMPS only) and the alternate (IMPS, NEFT,
 * RTGS). Return home leaves the flow.
 */
export function BankTransfer({ onBack, onHome }: { onBack?: () => void; onHome?: () => void }) {
  const { back } = usePreview()
  const leave = () => { if (!back?.()) onBack?.() }
  const [primary, alternate] = beneficiaryAccounts
  return (
    <Screen
      top={<Actionbar title={t('transfer.title')} onBack={leave} />}
      bottom={<ButtonGroup aria-label={t('transfer.groupLabel')}><Button variant="primary" onClick={onHome}>{t('transfer.home')}</Button></ButtonGroup>}
    >
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Stack gap="16">
          <SectionHeader className={styles.heading} title={t('transfer.heading')} headingLevel={2} />
          <Stack gap="08">
            <Aerobar floating placement="inline" type="success" icon={<Icon icon={msCheckCircle} />} heading={t('transfer.beneficiaryNote')} />
            <Aerobar floating placement="inline" type="danger" icon={<Icon icon={msCancel} />} heading={t('transfer.noUpi')} />
          </Stack>
        </Stack>
        <Account account={primary} title={t('transfer.primary')} note={t('transfer.primaryNote')} />
        <Account account={alternate} title={t('transfer.alternate')} note={t('transfer.alternateNote')} />
        <p className={`${styles.fine} ${styles.centered}`}>{t('transfer.footer')}</p>
      </Section>
    </Screen>
  )
}
```

### `src/flows/deposit/screens/BankVerify.tsx`

```tsx
import { useEffect } from 'react'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msAccountBalance, msError } from '@l3/icons/material'
import { useAutoAdvance, usePreview } from '../../../shared/prototype'
import { user } from '../../../shared/data/user'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import { linkBank } from '../../../shared/userStatus'
import { bankBeingAdded, mismatchName } from '../data'
import { t } from '../copy'
import styles from './Deposit.module.css'

/** The account being added, as "State Bank of India ••5526" in the copy. */
const masked = () => { const bank = bankBeingAdded(); return { bank: bank.bank, last4: bank.last4 } }

/** deposit-13 · Verify account was tapped: ₹1 goes to the account and the bank returns the name on it. Moves on by itself. */
export function VerifyingBank({ next }: { next?: string }) {
  useAutoAdvance(next, 2000)
  return (
    <Screen>
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Loader size="lg" label={null} />} title={t('verifyBank.title')} description={t('verifyBank.description', masked())} />
        </Section>
      </Stack>
    </Screen>
  )
}

/**
 * deposit-14 · The name matched: the account is linked (it joins the linked banks and is picked on the add-money
 * screen). Continue goes back to the add money that opened "Add bank account".
 */
export function BankAdded({ onContinue }: { onContinue?: () => void }) {
  const { interactive } = usePreview()
  const newBank = bankBeingAdded()
  useEffect(() => { if (interactive) linkBank(newBank) }, [interactive, newBank])
  return (
    <Screen bottom={<ButtonGroup aria-label={t('bankAdded.groupLabel')}><Button onClick={onContinue}>{t('bankAdded.cta')}</Button></ButtonGroup>}>
      <Stack justify="center" className={styles.fill}>
        <Section style={{ width: '100%' }} paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msAccountBalance} tone="success" />} title={t('bankAdded.title')} description={t('bankAdded.description', masked())} />
          <KeyValueList variant="card" aria-label={t('bankAdded.detailsLabel')}>
            <KeyValueRow label={t('bankAdded.name')} value={user.name} />
            <KeyValueRow label={t('bankAdded.bank')} value={newBank.bank} />
            <KeyValueRow label={t('bankAdded.account')} value={`••${newBank.last4}`} />
            <KeyValueRow label={t('bankAdded.ifsc')} value={newBank.ifsc} />
            <KeyValueRow label={t('bankAdded.check')} value={t('bankAdded.refunded')} />
          </KeyValueList>
        </Section>
      </Stack>
    </Screen>
  )
}

/** deposit-15 · The name on the account isn't the user's: not linked. Try another account, or back to Add money. */
export function BankFailed({ onRetry, onBack }: { onRetry?: () => void; onBack?: () => void }) {
  return (
    <Screen
      bottom={
        <ButtonGroup aria-label={t('bankFailed.groupLabel')}>
          <Button onClick={onRetry}>{t('bankFailed.retry')}</Button>
          <Button variant="secondary" onClick={onBack}>{t('bankFailed.back')}</Button>
        </ButtonGroup>
      }
    >
      <Stack justify="center" className={styles.fill}>
        <Section style={{ width: '100%' }} paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msError} tone="error" />} title={t('bankFailed.title')} description={t('bankFailed.description', { name: mismatchName, you: user.name })} />
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/deposit/screens/Deposit.module.css`

```css
/* Deposit screens: layout is L3 Stack / Section / Grid; only what those blocks don't cover lives here. */

/* The centred status screens: the Stack fills the body so justify="center" centres the Section vertically. */
.fill {
  flex: 1;
}

.fine {
  margin: 0;
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

/* Section headings on the payment screens read at Heading/16 (L3 SectionHeader is Heading/14: L3 gap). */
.heading h2 {
  font: var(--l3-text-heading-16);
}

.centered {
  text-align: center;
}

/* The bank transfer card on Payment options: title + chevron, then two notes with their icons. */
.transferHead {
  flex: 1;
  min-width: 0;
}

.transferTitle {
  margin: 0;
  font: var(--l3-text-heading-14);
  color: var(--l3-content-primary);
}

.note {
  margin: 0;
  flex: 1;
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

/* The ✓ / ✕ before a note line: a box as tall as the note's one line (Description 12, 16), the 16 icon centred in it —
   as an inline span it took the page's taller line box and sat ~4 below the text (1 Dec, user). */
.noteOk,
.noteNo {
  display: flex;
  align-items: center;
  height: 1lh;
  font: var(--l3-text-description-12);
}

.noteOk {
  color: var(--l3-content-accent-success-default);
}

.noteNo {
  color: var(--l3-content-accent-error-default);
}
```

### `src/flows/deposit/screens/Payment.tsx`

```tsx
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msCheckCircle, msError, msSchedule, msWarning } from '@l3/icons/material'
import { useAutoAdvance } from '../../../shared/prototype'
import { inr } from '../../../shared/data/format'
import { External } from '../../../shared/ui/External'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import { defaultAmount, paymentMethod, receipt } from '../data'
import { t } from '../copy'
import styles from './Deposit.module.css'

/** "PhonePe · HDFC Bank ••7821" for a UPI app; "Net banking · HDFC Bank" for net banking (its detail is the bank). */
const paidWith = (m: { id: string; name: string; detail: string }) => (m.id === 'netbanking' ? t('success.method.netbanking', { bank: m.detail }) : `${m.name} · ${m.detail}`)

/** deposit-02 · HANDOFF: the payment is approved in the UPI app (not built by Lemonn). */
export function UpiHandoff({ amount = defaultAmount, next, onCancel }: { amount?: number; next?: string; onCancel?: () => void }) {
  useAutoAdvance(next, 2800)
  const upiApp = paymentMethod()
  return (
    <Screen
      top={<Actionbar title={t('handoff.title')} />}
      bottom={<ButtonGroup aria-label={t('handoff.groupLabel')}><Button variant="secondary" onClick={onCancel}>{t('handoff.cancel')}</Button></ButtonGroup>}
    >
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Loader size="lg" label={null} />} title={t('handoff.heading', { amount: inr(amount, 0), app: upiApp.name })} description={t('handoff.description')} />
          <External provider={t('handoff.provider', { app: upiApp.name })} steps={[t('handoff.step1'), t('handoff.step2')]} />
        </Section>
      </Stack>
    </Screen>
  )
}

/** deposit-03 · Confirming the payment with the bank. Moves on by itself. */
export function Processing({ next }: { next?: string }) {
  useAutoAdvance(next, 2000)
  return (
    <Screen>
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Loader size="lg" label={null} />} title={t('processing.title')} description={t('processing.description')} />
        </Section>
      </Stack>
    </Screen>
  )
}

/** deposit-04 · Money added: the receipt, then into the app. */
export function Success({ amount = defaultAmount, cta = t('success.cta'), onStart }: { amount?: number; cta?: string; onStart?: () => void }) {
  const upiApp = paymentMethod()
  return (
    <Screen bottom={<ButtonGroup aria-label={t('success.groupLabel')}><Button onClick={onStart}>{cta}</Button></ButtonGroup>}>
      <Stack justify="center" className={styles.fill}>
        <Section style={{ width: '100%' }} paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msCheckCircle} tone="success" />} title={t('success.title', { amount: inr(amount, 0) })} description={t('success.description')} />
          <KeyValueList variant="card" aria-label={t('success.receiptLabel')}>
            <KeyValueRow label={t('success.paidWith')} value={paidWith(upiApp)} />
            <KeyValueRow label={t('success.reference')} value={receipt.reference} copy />
            <KeyValueRow label={t('success.time')} value={receipt.time} />
          </KeyValueList>
        </Section>
      </Stack>
    </Screen>
  )
}

/** deposit-05 · Payment failed or cancelled: what happens to the money, retry or change method. */
export function Failed({ onRetry, onChange }: { onRetry?: () => void; onChange?: () => void }) {
  return (
    <Screen
      bottom={
        <ButtonGroup aria-label={t('failed.groupLabel')}>
          <Button variant="brand" onClick={onRetry}>{t('failed.retry')}</Button>
          <Button variant="secondary" onClick={onChange}>{t('failed.change')}</Button>
        </ButtonGroup>
      }
    >
      <Stack justify="center" className={styles.fill}>
        <Section style={{ width: '100%' }} paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msError} tone="error" />} title={t('failed.title')} description={t('failed.description')} />
        </Section>
      </Stack>
    </Screen>
  )
}

/**
 * deposit-18 · Payment pending (not in Figma, 27 Nov): the user approved it in the UPI app but the bank hasn't confirmed
 * yet. Says how long it usually takes and what happens to the money if it never arrives; Done → where the add money
 * was opened from (the INR wallet shows a "payment pending" bar until the bank answers).
 */
export function Pending({ amount = defaultAmount, onDone }: { amount?: number; onDone?: () => void }) {
  const upiApp = paymentMethod()
  return (
    <Screen bottom={<ButtonGroup aria-label={t('pending.groupLabel')}><Button variant="primary" onClick={onDone}>{t('pending.done')}</Button></ButtonGroup>}>
      <Stack justify="center" className={styles.fill}>
        <Section style={{ width: '100%' }} paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msSchedule} tone="warning" />} title={t('pending.title')} description={t('pending.description', { amount: inr(amount, 0) })} />
          <KeyValueList variant="card" aria-label={t('pending.receiptLabel')}>
            <KeyValueRow label={t('success.paidWith')} value={paidWith(upiApp)} />
            <KeyValueRow label={t('success.reference')} value={receipt.reference} copy />
            <KeyValueRow label={t('pending.status')} value={t('pending.statusValue')} />
          </KeyValueList>
          <p className={styles.fine}>{t('pending.refund')}</p>
        </Section>
      </Stack>
    </Screen>
  )
}

/** deposit-23 · HANDOFF: the payment is approved on the bank's net banking page (not built by Lemonn). */
export function NetBankingHandoff({ amount = defaultAmount, next, onCancel }: { amount?: number; next?: string; onCancel?: () => void }) {
  useAutoAdvance(next, 2800)
  const bank = paymentMethod().detail
  return (
    <Screen
      top={<Actionbar title={t('netbank.title')} />}
      bottom={<ButtonGroup aria-label={t('netbank.groupLabel')}><Button variant="secondary" onClick={onCancel}>{t('netbank.cancel')}</Button></ButtonGroup>}
    >
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Loader size="lg" label={null} />} title={t('netbank.heading', { amount: inr(amount, 0), bank })} description={t('netbank.description')} />
          <External provider={t('netbank.provider', { bank })} steps={[t('netbank.step1'), t('netbank.step2')]} />
        </Section>
      </Stack>
    </Screen>
  )
}

/** deposit-24 · Deposit pending (live app status page): "We'll notify you when this is done"; the button opens the transaction details. */
export function DepositPending({ onDetails }: { onDetails?: () => void }) {
  return (
    <Screen bottom={<ButtonGroup aria-label={t('depositPending.groupLabel')}><Button onClick={onDetails}>{t('depositPending.cta')}</Button></ButtonGroup>}>
      <Stack justify="center" className={styles.fill}>
        <Section style={{ width: '100%' }} paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msSchedule} tone="warning" />} title={t('depositPending.title')} description={t('depositPending.description')} />
        </Section>
      </Stack>
    </Screen>
  )
}

/** deposit-25 · Deposit error (live app status page): the status couldn't be fetched or the payment couldn't start; Try again. */
export function DepositError({ onRetry }: { onRetry?: () => void }) {
  return (
    <Screen bottom={<ButtonGroup aria-label={t('depositError.groupLabel')}><Button variant="brand" onClick={onRetry}>{t('depositError.retry')}</Button></ButtonGroup>}>
      <Stack justify="center" className={styles.fill}>
        <Section style={{ width: '100%' }} paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msWarning} tone="error" />} title={t('depositError.title')} description={t('depositError.description')} />
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/deposit/screens/PaymentOptions.module.css`

```css
/* Payment options (deposit-19, deposit-31). L3 ListCell rows on the page; this file only draws what L3 has no option for. */

/* 8 Dec, the user: each option a card of its own, 8 apart (not one flat list). */
.choice { overflow: hidden; }
/* Card lays its children 8 apart; the row and its opened part touch (the opened part brings its own spacing). */
.choice.choice { gap: 0; }

/* Rows 56 tall (8 Dec, the user). L3 gap: ListCell has sm (32) and md (48), no 56. Repeated class beats ListCell's
   [data-variant][data-size] rule. */
.choice.choice.choice.choice > :first-child { min-height: var(--l3-size-56); padding: var(--l3-spacing-12); }
/* 8 Dec, the user: the same 12 on all four sides of a card's row (L3 Card's own padding); 12 + 32 logo + 12 = 56. */

/* Press (8 Dec, the user): the grey pressed layer stays full size and only the row's content scales down — L3 ListCell
   scales the whole row, which left empty corners inside the card. L3 gap: no "scale content only" press. */
.choice.choice.choice.choice > :first-child:active { transform: none; }
.choice > :first-child > * { transition: transform var(--l3-motion-duration-short) var(--l3-motion-easing-standard); }
.choice > :first-child:active > * { transform: scale(var(--l3-motion-scale-press-default)); }
@media (prefers-reduced-motion: reduce) { .choice > :first-child:active > * { transform: none; } }

/* The chosen card opens by height, quickly (motion short, standard easing). */
.expand {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--l3-motion-duration-short) var(--l3-motion-easing-standard);
}
.expand[data-open] { grid-template-rows: 1fr; }
.expandClip { min-height: 0; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .expand { transition: none; } }

/* The opened part: under the name (12 padding + 32 logo + 16 gap), to the right edge's 12, 12 below. */
.open {
  padding: 0 var(--l3-spacing-12) var(--l3-spacing-12) calc(var(--l3-spacing-12) + var(--l3-size-32) + var(--l3-spacing-16));
}

/* More UPI apps' + in content/primary (8 Dec, the user). L3 gap: Avatar's icon is fixed at content/secondary 60%. */
.addIcon.addIcon > span { color: var(--l3-content-primary); opacity: 1; }

/* The section's limit in its heading, "(Max: ₹5 Lakhs)", small (Label 12) in secondary (8 Dec, the user). */
.max { color: var(--l3-content-secondary); font: var(--l3-text-label-12); }

/* The refund notice at the page's end: plain Description 12, secondary (1 Dec, user). */
.dockNote { margin: 0; font: var(--l3-text-description-12); color: var(--l3-content-secondary); text-align: center; }
```

### `src/flows/deposit/screens/PaymentOptions.tsx`

```tsx
import { useEffect, useId, useState, type ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Aerobar } from '@l3/components/Aerobar'
import { Avatar } from '@l3/components/Avatar'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { Card } from '@l3/components/Card'
import { Radio } from '@l3/components/Checkbox'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { msAccountBalance, msAdd, msChevronRight, msInfo, msKeyboardArrowDown } from '@l3/icons/material'
import { inr } from '../../../shared/data/format'
import { useFlowOption, usePreview } from '../../../shared/prototype'
import { bankLogoUrl } from '../../../shared/data/usBanks'
import type { LinkedBank } from '../../../shared/data/user'
import { BankSheet, bankLine, type BankPickerCopy } from '../../../shared/ui/BankPicker'
import { Screen } from '../../../shared/ui/Screen'
import { Sheet } from '../../../shared/ui/Sheet'
import { useLinkedBanks } from '../../../shared/userStatus'
import { depositMethod, findUpiApp, MAX_DEPOSIT, moreUpiApps, upiApps, UPI_LIMIT, type DepositMethod, type PaymentMethod } from '../data'
import { t } from '../copy'
import { PAYMENT_CASE, type PaymentCase } from '../paymentCase'
import styles from './Deposit.module.css'
import rowStyles from './PaymentOptions.module.css'

const bankAvatar = (bank: LinkedBank, size: 24 | 32 = 32) => <Avatar src={bankLogoUrl(bank.logoSymbol)} initials={bank.bank.slice(0, 1)} shape="rounded" size={size} label={bank.bank} />

/** Each option is a card of its own (8 Dec, the user: "contain each UPI app in a box of its own"). The chosen one keeps
 * the same light border (8 Dec, the user: no dark border); its radio and opened part show the choice. */
const choice = (_on: boolean) => rowStyles.choice

/** The chosen card's extra part (bank, Pay): always rendered, opened by height — quick (motion short). */
function Expand({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className={rowStyles.expand} data-open={open || undefined} inert={!open}>
      <div className={rowStyles.expandClip}>
        <Stack gap="12" className={rowStyles.open}>{children}</Stack>
      </div>
    </div>
  )
}

/** A UPI app as a radio row: its real logo (initials when we have none), the name, the radio. `card`: a bordered card
 * of its own, flat (the More UPI apps sheet); otherwise a plain row inside the page's one UPI card. */
function UpiOption({ app, name, checked, onPick, card = false }: { app: PaymentMethod; name: string; checked: boolean; onPick: () => void; card?: boolean }) {
  return (
    <ListCell
      as="label"
      variant={card ? 'card' : 'plain'}
      raised={false}
      selected={card && checked}
      iconLeft={<Avatar src={app.logo} initials={app.name} shape="rounded" size={32} label={app.name} />}
      label={app.name}
      trailing={<Radio name={name} checked={checked} onChange={onPick} />}
    />
  )
}

/**
 * deposit-19 and its states · Payment options — the live app's “Payment Options” page, opened from the method row on
 * Add money (it replaces the old “Pay from” sheet: in the live app this is a whole page). Pick how to pay, then Select
 * goes back to Add money with it; “Add ₹X” there pays.
 *  · The refund notice (money from an unverified UPI ID or account comes back in 7–10 working days).
 *  · UPI (up to ₹5,00,000): the three UPI apps on the phone as radio cards, “More UPI apps” (a sheet: picking one selects
 *    it and adds it to the list), then the bank the UPI app must pay from — “Use only this bank in your UPI app” — which
 *    opens “Pay from” (the linked banks, Add another bank account). No UPI app on the phone: one line says so.
 *  · Net banking: the linked banks as radio cards (one choice across UPI and net banking).
 *  · Bank transfer: a card to Lemonn's account details (deposit-21), with its do / don't notes.
 * Above the UPI limit (`aboveUpi`) the UPI section is gone, net banking is picked, and the notice says why.
 */
export function PaymentOptions({ amount, aboveUpi = false, moreOpen = false, bankOpen = false, noUpiApps = false, onBack, onSelect, onAddBank, onTransfer, onPay }: {
  amount: number
  /** The amount is over the UPI limit: net banking and bank transfer only. */
  aboveUpi?: boolean
  /** Opens with “More UPI apps” up. */
  moreOpen?: boolean
  /** Opens with “Pay from” (the bank for UPI) up. */
  bankOpen?: boolean
  /** No UPI app on the phone (the live app's “No UPI apps found”). */
  noUpiApps?: boolean
  onBack?: () => void
  /** Select: the method picked; then back to Add money. */
  onSelect?: (method: DepositMethod) => void
  onAddBank?: () => void
  onTransfer?: () => void
  /** Opened straight from the home's claim sheet (8 Dec, the user: "so that user can directly pay"): the button is
   * "Add ₹X" (brand, it moves money) and pays with the method picked, instead of Select going back to Add money. */
  onPay?: (method: DepositMethod) => void
}) {
  const { back } = usePreview()
  const leave = () => { if (!back?.()) onBack?.() }
  // Prototype setting "Payment case" (8 Dec, the user), matching the live app's logic: the banks are the ones linked
  // to the account (a first deposit: the one bank checked at KYC); UPI apps are read from the phone; net banking only
  // lists banks it supports.
  const payCase = useFlowOption('deposit', PAYMENT_CASE.id, PAYMENT_CASE.default) as PaymentCase
  const linked = useLinkedBanks()
  const banks = payCase === 'many' ? linked : linked.slice(0, 1)
  const upiOff = aboveUpi || noUpiApps || payCase === 'noUpi' || payCase === 'transferOnly'
  const netBanks = payCase === 'noNb' || payCase === 'transferOnly' ? [] : banks
  const name = useId()
  const sheetId = useId()
  // The choice being made. Like the live app: UPI first; no UPI app (or above the UPI limit) → net banking on the first
  // bank that has it; neither → nothing to pick, bank transfer only.
  const initialDraft = (): DepositMethod => {
    const now = depositMethod()
    const bankId = banks.some((b) => b.id === now.bankId) ? now.bankId : banks[0]?.id
    if (upiOff) return { kind: 'netbanking', bankId: netBanks[0]?.id ?? bankId }
    if (now.kind === 'netbanking' && netBanks.length === 0) return { kind: 'upi', appId: upiApps[0].id, bankId }
    return { ...now, bankId }
  }
  const [draft, setDraft] = useState<DepositMethod>(initialDraft)
  // A new case from the setting starts the choice over.
  useEffect(() => { setDraft(initialDraft()) }, [payCase]) // eslint-disable-line react-hooks/exhaustive-deps
  const [sheet, setSheet] = useState<'more' | 'bank' | null>(moreOpen ? 'more' : bankOpen ? 'bank' : null)
  const chosenBank = banks.find((b) => b.id === draft.bankId) ?? banks[0]
  // An app picked from “More UPI apps” joins the three.
  const picked = draft.kind === 'upi' ? findUpiApp(draft.appId) : undefined
  const shown = picked && !upiApps.some((a) => a.id === picked.id) ? [...upiApps, picked] : upiApps
  const pickUpi = (appId: string) => setDraft({ kind: 'upi', appId, bankId: chosenBank?.id })
  const max = inr(UPI_LIMIT, 0)
  const bankCopy: BankPickerCopy = { method: t('bank.method'), addTitle: t('bank.addTitle'), addDescription: t('bank.addDescription'), sheetTitle: t('bank.sheetTitle'), addAnother: t('bank.addAnother') }

  // Pay / Select sits under the chosen row (8 Dec, the user's reference: the choice opens in place, the button with it).
  const commit = () => {
    const method = { ...draft, bankId: chosenBank?.id }
    onSelect?.(method)
    if (onPay) onPay(method)
    else leave()
  }
  const action = onPay
    ? <Button variant="brand" size="lg" fullWidth disabled={banks.length === 0} onClick={commit}>{t('options.pay', { amount: inr(amount, 0) })}</Button>
    : <Button size="lg" fullWidth disabled={banks.length === 0} onClick={commit}>{t('options.select')}</Button>
  const heading = (title: string, limit: number) => (
    <SectionHeader className={styles.heading} title={<>{title} <span className={rowStyles.max}>{t('options.maxLakh', { lakh: limit / 1_00_000 })}</span></>} />
  )

  return (
    <Screen
      top={<Actionbar title={t('options.title')} onBack={leave} />}
      sheet={
        sheet === 'more' ? (
          <Sheet labelledBy={sheetId} onClose={() => setSheet(null)} header={<BottomSheetHeader heading={t('moreUpi.title')} description={t('moreUpi.description')} headingId={sheetId} />}>
            <Stack gap="08">
              {moreUpiApps.map((app) => <UpiOption key={app.id} app={app} name={`${name}-more`} checked={draft.kind === 'upi' && draft.appId === app.id} onPick={() => { pickUpi(app.id); setSheet(null) }} card />)}
            </Stack>
          </Sheet>
        ) : sheet === 'bank' && chosenBank ? (
          <BankSheet raised={false} banks={banks} selected={chosenBank.id} copy={bankCopy} onSelect={(id) => setDraft({ ...draft, bankId: id })} onClose={() => setSheet(null)} />
        ) : undefined
      }
    >
      {/* 8 Dec, rebuilt on the user's reference layout: no cards — each section is a heading over a flat list of 56-tall
          rows (logo, name, radio), hairlines starting at the name. The chosen row opens in place: for a UPI app, the bank
          it must pay from (tap → Pay from) and the button; for a net banking bank, a hint and the button. No dock. */}
      <Section paddingBlock="24" paddingInline="16" gap="40">
        {aboveUpi && <Aerobar floating placement="inline" type="discover" icon={<Icon icon={msInfo} />} heading={t('options.netNoteAbove', { max })} />}

        {!aboveUpi && (
          <Stack as="section" gap="16" aria-label={t('options.upiTitle')}>
            {heading(t('options.upiTitle'), UPI_LIMIT)}
            {upiOff ? (
              <p className={styles.fine}>{t('options.noUpi')}</p>
            ) : (
              <Stack gap="08">
                <Stack gap="08" role="radiogroup" aria-label={t('options.upiLabel')}>
                  {shown.map((app) => {
                    const on = draft.kind === 'upi' && draft.appId === app.id
                    return (
                      <Card key={app.id} padding="none" className={choice(on)}>
                        <ListCell as="label" raised={false} iconLeft={<Avatar src={app.logo} initials={app.name} shape="rounded" size={32} label={app.name} />} label={app.name}
                          trailing={<Radio name={name} checked={on} onChange={() => pickUpi(app.id)} />} />
                        <Expand open={on}>
                          {/* The live app only takes UPI from the bank on record. One bank (a first deposit): just which
                              bank — nothing to change. More: tap → Pay from. */}
                          {chosenBank && (banks.length > 1 ? (
                            <ListCell as="button" variant="card" size="sm" raised={false} iconLeft={bankAvatar(chosenBank, 24)} label={bankLine(chosenBank)} description={t('options.upiBank')}
                              iconRight={<Icon icon={msKeyboardArrowDown} />} onClick={() => setSheet('bank')} aria-label={t('options.upiBankLabel', { bank: bankLine(chosenBank) })} />
                          ) : (
                            <ListCell variant="card" size="sm" raised={false} iconLeft={bankAvatar(chosenBank, 24)} label={bankLine(chosenBank)} description={t('options.upiBank')} />
                          ))}
                          {action}
                        </Expand>
                      </Card>
                    )
                  })}
                </Stack>
                <Card padding="none" className={choice(false)}>
                  <ListCell as="button" iconLeft={<Avatar icon={<Icon icon={msAdd} />} shape="rounded" size={32} className={rowStyles.addIcon} />} label={t('options.moreUpi')} onClick={() => setSheet('more')} />
                </Card>
              </Stack>
            )}
          </Stack>
        )}

        {netBanks.length > 0 && (
          <Stack as="section" gap="16" aria-label={t('options.netTitle')}>
            {heading(t('options.netTitle'), MAX_DEPOSIT)}
            <Stack gap="08" role="radiogroup" aria-label={t('options.netLabel')}>
              {netBanks.map((bank) => {
                const on = draft.kind === 'netbanking' && chosenBank?.id === bank.id
                return (
                  <Card key={bank.id} padding="none" className={choice(on)}>
                    <ListCell as="label" raised={false} iconLeft={bankAvatar(bank)} label={bankLine(bank)}
                      trailing={<Radio name={name} checked={on} onChange={() => setDraft({ kind: 'netbanking', bankId: bank.id })} />} />
                    <Expand open={on}>
                      {action}
                    </Expand>
                  </Card>
                )
              })}
            </Stack>
          </Stack>
        )}

        <Stack as="section" gap="16" aria-label={t('options.transferTitle')}>
          <SectionHeader className={styles.heading} title={t('options.transferTitle')} />
          <Card padding="none" className={choice(false)}>
            <ListCell as="button" iconLeft={<Avatar icon={<Icon icon={msAccountBalance} />} shape="rounded" size={32} />} label={t('options.transferHow')} description={t('options.transferDescription')} iconRight={<Icon icon={msChevronRight} />} onClick={onTransfer} />
          </Card>
        </Stack>

        <p className={rowStyles.dockNote}>{t('options.info')}</p>
      </Section>
    </Screen>
  )
}
```

## Source — shared app parts it uses

### `src/shared/appMessages.ts`

```ts
// Server-driven app messages (16 Dec, the user: "we missed that case"). Two parts prod shows from Firebase config:
// - the market note (prod MarketNoteCard, `warningSection`): one line about the market — an expiry, a holiday, an
//   exchange issue — as a note (blue), an error (red) or maintenance (honey). Dismissable; back on the next load.
// - the app update bar (prod AppUpdateNudge, `flutter_in_app_update`): shown when the installed version is older than
//   the version set in Firebase, on the pages it lists (Stocks home by default; F&O and MF home can be added).
// - page notices (prod WarningWidget, the lemon card, `warnings` / `warningBannerSection` from each page's API): a
//   title + message at the top of Add money, Withdraw, the INR wallet and the stock page (16 Dec, the user: missed in
//   the redesign — "Payments delayed", "Withdrawals delayed", the stock page's "Market update").
// In the prototype whoever tests picks them in User status → App messages; the text is sample data (the server's).
import type { FlowOption } from '../flows/types'
import { useFlowOption } from './prototype'
import { USER_STATUS } from './userStatus'

export type MarketNoteType = 'off' | 'note' | 'error' | 'maintenance'

/** Sample messages, as the server sends them (prod's text, 15 Dec, the live app). */
export const MARKET_NOTE_TEXT: Record<Exclude<MarketNoteType, 'off'>, string> = {
  note: 'CRUDEOILM and CRUDEOIL options expiring today can be traded till 11:30 PM, post which new positions will be blocked',
  error: 'NSE is facing a technical issue. Orders may take longer than usual to update.',
  maintenance: 'Scheduled maintenance tonight from 11:45 PM to 1:00 AM. Trading will be unavailable.',
}

/** A page notice: prod's WarningBannerState (title, message, type NOTE / ERROR / MAINTENANCE; the stock page forces
 *  ASSET). The type picks the L3 tint: note = discover (blue), error = danger (red), maintenance = warning (honey). */
export type PageNotice = { kind: Exclude<MarketNoteType, 'off'>; title: string; message: string }

/** Sample notices, as the server sends them (prod's text, the live app, 16 Dec). */
export const PAGE_NOTICES = {
  payments: { kind: 'maintenance', title: 'Payments delayed', message: 'Deposits may take longer than usual today.' },
  withdrawals: { kind: 'maintenance', title: 'Withdrawals delayed', message: 'Withdrawals may take longer than usual today.' },
  marketUpdate: { kind: 'note', title: 'Market update', message: 'CRUDEOILM and CRUDEOIL options expiring today can be traded till 11:30 PM, post which new positions will be blocked' },
  // Prod's own banner (not the API's): a stock listed today, before 10 AM (showNewlyListedStockMessage). Prod's title is "Note:"; the message is prod's.
  newlyListed: { kind: 'note', title: 'Listed today', message: 'This stock has listed today. Trading will begin at 10:00 AM' },
  // Holdings (prod MarketNoteCard from the holdings API's `warnings`, while isHoldingsWarningActive). Sample text.
  holdings: { kind: 'note', title: 'Holdings update', message: 'Shares bought today will show in your holdings after T+1 settlement.' },
} satisfies Record<string, PageNotice>

const WALLET_PAGES = ['deposit-01', 'deposit-09', 'us-stocks-53', 'us-stocks-112', 'us-stocks-121']
const STOCK_PAGE = ['stocks-32', 'stocks-33', 'stocks-34', 'stocks-50', 'stocks-51']

const FNO_HOME = ['fno-01', 'fno-02', 'fno-03', 'fno-04', 'fno-08', 'fno-09', 'fno-126']
const STOCKS_HOME = ['stocks-01', 'stocks-02', 'stocks-03', 'stocks-04', 'stocks-05', 'stocks-06', 'stocks-07', 'stocks-09', 'stocks-10', 'stocks-11', 'stocks-13', 'stocks-14', 'stocks-15', 'stocks-16', 'stocks-17', 'stocks-18', 'stocks-19', 'stocks-20', 'stocks-21', 'stocks-22']

export const appMessageOptions: FlowOption[] = [
  {
    // Prod NomineeBenefitsTooltip (16 Dec, the user: handle every home message): under the profile picture on the
    // Stocks and F&O homes, for a KYC'd user with no nominee, once a day; it goes after 3 s or a tap outside, and a tap
    // on it opens the nominee help. "Stays" keeps it up for review.
    id: 'nomineeTip',
    group: 'App messages',
    label: 'Nominee Benefits tooltip',
    picker: 'dropdown',
    values: [{ value: 'off', label: 'Off' }, { value: 'auto', label: 'On · goes after 3 s (prod)' }, { value: 'stay', label: 'On · stays' }],
    default: 'off',
    floatOn: STOCKS_HOME, // not on the F&O homes (24 Dec, the user: only F&O settings there)
  },
  {
    // Prod DashHeaderButton coach mark (F&O home only): under the DASH pill, once per account, once the launch sheets
    // are done; ✕ closes it. Its words depend on whether the user has DASH rules yet.
    id: 'dashTip',
    group: 'App messages',
    label: 'DASH tooltip (F&O home)',
    picker: 'dropdown',
    values: [{ value: 'off', label: 'Off' }, { value: 'first', label: 'First time · no rules' }, { value: 'manage', label: 'Has rules' }],
    default: 'off',
    floatOn: FNO_HOME,
  },
  {
    id: 'marketNote',
    group: 'App messages',
    label: 'Market note (F&O home)',
    picker: 'dropdown',
    values: [
      { value: 'off', label: 'None' },
      { value: 'note', label: 'Note · expiry today' },
      { value: 'error', label: 'Error · exchange issue' },
      { value: 'maintenance', label: 'Maintenance' },
    ],
    default: 'off',
    floatOn: FNO_HOME,
  },
  {
    // Where the note sits in the F&O header, an A/B (16 Dec, the user): V1 · edge to edge on the header's top (a
    // full-width bar under the tabs) · V2 · a rounded card at the header's bottom, under the Zing strip · V3 · the
    // rounded card just below the header, above the shortcuts · V4 · the rounded card just below the shortcuts.
    // Decided 16 Dec (the user): V3 is the place; V1, V2, V4 stay in the code, offered only with "Show archived versions".
    id: 'marketNoteAt',
    archived: true,
    group: 'App messages',
    label: 'Market note place',
    picker: 'dropdown',
    values: [{ value: 'top', label: 'V1 · Top, edge to edge' }, { value: 'bottom', label: 'V2 · Bottom, rounded' }, { value: 'below', label: 'V3 · Below the header' }, { value: 'afterShortcuts', label: 'V4 · Below the shortcuts' }],
    default: 'below',
    showIf: { marketNote: ['note', 'error', 'maintenance'] },
    floatOn: FNO_HOME,
  },
  {
    // Prod: the deposit, withdraw and wallet APIs each send their own `warnings`; the wallet shows whichever it gets,
    // above Add money / Withdraw. Payments → Add money + the wallet; Withdrawals → Withdraw + the wallet.
    id: 'walletNotice',
    group: 'App messages',
    label: 'Wallet notice (Add money, Withdraw, wallet)',
    picker: 'dropdown',
    values: [{ value: 'off', label: 'None' }, { value: 'payments', label: 'Payments delayed' }, { value: 'withdrawals', label: 'Withdrawals delayed' }],
    default: 'off',
    floatOn: WALLET_PAGES,
  },
  {
    // Prod stock page, top of Overview: the API's warningBannerSection ("Market update") or prod's own newly-listed note.
    id: 'stockNotice',
    group: 'App messages',
    label: 'Stock page notice',
    picker: 'dropdown',
    values: [{ value: 'off', label: 'None' }, { value: 'marketUpdate', label: 'Market update' }, { value: 'newlyListed', label: 'Listed today' }],
    default: 'off',
    floatOn: STOCK_PAGE,
  },
  {
    id: 'appUpdate',
    group: 'App messages',
    label: 'App update available',
    picker: 'toggle',
    values: [{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }],
    default: 'off',
    floatOn: STOCKS_HOME, // not on the F&O homes (24 Dec, the user: only F&O settings there)
  },
]

const option = (id: string) => appMessageOptions.find((o) => o.id === id)!
export const useMarketNote = () => useFlowOption(USER_STATUS, 'marketNote', option('marketNote').default) as MarketNoteType
export const useMarketNoteAt = () => useFlowOption(USER_STATUS, 'marketNoteAt', option('marketNoteAt').default) as 'top' | 'bottom' | 'below' | 'afterShortcuts'
export const useNomineeTip = () => useFlowOption(USER_STATUS, 'nomineeTip', option('nomineeTip').default) as 'off' | 'auto' | 'stay'
export const useDashTip = () => useFlowOption(USER_STATUS, 'dashTip', option('dashTip').default) as 'off' | 'first' | 'manage'
export const useAppUpdate = () => useFlowOption(USER_STATUS, 'appUpdate', option('appUpdate').default) === 'on'

/** The wallet notice for a page: Add money shows only "payments", Withdraw only "withdrawals", the wallet either. */
export function useWalletNotice(page: 'wallet' | 'deposit' | 'withdraw'): PageNotice | null {
  const kind = useFlowOption(USER_STATUS, 'walletNotice', option('walletNotice').default) as 'off' | 'payments' | 'withdrawals'
  if (kind === 'off') return null
  if (page === 'deposit' && kind !== 'payments') return null
  if (page === 'withdraw' && kind !== 'withdrawals') return null
  return PAGE_NOTICES[kind]
}
export function useStockNotice(): PageNotice | null {
  const kind = useFlowOption(USER_STATUS, 'stockNotice', option('stockNotice').default) as 'off' | 'marketUpdate' | 'newlyListed'
  return kind === 'off' ? null : PAGE_NOTICES[kind]
}
```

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

### `src/shared/data/assets/idfcfirstb.png`

```tsx
�PNG

   IHDR   �   �   �>a�   gAMA  ���a    cHRM  z&  ��  �   ��  u0  �`  :�  p��Q<   DeXIfMM *    �i            �       �       ��       �    H�w  �iTXtXML:com.adobe.xmp     <x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="XMP Core 6.0.0">
   <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
      <rdf:Description rdf:about=""
            xmlns:exif="http://ns.adobe.com/exif/1.0/">
         <exif:ColorSpace>1</exif:ColorSpace>
         <exif:PixelXDimension>300</exif:PixelXDimension>
         <exif:PixelYDimension>300</exif:PixelYDimension>
      </rdf:Description>
   </rdf:RDF>
</x:xmpmeta>
� ��  �IDATx��kU�ϼ��Ę�D���(��ܺP���BD�t���e� R[T����XӘD�RM� �{M޼�ib�:1�ܛ;�9�Hޛ̝{��|��ܹ?&939��Yf=�� �8   W���� �q���  W���� �q���  W���� �q��?���e��;��O�{0�/� KO͑5���螓M�z=}`��<������T��f���=G��L��a���9x��z�M���d 2�)pcf��}�� b����v�Z�Q�Ųt�$I��MK�۞���j� }�� `�?{��K/�F!��ZX� ������>�^�e �
�F�{�%z����d@�m/-��ǟP��A�\�O�vnѡ��9 nG�=WP �F��T��_ �{ ����lM��J�	�� H�B�	 B); � �Pf�	ܓ�ܗ�����w����. |i%4G��`�'����]ꮵ�0T���б�_��m��3���?���GI��z
��T�S���?|D��.x��?TM��]�QE�,�H��~���x��
��Y@��� ��Y@���CX ,��=���5, ��R
 �Rr�og P���� ���~;��Ŵ�G ��\��Y�/ ���'�V�Y��e�* ���s�pa�z=�N����qd����3����
]�b�* 2d�h�җ&{%�y����� �qr����U��	�Z��� ��js @ՊGV �, U� �V<���[2.����,w�i�����s�8?`�!��:=��st��S�B��Iĭt�={�.NS�Պͼ}�'0 �ۘ��?1�8��qr����O��?�@ �DA.�b� �[���^���	ԏ�� @U~���~T-  ��� �c�j P�_�p �U ����� ��Z  T��/ ��@��� �|k>��_U5v(<V�v0�i�. �ٲ��F��������U�ž|춓��gR`ht�v��i��O�M@�κ&U �̒W�uWW�շ��:��Þ_cg��K^5��P��і �M5��jt�� mh�1L�&0����sK	�o���c�c�Υ
��a�������x�m^i��o����2 p�X �2��3�����̗GG��z������������ ��Y��� y~ S�b�O��<8m����\ I ��  Z�GR. �$Zf  -�#) D-3����p�������I�
 �~=�} �B��0 ����7 `.���w��0��k�%����u�o� ���?�H7�����K������o���Q����VUN��9�sn�0�ʕ�w��v.U Dz���yj�&PM�8
 q�A�
 �&}�8�fE؛@��-�>�<�����r�kP ��v��)����F���-G�Y�ᱱ���W0 �ډ'��乏6@����o:��8+O�Ə<��7�ܥ@��@P �ҏx��_+�V@`�c?< �=B���p���;������a~ �M���+4|��\�*T@���
7��+����_��|�~�R�
��̐�Xdӯ���u�C�ޣ8Q ��z<e�@�ȇe�D$�/��-l.(  
���  lŻ�- (Hbk � � �� �V����$�6  [�.x 
���  lŻ�- (Hbk ����E�}R�    IEND�B`�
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

### `src/shared/data/companies.ts`

```ts
// The company catalogue — every Indian listed stock the prototype shows, with what a card, a list row or the stock
// (asset) page needs: identity, logo, profile and a real market snapshot.
//
// - Logos come from the design system (@l3/assets/company-logos).
// - Profiles (founded, headquarters, website, one line about the business) are written here — public facts.
// - Market data (price, day / 52-week range, volume, 3 months of daily closes, sector, industry) comes from
//   market-snapshot.json, refreshed from Yahoo Finance by `npm run market:snapshot` (see scripts/market-snapshot.mjs).
//   Near-live, not live: the bundled copy is used at first, then the app re-reads ./market-snapshot.json (published
//   next to the page; refreshed every 15 minutes in market hours by the site's GitHub Action) on load and every
//   5 minutes. `companies` / `getCompany()` then return the newer numbers; call `useMarketSnapshot()` in a screen
//   that shows prices so it re-renders when they change.
import { useSyncExternalStore } from 'react'
import { companyLogo } from '@l3/assets/company-logos'
import bundled from './market-snapshot.json'

export type Exchange = 'NSE' | 'BSE'

export type CompanyProfile = {
  /** NSE trading symbol — the key everywhere (RELIANCE). */
  symbol: string
  /** How the app writes it (Reliance Industries). */
  name: string
  /** Two letters for the Avatar when there's no logo. */
  initials: string
  exchanges: Exchange[]
  founded: number
  headquarters: string
  website: string
  /** One sentence on the business. */
  about: string
}

export type DailyClose = { date: string; close: number }

export type MarketData = {
  /** Last traded price, ₹. */
  price: number
  prevClose: number
  /** Day change, ₹ and %. */
  change: number
  changePct: number
  dayHigh: number
  dayLow: number
  high52: number
  low52: number
  volume: number | null
  sector: string | null
  industry: string | null
  /** Daily closes, oldest first (about 3 months) — for sparklines and the stock page chart. */
  closes: DailyClose[]
}

export type Company = CompanyProfile & {
  /** Logo image URL from the design system, or undefined (show `initials`). */
  logoUrl?: string
  /** The snapshot's market data, or undefined if the symbol wasn't fetched. */
  market?: MarketData
}

const both: Exchange[] = ['NSE', 'BSE']
const company = (symbol: string, name: string, initials: string, founded: number, headquarters: string, website: string, about: string): CompanyProfile => ({
  symbol, name, initials: initials.slice(0, 1), exchanges: both, founded, headquarters, website, about,
})

/** Profiles, by NSE symbol (one line each — scripts/market-snapshot.mjs reads the symbols from here). */
export const profiles = {
  ADANIENT: company('ADANIENT', 'Adani Enterprises', 'AE', 1988, 'Ahmedabad', 'adanienterprises.com', 'The Adani Group’s incubator — airports, roads, data centres, mining and new energy.'),
  ADANIGREEN: company('ADANIGREEN', 'Adani Green Energy', 'AG', 2015, 'Ahmedabad', 'adanigreenenergy.com', 'One of India’s largest renewable power producers — solar, wind and hybrid plants.'),
  ADANIPORTS: company('ADANIPORTS', 'Adani Ports and SEZ', 'AP', 1998, 'Ahmedabad', 'adaniports.com', 'India’s largest private port operator, with logistics and special economic zones.'),
  ADANIPOWER: company('ADANIPOWER', 'Adani Power', 'AP', 1996, 'Ahmedabad', 'adanipower.com', 'India’s largest private thermal power producer.'),
  ASIANPAINT: company('ASIANPAINT', 'Asian Paints', 'AP', 1942, 'Mumbai', 'asianpaints.com', 'India’s largest paint company — decorative and industrial coatings, home décor.'),
  AXISBANK: company('AXISBANK', 'Axis Bank', 'AX', 1993, 'Mumbai', 'axisbank.com', 'A large private-sector bank — retail, corporate and SME banking.'),
  'BAJAJ-AUTO': company('BAJAJ-AUTO', 'Bajaj Auto', 'BA', 1945, 'Pune', 'bajajauto.com', 'Makes motorcycles, scooters and three-wheelers, and exports them worldwide.'),
  BAJAJFINSV: company('BAJAJFINSV', 'Bajaj Finserv', 'BF', 2007, 'Pune', 'bajajfinserv.in', 'Holding company for Bajaj’s lending, insurance and payments businesses.'),
  BAJFINANCE: company('BAJFINANCE', 'Bajaj Finance', 'BF', 1987, 'Pune', 'bajajfinserv.in', 'A large non-bank lender — consumer, SME and mortgage loans.'),
  BEL: company('BEL', 'Bharat Electronics', 'BE', 1954, 'Bengaluru', 'bel-india.in', 'State-owned maker of defence electronics — radars, communication and avionics.'),
  BHARTIARTL: company('BHARTIARTL', 'Bharti Airtel', 'BA', 1995, 'New Delhi', 'airtel.in', 'Telecom operator — mobile, broadband and DTH in India and Africa.'),
  COALINDIA: company('COALINDIA', 'Coal India', 'CI', 1975, 'Kolkata', 'coalindia.in', 'State-owned miner — the world’s largest coal producer.'),
  DIVISLAB: company('DIVISLAB', 'Divi’s Laboratories', 'DL', 1990, 'Hyderabad', 'divislabs.com', 'Makes active pharmaceutical ingredients and intermediates for drug makers worldwide.'),
  DMART: company('DMART', 'Avenue Supermarts (DMart)', 'DM', 2000, 'Mumbai', 'dmartindia.com', 'Runs the DMart chain of value supermarkets.'),
  EICHERMOT: company('EICHERMOT', 'Eicher Motors', 'EM', 1948, 'New Delhi', 'eicher.in', 'Owner of Royal Enfield motorcycles and a partner in VE Commercial Vehicles.'),
  ETERNAL: company('ETERNAL', 'Eternal (Zomato)', 'ET', 2008, 'Gurugram', 'eternal.com', 'Parent of Zomato, Blinkit, District and Hyperpure — food delivery and quick commerce.'),
  GRASIM: company('GRASIM', 'Grasim Industries', 'GI', 1947, 'Mumbai', 'grasim.com', 'Aditya Birla Group company — cellulose fibre, chemicals, paints and cement (via UltraTech).'),
  HAL: company('HAL', 'Hindustan Aeronautics', 'HA', 1940, 'Bengaluru', 'hal-india.co.in', 'State-owned maker of military aircraft, helicopters and aero engines.'),
  HCLTECH: company('HCLTECH', 'HCL Technologies', 'HC', 1976, 'Noida', 'hcltech.com', 'IT services and software company — engineering, digital and cloud services.'),
  HDFCBANK: company('HDFCBANK', 'HDFC Bank', 'HB', 1994, 'Mumbai', 'hdfcbank.com', 'India’s largest private-sector bank by assets.'),
  HINDALCO: company('HINDALCO', 'Hindalco Industries', 'HI', 1958, 'Mumbai', 'hindalco.com', 'Aditya Birla Group’s aluminium and copper maker; owns Novelis.'),
  HINDUNILVR: company('HINDUNILVR', 'Hindustan Unilever', 'HU', 1933, 'Mumbai', 'hul.co.in', 'India’s largest consumer goods company — Surf, Dove, Lux, Brooke Bond and more.'),
  HINDZINC: company('HINDZINC', 'Hindustan Zinc', 'HZ', 1966, 'Udaipur', 'hzlindia.com', 'Vedanta Group’s integrated zinc, lead and silver producer.'),
  ICICIBANK: company('ICICIBANK', 'ICICI Bank', 'IB', 1994, 'Mumbai', 'icicibank.com', 'A large private-sector bank — retail, corporate and digital banking.'),
  IDEA: company('IDEA', 'Vodafone Idea', 'VI', 1995, 'Mumbai', 'myvi.in', 'Telecom operator Vi — mobile and broadband, formed by the merger of Vodafone India and Idea Cellular.'),
  INDIGO: company('INDIGO', 'InterGlobe Aviation (IndiGo)', 'IG', 2006, 'Gurugram', 'goindigo.in', 'Runs IndiGo, India’s largest airline by passengers.'),
  INFY: company('INFY', 'Infosys', 'IN', 1981, 'Bengaluru', 'infosys.com', 'IT services and consulting company — digital, cloud and AI services.'),
  IOC: company('IOC', 'Indian Oil Corporation', 'IO', 1959, 'New Delhi', 'iocl.com', 'State-owned oil refiner and fuel retailer — India’s largest.'),
  IRFC: company('IRFC', 'Indian Railway Finance Corporation', 'IR', 1986, 'New Delhi', 'irfc.co.in', 'State-owned lender that funds Indian Railways’ trains, wagons and track.'),
  ITC: company('ITC', 'ITC', 'IT', 1910, 'Kolkata', 'itcportal.com', 'Cigarettes, packaged foods (Aashirvaad, Sunfeast), paperboards and agri-business.'),
  JSWSTEEL: company('JSWSTEEL', 'JSW Steel', 'JS', 1982, 'Mumbai', 'jsw.in', 'One of India’s largest steel makers.'),
  KOTAKBANK: company('KOTAKBANK', 'Kotak Mahindra Bank', 'KB', 1985, 'Mumbai', 'kotak.com', 'Private-sector bank with broking, insurance and asset management.'),
  LICI: company('LICI', 'Life Insurance Corporation of India', 'LI', 1956, 'Mumbai', 'licindia.in', 'State-owned life insurer — India’s largest.'),
  LT: company('LT', 'Larsen & Toubro', 'LT', 1938, 'Mumbai', 'larsentoubro.com', 'Engineering and construction conglomerate — infrastructure, defence, IT services.'),
  'M&M': company('M&M', 'Mahindra & Mahindra', 'MM', 1945, 'Mumbai', 'mahindra.com', 'SUVs, tractors and commercial vehicles; India’s largest tractor maker.'),
  MARUTI: company('MARUTI', 'Maruti Suzuki India', 'MS', 1981, 'New Delhi', 'marutisuzuki.com', 'India’s largest car maker, majority-owned by Suzuki.'),
  NESTLEIND: company('NESTLEIND', 'Nestlé India', 'NI', 1959, 'Gurugram', 'nestle.in', 'Maggi, Nescafé, KitKat and baby food — the Indian arm of Nestlé.'),
  NHPC: company('NHPC', 'NHPC', 'NH', 1975, 'Faridabad', 'nhpcindia.com', 'State-owned hydroelectric power producer — India’s largest.'),
  NTPC: company('NTPC', 'NTPC', 'NT', 1975, 'New Delhi', 'ntpc.co.in', 'State-owned power producer — India’s largest, thermal and renewables.'),
  ONGC: company('ONGC', 'Oil and Natural Gas Corporation', 'ON', 1956, 'New Delhi', 'ongcindia.com', 'State-owned explorer and producer of crude oil and natural gas — India’s largest.'),
  POWERGRID: company('POWERGRID', 'Power Grid Corporation of India', 'PG', 1989, 'Gurugram', 'powergrid.in', 'State-owned operator of India’s inter-state power transmission network.'),
  RELIANCE: company('RELIANCE', 'Reliance Industries', 'RI', 1966, 'Mumbai', 'ril.com', 'Oil-to-chemicals, Jio telecom and Reliance Retail — India’s largest company by revenue.'),
  SBIN: company('SBIN', 'State Bank of India', 'SB', 1955, 'Mumbai', 'sbi.co.in', 'State-owned bank — India’s largest by assets and customers.'),
  SHRIRAMFIN: company('SHRIRAMFIN', 'Shriram Finance', 'SF', 1979, 'Chennai', 'shriramfinance.in', 'Non-bank lender — commercial vehicle, MSME and gold loans.'),
  SOLARINDS: company('SOLARINDS', 'Solar Industries India', 'SI', 1995, 'Nagpur', 'solargroup.com', 'Industrial explosives and defence ammunition maker.'),
  SOUTHBANK: company('SOUTHBANK', 'South Indian Bank', 'SB', 1929, 'Thrissur', 'southindianbank.com', 'Private-sector bank rooted in Kerala — retail, SME and NRI banking.'),
  SUNPHARMA: company('SUNPHARMA', 'Sun Pharmaceutical Industries', 'SP', 1983, 'Mumbai', 'sunpharma.com', 'India’s largest drug maker — specialty and generic medicines.'),
  SUZLON: company('SUZLON', 'Suzlon Energy', 'SE', 1995, 'Pune', 'suzlon.com', 'India’s largest wind turbine maker — builds and services wind farms.'),
  TATASTEEL: company('TATASTEEL', 'Tata Steel', 'TS', 1907, 'Mumbai', 'tatasteel.com', 'Tata Group’s steel maker, with plants in India, the Netherlands and the UK.'),
  TCS: company('TCS', 'Tata Consultancy Services', 'TC', 1968, 'Mumbai', 'tcs.com', 'India’s largest IT services company, part of the Tata Group.'),
  TITAN: company('TITAN', 'Titan Company', 'TI', 1984, 'Bengaluru', 'titancompany.in', 'Tanishq jewellery, Titan watches and eyewear — Tata Group.'),
  TORNTPHARM: company('TORNTPHARM', 'Torrent Pharmaceuticals', 'TP', 1959, 'Ahmedabad', 'torrentpharma.com', 'Branded generic medicines in India and abroad.'),
  TVSMOTOR: company('TVSMOTOR', 'TVS Motor Company', 'TV', 1978, 'Chennai', 'tvsmotor.com', 'Motorcycles, scooters (incl. electric) and three-wheelers.'),
  ULTRACEMCO: company('ULTRACEMCO', 'UltraTech Cement', 'UC', 1983, 'Mumbai', 'ultratechcement.com', 'India’s largest cement maker — Aditya Birla Group.'),
  WIPRO: company('WIPRO', 'Wipro', 'WI', 1945, 'Bengaluru', 'wipro.com', 'IT services and consulting company.'),
  YESBANK: company('YESBANK', 'Yes Bank', 'YB', 2004, 'Mumbai', 'yesbank.in', 'Private-sector bank — retail, MSME and corporate banking; rebuilt by an SBI-led rescue in 2020.'),
} satisfies Record<string, CompanyProfile>

export type CompanySymbol = keyof typeof profiles

type Snapshot = { source: string; fetchedAt: string; quotes: Record<string, Partial<MarketData> & { closes?: DailyClose[] }> }

/** When the market data shown now was fetched (ISO date-time) and from where. Updated in place by the runtime refresh. */
export const marketSnapshot = { fetchedAt: bundled.fetchedAt, source: bundled.source }

function toCompany(p: CompanyProfile, snapshot: Snapshot, fallback?: MarketData): Company {
  const q = snapshot.quotes[p.symbol]
  return { ...p, logoUrl: companyLogo(p.symbol), market: q?.price != null ? (q as MarketData) : fallback }
}

/** Every company with logo and market data, by NSE symbol. */
export const companies = Object.fromEntries(Object.values(profiles).map((p) => [p.symbol, toCompany(p, bundled as Snapshot)])) as Record<CompanySymbol, Company>

// ── Runtime refresh ──────────────────────────────────────────────────────────────────────────────────────────────
const listeners = new Set<() => void>()

function apply(snapshot: Snapshot) {
  if (!(snapshot.fetchedAt > marketSnapshot.fetchedAt)) return // ISO strings sort by time; never go back to older data
  // A symbol the published file doesn't have yet (added to the catalogue after the site's copy) keeps the numbers we have.
  for (const p of Object.values(profiles)) companies[p.symbol as CompanySymbol] = toCompany(p, snapshot, companies[p.symbol as CompanySymbol]?.market)
  Object.assign(marketSnapshot, { fetchedAt: snapshot.fetchedAt, source: snapshot.source })
  listeners.forEach((l) => l())
}

/** Re-read the published snapshot (same origin — no API call). Fails quietly: the numbers we have stay. */
export async function refreshMarket() {
  try {
    const res = await fetch('market-snapshot.json', { cache: 'no-cache' })
    if (res.ok) apply(await res.json())
  } catch { /* offline, or the file isn't there — keep what we have */ }
}

const REFRESH_MS = 5 * 60 * 1000
if (typeof window !== 'undefined') {
  refreshMarket()
  setInterval(() => { if (document.visibilityState === 'visible') refreshMarket() }, REFRESH_MS)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshMarket() })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Re-renders the calling component when fresher market data arrives; returns its `fetchedAt`. */
export function useMarketSnapshot(): string {
  return useSyncExternalStore(subscribe, () => marketSnapshot.fetchedAt)
}

/** One company by NSE symbol (undefined if it isn't in the catalogue). */
export function getCompany(symbol: string): Company | undefined {
  return (companies as Record<string, Company | undefined>)[symbol]
}

/** All companies, sorted by today's change — for "top gainers / losers" style lists. */
export function companiesByChange(direction: 'gainers' | 'losers'): Company[] {
  const list = Object.values(companies).filter((c) => c.market)
  return list.sort((a, b) => (direction === 'gainers' ? b.market!.changePct - a.market!.changePct : a.market!.changePct - b.market!.changePct))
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

### `src/shared/data/live.ts`

```ts
// Live-looking prices for the prototype. Every price on screen moves a little around its real value (the market
// snapshots: market-snapshot.json for Indian stocks, us-market-snapshot.json for US), ticking every 2 s.
// FLAG: simulated movement — there is no free live feed a browser page can call (Yahoo sends no CORS header; Finnhub
// and the like need a key). The level is real (the snapshot); only the wiggle around it is made up. Each symbol moves
// on its own smooth path (a few slow sine waves), never more than ±0.6 % from the snapshot, the same on every device.
import { useSyncExternalStore } from 'react'

const TICK_MS = 2000

let tick = 0
let timer: ReturnType<typeof setInterval> | undefined
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  if (!timer) {
    timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      tick += 1
      listeners.forEach((l) => l())
    }, TICK_MS)
  }
  return () => {
    listeners.delete(onChange)
    if (!listeners.size && timer) {
      clearInterval(timer)
      timer = undefined
    }
  }
}

/** Re-render every ticking price now (fresher snapshot data arrived), one tick early. */
export function nudgeLive() {
  tick += 1
  listeners.forEach((l) => l())
}

/** The live clock: a number that goes up by one every 2 s while anything on screen listens. */
export function useLiveTick(): number {
  return useSyncExternalStore(subscribe, () => tick, () => 0)
}

/** A stable number in [0, 1) for a symbol (its path's phase and speed). */
function hash(key: string, salt: number) {
  let n = 2166136261 ^ salt
  for (const c of key) n = Math.imul(n ^ c.charCodeAt(0), 16777619)
  return ((n >>> 0) % 10000) / 10000
}

/** How far a symbol has moved from its snapshot price at a tick: a fraction, within ±0.006. */
export function liveDrift(key: string, at: number): number {
  const a = hash(key, 1), b = hash(key, 2), c = hash(key, 3)
  return 0.0035 * Math.sin(at * (0.21 + a * 0.2) + a * 6.28) + 0.0018 * Math.sin(at * (0.73 + b * 0.4) + b * 6.28) + 0.0007 * Math.sin(at * (1.9 + c) + c * 6.28)
}

export type LiveQuote = {
  price: number
  /** Day change, % (against yesterday's close, so it moves with the price). */
  changePct: number
  /** Day change in the price's currency. */
  change: number
  /** Which way the last tick went: for a brief up / down flash. */
  moved: 'up' | 'down' | 'none'
}

/** A price and its day change % as they are at a tick (yesterday's close is worked back from the snapshot's %). */
export function liveQuote(key: string, price: number, changePct: number, at: number): LiveQuote {
  const prevClose = price / (1 + changePct / 100)
  const now = price * (1 + liveDrift(key, at))
  const before = price * (1 + liveDrift(key, at - 1))
  const round = (n: number) => Math.round(n * 100) / 100
  const p = round(now)
  return {
    price: p,
    change: round(p - prevClose),
    changePct: round(((p - prevClose) / prevClose) * 100),
    moved: at === 0 || round(before) === p ? 'none' : p > round(before) ? 'up' : 'down',
  }
}

/** A price that ticks: `useLiveQuote('NVDA', 204.64, -4.22)`. */
export function useLiveQuote(key: string, price: number, changePct: number): LiveQuote {
  return liveQuote(key, price, changePct, useLiveTick())
}
```

### `src/shared/data/market-snapshot.json`

```json
{
 "source": "Yahoo Finance (public chart + search endpoints)",
 "fetchedAt": "2026-10-22T20:21:36.864Z",
 "symbols": [
  "ADANIENT",
  "ADANIGREEN",
  "ADANIPORTS",
  "ADANIPOWER",
  "ASIANPAINT",
  "AXISBANK",
  "BAJAJ-AUTO",
  "BAJAJFINSV",
  "BAJFINANCE",
  "BEL",
  "BHARTIARTL",
  "COALINDIA",
  "DIVISLAB",
  "DMART",
  "EICHERMOT",
  "ETERNAL",
  "GRASIM",
  "HAL",
  "HCLTECH",
  "HDFCBANK",
  "HINDALCO",
  "HINDUNILVR",
  "HINDZINC",
  "ICICIBANK",
  "IDEA",
  "INDIGO",
  "INFY",
  "IOC",
  "IRFC",
  "ITC",
  "JSWSTEEL",
  "KOTAKBANK",
  "LICI",
  "LT",
  "M&M",
  "MARUTI",
  "NESTLEIND",
  "NHPC",
  "NTPC",
  "ONGC",
  "POWERGRID",
  "RELIANCE",
  "SBIN",
  "SHRIRAMFIN",
  "SOLARINDS",
  "SOUTHBANK",
  "SUNPHARMA",
  "SUZLON",
  "TATASTEEL",
  "TCS",
  "TITAN",
  "TORNTPHARM",
  "TVSMOTOR",
  "ULTRACEMCO",
  "WIPRO",
  "YESBANK"
 ],
 "quotes": {
  "ADANIENT": {
   "price": 2550,
   "prevClose": 2657.5,
   "change": -107.5,
   "changePct": -4.05,
   "dayHigh": 2592.2,
   "dayLow": 2531.5,
   "high52": 3245,
   "low52": 1753,
   "volume": 1011595,
   "longName": "Adani Enterprises Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 3147.7
    },
    {
     "date": "2026-07-23",
     "close": 3010
    },
    {
     "date": "2026-07-24",
     "close": 3026.4
    },
    {
     "date": "2026-07-27",
     "close": 3036.6
    },
    {
     "date": "2026-07-28",
     "close": 3002.3
    },
    {
     "date": "2026-07-29",
     "close": 3024.5
    },
    {
     "date": "2026-07-30",
     "close": 3049.1
    },
    {
     "date": "2026-07-31",
     "close": 3009.5
    },
    {
     "date": "2026-08-03",
     "close": 3068
    },
    {
     "date": "2026-08-04",
     "close": 3050
    },
    {
     "date": "2026-08-05",
     "close": 3050
    },
    {
     "date": "2026-08-06",
     "close": 3026
    },
    {
     "date": "2026-08-07",
     "close": 3020
    },
    {
     "date": "2026-08-10",
     "close": 3010
    },
    {
     "date": "2026-08-11",
     "close": 2995.5
    },
    {
     "date": "2026-08-12",
     "close": 2985.7
    },
    {
     "date": "2026-08-13",
     "close": 2964.9
    },
    {
     "date": "2026-08-14",
     "close": 3035.1
    },
    {
     "date": "2026-08-17",
     "close": 3007.3
    },
    {
     "date": "2026-08-18",
     "close": 3002.5
    },
    {
     "date": "2026-08-19",
     "close": 2990.3
    },
    {
     "date": "2026-08-20",
     "close": 2994.9
    },
    {
     "date": "2026-08-21",
     "close": 2997
    },
    {
     "date": "2026-08-24",
     "close": 2998.6
    },
    {
     "date": "2026-08-25",
     "close": 3110
    },
    {
     "date": "2026-08-26",
     "close": 3112
    },
    {
     "date": "2026-08-27",
     "close": 3169
    },
    {
     "date": "2026-08-28",
     "close": 3168.5
    },
    {
     "date": "2026-08-31",
     "close": 2859.1
    },
    {
     "date": "2026-09-01",
     "close": 2863.9
    },
    {
     "date": "2026-09-02",
     "close": 2891.8
    },
    {
     "date": "2026-09-03",
     "close": 2901
    },
    {
     "date": "2026-09-04",
     "close": 2938
    },
    {
     "date": "2026-09-07",
     "close": 2950
    },
    {
     "date": "2026-09-08",
     "close": 2953.1
    },
    {
     "date": "2026-09-09",
     "close": 3104.7
    },
    {
     "date": "2026-09-10",
     "close": 3077.2
    },
    {
     "date": "2026-09-11",
     "close": 3060
    },
    {
     "date": "2026-09-15",
     "close": 2928.6
    },
    {
     "date": "2026-09-16",
     "close": 2920
    },
    {
     "date": "2026-09-17",
     "close": 2923.2
    },
    {
     "date": "2026-09-18",
     "close": 3020
    },
    {
     "date": "2026-09-21",
     "close": 2975
    },
    {
     "date": "2026-09-22",
     "close": 2997
    },
    {
     "date": "2026-09-23",
     "close": 2993.2
    },
    {
     "date": "2026-09-24",
     "close": 2900
    },
    {
     "date": "2026-09-25",
     "close": 2916.5
    },
    {
     "date": "2026-09-28",
     "close": 2831.1
    },
    {
     "date": "2026-09-29",
     "close": 2972.9
    },
    {
     "date": "2026-09-30",
     "close": 2903.4
    },
    {
     "date": "2026-10-01",
     "close": 2816.8
    },
    {
     "date": "2026-10-05",
     "close": 2864
    },
    {
     "date": "2026-10-06",
     "close": 2849.9
    },
    {
     "date": "2026-10-07",
     "close": 2743
    },
    {
     "date": "2026-10-08",
     "close": 2596
    },
    {
     "date": "2026-10-09",
     "close": 2634.4
    },
    {
     "date": "2026-10-12",
     "close": 2630
    },
    {
     "date": "2026-10-13",
     "close": 2695
    },
    {
     "date": "2026-10-14",
     "close": 2722.6
    },
    {
     "date": "2026-10-15",
     "close": 2700
    },
    {
     "date": "2026-10-16",
     "close": 2692
    },
    {
     "date": "2026-10-19",
     "close": 2657.5
    },
    {
     "date": "2026-10-21",
     "close": 2594.5
    }
   ],
   "sector": "Energy",
   "industry": "Thermal Coal"
  },
  "ADANIGREEN": {
   "price": 1250,
   "prevClose": 1295.2,
   "change": -45.2,
   "changePct": -3.49,
   "dayHigh": 1263.4,
   "dayLow": 1210.7,
   "high52": 1631.5,
   "low52": 765,
   "volume": 1689322,
   "longName": "Adani Green Energy Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1472.3
    },
    {
     "date": "2026-07-23",
     "close": 1379.9
    },
    {
     "date": "2026-07-24",
     "close": 1395.1
    },
    {
     "date": "2026-07-27",
     "close": 1399.7
    },
    {
     "date": "2026-07-28",
     "close": 1377.8
    },
    {
     "date": "2026-07-29",
     "close": 1373.1
    },
    {
     "date": "2026-07-30",
     "close": 1358.7
    },
    {
     "date": "2026-07-31",
     "close": 1383
    },
    {
     "date": "2026-08-03",
     "close": 1395
    },
    {
     "date": "2026-08-04",
     "close": 1384
    },
    {
     "date": "2026-08-05",
     "close": 1380
    },
    {
     "date": "2026-08-06",
     "close": 1371.5
    },
    {
     "date": "2026-08-07",
     "close": 1372.4
    },
    {
     "date": "2026-08-10",
     "close": 1369
    },
    {
     "date": "2026-08-11",
     "close": 1366
    },
    {
     "date": "2026-08-12",
     "close": 1332.3
    },
    {
     "date": "2026-08-13",
     "close": 1319
    },
    {
     "date": "2026-08-14",
     "close": 1348
    },
    {
     "date": "2026-08-17",
     "close": 1327.6
    },
    {
     "date": "2026-08-18",
     "close": 1308
    },
    {
     "date": "2026-08-19",
     "close": 1293
    },
    {
     "date": "2026-08-20",
     "close": 1301.8
    },
    {
     "date": "2026-08-21",
     "close": 1320
    },
    {
     "date": "2026-08-24",
     "close": 1308
    },
    {
     "date": "2026-08-25",
     "close": 1330
    },
    {
     "date": "2026-08-26",
     "close": 1303.2
    },
    {
     "date": "2026-08-27",
     "close": 1328.5
    },
    {
     "date": "2026-08-28",
     "close": 1311
    },
    {
     "date": "2026-08-31",
     "close": 1214.9
    },
    {
     "date": "2026-09-01",
     "close": 1265
    },
    {
     "date": "2026-09-02",
     "close": 1296
    },
    {
     "date": "2026-09-03",
     "close": 1283.4
    },
    {
     "date": "2026-09-04",
     "close": 1301.3
    },
    {
     "date": "2026-09-07",
     "close": 1288
    },
    {
     "date": "2026-09-08",
     "close": 1292
    },
    {
     "date": "2026-09-09",
     "close": 1315
    },
    {
     "date": "2026-09-10",
     "close": 1299.1
    },
    {
     "date": "2026-09-11",
     "close": 1281.3
    },
    {
     "date": "2026-09-15",
     "close": 1255
    },
    {
     "date": "2026-09-16",
     "close": 1270.2
    },
    {
     "date": "2026-09-17",
     "close": 1274.2
    },
    {
     "date": "2026-09-18",
     "close": 1334.5
    },
    {
     "date": "2026-09-21",
     "close": 1303.6
    },
    {
     "date": "2026-09-22",
     "close": 1304
    },
    {
     "date": "2026-09-23",
     "close": 1300.9
    },
    {
     "date": "2026-09-24",
     "close": 1280.1
    },
    {
     "date": "2026-09-25",
     "close": 1296.6
    },
    {
     "date": "2026-09-28",
     "close": 1235
    },
    {
     "date": "2026-09-29",
     "close": 1260
    },
    {
     "date": "2026-09-30",
     "close": 1278
    },
    {
     "date": "2026-10-01",
     "close": 1276.1
    },
    {
     "date": "2026-10-05",
     "close": 1284
    },
    {
     "date": "2026-10-06",
     "close": 1313
    },
    {
     "date": "2026-10-07",
     "close": 1341.4
    },
    {
     "date": "2026-10-08",
     "close": 1235.7
    },
    {
     "date": "2026-10-09",
     "close": 1255.8
    },
    {
     "date": "2026-10-12",
     "close": 1274
    },
    {
     "date": "2026-10-13",
     "close": 1287
    },
    {
     "date": "2026-10-14",
     "close": 1318.4
    },
    {
     "date": "2026-10-15",
     "close": 1307.1
    },
    {
     "date": "2026-10-16",
     "close": 1302
    },
    {
     "date": "2026-10-19",
     "close": 1295.2
    },
    {
     "date": "2026-10-21",
     "close": 1258.5
    }
   ],
   "sector": "Utilities",
   "industry": "Utilities—Renewable"
  },
  "ADANIPORTS": {
   "price": 1750,
   "prevClose": 1766,
   "change": -16,
   "changePct": -0.91,
   "dayHigh": 1750,
   "dayLow": 1715.3,
   "high52": 1891.1,
   "low52": 1292,
   "volume": 1634176,
   "longName": "Adani Ports and Special Economic Zone Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1819.4
    },
    {
     "date": "2026-07-23",
     "close": 1778.5
    },
    {
     "date": "2026-07-24",
     "close": 1768.3
    },
    {
     "date": "2026-07-27",
     "close": 1770.4
    },
    {
     "date": "2026-07-28",
     "close": 1774.7
    },
    {
     "date": "2026-07-29",
     "close": 1719.7
    },
    {
     "date": "2026-07-30",
     "close": 1664.1
    },
    {
     "date": "2026-07-31",
     "close": 1696.5
    },
    {
     "date": "2026-08-03",
     "close": 1701
    },
    {
     "date": "2026-08-04",
     "close": 1706.7
    },
    {
     "date": "2026-08-05",
     "close": 1700
    },
    {
     "date": "2026-08-06",
     "close": 1695
    },
    {
     "date": "2026-08-07",
     "close": 1693.5
    },
    {
     "date": "2026-08-10",
     "close": 1681
    },
    {
     "date": "2026-08-11",
     "close": 1668.2
    },
    {
     "date": "2026-08-12",
     "close": 1665
    },
    {
     "date": "2026-08-13",
     "close": 1658
    },
    {
     "date": "2026-08-14",
     "close": 1700
    },
    {
     "date": "2026-08-17",
     "close": 1691
    },
    {
     "date": "2026-08-18",
     "close": 1682.4
    },
    {
     "date": "2026-08-19",
     "close": 1681.9
    },
    {
     "date": "2026-08-20",
     "close": 1696
    },
    {
     "date": "2026-08-21",
     "close": 1700
    },
    {
     "date": "2026-08-24",
     "close": 1672.1
    },
    {
     "date": "2026-08-25",
     "close": 1702.7
    },
    {
     "date": "2026-08-26",
     "close": 1691.5
    },
    {
     "date": "2026-08-27",
     "close": 1714
    },
    {
     "date": "2026-08-28",
     "close": 1707.5
    },
    {
     "date": "2026-08-31",
     "close": 1593.1
    },
    {
     "date": "2026-09-01",
     "close": 1647.5
    },
    {
     "date": "2026-09-02",
     "close": 1672.7
    },
    {
     "date": "2026-09-03",
     "close": 1706.5
    },
    {
     "date": "2026-09-04",
     "close": 1707.3
    },
    {
     "date": "2026-09-07",
     "close": 1694.3
    },
    {
     "date": "2026-09-08",
     "close": 1710
    },
    {
     "date": "2026-09-09",
     "close": 1775
    },
    {
     "date": "2026-09-10",
     "close": 1768
    },
    {
     "date": "2026-09-11",
     "close": 1764.6
    },
    {
     "date": "2026-09-15",
     "close": 1713.8
    },
    {
     "date": "2026-09-16",
     "close": 1723.8
    },
    {
     "date": "2026-09-17",
     "close": 1738.3
    },
    {
     "date": "2026-09-18",
     "close": 1824
    },
    {
     "date": "2026-09-21",
     "close": 1787.1
    },
    {
     "date": "2026-09-22",
     "close": 1795
    },
    {
     "date": "2026-09-23",
     "close": 1807.3
    },
    {
     "date": "2026-09-24",
     "close": 1785.3
    },
    {
     "date": "2026-09-25",
     "close": 1788
    },
    {
     "date": "2026-09-28",
     "close": 1743.7
    },
    {
     "date": "2026-09-29",
     "close": 1822
    },
    {
     "date": "2026-09-30",
     "close": 1798.3
    },
    {
     "date": "2026-10-01",
     "close": 1737.8
    },
    {
     "date": "2026-10-05",
     "close": 1774
    },
    {
     "date": "2026-10-06",
     "close": 1783.4
    },
    {
     "date": "2026-10-07",
     "close": 1750.1
    },
    {
     "date": "2026-10-08",
     "close": 1708
    },
    {
     "date": "2026-10-09",
     "close": 1761
    },
    {
     "date": "2026-10-12",
     "close": 1754
    },
    {
     "date": "2026-10-13",
     "close": 1763
    },
    {
     "date": "2026-10-14",
     "close": 1748.7
    },
    {
     "date": "2026-10-15",
     "close": 1743.2
    },
    {
     "date": "2026-10-16",
     "close": 1750.8
    },
    {
     "date": "2026-10-19",
     "close": 1766
    },
    {
     "date": "2026-10-21",
     "close": 1748.8
    }
   ],
   "sector": "Industrials",
   "industry": "Marine Shipping"
  },
  "ADANIPOWER": {
   "price": 185.27,
   "prevClose": 194.08,
   "change": -8.81,
   "changePct": -4.54,
   "dayHigh": 188.06,
   "dayLow": 183,
   "high52": 254.2,
   "low52": 128.1,
   "volume": 13368643,
   "longName": "Adani Power Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 216.95
    },
    {
     "date": "2026-07-23",
     "close": 212.23
    },
    {
     "date": "2026-07-24",
     "close": 213.66
    },
    {
     "date": "2026-07-27",
     "close": 213.96
    },
    {
     "date": "2026-07-28",
     "close": 208.25
    },
    {
     "date": "2026-07-29",
     "close": 209.52
    },
    {
     "date": "2026-07-30",
     "close": 208.97
    },
    {
     "date": "2026-07-31",
     "close": 211.31
    },
    {
     "date": "2026-08-03",
     "close": 213.65
    },
    {
     "date": "2026-08-04",
     "close": 209.95
    },
    {
     "date": "2026-08-05",
     "close": 208.99
    },
    {
     "date": "2026-08-06",
     "close": 208.12
    },
    {
     "date": "2026-08-07",
     "close": 209
    },
    {
     "date": "2026-08-10",
     "close": 210.65
    },
    {
     "date": "2026-08-11",
     "close": 209
    },
    {
     "date": "2026-08-12",
     "close": 206.99
    },
    {
     "date": "2026-08-13",
     "close": 206.1
    },
    {
     "date": "2026-08-14",
     "close": 205.25
    },
    {
     "date": "2026-08-17",
     "close": 203.56
    },
    {
     "date": "2026-08-18",
     "close": 205.58
    },
    {
     "date": "2026-08-19",
     "close": 204.02
    },
    {
     "date": "2026-08-20",
     "close": 204
    },
    {
     "date": "2026-08-21",
     "close": 205.5
    },
    {
     "date": "2026-08-24",
     "close": 203.7
    },
    {
     "date": "2026-08-25",
     "close": 206.33
    },
    {
     "date": "2026-08-26",
     "close": 207.2
    },
    {
     "date": "2026-08-27",
     "close": 215
    },
    {
     "date": "2026-08-28",
     "close": 212.63
    },
    {
     "date": "2026-08-31",
     "close": 198
    },
    {
     "date": "2026-09-01",
     "close": 204.36
    },
    {
     "date": "2026-09-02",
     "close": 207.7
    },
    {
     "date": "2026-09-03",
     "close": 208.29
    },
    {
     "date": "2026-09-04",
     "close": 207.2
    },
    {
     "date": "2026-09-07",
     "close": 204.49
    },
    {
     "date": "2026-09-08",
     "close": 208.4
    },
    {
     "date": "2026-09-09",
     "close": 214.9
    },
    {
     "date": "2026-09-10",
     "close": 213.5
    },
    {
     "date": "2026-09-11",
     "close": 209.97
    },
    {
     "date": "2026-09-15",
     "close": 202
    },
    {
     "date": "2026-09-16",
     "close": 202.34
    },
    {
     "date": "2026-09-17",
     "close": 205.92
    },
    {
     "date": "2026-09-18",
     "close": 206.6
    },
    {
     "date": "2026-09-21",
     "close": 206.55
    },
    {
     "date": "2026-09-22",
     "close": 206.96
    },
    {
     "date": "2026-09-23",
     "close": 204.8
    },
    {
     "date": "2026-09-24",
     "close": 199.48
    },
    {
     "date": "2026-09-25",
     "close": 202.75
    },
    {
     "date": "2026-09-28",
     "close": 196.14
    },
    {
     "date": "2026-09-29",
     "close": 196.3
    },
    {
     "date": "2026-09-30",
     "close": 204
    },
    {
     "date": "2026-10-01",
     "close": 196.21
    },
    {
     "date": "2026-10-05",
     "close": 201
    },
    {
     "date": "2026-10-06",
     "close": 202.4
    },
    {
     "date": "2026-10-07",
     "close": 196.94
    },
    {
     "date": "2026-10-08",
     "close": 188
    },
    {
     "date": "2026-10-09",
     "close": 189
    },
    {
     "date": "2026-10-12",
     "close": 185.9
    },
    {
     "date": "2026-10-13",
     "close": 185.96
    },
    {
     "date": "2026-10-14",
     "close": 195.15
    },
    {
     "date": "2026-10-15",
     "close": 196.5
    },
    {
     "date": "2026-10-16",
     "close": 195.85
    },
    {
     "date": "2026-10-19",
     "close": 194.08
    },
    {
     "date": "2026-10-21",
     "close": 187.09
    }
   ],
   "sector": "Utilities",
   "industry": "Utilities—Independent Power Producers"
  },
  "ASIANPAINT": {
   "price": 2284.8,
   "prevClose": 2330.7,
   "change": -45.9,
   "changePct": -1.97,
   "dayHigh": 2309.9,
   "dayLow": 2270,
   "high52": 2985.7,
   "low52": 2115,
   "volume": 435972,
   "longName": "Asian Paints Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 2692.8
    },
    {
     "date": "2026-07-23",
     "close": 2668.8
    },
    {
     "date": "2026-07-24",
     "close": 2637.9
    },
    {
     "date": "2026-07-27",
     "close": 2710.2
    },
    {
     "date": "2026-07-28",
     "close": 2736.2
    },
    {
     "date": "2026-07-29",
     "close": 2758.4
    },
    {
     "date": "2026-07-30",
     "close": 2746.2
    },
    {
     "date": "2026-07-31",
     "close": 2747.3
    },
    {
     "date": "2026-08-03",
     "close": 2810
    },
    {
     "date": "2026-08-04",
     "close": 2775
    },
    {
     "date": "2026-08-05",
     "close": 2760
    },
    {
     "date": "2026-08-06",
     "close": 2755
    },
    {
     "date": "2026-08-07",
     "close": 2735
    },
    {
     "date": "2026-08-10",
     "close": 2750
    },
    {
     "date": "2026-08-11",
     "close": 2735.5
    },
    {
     "date": "2026-08-12",
     "close": 2740
    },
    {
     "date": "2026-08-13",
     "close": 2755.5
    },
    {
     "date": "2026-08-14",
     "close": 2696.3
    },
    {
     "date": "2026-08-17",
     "close": 2687.5
    },
    {
     "date": "2026-08-18",
     "close": 2628.4
    },
    {
     "date": "2026-08-19",
     "close": 2630.8
    },
    {
     "date": "2026-08-20",
     "close": 2625.2
    },
    {
     "date": "2026-08-21",
     "close": 2640
    },
    {
     "date": "2026-08-24",
     "close": 2640.8
    },
    {
     "date": "2026-08-25",
     "close": 2639.8
    },
    {
     "date": "2026-08-26",
     "close": 2626.5
    },
    {
     "date": "2026-08-27",
     "close": 2631
    },
    {
     "date": "2026-08-28",
     "close": 2608.7
    },
    {
     "date": "2026-08-31",
     "close": 2653.6
    },
    {
     "date": "2026-09-01",
     "close": 2575.5
    },
    {
     "date": "2026-09-02",
     "close": 2527.5
    },
    {
     "date": "2026-09-03",
     "close": 2541.6
    },
    {
     "date": "2026-09-04",
     "close": 2527.3
    },
    {
     "date": "2026-09-07",
     "close": 2500.9
    },
    {
     "date": "2026-09-08",
     "close": 2481.6
    },
    {
     "date": "2026-09-09",
     "close": 2489
    },
    {
     "date": "2026-09-10",
     "close": 2498.1
    },
    {
     "date": "2026-09-11",
     "close": 2472.5
    },
    {
     "date": "2026-09-15",
     "close": 2402.8
    },
    {
     "date": "2026-09-16",
     "close": 2416.6
    },
    {
     "date": "2026-09-17",
     "close": 2454
    },
    {
     "date": "2026-09-18",
     "close": 2451.3
    },
    {
     "date": "2026-09-21",
     "close": 2440.3
    },
    {
     "date": "2026-09-22",
     "close": 2448.5
    },
    {
     "date": "2026-09-23",
     "close": 2455
    },
    {
     "date": "2026-09-24",
     "close": 2392.7
    },
    {
     "date": "2026-09-25",
     "close": 2444
    },
    {
     "date": "2026-09-28",
     "close": 2420
    },
    {
     "date": "2026-09-29",
     "close": 2415
    },
    {
     "date": "2026-09-30",
     "close": 2402.6
    },
    {
     "date": "2026-10-01",
     "close": 2407
    },
    {
     "date": "2026-10-05",
     "close": 2366
    },
    {
     "date": "2026-10-06",
     "close": 2424.2
    },
    {
     "date": "2026-10-07",
     "close": 2372.1
    },
    {
     "date": "2026-10-08",
     "close": 2311.6
    },
    {
     "date": "2026-10-09",
     "close": 2339.1
    },
    {
     "date": "2026-10-12",
     "close": 2331
    },
    {
     "date": "2026-10-13",
     "close": 2376
    },
    {
     "date": "2026-10-14",
     "close": 2344.7
    },
    {
     "date": "2026-10-15",
     "close": 2350
    },
    {
     "date": "2026-10-16",
     "close": 2331.9
    },
    {
     "date": "2026-10-19",
     "close": 2330.7
    },
    {
     "date": "2026-10-21",
     "close": 2319.4
    }
   ],
   "sector": "Basic Materials",
   "industry": "Specialty Chemicals"
  },
  "AXISBANK": {
   "price": 1212,
   "prevClose": 1236,
   "change": -24,
   "changePct": -1.94,
   "dayHigh": 1216.1,
   "dayLow": 1200.3,
   "high52": 1418.3,
   "low52": 1150.3,
   "volume": 10014652,
   "longName": "Axis Bank Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1238.4
    },
    {
     "date": "2026-07-23",
     "close": 1223
    },
    {
     "date": "2026-07-24",
     "close": 1227.3
    },
    {
     "date": "2026-07-27",
     "close": 1227.5
    },
    {
     "date": "2026-07-28",
     "close": 1223.5
    },
    {
     "date": "2026-07-29",
     "close": 1235.4
    },
    {
     "date": "2026-07-30",
     "close": 1228.9
    },
    {
     "date": "2026-07-31",
     "close": 1229.5
    },
    {
     "date": "2026-08-03",
     "close": 1272
    },
    {
     "date": "2026-08-04",
     "close": 1261.8
    },
    {
     "date": "2026-08-05",
     "close": 1253.9
    },
    {
     "date": "2026-08-06",
     "close": 1256
    },
    {
     "date": "2026-08-07",
     "close": 1238
    },
    {
     "date": "2026-08-10",
     "close": 1247.3
    },
    {
     "date": "2026-08-11",
     "close": 1229.8
    },
    {
     "date": "2026-08-12",
     "close": 1230
    },
    {
     "date": "2026-08-13",
     "close": 1221.8
    },
    {
     "date": "2026-08-14",
     "close": 1217.4
    },
    {
     "date": "2026-08-17",
     "close": 1227.3
    },
    {
     "date": "2026-08-18",
     "close": 1243
    },
    {
     "date": "2026-08-19",
     "close": 1235
    },
    {
     "date": "2026-08-20",
     "close": 1251
    },
    {
     "date": "2026-08-21",
     "close": 1245.8
    },
    {
     "date": "2026-08-24",
     "close": 1236
    },
    {
     "date": "2026-08-25",
     "close": 1235
    },
    {
     "date": "2026-08-26",
     "close": 1255
    },
    {
     "date": "2026-08-27",
     "close": 1256
    },
    {
     "date": "2026-08-28",
     "close": 1265
    },
    {
     "date": "2026-08-31",
     "close": 1300
    },
    {
     "date": "2026-09-01",
     "close": 1258
    },
    {
     "date": "2026-09-02",
     "close": 1253.9
    },
    {
     "date": "2026-09-03",
     "close": 1267
    },
    {
     "date": "2026-09-04",
     "close": 1273
    },
    {
     "date": "2026-09-07",
     "close": 1266
    },
    {
     "date": "2026-09-08",
     "close": 1244.9
    },
    {
     "date": "2026-09-09",
     "close": 1238.5
    },
    {
     "date": "2026-09-10",
     "close": 1246
    },
    {
     "date": "2026-09-11",
     "close": 1246
    },
    {
     "date": "2026-09-15",
     "close": 1222.9
    },
    {
     "date": "2026-09-16",
     "close": 1241
    },
    {
     "date": "2026-09-17",
     "close": 1240
    },
    {
     "date": "2026-09-18",
     "close": 1257
    },
    {
     "date": "2026-09-21",
     "close": 1250
    },
    {
     "date": "2026-09-22",
     "close": 1242.7
    },
    {
     "date": "2026-09-23",
     "close": 1243.2
    },
    {
     "date": "2026-09-24",
     "close": 1186.5
    },
    {
     "date": "2026-09-25",
     "close": 1222.4
    },
    {
     "date": "2026-09-28",
     "close": 1209.9
    },
    {
     "date": "2026-09-29",
     "close": 1212.1
    },
    {
     "date": "2026-09-30",
     "close": 1226
    },
    {
     "date": "2026-10-01",
     "close": 1217.1
    },
    {
     "date": "2026-10-05",
     "close": 1222.2
    },
    {
     "date": "2026-10-06",
     "close": 1248
    },
    {
     "date": "2026-10-07",
     "close": 1242.5
    },
    {
     "date": "2026-10-08",
     "close": 1245
    },
    {
     "date": "2026-10-09",
     "close": 1259.1
    },
    {
     "date": "2026-10-12",
     "close": 1253
    },
    {
     "date": "2026-10-13",
     "close": 1268.4
    },
    {
     "date": "2026-10-14",
     "close": 1264.6
    },
    {
     "date": "2026-10-15",
     "close": 1288
    },
    {
     "date": "2026-10-16",
     "close": 1290
    },
    {
     "date": "2026-10-19",
     "close": 1236
    },
    {
     "date": "2026-10-21",
     "close": 1210
    }
   ],
   "sector": "Financial Services",
   "industry": "Banks—Regional"
  },
  "BAJAJ-AUTO": {
   "price": 10155,
   "prevClose": 10287,
   "change": -132,
   "changePct": -1.28,
   "dayHigh": 10271,
   "dayLow": 9906,
   "high52": 12470,
   "low52": 8605,
   "volume": 229879,
   "longName": "Bajaj Auto Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 10998.5
    },
    {
     "date": "2026-07-23",
     "close": 11283.5
    },
    {
     "date": "2026-07-24",
     "close": 11130
    },
    {
     "date": "2026-07-27",
     "close": 11183.5
    },
    {
     "date": "2026-07-28",
     "close": 11374
    },
    {
     "date": "2026-07-29",
     "close": 11338
    },
    {
     "date": "2026-07-30",
     "close": 11432
    },
    {
     "date": "2026-07-31",
     "close": 11520.5
    },
    {
     "date": "2026-08-03",
     "close": 11856
    },
    {
     "date": "2026-08-04",
     "close": 11600
    },
    {
     "date": "2026-08-05",
     "close": 11800
    },
    {
     "date": "2026-08-06",
     "close": 11620
    },
    {
     "date": "2026-08-07",
     "close": 11662
    },
    {
     "date": "2026-08-10",
     "close": 11677
    },
    {
     "date": "2026-08-11",
     "close": 11717
    },
    {
     "date": "2026-08-12",
     "close": 11700
    },
    {
     "date": "2026-08-13",
     "close": 11661
    },
    {
     "date": "2026-08-14",
     "close": 11700
    },
    {
     "date": "2026-08-17",
     "close": 11663
    },
    {
     "date": "2026-08-18",
     "close": 11607
    },
    {
     "date": "2026-08-19",
     "close": 11645
    },
    {
     "date": "2026-08-20",
     "close": 11793
    },
    {
     "date": "2026-08-21",
     "close": 11700
    },
    {
     "date": "2026-08-24",
     "close": 11800
    },
    {
     "date": "2026-08-25",
     "close": 11927
    },
    {
     "date": "2026-08-26",
     "close": 11724
    },
    {
     "date": "2026-08-27",
     "close": 11720
    },
    {
     "date": "2026-08-28",
     "close": 11910
    },
    {
     "date": "2026-08-31",
     "close": 12130
    },
    {
     "date": "2026-09-01",
     "close": 12361
    },
    {
     "date": "2026-09-02",
     "close": 12130
    },
    {
     "date": "2026-09-03",
     "close": 11920
    },
    {
     "date": "2026-09-04",
     "close": 11919
    },
    {
     "date": "2026-09-07",
     "close": 11800
    },
    {
     "date": "2026-09-08",
     "close": 11880
    },
    {
     "date": "2026-09-09",
     "close": 11790
    },
    {
     "date": "2026-09-10",
     "close": 11768
    },
    {
     "date": "2026-09-11",
     "close": 11678
    },
    {
     "date": "2026-09-15",
     "close": 11424
    },
    {
     "date": "2026-09-16",
     "close": 11593
    },
    {
     "date": "2026-09-17",
     "close": 11500
    },
    {
     "date": "2026-09-18",
     "close": 11414
    },
    {
     "date": "2026-09-21",
     "close": 11460
    },
    {
     "date": "2026-09-22",
     "close": 11363
    },
    {
     "date": "2026-09-23",
     "close": 11400
    },
    {
     "date": "2026-09-24",
     "close": 11208
    },
    {
     "date": "2026-09-25",
     "close": 11281
    },
    {
     "date": "2026-09-28",
     "close": 11024
    },
    {
     "date": "2026-09-29",
     "close": 10811
    },
    {
     "date": "2026-09-30",
     "close": 10874
    },
    {
     "date": "2026-10-01",
     "close": 10045
    },
    {
     "date": "2026-10-05",
     "close": 10024
    },
    {
     "date": "2026-10-06",
     "close": 10017
    },
    {
     "date": "2026-10-07",
     "close": 9884
    },
    {
     "date": "2026-10-08",
     "close": 9637
    },
    {
     "date": "2026-10-09",
     "close": 9778
    },
    {
     "date": "2026-10-12",
     "close": 10034
    },
    {
     "date": "2026-10-13",
     "close": 10318
    },
    {
     "date": "2026-10-14",
     "close": 10250
    },
    {
     "date": "2026-10-15",
     "close": 10385
    },
    {
     "date": "2026-10-16",
     "close": 10405
    },
    {
     "date": "2026-10-19",
     "close": 10287
    },
    {
     "date": "2026-10-21",
     "close": 10072
    }
   ],
   "sector": "Consumer Cyclical",
   "industry": "Auto Manufacturers"
  },
  "BAJAJFINSV": {
   "price": 1678,
   "prevClose": 1700,
   "change": -22,
   "changePct": -1.29,
   "dayHigh": 1692.9,
   "dayLow": 1651.9,
   "high52": 2195,
   "low52": 1597,
   "volume": 1255539,
   "longName": "Bajaj Finserv Ltd.",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1876.4
    },
    {
     "date": "2026-07-23",
     "close": 1889.4
    },
    {
     "date": "2026-07-24",
     "close": 1876.7
    },
    {
     "date": "2026-07-27",
     "close": 1913
    },
    {
     "date": "2026-07-28",
     "close": 1927.9
    },
    {
     "date": "2026-07-29",
     "close": 1924.4
    },
    {
     "date": "2026-07-30",
     "close": 1909.4
    },
    {
     "date": "2026-07-31",
     "close": 2029.1
    },
    {
     "date": "2026-08-03",
     "close": 2096
    },
    {
     "date": "2026-08-04",
     "close": 2105
    },
    {
     "date": "2026-08-05",
     "close": 2086
    },
    {
     "date": "2026-08-06",
     "close": 2086
    },
    {
     "date": "2026-08-07",
     "close": 2008.9
    },
    {
     "date": "2026-08-10",
     "close": 2021.3
    },
    {
     "date": "2026-08-11",
     "close": 2032
    },
    {
     "date": "2026-08-12",
     "close": 2020.5
    },
    {
     "date": "2026-08-13",
     "close": 2025
    },
    {
     "date": "2026-08-14",
     "close": 2008.3
    },
    {
     "date": "2026-08-17",
     "close": 2005
    },
    {
     "date": "2026-08-18",
     "close": 2011.2
    },
    {
     "date": "2026-08-19",
     "close": 2012
    },
    {
     "date": "2026-08-20",
     "close": 2016
    },
    {
     "date": "2026-08-21",
     "close": 2032.5
    },
    {
     "date": "2026-08-24",
     "close": 2001.7
    },
    {
     "date": "2026-08-25",
     "close": 2004
    },
    {
     "date": "2026-08-26",
     "close": 2010
    },
    {
     "date": "2026-08-27",
     "close": 2011
    },
    {
     "date": "2026-08-28",
     "close": 2002
    },
    {
     "date": "2026-08-31",
     "close": 2021
    },
    {
     "date": "2026-09-01",
     "close": 1972
    },
    {
     "date": "2026-09-02",
     "close": 1990
    },
    {
     "date": "2026-09-03",
     "close": 1992.1
    },
    {
     "date": "2026-09-04",
     "close": 1970
    },
    {
     "date": "2026-09-07",
     "close": 1938.6
    },
    {
     "date": "2026-09-08",
     "close": 1938.1
    },
    {
     "date": "2026-09-09",
     "close": 1927
    },
    {
     "date": "2026-09-10",
     "close": 1940.5
    },
    {
     "date": "2026-09-11",
     "close": 1913.5
    },
    {
     "date": "2026-09-15",
     "close": 1855.5
    },
    {
     "date": "2026-09-16",
     "close": 1837
    },
    {
     "date": "2026-09-17",
     "close": 1859.2
    },
    {
     "date": "2026-09-18",
     "close": 1852.5
    },
    {
     "date": "2026-09-21",
     "close": 1849.8
    },
    {
     "date": "2026-09-22",
     "close": 1823.4
    },
    {
     "date": "2026-09-23",
     "close": 1846.5
    },
    {
     "date": "2026-09-24",
     "close": 1762.3
    },
    {
     "date": "2026-09-25",
     "close": 1771
    },
    {
     "date": "2026-09-28",
     "close": 1752
    },
    {
     "date": "2026-09-29",
     "close": 1742.4
    },
    {
     "date": "2026-09-30",
     "close": 1731
    },
    {
     "date": "2026-10-01",
     "close": 1732.6
    },
    {
     "date": "2026-10-05",
     "close": 1751.4
    },
    {
     "date": "2026-10-06",
     "close": 1752.4
    },
    {
     "date": "2026-10-07",
     "close": 1743.3
    },
    {
     "date": "2026-10-08",
     "close": 1708
    },
    {
     "date": "2026-10-09",
     "close": 1734.7
    },
    {
     "date": "2026-10-12",
     "close": 1719.9
    },
    {
     "date": "2026-10-13",
     "close": 1755.7
    },
    {
     "date": "2026-10-14",
     "close": 1721.7
    },
    {
     "date": "2026-10-15",
     "close": 1732
    },
    {
     "date": "2026-10-16",
     "close": 1729
    },
    {
     "date": "2026-10-19",
     "close": 1700
    },
    {
     "date": "2026-10-21",
     "close": 1690
    }
   ],
   "sector": "Financial Services",
   "industry": "Financial Conglomerates"
  },
  "BAJFINANCE": {
   "price": 942.1,
   "prevClose": 957.35,
   "change": -15.25,
   "changePct": -1.59,
   "dayHigh": 942.1,
   "dayLow": 907.4,
   "high52": 1176.4,
   "low52": 787.9,
   "volume": 10621157,
   "longName": "Bajaj Finance Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1060.3
    },
    {
     "date": "2026-07-23",
     "close": 1039.8
    },
    {
     "date": "2026-07-24",
     "close": 1012.8
    },
    {
     "date": "2026-07-27",
     "close": 1048.3
    },
    {
     "date": "2026-07-28",
     "close": 1048.4
    },
    {
     "date": "2026-07-29",
     "close": 1054.4
    },
    {
     "date": "2026-07-30",
     "close": 1053.5
    },
    {
     "date": "2026-07-31",
     "close": 1141.2
    },
    {
     "date": "2026-08-03",
     "close": 1153
    },
    {
     "date": "2026-08-04",
     "close": 1149
    },
    {
     "date": "2026-08-05",
     "close": 1158.8
    },
    {
     "date": "2026-08-06",
     "close": 1144.8
    },
    {
     "date": "2026-08-07",
     "close": 1078
    },
    {
     "date": "2026-08-10",
     "close": 1102.2
    },
    {
     "date": "2026-08-11",
     "close": 1093.3
    },
    {
     "date": "2026-08-12",
     "close": 1094.2
    },
    {
     "date": "2026-08-13",
     "close": 1090.8
    },
    {
     "date": "2026-08-14",
     "close": 1087
    },
    {
     "date": "2026-08-17",
     "close": 1089.3
    },
    {
     "date": "2026-08-18",
     "close": 1094.3
    },
    {
     "date": "2026-08-19",
     "close": 1080.2
    },
    {
     "date": "2026-08-20",
     "close": 1095
    },
    {
     "date": "2026-08-21",
     "close": 1095
    },
    {
     "date": "2026-08-24",
     "close": 1077
    },
    {
     "date": "2026-08-25",
     "close": 1087.4
    },
    {
     "date": "2026-08-26",
     "close": 1085
    },
    {
     "date": "2026-08-27",
     "close": 1083
    },
    {
     "date": "2026-08-28",
     "close": 1079.9
    },
    {
     "date": "2026-08-31",
     "close": 1057
    },
    {
     "date": "2026-09-01",
     "close": 1053.9
    },
    {
     "date": "2026-09-02",
     "close": 1055.9
    },
    {
     "date": "2026-09-03",
     "close": 1049
    },
    {
     "date": "2026-09-04",
     "close": 1060.5
    },
    {
     "date": "2026-09-07",
     "close": 1060
    },
    {
     "date": "2026-09-08",
     "close": 1054.1
    },
    {
     "date": "2026-09-09",
     "close": 1039.3
    },
    {
     "date": "2026-09-10",
     "close": 1043.5
    },
    {
     "date": "2026-09-11",
     "close": 1034.5
    },
    {
     "date": "2026-09-15",
     "close": 1009.2
    },
    {
     "date": "2026-09-16",
     "close": 1006.2
    },
    {
     "date": "2026-09-17",
     "close": 1015
    },
    {
     "date": "2026-09-18",
     "close": 1040.3
    },
    {
     "date": "2026-09-21",
     "close": 1021.3
    },
    {
     "date": "2026-09-22",
     "close": 1008.8
    },
    {
     "date": "2026-09-23",
     "close": 1043.2
    },
    {
     "date": "2026-09-24",
     "close": 982
    },
    {
     "date": "2026-09-25",
     "close": 996.9
    },
    {
     "date": "2026-09-28",
     "close": 985
    },
    {
     "date": "2026-09-29",
     "close": 973.8
    },
    {
     "date": "2026-09-30",
     "close": 959.4
    },
    {
     "date": "2026-10-01",
     "close": 948.3
    },
    {
     "date": "2026-10-05",
     "close": 970
    },
    {
     "date": "2026-10-06",
     "close": 963.1
    },
    {
     "date": "2026-10-07",
     "close": 963.85
    },
    {
     "date": "2026-10-08",
     "close": 955.95
    },
    {
     "date": "2026-10-09",
     "close": 960
    },
    {
     "date": "2026-10-12",
     "close": 957.25
    },
    {
     "date": "2026-10-13",
     "close": 982.75
    },
    {
     "date": "2026-10-14",
     "close": 957
    },
    {
     "date": "2026-10-15",
     "close": 965.25
    },
    {
     "date": "2026-10-16",
     "close": 982.1
    },
    {
     "date": "2026-10-19",
     "close": 957.35
    },
    {
     "date": "2026-10-21",
     "close": 926
    }
   ],
   "sector": "Financial Services",
   "industry": "Credit Services"
  },
  "BEL": {
   "price": 364.5,
   "prevClose": 377.2,
   "change": -12.7,
   "changePct": -3.37,
   "dayHigh": 369.55,
   "dayLow": 361.7,
   "high52": 473.45,
   "low52": 360.5,
   "volume": 8169838,
   "longName": "Bharat Electronics Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 406.75
    },
    {
     "date": "2026-07-23",
     "close": 405.35
    },
    {
     "date": "2026-07-24",
     "close": 405
    },
    {
     "date": "2026-07-27",
     "close": 407.15
    },
    {
     "date": "2026-07-28",
     "close": 389
    },
    {
     "date": "2026-07-29",
     "close": 387.55
    },
    {
     "date": "2026-07-30",
     "close": 384.9
    },
    {
     "date": "2026-07-31",
     "close": 387.85
    },
    {
     "date": "2026-08-03",
     "close": 392.15
    },
    {
     "date": "2026-08-04",
     "close": 391.5
    },
    {
     "date": "2026-08-05",
     "close": 390
    },
    {
     "date": "2026-08-06",
     "close": 399.2
    },
    {
     "date": "2026-08-07",
     "close": 401
    },
    {
     "date": "2026-08-10",
     "close": 404.35
    },
    {
     "date": "2026-08-11",
     "close": 405.85
    },
    {
     "date": "2026-08-12",
     "close": 405.7
    },
    {
     "date": "2026-08-13",
     "close": 410.5
    },
    {
     "date": "2026-08-14",
     "close": 410.8
    },
    {
     "date": "2026-08-17",
     "close": 412.45
    },
    {
     "date": "2026-08-18",
     "close": 412
    },
    {
     "date": "2026-08-19",
     "close": 409.2
    },
    {
     "date": "2026-08-20",
     "close": 409.4
    },
    {
     "date": "2026-08-21",
     "close": 414
    },
    {
     "date": "2026-08-24",
     "close": 409
    },
    {
     "date": "2026-08-25",
     "close": 413.25
    },
    {
     "date": "2026-08-26",
     "close": 406.9
    },
    {
     "date": "2026-08-27",
     "close": 411
    },
    {
     "date": "2026-08-28",
     "close": 411.9
    },
    {
     "date": "2026-08-31",
     "close": 414.45
    },
    {
     "date": "2026-09-01",
     "close": 411.2
    },
    {
     "date": "2026-09-02",
     "close": 405.75
    },
    {
     "date": "2026-09-03",
     "close": 408.6
    },
    {
     "date": "2026-09-04",
     "close": 405.35
    },
    {
     "date": "2026-09-07",
     "close": 404
    },
    {
     "date": "2026-09-08",
     "close": 410.55
    },
    {
     "date": "2026-09-09",
     "close": 406
    },
    {
     "date": "2026-09-10",
     "close": 405
    },
    {
     "date": "2026-09-11",
     "close": 404.35
    },
    {
     "date": "2026-09-15",
     "close": 382.9
    },
    {
     "date": "2026-09-16",
     "close": 385.75
    },
    {
     "date": "2026-09-17",
     "close": 395.45
    },
    {
     "date": "2026-09-18",
     "close": 393.3
    },
    {
     "date": "2026-09-21",
     "close": 398.5
    },
    {
     "date": "2026-09-22",
     "close": 397.9
    },
    {
     "date": "2026-09-23",
     "close": 396.05
    },
    {
     "date": "2026-09-24",
     "close": 392
    },
    {
     "date": "2026-09-25",
     "close": 393.55
    },
    {
     "date": "2026-09-28",
     "close": 385.5
    },
    {
     "date": "2026-09-29",
     "close": 387.75
    },
    {
     "date": "2026-09-30",
     "close": 388.3
    },
    {
     "date": "2026-10-01",
     "close": 383.1
    },
    {
     "date": "2026-10-05",
     "close": 384.85
    },
    {
     "date": "2026-10-06",
     "close": 387.4
    },
    {
     "date": "2026-10-07",
     "close": 378.3
    },
    {
     "date": "2026-10-08",
     "close": 367.3
    },
    {
     "date": "2026-10-09",
     "close": 368.15
    },
    {
     "date": "2026-10-12",
     "close": 373.9
    },
    {
     "date": "2026-10-13",
     "close": 380
    },
    {
     "date": "2026-10-14",
     "close": 382.35
    },
    {
     "date": "2026-10-15",
     "close": 380.4
    },
    {
     "date": "2026-10-16",
     "close": 376.85
    },
    {
     "date": "2026-10-19",
     "close": 377.2
    },
    {
     "date": "2026-10-21",
     "close": 371.2
    }
   ],
   "sector": "Industrials",
   "industry": "Aerospace & Defense"
  },
  "BHARTIARTL": {
   "price": 1895,
   "prevClose": 1875.2,
   "change": 19.8,
   "changePct": 1.06,
   "dayHigh": 1920.3,
   "dayLow": 1874.1,
   "high52": 2174.5,
   "low52": 1726.3,
   "volume": 12595786,
   "longName": "Bharti Airtel Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1949
    },
    {
     "date": "2026-07-23",
     "close": 1931
    },
    {
     "date": "2026-07-24",
     "close": 1898.2
    },
    {
     "date": "2026-07-27",
     "close": 1905.3
    },
    {
     "date": "2026-07-28",
     "close": 1901.8
    },
    {
     "date": "2026-07-29",
     "close": 1950.2
    },
    {
     "date": "2026-07-30",
     "close": 1956.8
    },
    {
     "date": "2026-07-31",
     "close": 1972
    },
    {
     "date": "2026-08-03",
     "close": 1970.5
    },
    {
     "date": "2026-08-04",
     "close": 1970.1
    },
    {
     "date": "2026-08-05",
     "close": 1978
    },
    {
     "date": "2026-08-06",
     "close": 1948
    },
    {
     "date": "2026-08-07",
     "close": 1959.9
    },
    {
     "date": "2026-08-10",
     "close": 1943
    },
    {
     "date": "2026-08-11",
     "close": 1915.2
    },
    {
     "date": "2026-08-12",
     "close": 1945
    },
    {
     "date": "2026-08-13",
     "close": 1939.1
    },
    {
     "date": "2026-08-14",
     "close": 1992.1
    },
    {
     "date": "2026-08-17",
     "close": 1969.3
    },
    {
     "date": "2026-08-18",
     "close": 1934.2
    },
    {
     "date": "2026-08-19",
     "close": 1922
    },
    {
     "date": "2026-08-20",
     "close": 1941.7
    },
    {
     "date": "2026-08-21",
     "close": 1946
    },
    {
     "date": "2026-08-24",
     "close": 1935
    },
    {
     "date": "2026-08-25",
     "close": 1947
    },
    {
     "date": "2026-08-26",
     "close": 1902.1
    },
    {
     "date": "2026-08-27",
     "close": 1878.3
    },
    {
     "date": "2026-08-28",
     "close": 1882.4
    },
    {
     "date": "2026-08-31",
     "close": 1811.9
    },
    {
     "date": "2026-09-01",
     "close": 1877.2
    },
    {
     "date": "2026-09-02",
     "close": 1862.8
    },
    {
     "date": "2026-09-03",
     "close": 1869
    },
    {
     "date": "2026-09-04",
     "close": 1840
    },
    {
     "date": "2026-09-07",
     "close": 1854
    },
    {
     "date": "2026-09-08",
     "close": 1844
    },
    {
     "date": "2026-09-09",
     "close": 1814.7
    },
    {
     "date": "2026-09-10",
     "close": 1839
    },
    {
     "date": "2026-09-11",
     "close": 1831.1
    },
    {
     "date": "2026-09-15",
     "close": 1830.4
    },
    {
     "date": "2026-09-16",
     "close": 1835
    },
    {
     "date": "2026-09-17",
     "close": 1836
    },
    {
     "date": "2026-09-18",
     "close": 1893.3
    },
    {
     "date": "2026-09-21",
     "close": 1830.2
    },
    {
     "date": "2026-09-22",
     "close": 1817.2
    },
    {
     "date": "2026-09-23",
     "close": 1833.2
    },
    {
     "date": "2026-09-24",
     "close": 1795.8
    },
    {
     "date": "2026-09-25",
     "close": 1785.4
    },
    {
     "date": "2026-09-28",
     "close": 1771.4
    },
    {
     "date": "2026-09-29",
     "close": 1771.2
    },
    {
     "date": "2026-09-30",
     "close": 1757
    },
    {
     "date": "2026-10-01",
     "close": 1741.1
    },
    {
     "date": "2026-10-05",
     "close": 1779.9
    },
    {
     "date": "2026-10-06",
     "close": 1810.5
    },
    {
     "date": "2026-10-07",
     "close": 1833.9
    },
    {
     "date": "2026-10-08",
     "close": 1804.6
    },
    {
     "date": "2026-10-09",
     "close": 1805.1
    },
    {
     "date": "2026-10-12",
     "close": 1778.7
    },
    {
     "date": "2026-10-13",
     "close": 1806.5
    },
    {
     "date": "2026-10-14",
     "close": 1794.6
    },
    {
     "date": "2026-10-15",
     "close": 1854
    },
    {
     "date": "2026-10-16",
     "close": 1905
    },
    {
     "date": "2026-10-19",
     "close": 1875.2
    },
    {
     "date": "2026-10-21",
     "close": 1891.7
    }
   ],
   "sector": "Communication Services",
   "industry": "Telecom Services"
  },
  "COALINDIA": {
   "price": 402.55,
   "prevClose": 411.7,
   "change": -9.15,
   "changePct": -2.22,
   "dayHigh": 404.7,
   "dayLow": 395.65,
   "high52": 491.25,
   "low52": 369.6,
   "volume": 6753782,
   "longName": "Coal India Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 428.4
    },
    {
     "date": "2026-07-23",
     "close": 427.05
    },
    {
     "date": "2026-07-24",
     "close": 427.4
    },
    {
     "date": "2026-07-27",
     "close": 427.5
    },
    {
     "date": "2026-07-28",
     "close": 410.15
    },
    {
     "date": "2026-07-29",
     "close": 410.05
    },
    {
     "date": "2026-07-30",
     "close": 417.2
    },
    {
     "date": "2026-07-31",
     "close": 414.15
    },
    {
     "date": "2026-08-03",
     "close": 416
    },
    {
     "date": "2026-08-04",
     "close": 417.6
    },
    {
     "date": "2026-08-05",
     "close": 415.5
    },
    {
     "date": "2026-08-06",
     "close": 415.6
    },
    {
     "date": "2026-08-07",
     "close": 415.25
    },
    {
     "date": "2026-08-10",
     "close": 411
    },
    {
     "date": "2026-08-11",
     "close": 412.6
    },
    {
     "date": "2026-08-12",
     "close": 409.3
    },
    {
     "date": "2026-08-13",
     "close": 410.5
    },
    {
     "date": "2026-08-14",
     "close": 407.1
    },
    {
     "date": "2026-08-17",
     "close": 408.45
    },
    {
     "date": "2026-08-18",
     "close": 406.9
    },
    {
     "date": "2026-08-19",
     "close": 400
    },
    {
     "date": "2026-08-20",
     "close": 402.5
    },
    {
     "date": "2026-08-21",
     "close": 405.2
    },
    {
     "date": "2026-08-24",
     "close": 406.9
    },
    {
     "date": "2026-08-25",
     "close": 404
    },
    {
     "date": "2026-08-26",
     "close": 403.5
    },
    {
     "date": "2026-08-27",
     "close": 400
    },
    {
     "date": "2026-08-28",
     "close": 401
    },
    {
     "date": "2026-08-31",
     "close": 401.75
    },
    {
     "date": "2026-09-01",
     "close": 401.6
    },
    {
     "date": "2026-09-02",
     "close": 417.85
    },
    {
     "date": "2026-09-03",
     "close": 420.05
    },
    {
     "date": "2026-09-04",
     "close": 415.35
    },
    {
     "date": "2026-09-07",
     "close": 418.85
    },
    {
     "date": "2026-09-08",
     "close": 420.25
    },
    {
     "date": "2026-09-09",
     "close": 431
    },
    {
     "date": "2026-09-10",
     "close": 432
    },
    {
     "date": "2026-09-11",
     "close": 426.4
    },
    {
     "date": "2026-09-15",
     "close": 419.25
    },
    {
     "date": "2026-09-16",
     "close": 422.25
    },
    {
     "date": "2026-09-17",
     "close": 418
    },
    {
     "date": "2026-09-18",
     "close": 409.9
    },
    {
     "date": "2026-09-21",
     "close": 414.7
    },
    {
     "date": "2026-09-22",
     "close": 428
    },
    {
     "date": "2026-09-23",
     "close": 424.55
    },
    {
     "date": "2026-09-24",
     "close": 422
    },
    {
     "date": "2026-09-25",
     "close": 426.1
    },
    {
     "date": "2026-09-28",
     "close": 422.5
    },
    {
     "date": "2026-09-29",
     "close": 425
    },
    {
     "date": "2026-09-30",
     "close": 425
    },
    {
     "date": "2026-10-01",
     "close": 420.4
    },
    {
     "date": "2026-10-05",
     "close": 425.1
    },
    {
     "date": "2026-10-06",
     "close": 411.65
    },
    {
     "date": "2026-10-07",
     "close": 414.5
    },
    {
     "date": "2026-10-08",
     "close": 409.35
    },
    {
     "date": "2026-10-09",
     "close": 411.55
    },
    {
     "date": "2026-10-12",
     "close": 404.8
    },
    {
     "date": "2026-10-13",
     "close": 408.5
    },
    {
     "date": "2026-10-14",
     "close": 417
    },
    {
     "date": "2026-10-15",
     "close": 418
    },
    {
     "date": "2026-10-16",
     "close": 417.2
    },
    {
     "date": "2026-10-19",
     "close": 411.7
    },
    {
     "date": "2026-10-21",
     "close": 407.5
    }
   ],
   "sector": "Energy",
   "industry": "Thermal Coal"
  },
  "DIVISLAB": {
   "price": 9162,
   "prevClose": 9087,
   "change": 75,
   "changePct": 0.83,
   "dayHigh": 9190,
   "dayLow": 9006.5,
   "high52": 9740,
   "low52": 5647.5,
   "volume": 1040584,
   "longName": "Divi's Laboratories Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 7386.5
    },
    {
     "date": "2026-07-23",
     "close": 7305
    },
    {
     "date": "2026-07-24",
     "close": 7248.5
    },
    {
     "date": "2026-07-27",
     "close": 7414
    },
    {
     "date": "2026-07-28",
     "close": 7425
    },
    {
     "date": "2026-07-29",
     "close": 7784.5
    },
    {
     "date": "2026-07-30",
     "close": 7835
    },
    {
     "date": "2026-07-31",
     "close": 8056
    },
    {
     "date": "2026-08-03",
     "close": 8585
    },
    {
     "date": "2026-08-04",
     "close": 8378
    },
    {
     "date": "2026-08-05",
     "close": 8388
    },
    {
     "date": "2026-08-06",
     "close": 8349
    },
    {
     "date": "2026-08-07",
     "close": 8275
    },
    {
     "date": "2026-08-10",
     "close": 8300
    },
    {
     "date": "2026-08-11",
     "close": 8578.5
    },
    {
     "date": "2026-08-12",
     "close": 8600
    },
    {
     "date": "2026-08-13",
     "close": 8500
    },
    {
     "date": "2026-08-14",
     "close": 8477
    },
    {
     "date": "2026-08-17",
     "close": 8481.5
    },
    {
     "date": "2026-08-18",
     "close": 8588
    },
    {
     "date": "2026-08-19",
     "close": 8560
    },
    {
     "date": "2026-08-20",
     "close": 8570
    },
    {
     "date": "2026-08-21",
     "close": 8597
    },
    {
     "date": "2026-08-24",
     "close": 8496
    },
    {
     "date": "2026-08-25",
     "close": 8744.5
    },
    {
     "date": "2026-08-26",
     "close": 9025
    },
    {
     "date": "2026-08-27",
     "close": 9060
    },
    {
     "date": "2026-08-28",
     "close": 9239
    },
    {
     "date": "2026-08-31",
     "close": 9467
    },
    {
     "date": "2026-09-01",
     "close": 9165
    },
    {
     "date": "2026-09-02",
     "close": 9220
    },
    {
     "date": "2026-09-03",
     "close": 9250
    },
    {
     "date": "2026-09-04",
     "close": 9100
    },
    {
     "date": "2026-09-07",
     "close": 9315
    },
    {
     "date": "2026-09-08",
     "close": 9575
    },
    {
     "date": "2026-09-09",
     "close": 9488
    },
    {
     "date": "2026-09-10",
     "close": 9438.5
    },
    {
     "date": "2026-09-11",
     "close": 9322
    },
    {
     "date": "2026-09-15",
     "close": 9198
    },
    {
     "date": "2026-09-16",
     "close": 9158
    },
    {
     "date": "2026-09-17",
     "close": 9323
    },
    {
     "date": "2026-09-18",
     "close": 9375
    },
    {
     "date": "2026-09-21",
     "close": 9410.5
    },
    {
     "date": "2026-09-22",
     "close": 9352
    },
    {
     "date": "2026-09-23",
     "close": 9624
    },
    {
     "date": "2026-09-24",
     "close": 9602
    },
    {
     "date": "2026-09-25",
     "close": 9619.5
    },
    {
     "date": "2026-09-28",
     "close": 9550
    },
    {
     "date": "2026-09-29",
     "close": 9431
    },
    {
     "date": "2026-09-30",
     "close": 9291.5
    },
    {
     "date": "2026-10-01",
     "close": 9249
    },
    {
     "date": "2026-10-05",
     "close": 9196
    },
    {
     "date": "2026-10-06",
     "close": 9550
    },
    {
     "date": "2026-10-07",
     "close": 9588
    },
    {
     "date": "2026-10-08",
     "close": 9361
    },
    {
     "date": "2026-10-09",
     "close": 9340
    },
    {
     "date": "2026-10-12",
     "close": 9426
    },
    {
     "date": "2026-10-13",
     "close": 9285
    },
    {
     "date": "2026-10-14",
     "close": 9023
    },
    {
     "date": "2026-10-15",
     "close": 9030
    },
    {
     "date": "2026-10-16",
     "close": 9144.5
    },
    {
     "date": "2026-10-19",
     "close": 9087
    },
    {
     "date": "2026-10-21",
     "close": 9190
    }
   ],
   "sector": "Healthcare",
   "industry": "Drug Manufacturers—Specialty & Generic"
  },
  "DMART": {
   "price": 3166,
   "prevClose": 3304,
   "change": -138,
   "changePct": -4.18,
   "dayHigh": 3231.2,
   "dayLow": 3149.4,
   "high52": 4644,
   "low52": 3149.4,
   "volume": 1329050,
   "longName": "Avenue Supermarts Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 4000.5
    },
    {
     "date": "2026-07-23",
     "close": 4035
    },
    {
     "date": "2026-07-24",
     "close": 4018.8
    },
    {
     "date": "2026-07-27",
     "close": 4027.7
    },
    {
     "date": "2026-07-28",
     "close": 3846.6
    },
    {
     "date": "2026-07-29",
     "close": 3848.1
    },
    {
     "date": "2026-07-30",
     "close": 3874
    },
    {
     "date": "2026-07-31",
     "close": 3921
    },
    {
     "date": "2026-08-03",
     "close": 4015
    },
    {
     "date": "2026-08-04",
     "close": 4023
    },
    {
     "date": "2026-08-05",
     "close": 3946
    },
    {
     "date": "2026-08-06",
     "close": 3931.2
    },
    {
     "date": "2026-08-07",
     "close": 3900
    },
    {
     "date": "2026-08-10",
     "close": 4054
    },
    {
     "date": "2026-08-11",
     "close": 4054.9
    },
    {
     "date": "2026-08-12",
     "close": 4040
    },
    {
     "date": "2026-08-13",
     "close": 4070
    },
    {
     "date": "2026-08-14",
     "close": 4060
    },
    {
     "date": "2026-08-17",
     "close": 3995
    },
    {
     "date": "2026-08-18",
     "close": 3981
    },
    {
     "date": "2026-08-19",
     "close": 3965
    },
    {
     "date": "2026-08-20",
     "close": 3960
    },
    {
     "date": "2026-08-21",
     "close": 3906
    },
    {
     "date": "2026-08-24",
     "close": 3940
    },
    {
     "date": "2026-08-25",
     "close": 3909.6
    },
    {
     "date": "2026-08-26",
     "close": 3826.9
    },
    {
     "date": "2026-08-27",
     "close": 3847.4
    },
    {
     "date": "2026-08-28",
     "close": 3830.6
    },
    {
     "date": "2026-08-31",
     "close": 3900
    },
    {
     "date": "2026-09-01",
     "close": 3824
    },
    {
     "date": "2026-09-02",
     "close": 3813.4
    },
    {
     "date": "2026-09-03",
     "close": 3763
    },
    {
     "date": "2026-09-04",
     "close": 3770
    },
    {
     "date": "2026-09-07",
     "close": 3710
    },
    {
     "date": "2026-09-08",
     "close": 3720.2
    },
    {
     "date": "2026-09-09",
     "close": 3735
    },
    {
     "date": "2026-09-10",
     "close": 3690
    },
    {
     "date": "2026-09-11",
     "close": 3688
    },
    {
     "date": "2026-09-15",
     "close": 3680
    },
    {
     "date": "2026-09-16",
     "close": 3720
    },
    {
     "date": "2026-09-17",
     "close": 3711.2
    },
    {
     "date": "2026-09-18",
     "close": 3749.9
    },
    {
     "date": "2026-09-21",
     "close": 3800.4
    },
    {
     "date": "2026-09-22",
     "close": 3777
    },
    {
     "date": "2026-09-23",
     "close": 3834.8
    },
    {
     "date": "2026-09-24",
     "close": 3787.5
    },
    {
     "date": "2026-09-25",
     "close": 3834.2
    },
    {
     "date": "2026-09-28",
     "close": 3803.5
    },
    {
     "date": "2026-09-29",
     "close": 3750
    },
    {
     "date": "2026-09-30",
     "close": 3801.4
    },
    {
     "date": "2026-10-01",
     "close": 3813
    },
    {
     "date": "2026-10-05",
     "close": 3567
    },
    {
     "date": "2026-10-06",
     "close": 3581.9
    },
    {
     "date": "2026-10-07",
     "close": 3636
    },
    {
     "date": "2026-10-08",
     "close": 3585
    },
    {
     "date": "2026-10-09",
     "close": 3516.8
    },
    {
     "date": "2026-10-12",
     "close": 3364.9
    },
    {
     "date": "2026-10-13",
     "close": 3383
    },
    {
     "date": "2026-10-14",
     "close": 3415
    },
    {
     "date": "2026-10-15",
     "close": 3378.4
    },
    {
     "date": "2026-10-16",
     "close": 3342
    },
    {
     "date": "2026-10-19",
     "close": 3304
    },
    {
     "date": "2026-10-21",
     "close": 3250.9
    }
   ],
   "sector": "Consumer Defensive",
   "industry": "Discount Stores"
  },
  "EICHERMOT": {
   "price": 7084.5,
   "prevClose": 7349,
   "change": -264.5,
   "changePct": -3.6,
   "dayHigh": 7230,
   "dayLow": 7022,
   "high52": 8230,
   "low52": 6442,
   "volume": 406736,
   "longName": "Eicher Motors Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 7632
    },
    {
     "date": "2026-07-23",
     "close": 7721.5
    },
    {
     "date": "2026-07-24",
     "close": 7628
    },
    {
     "date": "2026-07-27",
     "close": 7769.5
    },
    {
     "date": "2026-07-28",
     "close": 7836
    },
    {
     "date": "2026-07-29",
     "close": 7779
    },
    {
     "date": "2026-07-30",
     "close": 7912.5
    },
    {
     "date": "2026-07-31",
     "close": 7833.5
    },
    {
     "date": "2026-08-03",
     "close": 8050
    },
    {
     "date": "2026-08-04",
     "close": 7935
    },
    {
     "date": "2026-08-05",
     "close": 7986.5
    },
    {
     "date": "2026-08-06",
     "close": 7967.5
    },
    {
     "date": "2026-08-07",
     "close": 8020
    },
    {
     "date": "2026-08-10",
     "close": 7975
    },
    {
     "date": "2026-08-11",
     "close": 8000
    },
    {
     "date": "2026-08-12",
     "close": 8049
    },
    {
     "date": "2026-08-13",
     "close": 8100
    },
    {
     "date": "2026-08-14",
     "close": 8066.5
    },
    {
     "date": "2026-08-17",
     "close": 8050
    },
    {
     "date": "2026-08-18",
     "close": 8018.5
    },
    {
     "date": "2026-08-19",
     "close": 7990.5
    },
    {
     "date": "2026-08-20",
     "close": 8042
    },
    {
     "date": "2026-08-21",
     "close": 8010
    },
    {
     "date": "2026-08-24",
     "close": 8047
    },
    {
     "date": "2026-08-25",
     "close": 8055
    },
    {
     "date": "2026-08-26",
     "close": 8035
    },
    {
     "date": "2026-08-27",
     "close": 8100
    },
    {
     "date": "2026-08-28",
     "close": 8059
    },
    {
     "date": "2026-08-31",
     "close": 7953.5
    },
    {
     "date": "2026-09-01",
     "close": 7970
    },
    {
     "date": "2026-09-02",
     "close": 7711.5
    },
    {
     "date": "2026-09-03",
     "close": 7690
    },
    {
     "date": "2026-09-04",
     "close": 7630.5
    },
    {
     "date": "2026-09-07",
     "close": 7672
    },
    {
     "date": "2026-09-08",
     "close": 7747.5
    },
    {
     "date": "2026-09-09",
     "close": 7734.5
    },
    {
     "date": "2026-09-10",
     "close": 7697
    },
    {
     "date": "2026-09-11",
     "close": 7530
    },
    {
     "date": "2026-09-15",
     "close": 7452.5
    },
    {
     "date": "2026-09-16",
     "close": 7500
    },
    {
     "date": "2026-09-17",
     "close": 7493.5
    },
    {
     "date": "2026-09-18",
     "close": 7516
    },
    {
     "date": "2026-09-21",
     "close": 7512.5
    },
    {
     "date": "2026-09-22",
     "close": 7427
    },
    {
     "date": "2026-09-23",
     "close": 7470
    },
    {
     "date": "2026-09-24",
     "close": 7338.5
    },
    {
     "date": "2026-09-25",
     "close": 7360
    },
    {
     "date": "2026-09-28",
     "close": 7213.5
    },
    {
     "date": "2026-09-29",
     "close": 7179
    },
    {
     "date": "2026-09-30",
     "close": 7150
    },
    {
     "date": "2026-10-01",
     "close": 6920
    },
    {
     "date": "2026-10-05",
     "close": 7021.5
    },
    {
     "date": "2026-10-06",
     "close": 7051
    },
    {
     "date": "2026-10-07",
     "close": 6960
    },
    {
     "date": "2026-10-08",
     "close": 6767.5
    },
    {
     "date": "2026-10-09",
     "close": 7050
    },
    {
     "date": "2026-10-12",
     "close": 7119
    },
    {
     "date": "2026-10-13",
     "close": 7163
    },
    {
     "date": "2026-10-14",
     "close": 7082.5
    },
    {
     "date": "2026-10-15",
     "close": 7225
    },
    {
     "date": "2026-10-16",
     "close": 7284.5
    },
    {
     "date": "2026-10-19",
     "close": 7349
    },
    {
     "date": "2026-10-21",
     "close": 7170.5
    }
   ],
   "sector": "Consumer Cyclical",
   "industry": "Auto Manufacturers"
  },
  "ETERNAL": {
   "price": 304.45,
   "prevClose": 320.2,
   "change": -15.75,
   "changePct": -4.92,
   "dayHigh": 319,
   "dayLow": 303.6,
   "high52": 344.4,
   "low52": 212.6,
   "volume": 85453094,
   "longName": "Eternal Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 284.4
    },
    {
     "date": "2026-07-23",
     "close": 287.1
    },
    {
     "date": "2026-07-24",
     "close": 280
    },
    {
     "date": "2026-07-27",
     "close": 295.85
    },
    {
     "date": "2026-07-28",
     "close": 308.35
    },
    {
     "date": "2026-07-29",
     "close": 311.8
    },
    {
     "date": "2026-07-30",
     "close": 310.65
    },
    {
     "date": "2026-07-31",
     "close": 302.45
    },
    {
     "date": "2026-08-03",
     "close": 310.5
    },
    {
     "date": "2026-08-04",
     "close": 312.4
    },
    {
     "date": "2026-08-05",
     "close": 310.35
    },
    {
     "date": "2026-08-06",
     "close": 316.25
    },
    {
     "date": "2026-08-07",
     "close": 315
    },
    {
     "date": "2026-08-10",
     "close": 310.25
    },
    {
     "date": "2026-08-11",
     "close": 318
    },
    {
     "date": "2026-08-12",
     "close": 314.05
    },
    {
     "date": "2026-08-13",
     "close": 318
    },
    {
     "date": "2026-08-14",
     "close": 318.5
    },
    {
     "date": "2026-08-17",
     "close": 318
    },
    {
     "date": "2026-08-18",
     "close": 315.9
    },
    {
     "date": "2026-08-19",
     "close": 320
    },
    {
     "date": "2026-08-20",
     "close": 327.95
    },
    {
     "date": "2026-08-21",
     "close": 328
    },
    {
     "date": "2026-08-24",
     "close": 327.15
    },
    {
     "date": "2026-08-25",
     "close": 331
    },
    {
     "date": "2026-08-26",
     "close": 327
    },
    {
     "date": "2026-08-27",
     "close": 328.5
    },
    {
     "date": "2026-08-28",
     "close": 328
    },
    {
     "date": "2026-08-31",
     "close": 328.1
    },
    {
     "date": "2026-09-01",
     "close": 327.75
    },
    {
     "date": "2026-09-02",
     "close": 327.3
    },
    {
     "date": "2026-09-03",
     "close": 324.8
    },
    {
     "date": "2026-09-04",
     "close": 322.75
    },
    {
     "date": "2026-09-07",
     "close": 320.8
    },
    {
     "date": "2026-09-08",
     "close": 321.6
    },
    {
     "date": "2026-09-09",
     "close": 320.6
    },
    {
     "date": "2026-09-10",
     "close": 322.1
    },
    {
     "date": "2026-09-11",
     "close": 323.5
    },
    {
     "date": "2026-09-15",
     "close": 315.25
    },
    {
     "date": "2026-09-16",
     "close": 317
    },
    {
     "date": "2026-09-17",
     "close": 322.35
    },
    {
     "date": "2026-09-18",
     "close": 326.85
    },
    {
     "date": "2026-09-21",
     "close": 335.9
    },
    {
     "date": "2026-09-22",
     "close": 342
    },
    {
     "date": "2026-09-23",
     "close": 342.65
    },
    {
     "date": "2026-09-24",
     "close": 335.5
    },
    {
     "date": "2026-09-25",
     "close": 335
    },
    {
     "date": "2026-09-28",
     "close": 330.95
    },
    {
     "date": "2026-09-29",
     "close": 327.85
    },
    {
     "date": "2026-09-30",
     "close": 320
    },
    {
     "date": "2026-10-01",
     "close": 313.9
    },
    {
     "date": "2026-10-05",
     "close": 320.8
    },
    {
     "date": "2026-10-06",
     "close": 329
    },
    {
     "date": "2026-10-07",
     "close": 328
    },
    {
     "date": "2026-10-08",
     "close": 319.05
    },
    {
     "date": "2026-10-09",
     "close": 323.45
    },
    {
     "date": "2026-10-12",
     "close": 323
    },
    {
     "date": "2026-10-13",
     "close": 320.45
    },
    {
     "date": "2026-10-14",
     "close": 316
    },
    {
     "date": "2026-10-15",
     "close": 323
    },
    {
     "date": "2026-10-16",
     "close": 325.3
    },
    {
     "date": "2026-10-19",
     "close": 320.2
    },
    {
     "date": "2026-10-21",
     "close": 312.35
    }
   ],
   "sector": "Consumer Cyclical",
   "industry": "Internet Retail"
  },
  "GRASIM": {
   "price": 2894.4,
   "prevClose": 2879,
   "change": 15.4,
   "changePct": 0.53,
   "dayHigh": 2894.4,
   "dayLow": 2828.2,
   "high52": 3411.1,
   "low52": 2502.5,
   "volume": 214524,
   "longName": "Grasim Industries Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 3166.3
    },
    {
     "date": "2026-07-23",
     "close": 3113
    },
    {
     "date": "2026-07-24",
     "close": 3089.4
    },
    {
     "date": "2026-07-27",
     "close": 3112.4
    },
    {
     "date": "2026-07-28",
     "close": 3116.2
    },
    {
     "date": "2026-07-29",
     "close": 3113
    },
    {
     "date": "2026-07-30",
     "close": 3104.8
    },
    {
     "date": "2026-07-31",
     "close": 3100.8
    },
    {
     "date": "2026-08-03",
     "close": 3260
    },
    {
     "date": "2026-08-04",
     "close": 3138
    },
    {
     "date": "2026-08-05",
     "close": 3224
    },
    {
     "date": "2026-08-06",
     "close": 3220
    },
    {
     "date": "2026-08-07",
     "close": 3323
    },
    {
     "date": "2026-08-10",
     "close": 3380.5
    },
    {
     "date": "2026-08-11",
     "close": 3322.2
    },
    {
     "date": "2026-08-12",
     "close": 3307.8
    },
    {
     "date": "2026-08-13",
     "close": 3257
    },
    {
     "date": "2026-08-14",
     "close": 3248.7
    },
    {
     "date": "2026-08-17",
     "close": 3250.5
    },
    {
     "date": "2026-08-18",
     "close": 3278.7
    },
    {
     "date": "2026-08-19",
     "close": 3270
    },
    {
     "date": "2026-08-20",
     "close": 3300
    },
    {
     "date": "2026-08-21",
     "close": 3308
    },
    {
     "date": "2026-08-24",
     "close": 3288
    },
    {
     "date": "2026-08-25",
     "close": 3289.6
    },
    {
     "date": "2026-08-26",
     "close": 3299.9
    },
    {
     "date": "2026-08-27",
     "close": 3258
    },
    {
     "date": "2026-08-28",
     "close": 3290
    },
    {
     "date": "2026-08-31",
     "close": 3371
    },
    {
     "date": "2026-09-01",
     "close": 3305
    },
    {
     "date": "2026-09-02",
     "close": 3294.9
    },
    {
     "date": "2026-09-03",
     "close": 3310
    },
    {
     "date": "2026-09-04",
     "close": 3322
    },
    {
     "date": "2026-09-07",
     "close": 3302.4
    },
    {
     "date": "2026-09-08",
     "close": 3306.8
    },
    {
     "date": "2026-09-09",
     "close": 3300
    },
    {
     "date": "2026-09-10",
     "close": 3319
    },
    {
     "date": "2026-09-11",
     "close": 3281.9
    },
    {
     "date": "2026-09-15",
     "close": 3171
    },
    {
     "date": "2026-09-16",
     "close": 3187
    },
    {
     "date": "2026-09-17",
     "close": 3173.1
    },
    {
     "date": "2026-09-18",
     "close": 3209.2
    },
    {
     "date": "2026-09-21",
     "close": 3166
    },
    {
     "date": "2026-09-22",
     "close": 3128.2
    },
    {
     "date": "2026-09-23",
     "close": 3188.5
    },
    {
     "date": "2026-09-24",
     "close": 3166.5
    },
    {
     "date": "2026-09-25",
     "close": 3191
    },
    {
     "date": "2026-09-28",
     "close": 3150
    },
    {
     "date": "2026-09-29",
     "close": 3100
    },
    {
     "date": "2026-09-30",
     "close": 3061.9
    },
    {
     "date": "2026-10-01",
     "close": 2962
    },
    {
     "date": "2026-10-05",
     "close": 2972
    },
    {
     "date": "2026-10-06",
     "close": 2969
    },
    {
     "date": "2026-10-07",
     "close": 2921.1
    },
    {
     "date": "2026-10-08",
     "close": 2856.8
    },
    {
     "date": "2026-10-09",
     "close": 2890
    },
    {
     "date": "2026-10-12",
     "close": 2858
    },
    {
     "date": "2026-10-13",
     "close": 2912
    },
    {
     "date": "2026-10-14",
     "close": 2873
    },
    {
     "date": "2026-10-15",
     "close": 2885.9
    },
    {
     "date": "2026-10-16",
     "close": 2920
    },
    {
     "date": "2026-10-19",
     "close": 2879
    },
    {
     "date": "2026-10-21",
     "close": 2889.1
    }
   ],
   "sector": "Basic Materials",
   "industry": "Building Materials"
  },
  "HAL": {
   "price": 4875,
   "prevClose": 4959,
   "change": -84,
   "changePct": -1.69,
   "dayHigh": 4901.9,
   "dayLow": 4765.2,
   "high52": 5149.9,
   "low52": 3479.1,
   "volume": 907063,
   "longName": "Hindustan Aeronautics Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 4574.8
    },
    {
     "date": "2026-07-23",
     "close": 4592.5
    },
    {
     "date": "2026-07-24",
     "close": 4573.4
    },
    {
     "date": "2026-07-27",
     "close": 4619
    },
    {
     "date": "2026-07-28",
     "close": 4600.1
    },
    {
     "date": "2026-07-29",
     "close": 4592
    },
    {
     "date": "2026-07-30",
     "close": 4581.4
    },
    {
     "date": "2026-07-31",
     "close": 4646.5
    },
    {
     "date": "2026-08-03",
     "close": 4690
    },
    {
     "date": "2026-08-04",
     "close": 4635
    },
    {
     "date": "2026-08-05",
     "close": 4645
    },
    {
     "date": "2026-08-06",
     "close": 4920
    },
    {
     "date": "2026-08-07",
     "close": 4910
    },
    {
     "date": "2026-08-10",
     "close": 4928
    },
    {
     "date": "2026-08-11",
     "close": 4909
    },
    {
     "date": "2026-08-12",
     "close": 4995
    },
    {
     "date": "2026-08-13",
     "close": 4945
    },
    {
     "date": "2026-08-14",
     "close": 5029.9
    },
    {
     "date": "2026-08-17",
     "close": 5059
    },
    {
     "date": "2026-08-18",
     "close": 5099
    },
    {
     "date": "2026-08-19",
     "close": 5017
    },
    {
     "date": "2026-08-20",
     "close": 4998
    },
    {
     "date": "2026-08-21",
     "close": 5000
    },
    {
     "date": "2026-08-24",
     "close": 4906
    },
    {
     "date": "2026-08-25",
     "close": 4900
    },
    {
     "date": "2026-08-26",
     "close": 4865.5
    },
    {
     "date": "2026-08-27",
     "close": 4899
    },
    {
     "date": "2026-08-28",
     "close": 4861.1
    },
    {
     "date": "2026-08-31",
     "close": 4801.6
    },
    {
     "date": "2026-09-01",
     "close": 4807.6
    },
    {
     "date": "2026-09-02",
     "close": 4780
    },
    {
     "date": "2026-09-03",
     "close": 4765.6
    },
    {
     "date": "2026-09-04",
     "close": 4856
    },
    {
     "date": "2026-09-07",
     "close": 4855.2
    },
    {
     "date": "2026-09-08",
     "close": 5031.1
    },
    {
     "date": "2026-09-09",
     "close": 5000.5
    },
    {
     "date": "2026-09-10",
     "close": 4950
    },
    {
     "date": "2026-09-11",
     "close": 4905
    },
    {
     "date": "2026-09-15",
     "close": 4695
    },
    {
     "date": "2026-09-16",
     "close": 4695.6
    },
    {
     "date": "2026-09-17",
     "close": 4788
    },
    {
     "date": "2026-09-18",
     "close": 4800.3
    },
    {
     "date": "2026-09-21",
     "close": 4826
    },
    {
     "date": "2026-09-22",
     "close": 4800
    },
    {
     "date": "2026-09-23",
     "close": 4836
    },
    {
     "date": "2026-09-24",
     "close": 4774.2
    },
    {
     "date": "2026-09-25",
     "close": 4800
    },
    {
     "date": "2026-09-28",
     "close": 4738
    },
    {
     "date": "2026-09-29",
     "close": 4549.3
    },
    {
     "date": "2026-09-30",
     "close": 4668
    },
    {
     "date": "2026-10-01",
     "close": 4601
    },
    {
     "date": "2026-10-05",
     "close": 4680
    },
    {
     "date": "2026-10-06",
     "close": 4816
    },
    {
     "date": "2026-10-07",
     "close": 4746.3
    },
    {
     "date": "2026-10-08",
     "close": 4647.4
    },
    {
     "date": "2026-10-09",
     "close": 4655.6
    },
    {
     "date": "2026-10-12",
     "close": 4760
    },
    {
     "date": "2026-10-13",
     "close": 4869
    },
    {
     "date": "2026-10-14",
     "close": 4933
    },
    {
     "date": "2026-10-15",
     "close": 4910
    },
    {
     "date": "2026-10-16",
     "close": 4989
    },
    {
     "date": "2026-10-19",
     "close": 4959
    },
    {
     "date": "2026-10-21",
     "close": 4854.4
    }
   ],
   "sector": "Industrials",
   "industry": "Aerospace & Defense"
  },
  "HCLTECH": {
   "price": 1421.7,
   "prevClose": 1379.9,
   "change": 41.8,
   "changePct": 3.03,
   "dayHigh": 1427.9,
   "dayLow": 1395.3,
   "high52": 1780.1,
   "low52": 1030,
   "volume": 3570431,
   "longName": "HCL Technologies Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1237.3
    },
    {
     "date": "2026-07-23",
     "close": 1244.7
    },
    {
     "date": "2026-07-24",
     "close": 1271
    },
    {
     "date": "2026-07-27",
     "close": 1295.9
    },
    {
     "date": "2026-07-28",
     "close": 1318.6
    },
    {
     "date": "2026-07-29",
     "close": 1344.3
    },
    {
     "date": "2026-07-30",
     "close": 1352.7
    },
    {
     "date": "2026-07-31",
     "close": 1346.9
    },
    {
     "date": "2026-08-03",
     "close": 1377
    },
    {
     "date": "2026-08-04",
     "close": 1369.9
    },
    {
     "date": "2026-08-05",
     "close": 1350
    },
    {
     "date": "2026-08-06",
     "close": 1335
    },
    {
     "date": "2026-08-07",
     "close": 1356.6
    },
    {
     "date": "2026-08-10",
     "close": 1357.2
    },
    {
     "date": "2026-08-11",
     "close": 1365.4
    },
    {
     "date": "2026-08-12",
     "close": 1365.4
    },
    {
     "date": "2026-08-13",
     "close": 1370
    },
    {
     "date": "2026-08-14",
     "close": 1360
    },
    {
     "date": "2026-08-17",
     "close": 1325
    },
    {
     "date": "2026-08-18",
     "close": 1298
    },
    {
     "date": "2026-08-19",
     "close": 1324.8
    },
    {
     "date": "2026-08-20",
     "close": 1318.4
    },
    {
     "date": "2026-08-21",
     "close": 1302.5
    },
    {
     "date": "2026-08-24",
     "close": 1322
    },
    {
     "date": "2026-08-25",
     "close": 1315.8
    },
    {
     "date": "2026-08-26",
     "close": 1298.5
    },
    {
     "date": "2026-08-27",
     "close": 1282
    },
    {
     "date": "2026-08-28",
     "close": 1316.1
    },
    {
     "date": "2026-08-31",
     "close": 1312.2
    },
    {
     "date": "2026-09-01",
     "close": 1351.4
    },
    {
     "date": "2026-09-02",
     "close": 1331.5
    },
    {
     "date": "2026-09-03",
     "close": 1319
    },
    {
     "date": "2026-09-04",
     "close": 1293.4
    },
    {
     "date": "2026-09-07",
     "close": 1282.8
    },
    {
     "date": "2026-09-08",
     "close": 1277
    },
    {
     "date": "2026-09-09",
     "close": 1229.8
    },
    {
     "date": "2026-09-10",
     "close": 1207
    },
    {
     "date": "2026-09-11",
     "close": 1206.1
    },
    {
     "date": "2026-09-15",
     "close": 1253.7
    },
    {
     "date": "2026-09-16",
     "close": 1253
    },
    {
     "date": "2026-09-17",
     "close": 1258.3
    },
    {
     "date": "2026-09-18",
     "close": 1249.3
    },
    {
     "date": "2026-09-21",
     "close": 1281
    },
    {
     "date": "2026-09-22",
     "close": 1270.4
    },
    {
     "date": "2026-09-23",
     "close": 1256.7
    },
    {
     "date": "2026-09-24",
     "close": 1243.6
    },
    {
     "date": "2026-09-25",
     "close": 1258
    },
    {
     "date": "2026-09-28",
     "close": 1252.6
    },
    {
     "date": "2026-09-29",
     "close": 1222
    },
    {
     "date": "2026-09-30",
     "close": 1230
    },
    {
     "date": "2026-10-01",
     "close": 1243.1
    },
    {
     "date": "2026-10-05",
     "close": 1201.9
    },
    {
     "date": "2026-10-06",
     "close": 1204.4
    },
    {
     "date": "2026-10-07",
     "close": 1185
    },
    {
     "date": "2026-10-08",
     "close": 1176.9
    },
    {
     "date": "2026-10-09",
     "close": 1216.7
    },
    {
     "date": "2026-10-12",
     "close": 1223
    },
    {
     "date": "2026-10-13",
     "close": 1326
    },
    {
     "date": "2026-10-14",
     "close": 1327
    },
    {
     "date": "2026-10-15",
     "close": 1360
    },
    {
     "date": "2026-10-16",
     "close": 1380
    },
    {
     "date": "2026-10-19",
     "close": 1379.9
    },
    {
     "date": "2026-10-21",
     "close": 1424.2
    }
   ],
   "sector": "Technology",
   "industry": "Information Technology Services"
  },
  "HDFCBANK": {
   "price": 694.05,
   "prevClose": 712,
   "change": -17.95,
   "changePct": -2.52,
   "dayHigh": 703.35,
   "dayLow": 689.1,
   "high52": 1020.5,
   "low52": 681.9,
   "volume": 60255284,
   "longName": "HDFC Bank Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 753.15
    },
    {
     "date": "2026-07-23",
     "close": 747.25
    },
    {
     "date": "2026-07-24",
     "close": 742.8
    },
    {
     "date": "2026-07-27",
     "close": 739.55
    },
    {
     "date": "2026-07-28",
     "close": 735.4
    },
    {
     "date": "2026-07-29",
     "close": 748.2
    },
    {
     "date": "2026-07-30",
     "close": 753.95
    },
    {
     "date": "2026-07-31",
     "close": 748.15
    },
    {
     "date": "2026-08-03",
     "close": 753
    },
    {
     "date": "2026-08-04",
     "close": 742
    },
    {
     "date": "2026-08-05",
     "close": 735
    },
    {
     "date": "2026-08-06",
     "close": 734.3
    },
    {
     "date": "2026-08-07",
     "close": 731
    },
    {
     "date": "2026-08-10",
     "close": 731
    },
    {
     "date": "2026-08-11",
     "close": 729
    },
    {
     "date": "2026-08-12",
     "close": 729
    },
    {
     "date": "2026-08-13",
     "close": 725
    },
    {
     "date": "2026-08-14",
     "close": 727
    },
    {
     "date": "2026-08-17",
     "close": 729
    },
    {
     "date": "2026-08-18",
     "close": 723
    },
    {
     "date": "2026-08-19",
     "close": 720
    },
    {
     "date": "2026-08-20",
     "close": 725.05
    },
    {
     "date": "2026-08-21",
     "close": 726.95
    },
    {
     "date": "2026-08-24",
     "close": 729
    },
    {
     "date": "2026-08-25",
     "close": 727.5
    },
    {
     "date": "2026-08-26",
     "close": 727.2
    },
    {
     "date": "2026-08-27",
     "close": 711
    },
    {
     "date": "2026-08-28",
     "close": 720.3
    },
    {
     "date": "2026-08-31",
     "close": 709
    },
    {
     "date": "2026-09-01",
     "close": 711.9
    },
    {
     "date": "2026-09-02",
     "close": 700.8
    },
    {
     "date": "2026-09-03",
     "close": 706.65
    },
    {
     "date": "2026-09-04",
     "close": 712.1
    },
    {
     "date": "2026-09-07",
     "close": 710.5
    },
    {
     "date": "2026-09-08",
     "close": 703
    },
    {
     "date": "2026-09-09",
     "close": 687.1
    },
    {
     "date": "2026-09-10",
     "close": 693.8
    },
    {
     "date": "2026-09-11",
     "close": 708.25
    },
    {
     "date": "2026-09-15",
     "close": 716.55
    },
    {
     "date": "2026-09-16",
     "close": 721.5
    },
    {
     "date": "2026-09-17",
     "close": 713
    },
    {
     "date": "2026-09-18",
     "close": 731
    },
    {
     "date": "2026-09-21",
     "close": 739.5
    },
    {
     "date": "2026-09-22",
     "close": 738.6
    },
    {
     "date": "2026-09-23",
     "close": 737.25
    },
    {
     "date": "2026-09-24",
     "close": 728.9
    },
    {
     "date": "2026-09-25",
     "close": 735.6
    },
    {
     "date": "2026-09-28",
     "close": 719.05
    },
    {
     "date": "2026-09-29",
     "close": 722.7
    },
    {
     "date": "2026-09-30",
     "close": 708.7
    },
    {
     "date": "2026-10-01",
     "close": 721.2
    },
    {
     "date": "2026-10-05",
     "close": 704.8
    },
    {
     "date": "2026-10-06",
     "close": 711.45
    },
    {
     "date": "2026-10-07",
     "close": 702.75
    },
    {
     "date": "2026-10-08",
     "close": 692.25
    },
    {
     "date": "2026-10-09",
     "close": 707.25
    },
    {
     "date": "2026-10-12",
     "close": 704.9
    },
    {
     "date": "2026-10-13",
     "close": 714
    },
    {
     "date": "2026-10-14",
     "close": 710.7
    },
    {
     "date": "2026-10-15",
     "close": 726.85
    },
    {
     "date": "2026-10-16",
     "close": 728.85
    },
    {
     "date": "2026-10-19",
     "close": 712
    },
    {
     "date": "2026-10-21",
     "close": 706.95
    }
   ],
   "sector": "Financial Services",
   "industry": "Banks—Regional"
  },
  "HINDALCO": {
   "price": 885.6,
   "prevClose": 900.45,
   "change": -14.85,
   "changePct": -1.65,
   "dayHigh": 892.05,
   "dayLow": 870,
   "high52": 1176,
   "low52": 770.15,
   "volume": 3615195,
   "longName": "Hindalco Industries Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 950
    },
    {
     "date": "2026-07-23",
     "close": 955.65
    },
    {
     "date": "2026-07-24",
     "close": 942.8
    },
    {
     "date": "2026-07-27",
     "close": 945.25
    },
    {
     "date": "2026-07-28",
     "close": 936.4
    },
    {
     "date": "2026-07-29",
     "close": 962.45
    },
    {
     "date": "2026-07-30",
     "close": 970.4
    },
    {
     "date": "2026-07-31",
     "close": 974.45
    },
    {
     "date": "2026-08-03",
     "close": 994.9
    },
    {
     "date": "2026-08-04",
     "close": 1020
    },
    {
     "date": "2026-08-05",
     "close": 1040
    },
    {
     "date": "2026-08-06",
     "close": 1027
    },
    {
     "date": "2026-08-07",
     "close": 1059.6
    },
    {
     "date": "2026-08-10",
     "close": 1054.05
    },
    {
     "date": "2026-08-11",
     "close": 1049.1
    },
    {
     "date": "2026-08-12",
     "close": 1078.5
    },
    {
     "date": "2026-08-13",
     "close": 1046.25
    },
    {
     "date": "2026-08-14",
     "close": 1029.5
    },
    {
     "date": "2026-08-17",
     "close": 1049.9
    },
    {
     "date": "2026-08-18",
     "close": 1041.6
    },
    {
     "date": "2026-08-19",
     "close": 1038.95
    },
    {
     "date": "2026-08-20",
     "close": 1029.85
    },
    {
     "date": "2026-08-21",
     "close": 1034
    },
    {
     "date": "2026-08-24",
     "close": 1058.5
    },
    {
     "date": "2026-08-25",
     "close": 1051.05
    },
    {
     "date": "2026-08-26",
     "close": 1053
    },
    {
     "date": "2026-08-27",
     "close": 1024
    },
    {
     "date": "2026-08-28",
     "close": 1037.4
    },
    {
     "date": "2026-08-31",
     "close": 1015.45
    },
    {
     "date": "2026-09-01",
     "close": 1014.4
    },
    {
     "date": "2026-09-02",
     "close": 1009.7
    },
    {
     "date": "2026-09-03",
     "close": 1010
    },
    {
     "date": "2026-09-04",
     "close": 1011
    },
    {
     "date": "2026-09-07",
     "close": 1006
    },
    {
     "date": "2026-09-08",
     "close": 1009
    },
    {
     "date": "2026-09-09",
     "close": 1026.9
    },
    {
     "date": "2026-09-10",
     "close": 1014
    },
    {
     "date": "2026-09-11",
     "close": 981.5
    },
    {
     "date": "2026-09-15",
     "close": 958.7
    },
    {
     "date": "2026-09-16",
     "close": 972.7
    },
    {
     "date": "2026-09-17",
     "close": 980.5
    },
    {
     "date": "2026-09-18",
     "close": 986.5
    },
    {
     "date": "2026-09-21",
     "close": 981.2
    },
    {
     "date": "2026-09-22",
     "close": 973
    },
    {
     "date": "2026-09-23",
     "close": 1003.8
    },
    {
     "date": "2026-09-24",
     "close": 982
    },
    {
     "date": "2026-09-25",
     "close": 977
    },
    {
     "date": "2026-09-28",
     "close": 955.9
    },
    {
     "date": "2026-09-29",
     "close": 955.2
    },
    {
     "date": "2026-09-30",
     "close": 941.8
    },
    {
     "date": "2026-10-01",
     "close": 941.85
    },
    {
     "date": "2026-10-05",
     "close": 938.4
    },
    {
     "date": "2026-10-06",
     "close": 940.5
    },
    {
     "date": "2026-10-07",
     "close": 910.85
    },
    {
     "date": "2026-10-08",
     "close": 890.15
    },
    {
     "date": "2026-10-09",
     "close": 900.35
    },
    {
     "date": "2026-10-12",
     "close": 882.5
    },
    {
     "date": "2026-10-13",
     "close": 902.25
    },
    {
     "date": "2026-10-14",
     "close": 882.5
    },
    {
     "date": "2026-10-15",
     "close": 893.85
    },
    {
     "date": "2026-10-16",
     "close": 908
    },
    {
     "date": "2026-10-19",
     "close": 900.45
    },
    {
     "date": "2026-10-21",
     "close": 892.85
    }
   ],
   "sector": "Basic Materials",
   "industry": "Aluminum"
  },
  "HINDUNILVR": {
   "price": 1828.3,
   "prevClose": 1853.2,
   "change": -24.9,
   "changePct": -1.34,
   "dayHigh": 1844.9,
   "dayLow": 1810.6,
   "high52": 2667.2,
   "low52": 1810.6,
   "volume": 1012054,
   "longName": "Hindustan Unilever Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 2154.6
    },
    {
     "date": "2026-07-23",
     "close": 2161.8
    },
    {
     "date": "2026-07-24",
     "close": 2145
    },
    {
     "date": "2026-07-27",
     "close": 2174.6
    },
    {
     "date": "2026-07-28",
     "close": 2022.7
    },
    {
     "date": "2026-07-29",
     "close": 2117.8
    },
    {
     "date": "2026-07-30",
     "close": 2107.9
    },
    {
     "date": "2026-07-31",
     "close": 2101.3
    },
    {
     "date": "2026-08-03",
     "close": 2138
    },
    {
     "date": "2026-08-04",
     "close": 2096.5
    },
    {
     "date": "2026-08-05",
     "close": 2085.3
    },
    {
     "date": "2026-08-06",
     "close": 2079.5
    },
    {
     "date": "2026-08-07",
     "close": 2096
    },
    {
     "date": "2026-08-10",
     "close": 2087.2
    },
    {
     "date": "2026-08-11",
     "close": 2064.9
    },
    {
     "date": "2026-08-12",
     "close": 2063
    },
    {
     "date": "2026-08-13",
     "close": 2092
    },
    {
     "date": "2026-08-14",
     "close": 2077
    },
    {
     "date": "2026-08-17",
     "close": 2055
    },
    {
     "date": "2026-08-18",
     "close": 2035
    },
    {
     "date": "2026-08-19",
     "close": 2020.7
    },
    {
     "date": "2026-08-20",
     "close": 2028
    },
    {
     "date": "2026-08-21",
     "close": 2015
    },
    {
     "date": "2026-08-24",
     "close": 2030
    },
    {
     "date": "2026-08-25",
     "close": 2024.2
    },
    {
     "date": "2026-08-26",
     "close": 2021
    },
    {
     "date": "2026-08-27",
     "close": 2009
    },
    {
     "date": "2026-08-28",
     "close": 2010.4
    },
    {
     "date": "2026-08-31",
     "close": 1967.4
    },
    {
     "date": "2026-09-01",
     "close": 1994.8
    },
    {
     "date": "2026-09-02",
     "close": 1975
    },
    {
     "date": "2026-09-03",
     "close": 1962
    },
    {
     "date": "2026-09-04",
     "close": 1973.4
    },
    {
     "date": "2026-09-07",
     "close": 1960
    },
    {
     "date": "2026-09-08",
     "close": 1980
    },
    {
     "date": "2026-09-09",
     "close": 1945
    },
    {
     "date": "2026-09-10",
     "close": 1942.3
    },
    {
     "date": "2026-09-11",
     "close": 1927
    },
    {
     "date": "2026-09-15",
     "close": 1938.1
    },
    {
     "date": "2026-09-16",
     "close": 1962
    },
    {
     "date": "2026-09-17",
     "close": 1942.2
    },
    {
     "date": "2026-09-18",
     "close": 1932
    },
    {
     "date": "2026-09-21",
     "close": 1947
    },
    {
     "date": "2026-09-22",
     "close": 1933.8
    },
    {
     "date": "2026-09-23",
     "close": 1950
    },
    {
     "date": "2026-09-24",
     "close": 1933.5
    },
    {
     "date": "2026-09-25",
     "close": 1942.9
    },
    {
     "date": "2026-09-28",
     "close": 1896
    },
    {
     "date": "2026-09-29",
     "close": 1863.8
    },
    {
     "date": "2026-09-30",
     "close": 1879.1
    },
    {
     "date": "2026-10-01",
     "close": 1836
    },
    {
     "date": "2026-10-05",
     "close": 1838.4
    },
    {
     "date": "2026-10-06",
     "close": 1895.2
    },
    {
     "date": "2026-10-07",
     "close": 1865.4
    },
    {
     "date": "2026-10-08",
     "close": 1844.5
    },
    {
     "date": "2026-10-09",
     "close": 1856.7
    },
    {
     "date": "2026-10-12",
     "close": 1820.7
    },
    {
     "date": "2026-10-13",
     "close": 1875.5
    },
    {
     "date": "2026-10-14",
     "close": 1895.5
    },
    {
     "date": "2026-10-15",
     "close": 1897.1
    },
    {
     "date": "2026-10-16",
     "close": 1893.8
    },
    {
     "date": "2026-10-19",
     "close": 1853.2
    },
    {
     "date": "2026-10-21",
     "close": 1850.2
    }
   ],
   "sector": "Consumer Defensive",
   "industry": "Household & Personal Products"
  },
  "HINDZINC": {
   "price": 518,
   "prevClose": 538.4,
   "change": -20.4,
   "changePct": -3.79,
   "dayHigh": 518,
   "dayLow": 507.4,
   "high52": 733,
   "low52": 453.5,
   "volume": 7450277,
   "longName": "Hindustan Zinc Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 535.4
    },
    {
     "date": "2026-07-23",
     "close": 531.15
    },
    {
     "date": "2026-07-24",
     "close": 531.95
    },
    {
     "date": "2026-07-27",
     "close": 529.65
    },
    {
     "date": "2026-07-28",
     "close": 526.9
    },
    {
     "date": "2026-07-29",
     "close": 536.7
    },
    {
     "date": "2026-07-30",
     "close": 535.9
    },
    {
     "date": "2026-07-31",
     "close": 539.2
    },
    {
     "date": "2026-08-03",
     "close": 547
    },
    {
     "date": "2026-08-04",
     "close": 562.9
    },
    {
     "date": "2026-08-05",
     "close": 596.95
    },
    {
     "date": "2026-08-06",
     "close": 590
    },
    {
     "date": "2026-08-07",
     "close": 603
    },
    {
     "date": "2026-08-10",
     "close": 595.15
    },
    {
     "date": "2026-08-11",
     "close": 586.65
    },
    {
     "date": "2026-08-12",
     "close": 584.6
    },
    {
     "date": "2026-08-13",
     "close": 578.35
    },
    {
     "date": "2026-08-14",
     "close": 561.9
    },
    {
     "date": "2026-08-17",
     "close": 567.5
    },
    {
     "date": "2026-08-18",
     "close": 558
    },
    {
     "date": "2026-08-19",
     "close": 557
    },
    {
     "date": "2026-08-20",
     "close": 573.9
    },
    {
     "date": "2026-08-21",
     "close": 594.9
    },
    {
     "date": "2026-08-24",
     "close": 604
    },
    {
     "date": "2026-08-25",
     "close": 592.6
    },
    {
     "date": "2026-08-26",
     "close": 626.5
    },
    {
     "date": "2026-08-27",
     "close": 610.1
    },
    {
     "date": "2026-08-28",
     "close": 622
    },
    {
     "date": "2026-08-31",
     "close": 595.45
    },
    {
     "date": "2026-09-01",
     "close": 597
    },
    {
     "date": "2026-09-02",
     "close": 588.4
    },
    {
     "date": "2026-09-03",
     "close": 587.95
    },
    {
     "date": "2026-09-04",
     "close": 601
    },
    {
     "date": "2026-09-07",
     "close": 589.15
    },
    {
     "date": "2026-09-08",
     "close": 595.5
    },
    {
     "date": "2026-09-09",
     "close": 605.4
    },
    {
     "date": "2026-09-10",
     "close": 593.6
    },
    {
     "date": "2026-09-11",
     "close": 576.45
    },
    {
     "date": "2026-09-15",
     "close": 560.9
    },
    {
     "date": "2026-09-16",
     "close": 567.5
    },
    {
     "date": "2026-09-17",
     "close": 572.3
    },
    {
     "date": "2026-09-18",
     "close": 596
    },
    {
     "date": "2026-09-21",
     "close": 591.8
    },
    {
     "date": "2026-09-22",
     "close": 590.5
    },
    {
     "date": "2026-09-23",
     "close": 595.45
    },
    {
     "date": "2026-09-24",
     "close": 587.15
    },
    {
     "date": "2026-09-25",
     "close": 588.95
    },
    {
     "date": "2026-09-28",
     "close": 573
    },
    {
     "date": "2026-09-29",
     "close": 563.3
    },
    {
     "date": "2026-09-30",
     "close": 566
    },
    {
     "date": "2026-10-01",
     "close": 555.05
    },
    {
     "date": "2026-10-05",
     "close": 560.95
    },
    {
     "date": "2026-10-06",
     "close": 557.65
    },
    {
     "date": "2026-10-07",
     "close": 551
    },
    {
     "date": "2026-10-08",
     "close": 531.75
    },
    {
     "date": "2026-10-09",
     "close": 543.5
    },
    {
     "date": "2026-10-12",
     "close": 546.9
    },
    {
     "date": "2026-10-13",
     "close": 549.6
    },
    {
     "date": "2026-10-14",
     "close": 540
    },
    {
     "date": "2026-10-15",
     "close": 531
    },
    {
     "date": "2026-10-16",
     "close": 540
    },
    {
     "date": "2026-10-19",
     "close": 538.4
    },
    {
     "date": "2026-10-21",
     "close": 525
    }
   ],
   "sector": "Basic Materials",
   "industry": "Other Industrial Metals & Mining"
  },
  "ICICIBANK": {
   "price": 1398.5,
   "prevClose": 1381,
   "change": 17.5,
   "changePct": 1.27,
   "dayHigh": 1400,
   "dayLow": 1375.1,
   "high52": 1480,
   "low52": 1187.6,
   "volume": 16079390,
   "longName": "ICICI Bank Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1440.7
    },
    {
     "date": "2026-07-23",
     "close": 1434.6
    },
    {
     "date": "2026-07-24",
     "close": 1432.9
    },
    {
     "date": "2026-07-27",
     "close": 1445.7
    },
    {
     "date": "2026-07-28",
     "close": 1430.8
    },
    {
     "date": "2026-07-29",
     "close": 1437.9
    },
    {
     "date": "2026-07-30",
     "close": 1433.9
    },
    {
     "date": "2026-07-31",
     "close": 1435.4
    },
    {
     "date": "2026-08-03",
     "close": 1460
    },
    {
     "date": "2026-08-04",
     "close": 1454.6
    },
    {
     "date": "2026-08-05",
     "close": 1450.1
    },
    {
     "date": "2026-08-06",
     "close": 1457.5
    },
    {
     "date": "2026-08-07",
     "close": 1421
    },
    {
     "date": "2026-08-10",
     "close": 1431.8
    },
    {
     "date": "2026-08-11",
     "close": 1429.6
    },
    {
     "date": "2026-08-12",
     "close": 1431.7
    },
    {
     "date": "2026-08-13",
     "close": 1406.8
    },
    {
     "date": "2026-08-14",
     "close": 1417
    },
    {
     "date": "2026-08-17",
     "close": 1415.3
    },
    {
     "date": "2026-08-18",
     "close": 1412
    },
    {
     "date": "2026-08-19",
     "close": 1402
    },
    {
     "date": "2026-08-20",
     "close": 1411.9
    },
    {
     "date": "2026-08-21",
     "close": 1420
    },
    {
     "date": "2026-08-24",
     "close": 1415
    },
    {
     "date": "2026-08-25",
     "close": 1422.7
    },
    {
     "date": "2026-08-26",
     "close": 1430
    },
    {
     "date": "2026-08-27",
     "close": 1443
    },
    {
     "date": "2026-08-28",
     "close": 1422.8
    },
    {
     "date": "2026-08-31",
     "close": 1454
    },
    {
     "date": "2026-09-01",
     "close": 1438
    },
    {
     "date": "2026-09-02",
     "close": 1426.5
    },
    {
     "date": "2026-09-03",
     "close": 1430
    },
    {
     "date": "2026-09-04",
     "close": 1423.2
    },
    {
     "date": "2026-09-07",
     "close": 1427.5
    },
    {
     "date": "2026-09-08",
     "close": 1399.4
    },
    {
     "date": "2026-09-09",
     "close": 1389.1
    },
    {
     "date": "2026-09-10",
     "close": 1384.5
    },
    {
     "date": "2026-09-11",
     "close": 1379.3
    },
    {
     "date": "2026-09-15",
     "close": 1350.4
    },
    {
     "date": "2026-09-16",
     "close": 1358.8
    },
    {
     "date": "2026-09-17",
     "close": 1347.6
    },
    {
     "date": "2026-09-18",
     "close": 1338.9
    },
    {
     "date": "2026-09-21",
     "close": 1345
    },
    {
     "date": "2026-09-22",
     "close": 1339.6
    },
    {
     "date": "2026-09-23",
     "close": 1340
    },
    {
     "date": "2026-09-24",
     "close": 1334.5
    },
    {
     "date": "2026-09-25",
     "close": 1326.8
    },
    {
     "date": "2026-09-28",
     "close": 1302
    },
    {
     "date": "2026-09-29",
     "close": 1292.2
    },
    {
     "date": "2026-09-30",
     "close": 1321.7
    },
    {
     "date": "2026-10-01",
     "close": 1310.6
    },
    {
     "date": "2026-10-05",
     "close": 1332
    },
    {
     "date": "2026-10-06",
     "close": 1342.8
    },
    {
     "date": "2026-10-07",
     "close": 1357.5
    },
    {
     "date": "2026-10-08",
     "close": 1349
    },
    {
     "date": "2026-10-09",
     "close": 1355
    },
    {
     "date": "2026-10-12",
     "close": 1340
    },
    {
     "date": "2026-10-13",
     "close": 1360.2
    },
    {
     "date": "2026-10-14",
     "close": 1338.6
    },
    {
     "date": "2026-10-15",
     "close": 1389.4
    },
    {
     "date": "2026-10-16",
     "close": 1397
    },
    {
     "date": "2026-10-19",
     "close": 1381
    },
    {
     "date": "2026-10-21",
     "close": 1385
    }
   ],
   "sector": "Financial Services",
   "industry": "Banks—Regional"
  },
  "IDEA": {
   "price": 11.53,
   "prevClose": 12.28,
   "change": -0.75,
   "changePct": -6.11,
   "dayHigh": 11.79,
   "dayLow": 11.23,
   "high52": 15.79,
   "low52": 8.13,
   "volume": 502560506,
   "longName": "Vodafone Idea Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 13.54
    },
    {
     "date": "2026-07-23",
     "close": 13.2
    },
    {
     "date": "2026-07-24",
     "close": 13.13
    },
    {
     "date": "2026-07-27",
     "close": 13.06
    },
    {
     "date": "2026-07-28",
     "close": 12.95
    },
    {
     "date": "2026-07-29",
     "close": 13.05
    },
    {
     "date": "2026-07-30",
     "close": 12.87
    },
    {
     "date": "2026-07-31",
     "close": 13.01
    },
    {
     "date": "2026-08-03",
     "close": 12.86
    },
    {
     "date": "2026-08-04",
     "close": 12.9
    },
    {
     "date": "2026-08-05",
     "close": 12.8
    },
    {
     "date": "2026-08-06",
     "close": 12.63
    },
    {
     "date": "2026-08-07",
     "close": 12.73
    },
    {
     "date": "2026-08-10",
     "close": 12.92
    },
    {
     "date": "2026-08-11",
     "close": 12.89
    },
    {
     "date": "2026-08-12",
     "close": 13.5
    },
    {
     "date": "2026-08-13",
     "close": 13.51
    },
    {
     "date": "2026-08-14",
     "close": 14.11
    },
    {
     "date": "2026-08-17",
     "close": 13.71
    },
    {
     "date": "2026-08-18",
     "close": 14.12
    },
    {
     "date": "2026-08-19",
     "close": 14.07
    },
    {
     "date": "2026-08-20",
     "close": 14.03
    },
    {
     "date": "2026-08-21",
     "close": 13.94
    },
    {
     "date": "2026-08-24",
     "close": 14.07
    },
    {
     "date": "2026-08-25",
     "close": 15.19
    },
    {
     "date": "2026-08-26",
     "close": 15.06
    },
    {
     "date": "2026-08-27",
     "close": 14.97
    },
    {
     "date": "2026-08-28",
     "close": 14.68
    },
    {
     "date": "2026-08-31",
     "close": 14.33
    },
    {
     "date": "2026-09-01",
     "close": 14.06
    },
    {
     "date": "2026-09-02",
     "close": 14.53
    },
    {
     "date": "2026-09-03",
     "close": 14.48
    },
    {
     "date": "2026-09-04",
     "close": 15.02
    },
    {
     "date": "2026-09-07",
     "close": 15.6
    },
    {
     "date": "2026-09-08",
     "close": 15.42
    },
    {
     "date": "2026-09-09",
     "close": 15.52
    },
    {
     "date": "2026-09-10",
     "close": 14.9
    },
    {
     "date": "2026-09-11",
     "close": 14.97
    },
    {
     "date": "2026-09-15",
     "close": 14.45
    },
    {
     "date": "2026-09-16",
     "close": 14.26
    },
    {
     "date": "2026-09-17",
     "close": 14.22
    },
    {
     "date": "2026-09-18",
     "close": 13.92
    },
    {
     "date": "2026-09-21",
     "close": 13.84
    },
    {
     "date": "2026-09-22",
     "close": 14.27
    },
    {
     "date": "2026-09-23",
     "close": 14.52
    },
    {
     "date": "2026-09-24",
     "close": 14.12
    },
    {
     "date": "2026-09-25",
     "close": 14.26
    },
    {
     "date": "2026-09-28",
     "close": 13.47
    },
    {
     "date": "2026-09-29",
     "close": 13.56
    },
    {
     "date": "2026-09-30",
     "close": 12.95
    },
    {
     "date": "2026-10-01",
     "close": 12.64
    },
    {
     "date": "2026-10-05",
     "close": 12.74
    },
    {
     "date": "2026-10-06",
     "close": 13.21
    },
    {
     "date": "2026-10-07",
     "close": 13.18
    },
    {
     "date": "2026-10-08",
     "close": 12.8
    },
    {
     "date": "2026-10-09",
     "close": 13
    },
    {
     "date": "2026-10-12",
     "close": 12.67
    },
    {
     "date": "2026-10-13",
     "close": 12.8
    },
    {
     "date": "2026-10-14",
     "close": 12.67
    },
    {
     "date": "2026-10-15",
     "close": 12.52
    },
    {
     "date": "2026-10-16",
     "close": 12.59
    },
    {
     "date": "2026-10-19",
     "close": 12.28
    },
    {
     "date": "2026-10-21",
     "close": 11.64
    }
   ],
   "sector": "Communication Services",
   "industry": "Telecom Services"
  },
  "INDIGO": {
   "price": 4600,
   "prevClose": 4700,
   "change": -100,
   "changePct": -2.13,
   "dayHigh": 4670,
   "dayLow": 4546.6,
   "high52": 5970,
   "low52": 3895.2,
   "volume": 491477,
   "longName": "InterGlobe Aviation Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 5117
    },
    {
     "date": "2026-07-23",
     "close": 5023.5
    },
    {
     "date": "2026-07-24",
     "close": 4985
    },
    {
     "date": "2026-07-27",
     "close": 5230
    },
    {
     "date": "2026-07-28",
     "close": 5270.5
    },
    {
     "date": "2026-07-29",
     "close": 5276.5
    },
    {
     "date": "2026-07-30",
     "close": 5230.5
    },
    {
     "date": "2026-07-31",
     "close": 5171
    },
    {
     "date": "2026-08-03",
     "close": 5400
    },
    {
     "date": "2026-08-04",
     "close": 5358
    },
    {
     "date": "2026-08-05",
     "close": 5400
    },
    {
     "date": "2026-08-06",
     "close": 5318.5
    },
    {
     "date": "2026-08-07",
     "close": 5333
    },
    {
     "date": "2026-08-10",
     "close": 5333.5
    },
    {
     "date": "2026-08-11",
     "close": 5284
    },
    {
     "date": "2026-08-12",
     "close": 5333
    },
    {
     "date": "2026-08-13",
     "close": 5370
    },
    {
     "date": "2026-08-14",
     "close": 5310
    },
    {
     "date": "2026-08-17",
     "close": 5275.5
    },
    {
     "date": "2026-08-18",
     "close": 5220
    },
    {
     "date": "2026-08-19",
     "close": 5193
    },
    {
     "date": "2026-08-20",
     "close": 5165
    },
    {
     "date": "2026-08-21",
     "close": 5110
    },
    {
     "date": "2026-08-24",
     "close": 5115
    },
    {
     "date": "2026-08-25",
     "close": 5218
    },
    {
     "date": "2026-08-26",
     "close": 5250.5
    },
    {
     "date": "2026-08-27",
     "close": 5189
    },
    {
     "date": "2026-08-28",
     "close": 5166
    },
    {
     "date": "2026-08-31",
     "close": 5234
    },
    {
     "date": "2026-09-01",
     "close": 5052
    },
    {
     "date": "2026-09-02",
     "close": 5020
    },
    {
     "date": "2026-09-03",
     "close": 4980
    },
    {
     "date": "2026-09-04",
     "close": 4977
    },
    {
     "date": "2026-09-07",
     "close": 5001
    },
    {
     "date": "2026-09-08",
     "close": 5000
    },
    {
     "date": "2026-09-09",
     "close": 4975
    },
    {
     "date": "2026-09-10",
     "close": 4945
    },
    {
     "date": "2026-09-11",
     "close": 4973
    },
    {
     "date": "2026-09-15",
     "close": 4776
    },
    {
     "date": "2026-09-16",
     "close": 4733.5
    },
    {
     "date": "2026-09-17",
     "close": 4845
    },
    {
     "date": "2026-09-18",
     "close": 4920
    },
    {
     "date": "2026-09-21",
     "close": 4941
    },
    {
     "date": "2026-09-22",
     "close": 5030
    },
    {
     "date": "2026-09-23",
     "close": 5028.5
    },
    {
     "date": "2026-09-24",
     "close": 4890
    },
    {
     "date": "2026-09-25",
     "close": 4940
    },
    {
     "date": "2026-09-28",
     "close": 4874.5
    },
    {
     "date": "2026-09-29",
     "close": 4872
    },
    {
     "date": "2026-09-30",
     "close": 4984
    },
    {
     "date": "2026-10-01",
     "close": 4929.9
    },
    {
     "date": "2026-10-05",
     "close": 4935
    },
    {
     "date": "2026-10-06",
     "close": 5050.5
    },
    {
     "date": "2026-10-07",
     "close": 4990
    },
    {
     "date": "2026-10-08",
     "close": 4813.1
    },
    {
     "date": "2026-10-09",
     "close": 4833
    },
    {
     "date": "2026-10-12",
     "close": 4795
    },
    {
     "date": "2026-10-13",
     "close": 4800.4
    },
    {
     "date": "2026-10-14",
     "close": 4718.5
    },
    {
     "date": "2026-10-15",
     "close": 4778.3
    },
    {
     "date": "2026-10-16",
     "close": 4686.9
    },
    {
     "date": "2026-10-19",
     "close": 4700
    },
    {
     "date": "2026-10-21",
     "close": 4641.5
    }
   ],
   "sector": "Industrials",
   "industry": "Airlines"
  },
  "INFY": {
   "price": 1153.35,
   "prevClose": 1130.7,
   "change": 22.65,
   "changePct": 2,
   "dayHigh": 1174.5,
   "dayLow": 1144.05,
   "high52": 1728,
   "low52": 980.4,
   "volume": 17003258,
   "longName": "Infosys Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1052.1
    },
    {
     "date": "2026-07-23",
     "close": 1047.4
    },
    {
     "date": "2026-07-24",
     "close": 1040.9
    },
    {
     "date": "2026-07-27",
     "close": 1079.2
    },
    {
     "date": "2026-07-28",
     "close": 1105.7
    },
    {
     "date": "2026-07-29",
     "close": 1155.6
    },
    {
     "date": "2026-07-30",
     "close": 1155.1
    },
    {
     "date": "2026-07-31",
     "close": 1130.1
    },
    {
     "date": "2026-08-03",
     "close": 1180
    },
    {
     "date": "2026-08-04",
     "close": 1167.5
    },
    {
     "date": "2026-08-05",
     "close": 1174
    },
    {
     "date": "2026-08-06",
     "close": 1165
    },
    {
     "date": "2026-08-07",
     "close": 1175.1
    },
    {
     "date": "2026-08-10",
     "close": 1183
    },
    {
     "date": "2026-08-11",
     "close": 1190.7
    },
    {
     "date": "2026-08-12",
     "close": 1176.1
    },
    {
     "date": "2026-08-13",
     "close": 1175
    },
    {
     "date": "2026-08-14",
     "close": 1169.2
    },
    {
     "date": "2026-08-17",
     "close": 1139.9
    },
    {
     "date": "2026-08-18",
     "close": 1115
    },
    {
     "date": "2026-08-19",
     "close": 1119.8
    },
    {
     "date": "2026-08-20",
     "close": 1130
    },
    {
     "date": "2026-08-21",
     "close": 1121
    },
    {
     "date": "2026-08-24",
     "close": 1130
    },
    {
     "date": "2026-08-25",
     "close": 1144
    },
    {
     "date": "2026-08-26",
     "close": 1120
    },
    {
     "date": "2026-08-27",
     "close": 1110.8
    },
    {
     "date": "2026-08-28",
     "close": 1144
    },
    {
     "date": "2026-08-31",
     "close": 1133.8
    },
    {
     "date": "2026-09-01",
     "close": 1156
    },
    {
     "date": "2026-09-02",
     "close": 1140
    },
    {
     "date": "2026-09-03",
     "close": 1130.3
    },
    {
     "date": "2026-09-04",
     "close": 1130
    },
    {
     "date": "2026-09-07",
     "close": 1087.5
    },
    {
     "date": "2026-09-08",
     "close": 1082
    },
    {
     "date": "2026-09-09",
     "close": 1035
    },
    {
     "date": "2026-09-10",
     "close": 1036.5
    },
    {
     "date": "2026-09-11",
     "close": 1037.7
    },
    {
     "date": "2026-09-15",
     "close": 1077
    },
    {
     "date": "2026-09-16",
     "close": 1060
    },
    {
     "date": "2026-09-17",
     "close": 1058.6
    },
    {
     "date": "2026-09-18",
     "close": 1051.4
    },
    {
     "date": "2026-09-21",
     "close": 1038.5
    },
    {
     "date": "2026-09-22",
     "close": 1029.4
    },
    {
     "date": "2026-09-23",
     "close": 1020.5
    },
    {
     "date": "2026-09-24",
     "close": 1014.5
    },
    {
     "date": "2026-09-25",
     "close": 1000.2
    },
    {
     "date": "2026-09-28",
     "close": 1003.2
    },
    {
     "date": "2026-09-29",
     "close": 1015.4
    },
    {
     "date": "2026-09-30",
     "close": 994.1
    },
    {
     "date": "2026-10-01",
     "close": 1035
    },
    {
     "date": "2026-10-05",
     "close": 1020.5
    },
    {
     "date": "2026-10-06",
     "close": 1013.85
    },
    {
     "date": "2026-10-07",
     "close": 992
    },
    {
     "date": "2026-10-08",
     "close": 997
    },
    {
     "date": "2026-10-09",
     "close": 1023.4
    },
    {
     "date": "2026-10-12",
     "close": 1020
    },
    {
     "date": "2026-10-13",
     "close": 1062.1
    },
    {
     "date": "2026-10-14",
     "close": 1088
    },
    {
     "date": "2026-10-15",
     "close": 1110
    },
    {
     "date": "2026-10-16",
     "close": 1161.2
    },
    {
     "date": "2026-10-19",
     "close": 1130.7
    },
    {
     "date": "2026-10-21",
     "close": 1168
    }
   ],
   "sector": "Technology",
   "industry": "Information Technology Services"
  },
  "IOC": {
   "price": 130.98,
   "prevClose": 130.25,
   "change": 0.73,
   "changePct": 0.56,
   "dayHigh": 130.98,
   "dayLow": 127.75,
   "high52": 188.96,
   "low52": 124.92,
   "volume": 6613678,
   "longName": "Indian Oil Corporation Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 142.03
    },
    {
     "date": "2026-07-23",
     "close": 139.92
    },
    {
     "date": "2026-07-24",
     "close": 138.47
    },
    {
     "date": "2026-07-27",
     "close": 141.52
    },
    {
     "date": "2026-07-28",
     "close": 141.28
    },
    {
     "date": "2026-07-29",
     "close": 140.11
    },
    {
     "date": "2026-07-30",
     "close": 139.94
    },
    {
     "date": "2026-07-31",
     "close": 140.17
    },
    {
     "date": "2026-08-03",
     "close": 143.7
    },
    {
     "date": "2026-08-04",
     "close": 141.6
    },
    {
     "date": "2026-08-05",
     "close": 144
    },
    {
     "date": "2026-08-06",
     "close": 142.66
    },
    {
     "date": "2026-08-07",
     "close": 143.38
    },
    {
     "date": "2026-08-10",
     "close": 142
    },
    {
     "date": "2026-08-11",
     "close": 140
    },
    {
     "date": "2026-08-12",
     "close": 140.6
    },
    {
     "date": "2026-08-13",
     "close": 141.5
    },
    {
     "date": "2026-08-14",
     "close": 139.4
    },
    {
     "date": "2026-08-17",
     "close": 138.61
    },
    {
     "date": "2026-08-18",
     "close": 137.8
    },
    {
     "date": "2026-08-19",
     "close": 136.3
    },
    {
     "date": "2026-08-20",
     "close": 135.9
    },
    {
     "date": "2026-08-21",
     "close": 135.9
    },
    {
     "date": "2026-08-24",
     "close": 138.5
    },
    {
     "date": "2026-08-25",
     "close": 139
    },
    {
     "date": "2026-08-26",
     "close": 139.48
    },
    {
     "date": "2026-08-27",
     "close": 137.57
    },
    {
     "date": "2026-08-28",
     "close": 137.1
    },
    {
     "date": "2026-08-31",
     "close": 139.13
    },
    {
     "date": "2026-09-01",
     "close": 136.53
    },
    {
     "date": "2026-09-02",
     "close": 137
    },
    {
     "date": "2026-09-03",
     "close": 137.8
    },
    {
     "date": "2026-09-04",
     "close": 137.6
    },
    {
     "date": "2026-09-07",
     "close": 135.15
    },
    {
     "date": "2026-09-08",
     "close": 134.35
    },
    {
     "date": "2026-09-09",
     "close": 135.6
    },
    {
     "date": "2026-09-10",
     "close": 134.94
    },
    {
     "date": "2026-09-11",
     "close": 135.11
    },
    {
     "date": "2026-09-15",
     "close": 132.03
    },
    {
     "date": "2026-09-16",
     "close": 134.75
    },
    {
     "date": "2026-09-17",
     "close": 134.27
    },
    {
     "date": "2026-09-18",
     "close": 137
    },
    {
     "date": "2026-09-21",
     "close": 136.53
    },
    {
     "date": "2026-09-22",
     "close": 137.8
    },
    {
     "date": "2026-09-23",
     "close": 138.15
    },
    {
     "date": "2026-09-24",
     "close": 136.27
    },
    {
     "date": "2026-09-25",
     "close": 135.7
    },
    {
     "date": "2026-09-28",
     "close": 133.32
    },
    {
     "date": "2026-09-29",
     "close": 131.33
    },
    {
     "date": "2026-09-30",
     "close": 134.93
    },
    {
     "date": "2026-10-01",
     "close": 131.34
    },
    {
     "date": "2026-10-05",
     "close": 130.5
    },
    {
     "date": "2026-10-06",
     "close": 131.6
    },
    {
     "date": "2026-10-07",
     "close": 130
    },
    {
     "date": "2026-10-08",
     "close": 126.25
    },
    {
     "date": "2026-10-09",
     "close": 126.35
    },
    {
     "date": "2026-10-12",
     "close": 125.35
    },
    {
     "date": "2026-10-13",
     "close": 126.14
    },
    {
     "date": "2026-10-14",
     "close": 127.8
    },
    {
     "date": "2026-10-15",
     "close": 128.83
    },
    {
     "date": "2026-10-16",
     "close": 130.38
    },
    {
     "date": "2026-10-19",
     "close": 130.25
    },
    {
     "date": "2026-10-21",
     "close": 129.61
    }
   ],
   "sector": "Energy",
   "industry": "Oil & Gas Refining & Marketing"
  },
  "IRFC": {
   "price": 77,
   "prevClose": 78.44,
   "change": -1.44,
   "changePct": -1.84,
   "dayHigh": 77.73,
   "dayLow": 75.6,
   "high52": 137.17,
   "low52": 74.06,
   "volume": 8917328,
   "longName": "Indian Railway Finance Corporation Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 87.39
    },
    {
     "date": "2026-07-23",
     "close": 87.03
    },
    {
     "date": "2026-07-24",
     "close": 87.62
    },
    {
     "date": "2026-07-27",
     "close": 88.13
    },
    {
     "date": "2026-07-28",
     "close": 87.15
    },
    {
     "date": "2026-07-29",
     "close": 89.13
    },
    {
     "date": "2026-07-30",
     "close": 88.92
    },
    {
     "date": "2026-07-31",
     "close": 89.15
    },
    {
     "date": "2026-08-03",
     "close": 90.25
    },
    {
     "date": "2026-08-04",
     "close": 89.6
    },
    {
     "date": "2026-08-05",
     "close": 88.9
    },
    {
     "date": "2026-08-06",
     "close": 89.29
    },
    {
     "date": "2026-08-07",
     "close": 88.75
    },
    {
     "date": "2026-08-10",
     "close": 88.5
    },
    {
     "date": "2026-08-11",
     "close": 87.91
    },
    {
     "date": "2026-08-12",
     "close": 88.26
    },
    {
     "date": "2026-08-13",
     "close": 88.35
    },
    {
     "date": "2026-08-14",
     "close": 87.57
    },
    {
     "date": "2026-08-17",
     "close": 87.05
    },
    {
     "date": "2026-08-18",
     "close": 86.11
    },
    {
     "date": "2026-08-19",
     "close": 85.18
    },
    {
     "date": "2026-08-20",
     "close": 86.47
    },
    {
     "date": "2026-08-21",
     "close": 86.4
    },
    {
     "date": "2026-08-24",
     "close": 85.99
    },
    {
     "date": "2026-08-25",
     "close": 85.45
    },
    {
     "date": "2026-08-26",
     "close": 85.7
    },
    {
     "date": "2026-08-27",
     "close": 84.65
    },
    {
     "date": "2026-08-28",
     "close": 83.9
    },
    {
     "date": "2026-08-31",
     "close": 83.34
    },
    {
     "date": "2026-09-01",
     "close": 82.5
    },
    {
     "date": "2026-09-02",
     "close": 82.48
    },
    {
     "date": "2026-09-03",
     "close": 82.65
    },
    {
     "date": "2026-09-04",
     "close": 83.4
    },
    {
     "date": "2026-09-07",
     "close": 83
    },
    {
     "date": "2026-09-08",
     "close": 82
    },
    {
     "date": "2026-09-09",
     "close": 81.39
    },
    {
     "date": "2026-09-10",
     "close": 81.08
    },
    {
     "date": "2026-09-11",
     "close": 81.09
    },
    {
     "date": "2026-09-15",
     "close": 79.15
    },
    {
     "date": "2026-09-16",
     "close": 78.95
    },
    {
     "date": "2026-09-17",
     "close": 79.31
    },
    {
     "date": "2026-09-18",
     "close": 81.5
    },
    {
     "date": "2026-09-21",
     "close": 80.22
    },
    {
     "date": "2026-09-22",
     "close": 80
    },
    {
     "date": "2026-09-23",
     "close": 81
    },
    {
     "date": "2026-09-24",
     "close": 79.86
    },
    {
     "date": "2026-09-25",
     "close": 79.95
    },
    {
     "date": "2026-09-28",
     "close": 78.55
    },
    {
     "date": "2026-09-29",
     "close": 80.26
    },
    {
     "date": "2026-09-30",
     "close": 79.28
    },
    {
     "date": "2026-10-01",
     "close": 77.06
    },
    {
     "date": "2026-10-05",
     "close": 76.5
    },
    {
     "date": "2026-10-06",
     "close": 77.1
    },
    {
     "date": "2026-10-07",
     "close": 76.15
    },
    {
     "date": "2026-10-08",
     "close": 74.3
    },
    {
     "date": "2026-10-09",
     "close": 74.7
    },
    {
     "date": "2026-10-12",
     "close": 77.5
    },
    {
     "date": "2026-10-13",
     "close": 79.62
    },
    {
     "date": "2026-10-14",
     "close": 79.75
    },
    {
     "date": "2026-10-15",
     "close": 78.9
    },
    {
     "date": "2026-10-16",
     "close": 80.25
    },
    {
     "date": "2026-10-19",
     "close": 78.44
    },
    {
     "date": "2026-10-21",
     "close": 76.8
    }
   ],
   "sector": "Financial Services",
   "industry": "Credit Services"
  },
  "ITC": {
   "price": 258.9,
   "prevClose": 260.8,
   "change": -1.9,
   "changePct": -0.73,
   "dayHigh": 261,
   "dayLow": 256.35,
   "high52": 426.4,
   "low52": 253.15,
   "volume": 15277449,
   "longName": "ITC Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 280.8
    },
    {
     "date": "2026-07-23",
     "close": 281.3
    },
    {
     "date": "2026-07-24",
     "close": 283.45
    },
    {
     "date": "2026-07-27",
     "close": 285.85
    },
    {
     "date": "2026-07-28",
     "close": 284.65
    },
    {
     "date": "2026-07-29",
     "close": 286.25
    },
    {
     "date": "2026-07-30",
     "close": 285.05
    },
    {
     "date": "2026-07-31",
     "close": 281
    },
    {
     "date": "2026-08-03",
     "close": 287
    },
    {
     "date": "2026-08-04",
     "close": 289
    },
    {
     "date": "2026-08-05",
     "close": 286.95
    },
    {
     "date": "2026-08-06",
     "close": 285.9
    },
    {
     "date": "2026-08-07",
     "close": 286.1
    },
    {
     "date": "2026-08-10",
     "close": 282.65
    },
    {
     "date": "2026-08-11",
     "close": 279
    },
    {
     "date": "2026-08-12",
     "close": 276.15
    },
    {
     "date": "2026-08-13",
     "close": 278.5
    },
    {
     "date": "2026-08-14",
     "close": 278.2
    },
    {
     "date": "2026-08-17",
     "close": 273.05
    },
    {
     "date": "2026-08-18",
     "close": 270
    },
    {
     "date": "2026-08-19",
     "close": 267.05
    },
    {
     "date": "2026-08-20",
     "close": 271.65
    },
    {
     "date": "2026-08-21",
     "close": 269.4
    },
    {
     "date": "2026-08-24",
     "close": 269.7
    },
    {
     "date": "2026-08-25",
     "close": 271.4
    },
    {
     "date": "2026-08-26",
     "close": 270.25
    },
    {
     "date": "2026-08-27",
     "close": 269
    },
    {
     "date": "2026-08-28",
     "close": 266
    },
    {
     "date": "2026-08-31",
     "close": 255.5
    },
    {
     "date": "2026-09-01",
     "close": 266.6
    },
    {
     "date": "2026-09-02",
     "close": 266.3
    },
    {
     "date": "2026-09-03",
     "close": 263
    },
    {
     "date": "2026-09-04",
     "close": 264.1
    },
    {
     "date": "2026-09-07",
     "close": 263.5
    },
    {
     "date": "2026-09-08",
     "close": 263.5
    },
    {
     "date": "2026-09-09",
     "close": 260.8
    },
    {
     "date": "2026-09-10",
     "close": 259.3
    },
    {
     "date": "2026-09-11",
     "close": 259.85
    },
    {
     "date": "2026-09-15",
     "close": 258
    },
    {
     "date": "2026-09-16",
     "close": 264.15
    },
    {
     "date": "2026-09-17",
     "close": 266.2
    },
    {
     "date": "2026-09-18",
     "close": 262.3
    },
    {
     "date": "2026-09-21",
     "close": 267
    },
    {
     "date": "2026-09-22",
     "close": 265.8
    },
    {
     "date": "2026-09-23",
     "close": 270.15
    },
    {
     "date": "2026-09-24",
     "close": 268
    },
    {
     "date": "2026-09-25",
     "close": 269
    },
    {
     "date": "2026-09-28",
     "close": 265.2
    },
    {
     "date": "2026-09-29",
     "close": 265.1
    },
    {
     "date": "2026-09-30",
     "close": 262.75
    },
    {
     "date": "2026-10-01",
     "close": 255.9
    },
    {
     "date": "2026-10-05",
     "close": 268.9
    },
    {
     "date": "2026-10-06",
     "close": 266.7
    },
    {
     "date": "2026-10-07",
     "close": 265.7
    },
    {
     "date": "2026-10-08",
     "close": 255
    },
    {
     "date": "2026-10-09",
     "close": 266
    },
    {
     "date": "2026-10-12",
     "close": 257.9
    },
    {
     "date": "2026-10-13",
     "close": 261
    },
    {
     "date": "2026-10-14",
     "close": 261.5
    },
    {
     "date": "2026-10-15",
     "close": 263.9
    },
    {
     "date": "2026-10-16",
     "close": 263.5
    },
    {
     "date": "2026-10-19",
     "close": 260.8
    },
    {
     "date": "2026-10-21",
     "close": 262
    }
   ],
   "sector": null,
   "industry": null
  },
  "JSWSTEEL": {
   "price": 1220,
   "prevClose": 1241.3,
   "change": -21.3,
   "changePct": -1.72,
   "dayHigh": 1227.8,
   "dayLow": 1200.3,
   "high52": 1351,
   "low52": 1073.2,
   "volume": 1333154,
   "longName": "JSW Steel Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1266.9
    },
    {
     "date": "2026-07-23",
     "close": 1246.8
    },
    {
     "date": "2026-07-24",
     "close": 1240.8
    },
    {
     "date": "2026-07-27",
     "close": 1244.6
    },
    {
     "date": "2026-07-28",
     "close": 1246.9
    },
    {
     "date": "2026-07-29",
     "close": 1276.6
    },
    {
     "date": "2026-07-30",
     "close": 1270.8
    },
    {
     "date": "2026-07-31",
     "close": 1270
    },
    {
     "date": "2026-08-03",
     "close": 1292.3
    },
    {
     "date": "2026-08-04",
     "close": 1300
    },
    {
     "date": "2026-08-05",
     "close": 1330
    },
    {
     "date": "2026-08-06",
     "close": 1307.9
    },
    {
     "date": "2026-08-07",
     "close": 1299.5
    },
    {
     "date": "2026-08-10",
     "close": 1302
    },
    {
     "date": "2026-08-11",
     "close": 1283.4
    },
    {
     "date": "2026-08-12",
     "close": 1269.1
    },
    {
     "date": "2026-08-13",
     "close": 1275
    },
    {
     "date": "2026-08-14",
     "close": 1270
    },
    {
     "date": "2026-08-17",
     "close": 1277.8
    },
    {
     "date": "2026-08-18",
     "close": 1267.6
    },
    {
     "date": "2026-08-19",
     "close": 1285.8
    },
    {
     "date": "2026-08-20",
     "close": 1299.7
    },
    {
     "date": "2026-08-21",
     "close": 1293.7
    },
    {
     "date": "2026-08-24",
     "close": 1327
    },
    {
     "date": "2026-08-25",
     "close": 1320.3
    },
    {
     "date": "2026-08-26",
     "close": 1341
    },
    {
     "date": "2026-08-27",
     "close": 1337.5
    },
    {
     "date": "2026-08-28",
     "close": 1334.9
    },
    {
     "date": "2026-08-31",
     "close": 1307.7
    },
    {
     "date": "2026-09-01",
     "close": 1313.5
    },
    {
     "date": "2026-09-02",
     "close": 1306
    },
    {
     "date": "2026-09-03",
     "close": 1308
    },
    {
     "date": "2026-09-04",
     "close": 1325
    },
    {
     "date": "2026-09-07",
     "close": 1302
    },
    {
     "date": "2026-09-08",
     "close": 1297.3
    },
    {
     "date": "2026-09-09",
     "close": 1310
    },
    {
     "date": "2026-09-10",
     "close": 1304
    },
    {
     "date": "2026-09-11",
     "close": 1265
    },
    {
     "date": "2026-09-15",
     "close": 1229.2
    },
    {
     "date": "2026-09-16",
     "close": 1248.9
    },
    {
     "date": "2026-09-17",
     "close": 1253.4
    },
    {
     "date": "2026-09-18",
     "close": 1275.6
    },
    {
     "date": "2026-09-21",
     "close": 1268.6
    },
    {
     "date": "2026-09-22",
     "close": 1267
    },
    {
     "date": "2026-09-23",
     "close": 1297.8
    },
    {
     "date": "2026-09-24",
     "close": 1273.2
    },
    {
     "date": "2026-09-25",
     "close": 1277
    },
    {
     "date": "2026-09-28",
     "close": 1264.1
    },
    {
     "date": "2026-09-29",
     "close": 1272.4
    },
    {
     "date": "2026-09-30",
     "close": 1253.4
    },
    {
     "date": "2026-10-01",
     "close": 1233
    },
    {
     "date": "2026-10-05",
     "close": 1235.3
    },
    {
     "date": "2026-10-06",
     "close": 1259.6
    },
    {
     "date": "2026-10-07",
     "close": 1230
    },
    {
     "date": "2026-10-08",
     "close": 1175.2
    },
    {
     "date": "2026-10-09",
     "close": 1168
    },
    {
     "date": "2026-10-12",
     "close": 1173
    },
    {
     "date": "2026-10-13",
     "close": 1176.6
    },
    {
     "date": "2026-10-14",
     "close": 1176.2
    },
    {
     "date": "2026-10-15",
     "close": 1200.4
    },
    {
     "date": "2026-10-16",
     "close": 1216.3
    },
    {
     "date": "2026-10-19",
     "close": 1241.3
    },
    {
     "date": "2026-10-21",
     "close": 1222.9
    }
   ],
   "sector": "Basic Materials",
   "industry": "Steel"
  },
  "KOTAKBANK": {
   "price": 437,
   "prevClose": 442.3,
   "change": -5.3,
   "changePct": -1.2,
   "dayHigh": 442.5,
   "dayLow": 433.75,
   "high52": 453.1,
   "low52": 345.5,
   "volume": 16698413,
   "longName": "Kotak Mahindra Bank Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 381.15
    },
    {
     "date": "2026-07-23",
     "close": 383.35
    },
    {
     "date": "2026-07-24",
     "close": 384.75
    },
    {
     "date": "2026-07-27",
     "close": 384.65
    },
    {
     "date": "2026-07-28",
     "close": 385.3
    },
    {
     "date": "2026-07-29",
     "close": 390.2
    },
    {
     "date": "2026-07-30",
     "close": 389.4
    },
    {
     "date": "2026-07-31",
     "close": 390.3
    },
    {
     "date": "2026-08-03",
     "close": 397.5
    },
    {
     "date": "2026-08-04",
     "close": 398
    },
    {
     "date": "2026-08-05",
     "close": 400
    },
    {
     "date": "2026-08-06",
     "close": 394
    },
    {
     "date": "2026-08-07",
     "close": 390.75
    },
    {
     "date": "2026-08-10",
     "close": 393.5
    },
    {
     "date": "2026-08-11",
     "close": 392.9
    },
    {
     "date": "2026-08-12",
     "close": 390.5
    },
    {
     "date": "2026-08-13",
     "close": 392.4
    },
    {
     "date": "2026-08-14",
     "close": 391.15
    },
    {
     "date": "2026-08-17",
     "close": 392.7
    },
    {
     "date": "2026-08-18",
     "close": 387.65
    },
    {
     "date": "2026-08-19",
     "close": 390.25
    },
    {
     "date": "2026-08-20",
     "close": 397.35
    },
    {
     "date": "2026-08-21",
     "close": 402.8
    },
    {
     "date": "2026-08-24",
     "close": 401.45
    },
    {
     "date": "2026-08-25",
     "close": 401.6
    },
    {
     "date": "2026-08-26",
     "close": 416.7
    },
    {
     "date": "2026-08-27",
     "close": 424.2
    },
    {
     "date": "2026-08-28",
     "close": 423.7
    },
    {
     "date": "2026-08-31",
     "close": 419.4
    },
    {
     "date": "2026-09-01",
     "close": 425
    },
    {
     "date": "2026-09-02",
     "close": 423.5
    },
    {
     "date": "2026-09-03",
     "close": 421.15
    },
    {
     "date": "2026-09-04",
     "close": 424.5
    },
    {
     "date": "2026-09-07",
     "close": 422.1
    },
    {
     "date": "2026-09-08",
     "close": 419.25
    },
    {
     "date": "2026-09-09",
     "close": 414
    },
    {
     "date": "2026-09-10",
     "close": 416.55
    },
    {
     "date": "2026-09-11",
     "close": 419
    },
    {
     "date": "2026-09-15",
     "close": 409.8
    },
    {
     "date": "2026-09-16",
     "close": 415
    },
    {
     "date": "2026-09-17",
     "close": 416.5
    },
    {
     "date": "2026-09-18",
     "close": 412.5
    },
    {
     "date": "2026-09-21",
     "close": 414.8
    },
    {
     "date": "2026-09-22",
     "close": 412.65
    },
    {
     "date": "2026-09-23",
     "close": 413.25
    },
    {
     "date": "2026-09-24",
     "close": 405
    },
    {
     "date": "2026-09-25",
     "close": 404
    },
    {
     "date": "2026-09-28",
     "close": 401.55
    },
    {
     "date": "2026-09-29",
     "close": 406
    },
    {
     "date": "2026-09-30",
     "close": 417
    },
    {
     "date": "2026-10-01",
     "close": 418.35
    },
    {
     "date": "2026-10-05",
     "close": 416
    },
    {
     "date": "2026-10-06",
     "close": 431.9
    },
    {
     "date": "2026-10-07",
     "close": 440
    },
    {
     "date": "2026-10-08",
     "close": 435
    },
    {
     "date": "2026-10-09",
     "close": 441
    },
    {
     "date": "2026-10-12",
     "close": 443.4
    },
    {
     "date": "2026-10-13",
     "close": 439
    },
    {
     "date": "2026-10-14",
     "close": 438.05
    },
    {
     "date": "2026-10-15",
     "close": 447.95
    },
    {
     "date": "2026-10-16",
     "close": 447.4
    },
    {
     "date": "2026-10-19",
     "close": 442.3
    },
    {
     "date": "2026-10-21",
     "close": 437.8
    }
   ],
   "sector": "Financial Services",
   "industry": "Banks—Regional"
  },
  "LICI": {
   "price": 387.5,
   "prevClose": 393.35,
   "change": -5.85,
   "changePct": -1.49,
   "dayHigh": 391,
   "dayLow": 384.2,
   "high52": 468.48,
   "low52": 360.75,
   "volume": 10469640,
   "longName": "Life Insurance Corporation of India",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 423.3
    },
    {
     "date": "2026-07-23",
     "close": 421.4
    },
    {
     "date": "2026-07-24",
     "close": 421.3
    },
    {
     "date": "2026-07-27",
     "close": 424.35
    },
    {
     "date": "2026-07-28",
     "close": 427.15
    },
    {
     "date": "2026-07-29",
     "close": 423.9
    },
    {
     "date": "2026-07-30",
     "close": 422.85
    },
    {
     "date": "2026-07-31",
     "close": 424.7
    },
    {
     "date": "2026-08-03",
     "close": 428.5
    },
    {
     "date": "2026-08-04",
     "close": 391.3
    },
    {
     "date": "2026-08-05",
     "close": 393
    },
    {
     "date": "2026-08-06",
     "close": 387.55
    },
    {
     "date": "2026-08-07",
     "close": 394
    },
    {
     "date": "2026-08-10",
     "close": 393
    },
    {
     "date": "2026-08-11",
     "close": 406
    },
    {
     "date": "2026-08-12",
     "close": 417
    },
    {
     "date": "2026-08-13",
     "close": 412.15
    },
    {
     "date": "2026-08-14",
     "close": 413.5
    },
    {
     "date": "2026-08-17",
     "close": 410
    },
    {
     "date": "2026-08-18",
     "close": 410
    },
    {
     "date": "2026-08-19",
     "close": 413.1
    },
    {
     "date": "2026-08-20",
     "close": 419
    },
    {
     "date": "2026-08-21",
     "close": 422.25
    },
    {
     "date": "2026-08-24",
     "close": 421.85
    },
    {
     "date": "2026-08-25",
     "close": 424
    },
    {
     "date": "2026-08-26",
     "close": 415.3
    },
    {
     "date": "2026-08-27",
     "close": 413.95
    },
    {
     "date": "2026-08-28",
     "close": 422
    },
    {
     "date": "2026-08-31",
     "close": 418
    },
    {
     "date": "2026-09-01",
     "close": 412.15
    },
    {
     "date": "2026-09-02",
     "close": 408.25
    },
    {
     "date": "2026-09-03",
     "close": 416.9
    },
    {
     "date": "2026-09-04",
     "close": 415.35
    },
    {
     "date": "2026-09-07",
     "close": 411.5
    },
    {
     "date": "2026-09-08",
     "close": 410.75
    },
    {
     "date": "2026-09-09",
     "close": 407.5
    },
    {
     "date": "2026-09-10",
     "close": 405.6
    },
    {
     "date": "2026-09-11",
     "close": 404.1
    },
    {
     "date": "2026-09-15",
     "close": 391.5
    },
    {
     "date": "2026-09-16",
     "close": 395.5
    },
    {
     "date": "2026-09-17",
     "close": 400
    },
    {
     "date": "2026-09-18",
     "close": 407.7
    },
    {
     "date": "2026-09-21",
     "close": 400
    },
    {
     "date": "2026-09-22",
     "close": 404.55
    },
    {
     "date": "2026-09-23",
     "close": 407.5
    },
    {
     "date": "2026-09-24",
     "close": 406
    },
    {
     "date": "2026-09-25",
     "close": 409.05
    },
    {
     "date": "2026-09-28",
     "close": 400.65
    },
    {
     "date": "2026-09-29",
     "close": 390
    },
    {
     "date": "2026-09-30",
     "close": 395.2
    },
    {
     "date": "2026-10-01",
     "close": 391.85
    },
    {
     "date": "2026-10-05",
     "close": 388.7
    },
    {
     "date": "2026-10-06",
     "close": 390
    },
    {
     "date": "2026-10-07",
     "close": 386.3
    },
    {
     "date": "2026-10-08",
     "close": 379.25
    },
    {
     "date": "2026-10-09",
     "close": 394.25
    },
    {
     "date": "2026-10-12",
     "close": 391.5
    },
    {
     "date": "2026-10-13",
     "close": 394.05
    },
    {
     "date": "2026-10-14",
     "close": 394
    },
    {
     "date": "2026-10-15",
     "close": 394
    },
    {
     "date": "2026-10-16",
     "close": 397.75
    },
    {
     "date": "2026-10-19",
     "close": 393.35
    },
    {
     "date": "2026-10-21",
     "close": 392.05
    }
   ],
   "sector": "Financial Services",
   "industry": "Insurance—Life"
  },
  "LT": {
   "price": 3638.3,
   "prevClose": 3661.9,
   "change": -23.6,
   "changePct": -0.64,
   "dayHigh": 3689.9,
   "dayLow": 3595,
   "high52": 4440,
   "low52": 3288.1,
   "volume": 2631262,
   "longName": "Larsen & Toubro Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 3817.4
    },
    {
     "date": "2026-07-23",
     "close": 3792.4
    },
    {
     "date": "2026-07-24",
     "close": 3785.6
    },
    {
     "date": "2026-07-27",
     "close": 3806
    },
    {
     "date": "2026-07-28",
     "close": 3832
    },
    {
     "date": "2026-07-29",
     "close": 3931.4
    },
    {
     "date": "2026-07-30",
     "close": 3937.7
    },
    {
     "date": "2026-07-31",
     "close": 3938.9
    },
    {
     "date": "2026-08-03",
     "close": 4025
    },
    {
     "date": "2026-08-04",
     "close": 3990
    },
    {
     "date": "2026-08-05",
     "close": 4057
    },
    {
     "date": "2026-08-06",
     "close": 4061.8
    },
    {
     "date": "2026-08-07",
     "close": 4056
    },
    {
     "date": "2026-08-10",
     "close": 4080
    },
    {
     "date": "2026-08-11",
     "close": 4037.4
    },
    {
     "date": "2026-08-12",
     "close": 4020
    },
    {
     "date": "2026-08-13",
     "close": 4070.7
    },
    {
     "date": "2026-08-14",
     "close": 4057
    },
    {
     "date": "2026-08-17",
     "close": 4086.7
    },
    {
     "date": "2026-08-18",
     "close": 4064.3
    },
    {
     "date": "2026-08-19",
     "close": 4041.3
    },
    {
     "date": "2026-08-20",
     "close": 4081
    },
    {
     "date": "2026-08-21",
     "close": 4093
    },
    {
     "date": "2026-08-24",
     "close": 4090
    },
    {
     "date": "2026-08-25",
     "close": 4119
    },
    {
     "date": "2026-08-26",
     "close": 4038.1
    },
    {
     "date": "2026-08-27",
     "close": 4027
    },
    {
     "date": "2026-08-28",
     "close": 4045.8
    },
    {
     "date": "2026-08-31",
     "close": 4044.9
    },
    {
     "date": "2026-09-01",
     "close": 3980.1
    },
    {
     "date": "2026-09-02",
     "close": 3981
    },
    {
     "date": "2026-09-03",
     "close": 3975
    },
    {
     "date": "2026-09-04",
     "close": 3964.1
    },
    {
     "date": "2026-09-07",
     "close": 3999
    },
    {
     "date": "2026-09-08",
     "close": 3946.1
    },
    {
     "date": "2026-09-09",
     "close": 3922.6
    },
    {
     "date": "2026-09-10",
     "close": 3955
    },
    {
     "date": "2026-09-11",
     "close": 3930.7
    },
    {
     "date": "2026-09-15",
     "close": 3850.7
    },
    {
     "date": "2026-09-16",
     "close": 3807.7
    },
    {
     "date": "2026-09-17",
     "close": 3836.2
    },
    {
     "date": "2026-09-18",
     "close": 3885
    },
    {
     "date": "2026-09-21",
     "close": 3904.8
    },
    {
     "date": "2026-09-22",
     "close": 3866.4
    },
    {
     "date": "2026-09-23",
     "close": 3929.9
    },
    {
     "date": "2026-09-24",
     "close": 3858.4
    },
    {
     "date": "2026-09-25",
     "close": 3876.2
    },
    {
     "date": "2026-09-28",
     "close": 3766.4
    },
    {
     "date": "2026-09-29",
     "close": 3749.1
    },
    {
     "date": "2026-09-30",
     "close": 3760
    },
    {
     "date": "2026-10-01",
     "close": 3693.4
    },
    {
     "date": "2026-10-05",
     "close": 3750
    },
    {
     "date": "2026-10-06",
     "close": 3770
    },
    {
     "date": "2026-10-07",
     "close": 3701.5
    },
    {
     "date": "2026-10-08",
     "close": 3625.1
    },
    {
     "date": "2026-10-09",
     "close": 3703.3
    },
    {
     "date": "2026-10-12",
     "close": 3627.5
    },
    {
     "date": "2026-10-13",
     "close": 3675
    },
    {
     "date": "2026-10-14",
     "close": 3642
    },
    {
     "date": "2026-10-15",
     "close": 3632
    },
    {
     "date": "2026-10-16",
     "close": 3627.1
    },
    {
     "date": "2026-10-19",
     "close": 3661.9
    },
    {
     "date": "2026-10-21",
     "close": 3636
    }
   ],
   "sector": "Industrials",
   "industry": "Engineering & Construction"
  },
  "M&M": {
   "price": 2864.1,
   "prevClose": 2907,
   "change": -42.9,
   "changePct": -1.48,
   "dayHigh": 2873,
   "dayLow": 2818.2,
   "high52": 3839.9,
   "low52": 2744.3,
   "volume": 1756091,
   "longName": "Mahindra & Mahindra Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 3175.3
    },
    {
     "date": "2026-07-23",
     "close": 3229.7
    },
    {
     "date": "2026-07-24",
     "close": 3161.4
    },
    {
     "date": "2026-07-27",
     "close": 3238.6
    },
    {
     "date": "2026-07-28",
     "close": 3271.2
    },
    {
     "date": "2026-07-29",
     "close": 3221.8
    },
    {
     "date": "2026-07-30",
     "close": 3283.7
    },
    {
     "date": "2026-07-31",
     "close": 3398.5
    },
    {
     "date": "2026-08-03",
     "close": 3428.6
    },
    {
     "date": "2026-08-04",
     "close": 3433
    },
    {
     "date": "2026-08-05",
     "close": 3455.4
    },
    {
     "date": "2026-08-06",
     "close": 3406
    },
    {
     "date": "2026-08-07",
     "close": 3502
    },
    {
     "date": "2026-08-10",
     "close": 3517
    },
    {
     "date": "2026-08-11",
     "close": 3460.1
    },
    {
     "date": "2026-08-12",
     "close": 3403.6
    },
    {
     "date": "2026-08-13",
     "close": 3428.2
    },
    {
     "date": "2026-08-14",
     "close": 3428.3
    },
    {
     "date": "2026-08-17",
     "close": 3390.4
    },
    {
     "date": "2026-08-18",
     "close": 3421.5
    },
    {
     "date": "2026-08-19",
     "close": 3415
    },
    {
     "date": "2026-08-20",
     "close": 3424.8
    },
    {
     "date": "2026-08-21",
     "close": 3412.2
    },
    {
     "date": "2026-08-24",
     "close": 3414.1
    },
    {
     "date": "2026-08-25",
     "close": 3443
    },
    {
     "date": "2026-08-26",
     "close": 3398.2
    },
    {
     "date": "2026-08-27",
     "close": 3330
    },
    {
     "date": "2026-08-28",
     "close": 3334
    },
    {
     "date": "2026-08-31",
     "close": 3282
    },
    {
     "date": "2026-09-01",
     "close": 3259
    },
    {
     "date": "2026-09-02",
     "close": 3190
    },
    {
     "date": "2026-09-03",
     "close": 3150
    },
    {
     "date": "2026-09-04",
     "close": 3170
    },
    {
     "date": "2026-09-07",
     "close": 3160
    },
    {
     "date": "2026-09-08",
     "close": 3160
    },
    {
     "date": "2026-09-09",
     "close": 3150
    },
    {
     "date": "2026-09-10",
     "close": 3123.8
    },
    {
     "date": "2026-09-11",
     "close": 3107
    },
    {
     "date": "2026-09-15",
     "close": 3029.5
    },
    {
     "date": "2026-09-16",
     "close": 3070
    },
    {
     "date": "2026-09-17",
     "close": 3076.5
    },
    {
     "date": "2026-09-18",
     "close": 3052
    },
    {
     "date": "2026-09-21",
     "close": 3055.3
    },
    {
     "date": "2026-09-22",
     "close": 3044.5
    },
    {
     "date": "2026-09-23",
     "close": 3035
    },
    {
     "date": "2026-09-24",
     "close": 2982.7
    },
    {
     "date": "2026-09-25",
     "close": 3035
    },
    {
     "date": "2026-09-28",
     "close": 2995
    },
    {
     "date": "2026-09-29",
     "close": 2947.8
    },
    {
     "date": "2026-09-30",
     "close": 2950
    },
    {
     "date": "2026-10-01",
     "close": 2860
    },
    {
     "date": "2026-10-05",
     "close": 2857.6
    },
    {
     "date": "2026-10-06",
     "close": 2855
    },
    {
     "date": "2026-10-07",
     "close": 2800
    },
    {
     "date": "2026-10-08",
     "close": 2751.2
    },
    {
     "date": "2026-10-09",
     "close": 2796.2
    },
    {
     "date": "2026-10-12",
     "close": 2813
    },
    {
     "date": "2026-10-13",
     "close": 2864.4
    },
    {
     "date": "2026-10-14",
     "close": 2793.7
    },
    {
     "date": "2026-10-15",
     "close": 2861.7
    },
    {
     "date": "2026-10-16",
     "close": 2920.9
    },
    {
     "date": "2026-10-19",
     "close": 2907
    },
    {
     "date": "2026-10-21",
     "close": 2889
    }
   ],
   "sector": "Consumer Cyclical",
   "industry": "Auto Manufacturers"
  },
  "MARUTI": {
   "price": 11170,
   "prevClose": 11475,
   "change": -305,
   "changePct": -2.66,
   "dayHigh": 11208,
   "dayLow": 10985,
   "high52": 17370,
   "low52": 10985,
   "volume": 407458,
   "longName": "Maruti Suzuki India Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 13545
    },
    {
     "date": "2026-07-23",
     "close": 13403
    },
    {
     "date": "2026-07-24",
     "close": 13442
    },
    {
     "date": "2026-07-27",
     "close": 13730
    },
    {
     "date": "2026-07-28",
     "close": 13802
    },
    {
     "date": "2026-07-29",
     "close": 13948
    },
    {
     "date": "2026-07-30",
     "close": 14188
    },
    {
     "date": "2026-07-31",
     "close": 14234
    },
    {
     "date": "2026-08-03",
     "close": 14150
    },
    {
     "date": "2026-08-04",
     "close": 14168
    },
    {
     "date": "2026-08-05",
     "close": 14190
    },
    {
     "date": "2026-08-06",
     "close": 14080
    },
    {
     "date": "2026-08-07",
     "close": 14037
    },
    {
     "date": "2026-08-10",
     "close": 14097
    },
    {
     "date": "2026-08-11",
     "close": 13990
    },
    {
     "date": "2026-08-12",
     "close": 13875
    },
    {
     "date": "2026-08-13",
     "close": 13905
    },
    {
     "date": "2026-08-14",
     "close": 13834
    },
    {
     "date": "2026-08-17",
     "close": 13760
    },
    {
     "date": "2026-08-18",
     "close": 13691
    },
    {
     "date": "2026-08-19",
     "close": 13690
    },
    {
     "date": "2026-08-20",
     "close": 13809
    },
    {
     "date": "2026-08-21",
     "close": 13565
    },
    {
     "date": "2026-08-24",
     "close": 13620
    },
    {
     "date": "2026-08-25",
     "close": 13678
    },
    {
     "date": "2026-08-26",
     "close": 13520
    },
    {
     "date": "2026-08-27",
     "close": 13440
    },
    {
     "date": "2026-08-28",
     "close": 13376
    },
    {
     "date": "2026-08-31",
     "close": 13547
    },
    {
     "date": "2026-09-01",
     "close": 12950
    },
    {
     "date": "2026-09-02",
     "close": 12849
    },
    {
     "date": "2026-09-03",
     "close": 12857
    },
    {
     "date": "2026-09-04",
     "close": 12694
    },
    {
     "date": "2026-09-07",
     "close": 12760
    },
    {
     "date": "2026-09-08",
     "close": 12641
    },
    {
     "date": "2026-09-09",
     "close": 12618
    },
    {
     "date": "2026-09-10",
     "close": 12590
    },
    {
     "date": "2026-09-11",
     "close": 12400
    },
    {
     "date": "2026-09-15",
     "close": 12231
    },
    {
     "date": "2026-09-16",
     "close": 12166
    },
    {
     "date": "2026-09-17",
     "close": 12338
    },
    {
     "date": "2026-09-18",
     "close": 12103
    },
    {
     "date": "2026-09-21",
     "close": 12153
    },
    {
     "date": "2026-09-22",
     "close": 12190
    },
    {
     "date": "2026-09-23",
     "close": 12230
    },
    {
     "date": "2026-09-24",
     "close": 11990
    },
    {
     "date": "2026-09-25",
     "close": 12065
    },
    {
     "date": "2026-09-28",
     "close": 12008
    },
    {
     "date": "2026-09-29",
     "close": 11877
    },
    {
     "date": "2026-09-30",
     "close": 11967
    },
    {
     "date": "2026-10-01",
     "close": 11386
    },
    {
     "date": "2026-10-05",
     "close": 11532
    },
    {
     "date": "2026-10-06",
     "close": 11625
    },
    {
     "date": "2026-10-07",
     "close": 11450
    },
    {
     "date": "2026-10-08",
     "close": 11228
    },
    {
     "date": "2026-10-09",
     "close": 11420
    },
    {
     "date": "2026-10-12",
     "close": 11315
    },
    {
     "date": "2026-10-13",
     "close": 11245
    },
    {
     "date": "2026-10-14",
     "close": 11178
    },
    {
     "date": "2026-10-15",
     "close": 11445
    },
    {
     "date": "2026-10-16",
     "close": 11489
    },
    {
     "date": "2026-10-19",
     "close": 11475
    },
    {
     "date": "2026-10-21",
     "close": 11200
    }
   ],
   "sector": "Consumer Cyclical",
   "industry": "Auto Manufacturers"
  },
  "NESTLEIND": {
   "price": 1189.9,
   "prevClose": 1242.7,
   "change": -52.8,
   "changePct": -4.25,
   "dayHigh": 1210,
   "dayLow": 1181.3,
   "high52": 1553,
   "low52": 1159.4,
   "volume": 1993076,
   "longName": "Nestlé India Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1493.6
    },
    {
     "date": "2026-07-23",
     "close": 1447.9
    },
    {
     "date": "2026-07-24",
     "close": 1443.5
    },
    {
     "date": "2026-07-27",
     "close": 1446.1
    },
    {
     "date": "2026-07-28",
     "close": 1491.8
    },
    {
     "date": "2026-07-29",
     "close": 1503.3
    },
    {
     "date": "2026-07-30",
     "close": 1520.7
    },
    {
     "date": "2026-07-31",
     "close": 1509.6
    },
    {
     "date": "2026-08-03",
     "close": 1530
    },
    {
     "date": "2026-08-04",
     "close": 1520
    },
    {
     "date": "2026-08-05",
     "close": 1520
    },
    {
     "date": "2026-08-06",
     "close": 1535
    },
    {
     "date": "2026-08-07",
     "close": 1540
    },
    {
     "date": "2026-08-10",
     "close": 1528.6
    },
    {
     "date": "2026-08-11",
     "close": 1493.2
    },
    {
     "date": "2026-08-12",
     "close": 1507
    },
    {
     "date": "2026-08-13",
     "close": 1506.9
    },
    {
     "date": "2026-08-14",
     "close": 1499.1
    },
    {
     "date": "2026-08-17",
     "close": 1470
    },
    {
     "date": "2026-08-18",
     "close": 1462.5
    },
    {
     "date": "2026-08-19",
     "close": 1465
    },
    {
     "date": "2026-08-20",
     "close": 1458
    },
    {
     "date": "2026-08-21",
     "close": 1477.1
    },
    {
     "date": "2026-08-24",
     "close": 1471.3
    },
    {
     "date": "2026-08-25",
     "close": 1479
    },
    {
     "date": "2026-08-26",
     "close": 1451.5
    },
    {
     "date": "2026-08-27",
     "close": 1450
    },
    {
     "date": "2026-08-28",
     "close": 1454.6
    },
    {
     "date": "2026-08-31",
     "close": 1496.5
    },
    {
     "date": "2026-09-01",
     "close": 1438.2
    },
    {
     "date": "2026-09-02",
     "close": 1425
    },
    {
     "date": "2026-09-03",
     "close": 1416
    },
    {
     "date": "2026-09-04",
     "close": 1410.5
    },
    {
     "date": "2026-09-07",
     "close": 1398
    },
    {
     "date": "2026-09-08",
     "close": 1400.5
    },
    {
     "date": "2026-09-09",
     "close": 1393
    },
    {
     "date": "2026-09-10",
     "close": 1386.2
    },
    {
     "date": "2026-09-11",
     "close": 1383.3
    },
    {
     "date": "2026-09-15",
     "close": 1362
    },
    {
     "date": "2026-09-16",
     "close": 1384.5
    },
    {
     "date": "2026-09-17",
     "close": 1370.6
    },
    {
     "date": "2026-09-18",
     "close": 1372.4
    },
    {
     "date": "2026-09-21",
     "close": 1385
    },
    {
     "date": "2026-09-22",
     "close": 1363.9
    },
    {
     "date": "2026-09-23",
     "close": 1387.2
    },
    {
     "date": "2026-09-24",
     "close": 1351
    },
    {
     "date": "2026-09-25",
     "close": 1362.6
    },
    {
     "date": "2026-09-28",
     "close": 1346
    },
    {
     "date": "2026-09-29",
     "close": 1345.7
    },
    {
     "date": "2026-09-30",
     "close": 1310
    },
    {
     "date": "2026-10-01",
     "close": 1307.7
    },
    {
     "date": "2026-10-05",
     "close": 1297.1
    },
    {
     "date": "2026-10-06",
     "close": 1341.4
    },
    {
     "date": "2026-10-07",
     "close": 1324
    },
    {
     "date": "2026-10-08",
     "close": 1319
    },
    {
     "date": "2026-10-09",
     "close": 1333
    },
    {
     "date": "2026-10-12",
     "close": 1324.7
    },
    {
     "date": "2026-10-13",
     "close": 1334
    },
    {
     "date": "2026-10-14",
     "close": 1383.2
    },
    {
     "date": "2026-10-15",
     "close": 1275.8
    },
    {
     "date": "2026-10-16",
     "close": 1265.5
    },
    {
     "date": "2026-10-19",
     "close": 1242.7
    },
    {
     "date": "2026-10-21",
     "close": 1223.9
    }
   ],
   "sector": "Consumer Defensive",
   "industry": "Packaged Foods"
  },
  "NHPC": {
   "price": 72.38,
   "prevClose": 70.7,
   "change": 1.68,
   "changePct": 2.38,
   "dayHigh": 72.74,
   "dayLow": 71.7,
   "high52": 87.29,
   "low52": 70.25,
   "volume": 7046188,
   "longName": "NHPC Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 80.28
    },
    {
     "date": "2026-07-23",
     "close": 80.25
    },
    {
     "date": "2026-07-24",
     "close": 79.39
    },
    {
     "date": "2026-07-27",
     "close": 79.72
    },
    {
     "date": "2026-07-28",
     "close": 78.28
    },
    {
     "date": "2026-07-29",
     "close": 77.9
    },
    {
     "date": "2026-07-30",
     "close": 78.07
    },
    {
     "date": "2026-07-31",
     "close": 78.73
    },
    {
     "date": "2026-08-03",
     "close": 79.25
    },
    {
     "date": "2026-08-04",
     "close": 80.5
    },
    {
     "date": "2026-08-05",
     "close": 78.6
    },
    {
     "date": "2026-08-06",
     "close": 77.5
    },
    {
     "date": "2026-08-07",
     "close": 76.92
    },
    {
     "date": "2026-08-10",
     "close": 77.2
    },
    {
     "date": "2026-08-11",
     "close": 76.95
    },
    {
     "date": "2026-08-12",
     "close": 76.85
    },
    {
     "date": "2026-08-13",
     "close": 77.5
    },
    {
     "date": "2026-08-14",
     "close": 76.9
    },
    {
     "date": "2026-08-17",
     "close": 76.6
    },
    {
     "date": "2026-08-18",
     "close": 76.73
    },
    {
     "date": "2026-08-19",
     "close": 76.17
    },
    {
     "date": "2026-08-20",
     "close": 76.35
    },
    {
     "date": "2026-08-21",
     "close": 76.15
    },
    {
     "date": "2026-08-24",
     "close": 76.65
    },
    {
     "date": "2026-08-25",
     "close": 76.62
    },
    {
     "date": "2026-08-26",
     "close": 76.24
    },
    {
     "date": "2026-08-27",
     "close": 76.55
    },
    {
     "date": "2026-08-28",
     "close": 74.82
    },
    {
     "date": "2026-08-31",
     "close": 76.72
    },
    {
     "date": "2026-09-01",
     "close": 76.3
    },
    {
     "date": "2026-09-02",
     "close": 75.65
    },
    {
     "date": "2026-09-03",
     "close": 76.45
    },
    {
     "date": "2026-09-04",
     "close": 76.25
    },
    {
     "date": "2026-09-07",
     "close": 76
    },
    {
     "date": "2026-09-08",
     "close": 75.9
    },
    {
     "date": "2026-09-09",
     "close": 76.69
    },
    {
     "date": "2026-09-10",
     "close": 76.35
    },
    {
     "date": "2026-09-11",
     "close": 76.38
    },
    {
     "date": "2026-09-15",
     "close": 76.04
    },
    {
     "date": "2026-09-16",
     "close": 75.41
    },
    {
     "date": "2026-09-17",
     "close": 75.2
    },
    {
     "date": "2026-09-18",
     "close": 76.95
    },
    {
     "date": "2026-09-21",
     "close": 75.8
    },
    {
     "date": "2026-09-22",
     "close": 76.01
    },
    {
     "date": "2026-09-23",
     "close": 76.74
    },
    {
     "date": "2026-09-24",
     "close": 76.25
    },
    {
     "date": "2026-09-25",
     "close": 76
    },
    {
     "date": "2026-09-28",
     "close": 74.5
    },
    {
     "date": "2026-09-29",
     "close": 73.32
    },
    {
     "date": "2026-09-30",
     "close": 72.81
    },
    {
     "date": "2026-10-01",
     "close": 71.75
    },
    {
     "date": "2026-10-05",
     "close": 72
    },
    {
     "date": "2026-10-06",
     "close": 73.11
    },
    {
     "date": "2026-10-07",
     "close": 72.5
    },
    {
     "date": "2026-10-08",
     "close": 71.65
    },
    {
     "date": "2026-10-09",
     "close": 72.99
    },
    {
     "date": "2026-10-12",
     "close": 73.4
    },
    {
     "date": "2026-10-13",
     "close": 73.49
    },
    {
     "date": "2026-10-14",
     "close": 73.72
    },
    {
     "date": "2026-10-15",
     "close": 72.7
    },
    {
     "date": "2026-10-16",
     "close": 71.44
    },
    {
     "date": "2026-10-19",
     "close": 70.7
    },
    {
     "date": "2026-10-21",
     "close": 72.65
    }
   ],
   "sector": "Utilities",
   "industry": "Utilities—Renewable"
  },
  "NTPC": {
   "price": 302.6,
   "prevClose": 309,
   "change": -6.4,
   "changePct": -2.07,
   "dayHigh": 302.8,
   "dayLow": 297.55,
   "high52": 414.4,
   "low52": 297.55,
   "volume": 7540012,
   "longName": "NTPC Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 350.5
    },
    {
     "date": "2026-07-23",
     "close": 348.6
    },
    {
     "date": "2026-07-24",
     "close": 347.2
    },
    {
     "date": "2026-07-27",
     "close": 350.8
    },
    {
     "date": "2026-07-28",
     "close": 343.75
    },
    {
     "date": "2026-07-29",
     "close": 343.5
    },
    {
     "date": "2026-07-30",
     "close": 344.85
    },
    {
     "date": "2026-07-31",
     "close": 347.25
    },
    {
     "date": "2026-08-03",
     "close": 350.9
    },
    {
     "date": "2026-08-04",
     "close": 343.65
    },
    {
     "date": "2026-08-05",
     "close": 349.9
    },
    {
     "date": "2026-08-06",
     "close": 345
    },
    {
     "date": "2026-08-07",
     "close": 342.5
    },
    {
     "date": "2026-08-10",
     "close": 340.45
    },
    {
     "date": "2026-08-11",
     "close": 338.45
    },
    {
     "date": "2026-08-12",
     "close": 339.45
    },
    {
     "date": "2026-08-13",
     "close": 344.25
    },
    {
     "date": "2026-08-14",
     "close": 340
    },
    {
     "date": "2026-08-17",
     "close": 337
    },
    {
     "date": "2026-08-18",
     "close": 337.1
    },
    {
     "date": "2026-08-19",
     "close": 336.55
    },
    {
     "date": "2026-08-20",
     "close": 337.5
    },
    {
     "date": "2026-08-21",
     "close": 340
    },
    {
     "date": "2026-08-24",
     "close": 339.5
    },
    {
     "date": "2026-08-25",
     "close": 339.85
    },
    {
     "date": "2026-08-26",
     "close": 334.6
    },
    {
     "date": "2026-08-27",
     "close": 330.9
    },
    {
     "date": "2026-08-28",
     "close": 330.05
    },
    {
     "date": "2026-08-31",
     "close": 327.4
    },
    {
     "date": "2026-09-01",
     "close": 327.5
    },
    {
     "date": "2026-09-02",
     "close": 330
    },
    {
     "date": "2026-09-03",
     "close": 330.9
    },
    {
     "date": "2026-09-04",
     "close": 332.5
    },
    {
     "date": "2026-09-07",
     "close": 332
    },
    {
     "date": "2026-09-08",
     "close": 330.8
    },
    {
     "date": "2026-09-09",
     "close": 334.5
    },
    {
     "date": "2026-09-10",
     "close": 335
    },
    {
     "date": "2026-09-11",
     "close": 333.4
    },
    {
     "date": "2026-09-15",
     "close": 329.5
    },
    {
     "date": "2026-09-16",
     "close": 327
    },
    {
     "date": "2026-09-17",
     "close": 329.6
    },
    {
     "date": "2026-09-18",
     "close": 323.65
    },
    {
     "date": "2026-09-21",
     "close": 326.4
    },
    {
     "date": "2026-09-22",
     "close": 327.8
    },
    {
     "date": "2026-09-23",
     "close": 326
    },
    {
     "date": "2026-09-24",
     "close": 326.6
    },
    {
     "date": "2026-09-25",
     "close": 326.6
    },
    {
     "date": "2026-09-28",
     "close": 321.1
    },
    {
     "date": "2026-09-29",
     "close": 323.5
    },
    {
     "date": "2026-09-30",
     "close": 322.75
    },
    {
     "date": "2026-10-01",
     "close": 315.1
    },
    {
     "date": "2026-10-05",
     "close": 321.8
    },
    {
     "date": "2026-10-06",
     "close": 321.45
    },
    {
     "date": "2026-10-07",
     "close": 316.75
    },
    {
     "date": "2026-10-08",
     "close": 309.7
    },
    {
     "date": "2026-10-09",
     "close": 312
    },
    {
     "date": "2026-10-12",
     "close": 310
    },
    {
     "date": "2026-10-13",
     "close": 311
    },
    {
     "date": "2026-10-14",
     "close": 313.7
    },
    {
     "date": "2026-10-15",
     "close": 314.65
    },
    {
     "date": "2026-10-16",
     "close": 315.15
    },
    {
     "date": "2026-10-19",
     "close": 309
    },
    {
     "date": "2026-10-21",
     "close": 303
    }
   ],
   "sector": "Utilities",
   "industry": "Utilities—Regulated Electric"
  },
  "ONGC": {
   "price": 225,
   "prevClose": 225,
   "change": 0,
   "changePct": 0,
   "dayHigh": 226.2,
   "dayLow": 224,
   "high52": 307.5,
   "low52": 218.53,
   "volume": 9713001,
   "longName": "Oil and Natural Gas Corporation Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 251.9
    },
    {
     "date": "2026-07-23",
     "close": 252.37
    },
    {
     "date": "2026-07-24",
     "close": 248.76
    },
    {
     "date": "2026-07-27",
     "close": 238.56
    },
    {
     "date": "2026-07-28",
     "close": 238.91
    },
    {
     "date": "2026-07-29",
     "close": 238.31
    },
    {
     "date": "2026-07-30",
     "close": 241.59
    },
    {
     "date": "2026-07-31",
     "close": 242.53
    },
    {
     "date": "2026-08-03",
     "close": 242
    },
    {
     "date": "2026-08-04",
     "close": 242
    },
    {
     "date": "2026-08-05",
     "close": 240.2
    },
    {
     "date": "2026-08-06",
     "close": 237.8
    },
    {
     "date": "2026-08-07",
     "close": 238.85
    },
    {
     "date": "2026-08-10",
     "close": 239.84
    },
    {
     "date": "2026-08-11",
     "close": 239.45
    },
    {
     "date": "2026-08-12",
     "close": 239.05
    },
    {
     "date": "2026-08-13",
     "close": 239.9
    },
    {
     "date": "2026-08-14",
     "close": 236.4
    },
    {
     "date": "2026-08-17",
     "close": 238.49
    },
    {
     "date": "2026-08-18",
     "close": 239.5
    },
    {
     "date": "2026-08-19",
     "close": 238
    },
    {
     "date": "2026-08-20",
     "close": 238.5
    },
    {
     "date": "2026-08-21",
     "close": 236.4
    },
    {
     "date": "2026-08-24",
     "close": 236.55
    },
    {
     "date": "2026-08-25",
     "close": 234
    },
    {
     "date": "2026-08-26",
     "close": 232.21
    },
    {
     "date": "2026-08-27",
     "close": 232
    },
    {
     "date": "2026-08-28",
     "close": 232.25
    },
    {
     "date": "2026-08-31",
     "close": 231.8
    },
    {
     "date": "2026-09-01",
     "close": 236.45
    },
    {
     "date": "2026-09-02",
     "close": 237.5
    },
    {
     "date": "2026-09-03",
     "close": 236
    },
    {
     "date": "2026-09-04",
     "close": 234.65
    },
    {
     "date": "2026-09-07",
     "close": 233.7
    },
    {
     "date": "2026-09-08",
     "close": 236
    },
    {
     "date": "2026-09-09",
     "close": 234.02
    },
    {
     "date": "2026-09-10",
     "close": 237.27
    },
    {
     "date": "2026-09-11",
     "close": 232.5
    },
    {
     "date": "2026-09-15",
     "close": 235.95
    },
    {
     "date": "2026-09-16",
     "close": 236.8
    },
    {
     "date": "2026-09-17",
     "close": 232.43
    },
    {
     "date": "2026-09-18",
     "close": 232.8
    },
    {
     "date": "2026-09-21",
     "close": 235.63
    },
    {
     "date": "2026-09-22",
     "close": 236.13
    },
    {
     "date": "2026-09-23",
     "close": 236.9
    },
    {
     "date": "2026-09-24",
     "close": 239
    },
    {
     "date": "2026-09-25",
     "close": 235.86
    },
    {
     "date": "2026-09-28",
     "close": 230
    },
    {
     "date": "2026-09-29",
     "close": 230
    },
    {
     "date": "2026-09-30",
     "close": 225.8
    },
    {
     "date": "2026-10-01",
     "close": 222.37
    },
    {
     "date": "2026-10-05",
     "close": 224.9
    },
    {
     "date": "2026-10-06",
     "close": 224.2
    },
    {
     "date": "2026-10-07",
     "close": 221.88
    },
    {
     "date": "2026-10-08",
     "close": 219.8
    },
    {
     "date": "2026-10-09",
     "close": 221.27
    },
    {
     "date": "2026-10-12",
     "close": 220
    },
    {
     "date": "2026-10-13",
     "close": 222.65
    },
    {
     "date": "2026-10-14",
     "close": 225.5
    },
    {
     "date": "2026-10-15",
     "close": 224.64
    },
    {
     "date": "2026-10-16",
     "close": 222
    },
    {
     "date": "2026-10-19",
     "close": 225
    },
    {
     "date": "2026-10-21",
     "close": 225.62
    }
   ],
   "sector": "Energy",
   "industry": "Oil & Gas Integrated"
  },
  "POWERGRID": {
   "price": 248.4,
   "prevClose": 250.35,
   "change": -1.95,
   "changePct": -0.78,
   "dayHigh": 249.35,
   "dayLow": 244.65,
   "high52": 324.95,
   "low52": 244.65,
   "volume": 7028569,
   "longName": "Power Grid Corporation of India Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 289.3
    },
    {
     "date": "2026-07-23",
     "close": 289.8
    },
    {
     "date": "2026-07-24",
     "close": 288.2
    },
    {
     "date": "2026-07-27",
     "close": 288.85
    },
    {
     "date": "2026-07-28",
     "close": 285.3
    },
    {
     "date": "2026-07-29",
     "close": 282.85
    },
    {
     "date": "2026-07-30",
     "close": 285.7
    },
    {
     "date": "2026-07-31",
     "close": 284.25
    },
    {
     "date": "2026-08-03",
     "close": 287
    },
    {
     "date": "2026-08-04",
     "close": 283.4
    },
    {
     "date": "2026-08-05",
     "close": 281.75
    },
    {
     "date": "2026-08-06",
     "close": 270.75
    },
    {
     "date": "2026-08-07",
     "close": 271.6
    },
    {
     "date": "2026-08-10",
     "close": 270.1
    },
    {
     "date": "2026-08-11",
     "close": 267.95
    },
    {
     "date": "2026-08-12",
     "close": 269.45
    },
    {
     "date": "2026-08-13",
     "close": 266.6
    },
    {
     "date": "2026-08-14",
     "close": 266.05
    },
    {
     "date": "2026-08-17",
     "close": 266.15
    },
    {
     "date": "2026-08-18",
     "close": 268
    },
    {
     "date": "2026-08-19",
     "close": 263.5
    },
    {
     "date": "2026-08-20",
     "close": 264.8
    },
    {
     "date": "2026-08-21",
     "close": 272.4
    },
    {
     "date": "2026-08-24",
     "close": 271.4
    },
    {
     "date": "2026-08-25",
     "close": 271
    },
    {
     "date": "2026-08-26",
     "close": 265.2
    },
    {
     "date": "2026-08-27",
     "close": 264.9
    },
    {
     "date": "2026-08-28",
     "close": 266.05
    },
    {
     "date": "2026-08-31",
     "close": 263.55
    },
    {
     "date": "2026-09-01",
     "close": 264.55
    },
    {
     "date": "2026-09-02",
     "close": 266.8
    },
    {
     "date": "2026-09-03",
     "close": 265.6
    },
    {
     "date": "2026-09-04",
     "close": 266
    },
    {
     "date": "2026-09-07",
     "close": 266.45
    },
    {
     "date": "2026-09-08",
     "close": 265.75
    },
    {
     "date": "2026-09-09",
     "close": 265.85
    },
    {
     "date": "2026-09-10",
     "close": 271.75
    },
    {
     "date": "2026-09-11",
     "close": 269.1
    },
    {
     "date": "2026-09-15",
     "close": 262.8
    },
    {
     "date": "2026-09-16",
     "close": 262.8
    },
    {
     "date": "2026-09-17",
     "close": 263.75
    },
    {
     "date": "2026-09-18",
     "close": 270.3
    },
    {
     "date": "2026-09-21",
     "close": 266.1
    },
    {
     "date": "2026-09-22",
     "close": 265.95
    },
    {
     "date": "2026-09-23",
     "close": 270.2
    },
    {
     "date": "2026-09-24",
     "close": 266.4
    },
    {
     "date": "2026-09-25",
     "close": 269.5
    },
    {
     "date": "2026-09-28",
     "close": 261.85
    },
    {
     "date": "2026-09-29",
     "close": 261.5
    },
    {
     "date": "2026-09-30",
     "close": 260.5
    },
    {
     "date": "2026-10-01",
     "close": 254.55
    },
    {
     "date": "2026-10-05",
     "close": 257
    },
    {
     "date": "2026-10-06",
     "close": 257.2
    },
    {
     "date": "2026-10-07",
     "close": 253.05
    },
    {
     "date": "2026-10-08",
     "close": 244.65
    },
    {
     "date": "2026-10-09",
     "close": 249.15
    },
    {
     "date": "2026-10-12",
     "close": 249
    },
    {
     "date": "2026-10-13",
     "close": 250.5
    },
    {
     "date": "2026-10-14",
     "close": 248.95
    },
    {
     "date": "2026-10-15",
     "close": 249.85
    },
    {
     "date": "2026-10-16",
     "close": 250.45
    },
    {
     "date": "2026-10-19",
     "close": 250.35
    },
    {
     "date": "2026-10-21",
     "close": 252.15
    }
   ],
   "sector": "Utilities",
   "industry": "Utilities—Regulated Electric"
  },
  "RELIANCE": {
   "price": 1184.5,
   "prevClose": 1202,
   "change": -17.5,
   "changePct": -1.46,
   "dayHigh": 1208,
   "dayLow": 1184.5,
   "high52": 1611.8,
   "low52": 1152.2,
   "volume": 14931109,
   "longName": "Reliance Industries Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1288.6
    },
    {
     "date": "2026-07-23",
     "close": 1272.2
    },
    {
     "date": "2026-07-24",
     "close": 1278
    },
    {
     "date": "2026-07-27",
     "close": 1280
    },
    {
     "date": "2026-07-28",
     "close": 1267.7
    },
    {
     "date": "2026-07-29",
     "close": 1275.9
    },
    {
     "date": "2026-07-30",
     "close": 1292.9
    },
    {
     "date": "2026-07-31",
     "close": 1307.8
    },
    {
     "date": "2026-08-03",
     "close": 1319
    },
    {
     "date": "2026-08-04",
     "close": 1290.9
    },
    {
     "date": "2026-08-05",
     "close": 1280
    },
    {
     "date": "2026-08-06",
     "close": 1325
    },
    {
     "date": "2026-08-07",
     "close": 1334.8
    },
    {
     "date": "2026-08-10",
     "close": 1327.3
    },
    {
     "date": "2026-08-11",
     "close": 1323.9
    },
    {
     "date": "2026-08-12",
     "close": 1329
    },
    {
     "date": "2026-08-13",
     "close": 1317
    },
    {
     "date": "2026-08-14",
     "close": 1310
    },
    {
     "date": "2026-08-17",
     "close": 1316
    },
    {
     "date": "2026-08-18",
     "close": 1322
    },
    {
     "date": "2026-08-19",
     "close": 1311
    },
    {
     "date": "2026-08-20",
     "close": 1313.2
    },
    {
     "date": "2026-08-21",
     "close": 1316
    },
    {
     "date": "2026-08-24",
     "close": 1309.8
    },
    {
     "date": "2026-08-25",
     "close": 1317
    },
    {
     "date": "2026-08-26",
     "close": 1298
    },
    {
     "date": "2026-08-27",
     "close": 1282.2
    },
    {
     "date": "2026-08-28",
     "close": 1287
    },
    {
     "date": "2026-08-31",
     "close": 1277
    },
    {
     "date": "2026-09-01",
     "close": 1309
    },
    {
     "date": "2026-09-02",
     "close": 1313.1
    },
    {
     "date": "2026-09-03",
     "close": 1302.5
    },
    {
     "date": "2026-09-04",
     "close": 1322
    },
    {
     "date": "2026-09-07",
     "close": 1309.5
    },
    {
     "date": "2026-09-08",
     "close": 1294.9
    },
    {
     "date": "2026-09-09",
     "close": 1279
    },
    {
     "date": "2026-09-10",
     "close": 1274
    },
    {
     "date": "2026-09-11",
     "close": 1257.5
    },
    {
     "date": "2026-09-15",
     "close": 1235.3
    },
    {
     "date": "2026-09-16",
     "close": 1240
    },
    {
     "date": "2026-09-17",
     "close": 1243.9
    },
    {
     "date": "2026-09-18",
     "close": 1226.4
    },
    {
     "date": "2026-09-21",
     "close": 1247.4
    },
    {
     "date": "2026-09-22",
     "close": 1240.4
    },
    {
     "date": "2026-09-23",
     "close": 1248
    },
    {
     "date": "2026-09-24",
     "close": 1219.2
    },
    {
     "date": "2026-09-25",
     "close": 1226
    },
    {
     "date": "2026-09-28",
     "close": 1197.6
    },
    {
     "date": "2026-09-29",
     "close": 1182
    },
    {
     "date": "2026-09-30",
     "close": 1187
    },
    {
     "date": "2026-10-01",
     "close": 1167.7
    },
    {
     "date": "2026-10-05",
     "close": 1186.4
    },
    {
     "date": "2026-10-06",
     "close": 1218
    },
    {
     "date": "2026-10-07",
     "close": 1207.7
    },
    {
     "date": "2026-10-08",
     "close": 1178
    },
    {
     "date": "2026-10-09",
     "close": 1170.3
    },
    {
     "date": "2026-10-12",
     "close": 1158.9
    },
    {
     "date": "2026-10-13",
     "close": 1166.7
    },
    {
     "date": "2026-10-14",
     "close": 1174.6
    },
    {
     "date": "2026-10-15",
     "close": 1215
    },
    {
     "date": "2026-10-16",
     "close": 1211.2
    },
    {
     "date": "2026-10-19",
     "close": 1202
    },
    {
     "date": "2026-10-21",
     "close": 1209
    }
   ],
   "sector": "Energy",
   "industry": "Oil & Gas Refining & Marketing"
  },
  "SBIN": {
   "price": 970,
   "prevClose": 973.7,
   "change": -3.7,
   "changePct": -0.38,
   "dayHigh": 970.9,
   "dayLow": 950.05,
   "high52": 1234.7,
   "low52": 900.95,
   "volume": 5755456,
   "longName": "State Bank of India",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1025
    },
    {
     "date": "2026-07-23",
     "close": 1012.6
    },
    {
     "date": "2026-07-24",
     "close": 1015
    },
    {
     "date": "2026-07-27",
     "close": 1020.6
    },
    {
     "date": "2026-07-28",
     "close": 1013.2
    },
    {
     "date": "2026-07-29",
     "close": 1013.7
    },
    {
     "date": "2026-07-30",
     "close": 1025.3
    },
    {
     "date": "2026-07-31",
     "close": 1027.4
    },
    {
     "date": "2026-08-03",
     "close": 1045
    },
    {
     "date": "2026-08-04",
     "close": 1042.7
    },
    {
     "date": "2026-08-05",
     "close": 1055
    },
    {
     "date": "2026-08-06",
     "close": 1085
    },
    {
     "date": "2026-08-07",
     "close": 1097.2
    },
    {
     "date": "2026-08-10",
     "close": 1071
    },
    {
     "date": "2026-08-11",
     "close": 1066
    },
    {
     "date": "2026-08-12",
     "close": 1082
    },
    {
     "date": "2026-08-13",
     "close": 1083
    },
    {
     "date": "2026-08-14",
     "close": 1067.7
    },
    {
     "date": "2026-08-17",
     "close": 1061.2
    },
    {
     "date": "2026-08-18",
     "close": 1053
    },
    {
     "date": "2026-08-19",
     "close": 1048.6
    },
    {
     "date": "2026-08-20",
     "close": 1048
    },
    {
     "date": "2026-08-21",
     "close": 1048.7
    },
    {
     "date": "2026-08-24",
     "close": 1039.5
    },
    {
     "date": "2026-08-25",
     "close": 1048
    },
    {
     "date": "2026-08-26",
     "close": 1052
    },
    {
     "date": "2026-08-27",
     "close": 1042.9
    },
    {
     "date": "2026-08-28",
     "close": 1047.5
    },
    {
     "date": "2026-08-31",
     "close": 1060
    },
    {
     "date": "2026-09-01",
     "close": 1034.5
    },
    {
     "date": "2026-09-02",
     "close": 1020.9
    },
    {
     "date": "2026-09-03",
     "close": 1023.4
    },
    {
     "date": "2026-09-04",
     "close": 1016.1
    },
    {
     "date": "2026-09-07",
     "close": 1005.9
    },
    {
     "date": "2026-09-08",
     "close": 1008
    },
    {
     "date": "2026-09-09",
     "close": 1000.5
    },
    {
     "date": "2026-09-10",
     "close": 1009.7
    },
    {
     "date": "2026-09-11",
     "close": 995.7
    },
    {
     "date": "2026-09-15",
     "close": 968
    },
    {
     "date": "2026-09-16",
     "close": 991.4
    },
    {
     "date": "2026-09-17",
     "close": 988.7
    },
    {
     "date": "2026-09-18",
     "close": 996.2
    },
    {
     "date": "2026-09-21",
     "close": 996
    },
    {
     "date": "2026-09-22",
     "close": 987
    },
    {
     "date": "2026-09-23",
     "close": 994.1
    },
    {
     "date": "2026-09-24",
     "close": 978.5
    },
    {
     "date": "2026-09-25",
     "close": 983
    },
    {
     "date": "2026-09-28",
     "close": 962
    },
    {
     "date": "2026-09-29",
     "close": 964.7
    },
    {
     "date": "2026-09-30",
     "close": 959.5
    },
    {
     "date": "2026-10-01",
     "close": 954.1
    },
    {
     "date": "2026-10-05",
     "close": 958
    },
    {
     "date": "2026-10-06",
     "close": 958.75
    },
    {
     "date": "2026-10-07",
     "close": 954
    },
    {
     "date": "2026-10-08",
     "close": 940
    },
    {
     "date": "2026-10-09",
     "close": 959.1
    },
    {
     "date": "2026-10-12",
     "close": 941
    },
    {
     "date": "2026-10-13",
     "close": 957
    },
    {
     "date": "2026-10-14",
     "close": 954.9
    },
    {
     "date": "2026-10-15",
     "close": 960
    },
    {
     "date": "2026-10-16",
     "close": 962.6
    },
    {
     "date": "2026-10-19",
     "close": 973.7
    },
    {
     "date": "2026-10-21",
     "close": 963
    }
   ],
   "sector": "Financial Services",
   "industry": "Banks—Regional"
  },
  "SHRIRAMFIN": {
   "price": 900.9,
   "prevClose": 926.5,
   "change": -25.6,
   "changePct": -2.76,
   "dayHigh": 905.6,
   "dayLow": 885,
   "high52": 1153.7,
   "low52": 695.25,
   "volume": 4312212,
   "longName": "Shriram Finance Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1058.8
    },
    {
     "date": "2026-07-23",
     "close": 1025.8
    },
    {
     "date": "2026-07-24",
     "close": 1005.1
    },
    {
     "date": "2026-07-27",
     "close": 1038.2
    },
    {
     "date": "2026-07-28",
     "close": 1040.9
    },
    {
     "date": "2026-07-29",
     "close": 1044.7
    },
    {
     "date": "2026-07-30",
     "close": 1027.2
    },
    {
     "date": "2026-07-31",
     "close": 1046.7
    },
    {
     "date": "2026-08-03",
     "close": 1090.2
    },
    {
     "date": "2026-08-04",
     "close": 1087.3
    },
    {
     "date": "2026-08-05",
     "close": 1122.4
    },
    {
     "date": "2026-08-06",
     "close": 1141
    },
    {
     "date": "2026-08-07",
     "close": 1115
    },
    {
     "date": "2026-08-10",
     "close": 1137.8
    },
    {
     "date": "2026-08-11",
     "close": 1129.9
    },
    {
     "date": "2026-08-12",
     "close": 1117.2
    },
    {
     "date": "2026-08-13",
     "close": 1132.3
    },
    {
     "date": "2026-08-14",
     "close": 1122
    },
    {
     "date": "2026-08-17",
     "close": 1122
    },
    {
     "date": "2026-08-18",
     "close": 1108.4
    },
    {
     "date": "2026-08-19",
     "close": 1106
    },
    {
     "date": "2026-08-20",
     "close": 1128.2
    },
    {
     "date": "2026-08-21",
     "close": 1130
    },
    {
     "date": "2026-08-24",
     "close": 1119
    },
    {
     "date": "2026-08-25",
     "close": 1138.5
    },
    {
     "date": "2026-08-26",
     "close": 1117.5
    },
    {
     "date": "2026-08-27",
     "close": 1101
    },
    {
     "date": "2026-08-28",
     "close": 1086.9
    },
    {
     "date": "2026-08-31",
     "close": 1109.9
    },
    {
     "date": "2026-09-01",
     "close": 1059.1
    },
    {
     "date": "2026-09-02",
     "close": 1047
    },
    {
     "date": "2026-09-03",
     "close": 1044.2
    },
    {
     "date": "2026-09-04",
     "close": 1041
    },
    {
     "date": "2026-09-07",
     "close": 1037
    },
    {
     "date": "2026-09-08",
     "close": 1029
    },
    {
     "date": "2026-09-09",
     "close": 1029
    },
    {
     "date": "2026-09-10",
     "close": 1038
    },
    {
     "date": "2026-09-11",
     "close": 1028.6
    },
    {
     "date": "2026-09-15",
     "close": 979.8
    },
    {
     "date": "2026-09-16",
     "close": 979
    },
    {
     "date": "2026-09-17",
     "close": 995
    },
    {
     "date": "2026-09-18",
     "close": 1010
    },
    {
     "date": "2026-09-21",
     "close": 1011.8
    },
    {
     "date": "2026-09-22",
     "close": 1006
    },
    {
     "date": "2026-09-23",
     "close": 1010.8
    },
    {
     "date": "2026-09-24",
     "close": 990
    },
    {
     "date": "2026-09-25",
     "close": 994.1
    },
    {
     "date": "2026-09-28",
     "close": 976.3
    },
    {
     "date": "2026-09-29",
     "close": 971.5
    },
    {
     "date": "2026-09-30",
     "close": 982.7
    },
    {
     "date": "2026-10-01",
     "close": 945
    },
    {
     "date": "2026-10-05",
     "close": 971.4
    },
    {
     "date": "2026-10-06",
     "close": 965.05
    },
    {
     "date": "2026-10-07",
     "close": 948
    },
    {
     "date": "2026-10-08",
     "close": 917.25
    },
    {
     "date": "2026-10-09",
     "close": 940.45
    },
    {
     "date": "2026-10-12",
     "close": 929.4
    },
    {
     "date": "2026-10-13",
     "close": 988
    },
    {
     "date": "2026-10-14",
     "close": 950
    },
    {
     "date": "2026-10-15",
     "close": 943.8
    },
    {
     "date": "2026-10-16",
     "close": 939.95
    },
    {
     "date": "2026-10-19",
     "close": 926.5
    },
    {
     "date": "2026-10-21",
     "close": 904.95
    }
   ],
   "sector": "Financial Services",
   "industry": "Credit Services"
  },
  "SOLARINDS": {
   "price": 19010,
   "prevClose": 19803,
   "change": -793,
   "changePct": -4,
   "dayHigh": 19130,
   "dayLow": 18569,
   "high52": 22700,
   "low52": 11646,
   "volume": 136643,
   "longName": "Solar Industries India Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 18856
    },
    {
     "date": "2026-07-23",
     "close": 18621
    },
    {
     "date": "2026-07-24",
     "close": 18494
    },
    {
     "date": "2026-07-27",
     "close": 18628
    },
    {
     "date": "2026-07-28",
     "close": 18244
    },
    {
     "date": "2026-07-29",
     "close": 18080
    },
    {
     "date": "2026-07-30",
     "close": 18053
    },
    {
     "date": "2026-07-31",
     "close": 18391
    },
    {
     "date": "2026-08-03",
     "close": 18659
    },
    {
     "date": "2026-08-04",
     "close": 18700
    },
    {
     "date": "2026-08-05",
     "close": 18400
    },
    {
     "date": "2026-08-06",
     "close": 18496
    },
    {
     "date": "2026-08-07",
     "close": 18650
    },
    {
     "date": "2026-08-10",
     "close": 18820
    },
    {
     "date": "2026-08-11",
     "close": 18770
    },
    {
     "date": "2026-08-12",
     "close": 18730
    },
    {
     "date": "2026-08-13",
     "close": 20324
    },
    {
     "date": "2026-08-14",
     "close": 19969
    },
    {
     "date": "2026-08-17",
     "close": 20000
    },
    {
     "date": "2026-08-18",
     "close": 20280
    },
    {
     "date": "2026-08-19",
     "close": 19721
    },
    {
     "date": "2026-08-20",
     "close": 19760
    },
    {
     "date": "2026-08-21",
     "close": 19900
    },
    {
     "date": "2026-08-24",
     "close": 19925
    },
    {
     "date": "2026-08-25",
     "close": 19800
    },
    {
     "date": "2026-08-26",
     "close": 20097
    },
    {
     "date": "2026-08-27",
     "close": 20580
    },
    {
     "date": "2026-08-28",
     "close": 20400
    },
    {
     "date": "2026-08-31",
     "close": 20108
    },
    {
     "date": "2026-09-01",
     "close": 20060
    },
    {
     "date": "2026-09-02",
     "close": 20600
    },
    {
     "date": "2026-09-03",
     "close": 21500
    },
    {
     "date": "2026-09-04",
     "close": 21445
    },
    {
     "date": "2026-09-07",
     "close": 21950
    },
    {
     "date": "2026-09-08",
     "close": 22455
    },
    {
     "date": "2026-09-09",
     "close": 22355
    },
    {
     "date": "2026-09-10",
     "close": 22370
    },
    {
     "date": "2026-09-11",
     "close": 22290
    },
    {
     "date": "2026-09-15",
     "close": 19250
    },
    {
     "date": "2026-09-16",
     "close": 18900
    },
    {
     "date": "2026-09-17",
     "close": 18815
    },
    {
     "date": "2026-09-18",
     "close": 18555
    },
    {
     "date": "2026-09-21",
     "close": 19265
    },
    {
     "date": "2026-09-22",
     "close": 19890
    },
    {
     "date": "2026-09-23",
     "close": 19730
    },
    {
     "date": "2026-09-24",
     "close": 19480
    },
    {
     "date": "2026-09-25",
     "close": 19745
    },
    {
     "date": "2026-09-28",
     "close": 19150
    },
    {
     "date": "2026-09-29",
     "close": 18650
    },
    {
     "date": "2026-09-30",
     "close": 19700
    },
    {
     "date": "2026-10-01",
     "close": 19400
    },
    {
     "date": "2026-10-05",
     "close": 19540
    },
    {
     "date": "2026-10-06",
     "close": 20071
    },
    {
     "date": "2026-10-07",
     "close": 20050
    },
    {
     "date": "2026-10-08",
     "close": 19870
    },
    {
     "date": "2026-10-09",
     "close": 20000
    },
    {
     "date": "2026-10-12",
     "close": 20334
    },
    {
     "date": "2026-10-13",
     "close": 20087
    },
    {
     "date": "2026-10-14",
     "close": 20170
    },
    {
     "date": "2026-10-15",
     "close": 19866
    },
    {
     "date": "2026-10-16",
     "close": 20011
    },
    {
     "date": "2026-10-19",
     "close": 19803
    },
    {
     "date": "2026-10-21",
     "close": 19259
    }
   ],
   "sector": "Basic Materials",
   "industry": "Specialty Chemicals"
  },
  "SOUTHBANK": {
   "price": 55.75,
   "prevClose": 54.26,
   "change": 1.49,
   "changePct": 2.75,
   "dayHigh": 56.23,
   "dayLow": 54.02,
   "high52": 56.25,
   "low52": 33.38,
   "volume": 25751133,
   "longName": "The South Indian Bank Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 48
    },
    {
     "date": "2026-07-23",
     "close": 47.5
    },
    {
     "date": "2026-07-24",
     "close": 46.52
    },
    {
     "date": "2026-07-27",
     "close": 47.9
    },
    {
     "date": "2026-07-28",
     "close": 47.13
    },
    {
     "date": "2026-07-29",
     "close": 46.49
    },
    {
     "date": "2026-07-30",
     "close": 46.89
    },
    {
     "date": "2026-07-31",
     "close": 46.7
    },
    {
     "date": "2026-08-03",
     "close": 47.07
    },
    {
     "date": "2026-08-04",
     "close": 46.86
    },
    {
     "date": "2026-08-05",
     "close": 46.92
    },
    {
     "date": "2026-08-06",
     "close": 47.43
    },
    {
     "date": "2026-08-07",
     "close": 47.17
    },
    {
     "date": "2026-08-10",
     "close": 46
    },
    {
     "date": "2026-08-11",
     "close": 45.81
    },
    {
     "date": "2026-08-12",
     "close": 46.22
    },
    {
     "date": "2026-08-13",
     "close": 45.66
    },
    {
     "date": "2026-08-14",
     "close": 45.74
    },
    {
     "date": "2026-08-17",
     "close": 45.22
    },
    {
     "date": "2026-08-18",
     "close": 45.09
    },
    {
     "date": "2026-08-19",
     "close": 45
    },
    {
     "date": "2026-08-20",
     "close": 45.16
    },
    {
     "date": "2026-08-21",
     "close": 44.97
    },
    {
     "date": "2026-08-24",
     "close": 45.16
    },
    {
     "date": "2026-08-25",
     "close": 45.35
    },
    {
     "date": "2026-08-26",
     "close": 46.32
    },
    {
     "date": "2026-08-27",
     "close": 45.73
    },
    {
     "date": "2026-08-28",
     "close": 45.37
    },
    {
     "date": "2026-08-31",
     "close": 45.66
    },
    {
     "date": "2026-09-01",
     "close": 45.91
    },
    {
     "date": "2026-09-02",
     "close": 45.74
    },
    {
     "date": "2026-09-03",
     "close": 47.7
    },
    {
     "date": "2026-09-04",
     "close": 47.29
    },
    {
     "date": "2026-09-07",
     "close": 46.54
    },
    {
     "date": "2026-09-08",
     "close": 46.82
    },
    {
     "date": "2026-09-09",
     "close": 46.41
    },
    {
     "date": "2026-09-10",
     "close": 46.08
    },
    {
     "date": "2026-09-11",
     "close": 46.18
    },
    {
     "date": "2026-09-15",
     "close": 45
    },
    {
     "date": "2026-09-16",
     "close": 45.19
    },
    {
     "date": "2026-09-17",
     "close": 45.88
    },
    {
     "date": "2026-09-18",
     "close": 46.07
    },
    {
     "date": "2026-09-21",
     "close": 45.52
    },
    {
     "date": "2026-09-22",
     "close": 45.23
    },
    {
     "date": "2026-09-23",
     "close": 47.08
    },
    {
     "date": "2026-09-24",
     "close": 49.9
    },
    {
     "date": "2026-09-25",
     "close": 49.95
    },
    {
     "date": "2026-09-28",
     "close": 48.64
    },
    {
     "date": "2026-09-29",
     "close": 48.71
    },
    {
     "date": "2026-09-30",
     "close": 48.24
    },
    {
     "date": "2026-10-01",
     "close": 47.44
    },
    {
     "date": "2026-10-05",
     "close": 48.54
    },
    {
     "date": "2026-10-06",
     "close": 47.23
    },
    {
     "date": "2026-10-07",
     "close": 47.47
    },
    {
     "date": "2026-10-08",
     "close": 46.39
    },
    {
     "date": "2026-10-09",
     "close": 47.91
    },
    {
     "date": "2026-10-12",
     "close": 49.01
    },
    {
     "date": "2026-10-13",
     "close": 49.13
    },
    {
     "date": "2026-10-14",
     "close": 49.64
    },
    {
     "date": "2026-10-15",
     "close": 51.48
    },
    {
     "date": "2026-10-16",
     "close": 51.45
    },
    {
     "date": "2026-10-19",
     "close": 54.26
    },
    {
     "date": "2026-10-21",
     "close": 54.97
    }
   ],
   "sector": "Financial Services",
   "industry": "Banks—Regional"
  },
  "SUNPHARMA": {
   "price": 1758,
   "prevClose": 1743,
   "change": 15,
   "changePct": 0.86,
   "dayHigh": 1758,
   "dayLow": 1719.1,
   "high52": 2046.9,
   "low52": 1583.7,
   "volume": 1778495,
   "longName": "Sun Pharmaceutical Industries Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 1943
    },
    {
     "date": "2026-07-23",
     "close": 1954
    },
    {
     "date": "2026-07-24",
     "close": 1941.1
    },
    {
     "date": "2026-07-27",
     "close": 1973.7
    },
    {
     "date": "2026-07-28",
     "close": 1976.7
    },
    {
     "date": "2026-07-29",
     "close": 1989.9
    },
    {
     "date": "2026-07-30",
     "close": 2001.1
    },
    {
     "date": "2026-07-31",
     "close": 1990.5
    },
    {
     "date": "2026-08-03",
     "close": 1963.5
    },
    {
     "date": "2026-08-04",
     "close": 1964
    },
    {
     "date": "2026-08-05",
     "close": 1940
    },
    {
     "date": "2026-08-06",
     "close": 1951
    },
    {
     "date": "2026-08-07",
     "close": 1945
    },
    {
     "date": "2026-08-10",
     "close": 1944.4
    },
    {
     "date": "2026-08-11",
     "close": 1942
    },
    {
     "date": "2026-08-12",
     "close": 1944
    },
    {
     "date": "2026-08-13",
     "close": 1932
    },
    {
     "date": "2026-08-14",
     "close": 1930
    },
    {
     "date": "2026-08-17",
     "close": 1882
    },
    {
     "date": "2026-08-18",
     "close": 1875.1
    },
    {
     "date": "2026-08-19",
     "close": 1900
    },
    {
     "date": "2026-08-20",
     "close": 1904
    },
    {
     "date": "2026-08-21",
     "close": 1902.4
    },
    {
     "date": "2026-08-24",
     "close": 1910
    },
    {
     "date": "2026-08-25",
     "close": 1922
    },
    {
     "date": "2026-08-26",
     "close": 1899.5
    },
    {
     "date": "2026-08-27",
     "close": 1913.3
    },
    {
     "date": "2026-08-28",
     "close": 1920
    },
    {
     "date": "2026-08-31",
     "close": 1984.8
    },
    {
     "date": "2026-09-01",
     "close": 1929
    },
    {
     "date": "2026-09-02",
     "close": 1931.7
    },
    {
     "date": "2026-09-03",
     "close": 1916
    },
    {
     "date": "2026-09-04",
     "close": 1899
    },
    {
     "date": "2026-09-07",
     "close": 1895
    },
    {
     "date": "2026-09-08",
     "close": 1885.9
    },
    {
     "date": "2026-09-09",
     "close": 1864.9
    },
    {
     "date": "2026-09-10",
     "close": 1861
    },
    {
     "date": "2026-09-11",
     "close": 1840
    },
    {
     "date": "2026-09-15",
     "close": 1835
    },
    {
     "date": "2026-09-16",
     "close": 1853.5
    },
    {
     "date": "2026-09-17",
     "close": 1867.3
    },
    {
     "date": "2026-09-18",
     "close": 1837.3
    },
    {
     "date": "2026-09-21",
     "close": 1868.9
    },
    {
     "date": "2026-09-22",
     "close": 1846.4
    },
    {
     "date": "2026-09-23",
     "close": 1865
    },
    {
     "date": "2026-09-24",
     "close": 1849.9
    },
    {
     "date": "2026-09-25",
     "close": 1852.2
    },
    {
     "date": "2026-09-28",
     "close": 1838
    },
    {
     "date": "2026-09-29",
     "close": 1865
    },
    {
     "date": "2026-09-30",
     "close": 1816.6
    },
    {
     "date": "2026-10-01",
     "close": 1801
    },
    {
     "date": "2026-10-05",
     "close": 1779.7
    },
    {
     "date": "2026-10-06",
     "close": 1804.1
    },
    {
     "date": "2026-10-07",
     "close": 1781
    },
    {
     "date": "2026-10-08",
     "close": 1759.8
    },
    {
     "date": "2026-10-09",
     "close": 1760
    },
    {
     "date": "2026-10-12",
     "close": 1760
    },
    {
     "date": "2026-10-13",
     "close": 1770.7
    },
    {
     "date": "2026-10-14",
     "close": 1746.4
    },
    {
     "date": "2026-10-15",
     "close": 1764
    },
    {
     "date": "2026-10-16",
     "close": 1758.8
    },
    {
     "date": "2026-10-19",
     "close": 1743
    },
    {
     "date": "2026-10-21",
     "close": 1745.1
    }
   ],
   "sector": "Healthcare",
   "industry": "Drug Manufacturers—Specialty & Generic"
  },
  "SUZLON": {
   "price": 38.57,
   "prevClose": 40.38,
   "change": -1.81,
   "changePct": -4.48,
   "dayHigh": 39.23,
   "dayLow": 38.26,
   "high52": 61.5,
   "low52": 36.31,
   "volume": 51295632,
   "longName": "Suzlon Energy Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 53.01
    },
    {
     "date": "2026-07-23",
     "close": 52.39
    },
    {
     "date": "2026-07-24",
     "close": 52.28
    },
    {
     "date": "2026-07-27",
     "close": 53.15
    },
    {
     "date": "2026-07-28",
     "close": 48.02
    },
    {
     "date": "2026-07-29",
     "close": 47.45
    },
    {
     "date": "2026-07-30",
     "close": 47.4
    },
    {
     "date": "2026-07-31",
     "close": 48.01
    },
    {
     "date": "2026-08-03",
     "close": 48.1
    },
    {
     "date": "2026-08-04",
     "close": 48.01
    },
    {
     "date": "2026-08-05",
     "close": 48.15
    },
    {
     "date": "2026-08-06",
     "close": 48.1
    },
    {
     "date": "2026-08-07",
     "close": 48.15
    },
    {
     "date": "2026-08-10",
     "close": 47.5
    },
    {
     "date": "2026-08-11",
     "close": 47.5
    },
    {
     "date": "2026-08-12",
     "close": 47.35
    },
    {
     "date": "2026-08-13",
     "close": 47.61
    },
    {
     "date": "2026-08-14",
     "close": 47.1
    },
    {
     "date": "2026-08-17",
     "close": 49
    },
    {
     "date": "2026-08-18",
     "close": 47.78
    },
    {
     "date": "2026-08-19",
     "close": 46.77
    },
    {
     "date": "2026-08-20",
     "close": 47
    },
    {
     "date": "2026-08-21",
     "close": 46.71
    },
    {
     "date": "2026-08-24",
     "close": 47.05
    },
    {
     "date": "2026-08-25",
     "close": 46.75
    },
    {
     "date": "2026-08-26",
     "close": 46.94
    },
    {
     "date": "2026-08-27",
     "close": 46.81
    },
    {
     "date": "2026-08-28",
     "close": 46.79
    },
    {
     "date": "2026-08-31",
     "close": 47.52
    },
    {
     "date": "2026-09-01",
     "close": 46.5
    },
    {
     "date": "2026-09-02",
     "close": 45.46
    },
    {
     "date": "2026-09-03",
     "close": 46.03
    },
    {
     "date": "2026-09-04",
     "close": 45.35
    },
    {
     "date": "2026-09-07",
     "close": 45.55
    },
    {
     "date": "2026-09-08",
     "close": 45.5
    },
    {
     "date": "2026-09-09",
     "close": 45.45
    },
    {
     "date": "2026-09-10",
     "close": 44.22
    },
    {
     "date": "2026-09-11",
     "close": 44.12
    },
    {
     "date": "2026-09-15",
     "close": 42.9
    },
    {
     "date": "2026-09-16",
     "close": 42.15
    },
    {
     "date": "2026-09-17",
     "close": 42.54
    },
    {
     "date": "2026-09-18",
     "close": 43.14
    },
    {
     "date": "2026-09-21",
     "close": 43.34
    },
    {
     "date": "2026-09-22",
     "close": 43
    },
    {
     "date": "2026-09-23",
     "close": 42.39
    },
    {
     "date": "2026-09-24",
     "close": 40.74
    },
    {
     "date": "2026-09-25",
     "close": 40.8
    },
    {
     "date": "2026-09-28",
     "close": 39.66
    },
    {
     "date": "2026-09-29",
     "close": 39.5
    },
    {
     "date": "2026-09-30",
     "close": 39.49
    },
    {
     "date": "2026-10-01",
     "close": 38.91
    },
    {
     "date": "2026-10-05",
     "close": 38.92
    },
    {
     "date": "2026-10-06",
     "close": 39.16
    },
    {
     "date": "2026-10-07",
     "close": 38.34
    },
    {
     "date": "2026-10-08",
     "close": 36.43
    },
    {
     "date": "2026-10-09",
     "close": 37.6
    },
    {
     "date": "2026-10-12",
     "close": 39.57
    },
    {
     "date": "2026-10-13",
     "close": 40.19
    },
    {
     "date": "2026-10-14",
     "close": 40.8
    },
    {
     "date": "2026-10-15",
     "close": 40.95
    },
    {
     "date": "2026-10-16",
     "close": 42
    },
    {
     "date": "2026-10-19",
     "close": 40.38
    },
    {
     "date": "2026-10-21",
     "close": 39.4
    }
   ],
   "sector": "Industrials",
   "industry": "Specialty Industrial Machinery"
  },
  "TATASTEEL": {
   "price": 172.33,
   "prevClose": 174.04,
   "change": -1.71,
   "changePct": -0.98,
   "dayHigh": 172.33,
   "dayLow": 168.1,
   "high52": 224.4,
   "low52": 160.06,
   "volume": 16692588,
   "longName": "Tata Steel Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 186.53
    },
    {
     "date": "2026-07-23",
     "close": 184.23
    },
    {
     "date": "2026-07-24",
     "close": 182.67
    },
    {
     "date": "2026-07-27",
     "close": 184.25
    },
    {
     "date": "2026-07-28",
     "close": 182.63
    },
    {
     "date": "2026-07-29",
     "close": 187.27
    },
    {
     "date": "2026-07-30",
     "close": 186.92
    },
    {
     "date": "2026-07-31",
     "close": 189.69
    },
    {
     "date": "2026-08-03",
     "close": 191
    },
    {
     "date": "2026-08-04",
     "close": 190.95
    },
    {
     "date": "2026-08-05",
     "close": 192.99
    },
    {
     "date": "2026-08-06",
     "close": 189.3
    },
    {
     "date": "2026-08-07",
     "close": 187.55
    },
    {
     "date": "2026-08-10",
     "close": 190.24
    },
    {
     "date": "2026-08-11",
     "close": 188.25
    },
    {
     "date": "2026-08-12",
     "close": 186.2
    },
    {
     "date": "2026-08-13",
     "close": 184.85
    },
    {
     "date": "2026-08-14",
     "close": 183.5
    },
    {
     "date": "2026-08-17",
     "close": 186
    },
    {
     "date": "2026-08-18",
     "close": 185.5
    },
    {
     "date": "2026-08-19",
     "close": 184
    },
    {
     "date": "2026-08-20",
     "close": 183.5
    },
    {
     "date": "2026-08-21",
     "close": 183
    },
    {
     "date": "2026-08-24",
     "close": 186.3
    },
    {
     "date": "2026-08-25",
     "close": 186.94
    },
    {
     "date": "2026-08-26",
     "close": 188.01
    },
    {
     "date": "2026-08-27",
     "close": 186.8
    },
    {
     "date": "2026-08-28",
     "close": 186.5
    },
    {
     "date": "2026-08-31",
     "close": 184.35
    },
    {
     "date": "2026-09-01",
     "close": 184.07
    },
    {
     "date": "2026-09-02",
     "close": 183.85
    },
    {
     "date": "2026-09-03",
     "close": 184.2
    },
    {
     "date": "2026-09-04",
     "close": 188.79
    },
    {
     "date": "2026-09-07",
     "close": 185.61
    },
    {
     "date": "2026-09-08",
     "close": 184.15
    },
    {
     "date": "2026-09-09",
     "close": 188.75
    },
    {
     "date": "2026-09-10",
     "close": 186.78
    },
    {
     "date": "2026-09-11",
     "close": 183
    },
    {
     "date": "2026-09-15",
     "close": 183.65
    },
    {
     "date": "2026-09-16",
     "close": 183
    },
    {
     "date": "2026-09-17",
     "close": 187.29
    },
    {
     "date": "2026-09-18",
     "close": 185.54
    },
    {
     "date": "2026-09-21",
     "close": 183.4
    },
    {
     "date": "2026-09-22",
     "close": 184.97
    },
    {
     "date": "2026-09-23",
     "close": 190.82
    },
    {
     "date": "2026-09-24",
     "close": 188.02
    },
    {
     "date": "2026-09-25",
     "close": 187.97
    },
    {
     "date": "2026-09-28",
     "close": 186.3
    },
    {
     "date": "2026-09-29",
     "close": 188
    },
    {
     "date": "2026-09-30",
     "close": 184.3
    },
    {
     "date": "2026-10-01",
     "close": 178
    },
    {
     "date": "2026-10-05",
     "close": 178.14
    },
    {
     "date": "2026-10-06",
     "close": 178.69
    },
    {
     "date": "2026-10-07",
     "close": 175.64
    },
    {
     "date": "2026-10-08",
     "close": 171.96
    },
    {
     "date": "2026-10-09",
     "close": 173.8
    },
    {
     "date": "2026-10-12",
     "close": 172.24
    },
    {
     "date": "2026-10-13",
     "close": 175
    },
    {
     "date": "2026-10-14",
     "close": 174.49
    },
    {
     "date": "2026-10-15",
     "close": 176.4
    },
    {
     "date": "2026-10-16",
     "close": 175.5
    },
    {
     "date": "2026-10-19",
     "close": 174.04
    },
    {
     "date": "2026-10-21",
     "close": 172.45
    }
   ],
   "sector": "Basic Materials",
   "industry": "Steel"
  },
  "TCS": {
   "price": 2506.9,
   "prevClose": 2460.9,
   "change": 46,
   "changePct": 1.87,
   "dayHigh": 2533,
   "dayLow": 2479,
   "high52": 3350,
   "low52": 1976.8,
   "volume": 4174647,
   "longName": "Tata Consultancy Services Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 2208.3
    },
    {
     "date": "2026-07-23",
     "close": 2242.9
    },
    {
     "date": "2026-07-24",
     "close": 2254.3
    },
    {
     "date": "2026-07-27",
     "close": 2295.6
    },
    {
     "date": "2026-07-28",
     "close": 2398
    },
    {
     "date": "2026-07-29",
     "close": 2446.6
    },
    {
     "date": "2026-07-30",
     "close": 2431.8
    },
    {
     "date": "2026-07-31",
     "close": 2365.6
    },
    {
     "date": "2026-08-03",
     "close": 2473.7
    },
    {
     "date": "2026-08-04",
     "close": 2460
    },
    {
     "date": "2026-08-05",
     "close": 2413
    },
    {
     "date": "2026-08-06",
     "close": 2373
    },
    {
     "date": "2026-08-07",
     "close": 2452.7
    },
    {
     "date": "2026-08-10",
     "close": 2425.7
    },
    {
     "date": "2026-08-11",
     "close": 2445.7
    },
    {
     "date": "2026-08-12",
     "close": 2349.7
    },
    {
     "date": "2026-08-13",
     "close": 2375
    },
    {
     "date": "2026-08-14",
     "close": 2361
    },
    {
     "date": "2026-08-17",
     "close": 2313.2
    },
    {
     "date": "2026-08-18",
     "close": 2280
    },
    {
     "date": "2026-08-19",
     "close": 2289
    },
    {
     "date": "2026-08-20",
     "close": 2298
    },
    {
     "date": "2026-08-21",
     "close": 2302
    },
    {
     "date": "2026-08-24",
     "close": 2284.1
    },
    {
     "date": "2026-08-25",
     "close": 2296.2
    },
    {
     "date": "2026-08-26",
     "close": 2270
    },
    {
     "date": "2026-08-27",
     "close": 2248.4
    },
    {
     "date": "2026-08-28",
     "close": 2342
    },
    {
     "date": "2026-08-31",
     "close": 2399.3
    },
    {
     "date": "2026-09-01",
     "close": 2369
    },
    {
     "date": "2026-09-02",
     "close": 2348
    },
    {
     "date": "2026-09-03",
     "close": 2320.1
    },
    {
     "date": "2026-09-04",
     "close": 2304
    },
    {
     "date": "2026-09-07",
     "close": 2270
    },
    {
     "date": "2026-09-08",
     "close": 2255.5
    },
    {
     "date": "2026-09-09",
     "close": 2208
    },
    {
     "date": "2026-09-10",
     "close": 2204.1
    },
    {
     "date": "2026-09-11",
     "close": 2200.8
    },
    {
     "date": "2026-09-15",
     "close": 2251
    },
    {
     "date": "2026-09-16",
     "close": 2188.8
    },
    {
     "date": "2026-09-17",
     "close": 2190
    },
    {
     "date": "2026-09-18",
     "close": 2105
    },
    {
     "date": "2026-09-21",
     "close": 2128.7
    },
    {
     "date": "2026-09-22",
     "close": 2105
    },
    {
     "date": "2026-09-23",
     "close": 2089.6
    },
    {
     "date": "2026-09-24",
     "close": 2087
    },
    {
     "date": "2026-09-25",
     "close": 2082
    },
    {
     "date": "2026-09-28",
     "close": 2070.7
    },
    {
     "date": "2026-09-29",
     "close": 2032.4
    },
    {
     "date": "2026-09-30",
     "close": 2050.6
    },
    {
     "date": "2026-10-01",
     "close": 2075
    },
    {
     "date": "2026-10-05",
     "close": 2114.4
    },
    {
     "date": "2026-10-06",
     "close": 2100
    },
    {
     "date": "2026-10-07",
     "close": 2080.3
    },
    {
     "date": "2026-10-08",
     "close": 2076
    },
    {
     "date": "2026-10-09",
     "close": 2156
    },
    {
     "date": "2026-10-12",
     "close": 2125
    },
    {
     "date": "2026-10-13",
     "close": 2269.3
    },
    {
     "date": "2026-10-14",
     "close": 2304.9
    },
    {
     "date": "2026-10-15",
     "close": 2350
    },
    {
     "date": "2026-10-16",
     "close": 2465
    },
    {
     "date": "2026-10-19",
     "close": 2460.9
    },
    {
     "date": "2026-10-21",
     "close": 2529
    }
   ],
   "sector": "Technology",
   "industry": "Information Technology Services"
  },
  "TITAN": {
   "price": 4350,
   "prevClose": 4424.2,
   "change": -74.2,
   "changePct": -1.68,
   "dayHigh": 4373.7,
   "dayLow": 4300.1,
   "high52": 5186.7,
   "low52": 3667.3,
   "volume": 426229,
   "longName": "Titan Company Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 4711.6
    },
    {
     "date": "2026-07-23",
     "close": 4697.3
    },
    {
     "date": "2026-07-24",
     "close": 4677
    },
    {
     "date": "2026-07-27",
     "close": 4740.1
    },
    {
     "date": "2026-07-28",
     "close": 4849.7
    },
    {
     "date": "2026-07-29",
     "close": 4850.2
    },
    {
     "date": "2026-07-30",
     "close": 4850
    },
    {
     "date": "2026-07-31",
     "close": 4875.2
    },
    {
     "date": "2026-08-03",
     "close": 5000
    },
    {
     "date": "2026-08-04",
     "close": 4935
    },
    {
     "date": "2026-08-05",
     "close": 4912.4
    },
    {
     "date": "2026-08-06",
     "close": 4998
    },
    {
     "date": "2026-08-07",
     "close": 4941
    },
    {
     "date": "2026-08-10",
     "close": 5090
    },
    {
     "date": "2026-08-11",
     "close": 5128
    },
    {
     "date": "2026-08-12",
     "close": 5099
    },
    {
     "date": "2026-08-13",
     "close": 5063.7
    },
    {
     "date": "2026-08-14",
     "close": 5056.2
    },
    {
     "date": "2026-08-17",
     "close": 5068.5
    },
    {
     "date": "2026-08-18",
     "close": 5048.6
    },
    {
     "date": "2026-08-19",
     "close": 5068
    },
    {
     "date": "2026-08-20",
     "close": 5068
    },
    {
     "date": "2026-08-21",
     "close": 5086.1
    },
    {
     "date": "2026-08-24",
     "close": 5079
    },
    {
     "date": "2026-08-25",
     "close": 5124.8
    },
    {
     "date": "2026-08-26",
     "close": 5100
    },
    {
     "date": "2026-08-27",
     "close": 5139.3
    },
    {
     "date": "2026-08-28",
     "close": 5169.2
    },
    {
     "date": "2026-08-31",
     "close": 5102.4
    },
    {
     "date": "2026-09-01",
     "close": 5050
    },
    {
     "date": "2026-09-02",
     "close": 5074
    },
    {
     "date": "2026-09-03",
     "close": 5027
    },
    {
     "date": "2026-09-04",
     "close": 5020
    },
    {
     "date": "2026-09-07",
     "close": 4995
    },
    {
     "date": "2026-09-08",
     "close": 4987
    },
    {
     "date": "2026-09-09",
     "close": 5005
    },
    {
     "date": "2026-09-10",
     "close": 5021
    },
    {
     "date": "2026-09-11",
     "close": 5009.5
    },
    {
     "date": "2026-09-15",
     "close": 4856
    },
    {
     "date": "2026-09-16",
     "close": 4908.5
    },
    {
     "date": "2026-09-17",
     "close": 4841
    },
    {
     "date": "2026-09-18",
     "close": 4798.5
    },
    {
     "date": "2026-09-21",
     "close": 4875
    },
    {
     "date": "2026-09-22",
     "close": 4928.5
    },
    {
     "date": "2026-09-23",
     "close": 4880
    },
    {
     "date": "2026-09-24",
     "close": 4832.5
    },
    {
     "date": "2026-09-25",
     "close": 4884
    },
    {
     "date": "2026-09-28",
     "close": 4819.5
    },
    {
     "date": "2026-09-29",
     "close": 4675
    },
    {
     "date": "2026-09-30",
     "close": 4587
    },
    {
     "date": "2026-10-01",
     "close": 4515.7
    },
    {
     "date": "2026-10-05",
     "close": 4580
    },
    {
     "date": "2026-10-06",
     "close": 4550
    },
    {
     "date": "2026-10-07",
     "close": 4377
    },
    {
     "date": "2026-10-08",
     "close": 4359.5
    },
    {
     "date": "2026-10-09",
     "close": 4410
    },
    {
     "date": "2026-10-12",
     "close": 4400
    },
    {
     "date": "2026-10-13",
     "close": 4487
    },
    {
     "date": "2026-10-14",
     "close": 4444
    },
    {
     "date": "2026-10-15",
     "close": 4455.8
    },
    {
     "date": "2026-10-16",
     "close": 4444.8
    },
    {
     "date": "2026-10-19",
     "close": 4424.2
    },
    {
     "date": "2026-10-21",
     "close": 4380.9
    }
   ],
   "sector": "Consumer Cyclical",
   "industry": "Luxury Goods"
  },
  "TORNTPHARM": {
   "price": 4615.3,
   "prevClose": 4558.7,
   "change": 56.6,
   "changePct": 1.24,
   "dayHigh": 4649.6,
   "dayLow": 4500.3,
   "high52": 5250,
   "low52": 3532.6,
   "volume": 207982,
   "longName": "Torrent Pharmaceuticals Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 5033.4
    },
    {
     "date": "2026-07-23",
     "close": 5065.2
    },
    {
     "date": "2026-07-24",
     "close": 4961.5
    },
    {
     "date": "2026-07-27",
     "close": 5019.5
    },
    {
     "date": "2026-07-28",
     "close": 4898.3
    },
    {
     "date": "2026-07-29",
     "close": 4878.5
    },
    {
     "date": "2026-07-30",
     "close": 4872.1
    },
    {
     "date": "2026-07-31",
     "close": 5122.8
    },
    {
     "date": "2026-08-03",
     "close": 5050
    },
    {
     "date": "2026-08-04",
     "close": 5030
    },
    {
     "date": "2026-08-05",
     "close": 5000
    },
    {
     "date": "2026-08-06",
     "close": 4956
    },
    {
     "date": "2026-08-07",
     "close": 4924
    },
    {
     "date": "2026-08-10",
     "close": 4924
    },
    {
     "date": "2026-08-11",
     "close": 4886
    },
    {
     "date": "2026-08-12",
     "close": 4893
    },
    {
     "date": "2026-08-13",
     "close": 4914.5
    },
    {
     "date": "2026-08-14",
     "close": 4833
    },
    {
     "date": "2026-08-17",
     "close": 4900
    },
    {
     "date": "2026-08-18",
     "close": 4971
    },
    {
     "date": "2026-08-19",
     "close": 5013
    },
    {
     "date": "2026-08-20",
     "close": 5005
    },
    {
     "date": "2026-08-21",
     "close": 4896.5
    },
    {
     "date": "2026-08-24",
     "close": 4886.5
    },
    {
     "date": "2026-08-25",
     "close": 4932
    },
    {
     "date": "2026-08-26",
     "close": 4890
    },
    {
     "date": "2026-08-27",
     "close": 4999
    },
    {
     "date": "2026-08-28",
     "close": 5050
    },
    {
     "date": "2026-08-31",
     "close": 5066
    },
    {
     "date": "2026-09-01",
     "close": 4965.5
    },
    {
     "date": "2026-09-02",
     "close": 5012
    },
    {
     "date": "2026-09-03",
     "close": 4905.5
    },
    {
     "date": "2026-09-04",
     "close": 4857
    },
    {
     "date": "2026-09-07",
     "close": 4914
    },
    {
     "date": "2026-09-08",
     "close": 4960
    },
    {
     "date": "2026-09-09",
     "close": 4930
    },
    {
     "date": "2026-09-10",
     "close": 4930
    },
    {
     "date": "2026-09-11",
     "close": 4965.5
    },
    {
     "date": "2026-09-15",
     "close": 4850
    },
    {
     "date": "2026-09-16",
     "close": 4812.5
    },
    {
     "date": "2026-09-17",
     "close": 4875
    },
    {
     "date": "2026-09-18",
     "close": 4840
    },
    {
     "date": "2026-09-21",
     "close": 4970
    },
    {
     "date": "2026-09-22",
     "close": 4935
    },
    {
     "date": "2026-09-23",
     "close": 4985
    },
    {
     "date": "2026-09-24",
     "close": 4928.5
    },
    {
     "date": "2026-09-25",
     "close": 4988.5
    },
    {
     "date": "2026-09-28",
     "close": 4869
    },
    {
     "date": "2026-09-29",
     "close": 4894
    },
    {
     "date": "2026-09-30",
     "close": 4800
    },
    {
     "date": "2026-10-01",
     "close": 4767.3
    },
    {
     "date": "2026-10-05",
     "close": 4772
    },
    {
     "date": "2026-10-06",
     "close": 4772
    },
    {
     "date": "2026-10-07",
     "close": 4716.2
    },
    {
     "date": "2026-10-08",
     "close": 4617.1
    },
    {
     "date": "2026-10-09",
     "close": 4656.9
    },
    {
     "date": "2026-10-12",
     "close": 4682
    },
    {
     "date": "2026-10-13",
     "close": 4642.9
    },
    {
     "date": "2026-10-14",
     "close": 4580
    },
    {
     "date": "2026-10-15",
     "close": 4584.1
    },
    {
     "date": "2026-10-16",
     "close": 4558.9
    },
    {
     "date": "2026-10-19",
     "close": 4558.7
    },
    {
     "date": "2026-10-21",
     "close": 4553.8
    }
   ],
   "sector": "Healthcare",
   "industry": "Drug Manufacturers—Specialty & Generic"
  },
  "TVSMOTOR": {
   "price": 3974,
   "prevClose": 4074,
   "change": -100,
   "changePct": -2.45,
   "dayHigh": 4006.6,
   "dayLow": 3915,
   "high52": 4484.5,
   "low52": 3228,
   "volume": 610895,
   "longName": "TVS Motor Company Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 3907.6
    },
    {
     "date": "2026-07-23",
     "close": 3919.8
    },
    {
     "date": "2026-07-24",
     "close": 3870.2
    },
    {
     "date": "2026-07-27",
     "close": 3876.4
    },
    {
     "date": "2026-07-28",
     "close": 3993.5
    },
    {
     "date": "2026-07-29",
     "close": 4075.6
    },
    {
     "date": "2026-07-30",
     "close": 4208.4
    },
    {
     "date": "2026-07-31",
     "close": 4313.1
    },
    {
     "date": "2026-08-03",
     "close": 4389
    },
    {
     "date": "2026-08-04",
     "close": 4360
    },
    {
     "date": "2026-08-05",
     "close": 4455.2
    },
    {
     "date": "2026-08-06",
     "close": 4375
    },
    {
     "date": "2026-08-07",
     "close": 4440.9
    },
    {
     "date": "2026-08-10",
     "close": 4466.2
    },
    {
     "date": "2026-08-11",
     "close": 4400
    },
    {
     "date": "2026-08-12",
     "close": 4375
    },
    {
     "date": "2026-08-13",
     "close": 4342.2
    },
    {
     "date": "2026-08-14",
     "close": 4307
    },
    {
     "date": "2026-08-17",
     "close": 4385.9
    },
    {
     "date": "2026-08-18",
     "close": 4356.8
    },
    {
     "date": "2026-08-19",
     "close": 4361.1
    },
    {
     "date": "2026-08-20",
     "close": 4390
    },
    {
     "date": "2026-08-21",
     "close": 4390
    },
    {
     "date": "2026-08-24",
     "close": 4363.5
    },
    {
     "date": "2026-08-25",
     "close": 4420
    },
    {
     "date": "2026-08-26",
     "close": 4464
    },
    {
     "date": "2026-08-27",
     "close": 4409.8
    },
    {
     "date": "2026-08-28",
     "close": 4304.2
    },
    {
     "date": "2026-08-31",
     "close": 4341.3
    },
    {
     "date": "2026-09-01",
     "close": 4203
    },
    {
     "date": "2026-09-02",
     "close": 4200
    },
    {
     "date": "2026-09-03",
     "close": 4200
    },
    {
     "date": "2026-09-04",
     "close": 4133.1
    },
    {
     "date": "2026-09-07",
     "close": 4132
    },
    {
     "date": "2026-09-08",
     "close": 4133.2
    },
    {
     "date": "2026-09-09",
     "close": 4151.1
    },
    {
     "date": "2026-09-10",
     "close": 4121.5
    },
    {
     "date": "2026-09-11",
     "close": 4125
    },
    {
     "date": "2026-09-15",
     "close": 4050
    },
    {
     "date": "2026-09-16",
     "close": 4033
    },
    {
     "date": "2026-09-17",
     "close": 4101.7
    },
    {
     "date": "2026-09-18",
     "close": 4171.3
    },
    {
     "date": "2026-09-21",
     "close": 4155
    },
    {
     "date": "2026-09-22",
     "close": 4140
    },
    {
     "date": "2026-09-23",
     "close": 4135
    },
    {
     "date": "2026-09-24",
     "close": 4091
    },
    {
     "date": "2026-09-25",
     "close": 4157.3
    },
    {
     "date": "2026-09-28",
     "close": 4095
    },
    {
     "date": "2026-09-29",
     "close": 4091.1
    },
    {
     "date": "2026-09-30",
     "close": 4106
    },
    {
     "date": "2026-10-01",
     "close": 4021
    },
    {
     "date": "2026-10-05",
     "close": 4031
    },
    {
     "date": "2026-10-06",
     "close": 3981
    },
    {
     "date": "2026-10-07",
     "close": 3926
    },
    {
     "date": "2026-10-08",
     "close": 3839.4
    },
    {
     "date": "2026-10-09",
     "close": 3866.8
    },
    {
     "date": "2026-10-12",
     "close": 3940.3
    },
    {
     "date": "2026-10-13",
     "close": 4011.5
    },
    {
     "date": "2026-10-14",
     "close": 3969.7
    },
    {
     "date": "2026-10-15",
     "close": 4020
    },
    {
     "date": "2026-10-16",
     "close": 4095.1
    },
    {
     "date": "2026-10-19",
     "close": 4074
    },
    {
     "date": "2026-10-21",
     "close": 3992.6
    }
   ],
   "sector": "Consumer Cyclical",
   "industry": "Auto Manufacturers"
  },
  "ULTRACEMCO": {
   "price": 10958,
   "prevClose": 10650,
   "change": 308,
   "changePct": 2.89,
   "dayHigh": 10976,
   "dayLow": 10651,
   "high52": 13110,
   "low52": 10325,
   "volume": 172207,
   "longName": "UltraTech Cement Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 11893
    },
    {
     "date": "2026-07-23",
     "close": 11908
    },
    {
     "date": "2026-07-24",
     "close": 11846
    },
    {
     "date": "2026-07-27",
     "close": 11881
    },
    {
     "date": "2026-07-28",
     "close": 11956
    },
    {
     "date": "2026-07-29",
     "close": 11998
    },
    {
     "date": "2026-07-30",
     "close": 11847
    },
    {
     "date": "2026-07-31",
     "close": 11903
    },
    {
     "date": "2026-08-03",
     "close": 12054
    },
    {
     "date": "2026-08-04",
     "close": 12050
    },
    {
     "date": "2026-08-05",
     "close": 12190
    },
    {
     "date": "2026-08-06",
     "close": 12075
    },
    {
     "date": "2026-08-07",
     "close": 12105
    },
    {
     "date": "2026-08-10",
     "close": 12038
    },
    {
     "date": "2026-08-11",
     "close": 11780
    },
    {
     "date": "2026-08-12",
     "close": 11891
    },
    {
     "date": "2026-08-13",
     "close": 11706
    },
    {
     "date": "2026-08-14",
     "close": 11619
    },
    {
     "date": "2026-08-17",
     "close": 11681
    },
    {
     "date": "2026-08-18",
     "close": 11499
    },
    {
     "date": "2026-08-19",
     "close": 11450
    },
    {
     "date": "2026-08-20",
     "close": 11575
    },
    {
     "date": "2026-08-21",
     "close": 11570
    },
    {
     "date": "2026-08-24",
     "close": 11504
    },
    {
     "date": "2026-08-25",
     "close": 11540
    },
    {
     "date": "2026-08-26",
     "close": 11717
    },
    {
     "date": "2026-08-27",
     "close": 11717
    },
    {
     "date": "2026-08-28",
     "close": 11589
    },
    {
     "date": "2026-08-31",
     "close": 11450
    },
    {
     "date": "2026-09-01",
     "close": 11400
    },
    {
     "date": "2026-09-02",
     "close": 11393
    },
    {
     "date": "2026-09-03",
     "close": 11275
    },
    {
     "date": "2026-09-04",
     "close": 11408
    },
    {
     "date": "2026-09-07",
     "close": 11175
    },
    {
     "date": "2026-09-08",
     "close": 11009
    },
    {
     "date": "2026-09-09",
     "close": 10900
    },
    {
     "date": "2026-09-10",
     "close": 10979
    },
    {
     "date": "2026-09-11",
     "close": 11000
    },
    {
     "date": "2026-09-15",
     "close": 10697
    },
    {
     "date": "2026-09-16",
     "close": 10700
    },
    {
     "date": "2026-09-17",
     "close": 10764
    },
    {
     "date": "2026-09-18",
     "close": 11014
    },
    {
     "date": "2026-09-21",
     "close": 11100
    },
    {
     "date": "2026-09-22",
     "close": 11000
    },
    {
     "date": "2026-09-23",
     "close": 11155
    },
    {
     "date": "2026-09-24",
     "close": 11056
    },
    {
     "date": "2026-09-25",
     "close": 11155
    },
    {
     "date": "2026-09-28",
     "close": 11025
    },
    {
     "date": "2026-09-29",
     "close": 10829
    },
    {
     "date": "2026-09-30",
     "close": 10956
    },
    {
     "date": "2026-10-01",
     "close": 10710
    },
    {
     "date": "2026-10-05",
     "close": 10850
    },
    {
     "date": "2026-10-06",
     "close": 10750
    },
    {
     "date": "2026-10-07",
     "close": 10658
    },
    {
     "date": "2026-10-08",
     "close": 10426
    },
    {
     "date": "2026-10-09",
     "close": 10675
    },
    {
     "date": "2026-10-12",
     "close": 10520
    },
    {
     "date": "2026-10-13",
     "close": 10750
    },
    {
     "date": "2026-10-14",
     "close": 10795
    },
    {
     "date": "2026-10-15",
     "close": 10862
    },
    {
     "date": "2026-10-16",
     "close": 10907
    },
    {
     "date": "2026-10-19",
     "close": 10650
    },
    {
     "date": "2026-10-21",
     "close": 10849
    }
   ],
   "sector": "Basic Materials",
   "industry": "Building Materials"
  },
  "WIPRO": {
   "price": 190.41,
   "prevClose": 182.14,
   "change": 8.27,
   "changePct": 4.54,
   "dayHigh": 192.88,
   "dayLow": 188.97,
   "high52": 273.1,
   "low52": 156.79,
   "volume": 45942579,
   "longName": "Wipro Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 174.44
    },
    {
     "date": "2026-07-23",
     "close": 174.82
    },
    {
     "date": "2026-07-24",
     "close": 177.12
    },
    {
     "date": "2026-07-27",
     "close": 178.53
    },
    {
     "date": "2026-07-28",
     "close": 181.12
    },
    {
     "date": "2026-07-29",
     "close": 183.61
    },
    {
     "date": "2026-07-30",
     "close": 186.33
    },
    {
     "date": "2026-07-31",
     "close": 183.65
    },
    {
     "date": "2026-08-03",
     "close": 188.66
    },
    {
     "date": "2026-08-04",
     "close": 186.3
    },
    {
     "date": "2026-08-05",
     "close": 186.99
    },
    {
     "date": "2026-08-06",
     "close": 186.12
    },
    {
     "date": "2026-08-07",
     "close": 187.53
    },
    {
     "date": "2026-08-10",
     "close": 185.5
    },
    {
     "date": "2026-08-11",
     "close": 184.6
    },
    {
     "date": "2026-08-12",
     "close": 183.94
    },
    {
     "date": "2026-08-13",
     "close": 183.1
    },
    {
     "date": "2026-08-14",
     "close": 184
    },
    {
     "date": "2026-08-17",
     "close": 181.9
    },
    {
     "date": "2026-08-18",
     "close": 178.06
    },
    {
     "date": "2026-08-19",
     "close": 179.55
    },
    {
     "date": "2026-08-20",
     "close": 181
    },
    {
     "date": "2026-08-21",
     "close": 180.79
    },
    {
     "date": "2026-08-24",
     "close": 181.31
    },
    {
     "date": "2026-08-25",
     "close": 180.09
    },
    {
     "date": "2026-08-26",
     "close": 177.35
    },
    {
     "date": "2026-08-27",
     "close": 176.4
    },
    {
     "date": "2026-08-28",
     "close": 180.95
    },
    {
     "date": "2026-08-31",
     "close": 184.5
    },
    {
     "date": "2026-09-01",
     "close": 181.7
    },
    {
     "date": "2026-09-02",
     "close": 177.09
    },
    {
     "date": "2026-09-03",
     "close": 175.72
    },
    {
     "date": "2026-09-04",
     "close": 176.4
    },
    {
     "date": "2026-09-07",
     "close": 172.8
    },
    {
     "date": "2026-09-08",
     "close": 171.5
    },
    {
     "date": "2026-09-09",
     "close": 167
    },
    {
     "date": "2026-09-10",
     "close": 166.3
    },
    {
     "date": "2026-09-11",
     "close": 167.4
    },
    {
     "date": "2026-09-15",
     "close": 170
    },
    {
     "date": "2026-09-16",
     "close": 166.89
    },
    {
     "date": "2026-09-17",
     "close": 166.4
    },
    {
     "date": "2026-09-18",
     "close": 166.83
    },
    {
     "date": "2026-09-21",
     "close": 164.55
    },
    {
     "date": "2026-09-22",
     "close": 166
    },
    {
     "date": "2026-09-23",
     "close": 164.9
    },
    {
     "date": "2026-09-24",
     "close": 163.64
    },
    {
     "date": "2026-09-25",
     "close": 164.02
    },
    {
     "date": "2026-09-28",
     "close": 161.56
    },
    {
     "date": "2026-09-29",
     "close": 156.79
    },
    {
     "date": "2026-09-30",
     "close": 158.5
    },
    {
     "date": "2026-10-01",
     "close": 159.35
    },
    {
     "date": "2026-10-05",
     "close": 162.14
    },
    {
     "date": "2026-10-06",
     "close": 161.84
    },
    {
     "date": "2026-10-07",
     "close": 159.6
    },
    {
     "date": "2026-10-08",
     "close": 158.38
    },
    {
     "date": "2026-10-09",
     "close": 162.57
    },
    {
     "date": "2026-10-12",
     "close": 161.8
    },
    {
     "date": "2026-10-13",
     "close": 169
    },
    {
     "date": "2026-10-14",
     "close": 170.92
    },
    {
     "date": "2026-10-15",
     "close": 174.05
    },
    {
     "date": "2026-10-16",
     "close": 184.4
    },
    {
     "date": "2026-10-19",
     "close": 182.14
    },
    {
     "date": "2026-10-21",
     "close": 189.17
    }
   ],
   "sector": "Technology",
   "industry": "Information Technology Services"
  },
  "YESBANK": {
   "price": 16.05,
   "prevClose": 16.88,
   "change": -0.83,
   "changePct": -4.92,
   "dayHigh": 16.52,
   "dayLow": 16.05,
   "high52": 25.78,
   "low52": 16.02,
   "volume": 133611660,
   "longName": "Yes Bank Limited",
   "closes": [
    {
     "date": "2026-07-22",
     "close": 23.24
    },
    {
     "date": "2026-07-23",
     "close": 22.93
    },
    {
     "date": "2026-07-24",
     "close": 22.95
    },
    {
     "date": "2026-07-27",
     "close": 22.94
    },
    {
     "date": "2026-07-28",
     "close": 22.81
    },
    {
     "date": "2026-07-29",
     "close": 22.84
    },
    {
     "date": "2026-07-30",
     "close": 22.54
    },
    {
     "date": "2026-07-31",
     "close": 22.77
    },
    {
     "date": "2026-08-03",
     "close": 23
    },
    {
     "date": "2026-08-04",
     "close": 23
    },
    {
     "date": "2026-08-05",
     "close": 22.97
    },
    {
     "date": "2026-08-06",
     "close": 22.68
    },
    {
     "date": "2026-08-07",
     "close": 22.69
    },
    {
     "date": "2026-08-10",
     "close": 22.75
    },
    {
     "date": "2026-08-11",
     "close": 22.75
    },
    {
     "date": "2026-08-12",
     "close": 22.98
    },
    {
     "date": "2026-08-13",
     "close": 22.98
    },
    {
     "date": "2026-08-14",
     "close": 22.67
    },
    {
     "date": "2026-08-17",
     "close": 22.92
    },
    {
     "date": "2026-08-18",
     "close": 22.46
    },
    {
     "date": "2026-08-19",
     "close": 22.74
    },
    {
     "date": "2026-08-20",
     "close": 22.74
    },
    {
     "date": "2026-08-21",
     "close": 22.8
    },
    {
     "date": "2026-08-24",
     "close": 22.6
    },
    {
     "date": "2026-08-25",
     "close": 22.5
    },
    {
     "date": "2026-08-26",
     "close": 22.38
    },
    {
     "date": "2026-08-27",
     "close": 22.26
    },
    {
     "date": "2026-08-28",
     "close": 22.1
    },
    {
     "date": "2026-08-31",
     "close": 22.83
    },
    {
     "date": "2026-09-01",
     "close": 22.1
    },
    {
     "date": "2026-09-02",
     "close": 22.15
    },
    {
     "date": "2026-09-03",
     "close": 22.54
    },
    {
     "date": "2026-09-04",
     "close": 22.5
    },
    {
     "date": "2026-09-07",
     "close": 22.42
    },
    {
     "date": "2026-09-08",
     "close": 22.52
    },
    {
     "date": "2026-09-09",
     "close": 22.42
    },
    {
     "date": "2026-09-10",
     "close": 22.3
    },
    {
     "date": "2026-09-11",
     "close": 23.48
    },
    {
     "date": "2026-09-15",
     "close": 23.07
    },
    {
     "date": "2026-09-16",
     "close": 23.4
    },
    {
     "date": "2026-09-17",
     "close": 23.13
    },
    {
     "date": "2026-09-18",
     "close": 22.72
    },
    {
     "date": "2026-09-21",
     "close": 23.17
    },
    {
     "date": "2026-09-22",
     "close": 23.2
    },
    {
     "date": "2026-09-23",
     "close": 23.24
    },
    {
     "date": "2026-09-24",
     "close": 22.44
    },
    {
     "date": "2026-09-25",
     "close": 22.5
    },
    {
     "date": "2026-09-28",
     "close": 21.18
    },
    {
     "date": "2026-09-29",
     "close": 20.71
    },
    {
     "date": "2026-09-30",
     "close": 20.95
    },
    {
     "date": "2026-10-01",
     "close": 20.75
    },
    {
     "date": "2026-10-05",
     "close": 21.06
    },
    {
     "date": "2026-10-06",
     "close": 20.86
    },
    {
     "date": "2026-10-07",
     "close": 20.79
    },
    {
     "date": "2026-10-08",
     "close": 20.45
    },
    {
     "date": "2026-10-09",
     "close": 20.5
    },
    {
     "date": "2026-10-12",
     "close": 20.44
    },
    {
     "date": "2026-10-13",
     "close": 20.85
    },
    {
     "date": "2026-10-14",
     "close": 21.2
    },
    {
     "date": "2026-10-15",
     "close": 18.12
    },
    {
     "date": "2026-10-16",
     "close": 17.5
    },
    {
     "date": "2026-10-19",
     "close": 16.88
    },
    {
     "date": "2026-10-21",
     "close": 16.41
    }
   ],
   "sector": "Financial Services",
   "industry": "Banks—Regional"
  }
 }
}
```

### `src/shared/data/us-market-snapshot.json`

```json
{
 "source": "Yahoo Finance (public chart endpoint)",
 "fetchedAt": "2026-11-17T06:54:42.102Z",
 "symbols": [
  "AAL",
  "AAPL",
  "ABB",
  "ABBV",
  "ABNB",
  "ADBE",
  "ADI",
  "AEO",
  "AMAT",
  "AMC",
  "AMD",
  "AMZN",
  "ANF",
  "ARM",
  "ASML",
  "ASTS",
  "AVGO",
  "BA",
  "BABA",
  "BAC",
  "BB",
  "BBWI",
  "BIDU",
  "BIRK",
  "BLNK",
  "BOOT",
  "BOTZ",
  "BROS",
  "BYND",
  "CAKE",
  "CAR",
  "CAVA",
  "CHPT",
  "CHWY",
  "CLOV",
  "CMG",
  "COIN",
  "COLM",
  "COP",
  "COST",
  "CPRI",
  "CQQQ",
  "CRM",
  "CROX",
  "CRWD",
  "CSCO",
  "CVX",
  "CZR",
  "DAL",
  "DASH",
  "DDOG",
  "DELL",
  "DIS",
  "DXJ",
  "EB",
  "EBAY",
  "ELF",
  "EPI",
  "ETSY",
  "EWG",
  "EWJ",
  "EWU",
  "EWY",
  "EZU",
  "F",
  "FAS",
  "FAZ",
  "FEZ",
  "FIVE",
  "FLKR",
  "FUBO",
  "FXI",
  "GAP",
  "GE",
  "GM",
  "GOOG",
  "GOOGL",
  "GPRO",
  "GRMN",
  "GXC",
  "HAS",
  "HD",
  "HEWJ",
  "HOG",
  "HOOD",
  "HXSCL",
  "IBB",
  "IBM",
  "IEUR",
  "IHI",
  "INDA",
  "INDY",
  "INTC",
  "IRBT",
  "ISRG",
  "ITA",
  "IYF",
  "JBLU",
  "JNJ",
  "JPM",
  "JPXN",
  "KLAC",
  "KO",
  "KORU",
  "KRE",
  "KWEB",
  "LAZR",
  "LCID",
  "LEVI",
  "LLY",
  "LMT",
  "LRCX",
  "LULU",
  "LYFT",
  "M",
  "MA",
  "MAR",
  "MAT",
  "MCD",
  "MCHI",
  "META",
  "MRK",
  "MRVL",
  "MSFT",
  "MU",
  "MUFG",
  "NET",
  "NFLX",
  "NIO",
  "NKE",
  "NOC",
  "NVD",
  "NVDA",
  "NVDL",
  "NVO",
  "NXPI",
  "OIH",
  "OPEN",
  "ORCL",
  "PDD",
  "PENN",
  "PEP",
  "PFE",
  "PG",
  "PLAY",
  "PLNT",
  "PLTR",
  "PLUG",
  "PTON",
  "PYPL",
  "QCOM",
  "QQQ",
  "QS",
  "RBLX",
  "RH",
  "RIG",
  "RIVN",
  "RKLB",
  "RTX",
  "SAP",
  "SBUX",
  "SCJ",
  "SHAK",
  "SHOP",
  "SIRI",
  "SLB",
  "SMH",
  "SMIN",
  "SNAP",
  "SNBR",
  "SNOW",
  "SONO",
  "SONY",
  "SOUN",
  "SOXL",
  "SOXS",
  "SPCE",
  "SPOT",
  "SPXL",
  "SPXS",
  "SPXU",
  "SPY",
  "SQQQ",
  "SSNLF",
  "TECL",
  "TECS",
  "TGT",
  "TLRY",
  "TM",
  "TMUS",
  "TQQQ",
  "TRIP",
  "TSLA",
  "TSLL",
  "TSLQ",
  "TSM",
  "TTD",
  "TXN",
  "U",
  "UAL",
  "UBER",
  "UFO",
  "UNH",
  "UPRO",
  "URBN",
  "V",
  "VDE",
  "VFC",
  "VFH",
  "VGK",
  "VHT",
  "VIS",
  "VTI",
  "WEN",
  "WFC",
  "WING",
  "WMT",
  "WOOF",
  "XLE",
  "XLF",
  "XLI",
  "XLV",
  "XOM",
  "XOP",
  "YANG",
  "YETI",
  "YINN",
  "ZM"
 ],
 "quotes": {
  "AAL": {
   "name": "American Airlines Group Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 13.24,
   "open": 13.12,
   "prevClose": 13.17,
   "change": 0.07,
   "changePct": 0.53,
   "dayHigh": 13.52,
   "dayLow": 13.03,
   "high52": 18.79,
   "low52": 10.09,
   "volume": 61857170,
   "closes": [
    11.68,
    12.11,
    12.24,
    12.6,
    12.11,
    12.2,
    12.61,
    12.58,
    12.78,
    12.6,
    13.08,
    12.82,
    13.63,
    12.93,
    13.18,
    14.16,
    14.11,
    14.1,
    13.31,
    13.17,
    13.24
   ]
  },
  "AAPL": {
   "name": "Apple Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 352.78,
   "open": 357.13,
   "prevClose": 356.27,
   "change": -3.49,
   "changePct": -0.98,
   "dayHigh": 357.1,
   "dayLow": 351.31,
   "high52": 360.83,
   "low52": 243.42,
   "volume": 45013034,
   "closes": [
    342.94,
    339.5,
    343.99,
    348.22,
    347.73,
    343.91,
    347.1,
    343.83,
    348.91,
    344.63,
    338.32,
    331.9,
    349.51,
    344.17,
    342.37,
    350.69,
    348.51,
    355.63,
    354.88,
    356.27,
    352.78
   ]
  },
  "ABBV": {
   "name": "AbbVie Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 294.55,
   "open": 299.98,
   "prevClose": 295.03,
   "change": -0.48,
   "changePct": -0.16,
   "dayHigh": 301.18,
   "dayLow": 293.97,
   "high52": 302.93,
   "low52": 190.75,
   "volume": 4707805,
   "closes": [
    282.68,
    289.08,
    284.8,
    285.19,
    285.64,
    286.74,
    286.39,
    285.99,
    290.79,
    294.89,
    288.84,
    286,
    294.83,
    288.24,
    291.31,
    293.3,
    293.89,
    294.98,
    294.45,
    295.03,
    294.55
   ]
  },
  "ABNB": {
   "name": "Airbnb, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 186.19,
   "open": 184.28,
   "prevClose": 186.78,
   "change": -0.59,
   "changePct": -0.32,
   "dayHigh": 188.98,
   "dayLow": 180.56,
   "high52": 197.87,
   "low52": 110.81,
   "volume": 6510359,
   "closes": [
    175.46,
    176.94,
    173.69,
    175.76,
    172.01,
    171.05,
    168.82,
    166.04,
    166.45,
    164.39,
    171.11,
    166.96,
    176.37,
    170.13,
    189.99,
    190.29,
    186.9,
    181.13,
    181.13,
    186.78,
    186.19
   ]
  },
  "ADBE": {
   "name": "Adobe Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 246,
   "open": 246.1,
   "prevClose": 243.08,
   "change": 2.92,
   "changePct": 1.2,
   "dayHigh": 251.34,
   "dayLow": 242.84,
   "high52": 362.71,
   "low52": 190.12,
   "volume": 3807979,
   "closes": [
    247.09,
    256.73,
    255.06,
    270.55,
    263.82,
    258.62,
    248.36,
    249.76,
    248.12,
    250.23,
    251.47,
    246.14,
    248.48,
    246.44,
    239.3,
    237.32,
    236.7,
    237.6,
    238.54,
    243.08,
    246
   ]
  },
  "ADI": {
   "name": "Analog Devices, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 383.17,
   "open": 387.26,
   "prevClose": 397.97,
   "change": -14.8,
   "changePct": -3.72,
   "dayHigh": 389.35,
   "dayLow": 380.89,
   "high52": 445.91,
   "low52": 224.25,
   "volume": 3955658,
   "closes": [
    394.35,
    397.05,
    405.96,
    385.76,
    391.07,
    407.93,
    425.35,
    428.27,
    433.28,
    417.11,
    412.85,
    419.79,
    406.24,
    361.01,
    363.56,
    394.66,
    393.3,
    409.08,
    409.29,
    397.97,
    383.17
   ]
  },
  "AEO": {
   "name": "American Eagle Outfitters, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 21.26,
   "open": 21.57,
   "prevClose": 21.71,
   "change": -0.45,
   "changePct": -2.07,
   "dayHigh": 21.74,
   "dayLow": 20.64,
   "high52": 28.46,
   "low52": 14.1,
   "volume": 3739250,
   "closes": [
    17.93,
    17.81,
    17.38,
    17.89,
    17.91,
    18.81,
    19.42,
    19.46,
    20.12,
    19.61,
    19.75,
    19.54,
    21.36,
    20.37,
    19.92,
    21.75,
    21.48,
    21.55,
    21.67,
    21.71,
    21.26
   ]
  },
  "AMAT": {
   "name": "Applied Materials, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 350.25,
   "open": 348.49,
   "prevClose": 370.5,
   "change": -20.25,
   "changePct": -5.47,
   "dayHigh": 358.55,
   "dayLow": 346.01,
   "high52": 739.67,
   "low52": 215.5,
   "volume": 7027974,
   "closes": [
    413.11,
    404.98,
    408.94,
    375.58,
    377.24,
    387.59,
    395.93,
    416,
    421.66,
    390.09,
    374.53,
    381.92,
    369.4,
    319.25,
    332.72,
    370.55,
    372.53,
    395.08,
    380.95,
    370.5,
    350.25
   ]
  },
  "AMC": {
   "name": "AMC Entertainment Holdings, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 3.23,
   "open": 3.17,
   "prevClose": 3.25,
   "change": -0.02,
   "changePct": -0.62,
   "dayHigh": 3.26,
   "dayLow": 3.12,
   "high52": 3.77,
   "low52": 0.93,
   "volume": 22250831,
   "closes": [
    2.98,
    3.08,
    3.04,
    2.93,
    2.9,
    2.89,
    2.99,
    2.99,
    3.08,
    3.06,
    3.19,
    3.28,
    3.52,
    3.08,
    3.14,
    3.4,
    3.46,
    3.42,
    3.34,
    3.25,
    3.23
   ]
  },
  "AMD": {
   "name": "Advanced Micro Devices, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 504.28,
   "open": 503.45,
   "prevClose": 534.06,
   "change": -29.78,
   "changePct": -5.58,
   "dayHigh": 526.2,
   "dayLow": 501.3,
   "high52": 658.52,
   "low52": 188.22,
   "volume": 35785537,
   "closes": [
    538.05,
    534.74,
    552.72,
    507.93,
    516.79,
    531.28,
    560.26,
    578.44,
    566.42,
    504.8,
    466.84,
    483.9,
    488.78,
    404.4,
    449.04,
    508.58,
    515.21,
    552.9,
    585.3,
    534.06,
    504.28
   ]
  },
  "AMZN": {
   "name": "Amazon.com, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 257.75,
   "open": 262.4,
   "prevClose": 266.66,
   "change": -8.91,
   "changePct": -3.34,
   "dayHigh": 262.92,
   "dayLow": 256.68,
   "high52": 287.2,
   "low52": 196,
   "volume": 47704999,
   "closes": [
    262.45,
    262.63,
    262.37,
    250.38,
    248,
    249.09,
    253.1,
    254.6,
    243.79,
    240.35,
    245.63,
    250.69,
    266.03,
    260.21,
    259.3,
    266.93,
    270.87,
    266.17,
    267.44,
    266.66,
    257.75
   ]
  },
  "ANF": {
   "name": "Abercrombie & Fitch Co.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 145.77,
   "open": 149.93,
   "prevClose": 148.88,
   "change": -3.11,
   "changePct": -2.09,
   "dayHigh": 149.3,
   "dayLow": 141.49,
   "high52": 172,
   "low52": 65.45,
   "volume": 1096202,
   "closes": [
    162.01,
    161.73,
    159.64,
    161.49,
    155.82,
    164.73,
    165.38,
    161.24,
    165.77,
    164.44,
    164.17,
    157.51,
    171.09,
    157.59,
    149.54,
    152.81,
    154,
    151.92,
    150.49,
    148.88,
    145.77
   ]
  },
  "ARM": {
   "name": "Arm Holdings plc",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 175.05,
   "open": 180.45,
   "prevClose": 190.53,
   "change": -15.48,
   "changePct": -8.12,
   "dayHigh": 181.73,
   "dayLow": 174.64,
   "high52": 452.7,
   "low52": 100.02,
   "volume": 5117569,
   "closes": [
    228.05,
    221.06,
    226.59,
    210.1,
    210.33,
    223.35,
    226.6,
    235.9,
    228.77,
    205.97,
    196.79,
    202.49,
    191.8,
    166.72,
    174.62,
    186.3,
    181.49,
    203.36,
    199.78,
    190.53,
    175.05
   ]
  },
  "ASML": {
   "name": "ASML Holding N.V.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 1406.79,
   "open": 1436.64,
   "prevClose": 1495.16,
   "change": -88.37,
   "changePct": -5.91,
   "dayHigh": 1446.36,
   "dayLow": 1404.06,
   "high52": 1999.96,
   "low52": 946.11,
   "volume": 1587468,
   "closes": [
    1647.12,
    1630.84,
    1676.69,
    1560.54,
    1571.8,
    1590.9,
    1635.57,
    1662.85,
    1675.7,
    1565.9,
    1526.14,
    1552.14,
    1496.3,
    1356.65,
    1424.75,
    1513.25,
    1507.85,
    1534.42,
    1497.12,
    1495.16,
    1406.79
   ]
  },
  "ASTS": {
   "name": "AST SpaceMobile, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 28.58,
   "open": 31.61,
   "prevClose": 32.6,
   "change": -4.02,
   "changePct": -12.33,
   "dayHigh": 32.04,
   "dayLow": 28.3,
   "high52": 133.86,
   "low52": 27.58,
   "volume": 21969769,
   "closes": [
    41.87,
    41.13,
    40.9,
    38.77,
    39.79,
    39.45,
    41.96,
    42.3,
    43.07,
    40.97,
    36.33,
    37.15,
    35.62,
    30.2,
    32.33,
    36.89,
    33.69,
    36.62,
    34.5,
    32.6,
    28.58
   ]
  },
  "AVGO": {
   "name": "Broadcom Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 333.4,
   "open": 332.49,
   "prevClose": 347.01,
   "change": -13.61,
   "changePct": -3.92,
   "dayHigh": 337.74,
   "dayLow": 327.8,
   "high52": 495,
   "low52": 289.77,
   "volume": 25991305,
   "closes": [
    334.59,
    334.37,
    337.8,
    323.24,
    321.68,
    329.17,
    342.33,
    351.81,
    345,
    326.08,
    322.23,
    332.13,
    325.48,
    291.53,
    293.69,
    319.48,
    331.98,
    345.22,
    364.36,
    347.01,
    333.4
   ]
  },
  "BA": {
   "name": "The Boeing Company",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 165.22,
   "open": 170.22,
   "prevClose": 171.5,
   "change": -6.28,
   "changePct": -3.66,
   "dayHigh": 170.5,
   "dayLow": 164.71,
   "high52": 254.35,
   "low52": 164.71,
   "volume": 7887498,
   "closes": [
    191.42,
    190.47,
    192.28,
    187.55,
    188.35,
    188.31,
    168.18,
    167.14,
    172.65,
    171.55,
    175.4,
    173.31,
    177,
    172.5,
    173.4,
    172.38,
    173.38,
    174.54,
    171.55,
    171.5,
    165.22
   ]
  },
  "BABA": {
   "name": "Alibaba Group Holding Limited",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 90.62,
   "open": 92.23,
   "prevClose": 94.38,
   "change": -3.76,
   "changePct": -3.98,
   "dayHigh": 92.6,
   "dayLow": 90.57,
   "high52": 181.1,
   "low52": 90.57,
   "volume": 12339950,
   "closes": [
    108.57,
    108.61,
    104.41,
    101.82,
    99.64,
    100.25,
    100.24,
    100.96,
    99.54,
    98.04,
    101.5,
    100.36,
    105.29,
    108.07,
    109.45,
    105.38,
    102.72,
    101.52,
    94.36,
    94.38,
    90.62
   ]
  },
  "BAC": {
   "name": "Bank of America Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 50.08,
   "open": 50.85,
   "prevClose": 51.02,
   "change": -0.94,
   "changePct": -1.84,
   "dayHigh": 50.9,
   "dayLow": 49.63,
   "high52": 65.23,
   "low52": 46.12,
   "volume": 30640814,
   "closes": [
    50.39,
    50.64,
    50.78,
    51.08,
    50.56,
    50.52,
    50.68,
    50.85,
    51.14,
    50.01,
    49.57,
    49.66,
    51.63,
    49.76,
    49.42,
    50.55,
    50.68,
    50.67,
    50.51,
    51.02,
    50.08
   ]
  },
  "BB": {
   "name": "BlackBerry Limited",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 8.77,
   "open": 8.66,
   "prevClose": 8.9,
   "change": -0.13,
   "changePct": -1.46,
   "dayHigh": 8.9,
   "dayLow": 8.55,
   "high52": 13.59,
   "low52": 3.12,
   "volume": 8027854,
   "closes": [
    8.16,
    8.87,
    9.41,
    8.59,
    8.92,
    9.19,
    9.55,
    9.4,
    9.19,
    8.42,
    8.02,
    8.19,
    8.76,
    8.37,
    8.74,
    9.22,
    9.14,
    9.4,
    9.12,
    8.9,
    8.77
   ]
  },
  "BBWI": {
   "name": "Bath & Body Works, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 19.27,
   "open": 21.2,
   "prevClose": 21.39,
   "change": -2.12,
   "changePct": -9.91,
   "dayHigh": 21.17,
   "dayLow": 19.19,
   "high52": 24.94,
   "low52": 14.28,
   "volume": 9043012,
   "closes": [
    19.84,
    20.55,
    20.42,
    21.6,
    20.95,
    21.38,
    21.95,
    21.64,
    22.78,
    22.77,
    23.19,
    22.61,
    23.54,
    22.08,
    21.36,
    21.76,
    21.65,
    21.72,
    21.08,
    21.39,
    19.27
   ]
  },
  "BIDU": {
   "name": "Baidu, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 73.94,
   "open": 77.91,
   "prevClose": 78.14,
   "change": -4.2,
   "changePct": -5.37,
   "dayHigh": 78.7,
   "dayLow": 73.63,
   "high52": 165.3,
   "low52": 73.63,
   "volume": 4120579,
   "closes": [
    79.78,
    80.5,
    78.82,
    77.98,
    77.2,
    77.85,
    78.27,
    79.5,
    78.65,
    76.4,
    76.9,
    76.97,
    80.43,
    79.48,
    81.87,
    81.03,
    79.71,
    79.76,
    77.63,
    78.14,
    73.94
   ]
  },
  "BIRK": {
   "name": "Birkenstock Holding plc",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 35.61,
   "open": 36.25,
   "prevClose": 36.3,
   "change": -0.69,
   "changePct": -1.9,
   "dayHigh": 36.41,
   "dayLow": 35.16,
   "high52": 50.73,
   "low52": 29.93,
   "volume": 1509859,
   "closes": [
    32.71,
    32.78,
    32.32,
    33.68,
    32.57,
    32.61,
    32.26,
    31.59,
    33.39,
    33.43,
    35.54,
    35.53,
    37.27,
    37.1,
    37.32,
    38.72,
    37.27,
    36.61,
    35.7,
    36.3,
    35.61
   ]
  },
  "BLNK": {
   "name": "Blink Charging Co.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 0.39,
   "open": 0.41,
   "prevClose": 0.42,
   "change": -0.03,
   "changePct": -7.14,
   "dayHigh": 0.42,
   "dayLow": 0.39,
   "high52": 1.47,
   "low52": 0.38,
   "volume": 1709164,
   "closes": [
    0.42,
    0.42,
    0.42,
    0.4,
    0.38,
    0.38,
    0.38,
    0.41,
    0.41,
    0.4,
    0.43,
    0.43,
    0.45,
    0.41,
    0.51,
    0.52,
    0.48,
    0.47,
    0.45,
    0.42,
    0.39
   ]
  },
  "BOOT": {
   "name": "Boot Barn Holdings, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 134.78,
   "open": 138.15,
   "prevClose": 137.61,
   "change": -2.83,
   "changePct": -2.06,
   "dayHigh": 140.67,
   "dayLow": 133.03,
   "high52": 210.25,
   "low52": 110.53,
   "volume": 933845,
   "closes": [
    119.36,
    115.35,
    116.09,
    119.76,
    115.18,
    114.18,
    111.69,
    113.3,
    130.48,
    132.24,
    137.32,
    133.59,
    145.56,
    138.82,
    130.96,
    135.1,
    134.42,
    135.49,
    133.67,
    137.61,
    134.78
   ]
  },
  "BOTZ": {
   "name": "Global X Robotics & Artificial Intelligence ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 30.12,
   "open": 30.61,
   "prevClose": 31.23,
   "change": -1.11,
   "changePct": -3.55,
   "dayHigh": 30.63,
   "dayLow": 30.08,
   "high52": 41.71,
   "low52": 30.08,
   "volume": 815529,
   "closes": [
    33.35,
    33.59,
    33.59,
    32.68,
    33.02,
    33.14,
    33.48,
    34.03,
    33.42,
    32.22,
    32.27,
    32.32,
    32.81,
    30.64,
    31.05,
    31.88,
    31.57,
    32.23,
    31.42,
    31.23,
    30.12
   ]
  },
  "BROS": {
   "name": "Dutch Bros Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 35.66,
   "open": 35.5,
   "prevClose": 35.9,
   "change": -0.24,
   "changePct": -0.67,
   "dayHigh": 37.45,
   "dayLow": 35.12,
   "high52": 74.02,
   "low52": 33.17,
   "volume": 6068446,
   "closes": [
    42.86,
    43.82,
    42.26,
    41.75,
    41.49,
    42.02,
    41.64,
    42.93,
    43.98,
    42.87,
    43.87,
    43.58,
    43.99,
    34.57,
    33.77,
    36.01,
    35.29,
    35.01,
    33.71,
    35.9,
    35.66
   ]
  },
  "BYND": {
   "name": "Beyond Meat, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 4.95,
   "open": 5.25,
   "prevClose": 5.38,
   "change": -0.43,
   "changePct": -7.99,
   "dayHigh": 5.27,
   "dayLow": 4.93,
   "high52": 44.4,
   "low52": 4.93,
   "volume": 1680567,
   "closes": [
    6.57,
    6.81,
    6.82,
    7.27,
    7.15,
    6.86,
    7,
    7.13,
    7.38,
    6.91,
    7.05,
    7.27,
    7.15,
    6.06,
    6.03,
    6.1,
    5.65,
    5.92,
    5.41,
    5.38,
    4.95
   ]
  },
  "CAKE": {
   "name": "The Cheesecake Factory Incorporated",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 109.73,
   "open": 108.69,
   "prevClose": 109.11,
   "change": 0.62,
   "changePct": 0.57,
   "dayHigh": 110.94,
   "dayLow": 106.36,
   "high52": 118.63,
   "low52": 43.07,
   "volume": 1696691,
   "closes": [
    116.18,
    116.43,
    114.39,
    112.44,
    108.37,
    110.13,
    108.47,
    105.73,
    113.12,
    112.64,
    112.96,
    110.22,
    115.39,
    110.71,
    106.76,
    110.96,
    108.8,
    109.67,
    106.2,
    109.11,
    109.73
   ]
  },
  "CAR": {
   "name": "Avis Budget Group, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 122.86,
   "open": 125.53,
   "prevClose": 125.45,
   "change": -2.59,
   "changePct": -2.06,
   "dayHigh": 129.78,
   "dayLow": 120.33,
   "high52": 847.7,
   "low52": 85.96,
   "volume": 533144,
   "closes": [
    102.38,
    102.45,
    98.39,
    101.55,
    101.34,
    101.86,
    102.21,
    101.74,
    108.16,
    107.99,
    111.52,
    109.34,
    119.81,
    120.44,
    118.83,
    127.65,
    124.08,
    127.32,
    125.7,
    125.45,
    122.86
   ]
  },
  "CAVA": {
   "name": "CAVA Group, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 55.15,
   "open": 57.77,
   "prevClose": 58.23,
   "change": -3.08,
   "changePct": -5.29,
   "dayHigh": 58.18,
   "dayLow": 54.8,
   "high52": 98.79,
   "low52": 43.41,
   "volume": 3075723,
   "closes": [
    57.9,
    57.45,
    55,
    54.68,
    53.48,
    51.53,
    51.86,
    54.25,
    59.21,
    58.74,
    62.05,
    60.31,
    61.98,
    60.01,
    59.15,
    62.35,
    60.39,
    59.8,
    57.35,
    58.23,
    55.15
   ]
  },
  "CHPT": {
   "name": "ChargePoint Holdings, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 10.25,
   "open": 11.24,
   "prevClose": 11.67,
   "change": -1.42,
   "changePct": -12.17,
   "dayHigh": 11.3,
   "dayLow": 9.99,
   "high52": 12.97,
   "low52": 4.44,
   "volume": 1172278,
   "closes": [
    7.15,
    7.83,
    8.39,
    8.21,
    8.35,
    8.24,
    8.73,
    9.22,
    9.27,
    9.54,
    9.88,
    10.79,
    11.41,
    10.96,
    11.59,
    12.39,
    12.25,
    12.51,
    12.05,
    11.67,
    10.25
   ]
  },
  "CHWY": {
   "name": "Chewy, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 21.62,
   "open": 22.46,
   "prevClose": 22.52,
   "change": -0.9,
   "changePct": -4,
   "dayHigh": 22.51,
   "dayLow": 21.56,
   "high52": 37.34,
   "low52": 17.4,
   "volume": 6124495,
   "closes": [
    20.53,
    21.53,
    21.33,
    22.33,
    21.93,
    21.9,
    21.52,
    20.64,
    20.83,
    21.29,
    22.27,
    22.05,
    23.4,
    23,
    22.56,
    23.05,
    22.86,
    23.15,
    22.6,
    22.52,
    21.62
   ]
  },
  "CLOV": {
   "name": "Clover Health Investments, Corp.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 4.95,
   "open": 4.97,
   "prevClose": 4.96,
   "change": -0.01,
   "changePct": -0.2,
   "dayHigh": 5.07,
   "dayLow": 4.87,
   "high52": 5.59,
   "low52": 1.58,
   "volume": 4062379,
   "closes": [
    4.44,
    4.8,
    4.78,
    4.73,
    4.6,
    4.56,
    4.63,
    4.79,
    4.58,
    4.46,
    4.31,
    4.29,
    4.69,
    4.48,
    4.82,
    4.83,
    4.93,
    4.97,
    4.88,
    4.96,
    4.95
   ]
  },
  "CMG": {
   "name": "Chipotle Mexican Grill, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 35.94,
   "open": 36.09,
   "prevClose": 35.28,
   "change": 0.66,
   "changePct": 1.87,
   "dayHigh": 36.36,
   "dayLow": 35.28,
   "high52": 41.42,
   "low52": 27.31,
   "volume": 12946834,
   "closes": [
    29.85,
    29.65,
    28.12,
    28.14,
    27.52,
    28.41,
    27.98,
    28.73,
    31.28,
    31.89,
    32.91,
    33.26,
    35.2,
    35.4,
    34.43,
    35.74,
    35.92,
    36.64,
    35.17,
    35.28,
    35.94
   ]
  },
  "COIN": {
   "name": "Coinbase Global, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 119.84,
   "open": 119.31,
   "prevClose": 127.65,
   "change": -7.81,
   "changePct": -6.12,
   "dayHigh": 122.98,
   "dayLow": 117.32,
   "high52": 284.74,
   "low52": 117.32,
   "volume": 11186801,
   "closes": [
    168.45,
    170.85,
    177.08,
    169.09,
    164.45,
    159.6,
    161.09,
    162.32,
    160.59,
    143.54,
    137.83,
    145.45,
    151.5,
    136.82,
    134.76,
    136.1,
    132.13,
    136.27,
    130.67,
    127.65,
    119.84
   ]
  },
  "COLM": {
   "name": "Columbia Sportswear Company",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 75.63,
   "open": 73.91,
   "prevClose": 73.47,
   "change": 2.16,
   "changePct": 2.94,
   "dayHigh": 75.72,
   "dayLow": 73.45,
   "high52": 75.72,
   "low52": 49.57,
   "volume": 1100504,
   "closes": [
    59.98,
    61.1,
    59.51,
    62.07,
    61.35,
    60.82,
    61.17,
    60.9,
    63.69,
    67.54,
    71.12,
    70.06,
    70.93,
    69.12,
    70.43,
    72.45,
    72.26,
    72.19,
    71.64,
    73.47,
    75.63
   ]
  },
  "COP": {
   "name": "ConocoPhillips",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 140.52,
   "open": 140.11,
   "prevClose": 142.28,
   "change": -1.76,
   "changePct": -1.24,
   "dayHigh": 141.24,
   "dayLow": 138.83,
   "high52": 154.28,
   "low52": 85.7,
   "volume": 9181535,
   "closes": [
    145.24,
    145.95,
    145.67,
    145.63,
    150.8,
    151.37,
    147.96,
    149.06,
    150.03,
    154.03,
    146.84,
    144.4,
    136.94,
    135.46,
    136.27,
    134.47,
    135.59,
    137.86,
    140.06,
    142.28,
    140.52
   ]
  },
  "COST": {
   "name": "Costco Wholesale Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 1113.74,
   "open": 1111.18,
   "prevClose": 1106.21,
   "change": 7.53,
   "changePct": 0.68,
   "dayHigh": 1117,
   "dayLow": 1104.89,
   "high52": 1117,
   "low52": 844.06,
   "volume": 2931424,
   "closes": [
    995.53,
    994.61,
    998.31,
    1018.21,
    1003.32,
    1005.16,
    992.13,
    982.73,
    996.08,
    1012.28,
    1040.55,
    1019.26,
    1046.47,
    1065.59,
    1053.56,
    1066.18,
    1066.14,
    1087.61,
    1092.21,
    1106.21,
    1113.74
   ]
  },
  "CPRI": {
   "name": "Capri Holdings Limited",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 20.55,
   "open": 21.29,
   "prevClose": 21.46,
   "change": -0.91,
   "changePct": -4.24,
   "dayHigh": 21.29,
   "dayLow": 20.51,
   "high52": 28.27,
   "low52": 12.4,
   "volume": 3073915,
   "closes": [
    16.15,
    16.51,
    15.7,
    16.36,
    15.87,
    15.57,
    15.42,
    15.29,
    16.06,
    18.68,
    20.05,
    20.06,
    21.23,
    21.13,
    20.54,
    21.38,
    21.73,
    20.89,
    20.38,
    21.46,
    20.55
   ]
  },
  "CQQQ": {
   "name": "Invesco China Technology ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 37.01,
   "open": 37.56,
   "prevClose": 38.42,
   "change": -1.41,
   "changePct": -3.67,
   "dayHigh": 37.69,
   "dayLow": 36.96,
   "high52": 58.92,
   "low52": 36.96,
   "volume": 1640352,
   "closes": [
    40.99,
    41.53,
    41.11,
    39.93,
    40.26,
    40.03,
    39.49,
    39.79,
    38.74,
    37.78,
    38.5,
    37.8,
    40.36,
    40.29,
    40.19,
    39.87,
    39.49,
    39.81,
    39.12,
    38.42,
    37.01
   ]
  },
  "CRM": {
   "name": "Salesforce, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 214.83,
   "open": 217.92,
   "prevClose": 217.84,
   "change": -3.01,
   "changePct": -1.38,
   "dayHigh": 219.2,
   "dayLow": 213.57,
   "high52": 269.11,
   "low52": 146.32,
   "volume": 5295198,
   "closes": [
    242.45,
    242.43,
    241.78,
    250.29,
    248.57,
    247.61,
    240.89,
    242.11,
    230.9,
    229.17,
    226.18,
    222.2,
    227.11,
    222.41,
    213.65,
    214.94,
    213.48,
    218.01,
    217.57,
    217.84,
    214.83
   ]
  },
  "CROX": {
   "name": "Crocs, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 160.01,
   "open": 163.72,
   "prevClose": 163.72,
   "change": -3.71,
   "changePct": -2.27,
   "dayHigh": 164.24,
   "dayLow": 159.47,
   "high52": 164.24,
   "low52": 73.21,
   "volume": 1440678,
   "closes": [
    120.18,
    121.37,
    118.49,
    120.99,
    119.23,
    118.85,
    119.5,
    119.69,
    150.26,
    150.52,
    153.13,
    153.61,
    159.84,
    152.93,
    151.86,
    160.23,
    159.66,
    159.98,
    156.88,
    163.72,
    160.01
   ]
  },
  "CRWD": {
   "name": "CrowdStrike Holdings, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 223.21,
   "open": 223.8,
   "prevClose": 226.61,
   "change": -3.4,
   "changePct": -1.5,
   "dayHigh": 224.52,
   "dayLow": 218.42,
   "high52": 286.99,
   "low52": 85.68,
   "volume": 6198189,
   "closes": [
    228.1,
    227.37,
    239.34,
    237.94,
    257.57,
    261.83,
    268.02,
    266.66,
    261.15,
    250.43,
    241.81,
    244.68,
    241,
    217.2,
    216.9,
    228.58,
    225.76,
    229.06,
    229.87,
    226.61,
    223.21
   ]
  },
  "CSCO": {
   "name": "Cisco Systems, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 94.52,
   "open": 94.49,
   "prevClose": 95.64,
   "change": -1.12,
   "changePct": -1.17,
   "dayHigh": 96.21,
   "dayLow": 93.9,
   "high52": 130.37,
   "low52": 72.8,
   "volume": 18545378,
   "closes": [
    106.5,
    106.71,
    107.26,
    104.89,
    106.5,
    110.24,
    111.38,
    110.29,
    108.59,
    104.51,
    101.61,
    102.97,
    103.61,
    95.72,
    93.85,
    98.65,
    98.15,
    100.76,
    102.01,
    95.64,
    94.52
   ]
  },
  "CVX": {
   "name": "Chevron Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 217.14,
   "open": 220.03,
   "prevClose": 219.89,
   "change": -2.75,
   "changePct": -1.25,
   "dayHigh": 219.96,
   "dayLow": 216.54,
   "high52": 236.48,
   "low52": 146.49,
   "volume": 6118265,
   "closes": [
    224.37,
    225.71,
    226.78,
    226.68,
    233.21,
    232.01,
    228.23,
    229.2,
    231.46,
    235.52,
    227.77,
    225.27,
    216.96,
    212.93,
    212.61,
    210.78,
    211.22,
    213.28,
    216.35,
    219.89,
    217.14
   ]
  },
  "CZR": {
   "name": "Caesars Entertainment, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 29.37,
   "open": 29.33,
   "prevClose": 29.33,
   "change": 0.04,
   "changePct": 0.14,
   "dayHigh": 29.37,
   "dayLow": 29.28,
   "high52": 30.88,
   "low52": 17.86,
   "volume": 1636886,
   "closes": [
    29.04,
    29.09,
    28.9,
    29.07,
    28.8,
    28.99,
    28.85,
    28.57,
    29.13,
    29.09,
    28.99,
    29.06,
    29.36,
    29.18,
    29.23,
    29.28,
    29.3,
    29.28,
    29.28,
    29.33,
    29.37
   ]
  },
  "DAL": {
   "name": "Delta Air Lines, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 86.6,
   "open": 86,
   "prevClose": 86.25,
   "change": 0.35,
   "changePct": 0.41,
   "dayHigh": 88.1,
   "dayLow": 85.62,
   "high52": 95.68,
   "low52": 55.27,
   "volume": 4399710,
   "closes": [
    74.63,
    76.66,
    77.67,
    79.26,
    76.78,
    79.16,
    81.45,
    80.35,
    81.64,
    80.15,
    83.42,
    83.28,
    89.24,
    85.36,
    87.2,
    91.8,
    92.2,
    91.32,
    86.55,
    86.25,
    86.6
   ]
  },
  "DASH": {
   "name": "DoorDash, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 169.78,
   "open": 170.58,
   "prevClose": 171.51,
   "change": -1.73,
   "changePct": -1.01,
   "dayHigh": 171.13,
   "dayLow": 166.74,
   "high52": 239,
   "low52": 143.3,
   "volume": 5242685,
   "closes": [
    193.53,
    191.67,
    184.45,
    185.94,
    179.38,
    168.44,
    170.56,
    169.49,
    179,
    178.99,
    190.07,
    183.32,
    198.59,
    179.92,
    179.67,
    180.96,
    178.25,
    178.26,
    172.58,
    171.51,
    169.78
   ]
  },
  "DDOG": {
   "name": "Datadog, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 172.86,
   "open": 182.41,
   "prevClose": 184.16,
   "change": -11.3,
   "changePct": -6.14,
   "dayHigh": 182.41,
   "dayLow": 172.39,
   "high52": 300.68,
   "low52": 98.01,
   "volume": 3347058,
   "closes": [
    260.36,
    256.43,
    273.09,
    257.75,
    269.65,
    280.24,
    280.82,
    278.41,
    265.84,
    235.27,
    216.1,
    220.52,
    188.72,
    174.6,
    179.04,
    179.62,
    178.4,
    184.38,
    184.46,
    184.16,
    172.86
   ]
  },
  "DELL": {
   "name": "Dell Technologies Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 320.55,
   "open": 329.58,
   "prevClose": 344.53,
   "change": -23.98,
   "changePct": -6.96,
   "dayHigh": 332.36,
   "dayLow": 318.03,
   "high52": 595.51,
   "low52": 110.22,
   "volume": 8349614,
   "closes": [
    455.44,
    461.56,
    485.88,
    452.95,
    456.44,
    467.09,
    501.96,
    493.79,
    475.51,
    424.3,
    392.78,
    408.4,
    372.36,
    316.91,
    328.53,
    346.31,
    334.38,
    373.68,
    371.17,
    344.53,
    320.55
   ]
  },
  "DIS": {
   "name": "The Walt Disney Company",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 118.7,
   "open": 119.6,
   "prevClose": 118.97,
   "change": -0.27,
   "changePct": -0.23,
   "dayHigh": 119.54,
   "dayLow": 117.78,
   "high52": 120.8,
   "low52": 92.19,
   "volume": 12332259,
   "closes": [
    109.59,
    111.67,
    111.83,
    113.13,
    112.52,
    110.4,
    110.23,
    109.04,
    110.91,
    110.94,
    113.11,
    114.18,
    118.95,
    117.22,
    116.75,
    119.12,
    119.21,
    119.65,
    118.23,
    118.97,
    118.7
   ]
  },
  "DXJ": {
   "name": "WisdomTree Japan Hedged Equity Fund",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 58.16,
   "open": 58.59,
   "prevClose": 59.44,
   "change": -1.28,
   "changePct": -2.15,
   "dayHigh": 58.79,
   "dayLow": 58.15,
   "high52": 61.55,
   "low52": 44.78,
   "volume": 851781,
   "closes": [
    59.86,
    60.01,
    60,
    59.02,
    58.64,
    59.17,
    59.89,
    59.46,
    59.59,
    58.39,
    58.89,
    58.96,
    59.72,
    56.4,
    56.4,
    58.08,
    57.89,
    59.01,
    59.14,
    59.44,
    58.16
   ]
  },
  "EB": {
   "name": null,
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": null,
   "open": null,
   "prevClose": null,
   "change": null,
   "changePct": null,
   "dayHigh": null,
   "dayLow": null,
   "high52": null,
   "low52": null,
   "volume": null,
   "closes": []
  },
  "EBAY": {
   "name": "eBay Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 120.89,
   "open": 120.8,
   "prevClose": 120.92,
   "change": -0.03,
   "changePct": -0.02,
   "dayHigh": 121.03,
   "dayLow": 119.01,
   "high52": 127.74,
   "low52": 78.03,
   "volume": 3775895,
   "closes": [
    120.47,
    121.19,
    122.9,
    122.04,
    121.41,
    118.62,
    117.83,
    118.02,
    121.19,
    121.64,
    120.93,
    118.62,
    125.15,
    123.35,
    121.96,
    120.97,
    123.52,
    122.68,
    120.14,
    120.92,
    120.89
   ]
  },
  "ELF": {
   "name": "e.l.f. Beauty, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 115.95,
   "open": 116.58,
   "prevClose": 117.98,
   "change": -2.03,
   "changePct": -1.72,
   "dayHigh": 118.04,
   "dayLow": 114.05,
   "high52": 123.13,
   "low52": 48.82,
   "volume": 1185550,
   "closes": [
    113.48,
    114.74,
    113.78,
    114.99,
    114.24,
    112.94,
    113.17,
    115.41,
    112.95,
    111.69,
    110.68,
    111.5,
    113.63,
    109.85,
    116.14,
    119.35,
    118.51,
    118.46,
    113.53,
    117.98,
    115.95
   ]
  },
  "EPI": {
   "name": "WisdomTree India Earnings Fund",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 44.12,
   "open": 44.04,
   "prevClose": 44.13,
   "change": -0.01,
   "changePct": -0.02,
   "dayHigh": 44.22,
   "dayLow": 44.04,
   "high52": 46.83,
   "low52": 39.36,
   "volume": 381748,
   "closes": [
    41.1,
    41.46,
    40.99,
    41.03,
    40.14,
    40.31,
    40.32,
    40.33,
    40.78,
    40.97,
    41.69,
    41.66,
    42.92,
    42.81,
    43.44,
    43.99,
    44.24,
    44.3,
    44.18,
    44.13,
    44.12
   ]
  },
  "ETSY": {
   "name": "Etsy, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 85,
   "open": 88.43,
   "prevClose": 89,
   "change": -4,
   "changePct": -4.49,
   "dayHigh": 88.98,
   "dayLow": 84.95,
   "high52": 97.85,
   "low52": 44,
   "volume": 2155820,
   "closes": [
    85.26,
    87.41,
    87.23,
    90.82,
    86.93,
    85.43,
    87.66,
    92.35,
    91.59,
    88.96,
    92.45,
    89.86,
    96.24,
    91.53,
    89.93,
    88.44,
    86.5,
    88.35,
    88.29,
    89,
    85
   ]
  },
  "EWG": {
   "name": "iShares MSCI Germany ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 42.32,
   "open": 42.73,
   "prevClose": 42.9,
   "change": -0.58,
   "changePct": -1.35,
   "dayHigh": 42.82,
   "dayLow": 42.27,
   "high52": 44.85,
   "low52": 37.98,
   "volume": 812642,
   "closes": [
    41.04,
    41.43,
    41.7,
    41.35,
    40.94,
    41.24,
    41.52,
    41.8,
    42.41,
    41.88,
    42.16,
    42.06,
    43.5,
    42.75,
    41.58,
    42.99,
    42.95,
    43.02,
    42.81,
    42.9,
    42.32
   ]
  },
  "EWJ": {
   "name": "iShares MSCI Japan ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 89.85,
   "open": 90.73,
   "prevClose": 91.76,
   "change": -1.91,
   "changePct": -2.08,
   "dayHigh": 90.84,
   "dayLow": 89.82,
   "high52": 99.98,
   "low52": 79.48,
   "volume": 2623991,
   "closes": [
    94.99,
    95.43,
    95.72,
    94.6,
    94.1,
    94.28,
    95.25,
    94.99,
    94.94,
    92.91,
    92.84,
    92.59,
    93.86,
    88.26,
    88.26,
    91.48,
    90.39,
    92.12,
    91.47,
    91.76,
    89.85
   ]
  },
  "EWU": {
   "name": "iShares MSCI United Kingdom ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 47.58,
   "open": 48.14,
   "prevClose": 47.97,
   "change": -0.39,
   "changePct": -0.81,
   "dayHigh": 48.22,
   "dayLow": 47.54,
   "high52": 49.39,
   "low52": 41.33,
   "volume": 815485,
   "closes": [
    47.34,
    47.76,
    47.69,
    47.84,
    47.52,
    47.61,
    47.19,
    47.29,
    47.7,
    47.83,
    48.03,
    47.3,
    48.93,
    47.89,
    47.22,
    48.32,
    47.96,
    47.82,
    47.76,
    47.97,
    47.58
   ]
  },
  "EWY": {
   "name": "iShares MSCI South Korea ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 136.55,
   "open": 138.67,
   "prevClose": 142.78,
   "change": -6.23,
   "changePct": -4.36,
   "dayHigh": 139.56,
   "dayLow": 136.2,
   "high52": 220.89,
   "low52": 86.9,
   "volume": 14560195,
   "closes": [
    156.58,
    153.99,
    156.88,
    149.06,
    151.26,
    152.72,
    157.46,
    165.91,
    161.83,
    152.89,
    151.62,
    155.06,
    152.12,
    131.65,
    137.01,
    142.1,
    139.18,
    147.81,
    145.38,
    142.78,
    136.55
   ]
  },
  "EZU": {
   "name": "iShares MSCI Eurozone ETF",
   "exchange": "Cboe US",
   "type": "ETF",
   "price": 66.24,
   "open": 67.41,
   "prevClose": 67.29,
   "change": -1.05,
   "changePct": -1.56,
   "dayHigh": 67.41,
   "dayLow": 66.22,
   "high52": 72.2,
   "low52": 59.92,
   "volume": 807900,
   "closes": [
    65.13,
    65.62,
    66.08,
    65.04,
    64.63,
    64.93,
    65.59,
    65.72,
    66.23,
    65.16,
    65.71,
    65.6,
    67.54,
    66.16,
    65.43,
    67.82,
    67.81,
    67.83,
    67.23,
    67.29,
    66.24
   ]
  },
  "F": {
   "name": "Ford Motor Company",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 11.57,
   "open": 11.89,
   "prevClose": 11.91,
   "change": -0.34,
   "changePct": -2.85,
   "dayHigh": 11.92,
   "dayLow": 11.48,
   "high52": 17.78,
   "low52": 11.11,
   "volume": 42638451,
   "closes": [
    12.18,
    12.15,
    11.9,
    11.94,
    11.6,
    11.58,
    11.71,
    11.95,
    12.36,
    12.25,
    12.6,
    12.31,
    12.67,
    12.53,
    12.44,
    12.52,
    12.28,
    12.25,
    11.9,
    11.91,
    11.57
   ]
  },
  "FAS": {
   "name": "Direxion Daily Financial Bull 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 177.07,
   "open": 182.24,
   "prevClose": 181.54,
   "change": -4.47,
   "changePct": -2.46,
   "dayHigh": 182.97,
   "dayLow": 174.49,
   "high52": 195.77,
   "low52": 106.91,
   "volume": 259998,
   "closes": [
    153.12,
    158.21,
    160.9,
    166.19,
    159.63,
    160.58,
    159.24,
    161.15,
    168.21,
    164.8,
    173.22,
    169.9,
    187.4,
    171.89,
    168.67,
    175.62,
    178.5,
    181.49,
    177.66,
    181.54,
    177.07
   ]
  },
  "FAZ": {
   "name": "Direxion Daily Financial Bear 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 30.45,
   "open": 29.57,
   "prevClose": 29.66,
   "change": 0.79,
   "changePct": 2.66,
   "dayHigh": 30.86,
   "dayLow": 29.44,
   "high52": 56.37,
   "low52": 27.75,
   "volume": 1483664,
   "closes": [
    36.25,
    34.97,
    34.4,
    33.3,
    34.58,
    34.38,
    34.69,
    34.29,
    32.78,
    33.49,
    31.74,
    32.34,
    29.09,
    31.41,
    32.05,
    30.68,
    30.21,
    29.69,
    30.33,
    29.66,
    30.45
   ]
  },
  "FEZ": {
   "name": "State Street SPDR EURO STOXX 50 ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 66.05,
   "open": 66.79,
   "prevClose": 67.17,
   "change": -1.12,
   "changePct": -1.67,
   "dayHigh": 66.9,
   "dayLow": 66.03,
   "high52": 72.36,
   "low52": 59.57,
   "volume": 864475,
   "closes": [
    65.11,
    65.61,
    66.12,
    65.06,
    64.56,
    64.76,
    65.37,
    65.5,
    66.05,
    65.03,
    65.39,
    65.22,
    67.38,
    65.91,
    65.03,
    67.39,
    67.46,
    67.5,
    67.08,
    67.17,
    66.05
   ]
  },
  "FIVE": {
   "name": "Five Below, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 241.56,
   "open": 250.69,
   "prevClose": 246.68,
   "change": -5.12,
   "changePct": -2.08,
   "dayHigh": 250.69,
   "dayLow": 239.46,
   "high52": 263.88,
   "low52": 144.19,
   "volume": 551963,
   "closes": [
    225.61,
    223.8,
    224.1,
    225.87,
    223.24,
    230,
    231.25,
    234.47,
    245.5,
    240.96,
    238.97,
    236.19,
    252.01,
    241.26,
    240.3,
    253.76,
    253.51,
    250.74,
    247.16,
    246.68,
    241.56
   ]
  },
  "FLKR": {
   "name": "Franklin FTSE South Korea ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 45.38,
   "open": 46.05,
   "prevClose": 47.36,
   "change": -1.98,
   "changePct": -4.18,
   "dayHigh": 46.29,
   "dayLow": 45.28,
   "high52": 72.49,
   "low52": 29.06,
   "volume": 362227,
   "closes": [
    51.94,
    51.16,
    51.77,
    49.45,
    50.15,
    50.45,
    51.86,
    54.59,
    53.18,
    50.42,
    49.99,
    51.12,
    50.3,
    44.04,
    45.47,
    47.18,
    46.13,
    48.75,
    48.07,
    47.36,
    45.38
   ]
  },
  "FUBO": {
   "name": "FuboTV Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 7.39,
   "open": 7.52,
   "prevClose": 7.57,
   "change": -0.18,
   "changePct": -2.38,
   "dayHigh": 7.68,
   "dayLow": 7.26,
   "high52": 43.68,
   "low52": 7.26,
   "volume": 2015007,
   "closes": [
    8.05,
    8.22,
    8.12,
    8.16,
    7.93,
    7.79,
    7.8,
    7.98,
    7.96,
    7.62,
    7.61,
    7.64,
    8.23,
    7.69,
    7.6,
    8.04,
    7.85,
    7.87,
    7.67,
    7.57,
    7.39
   ]
  },
  "FXI": {
   "name": "iShares China Large-Cap ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 33.32,
   "open": 33.56,
   "prevClose": 33.48,
   "change": -0.16,
   "changePct": -0.48,
   "dayHigh": 33.66,
   "dayLow": 33.3,
   "high52": 41.17,
   "low52": 31.19,
   "volume": 20286050,
   "closes": [
    33.53,
    33.51,
    32.94,
    32.45,
    32.31,
    32.51,
    32.5,
    32.46,
    32.69,
    33.08,
    33.21,
    33.19,
    34.59,
    34.94,
    34.95,
    34.66,
    34.41,
    33.92,
    33.48,
    33.48,
    33.32
   ]
  },
  "GAP": {
   "name": "The Gap, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 19.76,
   "open": 21.11,
   "prevClose": 21.07,
   "change": -1.31,
   "changePct": -6.22,
   "dayHigh": 21.12,
   "dayLow": 19.7,
   "high52": 29.36,
   "low52": 18.11,
   "volume": 9687089,
   "closes": [
    23.54,
    23.47,
    22.69,
    22.91,
    22.32,
    22.26,
    21.7,
    22,
    22.89,
    22.32,
    22.22,
    21.99,
    23.75,
    22.41,
    21.48,
    22.23,
    21.97,
    21.53,
    21.25,
    21.07,
    19.76
   ]
  },
  "GE": {
   "name": "GE Aerospace",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 325.18,
   "open": 331.21,
   "prevClose": 331.81,
   "change": -6.63,
   "changePct": -2,
   "dayHigh": 333.48,
   "dayLow": 323.89,
   "high52": 388.84,
   "low52": 268.91,
   "volume": 3554019,
   "closes": [
    311.28,
    299.87,
    295.88,
    293.54,
    285.64,
    288.43,
    297.66,
    301.13,
    313.05,
    301.8,
    315.78,
    320.67,
    329.45,
    314.73,
    323.24,
    335.54,
    337.91,
    342.75,
    330.86,
    331.81,
    325.18
   ]
  },
  "GM": {
   "name": "General Motors Company",
   "exchange": "Nasdaq",
   "type": "EQUITY",
   "price": 83.67,
   "open": 86,
   "prevClose": 86,
   "change": -2.33,
   "changePct": -2.71,
   "dayHigh": 86.22,
   "dayLow": 83.08,
   "high52": 93.7,
   "low52": 67.06,
   "volume": 5347528,
   "closes": [
    82.75,
    77.09,
    76.11,
    77.21,
    75.92,
    76.31,
    80.54,
    82.48,
    85.72,
    87.4,
    89.94,
    88.34,
    92.43,
    89.33,
    86.16,
    89.65,
    88.69,
    88.9,
    86.25,
    86,
    83.67
   ]
  },
  "GOOG": {
   "name": "Alphabet Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 281.26,
   "open": 290.55,
   "prevClose": 292.52,
   "change": -11.26,
   "changePct": -3.85,
   "dayHigh": 290.75,
   "dayLow": 280.48,
   "high52": 404.47,
   "low52": 271.54,
   "volume": 21086145,
   "closes": [
    340.16,
    336.4,
    330.95,
    320.76,
    317.28,
    314.19,
    316.83,
    321.89,
    282.32,
    278.22,
    278.04,
    278.27,
    287.3,
    281.74,
    283.93,
    286.01,
    284.92,
    290.63,
    295.35,
    292.52,
    281.26
   ]
  },
  "GOOGL": {
   "name": "Alphabet Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 283.72,
   "open": 293.81,
   "prevClose": 295.77,
   "change": -12.05,
   "changePct": -4.07,
   "dayHigh": 294.13,
   "dayLow": 282.96,
   "high52": 408.61,
   "low52": 272.11,
   "volume": 34077805,
   "closes": [
    344.18,
    340.28,
    334.76,
    324.22,
    320.21,
    316.8,
    320.58,
    324.89,
    283.82,
    279.84,
    278.99,
    280.03,
    288.93,
    282.57,
    284.78,
    288.15,
    287.38,
    293.45,
    298.7,
    295.77,
    283.72
   ]
  },
  "GPRO": {
   "name": "GoPro, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 0.61,
   "open": 0.63,
   "prevClose": 0.63,
   "change": -0.02,
   "changePct": -3.17,
   "dayHigh": 0.65,
   "dayLow": 0.61,
   "high52": 2.05,
   "low52": 0.57,
   "volume": 7748637,
   "closes": [
    1.04,
    1.1,
    1.07,
    1.02,
    1.01,
    1.03,
    1.02,
    1.03,
    1,
    0.93,
    0.95,
    0.96,
    0.94,
    0.86,
    0.9,
    0.88,
    0.84,
    0.69,
    0.67,
    0.63,
    0.61
   ]
  },
  "GRMN": {
   "name": "Garmin Ltd.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 279.67,
   "open": 282.11,
   "prevClose": 283.03,
   "change": -3.36,
   "changePct": -1.19,
   "dayHigh": 286.29,
   "dayLow": 278.15,
   "high52": 314.28,
   "low52": 186.67,
   "volume": 658344,
   "closes": [
    286.16,
    290.35,
    291.13,
    295.4,
    293.74,
    292.92,
    289.34,
    272.51,
    279.94,
    272.67,
    274.29,
    271.44,
    289.15,
    286.4,
    285.57,
    291.8,
    288.66,
    293.93,
    286.18,
    283.03,
    279.67
   ]
  },
  "GXC": {
   "name": "State Street SPDR S&P China ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 80.19,
   "open": 80.94,
   "prevClose": 81.11,
   "change": -0.92,
   "changePct": -1.13,
   "dayHigh": 80.9,
   "dayLow": 80.18,
   "high52": 105,
   "low52": 80.18,
   "volume": 27916,
   "closes": [
    83.81,
    84.12,
    82.99,
    81.14,
    81.21,
    81.44,
    81.13,
    81.11,
    80.82,
    80.79,
    81.41,
    81.26,
    84.64,
    84.71,
    84.87,
    84.46,
    83.47,
    82.91,
    81.63,
    81.11,
    80.19
   ]
  },
  "HAS": {
   "name": "Hasbro, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 121.02,
   "open": 121.15,
   "prevClose": 120.55,
   "change": 0.47,
   "changePct": 0.39,
   "dayHigh": 121.67,
   "dayLow": 119.8,
   "high52": 124.62,
   "low52": 74.78,
   "volume": 1395583,
   "closes": [
    98.49,
    109.52,
    114,
    117.23,
    117.44,
    117.96,
    118.33,
    118.68,
    119.57,
    119.09,
    118.36,
    117.97,
    121.58,
    119.54,
    118.91,
    120.92,
    121.82,
    124.02,
    121.48,
    120.55,
    121.02
   ]
  },
  "HD": {
   "name": "The Home Depot, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 347.51,
   "open": 348.52,
   "prevClose": 348.69,
   "change": -1.18,
   "changePct": -0.34,
   "dayHigh": 349.73,
   "dayLow": 346.13,
   "high52": 397.63,
   "low52": 277.15,
   "volume": 5681155,
   "closes": [
    309.88,
    315.11,
    314.14,
    327.73,
    319.83,
    319.38,
    318.5,
    317.56,
    328.98,
    329.2,
    341.15,
    333.66,
    355.44,
    349.94,
    343.47,
    353.42,
    351,
    351.31,
    348.26,
    348.69,
    347.51
   ]
  },
  "HEWJ": {
   "name": "iShares Currency Hedged MSCI Japan ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 61.16,
   "open": 61.94,
   "prevClose": 62.7,
   "change": -1.54,
   "changePct": -2.46,
   "dayHigh": 61.92,
   "dayLow": 61.16,
   "high52": 67.27,
   "low52": 51.98,
   "volume": 62740,
   "closes": [
    64.27,
    64.42,
    64.61,
    63.2,
    62.87,
    63.38,
    63.73,
    64.01,
    63.98,
    62.44,
    62.54,
    62.67,
    63.53,
    59.4,
    59.71,
    61.67,
    61.33,
    62.93,
    62.57,
    62.7,
    61.16
   ]
  },
  "HOG": {
   "name": "Harley-Davidson, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 33.22,
   "open": 32.38,
   "prevClose": 32.38,
   "change": 0.84,
   "changePct": 2.59,
   "dayHigh": 33.32,
   "dayLow": 32.25,
   "high52": 34.84,
   "low52": 17.09,
   "volume": 1781870,
   "closes": [
    26.73,
    27.19,
    27.34,
    29.11,
    28.96,
    28.85,
    29.44,
    29.52,
    30.33,
    31.22,
    33.07,
    33.32,
    34.59,
    32.58,
    32.66,
    34.2,
    34.22,
    33.96,
    32.44,
    32.38,
    33.22
   ]
  },
  "HOOD": {
   "name": "Robinhood Markets, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 72.06,
   "open": 73.94,
   "prevClose": 77.86,
   "change": -5.8,
   "changePct": -7.45,
   "dayHigh": 75.55,
   "dayLow": 70.83,
   "high52": 139.75,
   "low52": 63.52,
   "volume": 27699364,
   "closes": [
    96.52,
    98.21,
    101.93,
    96.58,
    95.07,
    92.84,
    94.56,
    91.43,
    91.59,
    84.99,
    83.84,
    85.68,
    87.41,
    78.39,
    80.91,
    83.32,
    81.33,
    84.58,
    81.35,
    77.86,
    72.06
   ]
  },
  "IBB": {
   "name": "iShares Biotechnology ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 207.98,
   "open": 213,
   "prevClose": 212.5,
   "change": -4.52,
   "changePct": -2.13,
   "dayHigh": 214.06,
   "dayLow": 207.62,
   "high52": 222.29,
   "low52": 159.68,
   "volume": 2289292,
   "closes": [
    204.06,
    210.5,
    211.55,
    209.54,
    207.74,
    208.69,
    212.2,
    216.35,
    217.86,
    217.61,
    213.79,
    215.47,
    221.13,
    209.99,
    213.63,
    219.57,
    217.18,
    218.14,
    213.43,
    212.5,
    207.98
   ]
  },
  "IBM": {
   "name": "International Business Machines Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 242.51,
   "open": 246.95,
   "prevClose": 247.13,
   "change": -4.62,
   "changePct": -1.87,
   "dayHigh": 247.01,
   "dayLow": 241.37,
   "high52": 332.46,
   "low52": 199.19,
   "volume": 5055102,
   "closes": [
    236.39,
    241.92,
    251.46,
    252.11,
    253.56,
    253.44,
    250.25,
    253.22,
    258.28,
    257.81,
    252.51,
    250.04,
    254.32,
    247.11,
    245,
    246.11,
    244.53,
    248.22,
    244.67,
    247.13,
    242.51
   ]
  },
  "IEUR": {
   "name": "iShares Core MSCI Europe ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 74.73,
   "open": 75.52,
   "prevClose": 75.63,
   "change": -0.9,
   "changePct": -1.19,
   "dayHigh": 75.63,
   "dayLow": 74.71,
   "high52": 78.9,
   "low52": 66.45,
   "volume": 507071,
   "closes": [
    73.36,
    74.01,
    74.3,
    73.71,
    73.3,
    73.49,
    73.91,
    74.1,
    74.85,
    74.4,
    74.79,
    74.34,
    76.57,
    74.98,
    74.16,
    76.38,
    76.13,
    76,
    75.49,
    75.63,
    74.73
   ]
  },
  "IHI": {
   "name": "iShares U.S. Medical Devices ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 57.55,
   "open": 58.26,
   "prevClose": 58.02,
   "change": -0.47,
   "changePct": -0.81,
   "dayHigh": 58.54,
   "dayLow": 57.47,
   "high52": 64.71,
   "low52": 47.37,
   "volume": 1901778,
   "closes": [
    53.76,
    54.27,
    53.42,
    54.87,
    54.92,
    55.04,
    54.53,
    54.64,
    55.69,
    54.59,
    56.51,
    56.43,
    60.22,
    59.03,
    57.59,
    58.57,
    58.07,
    58.17,
    57.46,
    58.02,
    57.55
   ]
  },
  "INDA": {
   "name": "iShares MSCI India ETF",
   "exchange": "Cboe US",
   "type": "ETF",
   "price": 51.56,
   "open": 51.51,
   "prevClose": 51.45,
   "change": 0.11,
   "changePct": 0.21,
   "dayHigh": 51.66,
   "dayLow": 51.51,
   "high52": 55.1,
   "low52": 45.21,
   "volume": 5822150,
   "closes": [
    47.4,
    47.78,
    47.27,
    47.36,
    46.46,
    46.59,
    46.74,
    46.79,
    47.41,
    47.72,
    48.45,
    48.7,
    50.03,
    50.02,
    50.89,
    51.41,
    51.72,
    51.59,
    51.55,
    51.45,
    51.56
   ]
  },
  "INDY": {
   "name": "iShares India 50 ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 46.06,
   "open": 46.01,
   "prevClose": 45.79,
   "change": 0.27,
   "changePct": 0.59,
   "dayHigh": 46.16,
   "dayLow": 46.01,
   "high52": 54.13,
   "low52": 39.9,
   "volume": 84634,
   "closes": [
    41.85,
    42.15,
    41.88,
    42.08,
    41.41,
    41.47,
    41.44,
    41.47,
    41.97,
    42.53,
    43.17,
    43.34,
    44.61,
    44.6,
    45.69,
    45.99,
    46.21,
    46.05,
    45.96,
    45.79,
    46.06
   ]
  },
  "INTC": {
   "name": "Intel Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 55.47,
   "open": 56.71,
   "prevClose": 59.66,
   "change": -4.19,
   "changePct": -7.02,
   "dayHigh": 57.2,
   "dayLow": 54.9,
   "high52": 142.35,
   "low52": 32.89,
   "volume": 100803088,
   "closes": [
    92.03,
    91.69,
    92.96,
    85.49,
    86.96,
    90.47,
    93.74,
    95.53,
    92.07,
    65.76,
    59.97,
    60.55,
    58.27,
    52.25,
    56.28,
    59.37,
    58.13,
    62.5,
    61.2,
    59.66,
    55.47
   ]
  },
  "IRBT": {
   "name": null,
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": null,
   "open": null,
   "prevClose": null,
   "change": null,
   "changePct": null,
   "dayHigh": null,
   "dayLow": null,
   "high52": null,
   "low52": null,
   "volume": null,
   "closes": []
  },
  "ISRG": {
   "name": "Intuitive Surgical, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 437.75,
   "open": 444.38,
   "prevClose": 443.59,
   "change": -5.84,
   "changePct": -1.32,
   "dayHigh": 446.2,
   "dayLow": 436.72,
   "high52": 603.88,
   "low52": 328.57,
   "volume": 1819286,
   "closes": [
    433.18,
    438,
    428.12,
    443.85,
    452.29,
    451.63,
    445.88,
    444.18,
    448.76,
    432.01,
    436.87,
    440.75,
    482.1,
    468.52,
    452.8,
    460.56,
    450.04,
    449.53,
    439.89,
    443.59,
    437.75
   ]
  },
  "ITA": {
   "name": "iShares U.S. Aerospace & Defense ETF",
   "exchange": "Cboe US",
   "type": "ETF",
   "price": 69.75,
   "open": 70.84,
   "prevClose": 71.51,
   "change": -1.76,
   "changePct": -2.46,
   "dayHigh": 71.42,
   "dayLow": 69.45,
   "high52": 85.53,
   "low52": 65.24,
   "volume": 2013300,
   "closes": [
    69.25,
    68.72,
    68.6,
    68.16,
    67.41,
    69.05,
    68.74,
    69.25,
    71.43,
    69.91,
    71.56,
    72.06,
    70.95,
    68.11,
    68.98,
    71.67,
    72.35,
    73.24,
    71.73,
    71.51,
    69.75
   ]
  },
  "IYF": {
   "name": "iShares U.S. Financials ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 134.5,
   "open": 135.87,
   "prevClose": 135.85,
   "change": -1.35,
   "changePct": -0.99,
   "dayHigh": 135.97,
   "dayLow": 133.85,
   "high52": 139.09,
   "low52": 113.62,
   "volume": 109224,
   "closes": [
    127.84,
    129.52,
    130.28,
    131.71,
    130.23,
    130.43,
    130.25,
    130.71,
    132.22,
    130.94,
    132.97,
    132.31,
    136.71,
    132.85,
    131.99,
    134.31,
    135.08,
    135.78,
    134.93,
    135.85,
    134.5
   ]
  },
  "JBLU": {
   "name": "JetBlue Airways Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 3.72,
   "open": 3.62,
   "prevClose": 3.76,
   "change": -0.04,
   "changePct": -1.06,
   "dayHigh": 3.77,
   "dayLow": 3.58,
   "high52": 6.62,
   "low52": 2.16,
   "volume": 22728863,
   "closes": [
    2.91,
    2.91,
    2.93,
    2.65,
    2.63,
    2.37,
    2.82,
    2.85,
    3.05,
    2.85,
    3.17,
    3.18,
    3.56,
    3.49,
    3.67,
    3.94,
    4,
    4.02,
    3.81,
    3.76,
    3.72
   ]
  },
  "JNJ": {
   "name": "Johnson & Johnson",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 282.55,
   "open": 288.99,
   "prevClose": 285.75,
   "change": -3.2,
   "changePct": -1.12,
   "dayHigh": 290.25,
   "dayLow": 282.33,
   "high52": 290.25,
   "low52": 195.9,
   "volume": 7941138,
   "closes": [
    253.79,
    259.36,
    257.78,
    267.61,
    263.81,
    266.3,
    268.73,
    271.04,
    275.2,
    273.2,
    270.56,
    266.17,
    276.32,
    272.32,
    276.22,
    282.11,
    280.78,
    280.41,
    283.52,
    285.75,
    282.55
   ]
  },
  "JPM": {
   "name": "JPMorgan Chase & Co.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 338.21,
   "open": 345.57,
   "prevClose": 346.19,
   "change": -7.98,
   "changePct": -2.31,
   "dayHigh": 346.51,
   "dayLow": 336.67,
   "high52": 366.5,
   "low52": 279.1,
   "volume": 7219618,
   "closes": [
    333.53,
    335.26,
    335.19,
    336.54,
    331.58,
    334.04,
    335.79,
    339.3,
    343.58,
    337.04,
    340.58,
    337.98,
    352.11,
    337.34,
    334.49,
    342.08,
    342.07,
    343.39,
    342.82,
    346.19,
    338.21
   ]
  },
  "JPXN": {
   "name": "iShares JPX-Nikkei 400 ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 98.11,
   "open": 98.97,
   "prevClose": 99.89,
   "change": -1.78,
   "changePct": -1.78,
   "dayHigh": 98.96,
   "dayLow": 98.11,
   "high52": 105.69,
   "low52": 83.87,
   "volume": 1758,
   "closes": [
    102.43,
    102.98,
    103.11,
    102.44,
    101.93,
    102.2,
    102.89,
    102.13,
    101.85,
    100.31,
    100.58,
    100.36,
    101.68,
    96.46,
    95.86,
    99.59,
    98.31,
    99.61,
    99.39,
    99.89,
    98.11
   ]
  },
  "KLAC": {
   "name": "KLA Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 143.96,
   "open": 144.41,
   "prevClose": 152.32,
   "change": -8.36,
   "changePct": -5.49,
   "dayHigh": 147.78,
   "dayLow": 142.21,
   "high52": 307.37,
   "low52": 107.2,
   "volume": 10332249,
   "closes": [
    166.4,
    161.74,
    163.43,
    147.83,
    145.61,
    149.21,
    153.66,
    158.77,
    167.43,
    157.91,
    153.11,
    156.2,
    149.79,
    129.8,
    138.49,
    151.38,
    152.99,
    161.01,
    157.3,
    152.32,
    143.96
   ]
  },
  "KO": {
   "name": "The Coca-Cola Company",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 99.48,
   "open": 100.01,
   "prevClose": 99.25,
   "change": 0.23,
   "changePct": 0.23,
   "dayHigh": 100.56,
   "dayLow": 99.08,
   "high52": 100.56,
   "low52": 67.27,
   "volume": 18570029,
   "closes": [
    93.42,
    93.49,
    92.68,
    95.34,
    92.71,
    92.7,
    91.18,
    91.73,
    92.82,
    94.08,
    95.83,
    94.8,
    95.8,
    95.73,
    95.67,
    96.03,
    96.91,
    97.57,
    97.44,
    99.25,
    99.48
   ]
  },
  "KORU": {
   "name": "Direxion Daily South Korea Bull 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 6.67,
   "open": 7,
   "prevClose": 7.68,
   "change": -1.01,
   "changePct": -13.15,
   "dayHigh": 7.15,
   "dayLow": 6.61,
   "high52": 63.99,
   "low52": 6.28,
   "volume": 35815588,
   "closes": [
    11.92,
    11.34,
    11.94,
    10.19,
    10.58,
    10.89,
    11.86,
    13.78,
    12.73,
    10.63,
    10.37,
    11.01,
    10.43,
    6.53,
    6.91,
    7.69,
    7.21,
    8.54,
    8.12,
    7.68,
    6.67
   ]
  },
  "KRE": {
   "name": "State Street SPDR S&P Regional Banking ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 72.19,
   "open": 72.83,
   "prevClose": 72.74,
   "change": -0.55,
   "changePct": -0.76,
   "dayHigh": 73.01,
   "dayLow": 71.7,
   "high52": 78.35,
   "low52": 58.2,
   "volume": 16143006,
   "closes": [
    69.26,
    70.62,
    70.62,
    72.41,
    72.46,
    72.73,
    72.58,
    72.11,
    72.86,
    72.01,
    73.73,
    72.88,
    74.13,
    72.31,
    72.2,
    73.45,
    73.09,
    72.95,
    72.52,
    72.74,
    72.19
   ]
  },
  "KWEB": {
   "name": "KraneShares CSI China Internet ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 22.56,
   "open": 22.8,
   "prevClose": 22.93,
   "change": -0.37,
   "changePct": -1.61,
   "dayHigh": 23.01,
   "dayLow": 22.56,
   "high52": 38.45,
   "low52": 22.54,
   "volume": 19274728,
   "closes": [
    24.28,
    24.35,
    23.74,
    23.21,
    23.14,
    23.2,
    23.13,
    22.99,
    22.79,
    22.74,
    23.35,
    23.28,
    24.32,
    24.76,
    24.88,
    24.31,
    24.06,
    23.67,
    22.91,
    22.93,
    22.56
   ]
  },
  "LAZR": {
   "name": "Tema Photonics & Optical ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 27.03,
   "open": 27.55,
   "prevClose": 29.25,
   "change": -2.22,
   "changePct": -7.59,
   "dayHigh": 27.5,
   "dayLow": 26.77,
   "high52": 50.82,
   "low52": 25.78,
   "volume": 322394,
   "closes": [
    37.17,
    36.76,
    37.54,
    33.44,
    33.65,
    34.96,
    36.33,
    37.91,
    37.1,
    34.09,
    32.02,
    32.07,
    30.44,
    25.87,
    26.75,
    29.11,
    28.81,
    31.73,
    30.66,
    29.25,
    27.03
   ]
  },
  "LCID": {
   "name": "Lucid Group, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 2.8,
   "open": 2.86,
   "prevClose": 2.95,
   "change": -0.15,
   "changePct": -5.08,
   "dayHigh": 2.9,
   "dayLow": 2.65,
   "high52": 14.26,
   "low52": 2.37,
   "volume": 14682753,
   "closes": [
    3.1,
    3.27,
    3.21,
    3.46,
    3.52,
    3.4,
    3.31,
    3.41,
    3.2,
    3.02,
    3,
    3.02,
    3.37,
    2.98,
    3.29,
    3.6,
    3.77,
    3.67,
    3.26,
    2.95,
    2.8
   ]
  },
  "LEVI": {
   "name": "Levi Strauss & Co.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 24.37,
   "open": 24.3,
   "prevClose": 24.29,
   "change": 0.08,
   "changePct": 0.33,
   "dayHigh": 24.44,
   "dayLow": 23.94,
   "high52": 25.7,
   "low52": 17.72,
   "volume": 3232974,
   "closes": [
    20.63,
    20.85,
    20.93,
    21.36,
    21.13,
    21.84,
    21.78,
    21.63,
    22.61,
    22.5,
    23.03,
    22.87,
    23.8,
    23.1,
    22.87,
    24.1,
    24.39,
    24.09,
    24.04,
    24.29,
    24.37
   ]
  },
  "LLY": {
   "name": "Eli Lilly and Company",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 1431.67,
   "open": 1453.75,
   "prevClose": 1443.5,
   "change": -11.83,
   "changePct": -0.82,
   "dayHigh": 1475.25,
   "dayLow": 1427.66,
   "high52": 1475.25,
   "low52": 850.51,
   "volume": 3074386,
   "closes": [
    1240.34,
    1283.66,
    1270.75,
    1306.69,
    1273.46,
    1279.14,
    1281.91,
    1288.3,
    1373.7,
    1417.54,
    1410.99,
    1409.38,
    1417.99,
    1364.73,
    1354,
    1411.95,
    1432.29,
    1437.29,
    1427.28,
    1443.5,
    1431.67
   ]
  },
  "LMT": {
   "name": "Lockheed Martin Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 585.21,
   "open": 599.92,
   "prevClose": 596.04,
   "change": -10.83,
   "changePct": -1.82,
   "dayHigh": 598.69,
   "dayLow": 581.22,
   "high52": 692,
   "low52": 437.25,
   "volume": 1115610,
   "closes": [
    548.23,
    548.71,
    551.51,
    589.91,
    604.18,
    635.2,
    622.99,
    629.75,
    643.59,
    636.95,
    643.15,
    639,
    595.04,
    576.16,
    567.08,
    588.19,
    603.12,
    610.05,
    604.09,
    596.04,
    585.21
   ]
  },
  "LRCX": {
   "name": "Lam Research Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 210.83,
   "open": 214.33,
   "prevClose": 225.92,
   "change": -15.09,
   "changePct": -6.68,
   "dayHigh": 216.83,
   "dayLow": 209.89,
   "high52": 438.5,
   "low52": 135.5,
   "volume": 12162081,
   "closes": [
    272.2,
    263.45,
    260.81,
    230.15,
    230.1,
    237.5,
    240.85,
    253.82,
    254.39,
    239.11,
    227.56,
    230.72,
    221.43,
    185.2,
    200.44,
    221.31,
    222.39,
    235.88,
    233.78,
    225.92,
    210.83
   ]
  },
  "LULU": {
   "name": "lululemon athletica inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 105.46,
   "open": 106.5,
   "prevClose": 105.65,
   "change": -0.19,
   "changePct": -0.18,
   "dayHigh": 107.59,
   "dayLow": 104.48,
   "high52": 225.98,
   "low52": 90.38,
   "volume": 2522643,
   "closes": [
    97.76,
    99.94,
    96.53,
    104.06,
    99.01,
    102.91,
    104.59,
    105.22,
    109.82,
    107.24,
    107.83,
    106.95,
    112.06,
    111.77,
    110.79,
    112.53,
    110.37,
    107.45,
    104.46,
    105.65,
    105.46
   ]
  },
  "LYFT": {
   "name": "Lyft, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 16.84,
   "open": 17.11,
   "prevClose": 16.98,
   "change": -0.14,
   "changePct": -0.82,
   "dayHigh": 17.65,
   "dayLow": 16.82,
   "high52": 23.33,
   "low52": 12.46,
   "volume": 11249224,
   "closes": [
    16.99,
    17.25,
    16.79,
    17.43,
    16.94,
    17.06,
    16.79,
    16.34,
    16.41,
    16.16,
    16.62,
    16.67,
    18.74,
    17.84,
    17.09,
    16.76,
    17.02,
    17.29,
    16.61,
    16.98,
    16.84
   ]
  },
  "M": {
   "name": "Macy's, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 23.89,
   "open": 24.56,
   "prevClose": 24.7,
   "change": -0.81,
   "changePct": -3.28,
   "dayHigh": 24.61,
   "dayLow": 23.56,
   "high52": 26.59,
   "low52": 16.69,
   "volume": 5562494,
   "closes": [
    23.6,
    23.41,
    23.43,
    24.17,
    24.1,
    23.59,
    23.86,
    23.74,
    24.72,
    24.11,
    24.33,
    23.88,
    25.7,
    24.19,
    23.08,
    24.95,
    25.08,
    24.85,
    24.33,
    24.7,
    23.89
   ]
  },
  "MA": {
   "name": "Mastercard Incorporated",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 661.71,
   "open": 667,
   "prevClose": 661.19,
   "change": 0.52,
   "changePct": 0.08,
   "dayHigh": 668.1,
   "dayLow": 659.48,
   "high52": 681.99,
   "low52": 464.52,
   "volume": 2349251,
   "closes": [
    616.4,
    620.42,
    622.62,
    633.21,
    623.6,
    613.5,
    609.85,
    610.31,
    635.7,
    638.01,
    658.1,
    647.18,
    672.68,
    655.92,
    652.7,
    655.81,
    658.84,
    660.73,
    652.6,
    661.19,
    661.71
   ]
  },
  "MAR": {
   "name": "Marriott International, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 425.7,
   "open": 426.15,
   "prevClose": 423.16,
   "change": 2.54,
   "changePct": 0.6,
   "dayHigh": 430.6,
   "dayLow": 424.25,
   "high52": 433.3,
   "low52": 280.99,
   "volume": 1594906,
   "closes": [
    390.7,
    397.31,
    404,
    396.8,
    390.71,
    394.75,
    390.23,
    394.4,
    399.65,
    399.3,
    416.3,
    416.38,
    424.87,
    417.28,
    416.47,
    417.16,
    428.26,
    429.18,
    424.66,
    423.16,
    425.7
   ]
  },
  "MAT": {
   "name": "Mattel, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 15.23,
   "open": 15.17,
   "prevClose": 15.12,
   "change": 0.11,
   "changePct": 0.73,
   "dayHigh": 15.37,
   "dayLow": 14.95,
   "high52": 22.48,
   "low52": 12.4,
   "volume": 3923708,
   "closes": [
    16.88,
    16.99,
    16.95,
    16.94,
    16.41,
    15.82,
    15.43,
    15.28,
    15.48,
    15.42,
    15.53,
    15.29,
    15.57,
    14.97,
    15.35,
    15.59,
    16,
    16.08,
    15.53,
    15.12,
    15.23
   ]
  },
  "MCD": {
   "name": "McDonald's Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 274.67,
   "open": 277,
   "prevClose": 271.97,
   "change": 2.7,
   "changePct": 0.99,
   "dayHigh": 277.95,
   "dayLow": 274.34,
   "high52": 341.75,
   "low52": 229.2,
   "volume": 5723717,
   "closes": [
    242.67,
    246.52,
    246.25,
    252.63,
    248.46,
    250.83,
    249.47,
    250.5,
    257.38,
    258.12,
    265.64,
    263.04,
    280.22,
    278.04,
    276.52,
    281.44,
    282.17,
    274.8,
    273.63,
    271.97,
    274.67
   ]
  },
  "MCHI": {
   "name": "iShares MSCI China ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 49.05,
   "open": 49.4,
   "prevClose": 49.57,
   "change": -0.52,
   "changePct": -1.05,
   "dayHigh": 49.55,
   "dayLow": 49.01,
   "high52": 64.91,
   "low52": 48.65,
   "volume": 2075235,
   "closes": [
    50.87,
    50.96,
    50.05,
    49.02,
    49,
    49.12,
    49.08,
    49.04,
    48.96,
    49.07,
    49.59,
    49.4,
    51.56,
    52.04,
    51.89,
    51.52,
    51.1,
    50.69,
    49.75,
    49.57,
    49.05
   ]
  },
  "META": {
   "name": "Meta Platforms, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 626.41,
   "open": 640,
   "prevClose": 641.69,
   "change": -15.28,
   "changePct": -2.38,
   "dayHigh": 640.7,
   "dayLow": 620.14,
   "high52": 779.82,
   "low52": 520.26,
   "volume": 11508404,
   "closes": [
    705.44,
    694.25,
    697.52,
    648.85,
    642.62,
    630.56,
    620.19,
    612.49,
    624.52,
    614.99,
    606.73,
    621.03,
    630,
    605.08,
    610.15,
    641.37,
    641.39,
    628.77,
    623.61,
    641.69,
    626.41
   ]
  },
  "MRK": {
   "name": "Merck & Co., Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 144.46,
   "open": 147.9,
   "prevClose": 147.76,
   "change": -3.3,
   "changePct": -2.23,
   "dayHigh": 149.23,
   "dayLow": 144.25,
   "high52": 156.92,
   "low52": 92.11,
   "volume": 8604372,
   "closes": [
    143.63,
    148.3,
    149.88,
    147.24,
    145.27,
    140.61,
    141.82,
    140.93,
    146.33,
    149.52,
    148.36,
    144.67,
    150.36,
    146.94,
    146.73,
    148.76,
    148.05,
    147.18,
    146.95,
    147.76,
    144.46
   ]
  },
  "MRVL": {
   "name": "Marvell Technology, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 145.36,
   "open": 147.56,
   "prevClose": 156.76,
   "change": -11.4,
   "changePct": -7.27,
   "dayHigh": 149.17,
   "dayLow": 144.04,
   "high52": 329.88,
   "low52": 70.69,
   "volume": 21280267,
   "closes": [
    237.09,
    240.42,
    244.76,
    223.47,
    228.51,
    233.78,
    243.57,
    251.65,
    218.34,
    196.4,
    171.41,
    171.97,
    159.8,
    133.55,
    141.2,
    154.6,
    154.39,
    168.8,
    164.45,
    156.76,
    145.36
   ]
  },
  "MSFT": {
   "name": "Microsoft Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 517.99,
   "open": 525.09,
   "prevClose": 523.88,
   "change": -5.89,
   "changePct": -1.12,
   "dayHigh": 527.95,
   "dayLow": 516.83,
   "high52": 559.15,
   "low52": 349.2,
   "volume": 29564193,
   "closes": [
    533.52,
    531.87,
    532.95,
    521.08,
    524.51,
    532.6,
    531.33,
    531.01,
    530.14,
    521.91,
    507.12,
    520.99,
    555.8,
    535.93,
    530.61,
    545.18,
    533.16,
    521.13,
    523,
    523.88,
    517.99
   ]
  },
  "MU": {
   "name": "Micron Technology, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 719.02,
   "open": 734.16,
   "prevClose": 778.31,
   "change": -59.29,
   "changePct": -7.62,
   "dayHigh": 739.12,
   "dayLow": 716.38,
   "high52": 1255,
   "low52": 192.59,
   "volume": 26594903,
   "closes": [
    904.9,
    896.07,
    913.67,
    856.49,
    877.55,
    903.7,
    928.76,
    983.23,
    934.27,
    884.74,
    833.59,
    855.1,
    795.23,
    656.39,
    690,
    733.15,
    725.11,
    811.3,
    798.44,
    778.31,
    719.02
   ]
  },
  "MUFG": {
   "name": "Mitsubishi UFJ Financial Group, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 21.2,
   "open": 21.48,
   "prevClose": 21.83,
   "change": -0.63,
   "changePct": -2.89,
   "dayHigh": 21.61,
   "dayLow": 21.14,
   "high52": 24.26,
   "low52": 14.88,
   "volume": 2963264,
   "closes": [
    21.66,
    21.46,
    21.77,
    21.41,
    21.07,
    21.09,
    21.48,
    21.46,
    21.94,
    21.56,
    21.45,
    21.27,
    21.97,
    21.14,
    20.97,
    21.7,
    21.65,
    21.94,
    21.75,
    21.83,
    21.2
   ]
  },
  "NET": {
   "name": "Cloudflare, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 293.59,
   "open": 298.41,
   "prevClose": 305.81,
   "change": -12.22,
   "changePct": -4,
   "dayHigh": 301.07,
   "dayLow": 290.36,
   "high52": 370.35,
   "low52": 158.83,
   "volume": 3291918,
   "closes": [
    297.58,
    291.69,
    307.22,
    303.61,
    325.73,
    331.86,
    327.8,
    318.72,
    310.3,
    280.7,
    265.17,
    273.62,
    266.58,
    244.51,
    268.75,
    293.75,
    305.8,
    315,
    318.5,
    305.81,
    293.59
   ]
  },
  "NFLX": {
   "name": "Netflix, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 60.75,
   "open": 62.89,
   "prevClose": 62.15,
   "change": -1.4,
   "changePct": -2.25,
   "dayHigh": 62.98,
   "dayLow": 60.48,
   "high52": 115.25,
   "low52": 60.48,
   "volume": 35762374,
   "closes": [
    69.85,
    68.69,
    65.04,
    67.05,
    65.85,
    63.9,
    62.52,
    61.99,
    62.05,
    62.08,
    62.34,
    63.42,
    66.39,
    65.56,
    63.41,
    63.95,
    63.26,
    64.54,
    62.69,
    62.15,
    60.75
   ]
  },
  "NIO": {
   "name": "NIO Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 2.72,
   "open": 2.86,
   "prevClose": 2.9,
   "change": -0.18,
   "changePct": -6.21,
   "dayHigh": 2.87,
   "dayLow": 2.71,
   "high52": 7,
   "low52": 2.71,
   "volume": 82860082,
   "closes": [
    3.39,
    3.43,
    3.36,
    3.31,
    3.29,
    3.26,
    3.29,
    3.32,
    3.32,
    3.21,
    3.19,
    3.19,
    3.3,
    3.2,
    3.39,
    3.41,
    3.28,
    3.24,
    3.05,
    2.9,
    2.72
   ]
  },
  "NKE": {
   "name": "NIKE, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 38.26,
   "open": 38.34,
   "prevClose": 37.99,
   "change": 0.27,
   "changePct": 0.71,
   "dayHigh": 38.71,
   "dayLow": 37.79,
   "high52": 69.14,
   "low52": 31.97,
   "volume": 18840349,
   "closes": [
    37.21,
    37.88,
    37.53,
    38.32,
    37.3,
    37.91,
    37.56,
    37.15,
    38.42,
    38.67,
    39.12,
    38.48,
    40.49,
    39.56,
    38.59,
    39.88,
    38.67,
    38.32,
    37.76,
    37.99,
    38.26
   ]
  },
  "NOC": {
   "name": "Northrop Grumman Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 545.65,
   "open": 553.98,
   "prevClose": 550.43,
   "change": -4.78,
   "changePct": -0.87,
   "dayHigh": 554.96,
   "dayLow": 542.96,
   "high52": 774,
   "low52": 470.06,
   "volume": 830853,
   "closes": [
    510.65,
    534,
    539.31,
    552.35,
    551.44,
    565.41,
    551.23,
    552.77,
    562.36,
    557.54,
    555.32,
    550.3,
    525.35,
    525.25,
    525.01,
    539.07,
    548.61,
    550.96,
    549.13,
    550.43,
    545.65
   ]
  },
  "NVD": {
   "name": "Graniteshares 2x Short NVDA Daily ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 7.2,
   "open": 6.98,
   "prevClose": 6.65,
   "change": 0.55,
   "changePct": 8.27,
   "dayHigh": 7.3,
   "dayLow": 6.68,
   "high52": 9.76,
   "low52": 3.19,
   "volume": 80553866,
   "closes": [
    3.98,
    4.02,
    3.82,
    4.15,
    4.19,
    3.99,
    3.93,
    4.01,
    4.09,
    4.43,
    4.54,
    4.33,
    4.61,
    5.47,
    5.17,
    5.62,
    6.23,
    5.87,
    6.4,
    6.65,
    7.2
   ]
  },
  "NVDA": {
   "name": "NVIDIA Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 156.14,
   "open": 159.02,
   "prevClose": 162.85,
   "change": -6.71,
   "changePct": -4.12,
   "dayHigh": 163,
   "dayLow": 155.01,
   "high52": 243.37,
   "low52": 148.8,
   "volume": 329959344,
   "closes": [
    217.09,
    216.47,
    221.97,
    212.21,
    210.96,
    216,
    217.94,
    215.38,
    213.66,
    204.64,
    202.06,
    206.69,
    200.13,
    181.6,
    186.64,
    178.67,
    168.89,
    173.73,
    166.19,
    162.85,
    156.14
   ]
  },
  "NVDL": {
   "name": "GraniteShares 2x Long NVDA Daily ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 16.35,
   "open": 16.97,
   "prevClose": 17.83,
   "change": -1.48,
   "changePct": -8.3,
   "dayHigh": 17.76,
   "dayLow": 16.11,
   "high52": 43.27,
   "low52": 14.54,
   "volume": 42032806,
   "closes": [
    32.87,
    32.66,
    34.3,
    31.32,
    30.91,
    32.37,
    32.92,
    32.15,
    31.6,
    28.97,
    28.24,
    29.43,
    27.64,
    22.5,
    23.71,
    21.64,
    19.28,
    20.4,
    18.57,
    17.83,
    16.35
   ]
  },
  "NVO": {
   "name": "Novo Nordisk A/S",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 41.6,
   "open": 42.05,
   "prevClose": 41.63,
   "change": -0.03,
   "changePct": -0.07,
   "dayHigh": 42.3,
   "dayLow": 41.44,
   "high52": 64.16,
   "low52": 35.12,
   "volume": 15989016,
   "closes": [
    38.42,
    39.35,
    39.06,
    39.43,
    39.05,
    39.13,
    38.67,
    38.29,
    39.14,
    40,
    40.45,
    40.19,
    42.18,
    40.3,
    40.31,
    41.38,
    40.7,
    41.09,
    40.65,
    41.63,
    41.6
   ]
  },
  "NXPI": {
   "name": "NXP Semiconductors N.V.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 254.19,
   "open": 261.47,
   "prevClose": 265.09,
   "change": -10.9,
   "changePct": -4.11,
   "dayHigh": 262.12,
   "dayLow": 253.51,
   "high52": 339.95,
   "low52": 183,
   "volume": 4707255,
   "closes": [
    230.19,
    237.6,
    242.36,
    237.79,
    234.92,
    245.83,
    253.5,
    251.69,
    266,
    259.61,
    257.24,
    262.79,
    265.01,
    244.43,
    248.29,
    256.42,
    261.56,
    269.51,
    267.29,
    265.09,
    254.19
   ]
  },
  "OIH": {
   "name": "VanEck Oil Services ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 361.14,
   "open": 369.46,
   "prevClose": 375.55,
   "change": -14.41,
   "changePct": -3.84,
   "dayHigh": 370.78,
   "dayLow": 359.86,
   "high52": 459.28,
   "low52": 270.55,
   "volume": 230461,
   "closes": [
    385.12,
    384.89,
    393.58,
    377,
    397.36,
    402.4,
    408.87,
    409.1,
    407.9,
    411.57,
    389.03,
    385.11,
    366.06,
    347.65,
    356.15,
    360.58,
    359.33,
    369.54,
    369.14,
    375.55,
    361.14
   ]
  },
  "OPEN": {
   "name": "Opendoor Technologies Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 1.13,
   "open": 1.14,
   "prevClose": 1.19,
   "change": -0.06,
   "changePct": -5.04,
   "dayHigh": 1.21,
   "dayLow": 1.09,
   "high52": 8.26,
   "low52": 1.09,
   "volume": 42773403,
   "closes": [
    2.05,
    2.06,
    1.95,
    2.02,
    1.98,
    1.93,
    1.91,
    1.91,
    1.9,
    1.8,
    1.8,
    1.74,
    1.98,
    1.79,
    1.4,
    1.41,
    1.31,
    1.37,
    1.24,
    1.19,
    1.13
   ]
  },
  "ORCL": {
   "name": "Oracle Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 119.09,
   "open": 122.78,
   "prevClose": 125.35,
   "change": -6.26,
   "changePct": -4.99,
   "dayHigh": 123.14,
   "dayLow": 118.27,
   "high52": 250.25,
   "low52": 109.21,
   "volume": 20002041,
   "closes": [
    129.59,
    131.14,
    129.13,
    125.54,
    126.16,
    126.06,
    130.53,
    144.54,
    139.56,
    130.67,
    119.22,
    126.19,
    123.73,
    115.16,
    116.1,
    119.79,
    117.98,
    128.38,
    127.11,
    125.35,
    119.09
   ]
  },
  "PDD": {
   "name": "PDD Holdings Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 78.11,
   "open": 79.1,
   "prevClose": 78.97,
   "change": -0.86,
   "changePct": -1.09,
   "dayHigh": 79.88,
   "dayLow": 77.79,
   "high52": 131.57,
   "low52": 71.94,
   "volume": 4816375,
   "closes": [
    81.39,
    81.63,
    78.72,
    79.17,
    79.04,
    78.13,
    78.4,
    77.47,
    79.28,
    78.61,
    81.68,
    80.17,
    82.15,
    83.95,
    83.03,
    80.5,
    79.4,
    79.01,
    77.53,
    78.97,
    78.11
   ]
  },
  "PENN": {
   "name": "PENN Entertainment, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 17.78,
   "open": 17.45,
   "prevClose": 17.5,
   "change": 0.28,
   "changePct": 1.6,
   "dayHigh": 17.79,
   "dayLow": 17.23,
   "high52": 22.36,
   "low52": 11.65,
   "volume": 2021128,
   "closes": [
    14.71,
    14.96,
    14.89,
    15.46,
    14.5,
    14.9,
    14.83,
    14.72,
    15.33,
    15.89,
    17.02,
    17.07,
    17.44,
    17.34,
    17.43,
    18.54,
    18.45,
    18.15,
    17.53,
    17.5,
    17.78
   ]
  },
  "PEP": {
   "name": "PepsiCo, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 146.43,
   "open": 146.73,
   "prevClose": 145.44,
   "change": 0.99,
   "changePct": 0.68,
   "dayHigh": 148.25,
   "dayLow": 146.18,
   "high52": 171.48,
   "low52": 123.47,
   "volume": 10593689,
   "closes": [
    133.57,
    134.02,
    134.7,
    138.83,
    135.77,
    135.46,
    133.5,
    132.63,
    133.79,
    137.34,
    140.42,
    137.27,
    142.42,
    142.71,
    141.34,
    141.88,
    143.61,
    143.94,
    142.26,
    145.44,
    146.43
   ]
  },
  "PFE": {
   "name": "Pfizer Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 28.86,
   "open": 29.23,
   "prevClose": 28.89,
   "change": -0.03,
   "changePct": -0.1,
   "dayHigh": 29.28,
   "dayLow": 28.81,
   "high52": 31.44,
   "low52": 23.62,
   "volume": 30818817,
   "closes": [
    29.44,
    30.11,
    29.85,
    30.42,
    30.03,
    29.79,
    29.8,
    29.45,
    29.95,
    30.52,
    30.67,
    30,
    30.79,
    29.88,
    29.39,
    29.23,
    29.36,
    29.45,
    28.83,
    28.89,
    28.86
   ]
  },
  "PG": {
   "name": "The Procter & Gamble Company",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 173.02,
   "open": 172.16,
   "prevClose": 169.8,
   "change": 3.22,
   "changePct": 1.9,
   "dayHigh": 173.57,
   "dayLow": 171.93,
   "high52": 173.57,
   "low52": 137.62,
   "volume": 13095927,
   "closes": [
    157.69,
    159.32,
    156.84,
    165.59,
    161.02,
    159.92,
    159.23,
    158.26,
    160.59,
    161.57,
    163.56,
    162.06,
    167.32,
    167.1,
    165.4,
    168.32,
    168.66,
    167.67,
    168.03,
    169.8,
    173.02
   ]
  },
  "PLAY": {
   "name": "Dave & Buster's Entertainment, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 7.52,
   "open": 7.9,
   "prevClose": 8.02,
   "change": -0.5,
   "changePct": -6.23,
   "dayHigh": 8.06,
   "dayLow": 7.47,
   "high52": 22.1,
   "low52": 6.26,
   "volume": 1033557,
   "closes": [
    7.71,
    7.79,
    7.23,
    7.46,
    6.96,
    7.07,
    7.58,
    7.71,
    8.13,
    7.83,
    8.51,
    8.22,
    8.78,
    8.15,
    7.81,
    8.19,
    8.06,
    8.03,
    7.85,
    8.02,
    7.52
   ]
  },
  "PLNT": {
   "name": "Planet Fitness, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 61.36,
   "open": 61.23,
   "prevClose": 61.18,
   "change": 0.18,
   "changePct": 0.29,
   "dayHigh": 61.88,
   "dayLow": 60.9,
   "high52": 114.26,
   "low52": 37.03,
   "volume": 1158040,
   "closes": [
    52.89,
    52.96,
    51.69,
    53.27,
    52.52,
    52.44,
    52.26,
    52.63,
    53.72,
    53.58,
    55.65,
    55.03,
    57.34,
    60.07,
    60.31,
    61.11,
    61.34,
    61.19,
    60.15,
    61.18,
    61.36
   ]
  },
  "PLTR": {
   "name": "Palantir Technologies Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 160.39,
   "open": 165.76,
   "prevClose": 167.99,
   "change": -7.6,
   "changePct": -4.52,
   "dayHigh": 166.09,
   "dayLow": 158.68,
   "high52": 212.94,
   "low52": 106.37,
   "volume": 17586678,
   "closes": [
    194.15,
    192.6,
    201.72,
    196.19,
    196.75,
    198.84,
    198.73,
    196.81,
    196.42,
    184.11,
    178.34,
    175.4,
    171.7,
    154.99,
    160.38,
    169.2,
    168.82,
    172.4,
    171.58,
    167.99,
    160.39
   ]
  },
  "PLUG": {
   "name": "Plug Power Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 1.07,
   "open": 1.1,
   "prevClose": 1.11,
   "change": -0.04,
   "changePct": -3.6,
   "dayHigh": 1.12,
   "dayLow": 1.05,
   "high52": 4.33,
   "low52": 1.05,
   "volume": 30158668,
   "closes": [
    1.37,
    1.4,
    1.41,
    1.38,
    1.38,
    1.37,
    1.4,
    1.42,
    1.42,
    1.37,
    1.31,
    1.41,
    1.46,
    1.35,
    1.45,
    1.5,
    1.37,
    1.36,
    1.24,
    1.11,
    1.07
   ]
  },
  "PTON": {
   "name": "Peloton Interactive, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 5.33,
   "open": 5.65,
   "prevClose": 5.7,
   "change": -0.37,
   "changePct": -6.49,
   "dayHigh": 5.78,
   "dayLow": 5.31,
   "high52": 7.42,
   "low52": 3.65,
   "volume": 11682594,
   "closes": [
    5.23,
    5.45,
    5.24,
    5.46,
    5.37,
    5.25,
    5.3,
    5.27,
    5.28,
    5.12,
    5.3,
    5.31,
    5.46,
    5.66,
    5.61,
    5.95,
    5.81,
    5.72,
    5.53,
    5.7,
    5.33
   ]
  },
  "PYPL": {
   "name": "PayPal Holdings, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 58.83,
   "open": 59.38,
   "prevClose": 59.28,
   "change": -0.45,
   "changePct": -0.76,
   "dayHigh": 59.67,
   "dayLow": 58.5,
   "high52": 63.93,
   "low52": 38.46,
   "volume": 8722115,
   "closes": [
    56.51,
    57.14,
    57.2,
    57.53,
    57.02,
    54.99,
    56.09,
    56.55,
    56.95,
    57.01,
    58.78,
    58.21,
    60.2,
    58.96,
    59.24,
    60.05,
    58.78,
    59.48,
    58.3,
    59.28,
    58.83
   ]
  },
  "QCOM": {
   "name": "QUALCOMM Incorporated",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 168.52,
   "open": 169.24,
   "prevClose": 172.47,
   "change": -3.95,
   "changePct": -2.29,
   "dayHigh": 172.92,
   "dayLow": 168.14,
   "high52": 259.92,
   "low52": 121.99,
   "volume": 11804113,
   "closes": [
    173.53,
    175.71,
    177.96,
    172.83,
    175.91,
    179.6,
    184.17,
    182.97,
    185.41,
    164.79,
    162.08,
    164.43,
    173.19,
    156.75,
    165.41,
    171.47,
    173.53,
    176.57,
    177.14,
    172.47,
    168.52
   ]
  },
  "QQQ": {
   "name": "Invesco QQQ Trust",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 661.75,
   "open": 671.04,
   "prevClose": 679.89,
   "change": -18.14,
   "changePct": -2.67,
   "dayHigh": 672.14,
   "dayLow": 660.48,
   "high52": 762.86,
   "low52": 555.6,
   "volume": 41810606,
   "closes": [
    718.36,
    717.63,
    725.2,
    704.47,
    704.4,
    712.2,
    721.25,
    725.61,
    715.34,
    690.49,
    681.09,
    685.28,
    691.95,
    647.05,
    656.1,
    679.35,
    674.76,
    690.38,
    688.17,
    679.89,
    661.75
   ]
  },
  "QS": {
   "name": "QuantumScape Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 3.43,
   "open": 3.58,
   "prevClose": 3.68,
   "change": -0.25,
   "changePct": -6.79,
   "dayHigh": 3.6,
   "dayLow": 3.4,
   "high52": 13.8,
   "low52": 3.4,
   "volume": 15162693,
   "closes": [
    3.89,
    3.98,
    3.98,
    4.15,
    4.03,
    3.9,
    4.18,
    4.24,
    4.2,
    4.06,
    4.02,
    4.12,
    4.43,
    4.11,
    4.28,
    4.57,
    4.45,
    4.21,
    3.88,
    3.68,
    3.43
   ]
  },
  "RBLX": {
   "name": "Roblox Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 46.12,
   "open": 49.13,
   "prevClose": 49.91,
   "change": -3.79,
   "changePct": -7.59,
   "dayHigh": 49.14,
   "dayLow": 45.55,
   "high52": 103.78,
   "low52": 33.88,
   "volume": 8977803,
   "closes": [
    50.75,
    52.35,
    52.55,
    53.96,
    52.89,
    54.37,
    54.47,
    53.28,
    52.46,
    42.99,
    42.88,
    45.45,
    49.31,
    47.65,
    49.3,
    51.6,
    51.19,
    52.61,
    51.42,
    49.91,
    46.12
   ]
  },
  "RH": {
   "name": "RH",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 126.16,
   "open": 127.45,
   "prevClose": 129.39,
   "change": -3.23,
   "changePct": -2.5,
   "dayHigh": 127.63,
   "dayLow": 124.41,
   "high52": 239.4,
   "low52": 106.3,
   "volume": 686977,
   "closes": [
    114.03,
    119.74,
    128.01,
    140.15,
    137.43,
    135.72,
    140.76,
    145.06,
    150.79,
    146.66,
    146.52,
    134.13,
    144.9,
    137.43,
    130.96,
    136.61,
    134.82,
    135.9,
    129.17,
    129.39,
    126.16
   ]
  },
  "RIG": {
   "name": "Transocean Ltd.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 5.22,
   "open": 5.42,
   "prevClose": 5.54,
   "change": -0.32,
   "changePct": -5.78,
   "dayHigh": 5.51,
   "dayLow": 5.19,
   "high52": 7.66,
   "low52": 3.68,
   "volume": 31190780,
   "closes": [
    5.89,
    5.82,
    6.04,
    6.08,
    6.41,
    6.53,
    6.46,
    6.71,
    6.69,
    6.94,
    6.23,
    5.9,
    5.45,
    5.1,
    5.24,
    5.17,
    5.18,
    5.31,
    5.32,
    5.54,
    5.22
   ]
  },
  "RIVN": {
   "name": "Rivian Automotive, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 12.1,
   "open": 12.06,
   "prevClose": 12.18,
   "change": -0.08,
   "changePct": -0.66,
   "dayHigh": 12.38,
   "dayLow": 11.96,
   "high52": 22.69,
   "low52": 11.38,
   "volume": 34976459,
   "closes": [
    12.34,
    12.43,
    12.46,
    12.06,
    11.83,
    11.43,
    11.82,
    11.67,
    11.45,
    12.16,
    13.19,
    13.29,
    14.06,
    13.29,
    13.61,
    14.01,
    13.7,
    13.54,
    12.8,
    12.18,
    12.1
   ]
  },
  "RKLB": {
   "name": "Rocket Lab Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 57.37,
   "open": 59.65,
   "prevClose": 61.53,
   "change": -4.16,
   "changePct": -6.76,
   "dayHigh": 61.9,
   "dayLow": 57.16,
   "high52": 151,
   "low52": 37.57,
   "volume": 13641185,
   "closes": [
    51.36,
    50.9,
    53.67,
    51.22,
    52.6,
    53.82,
    58.31,
    58.6,
    59.1,
    54.73,
    52.07,
    54.43,
    52.37,
    45.99,
    53.07,
    58.86,
    62.71,
    66.15,
    64.07,
    61.53,
    57.37
   ]
  },
  "RTX": {
   "name": "RTX Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 194.89,
   "open": 199.67,
   "prevClose": 198.58,
   "change": -3.69,
   "changePct": -1.86,
   "dayHigh": 200,
   "dayLow": 194.21,
   "high52": 226.88,
   "low52": 166.74,
   "volume": 3582467,
   "closes": [
    192.11,
    193.34,
    191.6,
    194.71,
    191.01,
    197.48,
    194.6,
    195.84,
    199.4,
    199.8,
    202.79,
    203.82,
    198.43,
    191.88,
    189.53,
    196.31,
    200.27,
    201.29,
    198.36,
    198.58,
    194.89
   ]
  },
  "SAP": {
   "name": "SAP SE",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 233.83,
   "open": 235.47,
   "prevClose": 234.9,
   "change": -1.07,
   "changePct": -0.46,
   "dayHigh": 236.26,
   "dayLow": 233.21,
   "high52": 255.9,
   "low52": 144.97,
   "volume": 1355653,
   "closes": [
    226.03,
    228.98,
    232.73,
    240.59,
    238.14,
    238.55,
    235.8,
    236.93,
    234.07,
    235.02,
    233.62,
    230.31,
    240.04,
    243.53,
    233.45,
    237.42,
    233.74,
    234.1,
    234.06,
    234.9,
    233.83
   ]
  },
  "SBUX": {
   "name": "Starbucks Corporation",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 108.72,
   "open": 107.69,
   "prevClose": 106.44,
   "change": 2.28,
   "changePct": 2.14,
   "dayHigh": 110.11,
   "dayLow": 107.59,
   "high52": 111.5,
   "low52": 81.97,
   "volume": 7934540,
   "closes": [
    97.87,
    99.37,
    99.08,
    101.91,
    100.8,
    102.69,
    103.04,
    103.2,
    105.51,
    103.67,
    104.4,
    104.77,
    109.7,
    106.16,
    105.41,
    109.44,
    109.95,
    109.89,
    107.26,
    106.44,
    108.72
   ]
  },
  "SCJ": {
   "name": "iShares MSCI Japan Small-Cap ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 104.25,
   "open": 105.06,
   "prevClose": 106.08,
   "change": -1.83,
   "changePct": -1.73,
   "dayHigh": 105.12,
   "dayLow": 104.25,
   "high52": 111.44,
   "low52": 88.54,
   "volume": 29409,
   "closes": [
    107.75,
    107.43,
    107.55,
    106.89,
    106.25,
    106.77,
    107.76,
    106.79,
    106.78,
    105.3,
    105.98,
    105.54,
    107.08,
    101.69,
    100.99,
    104.43,
    104.8,
    105.41,
    105.35,
    106.08,
    104.25
   ]
  },
  "SHAK": {
   "name": "Shake Shack Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 73.15,
   "open": 74.47,
   "prevClose": 74.98,
   "change": -1.83,
   "changePct": -2.44,
   "dayHigh": 75.34,
   "dayLow": 71.71,
   "high52": 107.46,
   "low52": 51.6,
   "volume": 992165,
   "closes": [
    71.87,
    69.74,
    67.84,
    67.88,
    65.16,
    64.89,
    64.54,
    67.22,
    70.51,
    70.48,
    72.46,
    70.14,
    72.82,
    69.82,
    71.89,
    77.15,
    75.9,
    75.04,
    72.68,
    74.98,
    73.15
   ]
  },
  "SHOP": {
   "name": "Shopify Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 147.81,
   "open": 145.16,
   "prevClose": 147.09,
   "change": 0.72,
   "changePct": 0.49,
   "dayHigh": 150.33,
   "dayLow": 141.56,
   "high52": 180.88,
   "low52": 94,
   "volume": 6565358,
   "closes": [
    171.06,
    173.48,
    174.29,
    168.81,
    168.68,
    168.18,
    165.81,
    168.22,
    166.89,
    157.49,
    156.22,
    142.57,
    153.03,
    143.75,
    148.91,
    152.06,
    146.61,
    149.26,
    146.78,
    147.09,
    147.81
   ]
  },
  "SIRI": {
   "name": "Sirius XM Holdings Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 31.98,
   "open": 31.99,
   "prevClose": 31.85,
   "change": 0.13,
   "changePct": 0.41,
   "dayHigh": 32.16,
   "dayLow": 31.47,
   "high52": 33.76,
   "low52": 19.77,
   "volume": 2813958,
   "closes": [
    26.84,
    27.16,
    26.96,
    27.54,
    27.63,
    27.42,
    27.25,
    27.32,
    28.67,
    29.01,
    29.57,
    30.8,
    33.4,
    33.22,
    32.4,
    32.67,
    32.24,
    32.26,
    31.74,
    31.85,
    31.98
   ]
  },
  "SLB": {
   "name": "SLB N.V.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 50.08,
   "open": 50.99,
   "prevClose": 51.67,
   "change": -1.59,
   "changePct": -3.08,
   "dayHigh": 51.21,
   "dayLow": 49.88,
   "high52": 60.46,
   "low52": 34.65,
   "volume": 10239159,
   "closes": [
    49.09,
    49.98,
    51.1,
    49.55,
    53.06,
    53.08,
    54.08,
    53.75,
    53.81,
    53.74,
    52.31,
    52.13,
    51.56,
    49.64,
    49.92,
    50.38,
    49.9,
    50.96,
    50.91,
    51.67,
    50.08
   ]
  },
  "SMH": {
   "name": "VanEck Semiconductor ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 461.9,
   "open": 468.71,
   "prevClose": 486.75,
   "change": -24.85,
   "changePct": -5.11,
   "dayHigh": 473.32,
   "dayLow": 460.66,
   "high52": 671.83,
   "low52": 315.05,
   "volume": 9819112,
   "closes": [
    548.46,
    546.36,
    556.7,
    523.35,
    527.2,
    541.62,
    557.98,
    567.67,
    561.67,
    522.49,
    508.31,
    518.52,
    504.27,
    447.73,
    463.96,
    487.41,
    483.63,
    506.96,
    501.73,
    486.75,
    461.9
   ]
  },
  "SMIN": {
   "name": "iShares MSCI India Small-Cap ETF",
   "exchange": "Cboe US",
   "type": "ETF",
   "price": 70.42,
   "open": 70.59,
   "prevClose": 71.13,
   "change": -0.71,
   "changePct": -1,
   "dayHigh": 70.73,
   "dayLow": 70.33,
   "high52": 74.17,
   "low52": 57.78,
   "volume": 46214,
   "closes": [
    68.51,
    68.93,
    67.39,
    67.07,
    65.22,
    65.57,
    66.74,
    66.81,
    67.47,
    66.76,
    67.84,
    67.59,
    69.7,
    69.17,
    69.22,
    70.57,
    70.85,
    70.82,
    71.26,
    71.13,
    70.42
   ]
  },
  "SNAP": {
   "name": "Snap Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 5.09,
   "open": 5.11,
   "prevClose": 5.26,
   "change": -0.17,
   "changePct": -3.23,
   "dayHigh": 5.17,
   "dayLow": 4.99,
   "high52": 9.07,
   "low52": 3.81,
   "volume": 46689125,
   "closes": [
    6.27,
    6.38,
    6.35,
    6.35,
    6.34,
    6.34,
    6.08,
    5.96,
    5.68,
    5.34,
    5.45,
    5.59,
    5.92,
    5.09,
    4.96,
    5.05,
    5,
    5.34,
    5.22,
    5.26,
    5.09
   ]
  },
  "SNBR": {
   "name": null,
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": null,
   "open": null,
   "prevClose": null,
   "change": null,
   "changePct": null,
   "dayHigh": null,
   "dayLow": null,
   "high52": null,
   "low52": null,
   "volume": null,
   "closes": []
  },
  "SNOW": {
   "name": "Snowflake Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 280.54,
   "open": 285,
   "prevClose": 291,
   "change": -10.46,
   "changePct": -3.59,
   "dayHigh": 286.64,
   "dayLow": 278.69,
   "high52": 384.56,
   "low52": 118.3,
   "volume": 2499793,
   "closes": [
    315.35,
    319.61,
    322.73,
    313.96,
    325.43,
    334.95,
    337.42,
    339.91,
    330.27,
    306.08,
    290.68,
    295.04,
    290.6,
    269.54,
    275.88,
    291.14,
    295.76,
    301.22,
    298.7,
    291,
    280.54
   ]
  },
  "SONO": {
   "name": "Sonos, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 17.42,
   "open": 18.19,
   "prevClose": 17.97,
   "change": -0.55,
   "changePct": -3.06,
   "dayHigh": 18.35,
   "dayLow": 17.33,
   "high52": 19.82,
   "low52": 12.44,
   "volume": 1838146,
   "closes": [
    16.93,
    17.37,
    17.47,
    17.71,
    17.54,
    17.59,
    17.87,
    17.75,
    17.46,
    16.17,
    15.73,
    15.94,
    16.77,
    16.33,
    16.41,
    17.01,
    16.89,
    19.06,
    18.11,
    17.97,
    17.42
   ]
  },
  "SONY": {
   "name": "Sony Group Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 27.04,
   "open": 27.15,
   "prevClose": 27.07,
   "change": -0.03,
   "changePct": -0.11,
   "dayHigh": 27.19,
   "dayLow": 26.9,
   "high52": 29.41,
   "low52": 19.32,
   "volume": 3714444,
   "closes": [
    24.77,
    25.21,
    25.1,
    26.2,
    26.08,
    26.03,
    25.64,
    25.22,
    25.47,
    25.3,
    25.51,
    25.39,
    25.95,
    27.54,
    27,
    27.06,
    26.71,
    26.49,
    26.66,
    27.07,
    27.04
   ]
  },
  "SOUN": {
   "name": "SoundHound AI, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 3.23,
   "open": 3.38,
   "prevClose": 3.49,
   "change": -0.26,
   "changePct": -7.45,
   "dayHigh": 3.39,
   "dayLow": 3.2,
   "high52": 13.19,
   "low52": 3.2,
   "volume": 19760291,
   "closes": [
    4.65,
    4.7,
    4.61,
    4.5,
    4.43,
    4.24,
    4.37,
    4.44,
    4.36,
    4.22,
    4.09,
    4.12,
    4.32,
    4.26,
    4.11,
    4.05,
    3.87,
    3.91,
    3.6,
    3.49,
    3.23
   ]
  },
  "SOXL": {
   "name": "Direxion Daily Semiconductor Bull 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 48.76,
   "open": 51.1,
   "prevClose": 58.32,
   "change": -9.56,
   "changePct": -16.39,
   "dayHigh": 52.65,
   "dayLow": 48.37,
   "high52": 302,
   "low52": 28.12,
   "volume": 179418130,
   "closes": [
    98.65,
    97.55,
    103.24,
    82.11,
    83.56,
    90.5,
    101.08,
    107.35,
    102.39,
    77.05,
    68.17,
    73.12,
    66.68,
    40.87,
    45.97,
    56.2,
    56.06,
    66.03,
    65.53,
    58.32,
    48.76
   ]
  },
  "SOXS": {
   "name": "Direxion Daily Semiconductor Bear 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 59.18,
   "open": 57.18,
   "prevClose": 50.78,
   "change": 8.4,
   "changePct": 16.54,
   "dayHigh": 59.42,
   "dayLow": 55.71,
   "high52": 1030,
   "low52": 28.46,
   "volume": 86611143,
   "closes": [
    46.63,
    47.13,
    44.29,
    53.45,
    52.46,
    47.98,
    42.5,
    39.78,
    41.68,
    52.08,
    58.09,
    53.64,
    58.34,
    81.22,
    70.95,
    55.15,
    55.36,
    45.32,
    45.72,
    50.78,
    59.18
   ]
  },
  "SPCE": {
   "name": "Virgin Galactic Holdings, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 1.56,
   "open": 1.85,
   "prevClose": 1.84,
   "change": -0.28,
   "changePct": -15.22,
   "dayHigh": 1.86,
   "dayLow": 1.56,
   "high52": 8.9,
   "low52": 1.56,
   "volume": 22959225,
   "closes": [
    2.34,
    2.37,
    2.44,
    2.42,
    2.46,
    2.56,
    2.69,
    2.66,
    2.73,
    2.58,
    2.47,
    2.5,
    2.51,
    2.38,
    2.77,
    2.87,
    2.79,
    2.87,
    2.67,
    1.84,
    1.56
   ]
  },
  "SPOT": {
   "name": "Spotify Technology S.A.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 611.73,
   "open": 618.56,
   "prevClose": 612.63,
   "change": -0.9,
   "changePct": -0.15,
   "dayHigh": 619.06,
   "dayLow": 598.56,
   "high52": 644.57,
   "low52": 405,
   "volume": 954516,
   "closes": [
    518.76,
    526.08,
    525.34,
    583.66,
    584.22,
    572.36,
    555.45,
    538.4,
    557.24,
    593.44,
    594.04,
    600.09,
    627.66,
    614.41,
    603.01,
    609.1,
    606.22,
    609.12,
    598.51,
    612.63,
    611.73
   ]
  },
  "SPXL": {
   "name": "Direxion Daily S&P500 Bull 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 250.09,
   "open": 260.15,
   "prevClose": 265.1,
   "change": -15.01,
   "changePct": -5.66,
   "dayHigh": 260.28,
   "dayLow": 247.98,
   "high52": 303.18,
   "low52": 168.04,
   "volume": 2380077,
   "closes": [
    283.62,
    286.27,
    290.87,
    280.41,
    275.63,
    281.52,
    286.21,
    288.95,
    285.67,
    270.35,
    266.32,
    268.76,
    281.79,
    244.98,
    246.75,
    264.01,
    261.05,
    271.18,
    268.38,
    265.1,
    250.09
   ]
  },
  "SPXS": {
   "name": "Direxion Daily S&P 500 Bear 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 26.93,
   "open": 25.96,
   "prevClose": 25.48,
   "change": 1.45,
   "changePct": 5.69,
   "dayHigh": 27.14,
   "dayLow": 25.95,
   "high52": 44.83,
   "low52": 23.04,
   "volume": 13229119,
   "closes": [
    24.5,
    24.27,
    23.91,
    24.78,
    25.2,
    24.67,
    24.27,
    24.01,
    24.3,
    25.63,
    26.01,
    25.79,
    24.53,
    27.78,
    27.55,
    25.62,
    25.9,
    24.89,
    25.15,
    25.48,
    26.93
   ]
  },
  "SPXU": {
   "name": "ProShares UltraPro Short S&P500",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 37.84,
   "open": 36.48,
   "prevClose": 35.79,
   "change": 2.05,
   "changePct": 5.73,
   "dayHigh": 38.13,
   "dayLow": 36.47,
   "high52": 62.85,
   "low52": 32.38,
   "volume": 8508921,
   "closes": [
    34.43,
    34.11,
    33.59,
    34.79,
    35.41,
    34.66,
    34.07,
    33.73,
    34.15,
    36,
    36.54,
    36.23,
    34.46,
    39.01,
    38.72,
    36,
    36.41,
    34.99,
    35.36,
    35.79,
    37.84
   ]
  },
  "SPY": {
   "name": "State Street SPDR S&P 500 ETF Trust",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 739.95,
   "open": 749.66,
   "prevClose": 754.37,
   "change": -14.42,
   "changePct": -1.91,
   "dayHigh": 749.82,
   "dayLow": 738.07,
   "high52": 781.62,
   "low52": 629.28,
   "volume": 67827833,
   "closes": [
    766.48,
    769.05,
    773.09,
    763.96,
    759.97,
    765.37,
    769.66,
    772.31,
    769.36,
    755.72,
    752.1,
    754.35,
    766.81,
    733,
    735.29,
    752.69,
    749.92,
    759.81,
    757.12,
    754.37,
    739.95
   ]
  },
  "SQQQ": {
   "name": "ProShares UltraPro Short QQQ",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 45.9,
   "open": 44.16,
   "prevClose": 42.46,
   "change": 3.44,
   "changePct": 8.1,
   "dayHigh": 46.12,
   "dayLow": 43.95,
   "high52": 90.72,
   "low52": 31.42,
   "volume": 50598835,
   "closes": [
    37.52,
    37.68,
    36.48,
    39.6,
    39.68,
    38.38,
    36.93,
    36.28,
    37.83,
    41.83,
    43.55,
    42.75,
    41.56,
    49.55,
    47.7,
    42.79,
    43.56,
    40.55,
    40.93,
    42.46,
    45.9
   ]
  },
  "SSNLF": {
   "name": "Samsung Electronics Co., Ltd.",
   "exchange": "OTC Markets OTCPK",
   "type": "EQUITY",
   "price": 65.21,
   "open": 65.21,
   "prevClose": 65.21,
   "change": 0,
   "changePct": 0,
   "dayHigh": 40.6,
   "dayLow": 40.6,
   "high52": 65.21,
   "low52": 40.6,
   "volume": 200,
   "closes": [
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21,
    65.21
   ]
  },
  "TECL": {
   "name": "Direxion Daily Technology Bull 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 127.76,
   "open": 132.85,
   "prevClose": 141.65,
   "change": -13.89,
   "changePct": -9.81,
   "dayHigh": 135.32,
   "dayLow": 126.52,
   "high52": 275.4,
   "low52": 75.16,
   "volume": 1012544,
   "closes": [
    195.97,
    194.53,
    204.27,
    183.81,
    186.65,
    196,
    205.69,
    210.37,
    203.18,
    173.11,
    157.78,
    163.95,
    163.69,
    124.62,
    129.91,
    144.35,
    139.25,
    152.62,
    150.95,
    141.65,
    127.76
   ]
  },
  "TECS": {
   "name": "Direxion Daily Technology Bear 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 79.21,
   "open": 77.1,
   "prevClose": 72.48,
   "change": 6.73,
   "changePct": 9.29,
   "dayHigh": 79.99,
   "dayLow": 75.93,
   "high52": 240.4,
   "low52": 46.4,
   "volume": 388670,
   "closes": [
    60.09,
    60.54,
    57.52,
    63.26,
    62.35,
    59.23,
    56.07,
    55.05,
    56.94,
    65,
    71.2,
    68.19,
    68.29,
    84.7,
    81.12,
    72.27,
    74.86,
    67.51,
    68,
    72.48,
    79.21
   ]
  },
  "TGT": {
   "name": "Target Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 160.32,
   "open": 161.59,
   "prevClose": 161.45,
   "change": -1.13,
   "changePct": -0.7,
   "dayHigh": 161.93,
   "dayLow": 158.71,
   "high52": 170.75,
   "low52": 83.44,
   "volume": 4964609,
   "closes": [
    153.29,
    154,
    152.38,
    158.11,
    152.76,
    148.53,
    148.01,
    148.96,
    151.82,
    154.38,
    158.38,
    154.4,
    163.1,
    157.95,
    158.41,
    165.9,
    161.78,
    162.7,
    160.9,
    161.45,
    160.32
   ]
  },
  "TLRY": {
   "name": "Tilray Brands, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 2.34,
   "open": 2.4,
   "prevClose": 2.43,
   "change": -0.09,
   "changePct": -3.7,
   "dayHigh": 2.4,
   "dayLow": 2.33,
   "high52": 15.7,
   "low52": 2.33,
   "volume": 4212704,
   "closes": [
    3.03,
    3.03,
    2.92,
    2.93,
    2.81,
    2.72,
    2.77,
    2.69,
    2.64,
    2.53,
    2.55,
    2.65,
    2.96,
    2.81,
    2.92,
    2.85,
    2.65,
    2.61,
    2.49,
    2.43,
    2.34
   ]
  },
  "TM": {
   "name": "Toyota Motor Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 213.85,
   "open": 215.06,
   "prevClose": 212.43,
   "change": 1.42,
   "changePct": 0.67,
   "dayHigh": 215.85,
   "dayLow": 213.07,
   "high52": 248.9,
   "low52": 166.1,
   "volume": 298214,
   "closes": [
    194.06,
    196.53,
    194.86,
    198.22,
    196.79,
    197.64,
    196.56,
    194.85,
    196.63,
    195.71,
    195.83,
    193,
    199.46,
    218.11,
    216.19,
    218.51,
    214.78,
    213,
    209.68,
    212.43,
    213.85
   ]
  },
  "TMUS": {
   "name": "T-Mobile US, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 170.01,
   "open": 171.87,
   "prevClose": 169.95,
   "change": 0.06,
   "changePct": 0.04,
   "dayHigh": 172.68,
   "dayLow": 169.66,
   "high52": 224.75,
   "low52": 143.75,
   "volume": 3976493,
   "closes": [
    156.09,
    157.75,
    153.75,
    158.79,
    146.54,
    146.93,
    146.83,
    148.08,
    147.29,
    156.44,
    160.15,
    154.41,
    159.17,
    160.59,
    162.01,
    168.71,
    169.08,
    172.16,
    171.03,
    169.95,
    170.01
   ]
  },
  "TQQQ": {
   "name": "ProShares UltraPro QQQ",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 53.03,
   "open": 55.39,
   "prevClose": 57.68,
   "change": -4.65,
   "changePct": -8.06,
   "dayHigh": 55.67,
   "dayLow": 52.72,
   "high52": 88.09,
   "low52": 37.32,
   "volume": 83998746,
   "closes": [
    70.64,
    70.41,
    72.61,
    66.42,
    66.29,
    68.43,
    71.04,
    72.36,
    69.26,
    62.01,
    59.46,
    60.55,
    62.24,
    50.47,
    52.25,
    57.58,
    56.56,
    60.44,
    59.88,
    57.68,
    53.03
   ]
  },
  "TRIP": {
   "name": "Tripadvisor, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 6.98,
   "open": 7.2,
   "prevClose": 7.24,
   "change": -0.26,
   "changePct": -3.59,
   "dayHigh": 7.2,
   "dayLow": 6.87,
   "high52": 15.73,
   "low52": 6.78,
   "volume": 8540321,
   "closes": [
    9.27,
    9.51,
    9.44,
    9.67,
    9.41,
    9.24,
    8.98,
    8.94,
    9.22,
    9.22,
    9.44,
    9.44,
    10.2,
    7.38,
    7,
    7.12,
    7.09,
    7.47,
    7.26,
    7.24,
    6.98
   ]
  },
  "TSLA": {
   "name": "Tesla, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 379.74,
   "open": 387,
   "prevClose": 390.22,
   "change": -10.48,
   "changePct": -2.69,
   "dayHigh": 389.8,
   "dayLow": 375.63,
   "high52": 498.83,
   "low52": 297.38,
   "volume": 30080721,
   "closes": [
    368.06,
    373.71,
    386.47,
    374.58,
    372.22,
    391.62,
    407.46,
    404.22,
    403.3,
    399.81,
    403.82,
    398.5,
    385.19,
    343.69,
    358.22,
    378.05,
    379.78,
    390.84,
    397.45,
    390.22,
    379.74
   ]
  },
  "TSLL": {
   "name": "Direxion Daily TSLA Bull 2X Shares",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 9.8,
   "open": 10.21,
   "prevClose": 10.37,
   "change": -0.57,
   "changePct": -5.5,
   "dayHigh": 10.35,
   "dayLow": 9.6,
   "high52": 23.74,
   "low52": 6.7,
   "volume": 31782942,
   "closes": [
    9.57,
    9.86,
    10.52,
    9.88,
    9.76,
    10.76,
    11.63,
    11.45,
    11.39,
    11.17,
    11.39,
    11.07,
    10.37,
    8.1,
    8.8,
    9.76,
    9.85,
    10.42,
    10.77,
    10.37,
    9.8
   ]
  },
  "TSLQ": {
   "name": "Tradr 2X Short TSLA Daily ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 15.51,
   "open": 15,
   "prevClose": 14.71,
   "change": 0.8,
   "changePct": 5.44,
   "dayHigh": 15.82,
   "dayLow": 14.77,
   "high52": 29.76,
   "low52": 13.71,
   "volume": 5528851,
   "closes": [
    17.77,
    17.23,
    16.06,
    17.04,
    17.26,
    15.46,
    14.24,
    14.44,
    14.53,
    14.78,
    14.5,
    14.9,
    15.86,
    19.31,
    17.69,
    15.73,
    15.6,
    14.7,
    14.18,
    14.71,
    15.51
   ]
  },
  "TSM": {
   "name": "Taiwan Semiconductor Manufacturing Company Limited",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 373.45,
   "open": 379.59,
   "prevClose": 398.73,
   "change": -25.28,
   "changePct": -6.34,
   "dayHigh": 385.47,
   "dayLow": 372.46,
   "high52": 487.47,
   "low52": 266.82,
   "volume": 19424679,
   "closes": [
    420.22,
    425.08,
    431.89,
    412.35,
    418.51,
    424.37,
    436.87,
    439.51,
    431.81,
    406.13,
    398.63,
    404.8,
    395.75,
    353.1,
    375.44,
    388.62,
    396.48,
    413.35,
    405.49,
    398.73,
    373.45
   ]
  },
  "TTD": {
   "name": "The Trade Desk, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 14.83,
   "open": 15.51,
   "prevClose": 15.68,
   "change": -0.85,
   "changePct": -5.42,
   "dayHigh": 15.59,
   "dayLow": 14.75,
   "high52": 41.91,
   "low52": 11.62,
   "volume": 18383725,
   "closes": [
    12.26,
    12.65,
    12.59,
    13.16,
    13,
    12.77,
    12.7,
    12.76,
    13.06,
    12.29,
    12.55,
    12.86,
    13.23,
    12.81,
    12.93,
    14.93,
    15.42,
    15.98,
    15.47,
    15.68,
    14.83
   ]
  },
  "TXN": {
   "name": "Texas Instruments Incorporated",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 294.21,
   "open": 294.47,
   "prevClose": 303.6,
   "change": -9.39,
   "changePct": -3.09,
   "dayHigh": 298.35,
   "dayLow": 289.59,
   "high52": 334.03,
   "low52": 152.73,
   "volume": 6735260,
   "closes": [
    276.15,
    277.78,
    284.65,
    279.5,
    284.69,
    298.12,
    308.91,
    309.83,
    312.94,
    300.84,
    302.02,
    312.49,
    311.49,
    278.15,
    277.36,
    295.73,
    300.52,
    309.81,
    312.48,
    303.6,
    294.21
   ]
  },
  "U": {
   "name": "Unity Software Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 51.88,
   "open": 52.37,
   "prevClose": 52.81,
   "change": -0.93,
   "changePct": -1.76,
   "dayHigh": 53.78,
   "dayLow": 51.73,
   "high52": 54.27,
   "low52": 16.78,
   "volume": 10362187,
   "closes": [
    40.58,
    40.16,
    41.21,
    40.27,
    40.79,
    40.33,
    40.1,
    39.5,
    39.27,
    37.7,
    38.87,
    40.48,
    42.46,
    48.8,
    51.49,
    51.43,
    50.34,
    49.65,
    50.18,
    52.81,
    51.88
   ]
  },
  "UAL": {
   "name": "United Airlines Holdings, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 110.76,
   "open": 108.37,
   "prevClose": 109.31,
   "change": 1.45,
   "changePct": 1.33,
   "dayHigh": 113.24,
   "dayLow": 108.75,
   "high52": 138.77,
   "low52": 84.64,
   "volume": 5784313,
   "closes": [
    95.6,
    97.77,
    101.67,
    102,
    97.93,
    100.69,
    104.71,
    103.43,
    105.21,
    104.24,
    109.24,
    107.21,
    115.76,
    110.49,
    112.74,
    120.38,
    120.56,
    118.37,
    111.25,
    109.31,
    110.76
   ]
  },
  "UBER": {
   "name": "Uber Technologies, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 69.99,
   "open": 70,
   "prevClose": 69.69,
   "change": 0.3,
   "changePct": 0.43,
   "dayHigh": 70.89,
   "dayLow": 69.46,
   "high52": 92.92,
   "low52": 64.04,
   "volume": 14299717,
   "closes": [
    69.96,
    68.94,
    67.62,
    69.07,
    66.7,
    66.13,
    65.78,
    65.27,
    65.74,
    65.25,
    66.71,
    66.6,
    69.87,
    68.78,
    68.59,
    71.17,
    70.05,
    70.68,
    69.12,
    69.69,
    69.99
   ]
  },
  "UFO": {
   "name": "Procure Space ETF",
   "exchange": "NASDAQ",
   "type": "ETF",
   "price": 39.54,
   "open": 40.23,
   "prevClose": 40.69,
   "change": -1.15,
   "changePct": -2.83,
   "dayHigh": 40.47,
   "dayLow": 39.32,
   "high52": 68.21,
   "low52": 30.89,
   "volume": 136398,
   "closes": [
    39.45,
    39.44,
    40.64,
    39.42,
    39.86,
    40.42,
    41.13,
    41.28,
    41.72,
    40.24,
    39.89,
    40.57,
    39.41,
    37.21,
    39.01,
    41.57,
    41.73,
    42.17,
    41.12,
    40.69,
    39.54
   ]
  },
  "UNH": {
   "name": "UnitedHealth Group Incorporated",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 412.02,
   "open": 412,
   "prevClose": 407.46,
   "change": 4.56,
   "changePct": 1.12,
   "dayHigh": 415.19,
   "dayLow": 409.03,
   "high52": 461.62,
   "low52": 255.97,
   "volume": 4400735,
   "closes": [
    406.88,
    419.26,
    417,
    424.98,
    418.09,
    410.7,
    410.39,
    407.1,
    410.91,
    406.97,
    400.44,
    404.44,
    409.38,
    395.72,
    394.15,
    397.62,
    405.12,
    402.94,
    405.13,
    407.46,
    412.02
   ]
  },
  "UPRO": {
   "name": "ProShares UltraPro S&P500",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 130.68,
   "open": 135.96,
   "prevClose": 138.5,
   "change": -7.82,
   "changePct": -5.65,
   "dayHigh": 136.03,
   "dayLow": 129.57,
   "high52": 158.63,
   "low52": 88.15,
   "volume": 3419402,
   "closes": [
    148.27,
    149.58,
    152.01,
    146.53,
    144.04,
    147.05,
    149.55,
    151.14,
    149.35,
    141.21,
    139.14,
    140.41,
    147.26,
    127.87,
    128.94,
    137.91,
    136.37,
    141.7,
    140.23,
    138.5,
    130.68
   ]
  },
  "URBN": {
   "name": "Urban Outfitters, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 83.56,
   "open": 86.47,
   "prevClose": 86.34,
   "change": -2.78,
   "changePct": -3.22,
   "dayHigh": 86.8,
   "dayLow": 83,
   "high52": 93.64,
   "low52": 59.54,
   "volume": 1260670,
   "closes": [
    86.83,
    87.32,
    86.96,
    88.29,
    86.55,
    90.59,
    90.73,
    89.35,
    92.19,
    90.72,
    88.94,
    86.72,
    91.78,
    87.57,
    84.7,
    88.27,
    86.97,
    86,
    84.8,
    86.34,
    83.56
   ]
  },
  "V": {
   "name": "Visa Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 426.46,
   "open": 429.65,
   "prevClose": 425.76,
   "change": 0.7,
   "changePct": 0.16,
   "dayHigh": 430.99,
   "dayLow": 425.2,
   "high52": 442.23,
   "low52": 293.89,
   "volume": 7390924,
   "closes": [
    402.92,
    406.57,
    407.85,
    414.34,
    407.92,
    404.16,
    401.86,
    400.6,
    410.54,
    413.59,
    425.51,
    420.42,
    436.57,
    422.59,
    422.65,
    422.16,
    423,
    425.55,
    420.31,
    425.76,
    426.46
   ]
  },
  "VDE": {
   "name": "Vanguard Energy Index Fund ETF Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 176.98,
   "open": 179.42,
   "prevClose": 180.61,
   "change": -3.63,
   "changePct": -2.01,
   "dayHigh": 179.63,
   "dayLow": 176.5,
   "high52": 195.8,
   "low52": 122.79,
   "volume": 452485,
   "closes": [
    189.03,
    189.18,
    189.9,
    187.96,
    192.98,
    194.32,
    190.43,
    191.2,
    192.01,
    195.46,
    187.38,
    185.8,
    176.42,
    171.07,
    171.28,
    172.27,
    173.03,
    176.34,
    179.02,
    180.61,
    176.98
   ]
  },
  "VFC": {
   "name": "V.F. Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 20.15,
   "open": 20.94,
   "prevClose": 20.68,
   "change": -0.53,
   "changePct": -2.56,
   "dayHigh": 21,
   "dayLow": 20.04,
   "high52": 22.27,
   "low52": 12.46,
   "volume": 9764972,
   "closes": [
    17.14,
    17.46,
    17.15,
    17.48,
    17.26,
    16.95,
    17.03,
    17.23,
    18.33,
    18.3,
    19.39,
    20.04,
    20.93,
    20.32,
    20.35,
    20.88,
    20.74,
    20.64,
    20.03,
    20.68,
    20.15
   ]
  },
  "VFH": {
   "name": "Vanguard Financials Index Fund ETF Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 140.62,
   "open": 141.99,
   "prevClose": 141.79,
   "change": -1.17,
   "changePct": -0.83,
   "dayHigh": 142.16,
   "dayLow": 139.95,
   "high52": 145.5,
   "low52": 116.67,
   "volume": 527864,
   "closes": [
    133.73,
    135.38,
    136.04,
    137.66,
    135.89,
    136.14,
    135.89,
    136.35,
    138.36,
    137.32,
    139.82,
    138.89,
    143.44,
    139.43,
    138.59,
    140.71,
    141.24,
    141.89,
    140.76,
    141.79,
    140.62
   ]
  },
  "VGK": {
   "name": "Vanguard FTSE Europe ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 88.04,
   "open": 88.92,
   "prevClose": 89.04,
   "change": -1,
   "changePct": -1.12,
   "dayHigh": 89.07,
   "dayLow": 88,
   "high52": 93.29,
   "low52": 77.87,
   "volume": 1694557,
   "closes": [
    86.43,
    87.18,
    87.58,
    86.8,
    86.25,
    86.55,
    87.04,
    87.31,
    88.14,
    87.54,
    88.06,
    87.54,
    90.24,
    88.42,
    87.31,
    89.99,
    89.65,
    89.46,
    88.91,
    89.04,
    88.04
   ]
  },
  "VHT": {
   "name": "Vanguard Health Care Index Fund ETF Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 345.56,
   "open": 350.49,
   "prevClose": 347.93,
   "change": -2.37,
   "changePct": -0.68,
   "dayHigh": 352.03,
   "dayLow": 345.05,
   "high52": 354.83,
   "low52": 264.97,
   "volume": 212579,
   "closes": [
    325.94,
    333.6,
    332.24,
    336.26,
    332.53,
    332.71,
    333.16,
    334.46,
    341.93,
    342.33,
    341.27,
    340.8,
    351.23,
    341.2,
    341.23,
    348.11,
    348.81,
    349.35,
    346.45,
    347.93,
    345.56
   ]
  },
  "VIS": {
   "name": "Vanguard Industrials Index Fund ETF Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 318.08,
   "open": 321.91,
   "prevClose": 324.07,
   "change": -5.99,
   "changePct": -1.85,
   "dayHigh": 323.23,
   "dayLow": 317.41,
   "high52": 362.21,
   "low52": 282.03,
   "volume": 68262,
   "closes": [
    318.66,
    319.09,
    321.89,
    318.48,
    314.8,
    319.06,
    321.15,
    322.13,
    326.04,
    320.75,
    325.48,
    328.54,
    324.91,
    310.98,
    312.49,
    325.09,
    324.56,
    328.71,
    325.39,
    324.07,
    318.08
   ]
  },
  "VTI": {
   "name": "Vanguard Morningstar Total Stock Market ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 364.3,
   "open": 368.94,
   "prevClose": 371.11,
   "change": -6.81,
   "changePct": -1.84,
   "dayHigh": 369.25,
   "dayLow": 363.35,
   "high52": 385.12,
   "low52": 310.4,
   "volume": 3627114,
   "closes": [
    375.54,
    377.09,
    379.15,
    374.9,
    373.01,
    375.59,
    377.92,
    379.17,
    378.24,
    371.57,
    370,
    371.21,
    376.92,
    360.52,
    361.93,
    370.9,
    369.55,
    374.25,
    372.62,
    371.11,
    364.3
   ]
  },
  "WEN": {
   "name": "The Wendy's Company",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 8.47,
   "open": 8.28,
   "prevClose": 8.28,
   "change": 0.19,
   "changePct": 2.29,
   "dayHigh": 8.49,
   "dayLow": 8.23,
   "high52": 9.45,
   "low52": 5.94,
   "volume": 5941535,
   "closes": [
    6.68,
    6.52,
    6.28,
    6.57,
    6.22,
    6.19,
    6.14,
    7.07,
    7.17,
    7.21,
    7.26,
    7.27,
    7.65,
    7.94,
    8.15,
    8.3,
    8.34,
    8.34,
    8.18,
    8.28,
    8.47
   ]
  },
  "WFC": {
   "name": "Wells Fargo & Company",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 84.84,
   "open": 86.09,
   "prevClose": 86.05,
   "change": -1.21,
   "changePct": -1.41,
   "dayHigh": 86.35,
   "dayLow": 84.05,
   "high52": 97.76,
   "low52": 72.78,
   "volume": 9138810,
   "closes": [
    81.8,
    82.2,
    82.42,
    83.01,
    82.39,
    82.65,
    82.66,
    83.67,
    84.81,
    83.4,
    85.89,
    85.53,
    87.43,
    84.8,
    83.94,
    85.49,
    85.76,
    85.8,
    85.76,
    86.05,
    84.84
   ]
  },
  "WING": {
   "name": "Wingstop Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 151.73,
   "open": 158.7,
   "prevClose": 158.86,
   "change": -7.13,
   "changePct": -4.49,
   "dayHigh": 159.22,
   "dayLow": 150.5,
   "high52": 302.8,
   "low52": 95.82,
   "volume": 802793,
   "closes": [
    132.75,
    130.31,
    119.95,
    120.87,
    119.54,
    122.88,
    123.52,
    138.57,
    145.39,
    149.73,
    163.04,
    161.57,
    167.62,
    165.73,
    163.28,
    176.98,
    169.58,
    166.73,
    159.26,
    158.86,
    151.73
   ]
  },
  "WMT": {
   "name": "Walmart Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 128.41,
   "open": 129.83,
   "prevClose": 128.09,
   "change": 0.32,
   "changePct": 0.25,
   "dayHigh": 129.85,
   "dayLow": 127.88,
   "high52": 135.16,
   "low52": 99.68,
   "volume": 17393214,
   "closes": [
    118.7,
    117.85,
    117.8,
    121.12,
    119.89,
    120.29,
    119.32,
    118.77,
    121.25,
    123.51,
    127.69,
    124.86,
    129.17,
    127.72,
    125.52,
    125.66,
    125.55,
    125.67,
    126.19,
    128.09,
    128.41
   ]
  },
  "WOOF": {
   "name": "Petco Health and Wellness Company, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 2.76,
   "open": 2.83,
   "prevClose": 2.85,
   "change": -0.09,
   "changePct": -3.16,
   "dayHigh": 2.84,
   "dayLow": 2.74,
   "high52": 3.78,
   "low52": 2.14,
   "volume": 3554648,
   "closes": [
    2.34,
    2.33,
    2.31,
    2.53,
    2.45,
    2.49,
    2.48,
    2.51,
    2.59,
    2.61,
    2.74,
    2.69,
    3.14,
    2.98,
    2.96,
    3.1,
    2.93,
    2.88,
    2.87,
    2.85,
    2.76
   ]
  },
  "XLE": {
   "name": "State Street Energy Select Sector SPDR ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 63.69,
   "open": 64.52,
   "prevClose": 64.96,
   "change": -1.27,
   "changePct": -1.96,
   "dayHigh": 64.69,
   "dayLow": 63.5,
   "high52": 70.15,
   "low52": 43.77,
   "volume": 30598712,
   "closes": [
    67.8,
    67.97,
    68.16,
    67.57,
    69.33,
    69.64,
    68.21,
    68.45,
    68.71,
    70.02,
    67.25,
    66.68,
    63.52,
    61.63,
    61.62,
    61.94,
    62.21,
    63.37,
    64.33,
    64.96,
    63.69
   ]
  },
  "XLF": {
   "name": "State Street Financial Select Sector SPDR ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 58.18,
   "open": 58.74,
   "prevClose": 58.68,
   "change": -0.5,
   "changePct": -0.85,
   "dayHigh": 58.81,
   "dayLow": 57.89,
   "high52": 60.04,
   "low52": 47.67,
   "volume": 37953682,
   "closes": [
    55.06,
    55.72,
    56.04,
    56.65,
    55.9,
    56.02,
    55.88,
    56.13,
    56.94,
    56.51,
    57.56,
    57.19,
    59.2,
    57.5,
    57.16,
    57.99,
    58.29,
    58.63,
    58.21,
    58.68,
    58.18
   ]
  },
  "XLI": {
   "name": "State Street Industrial Select Sector SPDR ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 165.66,
   "open": 167.72,
   "prevClose": 168.78,
   "change": -3.12,
   "changePct": -1.85,
   "dayHigh": 168.48,
   "dayLow": 165.32,
   "high52": 188.19,
   "low52": 147.14,
   "volume": 9056783,
   "closes": [
    166.68,
    166.8,
    168.31,
    166.73,
    164.62,
    166.96,
    167.92,
    168.49,
    170.13,
    167.4,
    169.71,
    171.32,
    169.46,
    162.47,
    162.67,
    168.89,
    168.73,
    170.97,
    169.44,
    168.78,
    165.66
   ]
  },
  "XLV": {
   "name": "State Street Health Care Select Sector SPDR ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 187.88,
   "open": 190.51,
   "prevClose": 188.85,
   "change": -0.97,
   "changePct": -0.51,
   "dayHigh": 191.33,
   "dayLow": 187.6,
   "high52": 192.32,
   "low52": 141.97,
   "volume": 9651914,
   "closes": [
    175.65,
    179.82,
    178.94,
    181.3,
    179.28,
    179.28,
    179.18,
    179.72,
    184.04,
    184.87,
    184.6,
    184.02,
    189.66,
    184.91,
    184.8,
    188.33,
    188.88,
    188.95,
    187.83,
    188.85,
    187.88
   ]
  },
  "XOM": {
   "name": "ExxonMobil Holdings Corporation",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 166.87,
   "open": 169.53,
   "prevClose": 170.59,
   "change": -3.72,
   "changePct": -2.18,
   "dayHigh": 170.25,
   "dayLow": 166.48,
   "high52": 188.5,
   "low52": 114.19,
   "volume": 12664654,
   "closes": [
    178.28,
    177.86,
    178.09,
    178.23,
    183.21,
    184.54,
    179.91,
    182.02,
    183.29,
    187.25,
    179.67,
    177.46,
    169.27,
    165.3,
    165.87,
    164.73,
    164.47,
    166.71,
    169.78,
    170.59,
    166.87
   ]
  },
  "XOP": {
   "name": "State Street SPDR S&P Oil & Gas Exploration & Production ETF",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 179.98,
   "open": 182.59,
   "prevClose": 184.8,
   "change": -4.82,
   "changePct": -2.61,
   "dayHigh": 182.84,
   "dayLow": 179.49,
   "high52": 206.05,
   "low52": 123.16,
   "volume": 2016817,
   "closes": [
    199.47,
    200.05,
    199.02,
    196.87,
    201.69,
    204.86,
    200.01,
    200.37,
    199.52,
    203.76,
    193.56,
    191.52,
    179.29,
    174.1,
    173.77,
    174.15,
    175.52,
    180.14,
    183.11,
    184.8,
    179.98
   ]
  },
  "YANG": {
   "name": "Direxion Daily FTSE China Bear 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 33.71,
   "open": 33.02,
   "prevClose": 33.18,
   "change": 0.53,
   "changePct": 1.6,
   "dayHigh": 33.78,
   "dayLow": 32.72,
   "high52": 42.22,
   "low52": 19.94,
   "volume": 562983,
   "closes": [
    33.32,
    33.31,
    35.06,
    36.69,
    37.24,
    36.58,
    36.61,
    36.7,
    35.98,
    34.67,
    34.39,
    34.46,
    30.11,
    29.27,
    29.23,
    29.95,
    30.57,
    31.93,
    33.18,
    33.18,
    33.71
   ]
  },
  "YETI": {
   "name": "YETI Holdings, Inc.",
   "exchange": "NYSE",
   "type": "EQUITY",
   "price": 38.53,
   "open": 39.19,
   "prevClose": 39.42,
   "change": -0.89,
   "changePct": -2.26,
   "dayHigh": 39.85,
   "dayLow": 38.26,
   "high52": 53.99,
   "low52": 34.9,
   "volume": 2692591,
   "closes": [
    42.12,
    42.55,
    42.77,
    44.03,
    42.79,
    43.57,
    42.25,
    42.91,
    44.19,
    43.66,
    45.42,
    44.85,
    48.33,
    46.95,
    44.97,
    45.83,
    44.77,
    42.79,
    38.3,
    39.42,
    38.53
   ]
  },
  "YINN": {
   "name": "Direxion Daily FTSE China Bull 3X Shares",
   "exchange": "NYSE ARCA",
   "type": "ETF",
   "price": 22.78,
   "open": 23.33,
   "prevClose": 23.15,
   "change": -0.37,
   "changePct": -1.6,
   "dayHigh": 23.47,
   "dayLow": 22.74,
   "high52": 51.78,
   "low52": 20.69,
   "volume": 1826016,
   "closes": [
    23.63,
    23.63,
    22.4,
    21.37,
    21.07,
    21.45,
    21.4,
    21.33,
    21.79,
    22.59,
    22.8,
    22.74,
    25.64,
    26.35,
    26.37,
    25.69,
    25.19,
    24.1,
    23.13,
    23.15,
    22.78
   ]
  },
  "ZM": {
   "name": "Zoom Communications, Inc.",
   "exchange": "NASDAQ",
   "type": "EQUITY",
   "price": 96.18,
   "open": 99.16,
   "prevClose": 99.8,
   "change": -3.62,
   "changePct": -3.63,
   "dayHigh": 99.75,
   "dayLow": 96.1,
   "high52": 114.74,
   "low52": 70.7,
   "volume": 2799237,
   "closes": [
    97.59,
    97.46,
    99.44,
    96.2,
    95.77,
    98.04,
    97.4,
    100.26,
    97.66,
    95.5,
    91.98,
    91.84,
    91.84,
    88.82,
    89.88,
    91.71,
    90.91,
    98.08,
    97.7,
    99.8,
    96.18
   ]
  }
 },
 "indices": {
  "sp-500": {
   "symbol": "^GSPC",
   "price": 7416.59,
   "open": 7513.98,
   "prevClose": 7561.67,
   "change": -145.08,
   "changePct": -1.92,
   "dayHigh": 7515.6,
   "dayLow": 7400.15,
   "high52": 7844.52,
   "low52": 6316.91
  },
  "nasdaq": {
   "symbol": "^IXIC",
   "price": 24509.76,
   "open": 24853.35,
   "prevClose": 25136.27,
   "change": -626.51,
   "changePct": -2.49,
   "dayHigh": 24882.04,
   "dayLow": 24460.28,
   "high52": 27722.75,
   "low52": 20690.25
  },
  "dow-jones": {
   "symbol": "^DJI",
   "price": 51608.17,
   "open": 52267.06,
   "prevClose": 52347.55,
   "change": -739.38,
   "changePct": -1.41,
   "dayHigh": 52324,
   "dayLow": 51511.56,
   "high52": 54744.33,
   "low52": 45057.28
  }
 },
 "fx": {
  "usdInr": {
   "symbol": "USDINR=X",
   "price": 93.56,
   "open": 93.91,
   "prevClose": 94.24,
   "change": -0.68,
   "changePct": -0.72,
   "dayHigh": 93.92,
   "dayLow": 93.45,
   "high52": 97.05,
   "low52": 85.86
  }
 }
}
```

### `src/shared/data/usBanks.ts`

```ts
import { getCompany } from './companies'
import type { LinkedBank } from './user'
// FLAG: not in L3's company logos (L3 gap) — the bank's mark, cropped from its Wikimedia Commons logo.
import idfcFirstLogo from './assets/idfcfirstb.png'

/**
 * The banks money for US Stocks can go from (LRS remittance partners): activation, US add money and "Add bank account"
 * opened from US Stocks all use this list. `symbol` is the bank's NSE symbol — its logo comes from the company
 * catalogue; IDFC FIRST isn't in it, so its logo is kept here (assets/). `ifsc` is the bank's IFSC prefix.
 */
export const SUPPORTED_BANKS = [
  { symbol: 'ICICIBANK', ifsc: 'ICIC', name: 'ICICI Bank', short: 'ICICI', initials: 'I' },
  { symbol: 'HDFCBANK', ifsc: 'HDFC', name: 'HDFC Bank', short: 'HDFC', initials: 'H' },
  { symbol: 'KOTAKBANK', ifsc: 'KKBK', name: 'Kotak Mahindra Bank', short: 'Kotak', initials: 'K' },
  { symbol: 'IDFCFIRSTB', ifsc: 'IDFB', name: 'IDFC FIRST Bank', short: 'IDFC FIRST', initials: 'I' },
  { symbol: 'AXISBANK', ifsc: 'UTIB', name: 'Axis Bank', short: 'Axis', initials: 'A' },
] as const

export const bankLogoUrl = (symbol: string) => (symbol === 'IDFCFIRSTB' ? idfcFirstLogo : getCompany(symbol)?.logoUrl)

/** "ICICI, HDFC, Kotak, IDFC FIRST and Axis Bank" — the supported banks in one line. */
export const supportedBanksLine = () => {
  const names = SUPPORTED_BANKS.map((b) => b.short)
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} Bank`
}

/** Whether US Stocks money can go from this linked account. */
export const isUsSupported = (bank: LinkedBank) => SUPPORTED_BANKS.some((s) => s.symbol === bank.logoSymbol)

/** The user's linked accounts US Stocks can use. */
export const supportedOf = (banks: LinkedBank[]) => banks.filter(isUsSupported)

/** Whether an IFSC belongs to a bank US Stocks money can go from. */
export const isUsSupportedIfsc = (ifsc: string) => SUPPORTED_BANKS.some((s) => ifsc.startsWith(s.ifsc))
```

### `src/shared/data/usStocks.ts`

```ts
// US stocks — data more than one flow uses (the US Stocks flow, the Stocks home's US tab, the Market tab's US list).
// Prices are real: us-market-snapshot.json, from Yahoo Finance by `npm run us:snapshot` (scripts/us-market-snapshot.mjs),
// overrides the catalogue's numbers below and adds every other stock / ETF the app shows. `live.ts` makes them tick.
// Near-live, not live: the bundled copy is used at first, then the app re-reads ./us-market-snapshot.json (published by
// the build, refreshed every 15 minutes in US market hours by the site repo's Action, scripts/site-workflow-us.yml) on
// load and every 5 minutes, and updates the numbers below in place.
// Logos are in src/shared/assets/us-logos: full-colour SVGs (scripts/us-logos.mjs), PNGs for the few without one (L3 has company logos for Indian stocks only).
import { useSyncExternalStore } from 'react'
import bundled from './us-market-snapshot.json'
import { nudgeLive } from './live'

export type UsStock = {
  sym: string
  name: string
  price: number
  /** Day change, %. */
  change: number
  exchange: string
  /** Logo path (asset()) — overrides the catalogue logo. */
  logo?: string
  /** Logo plate colour behind a transparent logo. */
  plate?: string
}

export const catalogue: Record<string, Omit<UsStock, 'sym'>> = {
  NVDA: { name: 'NVIDIA Corp', price: 188.42, change: 1.24, exchange: 'NASDAQ' },
  AAPL: { name: 'Apple Inc', price: 262.82, change: 0.89, exchange: 'NASDAQ' },
  MSFT: { name: 'Microsoft Corp', price: 523.61, change: -0.42, exchange: 'NASDAQ' },
  GOOGL: { name: 'Alphabet Inc', price: 251.46, change: 0.92, exchange: 'NASDAQ' },
  GOOG: { name: 'Alphabet Inc', price: 252.03, change: 0.9, exchange: 'NASDAQ' },
  TSLA: { name: 'Tesla Inc', price: 433.72, change: 2.15, exchange: 'NASDAQ' },
  AMZN: { name: 'Amazon.com Inc', price: 224.21, change: -0.37, exchange: 'NASDAQ' },
  META: { name: 'Meta Platforms', price: 734, change: 0.64, exchange: 'NASDAQ' },
  NFLX: { name: 'Netflix Inc', price: 1187, change: -1.12, exchange: 'NASDAQ' },
  NKE: { name: 'Nike Inc', price: 64.3, change: 0.48, exchange: 'NYSE' },
  MCD: { name: 'McDonald’s Corp', price: 301.55, change: -0.21, exchange: 'NYSE' },
  KO: { name: 'Coca-Cola Co', price: 69.42, change: 0.18, exchange: 'NYSE' },
  SBUX: { name: 'Starbucks Corp', price: 84.1, change: -0.66, exchange: 'NASDAQ' },
  V: { name: 'Visa Inc', price: 344.7, change: 0.37, exchange: 'NYSE' },
  UBER: { name: 'Uber Technologies', price: 96.2, change: 1.05, exchange: 'NYSE' },
  AMD: { name: 'Advanced Micro Devices', price: 214.9, change: 3.12, exchange: 'NASDAQ' },
  AVGO: { name: 'Broadcom Inc', price: 342.37, change: 2.87, exchange: 'NASDAQ' },
  MU: { name: 'Micron Technology', price: 192.4, change: 1.4, exchange: 'NASDAQ' },
  LULU: { name: 'Lululemon Athletica', price: 168.3, change: -1.6, exchange: 'NASDAQ' },
  JPM: { name: 'JPMorgan Chase', price: 296.2, change: 0.31, exchange: 'NYSE' },
  // Mid and small caps — so the Market tab's cap filters have stocks in every tier.
  LYFT: { name: 'Lyft Inc', price: 22.4, change: 1.8, exchange: 'NASDAQ' },
  ETSY: { name: 'Etsy Inc', price: 61.2, change: -0.9, exchange: 'NASDAQ' },
  SONO: { name: 'Sonos Inc', price: 14.1, change: -1.3, exchange: 'NASDAQ' },
}

type SnapshotQuote = { name: string | null; exchange: string | null; price: number; changePct: number; open?: number | null; prevClose: number; dayHigh: number | null; dayLow: number | null; high52: number | null; low52: number | null; volume: number | null; closes: number[] }
type IndexQuote = { price: number; changePct: number }
type Snapshot = { source: string; fetchedAt: string; quotes: Record<string, SnapshotQuote>; indices: Record<string, IndexQuote>; fx?: { usdInr?: { price: number } } }

// The numbers in use now — the bundled snapshot's, replaced in place when a fresher one is read (see the runtime refresh).
const quotes: Record<string, SnapshotQuote> = { ...(bundled.quotes as unknown as Record<string, SnapshotQuote>) }
const indices: Record<string, IndexQuote> = { ...(bundled.indices as Record<string, IndexQuote>) }
const current = { fetchedAt: bundled.fetchedAt, source: bundled.source, usdInr: (bundled as unknown as Snapshot).fx?.usdInr?.price }

/** "Apple Inc." → "Apple Inc", "Airbnb, Inc." → "Airbnb Inc": the snapshot's legal names, as the app writes them. */
const tidyName = (name: string) => name.replace(/,? (Inc|Corp|Corporation|Co|Ltd|Plc|N\.V|S\.A)\.?$/i, (m) => ' ' + m.replace(/[,.]/g, '').trim()).replace(/\s+/g, ' ').trim()

// The snapshot's real price, day change and exchange for every symbol in it; the catalogue's own names stay.
function applyQuotes() {
  for (const [sym, q] of Object.entries(quotes)) {
    if (q.price == null) continue
    const known = catalogue[sym]
    catalogue[sym] = { name: known?.name ?? tidyName(q.name ?? sym), price: q.price, change: q.changePct, exchange: q.exchange ?? known?.exchange ?? 'NASDAQ' }
  }
}
applyQuotes()

/** When the US prices were taken (ISO time). */
export const usSnapshotAt = (): string => current.fetchedAt

/** The snapshot's full quote of a symbol (day range, 52-week range, volume, a month of closes), if it has one. */
export const usQuote = (symbol: string): SnapshotQuote | undefined => quotes[symbol]

/** Today's value of a US index (`sp-500`, `nasdaq`, `dow-jones`) from the snapshot. */
export const usIndexQuote = (id: string): IndexQuote | undefined => indices[id]

/** ₹ per $ in the snapshot (USDINR=X), or undefined if it has none. */
export const usdInrSnapshot = (): number | undefined => current.usdInr

// ── Runtime refresh ──────────────────────────────────────────────────────────────────────────────────────────────
const listeners = new Set<() => void>()

function apply(next: Snapshot) {
  if (!(next.fetchedAt > current.fetchedAt)) return // ISO strings sort by time; never go back to older data
  // A symbol the published file doesn't have yet (added to the app after the site's copy) keeps the numbers we have.
  Object.assign(quotes, next.quotes)
  Object.assign(indices, next.indices)
  Object.assign(current, { fetchedAt: next.fetchedAt, source: next.source, usdInr: next.fx?.usdInr?.price ?? current.usdInr })
  applyQuotes()
  listeners.forEach((l) => l())
  nudgeLive() // every ticking price re-renders now, not at the next tick
}

/** Re-read the published US snapshot (same origin — no API call). Fails quietly: the numbers we have stay. */
export async function refreshUsMarket() {
  try {
    const res = await fetch('us-market-snapshot.json', { cache: 'no-cache' })
    if (res.ok) apply(await res.json())
  } catch { /* offline, or the file isn't there — keep what we have */ }
}

const REFRESH_MS = 5 * 60 * 1000
if (typeof window !== 'undefined') {
  refreshUsMarket()
  setInterval(() => { if (document.visibilityState === 'visible') refreshUsMarket() }, REFRESH_MS)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshUsMarket() })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Re-renders the calling component when fresher US data arrives; returns its `fetchedAt`. */
export function useUsMarketSnapshot(): string {
  return useSyncExternalStore(subscribe, () => current.fetchedAt)
}

// A full-colour SVG (the mark on its brand colour, edge to edge — scripts/us-logos.mjs) wins over the older PNG (a mark on
// transparent, which shows on the L3 Avatar's grey); the PNG stays for the few symbols that have no SVG.
const logoFiles = import.meta.glob('../assets/us-logos/*.{png,svg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const symbolOf = (path: string) => path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.'))
const logoBySymbol = new Map(
  Object.entries(logoFiles)
    .sort(([a], [b]) => Number(a.endsWith('.svg')) - Number(b.endsWith('.svg')))
    .map(([path, url]) => [symbolOf(path), url]),
)

/** Symbols that have a logo file in src/shared/assets/us-logos. */
export const usLogoSymbols: string[] = [...logoBySymbol.keys()].sort()

/** The logo of a US company (SVG or PNG URL), or undefined (show initials). */
export const usLogo = (symbol: string): string | undefined => logoBySymbol.get(symbol)

// Logos from financialmodelingprep.com (2 Nov, ETF holdings) are transparent marks drawn for a white page: they sit on
// a static white plate so dark marks (Intuitive Surgical, Rocket Lab, Sony) show in dark mode too; the white marks
// (Lockheed Martin, Northrop Grumman, Samsung) sit on black.
const PLATED_WHITE = new Set('ABB ADI AMAT ASML ASTS BABA BIDU COP GE GRMN HXSCL ISRG KLAC LRCX MRVL MUFG NVO NXPI PDD RKLB RTX SAP SONY TM TSM TXN'.split(' '))
const PLATED_BLACK = new Set(['LMT', 'NOC', 'SSNLF'])
/** The plate a US logo needs inside an Avatar ('white' / 'black'), or undefined when the file brings its own. */
export const usLogoPlate = (symbol: string): 'white' | 'black' | undefined =>
  PLATED_BLACK.has(symbol) ? 'black' : PLATED_WHITE.has(symbol) ? 'white' : undefined

// The stock being looked at: a list (Market tab, Search …) sets it, the stock page reads it.
let viewed: string | undefined

/** Remember which US stock the stock page should open. */
export const viewUsStock = (symbol: string) => { viewed = symbol }

/** The symbol set by the last `viewUsStock`, or undefined if none yet. */
export const viewedUsStock = () => viewed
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

### `src/shared/money.module.css`

```css
/* <Usd> with "₹ below": the $ value in the parent's type style, the ≈ ₹ line small and secondary under it. */
.stack {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
}
.stack[data-align='end'] {
  align-items: flex-end;
}
.stack[data-align='center'] {
  align-items: center;
}

.inr {
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
  white-space: nowrap;
}
```

### `src/shared/money.tsx`

```tsx
// US Stocks money — every value inside US Stocks is in US dollars (the news, prices and filings users read are in $),
// with its rupee equivalent at the live USD → INR rate available everywhere. How the ₹ shows is a prototype setting
// ("₹ equivalent" in the User status panel), so the same screens try each idea:
//   off    — $ only (the default; the stock and ETF pages still show ≈ ₹ under the price)
//   below  — $ with a small "≈ ₹1,23,456" line under it — only in the order pad since 3 Nov (`layout="stack"`)
//   switch — a $ / ₹ switch (<CurrencySwitch />); picking ₹ turns every US value into rupees, across every screen
// Screens never format a US amount themselves: <Usd value={188.42} /> (or useUsd() where only a string fits).
// The rate is real: USDINR=X in us-market-snapshot.json (`npm run us:snapshot`), ticking around it like the prices
// (live.ts). FLAG: it's a snapshot + simulated movement, not a live FX feed — the real app reads its partner's rate.
import { useSyncExternalStore, type ReactNode } from 'react'
import { Tabs } from '@l3/components/Tabs'
import type { FlowOption } from '../flows/types'
import { usdInrSnapshot } from './data/usStocks'
import { liveDrift, useLiveTick } from './data/live'
import styles from './money.module.css'

// ── The rate ────────────────────────────────────────────────────────────────────────────────────────────────────────

/** ₹ per $ in the snapshot (the fallback is the 2 Nov 2026 close, should the snapshot lose it). Re-read with the prices. */
const usdInrNow = (): number => usdInrSnapshot() ?? 94.87

/** The USD → INR rate right now: the snapshot's, moving a little every 2 s like a live quote. */
export function useUsdInrRate(): number {
  const at = useLiveTick()
  return Math.round(usdInrNow() * (1 + liveDrift('USDINR', at) / 4) * 100) / 100
}

// ── Formatting ──────────────────────────────────────────────────────────────────────────────────────────────────────

export type MoneyFormat = {
  /** Digits after the point (default 2). */
  decimals?: number
  /** '+' on positive values (gains and changes). Negative values always get '-'. */
  sign?: boolean
  /** Short big numbers: $4.59T / $812.40B / $12.3M, and ₹4.35 L Cr / ₹12.40 Cr / ₹3.20 L. */
  compact?: boolean
}

const fixed = (n: number, locale: string, decimals: number) =>
  n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
const signOf = (n: number, sign?: boolean) => (n < 0 ? '-' : sign && n > 0 ? '+' : '')

/** $1,234.50 · +$12.30 · $4.59T */
export function formatUsd(n: number, { decimals = 2, sign, compact }: MoneyFormat = {}): string {
  const a = Math.abs(n)
  if (compact) {
    const unit = a >= 1e12 ? ['T', 1e12] : a >= 1e9 ? ['B', 1e9] : a >= 1e6 ? ['M', 1e6] : undefined
    if (unit) return `${signOf(n, sign)}$${fixed(a / (unit[1] as number), 'en-US', 2)}${unit[0]}`
  }
  return `${signOf(n, sign)}$${fixed(a, 'en-US', decimals)}`
}

/** ₹1,23,456.78 · +₹1,064 · ₹4.35 L Cr (Indian grouping and units) */
export function formatInr(n: number, { decimals = 2, sign, compact }: MoneyFormat = {}): string {
  const a = Math.abs(n)
  if (compact) {
    const unit = a >= 1e12 ? [' L Cr', 1e12] : a >= 1e7 ? [' Cr', 1e7] : a >= 1e5 ? [' L', 1e5] : undefined
    if (unit) return `${signOf(n, sign)}₹${fixed(a / (unit[1] as number), 'en-IN', 2)}${unit[0]}`
  }
  return `${signOf(n, sign)}₹${fixed(a, 'en-IN', decimals)}`
}

/**
 * A $ amount written as text → the number and how it was written, so sample strings can go through <Usd text="…" />:
 * '$188.42' → 188.42 · '+$12.30' → 12.3 · '-$5' → -5 · '$4.59T' → 4.59e12. Not a $ amount → undefined.
 */
export function parseUsd(text: string): { value: number; format: MoneyFormat } | undefined {
  const m = /^\s*([+-−])?\s*\$\s*([\d,]+(?:\.\d+)?)\s*([KMBT])?\s*$/.exec(text)
  if (!m) return undefined
  const digits = m[2].replace(/,/g, '')
  const scale = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 }[m[3] as 'K' | 'M' | 'B' | 'T'] ?? 1
  const value = Number(digits) * scale * (m[1] === '-' || m[1] === '−' ? -1 : 1)
  return { value, format: { decimals: digits.split('.')[1]?.length ?? 0, sign: m[1] === '+', compact: scale >= 1e6 } }
}

// ── The setting and the switch ──────────────────────────────────────────────────────────────────────────────────────

export type InrDisplay = 'off' | 'below' | 'switch'
export type UsCurrency = 'usd' | 'inr'

/** The app-level setting (shown in the User status panel, beside the phone on the US screens that show most money). */
export const moneyOptions: FlowOption[] = [
  {
    id: 'inrDisplay',
    group: 'US Stocks money',
    label: '₹ equivalent',
    values: [{ value: 'off', label: '$ only' }, { value: 'below', label: '₹ below' }, { value: 'switch', label: '$ / ₹ switch' }],
    // $ only by default (3 Nov): the ₹ shows when picked here. The stock and ETF pages are the exception — their price
    // always has its ≈ ₹ under it.
    default: 'off',
    // Not in the floating card beside the phone any more (18 Nov, the user's call): still in the settings list.
  },
]

// Archived 18 Nov (the user's call): the "₹ equivalent" setting is no longer offered — US money shows in $ only. The
// ₹ below / $ ⇄ ₹ switch code stays; set INR_DISPLAY to 'below' or 'switch' to see it (stock and ETF pages keep their ≈ ₹).
const INR_DISPLAY = moneyOptions[0].default as InrDisplay
const useInrDisplay = () => INR_DISPLAY

// The currency picked on the switch: one for the whole app, remembered on this device (like a real app's preference).
const CURRENCY_KEY = 'us-currency'
let currency: UsCurrency = (() => {
  try {
    return localStorage.getItem(CURRENCY_KEY) === 'inr' ? 'inr' : 'usd'
  } catch {
    return 'usd'
  }
})()
const currencyListeners = new Set<() => void>()
const subscribeCurrency = (l: () => void) => (currencyListeners.add(l), () => void currencyListeners.delete(l))

export function setUsCurrency(next: UsCurrency) {
  currency = next
  try {
    localStorage.setItem(CURRENCY_KEY, next)
  } catch {
    /* private window: just this session */
  }
  currencyListeners.forEach((l) => l())
}

export type MoneyDisplay = {
  /** How the ₹ shows (the setting). */
  inr: InrDisplay
  /** The currency values are in right now: ₹ only when the switch is on and set to ₹. */
  currency: UsCurrency
  /** ₹ per $ right now. */
  rate: number
}

export function useMoneyDisplay(): MoneyDisplay {
  const inr = useInrDisplay()
  const picked = useSyncExternalStore(subscribeCurrency, () => currency, () => 'usd' as UsCurrency)
  return { inr, currency: inr === 'switch' ? picked : 'usd', rate: useUsdInrRate() }
}

/**
 * A US amount as text, in the currency showing: `const usd = useUsd(); usd(188.42)` → "$188.42" (or "₹17,875.40" with
 * the switch on ₹). For places that only take a string (a button label, a sentence, a chart axis). No "≈ ₹" line.
 */
export function useUsd() {
  const { currency, rate } = useMoneyDisplay()
  return (usd: number, format: MoneyFormat = {}) =>
    currency === 'inr' ? formatInr(usd * rate, { ...format, decimals: format.compact ? 2 : format.decimals ?? 2 }) : formatUsd(usd, format)
}

/** The rupee line on its own ("≈ ₹17,875"), only with the "₹ below" setting. For a ₹ line that sits apart from its $. */
export function useInrEquivalent() {
  const { inr, rate } = useMoneyDisplay()
  return (usd: number, format: MoneyFormat = {}) => (inr === 'below' ? `≈ ${formatInr(usd * rate, { decimals: 0, ...format })}` : undefined)
}

// ── Components ──────────────────────────────────────────────────────────────────────────────────────────────────────

export type UsdProps = MoneyFormat & {
  /** The amount in $ … */
  value?: number
  /** … or a $ amount written as text ('$188.42', '+$12.30', '$4.59T'); anything else shows as it is. */
  text?: string
  /**
   * `inline` (default): no ₹ line — the switch still turns it into ₹. `stack`: the ≈ ₹ line goes under the value, with
   * the "₹ below" setting. Since 3 Nov only the order pad asks for it (its Fee breakdown); listing cards, pages and
   * sheets show $ only.
   */
  layout?: 'stack' | 'inline'
  /** Text-align of the stack (a right-aligned column → 'end'). */
  align?: 'start' | 'end' | 'center'
  className?: string
}

/**
 * A US amount. Shows $ (or ₹ with the switch on ₹) in the parent's own type style, and with "₹ below" a small
 * secondary "≈ ₹…" line under it. `<Usd value={1234.5} />` · `<Usd text="+$12.30" />` · `<Usd value={4.59e12} compact />`
 */
export function Usd({ value, text, layout = 'inline', align = 'start', className, ...format }: UsdProps) {
  const usd = useUsd()
  const below = useInrEquivalent()
  const parsed = value === undefined && text !== undefined ? parseUsd(text) : undefined
  if (value === undefined && !parsed) return <span className={className}>{text}</span>
  const amount = value ?? parsed!.value
  const f: MoneyFormat = parsed ? { ...parsed.format, ...format } : format
  const main = usd(amount, f)
  const line = layout === 'stack' ? below(amount, { sign: f.sign, compact: f.compact }) : undefined
  if (!line) return <span className={className}>{main}</span>
  return (
    <span className={[styles.stack, className].filter(Boolean).join(' ')} data-align={align}>
      <span>{main}</span>
      <span className={styles.inr}>{line}</span>
    </span>
  )
}

/** Just the "≈ ₹…" line, for a layout that puts it apart from the $ (under a big balance, say). Nothing unless "₹ below". */
export function InrEquivalent({ usd, className, ...format }: MoneyFormat & { usd: number; className?: string }): ReactNode {
  const line = useInrEquivalent()(usd, format)
  return line ? <span className={[styles.inr, className].filter(Boolean).join(' ')}>{line}</span> : null
}

/**
 * The $ / ₹ switch (L3 pill group, small). Shows only with the "$ / ₹ switch" setting; the pick applies to every US
 * value in the app. Put it where the money is: the wallet's balance, the portfolio's value, a stock page's price.
 */
export function CurrencySwitch({ className }: { className?: string }) {
  const { inr, currency } = useMoneyDisplay()
  if (inr !== 'switch') return null
  return (
    <Tabs
      className={className}
      appearance="pill-group"
      size="sm"
      aria-label="Show values in"
      items={[{ value: 'usd', label: '$ USD' }, { value: 'inr', label: '₹ INR' }]}
      value={currency}
      onChange={(v) => setUsCurrency(v as UsCurrency)}
    />
  )
}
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
/**
 * A one-page link: `?page=<screen-id>` (e.g. `?page=fno-137&present=fno.ordersOnChart`; 28 Dec, the user: a CEO link where only this page
 * loads, with the filters). Only that screen shows: a tap that would leave it does nothing. It is a presentation link too, and on a phone
 * its filters (the presented settings, light / dark, Restart) are in one bottom sheet behind one floating button.
 */
export const PAGE = linkParams.get('page') || null
/** Several settings can be presented together: `?present=rewards.mine,rewards.reward` (each gets its switch). This is
 *  the first one (null when the link presents none). */
export const PRESENT = PRESENTED[0] ?? (PAGE ? { flow: 'page', option: PAGE } : null)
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
 * version under `?present=fno.timelineOption` — is set with `o=` and stays as set),
 * and a setting that says it comes along with it (`presentWith`). */
export function presentIncludes(flow: string, option: { id: string; presentWith?: string }) {
  return PRESENTED.some((p) => flow === p.flow && (option.id === p.option || option.presentWith === p.option))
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
// Archived values of a live option (28 Dec, the user): `archivedValues` hides those values from every list (its `values`
// become a getter) and a picked archived value reads the default, until "Show archived versions" is on.
// Retired values (29 Dec, the user: the shared CEO link must open another version): `retiredValues` are values an option no longer
// has; a link or a browser that still carries one reads the default.
const retiredValueSets = new Map<string, Set<string>>()
const archivedValueSets = new Map<string, { values: Set<string>; fallback: string }>()
type ArchivableOption = { id: string; default: string; archived?: boolean; archivedValues?: string[]; retiredValues?: string[]; values?: { value: string }[] }
export function registerArchived(owners: { id: string; options?: ArchivableOption[] }[]) {
  owners.forEach((owner) => (owner.options ?? []).forEach((o) => {
    if (o.archived) archivedDefaults.set(`${owner.id}.${o.id}`, o.default)
    if (o.retiredValues?.length) retiredValueSets.set(`${owner.id}.${o.id}`, new Set(o.retiredValues))
    if (o.archivedValues?.length && o.values) {
      const hidden = new Set(o.archivedValues)
      const all = o.values
      archivedValueSets.set(`${owner.id}.${o.id}`, { values: hidden, fallback: o.default })
      Object.defineProperty(o, 'values', { configurable: true, enumerable: true, get: () => (showArchivedNow() ? all : all.filter((v) => !hidden.has(v.value))) })
    }
  }))
}
export const SHOW_ARCHIVED = { flow: 'preview', option: 'showArchived', fallback: 'off' } as const
export const showArchivedNow = () => (picked(SHOW_ARCHIVED.flow, SHOW_ARCHIVED.option, SHOW_ARCHIVED.fallback) ?? 'off') === 'on'
const picked = (flow: string, option: string, fallback: string): string | null => {
  const id = `${flow}.${option}`
  if (archivedDefaults.has(id) && !linkOptions.has(id) && !showArchivedNow()) return archivedDefaults.get(id)!
  const key = optionKey(flow, option, fallback)
  const value = linkOptions.get(id) ?? memory.get(key) ?? (EXACT ? null : readOption(key))
  if (value && retiredValueSets.get(id)?.has(value)) return fallback
  const hiddenValues = archivedValueSets.get(id)
  if (value && hiddenValues?.values.has(value) && !linkOptions.has(id) && !showArchivedNow()) return hiddenValues.fallback
  return value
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

### `src/shared/ui/AmountEntry.module.css`

```css
/*
 * Add-money amount entry (AmountEntry.tsx). FLAG: L3 has no big amount input and no in-app keypad — drawn here on L3
 * tokens. The amount is Heading 36, centred, with a discover (blue) caret, as on L3's TextField (the field is always being typed into: L3's Typing
 * state has no big-number version).
 */
.entry {
  align-items: center;
  padding: var(--l3-spacing-48) var(--l3-spacing-16) var(--l3-spacing-24);
  text-align: center;
}

.amount {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  color: var(--l3-content-primary);
  font: var(--l3-text-heading-36);
  font-variant-numeric: tabular-nums;
}

.amount[data-size='lg'] {
  font: var(--app-text-amount-40); /* FLAG · L3 gap: 40, above heading 36 (local token) */
}

.amount[data-empty] {
  color: var(--l3-content-tertiary);
}

.currency {
  margin-right: var(--l3-spacing-02);
}

.amount[data-empty] .currency {
  color: var(--l3-content-primary);
}

.caret {
  width: 2px; /* the text caret */
  height: var(--l3-size-40);
  margin-left: var(--l3-spacing-04);
  background: var(--l3-content-accent-discover-default); /* L3's typing caret colour (TextField --tf-caret) */
  animation: blink 1s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .caret {
    animation: none;
  }
}

.below {
  color: var(--l3-content-secondary);
  font: var(--l3-text-description-12);
}

.below[data-error] {
  color: var(--l3-content-accent-indicator-down-default);
}

/* The bottom: method row on a hairline, the keypad, the button dock. */
.dock {
  display: flex;
  flex-direction: column;
  background: var(--l3-surface-default);
}

.method {
  padding: var(--l3-spacing-08) 0; /* the ListCell brings its own 16 sides */
  border-top: 1px solid var(--l3-border-light); /* 1px hairline */
  border-bottom: 1px solid var(--l3-border-light); /* 1px hairline */
}

/* FLAG: the app's own keypad — big digits straight on the page, as in Groww. */
.keypad {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 1fr; /* 12 equal keys, the empty one included */
  padding: var(--l3-spacing-08) 0; /* no side padding: the keys use the full width (7 Dec, the user) */
}

.keypad:first-child {
  border-top: 1px solid var(--l3-border-light); /* 1px hairline: a separator above the keypad when no method row brings one (7 Dec, the user) */
}

.key {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--l3-size-56);
  border: 0;
  border-radius: var(--l3-radius-12);
  background: none;
  color: var(--l3-content-primary);
  font: var(--l3-text-heading-24);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.key[data-empty] {
  cursor: default;
  pointer-events: none;
}

.key:active {
  background: var(--l3-surface-secondary);
}

/* The key-box look (AmountKeypad boxes; 15 Dec, the user: the first-deposit sheet's keys, grey on the page's own colour):
   16 at the sides and bottom, none on top, boxes 60 tall, 4 apart, 12 corners, label 18; pressed, a key shrinks a little
   and darkens. FLAG · L3 gap: no L3 keypad; no size-60 token. */
.keypad[data-look='boxes'] {
  gap: var(--l3-spacing-04);
  padding: 0 var(--l3-spacing-16) var(--l3-spacing-16);
  border-top: 0;
}
.keypad[data-look='boxes'] > .key {
  height: calc(var(--l3-size-56) + var(--l3-spacing-04));
  background: var(--l3-surface-secondary);
  font: var(--l3-text-label-18);
  transition: transform var(--l3-motion-duration-short) var(--l3-motion-easing-standard), background-color var(--l3-motion-duration-short);
}
.keypad[data-look='boxes'] > .key[data-empty] { background: none; }
/* Delete (the last key) has no box, matching the empty cell left of 0 (15 Dec, the user); pressed it still darkens and shrinks. */
.keypad[data-look='boxes'] > .key:last-child { background: none; }
.keypad[data-look='boxes'] > button.key:active { transform: scale(0.94); background: var(--l3-surface-tertiary); }
@media (prefers-reduced-motion: reduce) { .keypad[data-look='boxes'] > button.key:active { transform: none; } }
```

### `src/shared/ui/AmountEntry.tsx`

```tsx
import type { PointerEvent, ReactNode } from 'react'
import { Icon } from '@l3/components/Icon'
import { Stack } from '@l3/components/Stack'
import { msBackspace } from '@l3/icons/material'
import { Reveal } from './Reveal'
import styles from './AmountEntry.module.css'

/**
 * The add-money amount screen's body, shared by the Indian (₹) and the US ($) wallet — a clean, Groww-like entry:
 * one big amount with a caret, a line under it (the limits, an error, or the ≈ conversion), optional quick-add chips,
 * then, pinned at the bottom, the payment method row, the app's own number keypad and the dock button.
 *
 * Put the body in `<Screen>`'s children and the dock in its `bottom` (see `AmountDock`). The available balance goes in
 * the Actionbar's description, not here.
 *
 * L3 gap: L3 has no big amount input and no in-app number keypad — both are drawn here (FLAG), on L3 tokens only.
 */
export function AmountEntry({ amount, currency, error = false, below, chips, size }: {
  /** What's typed so far, as typed: digits and, for $, one "." with up to 2 decimals ("50", "50.", "50.5"). Empty → "0" in grey. */
  amount: string
  /** 'lg': the amount at 40 instead of 36 (the claim sheet, 7 Dec). */
  size?: 'lg'
  /** "₹" or "$". */
  currency: '₹' | '$'
  /** The amount is outside the limits: the line under it turns red. */
  error?: boolean
  /** The line under the amount: limits, the error, or the ≈ conversion (a button opening the breakdown, say). */
  below?: ReactNode
  /** Quick-add chips under the amount (L3 Button tertiary small, or Tabs pill actions). */
  chips?: ReactNode
}) {
  const empty = amount === ''
  return (
    <Stack gap="24" className={styles.entry}>
      <Stack gap="08">
        <p className={styles.amount} data-empty={empty || undefined} data-size={size} aria-live="polite">
          <span className={styles.currency}>{currency}</span>
          {empty ? '0' : groupDigits(amount, currency)}
          <span className={styles.caret} aria-hidden="true" />
        </p>
        {/* The line under the amount (a limit, an error) grows into place rather than pushing the chips down in one jump
            (16 Dec, the user). */}
        <Reveal show={!!below} space="08" align="center"><div className={styles.below} data-error={error || undefined}>{below}</div></Reveal>
      </Stack>
      {chips}
    </Stack>
  )
}

/**
 * The bottom of the amount screen: the payment method row (a ListCell), the keypad and the button (a ButtonGroup).
 * `data-surface="default"` so the OS navigation bar under it takes the same colour.
 */
export function AmountDock({ method, decimal = false, onKey, action }: {
  method?: ReactNode
  /** Show the "." key ($ amounts). */
  decimal?: boolean
  onKey: (key: string) => void
  action: ReactNode
}) {
  return (
    <div className={styles.dock} data-surface="default">
      {method && <div className={styles.method}>{method}</div>}
      <AmountKeypad decimal={decimal} onKey={onKey} />
      {action}
    </div>
  )
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'Backspace']

/** The app's own number keypad (FLAG: L3 has none): big digits on the page, no key boxes, as in Groww. Always a 4 × 3
 *  grid of equal keys: without the "." (₹ amounts) its cell is an empty key, not a gap (7 Dec, the user). */
export function AmountKeypad({ decimal = false, onKey, className, boxes = false }: { decimal?: boolean; onKey: (key: string) => void; /** A screen's own look for the keys (the claim sheet V3: white key boxes). */ className?: string; /** The key-box look (15 Dec, the login and KYC number pads): grey boxes on the page, 4 apart, shrinking a little when pressed. */ boxes?: boolean }) {
  return (
    <div className={[styles.keypad, className].filter(Boolean).join(' ')} data-look={boxes ? 'boxes' : undefined} role="group" aria-label="Number keypad">
      {KEYS.map((k) =>
        k === '.' && !decimal ? <span key="blank" className={styles.key} data-empty aria-hidden="true" /> : (
          <button key={k} type="button" className={styles.key} aria-label={k === 'Backspace' ? 'Delete' : k === '.' ? 'Decimal point' : undefined} onPointerDown={keepFocus} onClick={() => onKey(k)}>
            {k === 'Backspace' ? <Icon icon={msBackspace} /> : k}
          </button>
        ),
      )}
    </div>
  )
}

const keepFocus = (e: PointerEvent) => e.preventDefault()

/**
 * Apply a keypad key to the typed amount. `decimals` 0 for ₹ (whole rupees), 2 for $. `maxDigits` caps the whole part.
 * No leading zeros ("0" then "5" → "5"); "." on an empty amount → "0.".
 */
export function typeAmount(value: string, key: string, { decimals = 0, maxDigits = 9 }: { decimals?: number; maxDigits?: number } = {}) {
  if (key === 'Backspace') return value.slice(0, -1)
  const [whole, fraction] = value.split('.')
  if (key === '.') return decimals > 0 && fraction === undefined ? (value === '' ? '0.' : value + '.') : value
  if (!/^\d$/.test(key)) return value
  if (fraction !== undefined) return fraction.length < decimals ? value + key : value
  if (whole === '0') return key
  return whole.length < maxDigits ? value + key : value
}

/** The typed amount as a number (NaN-safe). */
export const amountValue = (value: string) => Number(value) || 0

/** Group the whole part as typed: Indian grouping for ₹ (1,00,000), thousands for $ (100,000). Keeps a trailing "." / decimals. */
function groupDigits(value: string, currency: '₹' | '$') {
  const [whole, fraction] = value.split('.')
  const grouped = Number(whole || 0).toLocaleString(currency === '₹' ? 'en-IN' : 'en-US')
  return fraction === undefined ? grouped : `${grouped}.${fraction}`
}
```

### `src/shared/ui/AppMessages.copy.json`

```json
{
  "update.title": "New update available",
  "update.subtitle": "Improved performance & stability",
  "update.action": "Update",
  "note.close": "Close note",
  "nominee.tip": "Nominee Benefits",
  "dash.first": "DASH AI helps you build your rules",
  "dash.manage": "You can manage all your rules from here"
}
```

### `src/shared/ui/AppMessages.module.css`

```css
/* The app update bar (AppMessages.tsx). */
.update {
  position: relative;
  isolation: isolate; /* the tint below stays behind the bar's content */
}

/* The tint: discover-light at the bar's top blending to the page's white at the screen's bottom, running on behind the
   floating navbar (the pill: 14 up + 56 tall) so the bar doesn't look cut off above the nav (16 Dec, the user). */
.update::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  left: 0;
  height: calc(100% + var(--l3-spacing-14) + var(--l3-size-56));
  background: linear-gradient(to bottom, var(--l3-surface-accent-discover-light), var(--l3-surface-default));
}

/* The bar's row (L3 paints it): see-through onto the tint, its 1px line only on top, room on the right for Update. */
.update > :first-child > :first-child {
  padding-right: calc(var(--l3-spacing-16) * 2 + var(--l3-size-64));
  background: transparent;
  box-shadow: inset 0 1px 0 var(--l3-border-accent-discover-light);
}

/* Prod's logo box is 40 wide (contain); L3's icon slot is 20. */
.update > :first-child > :first-child > :first-child {
  width: var(--l3-size-40);
  height: auto;
}

.storeLogo {
  display: flex;
}

.storeLogo img {
  width: 100%;
  height: auto;
}

:global(:root[data-mode='dark']) .storeLogo [data-mode-light],
:global(:root:not([data-mode='dark'])) .storeLogo [data-mode-dark] {
  display: none;
}

/* Update: L3 Primary (16 Dec, the user), laid over the bar's right side. */
.updateButton {
  position: absolute;
  top: 50%;
  right: var(--l3-spacing-16);
  transform: translateY(-50%);
}

/* The market note, V2 (rounded): L3's ghost ✕ laid over the bar's right edge (FLAG L3 gap: no ✕ on an inline
   Aerobar); the bar's row (its first child, where L3 paints the tint) keeps room for it. */
.note {
  position: relative;
}

.note > :first-child > :first-child {
  padding-right: calc(var(--l3-spacing-16) * 2 + var(--l3-spacing-08)); /* the ✕'s 16 inset + its 16 + 8 before it */
}

.noteClose {
  position: absolute;
  top: 50%;
  right: var(--l3-spacing-16); /* 16 from the bar's edge (16 Dec, the user: 8 felt too tight) */
  transform: translateY(-50%);
}

/* The Nominee Benefits tooltip's text is its tap target (prod: the whole pill opens the nominee help); it keeps the
   L3 tooltip's type and colour. */
.tipLink {
  display: inline-flex;
  align-items: center;
  gap: var(--l3-spacing-02);
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

/* The market note's message in primary text, not L3's secondary (16 Dec, the user: "primary color"): it is the whole
   message, with no heading above it. L3's own variable for the paragraph colour; doubled class to outrank .aerobar. */
.noteText.noteText {
  --ab-paragraph: var(--l3-content-primary);
}
```

### `src/shared/ui/AppMessages.tsx`

```tsx
// The server-driven messages' look (shared/appMessages.ts says when they show): the market note inside a page's header
// card, the app update bar above the bottom navbar. Both are L3 Aerobars.
import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Aerobar } from '@l3/components/Aerobar'
import { Button } from '@l3/components/Button'
import { Icon } from '@l3/components/Icon'
import { Tooltip } from '@l3/components/Tooltip'
import { msCampaign, msChevronRight, msClose, msConstruction, msError } from '@l3/icons/material'
import { MARKET_NOTE_TEXT, type PageNotice, useAppUpdate, useDashTip, useMarketNote, useMarketNoteAt, useNomineeTip } from '../appMessages'
import copy from './AppMessages.copy.json'
import styles from './AppMessages.module.css'
// Prod's store logos (assets/images/playstore_{light,dark}.png), as they are.
import storeLight from './assets/app-update/playstore_light.png'
import storeDark from './assets/app-update/playstore_dark.png'

const LOOK = {
  note: { type: 'discover', icon: msCampaign },
  error: { type: 'danger', icon: msError },
  maintenance: { type: 'warning', icon: msConstruction },
} as const

/**
 * Prod's MarketNoteCard, in L3, at `at` in the page's header — rendered only where the "Market note place" setting
 * puts it (16 Dec, the user, A/B):
 * - 'top' (V1): a full-width Aerobar with L3's own ✕, edge to edge on the header's top (the page places it flush).
 * - 'bottom' (V2): a rounded inline Aerobar (in content = rounded, no shadow) at the header's bottom.
 * - 'below' (V3): the same rounded bar just below the header, above the shortcuts.
 * - 'afterShortcuts' (V4): the same rounded bar just below the shortcuts.
 *   FLAG (L3 gap): an inline Aerobar has no ✕ — an L3 ghost icon Button is laid over its right edge.
 * ✕ hides it until the message changes (prod: until the page reloads).
 */
export function MarketNote({ at, className }: { at: 'top' | 'bottom' | 'below' | 'afterShortcuts'; className?: string }) {
  const kind = useMarketNote()
  const place = useMarketNoteAt()
  const [closed, setClosed] = useState(false)
  useEffect(() => setClosed(false), [kind])
  if (kind === 'off' || closed || place !== at) return null
  const look = LOOK[kind]
  const icon = <Icon icon={look.icon} size={20} />
  if (at === 'top') return <Aerobar className={[styles.noteText, className].filter(Boolean).join(' ')} type={look.type} icon={icon} paragraph={MARKET_NOTE_TEXT[kind]} onDismiss={() => setClosed(true)} />
  return (
    <div className={[styles.note, className].filter(Boolean).join(' ')}>
      <Aerobar className={styles.noteText} floating placement="inline" type={look.type} icon={icon} paragraph={MARKET_NOTE_TEXT[kind]} />
      <Button size="sm" variant="ghost" className={styles.noteClose} iconLeft={<Icon icon={msClose} size={16} />} aria-label={copy['note.close']} onClick={() => setClosed(true)} />
    </div>
  )
}

/**
 * Prod's WarningWidget (the lemon card) in L3: a page notice from the server — heading + message — as the rounded inline
 * Aerobar the market note uses (in content = rounded, no shadow), tinted by its type. No ✕ (prod has none): it stays
 * while the server sends it. The lemon mascot goes: L3's icon slot carries the type's icon instead.
 */
export function PageNoticeCard({ notice, className }: { notice: PageNotice | null; className?: string }) {
  if (!notice) return null
  const look = LOOK[notice.kind]
  return (
    <Aerobar className={className} floating placement="inline" type={look.type} icon={<Icon icon={look.icon} size={20} />}
      heading={notice.title} paragraph={notice.message} />
  )
}

/**
 * Prod's AppUpdateNudge, in L3: a full-width discover Aerobar just above the floating navbar (passed as the Screen's
 * toast), prod's Play Store logo on the left (light / dark, as prod), "Update" on the right. No ✕: it stays until the
 * app is updated. 16 Dec, the user: its tint runs on down behind the navbar to the screen's bottom, blue at the top
 * blending to white (data-app-update; FloatingNav drops its page-colour fade for it), so it doesn't look cut; the text
 * stays above the navbar. Update is a Primary button.
 * FLAG (L3 gap): Aerobar's action is Ghost only and its icon slot is 20 — the Primary button is laid over the bar's
 * right side and the slot takes prod's 40-wide logo. Prod's Update opens the store; the prototype has none.
 */
export function AppUpdateBar() {
  const on = useAppUpdate()
  if (!on) return null
  return (
    <div className={styles.update} data-app-update="">
      <Aerobar
        type="discover"
        icon={<span className={styles.storeLogo}><img src={storeLight} alt="" data-mode-light="" /><img src={storeDark} alt="" data-mode-dark="" /></span>}
        heading={copy['update.title']}
        paragraph={copy['update.subtitle']}
      />
      <Button size="sm" variant="primary" className={styles.updateButton} onClick={() => {}}>{copy['update.action']}</Button>
    </div>
  )
}

/** Whether the DASH tooltip is up: the two header tooltips take turns, DASH first (16 Dec, design call — they'd overlap
 * side by side, and prod doesn't order them). */
let dashTipUp = false
const dashTipSubs = new Set<() => void>()
const setDashTipUp = (up: boolean) => { dashTipUp = up; dashTipSubs.forEach((notify) => notify()) }
const useDashTipUp = () => useSyncExternalStore((notify) => { dashTipSubs.add(notify); return () => { dashTipSubs.delete(notify) } }, () => dashTipUp)

/**
 * Prod's NomineeBenefitsTooltip, in L3: a Tooltip under the profile picture (wrap the profile button in it), on the
 * Stocks and F&O homes. "Nominee Benefits ›"; a tap on it opens the nominee help (here: `onOpen`, the profile). It goes
 * after 3 s or a tap outside, as prod ("stay" keeps it up for review).
 */
export function NomineeTip({ children, onOpen }: { children: ReactNode; onOpen?: () => void }) {
  const mode = useNomineeTip()
  const dashUp = useDashTipUp()
  const [open, setOpen] = useState(false)
  // Waits while the DASH tooltip is up, then shows (and, as prod, goes after 3 s).
  useEffect(() => {
    if (mode === 'off' || dashUp) { setOpen(false); return }
    setOpen(true)
    if (mode !== 'auto') return
    const timer = setTimeout(() => setOpen(false), 3000)
    return () => clearTimeout(timer)
  }, [mode, dashUp])
  if (mode === 'off') return <>{children}</>
  const label = (
    <button type="button" className={styles.tipLink} onClick={() => { setOpen(false); onOpen?.() }}>
      {copy['nominee.tip']}
      <Icon icon={msChevronRight} size={16} />
    </button>
  )
  return <Tooltip placement="bottom" open={open} onOpenChange={(next) => { if (!next) setOpen(false) }} content={label}>{children}</Tooltip>
}

/**
 * Prod's DASH coach mark (DashHeaderButton), in L3: a Tooltip with ✕ under the DASH pill, F&O home only, once per
 * account. "DASH AI helps you build your rules" (no rules yet) or "You can manage all your rules from here".
 * The Nominee tooltip waits until this one is closed.
 * Differs from prod: L3's ✕ tooltip closes only with its ✕ (prod: also a tap on the pill or outside).
 */
export function DashTip({ children }: { children: ReactNode }) {
  const kind = useDashTip()
  const [closed, setClosed] = useState(false)
  useEffect(() => setClosed(false), [kind])
  const up = kind !== 'off' && !closed
  useEffect(() => { setDashTipUp(up); return () => setDashTipUp(false) }, [up])
  if (kind === 'off') return <>{children}</>
  return <Tooltip placement="bottom" open={!closed} onClose={() => setClosed(true)} content={copy[`dash.${kind}`]}>{children}</Tooltip>
}
```

### `src/shared/ui/BankPicker.tsx`

```tsx
import { useId } from 'react'
import { Avatar } from '@l3/components/Avatar'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Radio } from '@l3/components/Checkbox'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Stack } from '@l3/components/Stack'
import { msAccountBalance, msAdd, msChevronRight } from '@l3/icons/material'
import { bankLogoUrl } from '../data/usBanks'
import type { LinkedBank } from '../data/user'
import { Sheet } from './Sheet'

export type BankPickerCopy = {
  /** The payment method, the row's label: “UPI”, “Net Banking (Remittance)”. */
  method: string
  /** No bank linked: the row's label, “Add a bank account”. */
  addTitle: string
  /** …and its description, “Money can only come from your own bank account”. */
  addDescription: string
  /** The sheet's heading, “Pay from”. */
  sheetTitle: string
  /** The sheet's button, “Add another bank account”. */
  addAnother: string
}

const bankLogo = (bank: LinkedBank) => bankLogoUrl(bank.logoSymbol)
export const bankLine = (bank: LinkedBank) => `${bank.bank} ••${bank.last4}`

/**
 * The bank row of the add-money screens (₹ and US), sitting on the dock above the keypad: the method over the bank,
 * a chevron — tapping it opens `BankSheet` to change the bank. With no bank linked it asks to add one instead.
 * Each flow passes its own words (its copy.json).
 */
export function BankRow({ bank, copy, note, logo, onChange, onAdd }: {
  /** The bank money comes from; undefined = none linked. */
  bank?: LinkedBank
  copy: BankPickerCopy
  /** Extra after the bank, e.g. “lands by Thu 8 PM”. */
  note?: string
  /** The method's own logo in place of the bank's (e.g. the UPI app paying: PhonePe). */
  logo?: { src: string; label: string }
  onChange?: () => void
  onAdd?: () => void
}) {
  if (!bank) {
    return (
      <ListCell
        as="button"
        iconLeft={<Avatar icon={<Icon icon={msAccountBalance} />} size={32} label={copy.addTitle} />}
        label={copy.addTitle}
        description={copy.addDescription}
        iconRight={<Icon icon={msChevronRight} />}
        onClick={onAdd}
      />
    )
  }
  return (
    <ListCell
      as="button"
      iconLeft={logo ? <Avatar src={logo.src} initials={logo.label.slice(0, 1)} shape="rounded" size={32} label={logo.label} /> : <Avatar src={bankLogo(bank)} initials={bank.bank.slice(0, 1)} shape="rounded" size={32} label={bank.bank} />}
      label={copy.method}
      description={note ? `${bankLine(bank)} · ${note}` : bankLine(bank)}
      iconRight={<Icon icon={msChevronRight} />}
      onClick={onChange}
    />
  )
}

/** “Pay from”: the linked banks as radio rows (picking one closes the sheet), then “Add another bank account”. */
export function BankSheet({ banks, selected, copy, onSelect, onAdd, onClose, raised = true }: {
  /** false: bank rows without the shadow. */
  raised?: boolean
  banks: LinkedBank[]
  selected: string
  copy: BankPickerCopy
  onSelect: (id: string) => void
  /** Leave out for no “Add another bank account” (Payment options: the live app adds banks elsewhere). */
  onAdd?: () => void
  onClose: () => void
}) {
  const id = useId()
  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      header={<BottomSheetHeader heading={copy.sheetTitle} headingId={id} />}
      footer={onAdd &&
        <ButtonGroup aria-label={copy.sheetTitle}>
          <Button variant="tertiary" size="lg" fullWidth iconLeft={<Icon icon={msAdd} />} onClick={onAdd}>{copy.addAnother}</Button>
        </ButtonGroup>
      }
    >
      <BankOptions banks={banks} selected={selected} name={id} raised={raised} onPick={(bankId) => { onSelect(bankId); onClose() }} />
    </Sheet>
  )
}

/**
 * The sheet's body alone — the linked banks as radio rows — for a screen that hosts its own L3 BottomSheet (US Stocks).
 * `card` (default): each bank a bordered card row, 8 apart (the chosen one gets border-dark); `plain`: flat rows.
 */
export function BankOptions({ banks, selected, name, onPick, variant = 'card', raised = true }: {
  banks: LinkedBank[]
  selected: string
  name: string
  onPick: (id: string) => void
  variant?: 'plain' | 'card'
  /** false: card rows without the shadow (border only), L3 ListCell `raised`. */
  raised?: boolean
}) {
  return (
    <Stack gap={variant === 'card' ? '08' : '00'}>
      {banks.map((bank) => (
        <ListCell
          key={bank.id}
          as="label"
          variant={variant}
          raised={raised}
          selected={bank.id === selected}
          iconLeft={<Avatar src={bankLogo(bank)} initials={bank.bank.slice(0, 1)} shape="rounded" size={32} label={bank.bank} />}
          label={bankLine(bank)}
          description={`${bank.type} · ${bank.branch}`}
          trailing={<Radio name={name} checked={bank.id === selected} onChange={() => onPick(bank.id)} />}
        />
      ))}
    </Stack>
  )
}
```

### `src/shared/ui/External.module.css`

```css
/* A step that happens outside Lemonn (account aggregator, UPI app): one labelled card, not a rebuilt page. */
.external {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--l3-spacing-08);
}

.title {
  font: var(--l3-text-label-14);
}

.list {
  margin: 0;
  padding-left: var(--l3-spacing-16);
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

.list li + li {
  margin-top: var(--l3-spacing-04);
}
```

### `src/shared/ui/External.tsx`

```tsx
import { Card } from '@l3/components/Card'
import { Tag } from '@l3/components/Tag'
import styles from './External.module.css'

/**
 * HANDOFF PLACEHOLDER — marks a step that runs outside Lemonn (CAMSfinserv's account-aggregator pages, the UPI app).
 * Developers link out to the provider; they don't build these pages. Lists what the user does there.
 */
export function External({ provider, steps }: { provider: string; steps: string[] }) {
  return (
    <Card variant="filled" className={styles.external}>
      <div className={styles.head}>
        <span className={styles.title}>{provider}</span>
        <Tag color="neutral">External</Tag>
      </div>
      <ol className={styles.list}>
        {steps.map((s) => <li key={s}>{s}</li>)}
      </ol>
    </Card>
  )
}
```

### `src/shared/ui/Intro.module.css`

```css
/* A page's opening: optional illustration, headline (Heading/24), supporting line. Left-aligned for forms, centred
 * for moments (welcome, results, loaders). */
.intro {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  padding: var(--l3-spacing-24) var(--l3-spacing-16) 0;
}

.intro[data-align='center'] {
  align-items: center;
  text-align: center;
}

.art {
  margin-bottom: var(--l3-spacing-24);
}

.title {
  margin: 0;
  font: var(--l3-text-heading-24);
}

.description {
  margin: 0;
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
}

/* Back above the heading (IntroBackContext): on its own line, at the start edge even on a centred page; 16 to the
   heading (the intro's 8 gap + 8). */
.back {
  align-self: flex-start;
  margin-bottom: var(--l3-spacing-08);
}
```

### `src/shared/ui/Intro.tsx`

```tsx
import { createContext, useContext, type ReactNode } from 'react'
import { Button } from '@l3/components/Button'
import { Icon } from '@l3/components/Icon'
import { msArrowBack } from '@l3/icons/material'
import styles from './Intro.module.css'

/**
 * A back button in front of the page heading (30 Dec, the user: in the KYC journey the header's ✕ only exits; "whenever
 * there is a possibility of going back in the flow, the back button goes in front of the body heading"). A page that
 * wants it provides it here (KYC journey: KycPage / StatusPage); everywhere else it's absent and Intro is unchanged.
 */
export const IntroBackContext = createContext<{ onBack: () => void; label: string } | undefined>(undefined)

/**
 * The top of an onboarding / result page: an optional illustration (<Spot>), the page's headline (Heading/24 — the
 * screen's h1, the Actionbar has no title on these pages) and a supporting line. `children` go right under it.
 */
export function Intro({ title, description, art, align = 'start', children }: {
  title: ReactNode
  description?: ReactNode
  art?: ReactNode
  align?: 'start' | 'center'
  children?: ReactNode
}) {
  const back = useContext(IntroBackContext)
  const heading = <h1 className={styles.title}>{title}</h1>
  return (
    <header className={styles.intro} data-align={align}>
      {art && <div className={styles.art}>{art}</div>}
      {/* Above the heading, on its own line (30 Dec, the user: beside it, it broke the heading's alignment). */}
      {back && (
        <div className={styles.back}>
          <Button variant="tertiary" size="sm" iconLeft={<Icon icon={msArrowBack} size={16} />} aria-label={back.label} onClick={back.onBack} />
        </div>
      )}
      {heading}
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </header>
  )
}
```

### `src/shared/ui/Keyboard.module.css`

```css
/* OS number keypad mock: 3 × 4 keys on a tray the colour of the button dock above it, so the two read as one
   (24 Nov, the user's call); the keys take the grey. */
.keyboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--app-space-key);
  padding: var(--l3-spacing-12) var(--l3-spacing-12) var(--l3-spacing-24);
  /* On a real phone, clear the home indicator (like the L3 button dock does). */
  padding-bottom: calc(var(--l3-spacing-24) + env(safe-area-inset-bottom, var(--l3-spacing-00)));
  /* The dock above sets --app-dock-surface when it isn't on surface-default (page docks are surface-default since 28 Nov; a sheet dock is surface-primary). */
  background: var(--app-dock-surface, var(--l3-surface-default));
}

.key {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--l3-spacing-04);
  height: var(--app-size-key);
  border: 0;
  border-radius: var(--l3-radius-08);
  background: var(--l3-surface-secondary);
  color: var(--l3-content-primary);
  font: var(--l3-text-description-18);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.key[data-kind='fn'] {
  background: var(--l3-surface-tertiary);
}


.key:active {
  transform: scale(var(--l3-motion-scale-press-default));
}


/* KeypadSlide: the wrapper's height is animated; the keypad stays pinned to its top and is clipped. */
.slide { overflow: hidden; flex: none; }
```

### `src/shared/ui/Keyboard.tsx`

```tsx
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Icon } from '@l3/components/Icon'
import { msBackspace } from '@l3/icons/material'
import styles from './Keyboard.module.css'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'Backspace']

/**
 * The phone's own number keypad (OS chrome, NOT part of the app or L3 — real apps get the system keyboard by setting
 * the field's input type to number). Drawn so the phone / OTP / PIN screens read like the phone. In the prototype the
 * keys type into the screen. `data-surface` tells the OS navigation bar below it to take the keypad's colour (the dock's).
 */
export function Keyboard({ onKey, decimal }: { onKey?: (key: string) => void; /** Show "." in the bottom-left key (amounts in $, fractional shares). */ decimal?: boolean }) {
  const keys = decimal ? KEYS.map((k) => (k === '' ? '.' : k)) : KEYS
  return (
    <div className={styles.keyboard} role="group" aria-label="Number keypad" data-surface="default" data-keyboard="">
      {keys.map((k) =>
        k === '' ? <span key="blank" /> : (
          <button key={k} type="button" className={styles.key} data-kind={k === 'Backspace' ? 'fn' : 'digit'} aria-label={k === 'Backspace' ? 'Delete' : k === '.' ? 'Decimal point' : undefined} onPointerDown={keepFocus} onClick={() => onKey?.(k)}>
            {k === 'Backspace' ? <Icon icon={msBackspace} /> : k}
          </button>
        ),
      )}
    </div>
  )
}

/** Like the OS keyboard, a key press doesn't take focus: the field being typed into keeps its Typing state. */
const keepFocus = (e: PointerEvent) => e.preventDefault()

/** Apply a keypad key to a digit string (max length). */
export const typeKey = (value: string, key: string, max: number) =>
  key === 'Backspace' ? value.slice(0, -1) : /^\d$/.test(key) && value.length < max ? value + key : value

/**
 * The drawn keypad IS the keyboard here, so the fields it types into must never open the phone's own keyboard:
 * inputmode="none" (Android, desktop) and, on touch screens, read-only too (the only sure way on iPhone). They still
 * take focus, so they show L3's Typing state. Real apps don't need this: the system keyboard is the keypad.
 */
export const keypadFieldProps = () => ({
  inputMode: 'none' as const,
  readOnly: typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
})

/**
 * Prototype glue: the drawn keypad types into an L3 OtpInput, so focus follows the box being typed (the next empty
 * one) — the Typing state moves along as it would with the phone's keyboard — and the boxes never open the phone's
 * keyboard (keypadFieldProps). Put the ref on an element around the OtpInput.
 */
export function useKeypadFocus(value: string, length: number, enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!enabled) return
    const boxes = ref.current?.querySelectorAll('input')
    const { inputMode, readOnly } = keypadFieldProps()
    boxes?.forEach((box) => { box.inputMode = inputMode; box.readOnly = readOnly })
    boxes?.[Math.min(value.length, length - 1)]?.focus({ preventScroll: true })
  }, [value, length, enabled])
  return ref
}

/**
 * The keypad sliding in and out, like the phone's own keyboard: up from the bottom when `open` turns on (260 ms,
 * ease-out), down to the bottom when it turns off (200 ms, ease-in), then gone. The wrapper's height runs between 0 and
 * the keypad's with the keypad pinned to its top, so what sits above it (a dock, a sheet) moves with it. A reopen
 * mid-close turns around from where it is; reduced motion skips the slide.
 */
export function KeypadSlide({ open, children }: { open: boolean; children: ReactNode }) {
  const [mounted, setMounted] = useState(open)
  const openRef = useRef(open)
  openRef.current = open
  const wrap = useRef<HTMLDivElement>(null)
  const anim = useRef<Animation | null>(null)
  const first = useRef(true)
  if (open && !mounted) setMounted(true)
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    const el = wrap.current
    const midway = anim.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      midway?.cancel()
      anim.current = null
      if (!open) setMounted(false)
      return
    }
    const from = open && !midway ? 0 : el.getBoundingClientRect().height
    midway?.cancel()
    const full = el.getBoundingClientRect().height
    const run = el.animate(
      [{ height: `${from}px` }, { height: `${open ? full : 0}px` }],
      open
        ? { duration: 260, easing: 'cubic-bezier(0.2, 0, 0, 1)' }
        : { duration: 200, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' },
    )
    anim.current = run
    run.finished.then(() => {
      if (anim.current !== run) return
      anim.current = null
      if (!openRef.current) setMounted(false)
    }, () => {})
  }, [open])
  if (!mounted) return null
  return <div ref={wrap} className={styles.slide} inert={!open}>{children}</div>
}
```

### `src/shared/ui/Reveal.module.css`

```css
/* Reveal (Reveal.tsx): the space grows with --l3-motion-duration-medium; the content fades and drops 8 into place. */
.reveal {
  display: grid;
  grid-template-rows: 0fr;
  align-self: stretch;
  min-width: 0;
  margin-top: calc(-1 * var(--reveal-space));
  opacity: 0;
  transform: translateY(calc(-1 * var(--l3-spacing-08)));
  transition:
    grid-template-rows var(--l3-motion-duration-medium) var(--l3-motion-easing-standard),
    margin-top var(--l3-motion-duration-medium) var(--l3-motion-easing-standard),
    opacity var(--l3-motion-duration-short) var(--l3-motion-easing-standard),
    transform var(--l3-motion-duration-medium) var(--l3-motion-easing-standard);
}
.reveal[data-open] {
  grid-template-rows: 1fr;
  margin-top: 0;
  opacity: 1;
  transform: none;
}
/* Content first, then the space: on the way in the fade trails the growth a little, on the way out it leads. */
.reveal[data-open] { transition-delay: 0s, 0s, 60ms, 0s; }

.inner {
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}
.reveal[data-align="center"] .inner { align-items: center; }
.reveal[data-settled] .inner { overflow: visible; }

@media (prefers-reduced-motion: reduce) {
  .reveal { transition: opacity var(--l3-motion-duration-short) linear; transform: none; }
}
```

### `src/shared/ui/Reveal.tsx`

```tsx
// Reveal: something that appears or leaves because of a tap or a value (an error, a note, a card, a field) makes room
// for itself instead of popping in (27 Nov, user: "it should be animated, like maybe it's sliding down or making space
// for itself, so that it don't feel random. Same for appearance and disappearance").
//
// Opening: the space grows (height 0 → its own height) while the content fades in and drops 8 into place. Closing: the
// reverse, then it unmounts. What's on screen when the page first draws doesn't animate.
//
// Inside a Stack, pass the Stack's gap as `space`: a closed Reveal also takes back the gap in front of it, so the
// layout moves as one smooth step rather than a jump of the gap and then a slide. L3 has no reveal / collapse
// component (L3 gap); the motion uses L3's motion tokens.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import styles from './Reveal.module.css'

type Space = '00' | '04' | '08' | '12' | '16' | '20' | '24'

const CLOSE_MS = 300 // --l3-motion-duration-medium (250) + a frame or two, then unmount

export function Reveal({ show, appear = false, space = '00', align = 'stretch', className, children }: {
  /** Shown or not. Changing it animates; the first render doesn't. */
  show: boolean
  /** Animate in on mount too (something added to a list, e.g. a new order card). */
  appear?: boolean
  /** The gap of the Stack it sits in, taken back while closed. */
  space?: Space
  /** How the content sits across: like the Stack around it (centred or full width). */
  align?: 'center' | 'stretch'
  className?: string
  children: ReactNode
}) {
  const [mounted, setMounted] = useState(show)
  const [open, setOpen] = useState(show && !appear)
  const [settled, setSettled] = useState(show) // open and done: no clipping (focus rings, raised shadows)
  // While closing, keep drawing what was there (the condition is already false, so `children` may be empty).
  const last = useRef(children)
  if (show) last.current = children

  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    setSettled(false)
    if (show) setMounted(true)
    else setOpen(false)
  }, [show])
  // Opening: the closed state is drawn first (reading the height makes the browser compute it), then it opens, so
  // the open state transitions from it. No requestAnimationFrame: it doesn't run in a background tab.
  useLayoutEffect(() => {
    if (show && mounted && !open && ref.current) {
      void ref.current.offsetHeight
      setOpen(true)
    }
  }, [show, mounted, open])

  useEffect(() => {
    if (!mounted) return undefined
    if (show && open) {
      const t = window.setTimeout(() => setSettled(true), CLOSE_MS)
      return () => window.clearTimeout(t)
    }
    if (!show) {
      const t = window.setTimeout(() => setMounted(false), CLOSE_MS)
      return () => window.clearTimeout(t)
    }
    return undefined
  }, [show, open, mounted])

  if (!mounted) return null
  return (
    <div
      ref={ref}
      className={[styles.reveal, className].filter(Boolean).join(' ')}
      data-open={open || undefined}
      data-settled={settled || undefined}
      data-align={align}
      aria-hidden={!show || undefined}
      inert={!show || undefined}
      style={{ '--reveal-space': `var(--l3-spacing-${space})` } as CSSProperties}
    >
      <div className={styles.inner}>{show ? children : last.current}</div>
    </div>
  )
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

/* A body that slides on its own between pages (pushContent) paints its own background. */
.middle[data-push-content] {
  background: var(--l3-surface-default);
}
```

### `src/shared/ui/Screen.tsx`

```tsx
import { createContext, Fragment, useContext, useState, type ReactNode } from 'react'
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
  /** Pages of one flow that share a frame (the same top bar and dock, e.g. KYC): moving between two of them slides only
   *  the body; the top bar and dock stay (preview, data-push-content). Another flow still pushes the whole page. */
  pushContent?: boolean
}

/**
 * The frame of every screen: top · body · bottom, a toast above the bottom, and a sheet over it all. It fills the
 * space between the OS status bar and the OS navigation bar (the preview draws those — real apps get them from the
 * OS, edge-to-edge insets), so nothing sits under the gesture handle. The screen is the sheet's container, so sheets
 * and their scrim stay in the app; its SheetHost keeps one sheet open while the screen's sheet changes (no scrim flash
 * between two sheets). Mark a bottom part with data-surface="primary" | "secondary" if the navigation bar should take
 * its colour (the button dock and the bottom navbar are recognised already).
 */
/** Every Screen inside slides only its body between pages of the flow (pushContent), e.g. a flow's KYC pages. */
const PushContent = createContext(false)

/** Wrap a flow's pages in it to turn pushContent on for every Screen inside. Only a wrapper for the preview. */
export function PushContentPages({ children }: { children: ReactNode }) {
  return <PushContent.Provider value>{children}</PushContent.Provider>
}
PushContentPages.previewPassThrough = true

export function Screen({ top, bottom, toast, toastAt = 'bottom', sheet, children, className, pushContent: own }: ScreenProps) {
  const pushContent = useContext(PushContent) || own
  const [el, setEl] = useState<HTMLDivElement | null>(null)
  const { screenId } = usePreview()
  return (
    <div ref={setEl} className={[styles.screen, className].filter(Boolean).join(' ')}>
      <SheetHost container={el}>
        <div className={styles.page} data-part="page">
          {top}
          {toast && toastAt === 'top' && <div className={styles.toastTop}>{toast}</div>}
          <div className={styles.middle} data-part="middle" data-push-content={pushContent ? '' : undefined}>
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
/** Inside a sheet that holds a form: a sheet opened from it (a picker) stacks over it instead of replacing it. */
const SheetStackContext = createContext(false)

/** Wrap a sheet's content in this so the sheets it opens (pickers, alerts) stack on top of it (L3 allows two). */
export function SheetStack({ children }: { children: ReactNode }) {
  return <SheetStackContext.Provider value>{children}</SheetStackContext.Provider>
}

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
  const stacked = useContext(SheetStackContext)
  const id = useId()
  const hosted = interactive && publish !== null && !stacked

  // Hand the latest content to the host on every render; take it back when this sheet goes away.
  useLayoutEffect(() => { if (hosted) publish(id, props) })
  useLayoutEffect(() => (hosted ? () => publish(id, null) : undefined), [hosted, publish, id])

  if (hosted) return null
  const { header, children, footer, labelledBy, label, className, placement = 'bottom' } = props
  // Opened from inside a form sheet: the second sheet, over the first (prototype only; the board shows the first alone).
  if (stacked) return <StackedSheet open onClose={props.onClose ?? (() => {})} header={header} footer={footer} labelledBy={labelledBy} label={label} className={className}>{children}</StackedSheet>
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

/** The element sheets open in (the Screen's SheetHost), for a sheet a page renders itself (e.g. a help sheet). */
export const useSheetContainer = () => useContext(SheetContainerContext)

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

### `src/shared/ui/Spot.module.css`

```css
/*
 * Illustration slot: a large icon on a soft accent disc with a faint outer ring. Stands in for artwork L3 doesn't have
 * yet (lemon mascot, PAN card, bank, coin …) — swap the whole <Spot> for the illustration when it exists.
 */
.spot {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: var(--l3-radius-full);
  background: var(--spot-surface);
  color: var(--spot-content);
}

.spot[data-size='md'] {
  width: var(--l3-size-64);
  height: var(--l3-size-64);
}

.spot[data-size='lg'] {
  width: var(--l3-size-96);
  height: var(--l3-size-96);
}

/* The halo: one hairline ring 12 outside the disc, in the same accent (lg only — the hero moments). */
.spot[data-size='lg']::after {
  content: '';
  position: absolute;
  inset: calc(-1 * var(--l3-spacing-12));
  border: 1px solid var(--spot-surface);
  border-radius: var(--l3-radius-full);
}

.glyph {
  width: var(--l3-size-32);
  height: var(--l3-size-32);
}

.spot[data-size='lg'] .glyph {
  width: var(--l3-size-48);
  height: var(--l3-size-48);
}

.spot[data-tone='brand'] { --spot-surface: var(--l3-surface-accent-brand-light); --spot-content: var(--l3-content-primary); }
.spot[data-tone='discover'] { --spot-surface: var(--l3-surface-accent-discover-light); --spot-content: var(--l3-content-accent-discover-default); }
.spot[data-tone='success'] { --spot-surface: var(--l3-surface-accent-success-light); --spot-content: var(--l3-content-accent-success-default); }
.spot[data-tone='warning'] { --spot-surface: var(--l3-surface-accent-warning-light); --spot-content: var(--l3-content-accent-warning-default); }
.spot[data-tone='error'] { --spot-surface: var(--l3-surface-accent-error-light); --spot-content: var(--l3-content-accent-error-default); }
.spot[data-tone='plain'] { --spot-surface: var(--l3-surface-default); --spot-content: var(--l3-content-primary); }
.spot[data-tone='neutral'] { --spot-surface: var(--l3-surface-secondary); --spot-content: var(--l3-content-primary); }
```

### `src/shared/ui/Spot.tsx`

```tsx
import { Icon } from '@l3/components/Icon'
import styles from './Spot.module.css'

export type SpotTone = 'brand' | 'discover' | 'success' | 'warning' | 'error' | 'neutral' | 'plain'

/**
 * ILLUSTRATION SLOT — a large icon on a soft accent disc (md 64 / lg 96 with a halo). Used where the app has artwork
 * (mascot, PAN card, bank, coin) until L3 has an illustration set; replace the <Spot> with the artwork 1:1.
 * Tone by meaning: brand = welcome moments, plain = on a brand panel, discover = info / in progress, success / warning / error = outcomes.
 */
export function Spot({ icon, tone = 'brand', size = 'lg' }: { icon: string; tone?: SpotTone; size?: 'md' | 'lg' }) {
  return (
    <span className={styles.spot} data-tone={tone} data-size={size} aria-hidden="true" data-illustration-slot="">
      <Icon icon={icon} className={styles.glyph} />
    </span>
  )
}
```

### `src/shared/ui/SupportedBanks.module.css`

```css
/* A supported bank's short name under its logo. */
.name {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}
```

### `src/shared/ui/SupportedBanks.tsx`

```tsx
import { Avatar } from '@l3/components/Avatar'
import { Stack } from '@l3/components/Stack'
import { bankLogoUrl, SUPPORTED_BANKS } from '../data/usBanks'
import styles from './SupportedBanks.module.css'

/**
 * The five banks US Stocks money can go from, as logos with their short names in one row — wherever the user has to add
 * one (activation with no supported bank, "Add bank" there, Add bank account opened from US Stocks).
 */
export function SupportedBanks({ label }: { /** The list's accessible name, "Supported banks for US Stocks". */ label: string }) {
  return (
    <Stack as="ul" direction="horizontal" justify="between" aria-label={label}>
      {SUPPORTED_BANKS.map((bank) => (
        <Stack as="li" key={bank.symbol} align="center" gap="08">
          <Avatar src={bankLogoUrl(bank.symbol)} initials={bank.initials} shape="rounded" size={40} label={bank.name} />
          <span className={styles.name}>{bank.short}</span>
        </Stack>
      ))}
    </Stack>
  )
}
```

### `src/shared/ui/TextKeyboard.module.css`

```css
/* OS text keyboard mock (Figma "L3: System keyboard", 260 tall at 360): 5 rows of 40 tall keys on a grey tray. */
.keyboard {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  padding: var(--l3-spacing-12) var(--l3-spacing-06) var(--l3-spacing-16);
  /* On a real phone, clear the home indicator (like the L3 button dock does). */
  padding-bottom: calc(var(--l3-spacing-16) + env(safe-area-inset-bottom, var(--l3-spacing-00)));
  background: var(--l3-surface-secondary);
}

.row {
  display: flex;
  gap: var(--l3-spacing-04);
}

/* The A–L row is inset by about half a key, like a phone keyboard. */
.row[data-row='2'] {
  padding-inline: var(--l3-spacing-16);
}

.key {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: var(--l3-size-40);
  padding: 0;
  border: 0;
  border-radius: var(--l3-radius-08);
  background: var(--l3-surface-primary);
  color: var(--l3-content-primary);
  font: var(--l3-text-description-18);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.key[data-wide] {
  flex-grow: 1.5;
}

.key[data-kind='space'] {
  flex-grow: 5;
  font: var(--l3-text-label-12);
}

.key[data-kind='fn'] {
  background: var(--l3-surface-tertiary);
  font: var(--l3-text-label-14);
}

/* The keyboard's action key (Search) — the phone's own accent, not an app colour. */
.key[data-kind='go'] {
  background: var(--l3-surface-accent-discover-default);
  color: var(--l3-content-inverted);
}

.key :is(svg, span):not(.popup) {
  width: var(--l3-icon-size-20);
  height: var(--l3-icon-size-20);
}

/* Function keys (Shift, Delete, ?123, Space, Enter): pressed, they darken and give a little. */
.key:not([data-kind='letter'])[data-held] {
  background-image: linear-gradient(var(--l3-state-layer-dark-pressed), var(--l3-state-layer-dark-pressed));
  transform: scale(var(--l3-motion-scale-press-default));
}

/*
 * Letter keys: while held, a magnified bubble of the key pops up above it (Gboard / iPhone): the key's width plus a
 * little, two keys tall, the character large near its top; it grows out of the key (120 ms). The key itself dims under
 * it. Keys at a row's ends keep the bubble inside the keyboard's edge.
 */
.key {
  position: relative;
}

.key[data-kind='letter'][data-held] {
  background: var(--l3-surface-tertiary);
}

.popup {
  position: absolute;
  bottom: 0;
  left: 50%;
  z-index: 2;
  display: flex;
  justify-content: center;
  box-sizing: border-box;
  width: calc(100% + var(--l3-spacing-12));
  height: calc(var(--l3-size-40) * 2 + var(--l3-spacing-08));
  padding-top: var(--l3-spacing-06);
  border-radius: var(--l3-radius-12);
  background: var(--l3-surface-primary);
  box-shadow: var(--l3-shadow-elevation-high);
  color: var(--l3-content-primary);
  font: var(--l3-text-heading-28);
  pointer-events: none;
  transform: translateX(-50%);
  transform-origin: 50% 100%;
  animation: key-pop var(--l3-motion-duration-short) var(--l3-motion-easing-decelerate) both;
}

.key[data-edge='start'] .popup {
  left: 0;
  transform: none;
  transform-origin: 0 100%;
}

.key[data-edge='end'] .popup {
  right: 0;
  left: auto;
  transform: none;
  transform-origin: 100% 100%;
}

@keyframes key-pop {
  from {
    opacity: 0;
    scale: 0.6;
  }
}

@media (prefers-reduced-motion: reduce) {
  .key:not([data-kind='letter'])[data-held] {
    transform: none;
  }

  .popup {
    animation: none;
  }
}
```

### `src/shared/ui/TextKeyboard.tsx`

```tsx
import { useState, type PointerEvent } from 'react'
import { Icon } from '@l3/components/Icon'
import { msArrowUpward, msBackspace, msKeyboardTab } from '@l3/icons/material'
import styles from './TextKeyboard.module.css'

type Key = { key: string; label?: string; kind?: 'letter' | 'fn' | 'space' | 'go'; wide?: boolean }

const ROWS: Key[][] = [
  '1234567890'.split('').map((k) => ({ key: k })),
  'QWERTYUIOP'.split('').map((k) => ({ key: k })),
  'ASDFGHJKL'.split('').map((k) => ({ key: k })),
  [{ key: 'Shift', kind: 'fn', wide: true }, ...'ZXCVBNM'.split('').map((k) => ({ key: k })), { key: 'Backspace', kind: 'fn', wide: true }],
  [{ key: '?123', kind: 'fn', wide: true }, { key: ',' }, { key: ' ', label: 'EN • LV', kind: 'space' }, { key: '.' }, { key: 'Enter', kind: 'go', wide: true }],
]

/**
 * The phone's own text keyboard (OS chrome, NOT part of the app or L3 — Figma "L3: System keyboard", isNumeric =
 * False). Drawn so search screens read like the phone; in the prototype the keys type into the screen. Real apps get the
 * system keyboard by focusing the text field (search: `enterKeyHint="search"`). `data-surface` tells the OS navigation
 * bar below it to take the keyboard's grey.
 */
export function TextKeyboard({ onKey }: { onKey?: (key: string) => void }) {
  // The key being held: a letter / digit / punctuation key shows its pop-up (a magnified bubble above it, like Gboard and
  // the iPhone keyboard) until the finger lifts; function keys just darken.
  const [held, setHeld] = useState<string | null>(null)
  const release = () => setHeld(null)
  return (
    // A press anywhere on the keyboard (a key's edge, the gaps between keys, its padding) keeps the field focused, so the
    // keyboard stays up (29 Dec, the user). Only the keys type.
    <div className={styles.keyboard} role="group" aria-label="Keyboard" data-surface="secondary" data-keyboard="" onPointerDown={keepFocus}>
      {ROWS.map((row, i) => (
        <div key={i} className={styles.row} data-row={i}>
          {row.map((k, j) => (
            <button
              key={k.key}
              type="button"
              className={styles.key}
              data-kind={k.kind ?? 'letter'}
              data-wide={k.wide || undefined}
              data-held={held === k.key || undefined}
              data-edge={j === 0 ? 'start' : j === row.length - 1 ? 'end' : undefined}
              aria-label={label(k)}
              onPointerDown={(e) => {
                keepFocus(e)
                setHeld(k.key)
              }}
              onPointerUp={release}
              onPointerLeave={release}
              onPointerCancel={release}
              onClick={() => onKey?.(k.key)}
            >
              {k.key === 'Shift' ? <Icon icon={msArrowUpward} /> : k.key === 'Backspace' ? <Icon icon={msBackspace} /> : k.key === 'Enter' ? <Icon icon={msKeyboardTab} /> : (k.label ?? k.key)}
              {(k.kind ?? 'letter') === 'letter' && held === k.key && (
                <span className={styles.popup} aria-hidden="true">{k.label ?? k.key}</span>
              )}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

const label = (k: Key) =>
  ({ Shift: 'Shift', Backspace: 'Delete', Enter: 'Search', ' ': 'Space', '?123': 'Numbers and symbols' } as Record<string, string>)[k.key]

/** Like the OS keyboard, a key press doesn't take focus: the field being typed into keeps its Typing state. */
const keepFocus = (e: PointerEvent) => e.preventDefault()

/** Apply a keyboard key to a text value: letters, digits, space, comma, full stop and delete (Shift / ?123 do nothing here). */
export const typeText = (value: string, key: string) => {
  if (key === 'Backspace') return value.slice(0, -1)
  if (key.length !== 1) return value
  // Like a phone keyboard: the first letter is a capital, the rest lower case.
  return value + (value === '' ? key.toUpperCase() : key.toLowerCase())
}
```

### `src/shared/ui/WaiverCredited.copy.json`

```json
{
  "close": "Close",
  "eyebrow": "First deposit done",
  "eyebrowBack": "Welcome back reward",
  "title": "Brokerage waiver credited",
  "cta": "Start trading",
  "balance": "Waiver balance",
  "left": "{amount} left",
  "meterNote": "Next {count} orders · applied automatically"
}
```

### `src/shared/ui/WaiverCredited.module.css`

```css
/* Brokerage waiver credited: a gold coin pops in, confetti bursts, a check lands, the amount counts up, the waiver
   balance meter fills. Gold tokens: src/local-tokens.css (--app-gold-*). */
.layer {
  position: absolute;
  z-index: var(--app-layer-sheet);
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(90% 55% at 50% 30%, color-mix(in srgb, var(--app-gold-fx) 18%, transparent), transparent 70%),
    var(--l3-surface-primary);
  animation: fadeIn 200ms var(--l3-motion-easing-standard) both;
}

.close {
  position: absolute;
  z-index: 2;
  top: var(--l3-spacing-16);
  right: var(--l3-spacing-16);
  display: grid;
  place-items: center;
  width: var(--l3-size-32);
  height: var(--l3-size-32);
  padding: 0;
  border: 0;
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-primary);
  box-shadow: inset 0 0 0 1px var(--l3-border-light);
  color: var(--l3-content-primary);
  cursor: pointer;
  animation: fadeIn 300ms var(--l3-motion-easing-standard) 1600ms both;
}

.content {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--l3-spacing-32);
  padding: var(--l3-spacing-48) var(--l3-spacing-24) 0;
  text-align: center;
}

/* ── The coin, its glow and the confetti, all centred on one point. ── */
.stage {
  position: relative;
  display: grid;
  place-items: center;
  width: calc(var(--l3-spacing-96) + var(--l3-spacing-48));
  height: calc(var(--l3-spacing-96) + var(--l3-spacing-48));
}

.glow {
  position: absolute;
  inset: calc(-1 * var(--l3-spacing-32));
  border-radius: var(--l3-radius-full);
  background: radial-gradient(circle, color-mix(in srgb, var(--app-gold-fx) 45%, transparent), transparent 65%);
  animation: glowIn 700ms var(--l3-motion-easing-decelerate) 250ms both, breathe 2600ms var(--l3-motion-easing-standard) 1200ms infinite alternate;
}

/*
 * The coin, built like a minted coin seen slightly from above:
 *  - .coinEdge: the coin's thickness, a darker disc just below the face with fine reeding;
 *  - .coinFace: the rim, brushed metal (a conic sweep of golds) with a light top edge;
 *  - .coinInner: the face, recessed into the rim (dark bevel on top, light on the bottom), the mark embossed on it.
 * One soft shadow on the ground under all of it.
 */
.coin {
  --coin: calc(var(--l3-spacing-96) + var(--l3-spacing-24));
  --thick: var(--l3-spacing-08);
  position: relative;
  width: var(--coin);
  height: calc(var(--coin) + var(--thick));
  filter: drop-shadow(0 var(--l3-spacing-12) var(--l3-spacing-16) color-mix(in srgb, var(--app-gold-ink) 28%, transparent));
  transform-origin: 50% 100%;
  animation: coinPop 800ms linear 150ms both;
}

.coinEdge {
  position: absolute;
  inset: var(--thick) 0 0;
  border-radius: var(--l3-radius-full);
  background:
    repeating-linear-gradient(90deg, color-mix(in srgb, var(--app-gold-ink) 22%, transparent) 0 1px, transparent 1px var(--l3-spacing-04)),
    linear-gradient(180deg, var(--l3-base-hue-honey-500), var(--l3-base-hue-honey-700) 70%, var(--l3-base-hue-honey-800));
}

.coinFace {
  position: absolute;
  inset: 0 0 var(--thick);
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: var(--l3-radius-full);
  background:
    conic-gradient(from 200deg, var(--l3-base-hue-honey-200), var(--l3-base-hue-honey-400), var(--l3-base-hue-honey-100), var(--l3-base-hue-honey-300), var(--l3-base-hue-honey-500), var(--l3-base-hue-honey-200), var(--l3-base-hue-honey-400), var(--l3-base-hue-honey-200));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--l3-static-white) 80%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--app-gold-ink) 30%, transparent);
}

/* A light sweep across the coin, now and then. */
.coinFace::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 38%, color-mix(in srgb, var(--l3-static-white) 60%, transparent) 50%, transparent 62%) -150% 0 / 250% 100% no-repeat;
  animation: shine 3600ms var(--l3-motion-easing-standard) 1400ms infinite;
}

.coinInner {
  display: grid;
  place-items: center;
  width: calc(var(--coin) - var(--l3-spacing-24));
  height: calc(var(--coin) - var(--l3-spacing-24));
  border-radius: var(--l3-radius-full);
  background: radial-gradient(circle at 35% 30%, var(--l3-base-hue-honey-100), var(--l3-base-hue-honey-300) 55%, var(--l3-base-hue-honey-400));
  box-shadow:
    inset 0 var(--l3-spacing-02) var(--l3-spacing-04) color-mix(in srgb, var(--app-gold-ink) 40%, transparent),
    inset 0 calc(-1 * var(--l3-spacing-02)) var(--l3-spacing-02) color-mix(in srgb, var(--l3-static-white) 70%, transparent),
    0 1px 0 color-mix(in srgb, var(--l3-static-white) 60%, transparent);
  color: var(--l3-base-hue-honey-700);
}

/* The mark, embossed: a light edge below, a dark one above. L3 Icon tops out at 24, so it's drawn at 24 and scaled
   (L3 gap: no icon size above 24). */
.coinInner > * {
  transform: scale(2);
  filter:
    drop-shadow(0 0.5px 0 color-mix(in srgb, var(--l3-static-white) 85%, transparent))
    drop-shadow(0 -0.5px 0 color-mix(in srgb, var(--app-gold-ink) 45%, transparent));
}

/* Credited: a green check pops onto the coin's top right. */
.check {
  position: absolute;
  top: var(--l3-spacing-04);
  right: var(--l3-spacing-04);
  display: grid;
  place-items: center;
  width: var(--l3-size-32);
  height: var(--l3-size-32);
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-accent-success-default);
  box-shadow: 0 0 0 var(--l3-spacing-04) var(--l3-surface-primary);
  color: var(--l3-static-white);
  animation: checkPop 420ms var(--l3-motion-easing-decelerate) 800ms both;
}

.confetti {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--l3-spacing-08);
  height: var(--l3-spacing-12);
  margin: calc(-1 * var(--l3-spacing-06)) 0 0 calc(-1 * var(--l3-spacing-04));
  border-radius: var(--l3-radius-02);
  background: var(--app-gold-fx);
  opacity: 0;
  animation: burst 1300ms var(--l3-motion-easing-decelerate) calc(400ms + var(--i) * 15ms) both;
}

.confetti[data-colour='green'] { background: var(--l3-surface-accent-success-default); }
.confetti[data-colour='light'] { width: var(--l3-spacing-06); height: var(--l3-spacing-06); border-radius: var(--l3-radius-full); background: var(--app-gold-edge); }

/* ── Text ── */
.text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--l3-spacing-04);
}

.eyebrow,
.title,
.amount {
  margin: 0;
  animation: textIn 500ms var(--l3-motion-easing-decelerate) calc(700ms + var(--i, 0) * 120ms) both;
}

.eyebrow {
  color: var(--app-gold-text);
  font: var(--l3-text-heading-14);
}

.title {
  --i: 1;
  color: var(--l3-content-primary);
  font: var(--l3-text-heading-24);
}

.amount {
  --i: 2;
  margin-top: var(--l3-spacing-08);
  color: var(--l3-content-primary);
  font: var(--l3-text-heading-36);
  font-variant-numeric: tabular-nums;
}

/* ── The waiver balance ── */
.meter {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  width: 100%;
  max-width: calc(var(--l3-spacing-96) * 3);
  padding: var(--l3-spacing-16);
  border-radius: var(--l3-radius-16);
  background: var(--l3-surface-secondary);
  text-align: left;
  animation: textIn 500ms var(--l3-motion-easing-decelerate) 1150ms both;
}

.meterRow {
  display: flex;
  justify-content: space-between;
  gap: var(--l3-spacing-08);
}

.meterLabel {
  color: var(--l3-content-secondary);
  font: var(--l3-text-description-14);
}

.meterValue {
  color: var(--l3-content-primary);
  font: var(--l3-text-heading-14);
}

.meterNote {
  margin: 0;
  color: var(--l3-content-secondary);
  font: var(--l3-text-description-12);
}

.dock {
  position: relative;
  padding: var(--l3-spacing-16);
  animation: textIn 500ms var(--l3-motion-easing-decelerate) 1500ms both;
}

/* Closing: everything fades. */
.layer[data-closing] .bg,
.layer[data-closing] .close,
.layer[data-closing] .content,
.layer[data-closing] .dock {
  animation: fadeOut 260ms var(--l3-motion-easing-standard) both;
}

@keyframes fadeIn { from { opacity: 0; } }
@keyframes fadeOut { to { opacity: 0; } }

@keyframes textIn {
  from { opacity: 0; transform: translateY(var(--l3-spacing-12)); }
}

@keyframes glowIn {
  from { opacity: 0; transform: scale(0.4); }
}

@keyframes breathe {
  to { opacity: 0.7; transform: scale(1.08); }
}

@keyframes coinPop {
  0% { opacity: 0; transform: translateY(var(--l3-spacing-24)) scale(0.3); animation-timing-function: var(--l3-motion-easing-decelerate); }
  20% { opacity: 1; }
  50% { transform: translateY(calc(-1 * var(--l3-spacing-08))) scale(1.08) rotate(-6deg); animation-timing-function: var(--l3-motion-easing-standard); }
  72% { transform: translateY(0) scale(0.97, 1.02) rotate(3deg); }
  88% { transform: rotate(-1deg); }
  100% { opacity: 1; transform: none; }
}

@keyframes checkPop {
  0% { opacity: 0; transform: scale(0); }
  60% { opacity: 1; transform: scale(1.25); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes burst {
  0% { opacity: 0; transform: translate(0, 0) rotate(0) scale(0.4); }
  10% { opacity: 1; }
  70% { opacity: 1; }
  100% {
    opacity: 0;
    transform: translate(calc(var(--x) * var(--l3-spacing-08)), calc(var(--y) * var(--l3-spacing-08) + var(--l3-spacing-48))) rotate(var(--turn)) scale(1);
  }
}

@keyframes shine {
  0%, 60% { background-position: -150% 0; }
  100% { background-position: 150% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .layer *, .layer *::after { animation: none !important; }
  .confetti { display: none; }
}
```

### `src/shared/ui/WaiverCredited.tsx`

```tsx
/**
 * Brokerage waiver credited (9 Dec, the user: once the first deposit lands, celebrate the credited waiver, gamified —
 * "we don't need to show the card again, try some other design"). A full-screen takeover over the Stocks home, once per
 * credit. Shown by the deposit flow in place of "Money added" on a first deposit's success (9 Dec, the user), and by the
 * Stocks home when the user status is set to "First deposit · waiver credited" without going through a deposit.
 * markWaiverCelebrated() / waiverCelebrated(): played once per credit, wherever it played.
 *
 * Plays once as it opens:
 *  1. a gold coin (the waiver, with the discount mark: a reeded edge, a brushed rim, a recessed face) pops up and
 *     settles with a small tilt; confetti bursts out of it;
 *  2. a green check pops onto the coin's corner: credited;
 *  3. "₹5,000 added", "Brokerage waiver credited" and the amount, counting ₹0 → ₹5,000;
 *  4. the waiver balance: a meter that fills to full, "₹5,000 left · 1,000 discounted orders", "applies on its own";
 *  5. Start trading.
 * Start trading / ✕ / Esc → Home (both play the closing fade). Reduced motion: everything in place, no confetti.
 * FLAG: hand-made coin and confetti (no L3 celebration).
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Button } from '@l3/components/Button'
import { Icon } from '@l3/components/Icon'
import { msCheck, msClose, msPercentDiscountFill } from '@l3/icons/material'
import { formatInr } from '../money'
import { freeBrokerageFor, offerDefault } from '../data/brokerageOffer'
import { useCountUp } from './useCountUp'
import { makeCopy } from '../copy'
import copy from './WaiverCredited.copy.json'
import styles from './WaiverCredited.module.css'

const t = makeCopy('waiverCredited', copy)

const inr = (n: number) => formatInr(n, { decimals: 0 })
const CLOSE_MS = 260
/** When the amount starts counting and the meter fills (ms after opening). Keep in step with the CSS delays. */
const COUNT_MS = 900
const TITLE_ID = 'waiver-credited-title'

/** Confetti: where each piece flies (in steps of 8 from the coin's centre), its turn and its colour. */
const CONFETTI = [
  [-14, -12, 200, 'gold'], [-9, -16, -160, 'green'], [-3, -18, 120, 'light'], [4, -17, -220, 'gold'],
  [10, -15, 180, 'green'], [15, -10, -140, 'light'], [17, -3, 240, 'gold'], [14, 5, -200, 'green'],
  [-17, -4, 160, 'green'], [-15, 4, -240, 'gold'], [-11, 9, 140, 'light'], [11, 10, -120, 'light'],
  [-6, -20, 260, 'green'], [7, -21, -260, 'gold'], [-19, -9, 100, 'light'], [19, -8, -100, 'green'],
] as const

let celebrated = false
/** The celebration has played for the current credit (the deposit flow, or the Stocks home). */
export const waiverCelebrated = () => celebrated
export function markWaiverCelebrated(value = true) { celebrated = value }

export function WaiverCredited({ onStart, onClose, returning = false }: {
  /** A returning user (16 Dec, the user): "Welcome back reward" in place of "First deposit done". */
  returning?: boolean
  /** Start trading → Home. */
  onStart: () => void
  /** ✕ / Esc → Home. */
  onClose: () => void
}) {
  const [closing, setClosing] = useState(false)
  const leave = (then: () => void) => {
    if (closing) return
    setClosing(true)
    window.setTimeout(then, CLOSE_MS)
  }
  const free = freeBrokerageFor(offerDefault)
  const shown = useCountUp(free, COUNT_MS)
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => { close.current?.focus({ preventScroll: true }) }, [])

  return (
    <div className={styles.layer} data-closing={closing || undefined} data-nav-surface="primary" onKeyDown={(e) => e.key === 'Escape' && leave(onClose)}>
      <div className={styles.bg} aria-hidden="true" />
      <button ref={close} type="button" className={styles.close} onClick={() => leave(onClose)} aria-label={t('close')}>
        <Icon icon={msClose} size={18} />
      </button>
      <section className={styles.content} role="dialog" aria-modal="true" aria-labelledby={TITLE_ID}>
        <div className={styles.stage} aria-hidden="true">
          <span className={styles.glow} />
          {CONFETTI.map(([x, y, turn, colour], i) => (
            <span key={i} className={styles.confetti} data-colour={colour} style={{ '--x': x, '--y': y, '--turn': `${turn}deg`, '--i': i } as CSSProperties} />
          ))}
          <span className={styles.coin}>
            <span className={styles.coinEdge} />
            <span className={styles.coinFace}>
              <span className={styles.coinInner}><Icon icon={msPercentDiscountFill} size={24} /></span>
            </span>
            <span className={styles.check}><Icon icon={msCheck} size={16} /></span>
          </span>
        </div>
        <div className={styles.text}>
          <p className={styles.eyebrow}>{t(returning ? 'eyebrowBack' : 'eyebrow')}</p>
          <h2 id={TITLE_ID} className={styles.title}>{t('title')}</h2>
          <p className={styles.amount} aria-label={inr(free)}>{inr(shown)}</p>
        </div>
        {/* The waiver-balance meter is gone (10 Dec, the user): the amount says it. */}
      </section>
      <div className={styles.dock}>
        <Button variant="primary" size="lg" fullWidth onClick={() => leave(onStart)}>{t('cta')}</Button>
      </div>
    </div>
  )
}
```

### `src/shared/ui/assets/app-update/playstore_dark.png`

```tsx
�PNG

   IHDR   �   �   ��   	pHYs  ,K  ,K�=��  iiCCPDisplay P3  x�u��K�P�O�R�:�2�C��
vqh+E0T�S�~	m|$)RqW)�X�Yp��TpqpDݜ:)�hxޗT�"����8�s�\�P+�(閑LĤ�Ժ�{���S�f���,
��������O�YM�v�O\��.�v�S�]՟ɚ���A�����m�	�%1h)���ǂ�.�;��d���X�
j��I,�;�|��e����ޟ�W���Q�a&�PQ���ӎ?�-rW`P.�,�DI���Сa2qAꐸs�~���mm��mp�/��B8������x n�L5TG���r��	0���(�a��!w{�{��c�v��#�����+�)j�1)O>   tEXtSoftware Figma���c  WDIDATx��	�n�U���zx�-��zЄal��-�@����Ė��2�X��Ja;�8qWB�]I �q��*$qU@�*�&vD&A��IHn3I-��������5|k�������{-������s��������k�s�����Ͼ��ѵ�+.�~��F�ꃀ<��������=��'w���[kO\�r�O��k��mJ�۔^����:�U}�9 �i�'�I�����/�^�q:s�. U}�*^���\MO�P�D<�����'q�̀z�󴑞�A�{?��/{��n��z�{|��o���q���vz�5��[a�[�E_��I������<��c�<v��z�@}���5r?~ډ�t郸���@�=����p�>�҅^��������9��v7��������V�2�POR݁��o�W��Q�������Y��z���=�|����C���'�H�{?��_��8E:5PO
���~����;�s#���������k��|J��
��O���P��P������9�s4��y_��7��aO
�����G�@:��'~�/�|�w�<=����>�oŽ/���e�c~��~�L'�#_�3��������'��v���<y�]���@zj�z�q��8A�M��I�o��s���}��o�g����=����U;W��q 5� -~�s� =OǤy�r���p����ye�@���7��7�K?�޿v��tlz���n<�������C�Ԧ����ͱѫ��8O��$�?��.�4�9Ī������kvH�ֹ��ϔ~���I�ly�������[��;TiG{/���w����t�4���Xu��u�ӿͦs��?��t�N���ӇX��g��{�:��}���7=g��t��CV[IZ���������[�����y��4�\]�Ct{�D��z���M�<��[IW}/ٽj�O������:~��/�o69O��n|bL����_5�T��j��ѥ�<��[M7>�+{�]��v;���=���ρz�n=�)����9����ti��G"k�<5P��y:�4�SO���gx����ޖON~l뜟�2]3��\�y�}�ӆQ[�Z��� ��{�����������2l]�Y��t��iŨ��� )�w���7��1�cJ�)�h���+@?�(w��`Dzƽ�����{��ӂQG�J�9xP�^N�� �bLj��Bm���h)�py�5p�W,�J��}�Uϙv;�1������� ;8�[� ]�hǗ�(y7���|Y����|�݊5����p΃s��n��g98��v .�X��#�"��T��]l|d��th�*�9f�fͬG�G/cC{j�{q=,��uXO����mcT���T�i��Ŀ�ΉB���ڿ�H���/sH�{asI�����A��j�����@PI��X[]��{Y�y"�\���)PGs>
�����fV�9�e�4�ǟ#�p�g�]g�a�{A���E��%�Yze,������OvN�#U!��yb�\����'	����s��S�����|ڏ�똉w �<���(`m��W���d���H�66˩^\Z͋��b�K�0���
,������4�x���g�kp&�����g�c��O���>�mf�0�d��*c���ƴ�V�f�=O�o�#���ȴ�˟w�9zq��cD�ۭ�V�e��	*�(0�3��=�4���q00��5(5V���='�z�Ε���� ���{b.���}]�"�|���3iin\)���lu	�l��%��:f�a��.g��*Λ,�*�D��Cg�k���)W�w�wR�K�{�C�z�2(����J�_e-�lZd�iFeAG����8]߿��>Ș\0�H13��k���C1B}٨�:\�-�嶫ێM��� r�$���ԕ���o
�m�e�LN7T
����Y�9�4M+PƠ�����>��c�Y9̣��:���o;�EYR���[�vI�)%�/����`�ː�t0M`��lqn
��@.d{@��E��ڠ1cz����.��)8��D���bT쾟j6?q��Km��ELT6�`���0�@.}\��Z��"
o{�|��M�/�"��m+�C貿P�hƫ����Al$u��`n�"��������ė>l(�V7���놬d���jBV�x��ٕ��y���ϴtK@M��~�9�,��O&"��U�l"��� �}A� ����T�ޭA�W�|V:)���V���%0E+��"���X��-//�������0��<Pu���A�+2���nm�x���_>�琡!��ܔ��[*OPS�%I��p�����8[a0X�<ُ-��3	��
O��0�P�|+��킩�d�� ������9R�:��� �`���T+@�|i#�}?�nLҔ'U2ԥ�G�Ra�>5�����l�bǧ[:1�.�P��5AL��q!����x�,v���H	1{����ea4Y�����I��uTh��r-rx�+�GWFB�}�U{�FH�$K�X�V��e�|�O�trFu���Y�a� 릖�*t~`lHaO�#���
s<6a�t�� P�M��T�uE�Y����j�LX8�K~�}�����l�כ��<yE���t,P�-L:����Mo������&p� Z�Օ��l��&1 B�����0�B���uh����$ �a6�2髙(�3��n9��h#d��ݘ$�"%li�4�-�<�`=����43ji�xش���mZ��Y�L����td��z�m�Z���s��|ZjK,��xj�����Y��&rK��mm�[�D5(�����"D#<$��-��P�$5G��⛈8}:���2��A�M�)��$�5�_;�}t��9�����zD��c6�uHK��K�����7��4�㠕cjyE7�Ѕ���#5;(��j�l�����.�����	L���R��tI'bTA5!�2�{��AOV�)XA=�1'j8%�|ݰ�^4���&4��5�͝=�p�A�f�I��TX�����s+Y�ZjC���/���B���
�Ŝ�&I���Ų��t"���̡��+���4�ZKv��n[NƼ��>��#�7��VF��yxZ�Nv�M�9�je�"���w�1ż������S�j��W)y�?;L͔���7$�
�Cϊ�z"�����V$G���$T�����D/Q�<�����l\W>`[�ԏ�-�&X�c�OG��1'j�r����j��5*�%��tBa���`i�ϝY<��	�'gV���9gV��݉t���09*`��a�կ�|n>B�!5�}�v0�b���j"]o�[r�0�a5�P�XfV,�v�@<�\�Q�Wk�X@5G-��g\� [��9�����:;��Վj��_V����_�~��8ز�z������/���j�4�ܮ��Ny�2�V�o�r����(
ى�Ym}��6�Vn�ȁ��HLX�)k�ې�2��pM^΄�a�,qX���	�^w����Ƶ�u;���IeG:J����KWE����N���5-��Es2Q�R�fgI4=v�{=��Bm!�n���&�̲�gf���ZF�;���B�Y�����-��1/�f `s��7k���*)���n�Y�����㇟���hc������NϵJ�d�O�|.��j`���*�3�$����k&!s��B�Jn�+U���
�*�=a�K���d+aB�t ��.T S]ʋ#h%�/�B����i���݅&wg�N�29H�l�U�\�ECcR�MYS�s��qЮ��X2'sRn������/VB��%��Y�X�޼�E�޻D���Miw����K�� #����kc0��� z���DK���Q'��4�-c��'Z'O�,�unTax��#3�r桼�6�Ĥ��Eb�$f���P��DaK�+���F5�a-����X��Q0�tZ�e�2���I#@�e\v��"J]X����맹sZ����s���Dk/P�8R<՝�,{�>�(�o��1�LǱ�D�1'hU� �����9�}��q�C�-����\���h�`[I�ݟvS��Y.avEJS��R�=_{�B��0sڒ��ɂI�@��I~iۤŷ\�(90���*�F�>�y1f2(6�ɭ���Jd��.���n��>9�|<�Ź⬛��`HK�e����7��_������W~�i|�_������B%�/-f�<���)	sYjX*`b�Zr�]Y�b��D���}��-����ե�R��G`g�� -c]�;#f��h�k`B�����ud"��l�<��r}\N(�^xļR'hT]��Y��݋W��?�cы�J?�yxٟ�=x�_�<<�_�7>v�LP�D���4�e+U�d�3���������+��\c�(w.������E���8�5@Ջ�ȫ�2��c��v�Z���!���%�(��Q##�;������]M�(���� ������ �t�.��z�u;о�>|����g�=}�H�z?gvm��ﻦZ����� �J��k��̄�]��XNlD�%ZK�Օ��+$Q��k����XU`v�]��ͦ��j��u��	le4� ��p�k*M6ƪVAzɸ*PkD�M��_�; �&��K^����ȏ=�O����i�O�����GpkZ���iw�sS+ֲ�[%-�*�^��et@�� -͎�Am(�e�1S�����u�`�x�ͤcwO� X�<:w���%�o��;�5�8�S�d�� ;p�����}����/}	n&�L�ү������K�����joG0�K�U���`@�2R��ՙ�u�k5:����a�H����'N�ƨ�]��rͧ�t�F'�VV
3ډ�)��U�S�c�*�1M2[�/��yI1(k�{�5�#�v®B7��t�ho4<�^�[M3`Ƿ})^�'�p�.� �-���e@�݁5�`
� W�e`�[B!���8_�J*cH�v�Xf3�(�H������e8�%�s+頏j.�>��ّ���;]�C�뙵��
�-	���¶����V���?��H����s��k��?��^���K 6bx!�i6�դ|���XZb\�wA1�����:]�v4�#��g��Z�4}dŠ\1n&��牔�f���T�;�>*�sc�Xa�d�Kh�}߇�������)�j������|<��G���������2�m��r���t7L_	�<��ӧ�2�|�\޲�;O�!Ĭ�<���*~��R*�^�gi����\�
E�=#bJv�~ꁷK{�Pn����SɬYTV��(�th��rC#��}���R�L$4��4����uNw� ��7�/~�.~0@lj�׬Mm`�v�>edX�1)̻�s�(,r��cB,��+�6Q�5.k/�}�l�eU���R�(�0>���s��k��Z�*I� ������q�ALH`�CZ2 [�[�q����y����S�ǯ�������f�Z�US�۲U�Dә"�y8W����xЄ�h7����3qk���:���%��PF_��]�h�Rns�}s���K���I�Yqh���z�Q�L`Ӂ
�,_V���@���E�v�uN�3���Q|bا�l�̞ۀ��c	�	�_������Q�3/�"������z����"W&=�0��<�{�<�b� ���o���z�'�����̼�ɘ�v�?5rs�.��K$l����ɋM6�2���˿g�fw࡯�<����E�Q�>� 7ً�����ɯ/a,R��aD9�ț+����|I>��$��I(x����5#���z�Z����M-/�Y+�wq�U���l�E�&���
H%}${��(��������W�v�v�����/����%��s�5̿D���î!f�!"�X��s!�@~M�M��S�d4�$�kճ��dt7�4� P5�$~cP�b��e�*��V%�!�]�1W)�-��8)O��X�P��5�������nX���P_��|ѣ�&G������9y�Xk��Y���"���$G!�s�,�[��I/,,�j���H���le��vf�Z��;��O��]e\���\G>��l�K6�DF��`_!0'��}���p+�	�^x�x�� ��W��K��'��g�U�O����	N���-�5\�IR�^��ߍƣ������c
�A���3a�H�g�^E�7:/S���2�#�4VNꟁ�ʰQ�W|�Rj�]@ʱ'�	�����y��[;w�?�B.PZ�Qq����'`^��$��l)ȇ��9�� ����k�Q��}r��doZ�.�U�O�If�M����>IC�`���df���[��`⑾+��o2����x����>ܷ�c;�D�7o�N0&��7]�e�0Fu�c�-� ����G[���|G%�̺��]�JFR���[�_�mp�Dr\l(���Τ�% ��MB{7�S��ΌT .��B �Ay\r����v�ދ|����_����`D�c��[�{䦿3��6��}�ֶ]���"e[a�QA�����찠0|����k} �x�v����NEsA��� �f?�~K����l&�T
Ü<�I��鮗>������o�B���}Ğ�  �m��?`�{�-��V�Cu��H��Fqv��ݲ"#�c>/C��������>�z�pC��~B�C5L8���f̘��۹�d?ފ+ �� ���0n<|G�:���y1��߇G���V��}Y&�/�}f�.��7�'����V�rd����x�>���/Fha����T�*�h��Z��؜V��UIQW����}�}nA4Y��o�U��l��=x���.���x�C����/,;�P}YԽ�,X>�`?���`�k$���W��2����,��y X���Ũ�<���]�Z=��s
��ɾ�����$�&tL�AA�� 6{8��AB��`��?�=��{>���@����'�o��W<�C�-1��/}^�XOS��@��䫊ɺ�*�论|]�>��H�P�Tl2����N9>�Y�J����)�{���dR�	�v�L�p���( �+4����D���Mw
�3H���_-��ؗ]������_u�����`P����7�\��
��CZD�i%��$S��?O���!A疗}b���j�Ȗ��['fײ��:�
����@�?XW
�������0�¨�n7X�@�if��k/������g_{#�Xd����f��l�������#�����|BD9Y�p��vͨ�IF*�����m�P9��L܀�o5�'Q� �ӡ���}����M�n����@�i�ۿ�2���W���IP��8IJ]'�@P�ٓ#UpK�� �0���$L�����z���4����]̬(�-̸�k%;�J���JJm�!I� \��x�y0��������IA��k^w�۷]·���p{ՈA=n����m%]��M����$��.�dm �n��o�6ke2�	�>@ U����[��� ��`^������q���ƪ�x[�T9(��������tV`�����A����+�������x�-�*B��Z�G#G;�Eښ<m��ǲ��(3&ު��NM�*�l���i��"�B7�8R���}�P�v�h� |d�Mz���#|)��1�:;�.�V�:��-��n5��!ŷ�5|�[���$�:�*�]��ZG1�	ݨ�F��X+�D�>���G����tNP���c��'���}69��7t�$I~e����
��X�b�ɘ������sr��+Y�IgRN_�c�'��������?�$lN���7BV�� �<�-~{���X20�DD���N>Fc�����fJ���'M����h��­�Xh��$�!�}i=V�4�8M����)�z;@��[�po}�TX��f��sy!ĺ�g0��Sč%�,�'�.�IC�e֯Gx�mX��	!�l�+,���\�����
<�3��I)�I.B�NCnH=���<Xo7H=�`���(~��V??W����e�x�ʖ�o��ʿ�y�b���$�i5�
�e�R_�'�C��0��)���:qj��>�b6mm���^�.�8��)�z��7��K��K��AyB�	�&hs��n�-������t>��q��*2��
:������;���	ocC6�R�@��!p�vN�iX�4H���]��?ط)�+��Q�T�!n�@�����3��p;Ur��(�2aɉ	e5럯�'S<�Z���2���xeI!�2/������fP�ɒG��w&�`}6@��կL���l����� Yֱa�+�ɮ�� /*F��t��GE�0���a+*�4�A��i8�˥����:sR=٠Z��O ���	�h��z������tN/X�3V�nI(V�2��Ȩ ���	�]KY��GµS�
�,u��ڤ���C�=1-�g�b4#»�Ǟ�#��q
� �z�O�*��I�M�0J-���{x��y�f
0��.�#�7��~��<)�����R }07��z�7W������!<�?�&��֍��� �,��:�v�H)���T�l��P�Uē,Ȋk�(`��C�;�����������x��'/��R��o���b+�f�I�k���#0��D�!s0J(K��)�g5���r�D�#�:���)u��|nS#�m�������An�YZq��T���������M���w����wW�[X"6S�<����^�K�Ü%�^JPo�>IZoJ�b
)]�8�Е@�h̡�NG�F�A)C���"�q�p��RO�X󣂿���*Ň,��`T�'%,[j�a?X<��Q�VVON'��@2���֫n����;>5ܚ����Y���&`4���SfH=�i�~�߼���JȈ�хBN|��u�S	�c�b>6�ק�P�:(t2RY-�r{dԣ���"���ߵ^)Ƣbi�+:�m隹6��f�{�q �t�����?�3�(�8T��d �)�k�R�ҁviW�0�a�=\�GÐ���V�R
�u�ɱ� :_;�Ă��G%_S��Zg�aV��o?9iz�S�=H=�`��Η�v�O]|�;��_��1��BNt�������������a�A@�	`�uk<�-��N2b�|T_�����PT@��qI��ĩd򭑡�kf��t+�U*β�S�&+��-�UO�
�����p�t���Y��C�Y�z�]���n��G�ٞe0��p,����AX��<j}���Kx�X�s[�2&uO0�R�$;9+�_�0�Q:		P��S���
`�2ޘ������'@��'/H�%�>��y���r_�O��������o�7��ͤ���w���u~�}��u*8t�jm�$'|8�3��w�
�s�?���ƤJin�O�&�b��V�� }��T7�zz��-���w�!�%���Ϛ���:gt�k7�,ӭ��ӭ��S��w�ؽ��'���f�k�l`�;$��U���`p��!�	�'B�¦S��g������?�
��U7��jԷ*ȐPפx��o���/�m��g%�j��Q�~9�����zV �t3`}�;/�{~�">yi�Elŀ������q�r,�N� ����?������^n_�)s����5N�XV��|�*���[R���k�8��o]�!��g����L�+�J�o-�5H=���}�=���}�y�����f�yx�?�[���2���]����˯�݋urά�`�2�o�ޤ`|���S���v��}�=��72i1�q$-C����Ǡuv�i�n�x,&^����_:�����e�t� �t�O_i��~�y�[���>�֜���A���f�tI+h'���dJADYy�͸�#RZ�"+�Ç�}�r���D�?�;�}���}�Y���_��,�%��ɶ�À�:5�ß���yR?��WoGC_)i�������L�/c������+�_�����[����m���E�Z�.]y�Kpuw��/������|~�����ˠ���>,��Y^�>ժ�{�����n��#R��3�����@��T<�G. ���ۃ�na[+�J(ɜ�w]�q�Ĩypf����0�����.�BX�e��i̼o~���]�`�}w���Bw��Q!E5�(Bc<�h���ϟ�`wYn\}r�)R��Tc��EW����p�#�x1���
�JK��ke��2�%�'�e���|�O��?�|���u/~�N�*������!�Q�	���2��(��o�>�t6�b?���ȍN����P����v�u�h��©�K	&��4 �c�������%]�����~Է���B
=�>��a)u֔0�~�=��(�oe�PT@�U�ƒs�r<g_��3��UnO#'�7d��R�ʟ�����2܁t��yQ��X3ʵڷ�K^ϋ�݁��ɋ�壇��ֹ���ϑ&����L5�o������n��'ju�?*P��d�6���r�v�3���e/�C[�QtΥ2�����/7�.gBh_����D�1�CPbK Zf�B�Dr��1�����Ľ�z���C� �Z�t�"��I�Mv�E;p����O����ȯ�����NYq���ęNd�u�Ζ�'����Wpi���~�z��]�s��4cD�
�n>�"]�/���N�r������Dl�ￍ�sB�kw{�x��:_��J�&�i?PY��}���s`����;�lc�k�(�M� Q�w��!�<s��+�v�(=�&Y�Y�'!�L����8������Y4eb1�����`�50����+;3�?_���iŴ=��)i�|�����9�ߑ���2�ס�LG��`�/���26�l��'��t�D�_Z��#O���i|��ѓ�0��.����:? ��{ۮ���K��L���	64�SV �'6ni �Q�`q<.����kd����!��?G���i�YX�GQ����/��Q����R��|�i<&5� ��:�};���oNS7ٻ�X����>�4)���)�q�Ք.�O0Մ����&X���MSe�i
���"Y�̾���ꟼB'��Y��ƭpʳE��VCH֒i�&6bT u����!|+J�����;܊�Gz��ة���Ƥ C|p4L��H}��[�+ȣ3��>�2��������
�.)�jD;M,���AJse��v���s�j�ٔ����8�@&�v;��Hk�RT#�A*Xa�
��eP�J6�������R��ҙ'Hd�ƱuG���ݚ�=�h��љz �}��ϝ%������({��ڬ�Y�o,�欰�K6��}7����
M���w_���%�x�<8Cw��9V������[~��;����W�囊��66�y�n������tdu���p�TS�}����-����z;F�2�뇵�j��8�K�/�2�g���Ϊj�.HDp�ּ8��^������{��ג��w�+��}dܔ�9�I,:#e2�K�$�!�o�h���^�9}�eP��dc�?s�����
�u�,lz��ߗ�}����|L@�s�q��޿;�����\��˓�?����~;;����CN���	���)·� r/��]�h�F�s�{��S�}�����8
۬2��(�`�ϰ֕t�~�0P��*�P���e��)fܮ9��B�8*HxBy�����PR�����i
�@�2aB��V�@����/��R8e�� ��Ҿ{���Aޏ=����G��kWw����	����@�Y$G��N��f�X^�;:�y9������>S7��"��'6%J�;\C��{(����+��c#���~_B������2��f�ˏ�|@����q��)��2��?Mv^��%^�B0K�-54܀���wt�'j�\��в�#�xt��>���PAS������5i�6�p�������R<��ե�,�<�n~��g:r�l��*-BI��iʽ�uV��8�{6�
�)��l��謭S�l�O"|��CS)`��`��*UL�i,;(�g.�]=7�����Q��aJ+lE�y
����!��wq_'2�w�'wß���&�?O/˝�����\}ԋGW���x���g0�V�z��'�����P�8��w������2X΄���5���]VG5����QH�Й.}�)��(����L���� 1>M
��x�i��-�>D�ZVP� #��{�)⨚b�5��nEy�1#.��T������T���P�K?y���`	��]9�k�)!o��Rv��{�?��߁��K����dO��[|TM��h�K7�������~�����p�C�fe��Aׁ�B��^'3ӝ	m(��,w �������45���7vf�x�<�G���x	\H�9~�W#���7f�g_�tS��2�J��+S����\��L��Jy|dU���&�/�G��l��M�l5���)�:9k�_r�U/�9c7��:3�x��G.�fߍ���X�J^�����1����w�;�d�z�a{&EY��������ľɈ�&�(`�0ґoTc�`�p8K讀b�h2�L�V�C�"��$�X(��i�Fy����`�`��Y�f���a���5����)�B�����E�&�`w0�� \�|�@�Ny��sv#���L�l��Ό��2�ҽ7.�M�n<|��8�ɛY0/��U�C5IY(�;*�ѝ��4�+��gOpN���X���$<H�j�`)�\-�Z�~��^GS�Ϙ��-�ouBlQF.؎�$�����^�f� '���em�;�h�_����LY��bj�� k�-#6^��?r��/���I�/�{e���M�4@�]H���~_���C�?�|)´�1���`��>>��Ǐ^��k�V�:c�ɔ�Uc��-�ΎȉFL~��{S�T��߈���?l"�D����;����կ��: ��G��D��u~���O���"c�[�=T%s��9���lF�3Z��q�,��o\64sVꝵq�})�]�B���4<C#~�?��., z��48@+��bwi���������n慘y�3���26'�������:�>qΰ'��8C�\�dM%�(A �@�dk�M���`��o�8�Ő�q�^�,�$S���-�-:�p�Kg�rs8�:����Op0�b���6�4�7w� 8�?�˲��&c���
GoClµ�J�����\9��"�C��������/]���_��S;&�b��GG6���O7�ޏhC�3����o20BI�M��CT�J�D��:)b?��w��L�'�����W�:PrQ�w�Mng�IQ|�d�Δ1q����ઓ�����o�Oז�X\�q�6?�9࿀U'[[7yl����'��+8L�g|���:�JX+�_&�2��5#b�����|�/�x!꒴�0��0�����O\՝?�{4�����O���[�tJl��λ��u|��F��El�ʄi��t�:.��S��Կ7;��T���Ͱ��帢p|5�2w
- KS=��/9v`}��l����.|H���@��k�/�9�$�\ɯ�d�<P0�4XHP�an������gn�w5���,�FaY(�����k�uE���2؍��-�6�1�O��1X��;P��z�e.�c�QE����l�>�6�"S�-+X�h�:�$_�|�a�O� ʔ�0o��.�l����G�2w��/6Z%�N��]1��<�g�̸��oT^+�H��7;�b�o�؝����7>q_����O��>�3�y���,4�q0w�9�&s� ���F��܁��|�?�Z�<=E�Mp��R[���oW���8����x!�/)����l��$zdʁ�h
q�x:PC��k>�0�σ`�R� Jy��FEVN*��Y�`Q]�K�����B?��;�ď|�:~������^q7B&�u￮��]L�׮O�K���e�+��N^�FTa��ɸd�PQ bp�Y����eL��M--%�?���o�'�P�b-z}���y�L�W(.��|)�2�w���ߕ��6�e�����A�Z*Eg���,��6��&�fC��6$&`�ŏu3���ExS�Sg,S����;�������u�y���S��w%�@��� �u&�� g�� ;����Fg�i�b&1��}ͼ���V�R��ɞ��ū�OK�(&�40��/1���٢_���ױ�h/.�е�����C����+��J&͜k9��l�H1�������YHU����划	
�G�.�fRt�{�����jM*�3]㝰OM),��id����Q���8T�3�X��˝ά�jQSj���J�M��B�k���YQ��)`m��b3
�JV����h~L�0*�QdP�'��2�!�zq��9�st0�k�R.1Z�n��B�K�t��R:�������Y���r�g��63��	<�e�|t���1���=W�T�H(�u����־�a7��㠣M��B��p9�h���Z� V':f\'�r|I:�qz��>n�R,�(O�k;B�G�����lU�q9�B�T ?+��L�F2��w�j'(|C>hp������Pf��p��D������~Ӱ:��T-O�=���כּ_�������J��zY\u���.��e�%�O �8��b1RuKr�A�q#Y6̸�E�i��4LhC
,�*8�2%���Y�x�+���|�'��_�̩O!,�b��:k�_�ZyK��T3I�&(��Y3���IpS�E�R�ub���`J�prO��n�����|�#�.N�y�`�-�
T�L�(����L���Kc㇬̯�A��q95�r�$oNV�vc��M}� �VB��g�`�])��X����Ӕ+T]!�3�ܡ`Ez��C��3���Aa[�o�a�9u�������2g%��uo�򪑳��`�fyGQF�4�|���m�`eg���M��W�z��`�d�R�K="��6k�_M��w$�$ƣ���`\�E�̲A:����H(u�NiZ��Q=���c��c�=�j��.��RjG�?f����[+��ڤk�a�`nX@߫# ڪ��Ù� ��6�`�:��Z;�3������0ͼ��m!ά�v�0sπU�֊�����o����1!�I��;LZRu�ޯa��q5�!E��A�[63������y�&�m�SsЙ�����y_�Qó�X.t�Z^�[ /��(&(���`]��4�QO�yg*1��0�Zx�GG9��n"�A���D#�N���6x.~^��T��GQ^�B�`��c:�V��=�U�6H��+��L�ʉ0�����3�f��BN5dxr>pt��^�}�;7S�th�����Ac���<1�``�(�Z�.���V�y���Z�-^w2�k�q������hS��Y1ڣ9Y��y�
�}���M��%�M)�T�������l�x�bX?-��>���n����՞BL�8fU�J8y��'Y����,QV��/'T8n?��u��=��������gN���t�$</_|�K��X�U5L��^<OSiZ�U/��D�fm̽�Fq��G��~F��-h5b�D,�$�����v?%E��g��;3����J�|��p��m���(�u"����K�ȹ����W/~ؤ�d��<Ɇ6�/��)��X,=�Z�H9 C��6zf�Y/�\SID�9�t���b�;X�IA�@�1�RR9[χ(���=uE�^�JD0��l���~{��.��O�m�q?"ad"NZ�AQ��=��)�j ���s'��X��u3I����'��B@m��2����m��^x���h�
v��p}�|��ˠ(��4��&f.@��t����@D�/nZ�7�a0ߺQ���2і�۽�[kyQ>R!s��O�L�܇��)��}�w�J0���6I�o7�Gƒ=�38� �d�s]�	%�o�z+�_����,g"��a�{�{4c~��?vr�L�~;k��X�l�~���g:�xr`�>�>�]A�?�6�T�Jt�1N��f���*ɬ���BN+�nm5�SC��A��e(	@gtP�ܖ)qk+9F��4+��%���]�Z<m1]���( �{�\��>ھ�Di���_��O'2�&@�ɣU�f{0�_�s6^���YW�KX�O�� �	@=R[�_�MJ3�Ju�cU��|l�t"�MŌ�$���1[�~L_����!�����$�X.b{VS�N�>'h-}�0�BlJ�"R���z1��,��8�]� d��8.<�ɟb�ç��<�
�諹#/YZ|�:���dy��b�� ��u!w3C�:L�� [s���G��� �1�&fD���;p&ոd�1H��� ��	�<��f��,��	s�˄��z�5u����upvM��nM�����wLyl�c��i	��vO�i�S0�z��b;�f6�������JL��Y��	�	Nv��J�O�(�B�� h�z�W=�L�#�p*rl�|7�I���@|��#�>�)��:�J���@Q�|[�m.q��Ф]��c�ί�L���ԗp�[���sj�H��ف� ��#��W@5:V��	Q�?���~K��M��8� �՞�0T��d_s�[���^=�U�Ē��M�n��de�'�so����Ȳ��[��Sg[_����?ڧDA��Orq�+�0�S��0>`�X�Q��<��QmS Ybkl`̘�r�H��e���r=o��Ǡ
�	����\P�R`��]l���%��T��hA �D�68>A��_S�ep�3�4����I���"�A�Mi�]l�H�X��9v8�s �s��#$�"f���������/�L~MoG�E����@?<}��N�	��454@��3�N ���~���h����Dt_������u�eU�`�)4�M�dw�z3�s���U���49��? ��*��d2aއ�`K"����ι?��]����B0µR�G��jƬR]��ڵ["��fz͉����x1
���6w�G]�ZV+�p�Q�T�I�&q��ƒ��<�T;��k%�=�A�XL�Q }�����Y�pb	H����ΩR^Vd�J��+@	+-E�L"B���d
5�+���-��We�0�Z��mV��֊
S���ѥ�P��^I�A�R��Is{on2�@��OM�m�4�<;�47Ò���=�Mb�g�:�GQ�F.���%֛nדt���vF�W3k���,�Ϫv��
����d�Q���)�p��� ]��7II��Va�-�\@��%_H�U�.~T�c�8��,���N1��aඏ2v�� �	#���:�13YKTk�D*K��Z�%&M!�� X��FZ�f��FF���鷝�z3�@|�߾���M�e,w9�O宲V�$�NJY���G�Ù4>�ZJ~8\I�|ч:���.����=� $S��i��z���w�D�>�!�S��':/��	T"?�*Ctf��4�
��� fU@� /�
��`S�ǭ
�|ø%�-s6h-Y�bN~���[��B�>������rt�Gb��C�V�0�>�ѷ��&p���eb&Ν����z�"@��� ���$��9AlOHA���`@yq6i4hps��Q@o��;��uP���9�Ts�L�1^g��)ϸ��;R}��3Bw�]�DU�'no���%�I>[rW6��x'xCW%3'J��D�F�T�*�@�r#�6� ��n0�z��Yc�<(	��	������G�Ҥ%#y����X�O������s������(/�,�Y�������\�ogCYD!!(?��/ K���!��G�f[�}�w�6?�� �޻��n�hr�L�IޢwxNxr Z����nA�T���^���sx�VI���{���9R�`mL۟7����"&,2�
�ߝ�am��	�ݕ�CN�s�른Z����&t��/mJ٠���֦BtL����_�~�}]zq��~��N��A�+Y;��d�zۘ��@%^�r�������b�Q`(l�s@?� ce�������*h��%�C}�3���Y/&��M�r.IqmQ&@�r�)W�5�IƋ�������V:�u���LƵ~���ڝv0���B@ps�{�D3�-��|T#�9*����!��:���s��4�L@6�946�!��"A�RW�$*h�g�D��f��B�}��(3��X��Vn�O�!|����T����˲)���o��ռг��?��%�A��h�?,ڴ��G�$�)"
���G��,@��xrGJ��-Ά��l���<u-~�!! �xsʠ11�U�:���GO��ǭC���>L�$X9���I��?׊��w�˭��Ql���֨~f]	��5�1��.����܇��g��������~R�^H�\1��qqG�4>d�~�R��PV��6_���Ϯ�<!7xstlH�����%�%�����t�Vs����O��Om�ay4r�tF55��J�K�f�2Kw��1�е^�q�(XЖ�4��8�C�<~*��]�Q��ӟ�,�_TA���y.W�tb�Z֌��󉛳t�f��I�K4 �P"k{��p�=�P��K�O}Gi�w� 5("��"�f]��D�����r��t��[+��i�IqX)3/�T�?zS��7���THS����������C�o	u�E�"`1FQ��7,1�мU�"���ۧ�����J�$I�Qu�I�wc�Q�`�iJN�p�]/f0��ULC����Td[d��O+&��bz<hސ�V�e��M�^.Ϯ-\�b�!�g�|�^�<�GA2$�)��7,R�s&ʣe�Z��e:��K0L�xB�m���T�c�h<�|X�6�$!Y
I)�'-(��嶂�LM�m�5 ɘo�24��g�v$۱�B�U3!BH�[�SFsgNu+�iTZ59���X��Ұߕ�l�L�aج���D������P�R{C��!�E�cЂ�2�9�9["A	�A�Ed 8�ɥYRܣ`Yl�c0��fui*{X�e��20��^&��anH�":����h̉i�PKi���$�锳�QBp.&� ;��������o��>%�D��B�S��-�
 G�w`�&(m0��$i��-J}�G�c�U(�C��e3��$[]IA�%V���4��Q�_˅j�l9�k6}`�缃�)��	LSdQ�d� !�s�dj<V��b��4�yA�O�3�ϕ	� D;�Ny����
uh�$p�<�+=��y�=�e`�@P�2����;�a�u��,)+�4����� -D�L�k��`��XvA��i�ST�QS�i��L���@V�0&<.qj��jp�DVu��Q����9b{�D-j$��f��<��V>�&��������@+Y� ,bB�H>'5&�J�z��
jW(�u��4~3��I@a�d<�<KZ¨S�OP�]�پ��.��t7�Mk��bU�l�p��V�.ɶ �YŞ��"g�������`G�#Z0�̦�\ �66�"H���]Qy3O��`�~1xSƥs�s�� ���GaMB�hf{�],���ȧ�	��{����=�)����VN�5�li��8�.�jܧ�2o� �Bh�)�^�>�a��vո�+�"�&�{2�L-�s��)nFZ�4�~�0&��o��E2z%�M�������X��^}n~� 5 5��PfvNI���ѴK�5�iuS�&���@(��2�2]$2�n����Q �]2oΘ�S~���#��p��*>�,�&İ��Z��×J�F�!���}�,z!b����`�̭�������8
�P�㰚+e���,1��J]�n����L�����+O��f2]�a�S@*�hc{�tʕ)��'{ 	��/rЮ-o�q֎8��㱟 9n���2�c�IYʄf�ۗ,ꦘ&%�c3��l���ʏ�H��%M0*��Mt��3jq~�:%����3Rar��Ҡ:�����zj����ͻ^���9S;f:��#�%���7�e�ݗ
�B�; 2���oٌ��J����g`<C?Q7�hioރ�b�����BP�����e�F�Ia#�I����}���׵�l��B2p@wE֐��1\
�7'�ȖMGům�!��P��RY�{�ۥ�Z'Z��T� �XA�:�r�^:�@#N���5��x`SHYޖ~��&���ү�Y�MJ�Ҷ����1L:��m�9����,eq+@�18W�x%�A��4�����U��(nm?��W��a̟�����M�6�MsD�IB�N-�_����1��F��XIs�AWl��ld.{�B�b�T�V�V��`���eQg��(n�j �+I�m.A.�����r?5��/��)K/��O�&Y��B�Bʴ���D��� ��i�2V�0�s� �ùdL��O�V��?sx��c��2������p]&n����>N���3�;|��?�e��ɤ����(���?�yGy�hQ�c�B����rD�G�Iz�PR�ؾ=�m��p�E����_�z��*�4�����Q����@u�죮L�0@���r�˫K��"eļP�Z�0z=��,O��5�]��x�Ξ~�^hY�0�c����ҟj�ʨ�[��$eУ�Bn|[��eɑ
��T�l+>m����4N������T�K�.�c"R&3���@)��
�i
r��nɮu��9k�!��BO��,���7�<q�0�[-�p�"��K��>��O. S�f��Gx�}D��)�6�a)�*b�80*�i�je��A���#�8���S�MAA��3j�p��`�̋���ؘ/� 5Ζ�|7��9pdK��Rl����t)�$�aegQ�m�u�Bil��n $���Lc��6���� <�mY�9�ʾ^��
Sb���\0��L�(_I��Z���w�i��s�S>����| ��=Ib� g�V�8[�<��>QܧDy����d ���`��v�]����V�+E2w'���D!�Y
���g k��B����fW����v�&)��#c�y�TL�Þy.�A�$���4�߯׃�O
�C�{R���i~i&��v<o��z&D�K~�4K���D�O�	����#�PZ�M������k�c�<[ـX���y�����]�������6�e,��>�{}�4�nl���@{q���S���#���fY�L2|�b$Y��^_��M��-�T3=BOɵc���R�����"GF)̼�GgjW.r�0��Ġ46cZzCVT�N壢�uN6����5K��Ʋ���u�V���ӞC����s}~e=�.[��+w�����] 'H�B��GX�h��+��,�f"u��T��
�N�@ ^�U�s���浏��7l&=#�,�i�G�']ǃt�7���{�O��o_{9�4հ֖\�k8�˗Q�����u�Iyj��݌������Q����k���Vq���/)�w����{P�m��Ns_?�:X�Rk�C>�i�٭2�X���bO�a�1�!Vފ��e��k����I쒧����OW\���f�Z.�3˼`�ITs����n�"'�9��?�|o���{��bT@j���S��]���gY1���[�`����$`�U7�$nH�<b�[��)�JcĠ��,+#{�k%᫳��DR�\��4�2���ՠ6��)E08U��o��]�Z�����<�ܓ�?�ۖ�rVi�۾��1�V���qn��ӆ�On�G+����5��}U���L�ڡ��?3v���{k�qH�O�:�{W�<��z��4[Lw�αܓZ�}��c+?3薜Gpn���Nk!�:*{S�ƨ�S'���)'S"(�YZ���%�V��|��|�}>�V<����P�����~�Γ�?��}e��ͤC���V�3{�{쬿ϝ���r:�@~�РͿ'z��!��㠶r�ڳ��r�'�PY\�_?�?)@�3�c����L�����ƃ�Ya`���J�d���뱯}[K�';���F��+c�,n��`���5xc_�~쫏�	�fKi�s��C.þs��w��}miă	�
?�[�7^wH�{۵q��#'I��y�;s3�/m��4��k�P��x�Y�}�N�����$)���t���y:O��<���t���y:O��<���t���(�ZR�J�h    IEND�B`�
```

### `src/shared/ui/assets/app-update/playstore_light.png`

```tsx
�PNG

   IHDR   �   �   ��   	pHYs  ,K  ,K�=��  iiCCPDisplay P3  x�u��K�P�O�R�:�2�C��
vqh+E0T�S�~	m|$)RqW)�X�Yp��TpqpDݜ:)�hxޗT�"����8�s�\�P+�(閑LĤ�Ժ�{���S�f���,
��������O�YM�v�O\��.�v�S�]՟ɚ���A�����m�	�%1h)���ǂ�.�;��d���X�
j��I,�;�|��e����ޟ�W���Q�a&�PQ���ӎ?�-rW`P.�,�DI���Сa2qAꐸs�~���mm��mp�/��B8������x n�L5TG���r��	0���(�a��!w{�{��c�v��#�����+�)j�1)O>   tEXtSoftware Figma���c  >IDATx�}y�%�U�9o��,Y�bldd�0�H.��X6�Ba��`UY�1���qlШR1I�����I�(�&!bd
c��.oPX��F�eɑ���,����{~��{�u��}ߌF�̼���r����s��~��@���q����{Bt#	]�DW�ί��<�d5v��;W�x���q}��^z��I��I~�r��xI߿�cC����ïϳ���e�:P;��Э��ʹ�Ǫ�ف�������w�dk@�t'�s���e���h��g����r��St��_���������{a��A~�]r�
���@��5rÊY?����҆�1���r#]@��](]v1ѵ�]t���h'�By��c'�|����'L���g�h�l�9 �p�랰�R�=����<x��_ ����Sd��z�jg�h���T�v ��'�>_��cE�{��w�u2������+_����c�:p>��@�r��D�k=î�td��,�����S4ҎE��+��x��1.����!����I_����[�%���~���������n��a��������3"�_m]ݴn�j��Tg�w ��&ҹ��gD�\� �HkdP�_Z�Hw�N:�v�yɊoK��oz�|?���7>uҝ���_Q��v��C4z3`=��֊��F�=ҝ�d�t�n�]���1Vj�i�!����=v�'��sV.�+�q4.͌_������|��bՕ��=�T���#{;���MD�X6��S��%��&P;�O�ET���t'�J�P҈���f�3tc+꺫h';�X�;��Dײ�M�.��'>�v��=�Sڮ�5?�	�����+w���d2����So�aM�ʲ���v��=�P�Jk��Q����Q;ق�lQUe�w�vf'ې�Fp�ZP����徝�dS�wF}4���h��s��g'gG�[C^�\�j<��h'�e��(I�����.��\����	� ��=��;َ�s�Z�b����1�9�K�uI$�ӻ�Z+��;o&T�n�ЬF �aȌ�kNcL�����Q#�l�E��į�!�������^Κ����4�},M-&�!�V����,;AxĭعU�WFE��kd�c�E�8�u�%3����}��x����AMN��[�c̱Ə렓۫����*��*K�ōƹetKPM�s���RA:cp*��&���:idT���)�n�P�c�-غ�Y��b�2\�@/y��f7y �P�4W��$�H�K�?~b��]^Qte�lW���e�sKn����7���<(���-54�-��	'
ӈ�i
b{�#�t�!�k_2���R}��i�ƨ���k����� 1��8���A��^HX]x�]��:-��C����FEu{�i��,kw�(��=�4��[[M˕k�����B���%}ֳ�y:ts��-4��-w�2랁ںkS��.��Tҍ�K�%��7�Gd:ܽ������
R�؊�C[���|�=�m��V�)��1�1k��jL4,5�)����V�L19�zF����#�Ċ+�a�&^�%�pGN���x7�{��=@U�cO'9s�J�
�f��]y`��a䴽�@��0qQ4(^��
�r�S��LE&\P��@�t�0�l�Je�vAnև��e��h(��T�� @�,��)+Z�F�k��2�R��n�����/�0�|a��@e��$��БB� ,�Ɔ+eJ�h"�iD��*6Kb���>p%��� i����#j<ä.'#Dוff�|t��۲��w���(H�S;��T�!���k׊'���`�da��u����B@qu^�"���=��YZ�J� w��" u5�("喾n��إw��@[vh`�Y�L�qF��*�7�ot-�`��1+q���J*l[Y�3�V(�n����7Y����}4����W��\*>�^�Tc�b��2��Êݥq:ձ� ޸6��hl?8omp��G'��<�Y��Iʡ��n�ø�PE`}��j����Ė��m;�<��S�H�y�Y�̞՝�0��1t���8��m���	���Og�nyXa���G}μ��Ƈ�T���{Ȝ+.��;�y�@L�Fa�t��0�9�U(�K��-�$[�2��4Ś�-&����H
O�	���$��O&���fsg�oոs�a�5��jT/BU>�Gv
���|�lv��	����"���*H�3��P��`Μ�(cYi�1tI\X}=Nc�Tz�+P/���D���?Ӻ�%���
�`y]^���$���8 myƭ�	��ֵ-��J�L�c8�p5	�5��0�n�#��Tж�k6�"2�U#��[��DS|���>��z� �:V�g��y�n�MBt|X�R8y`��+dIA��)�`$���I�X�ׯ��1��<C�K21��%�TI&8_���2V��i����Z2���6�/�ųg1q"�"�L����'bAO
7�-�^/3ӊ���7� d7���r��o�+4C�|18N�	@Z,�5h��"�K�.��^&�u��5Ud��2��b�S`/�����J;FY�-֑i�rd9��`�)v�.F��"
�z�u��� T�ā�o���4o]Rl}r�ծ#%�ͭ�N��w�-:�����2�ծ�K��A�f�'p�1l,���iE�̮:j\i�V�U$G�ӈ񐥪���:�G����2I2S9-�8<P��[P�_A�Ń�� j�)�L���.�-�(P����}���VA��� ��t��aEpEoT�G�u��ҳ�]��E9�)3Sqr� ���)P���t�@ "k�'�+EZ0���"�N
9�
LI�A�h ��%L'�(E���#��\�^�HXg�˂��K���B���'����Q�s7$L'�(0H����sÕ8U~������M>���3_Ő�]'����L���~�,�}�A�&��]A�$,�3�s쫂�U<������&S�#�x��o�Ts�SG8�H5��Ϋ�� 8T�v�
0R`dǜ
���W���ef�F7+pHH��9�!x9s�+o�������Vh<S�ﭘŽ_˹�Ϲx��-ɬ{���C)>� �'#L�:�|\�T�nqR�9�
�B�2��-0�l����Ҳ��N�ku��$h8�3� +&⢾6_b��w�ｊmI
�M%�qa3��(U��X2�HD?&P�Jܐ&�/�Y&���>K��\��K��/9|��@PDq�P*ٛ՜�MjM�����l�vLKބ+�	�#V	ů���f���$�z�2d�;B��,�U���d2PKE?H �RX>Kא�փ����&=���5P��1z˧޺��=�:Gy�_F����J����b���{A+*�K�I�M��֐�|x�nb`}�cd��9�t��a2��T��&��$��e�}܂�� K�%fj��&#]�q6���S�hB�Ƹሀl�Z�XY���ӿ��_�{��O5��>M���_�������?��=��Ħ#2���c-�~`k:ٱ#Y{��ԙב�/�O��6��
��爷�JEWK��eR�����V-�@�]�q��?|���Ii�;>R�����_C���7�܃�I_�����L��.KIuK�C�Ir#�i�<�oH���Z�Ap$�4��;���^ �cN��%��cg82M�E��e�Q�GD�L��E�;�
 ��e�i�C�4|Z7� ��kdԎ%����~����|���+^L/��y�^ɦV[�c#�`Irc-L��;"Q�8N�(=�j�%�=CSM�ty�Q��sm�2�@8UZx�%�0�Ln�u�2ʨޏn�(kc�>& �)9W@ّxEI�̼waKw:v�����I�HǮ���_�����=+�/{f-�R\�2�G����q��Y��z��v`U����&+y�u�&{�4;'.�B!ǐ�-�P}�=ʸ�
nw%� ���9�7���j�E}�AJ&�i\�w����什J����ѯ|���n������-I��7�0�h J8�C��f,�E�}��� �W&���߁��Ò�
S��4�'��/��RU��0�� пT�m�t����{��wC}��n�O}�N]�ګ���Ny�/����L/~�}��*=�>�e�)�U	n�59�	�-	���v��^a��0X��ۭ�mA�Nr̀E�O�a�[�ɯ�ԉWe���9Kp�	�^�
��b
�*�/!���]��o�mHǮ���ߣW���һ�������.����G�	���*���JCg,I�>.��Qr�ȸK�W�>�r�kr,�mf�$�M�#8
����a��a�j��׊�W!^S۳��	�qP�� 4ԁ5�m=p��m�����?@����7���;@槒�!0���S�/k`\��@�uNr� ��rR� �40 A���I#��E�N,�K��Y��fcna��>a��Lo�����0��ı�P���l�P�������y���?yP�wIعo�H��z��� ��E_����mB�h�1mX�B2oF[�Y�H�����G%A�]��Qg.qxb��W:�?UV�x�.���AJ��X;y�_�!���{�e_~����J�(6����W������u� �h�9O����Np���C>�0��Ĭ����i���̓Y�F�/��:YD,�㓥� ΀*@����9^�����z��Kۖ��Տ��a����缹O�'o^��	���lp��*y�:����stt&�s�u�K�)����N���>��������ĕ�/�T�2/�p�h�A�����L
�K0�K�f}/��t��i?��G�K?�g?�bٷ�r��Xii��| ��:��/�r�]� X�r��	 &�4py���_�&��%Y��K�to��ZT^���'�(��̄�A��l�Tpk�ڤ�a:|�k�����So��x���>�m�/]}�:��(�	�I}�p�@t�@M�M �3^�aI�"��-2�}��¬Ω�_!�W�T���c\�@��2n^�$fac<H��~ mN� ���7�)�CS��=� ����D����u��ρɯ3�Pyޱ09k2�� 
�$ @�iH�ck�k���M��ۖtXY4�Z� �b�U%���,ɇZ�����}�1�:�#��9_d?M�]:�*ێ�A�����Ǌ]_O��/�G���Uǖ�r�
Hp�	�oh�@G�?;�I)�0���a�>�Y�`�8Y:r-w�� jz��,J�qG�)�¤�̬��eL�y�1��r��9(�v��z'����H��c�e��J�A:,��t�M}�&`U�����:����pikK��T5�/,�W�ӊHz�*�W�rI�nb�VT����rq�e"P��&�.N]C�-��܁7|�w��������w�$<����o�RF�'�"�dxJ� n�Љ����m��K�VAp��.���$5<���1�yS��5� ���ND`.�I�V�3�� ��ɧ�x�^�G���]��P�f�4���=�%X�G����S		a��&�[F�eOl�ө‚:����[i<�ؕ8&q�o`�2�:��50�cO�1m�MFdq��k'���>���gz�=^0��XB��>���H�+�8�n��(ʲQ��N��jy����VQ}c,�M\�N(�Xt�#��]��<�lK�Â�:Ӵ���v���?�:������]T�6A僀Ǩ @��b������] ��P���tVϧI��5E���R�ǹ�5���Rf����A�pϪ'�I�tr�`}���\t���]�[芻^� ��{�P � 8�J�Z�]&O�aُ,)k��V��\��]#媿�R46ͭʌ�{� ����A,]fH�t}�B���4�?XH�l*���q�߸�K|]��?@���o�1S?|d�E	�W����\���W�i�>t<�\nn@�& ux��X�!�SK�k�"/�>��1)�c��a����*��HU���.;�z���F=�6 l eh� +�> �%r��[!m��B�,�H���r��d����6���Q1L_�Nhi�i���V��-�g8ۃ���/���ԕ�n���W�e��܁�P�O�j�)�a_Ht�]$��3���_�B��{��Q�i���JT2�U�s�i�U��.5�`5.�w�,=e�$�K�ٳ�%��T��\�r��D����Dɴ;�:ױ�
 {m�w��IE ��N��׼Lխ�&m�%��#��o	Ҝwt���U��c:��`^�ZzK�M�X���g�T��|�.��?��V�����֬�p�[��}wp�"{V,�D&!��Qe�#�Ƹ=lOQ���z��&���Wg0Y> X�&]���8�������^�ځ���*�p�o�5]��^۟; 8�_/���OO`��t�)�1�#.j�S�X3H��'�9����m�5tz�H|uDH���n�t��F0�(X�;Ysd[ E��7�ew|]t�0���M��R��x�,=FO���i��F__�5�faX�9}K�qy,41)�5�J���?8���e3�� E�zaV
��u%��*�z�>���p���F�yU�@E�S�$�J�S] �ꗴ�{��r���0f:FY�1�4��˕�^7�����'�u�A�ҁ��{݅��2�OE�-��{��:)��KT���5m���T|f�\�ySfi�WG�f�?�j�`]�}�V�.�d?q��:�HUzV=�����8RR�i	�|Gb^�t�ʢ�e�]�T����Z	f!�*	�E�\���ê�D샐X����Ͻ�bQ¹4��@��~	�t>n%Su�?���L��)�k瀬��O��<$>Dź�aS����I�� i���Q��z�jG��RO��))x9�q̒D7��~N�r��M^4xk�Gmmd�K��٭s\����J'�JnZ��T�˱_%l��t`=|�+�*H;��vUD�K͡�O���=���.Uҗ�FC�M�*j0|�8U��-M"AV'�@@u9Ul��X.���u�yU�X�{��:���������t�%Od`��!����~�>�U�$|��Z�!��'lO�[�7�&���Ø���b�&����[;q�)^8$N_p�������䇯����t�D����$��d�˝{�\{ �~L�o6���,�X��r_1�*3�̊���XQZ�Q���	�N{m��t ����|}6�z��/"�=҉!i.�,��A'��5�l���n�E�n���@r�T&s�mq��&̫�}�R��V���B�2~a��p�	��҅8J9���ڸ��]��cT�u��.���W�E(��`+&n�d��6HU�'��
�C�#jMt��Cϙ!+Ĕ}�b���[�;}��[��O���D�&�o7_]��ҶT`���j�c����*֓_�
:��@����,\��x�!/n�C�e&uh_Ǽ�R<�CN����?�C��%���<_��t%�O�~��?0	�*X���i?�[<�x���C�Qْ� wǑB�+�륿PX�r�_�����6M½�~6q-{~�V�l 2P��p�o��E?�����r�O�:XO^�bz�+~�N^�}��}N1�)�/E�w�0��*	C��kAs ْ�"���)����6a���2mk��-_ >�*��t��]�@�3�{]v����t`���o<J{�ӗ>�N\��t沯#^��em��]Q~���_�V�g�3WJ�}��ܐ��R��V��;;���&_�1��;E5�y���
�:7r�Y�>i�ۖ��*{kg�_��t�	/��Ё'�-�M�B�_f�A�@���2v=b�(Q?H��L3M�v5�8���XH�-pK��˻u_�i@$�&�X�R�M�z��/�cW��j�.�����7�?�o�x�t�f�: c<7��鬏v]��ho:�qě@['#4Υ[���;U{�m�Te*XO^r#=���_�����ʍAm��PY��M���Pw�5(�y׋3�j)���|{#�T�"pFԄ%�7�1� !�Z2��G���=��i� U�G]�t�q��������k�����E�Q�3-c����芬7o����'��e?�#aL�<��:���u1�)]��?��W��r��4�3|rp%��xǓ	[��+�)�w�o���n�N	u�z;�})k�p��6��t����F�@e�EZ�����Tg�H6���n�N�4��(���n�����������|�'��G�[)8D������aԮ����ì����V��]K^�jZ^���X�S�^���#�NDT1��-ʋ+8��{�xD�uTķ�*72����{�w�;����ɸ$�0��@2�Ǹ���V���X5a�*���%� ��~���S�%:t��26��*D-pMg,�����Ghy���F:���`��`~C
g����5ϧ��"T����T���τ�Oą��7l��.���o.�z���$@��2N� �0��qe�`��Ugy�g�b��`�����խ@@���4]s�+U����=����NR:N��I��R:�ϥ�����|�!
 cPJ�*ϕ�`�8.�ң/������{�#��
{�l�RG>�El?V��Zm�K�R��NQg�����y�Mk����u�ϛ�a/�AC)��" 7��[OC�Rth�y����ؙW�@��~�
��'t34iu�d3�]��/*���"Y��k&�K
 �W��fǹ�~����M��Kd��r�'���D��b:qs��I��P��靈[W#������-Swm�7P@8�9L)�Ė�����5�3x+�v<��G7F몥_��E�#��N�����j��~y�t�~'�~��1g2&Ϫ������^�,z�uf�����u;�s�wb_t�P&F8Ʈ)L�������E�_`T]?oK�=�_.��>z���PM�;ĂR*i���j�5��8��T�j��o���޸��}��y]�!
X�z)wЂp��ɩ_D'��l:��o��P���	��D�:�4 Rd��rFo�]�X��<`C�%6���tl�u�0&�� ��5�M�>LFUk�L��qJ�&/J T�!_:}��Չ#)����2���1����t=q��I����է>7,�jg����
�<�t��o!��bX,�S2���@;`�YӀ�������0��ω��dٚ�׀CJLlH��1v�1FՊ�vq������]Q'Tx�����,�+�Y��_j�Q6LiK��4�$����]?Z䂜\��g�Uw�6�T��j� e�x��;u����o�z:���m;5u
����q��GǮl�3P���@�pRX�87IR�4�@��Z�*0x�Z��G�ZOX�w[S|+ћߧ�����RX�.&��� 6d(O>R�E;[�|Z��>j'H_yǿ1����հ?'�k���S�Wf���?�N<��z�6 ʆ��E�T�i��qA�Qݵ����:��I�qSx^H	����c_���C��9+c�?������U�p���#]��B�$���Ƴ��r\��G�0�L�{U��������Vi!��00��>F�����U� Y��_@}���uS���'҉g>��=��D�����n)h9���(鑆U�2Vf^ �[@��"�4,���f1�7��6�C~�qq��g~� ҍ��,ټ�����)oWDB˒A�A����O�ΰ��K��1������8�+9|����<]u��꾱��NN=�)t��ҙk��x`h�M(J�Ka�S���Ћ�bA�)1ot��s0������V"@��`��`R|[�k'�j�����vd�Q0S��3��`�!R ��ut	j�0t����i��.ɔ�Ţc�!�%+����_Oם��V�I�T�3�_Aǟ�<:�5_��67 V���X��@r�[p��*�~�p�@'�j��~BZ`׳H�c�k
`4;����U�\�/l5�Ɓ�Jn[�>��
;/ٳ
Z)S�aVh�$2��ś�g3�y�7Oi9l�wM��t�_�/�@��3^;�Ť�?��g=�N�xӪ����6��1�
NC�F���Efb.�n )2�� �����xk�!�`[+�k�D@f^!�Ü��2�/�.�}1eկ`���"�M W��C� �I!n-�<�҆��������`3Ա���~��ӗ>r�
����Ԛ�T��4��{
}�o���!�
�����2��~�%�����^����*?��nE�f��RE�@Ӌ����ΰ���$�jh�&!������w�t� X��H%�7/#:<�ᾝ.�H�S�=}S��',��|�+&=j>i�MTV�6���E�F�W@�����yx�̚Ιv��������i m�L?Gv�6�D��-�y���ZShmNp�0�8�I��B��0���b뒘5�j�7�����C�����y��R�ы~�@��E���/9��䑣+�-�fo\�q}>u�]L'�q�j�~0�:-���oa�3����ᚸd�r?�(��U?C������3�t����p��F\��G�,�I�Sf�q��P��`��݆?�8i������i�����b�P�]��M�[��c���Y~��7>i�Y��!8v��s���>���������jO��r�tp���{�I��8yAz�h���t���;����i��M��S�z��<���smϔ���g�ȇ�z��Q���~�4��v�ў��� ��Q��cK�7�W{�����~)e+p3� ��4jm-]��)"yZ�F�LT��v�s�$^Y�Z��Mϣ?��V�i��?�t�k���_@��|e3�ݛ����dux��y���^;'���e5/<���0���f�{�1�2�� �L
2X�n�G4����wL�<7u���A�����)�8���#�O\ ez��9�����0|'m?���d0�����<��o�CG?M��復�L���#�|.=�7���8b>)ki���%�G�.t׊b��Pf�!�>#�jT����l��Æ�DH�sYA�����.KV �?�0˼v5eX���Ynf���B��2k���+z���O�ҵ�ȼG���ӷR� ��\r�N���E�|]�������|����9=X˻&x����ǈM"6`[:[LQ���Τ�F@~���C��Qn�Cڴ�� �#c��4�1�i	a�p�ĩ5��	@ew�vI�U���L$�"[����y3��^v2��f�h\J�V�8uŶ_J����t溧҅+�.��eu[����O��_��t�I����,xH��=��a��*H>���E�r�(�l� �⣵]�Zg���;t�'RX3�#'	Od�2�r�=�\w����.�z��q�H�F ;�
F��)�#mK
_�U�'��1l_%���Ǳ��2CG�o�����y����X���,wy�'���b��4�u4�X�#2��c̼�g2`{D$0����2�3�����<��a�<������8����	ȩd�����w�t��֬�6+|�R5j@n�_��t�8��x+U()w�ѿqU�! �[r��i���/�i\l.>轰zX�>�+�5->��.\SXdep���Rƭ)(��^�n�����m`̍���Π�|E���915�:mÿS�Gl�⭸�I��N��^� ���U�R<�͞��Nw}$#351/Q}B!+Z�;p�f
�_���f`�e�#��.( pZ��qb �ꙝ�7�F0��z�<��ȎP�\�C!�/ja��_�wv*E��Q����v�m�a����14+�5���,�,�듙��@ö����� _��9�y.r�n�Q���>��!�Ͱ��~i5|A��>i~�)�{r:�t��UO�`��A-Ȭ��CuhR:���SH�8GV�G�>�8[,J�/I�(�ȭDo���9�^	&C��rI
rM�jĘg2�����~�>���P��<���mKå��!�)&H���Z�[SD6i���\.�d�D�]��$)�	��H���
��M��Z����ŧw,�-j�����x����ͨ�#f]#��X�ns*)�p�'��U�S�1�2�ڪ9Ch��l��y2��E�Β��cI�E�=�X.oq�1cLc[Jx*1,������%_������ٗ(���s��>��I0���Ua'8^�86EV]� U;�#G�ȑ#b/�AK�!EK#�"�HN�U����h��\ m�cv� ��|/�3��ENGl�D���$bZ2�d %Ћ�̥���/�w���p;Ձz��'lh�H5�f� ]���C`�n�r��w�V��>ܙ��V2آbq�_�������ݩ����Cz0%�L���U?^���`�3��Xe��cyb��kV��e�<Ӊ[����9s�0:����+;S����v��9��?�vB?��Jx�#���W���S���U�12?T�2��o��V��g9�.���j�q
ڴ�jdG�Y��q*K:!b8�>T?_�q�Xa�4�lmG%� ���#`I,����H���k}Zw����	�:��a��;@����7�s�dNJs9�:��%��� c&�a�,Nw�(J��S�,�SoD�T=E�k=^%�K�+��Np�a�<{B[&�C�T��(Vd�î� ZШ��uh7�gK���Q�?���§�I�����SN0r]����_��%�G�L��Ǘ$�s0A��V��2�[���@p�L��J�� `��h����@�[G*aw�صЍK:)�T;��vE��[�X�fZ�<jΐ0�Ӊ3�D�E��ĺW�A�ڀ�~<�@1��\r�����)��W�1W��qqZٹ-��\��b�!=�#h�]��E��8��N�0�H0?��L~5M�ĸ�����\.���k'�V��_�SL�d���/$����P2{���[�0�!օ�\2������z�c\G�h��⚝>��٤�k%C���>Q\�H�έ�j[�<;'m���������4e�=���!c{F��i��N=T�O�,	�ǅ�!Dӓ�+�T�y��[*a�sUa. �P&9P;��9�~5x9��x���@���Vy�}č�5=�YC�|\	�>��;j�	��8[Q+���=$X���r�������F�Z�z�28�-<7��Fr���ܘ���Ux��A��.̿�����1�
_V�ӪMe�N$G�3�f�ǳ(��)�4 {P�0}�� ;�S�>�7���FL&�Y _��\�.O)t[%#���1��(���a�����g\ �����"gD$p�R�=�38����F�P���5��J5�2G�:M 1�e6��o�nA�5�a}2e2�I$� ���u�͓U.�#��ٝJ��J�cu�-@���>E	hԍÉ�dєA�:�����9�`N�s|Tqʆ�/�$`��$�W�+�`ʕ�=����Y5V�4`�nR<m���R��Bti�w�)�&w�ux� �
��6cn�tC�6�44V�[Pƶ|N�7v�ĩb�qg��6��K�Q1Q��eT�;�ɫ��{j��m�]�/�i�%Y7UN]<����q]�����8����ʋ�M!�����u�f�f���bep`��mO�@+�-���][w6
��|~� J{�tg��Ӑ}��
5f�J����ĵj�4���)ȎDa�0q���&�P�:�B�9�U�u����"?[ LB���LXZ�r
�ܵ* ["mR0]j��ّ�)r�s�S��>��e��f�[����X#��@�Il7��[V��;���Æ��$���4�D���d_R�b���w�^C~�7�g�t�I��N�U�[�ͼ��\:�A:�Cr�X%j,��겣#�W����t�Ð���Y�H���pe�2�dT̘���T�V���kn87���^���Ba�V� uWb�Ҳ��q��Nj�u�!�v��Uc[��%�u��������u�sFzq>�b=�^T9��@i�κx�m 9�lO 2�Q����'C�1n.Gd�bJ%OQ`O�W�e��|�����`7��ͪ RJ=�R�oy2�G��ge�ٿ^��*�:��8��rEuܰ&�l��hw��r��s�҄��ؐj�JUPV������&YY!{���g�%��!϶�FG�9�SU�"e
I�6'���j*qq1�K�F�������B���B���ZXcFi��ę�-^i.��D"㒱�#E�|�^�ĨS$����Z317�)Xk_*,^&[����d����P�k��K?�7�F^��lH��:7�oVSf��x�\ ��/�Ui�L5�A��}���Z0�Z,��$���Z�<�����YH%�X���Ǯ
�E(fOHP���V[s�GUE:���7y��YL�>i;�.�R���LҎwj��5�4.%ˍ��@1�l0j�����T*1>l�5�'�Z�S���X�A�5�V�q��t��ypP��:1�O�NF
�+���g��5���Ҝ��u68\X���k6��N�esi��m�n2�*S�"53��Nz15��i0�4b����.d@j�yg�׎�����\�t���T'��.e�����.A3O�͹z�q��7Ġ�QG�ȋʧ%�_3�B�+z��D��§3j�Ԝ�#�"4�N���F4�'�S�
��p.mY��׭Dm�p���e�'� s�8Ǿ����\�H&��*a�@��.4�^~�)������zI�\Lg=����������.|}[�Z�f�12���Eƍʔn�C�q;b��ڢ8^S����d��;k���s9u0�얹٣��A��}�B۪��湤�ك�ʍ6n���,���{�-d2kO(�j���1��)���dɳ��WQx�ݗ�v��)�m�S��{�Du�Q߆�ݟ�T/�.̿����D�N؟�I��?G��K&���[��==U�3mQ�ɪ��LPQg0�ԏ&��5����R��-��+�gZ�sG�v1����i���_�mQ��5�\��|lR}_�� [[�낲:/΢)�+h����{��#<ιV����x.�����P���$��]qOg�5�f�����ڣ�x�����9k��A*���G�>��z��SԾ	ϯ�y����S4g5\;�5/c���Q�-;���<������'����A
�1~��m��	>�_�l��d'�)���3Me#��n �e�M�1v��ޟ�7�}�;*���W�Q���T2�d+���m�ǽl>eL����g��L�^��7�����{IP�B����T�Na�,Tw���T����}���Q]���@�����b*��G����Y���XLԆ�N���S>h��LUu���ۮ�:}s��k�ؽ6}�}T�}��e���\���T�"��h���3��0mK��eN]7mW��	�A�=����)�l�����v]K3&M��SW'���-s�3VO�u��ɺ�M%�M&�dӿ-��yc�	�Z9s�z`�:���.nj?mЭ�-P���lL,Sd�����;�q��~ ~��M�O��@�B����5���6A5���/�c��깭��m�d����lkq0��1�Ҟ1]gˏ�ɶ'�~�&u��9��Yg��s+l������4�%��M�M�:y{j��Y�1Ys���h�pe�Hkblsl[r.�q�.�����oˍ�f�9�W�� �1%���Ժm���d';��Nv����d';��Nv�����<���`A)C�    IEND�B`�
```

### `src/shared/ui/useCountUp.ts`

```ts
import { useEffect, useRef, useState } from 'react'

/** Counts from where it is to `to` (ease-out, 700 ms), the first time after `delay` ms; jumps there with reduced motion. */
export function useCountUp(to: number, delay = 0) {
  const first = useRef(true)
  const [shown, setShown] = useState(0)
  const from = useRef(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { from.current = to; setShown(to); return }
    // The delay is for the first real count (not the ₹0 held while the card is covered).
    const start = performance.now() + (first.current && to > 0 ? delay : 0)
    if (to > 0) first.current = false
    const begin = from.current
    let frame = 0
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / 700))
      const value = Math.round(begin + (to - begin) * (1 - (1 - p) ** 3))
      from.current = value
      setShown(value)
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [to])
  return shown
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
import { linkParams, optionValue, PAGE, setFlowOption, useFlowOption } from './prototype'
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
    // Which app the prototype plays as (29 Dec, the user): Zing is a new app, a copy of Lemonn end to end. In Zing every
    // screen has a slim "Powered by Lemonn" strip under the status bar (shared/ui/AppStatusbar, drawn by the phone).
    id: 'appBrand',
    group: 'App',
    label: 'App',
    values: [{ value: 'lemonn', label: 'Lemonn' }, { value: 'zing', label: 'Zing' }],
    default: 'lemonn',
    floatOn: ['stocks-01', 'fno-01', 'us-stocks-53', 'us-stocks-54'],
  },
  {
    // A/B (29 Dec, the user): which part gets the rounded corners in Zing. Screen = the screen under the strip has
    // rounded top corners with the strip's lemon behind them; Strip = the strip's bottom corners are rounded instead.
    id: 'zingCorners',
    group: 'App',
    label: 'Zing · rounded corners',
    showIf: { appBrand: ['zing'] },
    values: [{ value: 'body', label: 'Screen' }, { value: 'strip', label: 'Strip' }],
    default: 'body',
    floatOn: ['stocks-01', 'fno-01', 'us-stocks-53', 'us-stocks-54'],
  },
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
    // Not on the F&O homes (24 Dec, the user: only F&O settings there): they don't show credits.
    floatOn: [...INR_SCREENS.filter((id) => !FNO_HOME_SCREENS.includes(id)), ...BANK_SCREENS],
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
    // Not on the F&O homes (24 Dec, the user: only F&O settings there), though their US banner reads it.
    floatOn: STATUS_SCREENS,
  },
  {
    // A toggle to see the US holdings empty state (28 Dec, the user): only with "Active · US holdings" picked; on, that
    // user has no US holdings (the same as "Active · has money"), so Portfolio's US side shows its empty state and $0.
    id: 'usHoldingsEmpty',
    group: 'US Stocks',
    label: 'US holdings empty',
    picker: 'toggle',
    showIf: { kycStep: ['done'], account: ['holding'] },
    values: [{ value: 'off', label: 'No' }, { value: 'on', label: 'Empty state' }],
    default: 'off',
    floatOn: ['us-stocks-05', 'us-stocks-06', 'us-stocks-77', 'us-stocks-91', 'us-stocks-92', 'us-stocks-100'],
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

/** The prototype plays as the Zing app (App setting): every screen has the "Powered by Lemonn" strip on top. */
export const useZingApp = () => useStatus('appBrand') === 'zing' && ZING_IN_LINK
/** A one-page link (`?page=`) has no App setting in its filters, so a Zing picked elsewhere in this browser must not reach it (30 Dec, the user: no strip on
 *  the CEO link). It plays as Zing only when the link itself carries the setting (`o=app.appBrand:zing` or `present=app.appBrand`). */
const ZING_IN_LINK = !PAGE || /(^|,)app\.appBrand(:|,|$)/.test(`${linkParams.get('o') ?? ''},${linkParams.get('present') ?? ''}`)
/** Zing A/B: which part has the rounded corners, the screen under the strip ('body') or the strip ('strip'). */
export const useZingCorners = () => useStatus('zingCorners') as 'body' | 'strip'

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

/**
 * The KYC journey has just finished (30 Dec, the user: at the end of KYC the first-deposit reward shows, and closing it
 * lands on Home with the first-deposit banner). Puts the account where a real user is at that moment: KYC "Completed"
 * (the green card), ₹0 never added, not a returning user, so Home and the takeover read 'noMoney'. Like stocks-53
 * setting Returning user, the screen sets the status it shows; the User status settings can change it again after.
 */
export const finishKyc = () => {
  setFlowOption(USER_STATUS, 'kycStep', option('kycStep').default, 'completed')
  setFlowOption(USER_STATUS, 'inrMoney', option('inrMoney').default, 'none')
  setReturningUser(false)
}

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
  const picked = journeyOf(useAccount())
  // "US holdings empty" on: a holding user with none — the same as money in the wallet, no holdings.
  const holdingsEmpty = useStatus('usHoldingsEmpty') === 'on'
  const account: UsJourney = picked === 'holding' && holdingsEmpty ? 'ready' : picked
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
