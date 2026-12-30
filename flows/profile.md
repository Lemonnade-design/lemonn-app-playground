# Flow: Profile & settings (`profile`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `bf82b9aa` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

Your account, app settings (biometric, dark mode, accessibility), help, and logout.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/profile · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/profile.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|
| `profile-01` | Profile | — | `stocks-01`, `profile-02`, `login-live-01` | The live page 1:1 (scrolls: account, app settings, help, Logout). From the profile icon on Stocks home. |
| `profile-02` | Settings | — | `profile-01` | Three setting cards: Biometric, Theme (Light / Dark / Auto, live), Accessibility (off). |
| `profile-03` | Settings · accessibility on | — | `profile-01` | Accessibility on: darker colours (♿ Accessible theme) and a bigger font together; the illustration shows it. |
| `profile-04` | Settings · couldn’t save | — | `profile-01` | A change didn’t save: error toast with Retry at the bottom; the controls show what’s stored. |
| `profile-05` | Settings B · Appearance row | — | `profile-06`, `profile-01` | A/B version B (Zomato-style): Appearance shows the current theme; tapping it opens the Appearance sheet. |
| `profile-06` | Settings B · Appearance sheet | — | `profile-05`, `profile-01` | Light theme / Dark theme / Use device theme as radio rows; Save preference applies it. |
| `profile-07` | Set Auto TP/SL | — | `stocks-01`, `profile-02`, `login-live-01` | The live app’s sheet in L3, from Profile → Auto TP/SL. Default offsets for every new options order: Auto TP and Auto SL cards with a Switch; on, Mkt ⇄ LMT, Trigger at (Points ⇄ Percentage) on a stepper, Limit on LMT (not less than the trigger), Est. Profit / Loss. Auto SL adds Trailing stop loss. Save is off until each leg that’s on is complete. |
| `profile-08` | Auto TP/SL Enabled | — | `stocks-01`, `profile-02`, `login-live-01` | After Save with a leg on: each leg’s trigger (and limit on LMT, trail on SL), Got it. The Profile row then shows Applied. |

## Spec (README.md)


> The spec for this flow. A developer should be able to build it on any platform (Flutter, iOS, web) from this file,
> the screens in this folder and the live app — without reading the rest of the repo.

- **Prototype:** https://lemonnade-design.github.io/lemonn-app-prototype/#/profile · one screen: `#/profile-01`
- **Source:** screenshots of the live app's Profile and Settings pages (dark theme, shared 2026-10-22) and the PM's
  Accessibility proposal (frames 9, 5a, 5b, 7a, 7b). No Figma yet. Redesigned in L3.
- **Status:** ✅ · last updated 2026-10-22
- **Entry:** the profile icon in the Stocks home's top bar (`stocks-01 … 07`). **Exit:** back to Stocks; Logout →
  the welcome screen (`login-01`).

### Screens

| Id | Screen | What it shows / when |
|---|---|---|
| `profile-01` | Profile | The live page 1:1. Grey header (back, name, View Details ›, avatar) that stays put; the list scrolls under its rounded top: **Account Information** (Bank Details · Verified, Balance, Get ₹149 instant balance, Tax and P&L Reports) · **App Settings** (Settings, Kill Switch, Auto TP/SL) · **How can we help?** (Help & Support, Follow us on X, Subscribe on YouTube, Follow us on Instagram, Rate Us, About 7.2.38 (3)) · Logout · the broker's line with Read More |
| `profile-02` | Settings | Three matching setting cards: **Biometric** (switch) · **Theme** (small icon toggle on the right: Light / Dark / Auto) · **Accessibility** (switch, off) |
| `profile-03` | Settings · accessibility on | Accessibility on: darker colours and bigger text together (the screen shows the darker colours) |
| `profile-05` | Settings B · Appearance row | A/B version B (Zomato-style): the Theme card becomes "Appearance" with the current theme (Light / Dark / Automatic) + chevron |
| `profile-06` | Settings B · Appearance sheet | Sheet: Light theme / Dark theme / Use device theme (radio rows) + Save preference; nothing changes until Save |
| `profile-04` | Settings · couldn't save | A change didn't save: error toast "Couldn't save your settings" + Retry |

### Navigation

```
stocks-0x ─profile icon─▶ profile-01 ─Settings─▶ profile-02 ─back─▶ profile-01
                          profile-01 ─Logout─▶ login-01 (welcome) · back ─▶ stocks-01
Every other row (Bank Details, Balance, instant balance, reports, Kill Switch, Auto TP/SL, Help & Support, the social
links, Rate Us, About, View Details) is tappable but goes nowhere in the prototype yet.
```

### Data

From `data.ts` (fictional) and `src/shared/data/user.ts` (the sample user):
- `user.name` (header; avatar initials), `balance` (₹, may be negative: shown `Balance : −₹245.30`),
  `INSTANT_BALANCE` (₹149), `APP_VERSION` (`7.2.38 (3)`).
- Settings: `ThemeChoice` (`light` / `dark` / `auto`), Accessibility on / off, large text = every text style +2px.
- API: get profile (name, avatar, bank verified, balance); save preferences (biometric, theme, text size, darker colours) —
  the save can fail (profile-04).
- The broker's regulatory line: `src/shared/data/broker.ts` (also on the Stocks home).

### Copy

Every user-facing string is in `copy.json` (flat keys → text; `{name}` is filled in by the code). Port it as the
platform's string table (Flutter ARB, iOS Localizable.strings).

### Components (L3 → any platform)

| Where | L3 component (Figma name) | Props / variant |
|---|---|---|
| Profile top | Actionbar | `onBack`, no title; the header (name, View Details, avatar, rounded lip) is its `bottom` slot so it doesn't scroll; bar + header on `surface-secondary`, no divider |
| Name | text | Heading/24 |
| View Details › | Button | `variant="ghost"`, `iconRight` chevron |
| Avatar | Avatar | `initials`, 48, filled `surface-accent-discover-default` (live app's blue) |
| Section headings | SectionHeader | `title` + `description`; cards 16 below, 12 apart; sections 32 apart |
| Rows | ListCell `variant="card"`, tappable | `iconLeft` (24), `label`, `description` (`multiline`), `iconRight` chevron |
| Verified | Tag | `size="sm" variant="secondary" color="success"`, in the row's `trailing` |
| About | BrandLogo | `lemonn`, `variant="icon"`, 24, decorative |
| Kill Switch / Auto TP/SL icons | Lemonnade custom icons | `lmKillSwitch`, `lmAutoTpSl` |
| Logout | Button | `variant="tertiary"`, `lg`, full width |
| Disclosure | text + Button | Description/12 tertiary, 5 lines; `ghost` `sm` Read More / Read less |
| Setting cards | Card (static) — `components/SettingCard` | header: icon 24 · Label/16 (+ Description/12, not on Theme) · Switch (the header is a label: tap anywhere toggles); cards 12 apart |
| Theme | Tabs (the card's control, on the right) | `appearance="pill-group"`, `behavior="toggle"`, `size="sm"`, icon-only (`hideLabel`): light_mode / dark_mode / brightness_auto; the description names the choice |
| Failed save | Aerobar (toast) | `floating`, `type="danger"`, `emphasis="primary"`, icon error, `action` Retry |

### Rules & behaviour

- **Profile and Settings copy the live app** (layout, order, copy) — only the parts are L3. No redesign yet.
- **Logout** goes straight to the welcome screen, as in the live app.
- **Settings apply at once** (no Save).
- **Theme:** Light, Dark, or Auto (follows the phone's light / dark setting). CS PRO has only a dark theme → the
  toggle does nothing there.
- **Accessibility:** ONE switch ("Darker colours and bigger text"). On, both apply together:
  - **Darker colours:** L3's ♿ Accessible theme (`data-contrast="accessible"`: stronger secondary / tertiary text,
    borders and accents). Every screen uses semantic tokens, so nothing else changes.
  - **Bigger font:** every text style 2px bigger across the app, line heights too (L3 base sizes 10 → 12 … 36 → 38;
    prototype: `html[data-text-size="large"]` in src/local-tokens.css, src/shared/textSize.ts). Layouts must reflow
    (rows grow, nothing clipped).
- **Motion:** a theme or Accessibility change cross-fades the page, and the chosen theme pill slides to its new place (View Transitions;
  Flutter: `AnimatedSize` + `AnimatedTheme`). None with reduced motion.
- **Saving fails:** the controls show what's stored, and an error toast offers Retry.
- Prototype only: Theme and Darker colours change the prototype's real theme (and stay in this browser).

### Differences from the live app and the PM proposal

- **Profile / Settings:** same layout and copy; parts swapped to L3. The Verified tag sits in the card's trailing slot
  (right side, before the chevron) instead of next to the title — L3's list cell has no tag-after-label slot. The
  avatar is 48 (L3's largest) with initials instead of the large smiley picture. Settings' rounded sticky header
  became the L3 Actionbar.
- **Settings (redesigned, 2026-10-22, at the user's request):** three matching cards. The live Dark Mode switch
  became a Light / Dark / Auto toggle; the PM's "low vision" option became one Accessibility switch that turns on
  darker colours and bigger text together.

### L3 gaps

- **Social brand marks:** no X / YouTube / Instagram logos in L3 (BrandLogo has Lemonn, Zing, CoinSwitch); Material
  stand-ins (campaign, smart display, camera) are used.
- **Avatar colour / size:** no colour option (its default fill disappears on `surface-secondary`, so the profile
  sets the discover fill locally) and nothing above 48.
- **Tag next to a list cell's label:** no slot; the Verified tag goes in `trailing`.
- **Text scale:** L3 has no text-scale tokens; large text is a local override of the base sizes (src/local-tokens.css).
- **Setting card with options:** no L3 component for a card with a switch header and content below
  (`components/SettingCard`).

### Changelog
- 2026-12-24 · Auto TP/SL: the ⓘ now opens "Why use ATR?" with the PM's text, told visually: one line on what ATR is, the 2× ATR example (buy at ₹100) as two tiles — usually moves ₹5 → SL ₹90, ₹10 away, closer; usually moves ₹10 → SL ₹80, ₹20 away, further — and the trade-off as two icon rows (✓ usual moves less likely to hit your SL; ! a further SL hit loses more). Note: the example uses 2×, which isn't one of the picker's multiples (1.5x / 2.5x / 3.5x).
- 2026-12-24 · Auto TP/SL: ATR has no limit. ATR sets only the trigger (k × ATR from entry); a stop-limit buffer is ticks / points, never another ATR multiple. So picking ATR puts the leg on Mkt, hides the Mkt ⇄ LMT switch and the Limit row; switching back to Points keeps Mkt.
- 2026-12-24 · Auto TP/SL: an ⓘ after an ATR estimate ("Est. Profit +1.5x ATR ⓘ") opens "What is ATR?" in the same sheet (the draft is kept): what ATR is, why use it, a ₹ example, Got it (or back) returns. Assumed: ATR over the last 14 candles — confirm the period and timeframe with product. L3 gap: no inline info button.
- 2026-12-24 · Auto TP/SL: Trigger at has a third unit, ATR (Points → Percentage → ATR on the same switch). An ATR offset is a multiple of the contract's Average True Range: 1.5x, 2.5x or 3.5x (a small x on the baseline), picked in a Stepper-looking pill (no − / + or number; it starts at 1.5x). Est. Profit / Loss and the confirmation read "+2.5x ATR". L3 gap: Stepper has no options variant. Not in the live app: `type: 'atr'` in `autoTpSlConfig`, resolved to points by the backend at order time. The trail stays Points or Percentage.
- 2026-12-23 · Set Auto TP/SL sheet (profile-07) and its Auto TP/SL Enabled confirmation (profile-08), from Profile → Auto TP/SL, rebuilt from the live app (lib/features/auto_tpsl). Two leg cards (Auto TP, Auto SL), each with a Switch, Mkt ⇄ LMT, Trigger at (Points ⇄ Percentage, stepper), Limit on LMT (error if less than the trigger), Est. Profit / Loss; Trailing stop loss on SL. Save is off until each leg that's on is complete, and shows Saving… while it stores. Saved with a leg on → the confirmation, and the row shows an Applied tag; both off → the sheet closes. Contract: `AutoTpslConfig` in data.ts (= user preference `autoTpSlConfig`, sent whole). Differences from the live app: the trail is set inline on a stepper, not in its own sheet; switching units starts that unit at 0; the steppers type with the phone keyboard, not the app keypad; no one-time Limit explainer on the first switch to LMT. L3 gaps: Select has no discover-blue variant (Mkt ⇄ LMT is coloured locally); Stepper has no on-grey button style.
- 14 Dec: Logout goes to the live login's Welcome (`login-live-01`); the Login concept flow is out of the list.
- 2026-12-09 · Balance is the user's ₹ balance (shared useInrBalance: ₹0 before the first deposit, the deposit once it lands, ₹52,040.00 with money), the same number as the wallet and the order pads. Was its own −₹245.30 sample.
- 2026-11-28 · Screens reached only inside another screen (a tab, filter, sheet or setting) are marked `stateOf` that screen, so `npm run where -- --unlinked` lists only screens no tap reaches.
- 23 Nov 2026 — INSTANT_BALANCE (₹149) moved to src/shared/data/user.ts so the INR wallet's instant-balance card shows the same offer; profile/data.ts re-exports it.

- 2026-10-22 — first version (6 screens): Profile and Settings replicated from the live app with L3 parts;
  Accessibility (4 states) from the PM proposal.
- 2026-10-22 — Settings redesigned: Theme picker (Light / Dark / Auto), Accessibility with Text size and Darker
  colours; the separate Accessibility screen is gone (4 screens total).
- 2026-10-22 — Settings compacted: three matching setting cards; Theme as a pill toggle; Accessibility = a switch.
- 2026-10-22 — Accessibility: both options ticked when switched on; an example row shows their effect.
- 2026-10-22 — the example became an illustration (phone screen + card + badge), after the user's Android reference.
- 2026-10-22 — motion: accessibility options slide open; theme / darker-colour changes cross-fade, the theme pill slides.
- 2026-10-22 — Accessibility: one switch for darker colours + bigger text (checkboxes removed).
- 2026-10-22 — Accessibility illustration removed (user's call).
- 2026-10-22 — Accessibility on makes every text style 2px bigger across the whole app.
- 2026-10-23 — Theme: a small icon-only Light / Dark / Auto toggle on the right of its card, like the other cards' switches.
- 2026-10-23 — A/B: version B of the theme control — an Appearance card that opens a sheet (radio rows + Save preference).
- 2026-10-23 — the Theme card is called Appearance (both A/B versions).
- 2026-10-23 — version A: tapping anywhere on the Appearance card moves the toggle to the next option (Light → Dark → Auto).
- 16 Dec: Settings B: opening the Appearance sheet no longer slides a new page in (profile-05/06 grouped as one page).


## Source — this flow

### `src/flows/profile/components/CardRow.tsx`

```tsx
import type { ReactNode } from 'react'
import { Icon, type IconSource } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { msChevronRight } from '@l3/icons/material'

type Props = {
  icon?: IconSource
  /** Anything that isn't a Material / Lemonnade icon (the Lemonn mark). */
  leading?: ReactNode
  label: string
  description?: string
  /** A Tag, or a control (then the row is a label: tapping it toggles the control). */
  trailing?: ReactNode
  /** The row holds a Switch: `as="label"`, no chevron. */
  toggle?: boolean
  onClick?: () => void
}

/**
 * One row of the live app's profile / settings lists, as an L3 card row (ListCell `variant="card"`): icon · label +
 * description (wraps) · tag / switch · chevron. Tappable rows are clickable cards; switch rows toggle on a tap anywhere.
 */
export function CardRow({ icon, leading, label, description, trailing, toggle = false, onClick }: Props) {
  const iconLeft = leading ?? (icon && <Icon icon={icon} />)
  if (toggle) return <ListCell variant="card" as="label" iconLeft={iconLeft} label={label} description={description} multiline trailing={trailing} />
  return (
    <ListCell
      variant="card"
      onClick={onClick ?? (() => {})}
      iconLeft={iconLeft}
      label={label}
      description={description}
      multiline
      trailing={trailing}
      iconRight={<Icon icon={msChevronRight} />}
    />
  )
}
```

### `src/flows/profile/components/SettingCard.module.css`

```css
/* Header row of a setting card: icon · text · control (same rhythm as an L3 list cell). */
.head {
  display: flex;
  gap: var(--l3-spacing-12);
  align-items: center;
  color: var(--l3-content-primary);
  cursor: default;
}

label.head,
.head[data-cycle] {
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.text {
  flex: 1;
  min-width: 0;
}

.label {
  font: var(--l3-text-label-16);
  color: var(--l3-content-primary);
}

.description {
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

/* Content under the header, 12 below it. */
.more {
  padding-top: var(--l3-spacing-12);
}
```

### `src/flows/profile/components/SettingCard.tsx`

```tsx
import type { ReactNode } from 'react'
import { Card } from '@l3/components/Card'
import { Icon, type IconSource } from '@l3/components/Icon'
import { Stack } from '@l3/components/Stack'
import styles from './SettingCard.module.css'

type Props = {
  icon: IconSource
  label: string
  description?: string
  /** The control on the right: a Switch (default — the header is then a <label>, a tap anywhere toggles it) or a
   *  small segmented toggle (`controlType="choice"` — the header stays a plain row). */
  control?: ReactNode
  controlType?: 'switch' | 'choice'
  /** `choice` cards: a tap anywhere on the card (outside the toggle) moves the toggle to its next option. */
  onCycle?: () => void
  /** The whole card opens something (a sheet): a clickable L3 Card; `control` then shows the current value + chevron. */
  onClick?: () => void
  /** What the setting opens up underneath (theme choices, accessibility options), 12 below the header. */
  children?: ReactNode
}

/**
 * One setting on the Settings page, all built the same so the page reads as one set: a static L3 Card (12 padding)
 * with a header row — icon · label (Label/16) + description (Description/12) · control (switch or small toggle) —
 * and optional content below
 */
export function SettingCard({ icon, label, description, control, controlType = 'switch', onClick, onCycle, children }: Props) {
  const Head = control && controlType === 'switch' && !onClick ? 'label' : 'div'
  return (
    <Card onClick={onClick}>
      <Stack>
        <Head className={styles.head} data-cycle={onCycle ? '' : undefined} onClick={onCycle}>
          <Icon size={20} icon={icon} />
          <Stack gap="04" className={styles.text}>
            <span className={styles.label}>{label}</span>
            {description && <span className={styles.description}>{description}</span>}
          </Stack>
          {onCycle ? <span onClick={(e) => e.stopPropagation()}>{control}</span> : control}
        </Head>
        {children && <div className={styles.more}>{children}</div>}
      </Stack>
    </Card>
  )
}
```

### `src/flows/profile/copy.json`

```json
{
  "profile.viewDetails": "View Details",
  "profile.avatarLabel": "Profile picture",
  "account.title": "Account Information",
  "account.description": "Find all your profile-related information",
  "account.bank": "Bank Details",
  "account.bankVerified": "Verified",
  "account.bankHint": "This account is used to facilitate all your deposits and withdrawal",
  "account.balance": "Balance : {amount}",
  "account.balanceHint": "Check your account balance",
  "account.instant": "Get {amount} instant balance",
  "account.instantHint": "For intraday, MTF, F&O",
  "account.reports": "Tax and P&L Reports",
  "account.reportsHint": "For Stocks and F&O",
  "appSettings.title": "App Settings",
  "appSettings.description": "Get the best out of your Lemonn profile",
  "appSettings.settings": "Settings",
  "appSettings.settingsHint": "Edit security or display settings",
  "appSettings.killSwitch": "Kill Switch",
  "appSettings.killSwitchHint": "Pause new trading for today",
  "appSettings.autoTpSl": "Auto TP/SL",
  "appSettings.autoTpSlHint": "Automate TP/SL limits",
  "help.title": "How can we help?",
  "help.description": "We're here for you 24x7",
  "help.support": "Help & Support",
  "help.supportHint": "Contact Us",
  "help.x": "Follow us on X",
  "help.xHint": "Stay updated with the latest news",
  "help.youtube": "Subscribe on YouTube",
  "help.youtubeHint": "Check out our latest videos",
  "help.instagram": "Follow us on Instagram",
  "help.instagramHint": "Get to know our Insta community",
  "help.rate": "Rate Us",
  "help.rateHint": "Tell us what you think",
  "help.about": "About",
  "logout.button": "Logout",
  "disclosure.more": "Read More",
  "disclosure.less": "Read less",
  "settings.title": "Settings",
  "settings.biometric": "Biometric",
  "settings.biometricHint": "Login with your fingerprint",
  "settings.theme": "Theme",
  "settings.themeLight": "Light",
  "settings.themeDark": "Dark",
  "settings.themeAuto": "Auto",
  "settings.accessibility": "Accessibility",
  "settings.accessibilityHint": "Darker colours and bigger text",
  "settings.saveFailed": "Couldn’t save your settings",
  "settings.retry": "Retry",
  "settings.themeLabel": "Appearance",
  "settings.theme.light": "Light",
  "settings.theme.dark": "Dark",
  "settings.theme.auto": "Auto · follows your phone",
  "appearance.title": "Appearance",
  "appearance.light": "Light theme",
  "appearance.dark": "Dark theme",
  "appearance.auto": "Use device theme",
  "appearance.save": "Save preference",
  "appearance.value.light": "Light",
  "appearance.value.dark": "Dark",
  "appearance.value.auto": "Automatic",
  "appSettings.applied": "Applied",
  "autoTpsl.title": "Set Auto TP/SL",
  "autoTpsl.description": "Applies to all new options orders only.",
  "autoTpsl.tp": "Auto TP",
  "autoTpsl.sl": "Auto SL",
  "autoTpsl.mkt": "Mkt",
  "autoTpsl.lmt": "LMT",
  "autoTpsl.executionSwitch": "{leg}: {execution} order. Switch",
  "autoTpsl.triggerAt": "Trigger at",
  "autoTpsl.points": "Points",
  "autoTpsl.percentage": "Percentage",
  "autoTpsl.unitSwitch": "{leg} in {unit}. Switch",
  "autoTpsl.limit": "Limit",
  "autoTpsl.limitError": "Limit should not be less than trigger",
  "autoTpsl.estProfit": "Est. Profit",
  "autoTpsl.estLoss": "Est. Loss",
  "autoTpsl.trailing": "Trailing stop loss",
  "autoTpsl.trailBy": "Trail by",
  "autoTpsl.save": "Save",
  "autoTpsl.saving": "Saving…",
  "autoTpsl.enabled": "Auto TP/SL Enabled",
  "autoTpsl.triggersTpAt": "Triggers TP at",
  "autoTpsl.tpLimit": "TP Limit",
  "autoTpsl.triggersSlAt": "Triggers SL at",
  "autoTpsl.slLimit": "SL Limit",
  "autoTpsl.trail": "Trailing SL",
  "autoTpsl.gotIt": "Got it",
  "autoTpsl.atr": "ATR",
  "autoTpsl.atrInfo.title": "Why use ATR?",
  "autoTpsl.atrInfo.what": "ATR is how much this option’s price usually moves. You pick how many times that move your SL and TP sit away.",
  "autoTpsl.atrInfo.example": "Buy at ₹100, SL at 2× ATR",
  "autoTpsl.atrInfo.case1Move": "Usually moves ₹5",
  "autoTpsl.atrInfo.case1Sl": "SL ₹90",
  "autoTpsl.atrInfo.case1Away": "₹10 away · closer",
  "autoTpsl.atrInfo.case2Move": "Usually moves ₹10",
  "autoTpsl.atrInfo.case2Sl": "SL ₹80",
  "autoTpsl.atrInfo.case2Away": "₹20 away · further",
  "autoTpsl.atrInfo.pro": "Usual price moves are less likely to hit your SL",
  "autoTpsl.atrInfo.con": "If a further SL is hit, you lose more"
}
```

### `src/flows/profile/copy.ts`

```ts
import { makeCopy } from '../../shared/copy'
import copy from './copy.json'

/** Every user-facing string of Profile & settings is in copy.json: t('settings.title'), t('profile.clientId', { id }). */
export const t = makeCopy('profile', copy)
```

### `src/flows/profile/data.ts`

```ts
// Sample data for Profile & settings. FICTIONAL — the live screenshots show a real customer's name and balance; never
// copy them. The person is the app's sample user (src/shared/data/user.ts).
import { INSTANT_BALANCE, bankAccount, user } from '../../shared/data/user'

export { INSTANT_BALANCE, bankAccount, user }

/** The trading balance (₹). Can be negative when charges are due — shown as "−₹…". */
export const balance = -245.3

/** The app version shown under About. */
export const APP_VERSION = '7.2.38 (3)'


/** Theme choices: Auto follows the phone's light / dark setting. */
export type ThemeChoice = 'light' | 'dark' | 'auto'

/** Initials for the avatar: "Rohan Mehta" → "RM". */
export const initials = (name = user.name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('')

// ── Auto TP/SL (the API contract: user preference `autoTpSlConfig`, sent whole on every save) ──────────────────────

/**
 * Unit of a leg's offsets from the entry price. `atr`: a multiple of the contract's Average True Range: 1.5, 2.5 or 3.5 (= 1.5x / 2.5x / 3.5x ATR),
 * so the distance follows how much the option usually moves. NEW (not in the live app yet): the backend resolves ATR to
 * points when the order is placed. The trail (`trailingType`) stays points or percentage.
 */
export type TpslUnit = 'points' | 'percentage' | 'atr'
/** How the exit is placed once the trigger is hit: at market, or as a limit order at the limit level. */
export type TpslExecution = 'mkt' | 'lmt'

/** One leg (TP or SL). `limitValue` only on `lmt`; trailing on the SL leg only (no trailing on TP). */
export type AutoTpslLeg = {
  enabled: boolean
  execution: TpslExecution
  type: TpslUnit
  triggerValue: number
  limitValue?: number
  trailingEnabled?: boolean
  trailingValue?: number
  /** Unit of the trail, independent of `type`. */
  trailingType?: TpslUnit
}

export type AutoTpslConfig = { tp: AutoTpslLeg; sl: AutoTpslLeg }

/** Applied = at least one leg on (Profile shows the "Applied" tag). */
export const isAutoTpslApplied = (c: AutoTpslConfig) => c.tp.enabled || c.sl.enabled

/** Nothing saved yet: both legs off, Mkt, points, 0. */
export const AUTO_TPSL_EMPTY: AutoTpslConfig = {
  tp: { enabled: false, execution: 'mkt', type: 'points', triggerValue: 0 },
  sl: { enabled: false, execution: 'mkt', type: 'points', triggerValue: 0, trailingEnabled: false, trailingValue: 1, trailingType: 'points' },
}

/** A saved config, for the "already set" states: TP +10 Pts at market, SL −5 Pts limit at −6, trailing 1 Pt. */
export const AUTO_TPSL_SAMPLE: AutoTpslConfig = {
  tp: { enabled: true, execution: 'mkt', type: 'points', triggerValue: 10 },
  sl: { enabled: true, execution: 'lmt', type: 'points', triggerValue: 5, limitValue: 6, trailingEnabled: true, trailingValue: 1, trailingType: 'points' },
}

/** "+10 Pts" / "−5%" — the sign says which way from the entry (TP up, SL down for a buy). */
export const fmtOffset = (value: number, unit: TpslUnit, sign: '+' | '−') => {
  const text = Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0$/, '')
  return unit === 'percentage' ? `${sign}${text}%` : unit === 'atr' ? `${sign}${text}x ATR` : `${sign}${text} Pts`
}
```

### `src/flows/profile/index.tsx`

```tsx
import type { Flow } from '../types'
import { Profile } from './screens/Profile'
import { Settings } from './screens/Settings'

/**
 * Profile & settings — opened from the profile icon on the Stocks home. The live app's Profile and Settings pages
 * (screenshots, 2026-10-22) rebuilt 1:1 with L3 parts, plus the PM's Accessibility screens (redrawn in L3). No Figma yet.
 */
export const profile: Flow = {
  id: 'profile',
  title: 'Profile & settings',
  description: 'Your account, app settings (biometric, dark mode, accessibility), help, and logout.',
  figmaFile: '',
  sections: [
    { id: 'profile', title: 'Profile' },
    { id: 'settings', title: 'Settings' },
    { id: 'settings-b', title: 'Settings · version B (A/B test)' },
    { id: 'auto-tpsl', title: 'Auto TP/SL' },
  ],
  screens: [
    {
      id: 'profile-01', section: 'profile', name: 'Profile', figma: '',
      note: 'The live page 1:1 (scrolls: account, app settings, help, Logout). From the profile icon on Stocks home.',
      render: (go) => <Profile onBack={() => go('stocks-01')} onSettings={() => go('profile-02')} onLogout={() => go('login-live-01')} />,
    },
    {
      id: 'profile-02', section: 'settings', name: 'Settings', figma: '',
      note: 'Three setting cards: Biometric, Theme (Light / Dark / Auto, live), Accessibility (off).',
      render: (go) => <Settings onBack={() => go('profile-01')} />,
    },
    {
      id: 'profile-03', stateOf: 'profile-02', section: 'settings', name: 'Settings · accessibility on', figma: '',
      note: 'Accessibility on: darker colours (♿ Accessible theme) and a bigger font together; the illustration shows it.',
      render: (go) => <Settings lowVision onBack={() => go('profile-01')} />,
    },
    {
      id: 'profile-04', stateOf: 'profile-02', section: 'settings', name: 'Settings · couldn’t save', figma: '',
      note: 'A change didn’t save: error toast with Retry at the bottom; the controls show what’s stored.',
      render: (go) => <Settings saveFailed onBack={() => go('profile-01')} />,
    },
    {
      id: 'profile-05', group: 'settings-b-appearance', section: 'settings-b', name: 'Settings B · Appearance row', figma: '',
      note: 'A/B version B (Zomato-style): Appearance shows the current theme; tapping it opens the Appearance sheet.',
      render: (go) => <Settings themeUI="sheet" onAppearance={() => go('profile-06')} onBack={() => go('profile-01')} />,
    },
    {
      id: 'profile-06', group: 'settings-b-appearance', section: 'settings-b', name: 'Settings B · Appearance sheet', figma: '',
      note: 'Light theme / Dark theme / Use device theme as radio rows; Save preference applies it.',
      render: (go) => <Settings themeUI="sheet" appearanceOpen onAppearanceClose={() => go('profile-05')} onBack={() => go('profile-01')} />,
    },
    {
      id: 'profile-07', section: 'auto-tpsl', name: 'Set Auto TP/SL', figma: '',
      note: 'The live app’s sheet in L3, from Profile → Auto TP/SL. Default offsets for every new options order: Auto TP and Auto SL cards with a Switch; on, Mkt ⇄ LMT, Trigger at (Points ⇄ Percentage) on a stepper, Limit on LMT (not less than the trigger), Est. Profit / Loss. Auto SL adds Trailing stop loss. Save is off until each leg that’s on is complete.',
      render: (go) => <Profile initialSheet="autoTpsl" onBack={() => go('stocks-01')} onSettings={() => go('profile-02')} onLogout={() => go('login-live-01')} />,
    },
    {
      id: 'profile-08', stateOf: 'profile-07', section: 'auto-tpsl', name: 'Auto TP/SL Enabled', figma: '',
      note: 'After Save with a leg on: each leg’s trigger (and limit on LMT, trail on SL), Got it. The Profile row then shows Applied.',
      render: (go) => <Profile initialSheet="autoTpslDone" onBack={() => go('stocks-01')} onSettings={() => go('profile-02')} onLogout={() => go('login-live-01')} />,
    },
  ],
}
```

### `src/flows/profile/screens/Profile.module.css`

```css
/* Profile & settings — text styles and the profile's grey header; layout comes from the L3 layout blocks. */

.grow {
  flex: 1;
  min-width: 0;
}

/* Live app: the profile's top bar sits on the same grey as its header, with no divider (the lip separates them).
   Doubled class: wins over the Actionbar's own surface + border. */
.headerBar.headerBar {
  background: var(--l3-surface-secondary);
  border-bottom-color: transparent;
  box-shadow: none;
}

.header {
  padding-top: var(--l3-spacing-08);
  background: var(--l3-surface-secondary);
}

/* The rounded top of the list: the page scrolls under it, so it stays put like the live app's sheet. */
.lip {
  height: var(--l3-spacing-24);
  margin-top: var(--l3-spacing-32);
  border-radius: var(--l3-radius-32) var(--l3-radius-32) 0 0;
  background: var(--l3-surface-default);
}

.sheet {
  padding-bottom: 0; /* page end: the body's --app-body-end */
}

.name {
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.text {
  margin: 0;
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
}

.fine {
  margin: 0;
  font: var(--l3-text-description-12);
  color: var(--l3-content-tertiary);
}

/* Disclosure: 5 lines, then "Read More". */
.clamp {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  line-clamp: 5;
}

/* Accessibility: the screen carries its own theme attributes (data-product / data-mode / data-contrast), so low
   vision mode shows in ♿ Accessible colours on the screen itself. The wrapper adds no box. */
.scope {
  display: contents;
}

/* Live app: a blue avatar on the grey header (L3 Avatar has no colour option and its default fill disappears on the
   grey — L3 gap). Doubled class: wins over the Avatar's own fill. */
.avatar.avatar {
  background: var(--l3-surface-accent-discover-default);
  color: var(--l3-content-inverted);
}

.rowHint {
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

/* Theme change (view transition): the chosen pill slides to its new place while the page's colours cross-fade. */
.themeTabs [aria-selected='true'] {
  view-transition-name: theme-pill;
}

:global(::view-transition-group(theme-pill)),
:global(::view-transition-old(root)),
:global(::view-transition-new(root)) {
  animation-duration: var(--l3-motion-duration-medium);
  animation-timing-function: var(--l3-motion-easing-standard);
}

/* Settings B: the Appearance card's current value + chevron, where the other cards have their switch. */
.value {
  display: inline-flex;
  flex: none;
  gap: var(--l3-spacing-04);
  align-items: center;
  font: var(--l3-text-description-14);
  color: var(--l3-content-secondary);
}
```

### `src/flows/profile/screens/Profile.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Avatar } from '@l3/components/Avatar'
import { BrandLogo } from '@l3/components/BrandLogo'
import { Button } from '@l3/components/Button'
import { Icon } from '@l3/components/Icon'
import { Inset } from '@l3/components/Inset'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { Tag } from '@l3/components/Tag'
import { lmAutoTpSl, lmKillSwitch } from '@l3/icons/lemonnade'
import {
  msAccountBalance, msAccountBalanceWallet, msBolt, msCampaign, msChevronRight, msPhotoCamera, msReceiptLong, msReviews,
  msSettings, msSmartDisplay, msSupportAgent,
} from '@l3/icons/material'
import { disclosure } from '../../../shared/data/broker'
import { inr } from '../../../shared/data/format'
import { Screen } from '../../../shared/ui/Screen'
import { AutoTpslDoneSheet } from '../sheets/AutoTpslDoneSheet'
import { AutoTpslSheet } from '../sheets/AutoTpslSheet'
import { CardRow } from '../components/CardRow'
import { t } from '../copy'
import { APP_VERSION, AUTO_TPSL_EMPTY, AUTO_TPSL_SAMPLE, INSTANT_BALANCE, initials, isAutoTpslApplied, user, type AutoTpslConfig } from '../data'
import { useInrBalance } from '../../../shared/userStatus'
import styles from './Profile.module.css'

type Props = {
  onBack?: () => void
  onSettings?: () => void
  onLogout?: () => void
  /** Prototype: open on the Set Auto TP/SL sheet, or its Enabled confirmation (the board's screens). */
  initialSheet?: 'autoTpsl' | 'autoTpslDone'
  /** Prototype: start with a saved Auto TP/SL config (the row shows Applied). */
  autoTpslSaved?: boolean
}

/** The saved Auto TP/SL config, kept while the prototype runs (the live app: user preference `autoTpSlConfig`). */
let savedAutoTpsl: AutoTpslConfig | null = null

/** "−₹245.30" for a negative amount (a real minus sign, before the ₹). */
const signedInr = (n: number) => (n < 0 ? `−${inr(-n)}` : inr(n))

/** A section of the list: heading + description, then its card rows 12 apart. */
function Group({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Stack gap="16" as="section" aria-label={title}>
      <SectionHeader title={title} description={description} />
      <Stack gap="12">{children}</Stack>
    </Stack>
  )
}

/**
 * profile-01 · Profile — the live app's page, rebuilt 1:1 with L3 parts. Opened from the profile icon on the Stocks
 * home. A grey header (back, name, View Details ›, avatar) with the list on a rounded sheet over it: Account
 * Information, App Settings, How can we help? — every row a card — then Logout and the broker's line (Read More).
 */
export function Profile({ onBack, onSettings, onLogout, initialSheet, autoTpslSaved = false }: Props) {
  // The user's ₹ balance (9 Dec, the user: one balance for the whole app): ₹0 before the first deposit, then the deposit,
  // then the wallet's balance. (Was its own −₹245.30 sample.)
  const shownBalance = useInrBalance()
  const [more, setMore] = useState(false)
  const [autoTpsl, setAutoTpsl] = useState<AutoTpslConfig>(() => savedAutoTpsl ?? (autoTpslSaved || initialSheet === 'autoTpslDone' ? AUTO_TPSL_SAMPLE : AUTO_TPSL_EMPTY))
  const [sheet, setSheet] = useState(initialSheet ?? null)
  const saveAutoTpsl = (config: AutoTpslConfig) => {
    savedAutoTpsl = config
    setAutoTpsl(config)
    // Saved with a leg on → the Enabled confirmation; both off → the sheet just closes.
    setSheet(isAutoTpslApplied(config) ? 'autoTpslDone' : null)
  }
  return (
    <Screen
      sheet={
        sheet === 'autoTpsl' ? <AutoTpslSheet config={autoTpsl} onSave={saveAutoTpsl} onClose={() => setSheet(null)} />
        : sheet === 'autoTpslDone' ? <AutoTpslDoneSheet config={autoTpsl} onClose={() => setSheet(null)} />
        : null
      }
      top={
        // The header doesn't scroll (live app): it's the Actionbar's content-bottom slot, ending in the rounded lip
        // the list scrolls under.
        <Actionbar
          onBack={onBack}
          className={styles.headerBar}
          bottom={
            <div className={styles.header}>
              <Inset paddingInline="16" paddingBlock="00">
                <Stack direction="horizontal" gap="16" align="center" justify="between">
                  <Stack gap="04" align="start" className={styles.grow}>
                    <span className={styles.name}>{user.name}</span>
                    <Button variant="ghost" iconRight={<Icon icon={msChevronRight} />} onClick={() => {}}>{t('profile.viewDetails')}</Button>
                  </Stack>
                  <Avatar initials={initials()} size={48} label={t('profile.avatarLabel')} className={styles.avatar} />
                </Stack>
              </Inset>
              <div className={styles.lip} aria-hidden="true" />
            </div>
          }
        />
      }
    >
      <div className={styles.sheet}>
        <Inset paddingInline="16" paddingBlock="00">
          <Stack gap="32">
            <Group title={t('account.title')} description={t('account.description')}>
              <CardRow
                icon={msAccountBalance}
                label={t('account.bank')}
                description={t('account.bankHint')}
                trailing={<Tag size="sm" variant="secondary" color="success">{t('account.bankVerified')}</Tag>}
              />
              <CardRow icon={msAccountBalanceWallet} label={t('account.balance', { amount: signedInr(shownBalance) })} description={t('account.balanceHint')} />
              <CardRow icon={msBolt} label={t('account.instant', { amount: inr(INSTANT_BALANCE, 0) })} description={t('account.instantHint')} />
              <CardRow icon={msReceiptLong} label={t('account.reports')} description={t('account.reportsHint')} />
            </Group>

            <Group title={t('appSettings.title')} description={t('appSettings.description')}>
              <CardRow icon={msSettings} label={t('appSettings.settings')} description={t('appSettings.settingsHint')} onClick={onSettings} />
              <CardRow icon={lmKillSwitch} label={t('appSettings.killSwitch')} description={t('appSettings.killSwitchHint')} />
              <CardRow
                icon={lmAutoTpSl}
                label={t('appSettings.autoTpSl')}
                description={t('appSettings.autoTpSlHint')}
                trailing={isAutoTpslApplied(autoTpsl) ? <Tag size="sm" variant="tertiary" color="discover">{t('appSettings.applied')}</Tag> : undefined}
                onClick={() => setSheet('autoTpsl')}
              />
            </Group>

            <Group title={t('help.title')} description={t('help.description')}>
              <CardRow icon={msSupportAgent} label={t('help.support')} description={t('help.supportHint')} />
              <CardRow icon={msCampaign} label={t('help.x')} description={t('help.xHint')} />
              <CardRow icon={msSmartDisplay} label={t('help.youtube')} description={t('help.youtubeHint')} />
              <CardRow icon={msPhotoCamera} label={t('help.instagram')} description={t('help.instagramHint')} />
              <CardRow icon={msReviews} label={t('help.rate')} description={t('help.rateHint')} />
              <CardRow leading={<BrandLogo brand="lemonn" variant="icon" size={24} decorative />} label={t('help.about')} description={APP_VERSION} />
            </Group>

            <Button variant="tertiary" fullWidth onClick={onLogout}>{t('logout.button')}</Button>

            <Stack gap="04" align="start">
              <p className={more ? styles.fine : `${styles.fine} ${styles.clamp}`}>{disclosure}</p>
              <Button variant="ghost" size="sm" onClick={() => setMore((m) => !m)}>{more ? t('disclosure.less') : t('disclosure.more')}</Button>
            </Stack>
          </Stack>
        </Inset>
      </div>
    </Screen>
  )
}
```

### `src/flows/profile/screens/Settings.tsx`

```tsx
import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Actionbar } from '@l3/components/Actionbar'
import { Aerobar } from '@l3/components/Aerobar'
import { Icon } from '@l3/components/Icon'
import { Inset } from '@l3/components/Inset'
import { Stack } from '@l3/components/Stack'
import { Switch } from '@l3/components/Switch'
import { Tabs } from '@l3/components/Tabs'
import { msAccessibilityNew, msBrightnessAuto, msChevronRight, msDarkMode, msError, msFingerprint, msLightMode, msPalette } from '@l3/icons/material'
import { useTheme } from '@l3/theme'
import { usePreview } from '../../../shared/prototype'
import { largeText } from '../../../shared/textSize'
import { Screen } from '../../../shared/ui/Screen'
import { SettingCard } from '../components/SettingCard'
import { AppearanceSheet } from '../sheets/AppearanceSheet'
import { t } from '../copy'
import { type ThemeChoice } from '../data'
import styles from './Profile.module.css'

type Props = {
  /** Board states: Accessibility on / off; the prototype otherwise starts from the app's real theme. */
  lowVision?: boolean
  /** A save that just failed: the error toast with Retry. */
  saveFailed?: boolean
  /**
   * A/B test of the theme control. 'toggle' (A): a small Light / Dark / Auto icon toggle on the card. 'sheet' (B,
   * Zomato-style): an Appearance card showing the current theme; tapping it opens the Appearance sheet.
   */
  themeUI?: 'toggle' | 'sheet'
  /** B: the Appearance sheet is open. */
  appearanceOpen?: boolean
  onAppearance?: () => void
  onAppearanceClose?: () => void
  onBack?: () => void
}

/**
 * Theme change, animated: the browser's View Transition cross-fades the old colours into the new ones, and the chosen
 * pill (view-transition-name in Profile.module.css) slides to its new place. Plain change where it isn't supported or
 * motion is reduced.
 */
const withTransition = (change: () => void) => {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  doc.startViewTransition(() => flushSync(change))
}

const themeChoices: { value: ThemeChoice; label: string; icon: typeof msLightMode }[] = [
  { value: 'light', label: t('settings.themeLight'), icon: msLightMode },
  { value: 'dark', label: t('settings.themeDark'), icon: msDarkMode },
  { value: 'auto', label: t('settings.themeAuto'), icon: msBrightnessAuto },
]

/**
 * profile-02 … 04 · Settings — three setting cards built the same way (icon · label + description · control):
 *  - Biometric: a switch.
 *  - Theme, A/B (`themeUI`): A = a small icon-only Light / Dark / Auto toggle on the right (the description names
 *    the choice); B = an Appearance card with the current theme + chevron that opens the Appearance sheet (radio
 *    rows + Save preference, Zomato-style).
 *  - Accessibility: one switch that turns on darker colours (L3's ♿ Accessible theme) and a bigger font (every text
 *    style 2px bigger, app-wide) together.
 * Everything applies at once. Prototype: Theme and darker colours set the app's real theme (L3 ThemeProvider); the
 * screen also carries the contrast it shows; the bigger text applies to the whole prototype (src/shared/textSize).
 */
export function Settings({ lowVision, saveFailed = false, themeUI = 'toggle', appearanceOpen = false, onAppearance, onAppearanceClose, onBack }: Props) {
  const theme = useTheme()
  const { interactive } = usePreview()
  const [biometric, setBiometric] = useState(true)
  // One switch: on = darker colours and the bigger font together.
  const [on, setOn] = useState(lowVision ?? (theme.contrast === 'accessible' || largeText.get()))
  const [failed, setFailed] = useState(saveFailed)
  const themeChoice: ThemeChoice = theme.modePreference === 'system' ? 'auto' : theme.modePreference

  const pickTheme = (v: ThemeChoice) => {
    if (theme.availableModes.length > 1) withTransition(() => theme.setModePreference(v === 'auto' ? 'system' : v))
  }

  const toggle = (next: boolean) => {
    const apply = () => {
      setOn(next)
      setFailed(false)
      if (interactive) {
        theme.setContrast(next ? 'accessible' : 'default')
        largeText.set(next)
      }
    }
    // The colours of the whole page change: cross-fade them like a theme change.
    withTransition(apply)
  }

  return (
    <div className={styles.scope} data-product={theme.product} data-mode={theme.mode} data-contrast={on ? 'accessible' : undefined}>
      <Screen
        top={<Actionbar title={t('settings.title')} onBack={onBack} />}
        sheet={
          themeUI === 'sheet' && appearanceOpen && (
            <AppearanceSheet
              current={themeChoice}
              onClose={onAppearanceClose}
              onSave={(c) => { if (theme.availableModes.length > 1) withTransition(() => theme.setModePreference(c === 'auto' ? 'system' : c)); onAppearanceClose?.() }}
            />
          )
        }
        toast={
          failed && (
            <Aerobar
              floating
              type="danger"
              emphasis="primary"
              icon={<Icon icon={msError} />}
              heading={t('settings.saveFailed')}
              action={{ label: t('settings.retry'), onClick: () => setFailed(false) }}
              onDismiss={() => setFailed(false)}
            />
          )
        }
      >
        <div>
          <Inset padding="16">
            <Stack gap="12">
              <SettingCard
                icon={msFingerprint}
                label={t('settings.biometric')}
                description={t('settings.biometricHint')}
                control={<Switch checked={biometric} onChange={(e) => setBiometric(e.target.checked)} />}
              />

              {themeUI === 'sheet' ? (
                <SettingCard
                  icon={msPalette}
                  label={t('appearance.title')}
                  onClick={onAppearance}
                  control={
                    <span className={styles.value}>
                      {t(`appearance.value.${themeChoice}`)}
                      <Icon icon={msChevronRight} size={20} />
                    </span>
                  }
                />
              ) : (
                <SettingCard
                  icon={msPalette}
                  label={t('settings.theme')}
                  description={t(`settings.theme.${themeChoice}`)}
                  controlType="choice"
                  // A tap on the card (outside the toggle) moves to the next option: Light → Dark → Auto → Light.
                  onCycle={() => pickTheme(themeChoices[(themeChoices.findIndex((c) => c.value === themeChoice) + 1) % themeChoices.length].value)}
                  control={
                    <Tabs
                      appearance="pill-group"
                      behavior="toggle"
                      size="sm"
                      aria-label={t('settings.themeLabel')}
                      items={themeChoices.map((c) => ({ value: c.value, label: c.label, hideLabel: true, iconLeft: <Icon icon={c.icon} size={16} /> }))}
                      value={themeChoice}
                      className={styles.themeTabs}
                      onChange={pickTheme}
                    />
                  }
                />
              )}

              <SettingCard
                icon={msAccessibilityNew}
                label={t('settings.accessibility')}
                description={t('settings.accessibilityHint')}
                control={<Switch checked={on} onChange={(e) => toggle(e.target.checked)} />}
              />
            </Stack>
          </Inset>
        </div>
      </Screen>
    </div>
  )
}
```

### `src/flows/profile/sheets/AppearanceSheet.tsx`

```tsx
import { useId, useState } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Radio } from '@l3/components/Checkbox'
import { ListCell } from '@l3/components/ListCell'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import type { ThemeChoice } from '../data'

const choices: ThemeChoice[] = ['light', 'dark', 'auto']

/**
 * profile-06 · Appearance (version B, Zomato-style): a sheet with the three themes as radio rows — Light theme, Dark
 * theme, Use device theme — and Save preference. Nothing changes until Save; a backdrop tap or drag down cancels.
 */
export function AppearanceSheet({ current, onSave, onClose }: { current: ThemeChoice; onSave?: (choice: ThemeChoice) => void; onClose?: () => void }) {
  const id = useId()
  const [picked, setPicked] = useState<ThemeChoice>(current)
  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      header={<BottomSheetHeader headingId={id} heading={t('appearance.title')} />}
      footer={
        <ButtonGroup aria-label={t('appearance.title')}>
          <Button fullWidth onClick={() => onSave?.(picked)}>{t('appearance.save')}</Button>
        </ButtonGroup>
      }
    >
      <div role="radiogroup" aria-labelledby={id}>
        {choices.map((c) => (
          <ListCell
            key={c}
            as="label"
            label={t(`appearance.${c}`)}
            trailing={<Radio name={`${id}-theme`} checked={picked === c} onChange={() => setPicked(c)} />}
          />
        ))}
      </div>
    </Sheet>
  )
}
```

### `src/flows/profile/sheets/AutoTpslDoneSheet.tsx`

```tsx
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Icon } from '@l3/components/Icon'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Stack } from '@l3/components/Stack'
import { msCheckCircle } from '@l3/icons/material'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import { fmtOffset, type AutoTpslConfig } from '../data'

/**
 * profile-08 · Auto TP/SL Enabled — the live app's confirmation (auto_tpsl_success_bottom_sheet.dart) after a save with at
 * least one leg on: a summary of each leg that's on (trigger, and the limit on LMT), then Got it.
 */
export function AutoTpslDoneSheet({ config, onClose }: { config: AutoTpslConfig; onClose?: () => void }) {
  const id = useId()
  const { tp, sl } = config
  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      header={<BottomSheetHeader size="lg" headingId={id} heading={t('autoTpsl.enabled')} icon={<Icon icon={msCheckCircle} />} />}
      footer={
        <ButtonGroup aria-label={t('autoTpsl.enabled')}>
          <Button size="lg" fullWidth onClick={onClose}>{t('autoTpsl.gotIt')}</Button>
        </ButtonGroup>
      }
    >
      <Stack gap="08">
        {tp.enabled && (
          <KeyValueList variant="card">
            <KeyValueRow label={t('autoTpsl.triggersTpAt')} value={fmtOffset(tp.triggerValue, tp.type, '+')} tone="up" />
            {tp.execution === 'lmt' && tp.limitValue != null && (
              <KeyValueRow label={t('autoTpsl.tpLimit')} value={fmtOffset(tp.limitValue, tp.type, '+')} tone="up" />
            )}
          </KeyValueList>
        )}
        {sl.enabled && (
          <KeyValueList variant="card">
            <KeyValueRow label={t('autoTpsl.triggersSlAt')} value={fmtOffset(sl.triggerValue, sl.type, '−')} tone="down" />
            {sl.execution === 'lmt' && sl.limitValue != null && (
              <KeyValueRow label={t('autoTpsl.slLimit')} value={fmtOffset(sl.limitValue, sl.type, '−')} tone="down" />
            )}
            {sl.trailingEnabled && sl.trailingValue != null && (
              <KeyValueRow label={t('autoTpsl.trail')} value={fmtOffset(sl.trailingValue, sl.trailingType ?? 'points', '−').slice(1)} />
            )}
          </KeyValueList>
        )}
      </Stack>
    </Sheet>
  )
}
```

### `src/flows/profile/sheets/AutoTpslSheet.module.css`

```css
/* Set Auto TP/SL (AutoTpslSheet.tsx): one card per leg, as the US order pad's TP/SL sheet (B). */

/* No L3 Card gap or padding: the head and the collapsing body bring their own (with the gap, a closed card kept 8 under the head). */
.card.card { --card-border: inset 0 0 0 1px var(--l3-border-light); padding: 0; gap: 0; }

/* Head row: name (+ Mkt ⇄ LMT) and the Switch, a 48 tap row. The Switch's label lies over the row: closed, the whole row
   (the name lets taps through); open, just the Switch end, so Mkt ⇄ LMT keeps its tap. */
.head { position: relative; }
.headText { position: relative; z-index: 1; }
.head[data-off] .headText { pointer-events: none; }
.switchArea { position: absolute; inset-block: 0; right: 0; display: flex; align-items: center; justify-content: flex-end; padding-right: var(--l3-spacing-12); cursor: pointer; }
.head[data-off] .switchArea { left: 0; }
.head {
  display: flex; align-items: center; justify-content: space-between; gap: var(--l3-spacing-08);
  min-height: calc(var(--l3-size-24) + 2 * var(--l3-spacing-12)); padding: 0 var(--l3-spacing-12);
}
.name { font: var(--l3-text-label-14); color: var(--l3-content-primary); }
/* Mkt ⇄ LMT reads as tappable (discover blue), as in the live app. L3 gap: Select has only primary and subtle. */
.execution.execution { color: var(--l3-content-accent-discover-default); }

.body { display: flex; flex-direction: column; gap: 0; padding: 0 var(--l3-spacing-12); }
/* The trigger and limit rows sit together on the grey inner block (the live app's surface/secondary box). */
.rows { border-radius: var(--l3-radius-12); background: var(--l3-surface-secondary); }
.row { display: flex; align-items: center; justify-content: space-between; gap: var(--l3-spacing-08); min-height: var(--l3-size-tap-target); padding: var(--l3-spacing-04) var(--l3-spacing-12); }
.limitRow { border-top: 1px solid var(--l3-border-light); }
.label { font: var(--l3-text-label-14); color: var(--l3-content-secondary); }

/* On the grey block the Stepper's own grey pill disappears, so it's white there (the user's call, 24 Dec), with L3's
   default ± buttons. L3 gap: no on-grey Stepper. */
.rows .stepper.stepper[data-size] { background: var(--l3-surface-primary); }

.est { margin: 0; padding: var(--l3-spacing-12) 0; font: var(--l3-text-description-12); color: var(--l3-content-secondary); }
.up { font: var(--l3-text-label-12); color: var(--l3-content-accent-success-default); }
.down { font: var(--l3-text-label-12); color: var(--l3-content-accent-error-default); }
.error { margin: 0; padding: var(--l3-spacing-12) 0; font: var(--l3-text-label-12); color: var(--l3-content-accent-error-default); }

/* Trailing stop loss: a hairline above (the live app's dashed line), the Checkbox row, the trail stepper once ticked. */
.trail {
  display: flex; align-items: center; justify-content: space-between; gap: var(--l3-spacing-08);
  border-top: 1px dashed var(--l3-border-light); padding: var(--l3-spacing-12) 0;
}
.check { display: flex; align-items: center; gap: var(--l3-spacing-08); font: var(--l3-text-label-14); color: var(--l3-content-primary); cursor: pointer; }

/* Expand / collapse (the US TP/SL sheet's): the row track animates 0fr ⇄ 1fr, the inner box clips it. L3 gap: no
   Collapse part. */
.collapse { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows var(--l3-motion-duration-medium) var(--l3-motion-easing-standard), opacity var(--l3-motion-duration-short) var(--l3-motion-easing-standard); }
.collapse[data-open] { grid-template-rows: 1fr; opacity: 1; }
.collapseInner { min-height: 0; overflow: hidden; }
.fadeIn { animation: fadeIn var(--l3-motion-duration-medium) var(--l3-motion-easing-standard); }
@keyframes fadeIn { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .collapse, .fadeIn { transition: none; animation: none; } }

/* ATR picker (AtrPicker): the Small Stepper's pill — same 104 width, 4 padding, radius 08, white on the grey block —
   holding 1× · 2× · 3×. Each option is a Stepper button's size (20 tall, radius 04); the pick takes its discover-light
   fill and blue. L3 gap: Stepper has no options variant. */
.atr {
  box-sizing: border-box; display: inline-flex; gap: var(--l3-spacing-04);
  min-width: calc(var(--l3-size-96) + var(--l3-spacing-08)); padding: var(--l3-spacing-04);
  border-radius: var(--l3-radius-08); background: var(--l3-surface-primary);
}
.atr[data-invalid] { box-shadow: inset 0 0 0 1px var(--l3-border-accent-error-default); }
.atrOption {
  position: relative; flex: 1; height: var(--l3-size-20); margin: 0; padding: 0 var(--l3-spacing-04); border: 0; border-radius: var(--l3-radius-04);
  background: transparent; color: var(--l3-content-secondary); font: var(--l3-text-label-12); cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--l3-motion-duration-short) var(--l3-motion-easing-standard), color var(--l3-motion-duration-short) var(--l3-motion-easing-standard);
}
/* Tap area: the full tap target, as the Stepper's buttons. */
.atrOption::before { content: ''; position: absolute; inset: 50% auto auto 50%; width: 100%; height: var(--l3-size-tap-target); transform: translate(-50%, -50%); }
.atrOption[aria-checked='true'] { background: var(--l3-surface-accent-discover-light); color: var(--l3-content-accent-discover-default); }
.atrOption:focus-visible { outline: var(--l3-spacing-02) solid var(--l3-border-dark); outline-offset: var(--l3-spacing-02); }

/* The ⓘ after an ATR estimate: a 16 icon in the line, its tap area the full tap target. L3 gap: no inline info button. */
.est { display: flex; align-items: center; gap: var(--l3-spacing-04); }
.infoButton {
  position: relative; display: inline-grid; place-items: center; margin: 0; padding: 0; border: 0; background: none;
  color: var(--l3-content-secondary); cursor: pointer; -webkit-tap-highlight-color: transparent;
}
.infoButton::before { content: ''; position: absolute; inset: 50% auto auto 50%; width: var(--l3-size-tap-target); height: var(--l3-size-tap-target); transform: translate(-50%, -50%); }
.infoButton:focus-visible { outline: var(--l3-spacing-02) solid var(--l3-border-dark); outline-offset: var(--l3-spacing-02); border-radius: var(--l3-radius-04); }

/* "Why use ATR?" (the PM's text, 24 Dec, told visually): a line, the example as two grey tiles, two icon rows. */
.info p { margin: 0; font: var(--l3-text-description-14); color: var(--l3-content-secondary); }
.exampleLabel { font: var(--l3-text-label-12); color: var(--l3-content-secondary); }
.case { padding: var(--l3-spacing-12); border-radius: var(--l3-radius-12); background: var(--l3-surface-secondary); }
.caseMove { font: var(--l3-text-label-12); color: var(--l3-content-secondary); }
.caseSl { font: var(--l3-text-heading-16); color: var(--l3-content-primary); }
.pro, .con { color: var(--l3-content-primary); }
.info .pro p, .info .con p { font: var(--l3-text-label-14); color: var(--l3-content-primary); }
.pro > :first-child { color: var(--l3-content-accent-success-default); }
.con > :first-child { color: var(--l3-content-accent-warning-default); }

/* The trail stepper sits on the white card: no grey fill, a 1px border only (the user's call, 24 Dec). */
.trail .stepper.stepper[data-size] { background: transparent; box-shadow: inset 0 0 0 1px var(--l3-border-light); }
```

### `src/flows/profile/sheets/AutoTpslSheet.tsx`

```tsx
import { useEffect, useId, useState } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Card } from '@l3/components/Card'
import { Checkbox } from '@l3/components/Checkbox'
import { Grid } from '@l3/components/Grid'
import { Icon } from '@l3/components/Icon'
import { msCheckCircle, msError, msInfo } from '@l3/icons/material'
import { Select } from '@l3/components/Select'
import { Stack } from '@l3/components/Stack'
import { Stepper } from '@l3/components/Stepper'
import { Switch } from '@l3/components/Switch'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import { fmtOffset, type AutoTpslConfig, type AutoTpslLeg, type TpslUnit } from '../data'
import styles from './AutoTpslSheet.module.css'

type Side = 'tp' | 'sl'

/** Typed offsets keep up to 2 decimals; − / + move by 1 (the live app's stepper). */
const STEP = { step: 1, min: 0, max: 999999, autoCorrect: false } as const
/** ATR offsets are a pick of three multiples of the Average True Range (the user's call, 24 Dec). */
const ATR_MULTIPLES = [1.5, 2.5, 3.5] as const
const num = (unit: TpslUnit) => (v: number) => {
  const text = Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, '')
  return unit === 'percentage' ? `${text}%` : unit === 'atr' ? `${text}x` : text
}
/** Points → Percentage → ATR → Points. */
const NEXT_UNIT: Record<TpslUnit, TpslUnit> = { points: 'percentage', percentage: 'atr', atr: 'points' }
const UNIT_KEY = { points: 'autoTpsl.points', percentage: 'autoTpsl.percentage', atr: 'autoTpsl.atr' } as const satisfies Record<TpslUnit, string>

/** In offset terms the limit must sit at or beyond the trigger, on both legs (the live app's rule). */
export const limitError = (leg: AutoTpslLeg) =>
  leg.enabled && leg.execution === 'lmt' && (leg.limitValue ?? 0) > 0 && leg.triggerValue > 0 && (leg.limitValue ?? 0) < leg.triggerValue

/** A leg that's on needs a trigger above 0, and on LMT a limit above 0 that isn't less than the trigger. */
const legValid = (leg: AutoTpslLeg) =>
  !leg.enabled || (leg.triggerValue > 0 && (leg.execution === 'mkt' || (leg.limitValue ?? 0) > 0) && !limitError(leg))

/**
 * profile-07 · Set Auto TP/SL — the live app's sheet (lib/features/auto_tpsl/…/set_auto_tpsl_bottom_sheet.dart) in L3.
 * Default TP / SL offsets put on every new options order. Two cards, Auto TP and Auto SL, each with a Switch; on, a card
 * shows Mkt ⇄ LMT, Trigger at (Points ⇄ Percentage) with a stepper, the Limit on LMT (not less than the trigger), and
 * Est. Profit / Est. Loss in the chosen unit. Auto SL also has Trailing stop loss. Save stays off until every leg that's
 * on is complete; turning both off and saving clears it. Nothing is kept until Save; a backdrop tap or drag cancels.
 */
export function AutoTpslSheet({ config, onSave, onClose }: { config: AutoTpslConfig; onSave: (config: AutoTpslConfig) => void; onClose?: () => void }) {
  const id = useId()
  const [draft, setDraft] = useState(config)
  const [saving, setSaving] = useState(false)
  // "What is ATR?" replaces the sheet's content in place (the same sheet, so the draft stays); Got it comes back.
  const [atrInfo, setAtrInfo] = useState(false)
  const set = (side: Side) => (leg: AutoTpslLeg) => setDraft((d) => ({ ...d, [side]: leg }))
  const canSave = legValid(draft.tp) && legValid(draft.sl) && !saving

  // Save: the live app writes the whole config to user preferences, showing "Saving…" until it's stored.
  useEffect(() => {
    if (!saving) return
    const timer = window.setTimeout(() => onSave(draft), 700)
    return () => window.clearTimeout(timer)
  }, [saving, draft, onSave])

  if (atrInfo) {
    return (
      <Sheet
        labelledBy={`${id}-atr`}
        onClose={() => setAtrInfo(false)}
        header={<BottomSheetHeader headingId={`${id}-atr`} heading={t('autoTpsl.atrInfo.title')} onBack={() => setAtrInfo(false)} />}
        footer={
          <ButtonGroup aria-label={t('autoTpsl.atrInfo.title')}>
            <Button size="lg" fullWidth onClick={() => setAtrInfo(false)}>{t('autoTpsl.gotIt')}</Button>
          </ButtonGroup>
        }
      >
        {/* "Why use ATR?" — the PM's text (24 Dec) told visually: one line, the 2× ATR example as two tiles (a calm option,
            a swingy one: more move → further SL), then the trade-off as two icon rows. */}
        <Stack gap="16" className={styles.info}>
          <p>{t('autoTpsl.atrInfo.what')}</p>
          <Stack gap="08">
            <span className={styles.exampleLabel}>{t('autoTpsl.atrInfo.example')}</span>
            <Grid columns={2} gap="08">
              {(['case1', 'case2'] as const).map((c) => (
                <Stack key={c} gap="04" className={styles.case}>
                  <span className={styles.caseMove}>{t(`autoTpsl.atrInfo.${c}Move`)}</span>
                  <span className={styles.caseSl}>{t(`autoTpsl.atrInfo.${c}Sl`)}</span>
                  <span className={styles.caseMove}>{t(`autoTpsl.atrInfo.${c}Away`)}</span>
                </Stack>
              ))}
            </Grid>
          </Stack>
          <Stack gap="08">
            <Stack direction="horizontal" gap="08" align="center" className={styles.pro}>
              <Icon icon={msCheckCircle} size={16} />
              <p>{t('autoTpsl.atrInfo.pro')}</p>
            </Stack>
            <Stack direction="horizontal" gap="08" align="center" className={styles.con}>
              <Icon icon={msError} size={16} />
              <p>{t('autoTpsl.atrInfo.con')}</p>
            </Stack>
          </Stack>
        </Stack>
      </Sheet>
    )
  }

  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      header={<BottomSheetHeader headingId={id} heading={t('autoTpsl.title')} description={t('autoTpsl.description')} />}
      footer={
        <ButtonGroup aria-label={t('autoTpsl.title')}>
          <Button size="lg" fullWidth disabled={!canSave && !saving} loading={saving} onClick={() => setSaving(true)}>
            {saving ? t('autoTpsl.saving') : t('autoTpsl.save')}
          </Button>
        </ButtonGroup>
      }
    >
      <Stack gap="16">
        <Leg side="tp" leg={draft.tp} onChange={set('tp')} onAtrInfo={() => setAtrInfo(true)} />
        <Leg side="sl" leg={draft.sl} onChange={set('sl')} onAtrInfo={() => setAtrInfo(true)} />
      </Stack>
    </Sheet>
  )
}

/** One leg card: the name (+ Mkt ⇄ LMT once on) and the Switch, then the trigger, the limit, Est. and (SL) trailing. */
function Leg({ side, leg, onChange, onAtrInfo }: { side: Side; leg: AutoTpslLeg; onChange: (leg: AutoTpslLeg) => void; onAtrInfo: () => void }) {
  const name = t(side === 'tp' ? 'autoTpsl.tp' : 'autoTpsl.sl')
  const lmt = leg.execution === 'lmt'
  const unitName = t(UNIT_KEY[leg.type])
  const atr = leg.type === 'atr'
  // ATR always has one multiple picked: a value that isn't one of them (nothing set yet, or an older config) becomes the
  // first (1.5x), so the pill never shows with nothing selected. ATR has no limit (the user's call, 24 Dec: ATR sets only
  // the trigger), so an ATR leg is always Mkt.
  const offAtr = (v: number | undefined) => !(ATR_MULTIPLES as readonly number[]).includes(v ?? NaN)
  useEffect(() => {
    if (!atr) return
    const fixTrigger = offAtr(leg.triggerValue)
    if (fixTrigger || lmt) onChange({ ...leg, execution: 'mkt', limitValue: undefined, triggerValue: fixTrigger ? ATR_MULTIPLES[0] : leg.triggerValue })
  })
  const error = limitError(leg)
  // The level the exit rests at: the limit on LMT, the trigger on Mkt.
  const target = lmt ? (leg.limitValue ?? 0) : leg.triggerValue
  // Switching the unit starts that unit from 0 (offsets don't convert without a price); ATR from 1.5x, and on Mkt (no limit).
  const switchUnit = () => {
    const type = NEXT_UNIT[leg.type]
    if (type === 'atr') return onChange({ ...leg, type, execution: 'mkt', triggerValue: ATR_MULTIPLES[0], limitValue: undefined })
    onChange({ ...leg, type, triggerValue: 0, limitValue: lmt ? 0 : undefined })
  }

  return (
    <Card surface="primary" className={styles.card} aria-label={name}>
      {/* Closed, the whole card (= the head) is the Switch's label: a tap anywhere turns the leg on (the user's call, 24 Dec).
          Open, only the Switch toggles, so Mkt ⇄ LMT keeps its own tap. */}
      <div className={styles.head} data-off={!leg.enabled || undefined}>
        <Stack direction="horizontal" align="center" gap="08" className={styles.headText}>
          <span className={styles.name}>{name}</span>
          {/* ATR legs are always Mkt (no limit), so the Mkt ⇄ LMT switch shows only for Points and Percentage. */}
          {leg.enabled && !atr && (
            <Select
              size="sm"
              icon="swap"
              className={styles.execution}
              onClick={() => onChange({ ...leg, execution: lmt ? 'mkt' : 'lmt', limitValue: lmt ? undefined : 0 })}
              aria-label={t('autoTpsl.executionSwitch', { leg: name, execution: t(lmt ? 'autoTpsl.lmt' : 'autoTpsl.mkt') })}
            >
              {t(lmt ? 'autoTpsl.lmt' : 'autoTpsl.mkt')}
            </Select>
          )}
        </Stack>
        <label className={styles.switchArea}>
          <Switch size="sm" checked={leg.enabled} onChange={() => onChange({ ...leg, enabled: !leg.enabled })} aria-label={name} />
        </label>
      </div>

      {/* The body opens and closes with the Switch: the row track animates 0fr ⇄ 1fr (the US TP/SL sheet's collapse). */}
      <div className={styles.collapse} data-open={leg.enabled || undefined} inert={!leg.enabled}>
        <div className={styles.collapseInner}>
        <div className={styles.body}>
          <div className={styles.rows}>
            <div className={styles.row}>
              <Stack direction="horizontal" align="center" gap="08">
                <span className={styles.label}>{t('autoTpsl.triggerAt')}</span>
                <Select size="sm" icon="swap" subtle onClick={switchUnit} aria-label={t('autoTpsl.unitSwitch', { leg: name, unit: unitName })}>
                  {unitName}
                </Select>
              </Stack>
              {atr ? (
                <AtrPicker label={`${name} ${t('autoTpsl.triggerAt').toLowerCase()}`} value={leg.triggerValue} invalid={error} onChange={(v) => onChange({ ...leg, triggerValue: v })} />
              ) : (
              <Stepper
                size="sm"
                label={`${name} ${t('autoTpsl.triggerAt').toLowerCase()}`}
                value={leg.triggerValue}
                format={num(leg.type)}
                invalid={error}
                onChange={(v) => onChange({ ...leg, triggerValue: v })}
                className={styles.stepper}
                {...STEP}
              />
              )}
            </div>
            {/* Limit opens and closes with Mkt ⇄ LMT (the same collapse); never on ATR. */}
            <div className={styles.collapse} data-open={(lmt && !atr) || undefined} inert={!lmt || atr}>
              <div className={styles.collapseInner}>
              <div className={`${styles.row} ${styles.limitRow}`}>
                <span className={styles.label}>{t('autoTpsl.limit')}</span>
                <Stepper
                  size="sm"
                  label={`${name} ${t('autoTpsl.limit').toLowerCase()}`}
                  value={leg.limitValue ?? 0}
                  format={num(leg.type)}
                  invalid={error}
                  onChange={(v) => onChange({ ...leg, limitValue: v })}
                  className={styles.stepper}
                  {...STEP}
                />
              </div>
              </div>
            </div>
          </div>

          {error ? (
            <p className={styles.error} role="alert">{t('autoTpsl.limitError')}</p>
          ) : (
            <p className={styles.est}>
              {t(side === 'tp' ? 'autoTpsl.estProfit' : 'autoTpsl.estLoss')}{' '}
              <span className={side === 'tp' ? styles.up : styles.down}>{fmtOffset(target, leg.type, side === 'tp' ? '+' : '−')}</span>
              {/* ATR: an ⓘ after the value opens "What is ATR?". */}
              {atr && (
                <button type="button" className={styles.infoButton} onClick={onAtrInfo} aria-label={t('autoTpsl.atrInfo.title')} aria-haspopup="dialog">
                  <Icon icon={msInfo} size={16} />
                </button>
              )}
            </p>
          )}

          {/* Trailing stop loss: the SL leg only (product decision: no trailing on TP). */}
          {side === 'sl' && (
            <div className={styles.trail}>
              <label className={styles.check}>
                <Checkbox checked={!!leg.trailingEnabled} onChange={() => onChange({ ...leg, trailingEnabled: !leg.trailingEnabled, trailingValue: leg.trailingValue ?? 1 })} />
                {t('autoTpsl.trailing')}
              </label>
              {leg.trailingEnabled && (
                <Stepper
                  key="trail"
                  size="sm"
                  label={t('autoTpsl.trailBy')}
                  value={leg.trailingValue ?? 1}
                  format={num(leg.trailingType ?? 'points')}
                  onChange={(v) => onChange({ ...leg, trailingValue: v })}
                  className={`${styles.stepper} ${styles.fadeIn}`}
                  step={0.5}
                  min={0.5}
                  max={100}
                />
              )}
            </div>
          )}
        </div>
        </div>
      </div>
    </Card>
  )
}

/**
 * ATR: three multiples, 1.5x · 2.5x · 3.5x, picked in a Small Stepper's pill (the user's call, 24 Dec: "a variant of the
 * stepper", no − / + or number). A radio group: the pick wears the Stepper button's discover-light fill.
 * L3 gap: Stepper has no options variant.
 */
function AtrPicker({ label, value, invalid, onChange }: { label: string; value: number; invalid?: boolean; onChange: (value: number) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className={styles.atr} data-invalid={invalid || undefined}>
      {ATR_MULTIPLES.map((m) => (
        <button key={m} type="button" role="radio" aria-checked={value === m} className={styles.atrOption} onClick={() => onChange(m)}>
          {m}x
        </button>
      ))}
    </div>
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

### `src/shared/data/broker.ts`

```ts
// The broker behind the Lemonn app — shown wherever the app needs its regulatory line (Stocks home, Profile).

/** The broker's regulatory line, in full. */
export const disclosure =
  'The online broking and mutual fund execution services are provided by NU Investors Technologies Pvt. Ltd. | CIN U67200MH2021PTC364704 | SEBI Registration No. INZ000304837 | SEBI DP Registration No. IN-DP-712-2022 | SEBI Research Analyst Registration No. INH000016764 | NSE member code 90251.'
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

### `src/shared/textSize.ts`

```ts
// Large text (Settings → Accessibility): every text style 2px bigger across the app (src/local-tokens.css,
// html[data-text-size="large"]). Saved on this phone. In a real app: the app-wide text scale setting.
const KEY = 'lemonn-app-large-text'

const apply = (on: boolean) => {
  if (on) document.documentElement.dataset.textSize = 'large'
  else delete document.documentElement.dataset.textSize
}

export const largeText = {
  get: () => {
    try { return localStorage.getItem(KEY) === '1' } catch { return false }
  },
  set: (on: boolean) => {
    apply(on)
    try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY) } catch { /* storage off: this visit only */ }
  },
}

/** On app start: put back the saved choice. */
export const applySavedTextSize = () => apply(largeText.get())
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
