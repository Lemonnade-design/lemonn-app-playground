# Flow: Account opening (live) (`account`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `c56598f` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

The live app’s KYC with every case — PAN, email, KRA, details, declarations, bank, nominee, F&O proof, review, e-sign.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/account · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/account.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|

## Spec (README.md)


> The spec for this flow. A developer should be able to build it on any platform (Flutter, iOS, web) from this file
> and the screens in this folder — without reading the rest of the repo. Every screen in `flow.identity.tsx` /
> `flow.bank.tsx` has a note saying when the live app shows it.

- **Prototype:** https://lemonnade-design.github.io/lemonn-app-prototype/#/account · one screen: `#/account-01`
- **Source:** the live app's code (`lemonn-prod-source`: `lib/features/kyc`, `lib/features/segment_activation`,
  `lib/features/kyc/utils/kyc_utils.dart`). No Figma: this flow **restyles** the live KYC in L3 — same screens, steps,
  rules, cases and words (sentence case); only colours, components and type change. Redesigning the KYC journey is a
  product call (see the `kyc` flow for that concept).
- **Status:** 🟡 first version · 2026-12-09 — 149 screens and states
- **Entry:** after login (Auth `auth-21` / post-PIN routing), or the Home KYC card · **Exit:** e-sign → Processing
  (`account-44`) → first deposit / the app

### How the live flow works

1. **Basic KYC (client-driven):** onboarding email (Google) → auto-redirect → PAN → email (Google or OTP) → name +
   DOB (only when the government DB has none) → fetching details. Passes when `bk_basic_kyc_status = PASS`.
2. **Server-driven journey:** from then on every next screen is the server's `task_key` (trigger-journey /
   submit-workflow). The client never decides; re-entering (Home card, deep link, back) resumes the stored task.
   Typical order: KRA details or Confirm details → (Rewards) → Additional details → (Rewards) → Declarations → bank
   (+ ₹1 penny drop) → nominee → F&O income proof (CAMS account aggregator, broker fallback, manual upload) → review →
   e-sign (Digio) → processing. A `digio_flip_enabled` user does e-sign before CAMS.
3. **Back** on any KYC page opens "Are you sure?" (Do it later → home). Server errors arrive as a `display_error`
   sheet (badge, title, bullets, Chat with us / Contact support, optional Continue KYC) or a toast.

### Screens (ids)

| Ids | Part | What |
|---|---|---|
| `account-01…03` | Basic | Onboarding email (5 s → Skip), auto-redirect (± subscription line) |
| `account-04…10` | Basic | PAN: empty, typed, invalid, PAN-found sheet, submitting, display-error sheet, toast |
| `account-11…16` | Basic | Email: Google / different mail, invalid email, OTP, invalid OTP, verified |
| `account-17…19, 39` | Basic / details | Name + DOB (NSDL) with date sheet; PAN details with the 5 mismatch toasts |
| `account-20…28` | Details | Confirm details (KRA v2): collapsible personal card, every declaration, nominee card, MCX on; Enable F&O, No nominee, Risk sheets; Personal details edit + Delay alert |
| `account-29…38` | Details | Fetching details; KRA details (CKYC done / not: Delay, Aadhaar sheets); Rewards (Free AMC, Zero maintenance fee); Additional details + name errors; Consent details (legacy) |
| `account-40…50, 57…59` | E-sign | Digio hand-offs (e-sign, Aadhaar), cancelled, failed, permission denied; Processing → Congrats; Express processing / failed (PAN, selfie; retry or support); PAN–Aadhaar not linked; Wait |
| `account-51…56` | Status | KRA on hold, error screens, contact support, every account-status sheet (NOT_STARTED … COMPLETED), exit sheet |
| `account-60…87` | Bank | Add bank (UPI / manual, every error, flag off), confirmation sheet (± countdown), verifying V1 / V2 (± slow), name mismatch, duplicate, UPI link V1 / V2, penny-drop errors, confirm bank, bank verified, bank-statement-required sheet |
| `account-88…109` | Nominee | Declaration sheet, add nominee (errors, DOB, minor → guardian, other contact details), no-nominee declaration, listing (1, several, max, edit), % share sheet (+ errors), view sheet, skip-nominee OTP |
| `account-110…139, 146…149` | F&O proof | CAMS loading + hand-off, exit with manual upload, AA retry, manual upload (every state) + success, broker fallback (login, fetching, submitted, email delivery, failures, no income proof), RDD page, segment intro + RDD consent sheets, Enable F&O, DDPI, Risk |
| `account-140…145` | Review | Review details (+ loading, error), F&O request results with segment status lines |

### Data & API

- Sample data: `data.identity.ts`, `data.bank.ts` and the shared FICTIONAL user (`src/shared/data/user.ts`).
- GraphQL: `flutterGetKycDetails` (all-status), `flutterGetTriggerJourneyData`, `flutterSubmitIEKycWorkflow`,
  `flutterSaveUserVerifiedEmail`, `flutterSaveUserProfileDataV3` (GOOGLE_SSO / MANUAL_OTP / VERIFY_OTP /
  NAME_DOB_ADDITION), `flutterVerifyAndSaveData`, `flutterGetBankIfscCodeStatus`, `flutterFetchKycUPICards`,
  `flutterIsTenNominneValid`, `flutterCreateNomineeValidationOtp`, `flutterValidateNomineeOtp`,
  `flutterValidateNomineeDetails`, `flutterSubmitManualBankData`, `flutterGetBrokerStatementConfig`. Native: Digio SDK,
  Google Sign-In, CAMS / OneMoney web views.
- Flags that change screens: `is_mcx_segment_enabled`, `digio_flip_enabled`, `is_bank_upi_enabled`,
  `isTenNomineeValid` (10 vs 3 nominees, OTP to skip), `is_ckyc_completed`, `user_express_retries_enabled`,
  `isKycAutoBankSelectEnabled`, broker statement config, `uploadBankStatementManually`.

### Components (L3 → any platform)

| Where | L3 | Notes |
|---|---|---|
| Form pages | Actionbar (title, back → exit sheet, Help) + StageBar in its bottom slot + ButtonGroup dock (`components/KycPage`) | live KycHeader + step card + KycFooter |
| Status pages | `Intro` + `Spot` illustration slot + dock (`components/StatusPage`) | errors, processing, rewards, results |
| Sheets | BottomSheet + BottomSheetHeader (`components/InfoSheet`) | non-dismissible where the live app is |
| Fields | TextField, OtpInput, DatePicker (sheet), Tabs pills, Checkbox / Radio, ListCell | |
| Facts | KeyValueList, Card | |
| Toasts | Aerobar (`components/Toast`) | above the dock |
| Third parties | `External` hand-off card | Digio, CAMS, broker login |

### Differences from the live app (style only)

- Toasts sit above the dock (L3), not at the top. Step card → L3 StageBar under the top bar.
- Copy is sentence case; words are the live app's. Contact support opens email (`emailSupport`).
- **Added states the live app lacks** (it silently goes home): Digio cancelled / failed (`account-42`, `43`).
- Copy written here because the live text comes from the server or wasn't found: Digio hand-off steps,
  cancelled / failed pages, server error example, NSDL footer sample, UPI "fetching bank details" line, broker
  bullets, RDD page copy — marked in the screen notes.

### L3 gaps

- No illustrations (`Spot` slots), countdown ring, collapsible card, form dropdown field, dashed upload area,
  error-coloured text, or marquee carousel — local stand-ins, listed in the screens' notes and CSS comments.

### Changelog

- 2026-12-09 — first version (149 screens and states) from the live app's code.
- 16 Dec: Sheets over Confirm details, Personal details, KRA details and PAN open over their page (`over`) instead of pushing; the email steps are one page (email-verify); the total-share error grows into place.


## Source — this flow

### `src/flows/account/components/Account.module.css`

```css
/* Account opening: layout is L3 Section / Stack; only text styles and what those blocks don't cover live here. */

/* Centred status pages: the Stack fills the body so justify="center" centres it. */
.fill {
  flex: 1;
}

.fine {
  margin: 0;
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

.body {
  margin: 0;
  font: var(--l3-text-description-14);
  color: var(--l3-content-primary);
}

.center {
  text-align: center;
}

.link {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 600;
  color: var(--l3-content-accent-discover-default);
  text-decoration: none;
  cursor: pointer;
}

/* A bulleted list (a Stack would drop the bullets). */
.bullets {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  margin: 0;
  padding-left: var(--l3-spacing-24);
  font: var(--l3-text-description-14);
  color: var(--l3-content-primary);
}

/* A whole row that toggles its tick (the links inside don't). */
.checkRow {
  display: block;
  cursor: pointer;
}

/* "OR" between two ways (UPI / bank details; Google / email). */
.or {
  margin: 0;
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
  text-align: center;
}
```

### `src/flows/account/components/InfoSheet.tsx`

```tsx
import { useId, type ReactNode } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Stack } from '@l3/components/Stack'
import { useAutoAdvance } from '../../../shared/prototype'
import { Sheet } from '../../../shared/ui/Sheet'
import { Spot, type SpotTone } from '../../../shared/ui/Spot'
import { t } from '../copy'
import type { Cta } from './KycPage'

type Props = {
  icon?: string
  tone?: SpotTone
  title: string
  description?: string
  children?: ReactNode
  ctas?: Cta[]
  ctasHorizontal?: boolean
  /** Leave out for sheets the live app makes non-dismissible (verifying, link via UPI, errors). */
  onClose?: () => void
  /** Prototype: moves on by itself. */
  next?: string
  nextAfter?: number
  /** Under the footer (the keypad). */
  utility?: ReactNode
}

/**
 * Every KYC bottom sheet: optional illustration slot + heading + text (L3 BottomSheetHeader, lg when there's art),
 * a body, and the button dock. Non-dismissible when `onClose` is left out.
 */
export function InfoSheet({ icon, tone = 'discover', title, description, children, ctas = [], ctasHorizontal, onClose, next, nextAfter = 2400, utility }: Props) {
  const id = useId()
  useAutoAdvance(next, nextAfter)
  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      utility={utility}
      header={<BottomSheetHeader size={icon ? 'lg' : undefined} headingId={id} icon={icon ? <Spot icon={icon} tone={tone} size="md" /> : undefined} heading={title} description={description} />}
      footer={ctas.length ? (
        <ButtonGroup direction={ctasHorizontal ? 'horizontal' : undefined} aria-label={t('common.actions')}>
          {ctas.map((c) => <Button key={c.label} variant={c.variant} disabled={c.disabled} loading={c.loading} onClick={c.onClick}>{c.label}</Button>)}
        </ButtonGroup>
      ) : undefined}
    >
      {children && <Stack gap="16">{children}</Stack>}
    </Sheet>
  )
}
```

### `src/flows/account/components/KycPage.tsx`

```tsx
import type { ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { StageBar } from '@l3/components/StageBar'
import { msHelp } from '@l3/icons/material'
import { Screen } from '../../../shared/ui/Screen'
import { TopBarAction } from '../../../shared/ui/TopBarAction'
import { t } from '../copy'

export type Cta = { label: string; onClick?: () => void; disabled?: boolean; loading?: boolean; variant?: 'primary' | 'secondary' | 'tertiary' | 'brand' }

/** The live app's step card ("Step 1/3 · Basic verification" + progress). L3: StageBar in the Actionbar's bottom slot. */
export type KycStep = { n: 1 | 2 | 3; label: string }

type Props = {
  /** Actionbar title (live KycHeader title). */
  title?: string
  step?: KycStep
  /** Live: back on a KYC page opens the "Are you sure?" sheet; pass that here. */
  onBack?: () => void
  /** Help (top right) → the live app's Help section. */
  onHelp?: () => void
  /** Up to two dock buttons, primary first (shown on top / right). */
  ctas?: Cta[]
  /** Horizontal dock (two short buttons side by side). */
  ctasHorizontal?: boolean
  /** Anything else in the bottom (e.g. the keypad under the dock). */
  below?: ReactNode
  toast?: ReactNode
  sheet?: ReactNode
  children?: ReactNode
}

/**
 * Every KYC form page: Actionbar (back, title, Help) with the step bar stuck under it, the scrolling body, and the
 * button dock (live KycFooter: one full-width button, "Submit" by default).
 */
export function KycPage({ title, step, onBack, onHelp, ctas = [], ctasHorizontal, below, toast, sheet, children }: Props) {
  // V2 (influencer onboarding): "Step 1/3 to your first trade with Rohit".
  return (
    <Screen
      top={
        <Actionbar
          title={title}
          onBack={onBack}
          actions={onHelp ? <TopBarAction icon={msHelp} label={t('page.help')} onClick={onHelp} /> : undefined}
          bottom={step ? <StageBar stages={3} current={step.n} stepText={t('page.step', { n: step.n, total: 3 })} stage={step.label} /> : undefined}
        />
      }
      toast={toast}
      sheet={sheet}
      bottom={
        ctas.length || below ? (
          <>
            {ctas.length > 0 && (
              <ButtonGroup direction={ctasHorizontal ? 'horizontal' : undefined} aria-label={t('common.actions')}>
                {ctas.map((c) => (
                  <Button key={c.label} variant={c.variant} disabled={c.disabled} loading={c.loading} onClick={c.onClick}>{c.label}</Button>
                ))}
              </ButtonGroup>
            )}
            {below}
          </>
        ) : undefined
      }
    >
      {children}
    </Screen>
  )
}
```

### `src/flows/account/components/StatusPage.tsx`

```tsx
import type { ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { useAutoAdvance } from '../../../shared/prototype'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot, type SpotTone } from '../../../shared/ui/Spot'
import { t } from '../copy'
import type { Cta } from './KycPage'
import styles from './Account.module.css'

type Props = {
  icon: string
  tone?: SpotTone
  title: ReactNode
  description?: ReactNode
  /** Under the headline: a card, a note, a list. */
  children?: ReactNode
  /** Actionbar title / back (most status pages have none). */
  barTitle?: string
  onBack?: () => void
  ctas?: Cta[]
  ctasHorizontal?: boolean
  /** Prototype: moves on by itself (live: auto-advance bars, waits, countdowns). */
  next?: string
  nextAfter?: number
  toast?: ReactNode
  sheet?: ReactNode
}

/**
 * A centred moment: illustration slot, headline, text, buttons in the dock. Covers the live app's error screen,
 * processing / under review pages, express KYC failed, PAN–Aadhaar not linked, rewards, success pages, waits.
 */
export function StatusPage({ icon, tone = 'brand', title, description, children, barTitle, onBack, ctas = [], ctasHorizontal, next, nextAfter = 2400, toast, sheet }: Props) {
  useAutoAdvance(next, nextAfter)
  return (
    <Screen
      top={barTitle || onBack ? <Actionbar title={barTitle} onBack={onBack} /> : undefined}
      toast={toast}
      sheet={sheet}
      bottom={ctas.length ? (
        <ButtonGroup direction={ctasHorizontal ? 'horizontal' : undefined} aria-label={t('common.actions')}>
          {ctas.map((c) => <Button key={c.label} variant={c.variant} disabled={c.disabled} loading={c.loading} onClick={c.onClick}>{c.label}</Button>)}
        </ButtonGroup>
      ) : undefined}
    >
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={icon} tone={tone} />} title={title} description={description} />
          {children}
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/account/components/Toast.tsx`

```tsx
import { Aerobar } from '@l3/components/Aerobar'
import { Icon } from '@l3/components/Icon'
import { msCheckCircle, msError, msHourglassTop, msWifiOff } from '@l3/icons/material'

type Kind = 'error' | 'success' | 'slow' | 'offline'
const look: Record<Kind, { type: 'danger' | 'success' | 'warning'; icon: string }> = {
  error: { type: 'danger', icon: msError },
  success: { type: 'success', icon: msCheckCircle },
  slow: { type: 'warning', icon: msHourglassTop },
  offline: { type: 'warning', icon: msWifiOff },
}

/**
 * The live app's CustomToast (top of the screen, 3 s, error or "action" type) as an L3 Aerobar: floating, just above
 * the dock / keypad (L3's place for toasts). One line of text, the server's message where the app shows one.
 */
export function Toast({ kind, text }: { kind: Kind; text: string }) {
  const { type, icon } = look[kind]
  return <Aerobar floating type={type} emphasis="primary" icon={<Icon icon={icon} />} heading={text} />
}
```

### `src/flows/account/copy.bank.json`

```json
{
  "bk.common.proceed": "Proceed",
  "bk.common.autoAdvance": "Moving on",
  "bk.common.linkManually": "Link bank account manually",

  "bk.bank.title": "Add bank details",
  "bk.bank.upiPanel": "Fetch via UPI ID",
  "bk.bank.faster": "Faster",
  "bk.bank.upiLabel": "Enter UPI ID",
  "bk.bank.upiPlaceholder": "example@upi",
  "bk.bank.upiInvalid": "Enter valid UPI ID",
  "bk.bank.handles": "UPI handles",
  "bk.bank.manualPanel": "Enter bank details",
  "bk.bank.account": "Account number",
  "bk.bank.accountPlaceholder": "Enter account number",
  "bk.bank.accountInvalid": "Please enter a valid account number",
  "bk.bank.confirm": "Confirm account number",
  "bk.bank.confirmPlaceholder": "Re-enter account number",
  "bk.bank.confirmMismatch": "Account numbers do not match",
  "bk.bank.ifsc": "IFSC code",
  "bk.bank.ifscPlaceholder": "Enter IFSC code",
  "bk.bank.ifscInvalid": "Please enter a valid IFSC code",
  "bk.bank.ifscFound": "{bank}, {branch}",
  "bk.bank.accountType": "Account type",
  "bk.bank.type.savings": "Savings",
  "bk.bank.type.current": "Current",
  "bk.bank.noteLabel": "Note:",
  "bk.bank.note": "The bank account must belong to {name}.",

  "bk.confirmSheet.description": "We’ve found the below bank details for your account. You can proceed with the same for your Lemonn account or add a new one.",
  "bk.confirmSheet.list": "Bank details",
  "bk.confirmSheet.use": "Use this bank",
  "bk.confirmSheet.useIn": "Use this bank in {seconds} s",
  "bk.confirmSheet.other": "Select another bank",

  "bk.verifying.title": "Verifying bank account",
  "bk.verifying.v1": "We’re depositing ₹1 in your account to confirm bank details.",
  "bk.verifying.upi": "We’re fetching your bank details from your UPI ID.",
  "bk.verifying.v2": "We’re verifying your payment to confirm bank details.",
  "bk.verifying.slowTitle": "Taking longer than usual",
  "bk.verifying.slowMessage": "We’re still confirming your payment. You can keep waiting, or link your bank account manually instead.",

  "bk.error.mismatch.title": "Name mismatch found",
  "bk.error.mismatch.message": "The name on your bank account doesn’t match your registered KYC name.",
  "bk.error.duplicate.title": "Bank details already exist",
  "bk.error.duplicate.message": "The account might be associated with another user or a joint account, please try with a different account.",
  "bk.error.edit": "Edit bank details",
  "bk.error.subject": "Help with my bank details",

  "bk.linkUpi.title": "Link your bank account",
  "bk.linkUpi.description": "Use any UPI app to link your bank account securely.",
  "bk.linkUpi.send": "Send ₹1 and link account",

  "bk.pdv2.title": "Something went wrong",
  "bk.pdv2.message": "Link your bank account manually. Any debited amount will be refunded within 48 hours.",
  "bk.pdv2.fuzzyTitle": "Name mismatch found",
  "bk.pdv2.fuzzyMessage": "Verification has failed for your account linked to UPI.",
  "bk.pdv2.issues": "Facing any issues?",

  "bk.upiPage.bar": "Link your bank account",
  "bk.upiPage.title": "Pay ₹1 from UPI app to verify",
  "bk.upiPage.description": "We will verify and add your bank details using this. Don’t worry, this amount will be refunded to your source account within 48 hours.",
  "bk.upiPage.loading": "Finding UPI apps",
  "bk.upiPage.noApps": "No UPI apps found on your device",
  "bk.upiPage.manual": "Add bank account manually",

  "bk.loading.title": "Verifying payment status",
  "bk.loading.description": "We are verifying your payment of ₹{amount}. This might take up to {seconds} seconds.",

  "bk.pdError.default.title": "Something went wrong",
  "bk.pdError.default.message": "Please re-enter your details and try again. If your money is debited, it will be refunded within 48 hours.",
  "bk.pdError.default.cta": "Try again",
  "bk.pdError.fuzzy.title": "Bank details don’t match",
  "bk.pdError.fuzzy.message": "Looks like you may have accidentally entered a bank account which does not belong to you.",
  "bk.pdError.fuzzy.cta": "Enter bank details manually",
  "bk.pdError.duplicate.title": "Bank details already exist",
  "bk.pdError.duplicate.message": "Looks like you may have accidentally entered a bank account which does not belong to you.",
  "bk.pdError.duplicate.cta": "Enter bank details manually",

  "bk.confirm.bar": "Confirm bank details",
  "bk.confirm.title": "Confirm bank details",
  "bk.confirm.description": "You can now make deposits and withdrawals using this bank account.",
  "bk.confirm.ifsc": "IFSC code",
  "bk.confirm.upi": "UPI ID",
  "bk.toast.confirmFailed": "Bank confirmation failed, try again.",

  "bk.verified.title": "Bank verification done",
  "bk.verified.description": "Your bank account has been verified successfully.",

  "bk.aaFetch.title": "Bank verification is successful",
  "bk.aaFetch.steps": "Next steps",
  "bk.aaFetch.step1": "Bank verification is successful",
  "bk.aaFetch.step2": "Bank statement required",
  "bk.aaFetch.step2Description": "To activate your F&O, we require your bank statement",
  "bk.aaFetch.step3": "E-sign verification pending",

  "bk.declaration.title": "Nominee details",
  "bk.declaration.add": "Add nominee",
  "bk.declaration.continueWithout": "Continue without nominee",
  "bk.declaration.intro": "I hereby confirm that I do not wish to appoint any nominee(s) to my demat at this point of time.",
  "bk.declaration.understand": "I understand that –",
  "bk.declaration.one": "(i) The nomination helps to quickly identify the person for transfer of securities and helps in faster and smoother transmission of my securities to my legal heir(s) after my demise.",
  "bk.declaration.two": "(ii) In the absence of a nomination, my legal heir(s) may require the submission of certain additional legal or court-issued documents which may delay the process of transmission of securities to my legal heir(s).",
  "bk.declaration.three": "(iii) If no claim is made on the demat account for a prolonged period after my demise, the holdings may be treated as unclaimed assets and they may be transferred to Investor Education and Protection Fund Authority (IEPF) in accordance with the applicable regulatory framework.",
  "bk.declaration.closing": "I confirm that I have understood the above implications and that my decision to opt out of nomination is voluntary.",
  "bk.noNominee.title": "No nominee added",
  "bk.legacySkip.title": "Skip nominee details",
  "bk.legacySkip.funds": "In case of your absence, your funds will be transferred to your registered nominee.",
  "bk.legacySkip.otp": "You can skip this flow now and add nominees later in the profile section.",
  "bk.legacySkip.cancel": "Cancel",
  "bk.legacySkip.skip": "Skip",

  "bk.relationship.mother": "Mother",
  "bk.relationship.father": "Father",
  "bk.relationship.daughter": "Daughter",
  "bk.relationship.son": "Son",
  "bk.relationship.spouse": "Spouse",

  "bk.nominee.title": "Add nominee",
  "bk.nominee.is": "Nominee is your",
  "bk.nominee.name": "Name",
  "bk.nominee.namePlaceholder": "Nominee’s name",
  "bk.nominee.nameSame": "Nominee name cannot be same as your name",
  "bk.nominee.nameAdded": "Nominee name already added",
  "bk.nominee.nameShort": "Please enter a valid name (minimum 4 characters)",
  "bk.nominee.dob": "Date of birth",
  "bk.nominee.dobPlaceholder": "DD MMM YYYY",
  "bk.nominee.dobParent": "Parents must be older than 15 years",
  "bk.nominee.dobChild": "Child must be older than 15 years",
  "bk.nominee.dobSpouse": "Spouse must be older than 30 years",
  "bk.nominee.aadhaar": "Last 4 digits of Aadhaar",
  "bk.nominee.aadhaarPlaceholder": "Optional",
  "bk.nominee.aadhaarNote": "We will not validate the Aadhaar number",
  "bk.nominee.guardian": "Guardian details",
  "bk.nominee.guardianRequired": "Since your nominee is less than 18 years of age, you need to add a guardian for the same.",
  "bk.nominee.guardianName": "Guardian name",
  "bk.nominee.guardianPlaceholder": "Full name",
  "bk.nominee.guardianIs": "Guardian is your",
  "bk.nominee.same": "Use address, email and phone number same as yours",
  "bk.nominee.address": "Address",
  "bk.nominee.city": "City",
  "bk.nominee.pincode": "Pincode",
  "bk.nominee.pincodeInvalid": "Enter a 6-digit pincode",
  "bk.nominee.email": "Email",
  "bk.nominee.emailInvalid": "Please enter valid email",
  "bk.nominee.phone": "Phone number",
  "bk.nominee.phoneInvalid": "Enter a valid 10-digit phone number",
  "bk.nominee.skip": "Skip",
  "bk.nominee.add": "Add",

  "bk.dob.title": "Date of birth",
  "bk.dob.label": "Nominee’s date of birth",

  "bk.list.viewTitle": "Nominee details",
  "bk.list.save": "Save",
  "bk.list.empty": "No nominee found",
  "bk.list.addAnother": "Add another nominee",
  "bk.list.done": "Done",
  "bk.list.delete": "Remove {name}",
  "bk.list.withGuardian": "{relationship} · Guardian: {guardian} ({guardianRelationship})",
  "bk.list.viewNote": "In order to add or edit nominee, you need to contact support.",

  "bk.share.title": "% share for nominees",
  "bk.share.placeholder": "Enter percentage",
  "bk.share.invalid": "Please enter valid percentages between 0 and 100",
  "bk.share.min": "Min allocation is 1%",
  "bk.share.max": "Max allocation is 100%",
  "bk.share.reduce": "Total share must be 100%. Please reduce share by {by}%",
  "bk.share.total": "Total percentage must equal 100%. Current total: {total}%",

  "bk.view.title": "Nominee details",
  "bk.view.description": "Please check the below nominee details",
  "bk.view.name": "Nominee’s name",
  "bk.view.relationship": "Relationship",
  "bk.view.dob": "Nominee DOB",
  "bk.view.aadhaar": "Aadhaar (last 4 digits)",
  "bk.view.guardian": "Guardian name",
  "bk.view.guardianRelationship": "Guardian relationship",
  "bk.view.share": "Share %",
  "bk.view.add": "Add nominee",

  "bk.otp.title": "Verify skip nominee",
  "bk.otp.description": "Please enter the OTP sent to your mobile and email to proceed without a nominee.",
  "bk.otp.label": "Enter OTP",
  "bk.otp.hint": "Sent to {mobile}",
  "bk.otp.resend": "Resend",
  "bk.otp.verify": "Verify OTP",
  "bk.otp.sent": "OTP sent successfully!",
  "bk.otp.wrong": "Incorrect OTP. Please try again.",
  "bk.otp.verified": "OTP verified successfully!",

  "bk.fno.bar": "Activate F&O",
  "bk.fno.skip": "Skip",

  "bk.aa.title": "Please provide OTP consent to activate your F&O",
  "bk.aa.description": "We will fetch your bank statement through RBI registered account aggregator.",
  "bk.aa.progress": "Fetching your bank statement",
  "bk.aa.percent": "{percent}%",
  "bk.aa.cams": "Lemonn works with CAMSFinserv, an RBI registered account aggregator to securely fetch your data. You will be redirected to CAMSFinserv website to provide consent.",

  "bk.sdk.title": "Share your bank statement",
  "bk.sdk.description": "You are on CAMSFinserv’s account aggregator pages.",
  "bk.sdk.provider": "CAMSFinserv account aggregator",
  "bk.sdk.step1": "Enter the OTP sent to your mobile number",
  "bk.sdk.step2": "Choose your bank account",
  "bk.sdk.step3": "Approve sharing your statement with Lemonn",

  "bk.retry.title": "Oops! Unable to fetch data",
  "bk.retry.description": "Sorry for that, but you can always retry",
  "bk.retry.support": "Customer support",
  "bk.retry.subject": "Help with my F&O income proof",

  "bk.upload.title": "Upload income proof to activate F&O trading",
  "bk.upload.description": "Share one document that shows your income.",
  "bk.upload.label": "Upload income proof document",
  "bk.upload.card": "Upload document",
  "bk.upload.limit": "PDF only, max {mb} MB",
  "bk.upload.uploading": "Uploading",
  "bk.upload.password": "Document password (if any)",
  "bk.upload.passwordPlaceholder": "Enter password",
  "bk.upload.passwordError": "Enter password as file is protected",
  "bk.upload.serverError": "Bank details upload failed, try again",
  "bk.upload.tooLarge": "File size exceeds {mb} MB limit. Please select a smaller file.",
  "bk.upload.valid": "Valid documents",
  "bk.upload.doc.itr": "ITR form",
  "bk.upload.doc.salary": "Salary slip",
  "bk.upload.doc.demat": "Demat statement",
  "bk.upload.doc.bank": "Bank statement with positive balance",

  "bk.uploadDone.title": "Document uploaded successfully",
  "bk.uploadDone.description": "We’ve received your bank statement.",
  "bk.uploadDone.cta": "Okay, got it",

  "bk.fallback.title": "Couldn’t get bank statement",
  "bk.fallback.description": "CAMS and Perfios couldn’t fetch your details. Choose another way to continue.",
  "bk.fallback.auto": "Fetch automatically from other broker",
  "bk.fallback.unsupported": "Don’t see your broker? Auto-fetch isn’t supported yet.",
  "bk.fallback.upload": "Upload it myself",
  "bk.fallback.uploadDescription": "ITR • Payslips • PDF",

  "bk.redirect.title": "Connect your {broker} account",
  "bk.redirect.description": "Sign in to {broker} to securely share your bank statement with Lemonn.",
  "bk.redirect.promise.one": "Lemonn reads only your income proof",
  "bk.redirect.promise.two": "Your {broker} password is never shared with Lemonn",
  "bk.redirect.promise.three": "Nothing is bought, sold or changed in your account",
  "bk.redirect.promise.four": "You can stop at any time",
  "bk.redirect.open": "Open {broker}",
  "bk.redirect.leaves": "Opens the broker’s own sign-in page",

  "bk.broker.loginProvider": "{broker} sign-in",
  "bk.broker.step1": "Sign in to {broker}",
  "bk.broker.step2": "Lemonn opens your reports page",
  "bk.broker.step3": "Your statement is sent to Lemonn",

  "bk.fetching.title": "Fetching your income proof",
  "bk.fetching.description": "This will take only a minute",

  "bk.progress.getting": "Getting your statement",
  "bk.progress.submitting": "Submitting your statement",
  "bk.progress.wait": "This may take a few seconds",
  "bk.progress.label": "Statement progress",
  "bk.progress.fileNote": "Submitted as your F&O income proof",
  "bk.submitted.title": "Statement submitted",
  "bk.submitted.redirecting": "Redirecting in {seconds}",

  "bk.ready.title": "Fetching income proof",
  "bk.ready.description": "We will download your income proof from {broker} and upload to Lemonn post your consent.",
  "bk.ready.file": "Holdings statement",
  "bk.ready.cta": "Download and upload",
  "bk.ready.consent": "I consent to Lemonn downloading and using this statement",
  "bk.ready.consentOne": "Lemonn downloads one statement from {broker} on my behalf",
  "bk.ready.consentTwo": "It is used only to verify my income for F&O",
  "bk.ready.consentThree": "I can withdraw this consent at any time",
  "bk.ready.more": "Read more",
  "bk.ready.less": "View less",

  "bk.fetchFailed.title": "Couldn’t get your statement from {broker}",
  "bk.fetchFailed.upload": "Upload manually",
  "bk.uploadFailed.title": "Couldn’t upload your statement",
  "bk.uploadFailed.message": "The statement is not readable. Please try again.",
  "bk.uploadFailed.leave": "Leave",

  "bk.emailFound.title": "We have found your income proof",
  "bk.emailFound.description": "{broker} will send income proof to your registered email address",
  "bk.emailForward.title": "Forward the email to Lemonn",
  "bk.emailForward.description": "Forward the email to Lemonn for income proof verification",
  "bk.emailForward.sent": "Bank statement sent to your email",
  "bk.emailForward.copy": "Copy",
  "bk.emailForward.noteLabel": "Note:",
  "bk.emailForward.note": "Once you forward it, you can continue completing your e-KYC",
  "bk.emailForward.cta": "Continue to e-KYC",
  "bk.emailConfirm.title": "Did you forward the email?",
  "bk.emailConfirm.description": "Please confirm that you forwarded the bank statement email from {broker} to: {address}",
  "bk.emailConfirm.yes": "Yes, I forwarded it",
  "bk.emailConfirm.later": "I’ll do it later",

  "bk.noProof.title": "No income proof detected!",
  "bk.noProof.description": "We will reach out to you to help you with income proof verification",
  "bk.noProof.cta": "Redirecting back to Lemonn in {seconds}",

  "bk.rdd.activate": "Activate F&O",
  "bk.rdd.understood": "Understood",
  "bk.rdd.consentTitle": "Activate F&O",
  "bk.rdd.cams.title": "Activate F&O",
  "bk.rdd.cams.description": "We will fetch your bank statement through CAMSFinserv, an RBI registered account aggregator.",
  "bk.rdd.holdings.title": "Activate F&O",
  "bk.rdd.holdings.description": "We will use your holdings statement as your income proof.",
  "bk.rdd.consent.both": "Choose what to activate",
  "bk.rdd.consent.commodity": "Are you sure that you wish to activate commodities? Please provide consent for the same.",
  "bk.rdd.consent.fno": "Are you sure that you wish to activate your F&O? Please provide consent for the same.",

  "bk.segment.both.title": "Trade beyond stocks",
  "bk.segment.both.subtitle": "Trade Nifty, Sensex, Gold, Silver & more, all from Lemonn app.",
  "bk.segment.commodity.title": "New markets. More opportunities.",
  "bk.segment.commodity.subtitle": "Trade Gold, Silver, Crude Oil & more, all from Lemonn app.",
  "bk.segment.fno.title": "Go beyond. Trade F&O.",
  "bk.segment.fno.subtitle": "Trade Nifty, Sensex, BankNifty & more, all from Lemonn app.",
  "bk.segment.ctaBoth": "Activate F&O",
  "bk.segment.ctaCommodity": "Activate commodity",
  "bk.segment.ctaFno": "Activate equity F&O",
  "bk.segment.pill": "Commodities are here",
  "bk.segment.terms": "I agree to the commodity terms mentioned",
  "bk.segment.termsLink": "Read terms",
  "bk.segment.fno": "Equity F&O",
  "bk.segment.mcx": "Commodity",
  "bk.segmentName.fno": "F&O",
  "bk.segmentName.mcx": "Commodities",

  "bk.enable.title": "Trade without maintenance fee",
  "bk.enable.description": "Activate F&O to get free maintenance for lifetime!",
  "bk.ddpi.title": "Sell quicker with DDPI",
  "bk.ddpi.one": "Sell without a TPIN every time",
  "bk.ddpi.two": "Place after market orders",
  "bk.ddpi.continue": "Continue with DDPI",
  "bk.ddpi.cancel": "Cancel DDPI",
  "bk.risk.title": "Risk disclosure derivatives",
  "bk.risk.point.one": "9 out of 10 individual traders in the equity Futures and Options segment, incurred net losses.",
  "bk.risk.point.two": "On average, loss makers registered net trading losses close to ₹50,000.",
  "bk.risk.point.three": "Over and above the net trading losses incurred, loss makers expended an additional 28% of net trading losses as transaction costs.",
  "bk.risk.point.four": "Those making net trading profits, incurred between 15% to 50% of such profits as transaction costs.",
  "bk.risk.source": "Find the source",
  "bk.risk.here": "here",
  "bk.risk.accept": "I understand",

  "bk.review.title": "KYC summary",
  "bk.review.pan": "PAN",
  "bk.review.panName": "Name on PAN",
  "bk.review.panNumber": "PAN number",
  "bk.review.personal": "Personal details",
  "bk.review.fullName": "Full name",
  "bk.review.fatherName": "Father’s name",
  "bk.review.motherName": "Mother’s name",
  "bk.review.marital": "Marital status",
  "bk.review.occupation": "Occupation",
  "bk.review.income": "Annual income",
  "bk.review.experience": "Trading experience",
  "bk.review.bank": "Bank details",
  "bk.review.nominee": "Nominee details",
  "bk.review.segments": "Trading segments",
  "bk.review.declarations": "Declarations",
  "bk.review.decl.running": "Running account authorisation (days)",
  "bk.review.decl.ddpi": "DDPI",
  "bk.review.decl.bseStar": "BSE Star MF",
  "bk.review.decl.resident": "Indian resident",
  "bk.review.decl.pep": "Politically exposed",
  "bk.review.decl.sebi": "SEBI past actions",
  "bk.review.decl.periodic": "Periodic statement holding",
  "bk.review.decl.ecn": "ECN consent",
  "bk.review.agree": "I hereby agree that all information shared above is correct",
  "bk.review.proceed": "Proceed to e-sign",
  "bk.review.loading": "Loading your details",
  "bk.review.errorTitle": "Something went wrong",
  "bk.review.errorDescription": "We couldn’t load your details.",
  "bk.review.refresh": "Refresh",
  "bk.review.failed": "Failed to submit KYC details, try again.",
  "bk.review.subject": "My KYC details are not correct",

  "bk.fnoDone.cams.title": "Fetch still in progress",
  "bk.fnoDone.cams.description": "We will notify you once complete",
  "bk.fnoDone.done": "Done",
  "bk.fnoDone.holdings.title": "F&O request successful",
  "bk.fnoDone.holdings.description": "We’ve received your holdings statement. We’ll let you know when F&O is activated.",
  "bk.fnoDone.note": "Note: We will reach out in case of any failure",
  "bk.fnoDone.line.processing": "We’ll let you know once {segment} is activated.",
  "bk.fnoDone.line.proofReceived": "We’ve received your income proof for {segment}.",
  "bk.fnoDone.line.failed": "We couldn’t activate {segment}. You can try again."
}
```

### `src/flows/account/copy.identity.json`

```json
{
  "id.header.basic": "Basic details",
  "id.header.verify": "Verify details",
  "id.header.confirm": "Confirm details",
  "id.header.personal": "Personal details",
  "id.header.additional": "Additional details",
  "id.header.declarations": "Declarations",
  "id.header.kraVerification": "KRA verification",
  "id.header.aadhaarLinking": "Aadhaar linking",
  "id.header.contactSupport": "Contact support",

  "id.ob.hi": "Hi! 👋",
  "id.ob.title": "Help us with your email",
  "id.ob.description": "This will enable us to onboard you faster on Lemonn",
  "id.ob.google": "Continue with Google",
  "id.ob.skip": "Skip",
  "id.ob.skipIn": "Skip in {n} seconds",
  "id.ob.googleFailed": "Failed to sign in with Google. Please try again.",
  "id.ob.verified": "Email verified successfully",

  "id.redirect.label": "Taking you to the next step in {n}",
  "id.redirect.subscription": "Your subscription will be charged after you complete KYC.",

  "id.pan.title": "Enter your PAN number",
  "id.pan.label": "PAN number",
  "id.pan.placeholder": "eg: AXDPL1293J",
  "id.pan.invalid": "Invalid PAN format",
  "id.pan.submitFailed": "Couldn't submit your PAN details. Please try again.",
  "id.pan.confirmTitle": "Hi {name}! Please confirm your PAN",
  "id.pan.confirmUse": "Use this PAN",
  "id.pan.confirmManual": "I'll enter manually",

  "id.email.title": "Enter your email",
  "id.email.google": "Continue with Google",
  "id.email.different": "Use a different mail",
  "id.email.label": "Email",
  "id.email.placeholder": "Email",
  "id.email.invalid": "Please enter a valid email address",
  "id.email.generate": "Generate OTP",
  "id.email.otpLabel": "OTP",
  "id.email.otpHelper": "Enter 6-digit OTP",
  "id.email.otpInvalid": "Please enter a valid 6-digit OTP",
  "id.email.didnt": "Didn't receive OTP?",
  "id.email.resendIn": "Resend in {n}s",
  "id.email.resend": "Resend OTP",
  "id.email.verified": "Email verified successfully",
  "id.email.verifyFailed": "Couldn't verify OTP. Please try again.",
  "id.email.saveFailed": "Couldn't save your email. Please try again.",
  "id.email.googleFailed": "We couldn't verify your email. Please try again.",

  "id.nsdl.title": "Enter your details below",
  "id.nsdl.pan": "PAN number",
  "id.nsdl.name": "Full name",
  "id.nsdl.namePlaceholder": "Enter full name",
  "id.nsdl.nameHint": "Enter full name and DOB as per PAN",
  "id.nsdl.dob": "Date of birth",
  "id.nsdl.dobPlaceholder": "Select",
  "id.nsdl.email": "Email",
  "id.nsdl.emailPlaceholder": "Enter email ID",
  "id.nsdl.footer": "Your PAN, name and date of birth are checked with the government database. Lemonn uses them only to open your account and keeps them as the rules require.",
  "id.nsdl.readMore": "Read more",
  "id.nsdl.readLess": "Read less",
  "id.nsdl.saveFailed": "Couldn't save your details. Please try again.",
  "id.dob.title": "Date of birth",
  "id.dob.label": "Pick your date of birth",

  "id.panDetails.nameMismatch": "Please enter exact name as per your PAN card",
  "id.panDetails.dobMismatch": "Please enter Date of Birth as per your PAN card",
  "id.panDetails.nameDobMismatch": "Please enter exact name and Date of Birth as per your PAN card",
  "id.panDetails.invalid": "Please enter details as per PAN",
  "id.panDetails.wrong": "Something went wrong please try again later",

  "id.fetch.title": "Getting your details from",
  "id.fetch.source": "Govt. database",
  "id.fetch.progress": "Fetching your details",
  "id.fetch.pan": "PAN card details",
  "id.fetch.personal": "Personal details",
  "id.fetch.bank": "Bank details",
  "id.fetch.steps": "Fetching steps",

  "id.kra.title": "Confirm your details below",
  "id.kra.description": "The details below have been auto-fetched from the government regulated agency",
  "id.kra.address": "Address",
  "id.kra.father": "Father's name",
  "id.kra.consent": "By proceeding, you are giving permission to Nu Investors Technologies Private Limited to use your CDSL Ventures Limited (CVLKRA) records to complete your KYC verification.",
  "id.kra.continueWithout": "Continue without modifying",
  "id.kra.modify": "Modify details",
  "id.kra.next": "Next",
  "id.kra.submitFailed": "Couldn't submit your details. Please try again.",
  "id.delay.title": "KYC delay alert",
  "id.delay.description": "Updating your details in government database may take up to 14 days. This requires Aadhaar verification via DigiLocker.",
  "id.delay.question": "Do you wish to continue without modifying your details?",
  "id.aadhaar.title": "Aadhaar verification required",
  "id.aadhaar.description": "We need to verify your Aadhaar on DigiLocker. Please continue to the DigiLocker flow.",

  "id.confirm.personal": "Personal details",
  "id.confirm.personalToggle": "Personal details, show or hide",
  "id.confirm.name": "Full name",
  "id.confirm.occupation": "Occupation",
  "id.confirm.marital": "Marital status",
  "id.confirm.father": "Father's full name",
  "id.confirm.income": "Gross annual income",
  "id.confirm.experience": "Trading experience",
  "id.confirm.wealth": "Source of wealth",
  "id.confirm.address": "Address",
  "id.confirm.edit": "Edit details",
  "id.confirm.declarations": "Declarations",
  "id.confirm.nominee": "Nominee details",
  "id.confirm.nomineeAdd": "Add",
  "id.confirm.nomineeN": "Nominee {n} • {relationship}",
  "id.confirm.processing": "Processing",
  "id.confirm.submitFailed": "Couldn't submit your details. Please try again.",

  "id.decl.segments": "Activate segments",
  "id.decl.cashMf": "Cash/MF",
  "id.decl.fno": "Equity F&O",
  "id.decl.fnoLegacy": "F&O",
  "id.decl.mcx": "Commodities",
  "id.decl.freeMaintenance": "Get Free Maintenance for lifetime on activation of F&O in your account.",
  "id.decl.pep": "I am not a Politically Exposed Person.",
  "id.decl.running": "Running account authorisation for",
  "id.decl.days30": "30 days",
  "id.decl.days90": "90 days",
  "id.decl.runningPeriod": "Running account period",
  "id.decl.resident": "I'm an Indian Resident. I'm neither a specified US person, US citizen/green card holder nor a Tax resident of any other country",
  "id.decl.ddpi": "I accept DDPI",
  "id.decl.ddpiToggle": "DDPI options, show or hide",
  "id.decl.ddpiTransfer": "Transfer of securities held in the beneficial owner accounts of the client towards Stock Exchange-related deliveries/settlement obligations arising out of trades executed by clients on the Stock Exchange through the same stock broker",
  "id.decl.ddpiPledge": "Pledging / re-pledging of securities in favor of trading member (TM) / clearing member (CM) for the purpose of meeting the margin requirements of the clients in connection with the trades executed by the clients on the Stock Exchange.",
  "id.decl.ddpiMf": "Mutual Fund transactions being executed on Stock Exchange order entry platforms",
  "id.decl.ddpiTender": "Tendering shares in open offers through Stock Exchange platforms",
  "id.decl.bse": "I accept BSE StAR MF",
  "id.decl.tnc": "T&C",
  "id.decl.ecn": "I wish to receive ECN and other communications on my email",
  "id.decl.capable": "I declare that I am not incapacitated and am capable of operating my account on my own.",
  "id.decl.noPast": "I do not have any past actions from SEBI/Exchange in last 3 years",
  "id.decl.pastLabel": "Please specify any past actions below",
  "id.decl.pastPlaceholder": "Share past action",
  "id.decl.pastError": "Please enter a valid input (minimum 4 characters)",
  "id.decl.periodic": "I accept nominee details to be printed in Periodic Statement of Holdings",
  "id.decl.periodicWithName": "Nominee with name",
  "id.decl.periodicWithStatus": "Nominee with status",
  "id.decl.periodicGroup": "Nominee details in the statement",
  "id.decl.capacity": "I trade in commodities in the capacity of",
  "id.decl.capacityGroup": "Capacity",
  "id.decl.capOthers": "Others (retail)",
  "id.decl.capProprietary": "Proprietary trader",
  "id.decl.capForeign": "Foreign participants",
  "id.decl.capValueChain": "Value chain participant",
  "id.decl.capFarmer": "Farmer/FPO",

  "id.fnoSheet.title": "Trade without maintenance fee",
  "id.fnoSheet.description": "Activate F&O to get Free Maintenance for lifetime!",
  "id.fnoSheet.activate": "Activate F&O",
  "id.noNominee.title": "No nominee added",
  "id.noNominee.intro": "I hereby confirm that I do not wish to appoint any nominee(s) to my demat at this point of time.",
  "id.noNominee.understand": "I understand that –",
  "id.noNominee.p1": "(i) The nomination helps to quickly identify the person for transfer of securities and helps in faster and smoother transmission of my securities to my legal heir(s) after my demise.",
  "id.noNominee.p2": "(ii) In the absence of a nomination, my legal heir(s) may require the submission of certain additional legal or court-issued documents which may delay the process of transmission of securities to my legal heir(s).",
  "id.noNominee.p3": "(iii) If no claim is made on the demat account for a prolonged period after my demise, the holdings may be treated as unclaimed assets and they may be transferred to Investor Education and protection Fund Authority (IEPF) in accordance with the applicable regulatory framework.",
  "id.noNominee.closing": "I confirm that I have understood the above implications and that my decision to opt out of nomination is voluntary.",
  "id.noNominee.continue": "Continue without nominee",
  "id.risk.title": "Risk disclosure derivatives",
  "id.risk.p1": "9 out of 10 individual traders in the equity Futures and Options Segment, incurred net losses.",
  "id.risk.p2": "On average, loss makers registered net trading losses close to ₹50,000.",
  "id.risk.p3": "Over and above the net trading losses incurred, loss makers expended an additional 28% of net trading losses as transaction costs.",
  "id.risk.p4": "Those making net trading profits, incurred between 15% to 50% of such profits as transaction costs.",
  "id.risk.understand": "I understand",
  "id.ddpi.title": "Sell quicker with DDPI",
  "id.ddpi.f1": "Sell without a TPIN every time",
  "id.ddpi.f2": "Place After Market Orders",
  "id.ddpi.continue": "Continue with DDPI",
  "id.ddpi.cancel": "Cancel DDPI",

  "id.edit.marital": "Marital status",
  "id.edit.married": "Married",
  "id.edit.single": "Single",
  "id.edit.father": "Father's full name",
  "id.edit.occupation": "Occupation",
  "id.edit.occupationSelect": "Select occupation",
  "id.edit.income": "What is your gross annual income?",
  "id.edit.incomeSelect": "Select annual income",
  "id.edit.experience": "Trading experience",
  "id.edit.experienceSelect": "Select trading experience",
  "id.edit.wealth": "Select source of wealth",
  "id.edit.address": "Address",
  "id.edit.info": "To change your father's name or address click Modify details and verify with Aadhaar",
  "id.edit.modify": "Modify details",
  "id.edit.confirm": "Confirm",
  "id.edit.updateFailed": "Couldn't update your details. Please try again.",
  "id.pick.occupation": "Select occupation",
  "id.pick.income": "Select annual income",
  "id.pick.experience": "Select trading experience",
  "id.pick.wealth": "Select source of wealth",
  "id.pick.save": "Done",

  "id.add.title": "Let's get started",
  "id.add.description": "We'll need just a few more details to get you started with Lemonn.",
  "id.add.mother": "Mother's full name",
  "id.add.motherPlaceholder": "Enter mother's name",
  "id.add.father": "Father's full name",
  "id.add.fatherPlaceholder": "Enter father's name",
  "id.add.errMin": "Please enter a valid name (minimum 4 characters)",
  "id.add.errMother": "Mother's name cannot be the same as your name.",
  "id.add.errFather": "Father's name cannot be the same as your name.",
  "id.add.marital": "Marital status",
  "id.add.single": "Single",
  "id.add.married": "Married",
  "id.add.experience": "Stock trading experience",
  "id.add.income": "Gross annual income",
  "id.add.occupation": "Select occupation",
  "id.add.occupationLabel": "Occupation",
  "id.add.wealth": "Source of wealth",
  "id.add.updateFailed": "Details update failed, try again",
  "id.add.timeout": "Request timed out. Please check your connection and try again.",
  "id.add.offline": "No internet connection. Please check your connection and try again.",

  "id.consent.title": "You're almost done!",
  "id.consent.description": "Before we proceed, we need your confirmation on the following information.",
  "id.consent.segmentsTitle": "Your trading segment",
  "id.consent.segmentsDescription": "This will be your mode of trading in equities.",
  "id.consent.proceed": "Proceed",
  "id.consent.submitFailed": "Couldn't submit your details. Please try again.",

  "id.reward.amcTitle": "Free AMC unlocked!",
  "id.reward.amcDescription": "Congratulations, you have unlocked free AMC! This will be activated on your successful account creation.",
  "id.reward.zeroTitle": "Zero maintenance fee unlocked!",
  "id.reward.zeroDescription": "Congratulations, you have unlocked zero maintenance fee for your account. This will be activated on your successful account creation.",

  "id.digio.initializing": "Initializing Digio workflow...",
  "id.digio.esignTitle": "E-sign with Digio",
  "id.digio.expressTitle": "Aadhaar verification with Digio",
  "id.digio.esignStep1": "Check your Aadhaar-linked mobile number",
  "id.digio.esignStep2": "Enter the OTP sent by Digio",
  "id.digio.esignStep3": "Review and e-sign your account opening form",
  "id.digio.expressStep1": "Sign in to DigiLocker with your Aadhaar",
  "id.digio.expressStep2": "Allow Lemonn to read your Aadhaar details",
  "id.digio.expressStep3": "Take a selfie when asked",
  "id.digio.cancelledTitle": "KYC cancelled",
  "id.digio.cancelledDescription": "You left the verification before it was finished. Your details are saved, so you can start again any time.",
  "id.digio.failedTitle": "Verification didn't complete",
  "id.digio.failedDescription": "Something went wrong on the verification page. Please try again, or contact support if it keeps happening.",
  "id.digio.permission": "Camera, microphone and location access is needed for verification. Please allow permissions and try again.",

  "id.express.processingTitle": "KYC verification in progress",
  "id.express.processingDescription": "Your KYC verification is in process.",
  "id.express.processingNote": "Please wait for few minutes and come back again to continue",
  "id.express.panTitle": "PAN verification failed",
  "id.express.panDescription": "Existing details do not match DigiLocker records.",
  "id.express.selfieTitle": "Selfie verification failed",
  "id.express.selfieDescription": "Please try again after sometime.",
  "id.express.tryAgain": "Try again",
  "id.panAadhaar.title": "Link your Aadhaar with PAN",
  "id.panAadhaar.description": "This is mandatory for you to start trading activities, as per National Stock Exchange.",
  "id.panAadhaar.steps": "To proceed further, please click on the link below and follow the steps mentioned there:",
  "id.panAadhaar.link": "Link my Aadhaar and PAN",

  "id.processing.label": "Processing your KYC",
  "id.processing.title": "Congrats, {name}!",
  "id.processing.description": "Congratulations, you have unlocked your rewards. You can use them on your first trade!",

  "id.wait.title": "Checking your details",
  "id.wait.description": "Please wait for a few seconds",
  "id.wait.didYouKnow": "Did you know?",
  "id.wait.fact": "India is now the 4th largest stock market globally",

  "id.hold.title": "Self verification needed",
  "id.hold.step1": "Step 1",
  "id.hold.step1Text": "To know your KRA visit",
  "id.hold.step1Link": "www.cvlkra.com",
  "id.hold.step1After": "and click on KYC Inquiry",
  "id.hold.step2": "Step 2",
  "id.hold.step2Text": "Enter your PAN, Captcha and Submit. Based on the KRA agency you get, please get yourself validated from the below links",
  "id.hold.links": "Links",
  "id.hold.cvl": "Click here for CVL link",
  "id.hold.ndml": "Click here for NDML link",
  "id.hold.karvy": "Click here for KARVY link",
  "id.hold.cams": "Click here for CAMS link",

  "id.error.title": "Something went wrong.",
  "id.error.description": "Looks like we are experiencing high traffic! Don't worry. Your request will be processed soon!",
  "id.error.serverTitle": "We couldn't open your account yet",
  "id.error.serverDescription": "Our team is looking into it. Contact support and we'll help you finish.",
  "id.support.text": "Need help with your KYC verification?",
  "id.support.partner": "Please contact your authorized partner",

  "id.status.pageTitle": "Account status",
  "id.status.pageDescription": "Each state of the Home account card, and the sheet it opens.",
  "id.status.notStarted": "Not started",
  "id.status.inProgress": "In progress",
  "id.status.processing": "Processing",
  "id.status.onHold": "On hold",
  "id.status.rejected": "Rejected",
  "id.status.addressFailed": "Address verification failed",
  "id.status.failed": "Failed",
  "id.status.completed": "Completed",
  "id.status.notStartedFno": "Not started · F&O",
  "id.status.inProgressFno": "In progress · F&O",
  "id.status.completedFno": "Completed · F&O not active",
  "id.status.completedMcx": "Completed · commodities not active",
  "id.status.fnoInFlight": "Completed · F&O under verification",
  "id.status.cardNotStarted": "Open account, win rewards",
  "id.status.cardInProgress": "Almost there to win rewards!",
  "id.status.cardProcessing": "Congratulations! Your account is under verification",
  "id.status.cardOnHold": "Self verification pending",
  "id.status.cardRejected": "Congrats! Account under review",
  "id.status.cardAddressFailed": "Account verification on hold",
  "id.status.cardFailed": "Account verification failed",
  "id.status.cardCompleted": "Congrats! Account verified",
  "id.status.cardFno": "Activate F&O",
  "id.status.cardMcx": "Activate commodities",
  "id.sheet.notStartedTitle": "Get started",
  "id.sheet.notStartedBody": "Let's kickstart your journey to build wealth.",
  "id.sheet.notStartedCta": "Open free account",
  "id.sheet.notStartedFnoTitle": "Complete KYC to activate",
  "id.sheet.notStartedFnoBody": "F&O can only be activated once the KYC for Indian Stocks is completed.",
  "id.sheet.inProgressTitle": "Almost there",
  "id.sheet.inProgressBody": "Take the final steps to start trading in India's top stocks.",
  "id.sheet.inProgressFnoBody": "Looks like you did not complete your account opening. Start from where you left off.",
  "id.sheet.inProgressCta": "Resume account opening",
  "id.sheet.processingTitle": "Account under verification",
  "id.sheet.processingBody": "Woohoo! Your account is under verification, it generally takes up to 1-2 working days",
  "id.sheet.exploreStocks": "Explore stocks",
  "id.sheet.addressTitle": "Account verification on hold",
  "id.sheet.addressBody": "We are not able to fetch your location or your location is outside India",
  "id.sheet.retryNow": "Retry now",
  "id.sheet.failedTitle": "Account creation failed",
  "id.sheet.failedBody": "Looks like your account could not be verified.",
  "id.sheet.completedTitle": "Account verified",
  "id.sheet.completedBody": "Your account has been successfully verified.",
  "id.sheet.startTrading": "Start trading",
  "id.sheet.fnoTitle": "Activate F&O",
  "id.sheet.fnoBody": "Activate F&O to get Zero Maintenance Fee for a lifetime!",
  "id.sheet.mcxTitle": "Activate commodities",
  "id.sheet.mcxBody": "Activate Commodities to get Zero Maintenance Fee for a lifetime!",
  "id.sheet.verifyNow": "Verify now",
  "id.sheet.okay": "Okay"
}
```

### `src/flows/account/copy.json`

```json
{
  "page.help": "Help",
  "page.step": "Step {n}/{total}",
  "stage.basic": "Basic verification",
  "stage.verify": "Verify details",
  "stage.additional": "Additional details",
  "stage.declarations": "Declarations",
  "stage.bank": "Bank details",
  "stage.nominee": "Nominee",

  "common.submit": "Submit",
  "common.continue": "Continue",
  "common.confirm": "Confirm",
  "common.okay": "Okay",
  "common.close": "Close",
  "common.contactSupport": "Contact support",
  "common.tryAgain": "Try again",
  "common.doItLater": "Do it later",
  "common.processing": "Processing",
  "common.edit": "Edit",
  "common.or": "OR",
  "common.actions": "Actions",

  "toast.generic": "Something went wrong. Please try again.",

  "exit.title": "Are you sure?",
  "exit.description": "You are just few steps away to win zero account maintenance fee.",
  "exit.later": "Do it later",
  "exit.continue": "Continue",
  "exit.manualUpload": "Manual upload",
  "exit.skipFno": "Skip F&O",

  "displayError.badge": "KYC on hold",
  "displayError.title": "We couldn’t verify your PAN",
  "displayError.point1": "The PAN you entered is linked to another account.",
  "displayError.point2": "Use your own PAN, or reach out to us and we’ll help.",
  "displayError.footer": "We reply between 9:00 AM – 8:00 PM IST",
  "displayError.chat": "Chat with us",
  "displayError.reach": "Reach out to us",
  "displayError.continueKyc": "Continue KYC"
}
```

### `src/flows/account/copy.ts`

```ts
import { makeCopy } from '../../shared/copy'
import shared from './copy.json'
import identity from './copy.identity.json'
import bank from './copy.bank.json'

/**
 * Every user-facing string of this flow: copy.json (shared pieces), copy.identity.json (PAN → e-sign) and
 * copy.bank.json (bank, nominee, F&O, review). Read with t('key') / t('key', { name }).
 */
export const t = makeCopy('account', { ...shared, ...identity, ...bank })
```

### `src/flows/account/data.bank.ts`

```ts
import { bankAccount, user } from '../../shared/data/user'

/**
 * Sample values and rules for the bank, nominee, F&O proof and review screens (the account flow's second half).
 * The user and bank are the shared FICTIONAL ones (src/shared/data/user.ts). Rules are the live app's (kyc feature).
 */
export { bankAccount, user }

// ---- Bank ------------------------------------------------------------------------------------------------------------

/** Handle chips under the UPI field: tapping one replaces the text after "@". (Live list: AppConstants.kycUpiHandles, not read in full.) */
export const UPI_HANDLES = ['@okicici', '@oksbi', '@okaxis', '@ybl', '@paytm', '@ibl'] as const
export const UPI_PATTERN = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/
export const IFSC_PATTERN = /^[A-Z]{4}0[A-Z0-9]{6}$/
export const sampleUpi = 'rohan.mehta@okhdfcbank'
export const sampleInvalidUpi = 'rohan.mehta@'
export const accountTypes = ['savings', 'current'] as const
export type AccountType = (typeof accountTypes)[number]

/** Live: account number is digits, 9 to 18 of them. */
export const ACCOUNT_MIN = 9
export const ACCOUNT_MAX = 18
export const IFSC_LENGTH = 11

/** Seconds on the confirmation sheet's "Use this bank in N s" (live: kycBankAutoSelectTimeout). */
export const AUTO_SELECT_SECONDS = 5
/** Live: verifying V2 shows "Taking longer than usual" after 45 s. */
export const SLOW_AFTER_SECONDS = 45
/** Penny-drop loading V1: "this might take up to 30 seconds". */
export const PENNY_DROP_AMOUNT = 1
export const PENNY_DROP_SECONDS = 30

/** UPI apps the link-via-UPI sheet / page offers (live: GPay, PhonePe, Paytm that are installed, max 3). */
export const upiApps = [
  { id: 'gpay', name: 'Google Pay', glyph: 'G' },
  { id: 'phonepe', name: 'PhonePe', glyph: 'P' },
  { id: 'paytm', name: 'Paytm', glyph: 'P' },
] as const

export type PennyDropErrorCode = 'default' | 'fuzzy' | 'duplicate'

/** Add-bank sample: what the journey prefill / manual form is filled with. */
export const sampleBank = { ...bankAccount, ifscBranch: bankAccount.branch }

// ---- Nominee ---------------------------------------------------------------------------------------------------------

export const relationships = ['mother', 'father', 'daughter', 'son', 'spouse'] as const
export type NomineeRelationship = (typeof relationships)[number]
export const NOMINEE_MAX = 10
export const NOMINEE_MIN_NAME = 4
/** Live age rules against the user's own date of birth. */
export const PARENT_GAP_YEARS = 15
export const CHILD_GAP_YEARS = 15
export const SPOUSE_GAP_YEARS = 30

export type Nominee = {
  name: string
  relationship: NomineeRelationship
  dob: string
  aadhaarLast4: string
  share: number
  guardian?: { name: string; relationship: NomineeRelationship }
}

export const nomineeAdult: Nominee = { name: 'Meera Mehta', relationship: 'mother', dob: '12 Mar 1968', aadhaarLast4: '4821', share: 100 }
export const nomineeMinor: Nominee = {
  name: 'Aarav Mehta',
  relationship: 'son',
  dob: '04 Jun 2012',
  aadhaarLast4: '',
  share: 100,
  guardian: { name: 'Rohan Mehta', relationship: 'father' },
}

/** Three nominees (shares floor(100/3), the remainder to the last). */
export const nomineesThree: Nominee[] = [
  { name: 'Meera Mehta', relationship: 'mother', dob: '12 Mar 1968', aadhaarLast4: '4821', share: 33 },
  { name: 'Suresh Mehta', relationship: 'father', dob: '02 Nov 1965', aadhaarLast4: '', share: 33 },
  { name: 'Aarav Mehta', relationship: 'son', dob: '04 Jun 2012', aadhaarLast4: '', share: 34, guardian: { name: 'Rohan Mehta', relationship: 'father' } },
]

/** Ten nominees: the maximum (shares of 10 each). */
export const nomineesMax: Nominee[] = Array.from({ length: NOMINEE_MAX }, (_, i) => ({
  name: ['Meera Mehta', 'Suresh Mehta', 'Anita Mehta', 'Kabir Mehta', 'Diya Mehta', 'Nisha Rao', 'Vikram Rao', 'Pooja Shah', 'Rahul Shah', 'Isha Shah'][i],
  relationship: (['mother', 'father', 'spouse', 'son', 'daughter', 'mother', 'father', 'spouse', 'son', 'daughter'] as const)[i],
  dob: '15 Jan 1980',
  aadhaarLast4: '',
  share: 10,
}))

export const sampleNominee = {
  address: '12, Linking Road, Bandra West',
  city: 'Mumbai',
  pincode: '400050',
  email: 'meera.mehta@gmail.com',
  phone: '9820012345',
}
export const PHONE_PATTERN = /^[6-9][0-9]{9}$/

// ---- OTP -------------------------------------------------------------------------------------------------------------

export const OTP_LENGTH = 6
export const WRONG_OTP = '000000'

// ---- F&O income proof ------------------------------------------------------------------------------------------------

/** Live: PDF only, max 10 MB. */
export const MAX_FILE_MB = 10
export const sampleFile = { name: 'HDFC_bank_statement_Nov2026.pdf', size: '1.2 MB' }
export const validDocuments = ['itr', 'salary', 'demat', 'bank'] as const

/** AA loading duration, seconds (live: aaLoadingScreenDuration). */
export const AA_LOADING_SECONDS = 4

export type Broker = { id: string; name: string; initial: string }
/** Brokers the live config offers (Groww, Angel One are the ones with app detection). */
export const brokers: Broker[] = [
  { id: 'groww', name: 'Groww', initial: 'G' },
  { id: 'angelone', name: 'Angel One', initial: 'A' },
]
export const brokerEmail = 'statements@lemonn.co'

// ---- Segments --------------------------------------------------------------------------------------------------------

export type SegmentCase = 'both' | 'commodity' | 'fno'
export const carousels: Record<SegmentCase, string[]> = {
  both: ['Nifty', 'Sensex', 'BankNifty', 'Gold', 'Lead'],
  commodity: ['Gold', 'Silver', 'Lead', 'Natural Gas', 'Crude Oil'],
  fno: ['Nifty', 'Sensex', 'BankNifty', 'Bankex', 'Finnifty'],
}

// ---- Review ----------------------------------------------------------------------------------------------------------

export type DeclarationId = 'running' | 'ddpi' | 'bseStar' | 'resident' | 'pep' | 'sebi' | 'periodic' | 'ecn'

export const reviewSample: {
  pan: { name: string; pan: string }
  personal: Record<string, string>
  bank: { accountNumber: string; ifsc: string; type: string }
  nominee: { name: string; relationship: string; dob: string; share: string }
  segments: string[]
  declarations: { id: DeclarationId; value: string }[]
} = {
  pan: { name: user.name, pan: user.pan },
  personal: {
    fullName: user.name,
    fatherName: user.fatherName,
    motherName: 'Meera Mehta',
    maritalStatus: 'Single',
    occupation: 'Private sector',
    annualIncome: '₹5 lakh to ₹10 lakh',
    tradingExperience: '1 to 5 years',
  },
  bank: { accountNumber: bankAccount.accountNumber, ifsc: bankAccount.ifsc, type: 'Savings' },
  nominee: { name: nomineeAdult.name, relationship: 'Mother', dob: nomineeAdult.dob, share: '100%' },
  segments: ['F&O (Futures & Options)', 'Cash/MF'],
  declarations: [
    { id: 'running', value: '90 days' },
    { id: 'ddpi', value: 'Yes' },
    { id: 'bseStar', value: 'Yes' },
    { id: 'resident', value: 'Yes' },
    { id: 'pep', value: 'No' },
    { id: 'sebi', value: 'No' },
    { id: 'periodic', value: 'Not holding' },
    { id: 'ecn', value: 'Yes' },
  ],
}

// ---- Nominee rules ---------------------------------------------------------------------------------------------------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "14 Aug 1996" → a Date (the prototype keeps dates as text, like the live form). */
export function parseDate(text: string): Date | null {
  const [d, m, y] = text.split(' ')
  const month = MONTHS.indexOf(m)
  return month < 0 || !y ? null : new Date(Number(y), month, Number(d))
}

export const formatDate = (d: Date) => `${String(d.getDate()).padStart(2, '0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`

export const yearsBetween = (from: Date, to: Date) => (to.getTime() - from.getTime()) / (365.25 * 24 * 3600 * 1000)

/** Today for the age rules: fixed so the board and the prototype agree. */
export const TODAY = new Date(2026, 11, 9)

export type DobError = 'parent' | 'child' | 'spouse' | null

/** Live age-gap rules against the user's own date of birth: parents > 15 older, children > 15 younger, spouse gap < 30. */
export function dobError(relationship: NomineeRelationship | '', dob: string): DobError {
  const nominee = parseDate(dob)
  const own = parseDate(user.dob)
  if (!nominee || !own || !relationship) return null
  const older = yearsBetween(nominee, own) // + when the nominee is older than the user
  if (relationship === 'mother' || relationship === 'father') return older > PARENT_GAP_YEARS ? null : 'parent'
  if (relationship === 'son' || relationship === 'daughter') return -older > CHILD_GAP_YEARS ? null : 'child'
  return Math.abs(older) < SPOUSE_GAP_YEARS ? null : 'spouse'
}

/** Under 18 and a son, daughter or spouse → the guardian block shows. */
export function isMinor(relationship: NomineeRelationship | '', dob: string) {
  const d = parseDate(dob)
  return Boolean(d && relationship && ['son', 'daughter', 'spouse'].includes(relationship) && yearsBetween(d, TODAY) < 18)
}

/** Names the form already has, for "Nominee name already added". */
export const addedNomineeNames = ['Meera Mehta']
```

### `src/flows/account/data.identity.ts`

```ts
/** Identity half of Account opening: sample values, option lists and the rules the live app applies. */

/** PAN: five letters, four digits, one letter (live regex). */
export const PAN_PATTERN = /^[A-Z]{5}[0-9]{4}[A-Z]$/
export const PAN_LENGTH = 10
/** Email: the live regex. */
export const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
export const OTP_LENGTH = 6
/** Prototype: this code is "wrong". */
export const WRONG_OTP = '000000'
export const RESEND_AFTER_S = 60
/** Onboarding email: seconds until Skip shows. */
export const SKIP_AFTER_S = 5
/** Auto-redirect page: counts 3, 2, 1 then moves on. */
export const REDIRECT_S = 3
/** Names: letters and spaces only, at least 4. */
export const NAME_MIN = 4
export const PAST_ACTION_MIN = 4

/** Sample values (fictional user: src/shared/data/user.ts). */
export const sample = {
  panPrefilled: 'ABCPM1234K',
  address: 'B-402, Sea Breeze Apartments, Andheri West, Mumbai, Maharashtra 400053',
  income: '5 - 10 lakhs',
  experience: '1 - 2 years',
  wealth: 'Salary',
  mother: 'Meena Mehta',
  nomineeName: 'Anita Mehta',
  nomineeRelationship: 'Mother',
  dobParts: { y: 1996, m: 7, d: 14 },
}

/** Option lists (live Additional details / Personal details edit). */
export const maritalOptions = ['single', 'married'] as const
export const experienceOptions = ['Less than 1 year', '1 - 2 years', '2 - 5 years', 'More than 5 years']
export const incomeOptions = ['Below 1 lakh', '1 - 5 lakhs', '5 - 10 lakhs', '10 - 25 lakhs', '25 lakhs - 1 crore', 'More than 1 crore']
export const occupationOptions = ['Private sector', 'Public sector', 'Business', 'Professional', 'Agriculturist', 'Retired', 'Housewife', 'Student', 'Forex dealer', 'Government service', 'Others']
export const wealthOptions = ['Salary', 'Business', 'Gift', 'Ancestral property', 'Rental income', 'Prize money', 'Royalty', 'Others']

export type PickerKind = 'occupation' | 'income' | 'experience' | 'wealth'
export const pickerOptions: Record<PickerKind, string[]> = { occupation: occupationOptions, income: incomeOptions, experience: experienceOptions, wealth: wealthOptions }

/** Commodities: capacity options in the live order, default Others (retail). */
export const capacityOptions = ['capOthers', 'capProprietary', 'capForeign', 'capValueChain', 'capFarmer'] as const
export type Capacity = (typeof capacityOptions)[number]

/** Fetching details V2: steps and their thresholds (live: 15 s bar, 0.33 / 0.66 / 1.0). Prototype runs it faster. */
export const FETCH_TOTAL_MS = 6000
export const fetchSteps = ['pan', 'personal', 'bank'] as const

/** Digio SDK result codes the live app gets back, and which state they draw here. */
export const digioResults = { success: 1001, cancelled: -1000, failed: 1002, permissionDenied: 1008 } as const

/** Mismatch results of the PAN details page (page_properties.status) → the toast. */
export const panDetailsStatuses = ['NAME_MISMATCH', 'DOB_MISMATCH', 'NAME_DOB_MISMATCH', 'INVALID_DETAILS', 'SOMETHING_WENT_WRONG'] as const
export type PanDetailsStatus = (typeof panDetailsStatuses)[number]
```

### `src/flows/account/flow.bank.tsx`

```tsx
import type { ReactNode } from 'react'
import type { FlowScreen, Go } from '../types'
import { IDS } from './ids'
import { InfoSheet } from './components/InfoSheet'

import { t } from './copy'
import { Loader } from '@l3/components/Loader'
import { Stack } from '@l3/components/Stack'
import {
  bankAccount, nomineeAdult, nomineesMax, nomineesThree, sampleInvalidUpi, sampleNominee, sampleUpi,
} from './data.bank'
import { AddBankDetails, type BankForm } from './screens/bank/AddBank'
import { BankVerified, ConfirmBankPage, PennyDropError, PennyDropLoading, PennyDropUpiPage } from './screens/bank/BankPages'
import { AaLoading, AaRetry, AaSdk, BrokerLogin, BrokerProgress, BrokerSubmitted, FnoSuccess, ManualUpload, RddPage, UploadSuccess } from './screens/bank/Fno'
import { AddNominee, NomineeListing, SkipNomineeOtp, type NomineeForm } from './screens/bank/Nominee'
import { ReviewDetails } from './screens/bank/Review'
import { AaAutoFetchSheet, BankConfirmationSheet, BankErrorSheet, LinkViaUpiSheet, PennyErrorSheetV2, VerifyingSheet } from './sheets/bank/BankSheets'
import {
  BrokerFallbackSheet, BrokerFetchFailedSheet, BrokerReadySheet, BrokerRedirectSheet, BrokerUploadFailedSheet, DdpiSheet, EmailConfirmSheet, EmailFoundSheet,
  EmailForwardSheet, EnableFnoSheet, NoIncomeProofSheet, RddConsentSheet, RiskDisclosureSheet, SegmentIntroSheet,
} from './sheets/bank/FnoSheets'
import { ExitSheet } from './sheets/Common'
import { LegacySkipSheet, NoNomineeSheet, NomineeDeclarationSheet, NomineeViewSheet, ShareSheet } from './sheets/bank/NomineeSheets'

const a = (n: number) => `account-${n}`

type Def = Omit<FlowScreen, 'id' | 'figma'> & { n: number }
const screen = ({ n, ...rest }: Def): FlowScreen => ({ id: a(n), figma: '', ...rest })

// ---- Bank: sample states of the form -------------------------------------------------------------------------------
const manualFilled: Partial<BankForm> = { mode: 'manual', account: bankAccount.accountNumber, confirm: bankAccount.accountNumber, ifsc: bankAccount.ifsc, type: 'savings' }
const manualWrong: Partial<BankForm> = { mode: 'manual', account: '1234', confirm: '1235', ifsc: 'HDFC12' }

/** The add-bank form under a sheet (the live app opens these sheets over the form). */
const bankForm = (go: Go, initial: Partial<BankForm>, sheet?: ReactNode) => (
  <AddBankDetails initial={initial} sheet={sheet} onContinue={(mode) => go(mode === 'upi' ? a(70) : a(69))} />
)

// ---- Nominee: sample states of the form ----------------------------------------------------------------------------
const nomAdult: Partial<NomineeForm> = { relationship: 'mother', name: nomineeAdult.name, dob: nomineeAdult.dob, aadhaar: nomineeAdult.aadhaarLast4 }

const nomineeForm = (go: Go, initial?: Partial<NomineeForm>, extra?: { sheet?: ReactNode; dobOpen?: boolean; showErrors?: boolean }) => (
  <AddNominee initial={initial} {...extra} onBack={() => go(IDS.confirmDetails)} onSkip={() => go(a(98))} onAdd={() => go(a(99))} />
)

const listing = (go: Go, nominees = nomineesThree, extra?: { editing?: boolean; sheet?: ReactNode; readOnly?: boolean }) => (
  <NomineeListing nominees={nominees} {...extra} onBack={() => go(a(90))} onAdd={() => go(a(90))} onDone={() => go(a(110))} onShare={() => go(a(108))} />
)

// ---- F&O: the CAMS page under the broker sheets, the broker login under its sheets -----------------------------------
const aaSdk = (go: Go, sheet?: ReactNode) => <AaSdk next={a(140)} sheet={sheet} onSkip={() => go(a(112))} onBack={() => go(a(112))} />
const brokerLogin = (go: Go, sheet?: ReactNode) => <BrokerLogin sheet={sheet} onBack={() => go(a(111))} />
const rddPage = (go: Go, sheet?: ReactNode) => <RddPage sheet={sheet} onActivate={() => go(a(146))} onLater={() => go(IDS.home)} />

/** Fetching sheet over the broker login while Lemonn drives the report pages (dismissible; moves on by itself). */
const fetchingSheet = (go: Go) => (
  <InfoSheet title={t('bk.fetching.title')} description={t('bk.fetching.description')} onClose={() => go(a(125))} next={a(127)} nextAfter={3000}>
    <Stack align="center"><Loader size="lg" label={t('bk.fetching.title')} /></Stack>
  </InfoSheet>
)

/**
 * Bank, nominee, F&O income proof, review and F&O results (account-60…149): the live app's screens and cases, restyled in L3.
 * Happy path: Add bank details (60) → verifying (69 / 70) → Bank verified (86) → nominee declaration (88) → Add nominee (90) →
 * listing (99) → AA loading (110) → CAMS (111) → Review details (140) → e-sign. Every other case is a state of one of these.
 */
export const bankScreens: FlowScreen[] = [
  // ---- Bank --------------------------------------------------------------------------------------------------------
  screen({ n: 60, section: 'bank', name: 'Add bank details · UPI', group: 'bank-add', note: 'Task bank. Radio panel "Fetch via UPI ID" (Faster) is the default when bankUpiEnabled is on; handle chips replace the text after "@". Continue fires UPI → 70, manual → 69.', render: (go) => bankForm(go, { mode: 'upi' }) }),
  screen({ n: 61, section: 'bank', name: 'Add bank details · invalid UPI ID', group: 'bank-add', stateOf: a(60), render: (go) => <AddBankDetails initial={{ mode: 'upi', upi: sampleInvalidUpi }} showErrors onContinue={() => go(a(70))} /> }),
  screen({ n: 62, section: 'bank', name: 'Add bank details · UPI ID filled', group: 'bank-add', stateOf: a(60), render: (go) => bankForm(go, { mode: 'upi', upi: sampleUpi }) }),
  screen({ n: 63, section: 'bank', name: 'Add bank details · manual', group: 'bank-add', note: 'Reached from "Select another bank", "Link bank account manually" and Edit bank details.', render: (go) => bankForm(go, { mode: 'manual' }) }),
  screen({ n: 64, section: 'bank', name: 'Add bank details · manual, all errors', group: 'bank-add', stateOf: a(63), note: 'Account number 9 to 18 digits, accounts must match (paste off), IFSC pattern ^[A-Z]{4}0[A-Z0-9]{6}.', render: (go) => <AddBankDetails initial={manualWrong} showErrors onContinue={() => go(a(69))} /> }),
  screen({ n: 65, section: 'bank', name: 'Add bank details · manual, IFSC found', group: 'bank-add', stateOf: a(63), note: 'A valid IFSC shows the branch under the field (IFSC lookup); Savings / Current radios.', render: (go) => bankForm(go, manualFilled) }),
  screen({ n: 66, section: 'bank', name: 'Add bank details · UPI off', group: 'bank-add', stateOf: a(60), note: 'bankUpiEnabled off (the live default) or opened from the bank list after KYC (fromBankDetails: back arrow, no stepper): manual form only.', render: (go) => <AddBankDetails upiEnabled={false} onContinue={() => go(a(69))} /> }),
  screen({ n: 67, section: 'bank', name: 'Bank confirmation sheet', group: 'bank-add', stateOf: a(60), note: 'The journey already had account details (prefill).', render: (go) => bankForm(go, { mode: 'upi' }, <BankConfirmationSheet onUse={() => go(a(69))} onOther={() => go(a(63))} />) }),
  screen({ n: 68, section: 'bank', name: 'Bank confirmation sheet · countdown', group: 'bank-add', stateOf: a(67), note: 'Auto bank select on: "Use this bank in N s" fires by itself at 0.', render: (go) => bankForm(go, { mode: 'upi' }, <BankConfirmationSheet countdown onUse={() => go(a(69))} onOther={() => go(a(63))} />) }),
  screen({ n: 69, section: 'bank', name: 'Verifying bank · V1', group: 'bank-add', note: 'Can’t be dismissed. Manual details: the ₹1 deposit message.', render: () => bankForm(() => {}, manualFilled, <VerifyingSheet next={a(86)} />) }),
  screen({ n: 70, section: 'bank', name: 'Verifying bank · V1, UPI', group: 'bank-add', note: 'UPI ID: "fetching bank details" copy.', render: () => bankForm(() => {}, { mode: 'upi', upi: sampleUpi }, <VerifyingSheet upi next={a(86)} />) }),
  screen({ n: 71, section: 'bank', name: 'Verifying payment · V2', group: 'bank-add', stateOf: a(76), render: () => bankForm(() => {}, manualFilled, <VerifyingSheet version="v2" next={a(86)} />) }),
  screen({ n: 72, section: 'bank', name: 'Verifying payment · V2, taking longer', group: 'bank-add', stateOf: a(71), note: 'After 45 s: "Taking longer than usual" with Link bank account manually.', render: (go) => bankForm(go, manualFilled, <VerifyingSheet version="v2" slow onManual={() => go(a(63))} />) }),
  screen({ n: 73, section: 'bank', name: 'Name mismatch sheet', group: 'bank-add', stateOf: a(63), note: 'BANK_DETAILS_DONT_MATCH. Edit bank details only while retries are left.', render: (go) => bankForm(go, manualFilled, <BankErrorSheet kind="mismatch" onEdit={() => go(a(63))} />) }),
  screen({ n: 74, section: 'bank', name: 'Name mismatch sheet · no retries', group: 'bank-add', stateOf: a(63), note: 'No retries left: only Contact support.', render: (go) => bankForm(go, manualFilled, <BankErrorSheet kind="mismatch" retries={false} onEdit={() => go(a(63))} />) }),
  screen({ n: 75, section: 'bank', name: 'Duplicate account sheet', group: 'bank-add', stateOf: a(63), note: 'DUPLICATE_BANK_ACCOUNT.', render: (go) => bankForm(go, manualFilled, <BankErrorSheet kind="duplicate" onEdit={() => go(a(63))} />) }),
  screen({ n: 76, section: 'bank', name: 'Link bank via UPI sheet · V2', group: 'bank-add', stateOf: a(60), note: 'Task reverse_penny_drop_upi_page_v2. Up to 3 installed UPI apps (first picked). Can’t be dismissed. No UPI app found: the manual form stays.', render: (go) => bankForm(go, { mode: 'manual' }, <LinkViaUpiSheet onSend={() => go(a(71))} onManual={() => go(a(63))} />) }),
  screen({ n: 77, section: 'bank', name: 'Link bank account · UPI page V1', stateOf: a(60), note: 'Task reverse_penny_drop_upi_page. Pick a UPI app, Proceed pays ₹1; or add the bank manually.', render: (go) => <PennyDropUpiPage onProceed={() => go(a(79))} onManual={() => go(a(63))} /> }),
  screen({ n: 78, section: 'bank', name: 'Link bank account · no UPI apps', stateOf: a(77), render: (go) => <PennyDropUpiPage noApps onManual={() => go(a(63))} /> }),
  screen({ n: 79, section: 'bank', name: 'Verifying payment status · V1', note: 'Task reverse_penny_drop_loading_screen. Live: websocket + 5 s poll.', render: () => <PennyDropLoading next={a(85)} /> }),
  screen({ n: 80, section: 'bank', name: 'Penny-drop error · something went wrong', stateOf: a(79), note: 'Task reverse_penny_drop_error, code SOMETHING_WENT_WRONG (and any other).', render: (go) => <PennyDropError code="default" onNext={() => go(a(60))} /> }),
  screen({ n: 81, section: 'bank', name: 'Penny-drop error · bank details don’t match', stateOf: a(79), note: 'Code REVERSE_PENNY_DROP_FUZZY_MATCH_FAIL.', render: (go) => <PennyDropError code="fuzzy" onNext={() => go(a(63))} /> }),
  screen({ n: 82, section: 'bank', name: 'Penny-drop error · bank details already exist', stateOf: a(79), note: 'Code REVERSE_PENNY_DUPLICATE_BANK_ACCOUNT_FAIL.', render: (go) => <PennyDropError code="duplicate" onNext={() => go(a(63))} /> }),
  screen({ n: 83, section: 'bank', name: 'Penny-drop error sheet · name mismatch (V2)', group: 'bank-add', stateOf: a(71), note: 'Can’t be dismissed. FUZZY_MATCH_FAIL.', render: (go) => bankForm(go, manualFilled, <PennyErrorSheetV2 fuzzy onManual={() => go(a(63))} />) }),
  screen({ n: 84, section: 'bank', name: 'Penny-drop error sheet · something went wrong (V2)', group: 'bank-add', stateOf: a(71), note: 'Any other failure, and the 5-minute poll timeout.', render: (go) => bankForm(go, manualFilled, <PennyErrorSheetV2 onManual={() => go(a(63))} />) }),
  screen({ n: 85, section: 'bank', name: 'Confirm bank details', note: 'Task reverse_penny_drop_success: read-only account, IFSC and UPI ID; Savings / Current.', render: (go) => <ConfirmBankPage onConfirm={() => go(a(86))} /> }),
  screen({ n: 86, section: 'bank', name: 'Bank verified', note: 'Task bank_added_successfully. Auto-advances after 2 s to the nominee declaration.', render: (go) => <BankVerified next={a(88)} onContinue={() => go(a(88))} /> }),
  screen({ n: 87, section: 'bank', name: 'Bank statement required sheet', group: 'bank-add', stateOf: a(60), note: 'Task aa_auto_fetch after the bank (V2): 3-step timeline, Continue after 2 s.', render: (go) => bankForm(go, manualFilled, <AaAutoFetchSheet next={a(110)} onContinue={() => go(a(110))} />) }),

  // ---- Nominee -----------------------------------------------------------------------------------------------------
  screen({ n: 88, section: 'nominee', name: 'Nominee declaration sheet', note: 'After Bank verified when ten nominees are allowed. Add → the add page; Continue without nominee → OTP.', render: (go) => <BankVerified sheet={<NomineeDeclarationSheet onAdd={() => go(a(90))} onContinue={() => go(a(100))} />} /> }),
  screen({ n: 89, section: 'nominee', name: 'Skip nominee sheet · one-page KYC', group: 'nominee-add', stateOf: a(90), note: 'Legacy confirm (nominee limit flag off, one-page KYC). Skip → Confirm details.', render: (go) => nomineeForm(go, undefined, { sheet: <LegacySkipSheet onCancel={() => go(a(90))} onSkip={() => go(IDS.confirmDetails)} /> }) }),
  screen({ n: 90, section: 'nominee', name: 'Add nominee', group: 'nominee-add', note: 'Task nominee_details. Type a name equal to yours for "cannot be same as your name", fewer than 4 letters for the minimum, or a listed name for "already added". Parents must be older, children younger, a spouse within a gap (see the DOB errors).', render: (go) => nomineeForm(go) }),
  screen({ n: 91, section: 'nominee', name: 'Add nominee · filled', group: 'nominee-add', stateOf: a(90), render: (go) => nomineeForm(go, nomAdult) }),
  screen({ n: 92, section: 'nominee', name: 'Add nominee · name error', group: 'nominee-add', stateOf: a(90), render: (go) => nomineeForm(go, { relationship: 'mother', name: 'Rohan Mehta' }, { showErrors: true }) }),
  screen({ n: 93, section: 'nominee', name: 'Add nominee · date of birth error', group: 'nominee-add', stateOf: a(90), note: 'Three rules against your own date of birth: parent more than 15 years older, child more than 15 years younger, spouse gap under 30 years. Shown: child.', render: (go) => nomineeForm(go, { relationship: 'son', name: 'Kabir Mehta', dob: '03 Jan 2005' }, { showErrors: true }) }),
  screen({ n: 94, section: 'nominee', name: 'Nominee date of birth sheet', group: 'nominee-add', stateOf: a(90), render: (go) => nomineeForm(go, { relationship: 'mother', name: nomineeAdult.name }, { dobOpen: true }) }),
  screen({ n: 95, section: 'nominee', name: 'Add nominee · minor, guardian', group: 'nominee-add', stateOf: a(90), note: 'Under 18 and a son, daughter or spouse: guardian name and "Guardian is your" (tap again to clear); both or neither.', render: (go) => nomineeForm(go, { relationship: 'son', name: 'Aarav Mehta', dob: '04 Jun 2012' }) }),
  screen({ n: 96, section: 'nominee', name: 'Add nominee · other contact details', group: 'nominee-add', stateOf: a(90), note: 'The "same as yours" tick is on by default; unticked it opens address, city, pincode, email and phone (all optional).', render: (go) => nomineeForm(go, { ...nomAdult, same: false }) }),
  screen({ n: 97, section: 'nominee', name: 'Add nominee · contact errors', group: 'nominee-add', stateOf: a(90), render: (go) => nomineeForm(go, { ...nomAdult, same: false, address: sampleNominee.address, city: sampleNominee.city, pincode: '4000', email: 'meera.mehta@', phone: '12345' }, { showErrors: true }) }),
  screen({ n: 98, section: 'nominee', name: 'No nominee declaration sheet', group: 'nominee-add', note: 'Skip with no nominee added. Closing stays on the page.', render: (go) => nomineeForm(go, undefined, { sheet: <NoNomineeSheet onClose={() => go(a(90))} onContinue={() => go(a(100))} /> }) }),
  screen({ n: 99, section: 'nominee', name: 'Nominee listing · one nominee', group: 'nominee-list', note: 'Task addNominee / addNomineeListing. A card per nominee, share badge; tap a card to set shares.', render: (go) => listing(go, [nomineeAdult]) }),
  screen({ n: 100, section: 'nominee', name: 'Skip nominee OTP', group: 'nominee-otp', note: 'Sends the code by itself on entry. "000000" is the wrong code.', render: (go) => <SkipNomineeOtp state="sending" next={undefined} onBack={() => go(a(88))} onVerified={() => go(a(103))} onWrong={() => go(a(102))} /> }),
  screen({ n: 101, section: 'nominee', name: 'Skip nominee OTP · code typed', group: 'nominee-otp', stateOf: a(100), render: (go) => <SkipNomineeOtp state="typing" onBack={() => go(a(88))} onVerified={() => go(a(103))} onWrong={() => go(a(102))} /> }),
  screen({ n: 102, section: 'nominee', name: 'Skip nominee OTP · wrong code', group: 'nominee-otp', note: 'Incorrect OTP toast; the boxes clear.', render: (go) => <SkipNomineeOtp state="wrong" onBack={() => go(a(88))} onVerified={() => go(a(103))} onWrong={() => go(a(102))} /> }),
  screen({ n: 103, section: 'nominee', name: 'Skip nominee OTP · verified', group: 'nominee-otp', note: 'Success toast, then the next task (F&O income proof).', render: () => <SkipNomineeOtp state="verified" next={a(110)} /> }),
  screen({ n: 104, section: 'nominee', name: 'Nominee view sheet', group: 'nominee-list', stateOf: a(99), note: 'From account details (view only): Okay, and "Add nominee" while under 10. Editing needs Contact support.', render: (go) => listing(go, [nomineeAdult], { readOnly: true, sheet: <NomineeViewSheet nominee={nomineeAdult} count={1} onClose={() => go(a(99))} onAdd={() => go(a(90))} /> }) }),
  screen({ n: 105, section: 'nominee', name: 'Nominee listing · several', group: 'nominee-list', stateOf: a(99), note: 'Shares split evenly (floor of 100 / n, the remainder to the last).', render: (go) => listing(go) }),
  screen({ n: 106, section: 'nominee', name: 'Nominee listing · at the maximum', group: 'nominee-list', stateOf: a(99), note: 'Ten nominees (three if the limit flag is off): only Continue.', render: (go) => listing(go, nomineesMax) }),
  screen({ n: 107, section: 'nominee', name: 'Nominee listing · edit mode', group: 'nominee-list', stateOf: a(99), note: 'Edit shows a delete icon per nominee; shares re-split evenly.', render: (go) => listing(go, nomineesThree, { editing: true }) }),
  screen({ n: 108, section: 'nominee', name: '% share sheet', group: 'nominee-list', render: (go) => listing(go, nomineesThree, { sheet: <ShareSheet nominees={nomineesThree} onClose={() => go(a(105))} onContinue={() => go(a(105))} /> }) }),
  screen({ n: 109, section: 'nominee', name: '% share sheet · errors', group: 'nominee-list', stateOf: a(108), note: 'Not a number, under 1%, over 100%, and a total other than 100 (with how much to reduce).', render: (go) => listing(go, nomineesThree, { sheet: <ShareSheet nominees={nomineesThree} values={['0', '', '101']} onClose={() => go(a(105))} onContinue={() => go(a(105))} /> }) }),

  // ---- F&O income proof --------------------------------------------------------------------------------------------
  screen({ n: 110, section: 'fno', name: 'Activate F&O · loading (CAMS)', note: 'Task aa_auto_fetch. Submits by itself, then CAMSfinserv. A trade-ready user with F&O not started goes to the RDD page (136) instead.', render: () => <AaLoading next={a(111)} /> }),
  screen({ n: 111, section: 'fno', name: 'Activate F&O · account aggregator', group: 'aa-sdk', note: 'HANDOFF: CAMSfinserv / OneMoney pages in a webview (task trigger_aa_sdk). Back and Skip open the exit sheet.', render: (go) => aaSdk(go) }),
  screen({ n: 112, section: 'fno', name: 'Exit sheet · manual upload', group: 'aa-sdk', render: (go) => aaSdk(go, <ExitSheet onManualUpload={() => go(a(115))} onStay={() => go(a(111))} onLater={() => go(IDS.home)} />) }),
  screen({ n: 113, section: 'fno', name: 'Unable to fetch data · try again', stateOf: a(111), note: 'Task aa_retry_screen. Do it later goes to the app.', render: (go) => <AaRetry retry onPrimary={() => go(a(110))} onLater={() => go(IDS.home)} /> }),
  screen({ n: 114, section: 'fno', name: 'Unable to fetch data · customer support', stateOf: a(113), note: 'Task aa_customer_support.', render: () => <AaRetry retry={false} /> }),
  screen({ n: 115, section: 'fno', name: 'Upload income proof', group: 'manual-upload', note: 'PDF only, max 10 MB. Tap the card to walk empty → uploading → uploaded.', render: (go) => <ManualUpload onBack={() => go(a(111))} onSubmit={() => go(a(121))} /> }),
  screen({ n: 116, section: 'fno', name: 'Upload income proof · uploading', group: 'manual-upload', stateOf: a(115), render: (go) => <ManualUpload state="uploading" onSubmit={() => go(a(121))} /> }),
  screen({ n: 117, section: 'fno', name: 'Upload income proof · uploaded', group: 'manual-upload', stateOf: a(115), render: (go) => <ManualUpload state="uploaded" onSubmit={() => go(a(121))} /> }),
  screen({ n: 118, section: 'fno', name: 'Upload income proof · password protected', group: 'manual-upload', stateOf: a(115), note: 'A protected file asks for its password; empty shows the error.', render: (go) => <ManualUpload state="password" onSubmit={() => go(a(121))} /> }),
  screen({ n: 119, section: 'fno', name: 'Upload income proof · file too large', group: 'manual-upload', stateOf: a(115), render: (go) => <ManualUpload state="tooLarge" onSubmit={() => go(a(121))} /> }),
  screen({ n: 120, section: 'fno', name: 'Upload income proof · server error', group: 'manual-upload', stateOf: a(115), note: 'The server’s message shows under the password.', render: (go) => <ManualUpload state="serverError" onSubmit={() => go(a(121))} /> }),
  screen({ n: 121, section: 'fno', name: 'Income proof uploaded', note: 'Continues the KYC (Review details); an existing F&O user goes to the app.', render: (go) => <UploadSuccess onNext={() => go(a(140))} /> }),
  screen({ n: 122, section: 'fno', name: 'Broker fallback sheet · one broker', group: 'aa-sdk', stateOf: a(111), note: 'CAMS and Perfios failed and a supported broker app is installed. Dismissing picks neither.', render: (go) => aaSdk(go, <BrokerFallbackSheet count={1} onBroker={() => go(a(124))} onUpload={() => go(a(115))} onClose={() => go(a(111))} />) }),
  screen({ n: 123, section: 'fno', name: 'Broker fallback sheet · two or more', group: 'aa-sdk', stateOf: a(122), render: (go) => aaSdk(go, <BrokerFallbackSheet count={2} onBroker={() => go(a(124))} onUpload={() => go(a(115))} onClose={() => go(a(111))} />) }),
  screen({ n: 124, section: 'fno', name: 'Connect broker sheet', group: 'aa-sdk', stateOf: a(122), render: (go) => aaSdk(go, <BrokerRedirectSheet onOpen={() => go(a(125))} onClose={() => go(a(111))} />) }),
  screen({ n: 125, section: 'fno', name: 'Broker login', group: 'broker', note: 'HANDOFF: the broker’s own login page, full screen. Lemonn never draws over it.', render: (go) => <BrokerLogin next={a(126)} onBack={() => go(a(111))} /> }),
  screen({ n: 126, section: 'fno', name: 'Broker · fetching income proof', group: 'broker', note: 'Lemonn drives the broker’s report pages; a dismissible scrim says what is happening.', render: (go) => brokerLogin(go, fetchingSheet(go)) }),
  screen({ n: 127, section: 'fno', name: 'Broker · getting your statement', note: 'Fetching, then uploading: close button, bar, the file.', render: (go) => <BrokerProgress next={a(128)} onClose={() => go(a(111))} /> }),
  screen({ n: 128, section: 'fno', name: 'Broker · statement submitted', note: 'Redirecting back in 3 s.', render: (go) => <BrokerSubmitted next={a(140)} onNext={() => go(a(140))} /> }),
  screen({ n: 129, section: 'fno', name: 'Broker · ready to download sheet', group: 'broker', stateOf: a(125), note: 'File-delivery brokers: the button needs the consent tick (starts off).', render: (go) => brokerLogin(go, <BrokerReadySheet onDownload={() => go(a(127))} onClose={() => go(a(125))} />) }),
  screen({ n: 130, section: 'fno', name: 'Broker · couldn’t get your statement', group: 'broker', stateOf: a(125), render: (go) => brokerLogin(go, <BrokerFetchFailedSheet onRetry={() => go(a(125))} onUpload={() => go(a(115))} onClose={() => go(a(125))} />) }),
  screen({ n: 131, section: 'fno', name: 'Broker · couldn’t upload your statement', stateOf: a(127), note: 'Can’t be dismissed; the server’s message is shown as it comes.', render: (go) => <BrokerProgress phase="uploading" onClose={() => go(a(111))} /> }),
  screen({ n: 132, section: 'fno', name: 'Broker email · income proof found', group: 'broker', stateOf: a(125), note: 'Email-delivery brokers (Angel One): Continue sends the mail.', render: (go) => brokerLogin(go, <EmailFoundSheet onContinue={() => go(a(133))} onClose={() => go(a(125))} />) }),
  screen({ n: 133, section: 'fno', name: 'Broker email · forward it', group: 'broker', stateOf: a(132), note: 'Can’t be dismissed. Copy puts the address on the clipboard.', render: (go) => brokerLogin(go, <EmailForwardSheet onContinue={() => go(a(134))} />) }),
  screen({ n: 134, section: 'fno', name: 'Broker email · did you forward it', group: 'broker', stateOf: a(132), render: (go) => brokerLogin(go, <EmailConfirmSheet onYes={() => go(a(140))} onLater={() => go(a(140))} />) }),
  screen({ n: 135, section: 'fno', name: 'No income proof detected sheet', group: 'broker', stateOf: a(125), note: 'Redirects back to Lemonn after 5 s.', render: (go) => brokerLogin(go, <NoIncomeProofSheet next={a(140)} onNext={() => go(a(140))} />) }),
  screen({ n: 136, section: 'fno', name: 'F&O request (RDD)', group: 'rdd', stateOf: a(110), note: 'Task isTradeReady with F&O not started (kycRddPage). The live CAMS / Holdings page copy was not in the source read: this is a placeholder (see L3 gaps).', render: (go) => rddPage(go) }),
  screen({ n: 137, section: 'fno', name: 'Activate segments sheet · F&O and commodities', group: 'rdd', stateOf: a(136), render: (go) => rddPage(go, <SegmentIntroSheet kase="both" onActivate={() => go(a(146))} onClose={() => go(a(136))} />) }),
  screen({ n: 138, section: 'fno', name: 'Activate segments sheet · commodities only', group: 'rdd', stateOf: a(136), render: (go) => rddPage(go, <SegmentIntroSheet kase="commodity" onActivate={() => go(a(146))} onClose={() => go(a(136))} />) }),
  screen({ n: 139, section: 'fno', name: 'Activate segments sheet · F&O only', group: 'rdd', stateOf: a(136), render: (go) => rddPage(go, <SegmentIntroSheet kase="fno" onActivate={() => go(a(146))} onClose={() => go(a(136))} />) }),

  // ---- Review & F&O result -----------------------------------------------------------------------------------------
  screen({ n: 140, section: 'review', name: 'Review details', group: 'review', note: 'Task review_details. Contact support says the details are wrong (opens an email); Proceed to e-sign needs the tick.', render: (go) => <ReviewDetails onProceed={() => go(IDS.esign)} /> }),
  screen({ n: 141, section: 'review', name: 'Review details · loading', group: 'review', stateOf: a(140), render: (go) => <ReviewDetails state="loading" onProceed={() => go(IDS.esign)} /> }),
  screen({ n: 142, section: 'review', name: 'Review details · error', group: 'review', stateOf: a(140), render: (go) => <ReviewDetails state="error" onRefresh={() => go(a(140))} /> }),
  screen({ n: 143, section: 'review', name: 'F&O request · fetch in progress', note: 'FNO_ACTIVATION_CAMS. Done goes to the F&O tab.', render: (go) => <FnoSuccess source="cams" onDone={() => go(IDS.fnoHome)} /> }),
  screen({ n: 144, section: 'review', name: 'F&O request · successful', stateOf: a(143), note: 'FNO_ACTIVATION_HOLDINGS.', render: (go) => <FnoSuccess source="holdings" onDone={() => go(IDS.fnoHome)} /> }),
  screen({ n: 145, section: 'review', name: 'F&O request · segment status lines', stateOf: a(143), note: 'Per segment: processing, proof received, or failed (error colour; the segment can be offered again).', render: (go) => <FnoSuccess source="holdings" lines={[{ segment: 'fno', status: 'processing' }, { segment: 'mcx', status: 'failed' }]} onDone={() => go(IDS.fnoHome)} /> }),

  // ---- F&O: consent and disclosure sheets --------------------------------------------------------------------------
  screen({ n: 146, section: 'fno', name: 'Activate F&O consent sheet', group: 'rdd', stateOf: a(136), note: 'Can’t be dismissed. Segment ticks (the last ticked one stays on) and the commodity terms tick.', render: (go) => rddPage(go, <RddConsentSheet kase="both" onAccept={() => go(a(143))} />) }),
  screen({ n: 147, section: 'fno', name: 'Enable F&O sheet', group: 'rdd', stateOf: a(136), note: 'From the KRA / consent pages: Activate F&O → risk disclosure (149) → DDPI (148).', render: (go) => rddPage(go, <EnableFnoSheet onActivate={() => go(a(149))} onLater={() => go(a(136))} />) }),
  screen({ n: 148, section: 'fno', name: 'DDPI sheet', group: 'rdd', stateOf: a(147), render: (go) => rddPage(go, <DdpiSheet onContinue={() => go(IDS.confirmDetails)} onCancel={() => go(IDS.confirmDetails)} />) }),
  screen({ n: 149, section: 'fno', name: 'Risk disclosure sheet', group: 'rdd', stateOf: a(147), render: (go) => rddPage(go, <RiskDisclosureSheet onAccept={() => go(a(148))} onClose={() => go(a(147))} />) }),
]
```

### `src/flows/account/flow.identity.tsx`

```tsx
import { user } from '../../shared/data/user'
import { emailSupport } from '../../shared/support'
import type { FlowScreen } from '../types'
import { Toast } from './components/Toast'
import { t } from './copy'
import { sample } from './data.identity'
import { IDS } from './ids'
import { Additional } from './screens/identity/Additional'
import { ConfirmDetails } from './screens/identity/Confirm'
import { Consent } from './screens/identity/Consent'
import { DigioHandoff } from './screens/identity/Digio'
import { Email, sampleEmail } from './screens/identity/Email'
import { Fetching } from './screens/identity/Fetching'
import { Guard } from './screens/identity/Guard'
import { KraDetails } from './screens/identity/Kra'
import { Nsdl, PanDetails } from './screens/identity/Nsdl'
import { AutoRedirect, OnboardingEmail } from './screens/identity/Onboarding'
import { Pan } from './screens/identity/Pan'
import { PersonalEdit } from './screens/identity/PersonalEdit'
import { ContactSupportPage, DigioCancelled, DigioFailed, ErrorScreen, ExpressFailed, ExpressProcessing, OnHold, PanAadhaarNotLinked, ProcessingKyc, Rewards, WaitScreen } from './screens/identity/Status'
import { StatusList } from './screens/identity/StatusList'
import { DisplayErrorSheet } from './sheets/Common'
import { EnableFnoSheet, NoNomineeSheet, RiskSheet } from './sheets/identity/DeclarationSheets'
import { AadhaarSheet, DelaySheet } from './sheets/identity/KraSheets'
import { PanConfirmSheet } from './sheets/identity/PanConfirmSheet'

const PAN = sample.panPrefilled
const support = () => emailSupport('KYC help')

/**
 * Identity half: onboarding email → PAN → email / NSDL → fetching → KRA / confirm details → additional details →
 * declarations → e-sign → processing, plus every status / error page. Ids account-01…59. Back on a form page opens the
 * exit sheet over that page (Guard); the live app's silent "dump to Home" Digio results get their own pages (42, 43, 57).
 */
export const identityScreens: FlowScreen[] = [
  // ── Basic verification ───────────────────────────────────────────────────────────────────────────────────────────
  { id: 'account-01', section: 'basic', name: 'Onboarding email', figma: '', note: 'Only when the server marks the user eligible for the email scrapper. Continue with Google saves the verified email; the 5 s countdown (top right) turns into Skip → Home.', render: (go) => <Guard go={go}>{(g) => <OnboardingEmail onBack={g.onBack} onGoogle={() => go('account-02')} onSkip={() => go(IDS.home)} />}</Guard> },
  { id: 'account-02', section: 'basic', name: 'Auto-redirect', figma: '', note: '3 → 2 → 1 in a ring, then the next page (PAN, or Fetching details). The server’s own text under it (autoRedirectText) is empty here.', render: (go) => <AutoRedirect onDone={() => go(IDS.pan)} /> },
  { id: 'account-03', stateOf: 'account-02', section: 'basic', name: 'Auto-redirect · subscription', figma: '', note: 'Users with an active or pending plan also see the charge line.', render: (go) => <AutoRedirect subscription onDone={() => go(IDS.pan)} /> },
  { id: 'account-04', section: 'basic', name: 'PAN', figma: '', note: 'Step 1/3. Upper case, letters and digits only, 10 characters. Submit turns on for five letters, four digits, one letter. Email already verified → saves the profile → Fetching details; not verified → the email page (here).', render: (go) => <Guard go={go}>{(g) => <Pan onBack={g.onBack} sheet={g.sheet} onSubmit={() => go('account-11')} />}</Guard> },
  { id: 'account-05', stateOf: 'account-04', section: 'basic', name: 'PAN · typed', figma: '', render: (go) => <Guard go={go}>{(g) => <Pan initial={PAN} onBack={g.onBack} sheet={g.sheet} onSubmit={() => go('account-11')} />}</Guard> },
  { id: 'account-06', stateOf: 'account-04', section: 'basic', name: 'PAN · invalid', figma: '', note: 'Ten characters that don’t match the pattern: “Invalid PAN format”, Submit off.', render: (go) => <Guard go={go}>{(g) => <Pan initial="ABCDE12345" onBack={g.onBack} sheet={g.sheet} />}</Guard> },
  { id: 'account-07', over: 'account-04', stateOf: 'account-04', section: 'basic', name: 'PAN · confirm sheet', figma: '', note: 'When the account already holds a valid PAN: prefilled, with this sheet over it. Use this PAN continues; I’ll enter manually clears the field.', render: (go) => <Pan initial={PAN} sheet={<PanConfirmSheet onUse={() => go('account-11')} onManual={() => go('account-04')} onClose={() => go('account-05')} />} /> },
  { id: 'account-08', stateOf: 'account-05', section: 'basic', name: 'PAN · submitting', figma: '', note: 'Email already verified: the profile is being saved; moves on to Fetching details by itself.', render: (go) => <Pan initial={PAN} loading autoNext={() => go('account-29')} /> },
  { id: 'account-09', stateOf: 'account-05', section: 'basic', name: 'PAN · error sheet', figma: '', note: 'Save failed with a server error (duplicate PAN, PAN not matched, government check failed …): the server’s display error sheet when it has one.', render: (go) => <Pan initial={PAN} sheet={<DisplayErrorSheet onClose={() => go('account-05')} onSupport={support} onResume={() => go('account-05')} />} /> },
  { id: 'account-10', stateOf: 'account-05', section: 'basic', name: 'PAN · error toast', figma: '', note: 'Saved but the status isn’t PASS, or no error sheet came back.', render: (go) => <Pan initial={PAN} toast={<Toast kind="error" text={t('id.pan.submitFailed')} />} onSubmit={() => go('account-11')} /> },

  { id: 'account-11', group: 'email-verify', section: 'basic', name: 'Email', figma: '', note: 'Step 1/3. Continue with Google verifies the email by itself; Use a different mail opens the field.', render: (go) => <Guard go={go}>{(g) => <Email onBack={g.onBack} sheet={g.sheet} onGoogle={() => go('account-29')} onDifferent={() => go('account-12')} />}</Guard> },
  { id: 'account-12', group: 'email-verify', section: 'basic', name: 'Email · different mail', figma: '', note: 'Type an email; Generate OTP turns on when it has the right shape.', render: (go) => <Guard go={go}>{(g) => <Email mode="manual" onBack={g.onBack} sheet={g.sheet} onGenerate={() => go('account-14')} />}</Guard> },
  { id: 'account-13', group: 'email-verify', stateOf: 'account-12', section: 'basic', name: 'Email · invalid', figma: '', render: (go) => <Email mode="manual" email="rohan.mehta@" onBack={() => go('account-11')} /> },
  { id: 'account-14', group: 'email-verify', section: 'basic', name: 'Email · OTP', figma: '', note: 'Email locked with an Edit link; 6-digit OTP, resend after 60 s. In the prototype 000000 is a wrong code.', render: (go) => <Guard go={go}>{(g) => <Email mode="manual" email={sampleEmail} otpSent onBack={g.onBack} sheet={g.sheet} onEdit={() => go('account-12')} onVerified={() => go('account-16')} onWrong={() => go('account-15')} />}</Guard> },
  { id: 'account-15', group: 'email-verify', stateOf: 'account-14', section: 'basic', name: 'Email · invalid OTP', figma: '', render: (go) => <Email mode="manual" email={sampleEmail} otpSent otp="000000" otpError onBack={() => go('account-11')} onEdit={() => go('account-12')} onVerified={() => go('account-16')} onWrong={() => go('account-15')} /> },
  { id: 'account-16', group: 'email-verify', section: 'basic', name: 'Email · verified', figma: '', note: 'Toast, then Fetching details.', render: (go) => <Email mode="manual" email={sampleEmail} otpSent otp="482915" toast={<Toast kind="success" text={t('id.email.verified')} />} autoNext={() => go('account-29')} /> },

  { id: 'account-17', stateOf: 'account-11', section: 'basic', name: 'Name and date of birth', figma: '', note: 'The government record has no name or date of birth (NAME_DOB_MISSING): the user adds them as printed on the PAN card. Step 1/3.', render: (go) => <Guard go={go}>{(g) => <Nsdl pan={PAN} onBack={g.onBack} sheet={g.sheet} onSubmit={() => go('account-29')} />}</Guard> },
  { id: 'account-18', stateOf: 'account-17', section: 'basic', name: 'Name and date of birth · date picker', figma: '', note: 'The live wheel picker as an L3 date picker sheet: no dates after today, nothing older than 100 years; there is no age check.', render: (go) => <Nsdl pan={PAN} name="Rohan Mehta" dobSheet onBack={() => go('account-11')} onSubmit={() => go('account-29')} /> },

  // ── Verify & confirm details ─────────────────────────────────────────────────────────────────────────────────────
  { id: 'account-19', section: 'details', name: 'PAN details', figma: '', note: 'Task pan_details: the NSDL page with the PAN locked and prefilled. Edit the name or date to see the mismatch toasts (NAME_MISMATCH, DOB_MISMATCH, NAME_DOB_MISMATCH, INVALID_DETAILS, SOMETHING_WENT_WRONG); a match goes on.', render: (go) => <Guard go={go}>{(g) => <PanDetails onBack={g.onBack} onDone={() => go('account-29')} />}</Guard> },
  { id: 'account-20', section: 'details', name: 'Confirm details', figma: '', note: 'Task kra_details_v2: the whole confirm on one page. Confirm checks F&O (sheet), then nominee (sheet), then the risk disclosure; with no nominee the nominee-skip OTP follows. Commodities row only when is_mcx_segment_enabled.', render: (go) => <Guard go={go}>{(g) => <ConfirmDetails onBack={g.onBack} sheet={g.sheet} onEditDetails={() => go('account-27')} onAddNominee={() => go(IDS.nomineeStart)} onFnoOff={() => go('account-24')} onNoNominee={() => go('account-25')} onSubmit={() => go(IDS.bankStart)} />}</Guard> },
  { id: 'account-21', stateOf: 'account-20', section: 'details', name: 'Confirm details · expanded', figma: '', note: 'Personal details card open (Edit details), DDPI options open, “no past actions” unticked with its text box.', render: (go) => <ConfirmDetails expanded declOpen onBack={() => go(IDS.home)} onEditDetails={() => go('account-27')} onAddNominee={() => go(IDS.nomineeStart)} onFnoOff={() => go('account-24')} onNoNominee={() => go('account-25')} onSubmit={() => go(IDS.bankStart)} /> },
  { id: 'account-22', stateOf: 'account-20', section: 'details', name: 'Confirm details · nominee added', figma: '', note: 'A nominee is listed; the Enable F&O and Risk sheets open on this page, then it submits.', render: (go) => <ConfirmDetails nominee onBack={() => go(IDS.home)} onEditDetails={() => go('account-27')} onSubmit={() => go(IDS.bankStart)} /> },
  { id: 'account-23', stateOf: 'account-20', section: 'details', name: 'Confirm details · commodities on', figma: '', note: 'is_mcx_segment_enabled: “Equity F&O”, a Commodities row and “I trade in commodities in the capacity of”.', render: (go) => <ConfirmDetails mcx onBack={() => go(IDS.home)} onEditDetails={() => go('account-27')} onAddNominee={() => go(IDS.nomineeStart)} onFnoOff={() => go('account-24')} onNoNominee={() => go('account-25')} onSubmit={() => go(IDS.bankStart)} /> },
  { id: 'account-24', over: 'account-20', section: 'details', name: 'Enable F&O sheet', figma: '', note: 'F&O unticked on Confirm. Activate F&O or Do it later both carry on to the nominee check.', render: (go) => <ConfirmDetails sheet={<EnableFnoSheet onActivate={() => go('account-25')} onLater={() => go('account-25')} onClose={() => go('account-20')} />} /> },
  { id: 'account-25', over: 'account-20', section: 'details', name: 'No nominee sheet', figma: '', note: 'No nominee added: the user confirms they understand. Continue without nominee → risk disclosure → nominee-skip OTP.', render: (go) => <ConfirmDetails sheet={<NoNomineeSheet onContinue={() => go('account-26')} onClose={() => go('account-20')} />} /> },
  { id: 'account-26', over: 'account-20', section: 'details', name: 'Risk disclosure sheet', figma: '', note: 'F&O or Commodities ticked. With no nominee and the ten-nominee check passing, I understand goes to the nominee-skip OTP; otherwise it submits.', render: (go) => <ConfirmDetails sheet={<RiskSheet onUnderstand={() => go(IDS.nomineeOtp)} onClose={() => go('account-20')} />} /> },
  { id: 'account-27', section: 'details', name: 'Personal details', figma: '', note: 'Edit what the user supplied; father’s name and address change only through Modify details. Option sheets open from each dropdown. Confirm saves here and goes back (no API call).', render: (go) => <Guard go={go}>{(g) => <PersonalEdit onBack={g.onBack} sheet={g.sheet} onModify={() => go('account-28')} onConfirm={() => go('account-20')} />}</Guard> },
  { id: 'account-28', over: 'account-27', stateOf: 'account-27', section: 'details', name: 'Personal details · delay alert', figma: '', render: (go) => <PersonalEdit sheet={<DelaySheet onContinue={() => go('account-27')} onModify={() => go('account-41')} onClose={() => go('account-27')} />} /> },

  { id: 'account-29', section: 'details', name: 'Fetching details', figma: '', note: 'Task fetching_kra_details: three steps tick over in 15 s (here faster); the server’s answer fast-forwards it. The next page depends on the task: Confirm details (here), KRA details, PAN details or an error page.', render: (go) => <Fetching onDone={() => go('account-20')} /> },
  { id: 'account-30', stateOf: 'account-29', section: 'details', name: 'KRA details', figma: '', note: 'Task kra_details (legacy confirm), CKYC done: Continue without modifying needs the consent tick; Modify details opens the delay alert. Then Free AMC → Additional details.', render: (go) => <Guard go={go}>{(g) => <KraDetails onBack={g.onBack} sheet={g.sheet} onContinue={() => go('account-33')} onModify={() => go('account-31')} />}</Guard> },
  { id: 'account-31', over: 'account-30', stateOf: 'account-30', section: 'details', name: 'KRA details · delay alert', figma: '', render: (go) => <KraDetails sheet={<DelaySheet onContinue={() => go('account-33')} onModify={() => go('account-41')} onClose={() => go('account-30')} />} /> },
  { id: 'account-32', stateOf: 'account-29', section: 'details', name: 'KRA details · CKYC not done', figma: '', note: 'The Aadhaar sheet opens by itself; one Next button, which is the modify path (DigiLocker).', render: (go) => <KraDetails ckycDone={false} sheet={<AadhaarSheet onContinue={() => go('account-41')} />} onModify={() => go('account-41')} /> },
  { id: 'account-33', section: 'details', name: 'Rewards · Free AMC', figma: '', note: 'Before Additional details when the previous task isn’t -1. Continue, or it moves on after 2 s.', render: (go) => <Rewards kind="amc" next="account-34" onContinue={() => go('account-34')} /> },
  { id: 'account-34', section: 'details', name: 'Additional details', figma: '', note: 'Step 2/3. Defaults: Single · Less than 1 year · Below 1 lakh · Private sector · Salary. Father’s name is locked when the KRA record has it.', render: (go) => <Guard go={go}>{(g) => <Additional onBack={g.onBack} sheet={g.sheet} onConfirm={() => go('account-37')} />}</Guard> },
  { id: 'account-35', stateOf: 'account-34', section: 'details', name: 'Additional details · name errors', figma: '', note: 'Mother’s name under 4 letters; father’s name the same as the user’s.', render: (go) => <Additional mother="Ana" father={user.name} onBack={() => go(IDS.home)} /> },
  { id: 'account-36', stateOf: 'account-34', section: 'details', name: 'Additional details · mother same as name', figma: '', render: (go) => <Additional mother={user.name} father="Suresh Mehta" onBack={() => go(IDS.home)} /> },
  { id: 'account-37', section: 'details', name: 'Rewards · Zero maintenance fee', figma: '', note: 'Before Consent unless the previous task was bank_added_successfully.', render: (go) => <Rewards kind="zero" next="account-38" onContinue={() => go('account-38')} /> },
  { id: 'account-38', section: 'details', name: 'Consent details', figma: '', note: 'Step 3/3, the legacy declarations (Confirm details replaces them for kra_details_v2). Proceed: F&O unticked → Enable F&O sheet, F&O / Commodities → Risk sheet, then submit → bank.', render: (go) => <Guard go={go}>{(g) => <Consent onBack={g.onBack} sheet={g.sheet} onProceed={() => go(IDS.bankStart)} />}</Guard> },
  { id: 'account-39', stateOf: 'account-19', section: 'details', name: 'PAN details · mismatch toast', figma: '', note: 'One of the five server results: NAME_MISMATCH. The others show the same way with their own words.', render: (go) => <PanDetails status="NAME_MISMATCH" name="Rohan Mehat" onBack={() => go(IDS.home)} onDone={() => go('account-29')} /> },

  // ── Express KYC, e-sign & processing ─────────────────────────────────────────────────────────────────────────────
  { id: 'account-40', section: 'esign', name: 'E-sign · Digio', figma: '', note: 'EXTERNAL: Digio’s SDK does the e-sign (task esign_kyc_sdk). Lemonn only starts it. Success (1001) submits and goes to Processing KYC.', render: (go) => <DigioHandoff kind="esign" next="account-45" /> },
  { id: 'account-41', section: 'esign', name: 'Aadhaar verification · Digio', figma: '', note: 'EXTERNAL: Digio’s SDK does Aadhaar / DigiLocker and the selfie (task trigger_digio_express_sdk). Success submits; the server then holds the user on Express KYC processing.', render: () => <DigioHandoff kind="express" next="account-46" /> },
  { id: 'account-42', stateOf: 'account-41', section: 'esign', name: 'Digio · cancelled', figma: '', note: 'Result -1000. The live app silently drops the user on Home; this page is the state it lacks.', render: (go) => <DigioCancelled onRetry={() => go('account-40')} onLater={() => go(IDS.home)} /> },
  { id: 'account-43', stateOf: 'account-41', section: 'esign', name: 'Digio · failed', figma: '', note: 'Results 1002, 1003, 10017, 1004, 1009 (failed, web view or SDK crash, camera). Same: the live app drops the user on Home.', render: (go) => <DigioFailed onRetry={() => go('account-40')} /> },
  { id: 'account-44', section: 'esign', name: 'Processing KYC · congrats', figma: '', note: 'After the neutral spinner: “Congrats, Rohan!” for 2 s, then the first deposit (depositBeforeTradeReady), else Home.', render: () => <ProcessingKyc stage="congrats" next={IDS.deposit} /> },
  { id: 'account-45', section: 'esign', name: 'Processing KYC', figma: '', note: 'A plain spinner while the account is read; then the congrats page.', render: () => <ProcessingKyc stage="spinner" next={IDS.processing} /> },
  { id: 'account-46', section: 'esign', name: 'Express KYC · processing', figma: '', note: 'Task express_processing_kyc. No timer: Okay → Home; the Home card resumes it.', render: (go) => <ExpressProcessing onOkay={() => go(IDS.home)} /> },
  { id: 'account-47', stateOf: 'account-46', section: 'esign', name: 'Express KYC failed · PAN mismatch', figma: '', note: 'kyc_failed_status PAN_MISMATCH (also the default). user_express_retries_enabled = true: Try again.', render: (go) => <ExpressFailed reason="pan" retries onRetry={() => go('account-41')} onClose={() => go(IDS.home)} /> },
  { id: 'account-48', stateOf: 'account-46', section: 'esign', name: 'Express KYC failed · selfie', figma: '', note: 'Any other status. Retries off: Contact support (email).', render: (go) => <ExpressFailed reason="selfie" retries={false} onClose={() => go(IDS.home)} /> },
  { id: 'account-49', stateOf: 'account-29', section: 'esign', name: 'PAN–Aadhaar not linked', figma: '', note: 'Task pan_aadhaar_not_linked. A dead end: the user links them on the government site, then restarts KYC.', render: (go) => <Guard go={go}>{(g) => <PanAadhaarNotLinked onBack={g.onBack} onOkay={() => go(IDS.home)} />}</Guard> },
  { id: 'account-50', stateOf: 'account-29', section: 'esign', name: 'Wait screen', figma: '', note: 'Task aa_wait_screen: waits the server’s aaWaitTime, then submits (here → Review details).', render: () => <WaitScreen next={IDS.review} /> },

  // ── Status, errors & sheets ──────────────────────────────────────────────────────────────────────────────────────
  { id: 'account-51', section: 'status', name: 'KRA verification · on hold', figma: '', note: 'Opened from the Home ON_HOLD card. One static page: the user checks the KRA record themselves; no button.', render: (go) => <OnHold onBack={() => go('account-55')} /> },
  { id: 'account-52', stateOf: 'account-29', section: 'status', name: 'Error screen', figma: '', note: 'Tasks context_setting, something_went_wrong, no_kra_data_found, consent_details_glossary, kyc_error_screen.', render: () => <ErrorScreen /> },
  { id: 'account-53', stateOf: 'account-29', section: 'status', name: 'Error screen · from the server', figma: '', note: 'Task firebase_error_screen: the server sends the image, title and message.', render: () => <ErrorScreen server /> },
  { id: 'account-54', stateOf: 'account-29', section: 'status', name: 'Contact support', figma: '', note: 'Task review_customer_support: a title bar and two lines (the live copy mentions an authorized partner).', render: (go) => <ContactSupportPage onBack={() => go(IDS.home)} /> },
  { id: 'account-55', section: 'status', name: 'Account status sheets', figma: '', note: 'Prototype index of the Home KYC card’s states: NOT_STARTED, IN_PROGRESS, PROCESSING, REJECTED, ADDRESS_VERIFICATION_FAILED, FAILED, COMPLETED, plus the F&O / commodities variants. Each row opens that state’s sheet over this plain page; ON_HOLD opens the KRA page (account-51).', render: (go) => <StatusList go={go} /> },
  { id: 'account-56', over: 'account-04', stateOf: 'account-04', section: 'basic', name: 'Exit sheet (Are you sure?)', figma: '', note: 'Back on any KYC page: Continue stays, Do it later goes Home.', render: (go) => <Guard go={go} open>{(g) => <Pan initial={PAN} onBack={g.onBack} sheet={g.sheet} />}</Guard> },
  { id: 'account-57', stateOf: 'account-41', section: 'esign', name: 'Digio · permission denied', figma: '', note: 'Result 1008: camera, microphone or location refused. Permanently denied opens the app settings.', render: () => <DigioHandoff kind="express" toast={<Toast kind="error" text={t('id.digio.permission')} />} /> },
  { id: 'account-58', stateOf: 'account-46', section: 'esign', name: 'Express KYC failed · PAN mismatch, no retry', figma: '', render: (go) => <ExpressFailed reason="pan" retries={false} onClose={() => go(IDS.home)} /> },
  { id: 'account-59', stateOf: 'account-46', section: 'esign', name: 'Express KYC failed · selfie, retry', figma: '', render: (go) => <ExpressFailed reason="selfie" retries onRetry={() => go('account-41')} onClose={() => go(IDS.home)} /> },
]
```

### `src/flows/account/ids.ts`

```ts
/**
 * Screen ids the two halves of this flow hand over to each other (and to other flows). Identity screens use
 * account-01…59, bank / nominee / F&O / review screens account-60…149.
 */
export const IDS = {
  /** First KYC screen after login (onboarding email). */
  start: 'account-01',
  /** PAN page (step 1/3). */
  pan: 'account-04',
  /** KRA v2 "Confirm details" (one-page confirm). */
  confirmDetails: 'account-20',
  /** First bank screen: Add bank details. */
  bankStart: 'account-60',
  /** Add nominee (from Confirm details "Add", or the nominee task). */
  nomineeStart: 'account-90',
  /** Nominee-skip OTP. */
  nomineeOtp: 'account-100',
  /** F&O income proof: AA loading (CAMS). */
  fnoStart: 'account-110',
  /** Review details (KYC summary) → Proceed to e-sign. */
  review: 'account-140',
  /** E-sign (Digio SDK hand-off). */
  esign: 'account-40',
  /** Processing KYC (congrats) after e-sign. */
  processing: 'account-44',
  /** Other flows. */
  home: 'stocks-01',
  fnoHome: 'fno-01',
  deposit: 'deposit-01',
  welcome: 'login-live-01', // the login redesign (auth) is out of the list; the live copy is the login now
} as const
```

### `src/flows/account/index.tsx`

```tsx
import type { Flow } from '../types'
import { bankScreens } from './flow.bank'
import { identityScreens } from './flow.identity'

/**
 * Account opening (KYC) — the live app's KYC, every screen and case, restyled in L3 (prod parity with
 * lemonn-prod-source features/kyc: same screens, steps, rules; only colours, components and type change).
 * Server-driven: after PAN the server's task_key picks each next screen (see README).
 */
export const account: Flow = {
  id: 'account',
  title: 'Account opening (live)',
  description: 'The live app’s KYC with every case — PAN, email, KRA, details, declarations, bank, nominee, F&O proof, review, e-sign.',
  figmaFile: '',
  sections: [
    { id: 'basic', title: 'Basic verification (PAN, email)' },
    { id: 'details', title: 'Verify & confirm details' },
    { id: 'esign', title: 'Express KYC, e-sign & processing' },
    { id: 'status', title: 'Status, errors & sheets' },
    { id: 'bank', title: 'Bank account' },
    { id: 'nominee', title: 'Nominee' },
    { id: 'fno', title: 'F&O income proof' },
    { id: 'review', title: 'Review & F&O result' },
  ],
  screens: [...identityScreens, ...bankScreens],
}
```

### `src/flows/account/screens/bank/AddBank.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Radio } from '@l3/components/Checkbox'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { Tabs } from '@l3/components/Tabs'
import { Tag } from '@l3/components/Tag'
import { TextField } from '@l3/components/TextField'
import { user } from '../../../../shared/data/user'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import {
  ACCOUNT_MAX, ACCOUNT_MIN, IFSC_LENGTH, IFSC_PATTERN, UPI_HANDLES, UPI_PATTERN, bankAccount,
  type AccountType,
} from '../../data.bank'
import { AccountTypeRadios, ChoiceRow } from './parts'
import styles from '../../components/Account.module.css'

export type BankForm = { mode: 'upi' | 'manual'; upi: string; account: string; confirm: string; ifsc: string; type: AccountType }
const blank: BankForm = { mode: 'upi', upi: '', account: '', confirm: '', ifsc: '', type: 'savings' }

type Props = {
  initial?: Partial<BankForm>
  /** Board: show every error as if the user had tapped Continue. */
  showErrors?: boolean
  /** bankUpiEnabled off (default in the live app): no UPI panel, manual form only. */
  upiEnabled?: boolean
  /** Post-KYC "Add bank account": back arrow, no stepper, no UPI. */
  fromBankDetails?: boolean
  onBack?: () => void
  onContinue?: (mode: 'upi' | 'manual') => void
  sheet?: ReactNode
  toast?: ReactNode
}

/**
 * account-60…66 and 88 · Add bank details (live add_bank_details page): radio panel "Fetch via UPI ID" (Faster) with the
 * UPI field and handle chips, "OR", radio panel "Enter bank details" (account number twice, IFSC with the branch found,
 * Savings / Current). Continue turns on when the open panel is valid; the form's errors are the live ones.
 */
export function AddBankDetails({ initial, showErrors, upiEnabled = true, fromBankDetails, onBack, onContinue, sheet, toast }: Props) {
  const [f, setF] = useState<BankForm>({ ...blank, ...initial, mode: upiEnabled && !fromBankDetails ? initial?.mode ?? 'upi' : 'manual' })
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const set = (patch: Partial<BankForm>) => setF((s) => ({ ...s, ...patch }))
  const touch = (k: string) => setTouched((s) => ({ ...s, [k]: true }))
  const show = (k: string) => showErrors || touched[k]

  const showUpi = upiEnabled && !fromBankDetails
  const upiBad = f.upi !== '' && !UPI_PATTERN.test(f.upi)
  const accountOk = f.account.length >= ACCOUNT_MIN && f.account.length <= ACCOUNT_MAX
  const confirmOk = f.confirm === f.account && f.confirm !== ''
  const ifscOk = IFSC_PATTERN.test(f.ifsc)
  const valid = f.mode === 'upi' ? UPI_PATTERN.test(f.upi) : accountOk && confirmOk && ifscOk
  const handle = UPI_HANDLES.find((h) => f.upi.endsWith(h)) ?? ''
  const digits = (v: string) => v.replace(/\D/g, '').slice(0, ACCOUNT_MAX)

  return (
    <KycPage
      title={t('bk.bank.title')}
      step={fromBankDetails ? undefined : { n: 2, label: t('stage.bank') }}
      onBack={onBack}
      toast={toast}
      sheet={sheet}
      ctas={[{ label: t('common.continue'), disabled: !valid, onClick: () => onContinue?.(f.mode) }]}
    >
      <Section paddingBlock="24" paddingInline="16" gap="16">
        {showUpi && (
          <>
            <ChoiceRow
              label={<Stack direction="horizontal" gap="08" align="center">{t('bk.bank.upiPanel')}<Tag variant="tertiary" color="success">{t('bk.bank.faster')}</Tag></Stack>}
              control={<Radio name="bank-mode" aria-label={t('bk.bank.upiPanel')} checked={f.mode === 'upi'} onChange={() => set({ mode: 'upi' })} />}
            />
            {f.mode === 'upi' && (
              <Stack gap="12">
                <TextField
                  label={t('bk.bank.upiLabel')}
                  placeholder={t('bk.bank.upiPlaceholder')}
                  value={f.upi}
                  onChange={(e) => set({ upi: e.target.value.trim() })}
                  onBlur={() => touch('upi')}
                  status={(show('upi') && (upiBad || (showErrors && f.upi === ''))) ? 'error' : undefined}
                  helperText={(show('upi') && (upiBad || (showErrors && f.upi === ''))) ? t('bk.bank.upiInvalid') : undefined}
                />
                <Tabs
                  aria-label={t('bk.bank.handles')}
                  appearance="pill"
                  emphasis="secondary"
                  behavior="filter"
                  items={UPI_HANDLES.map((h) => ({ value: h, label: h }))}
                  value={handle}
                  onChange={(h) => set({ upi: `${f.upi.split('@')[0]}${h}` })}
                />
              </Stack>
            )}
            <p className={styles.or}>{t('common.or')}</p>
            <ChoiceRow
              label={t('bk.bank.manualPanel')}
              control={<Radio name="bank-mode" aria-label={t('bk.bank.manualPanel')} checked={f.mode === 'manual'} onChange={() => set({ mode: 'manual' })} />}
            />
          </>
        )}
        {f.mode === 'manual' && (
          <Stack gap="16">
            <TextField
              label={t('bk.bank.account')}
              placeholder={t('bk.bank.accountPlaceholder')}
              inputMode="numeric"
              value={f.account}
              onChange={(e) => set({ account: digits(e.target.value) })}
              onBlur={() => touch('account')}
              status={show('account') && !accountOk ? 'error' : undefined}
              helperText={show('account') && !accountOk ? t('bk.bank.accountInvalid') : undefined}
            />
            <TextField
              label={t('bk.bank.confirm')}
              placeholder={t('bk.bank.confirmPlaceholder')}
              inputMode="numeric"
              value={f.confirm}
              onChange={(e) => set({ confirm: digits(e.target.value) })}
              onPaste={(e) => e.preventDefault()}
              onBlur={() => touch('confirm')}
              status={show('confirm') && !confirmOk ? 'error' : undefined}
              helperText={show('confirm') && !confirmOk ? t('bk.bank.confirmMismatch') : undefined}
            />
            <TextField
              label={t('bk.bank.ifsc')}
              placeholder={t('bk.bank.ifscPlaceholder')}
              value={f.ifsc}
              maxLength={IFSC_LENGTH}
              onChange={(e) => set({ ifsc: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') })}
              onBlur={() => touch('ifsc')}
              status={ifscOk ? 'success' : show('ifsc') ? 'error' : undefined}
              helperText={ifscOk ? t('bk.bank.ifscFound', { bank: bankAccount.bank, branch: bankAccount.branch }) : show('ifsc') ? t('bk.bank.ifscInvalid') : undefined}
            />
            <AccountTypeRadios value={f.type} onChange={(type) => set({ type })} />
          </Stack>
        )}
        <p className={styles.fine}><b>{t('bk.bank.noteLabel')}</b> {t('bk.bank.note', { name: user.name })}</p>
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/bank/Bank.module.css`

```css
/* Bank, nominee, F&O proof and review screens: layout is L3 Section / Stack; only what those blocks don't cover. */

/* A paste-disabled / read-only look is the field's own; this is the dashed "upload" drop zone of the manual upload page. */
.drop {
  display: block;
  border: 1px dashed var(--l3-border-light);
  border-radius: var(--l3-radius-12);
}

.dropFilled {
  border-style: solid;
  border-color: var(--l3-border-light);
}

/* The auto-advance bar under "Continue": fills over the wait. */
.autoBar {
  width: 100%;
}

/* A page-sized grey block standing for a third-party screen (broker login). */
.placeholder {
  flex: 1;
  background: var(--l3-surface-secondary);
}

/* Tiles of the broker picker / UPI app picker: letter on a neutral disc. */
.initial {
  display: grid;
  place-items: center;
  width: var(--l3-spacing-40);
  height: var(--l3-spacing-40);
  border-radius: var(--l3-radius-full);
  background: var(--l3-surface-tertiary);
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
}

.dim {
  opacity: 0.6;
}

.mono {
  font-variant-numeric: tabular-nums;
}

.scroll {
  overflow-y: auto;
  max-height: 40vh;
}

/* A status line in the error colour (F&O success: "failed" segment line). */
.err {
  margin: 0;
  font: var(--l3-text-description-14);
  color: var(--l3-content-accent-error-default);
  text-align: center;
}

.center {
  text-align: center;
}

.fillBody {
  flex: 1;
}
```

### `src/flows/account/screens/bank/BankPages.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Button } from '@l3/components/Button'
import { Card } from '@l3/components/Card'
import { EmptyState } from '@l3/components/EmptyState'
import { Grid } from '@l3/components/Grid'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { TextField } from '@l3/components/TextField'
import { msAccountBalance, msCheckCircle, msError, msWarning } from '@l3/icons/material'
import { Intro } from '../../../../shared/ui/Intro'
import { Spot } from '../../../../shared/ui/Spot'
import { Toast } from '../../components/Toast'
import { KycPage } from '../../components/KycPage'
import { StatusPage } from '../../components/StatusPage'
import { t } from '../../copy'
import { PENNY_DROP_AMOUNT, PENNY_DROP_SECONDS, bankAccount, sampleUpi, upiApps, type AccountType, type PennyDropErrorCode } from '../../data.bank'
import { AccountTypeRadios, AutoBar } from './parts'
import styles from './Bank.module.css'

/**
 * account-77 / 78 · Penny-drop UPI page V1 (task reverse_penny_drop_upi_page): pick a UPI app, pay ₹1 to verify, or add the
 * bank manually. No UPI app on the phone shows "No UPI apps found". Proceed needs an app picked.
 */
export function PennyDropUpiPage({ noApps, loading, onProceed, onManual, onBack, toast }: { noApps?: boolean; loading?: boolean; onProceed?: () => void; onManual?: () => void; onBack?: () => void; toast?: ReactNode }) {
  const [app, setApp] = useState<string>('')
  return (
    <KycPage
      title={t('bk.upiPage.bar')}
      step={{ n: 2, label: t('stage.bank') }}
      onBack={onBack}
      toast={toast}
      ctas={[{ label: t('bk.common.proceed'), disabled: !app || noApps, onClick: onProceed }]}
    >
      <Intro title={t('bk.upiPage.title')} description={t('bk.upiPage.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        {loading ? (
          <Stack align="center"><Loader size="lg" label={t('bk.upiPage.loading')} /></Stack>
        ) : noApps ? (
          <EmptyState title={t('bk.upiPage.noApps')} />
        ) : (
          <Grid columns={3} gap="12">
            {upiApps.map((a) => (
              <Card key={a.id} selected={app === a.id} onClick={() => setApp(a.id)} aria-label={a.name}>
                <Stack gap="08" align="center">
                  <span className={styles.initial}>{a.glyph}</span>
                  <span className={styles.mono}>{a.name}</span>
                </Stack>
              </Card>
            ))}
          </Grid>
        )}
        <Stack gap="16" align="center">
          <Button variant="secondary" onClick={onManual}>{t('bk.upiPage.manual')}</Button>
        </Stack>
      </Section>
    </KycPage>
  )
}

/** account-79 · Penny-drop loading V1 (task reverse_penny_drop_loading_screen): "Verifying payment status", up to 30 s. */
export function PennyDropLoading({ next }: { next?: string }) {
  return (
    <StatusPage
      icon={msAccountBalance}
      tone="discover"
      title={t('bk.loading.title')}
      description={t('bk.loading.description', { amount: PENNY_DROP_AMOUNT, seconds: PENNY_DROP_SECONDS })}
      next={next}
      nextAfter={2600}
    >
      <Stack align="center"><Loader size="lg" label={t('bk.loading.title')} /></Stack>
    </StatusPage>
  )
}

const errorCopy: Record<PennyDropErrorCode, { icon: string; tone: 'error' | 'warning' }> = {
  default: { icon: msError, tone: 'error' },
  fuzzy: { icon: msWarning, tone: 'warning' },
  duplicate: { icon: msWarning, tone: 'warning' },
}

/**
 * account-80…82 · Penny-drop error V1 (task reverse_penny_drop_error): one page, three codes — something went wrong
 * (Try again), name mismatch and duplicate account (Enter bank details manually). The button goes back to Add bank details.
 */
export function PennyDropError({ code, onNext }: { code: PennyDropErrorCode; onNext?: () => void }) {
  const { icon, tone } = errorCopy[code]
  return (
    <StatusPage
      icon={icon}
      tone={tone}
      title={t(`bk.pdError.${code}.title`)}
      description={t(`bk.pdError.${code}.message`)}
      ctas={[{ label: t(`bk.pdError.${code}.cta`), onClick: onNext }]}
    />
  )
}

/** account-85 · Confirm bank page (task reverse_penny_drop_success): read-only account, IFSC, UPI ID; Savings / Current; Confirm. */
export function ConfirmBankPage({ onConfirm, onBack, failed }: { onConfirm?: () => void; onBack?: () => void; failed?: boolean }) {
  const [type, setType] = useState<AccountType>('savings')
  return (
    <KycPage
      title={t('bk.confirm.bar')}
      step={{ n: 2, label: t('stage.bank') }}
      onBack={onBack}
      toast={failed ? <Toast kind="error" text={t('bk.toast.confirmFailed')} /> : undefined}
      ctas={[{ label: t('common.confirm'), onClick: onConfirm }]}
    >
      <Intro title={t('bk.confirm.title')} description={t('bk.confirm.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="16">
        <TextField label={t('bk.bank.account')} value={bankAccount.accountNumber} readOnly />
        <TextField label={t('bk.confirm.ifsc')} value={bankAccount.ifsc} readOnly />
        <TextField label={t('bk.confirm.upi')} value={sampleUpi} readOnly />
        <AccountTypeRadios value={type} onChange={setType} name="confirm-type" />
      </Section>
    </KycPage>
  )
}

/**
 * account-86 · Bank verified feedback page (live add_bank_details_feedback, task bank_added_successfully): a green Continue with
 * a 2 s auto-advance bar; then the nominee declaration sheet. Pass `sheet` for that sheet.
 */
export function BankVerified({ next, sheet, onContinue }: { next?: string; sheet?: ReactNode; onContinue?: () => void }) {
  return (
    <StatusPage
      icon={msCheckCircle}
      tone="success"
      title={t('bk.verified.title')}
      description={t('bk.verified.description')}
      next={next}
      nextAfter={2000}
      sheet={sheet}
      ctas={[{ label: t('common.continue'), onClick: onContinue }]}
    >
      <AutoBar ms={2000} />
    </StatusPage>
  )
}
```

### `src/flows/account/screens/bank/Fno.tsx`

```tsx
import { useEffect, useState, type ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { Card } from '@l3/components/Card'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Loader } from '@l3/components/Loader'
import { ProgressBar } from '@l3/components/ProgressBar'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { TextField } from '@l3/components/TextField'
import { msCheckCircle, msFilePresent, msReceiptLong, msSchedule, msUploadFile, msWarning } from '@l3/icons/material'
import { usePreview } from '../../../../shared/prototype'
import { emailSupport } from '../../../../shared/support'
import { External } from '../../../../shared/ui/External'
import { Intro } from '../../../../shared/ui/Intro'
import { Screen } from '../../../../shared/ui/Screen'
import { Spot } from '../../../../shared/ui/Spot'
import { KycPage } from '../../components/KycPage'
import { StatusPage } from '../../components/StatusPage'
import { Toast } from '../../components/Toast'
import { t } from '../../copy'
import { AA_LOADING_SECONDS, MAX_FILE_MB, brokers, sampleFile, validDocuments } from '../../data.bank'
import { useCountdown } from './parts'
import accountStyles from '../../components/Account.module.css'
import styles from './Bank.module.css'

/** A bar that fills over `seconds` with its percentage (prototype); half full on the board. */
function RunBar({ seconds, label }: { seconds: number; label: string }) {
  const { interactive } = usePreview()
  const [value, setValue] = useState(interactive ? 0 : 55)
  useEffect(() => {
    if (!interactive) return
    const start = performance.now()
    const id = window.setInterval(() => setValue(Math.min(100, ((performance.now() - start) / (seconds * 1000)) * 100)), 80)
    return () => window.clearInterval(id)
  }, [interactive, seconds])
  return (
    <Stack gap="08" align="center">
      <ProgressBar value={value} label={label} />
      <p className={accountStyles.fine}>{t('bk.aa.percent', { percent: Math.round(value) })}</p>
    </Stack>
  )
}

/**
 * account-110 · AA loading (live aa_auto_fetch): "Please provide OTP consent to activate your F&O", the bank-statement line,
 * a 0 to 100% bar over the loading time, and the CAMSfinserv footer. Submits by itself, then moves on.
 */
export function AaLoading({ next, onBack }: { next?: string; onBack?: () => void }) {
  return (
    <StatusPage
      icon={msReceiptLong}
      tone="discover"
      barTitle={t('bk.fno.bar')}
      onBack={onBack}
      title={t('bk.aa.title')}
      description={t('bk.aa.description')}
      next={next}
      nextAfter={AA_LOADING_SECONDS * 1000}
    >
      <RunBar seconds={AA_LOADING_SECONDS} label={t('bk.aa.progress')} />
      <p className={`${accountStyles.fine} ${styles.center}`}>{t('bk.aa.cams')}</p>
    </StatusPage>
  )
}

/**
 * account-111 · AA SDK hand-off (live trigger_aa_sdk): CAMSfinserv / OneMoney's own pages in a webview (external, not built
 * by Lemonn). Back or Skip opens the exit sheet with Manual upload. Finishing there goes on to the next task.
 */
export function AaSdk({ next, sheet, onSkip, onBack }: { next?: string; sheet?: ReactNode; onSkip?: () => void; onBack?: () => void }) {
  const { interactive, go } = usePreview()
  useEffect(() => {
    if (!interactive || !next || sheet) return
    const id = window.setTimeout(() => go(next), 3200)
    return () => window.clearTimeout(id)
  }, [interactive, next, sheet, go])
  return (
    <Screen
      top={<Actionbar title={t('bk.fno.bar')} onBack={onBack} actions={<Button size="sm" variant="tertiary" onClick={onSkip}>{t('bk.fno.skip')}</Button>} />}
      sheet={sheet}
    >
      <Stack justify="center" className={accountStyles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Loader size="lg" label={null} />} title={t('bk.sdk.title')} description={t('bk.sdk.description')} />
          <External provider={t('bk.sdk.provider')} steps={[t('bk.sdk.step1'), t('bk.sdk.step2'), t('bk.sdk.step3')]} />
        </Section>
      </Stack>
    </Screen>
  )
}

/**
 * account-113 / 114 · AA retry (task aa_retry_screen = Try again, aa_customer_support = Customer support): "Unable to fetch
 * data". Try again also offers Do it later (goes to the app).
 */
export function AaRetry({ retry, onPrimary, onLater }: { retry: boolean; onPrimary?: () => void; onLater?: () => void }) {
  return (
    <StatusPage
      icon={msWarning}
      tone="warning"
      title={t('bk.retry.title')}
      description={t('bk.retry.description')}
      ctas={[
        { label: retry ? t('common.tryAgain') : t('bk.retry.support'), onClick: retry ? onPrimary : () => emailSupport(t('bk.retry.subject')) },
        ...(retry ? [{ label: t('common.doItLater'), variant: 'secondary' as const, onClick: onLater }] : []),
      ]}
    />
  )
}

export type UploadState = 'empty' | 'uploading' | 'uploaded' | 'password' | 'tooLarge' | 'serverError'

type UploadProps = {
  state?: UploadState
  /** The upload_bank_statement task shows Skip in the bar. */
  skip?: boolean
  onBack?: () => void
  onSubmit?: () => void
  onSkip?: () => void
}

/**
 * account-115…120 · Manual upload (live kyc_manual_bank_upload): "Upload income proof to activate F&O trading", one upload card
 * (empty / uploading / uploaded with Edit), a password field for a protected file, the valid documents, Submit. PDF only,
 * 10 MB. Tapping the card in the prototype walks empty → uploading → uploaded.
 */
export function ManualUpload({ state = 'empty', skip, onBack, onSubmit, onSkip }: UploadProps) {
  const { interactive } = usePreview()
  const [s, setS] = useState<UploadState>(state)
  const [password, setPassword] = useState(state === 'serverError' ? 'secret123' : '')
  const protectedFile = s === 'password' || s === 'serverError'
  const filled = s === 'uploaded' || protectedFile
  const pick = () => {
    if (!interactive || s === 'uploading') return
    setS('uploading')
    window.setTimeout(() => setS('uploaded'), 1200)
  }
  const passwordMissing = protectedFile && password === ''
  const ready = filled && !passwordMissing
  const cardTone = filled ? styles.dropFilled : ''
  return (
    <KycPage
      title={t('bk.fno.bar')}
      onBack={onBack}
      toast={s === 'tooLarge' ? <Toast kind="error" text={t('bk.upload.tooLarge', { mb: MAX_FILE_MB })} /> : undefined}
      ctas={[{ label: t('common.submit'), disabled: !ready, onClick: onSubmit }, ...(skip ? [{ label: t('bk.fno.skip'), variant: 'secondary' as const, onClick: onSkip }] : [])]}
    >
      <Intro title={t('bk.upload.title')} description={t('bk.upload.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Stack gap="12">
          <SectionHeader title={t('bk.upload.label')} />
          <label className={`${styles.drop} ${cardTone}`}>
            <ListCell
              as="div"
              multiline
              iconLeft={s === 'uploading' ? <Loader size="sm" label={t('bk.upload.uploading')} /> : <Icon icon={filled ? msCheckCircle : msUploadFile} />}
              label={s === 'uploading' ? t('bk.upload.uploading') : filled ? sampleFile.name : t('bk.upload.card')}
              description={filled ? sampleFile.size : t('bk.upload.limit', { mb: MAX_FILE_MB })}
              trailing={filled ? <Button size="sm" variant="tertiary" onClick={pick}>{t('common.edit')}</Button> : undefined}
              onClick={filled ? undefined : pick}
            />
          </label>
          {protectedFile && (
            <TextField
              label={t('bk.upload.password')}
              placeholder={t('bk.upload.passwordPlaceholder')}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              status={passwordMissing || s === 'serverError' ? 'error' : undefined}
              helperText={s === 'serverError' ? t('bk.upload.serverError') : passwordMissing ? t('bk.upload.passwordError') : undefined}
            />
          )}
        </Stack>
        <Stack gap="12">
          <SectionHeader title={t('bk.upload.valid')} />
          <ul className={accountStyles.bullets}>
            {validDocuments.map((d) => <li key={d}>{t(`bk.upload.doc.${d}`)}</li>)}
          </ul>
        </Stack>
      </Section>
    </KycPage>
  )
}

/** account-121 · Manual upload success: "We've received your bank statement"; Okay, got it → on with the KYC. */
export function UploadSuccess({ onNext }: { onNext?: () => void }) {
  return <StatusPage icon={msCheckCircle} tone="success" title={t('bk.uploadDone.title')} description={t('bk.uploadDone.description')} ctas={[{ label: t('bk.uploadDone.cta'), onClick: onNext }]} />
}

/**
 * account-125 / 126 · Broker login (live kycBrokerLogin): the broker's own login page in a full-screen webview (external;
 * Lemonn never draws over the login). While Lemonn drives the broker's report pages, a sheet says "Fetching your income proof".
 */
export function BrokerLogin({ brokerId = 'groww', sheet, onBack, next }: { brokerId?: string; sheet?: ReactNode; onBack?: () => void; next?: string }) {
  const broker = brokers.find((b) => b.id === brokerId) ?? brokers[0]
  const { interactive, go } = usePreview()
  useEffect(() => {
    if (!interactive || !next) return
    const id = window.setTimeout(() => go(next), 3000)
    return () => window.clearTimeout(id)
  }, [interactive, next, go])
  return (
    <Screen top={<Actionbar title={broker.name} onBack={onBack} />} sheet={sheet}>
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <External provider={t('bk.broker.loginProvider', { broker: broker.name })} steps={[t('bk.broker.step1', { broker: broker.name }), t('bk.broker.step2'), t('bk.broker.step3')]} />
      </Section>
    </Screen>
  )
}

/**
 * account-127 · Broker progress (fetching, then uploading): close button, "Getting your statement" / "Submitting your
 * statement", a bar, and the file being submitted as the F&O income proof.
 */
export function BrokerProgress({ phase = 'fetching', next, onClose }: { phase?: 'fetching' | 'uploading'; next?: string; onClose?: () => void }) {
  return (
    <StatusPage
      icon={msFilePresent}
      tone="discover"
      barTitle={t('bk.fno.bar')}
      onBack={onClose}
      title={phase === 'fetching' ? t('bk.progress.getting') : t('bk.progress.submitting')}
      description={t('bk.progress.wait')}
      next={next}
      nextAfter={3200}
    >
      <RunBar seconds={3} label={t('bk.progress.label')} />
      <Card variant="filled">
        <ListCell iconLeft={<Icon icon={msFilePresent} />} label={t('bk.ready.file')} description={t('bk.progress.fileNote')} />
      </Card>
    </StatusPage>
  )
}

/** account-128 · Broker statement submitted: "Redirecting in N" (3 s) back to Lemonn. */
export function BrokerSubmitted({ next, onNext }: { next?: string; onNext?: () => void }) {
  const left = useCountdown(3, undefined)
  return (
    <StatusPage
      icon={msCheckCircle}
      tone="success"
      title={t('bk.submitted.title')}
      next={next}
      nextAfter={3000}
      ctas={[{ label: t('bk.submitted.redirecting', { seconds: left }), variant: 'secondary', onClick: onNext }]}
    />
  )
}

/** account-136 · RDD page (live kycRddPage: a trade-ready user with F&O not started): why the income proof is needed, then Activate F&O → consent sheet. */
export function RddPage({ source = 'cams', sheet, onActivate, onLater }: { source?: 'cams' | 'holdings'; sheet?: ReactNode; onActivate?: () => void; onLater?: () => void }) {
  return (
    <KycPage
      title={t('bk.fno.bar')}
      sheet={sheet}
      ctas={[{ label: t('bk.rdd.activate'), onClick: onActivate }, { label: t('common.doItLater'), variant: 'secondary', onClick: onLater }]}
    >
      <Intro art={<Spot icon={source === 'cams' ? msReceiptLong : msSchedule} tone="discover" size="md" />} title={t(`bk.rdd.${source}.title`)} description={t(`bk.rdd.${source}.description`)} />
    </KycPage>
  )
}

export type SegmentLine = { segment: 'fno' | 'mcx'; status: 'processing' | 'proofReceived' | 'failed' }

/**
 * account-143…145 · F&O success (live kyc_fno_success_screen / fno_success_screen). CAMS: "Fetch still in progress", Done.
 * Holdings: "F&O request successful", Okay. Under it, either the "we will reach out" note or a line per segment (F&O,
 * Commodities): processing, proof received, or failed (in the error colour). The button goes to the F&O tab.
 */
export function FnoSuccess({ source, lines, onDone }: { source: 'cams' | 'holdings'; lines?: SegmentLine[]; onDone?: () => void }) {
  return (
    <StatusPage
      icon={source === 'cams' ? msSchedule : msCheckCircle}
      tone={source === 'cams' ? 'discover' : 'success'}
      title={t(`bk.fnoDone.${source}.title`)}
      description={t(`bk.fnoDone.${source}.description`)}
      ctas={[{ label: source === 'cams' ? t('bk.fnoDone.done') : t('common.okay'), onClick: onDone }]}
    >
      {lines ? (
        <Stack gap="08">
          {lines.map((l) => (
            <p key={l.segment} className={l.status === 'failed' ? styles.err : `${accountStyles.fine} ${styles.center}`}>
              {t(`bk.fnoDone.line.${l.status}`, { segment: t(`bk.segmentName.${l.segment}`) })}
            </p>
          ))}
        </Stack>
      ) : (
        <p className={`${accountStyles.fine} ${styles.center}`}>{t('bk.fnoDone.note')}</p>
      )}
    </StatusPage>
  )
}
```

### `src/flows/account/screens/bank/Nominee.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Checkbox } from '@l3/components/Checkbox'
import { EmptyState } from '@l3/components/EmptyState'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { OtpInput } from '@l3/components/OtpInput'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { Tabs } from '@l3/components/Tabs'
import { Tag } from '@l3/components/Tag'
import { TextField } from '@l3/components/TextField'
import { msCalendarMonth, msDelete } from '@l3/icons/material'
import { phone } from '../../../../shared/data/format'
import { useAutoAdvance, usePreview } from '../../../../shared/prototype'
import { Intro } from '../../../../shared/ui/Intro'
import { Keyboard, typeKey, useKeypadFocus } from '../../../../shared/ui/Keyboard'
import { Reveal } from '../../../../shared/ui/Reveal'
import { Screen } from '../../../../shared/ui/Screen'
import { KycPage } from '../../components/KycPage'
import { Toast } from '../../components/Toast'
import { t } from '../../copy'
import {
  NOMINEE_MAX, NOMINEE_MIN_NAME, OTP_LENGTH, PHONE_PATTERN, WRONG_OTP, addedNomineeNames, dobError, formatDate, isMinor, parseDate, relationships, user,
  type Nominee, type NomineeRelationship,
} from '../../data.bank'
import { DobSheet } from '../../sheets/bank/NomineeSheets'
import { ChoiceRow } from './parts'
import styles from '../../components/Account.module.css'

export type NomineeForm = {
  relationship: NomineeRelationship | ''
  name: string
  dob: string
  aadhaar: string
  guardianName: string
  guardianRelationship: NomineeRelationship | ''
  same: boolean
  address: string
  city: string
  pincode: string
  email: string
  phone: string
}
const blank: NomineeForm = { relationship: '', name: '', dob: '', aadhaar: '', guardianName: '', guardianRelationship: '', same: true, address: '', city: '', pincode: '', email: '', phone: '' }

const dobMessage = { parent: 'bk.nominee.dobParent', child: 'bk.nominee.dobChild', spouse: 'bk.nominee.dobSpouse' } as const

type AddProps = {
  initial?: Partial<NomineeForm>
  /** Board: open the date-of-birth sheet. */
  dobOpen?: boolean
  /** Board: show every error as if the user had tapped Add. */
  showErrors?: boolean
  sheet?: ReactNode
  onBack?: () => void
  onSkip?: () => void
  onAdd?: () => void
}

/**
 * account-90…98 · Add nominee (live add_nominee page, task nominee_details): "Nominee is your" pills, name, date of birth
 * (picker + the three age-gap errors), last 4 digits of Aadhaar (optional, not validated), a guardian block for a minor,
 * and "address, email and phone same as yours" (unticked → address, city, pincode, email, phone). Skip / Add.
 */
export function AddNominee({ initial, dobOpen = false, showErrors, sheet, onBack, onSkip, onAdd }: AddProps) {
  const [f, setF] = useState<NomineeForm>({ ...blank, ...initial })
  const [picking, setPicking] = useState(dobOpen)
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const set = (patch: Partial<NomineeForm>) => setF((s) => ({ ...s, ...patch }))
  const touch = (k: string) => setTouched((s) => ({ ...s, [k]: true }))
  const show = (k: string) => showErrors || touched[k]

  const trimmed = f.name.trim()
  const nameError =
    trimmed.toLowerCase() === user.name.toLowerCase() ? 'bk.nominee.nameSame'
      : addedNomineeNames.some((n) => n.toLowerCase() === trimmed.toLowerCase()) && !initial?.name ? 'bk.nominee.nameAdded'
        : trimmed.length > 0 && trimmed.length < NOMINEE_MIN_NAME ? 'bk.nominee.nameShort' : null
  const dobErr = dobError(f.relationship, f.dob)
  const minor = isMinor(f.relationship, f.dob)
  const guardianOk = !minor || (f.guardianName.trim() !== '' && f.guardianRelationship !== '') // both set or both empty
  const emailBad = f.email !== '' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)
  const phoneBad = f.phone !== '' && !PHONE_PATTERN.test(f.phone)
  const pinBad = f.pincode !== '' && f.pincode.length !== 6
  const valid = f.relationship !== '' && trimmed.length >= NOMINEE_MIN_NAME && !nameError && f.dob !== '' && !dobErr && guardianOk && !emailBad && !phoneBad && !pinBad

  return (
    <KycPage
      title={t('bk.nominee.title')}
      step={{ n: 3, label: t('stage.nominee') }}
      onBack={onBack}
      sheet={
        sheet ?? (picking ? (
          <DobSheet
            onClose={() => setPicking(false)}
            onConfirm={(d) => { set({ dob: formatDate(d) }); touch('dob'); setPicking(false) }}
            initial={parseDate(f.dob) ?? undefined}
          />
        ) : undefined)
      }
      ctas={[{ label: t('bk.nominee.add'), disabled: !valid, onClick: onAdd }, { label: t('bk.nominee.skip'), variant: 'secondary', onClick: onSkip }]}
    >
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Stack as="section" gap="16">
          <SectionHeader title={t('bk.nominee.is')} />
          <Tabs
            aria-label={t('bk.nominee.is')}
            appearance="pill"
            emphasis="secondary"
            behavior="toggle"
            items={relationships.map((r) => ({ value: r, label: t(`bk.relationship.${r}`) }))}
            value={f.relationship}
            onChange={(v) => set({ relationship: v as NomineeRelationship })}
          />
        </Stack>
        <Stack gap="16">
          <TextField
            label={t('bk.nominee.name')}
            placeholder={t('bk.nominee.namePlaceholder')}
            value={f.name}
            onChange={(e) => set({ name: e.target.value.replace(/[^a-zA-Z ]/g, '') })}
            onBlur={() => touch('name')}
            status={show('name') && nameError ? 'error' : undefined}
            helperText={show('name') && nameError ? t(nameError) : undefined}
          />
          <TextField
            label={t('bk.nominee.dob')}
            placeholder={t('bk.nominee.dobPlaceholder')}
            value={f.dob}
            readOnly
            iconRight={<Icon icon={msCalendarMonth} />}
            onClick={() => setPicking(true)}
            status={show('dob') && dobErr ? 'error' : undefined}
            helperText={show('dob') && dobErr ? t(dobMessage[dobErr]) : undefined}
          />
          <TextField
            label={t('bk.nominee.aadhaar')}
            placeholder={t('bk.nominee.aadhaarPlaceholder')}
            inputMode="numeric"
            maxLength={4}
            value={f.aadhaar}
            onChange={(e) => set({ aadhaar: e.target.value.replace(/\D/g, '').slice(0, 4) })}
            helperText={t('bk.nominee.aadhaarNote')}
          />
        </Stack>
        <Reveal show={minor} space="24">
          <Stack gap="16">
            <SectionHeader title={t('bk.nominee.guardian')} description={t('bk.nominee.guardianRequired')} />
            <TextField label={t('bk.nominee.guardianName')} placeholder={t('bk.nominee.guardianPlaceholder')} value={f.guardianName} onChange={(e) => set({ guardianName: e.target.value.replace(/[^a-zA-Z ]/g, '') })} />
            <Tabs
              aria-label={t('bk.nominee.guardianIs')}
              appearance="pill"
              emphasis="secondary"
              behavior="toggle"
              items={relationships.map((r) => ({ value: r, label: t(`bk.relationship.${r}`) }))}
              value={f.guardianRelationship}
              onChange={(v) => set({ guardianRelationship: v === f.guardianRelationship ? '' : (v as NomineeRelationship) })}
            />
          </Stack>
        </Reveal>
        <Stack gap="16">
          <ChoiceRow label={t('bk.nominee.same')} control={<Checkbox aria-label={t('bk.nominee.same')} checked={f.same} onChange={(e) => set({ same: e.target.checked })} />} />
          <Reveal show={!f.same} space="16">
            <Stack gap="16">
              <TextField label={t('bk.nominee.address')} value={f.address} onChange={(e) => set({ address: e.target.value })} />
              <TextField label={t('bk.nominee.city')} value={f.city} onChange={(e) => set({ city: e.target.value })} />
              <TextField
                label={t('bk.nominee.pincode')}
                inputMode="numeric"
                maxLength={6}
                value={f.pincode}
                onChange={(e) => set({ pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                status={(show('pincode') || showErrors) && pinBad ? 'error' : undefined}
                helperText={(show('pincode') || showErrors) && pinBad ? t('bk.nominee.pincodeInvalid') : undefined}
              />
              <TextField
                label={t('bk.nominee.email')}
                inputMode="email"
                value={f.email}
                onChange={(e) => set({ email: e.target.value })}
                onBlur={() => touch('email')}
                status={show('email') && emailBad ? 'error' : undefined}
                helperText={show('email') && emailBad ? t('bk.nominee.emailInvalid') : undefined}
              />
              <TextField
                label={t('bk.nominee.phone')}
                inputMode="numeric"
                maxLength={10}
                value={f.phone}
                onChange={(e) => set({ phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                onBlur={() => touch('phone')}
                status={show('phone') && phoneBad ? 'error' : undefined}
                helperText={show('phone') && phoneBad ? t('bk.nominee.phoneInvalid') : undefined}
              />
            </Stack>
          </Reveal>
        </Stack>
      </Section>
    </KycPage>
  )
}

type ListProps = {
  nominees: Nominee[]
  /** Delete icons showing (the Actionbar's "Edit" toggled). */
  editing?: boolean
  /** account-104 flow: opened from account details — no Done, cards don't open the share sheet. */
  readOnly?: boolean
  sheet?: ReactNode
  toast?: ReactNode
  onBack?: () => void
  onAdd?: () => void
  onDone?: () => void
  onShare?: () => void
}

/**
 * account-99 and 105…107 · Nominee listing (live add_nominee_listing): a card per nominee with name, relationship, guardian
 * and a share badge ("N%"), tap to set shares; Edit shows delete icons (shares re-split evenly). Under the maximum:
 * Add another nominee + Done; at the maximum: Continue.
 */
export function NomineeListing({ nominees, editing = false, readOnly, sheet, toast, onBack, onAdd, onDone, onShare }: ListProps) {
  const [edit, setEdit] = useState(editing)
  const [list, setList] = useState(nominees)
  const atMax = list.length >= NOMINEE_MAX
  const remove = (i: number) => {
    const rest = list.filter((_, j) => j !== i)
    const each = Math.floor(100 / Math.max(rest.length, 1))
    setList(rest.map((n, j) => ({ ...n, share: j === rest.length - 1 ? 100 - each * (rest.length - 1) : each })))
  }
  return (
    <Screen
      top={
        <Actionbar
          title={readOnly ? t('bk.list.viewTitle') : t('bk.nominee.title')}
          onBack={onBack}
          actions={list.length > 0 && !readOnly ? <Button size="sm" variant="tertiary" onClick={() => setEdit((e) => !e)}>{edit ? t('bk.list.save') : t('common.edit')}</Button> : undefined}
        />
      }
      toast={toast}
      sheet={sheet}
      bottom={
        readOnly ? undefined : (
          <ButtonGroup aria-label={t('common.actions')}>
            {atMax ? (
              <Button onClick={onDone}>{t('common.continue')}</Button>
            ) : (
              <>
                <Button onClick={onAdd}>{t('bk.list.addAnother')}</Button>
                <Button variant="secondary" onClick={onDone}>{list.length === 0 ? t('common.continue') : t('bk.list.done')}</Button>
              </>
            )}
          </ButtonGroup>
        )
      }
    >
      <Section paddingBlock="24" paddingInline="16" gap="16">
        {list.length === 0 && <EmptyState title={t('bk.list.empty')} />}
        {list.map((n, i) => (
          <ListCell
            key={n.name}
            variant="card"
            multiline
            label={n.name}
            description={n.guardian ? t('bk.list.withGuardian', { relationship: t(`bk.relationship.${n.relationship}`), guardian: n.guardian.name, guardianRelationship: t(`bk.relationship.${n.guardian.relationship}`) }) : t(`bk.relationship.${n.relationship}`)}
            onClick={readOnly ? undefined : onShare}
            trailing={
              edit ? <Button size="sm" variant="tertiary" iconLeft={<Icon icon={msDelete} />} aria-label={t('bk.list.delete', { name: n.name })} onClick={() => remove(i)} />
                : <Tag variant="tertiary">{n.share > 0 ? `${n.share}%` : '-'}</Tag>
            }
          />
        ))}
        {readOnly && <p className={styles.fine}>{t('bk.list.viewNote')}</p>}
      </Section>
    </Screen>
  )
}

type OtpProps = {
  /** 'sending' (auto-sends on entry), 'typing' (6 digits typed), 'wrong' (error toast, boxes cleared), 'verified' (success toast). */
  state?: 'sending' | 'typing' | 'wrong' | 'verified'
  /** Prototype: where the verified state moves on to. */
  next?: string
  onBack?: () => void
  onVerified?: () => void
  onWrong?: () => void
}

/**
 * account-100…103 · Skip-nominee OTP (live kyc_otp_verification, add_nominee false): "Verify skip nominee", 6 digits, keypad,
 * Resend; sends by itself on entry; "000000" is the wrong code; success toast then on to the next task.
 */
export function SkipNomineeOtp({ state = 'sending', next, onBack, onVerified, onWrong }: OtpProps) {
  const { interactive } = usePreview()
  useAutoAdvance(next, 1600)
  const [code, setCode] = useState(state === 'typing' || state === 'verified' ? '482913' : '')
  const [busy, setBusy] = useState(state === 'verified')
  const [sent, setSent] = useState(state === 'sending')
  const boxes = useKeypadFocus(code, OTP_LENGTH, interactive && !busy)
  const verify = () => {
    if (!interactive || busy) return
    setBusy(true)
    window.setTimeout(() => (code === WRONG_OTP ? onWrong : onVerified)?.(), 900)
  }
  const toast =
    state === 'wrong' ? <Toast kind="error" text={t('bk.otp.wrong')} />
      : state === 'verified' ? <Toast kind="success" text={t('bk.otp.verified')} />
        : sent && state === 'sending' ? <Toast kind="success" text={t('bk.otp.sent')} />
          : undefined
  return (
    <Screen
      top={<Actionbar onBack={busy ? undefined : onBack} />}
      toast={toast}
      bottom={
        <>
          <ButtonGroup aria-label={t('common.actions')}>
            <Button disabled={code.length < OTP_LENGTH} loading={busy} onClick={verify}>{busy ? t('common.processing') : t('bk.otp.verify')}</Button>
          </ButtonGroup>
          <Keyboard onKey={(k) => { if (!busy) { setSent(false); setCode((c) => typeKey(c, k, OTP_LENGTH)) } }} />
        </>
      }
    >
      <Intro title={t('bk.otp.title')} description={t('bk.otp.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="16" ref={boxes}>
        <OtpInput
          autoFocus={interactive}
          length={OTP_LENGTH}
          label={t('bk.otp.label')}
          value={code}
          onChange={setCode}
          status={state === 'wrong' ? 'error' : undefined}
          helperText={t('bk.otp.hint', { mobile: `+91 ${phone(user.mobile)}` })}
          action={{ label: t('bk.otp.resend'), onClick: () => setSent(true) }}
          disabled={busy}
        />
      </Section>
    </Screen>
  )
}
```

### `src/flows/account/screens/bank/Review.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Button } from '@l3/components/Button'
import { Card } from '@l3/components/Card'
import { Checkbox } from '@l3/components/Checkbox'
import { EmptyState } from '@l3/components/EmptyState'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { Actionbar } from '@l3/components/Actionbar'
import { Screen } from '../../../../shared/ui/Screen'
import { emailSupport } from '../../../../shared/support'
import { KycPage } from '../../components/KycPage'
import { Toast } from '../../components/Toast'
import { t } from '../../copy'
import { reviewSample as r } from '../../data.bank'
import { ChoiceRow } from './parts'
import styles from './Bank.module.css'

type Props = {
  /** ready: all cards open; loading: spinner; error: the generic error page with Refresh; failed: the submit toast. */
  state?: 'ready' | 'loading' | 'error' | 'failed'
  /** Board: start with the agree tick on. */
  agreed?: boolean
  onBack?: () => void
  onProceed?: () => void
  onRefresh?: () => void
}

/** One review card: a heading and its rows. */
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <Stack gap="12">
        <SectionHeader title={title} />
        <KeyValueList aria-label={title}>{children}</KeyValueList>
      </Stack>
    </Card>
  )
}

/**
 * account-140…142 · Review details (live review_detail_page, task review_details): every card open — PAN, personal, bank,
 * nominee, trading segments, declarations — then "I hereby agree that all information shared above is correct".
 * Contact support (says the details are wrong) / Proceed to e-sign (needs the tick). Loading, error and submit-failed states.
 */
export function ReviewDetails({ state = 'ready', agreed = false, onBack, onProceed, onRefresh }: Props) {
  const [agree, setAgree] = useState(agreed)
  if (state === 'loading' || state === 'error') {
    return (
      <Screen top={<Actionbar title={t('bk.review.title')} onBack={onBack} />}>
        <Stack justify="center" align="center" className={styles.fillBody}>
          {state === 'loading'
            ? <Loader size="lg" label={t('bk.review.loading')} />
            : <EmptyState title={t('bk.review.errorTitle')} description={t('bk.review.errorDescription')} action={<Button size="sm" onClick={onRefresh}>{t('bk.review.refresh')}</Button>} />}
        </Stack>
      </Screen>
    )
  }
  return (
    <KycPage
      title={t('bk.review.title')}
      onBack={onBack}
      toast={state === 'failed' ? <Toast kind="error" text={t('bk.review.failed')} /> : undefined}
      ctas={[
        { label: t('bk.review.proceed'), disabled: !agree, onClick: onProceed },
        { label: t('common.contactSupport'), variant: 'secondary', onClick: () => emailSupport(t('bk.review.subject')) },
      ]}
    >
      <Section paddingBlock="24" paddingInline="16" gap="16">
        <Block title={t('bk.review.pan')}>
          <KeyValueRow label={t('bk.review.panName')} value={r.pan.name} />
          <KeyValueRow label={t('bk.review.panNumber')} value={r.pan.pan} />
        </Block>
        <Block title={t('bk.review.personal')}>
          <KeyValueRow label={t('bk.review.fullName')} value={r.personal.fullName} />
          <KeyValueRow label={t('bk.review.fatherName')} value={r.personal.fatherName} />
          <KeyValueRow label={t('bk.review.motherName')} value={r.personal.motherName} />
          <KeyValueRow label={t('bk.review.marital')} value={r.personal.maritalStatus} />
          <KeyValueRow label={t('bk.review.occupation')} value={r.personal.occupation} />
          <KeyValueRow label={t('bk.review.income')} value={r.personal.annualIncome} />
          <KeyValueRow label={t('bk.review.experience')} value={r.personal.tradingExperience} />
        </Block>
        <Block title={t('bk.review.bank')}>
          <KeyValueRow label={t('bk.bank.account')} value={r.bank.accountNumber} />
          <KeyValueRow label={t('bk.confirm.ifsc')} value={r.bank.ifsc} />
          <KeyValueRow label={t('bk.bank.accountType')} value={r.bank.type} />
        </Block>
        <Block title={t('bk.review.nominee')}>
          <KeyValueRow label={t('bk.view.name')} value={r.nominee.name} />
          <KeyValueRow label={t('bk.view.relationship')} value={r.nominee.relationship} />
          <KeyValueRow label={t('bk.view.dob')} value={r.nominee.dob} />
          <KeyValueRow label={t('bk.view.share')} value={r.nominee.share} />
        </Block>
        <Block title={t('bk.review.segments')}>
          {r.segments.map((s) => <KeyValueRow key={s} label={`✓ ${s}`} value="" />)}
        </Block>
        <Block title={t('bk.review.declarations')}>
          {r.declarations.map((d) => <KeyValueRow key={d.id} label={t(`bk.review.decl.${d.id}`)} value={d.value} />)}
        </Block>
        <ChoiceRow label={t('bk.review.agree')} control={<Checkbox aria-label={t('bk.review.agree')} checked={agree} onChange={(e) => setAgree(e.target.checked)} />} />
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/bank/parts.tsx`

```tsx
import { useEffect, useState, type ReactNode } from 'react'
import { Radio } from '@l3/components/Checkbox'
import { Grid } from '@l3/components/Grid'
import { ListCell } from '@l3/components/ListCell'
import { ProgressBar } from '@l3/components/ProgressBar'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { usePreview } from '../../../../shared/prototype'
import { t } from '../../copy'
import { accountTypes, type AccountType } from '../../data.bank'
import styles from './Bank.module.css'

/**
 * The live "2 s auto-advance bar" under a green Continue button: a bar that fills over `ms`. Prototype: it runs;
 * on the board it shows half full.
 */
export function AutoBar({ ms }: { ms: number }) {
  const { interactive } = usePreview()
  const [value, setValue] = useState(interactive ? 0 : 50)
  useEffect(() => {
    if (!interactive) return
    const start = performance.now()
    const id = window.setInterval(() => setValue(Math.min(100, ((performance.now() - start) / ms) * 100)), 50)
    return () => window.clearInterval(id)
  }, [interactive, ms])
  return <ProgressBar className={styles.autoBar} value={value} label={t('bk.common.autoAdvance')} />
}

/** A tappable card row that holds a Radio or Checkbox (live: the radio panels, the tick rows). */
export function ChoiceRow({ label, description, control, onClick }: { label: ReactNode; description?: ReactNode; control: ReactNode; onClick?: () => void }) {
  return <ListCell variant="card" as="label" multiline label={label} description={description} trailing={control} onClick={onClick} />
}

/** Counts down once a second in the prototype (the board shows `from`). Calls `onZero` at 0. */
export function useCountdown(from: number, onZero?: () => void) {
  const { interactive } = usePreview()
  const [left, setLeft] = useState(from)
  useEffect(() => {
    if (!interactive) return
    if (left <= 0) { onZero?.(); return }
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [interactive, left, onZero])
  return left
}

/** Savings / Current as two radio cards side by side (live: the account type radios; "salary" exists but isn't offered). */
export function AccountTypeRadios({ value, onChange, name = 'account-type' }: { value: AccountType; onChange?: (v: AccountType) => void; name?: string }) {
  return (
    <Stack gap="12">
      <SectionHeader title={t('bk.bank.accountType')} />
      <Grid columns={2} gap="12">
        {accountTypes.map((a) => (
          <ChoiceRow key={a} label={t(`bk.bank.type.${a}`)} control={<Radio name={name} aria-label={t(`bk.bank.type.${a}`)} checked={value === a} onChange={() => onChange?.(a)} />} />
        ))}
      </Grid>
    </Stack>
  )
}
```

### `src/flows/account/screens/identity/Additional.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Section } from '@l3/components/Section'
import { TextField } from '@l3/components/TextField'
import { user } from '../../../../shared/data/user'
import { Intro } from '../../../../shared/ui/Intro'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import { NAME_MIN, experienceOptions, incomeOptions, sample, type PickerKind } from '../../data.identity'
import { PickerSheet } from '../../sheets/identity/PickerSheet'
import { PickField, PillField } from './Fields'
import { cleanName } from './keys'

type Props = {
  mother?: string
  father?: string
  /** Father's name comes from the KRA record: read-only. */
  fatherLocked?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  onConfirm?: () => void
}

/** The live name rule: letters and spaces, at least 4, and not the user's own name. */
function nameError(value: string, kind: 'mother' | 'father'): string | undefined {
  if (!value) return undefined
  if (value.trim().length < NAME_MIN) return t('id.add.errMin')
  if (value.trim().toLowerCase() === user.name.toLowerCase()) return kind === 'mother' ? t('id.add.errMother') : t('id.add.errFather')
  return undefined
}

/**
 * account-34…36 · Additional details (live KraAdditionalDetailsPage, step 2/3): mother's and father's full name (letters
 * and spaces, 4+, never the user's own name), marital status, stock trading experience and gross annual income as
 * pills, occupation and source of wealth as dropdowns. Defaults: Single · Less than 1 year · Below 1 lakh ·
 * Private sector · Salary. Confirm submits to the server.
 */
export function Additional({ mother: m0 = '', father: f0 = '', fatherLocked, toast, sheet, onBack, onHelp, onConfirm }: Props) {
  const [mother, setMother] = useState(m0)
  const [father, setFather] = useState(f0)
  const [marital, setMarital] = useState('single')
  const [experience, setExperience] = useState(experienceOptions[0])
  const [income, setIncome] = useState(incomeOptions[0])
  const [vals, setVals] = useState<Record<'occupation' | 'wealth', string>>({ occupation: user.occupation, wealth: sample.wealth })
  const [picker, setPicker] = useState<PickerKind | undefined>()
  const mErr = nameError(mother, 'mother')
  const fErr = fatherLocked ? undefined : nameError(father, 'father')
  const ready = mother.trim().length >= NAME_MIN && father.trim().length >= NAME_MIN && !mErr && !fErr
  return (
    <KycPage
      title={t('id.header.additional')}
      step={{ n: 2, label: t('stage.additional') }}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={picker === 'occupation' || picker === 'wealth' ? <PickerSheet kind={picker} value={vals[picker]} onPick={(v) => { setVals((o) => ({ ...o, [picker]: v })); setPicker(undefined) }} onClose={() => setPicker(undefined)} /> : sheet}
      ctas={[{ label: t('common.confirm'), disabled: !ready, onClick: onConfirm }]}
    >
      <Intro title={t('id.add.title')} description={t('id.add.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <TextField label={t('id.add.mother')} value={mother} placeholder={t('id.add.motherPlaceholder')} status={mErr ? 'error' : undefined} helperText={mErr} onChange={(e) => setMother(cleanName(e.target.value))} />
        <TextField label={t('id.add.father')} value={father} placeholder={t('id.add.fatherPlaceholder')} disabled={fatherLocked} status={fErr ? 'error' : undefined} helperText={fErr} onChange={(e) => setFather(cleanName(e.target.value))} />
        <PillField label={t('id.add.marital')} options={[t('id.add.single'), t('id.add.married')]} value={marital === 'single' ? t('id.add.single') : t('id.add.married')} onChange={(v) => setMarital(v === t('id.add.single') ? 'single' : 'married')} />
        <PillField label={t('id.add.experience')} options={experienceOptions} value={experience} onChange={setExperience} />
        <PillField label={t('id.add.income')} options={incomeOptions} value={income} onChange={setIncome} />
        <PickField label={t('id.add.occupationLabel')} value={vals.occupation} placeholder={t('id.add.occupation')} onClick={() => setPicker('occupation')} />
        <PickField label={t('id.add.wealth')} value={vals.wealth} placeholder={t('id.pick.wealth')} onClick={() => setPicker('wealth')} />
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/identity/Confirm.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Button } from '@l3/components/Button'
import { Card } from '@l3/components/Card'
import { Icon } from '@l3/components/Icon'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { ListCell } from '@l3/components/ListCell'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { msKeyboardArrowDown, msKeyboardArrowUp, msPerson } from '@l3/icons/material'
import { user } from '../../../../shared/data/user'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import { sample } from '../../data.identity'
import { DdpiSheet, EnableFnoSheet, RiskSheet } from '../../sheets/identity/DeclarationSheets'
import { Declarations, pastActionsValid, useDecl, type DeclState } from './Declarations'

type Props = {
  /** The personal card shows every row (otherwise 4 rows and a chevron). */
  expanded?: boolean
  /** Board state: DDPI options open and "past actions" unticked with its text box. */
  declOpen?: boolean
  /** A nominee is already added (listing instead of Add). */
  nominee?: boolean
  /** Server flag is_mcx_segment_enabled: Commodities row, "Equity F&O" label, capacity question. */
  mcx?: boolean
  processing?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  onEditDetails?: () => void
  onAddNominee?: () => void
  /** No nominee: F&O unticked → account-24, otherwise → account-25 (then the risk sheet and the nominee-skip OTP). */
  onFnoOff?: () => void
  onNoNominee?: () => void
  /** Everything confirmed: submit and move on. */
  onSubmit?: () => void
}

/**
 * account-20…23 · KRA v2 "Confirm details" (live KycKraV2DetailsPage, task kra_details_v2): one page for the whole
 * confirm. Personal details (collapsible: name, occupation, marital status, father's name; expanded adds income,
 * experience, source of wealth, address and "Edit details"), Declarations, Nominee details (Add, or the nominee). Confirm
 * checks F&O → no nominee → risk disclosure before it submits.
 */
export function ConfirmDetails({ expanded: openAtStart = false, declOpen, nominee, mcx = false, processing, toast, sheet, onBack, onHelp, onEditDetails, onAddNominee, onFnoOff, onNoNominee, onSubmit }: Props) {
  const [open, setOpen] = useState(openAtStart)
  const [s, set] = useDecl(declOpen ? { ddpiOpen: true, noPast: false, pastText: 'Show cause notice' } : {})
  const ticked = s.cash || s.fno || (mcx && s.mcx)
  const ready = ticked && pastActionsValid(s)
  // With a nominee the Enable F&O and Risk sheets open right here; without one they are account-24 / 25 / 26.
  const [local, setLocal] = useState<'fno' | 'risk' | null>(null)
  const derivatives = (v: DeclState) => v.fno || (mcx && v.mcx)
  const confirm = () => {
    if (!s.fno) return nominee ? setLocal('fno') : onFnoOff?.()
    if (!nominee) return onNoNominee?.()
    return derivatives(s) ? setLocal('risk') : onSubmit?.()
  }
  const localSheet = local === 'fno'
    ? <EnableFnoSheet onActivate={() => { set({ fno: true }); setLocal('risk') }} onLater={() => { setLocal(null); onSubmit?.() }} onClose={() => setLocal(null)} />
    : local === 'risk' ? <RiskSheet onUnderstand={() => onSubmit?.()} onClose={() => setLocal(null)} /> : null
  return (
    <KycPage
      title={t('id.header.confirm')}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={s.ddpiSheet ? <DdpiSheet onContinue={() => set({ ddpiSheet: false })} onCancel={() => set({ ddpi: false, ddpiOpen: false, ddpiSheet: false })} /> : localSheet ?? sheet}
      ctas={[{ label: processing ? t('id.confirm.processing') : t('common.confirm'), disabled: !ready, loading: processing, onClick: confirm }]}
    >
      <Section paddingBlock="16" paddingInline="16" gap="16">
        <Card>
          <Stack gap="16">
            <ListCell
              as="button"
              label={t('id.confirm.personal')}
              iconLeft={<Icon icon={msPerson} />}
              iconRight={<Icon icon={open ? msKeyboardArrowUp : msKeyboardArrowDown} />}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            />
            <KeyValueList aria-label={t('id.confirm.personal')}>
              <KeyValueRow label={t('id.confirm.name')} value={user.name} />
              <KeyValueRow label={t('id.confirm.occupation')} value={user.occupation} />
              <KeyValueRow label={t('id.confirm.marital')} value={user.maritalStatus} />
              <KeyValueRow label={t('id.confirm.father')} value={user.fatherName} />
              {open && (
                <>
                  <KeyValueRow label={t('id.confirm.income')} value={sample.income} />
                  <KeyValueRow label={t('id.confirm.experience')} value={sample.experience} />
                  <KeyValueRow label={t('id.confirm.wealth')} value={sample.wealth} />
                  <KeyValueRow layout="stacked" label={t('id.confirm.address')} value={sample.address} />
                </>
              )}
            </KeyValueList>
            {open && <Stack align="start"><Button variant="ghost" size="sm" onClick={onEditDetails}>{t('id.confirm.edit')}</Button></Stack>}
          </Stack>
        </Card>

        <Stack as="section" gap="12">
          <SectionHeader title={t('id.confirm.declarations')} />
          <Card><Declarations s={s} set={set} mcxEnabled={mcx} /></Card>
        </Stack>

        <Stack as="section" gap="12">
          <SectionHeader title={t('id.confirm.nominee')} action={nominee ? undefined : { type: 'view-all', label: t('id.confirm.nomineeAdd'), onClick: () => onAddNominee?.() }} />
          {nominee && (
            <ListCell variant="card" label={t('id.confirm.nomineeN', { n: 1, relationship: sample.nomineeRelationship })} description={sample.nomineeName} />
          )}
        </Stack>
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/identity/Consent.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Card } from '@l3/components/Card'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { Intro } from '../../../../shared/ui/Intro'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import { DdpiSheet, EnableFnoSheet, RiskSheet } from '../../sheets/identity/DeclarationSheets'
import { Declarations, pastActionsValid, useDecl } from './Declarations'

type Props = {
  mcx?: boolean
  processing?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  /** Everything confirmed: submit and move on (to the bank step). */
  onProceed?: () => void
}

/**
 * account-38 · Consent details (live KycConsentDetailsPage, step 3/3 — the legacy declarations, superseded by Confirm
 * details for kra_details_v2 users). "You're almost done!", Your trading segment (Cash/MF, F&O, Commodities when MCX is on),
 * then the same declarations. Proceed: F&O unticked → Enable F&O sheet, F&O / Commodities → Risk sheet, then submit.
 */
export function Consent({ mcx = false, processing, toast, sheet, onBack, onHelp, onProceed }: Props) {
  const [s, set] = useDecl()
  const [local, setLocal] = useState<'fno' | 'risk' | null>(null)
  const derivatives = s.fno || (mcx && s.mcx)
  const proceed = () => (!s.fno ? setLocal('fno') : derivatives ? setLocal('risk') : onProceed?.())
  const localSheet = local === 'fno'
    ? <EnableFnoSheet onActivate={() => { set({ fno: true }); setLocal('risk') }} onLater={() => { setLocal(null); onProceed?.() }} onClose={() => setLocal(null)} />
    : local === 'risk' ? <RiskSheet onUnderstand={() => onProceed?.()} onClose={() => setLocal(null)} /> : null
  const ready = (s.cash || s.fno || (mcx && s.mcx)) && pastActionsValid(s)
  return (
    <KycPage
      title={t('id.header.declarations')}
      step={{ n: 3, label: t('stage.declarations') }}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={s.ddpiSheet ? <DdpiSheet onContinue={() => set({ ddpiSheet: false })} onCancel={() => set({ ddpi: false, ddpiOpen: false, ddpiSheet: false })} /> : localSheet ?? sheet}
      ctas={[{ label: processing ? t('common.processing') : t('id.consent.proceed'), disabled: !ready, loading: processing, onClick: proceed }]}
    >
      <Intro title={t('id.consent.title')} description={t('id.consent.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Stack as="section" gap="12">
          <SectionHeader title={t('id.consent.segmentsTitle')} description={t('id.consent.segmentsDescription')} />
          <Card><Declarations s={s} set={set} mcxEnabled={mcx} part="segments" /></Card>
        </Stack>
        <Stack as="section" gap="12">
          <SectionHeader title={t('id.header.declarations')} />
          <Card><Declarations s={s} set={set} mcxEnabled={mcx} part="rest" /></Card>
        </Stack>
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/identity/Declarations.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Button } from '@l3/components/Button'
import { Checkbox, Radio } from '@l3/components/Checkbox'
import { Icon } from '@l3/components/Icon'
import { Stack } from '@l3/components/Stack'
import { Tabs } from '@l3/components/Tabs'
import { TextField } from '@l3/components/TextField'
import { msKeyboardArrowDown, msKeyboardArrowUp } from '@l3/icons/material'
import { t } from '../../copy'
import { PAST_ACTION_MIN, capacityOptions, type Capacity } from '../../data.identity'
import acct from '../../components/Account.module.css'
import styles from './Identity.module.css'

/** Everything the declarations hold (live KycConsentFormState). All ticked by default except the nominee-with-status radio. */
export type DeclState = {
  cash: boolean
  fno: boolean
  mcx: boolean
  pep: boolean
  running: boolean
  period: '30' | '90'
  resident: boolean
  ddpi: boolean
  ddpiOpen: boolean
  /** The "Sell quicker with DDPI" sheet (opens when DDPI is unticked). */
  ddpiSheet: boolean
  bse: boolean
  ecn: boolean
  capable: boolean
  noPast: boolean
  pastText: string
  periodic: boolean
  periodicKind: 'name' | 'status'
  capacity: Capacity
}

export const declDefaults: DeclState = {
  cash: true, fno: true, mcx: true, pep: true, running: true, period: '90', resident: true, ddpi: true, ddpiOpen: false, ddpiSheet: false,
  bse: true, ecn: true, capable: true, noPast: true, pastText: '', periodic: true, periodicKind: 'name', capacity: 'capOthers',
}

/** The state and a patch-style setter; the Confirm and Consent pages share it. */
export function useDecl(initial: Partial<DeclState> = {}) {
  const [s, set] = useState<DeclState>({ ...declDefaults, ...initial })
  return [s, (patch: Partial<DeclState>) => set((v) => ({ ...v, ...patch }))] as const
}

/** Past actions need a few words when "no past actions" is unticked. */
export const pastActionsValid = (s: DeclState) => s.noPast || s.pastText.trim().length >= PAST_ACTION_MIN

/** One ticked statement: the whole row toggles it. */
function Check({ checked, onChange, children, disabled }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; disabled?: boolean }) {
  return (
    <label className={acct.checkRow}>
      <Stack direction="horizontal" gap="12" align="start">
        <Checkbox checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
        <span className={acct.body}>{children}</span>
      </Stack>
    </label>
  )
}

/** A nested pick-one row. */
function Pick({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: () => void; children: ReactNode }) {
  return (
    <label className={acct.checkRow}>
      <Stack direction="horizontal" gap="12" align="start">
        <Radio name={name} checked={checked} onChange={onChange} />
        <span className={acct.body}>{children}</span>
      </Stack>
    </label>
  )
}

/**
 * The declarations of KRA v2 Confirm details (account-20…23) and the legacy Consent page (account-38), same set in
 * the live app: Activate segments (Cash/MF, Equity F&O, Commodities when MCX is on — at least one stays ticked), PEP,
 * running account 30 / 90 days, Indian resident, DDPI (+ 4 options and the "Sell quicker" sheet), BSE StAR MF + T&C,
 * ECN, capable of operating, no past SEBI actions (else a text box), periodic statement (name / status), and the
 * commodity capacity when Commodities is ticked.
 */
export function Declarations({ s, set, mcxEnabled, part = 'all' }: { s: DeclState; set: (p: Partial<DeclState>) => void; mcxEnabled: boolean; /** 'segments' / 'rest': the Consent page draws them in two cards. */ part?: 'all' | 'segments' | 'rest' }) {
  const ticked = [s.cash, s.fno, mcxEnabled && s.mcx].filter(Boolean).length
  const lastOne = (on: boolean) => on && ticked === 1
  const pastBad = !s.noPast && s.pastText.length > 0 && s.pastText.trim().length < PAST_ACTION_MIN
  return (
    <Stack gap="16">
      {part !== 'rest' && <Stack gap="12">
        {part === 'all' && <p className={acct.body}><strong>{t('id.decl.segments')}</strong></p>}
        <Check checked={s.cash} disabled={lastOne(s.cash)} onChange={(v) => set({ cash: v })}>{t('id.decl.cashMf')}</Check>
        <Check checked={s.fno} disabled={lastOne(s.fno)} onChange={(v) => set({ fno: v })}>{mcxEnabled ? t('id.decl.fno') : t('id.decl.fnoLegacy')}</Check>
        {mcxEnabled && <Check checked={s.mcx} disabled={lastOne(s.mcx)} onChange={(v) => set({ mcx: v })}>{t('id.decl.mcx')}</Check>}
        {part === 'segments' && <p className={acct.fine}>{t('id.decl.freeMaintenance')}</p>}
      </Stack>}
      {part !== 'segments' && (
        <>
          <Check checked={s.pep} onChange={(v) => set({ pep: v })}>{t('id.decl.pep')}</Check>

          <Stack gap="12">
            <Check checked={s.running} onChange={(v) => set({ running: v })}>{t('id.decl.running')}</Check>
            <div className={styles.nested}>
              <Tabs
                appearance="pill-group"
                aria-label={t('id.decl.runningPeriod')}
                value={s.period}
                onChange={(v) => set({ period: v })}
                items={[{ value: '30', label: t('id.decl.days30') }, { value: '90', label: t('id.decl.days90') }]}
              />
            </div>
          </Stack>

          <Check checked={s.resident} onChange={(v) => set({ resident: v })}>{t('id.decl.resident')}</Check>

          <Stack gap="12">
            <Stack direction="horizontal" gap="08" align="start" justify="between">
              <Check checked={s.ddpi} onChange={(v) => (v ? set({ ddpi: true }) : set({ ddpiSheet: true }))}>{t('id.decl.ddpi')}</Check>
              <Button variant="ghost" size="sm" aria-expanded={s.ddpi && s.ddpiOpen} aria-label={t('id.decl.ddpiToggle')} iconLeft={<Icon icon={s.ddpiOpen ? msKeyboardArrowUp : msKeyboardArrowDown} />} onClick={() => set({ ddpiOpen: !s.ddpiOpen })} />
            </Stack>
            {s.ddpiOpen && (
              <Stack gap="12" className={styles.nested}>
                {(['ddpiTransfer', 'ddpiPledge', 'ddpiMf', 'ddpiTender'] as const).map((k) => (
                  <Check key={k} checked={s.ddpi} onChange={(v) => (v ? set({ ddpi: true }) : set({ ddpiSheet: true }))}>{t(`id.decl.${k}`)}</Check>
                ))}
              </Stack>
            )}
          </Stack>

          <Check checked={s.bse} onChange={(v) => set({ bse: v })}>
            {t('id.decl.bse')} <button type="button" className={acct.link} onClick={(e) => e.preventDefault()}>{t('id.decl.tnc')}</button>
          </Check>
          <Check checked={s.ecn} onChange={(v) => set({ ecn: v })}>{t('id.decl.ecn')}</Check>
          <Check checked={s.capable} onChange={(v) => set({ capable: v })}>{t('id.decl.capable')}</Check>

          <Stack gap="12">
            <Check checked={s.noPast} onChange={(v) => set({ noPast: v })}>{t('id.decl.noPast')}</Check>
            {!s.noPast && (
              <TextField
                multiline
                label={t('id.decl.pastLabel')}
                placeholder={t('id.decl.pastPlaceholder')}
                value={s.pastText}
                rows={3}
                status={pastBad ? 'error' : undefined}
                helperText={pastBad ? t('id.decl.pastError') : undefined}
                onChange={(e) => set({ pastText: e.target.value })}
              />
            )}
          </Stack>

          <Stack gap="12">
            <Check checked={s.periodic} onChange={(v) => set({ periodic: v })}>{t('id.decl.periodic')}</Check>
            {s.periodic && (
              <Stack gap="12" className={styles.nested} role="radiogroup" aria-label={t('id.decl.periodicGroup')}>
                <Pick name="periodic" checked={s.periodicKind === 'name'} onChange={() => set({ periodicKind: 'name' })}>{t('id.decl.periodicWithName')}</Pick>
                <Pick name="periodic" checked={s.periodicKind === 'status'} onChange={() => set({ periodicKind: 'status' })}>{t('id.decl.periodicWithStatus')}</Pick>
              </Stack>
            )}
          </Stack>

          {mcxEnabled && s.mcx && (
            <Stack gap="12">
              <p className={acct.body}>{t('id.decl.capacity')}</p>
              <Stack gap="12" className={styles.nested} role="radiogroup" aria-label={t('id.decl.capacityGroup')}>
                {capacityOptions.map((c) => <Pick key={c} name="capacity" checked={s.capacity === c} onChange={() => set({ capacity: c })}>{t(`id.decl.${c}`)}</Pick>)}
              </Stack>
            </Stack>
          )}
        </>
      )}
    </Stack>
  )
}
```

### `src/flows/account/screens/identity/Digio.tsx`

```tsx
import type { ReactNode } from 'react'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msDraw, msFingerprint } from '@l3/icons/material'
import { External } from '../../../../shared/ui/External'
import { Intro } from '../../../../shared/ui/Intro'
import { Screen } from '../../../../shared/ui/Screen'
import { Spot } from '../../../../shared/ui/Spot'
import { useAutoAdvance } from '../../../../shared/prototype'
import { t } from '../../copy'
import acct from '../../components/Account.module.css'

/**
 * account-40 (e-sign) / 41 (express Aadhaar) / 57 (permission denied) · Digio SDK hand-off (live DigioSdkPage, tasks
 * esign_kyc_sdk and trigger_digio_express_sdk). The page itself is only "Initializing Digio workflow..." — then Digio's
 * native SDK takes over (Aadhaar / DigiLocker, selfie, e-sign) and is NOT rebuilt here: developers call the SDK.
 * Result 1001 = success (submit, next task); -1000 cancelled, 1002 failed, 1008 permission denied → account-42 / 43 / 57.
 * The back button is blocked while it loads. Missing kid / customer_identifier / token sends the user home.
 */
export function DigioHandoff({ kind, next, toast }: { kind: 'esign' | 'express'; /** Prototype: the SDK "succeeds" after a moment. */ next?: string; toast?: ReactNode }) {
  useAutoAdvance(next, 3200)
  const esign = kind === 'esign'
  return (
    <Screen toast={toast}>
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Intro art={<Spot icon={esign ? msDraw : msFingerprint} tone="discover" />} title={t(esign ? 'id.digio.esignTitle' : 'id.digio.expressTitle')}>
          <Stack direction="horizontal" gap="08" align="center">
            <span role="status" className={acct.body}><Stack direction="horizontal" gap="08" align="center"><Loader label={null} />{t('id.digio.initializing')}</Stack></span>
          </Stack>
        </Intro>
        <External
          provider="Digio"
          steps={esign ? [t('id.digio.esignStep1'), t('id.digio.esignStep2'), t('id.digio.esignStep3')] : [t('id.digio.expressStep1'), t('id.digio.expressStep2'), t('id.digio.expressStep3')]}
        />
      </Section>
    </Screen>
  )
}
```

### `src/flows/account/screens/identity/Email.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Button } from '@l3/components/Button'
import { Icon } from '@l3/components/Icon'
import { OtpInput } from '@l3/components/OtpInput'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { TextField } from '@l3/components/TextField'
import { msAdd, msMail } from '@l3/icons/material'
import { user } from '../../../../shared/data/user'
import { usePreview } from '../../../../shared/prototype'
import { Intro } from '../../../../shared/ui/Intro'
import { Keyboard, typeKey, useKeypadFocus } from '../../../../shared/ui/Keyboard'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import { EMAIL_PATTERN, OTP_LENGTH, RESEND_AFTER_S, WRONG_OTP } from '../../data.identity'
import { useCountdown, useLater } from './hooks'
import acct from '../../components/Account.module.css'

type Props = {
  /** 'choose': Google or a different mail. 'manual': the email field (and, once the OTP is sent, the OTP block). */
  mode?: 'choose' | 'manual'
  email?: string
  /** The OTP block is showing (email locked, "Edit" link, resend timer). */
  otpSent?: boolean
  otp?: string
  otpError?: boolean
  verifying?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  onGoogle?: () => void
  onDifferent?: () => void
  onGenerate?: () => void
  onEdit?: () => void
  onVerified?: () => void
  onWrong?: () => void
  /** Prototype: a toast / loading state moves on by itself. */
  autoNext?: () => void
}

/**
 * account-11…16 · Email page (live KycBasicDetailsEmailPage, step 1/3). Google verifies the email by itself; "Use a
 * different mail" opens the email field → Generate OTP → a 6-digit OTP (60 s resend) → Submit. Wrong email shape →
 * "Please enter a valid email address"; wrong code → "Please enter a valid 6-digit OTP". Verified → toast, then Fetching details.
 */
export function Email({ mode = 'choose', email: initialEmail = '', otpSent, otp: initialOtp = '', otpError, verifying, toast, sheet, onBack, onHelp, onGoogle, onDifferent, onGenerate, onEdit, onVerified, onWrong, autoNext }: Props) {
  const { interactive } = usePreview()
  const [email, setEmail] = useState(initialEmail)
  const [otp, setOtp] = useState(initialOtp)
  const [busy, setBusy] = useState(Boolean(verifying))
  const [left, setLeft] = useCountdown(RESEND_AFTER_S, Boolean(otpSent))
  const boxes = useKeypadFocus(otp, OTP_LENGTH, interactive && Boolean(otpSent) && !busy)
  useLater(autoNext, 1600)

  const emailBad = email.length > 0 && !EMAIL_PATTERN.test(email)
  const verify = () => {
    if (!interactive || busy) return
    setBusy(true)
    window.setTimeout(() => (otp === WRONG_OTP ? onWrong : onVerified)?.(), 900)
  }
  const resendLabel = left > 0 ? t('id.email.resendIn', { n: left }) : t('id.email.resend')

  const ctas = mode === 'choose'
    ? []
    : otpSent
      ? [{ label: t('common.submit'), disabled: otp.length < OTP_LENGTH, loading: busy, onClick: verify }]
      : [{ label: t('id.email.generate'), disabled: !EMAIL_PATTERN.test(email), onClick: onGenerate }]

  return (
    <KycPage
      title={t('id.header.basic')}
      step={{ n: 1, label: t('stage.basic') }}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={sheet}
      ctas={ctas}
      below={otpSent ? <Keyboard onKey={(k) => !busy && setOtp((c) => typeKey(c, k, OTP_LENGTH))} /> : undefined}
    >
      <Intro title={t('id.email.title')} />
      <Section paddingBlock="24" paddingInline="16" gap="16">
        {mode === 'choose' ? (
          <>
            <Button variant="secondary" iconLeft={<Icon icon={msMail} />} fullWidth onClick={onGoogle}>{t('id.email.google')}</Button>
            <p className={acct.or}>{t('common.or')}</p>
            <Button variant="ghost" size="sm" iconLeft={<Icon icon={msAdd} />} fullWidth onClick={onDifferent}>{t('id.email.different')}</Button>
          </>
        ) : (
          <>
            <TextField
              label={t('id.email.label')}
              type="email"
              value={email}
              placeholder={t('id.email.placeholder')}
              autoComplete="email"
              autoFocus={interactive && !otpSent}
              disabled={otpSent}
              status={emailBad ? 'error' : undefined}
              helperText={emailBad ? t('id.email.invalid') : undefined}
              onChange={(e) => setEmail(e.target.value.trim())}
            />
            {otpSent && (
              <>
                <Stack direction="horizontal" justify="end"><Button variant="ghost" size="sm" onClick={onEdit}>{t('common.edit')}</Button></Stack>
                <div ref={boxes}>
                  <OtpInput
                    length={OTP_LENGTH}
                    label={t('id.email.otpLabel')}
                    value={otp}
                    onChange={setOtp}
                    status={otpError ? 'error' : undefined}
                    helperText={otpError ? t('id.email.otpInvalid') : t('id.email.otpHelper')}
                    action={{ label: `${t('id.email.didnt')} ${resendLabel}`, disabled: left > 0, onClick: () => setLeft(RESEND_AFTER_S) }}
                    disabled={busy}
                  />
                </div>
              </>
            )}
          </>
        )}
      </Section>
    </KycPage>
  )
}

/** The typed sample the email field starts with on the board (the user's own email). */
export const sampleEmail = user.email
```

### `src/flows/account/screens/identity/Fetching.tsx`

```tsx
import { useEffect, useState } from 'react'
import { Card } from '@l3/components/Card'
import { ProgressBar } from '@l3/components/ProgressBar'
import { Section } from '@l3/components/Section'
import { Steps, type StepItem } from '@l3/components/Steps'
import { msSearch } from '@l3/icons/material'
import { usePreview } from '../../../../shared/prototype'
import { Intro } from '../../../../shared/ui/Intro'
import { Screen } from '../../../../shared/ui/Screen'
import { Spot } from '../../../../shared/ui/Spot'
import { t } from '../../copy'
import { FETCH_TOTAL_MS, fetchSteps } from '../../data.identity'

/**
 * account-29 · Fetching details V2 (live KycFetchingDetailsV2Page, task fetching_kra_details): "Getting your details
 * from Govt. database", a progress bar and three steps — PAN card details, personal details, bank details — that tick
 * over at 33 % / 66 % / 100 %. The server's answer fast-forwards it and the page moves on by itself.
 */
export function Fetching({ at = 0.45, onDone }: { /** Where the bar is (0–1); the board freezes here, the prototype runs from 0. */ at?: number; onDone?: () => void }) {
  const { interactive } = usePreview()
  const [value, setValue] = useState(interactive ? 0 : at)
  useEffect(() => {
    if (!interactive) return
    const start = Date.now()
    const id = window.setInterval(() => {
      const v = Math.min(1, (Date.now() - start) / FETCH_TOTAL_MS)
      setValue(v)
      if (v >= 1) { window.clearInterval(id); window.setTimeout(() => onDone?.(), 700) }
    }, 100)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interactive])

  const doneCount = value >= 1 ? 3 : value >= 0.66 ? 2 : value >= 0.33 ? 1 : 0
  const steps: StepItem[] = fetchSteps.map((s, i) => ({
    label: t(`id.fetch.${s}`),
    state: value >= 1 || i < doneCount ? 'done' : i === doneCount ? 'loading' : 'todo',
  }))
  return (
    <Screen>
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Intro art={<Spot icon={msSearch} tone="discover" />} title={<>{t('id.fetch.title')} <strong>{t('id.fetch.source')}</strong></>} />
        <ProgressBar value={Math.round(value * 100)} label={t('id.fetch.progress')} />
        <Card><Steps label={t('id.fetch.steps')} steps={steps} /></Card>
      </Section>
    </Screen>
  )
}
```

### `src/flows/account/screens/identity/Fields.tsx`

```tsx
import type { ReactNode } from 'react'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Stack } from '@l3/components/Stack'
import { Tabs } from '@l3/components/Tabs'
import { msKeyboardArrowDown } from '@l3/icons/material'
import styles from './Identity.module.css'

/** A dropdown field: a small label, then a tappable card with the value (or the placeholder) and a chevron. Opens a pick sheet. */
export function PickField({ label, value, placeholder, onClick }: { label: ReactNode; value?: string; placeholder: string; onClick?: () => void }) {
  return (
    <Stack gap="08">
      <p className={styles.label}>{label}</p>
      <ListCell variant="card" as="button" label={value || placeholder} iconRight={<Icon icon={msKeyboardArrowDown} />} onClick={onClick} />
    </Stack>
  )
}

/** A group of pills (pick one) under a small label. */
export function PillField({ label, options, value, onChange }: { label: ReactNode; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <Stack gap="08">
      <p className={styles.label}>{label}</p>
      <Tabs appearance="pill" aria-label={String(label)} value={value} onChange={onChange} items={options.map((o) => ({ value: o, label: o }))} />
    </Stack>
  )
}
```

### `src/flows/account/screens/identity/Guard.tsx`

```tsx
import { useState, type ReactElement, type ReactNode } from 'react'
import type { Go } from '../../../types'
import { ExitSheet } from '../../sheets/Common'
import { IDS } from '../../ids'

/**
 * Back on a KYC page (live KycWrapperPage: PopScope + KycBackConfirmationBottomsheet) opens the "Are you sure?" sheet over
 * that same page: Continue stays, Do it later goes Home. Wrap a page in it and pass `onBack` and `sheet` on.
 */
export function Guard({ go, open = false, children }: { go: Go; /** Board state: the sheet already open. */ open?: boolean; children: (p: { onBack: () => void; sheet?: ReactNode }) => ReactElement }) {
  const [shown, setShown] = useState(open)
  return children({
    onBack: () => setShown(true),
    sheet: shown ? <ExitSheet onStay={() => setShown(false)} onLater={() => go(IDS.home)} /> : undefined,
  })
}
```

### `src/flows/account/screens/identity/Identity.module.css`

```css
/* Identity screens: layout is L3 Section / Stack; only what those blocks don't cover lives here. */

/* The auto-redirect countdown: a number centred in L3's large Loader ring. */
.ringWrap {
  position: relative;
  display: grid;
  place-items: center;
}

.ringNumber {
  position: absolute;
  margin: 0;
  font: var(--l3-text-heading-24);
  color: var(--l3-content-primary);
}

/* Sub-options (DDPI, periodic statement) sit in from the parent tick. */
.nested {
  padding-left: var(--l3-spacing-24);
}

/* Read-only value under a small label (KRA details rows). */
.value {
  margin: 0;
  font: var(--l3-text-description-14);
  color: var(--l3-content-primary);
}

.label {
  margin: 0;
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}

/* The fact card on the wait screen. */
.fact {
  margin: 0;
  font: var(--l3-text-label-14);
  color: var(--l3-content-primary);
}

/* A links list (on-hold KRA page). */
.links {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-12);
  margin: 0;
  padding: 0;
  list-style: none;
}

.underline {
  text-decoration: underline;
}

/* The tag-like countdown in the top bar on the onboarding email page. */
.countdown {
  font: var(--l3-text-label-12);
  color: var(--l3-content-secondary);
}
```

### `src/flows/account/screens/identity/Kra.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Card } from '@l3/components/Card'
import { Checkbox } from '@l3/components/Checkbox'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { user } from '../../../../shared/data/user'
import { Intro } from '../../../../shared/ui/Intro'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import { sample } from '../../data.identity'
import acct from '../../components/Account.module.css'
import styles from './Identity.module.css'

type Props = {
  /** CKYC already done: Continue without modifying + Modify details. Not done: one Next button (the modify path). */
  ckycDone?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  onContinue?: () => void
  onModify?: () => void
}

/**
 * account-30 / 32 · KRA details (live KycKraDetailsPage, task kra_details, step 1/3): the address and father's name the
 * KRA agency holds, plus the consent to use the CVLKRA record. CKYC done → "Continue without modifying" (needs the tick)
 * or "Modify details" (delay sheet). CKYC not done → Aadhaar sheet over the page and one "Next".
 */
export function KraDetails({ ckycDone = true, toast, sheet, onBack, onHelp, onContinue, onModify }: Props) {
  const [consent, setConsent] = useState(true)
  return (
    <KycPage
      title={t('id.header.verify')}
      step={{ n: 1, label: t('stage.verify') }}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={sheet}
      ctas={ckycDone
        ? [{ label: t('id.kra.continueWithout'), disabled: !consent, onClick: onContinue }, { label: t('id.kra.modify'), variant: 'secondary', onClick: onModify }]
        : [{ label: t('id.kra.next'), disabled: !consent, onClick: onModify }]}
    >
      <Intro title={t('id.kra.title')} description={t('id.kra.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="16">
        <Card>
          <Stack gap="16">
            <Stack gap="04"><p className={styles.label}>{t('id.kra.address')}</p><p className={styles.value}>{sample.address}</p></Stack>
            <Stack gap="04"><p className={styles.label}>{t('id.kra.father')}</p><p className={styles.value}>{user.fatherName}</p></Stack>
          </Stack>
        </Card>
        <label className={acct.checkRow}>
          <Stack direction="horizontal" gap="12" align="start">
            <Checkbox checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <p className={acct.body}>{t('id.kra.consent')}</p>
          </Stack>
        </label>
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/identity/Nsdl.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Button } from '@l3/components/Button'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { TextField } from '@l3/components/TextField'
import { user } from '../../../../shared/data/user'
import { usePreview } from '../../../../shared/prototype'
import { Intro } from '../../../../shared/ui/Intro'
import { KycPage } from '../../components/KycPage'
import { Toast } from '../../components/Toast'
import { DobSheet, formatDob } from '../../sheets/identity/DobSheet'
import { t } from '../../copy'
import { PAN_LENGTH, PAN_PATTERN, type PanDetailsStatus } from '../../data.identity'
import { cleanName } from './keys'
import acct from '../../components/Account.module.css'

type Props = {
  /** 'nsdl': the PAN is editable (NAME_DOB_MISSING). 'panDetails': the PAN is locked and prefilled from the government record. */
  kind?: 'nsdl' | 'panDetails'
  pan?: string
  name?: string
  /** dd-MM-yyyy as the live app stores it. */
  dob?: string
  /** The date-of-birth sheet is open (board state; in the prototype the field opens it). */
  dobSheet?: boolean
  loading?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  /** Called with what the user typed; the screen decides what happens next. */
  onSubmit?: (v: { pan: string; name: string; dob: string }) => void
}

/**
 * account-17 (NSDL name + DOB, live KycBasicDetailsNsdlPage) and account-19 / 39 (PAN details, live KycPanDetailsPage,
 * task pan_details — the same layout with the PAN locked). Name and DOB must be as printed on the PAN card.
 * Submit turns on when the PAN is valid and name and date of birth are filled.
 */
export function Nsdl({ kind = 'nsdl', pan: initialPan = '', name: initialName = '', dob: initialDob = '', dobSheet = false, loading, toast, sheet, onBack, onHelp, onSubmit }: Props) {
  const { interactive } = usePreview()
  const [pan, setPan] = useState(initialPan)
  const [name, setName] = useState(initialName)
  const [more, setMore] = useState(false)
  const [dob, setDob] = useState(initialDob)
  const [dobOpen, setDobOpen] = useState(dobSheet)
  const locked = kind === 'panDetails'
  const panBad = pan.length === PAN_LENGTH && !PAN_PATTERN.test(pan)
  const ready = PAN_PATTERN.test(pan) && name.trim().length > 0 && dob.length > 0
  return (
    <KycPage
      title={t('id.header.basic')}
      step={{ n: 1, label: t('stage.basic') }}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={dobOpen ? <DobSheet value={dob} onPick={(d) => { setDob(formatDob(d)); setDobOpen(false) }} onClose={() => setDobOpen(false)} /> : sheet}
      ctas={[{ label: t('common.submit'), disabled: !ready, loading, onClick: () => onSubmit?.({ pan, name, dob }) }]}
    >
      <Intro title={t('id.nsdl.title')} />
      <Section paddingBlock="24" paddingInline="16" gap="16">
        <TextField
          label={t('id.nsdl.pan')}
          value={pan}
          placeholder={t('id.pan.placeholder')}
          maxLength={PAN_LENGTH}
          autoCapitalize="characters"
          disabled={locked}
          status={panBad ? 'error' : undefined}
          helperText={panBad ? t('id.pan.invalid') : undefined}
          onChange={(e) => setPan(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, PAN_LENGTH))}
        />
        <TextField
          label={t('id.nsdl.name')}
          value={name}
          placeholder={t('id.nsdl.namePlaceholder')}
          helperText={t('id.nsdl.nameHint')}
          autoComplete="name"
          autoFocus={interactive && !sheet && !initialName}
          onChange={(e) => setName(cleanName(e.target.value))}
        />
        <TextField label={t('id.nsdl.dob')} value={dob} placeholder={t('id.nsdl.dobPlaceholder')} readOnly onClick={() => setDobOpen(true)} />
        <TextField label={t('id.nsdl.email')} value={user.email} placeholder={t('id.nsdl.emailPlaceholder')} disabled />
        <Stack gap="04" align="start">
          <p className={acct.fine}>{more ? t('id.nsdl.footer') : `${t('id.nsdl.footer').slice(0, 70)}…`}</p>
          <Button variant="ghost" size="sm" onClick={() => setMore((m) => !m)}>{more ? t('id.nsdl.readLess') : t('id.nsdl.readMore')}</Button>
        </Stack>
      </Section>
    </KycPage>
  )
}

/** The toast text for a PAN details result (live page_properties.status). */
export const panDetailsToast = (s: PanDetailsStatus) =>
  ({
    NAME_MISMATCH: t('id.panDetails.nameMismatch'),
    DOB_MISMATCH: t('id.panDetails.dobMismatch'),
    NAME_DOB_MISMATCH: t('id.panDetails.nameDobMismatch'),
    INVALID_DETAILS: t('id.panDetails.invalid'),
    SOMETHING_WENT_WRONG: t('id.panDetails.wrong'),
  })[s]

/**
 * account-19 / 39 · PAN details with the live mismatch toasts (page_properties.status): the server compares name and date
 * of birth with the PAN record. Here the record is the sample user (Rohan Mehta, 14-08-1996): a different name →
 * NAME_MISMATCH, a different date → DOB_MISMATCH, both → NAME_DOB_MISMATCH, a name under 4 letters → INVALID_DETAILS;
 * SOMETHING_WENT_WRONG is a server error. A match goes on to Fetching details.
 */
export function PanDetails({ status, name = user.name, onBack, onDone }: { /** Board state: the toast already showing. */ status?: PanDetailsStatus; name?: string; onBack?: () => void; onDone?: () => void }) {
  const [shown, setShown] = useState<PanDetailsStatus | undefined>(status)
  const check = ({ name, dob }: { name: string; dob: string }) => {
    const nameOk = name.trim().toLowerCase() === user.name.toLowerCase()
    const dobOk = dob === '14-08-1996'
    if (name.trim().length < 4) return setShown('INVALID_DETAILS')
    if (!nameOk && !dobOk) return setShown('NAME_DOB_MISMATCH')
    if (!nameOk) return setShown('NAME_MISMATCH')
    if (!dobOk) return setShown('DOB_MISMATCH')
    setShown(undefined)
    onDone?.()
  }
  return <Nsdl kind="panDetails" pan={user.pan} name={name} dob="14-08-1996" toast={shown ? <Toast kind="error" text={panDetailsToast(shown)} /> : undefined} onBack={onBack} onSubmit={check} />
}
```

### `src/flows/account/screens/identity/Onboarding.tsx`

```tsx
import type { ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Icon } from '@l3/components/Icon'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msMail } from '@l3/icons/material'
import { Intro } from '../../../../shared/ui/Intro'
import { Screen } from '../../../../shared/ui/Screen'
import { Spot } from '../../../../shared/ui/Spot'
import { t } from '../../copy'
import { REDIRECT_S, SKIP_AFTER_S } from '../../data.identity'
import { useCountdown, useLater } from './hooks'
import styles from './Identity.module.css'
import acct from '../../components/Account.module.css'

type OnboardingProps = {
  /** Skip already showing (the timer has run out). */
  skipShown?: boolean
  loading?: boolean
  toast?: ReactNode
  onBack?: () => void
  onGoogle?: () => void
  onSkip?: () => void
}

/**
 * account-01 · Onboarding email (live KycOnboardingEmailPage, only when the server says the user is eligible for the
 * email scrapper). "Continue with Google" saves the verified email; the top-right 5 s countdown turns into Skip (→ Home).
 */
export function OnboardingEmail({ skipShown, loading, toast, onBack, onGoogle, onSkip }: OnboardingProps) {
  const [left] = useCountdown(SKIP_AFTER_S, !skipShown)
  const showSkip = skipShown || left <= 0
  return (
    <Screen
      top={
        <Actionbar
          onBack={onBack}
          actions={showSkip
            ? <Button size="sm" variant="tertiary" onClick={onSkip}>{t('id.ob.skip')}</Button>
            : <span className={styles.countdown} role="timer" aria-label={t('id.ob.skipIn', { n: left })}>{left}</span>}
        />
      }
      toast={toast}
      bottom={<ButtonGroup aria-label={t('common.actions')}><Button loading={loading} iconLeft={<Icon icon={msMail} />} onClick={onGoogle}>{t('id.ob.google')}</Button></ButtonGroup>}
    >
      <Stack justify="end" className={acct.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro art={<Spot icon={msMail} tone="brand" />} title={<>{t('id.ob.hi')}<br />{t('id.ob.title')}</>} description={t('id.ob.description')} />
        </Section>
      </Stack>
    </Screen>
  )
}

type RedirectProps = {
  /** Live: "Your subscription will be charged after you complete KYC." when the user has an active or pending plan. */
  subscription?: boolean
  /** Prototype: where it goes after 3 s. */
  onDone?: () => void
  onBack?: () => void
}

/**
 * account-02 / 03 · Auto-redirect (live KycAutoRedirectPage): a 3 → 2 → 1 countdown in a ring, then the next page
 * (PAN, or Fetching details). The server's own line under it may be empty; the subscription line shows for plan holders.
 */
export function AutoRedirect({ subscription, onDone, onBack }: RedirectProps) {
  const [left] = useCountdown(REDIRECT_S)
  useLater(onDone, REDIRECT_S * 1000)
  return (
    <Screen top={onBack ? <Actionbar onBack={onBack} /> : undefined}>
      <Stack justify="center" align="center" className={acct.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24" align="center">
          <div className={styles.ringWrap}>
            <Loader size="lg" label={t('id.redirect.label', { n: Math.max(left, 1) })} />
            <p className={styles.ringNumber} aria-hidden="true">{Math.max(left, 1)}</p>
          </div>
          {subscription && <p className={`${acct.body} ${acct.center}`}>{t('id.redirect.subscription')}</p>}
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/account/screens/identity/Pan.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Section } from '@l3/components/Section'
import { TextField } from '@l3/components/TextField'
import { usePreview } from '../../../../shared/prototype'
import { Intro } from '../../../../shared/ui/Intro'
import { keypadFieldProps } from '../../../../shared/ui/Keyboard'
import { TextKeyboard } from '../../../../shared/ui/TextKeyboard'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import { PAN_LENGTH, PAN_PATTERN } from '../../data.identity'
import { useLater } from './hooks'
import { typePan } from './keys'

type Props = {
  initial?: string
  loading?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  onSubmit?: (pan: string) => void
  /** Prototype: a loading state moves on by itself. */
  autoNext?: () => void
}

/**
 * account-04…10 · PAN page (live KycBasicDetailsPanPage, step 1/3). Upper case, A–Z and 0–9 only, 10 characters;
 * the pattern is five letters, four digits, one letter. Submit turns on when it matches; a full but wrong PAN shows
 * "Invalid PAN format". Email already verified → save (Fetching details); not verified → the email page.
 */
export function Pan({ initial = '', loading, toast, sheet, onBack, onHelp, onSubmit, autoNext }: Props) {
  const { interactive } = usePreview()
  const [pan, setPan] = useState(initial)
  useLater(autoNext, 1400)
  const valid = PAN_PATTERN.test(pan)
  const showError = pan.length === PAN_LENGTH && !valid
  return (
    <KycPage
      title={t('stage.basic')}
      step={{ n: 1, label: t('stage.basic') }}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={sheet}
      ctas={[{ label: t('common.submit'), disabled: !valid, loading, onClick: () => onSubmit?.(pan) }]}
      below={<TextKeyboard onKey={(k) => !loading && setPan((v) => typePan(v, k, PAN_LENGTH))} />}
    >
      <Intro title={t('id.pan.title')} />
      <Section paddingBlock="24" paddingInline="16" gap="16">
        <TextField
          label={t('id.pan.label')}
          value={pan}
          placeholder={t('id.pan.placeholder')}
          maxLength={PAN_LENGTH}
          autoCapitalize="characters"
          autoComplete="off"
          {...keypadFieldProps()}
          autoFocus={interactive && !sheet}
          disabled={loading}
          status={showError ? 'error' : undefined}
          helperText={showError ? t('id.pan.invalid') : undefined}
          onChange={(e) => setPan(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, PAN_LENGTH))}
        />
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/identity/PersonalEdit.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Aerobar } from '@l3/components/Aerobar'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { TextField } from '@l3/components/TextField'
import { user } from '../../../../shared/data/user'
import { KycPage } from '../../components/KycPage'
import { t } from '../../copy'
import { sample, type PickerKind } from '../../data.identity'
import { PickerSheet } from '../../sheets/identity/PickerSheet'
import { PickField, PillField } from './Fields'
import styles from './Identity.module.css'

type Props = {
  /** A pick sheet already open (board state). */
  picker?: PickerKind
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onHelp?: () => void
  onModify?: () => void
  onConfirm?: () => void
}

/**
 * account-27 / 28 · Personal details edit (live KycPersonalDetailsEditPage, opened from Confirm details "Edit details"):
 * marital status pills, father's name (read-only), occupation, gross annual income, trading experience, source of
 * wealth (pick sheets), address (read-only). Father's name and address change only through "Modify details" (Aadhaar
 * on DigiLocker, up to 14 days). Confirm saves here and goes back to Confirm details — no API call.
 */
export function PersonalEdit({ picker: pickerAtStart, toast, sheet, onBack, onHelp, onModify, onConfirm }: Props) {
  const [marital, setMarital] = useState(user.maritalStatus)
  const [vals, setVals] = useState<Record<PickerKind, string>>({ occupation: user.occupation, income: sample.income, experience: sample.experience, wealth: sample.wealth })
  const [picker, setPicker] = useState<PickerKind | undefined>(pickerAtStart)
  const field = (k: PickerKind, label: string, placeholder: string) => <PickField label={label} value={vals[k]} placeholder={placeholder} onClick={() => setPicker(k)} />
  return (
    <KycPage
      title={t('id.header.personal')}
      onBack={onBack}
      onHelp={onHelp}
      toast={toast}
      sheet={picker ? <PickerSheet kind={picker} value={vals[picker]} onPick={(v) => { setVals((o) => ({ ...o, [picker]: v })); setPicker(undefined) }} onClose={() => setPicker(undefined)} /> : sheet}
      below={<Aerobar placement="inline" type="discover" heading={t('id.edit.info')} />}
      ctas={[{ label: t('id.edit.confirm'), onClick: onConfirm }, { label: t('id.edit.modify'), variant: 'secondary', onClick: onModify }]}
    >
      <Section paddingBlock="16" paddingInline="16" gap="24">
        <PillField label={t('id.edit.marital')} options={[t('id.edit.married'), t('id.edit.single')]} value={marital === 'Married' ? t('id.edit.married') : t('id.edit.single')} onChange={(v) => setMarital(v === t('id.edit.married') ? 'Married' : 'Single')} />
        <TextField label={t('id.edit.father')} value={user.fatherName} disabled />
        {field('occupation', t('id.edit.occupation'), t('id.edit.occupationSelect'))}
        {field('income', t('id.edit.income'), t('id.edit.incomeSelect'))}
        {field('experience', t('id.edit.experience'), t('id.edit.experienceSelect'))}
        {field('wealth', t('id.edit.wealth'), t('id.pick.wealth'))}
        <Stack gap="08"><p className={styles.label}>{t('id.edit.address')}</p><p className={styles.value}>{sample.address}</p></Stack>
      </Section>
    </KycPage>
  )
}
```

### `src/flows/account/screens/identity/Status.tsx`

```tsx
import type { ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Card } from '@l3/components/Card'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msBadge, msCancel, msCelebration, msError, msFace, msHourglassTop, msLink, msRedeem, msSearch, msSyncProblem } from '@l3/icons/material'
import { user } from '../../../../shared/data/user'
import { useAutoAdvance } from '../../../../shared/prototype'
import { emailSupport } from '../../../../shared/support'
import { Intro } from '../../../../shared/ui/Intro'
import { Screen } from '../../../../shared/ui/Screen'
import { StatusPage } from '../../components/StatusPage'
import { t } from '../../copy'
import acct from '../../components/Account.module.css'
import styles from './Identity.module.css'

const SUPPORT_SUBJECT = 'KYC help'

/** account-33 / 37 · Rewards interstitial (live KycRewardsPage): Free AMC unlocked (before Additional details) or Zero maintenance fee unlocked (before Consent). Continue, or it moves on after the 2 s animation. */
export function Rewards({ kind, next, onContinue }: { kind: 'amc' | 'zero'; next?: string; onContinue?: () => void }) {
  return (
    <StatusPage
      icon={msRedeem}
      tone="brand"
      title={t(kind === 'amc' ? 'id.reward.amcTitle' : 'id.reward.zeroTitle')}
      description={t(kind === 'amc' ? 'id.reward.amcDescription' : 'id.reward.zeroDescription')}
      next={next}
      ctas={[{ label: t('common.continue'), onClick: onContinue }]}
    />
  )
}

/** account-42 · Digio cancelled (-1000): the live app drops the user on Home silently; this state tells them and offers a way back. */
export function DigioCancelled({ onRetry, onLater }: { onRetry?: () => void; onLater?: () => void }) {
  return <StatusPage icon={msCancel} tone="warning" title={t('id.digio.cancelledTitle')} description={t('id.digio.cancelledDescription')} ctas={[{ label: t('common.tryAgain'), onClick: onRetry }, { label: t('common.doItLater'), variant: 'secondary', onClick: onLater }]} />
}

/** account-43 · Digio failed (1002 failed, 1003 / 10017 web view, 1004 SDK crash, 1009 camera): same, with Contact support. */
export function DigioFailed({ onRetry }: { onRetry?: () => void }) {
  return <StatusPage icon={msSyncProblem} tone="error" title={t('id.digio.failedTitle')} description={t('id.digio.failedDescription')} ctas={[{ label: t('common.tryAgain'), onClick: onRetry }, { label: t('common.contactSupport'), variant: 'secondary', onClick: () => emailSupport(SUPPORT_SUBJECT) }]} />
}

/** account-46 · Express KYC processing (live KycExpressProcessingPage, task express_processing_kyc): no timer, no polling; Okay → Home, resume from the Home card. */
export function ExpressProcessing({ onOkay }: { onOkay?: () => void }) {
  return (
    <StatusPage icon={msHourglassTop} tone="discover" title={t('id.express.processingTitle')} description={t('id.express.processingDescription')} ctas={[{ label: t('common.okay'), onClick: onOkay }]}>
      <p className={`${acct.body} ${acct.center}`}>{t('id.express.processingNote')}</p>
    </StatusPage>
  )
}

/**
 * account-47 / 48 / 58 / 59 · Express KYC failed (live ExpressKycFailedPage, task express_kyc_failed). PAN mismatch
 * (also the default) or selfie failure; the primary button is Try again when the server sent user_express_retries_enabled,
 * else Contact support. Close → Home.
 */
export function ExpressFailed({ reason, retries, onRetry, onClose }: { reason: 'pan' | 'selfie'; retries: boolean; onRetry?: () => void; onClose?: () => void }) {
  const pan = reason === 'pan'
  return (
    <StatusPage
      icon={pan ? msBadge : msFace}
      tone="error"
      title={t(pan ? 'id.express.panTitle' : 'id.express.selfieTitle')}
      description={t(pan ? 'id.express.panDescription' : 'id.express.selfieDescription')}
      ctas={[
        retries ? { label: t('id.express.tryAgain'), onClick: onRetry } : { label: t('common.contactSupport'), onClick: () => emailSupport(SUPPORT_SUBJECT) },
        { label: t('common.close'), variant: 'secondary', onClick: onClose },
      ]}
    />
  )
}

/** account-49 · PAN–Aadhaar not linked (live PanAadharNotLinkPage): a dead end until the user links them on the government site. */
export function PanAadhaarNotLinked({ onOkay, onBack }: { onOkay?: () => void; onBack?: () => void }) {
  return (
    <StatusPage icon={msLink} tone="warning" barTitle={t('id.header.aadhaarLinking')} onBack={onBack} title={t('id.panAadhaar.title')} description={t('id.panAadhaar.description')} ctas={[{ label: t('common.okay'), onClick: onOkay }]}>
      <Card variant="filled">
        <Stack gap="08" align="start">
          <p className={acct.body}>{t('id.panAadhaar.steps')}</p>
          <a className={acct.link} href="https://www.aadhaar.gov.in/en/my-aadhaar/link-aadhaar-pan" target="_blank" rel="noreferrer">{t('id.panAadhaar.link')}</a>
        </Stack>
      </Card>
    </StatusPage>
  )
}

/**
 * account-45 / 44 · Processing KYC (live ProcessingKycPage, after e-sign): starts with a plain spinner while it checks
 * the account, then "Congrats, Rohan!" for 2 s, then on to the first deposit (or Home). 45 is the spinner, 44 the congrats.
 */
export function ProcessingKyc({ stage, next }: { stage: 'spinner' | 'congrats'; next?: string }) {
  useAutoAdvance(stage === 'spinner' ? next : undefined, 2000)
  if (stage === 'spinner') {
    return (
      <Screen>
        <Stack justify="center" align="center" className={acct.fill}>
          <Stack gap="16" align="center">
            <Loader size="lg" label={t('id.processing.label')} />
          </Stack>
        </Stack>
      </Screen>
    )
  }
  return <StatusPage icon={msCelebration} tone="success" title={t('id.processing.title', { name: user.name.split(' ')[0] })} description={t('id.processing.description')} next={next} nextAfter={2000} />
}

/** account-50 · Wait screen (live KycWaitScreenPage, task aa_wait_screen): "Checking your details", a "Did you know?" card; waits aaWaitTime seconds, then submits. */
export function WaitScreen({ next }: { next?: string }) {
  return (
    <StatusPage icon={msSearch} tone="discover" title={t('id.wait.title')} description={t('id.wait.description')} next={next} nextAfter={3200}>
      <Card variant="filled">
        <Stack gap="04"><p className={styles.label}>{t('id.wait.didYouKnow')}</p><p className={styles.fact}>{t('id.wait.fact')}</p></Stack>
      </Card>
    </StatusPage>
  )
}

/** account-51 · KRA verification, on hold (live KycOnHoldVerificationPage, from the Home ON_HOLD card): one static page, no button. The user checks their KRA record themselves. */
export function OnHold({ onBack }: { onBack?: () => void }) {
  const links = [['cvl', 'https://validate.cvlindia.com'], ['ndml', 'https://kra.ndml.in'], ['karvy', 'https://karvykra.com'], ['cams', 'https://camskra.com']] as const
  return (
    <Screen top={<Actionbar title={t('id.header.kraVerification')} onBack={onBack} />}>
      <Intro title={t('id.hold.title')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Stack gap="08">
          <p className={styles.label}>{t('id.hold.step1')}</p>
          <p className={acct.body}>{t('id.hold.step1Text')} <a className={acct.link} href="https://www.cvlkra.com" target="_blank" rel="noreferrer">{t('id.hold.step1Link')}</a> {t('id.hold.step1After')}</p>
        </Stack>
        <Stack gap="08">
          <p className={styles.label}>{t('id.hold.step2')}</p>
          <p className={acct.body}>{t('id.hold.step2Text')}</p>
        </Stack>
        <Stack gap="12">
          <p className={styles.label}>{t('id.hold.links')}</p>
          <ul className={styles.links}>
            {links.map(([k, href]) => <li key={k}><a className={`${acct.link} ${styles.underline}`} href={href} target="_blank" rel="noreferrer">{t(`id.hold.${k}`)}</a></li>)}
          </ul>
        </Stack>
      </Section>
    </Screen>
  )
}

/** account-52 / 53 · Error screen (live KycErrorScreenPage): generic (context_setting, something_went_wrong, no_kra_data_found …) or the server's own image / title / message (firebase_error_screen). Contact support emails support. */
export function ErrorScreen({ server }: { server?: boolean }) {
  return (
    <StatusPage
      icon={msError}
      tone="error"
      title={t(server ? 'id.error.serverTitle' : 'id.error.title')}
      description={t(server ? 'id.error.serverDescription' : 'id.error.description')}
      ctas={[{ label: t('common.contactSupport'), onClick: () => emailSupport(SUPPORT_SUBJECT) }]}
    />
  )
}

/** account-54 · Contact support (live ContactSupportKyc, task review_customer_support): a title bar and two lines, no buttons. */
export function ContactSupportPage({ onBack }: { onBack?: () => void }) {
  return (
    <Screen top={<Actionbar title={t('id.header.contactSupport')} onBack={onBack} />}>
      <Section paddingBlock="24" paddingInline="16" gap="08">
        <p className={acct.body}>{t('id.support.text')}</p>
        <p className={acct.body}>{t('id.support.partner')}</p>
      </Section>
    </Screen>
  )
}

/** A plain page under a sheet (the Home the status sheets open over). */
export function PlainPage({ sheet, children }: { sheet?: ReactNode; children?: ReactNode }) {
  return <Screen sheet={sheet}>{children}</Screen>
}
```

### `src/flows/account/screens/identity/StatusList.tsx`

```tsx
import { useState } from 'react'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msChevronRight } from '@l3/icons/material'
import { Intro } from '../../../../shared/ui/Intro'
import { t } from '../../copy'
import { StatusSheet, cardTitle, statusKeys, type StatusKey } from '../../sheets/identity/StatusSheets'
import { PlainPage } from './Status'

const label: Record<StatusKey, string> = {
  notStarted: t('id.status.notStarted'), notStartedFno: t('id.status.notStartedFno'), inProgress: t('id.status.inProgress'), inProgressFno: t('id.status.inProgressFno'),
  processing: t('id.status.processing'), onHold: t('id.status.onHold'), rejected: t('id.status.rejected'), addressFailed: t('id.status.addressFailed'),
  failed: t('id.status.failed'), completed: t('id.status.completed'), completedFno: t('id.status.completedFno'), completedMcx: t('id.status.completedMcx'), fnoInFlight: t('id.status.fnoInFlight'),
}

/**
 * account-55 · Account status (prototype index of the Home KYC card's states): one row per account state (live KycStatus
 * and the F&O / commodities variants) with the card's title; tapping opens that state's sheet over this plain page.
 * ON_HOLD is not a sheet in the live app: its card opens the KRA verification page (account-51).
 */
export function StatusList({ go }: { go: (id: string) => void }) {
  const [open, setOpen] = useState<StatusKey | null>(null)
  return (
    <PlainPage sheet={open ? <StatusSheet status={open} go={go} onClose={() => setOpen(null)} /> : undefined}>
      <Intro title={t('id.status.pageTitle')} description={t('id.status.pageDescription')} />
      <Section paddingBlock="24" paddingInline="16" gap="12">
        <Stack gap="08">
          {statusKeys.map((k) => (
            <ListCell key={k} variant="card" as="button" label={label[k]} description={cardTitle[k]} iconRight={<Icon icon={msChevronRight} />} onClick={() => (k === 'onHold' ? go('account-51') : setOpen(k))} />
          ))}
        </Stack>
      </Section>
    </PlainPage>
  )
}
```

### `src/flows/account/screens/identity/hooks.ts`

```ts
import { useEffect, useState } from 'react'
import { usePreview } from '../../../../shared/prototype'

/** Counts `from` down to 0, one per second, in the prototype only (the board shows `from`). */
export function useCountdown(from: number, enabled = true) {
  const { interactive } = usePreview()
  const [left, setLeft] = useState(from)
  useEffect(() => {
    if (!interactive || !enabled || left <= 0) return
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [interactive, enabled, left])
  return [left, setLeft] as const
}

/** Prototype: runs `fn` once after `ms` (a loading state moving on by itself). */
export function useLater(fn: (() => void) | undefined, ms: number) {
  const { interactive } = usePreview()
  useEffect(() => {
    if (!interactive || !fn) return
    const id = window.setTimeout(fn, ms)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interactive, ms])
}
```

### `src/flows/account/screens/identity/keys.ts`

```ts
/** Apply a drawn-keyboard key to a PAN / alphanumeric value (upper case, no spaces, max length). */
export const typePan = (value: string, key: string, max: number) => {
  if (key === 'Backspace') return value.slice(0, -1)
  return /^[a-zA-Z0-9]$/.test(key) && value.length < max ? value + key.toUpperCase() : value
}

/** Letters and single spaces only, as the live name fields allow. */
export const cleanName = (s: string) => s.replace(/[^a-zA-Z ]/g, '').replace(/ {2,}/g, ' ')
```

### `src/flows/account/sheets/Common.tsx`

```tsx
import { Stack } from '@l3/components/Stack'
import { Tag } from '@l3/components/Tag'
import { msError, msLogout } from '@l3/icons/material'
import { InfoSheet } from '../components/InfoSheet'
import { t } from '../copy'
import styles from '../components/Account.module.css'

/**
 * Back on any KYC page (live KycBackConfirmationBottomsheet). Default: Do it later (→ home) / Continue (stay).
 * `manualUpload`: on the F&O pages, Continue + Manual upload (+ Do it later). `skipFno`: adds Skip F&O.
 */
export function ExitSheet({ onLater, onStay, onManualUpload, onSkipFno }: { onLater?: () => void; onStay?: () => void; onManualUpload?: () => void; onSkipFno?: () => void }) {
  const ctas = onManualUpload
    ? [{ label: t('exit.manualUpload'), onClick: onManualUpload }, { label: t('exit.continue'), variant: 'secondary' as const, onClick: onStay }, ...(onLater ? [{ label: t('exit.later'), variant: 'tertiary' as const, onClick: onLater }] : [])]
    : [{ label: t('exit.continue'), onClick: onStay }, { label: t('exit.later'), variant: 'secondary' as const, onClick: onLater }, ...(onSkipFno ? [{ label: t('exit.skipFno'), variant: 'tertiary' as const, onClick: onSkipFno }] : [])]
  return <InfoSheet icon={msLogout} tone="warning" title={t('exit.title')} description={t('exit.description')} onClose={onStay} ctas={ctas} />
}

/**
 * The server's display_error over any KYC page (live KycDisplayErrorBottomsheet): badge, title, text or bullets, a
 * footer note; Chat with us (WhatsApp, 9–8 IST) or Contact support; Continue KYC when the server allows resuming.
 */
export function DisplayErrorSheet({ onClose, onSupport, onResume }: { onClose?: () => void; onSupport?: () => void; onResume?: () => void }) {
  return (
    <InfoSheet
      icon={msError}
      tone="error"
      title={t('displayError.title')}
      onClose={onClose}
      ctas={[{ label: t('displayError.chat'), onClick: onSupport }, ...(onResume ? [{ label: t('displayError.continueKyc'), variant: 'secondary' as const, onClick: onResume }] : [])]}
    >
      <Stack gap="12" align="start">
        <Tag variant="tertiary">{t('displayError.badge')}</Tag>
        <ul className={styles.bullets}>
          <li>{t('displayError.point1')}</li>
          <li>{t('displayError.point2')}</li>
        </ul>
        <p className={styles.fine}>{t('displayError.footer')}</p>
      </Stack>
    </InfoSheet>
  )
}
```

### `src/flows/account/sheets/bank/BankSheets.tsx`

```tsx
import { useState } from 'react'
import { Radio } from '@l3/components/Checkbox'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { Steps } from '@l3/components/Steps'
import { msAccountBalance, msError, msReceiptLong, msWarning } from '@l3/icons/material'
import { emailSupport } from '../../../../shared/support'
import { InfoSheet } from '../../components/InfoSheet'
import { t } from '../../copy'
import { AUTO_SELECT_SECONDS, bankAccount, upiApps } from '../../data.bank'
import { ChoiceRow, useCountdown } from '../../screens/bank/parts'
import accountStyles from '../../components/Account.module.css'


/**
 * account-67 / 68 · Bank confirmation sheet: the bank found for the journey (account number, IFSC, account type). Use this
 * bank / Select another bank. `countdown`: "Use this bank in N s" fires by itself at 0 (live: auto bank select).
 */
export function BankConfirmationSheet({ countdown, onUse, onOther }: { countdown?: boolean; onUse?: () => void; onOther?: () => void }) {
  const left = useCountdown(AUTO_SELECT_SECONDS, countdown ? onUse : undefined)
  return (
    <InfoSheet
      icon={msAccountBalance}
      tone="discover"
      title={t('bk.confirm.title')}
      description={t('bk.confirmSheet.description')}
      onClose={onOther}
      ctas={[
        { label: countdown ? t('bk.confirmSheet.useIn', { seconds: left }) : t('bk.confirmSheet.use'), onClick: onUse },
        { label: t('bk.confirmSheet.other'), variant: 'secondary', onClick: onOther },
      ]}
    >
      <KeyValueList variant="card" aria-label={t('bk.confirmSheet.list')}>
        <KeyValueRow label={t('bk.bank.account')} value={bankAccount.accountNumber} />
        <KeyValueRow label={t('bk.confirm.ifsc')} value={bankAccount.ifsc} />
        <KeyValueRow label={t('bk.bank.accountType')} value={t(`bk.bank.type.${bankAccount.type === 'Savings' ? 'savings' : 'current'}`).toUpperCase()} />
      </KeyValueList>
    </InfoSheet>
  )
}

/**
 * account-69…72 · Verifying sheets (can't be dismissed). V1: "Verifying bank account" with the ₹1 deposit message, or the
 * "fetching bank details" copy for UPI. V2: verifying your payment; after 45 s "Taking longer than usual" with
 * Link bank account manually.
 */
export function VerifyingSheet({ version = 'v1', upi, slow, next, onManual }: { version?: 'v1' | 'v2'; upi?: boolean; slow?: boolean; next?: string; onManual?: () => void }) {
  if (slow) {
    return (
      <InfoSheet icon={msWarning} tone="warning" title={t('bk.verifying.slowTitle')} description={t('bk.verifying.slowMessage')} ctas={[{ label: t('bk.common.linkManually'), onClick: onManual }]} />
    )
  }
  const description = version === 'v2' ? t('bk.verifying.v2') : upi ? t('bk.verifying.upi') : t('bk.verifying.v1')
  return (
    <InfoSheet title={t('bk.verifying.title')} description={description} next={next} nextAfter={2600}>
      <Stack align="center"><Loader size="lg" label={t('bk.verifying.title')} /></Stack>
    </InfoSheet>
  )
}

/**
 * account-73…75 · Bank details error sheet (live BankDetailsErrorBottomsheet): name mismatch or duplicate account.
 * Edit bank details shows only when retries are left; Contact support opens the support email.
 */
export function BankErrorSheet({ kind, retries = true, onEdit }: { kind: 'mismatch' | 'duplicate'; retries?: boolean; onEdit?: () => void }) {
  return (
    <InfoSheet
      icon={msError}
      tone="error"
      title={t(`bk.error.${kind}.title`)}
      description={t(`bk.error.${kind}.message`)}
      onClose={onEdit}
      ctas={[
        ...(retries ? [{ label: t('bk.error.edit'), onClick: onEdit }] : []),
        { label: t('common.contactSupport'), variant: retries ? ('secondary' as const) : undefined, onClick: () => emailSupport(t('bk.error.subject')) },
      ]}
    />
  )
}

/**
 * account-76 · Link bank via UPI sheet V2 (can't be dismissed): up to 3 installed UPI apps (first picked), Send ₹1 and link
 * account (brand: it moves money), Link bank account manually.
 */
export function LinkViaUpiSheet({ onSend, onManual }: { onSend?: () => void; onManual?: () => void }) {
  const [app, setApp] = useState<string>(upiApps[0].id)
  return (
    <InfoSheet
      icon={msAccountBalance}
      tone="discover"
      title={t('bk.linkUpi.title')}
      description={t('bk.linkUpi.description')}
      ctas={[
        { label: t('bk.linkUpi.send'), variant: 'brand', onClick: onSend },
        { label: t('bk.common.linkManually'), variant: 'secondary', onClick: onManual },
      ]}
    >
      <Stack gap="12">
        {upiApps.map((a) => (
          <ChoiceRow
            key={a.id}
            label={a.name}
            control={<Radio name="upi-app" aria-label={a.name} checked={app === a.id} onChange={() => setApp(a.id)} />}
          />
        ))}
      </Stack>
    </InfoSheet>
  )
}

/**
 * account-83 / 84 · Penny-drop error sheet V2 (can't be dismissed): the payment's name didn't match (fuzzy) or something
 * went wrong; Link bank account manually, and "Facing any issues? Contact support".
 */
export function PennyErrorSheetV2({ fuzzy, onManual }: { fuzzy?: boolean; onManual?: () => void }) {
  return (
    <InfoSheet
      icon={msError}
      tone="error"
      title={fuzzy ? t('bk.pdv2.fuzzyTitle') : t('bk.pdv2.title')}
      description={fuzzy ? t('bk.pdv2.fuzzyMessage') : t('bk.pdv2.message')}
      ctas={[{ label: t('bk.common.linkManually'), onClick: onManual }]}
    >
      <Section gap="08">
        <p className={accountStyles.fine}>{t('bk.pdv2.issues')}</p>
        <button type="button" className={accountStyles.link} onClick={() => emailSupport(t('bk.error.subject'))}>{t('common.contactSupport')}</button>
      </Section>
    </InfoSheet>
  )
}

/**
 * account-87 · AA auto-fetch sheet (task aa_auto_fetch after the bank): a 3-step timeline — bank verified, bank statement
 * required for F&O, e-sign pending. Continue; moves on by itself after 2 s.
 */
export function AaAutoFetchSheet({ next, onContinue }: { next?: string; onContinue?: () => void }) {
  return (
    <InfoSheet
      icon={msReceiptLong}
      tone="discover"
      title={t('bk.aaFetch.title')}
      next={next}
      nextAfter={2000}
      ctas={[{ label: t('common.continue'), onClick: onContinue }]}
    >
      <Steps
        label={t('bk.aaFetch.steps')}
        steps={[
          { label: t('bk.aaFetch.step1'), state: 'done' },
          { label: t('bk.aaFetch.step2'), description: t('bk.aaFetch.step2Description'), state: 'current' },
          { label: t('bk.aaFetch.step3'), state: 'todo' },
        ]}
      />
    </InfoSheet>
  )
}
```

### `src/flows/account/sheets/bank/FnoSheets.tsx`

```tsx
import { useState } from 'react'
import { Card } from '@l3/components/Card'
import { Checkbox } from '@l3/components/Checkbox'
import { Grid } from '@l3/components/Grid'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Stack } from '@l3/components/Stack'
import { Tag } from '@l3/components/Tag'
import { msCheck, msChevronRight, msContentCopy, msError, msFilePresent, msForwardToInbox, msHandshake, msMarkEmailRead, msOpenInNew, msSearchOff, msShield, msTrendingUp, msUploadFile, msWarning } from '@l3/icons/material'
import { InfoSheet } from '../../components/InfoSheet'
import { t } from '../../copy'
import { brokerEmail, brokers, carousels, type Broker, type SegmentCase } from '../../data.bank'
import { ChoiceRow, useCountdown } from '../../screens/bank/parts'
import accountStyles from '../../components/Account.module.css'
import bankStyles from '../../screens/bank/Bank.module.css'

const initialDisc = (b: Broker) => <span className={bankStyles.initial}>{b.initial}</span>

/**
 * account-122 / 123 · Broker fallback sheet (CAMS and Perfios couldn't fetch): "Fetch automatically from other broker"
 * (one broker = a wide row with a chevron; two or more = square tiles), "OR", "Upload it myself". Dismissing picks neither.
 */
export function BrokerFallbackSheet({ count = 1, onBroker, onUpload, onClose }: { count?: 1 | 2; onBroker?: () => void; onUpload?: () => void; onClose?: () => void }) {
  const list = brokers.slice(0, count)
  return (
    <InfoSheet icon={msError} tone="warning" title={t('bk.fallback.title')} description={t('bk.fallback.description')} onClose={onClose}>
      <Card variant="filled">
        <Stack gap="12">
          <ListCell label={t('bk.fallback.auto')} />
          {count === 1 ? (
            <ListCell variant="card" iconLeft={initialDisc(list[0])} label={list[0].name} iconRight={<Icon icon={msChevronRight} />} onClick={onBroker} />
          ) : (
            <Grid columns={2} gap="12">
              {list.map((b) => (
                <Card key={b.id} onClick={onBroker} aria-label={b.name}>
                  <Stack gap="08" align="center">{initialDisc(b)}<span>{b.name}</span></Stack>
                </Card>
              ))}
            </Grid>
          )}
          <p className={accountStyles.fine}>{t('bk.fallback.unsupported')}</p>
        </Stack>
      </Card>
      <p className={accountStyles.or}>{t('common.or')}</p>
      <Card onClick={onUpload}>
        <ListCell iconLeft={<Icon icon={msUploadFile} />} label={t('bk.fallback.upload')} description={t('bk.fallback.uploadDescription')} />
      </Card>
    </InfoSheet>
  )
}

/** account-124 · Broker redirect sheet: "Connect your {broker} account", four promises, Open {broker}. */
export function BrokerRedirectSheet({ broker = brokers[0], onOpen, onClose }: { broker?: Broker; onOpen?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet
      icon={msHandshake}
      tone="discover"
      title={t('bk.redirect.title', { broker: broker.name })}
      description={t('bk.redirect.description', { broker: broker.name })}
      onClose={onClose}
      ctas={[{ label: t('bk.redirect.open', { broker: broker.name }), onClick: onOpen }]}
    >
      <Stack gap="12">
        {(['one', 'two', 'three', 'four'] as const).map((p) => (
          <ListCell key={p} size="sm" iconLeft={<Icon icon={msCheck} />} label={t(`bk.redirect.promise.${p}`)} multiline />
        ))}
        <Stack direction="horizontal" gap="04" align="center"><Icon icon={msOpenInNew} size={16} /><p className={accountStyles.fine}>{t('bk.redirect.leaves')}</p></Stack>
      </Stack>
    </InfoSheet>
  )
}

/** account-129 · Ready sheet (file delivery): "Fetching income proof", the holdings statement card, Download and upload — on only after the consent tick (starts off), with Read more / View less. */
export function BrokerReadySheet({ broker = brokers[0], consent = false, onDownload, onClose }: { broker?: Broker; consent?: boolean; onDownload?: () => void; onClose?: () => void }) {
  const [ticked, setTicked] = useState(consent)
  const [more, setMore] = useState(false)
  return (
    <InfoSheet
      icon={msFilePresent}
      tone="discover"
      title={t('bk.ready.title')}
      description={t('bk.ready.description', { broker: broker.name })}
      onClose={onClose}
      ctas={[{ label: t('bk.ready.cta'), disabled: !ticked, onClick: onDownload }]}
    >
      <Card variant="filled"><ListCell iconLeft={<Icon icon={msFilePresent} />} label={t('bk.ready.file')} /></Card>
      <ChoiceRow
        label={t('bk.ready.consent')}
        description={more ? (
          <>
            <ul className={accountStyles.bullets}>
              <li>{t('bk.ready.consentOne', { broker: broker.name })}</li>
              <li>{t('bk.ready.consentTwo')}</li>
              <li>{t('bk.ready.consentThree')}</li>
            </ul>
            <button type="button" className={accountStyles.link} onClick={(e) => { e.preventDefault(); setMore(false) }}>{t('bk.ready.less')}</button>
          </>
        ) : <button type="button" className={accountStyles.link} onClick={(e) => { e.preventDefault(); setMore(true) }}>{t('bk.ready.more')}</button>}
        control={<Checkbox aria-label={t('bk.ready.consent')} checked={ticked} onChange={(e) => setTicked(e.target.checked)} />}
      />
    </InfoSheet>
  )
}

/** account-130 · Fetch failed sheet: "Couldn't get your statement from {broker}"; Try again / Upload manually. */
export function BrokerFetchFailedSheet({ broker = brokers[0], onRetry, onUpload, onClose }: { broker?: Broker; onRetry?: () => void; onUpload?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet icon={msWarning} tone="warning" title={t('bk.fetchFailed.title', { broker: broker.name })} onClose={onClose} ctas={[{ label: t('common.tryAgain'), onClick: onRetry }, { label: t('bk.fetchFailed.upload'), variant: 'secondary', onClick: onUpload }]} />
  )
}

/** account-131 · Upload failed sheet (can't be dismissed): the server's message as it comes; Try again / Leave. */
export function BrokerUploadFailedSheet({ onRetry, onLeave }: { onRetry?: () => void; onLeave?: () => void }) {
  return (
    <InfoSheet icon={msError} tone="error" title={t('bk.uploadFailed.title')} description={t('bk.uploadFailed.message')} ctas={[{ label: t('common.tryAgain'), onClick: onRetry }, { label: t('bk.uploadFailed.leave'), variant: 'secondary', onClick: onLeave }]} />
  )
}

/** account-132 · Email delivery, found: "We have found your income proof" — {broker} will send it to the registered email. Continue sends the mail. */
export function EmailFoundSheet({ broker = brokers[1], onContinue, onClose }: { broker?: Broker; onContinue?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet icon={msMarkEmailRead} tone="success" title={t('bk.emailFound.title')} description={t('bk.emailFound.description', { broker: broker.name })} onClose={onClose} ctas={[{ label: t('common.continue'), onClick: onContinue }]} />
  )
}

/** account-133 · Email delivery, forward (can't be dismissed): the address to forward to with a Copy chip, a note, Continue to e-KYC. */
export function EmailForwardSheet({ onContinue }: { onContinue?: () => void }) {
  return (
    <InfoSheet icon={msForwardToInbox} tone="discover" title={t('bk.emailForward.title')} description={t('bk.emailForward.description')} ctas={[{ label: t('bk.emailForward.cta'), onClick: onContinue }]}>
      <Tag variant="tertiary" color="success">{t('bk.emailForward.sent')}</Tag>
      <ListCell variant="card" label={brokerEmail} trailing={<Stack direction="horizontal" gap="04" align="center"><Icon icon={msContentCopy} size={16} />{t('bk.emailForward.copy')}</Stack>} onClick={() => navigator.clipboard?.writeText(brokerEmail)} />
      <p className={accountStyles.fine}><b>{t('bk.emailForward.noteLabel')}</b> {t('bk.emailForward.note')}</p>
    </InfoSheet>
  )
}

/** account-134 · Email delivery, confirm: "Did you forward the email?"; Yes, I forwarded it / I'll do it later. */
export function EmailConfirmSheet({ broker = brokers[1], onYes, onLater }: { broker?: Broker; onYes?: () => void; onLater?: () => void }) {
  return (
    <InfoSheet title={t('bk.emailConfirm.title')} description={t('bk.emailConfirm.description', { broker: broker.name, address: brokerEmail })} ctas={[{ label: t('bk.emailConfirm.yes'), onClick: onYes }, { label: t('bk.emailConfirm.later'), variant: 'secondary', onClick: onLater }]} />
  )
}

/** account-135 · No income proof detected: "We will reach out to you"; Redirecting back to Lemonn in N (5 s). */
export function NoIncomeProofSheet({ next, onNext }: { next?: string; onNext?: () => void }) {
  const left = useCountdown(5)
  return (
    <InfoSheet icon={msSearchOff} tone="warning" title={t('bk.noProof.title')} description={t('bk.noProof.description')} next={next} nextAfter={5000} ctas={[{ label: t('bk.noProof.cta', { seconds: left }), variant: 'secondary', onClick: onNext }]} />
  )
}

const introCopy = { both: { cta: 'bk.segment.ctaBoth' }, commodity: { cta: 'bk.segment.ctaCommodity' }, fno: { cta: 'bk.segment.ctaFno' } } as const

/** The marquee of instruments, as a wrapping row of tags. */
function Marquee({ kase }: { kase: SegmentCase }) {
  return <Stack direction="horizontal" gap="08" wrap>{carousels[kase].map((c) => <Tag key={c} variant="tertiary">{c}</Tag>)}</Stack>
}

/**
 * account-137…139 · Segment activation intro sheet (live segment_activation): both ("Trade beyond stocks"), commodity only
 * ("New markets. More opportunities." with the "commodities are here" pill and the terms tick) or F&O only
 * ("Go beyond. Trade F&O."); a row of instruments and the activate button.
 */
export function SegmentIntroSheet({ kase, onActivate, onClose }: { kase: SegmentCase; onActivate?: () => void; onClose?: () => void }) {
  const [terms, setTerms] = useState(true)
  return (
    <InfoSheet
      icon={msTrendingUp}
      tone="brand"
      title={t(`bk.segment.${kase}.title`)}
      description={t(`bk.segment.${kase}.subtitle`)}
      onClose={onClose}
      ctas={[{ label: t(introCopy[kase].cta), disabled: kase === 'commodity' && !terms, onClick: onActivate }]}
    >
      {kase === 'commodity' && <Tag variant="tertiary" color="processing">{t('bk.segment.pill')}</Tag>}
      <Marquee kase={kase} />
      {kase === 'commodity' && (
        <ChoiceRow
          label={<>{t('bk.segment.terms')} <button type="button" className={accountStyles.link} onClick={(e) => e.preventDefault()}>{t('bk.segment.termsLink')}</button></>}
          control={<Checkbox aria-label={t('bk.segment.terms')} checked={terms} onChange={(e) => setTerms(e.target.checked)} />}
        />
      )}
    </InfoSheet>
  )
}

/**
 * account-146 · RDD consent sheet (can't be dismissed): the consent line for the case; for both segments, "Activate ✓ Equity F&O
 * ✓ Commodity" (the last ticked box stays on) and the commodity terms tick (on; the button needs it while Commodity is on).
 */
export function RddConsentSheet({ kase = 'both', onAccept }: { kase?: SegmentCase; onAccept?: () => void }) {
  const [fno, setFno] = useState(true)
  const [mcx, setMcx] = useState(true)
  const [terms, setTerms] = useState(true)
  const needsTerms = kase === 'commodity' || (kase === 'both' && mcx)
  return (
    <InfoSheet
      icon={msShield}
      tone="discover"
      title={t('bk.rdd.consentTitle')}
      description={t(`bk.rdd.consent.${kase}`)}
      ctas={[{ label: kase === 'both' ? t('bk.rdd.activate') : t('bk.rdd.understood'), disabled: needsTerms && !terms, onClick: onAccept }]}
    >
      {kase === 'both' && (
        <Stack gap="12">
          <ChoiceRow label={t('bk.segment.fno')} control={<Checkbox aria-label={t('bk.segment.fno')} checked={fno} disabled={fno && !mcx} onChange={(e) => setFno(e.target.checked)} />} />
          <ChoiceRow label={t('bk.segment.mcx')} control={<Checkbox aria-label={t('bk.segment.mcx')} checked={mcx} disabled={mcx && !fno} onChange={(e) => { setMcx(e.target.checked); if (e.target.checked) setTerms(true) }} />} />
        </Stack>
      )}
      {needsTerms && (
        <ChoiceRow
          label={<>{t('bk.segment.terms')} <button type="button" className={accountStyles.link} onClick={(e) => e.preventDefault()}>{t('bk.segment.termsLink')}</button></>}
          control={<Checkbox aria-label={t('bk.segment.terms')} checked={terms} onChange={(e) => setTerms(e.target.checked)} />}
        />
      )}
    </InfoSheet>
  )
}

/** account-147 · Enable F&O sheet (from the KRA / consent pages): "Trade without maintenance fee"; Activate F&O / Do it later. */
export function EnableFnoSheet({ onActivate, onLater }: { onActivate?: () => void; onLater?: () => void }) {
  return (
    <InfoSheet icon={msTrendingUp} tone="brand" title={t('bk.enable.title')} description={t('bk.enable.description')} onClose={onLater} ctas={[{ label: t('bk.rdd.activate'), onClick: onActivate }, { label: t('common.doItLater'), variant: 'tertiary', onClick: onLater }]} />
  )
}

/** account-148 · DDPI sheet: "Sell quicker with DDPI", two features; Continue with DDPI / Cancel DDPI. */
export function DdpiSheet({ onContinue, onCancel }: { onContinue?: () => void; onCancel?: () => void }) {
  return (
    <InfoSheet icon={msShield} tone="brand" title={t('bk.ddpi.title')} onClose={onCancel} ctas={[{ label: t('bk.ddpi.continue'), onClick: onContinue }, { label: t('bk.ddpi.cancel'), variant: 'tertiary', onClick: onCancel }]}>
      <Stack gap="12">
        <ListCell size="sm" iconLeft={<Icon icon={msCheck} />} label={t('bk.ddpi.one')} />
        <ListCell size="sm" iconLeft={<Icon icon={msCheck} />} label={t('bk.ddpi.two')} />
      </Stack>
    </InfoSheet>
  )
}

/** account-149 · Risk disclosure (derivatives): SEBI's four points, the source link, I understand. */
export function RiskDisclosureSheet({ onAccept, onClose }: { onAccept?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet icon={msWarning} tone="warning" title={t('bk.risk.title')} onClose={onClose} ctas={[{ label: t('bk.risk.accept'), onClick: onAccept }]}>
      <Stack gap="12">
        <ul className={accountStyles.bullets}>
          {(['one', 'two', 'three', 'four'] as const).map((p) => <li key={p}>{t(`bk.risk.point.${p}`)}</li>)}
        </ul>
        <p className={accountStyles.fine}>{t('bk.risk.source')} <a className={accountStyles.link} href="https://www.sebi.gov.in" target="_blank" rel="noreferrer">{t('bk.risk.here')}</a></p>
      </Stack>
    </InfoSheet>
  )
}
```

### `src/flows/account/sheets/bank/NomineeSheets.tsx`

```tsx
import { useState } from 'react'
import { DatePicker } from '@l3/components/DatePicker'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Stack } from '@l3/components/Stack'
import { TextField } from '@l3/components/TextField'
import { msGroups, msPersonOff } from '@l3/icons/material'
import { InfoSheet } from '../../components/InfoSheet'
import { t } from '../../copy'
import { NOMINEE_MAX, TODAY, type Nominee } from '../../data.bank'
import { Reveal } from '../../../../shared/ui/Reveal'
import styles from '../../components/Account.module.css'

/** account-94 · Nominee's date of birth: the L3 DatePicker in a sheet (no future dates). */
export function DobSheet({ initial, onConfirm, onClose }: { initial?: Date; onConfirm?: (d: Date) => void; onClose?: () => void }) {
  const [date, setDate] = useState<Date | null>(initial ?? null)
  return (
    <InfoSheet title={t('bk.dob.title')} onClose={onClose} ctas={[{ label: t('common.confirm'), disabled: !date, onClick: () => date && onConfirm?.(date) }]}>
      <DatePicker label={t('bk.dob.label')} value={date} onChange={setDate} max={TODAY} initialMonth={initial ?? new Date(1970, 0, 1)} />
    </InfoSheet>
  )
}

/** The live "no nominee" declaration text (SEBI wording), shared by both declaration sheets. */
function DeclarationBody() {
  return (
    <Stack gap="12">
      <p className={styles.body}>{t('bk.declaration.intro')}</p>
      <p className={styles.body}>{t('bk.declaration.understand')}</p>
      <ul className={styles.bullets}>
        <li>{t('bk.declaration.one')}</li>
        <li>{t('bk.declaration.two')}</li>
        <li>{t('bk.declaration.three')}</li>
      </ul>
      <p className={styles.body}>{t('bk.declaration.closing')}</p>
    </Stack>
  )
}

/**
 * account-88 · Nominee details declaration sheet (after Bank verified, when ten nominees are allowed): the declaration with
 * Add (a nominee) and Continue without nominee. No close button; tapping either locks both.
 */
export function NomineeDeclarationSheet({ onAdd, onContinue }: { onAdd?: () => void; onContinue?: () => void }) {
  return (
    <InfoSheet
      icon={msGroups}
      tone="discover"
      title={t('bk.declaration.title')}
      ctas={[{ label: t('bk.declaration.add'), onClick: onAdd }, { label: t('bk.declaration.continueWithout'), variant: 'secondary', onClick: onContinue }]}
    >
      <DeclarationBody />
    </InfoSheet>
  )
}

/** account-98 · No nominee declaration sheet (Skip on the add page): close button, Continue without nominee. Closing stays on the page. */
export function NoNomineeSheet({ onClose, onContinue }: { onClose?: () => void; onContinue?: () => void }) {
  return (
    <InfoSheet icon={msPersonOff} tone="warning" title={t('bk.noNominee.title')} onClose={onClose} ctas={[{ label: t('bk.declaration.continueWithout'), onClick: onContinue }]}>
      <DeclarationBody />
    </InfoSheet>
  )
}

/** account-89 · Skip nominee details, the one-page KYC (legacy) confirm: what skipping means; Cancel / Skip. */
export function LegacySkipSheet({ onCancel, onSkip }: { onCancel?: () => void; onSkip?: () => void }) {
  return (
    <InfoSheet
      icon={msPersonOff}
      tone="warning"
      title={t('bk.legacySkip.title')}
      description={t('bk.legacySkip.funds')}
      onClose={onCancel}
      ctas={[{ label: t('bk.legacySkip.cancel'), onClick: onCancel }, { label: t('bk.legacySkip.skip'), variant: 'secondary', onClick: onSkip }]}
    >
      <p className={styles.body}>{t('bk.legacySkip.otp')}</p>
    </InfoSheet>
  )
}

type ShareProps = {
  nominees: Nominee[]
  /** Starting values (text, so a blank or over-100 entry can be shown). */
  values?: string[]
  onClose?: () => void
  onContinue?: () => void
}

/**
 * account-108 / 109 · % share for nominees: one number per nominee. Errors: not a number, min 1%, max 100%, and the total
 * (must be exactly 100, with how much to reduce). Continue turns on only at a total of 100.
 */
export function ShareSheet({ nominees, values, onClose, onContinue }: ShareProps) {
  const [v, setV] = useState<string[]>(values ?? nominees.map((n) => String(n.share)))
  const nums = v.map((x) => (x === '' ? NaN : Number(x)))
  const total = nums.reduce((a, b) => a + (Number.isNaN(b) ? 0 : b), 0)
  const rowError = (n: number, text: string) =>
    text === '' || Number.isNaN(n) ? t('bk.share.invalid') : n < 1 ? t('bk.share.min') : n > 100 ? t('bk.share.max') : undefined
  const totalError = total === 100 ? undefined : total > 100 ? t('bk.share.reduce', { by: total - 100 }) : t('bk.share.total', { total })
  const ok = total === 100 && nums.every((n, i) => !rowError(n, v[i]))
  return (
    <InfoSheet title={t('bk.share.title')} onClose={onClose} ctas={[{ label: t('common.continue'), disabled: !ok, onClick: onContinue }]}>
      <Stack gap="16">
        {nominees.map((n, i) => (
          <TextField
            key={n.name}
            label={n.name}
            placeholder={t('bk.share.placeholder')}
            inputMode="numeric"
            maxLength={3}
            value={v[i]}
            onChange={(e) => setV((s) => s.map((x, j) => (j === i ? e.target.value.replace(/\D/g, '').slice(0, 3) : x)))}
            status={rowError(nums[i], v[i]) ? 'error' : undefined}
            helperText={rowError(nums[i], v[i])}
          />
        ))}
        {/* Grows into place instead of popping in (16 Dec, the user: new elements and errors animate, the layout eases). */}
        <Reveal show={!!totalError} space="16"><p className={styles.fine}>{totalError}</p></Reveal>
      </Stack>
    </InfoSheet>
  )
}

/** account-104 · Nominee view sheet (account details): one nominee's details; Okay; "Add nominee" while under the maximum. */
export function NomineeViewSheet({ nominee, count, onClose, onAdd }: { nominee: Nominee; count: number; onClose?: () => void; onAdd?: () => void }) {
  return (
    <InfoSheet
      title={t('bk.view.title')}
      description={t('bk.view.description')}
      onClose={onClose}
      ctas={[{ label: t('common.okay'), onClick: onClose }, ...(count < NOMINEE_MAX ? [{ label: t('bk.view.add'), variant: 'tertiary' as const, onClick: onAdd }] : [])]}
    >
      <KeyValueList variant="card" aria-label={t('bk.view.title')}>
        <KeyValueRow label={t('bk.view.name')} value={nominee.name} />
        <KeyValueRow label={t('bk.view.relationship')} value={t(`bk.relationship.${nominee.relationship}`)} />
        <KeyValueRow label={t('bk.view.dob')} value={nominee.dob} />
        <KeyValueRow label={t('bk.view.aadhaar')} value={nominee.aadhaarLast4 || '-'} />
        {nominee.guardian && <KeyValueRow label={t('bk.view.guardian')} value={nominee.guardian.name} />}
        {nominee.guardian && <KeyValueRow label={t('bk.view.guardianRelationship')} value={t(`bk.relationship.${nominee.guardian.relationship}`)} />}
        <KeyValueRow label={t('bk.view.share')} value={`${nominee.share}%`} />
      </KeyValueList>
    </InfoSheet>
  )
}
```

### `src/flows/account/sheets/identity/DeclarationSheets.tsx`

```tsx
import { msBolt, msGppMaybe, msPersonOff, msTrendingUp } from '@l3/icons/material'
import { Stack } from '@l3/components/Stack'
import { InfoSheet } from '../../components/InfoSheet'
import { t } from '../../copy'
import acct from '../../components/Account.module.css'

/**
 * account-24 · Enable F&O (live "Trade without Maintenance Fee" sheet): shown on Confirm when F&O is unticked.
 * Activate F&O ticks it; Do it later carries on without it.
 */
export function EnableFnoSheet({ onActivate, onLater, onClose }: { onActivate?: () => void; onLater?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet
      icon={msTrendingUp}
      tone="brand"
      title={t('id.fnoSheet.title')}
      description={t('id.fnoSheet.description')}
      onClose={onClose}
      ctas={[{ label: t('id.fnoSheet.activate'), onClick: onActivate }, { label: t('common.doItLater'), variant: 'secondary', onClick: onLater }]}
    />
  )
}

/**
 * account-25 · No nominee added (live sheet): the user confirms they do not want a nominee and what that means.
 * Continue without nominee goes on (to the risk sheet, then the nominee-skip OTP); closing returns to Confirm.
 */
export function NoNomineeSheet({ onContinue, onClose }: { onContinue?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet icon={msPersonOff} tone="warning" title={t('id.noNominee.title')} onClose={onClose} ctas={[{ label: t('id.noNominee.continue'), onClick: onContinue }]}>
      <Stack gap="12">
        <p className={acct.body}>{t('id.noNominee.intro')}</p>
        <p className={acct.body}>{t('id.noNominee.understand')}</p>
        <p className={acct.body}>{t('id.noNominee.p1')}</p>
        <p className={acct.body}>{t('id.noNominee.p2')}</p>
        <p className={acct.body}>{t('id.noNominee.p3')}</p>
        <p className={acct.body}>{t('id.noNominee.closing')}</p>
      </Stack>
    </InfoSheet>
  )
}

/**
 * account-26 · Risk disclosure derivatives (live sheet): four points, shown when F&O or Commodities is ticked.
 * "I understand" submits the details.
 */
export function RiskSheet({ onUnderstand, onClose }: { onUnderstand?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet icon={msGppMaybe} tone="warning" title={t('id.risk.title')} onClose={onClose} ctas={[{ label: t('id.risk.understand'), onClick: onUnderstand }]}>
      <ul className={acct.bullets}>
        <li>{t('id.risk.p1')}</li>
        <li>{t('id.risk.p2')}</li>
        <li>{t('id.risk.p3')}</li>
        <li>{t('id.risk.p4')}</li>
      </ul>
    </InfoSheet>
  )
}

/**
 * Sell quicker with DDPI (live sheet, opens when "I accept DDPI" is unticked): the two benefits, then
 * Continue with DDPI (keeps it) or Cancel DDPI (drops it).
 */
export function DdpiSheet({ onContinue, onCancel }: { onContinue?: () => void; onCancel?: () => void }) {
  return (
    <InfoSheet icon={msBolt} tone="brand" title={t('id.ddpi.title')} onClose={onContinue} ctas={[{ label: t('id.ddpi.continue'), onClick: onContinue }, { label: t('id.ddpi.cancel'), variant: 'secondary', onClick: onCancel }]}>
      <ul className={acct.bullets}>
        <li>{t('id.ddpi.f1')}</li>
        <li>{t('id.ddpi.f2')}</li>
      </ul>
    </InfoSheet>
  )
}
```

### `src/flows/account/sheets/identity/DobSheet.tsx`

```tsx
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { DatePicker } from '@l3/components/DatePicker'
import { Stack } from '@l3/components/Stack'
import { Sheet } from '../../../../shared/ui/Sheet'
import { t } from '../../copy'

/** dd-MM-yyyy, how the live app keeps a date of birth. */
export const formatDob = (d: Date) => `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`
const parseDob = (s: string) => {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(s)
  return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : null
}

/**
 * account-18 · Date of birth (live DatePickerField sheet, a wheel with no OK button: the value commits as the sheet
 * closes). Here the L3 DatePicker: min today − 100 years, max today, opens 18 years back; a day picked closes it.
 */
export function DobSheet({ value, onPick, onClose }: { value?: string; onPick?: (d: Date) => void; onClose?: () => void }) {
  const id = useId()
  const today = new Date()
  const min = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate())
  const start = new Date(today.getFullYear() - 18, today.getMonth(), 1)
  return (
    <Sheet labelledBy={id} onClose={onClose} header={<BottomSheetHeader headingId={id} heading={t('id.dob.title')} />}>
      <Stack gap="16">
        <DatePicker label={t('id.dob.label')} value={value ? parseDob(value) : null} onChange={(d) => onPick?.(d)} min={min} max={today} initialMonth={start} />
      </Stack>
    </Sheet>
  )
}
```

### `src/flows/account/sheets/identity/KraSheets.tsx`

```tsx
import { msFingerprint, msSchedule } from '@l3/icons/material'
import { InfoSheet } from '../../components/InfoSheet'
import { t } from '../../copy'

/**
 * account-31 / 28 · KYC delay alert (live KycDelayBottomsheet): changing KRA details takes up to 14 days and needs
 * Aadhaar on DigiLocker. "Modify details" asks the server for the Digio task; "Continue without modifying" carries on.
 */
export function DelaySheet({ onModify, onContinue, onClose }: { onModify?: () => void; onContinue?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet
      icon={msSchedule}
      tone="warning"
      title={t('id.delay.title')}
      description={`${t('id.delay.description')} ${t('id.delay.question')}`}
      onClose={onClose}
      ctas={[{ label: t('id.kra.continueWithout'), onClick: onContinue }, { label: t('id.kra.modify'), variant: 'secondary', onClick: onModify }]}
    />
  )
}

/**
 * account-32 · Aadhaar verification required (live KycAadharVerificationBottomsheet): shows by itself over KRA details
 * when CKYC is not done; Continue is the "modify" path into DigiLocker.
 */
export function AadhaarSheet({ onContinue, onClose }: { onContinue?: () => void; onClose?: () => void }) {
  return <InfoSheet icon={msFingerprint} tone="discover" title={t('id.aadhaar.title')} description={t('id.aadhaar.description')} onClose={onClose} ctas={[{ label: t('common.continue'), onClick: onContinue }]} />
}
```

### `src/flows/account/sheets/identity/PanConfirmSheet.tsx`

```tsx
import { Tag } from '@l3/components/Tag'
import { msBadge } from '@l3/icons/material'
import { mask } from '../../../../shared/data/format'
import { user } from '../../../../shared/data/user'
import { InfoSheet } from '../../components/InfoSheet'
import { t } from '../../copy'

/**
 * account-07 · PAN confirmation (live KycPanConfirmationBottomsheet): opens over the PAN page when the account already
 * holds a valid PAN. Use this PAN keeps it and carries on; "I'll enter manually" clears the field.
 */
export function PanConfirmSheet({ onUse, onManual, onClose }: { onUse?: () => void; onManual?: () => void; onClose?: () => void }) {
  return (
    <InfoSheet
      icon={msBadge}
      tone="discover"
      title={t('id.pan.confirmTitle', { name: user.name.toUpperCase() })}
      onClose={onClose}
      ctas={[{ label: t('id.pan.confirmUse'), onClick: onUse }, { label: t('id.pan.confirmManual'), variant: 'secondary', onClick: onManual }]}
    >
      <Tag variant="tertiary">{mask(user.pan, 5, 1)}</Tag>
    </InfoSheet>
  )
}
```

### `src/flows/account/sheets/identity/PickerSheet.tsx`

```tsx
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Radio } from '@l3/components/Checkbox'
import { ListCell } from '@l3/components/ListCell'
import { Sheet } from '../../../../shared/ui/Sheet'
import { t } from '../../copy'
import { pickerOptions, type PickerKind } from '../../data.identity'

/**
 * Option picker for the dropdowns on Personal details and Additional details (live DropdownTile selection sheet):
 * occupation, gross annual income, trading experience, source of wealth. Radio rows; picking one closes the sheet.
 */
export function PickerSheet({ kind, value, onPick, onClose }: { kind: PickerKind; value?: string; onPick: (v: string) => void; onClose?: () => void }) {
  const id = useId()
  return (
    <Sheet labelledBy={id} onClose={onClose} header={<BottomSheetHeader headingId={id} heading={t(`id.pick.${kind}`)} />}>
      <div role="radiogroup" aria-labelledby={id}>
        {pickerOptions[kind].map((o) => (
          <ListCell key={o} as="label" label={o} trailing={<Radio name={`${id}-pick`} checked={value === o} onChange={() => onPick(o)} />} />
        ))}
      </div>
    </Sheet>
  )
}
```

### `src/flows/account/sheets/identity/StatusSheets.tsx`

```tsx
import { msCheckCircle, msError, msGppMaybe, msHourglassTop, msLocationOff, msRocketLaunch, msTrendingUp } from '@l3/icons/material'
import { emailSupport } from '../../../../shared/support'
import { InfoSheet } from '../../components/InfoSheet'
import { t } from '../../copy'
import { IDS } from '../../ids'

/** The account states the Home KYC card can be in (live KycStatus, plus the F&O / commodities variants of the sheet). */
export type StatusKey =
  | 'notStarted' | 'notStartedFno' | 'inProgress' | 'inProgressFno' | 'processing' | 'onHold' | 'rejected'
  | 'addressFailed' | 'failed' | 'completed' | 'completedFno' | 'completedMcx' | 'fnoInFlight'

export const statusKeys: StatusKey[] = ['notStarted', 'notStartedFno', 'inProgress', 'inProgressFno', 'processing', 'onHold', 'rejected', 'addressFailed', 'failed', 'completed', 'completedFno', 'completedMcx', 'fnoInFlight']

/** What the card says for each state (server-driven in the live app; these are the app's fallbacks). */
export const cardTitle: Record<StatusKey, string> = {
  notStarted: t('id.status.cardNotStarted'), notStartedFno: t('id.status.cardNotStarted'), inProgress: t('id.status.cardInProgress'), inProgressFno: t('id.status.cardInProgress'),
  processing: t('id.status.cardProcessing'), onHold: t('id.status.cardOnHold'), rejected: t('id.status.cardRejected'), addressFailed: t('id.status.cardAddressFailed'),
  failed: t('id.status.cardFailed'), completed: t('id.status.cardCompleted'), completedFno: t('id.status.cardFno'), completedMcx: t('id.status.cardMcx'), fnoInFlight: t('id.status.cardCompleted'),
}

type Look = { icon: string; tone: 'discover' | 'success' | 'warning' | 'error' | 'brand'; title: string; body: string; cta: string; to: string | 'close' | 'support' }
const looks: Record<StatusKey, Look> = {
  notStarted: { icon: msRocketLaunch, tone: 'brand', title: t('id.sheet.notStartedTitle'), body: t('id.sheet.notStartedBody'), cta: t('id.sheet.notStartedCta'), to: IDS.pan },
  notStartedFno: { icon: msRocketLaunch, tone: 'brand', title: t('id.sheet.notStartedFnoTitle'), body: t('id.sheet.notStartedFnoBody'), cta: t('id.sheet.notStartedCta'), to: IDS.pan },
  inProgress: { icon: msRocketLaunch, tone: 'discover', title: t('id.sheet.inProgressTitle'), body: t('id.sheet.inProgressBody'), cta: t('id.sheet.inProgressCta'), to: 'account-29' },
  inProgressFno: { icon: msRocketLaunch, tone: 'discover', title: t('id.sheet.inProgressTitle'), body: t('id.sheet.inProgressFnoBody'), cta: t('id.sheet.inProgressCta'), to: 'account-29' },
  processing: { icon: msHourglassTop, tone: 'discover', title: t('id.sheet.processingTitle'), body: t('id.sheet.processingBody'), cta: t('id.sheet.okay'), to: 'close' },
  onHold: { icon: msHourglassTop, tone: 'warning', title: t('id.sheet.processingTitle'), body: t('id.sheet.processingBody'), cta: t('id.sheet.exploreStocks'), to: IDS.home },
  rejected: { icon: msHourglassTop, tone: 'warning', title: t('id.sheet.processingTitle'), body: t('id.sheet.processingBody'), cta: t('id.sheet.exploreStocks'), to: IDS.home },
  addressFailed: { icon: msLocationOff, tone: 'error', title: t('id.sheet.addressTitle'), body: t('id.sheet.addressBody'), cta: t('id.sheet.retryNow'), to: 'support' },
  failed: { icon: msError, tone: 'error', title: t('id.sheet.failedTitle'), body: t('id.sheet.failedBody'), cta: t('common.contactSupport'), to: 'support' },
  completed: { icon: msCheckCircle, tone: 'success', title: t('id.sheet.completedTitle'), body: t('id.sheet.completedBody'), cta: t('id.sheet.startTrading'), to: IDS.home },
  completedFno: { icon: msTrendingUp, tone: 'brand', title: t('id.sheet.fnoTitle'), body: t('id.sheet.fnoBody'), cta: t('id.fnoSheet.activate'), to: IDS.fnoStart },
  completedMcx: { icon: msGppMaybe, tone: 'brand', title: t('id.sheet.mcxTitle'), body: t('id.sheet.mcxBody'), cta: t('id.sheet.mcxTitle'), to: IDS.fnoStart },
  fnoInFlight: { icon: msHourglassTop, tone: 'discover', title: t('id.sheet.processingTitle'), body: t('id.sheet.processingBody'), cta: t('id.sheet.okay'), to: 'close' },
}

/**
 * account-55 / 56 · The sheet a Home KYC card opens for each account state (live NonKyc bottom sheet,
 * user_kyc_details_validation; the server's own title / text / button win when it sends them). Failed and address
 * failed send the user to support (email); Explore stocks / Start trading go to Home; Open free account starts at PAN;
 * Resume goes back into the journey; Okay just closes it.
 */
export function StatusSheet({ status, go, onClose }: { status: StatusKey; go?: (id: string) => void; onClose?: () => void }) {
  const l = looks[status]
  const act = () => (l.to === 'close' ? onClose?.() : l.to === 'support' ? emailSupport('KYC help') : go?.(l.to))
  return (
    <InfoSheet icon={l.icon} tone={l.tone} title={l.title} description={l.body} onClose={onClose} ctas={[{ label: l.cta, variant: status === 'failed' ? 'primary' : undefined, onClick: act }]} />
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
/** All pledged (User status → Stock pledge): the collateral the pledged holdings give (prod collateralBalance, sample). */
export const PLEDGED_BALANCE = 18_450.6
/** Open MTF positions (User status → Open MTF positions): what Lemonn funds (prod totalLeverage, sample). */
export const MTF_FUNDED = 1_24_500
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

### `src/shared/support.ts`

```ts
/**
 * Contact support = an email to Lemonn support, opened in the phone's mail app (no in-app support screen). Every
 * "Contact support" button calls `emailSupport`, with a subject saying what it's about.
 */
export const SUPPORT_EMAIL = 'support@lemonn.co'

export function emailSupport(subject: string) {
  window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`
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
    <div className={styles.keyboard} role="group" aria-label="Keyboard" data-surface="secondary" data-keyboard="">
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
