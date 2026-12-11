# Flow: Login (`login`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `c56598f` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

Welcome, mobile number + OTP, fingerprint, PIN and email — where the app starts.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/login · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/login.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|
| `login-01` | Welcome | [5436:7914](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7914) | `login-03`, `login-06` | Slides auto-advance every 3.5 s (dots jump). Continue with CoinSwitch signs in via CoinSwitch and skips the OTP. |
| `login-02` | Mobile number | [5436:7915](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7915) | `login-01`, `login-04` | Get OTP is off until 10 digits are typed. |
| `login-03` | Mobile number · typed | [5436:7915](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7915) | `login-01`, `login-04` |  |
| `login-04` | OTP | [5436:7916](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7916) | `login-03`, `login-06`, `login-05` | The 6th digit verifies on its own. In the prototype 000000 is a wrong code. |
| `login-05` | OTP · incorrect | [5436:7916](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7916) | `login-03`, `login-06`, `login-05` | Not in the live screenshots — the error state the screen needs. |
| `login-06` | Fingerprint unlock | [5436:7917](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7917) | `login-07` |  |
| `login-07` | Set PIN | [5436:7918](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7918) | `login-09` | New users set the PIN, then confirm it (the live app only had "Enter your PIN"). |
| `login-08` | Enter PIN · returning user | [5436:7918](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7918) | `stocks-01`, `login-04` | Opening the app again on this phone. Goes straight into the app. |
| `login-09` | Add email | [5436:7919](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7919) | `kyc-01` | All three choices lead to Account setup (typing the email isn’t drawn yet). |

## Spec (README.md)


> The spec for this flow. A developer should be able to build it on any platform (Flutter, iOS, web) from this file,
> the Figma links and the screens in this folder — without reading the rest of the repo.

- **Prototype:** https://lemonnade-design.github.io/lemonn-app-prototype/#/login · one screen: `#/login-01`
- **Figma:** [User flow – auth, account setup](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=2103-86)
  (screenshots of the live app, old design system — this flow redesigns them in L3)
- **Status:** ✅ · last updated 2026-10-16
- **Entry:** app launch (not signed in) · **Exit:** new user → Account setup (`kyc-01`); returning user → the app
  (Stocks)

### Screens

| Id | Screen | Figma | What it shows / when |
|---|---|---|---|
| `login-01` | Welcome | 5436:7914 | Brand hero, 3 auto-advancing slides (3.5 s), "Log in or sign up", "Continue with CoinSwitch", SEBI reg. no. |
| `login-02` | Mobile number | 5436:7915 | Empty field; Get OTP disabled |
| `login-03` | Mobile number · typed | 5436:7915 | 10 digits typed; Get OTP enabled |
| `login-04` | OTP | 5436:7916 | 6 boxes, "Sent to +91 …", Edit number, Resend after 45 s; 6th digit verifies automatically |
| `login-05` | OTP · incorrect | — | Error under the boxes ("Incorrect OTP. You have 2 attempts left."), Resend available |
| `login-06` | Fingerprint unlock | 5436:7917 | Offer biometric unlock — Turn on / Not now |
| `login-07` | Set PIN | 5436:7918 | New 4-digit PIN, then the same screen asks to confirm it |
| `login-08` | Enter PIN · returning user | 5436:7918 | Welcome back + name, PIN, Forgot PIN?, Use fingerprint |
| `login-09` | Add email | 5436:7919 | Continue with Google / Type my email instead / Skip |

### Navigation

```
login-01 ─Log in or sign up─▶ login-02/03 ─Get OTP─▶ login-04 ─6 digits ok─▶ login-06 ─either─▶ login-07 ─PIN confirmed─▶ login-09 ─any─▶ kyc-01
         └Continue with CoinSwitch (SSO, no OTP)──────────────────────────▶ login-06
                                          login-04 ─wrong code─▶ login-05 · Edit number ─▶ login-02
returning user on this phone: app launch ─▶ login-08 ─PIN / fingerprint─▶ app · Forgot PIN? ─▶ OTP (login-04)
```

### Data

From `src/shared/data/user.ts` (fictional sample user) and `data.ts`:
- `user.mobile` (10 digits, shown as `+91 98765 43210`), `user.name` (first name on the returning-user screen).
- `slides[]`: `{ icon, title, description }` — slide 1 is the live app's copy; slides 2–3 are placeholder copy.
- Rules: `OTP_LENGTH` 6, `PIN_LENGTH` 4, `RESEND_AFTER_S` 45, `SEBI_REG`.
- API: send OTP (mobile) → verify OTP (mobile, code) returns new / existing user; set PIN; register biometrics;
  save email (Google ID token or typed + verified).

### Components (L3 → any platform)

| Where | L3 component (Figma name) | Props / variant |
|---|---|---|
| Every screen | SystemStatusbar | (OS bar mock) |
| Welcome hero | BrandLogo ("L3 → Brand logo") | `brand="lemonn"`, 32 |
| Welcome slide art, biometrics, PIN, email | **Illustration slot** (`Spot`, src/shared/ui) | lg 96 disc + halo / md 64; replace with artwork |
| Welcome dock, biometrics, email | ButtonGroup ("L3: Button Dock") | vertical: primary on top, tertiary below |
| Continue with CoinSwitch | Button | `variant="tertiary"`, BrandLogo coinswitch icon left |
| Phone / OTP back + Help | Actionbar + ActionbarAction | `onBack`; Help = tertiary icon button (`help`) |
| Mobile number | TextField ("L3: input field & text Box") | label "Mobile number", value `+91 …`, numeric |
| OTP | OtpInput | `length={6}`, `edit` (Edit number), `action` (Resend in 0:45 → Resend OTP), `status="error"` |
| PIN | OtpInput | `length={4}`, `mask`, `action` = Forgot PIN? (returning) |
| Use fingerprint | Button | `variant="tertiary"`, Large, icon `fingerprint` |
| Email Skip | Button in Actionbar actions | `variant="ghost"`, `size="sm"` |
| Keypad | — | the phone's system number keyboard (not an app component) |
| Layout | Section · Stack (Figma auto-layout frames) | Form screens: Section `paddingBlock="24" paddingInline="16" gap="16"` under the Intro. Centred moments (fingerprint, email, welcome back): Stack `justify="center"` filling the body → Section 24 / 16, `gap="16" align="center"`. Welcome: hero Stack `align="center" gap="48"` (logo + tagline Stack `gap="08"`, then the art) on the brand panel; slide Section `padding="24" gap="24" align="center"` centred in the space below |

Headlines are Heading/24 (`--l3-text-heading-24`), supporting lines Description/14, secondary.

### Rules & behaviour

- Mobile: exactly 10 digits, India (+91) only. Get OTP is disabled until then.
- OTP: verifies on the 6th digit (no Verify button) and shows "Verifying…" with a small loader; wrong code → error
  state + attempts left; Resend unlocks after 45 s and restarts the timer; 3 wrong codes → back to the number (server
  rule).
- PIN: set, then confirm; mismatch clears both and shows "The PINs didn't match. Set it again." Weak PINs (1234,
  birth year) → hint, not a block.
- Biometrics: "Not now" just moves on; can be turned on later in Settings.
- Email: Google returns a verified email; typed emails need a verification link (not drawn).
- Returning user: PIN or fingerprint opens the app; Forgot PIN re-verifies by OTP, then Set PIN.

### Differences from Figma

- **Welcome:** the old blue gradient became a lime L3 brand panel. The carousel now has 3 slides with dots.
  The buttons are an L3 dock: the primary "Log in or sign up" on top, the tertiary "Continue with coinswitch" button below.
- **Phone:** the title says what to do ("Enter your mobile number"), and the old raw number becomes a labelled field.
  A Terms / Privacy line was added.
- **OTP:** the Verify OTP button was removed, because the code auto-verifies. The wrong-code state is new.
- **PIN:** the live app only had "Enter your PIN". New users now set and confirm one. Returning users get the welcome back
  screen with fingerprint.
- **Email:** the abstract blob artwork became an illustration slot, and "Type my email instead" was added. Skip moved
  into the top bar.
- Toasts and other states follow L3 rules: toasts float at the bottom.

### L3 gaps

- **Carousel indicator:** the dots are local (`components/Dots`), because L3 has no carousel or pagination component.
- **Illustrations:** L3 has none for onboarding, so `Spot` slots stand in.
- **Google sign-in mark:** the official "G" mark is needed for the Google button; a mail icon stands in.

### Changelog

- 2026-10-22 — Designer edits (canvas): Welcome's CoinSwitch button is Tertiary, reads "Continue with coinswitch"; the white slide panel rounds only its top corners.
- 2026-10-21 — layout moved from CSS-module classes to the L3 layout blocks (Section, Stack); nothing moved (measured at 392).

- 2026-10-16 — raised-button experiment; keypad fields never open the phone's keyboard (the drawn keypad is the keyboard).

- 2026-10-16 — first version (9 screens).


## Source — this flow

### `src/flows/login/components/Dots.module.css`

```css
/* Carousel position: small dots, the current one a wider pill (L3 gap: no carousel indicator yet). */
.dots {
  display: flex;
  justify-content: center;
  gap: var(--l3-spacing-06);
}

.dot {
  position: relative;
  width: var(--l3-size-08);
  height: var(--l3-size-08);
  padding: 0;
  border: 0;
  border-radius: var(--l3-radius-full);
  background: var(--l3-border-intense);
  cursor: pointer;
  transition: width var(--l3-motion-duration-short) var(--l3-motion-easing-standard);
}

/* 48 × 48 touch area, invisible. */
.dot::after {
  content: '';
  position: absolute;
  inset: calc((var(--l3-size-08) - var(--l3-size-tap-target)) / 2) calc(-1 * var(--l3-spacing-04));
}

.dot[aria-current='true'] {
  width: var(--l3-size-24);
  background: var(--l3-content-primary);
}

@media (prefers-reduced-motion: reduce) {
  .dot {
    transition: none;
  }
}
```

### `src/flows/login/components/Dots.tsx`

```tsx
import { t } from '../copy'
import styles from './Dots.module.css'

/** Carousel position dots (local: L3 has no carousel indicator — listed as an L3 gap). */
export function Dots({ count, index, onPick }: { count: number; index: number; onPick?: (i: number) => void }) {
  return (
    <div className={styles.dots} role="group" aria-label={t('dots.label')}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" className={styles.dot} aria-current={i === index} aria-label={t('dots.slide', { n: i + 1, count })} onClick={() => onPick?.(i)} />
      ))}
    </div>
  )
}
```

### `src/flows/login/copy.json`

```json
{
  "welcome.tagline": "Stock trading made simple",
  "welcome.slide1.title": "Analyst ratings",
  "welcome.slide1.description": "Expert ratings on which stocks to buy and sell",
  "welcome.slide2.title": "Stocks, F&O and mutual funds",
  "welcome.slide2.description": "Everything you invest in, in one app",
  "welcome.slide3.title": "Trade with guardrails",
  "welcome.slide3.description": "Stop-loss, take-profit and P&L protection built in",
  "welcome.actionsLabel": "Get started",
  "welcome.login": "Login with Phone Number",
  "welcome.coinswitch": "Login with coinswitch",
  "welcome.sebi": "SEBI Reg. No. {reg}",
  "dots.label": "Slides",
  "dots.slide": "Slide {n} of {count}",
  "phone.help": "Help",
  "phone.actionsLabel": "Continue",
  "phone.submit": "Get OTP",
  "phone.title": "Enter your mobile number",
  "phone.description": "We’ll send a 6-digit code to verify it",
  "phone.label": "Mobile number",
  "phone.placeholder": "+91 10-digit number",
  "phone.legalBefore": "By continuing, you agree to our",
  "phone.terms": "Terms",
  "phone.legalAnd": "and",
  "phone.privacy": "Privacy policy",
  "phone.legalAfter": ".",
  "otp.title": "Verify your number",
  "otp.description": "Enter the 6-digit code we sent you by SMS",
  "otp.label": "OTP",
  "otp.verifying": "Verifying…",
  "otp.wrong": "Incorrect OTP. You have 2 attempts left.",
  "otp.sent": "Sent to +91 {phone}",
  "otp.edit": "Edit number",
  "otp.resendIn": "Resend in 0:{seconds}",
  "otp.resend": "Resend OTP",
  "biometrics.actionsLabel": "Biometric unlock",
  "biometrics.allow": "Turn on fingerprint unlock",
  "biometrics.skip": "Not now",
  "biometrics.title": "Unlock Lemonn with your fingerprint",
  "biometrics.description": "Faster than typing your PIN, and only you can open the app. You can change this anytime in Settings.",
  "pin.createTitle": "Set a 4-digit PIN",
  "pin.createDescription": "You’ll use it to open the app and approve orders",
  "pin.confirmTitle": "Confirm your PIN",
  "pin.confirmDescription": "Type the same PIN again",
  "pin.newLabel": "New PIN",
  "pin.confirmLabel": "Confirm PIN",
  "pin.mismatch": "The PINs didn’t match. Set it again.",
  "pin.hint": "Avoid 1234 or your birth year",
  "pin.welcome": "Welcome back, {name}",
  "pin.enterDescription": "Enter your 4-digit PIN",
  "pin.label": "PIN",
  "pin.forgot": "Forgot PIN?",
  "pin.fingerprint": "Use fingerprint",
  "email.skip": "Skip",
  "email.actionsLabel": "Add email",
  "email.google": "Continue with Google",
  "email.manual": "Type my email instead",
  "email.title": "Add your email",
  "email.description": "We’ll send your contract notes, statements and account alerts here. It also speeds up your KYC."
}
```

### `src/flows/login/copy.ts`

```ts
import { makeCopy } from '../../shared/copy'
import copy from './copy.json'

/** Every user-facing string of Login is in copy.json: t('otp.title'), t('pin.welcome', { name }). */
export const t = makeCopy('login', copy)
```

### `src/flows/login/data.ts`

```ts
import { msCandlestickChart, msQueryStats, msShield } from '@l3/icons/material'

/** Welcome carousel art; the slide texts are copy.json welcome.slide<N>.* (slide 1 is the live app's; 2–3 are placeholder copy until product confirms). */
export type Slide = { id: 'slide1' | 'slide2' | 'slide3'; icon: string }

export const slides: Slide[] = [
  { id: 'slide1', icon: msQueryStats },
  { id: 'slide2', icon: msCandlestickChart },
  { id: 'slide3', icon: msShield },
]

/** Login rules. */
export const OTP_LENGTH = 6
export const PIN_LENGTH = 4
export const RESEND_AFTER_S = 45
/** Any other code is "incorrect" in the prototype; the real check is the server's. */
export const PROTOTYPE_WRONG_OTP = '000000'
export const SEBI_REG = 'INZ000304837'
```

### `src/flows/login/index.tsx`

```tsx
import type { Flow } from '../types'
import { Biometrics } from './screens/Biometrics'
import { Email } from './screens/Email'
import { Otp } from './screens/Otp'
import { Phone } from './screens/Phone'
import { CreatePin, EnterPin } from './screens/Pin'
import { Welcome } from './screens/Welcome'

/**
 * Login — the app's first screens: welcome → mobile number → OTP → fingerprint → PIN → email, then Account setup.
 * Returning users on a known phone go straight to their PIN (login-08). Figma: live screenshots, section 2103:86.
 */
export const login: Flow = {
  id: 'login',
  title: 'Login',
  description: 'Welcome, mobile number + OTP, fingerprint, PIN and email — where the app starts.',
  figmaFile: 'sG24GPizTdwbMBxLm0IpTA',
  screens: [
    {
      id: 'login-01', name: 'Welcome', figma: '5436:7914',
      note: 'Slides auto-advance every 3.5 s (dots jump). Continue with CoinSwitch signs in via CoinSwitch and skips the OTP.',
      render: (go) => <Welcome onLogin={() => go('login-03')} onCoinSwitch={() => go('login-06')} />,
    },
    {
      id: 'login-02', name: 'Mobile number', figma: '5436:7915',
      note: 'Get OTP is off until 10 digits are typed.',
      render: (go) => <Phone onBack={() => go('login-01')} onSubmit={() => go('login-04')} />,
    },
    {
      id: 'login-03', name: 'Mobile number · typed', figma: '5436:7915',
      render: (go) => <Phone initial="9876543210" onBack={() => go('login-01')} onSubmit={() => go('login-04')} />,
    },
    {
      id: 'login-04', name: 'OTP', figma: '5436:7916',
      note: 'The 6th digit verifies on its own. In the prototype 000000 is a wrong code.',
      render: (go) => <Otp initial="48" onBack={() => go('login-03')} onEdit={() => go('login-03')} onVerified={() => go('login-06')} onWrong={() => go('login-05')} />,
    },
    {
      id: 'login-05', name: 'OTP · incorrect', figma: '5436:7916',
      note: 'Not in the live screenshots — the error state the screen needs.',
      render: (go) => <Otp initial="000000" wrong resendIn={0} onBack={() => go('login-03')} onEdit={() => go('login-03')} onVerified={() => go('login-06')} onWrong={() => go('login-05')} />,
    },
    {
      id: 'login-06', name: 'Fingerprint unlock', figma: '5436:7917',
      render: (go) => <Biometrics onAllow={() => go('login-07')} onSkip={() => go('login-07')} />,
    },
    {
      id: 'login-07', name: 'Set PIN', figma: '5436:7918',
      note: 'New users set the PIN, then confirm it (the live app only had "Enter your PIN").',
      render: (go) => <CreatePin initial="12" onDone={() => go('login-09')} />,
    },
    {
      id: 'login-08', name: 'Enter PIN · returning user', figma: '5436:7918',
      note: 'Opening the app again on this phone. Goes straight into the app.',
      render: (go) => <EnterPin initial="1" onUnlocked={() => go('stocks-01')} onForgot={() => go('login-04')} />,
    },
    {
      id: 'login-09', name: 'Add email', figma: '5436:7919',
      note: 'All three choices lead to Account setup (typing the email isn’t drawn yet).',
      render: (go) => <Email onGoogle={() => go('kyc-01')} onManual={() => go('kyc-01')} onSkip={() => go('kyc-01')} />,
    },
  ],
}
```

### `src/flows/login/screens/Biometrics.tsx`

```tsx
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msFingerprint } from '@l3/icons/material'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import styles from './Form.module.css'
import { t } from '../copy'

/** login-06 · Offer fingerprint / face unlock right after the number is verified. Either choice moves on to the PIN. */
export function Biometrics({ onAllow, onSkip }: { onAllow?: () => void; onSkip?: () => void }) {
  return (
    <Screen
      bottom={
        <ButtonGroup aria-label={t('biometrics.actionsLabel')}>
          <Button onClick={onAllow}>{t('biometrics.allow')}</Button>
          <Button variant="secondary" onClick={onSkip}>{t('biometrics.skip')}</Button>
        </ButtonGroup>
      }
    >
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="16" align="center">
          <Intro
            align="center"
            art={<Spot icon={msFingerprint} tone="brand" />}
            title={t('biometrics.title')}
            description={t('biometrics.description')}
          />
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/login/screens/Email.tsx`

```tsx
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Icon } from '@l3/components/Icon'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msMail } from '@l3/icons/material'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import styles from './Form.module.css'
import { t } from '../copy'

/**
 * login-09 · Email (new users). Google fills and verifies it in one tap; typing it is the fallback.
 * Skippable — but KYC needs it later, so the next flow asks again if skipped.
 * Artwork gap: the Google button needs the official Google "G" mark (brand rules) — a mail icon stands in.
 */
export function Email({ onGoogle, onManual, onSkip }: { onGoogle?: () => void; onManual?: () => void; onSkip?: () => void }) {
  return (
    <Screen
      top={<Actionbar actions={<Button variant="ghost" size="sm" onClick={onSkip}>{t('email.skip')}</Button>} />}
      bottom={
        <ButtonGroup aria-label={t('email.actionsLabel')}>
          <Button iconLeft={<Icon icon={msMail} />} onClick={onGoogle}>{t('email.google')}</Button>
          <Button variant="secondary" onClick={onManual}>{t('email.manual')}</Button>
        </ButtonGroup>
      }
    >
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="16" align="center">
          <Intro
            align="center"
            art={<Spot icon={msMail} tone="discover" />}
            title={t('email.title')}
            description={t('email.description')}
          />
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/login/screens/Form.module.css`

```css
/* Login screens: layout is L3 Section / Stack; only text styles and what those blocks don't cover live here. */

.fine {
  margin: 0;
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

.link {
  color: var(--l3-content-accent-discover-default);
  font: var(--l3-text-label-12);
  text-decoration: none;
}

/* The centred moments (biometrics, email, welcome back): the Stack fills the body so justify="center" centres the
   Section vertically. */
.fill {
  flex: 1;
}
```

### `src/flows/login/screens/Otp.tsx`

```tsx
import { useEffect, useState } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Loader } from '@l3/components/Loader'
import { OtpInput } from '@l3/components/OtpInput'
import { Section } from '@l3/components/Section'
import { usePreview } from '../../../shared/prototype'
import { user } from '../../../shared/data/user'
import { phone } from '../../../shared/data/format'
import { Intro } from '../../../shared/ui/Intro'
import { Keyboard, typeKey, useKeypadFocus } from '../../../shared/ui/Keyboard'
import { Screen } from '../../../shared/ui/Screen'
import { OTP_LENGTH, PROTOTYPE_WRONG_OTP, RESEND_AFTER_S } from '../data'
import styles from './Form.module.css'
import { t as copy } from '../copy'

type Props = {
  initial?: string
  /** login-05: the code was wrong. */
  wrong?: boolean
  /** Seconds left before "Resend" turns on. */
  resendIn?: number
  onBack?: () => void
  onEdit?: () => void
  onVerified?: () => void
  onWrong?: () => void
}

/**
 * login-04 / 05 · OTP. No Verify button: the 6th digit verifies on its own ("Verifying…" under the boxes).
 * Wrong code → error under the boxes, Resend available. Resend unlocks after 45 s. "Edit" goes back to the number.
 */
export function Otp({ initial = '', wrong = false, resendIn = RESEND_AFTER_S, onBack, onEdit, onVerified, onWrong }: Props) {
  const { interactive } = usePreview()
  const [code, setCode] = useState(initial)
  const [left, setLeft] = useState(resendIn)
  const [verifying, setVerifying] = useState(false)
  const boxes = useKeypadFocus(code, OTP_LENGTH, interactive && !verifying)

  useEffect(() => {
    if (!interactive || left <= 0) return
    const t = window.setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(t)
  }, [interactive, left])

  const complete = (value: string) => {
    if (!interactive || verifying) return
    setVerifying(true)
    window.setTimeout(() => (value === PROTOTYPE_WRONG_OTP ? onWrong : onVerified)?.(), 900)
  }
  const onKey = (k: string) => {
    if (verifying) return
    const next = typeKey(code, k, OTP_LENGTH)
    setCode(next)
    if (next.length === OTP_LENGTH && next !== code) complete(next)
  }

  const helper = verifying
    ? <span className={styles.fine}><Loader size="sm" label={null} /> {copy('otp.verifying')}</span>
    : wrong ? copy('otp.wrong') : copy('otp.sent', { phone: phone(user.mobile) })

  return (
    <Screen top={<Actionbar onBack={onBack} />} bottom={<Keyboard onKey={onKey} />}>
      <Intro title={copy('otp.title')} description={copy('otp.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="16" ref={boxes}>
        <OtpInput
          autoFocus
          mask
          length={OTP_LENGTH}
          label={copy('otp.label')}
          value={code}
          onChange={setCode}
          onComplete={complete}
          status={wrong && !verifying ? 'error' : undefined}
          helperText={helper}
          edit={{ label: copy('otp.edit'), onClick: () => onEdit?.() }}
          action={{ label: left > 0 ? copy('otp.resendIn', { seconds: String(left).padStart(2, '0') }) : copy('otp.resend'), disabled: left > 0, onClick: () => setLeft(RESEND_AFTER_S) }}
          disabled={verifying}
        />
      </Section>
    </Screen>
  )
}
```

### `src/flows/login/screens/Phone.tsx`

```tsx
import { useState } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Section } from '@l3/components/Section'
import { TextField } from '@l3/components/TextField'
import { msHelp } from '@l3/icons/material'
import { phone } from '../../../shared/data/format'
import { usePreview } from '../../../shared/prototype'
import { Intro } from '../../../shared/ui/Intro'
import { Keyboard, keypadFieldProps, typeKey } from '../../../shared/ui/Keyboard'
import { Screen } from '../../../shared/ui/Screen'
import styles from './Form.module.css'
import { t } from '../copy'
import { TopBarAction } from '../../../shared/ui/TopBarAction'

/**
 * login-02 / 03 · Mobile number. The number keypad types into the field; "Get OTP" turns on at 10 digits.
 * Indian numbers only (+91 is fixed). The field is focused (Typing state) while the keypad is up.
 * Real app: a number input with the system keypad.
 */
export function Phone({ initial = '', onBack, onSubmit }: { initial?: string; onBack?: () => void; onSubmit?: (mobile: string) => void }) {
  const { interactive } = usePreview()
  const [digits, setDigits] = useState(initial)
  const ready = digits.length === 10
  return (
    <Screen
      top={<Actionbar onBack={onBack} actions={<TopBarAction icon={msHelp} label={t('phone.help')} onClick={() => {}} />} />}
      bottom={
        <>
          <ButtonGroup aria-label={t('phone.actionsLabel')}>
            <Button variant="brand" disabled={!ready} onClick={() => onSubmit?.(digits)}>{t('phone.submit')}</Button>
          </ButtonGroup>
          <Keyboard onKey={(k) => setDigits((d) => typeKey(d, k, 10))} />
        </>
      }
    >
      <Intro title={t('phone.title')} description={t('phone.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="16">
        <TextField
          label={t('phone.label')}
          value={digits ? `+91 ${phone(digits)}` : ''}
          placeholder={t('phone.placeholder')}
          // The keypad is open, so the field is focused: L3's Typing state. Real app: inputMode "numeric" opens the
          // system number keyboard; here the drawn keypad is that keyboard, so the phone's own never opens.
          {...keypadFieldProps()}
          autoComplete="tel-national"
          autoFocus={interactive}
          onChange={(e) => setDigits(e.target.value.replace(/^\+91/, '').replace(/\D/g, '').slice(0, 10))}
        />
        <p className={styles.fine}>
          {t('phone.legalBefore')} <a className={styles.link} href="#terms">{t('phone.terms')}</a> {t('phone.legalAnd')}{' '}
          <a className={styles.link} href="#privacy">{t('phone.privacy')}</a>{t('phone.legalAfter')}
        </p>
      </Section>
    </Screen>
  )
}
```

### `src/flows/login/screens/Pin.tsx`

```tsx
import { useState } from 'react'
import { BrandLogo } from '@l3/components/BrandLogo'
import { Button } from '@l3/components/Button'
import { Icon } from '@l3/components/Icon'
import { OtpInput } from '@l3/components/OtpInput'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msFingerprint, msPassword } from '@l3/icons/material'
import { usePreview } from '../../../shared/prototype'
import { user } from '../../../shared/data/user'
import { Intro } from '../../../shared/ui/Intro'
import { Keyboard, typeKey, useKeypadFocus } from '../../../shared/ui/Keyboard'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import { PIN_LENGTH } from '../data'
import styles from './Form.module.css'
import { t } from '../copy'

/**
 * login-07 · New user: set a 4-digit PIN, then type it again to confirm (a mismatch clears it and says so).
 * The PIN unlocks the app and approves orders.
 */
export function CreatePin({ initial = '', onDone }: { initial?: string; onDone?: () => void }) {
  const { interactive } = usePreview()
  const [first, setFirst] = useState<string | null>(null)
  const [pin, setPin] = useState(initial)
  const [mismatch, setMismatch] = useState(false)
  const boxes = useKeypadFocus(pin, PIN_LENGTH, interactive)

  const onKey = (k: string) => {
    const next = typeKey(pin, k, PIN_LENGTH)
    setPin(next)
    if (!interactive || next.length < PIN_LENGTH || next === pin) return
    window.setTimeout(() => {
      if (first === null) { setFirst(next); setPin(''); setMismatch(false) }
      else if (next === first) onDone?.()
      else { setFirst(null); setPin(''); setMismatch(true) }
    }, 250)
  }

  const confirming = first !== null
  return (
    <Screen bottom={<Keyboard onKey={onKey} />}>
      <Intro
        art={<Spot icon={msPassword} tone="brand" size="md" />}
        title={confirming ? t('pin.confirmTitle') : t('pin.createTitle')}
        description={confirming ? t('pin.confirmDescription') : t('pin.createDescription')}
      />
      <Section paddingBlock="24" paddingInline="16" gap="16" ref={boxes}>
        <OtpInput
          length={PIN_LENGTH}
          mask
          label={confirming ? t('pin.confirmLabel') : t('pin.newLabel')}
          value={pin}
          onChange={setPin}
          status={mismatch ? 'error' : undefined}
          helperText={mismatch ? t('pin.mismatch') : t('pin.hint')}
        />
      </Section>
    </Screen>
  )
}

/**
 * login-08 · Returning user (already registered on this phone): unlock with the PIN or fingerprint. 
 * "Forgot PIN?" re-verifies by OTP (not drawn here).
 */
export function EnterPin({ initial = '', onUnlocked, onForgot }: { initial?: string; onUnlocked?: () => void; onForgot?: () => void }) {
  const { interactive } = usePreview()
  const [pin, setPin] = useState(initial)
  const boxes = useKeypadFocus(pin, PIN_LENGTH, interactive)
  const onKey = (k: string) => {
    const next = typeKey(pin, k, PIN_LENGTH)
    setPin(next)
    if (interactive && next.length === PIN_LENGTH && next !== pin) window.setTimeout(() => onUnlocked?.(), 300)
  }
  return (
    <Screen bottom={<Keyboard onKey={onKey} />}>
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="16" align="center" ref={boxes}>
          <BrandLogo brand="lemonn" variant="icon" size={48} decorative />
          <Intro align="center" title={t('pin.welcome', { name: user.name.split(' ')[0] })} description={t('pin.enterDescription')} />
          <OtpInput
            length={PIN_LENGTH}
            mask
            label={t('pin.label')}
            value={pin}
            onChange={setPin}
            action={{ label: t('pin.forgot'), onClick: () => onForgot?.() }}
          />
          <Button variant="tertiary" iconLeft={<Icon icon={msFingerprint} />} onClick={onUnlocked}>{t('pin.fingerprint')}</Button>
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/login/screens/Welcome.module.css`

```css
/*
 * Welcome: a lime hero panel (logo + promise + the slide's art), the slide's message, dots; the dock below. Layout is
 * L3 Stack / Section; what those blocks don't cover lives here.
 */
.page {
  flex: 1;
}

/* Section can't do this panel: 32 above but 40 below, only the bottom corners rounded, and the brand tint. */
.hero {
  padding: var(--l3-spacing-32) var(--l3-spacing-16) var(--l3-spacing-40);
  border-radius: 0 0 var(--l3-radius-32) var(--l3-radius-32);
  background: var(--l3-surface-accent-brand-light);
}

.tagline {
  margin: 0;
  font: var(--l3-text-label-14);
  color: var(--l3-content-secondary);
}

/* The slide's message fills the space under the hero; the Stack's justify="center" centres it there. */
.fill {
  flex: 1;
}

.slide {
  text-align: center;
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

.legal {
  margin: 0;
  padding: 0 var(--l3-spacing-16) var(--l3-spacing-16);
  font: var(--l3-text-description-10);
  color: var(--l3-content-tertiary);
  text-align: center;
  background: var(--l3-surface-primary);
}
```

### `src/flows/login/screens/Welcome.tsx`

```tsx
import { useEffect, useState } from 'react'
import { BrandLogo } from '@l3/components/BrandLogo'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { usePreview } from '../../../shared/prototype'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import { Dots } from '../components/Dots'
import { t as copy } from '../copy'
import { SEBI_REG, slides } from '../data'
import styles from './Welcome.module.css'

/** login-01 · First screen of the app: what Lemonn is (3 slides, auto-advancing), then sign in. */
export function Welcome({ onLogin, onCoinSwitch }: { onLogin?: () => void; onCoinSwitch?: () => void }) {
  const { interactive } = usePreview()
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!interactive) return
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 3500)
    return () => window.clearInterval(t)
  }, [interactive])
  const slide = slides[index]

  return (
    <Screen
      bottom={
        <>
          <ButtonGroup aria-label={copy('welcome.actionsLabel')}>
            <Button variant="brand" onClick={onLogin}>{copy('welcome.login')}</Button>
            <Button variant="tertiary" iconLeft={<BrandLogo brand="coinswitch" variant="icon" size={24} decorative />} onClick={onCoinSwitch}>
              {copy('welcome.coinswitch')}
            </Button>
          </ButtonGroup>
          <p className={styles.legal} data-surface="primary">{copy('welcome.sebi', { reg: SEBI_REG })}</p>
        </>
      }
    >
      <Stack style={{ background: 'var(--l3-surface-accent-brand-light)' }} className={styles.page}>
        <Stack style={{ borderRadius: 'var(--l3-radius-00)' }} align="center" gap="48" className={styles.hero} data-status-surface="brand">
          <Stack style={{ borderRadius: 'var(--l3-radius-00)' }} align="center" gap="08">
            <BrandLogo brand="lemonn" size={32} />
            <p className={styles.tagline}>{copy('welcome.tagline')}</p>
          </Stack>
          <Spot icon={slide.icon} tone="plain" />
        </Stack>
        <Stack style={{ borderTopLeftRadius: 'var(--l3-radius-24)', borderTopRightRadius: 'var(--l3-radius-24)', background: 'var(--l3-surface-primary)' }} justify="center" className={styles.fill}>
          <Section padding="24" gap="24" align="center" className={styles.slide}>
            <div aria-live="polite">
              <h1 className={styles.title}>{copy(`welcome.${slide.id}.title`)}</h1>
              <p className={styles.description}>{copy(`welcome.${slide.id}.description`)}</p>
            </div>
            <Dots count={slides.length} index={index} onPick={setIndex} />
          </Section>
        </Stack>
      </Stack>
    </Screen>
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
```

### `src/shared/ui/Intro.tsx`

```tsx
import type { ReactNode } from 'react'
import styles from './Intro.module.css'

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
  return (
    <header className={styles.intro} data-align={align}>
      {art && <div className={styles.art}>{art}</div>}
      <h1 className={styles.title}>{title}</h1>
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
    <div className={styles.keyboard} role="group" aria-label="Number keypad" data-surface="default">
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

### `src/shared/ui/TopBarAction.module.css`

```css
/* Home's round top-bar button (stocks TopBar .wallet): 38 circle, border/light edge, no shadow. L3 gap: see TopBarAction.tsx. */
.action.action {
  --btn-radius: var(--l3-radius-full);
  --btn-border: var(--l3-border-light);
  --btn-icon-size: var(--l3-icon-size-20);
  width: var(--app-stocks-topbar-control);
  height: var(--app-stocks-topbar-control);
  padding: 0;
}

/* A toggled action (pressed) takes border-dark, like any selected bordered control (as L3's ActionbarAction). */
.action.action[aria-pressed='true'] {
  --btn-border: var(--l3-border-dark);
}
```

### `src/shared/ui/TopBarAction.tsx`

```tsx
import { Button } from '@l3/components/Button'
import { Icon } from '@l3/components/Icon'
import { Stack } from '@l3/components/Stack'
import { msSearch } from '@l3/icons/material'
import walletSvg from './assets/top-bar/wallet.svg'
import styles from './TopBarAction.module.css'

/** The top bar's wallet icon (30 Nov, the user's own SVG, in place of Material's account_balance_wallet). Masked, so it
 * takes the button's colour. Every top-bar wallet button uses it. */
export const walletIcon = walletSvg

/**
 * The app's icon button in a top bar (Actionbar `actions`): the same round button as Home's top bar — a 38 circle with
 * a 1px border/light edge, a 20 icon and no shadow — so every page's top-bar icons match.
 * It's L3's Tertiary Small button with three local changes (L3 gap: ActionbarAction is a 32 rounded square with
 * the tertiary border and a soft raise, no round option): fully round, border/light, raised none.
 * Icon-only actions with no box keep L3's `ActionbarAction variant="ghost"`.
 */
export function TopBarAction({ icon, label, onClick, pressed }: { icon: string; label: string; onClick: () => void; pressed?: boolean }) {
  return (
    <Button
      size="sm"
      variant="tertiary"
      raised="none"
      className={styles.action}
      iconLeft={<Icon icon={icon} size={20} />}
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
    />
  )
}

/**
 * The top bar's search and wallet, in this order, 8 apart — the same pair on every navbar tab (Stocks home, Market,
 * Portfolio, Mutual Fund), so nothing moves when you switch tabs. Copy it as is; don't redraw it per screen.
 */
export function SearchWalletActions({ searchLabel, walletLabel, onSearch, onWallet }: { searchLabel: string; walletLabel: string; onSearch: () => void; onWallet: () => void }) {
  return (
    <Stack direction="horizontal" align="center" gap="08">
      <TopBarAction icon={msSearch} label={searchLabel} onClick={onSearch} />
      <TopBarAction icon={walletIcon} label={walletLabel} onClick={onWallet} />
    </Stack>
  )
}
```

### `src/shared/ui/assets/top-bar/wallet.svg`

```tsx
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.0006 13.5C18.0006 13.7967 17.9127 14.0867 17.7478 14.3334C17.583 14.58 17.3487 14.7723 17.0747 14.8858C16.8006 14.9994 16.499 15.0291 16.208 14.9712C15.917 14.9133 15.6497 14.7704 15.44 14.5607C15.2302 14.3509 15.0873 14.0836 15.0295 13.7926C14.9716 13.5017 15.0013 13.2001 15.1148 12.926C15.2283 12.6519 15.4206 12.4176 15.6673 12.2528C15.9139 12.088 16.204 12 16.5006 12C16.8985 12 17.28 12.158 17.5613 12.4393C17.8426 12.7206 18.0006 13.1022 18.0006 13.5ZM21.7506 10.125V17.625C21.7506 18.4206 21.4346 19.1837 20.872 19.7463C20.3093 20.3089 19.5463 20.625 18.7506 20.625H5.25063C4.45498 20.625 3.69192 20.3089 3.12931 19.7463C2.5667 19.1837 2.25063 18.4206 2.25063 17.625V6.46125C2.23909 6.06009 2.30816 5.66069 2.45375 5.2867C2.59934 4.9127 2.81849 4.57173 3.09822 4.28395C3.37796 3.99618 3.71259 3.76745 4.0823 3.61132C4.45202 3.45519 4.8493 3.37483 5.25063 3.375H17.6256C17.924 3.375 18.2101 3.49353 18.4211 3.70451C18.6321 3.91548 18.7506 4.20163 18.7506 4.5C18.7506 4.79837 18.6321 5.08452 18.4211 5.2955C18.2101 5.50647 17.924 5.625 17.6256 5.625H5.25063C5.15005 5.62495 5.05049 5.64512 4.95787 5.68433C4.86525 5.72354 4.78146 5.78097 4.71149 5.85322C4.64152 5.92546 4.58679 6.01104 4.55057 6.10487C4.51434 6.1987 4.49736 6.29885 4.50063 6.39938V6.40688C4.51638 6.60546 4.60752 6.79048 4.75534 6.92401C4.90316 7.05754 5.09648 7.12946 5.29563 7.125H18.7506C19.5463 7.125 20.3093 7.44107 20.872 8.00368C21.4346 8.56629 21.7506 9.32935 21.7506 10.125ZM19.5006 10.125C19.5006 9.92609 19.4216 9.73532 19.281 9.59467C19.1403 9.45402 18.9495 9.375 18.7506 9.375H5.29563C5.02741 9.37511 4.76026 9.34109 4.50063 9.27375V17.625C4.50063 17.8239 4.57965 18.0147 4.7203 18.1553C4.86095 18.296 5.05172 18.375 5.25063 18.375H18.7506C18.9495 18.375 19.1403 18.296 19.281 18.1553C19.4216 18.0147 19.5006 17.8239 19.5006 17.625V10.125Z" fill="black"/>
</svg>
```
