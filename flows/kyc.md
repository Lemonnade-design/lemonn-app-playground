# Flow: Account setup (`kyc`)

> One self-contained file for converting this flow to another platform. Read https://lemonnade-design.github.io/lemonn-app-prototype/CONVERT.md first. Design system: Lemonnade V3 @ `bf82b9aa` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).

KYC after login: PAN, details and declarations, nominee, bank account and F&O activation.

Prototype: https://lemonnade-design.github.io/lemonn-app-prototype/#/kyc · machine-readable: https://lemonnade-design.github.io/lemonn-app-prototype/flows/kyc.json

## Screens

| Id | Screen | Figma | Taps go to | Note |
|---|---|---|---|---|
| `kyc-01` | Start | [5436:7920](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7920) | `kyc-02` | Arrives with the "Email verified" toast from Login. |
| `kyc-02` | PAN found | [5436:7921](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7921) | `kyc-04`, `kyc-03`, `kyc-01` | The PAN linked to the mobile number, masked, for confirmation. |
| `kyc-03` | PAN · typed | [5436:7922](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7922) | `kyc-01`, `kyc-04` |  |
| `kyc-04` | Getting your details | [5436:7923](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7923) | — | Moves on by itself when the three come back. |
| `kyc-21` | Getting your details → brokerage plan | [4375:27294](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=4375-27294) | `rewards-01` | The KYC walkthrough (rewards-04): the Lemonn lemon searching (Figma 4375:27835) over PAN, personal and bank details coming back one after another (0.9 s each); a tap anywhere opens the brokerage plan (rewards-01) — the plan is offered just after PAN verification. |
| `kyc-05` | Getting your details · slow network | [5436:7924](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7924) | — |  |
| `kyc-06` | Confirm details | [5436:7925](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7925) | `kyc-03`, `kyc-07`, `kyc-08`, `kyc-13` | Confirm turns on when the declarations are agreed. |
| `kyc-07` | F&O risk disclosure | [5436:7932](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7932) | `kyc-06` | Shown when F&O is ticked. |
| `kyc-08` | Add a nominee | [5436:7926](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7926) | `kyc-06`, `kyc-09` |  |
| `kyc-09` | Nominee · date of birth | [5436:7927](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7927) | `kyc-10`, `kyc-08` |  |
| `kyc-10` | Nominees | [5436:7928](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7928) | `kyc-08`, `kyc-11` |  |
| `kyc-11` | Confirm details · nominee added | [5436:7933](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7933) | `kyc-03`, `kyc-07`, `kyc-12`, `kyc-13` |  |
| `kyc-12` | Nominee details | [5436:7931](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7931) | `kyc-11`, `kyc-08` |  |
| `kyc-13` | Bank account found | [5436:7934](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7934) | `kyc-15`, `kyc-14` |  |
| `kyc-14` | Bank account · typed | [5436:7934](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7934) | `kyc-11`, `kyc-15` |  |
| `kyc-15` | Verifying bank (₹1) | [5436:7935](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7935) | — | Penny drop. Moves on by itself. |
| `kyc-16` | Bank verified | [5436:7936](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7936) | `kyc-17`, `kyc-20` |  |
| `kyc-17` | Share bank statement | [5436:7937](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7937) | `kyc-16`, `kyc-18`, `kyc-20` |  |
| `kyc-18` | CAMSfinserv (external) | [5436:7938](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7938) | `kyc-17` | Handoff placeholder: CAMSfinserv’s own OTP, account and consent pages (frames 5436:7939, 5436:7913, 5436:7940) are not built by Lemonn. |
| `kyc-19` | Statement received | [5436:7941](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7941) | `kyc-20` |  |
| `kyc-20` | You’re all set | [5436:7951](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=5436-7951) | `deposit-01`, `stocks-01` | Replaces the live "KYC already completed" web page. Add money → First deposit. |

## Spec (README.md)


> The spec for this flow. A developer should be able to build it on any platform (Flutter, iOS, web) from this file,
> the Figma links and the screens in this folder — without reading the rest of the repo.

- **Prototype:** https://lemonnade-design.github.io/lemonn-app-prototype/#/kyc · one screen: `#/kyc-01`
- **Figma:** [User flow – auth, account setup](https://www.figma.com/design/sG24GPizTdwbMBxLm0IpTA/?node-id=2103-86)
  (screenshots of the live app, old design system — this flow redesigns them in L3)
- **Status:** ✅ · last updated 2026-10-16
- **Entry:** Login, after the email step (`login-09`), arriving with an "Email verified" toast
- **Exit:** "Add money" → First deposit (`deposit-01`); "Explore stocks first" → the app

Three stages, shown up front and tracked in a progress bar under the top bar: **1 Verify your identity** →
**2 Add your bank account** → **3 Activate F&O (optional)**.

### Screens

| Id | Screen | Figma | What it shows / when |
|---|---|---|---|
| `kyc-01` | Start | 5436:7920 | "Let's open your account": the 3 stages with times, a trust line, Start. "Email verified" toast. |
| `kyc-02` | PAN found | 5436:7921 | Sheet over the PAN screen: name + masked PAN linked to the mobile. Use it / Enter a different PAN. |
| `kyc-03` | PAN · typed | 5436:7922 | PAN field (format hint, error if the pattern is wrong). Continue turns on when it's valid. |
| `kyc-04` | Getting your details | 5436:7923 | Fetch from the government database: PAN ✓, Personal (loading), Bank (to do). Moves on by itself. |
| `kyc-05` | Getting your details · slow network | 5436:7924 | Same, with a "Slow connection" warning toast. |
| `kyc-06` | Confirm details | 5436:7925 | Read-only personal details, segments, nominee, unused-funds setting, declarations + one agree tick. |
| `kyc-07` | F&O risk disclosure | 5436:7932 | Sheet when F&O is ticked: SEBI's 4-point risk summary + source. "I understand". |
| `kyc-08` | Add a nominee | 5436:7926 | Relationship (pills), name, date of birth, last 4 of Aadhaar, "Same contact details as mine". |
| `kyc-09` | Nominee · date of birth | 5436:7927 | Date picker sheet over the filled form. |
| `kyc-10` | Nominees | 5436:7928 | Saved nominee(s) with their share. Add another / Done. |
| `kyc-11` | Confirm details · nominee added | 5436:7933 | kyc-06 with the nominee row (100%), declarations agreed, "Nominee added" toast. |
| `kyc-12` | Nominee details | 5436:7931 | Sheet from the nominee row: their details. Edit / Done. |
| `kyc-13` | Bank account found | 5436:7934 | Sheet over the bank screen: bank, masked account, IFSC, type. Use it / Add a different account. |
| `kyc-14` | Bank account · typed | 5436:7934 | Account number twice + IFSC; a valid IFSC shows the bank and branch. |
| `kyc-15` | Verifying bank (₹1) | 5436:7935 | Penny-drop sheet (can't be dismissed). Moves on by itself. |
| `kyc-16` | Bank verified | 5436:7936 | Sheet: verified + progress (identity ✓, bank ✓, F&O next). Activate F&O / Skip for now. |
| `kyc-17` | Share bank statement | 5436:7937 | Why F&O needs income proof and how it's fetched (CAMSfinserv, read-only, ~2 min). |
| `kyc-18` | CAMSfinserv (external) | 5436:7938 | **Handoff placeholder** — CAMSfinserv's own pages (5436:7939, 5436:7913, 5436:7940) are not Lemonn's. |
| `kyc-19` | Statement received | 5436:7941 | F&O under review, 24–48 hours, we'll notify you. |
| `kyc-20` | You're all set | 5436:7951 | "You're all set, Rohan": identity ✓, bank ✓, F&O under review. Add money / Explore stocks first. |

### Navigation

```
kyc-01 ─Start─▶ kyc-02 (PAN found sheet) ─Use this PAN─▶ kyc-04 ─auto─▶ kyc-06
                  └Enter a different PAN─▶ kyc-03 ─Continue─▶ kyc-04          (slow network: kyc-05)
kyc-06 ─tick F&O─▶ kyc-07 (risk sheet) ─I understand─▶ kyc-06
       ─Add a nominee─▶ kyc-08 ─date field─▶ kyc-09 (date sheet) ─Confirm─▶ kyc-10 ─Done─▶ kyc-11
                         └Skip─▶ kyc-06                                     └Add another─▶ kyc-08
kyc-11 ─nominee row─▶ kyc-12 (sheet) ─Edit─▶ kyc-08 · Done─▶ kyc-11
kyc-06 / kyc-11 ─Confirm and continue─▶ kyc-13 (bank found sheet) ─Use this account─▶ kyc-15
                                           └Add a different account─▶ kyc-14 ─Verify account─▶ kyc-15
kyc-15 ─auto (₹1 sent)─▶ kyc-16 ─Activate F&O─▶ kyc-17 ─Continue to CAMSfinserv─▶ kyc-18 ─approved─▶ kyc-19 ─▶ kyc-20
                           └Skip for now────────────▶ kyc-20         └Do this later─▶ kyc-20
kyc-20 ─Add money─▶ deposit-01 · Explore stocks first─▶ the app
```

### Data

From `src/shared/data/user.ts` (fictional sample user — never real customer data) and `data.ts`:
- `user`: name, father's name, date of birth, occupation, marital status, PAN (`ABCPM1234K`, shown masked
  `ABCPM••••K`).
- `bankAccount` / `foundBank`: bank, account number (shown `••••••••••7821`), IFSC, type, branch.
- `stages[]`, `fetchSteps[]`, `segments[]` (`cash` always on; `fno` optional), `declarations[]` (8 regulatory
  statements), `settlementOptions` (30 / 90 days), `relationships[]`, `nominee`, `PENNY_DROP` (₹1),
  `riskDisclosure[]`.
- API: PAN lookup by mobile → fetch PAN / personal / bank details from the KRA (three results, each can be slow) →
  save segments, settlement, declarations (one consent with timestamp) and nominees → bank lookup by PAN, or IFSC
  lookup + penny drop → account-aggregator consent (CAMSfinserv) → F&O review status.

### Components (L3 → any platform)

| Where | L3 component (Figma name) | Props / variant |
|---|---|---|
| Top bar | Actionbar | title + `onBack`. kyc-01 has none — nothing to put in it, so the content starts 24 below the status bar |
| Stage progress under the bar | L3 StageBar (via `components/StageBar`) | "Step 1 of 3 · Verify your identity", one segment per stage |
| Headlines | `Intro` (src/shared/ui) | Heading/24 title + Description/14 secondary; `align="center"` on result screens |
| Stage list, fetch list, progress | L3 `Steps` | done ✓ / current / loading / to do, with a connector line |
| Illustration | **Illustration slot** (`Spot`, src/shared/ui) | md 64 in sheet headers and kyc-17, lg 96 + halo on result screens |
| Sheets | BottomSheet + BottomSheetHeader | `size="lg"` + `icon` for confirmations; small header for details / date |
| Sheet and screen buttons | ButtonGroup ("L3: Button Dock") | vertical: primary over secondary; horizontal for Edit / Done, Skip / Save, Add another / Done |
| Facts (PAN, bank, personal, nominee) | KeyValueList + KeyValueRow | `variant="card"` |
| Segments, agree tick, same-contact tick | ListCell | `variant="card"`, `as="label"`, `multiline`, Checkbox in `trailing` |
| Nominee row, Add a nominee | ListCell | `variant="card"`, `as="button"`, chevron `iconRight`, share in a neutral Tag |
| Unused-funds setting | ListCell + Select | Select `size="sm"` (opens a 30 / 90 days picker) |
| Declarations | Card | bulleted Description/12 list |
| Relationship | Tabs | `appearance="pill"`, `emphasis="secondary"`, `behavior="toggle"` |
| Fields | TextField | PAN, name, Aadhaar last 4, account number ×2, IFSC (`status="success"` + bank/branch helper) |
| Date of birth | TextField (read-only, calendar icon) → DatePicker in a sheet | `max` = today |
| Toasts | Aerobar | `floating`, `emphasis="primary"`: success (Email verified, Nominee added), warning (Slow connection) |
| Loaders | Loader | `size="lg"` in the penny-drop sheet and the handoff screen |
| CAMSfinserv handoff | `External` (src/shared/ui) | filled Card + "External" Tag + the provider's steps |
| Layout | Section · Stack (Figma auto-layout frames) | Forms: Section `paddingBlock="24" paddingInline="16" gap="24"` under the Intro → Stack `as="section" gap="16"` per block; segment rows Stack `gap="08"`. Status screens (fetching, F&O handoff / received, done): Stack `justify="center"` filling the body → Section 24 / 16, `gap="24"`. Sheet bodies: Stack `gap="16"`. Step bar: Section `paddingBlock="12" paddingInline="16" gap="08"` |

### Rules & behaviour

- **PAN:** 5 letters, 4 digits, 1 letter (`/^[A-Z]{5}\d{4}[A-Z]$/`), auto-capitalised. If a PAN is linked to the
  mobile, it's offered first (masked); otherwise the field.
- **Fetching:** three calls (PAN, personal, bank); each row turns ✓ as it returns; after ~5 s without a result show
  the "Slow connection" toast; moves on when all three are back. Personal details are read-only — corrections go
  through support.
- **Segments:** Stocks & mutual funds always on (disabled tick). Ticking F&O shows the risk disclosure sheet
  (SEBI-mandated) every time; un-ticking needs no confirmation.
- **Declarations:** listed in full, agreed with one tick; "Confirm and continue" stays off until it's ticked. Store
  the consent with a timestamp.
- **Nominee:** optional ("Recommended · you can skip this"). Relationship, full name, date of birth (not in the
  future), last 4 of Aadhaar (not verified). One nominee = 100%; with several, shares must add up to 100% (up to 10).
- **Unused funds:** running-account settlement every 30 or 90 days (default 90).
- **Bank:** account number typed twice and must match; IFSC is 11 characters and looked up to show the bank and
  branch. Penny drop sends ₹1 shown as "Lemonn" on the statement; the name at the bank must match the PAN name (on a
  mismatch: an error sheet and "Add a different account" — not drawn).
- **F&O:** optional; "Skip for now" / "Do this later" both go to kyc-20 with F&O not started. Approved on CAMSfinserv
  → review, usually 24–48 hours, with a notification.
- **You're all set** shows what's done and what's pending (F&O under review only if it was started).

### Differences from Figma

- **One flow for everything after login.** The live app jumps between native screens and a web page ("KYC already
  completed"); kyc-20 replaces that page with a native "You're all set" that leads into the first deposit.
- **Stage progress** (`Step x of 3`) under every top bar, so people always know how far they are.
- **PAN found** became a confirmation sheet with the PAN masked, instead of a plain screen.
- **Declarations:** the separate toggles became one readable list + one "I agree" tick.
- **F&O risk disclosure** opens as a sheet when F&O is ticked, instead of a separate page.
- **Nominee:** relationship as pill choices, the address/email/phone question as one tick, a nominee summary sheet
  from Confirm details.
- **Bank:** the penny drop and the verified state are sheets over the bank screen; the verified sheet shows the
  overall progress and offers F&O.
- **CAMSfinserv** (third party) is a handoff placeholder (kyc-18), not a redraw of their pages.
- **Artwork:** old illustrations became illustration slots; all customer data in the screenshots was replaced with the
  fictional sample user.

### L3 gaps

- **Illustrations:** L3 has none for onboarding / results; `Spot` slots stand in (marked `data-illustration-slot`).
- **Stage progress:** L3 StageBar; `components/StageBar` only passes this flow's stage names and copy.

### Changelog

- 2026-12-09 — kyc-21 (state of kyc-04): the three details come back one after another, then the brokerage plan
  (rewards-01) opens — for the KYC walkthrough in Brokerage rewards (rewards-04).
- 2026-11-28 · Screens reached only inside another screen (a tab, filter, sheet or setting) are marked `stateOf` that screen, so `npm run where -- --unlinked` lists only screens no tap reaches.
- 2026-10-16 — first version (20 screens).
- 2026-10-19 — the step lists use L3 `Steps` (1.0.0); the local `shared/ui/Steps` is gone. Current is now a green dot
  with a light halo, to do a 16 ring, and done / current / loading rows have 24 below them.
- 2026-10-21 — layout moved from CSS-module classes to the L3 layout blocks (Section, Stack); nothing moved (measured at 392).


## Source — this flow

### `src/flows/kyc/assets/lemon-searching.png`

```tsx
�PNG

   IHDR  �  �   eK  MiCCPICC Profile  x��WXS��[R!D@J�M�@J-��.*!	J�	AŎ,��k��*���+ �um,��/T�uq]�ʛ@�}�{�}s�����s��; ��/�梚 �I�e1������  ��|�\ʉ�
�w`��{y} ����R����h	Er H��B� � �[RY> D)��g�K�x-�:2� �5J��­J���m�b�?�����2��<�@�	u�0Z�$�%�A쓗7C�"�m�����g����7��M>?s�b,� �\�˟�����\��ְ�g�Bb�1ü=ʙ������GDB� �����J��R�ī�Q��s�O�����!? bC�3$��C6E� ��Z!���A�q�H;dsL6#fx�k2.g�ʗ�����ȉ��1�,oHs,̊K��
q@�8!b�#�9�aC6��Y܈a�"F��2�$�_���gȂb��w�ɇcǎe�yC�R~V\�*W�#��'�p�uD���X���@U�8Y$��U�4�?F5���F�����`%oq�� vxlA>\�*}�D������F�����p����� �;z�zᝪ'��dpb�G$�H�5��!��8��^(���Q���p����S����0���J��#Ȉ��V�!Ve����/2�C�bxF}ؒH ������{�����3��=���bOxL�$< \%tnN�Fy9tA�������
j����7T��87 �����]!��[��(��E����8QP���f�H;�e��Ώ����|sGzF���*�B؆��ľ�`����Y�k,�(֌�c��xd�=\qó���uF��/OV�I�S�S��GU_�hv��e�ΐΑ�3��Y���x��8���� ������*z�0ۿpK~�������_�У ��?	��p6l�kQ��!�BV��p� �t���c`l`<��x?BA$��`�>�s��Š���`�[�vP����	����p\W�m�z��s�^����@���G�6�"�H���!��Q �%H��D�!�ȏ�!�8r�Dn"���O�=���j�Z��Q6�A��8t*���D�bt9Z�V�{�F�8z��v���~`j3�06��"�,�a�R������/c]X/�'���;����|&� _�W�5x#~���������`O�$�I�L�,B	����p�p
�K݄�D"�I�&��w1��M�K\F�Dl #v�I$�>ɞ�M�$�I�����Q�%R7�-Y�lBv&�S�r����|�|������I��xR")B��
�J����E��zS�����
j=����������Z��Xm�Z��>�3j��ީk�۩s�S����w�S����F�Y��h)�|�rZ-����C�Q��!�X�Q�ѨqI��B��s����r��z�&E�J����\�Y�yH�f�Ck�V�V��2��Zg��j���������۵Oh?d`s�!`,a�`�bt�u�ux:�:e:{u:t�t�u]ttg�V���bbL+&���\��ϼ�|?�hg�h��1�c.�y�7V�OO�W�נwU�>K?P?G�~��]��� �`��f�S�cu�z��-��-C���0�p��v�v�~#c�`#���F��Lc?�l��G�{L&>&b��&GM��tYV.��u��gjhb�0�f�a����,ެȬ��9՜m�a�ּͼ���b��<�:�[�K�e��z�Ӗo������j�zj�gͳ.����cC��iSmsŖh˶ͱ�d{��s�˲���`�ڻً�7�w�#��'W=�ǡ����#�1ܱȱ���x��)�W�?=����S�����'�N(��2�Og;g�s�󕉴�ANl�����E���+�u�뷮m�����dn�n=��i�ݯ�u�Q�e�3����<�<�=�{���������$�I�I;&=�6��{o���a���l���5���V�>�3����{±�ds�p^�;������zr�s�`���ځ񁕁��̂2����]��!����
��3�	x���P����'���b�*��ۅ��[&��C'��|'�2B�	"y�k"�FYG͌�9�]�8fB̼�ӱ��鱻c_��ǭ��o��oK�'�&�&�IH\�ؕ4>i~��d�dqrs
)%!egJ���)�t�����^�j=u�Գ���N;<�>�?�@!-1mw�G~$��ߟ�Kߘ�'�
����k�="o�jѓ��O3�3�d�d�f�g����J����-�or"sv��&�6����I�%9��3�g̞�)���H�fz�\7�O&�)G�S���:p�߮�Q|��_�SPU�vV¬��fKf�ϱ��tΓ ���ss���[<��|��m����/,^ؽ(xQ�b��ſ9�.�kI⒖b��E��	���D�DVr�[�o�|�'��c�ĥ�~.��+s*+/��L�������~`y��n+6�$������wU�j�Յ�����q-km�ڿ�M_w�ܥ|�z�z�������Vn�X�Uy�ʿ�a��ƥ�ln���os��-e[�oo��-x[c�Uu�v����w$�8���ڝ;�v~�%��USs�ֽ�v���uh���gOꞋ{�6�;�ok`6����������a�����d��ƃ����H�ƾ��������C���Z�Z����V�֪ú�W�)>2p��h�1�����Mo�}"�ĕ��';N��:�K�/'NsN=�}�����C���λ�olwm?���;�:/�_h��q��sR�K���_���ޕ�W#�v^��v�z����Oo��|y��ևۋ���ռ[~��^�o��5t�u�p��A���?�?��]������ɓڧ�O[{�z.>�������ޒߵ~�����O���ޗ���R�r��e��_���寶���{��^xS�V�m�;�����?�0�#�c�'�O-��>����e��� �G� �� - <7R��·�Q�i�OXu�,p�R��ѽpws�}; ����T �h �y t�đ:|�<w*���?�祃STgү������v7�*��  ��IDATx���ٓ\ٕ����g��c�H ��$��X�YWCKj������Zz��Z��Х��XA�4K�Om&�ۺ],�UR��"�$�#��b}<�ޫ�q�� ��W�'�ݏ��������)a�8*�"���4���=B/�i5�B)5�@��ā��Uqt�	�LBJP���Y��i�$�d)�������z���4s�i���\�ILb�� ͳ������,����qj�_t}vv��y�6+�+��;��!J+���7y����4�P�Ÿ�'1�IL�f�0���y��zg����m6z����l�v������&��O�gA@{s���y���+�_Or�ILb��%���N�f�g#� i�}��~~�֧��ˏ��t�ݸKl��*�j������������SR�擬f����	�LW��zQ_vz6�6Y[_ce}���5���lg=��{�F@�"�9�lH/��]�'���(3Y^���$&@3	a���~zok�{�,�,������I�tFn,�8P� �,ݸO'���
��װ�&`3�ILb4�6��ֲ���ӏ�~�?��=7���)I���N;d.�d@)U�Ҝ�?�э����|X�	�y���z^h���s� �+2�"�!J��tv?���mn�����%�ؾ��`Q8�s{�2�O�!�d����$6#�)��8㗿m�5�x����]FE�y��  �c�:Ed��U�Uq�S��� j��;���>�6��hR��8��_lt��y�K��_������ Ȉ��٢<��3������	��qf2��ā�'� 	�8D8[�� N@܃H3��)�Ҫ�����:�C��@o&@3��2��+������\���
��u�aBjN?Ȩ�5�%$i�Ng�i�~mr�'1ap���ɇY�N�l �&�f��Pؽ�Fd��M�@�OZ�\s�CT�6�&�o���o��|��TQ�V���ӛ�O��Õ���߸�9������]c+�%�,�w8-E��� sT�yJ��#m����O�W��Y�����X��,K�6ǉ+*d6&�G�HW� R���,�rh�	�
�q��o��6�o�@��u��<�Gi}�o���}�gO�� �K 2�!t����������7��2 !�r��@�L�G���ER���DID�瓢�$^�U��C��G�рݝ-�$B��xR<��/����"Gaˇy<ܫN?��K��I����N��t��ש�[4[S�W�+P��<�<7%�	м���l��D�W����[��ˏ��Y��#re��1AF�;�9�+Oq��?���4�p6�O��u�� ��dC\6@��<.�a%9���1�c���= !��(#�}5(2D�ph�����3̚(���kxa�0~s���=u�M�f��L���������k��'�e=�eH��-��}\&SO�	�rh�Lb/��*�.�켵��y�l�]!�G�U�Qᩄ@��Pʢ��G�/W9>�9����Yp2A#(�4N"�C�xXAt���g�%q-D�P�B��p&@�җ3��x}{��ݽ���[�l/��t�TB�sDۃ�G=)JgI����L�%���\ĦdID4��C���:�n�-4C4	F���PȾF���<�t��m�@h�oQ
A���\�ˆ$ݘ$�@o��2E��h�
:|f4�8��Ll������~�o���ooL�E$:����1_����N�'1�'��y$y�ť=��C2�!O{���GO�x��!)����Q�"_�z�c@i萡��$X��.��Mt:�4Ri��it0��D�z�$�	мp@���ϗv���7���������L�5����As�8=M��l"�4�0��#�Vq�6Z��2�0(�E��������?�=�Z�*m
5)��zX�|�$��yML�,^�"a3�ç*:�)�Gn�q�6���7��Y92����oz�mҝ��.8�t y: �{��:y�
����0�c�!�*i���i�Y��F�:�(�����\�d�X�ܒ厠� a���B����A�� �2�_�����·��������l坃 ��i�^H��IL�՟��l��4�"�֋,���c�E"4ɸ%)���=�R9NR��d�%OS�<�f��ǫ�1A��!�`���#Ù ͋"+��Ww6>������?g;��繃:e�t���M� �P#U���I�O���s�)K.i�#���a��xv-�J�$hRt9���/�åvW��hr$ n�A2CP?C�qS�E{�uԈ
=�W����|����ϯ�������{��Ē�5�O�+����HCk��h3�לċׇq6�4�%n�7!YB��l��x�ҍ�k٫�?��ߺx(]h�)u<"�H�T�W�S89���=���{�G�!��u�OF.��)^�a#J�jo�SM�救��ҟ}�����ps�.}b�'%���T�n%��P��x�LޠI�X����۬Go�>IY*X'`��r��Q�4Gdf���d�*h�(t�6��6m�܉eh�"�UbQ*CK�&���Ա��=��*�"�&Baɢ�A2$�R¦P�*(U�� ��h^�D���mo|xwc���:=���4(;�X$jtj�'`>+��d��Vk��?!�M�	��kĽUl���o�����W6�d�X&��	Q&��:VUȩ`UK������3C9��u�_򩐴�hI�3;����=�deI,/)�r�`���	,� h�p�"U���kx��uT]=)r�h�c�����?�s����lŻ�AZd2ZN�	�!�|���I!x�P�T�WT�&h3��Y&�|(y�C�["���s[�l��O�S��G[��<T�R�C��bu�L5�T��9u2�2'�ԑ�T� C���.�vPx� ��%-2ʬ�Ĺ9�J4�̲�@*��Re��� /�Vl�����������h���8mQZP�'����x�*U<ϛd4�x��rA2�h���Ml�V��>]|z�L@ĝxh*Jc�:S'hͣ��G�B�2��L���4Ȩ�0'η�NՒ�h$��� ��D�K���\�vE�E���P<� #�á���%S����|`�6'M2j3?T��w㫨	L��9=�����[���t�[�e"��d} �CBq���z<�M��I<Ǒ��}��qw	;��q;:�lL<>���8NX�������~�kDqN� ֚�
��`)�gT�*,�bm݊2 
��� �G�*�4ђ�tV�̸#}���� �xn�.KcG)���Ő����XȜ#�<h������507&@�)mu�������+����.E2�<"��I�A���J�k�@�1����(���ZC	6�a��9�p	c��,f�*�˧^#J#:� ���]į_DW�����G�4��pe��a
?�0x�׮q�/E4r�iي�c���K`v��:��d��Tu�d��ߔ�R2+�%޵�K1��6�uT�&@�������V7ֹ�|�����U��Ah�1۞gnj�@{z�x6���,$���Fܻ�KV��6��xʟh˲�ɯ|�!b�8���&�4��9�K�A���0*X���E����"]�4%��������S1�>N��*@�*�����"��'�F�g�e@4.Sء&�x�u��h�Xe�	�<g���9�77�.�cm{��@��9�g4�٩Yf�ӄ����D�l����h=O{Ľ��}L���qY.ˎi��>SQ!V��f
k�8]C��M��,�7� ��g�D��{��&J����7�l��8U)H	��um���Ϸ�.���Vd?��`�Z�$��4heګ_GU�&@�G�쇷�|�'7?#�b0���״��r�����43�6���B��W+pLbO��+ �z���۾���P���b��.�eg*)|_�F� e�Xs�Ȝ%V8|��VZ�����FCq>6y�����1���G.UDy�THhb�,�$�T�~6@9{*�"ǨE�ͅl`Q����ў*���E�$�~�;��|i{���Ɋy�� �6̴��iM(S��ؘd4�x>�K��x-��M��0�w̞_���=ꮘL4=M*��C����_��X��\ȝ���Xǀ���*@�`	
e��X�N�L�� �}��M1 *(�_-�+�A�)��9��}RM!�Y	Q^}� �� ͋�d�����z��ǻ$~���h��nO3�l��fB:��s��������!]��4���5�t�T�5��,�X���YbfH�4��Ð �S� �����"���5����������:���$�h���B��ϖ�j�B.�Q���f�+Xhz4/Z�nm���|ĝ�� #7n/�Q_���)�ҚjP�����	`�I�yN��G�u�`�@60˞�;VyR��#!��	���yT�ݸJ/��"��R�z%��l������S�Hi0�g�R���x���
�jc�x�В[�/��)J@�&��)j�s��>���q4ύS������{7�Hv����1�e*�i��a��t{�FX#0>uc"�9��E�?O���;��&*�$�Sl�c��#��ը\VAmL}W9K��K��+�_T�*�G`.˰i�ͳ���|�r��\�	�G�v�$��+�]VZR�+��՜Sd�i���la�&���� �"7�p��!�;��yZ���cfj��/�N����|E��$&��M�H�l��� ����ǰT`���b(Jf�oajg0ӯ�M�;��4IT���*A��iK�dy�����Pz�d��	��z�Aa����y(�OP���7v�Rm�#�z���4�&@�P��q�竛k?]Z_a��A^�������>N�Ӝ�Z��o0Si�%�'?b7�I<Z8�H�c�w ��qE�L�7L9Rm�a@�(���<�n\�y�X!W�|c��>Ji��2H3kqJ� �{S7�
Q�@�F��x)�N�(�J�4{�P�6q�:��paTu��h��~����[]"�i��t]̯�q3���i�4�xs�2S~_�c�D�����$�.��Ɇ�H|����?�]>nL����h����`Q���v��	)�(V+<M5�pI���Q �z���GNG Z�!V�8�E�-R��ֿ��qxD�v����Π��u��NJ�&@�X4����bisQR�����o乤4tȴ_��}�F&�k �m�ؔ<�E�mvѤ���5�BSU��f���EҼ�V�����ZhC�|�8#N��B����6-9	�bކd�T���;�~�W���5v�F���g��+YhGD'@�Ê��0�Y�l�uqJ�K�����e.̝��Cּ�����$&�L�g�eiD��0yo__ƞ8��T�1����ED͐�U��5���Z	<�K��diV�/\���Z�����9���B<4���Ԫ>������*'Owp��zm���Jɲ0���Я�$�E��yD�Rē'�M~̘_8ÿ������(��F�6N��'��$�F(M��J�iܧ��R�K>|@`��Et�<�,��
��c���h�Ր���s�4!���ES�p�
�;�Ny���)�L7����<`�+V�:Lph.��m\���!J+�̃٘d4�ْ�Cv�=���i���V<s��c��U�jm�^� �AO�4'�3/6�D�h�4�@�Uxw��� `�
:�EW�Q��b�Xzü��bK�MQ2��ڌ,Nȝ+��Z�R>�&W�xX�I��]|=��E�����ci�B����A{�׏:�O�!�q#�;���aHJ>�x�7��T��j-�^�Px�Ǌ͓�ĳZ3����k�x-�}��q-�*̢j�P�<�6�U%0L,�+JbJA�{���֐[K�d�VJ��%4�\Uɨ��&��"�f�T���T�>�㓡\�l�Lo�+��M��mF������}���+����t� ��"��._z��/^��x�}: ��ĳ�4�!�Fg�xn�^�r�ݭ|�j@�2�u�ϓK�Ժki.��<�U�f��Q�`�e9���g>���*��n�w_%I1_#�	P�a\��4��,ʛ:�A`��<k������H\��R	@�Su ���S���z�
W.R5a�ˌ���$��h�M�$�5���dg��|��E�W��T΢���n�Y�A��,�W��R
���I��d�̍F_R�Aa	�T�Tϒ�i�n�ʬ�׭�1al�|�Ao{�,�x�Úۻ;�n���d2ϰfFT�i�ru�2���Q�A�=3�I<[�!���˨l��!K���Ԛ�x���&i�]��\
~����7_^,�0"�r��/5�29uR=�5S����
�tU��yĤ�-6�oG�	�<W�����!�aq�1x
�Qhm8w��{�ۜo��$���A]��k�x�@c� v��]*�9�*-0�TIs�gI&��
���WTB�v�A�y('�Y�����/��/i8e�����ukZ�E�k���0�/r6!�dY�s����	����g�l��q��$	"ϖ��G�����E�]z���4u*�`�7&��$�)Ј�����1J�R�qO�L�ʀ��:*h�L'�O���ܑY��+��G��D����8��o���f4�uu@��䪎�Mr�$W5,�H���+����4�G]q.��6��M�|<�B�l���$�i��g�_Wj?^aP���\��̅���:e�yh5a�M�Y�Z'�z��y.�r�}���OPáq���/�k��*8gnDq~-I-NiDR3�.�3J`8����xU80�����*,��U5�	�l�@Ѭ��2��ȳ�:�zgޫ%�_�E�!C���͝�0�2)�fOy�~d�P�a�s�����oru�"M�JEyx����$���μ�	�K��(�'W �[x���J���#�ܟ&YNjN��pf��{�4ˉ��P� �W�4[�p*��V�PBu�rB/"M�ȵF�4h�����D�ν'�<\a�'���8�Fm(=ֵR7��Z+��(��6��ԁ癉�IdSr�c:3�H�)�Ts��ϼ����ϙ�,!zA��+^%�I���u�'D�\2@�dP�%��)*�K��<�y�I����,'w�FA�Z�
DqJb�1����78���t�ʙ9i*'Ǘ:'rh�3�	��R��H].Q���첽�������B��:�Z�� Z��Fk�6T+Z�&�ss�L��n�0�k�����^}�� �$yF.v���,V6i���ko�ͫ�1����Bjf�x>� شy��3˃��j��GTQmP-�J�	�$%)�MxTB_k�$%���w�.� �+��P�Z�F�!Z� �=d7��*B�Q� �^�ҙ �9�<�q8�Eo�'r)�<�����b}c���e��"E���@Sl�{@��@S�U�jMqv�3s�N�P����_�]mR+?���}:Au��8d݊#q9VJ��n㢨֛��.�ƅ�ym�m�FEy���F?'1�'��s��;(7;>�� h�MG�<�,%�2��gJ)�����h�pYN�f䢊��L�K�LJ1�ƑS��Қ#��"Y�)ʼ�@Sn�Y��x����g7o��矲�v�Ⱥl�=�,!��<�9w�DD����K>
�hL�,� 0��P����Y�q�-.,�����ܵJ��g����aX��9�-�N��+ř��������kL�-�ڣ�xb_�@�Tj�xg)�1tQJ% wč�w��aUo��*N<��e��:,��C�{���fy���Ta��+Z:s�'��_�矸��R�9��Q	cT�'���Π'۝]zр��.�[�,������e�@%8�.,�xu�}yN(U9��
%
����1���|q�S����Mϭ���1?7O-��Y���^�J��{P����增޺k.���{W�㭅7��L����|�����9�!F
�1��2uDF��J�dV1�R�܍�n�����g
!M��E��b��<�ҙ�ҷ�P��
N�����[|���ֱ�v���zQ�F��#���kܸۛ�)�[�,m�ru�$O�J��o�n]�8+W9e/H!�pb�d�x;bm}O4�r��%޸r�w�;�O���T��g���7�_�ʜ�u)y��I��L�������3or�q�� �AmL�̓x�z�H�h�h���!M�
* �a0LI�.]V
�Y5���9G�fd��ux�ׁ��8��B!`�G��B�<v���#��:��d4�CpJ�[����?����C'�3�#��8-Xm#ǀ̣x���d�%VBfr�h��v������+��z�W�^�ٙ��Ϧ*M�Nӿy�7���9�����x�wy{�*jsL��	T1C0��I�\T����R������c�Fy>x!�i��_Hj��=C5�
Y��ۜ��S�,�P��(�p�,��'���4�x��^��F)PZo�0�oV�o���wpF��23e�[��@6.�a�Ú��Q���������;l�v������˼~��+�?	��/O�?��Y��6��N���k���ŷ8ߘgƫ�,\f�ԍ����h���!`d����4��qj����*�h��4��x�$ɉӔ�@�&�K�.���T�UH6�uN�F�<�ڬ�:�b�h�R����.���?b�WC��l��a!�c�lʣ���?_����ɔ��]e��í;���k�>P\X8���������0�5g���o�����q��H�T��	�jLh���I<����Z�R�:roT�P�sBo3H�)�S�ތ�yi��	V
��t�k�5H�S,���/�ߧ�=����QyI+hU\�=�ř��o���b%=x�ɓ��U ]��d.�:G��\_�I��7�]፳��z撴k��O]�G)M�����+\{�]ޙ���4ӦJ�@�k���$^ 6PQ*;��.���Z�4#�B*�XJa�&|�VdiN��d֍�A2�h���"E�Z��T��JvY'x ���*���@�x12�nj~�����_dsg�O�E]�	e��7�i)�#�Q
��H�z�,������NwO{\Z8'�Zc���פ�&y���A�����y����xg�*��gi�SU��AmL��'��W���C��2;Ja�,MI���n�1��G�(q$qB�su��L�p.4�GN�VUɨfg��@c�w]���%Ӡ�UMp�W�!ò��L<�p�)��)�=������֤(�Y�pJq��F����=>x���[�]�h��Aߐ�/��Ɠ��1aX�׾�7��ǹ�"sa�U�b�D�l/
�,�sl�=R�%�2�*!s2�U|�Z5$4�4����1�L@�hҲS���8)'�O��,���� ��8D��j`Ӡn��Lk�wϿ�������pg���SB��}2��(A�f�X�fDI�x�J��Յ���Z3?A�g<�A_�'��m��9�97{�o�v���\����T@U|�:�o�,�I<?�3W^?���R��ZKf-N�=B�P����4�X�Ot�� ���>�b��a��9�8"�RPŕ�^,v7����ׯ,\������K��%G8���e$�R2�!v1�qFv�:۝]�O��h7ۿ M`<��:�񿂩�:P��+^烫��+ߠn*T�O���x s�xa�Q�pc���ԇF�"А�9i��Α�&��IJ,"�(���6����c���ދu�)lh��(O���W�!���_��q�4Pr,m\���I��F�~]��[%t�ww�����(��r�5��*��0��@I�8fI���)�����!�/]���+�>}��S�{��+�C��A��Ɠ*!�S���d�M��e:?��|d%�3����3(q�qB���y27s*�j����i��iMދv����B���K4�M��!Y�����ڬ��9�qy��؟P|<��Hl�V�����""��
�i/��r��xPS8�<���ׂ�R�xL5���o_�ļצ�a��_L�C�|/&}KrEi|��(]]�k����$^0W������U+x��rK����-6O�&B���O�e&���{�{Q�yj��<�T0���?��l��K:�]�<9^�F8�����F�U�-X�q��Jz/O������wh4�L��H�k�	�PӍ3���OM�L��,L�1U��wY&r�\IK�n�J�tI��0��1&�C�� �G��.�$�;]M�S��՞vh�&\��&�(�|Ġ�������U�Q�h��/Fk.O�%�d������di�>I6Ĺ|/�8�W���̔�%rC��\��)�J�ũY�j���[+k�<E~���0�fM_Ѯ�LW4� j*�h�*9���t1�+R��J���@��B��6�}�w 蠂޺6���!���eJj���6Y��xza��Ce�?�)@+E�y��1�4�I��d�l��<��^\�7Ca���7A)��Pڼ�V΅8�B���S�!��]��nQ�$Èͮ��RəKi��1��&�,��J\@3��Bl��^��T����y�Psva��B'hӵ
S�*�Z���6s�&M_Qӎ������P p~����8]f1Ń�p� ;e�\���~� ��i�f��ۨ����:* �5�n<̛b�x�� ����G(s��K�����Qd�%I�b�& s��y9?���J�9!	P
��э�����B(MKW�|��|���,�,���[�_����A�Qǥ�G�P�y�@�R���r��qog�_���\xm���ϕ�)�hW��ڡ�nM�KS:�9�C�d���c�aDcdo T!�)��b$K������5TZ[%J��)��Au��:���ו��:��fOi�{>��O/�[0<:0(O�e�,��R�kN��S��b<����#)�5����9�4!���t�!Δ�VZ��U�w�:{����Z�z�F��w7�;�|D8���R/�4Ý��d�,�X�\�X�Vxc�NEL�<Z���-5�Ps��y��K�����#{&)���:`>��!��� ��ظM.��.��3�`
��C�{e�ɢ���Z;C�H=�<M���u� �H<_��O����#.%h8q�&F�Y�r �ȳb_�
%�W��3�sfv������w���|�[��2���(y�ʓ@�d��C+!00��0���z�H���	�RQ	ɩڔ������dNꀐ�� ��ߵ�m+8�kcl3H{z�Tg�4�Qk�ue*�C�W���$���N+����<ԈW�����DѰ��( <ھfђ@� Oʌ���9�n�8�u��/��;�����J�'&hPB��M�e6hsg�>+��lu7IҘ�f�F+��	��Gz��!�����{�����;�,*�'��|�	%#�Oܣ�N?���t�,,�B!�e��8�%�Kl;��C�<CP���l&�5Z��'�a��|Xx��W�h�Y�,�:�773a��kJR�D�D���hDJJ�_�07^���!	h�)�^��^#�u�=�\����_���Ϲq�3v��>�Kq.���	���/�҂o��*��Z|��4���|�~��I�[xۉ`�~�A�V�9��[pE}��']�C�n�VA��x�y(��Sʻ1�I|-�=0>�W��Z�'��� @UBr�,6/�5�I�����%��$.��N𢱮 �j�NT�Ý��ZY,�W��C�}ź�j�5���4o_z�~>d;�pw�w��t��Ȋ򄲚�l�^�b��j�ƅ3��Cj�/��z�\Ol��ǢD���q�^���%�SJq�����Yl�0��$�Z�u���u/l�
����V��ĩ�T���MV��cz�b3\2��0Lk����yz�E\V����QX�n�K���h���/;����B�jÀ2&�_l̬��m.p���N��|k�3�Y���ʒcɰ��A��,y�!b�p�H�Y�����{>��S����g��Y�38�LJ��h�5��wyf:�;�s���>�P@T�h\JY�,*��2D�(o��ZMH�x��9@T�\�Ae��S1!v�͞�	ٰG交����i��ϸr��{����ADe4�����s4�gc�6B�Qj=,YV���ٳS|s���H�IJL����X����8�$���e	y��$Q�"����0��j�i��sm�/%��� ٢�4]���	%%t���W���^�<�!ټP�.�6O�v{(���sL�C��r(IO��$��"�$��r�!y`�z�}�C�|�4���J)�9��SW5D
v���q����pq��4#�-��)j���4�՟Amh��y�F�̋��7��T,	9�d\J]ט�͖�9I��ۼ�n���>�xxƣZ1TBCXQT�a�KS̀��Ss*.)����|]�'��
B�F,ũ���`۠��6�R��7��d�fO�O�G{M��Yr\�+׾������	М~v�q	�Eh���Ǔ�E���������Wh�AO��GG���h<����S1��Zg�����48�u����m��j�65ק�"*.&��8�|=Kj�=TZސ)y"���>Ƽ�R
텓^�$�@x�N��H��D+�����t������$Fr��� ���ѐ��nX8<v:�nҜ�@�=�jf4۔M����P{��}�r9�Q����!.��y�j���m�>�$��cN��剾���P0�@�j�t�ːJ;�6ݚW�l(5a�M�+*j�Q^��9�:��VX:[�$h�G�F�Qʝ��_m��������!Z4�
�����D�p4G1Պ�P))���Nɺ�u���-�D�p.����S�~�q=|���1�"���NT�T�ĥ���sCl:$uQ5�n��a/����R�ƫ �i�%����<�0˲?M�d!I�,#�s�,+u[kɲ�J�B�Z�Z�R�T��z�Z�� 6N3�|x��+z+�UQ&�?TY]�Ő`l��@U��' ������ �	�>Ç��I�N��h6�b�&�`4�1դU���J����<���l�`{�ޣ��`��%S�yi�ر{^Y���\r�l��S�?���"��<A}�P�{i�9G��?��������~���]������bgg�^�G��c0(��(������ٳ\�x��/������̵3gάA0I��P�u��te|��!B�9�uW�F���W'fg'�Τ��|��GT������}oHP?Gk�x��O����:��p�l���x�NԽO�_B�;x ���}�� ��{�iD�]c�/���_�ÄSס��v���T���y���Ϣ("MS�8f8������:���������qL�$���,ˈ���m�߿ύ7���T�U.]��k��&��sss?��j�0���su���R�A�j���'��9�Qʡ$��)�hc��L�hG�KQy����-���Kg��/n.q�ڷ�]x�o���	�<FK��Pf.Ȑd��`�&:]�w�r��%5%���s�В�I�l�I�mc���О�k�()��_͹B��9G��&I��Q-�q<��`0�L��>;;;ܽ{�/�����z��#�����2�K�.���$	o����V�ׯ�ax�U+挬ƽ�!��Ʀ!���:�3�#)�*�y�h����1�	����\��=|�HC�h���jO��n/���m���<��W�E�b4O`G�p�.��!�
��b��	Z�J��T9g��x�y.D��8�`��4�ޠR_t���y�$I��`𓭭-nݺ����Y[[cwww@Y�E���4M������Qq��]�y����o���~���˗����������9l��S; E� �l$����� �w0���8]�R�a&$F��%Z2<�Ǹ>��(���D�}N)�B��f9q�1L,��<�sb��/���M��+�96�I��xϮ�^i�d��*�k
�!�,��!Y�!1	�v	�Qf��|��k-;;;�����۷��h�?��>�}�[[[���q��(���6Ǖ��a7ʠ677���t�]�$����믿�g�Z�߫WF�|�&D�Mğ��.�41��X���v1�r�@g8���5kH0�G�=<��'�r/��'3�in���E���w�azv� ��%�'�Xy1�"�*[�Q�B��wg(�b�]��ul��	L����O��:����ߺu�����3��?��(: cK��qH�v�?������gyy��wﲴ�Ŀ����Ϫ��@�0�����4��G��
Jr�J����x2��M���X��jM6�����v�|��'E��Ae8�lI�q��&^0�?�����"GOBM�Q�e@>�g�z���x����b��-��Գ)$k��w<�I�D��J��c	�M�_�0{�>�D�$8���߸q㧿��o�y�&7o�$ID�،�Im���,��Ðj��R���]�,CD���෿�-�z���G����� ����Q��W;�؄(��e��I���.X�����MJ�d4����d���!�t�n�  ?ԲY0c�'��X��:��m��	�<1��t=K:��66�ŷ���>ц=�z�AF�
���3G�^���q��<���T@QN3_�)9M��vww�߿���������Y]]���?4�x�r�h�TJ�yA��e�}�PR��5A�gj�$��O?M���/�`8R�ոz��Z�V��i�mxITP5Le�E(o���358<����q����xzjl��'|uz6
���(��>������0�%�I%��@1��x��̞��@ub�6&@��i|."�`�d��r�R�EJ'�I�<�iK����-\lI�-����eZso`�Jդ!7_�lss��G}�����[�n�����M��fZk|ߧ�n3;;�ŋ���gjj
���}�0	�� ����eVVV�v�z7�����?�ʕ+�������+�C����&�ï̠d�Ա5
���w�Y���ZT�)2��j�k��z���Es�!�� �]t�M(���N����=�w~�ν�Э1`�/5O2���P�%H��ƫ�d#}4��z��7x�%2�����$���9�p�E�*(S�WgZeYF�ד_�������-�����t:@���=K{C�Z%C�0O��j�Rt����@j��z���Y��&�Z���_g�Ak=f���� 3.�"n޼������j�h�Z�a��/?M�J�+���-\Z�e~�1� ��
�uqvɪ`�@�S�>�ٗ��0mOж��;�|�:x2,H *?f+x�����]�o�|����Z��<|M��Q�&�dIWP�*���RM��8a)��+��1b�lh�f1�����T�gQ�����'b=���WWW��/~�/�K��!ι�[�����?�!333��mZ�333���077G�R!Cj���N�c� t�Ν;�{}�~�mΟ?���j �� ��5Q~�X����*9Gp���>6�$�
/t�{X�R��+�6��\p�adX�L����\��k9� �5����.��~�8O�q���2����l@����(60ʌf��Ë=���O_�QW8�Y������ˆH�8]�t��~�v��
��ʶ�~����?��q���AY6��!�f�V�5�D����T*���q�eT�c<��c�(v3u���˦�!B��gh�6�t�����^�͛�8�<�f�O}���We�Z���"�p�A�F�Oc�9�}�(�@v0��� � `@G8>q�ݦSY����b�R\�A�FŭH���>2���EB�/m���I{�2��[�c��%�J��8��6�G�Il�'���4��Ie_�3�QJf��s��-�uX��pN'ş��<�1
�5�o�<���k'���-�#�H�Ȁ<�a�]R�C�>.��j�	�(��<=3-�s�(����/�K666�������A?�X��癝�ejj�V�E��$�q_��lB=���������
������^���*�	qs��-.^�������_����(`�itenc�����Y�E�MPX<"���U-JhZ�a�u?�^{Q@FP���Py�o����G�G2��}G�����AlYY��k�ѿ�1��C���/T'�|L�����#O���M*yO�c%0^�6=c�O�-6)e�UQ�J��A?�7�b�Ԓe��
Q��,4��O��3=ݠ��VR2]�x?UJ@�C�#��4w��S���������־��* ��B?\�&���߹s��;w�L��G������u��4�Mi��4j��e����]8���}���y�W��{�ޑJ�o���.�e�5^)�(o���y<q��n��=|�A��]*G�virE�:�TpY��N3),
_pβ&R����x���"t;��-G3��[��
 
�2��F����k�_g��xaF�F)@jң��(�Φ�%C����#D�S�νE'e�bY.$���f�$���3���(v��8J��$'�,��Ibq��i40�����nW����	���W=B_�3����*�08�#6%�%��6=�_�ǫ̡te��%5akk����_�7n�8�]vP�f]��>���8�X__�Z�2;;˙3g�����lR�T���h���}o�z$�U���6�z�H�rb���a}}��������ꃓ�/g�0�~�!�e\��S�BR��5�ds�1$�m�2��\��YЂ#�"j$�)�DW�+o��z�R�v��u��-�|��mRq����6�A�����#Qg����_r���*m��ՁC�$�yl���6&l��Ħŉ�9̻ԑ���(�VpVȭ�e�f� ��#�0v��^����>[[	����B&B�S
Q`�ߡ�<B�3m�7�6x��6o\���|��f��)�����ꮼ�-Z2����.I��M/㚯`�)���ي�Kh%��W�Wܺu둯�`0`0p���q�s��E�z�-�\�¹s瘚�"�������aL�C����l4��jG�f;D�����l���~^�Tԫ!M��P)�U��`�<^%ɷ����}��#	!�MP6��Y����MD�� ��`�����j?���a5u�(��%�|� [�斩��D%Q��uۥ�D�[�Cn|��k���?��0^���n�9�[��ۼǰ����0$�e6���.�]+
� Is�8����>duyH��3��VH2G�;�\�rG�Y�Ü�0#NY�)re�1X<,�"���d2<�X��=����>k�)���;m޸����Y�U�oܾk���Eύ�i���C�$��nJ{��(�.(�m���Sa&�c�,{d��Q����ׯ_�Ν;�j5*�
�?�˗_cvv���~�c�5�14[-j�ھ;�8}������ﳸ������æ/��d��1ui-\e'����7�m�NUPD�&��H�b%	��F�#�L!��[�����A@?/�q�u(),��B�÷kT�U�$������̢�(��9Ef�}���ۻ��������L�ʻq��hN#��ȣM�h	�o�U���Ǐb���$u�9�nF�Ď(�D1����!���t:Qd2����ʾֽ���U	*>N�XŰ�`)�)�KD�Z�휍�`i�0���eluോmΟ���+o���}2֪��!����.[�;�����yD�]Y�h�B�Zgjj����_���?��ܔ��U�8>@e~`F��g8E���c����"t:]Μ9C��dzz���T��<����R���?�8NX__d{�����$��� a�
^�-��:v��\K���h\Y��2�)��f�5��R>Jy�7c���}�:Q==G��b6�v��6�ۤ"�RИ9V�D��F�A���O��`m��|�+o��R��G7� �)� ��Y�-c�����<��QS���v{1�����n���;!��1�ZG����&�n�.R��c�k5j�j�e9A�YL�+�W^0%M�ǉ�U)�Fp���/zܼ?`���W��*�Sx�(%�\��y�ֲ�����;��d������#q!)r*�ۋ\��?��������7�|s��/�����e&<
�쟷�׬���3���i.]�����=����#
���� �^f��L�4eg{��0:�Oh?�d΋WF�Ӟy�w�;�o����[��X$�
�RHpX�x�]�J�<�0pBf4��h����:�UO��i*�:��px�(7���g�	�:U�$��'�>vكY�^E�X���������P�����o2w��#�?�9��u��~�wH�kxnCs��z~�f"����;w:��F,�D�_��;�I0��B�I}h|C#�M�W&��1�T�w��4P�G����PQL5V�q*�*�qI���1���UD���9�[�3E�e��툻��t�9ݞe����9dum�n/�Y���Ȩ����3��!_|��������K��SJ;��<�I�d�Q��9KKK4�MΜ9Õ+W�=��M_���s���z�Б$1����p��]Y]]ekk�n��s�`���s��^{�55�y/Wv(��%�U9�{T|Kl���g4a��ˏ����ђ���K�*e��WC{5D�!
L��:xr ���:���R�%��Ҵ�_>zTd�
�T��H�P���4 uܹ��'��������?���9�g���h� ���<�E���n��|~��xÝ�Բ����g����[ae5bk'#sB�"ӊ����|x�L�!�
u2�[Ph]��Ge� Ɣ�4M���6}���ڐ�R��2��8����ɸ�e���?VYZ����e���,�rkP%8j�8f������K`l�|zYzN�?�/���U666�裏8s�׮]��l�l����Ч��4�ߩ��'���w��M����?��͛,--a��Z���[o����v�-�V�%s��B<��r��7e�rﳿfw�
FQ��w�X�^?0�P��"X�����3�n�S/����������/)�T�Û��ؗ�.�v!�c���
�Td�@�e	��f��n�ǟ�qw�Omz���������)F�]
uG������x�M��l��U)�m��=�M��7�XY�w���'�z�]0���U��b�	K�Z��5Vu�E]=�j�q�]� �����O�������y���KK���F�R��'�t3��Ww�҈���n���n|�ŗwz�l�ǖ(��r�E㔇�/I	~���`p�`�q��g�t�s�i���y����͛o�ŕ+W����V�I'=P:+��6z�"BYZ��p��׿���.��`ܗ2������y������o��zV��<I����>��q�7\���x�B�3s��\N(�Y�J�C����'ѳ$zg�Di�G����= S�����.�� ��n%i��$�c���R��k�X_��ۛ,oD̞�������}��j��rv��T�'@sܥ�d=K�t���-�B����h�O
fX�Xn���ɧ�|tc�;k)�������WR4��i?.�=@�>y��$��*a���{�AH%�2+��Q�V���x�G�Vc~~�n�������١��'B�I�g�{T|�t+d{'�֝�~�am3ahUY3 ����Lɬ3%IS������9
�F��Y�� 0���p��9Ξ9��3x���:��aH��"��#��<��� ^�#�������kc��.tE�pN���0A�ߧ3�Ũ�V���ǔ��$�="t)�*R�!�*�u�����_d6ʠƃ��(3�^�}2tJYf�n��,�ܞ}�K���-�BUVe�T �qv6*	>��y0H������[�]0s�]޼�Ox����A��}c��<6��ydH�2�����R({����T$I��֐��n������N0��ֺ�60�ꮔ#����fggi��LOM13=C�Z+��$��A������J�R��Q�I�2�z�����;1�n��NBl�2U%�F.�cy7r�����<LG9qfYF���w����>����������BWku���RT�UΜ9s���a���  ���lnn����8���Z����3?/G�h�z�΂81*��g�;[�o���<�+(�'�N�4���hb5�)D�*@� t�6>J�h]�oTA�wx8�K�s�GL	z$o�r��
��8.EK�"#�]B6���<��rⱱ�����-n��a�&���?����>�ҵ����Ikn4Gm".]�x�ܥ�-|:xxn���S�`����>���6�em�3���J9hF�fK��?(�9�a��G����X,2���X42�_j}�h�8��a�j��QuG=!CJ�n���c���W������9y"�0O���&c��������ڜ˗/s��y��g�]��{�l6�z�*Q4dwwg\�xXƶ�F��\Q�e?�T*��Ő�|L?�k�̞�N���9�wCgo&Ɠ��m '�b��<pX�҅d�SEI�)�\�Ȩ#�	T,7�J�$�0n�'�����[J�8��KAZ�'��s��>�7S�d|�����fi+�������O���w�(U�r�$��
�f�G��Tr�*��2���cS�,�wbn~��W�c�����=�*�L�+<SlU+c����n�i��cu�j�����v�J������G��u��@밿
(2��� ʒ��� x�<��[��_X�)���D�!&��6J)�s}���kk�lo_#�"^����;�}�Ө׹x�"w���댝P?������(�֟e���~�P~xY��TfY��g��@KAT��T��Ӡ���~���,�V6N�d�	j
�gp�>^;Z�Jad�'=|�-d�e�ϰ�=Q���l��%٩�Z#ɩ~?fc��ﮯ��e�ξ�{�s���N�LU��N'@��hƂ�$O;�v���� =/�&��ν!���F9C[!�]z���a),�j����<�]��ŋ9{�,a���6���G��ʏ���#79@�T� ���?��<X�� �X\	������y��Y�ZE"�JAV�BP�(�r#x<��{�<���s��u677�����|�K�.h(a���Ը�����%��׏���jQ������擾~�TT�~��3��/�>������^=�ٳ��k��$��L��X������%'�{AN	��U*��U��v"R�]}��Ǘ����˰T#9lC"�3΄�S�N���n��߯��߮��������_9s�Mt8�ҡڃ5�'$�$�&���v��Y (�H2����w��2!Ke_mL�,@Xk����ݱ�ȴ��h��x!c�!���  y�G�R�~M; d����^��n5�p&d~J�����n��N��Z����:�#�|'}��9vwwIӌ0�E�^�휞�CL��%ШC,4y����[����|�[��������y��z�K!Uc<��am������.�n��Uַ�9wv���:�fX����V�@O���p�B5yDEV1v_�Q���偪�*G�#.�����|r6#N�sas���j���{ll9�z����o��\~�[��6�@��&@���3�.��F�����`�lu��"n�DDV�'��݈���p���2�1�v�7�|�+W�p��efff1M�iruN�Y�C�7V9>n��2c)��ո̤��E��qfa��W.��^�ݫ��VqJsUn����ϖ�կor5!�5�{� �9�X.��!}�K���y�&�G�{�a�++�[!J��V?zo�H"��1��n�Z|�����?dqq�g_�GJ8�\�%��{����>/ߪ1����������;������y���ʊv�RO�.�h�kq�H�d}�;&�^�������0�w2�-�0�r>�l���v����k׾�������'�Gο�.P=���h��l���Wq�>�pzڱ���/v���DV��W��<ڢLӔN��������Z�N����ٳ��~S/���foL��j}�~���vocQ
}@ǹ�4�*&�ϝ������Ѭ���ͩ�mBU �Qu.,hj��\�p�/�u���&_�^bc�[��<8��(��_�����,�_�W������ηi�Z���i��Z��i�����7��.^�����ج��<���XXX��0����ϾLv��X�kqd�ooZj�3�zK>޽��'�y��E϶B�*kUnl
�h.On,o�$ǜ������}��G��}�~C�9z�!_��Ⓩ������|���/��ξv��%Ȍ�i�lL���<��W��
ڮc�Ȟ*�洷����?�f���������]�<��3++�(��{y���\�r��p@%�����T��"#yȆ,�D��O�դ�nEQ�a�_(��!��]hq�����;�83��0$�O����@�sf�ڍ:ϷX���j��׈�����c�">eBJ��$IB�%�CZ�&�/_��n��f#}��@c���l��|������Y��殷��oLV�h��N�ʭ5�$dΛC������U��6�T�4B�FHX�}��Չ�7����5VG,]�R�%�r�wr�v6�z,/G�n�ڳ\z���'�����Pi�W%�� ��U�H�>����d��B8S?%�9���`�as3�O{tb��Z��y��c��S.ks��.�~�)w���W���y>�������+W�P�׏a���Y|NJ�h4h�۬��<�^a������w�����Tc@Um��-� ĥZ��(��� ��<Z�:�!�]��5���>'ѧ��<��1�{�6���7�����G�R �Q�BU�}�7�|�k׮���y�yލ��r��ie|�y<�s/��謯�����`�[��-`��������l�p*�����3�5��P��ׯ��p�hE�lm������G��b��������`��L/\�ќ��M�n�� g��a��q�<ޠ�v����p�:1�QGP-Q��Z2�RN��G�h�A�����h8�@��٦^��"Ϟ=����jϘ�U�a���G�@�j�8����bL�*��F���,L����O�,mZ���XgY�. 'ő`|�ex��E��c��D�M��!�_�����S��������{�gXY])z6�=Fd�%���2�����i��Q�;�2�u���s��]�67Q�;�lJ�z4���#�l�|H�c��.�NB{���t���
�f�j��O���+q�u���۞�t�ga�7`y���F����$����xg�u���\��͙sTjmP�507�n�� �ؼˠs��w�ocTC��u����q��(��$qF^J�[�RA���!GI�sD�9G��ᗿ�%�J�V���C���l��hr��RJQ�@s�D�hk혝�q흋��Մj�><�Mft��t�824m<�}�,�k�߯0�$�`���������Νۤi6.�u�Ͳl,Sc�}�̲㲿Ǒ�9�I�q\��ߣ�Uds�v�Q�B�iΣ��j��N�csi�/?_'l�̝or��3,��0�|��v���3Ѿ��!����03�#K��F������YZ�F���?�������Ds�&l �B=ݭ���z�h7����W������ u�D��҂������J��.��#R4��Gz]���oXZZb~~��s��efffʲ�ɿ��h�j� ��g�c��hT8�8śW�2���E��I'�F�d<��FM��X%F�oG�����lv49!�s��Ii��N�ݽ{�˗/˅�~���e�=j��_;����Iӝ�4���{w�V���3Bɩ8�R��!tUՠz���~��b[Q����em�:�v��l�3�-����=rf󨢡��$q�N'fc{��j�ͭ�ݎ��Z��7�����%ꭳ,^����y�S��~�ճp	�^���h���;�|��3� �G�:�7��� q�4�z�����{���������}.]�ę3gh4Z�����W�T��ju�6�o2��*G��1ծ0?S���1K��|-e�����)ͪ��*;;���>�sJ]�u?��Z�����ۜ;wn�xܬ�p��(�y�y����|�����D��A��xb�D0�<K��W�@<m�:�,��޹yv%a�� �PD6�	~G�������uUE6� ��S��=�Pe�#�Ji��
s�<�X+�V�2H��h��&��R6�s�}�0��85�ܥ˼}�,�}���y�J�W�y
��	���`ף�Ý/1�*�h�O]�Y�(���G$H��ÇN���pK���pȝ;wx��wy�wx�����e_f���<��
����P_0$�#;�U�k�0��C��:+�>_���q��R��Q]>����4%MSDd�8m��0 9�
�Qfd�ļѣ�p
٤�[�m��[Y��ݡ��bLXʃI��(S���^��H��7h�y����k���x�Kgs���mv7�������;�@��A������2;7Eh�F�0J))9D�Q�z:�.Q�2&�)�aN�����2�d��=_cfa�������f�/r��Uf��m<��65��>����L�G2�%�"�F:��:�{<7d_	�Q��S��۳<Fy'ϋ�W�$ܼy�8N��?���E���X6倈g��:fJY��h��M~W�<��+���f��ƕ6w�ש���ˋ/�(�?_;�ߏ�w��� O�T���A9������_"�.^���a�X5>��/����+oR��ǫM�À�ڦޘ�Z��5s��s��Z�&��ְiJI��z�D�v M�D�.�p�� �,wd��*V,�s(�
�:�V��j0�M6	�u��&�v�Fk�Fs�Fs�F{�l��@�8a�n4_w6#1Y�Mo�6.ZE�]���L��p�1_H��_�rPXoL�,AE��9�Y��bɨ,//������&o����.�ϟgff��ǔ��}|��
L�O4TJp��^
9����>��~MN�����sf�B-4D�Z��Ց�� 2#G9;��R���W��y�y����Cl�^we��/o��}q��k֕&7�`~�����oM�L*P(��:\oL7hL���ʻ9Φdр���[�ln,���B����p��������#�r�� ��Z�Po5�7�7f�7�i�瘚^������-К�F���`۬_}�ycTz�LOF,�D$��W�w��ò�l�:[�Ϟ���L�u��SG8n*�����N�Y����F�w�|�o�����T*�R�Ӕ���g�����Y D�6�:{smr��?ϢE��B�Tۧ�(rH/K8���zDd�Q�\_(�n*������d0��l����POb��u��6�j=��w�"���/��l0���J�q�~�E˛�Һ�ܹwȲ��#��X�������S�x5���y!�W��k� �~�Ҧ��k^��XIO��d��c�X��G��u��]Tz���df��9��z���
��z��9��x���2�lllR	C�$����=s�����c��������bq�H3G���9 �yt~Sd'5�(�E�5��B��!t�p��>?��(��}��m��0�W�`NP�R�3���woI�����آl�*��d�:�����c�gQa�'J�4���J{xT�<��0��!5b��E�kd��)��Z^��K4Y�<�o���%��{�j�T�:��a�s�,��~-Zk���������2��ɜ�|���ܻ���E~��0=33����fkk�^�����M�B�	NO�?��7ʐ�d�r��4��:��t���J��`�!�湹9fff�Z�8��q2�c�f�ǀ��i� ��|�LI!t7����W��}Z6��
��:�^/
�R�r���yT�����8�|twT�ُR�̓[/�dC|�.K`�(�=��g��x/W��h$K�J��\c�� l��7�l�0j_��� ���eR�����CS��J��<ǧ�,����8�����s���{�j��k�_���auu�h�[g���z�都H+����wg��|���-�q�C���R�̈�w��EΟ?�1�3��#~��)�g^)���2�2cg�}z+˴�]�����Ѫd����թ^�L0;�2����H��hn�mn������|��F�E\&�`�hg������^&Ov���0�'��?���924;J24"���Y*$�}W.�p�}~|D�,������g����K�Z-L�Ν���{G{ӈ!�5���J[�e�{`�NO5��Ms��&��;d�C���>O>-���T�U���W�2��������,�G����ɫ_�{�\n�}�wwIw�0qD���4IR� =զr�~{��6��r �+47��b����,}Jw�c�p�F����FPo/ƨ�dF����:�n'b}���{����#W2�N�g�R���ؿyEѐ�����k�|�-������jG�Ǝ8u���<�w�X��:�>+,��s�\�յ6�;�${�^�/N�|�^�333C����q�6�yXi�a`sTF_?��I�1G��Q���{�9��PV>��ݛ7��9��MZ�uZ�U��RXc�/,R?ozU	Ou�P�}	KM��]�2=�:2�n��Xf��9�Η���"&��W�Z%@v��ǳ}EūsVֺt���P�t"�6�,�YZ����:��>x(�y��9�o�&�2<�cmmm�{o�Q(m�)u����zq��Oc	L���mvv�ܻ�J��ȓ��H!'3>������o�}@
h?���5|U�9T濮���'1�w�0\^"tyY2�C����U�ƣ}�<��K�ze�kJM2�W�t�ʞ�Ke�����M6����Qs�T�����Ѐ�sP�BtQ��,�ln�D��߮���.˫YVj������P�粨^�,4�cn޼ɗ_~Y0�P�����P�����Gy�'����~4�]h�9�~^g������R2n�#���1��-.\�����m�������<������ �(�y���$VWI76��Bj��i޷n���V)/���.^B<A@�!L��Ek��%ve��Ag�S�͛����G�O,�(Lh0�(���'�&�wno��'[|v���f�Nb�VW��34>�FՁ�s�:{�i�Z;���?0���3�f�F���*SA�jR���T�2��Y���6+l쬣p�81�5��S����z�7�|�o��LMM��(+���~�i3��JgO3ҝm����t:iJ e_F���r��٦q�"��YTRP���{&�d��{Q�e�rl6���:�+_2\��;4�>i�խ�h���� �G�c}�������7>�����X*�\08,>���~�ʋ���;��-@��3��P��1�<��U�gK��1�
x��o��_��M&��).�^��YF��୷���7������ع�Cd�'2��B���<��q�����έ[����F�f{Ia��?=C�����FK)]����W2�G���t ��e:�7�]�� Y��zTdPb	Z)0�(�!�}�Y�gFc���n��VB�;B�9����b�5y_��q'���C�2��)��=���D'9��(�}���9,���?����~�z��808����9����׼��;P=��~`F�rlavf�i��Ha�r��~�S�]jRP���}^DUԴ��p��{��gP�{�#&@�h��<�G;k�.}F�yp��.�1�6(��c|�.��JM ?�@�Gb!�����)�cNH���?��`s|�3�i7|���=&�iE��}J��,� �ҢiΠ�._,��O�M��e�öڧk���7�����>׮]caa�g�u�<	d��iiΏ
,�ͬN�8K���~����C����&�L,�A1�������&�����R��	���@#��z�ۦ�q��{��eZ��!œt���>���S�2�㖫pʀ_<�R� ��c�^,aȃb�
K�	�uf��m����g
�>N#Ǔ>��Z����4�����9N��6;=��te�C�����S��1T�U�������?�ҥKR�V��:c��p
`X���$pNMQ~D�H���kk���s�b	�r����sJ�����<��,��@��_N�����`����M��}Jo�sL�E(=B���ǲZ��p,U�9��a<d�p��yv��v��^���e�߀�䜍�^�y�Rܔ
G`s�5��<e�Дj�_����_����|���[$��U�|��]��_&����?-k9�
a�B+��k�y������o�Ay��}���2���F �U�g��)� ֲ��z������b��a��ɵF���033���\��f4R��ǽzk_�_��l�U�!�Oґ�o��h�|W��/���g[�ll��o��Dq��0�a�Z�B�k�]���~��d�� ����@ILD��>Sm��L�v3D��V�W��Z�����]G,J;�N�0^��z�T=���6����:��c��Z]����������4���:�]{�k׾��o���ܜzTE��0R����OI�`�CI���|�1�~���{*�G�X�G�-�����B�i2��jf4��M�����_��J�LC������6
*t�P~��"�4_�,L{x�E��핔����;�23w���1�np��s��n�^#��x1��ҳg��\�Peq�I��I���ڧl��lƬpx��kXWk\9�o�s������|��*�A�M��{z��T�����1ud�-�J��Z���o�Ϳ�7���W�Ҟ���j��'��a����d�7��g%Or�q��T�i��tk���٤O-O�;�9,�ЪT�A�
LO�]����c&ͫ4bɒ�zwc���=n��.`$? �?:�(#h�q���;^{�9�h�8��+�4�<Ν����c	��瘞jS	55�K7�/&�K�6���8���?7M�����§���G߼��<R
���J���'?z��Y^����M�V{�*���+u)��U��� ������K\�r���y��v�w�y���i���cy��2�,�qA�a����xX�t�EF���6�o/�b�t��$&������V~���/\�FW����h^=��H:�fw�3���T�G(I�ͧ�V4�By
��,����R���c~:�=�⒴q�8B,kcB�t�k�&g��c���[�s�V�Ck�107����Yj������+�=:֌���	\�2]o��^�����ww1d��V�u�dV�ۑ��z�Ӻ�c�<����5h�����k|�{��~�#Ξ=��nO-�2I��rO�7s���S�б;(���C�h�ͻ�ݿE#K�\�/�>fM��(��:{������&���>�I�2@#�pg���g���0�J����,�c�G��x����{�q�>�q�	��Ky'%��8�v�B�Q1
H�T����z@���U�PK�pfa�7���ʥ9���Re���*9��ɩ�i�,�`˾?,��I�����}�����&qfX^�ዛ������v��g�t�iKAa�j�XXX`qq�s�α�����aP�Vh6�LMM3;;s�R��1�!c7��U'S�7�92�T
;����I�����[l�����'H��:r�Y������rY��	~{��3���Nw����ȬtVOu���H���gȗ�z�~��~�̇�H�#2"#��SdeeU����t��f7U=g�U� H�t^̀�R,� �$h�����^K��ڐ���;_ y�	�'�"aE�ƈ�!Գ�e��'����=��/�l��7'b�sh���&�]x8����z�u>h��P���J���������W�����N�R����������-�7s
mp������#�b�K�����0�T��e>`c8�
%��so�����;�<���!*1B�4M���Vf��*E�C����UL��g}}�/�}ŗ_}ͽ�~�ޝ{�l�Q�������;|5�{~��k�?�Ac�L�j��$�����.,\�F�>��=�7����dv�#�l���ܡ�e�0�Ap�5�/�"��G����T��.�i=�B5���sNd����MpV���W�H�H�6sH���V�m���:o�����&�S�������#rޕ�r6����������nA�3����Ow��K󲈞��T+��(|I��>_}�wL����s6��f�������h�����(�eYPY��[e�^������{l�ܡ�~_n�:��%��ٍ�r0�w�{���?ou-�a��|��Y���%�#��w�1}�3����џ����y87�f������6������dY�.���h�h~��^���ÿ���#�>�۴���xu�"W�eu���Z������3��.�Edl���.�?�jI�"���S��(��>�|���/e}�V��������.%�4D��iF/����Y��1�HU��U���}�s����*>��\�SO_NɚS2q8�AWT*���k�f>���u*�wY�|��mߏ�Ye��1��c��4ϰ��(&PĢ5����y2�_C��#��w��m�gxY  �ln:�X�����O<����)}��bu^ɼ��Um� �^z\�Ж���x����pa1��s�n��ϐg�dl�H�u��	���/����7�rW��8&W��]��U�Gj^.V7�Y�4mL%żc-s��h�_��=��ҿ�	d��2��6�_�����+������B2��}������{�мq&#���Bs���gf/���O��$�zE���S�g���/���5Z�������,��n(Ѵ�]3���?3>�3E�<���eQ�xU+�u�L�ɹm�lY^��B�f����ƀ�����Ŀ���@���3� ����h����X�����O��7�w;������sѥqUbK͘.n[^@t_����畸��$�7wDsPW̎�Ld�^~ϐ��B��Ŕ���t�����}���]�3�Z���f������L�~��Du�#g��L8:�2��qv�{2��\�c���0��Z��3A��-!�|���דN��~�#������~����%��3�u����r�	1��
��r�;��l9�4�m��2r�����#�~�������]��B�☡4�����t7�&�v^���� 3���-/=,/?B�e��,{��?���_3Py�m�Z�؇�7��uN�v�����D�c�����q6:�:{D�<�9���'Ɵ�Q��͡W�0��yq��߿K��>� ����֕9ԓ?֣#�/!g��1�ܛ:�i@|D�37��Z���5����~I����y}.��ک���dlo8���_������S��i.� �y��i~�����0���>���BuB��O�6M�3 �0}�k����vT�c��2ټ-A���y�L��]�2W.j��<��G'4g�	�p�	��9;���I��5�8�.��E|��tk�5Ϝ��\��_��,��n�,L�=�3G?�l�����6=���hFs>v�[)��/�G����w�~������lF�˧���y�����k�i�ư�o����~�w�n1Ȏ����<{FV��:�uݠ�v�]��C�'"�3��@������C81\��y�k�U��*�K��/��t1�F�g�㟠:�5G����3�|��@�(m����ń8��fDjQ��-��_�w����Zf����K4����q��O��/��2���5/R7�"���.B�����������_yqR1=ms�7��B��|��&���=����l�M�y�cԵ���C�w�[sL��s�&R�d�^���@A[)�G܇Y�n����f1�γȫ�2!����f�36��<��3��	B��W�����lP��,��.�̀0emg��˯p�[hQ���m#�j|��O�Nd[�g�;�Ի��2m4Ln�<��J��7��|����͔�F�@v)��㑞Y��]}�>�������]���������蝒sB�1J�,.�۷��TE�H0����0�û�d�	��o#�˿g.2xM��V&����r�d,6���gǏ�O��<�ضV�b�.l5�EU ��}�SO{�g�AQČZ��:���#��o��8/)z�VM��i1|7=��ɟ��ϔvBn�n����-�;\���������#��.�����=ֈz����q�t�ч{{�#�؅tW�(1�ܱ�9����o���o����{���2N�Ynxz��C'�����P�י��7k�	���I(�*g�j��᛫�n����/��Ԫ�)ӳg���P�y��AU��{���RC3����I ��kݕ%��ٝ���=�(��L�m � V�Uc�ӧ�<�3k�����?�\�Q&��au��2(<������͝����������y"��n��9���D�[�������������͗k�l4�<#�O+e~�Ez�=���(5M8��=fz�o�
�́� r��U��6��d�g2m�[bc֌�����ӿP�c29��*�,���
��h�9К(����+1�Q|�+z�݌dY��5Dc�U�c���_8��_�m���U�������������E�����Y���o<V����>����	O�f]��k$q^�����> 2�>���W|��߰����|}����1=<c�n���0 S��Caؠ�����[;W�!�i��0�ZH^�0�	���Ќ�B��C��/殲хZ�LGf�q���*x1�6����w{{H��ATS�m!3��N~��̞����d�Pk/"�������|1����m�zX+s�lR�&�_~<��t�d�0��hm����q��sZ��Up*x�Ȳ��((rG�	�7�±�5�����������zz�917���.{3�Ԉc���g;��&Z�����oq��Sڬ�Au����l����h�%�;���=��k����F������Ih�(Z���;~�+��&�NQ ��ȟ89#���Țc2�hp�R�p�4떟RĬ{�`���&�7[�o~����c���!�����&���yX�U���|���j�)<�{��ᐭ�>_|q���-�7�X�
�eF������R����}(���|�G�p�	�9����ޡ̶-h���K��R�\W��:����lz0>{����~��#2N���^�f���'����)��)e�>"y�߽C�����<o� ��|��1B`�����3
�Y��� ���]t����:���(�����<��}���]�>-y~Tq2�s4�q<.9=;��*T޻��Q��(sc�S���+�z�a�eΠ�ccs��ZƠ/�e$�+rߠ2�wB�y����r�]%i`͘f�z�3.�ėۈXkQ����	�F������̞��C�.>C��Z�B6>�L8}q��t��"}sT��C���=���2 Yv?�̭!��l6����O8��/�������흽�ڡ���3��z��2��#|1a���_�e2��t�<m���������Ϝ���}NQ�ye�l�	;[%������A�F��I@, *`֚Gb�,�ڨΗ0_H37n�V�喲��XsJ=z���y�� ����|�%ū1��K�sׂH3;fr�l���[ޝ]Ä�8=>���3&�S�:CcF�s������o~��%����T��D�FՓv����G��>N�V��r�J�P�p�&��k6�=3��˴W\f��_Dk=���0��:uӠ�����Q=P��^���+z����(d��Yd.�K팗[c�uaNx���1�����X���/�=��*�i{�x^�,$�Z�Yh�L��ԣ	�G����yЛ��bt4�����uDvf���8|�c=eZ=����_�~8LW�M'�0�f|���&���o�q6����o�C���:��=�H�����w�s�Ϧ��S����]C<7�oc��L���׸����v�$�W�{Iiv�yM�3��	��l�>Yh�m<O��������4��a/��B��f������1R?A9�1�Lt㕡 ����x���?��Æ�.�b��R�s�u��y��6b���',�XĚS�ُ�'�~����pV���QE�_��^=]ZU<�����GEós��,DZW�\�u4]�����>�����	BC��ѳ�H_� �)��Ǹ*��H������M��fa/4Ӄ����_h�?��ގP�:�����is?��G��F/F<�����l�<�D��s�]�����ghv1�C���$��*�������Ͽ���0�[u)1���Ov��f���f�k|-�U���=����M�(*�����*�2-MS>Eu:'x��T�C��gbu�v�@�ڇ�/m���%���!��X��1��jzJ���6O�8�1B:��}l�:	�XË�^p���ŴǠ"�P�	n=#��H6��10�wZOX!��x Ŧ���ӟ���HO����*��h����&u`�lQٕ�*�ٜ�~��މ:$���5�H8"ΞЌ$(�J����ܥ,�w"�E��E�y���xsnz ffaL3;f|�3��b}�9D<��f��k��|0%̌��9���|���0 H@�"e��g�u��#T� U:���֙b�8;}As���� q����Mj���{��եwi�j�Od��1�Ə[`�2�lt�:�g�D6�+��F���^��z�׭1�)ӓ�H�O��)�����U��םXpPy����hJ|�0� ?(���!�(�5 �K4���	7��	LFGv��'��ϑٸ��^"�o����Xz�}�I���ʧ� �"��	�"���;h�gh��yUn��ʘ�'W�z93��XQ�"����`�ݏM'}o�q�t��ʰ�H6�)g}�X�̷ŏY�ȿ�h���_"e	N�UX���C����v��O�����3�/[���D�Gڣ�@!]��"����	��n^��'4������}���� T���5��ж�gLO�zF�ʤ�.���%�\�&v_��5�tJ>��)jT���6
�����ЭM���\�Fe���=\�$�D4���Z�~@O�'��ɨ?�yW:W Q�d����h�T�,6)-��>��0���j�����w����m��uI�틞��
BT�1��|}ܵ�.xϕj&/��\y�)D��舣^��<j��J
��V�b'G�9D�}Dr��Ҍ�Q_�>�����\�U!a���Մ鋟��?�O��S���]�))b]�YL��O�X{�!���OE2s���XC=;��Ϟ��#��Zˉ�ىy{�s���H�����o��zz����T5t������rU�B	�Q�jN�����S�&;�,�Tm�f�rgH��G���!�!���
T�s4o��$�rA]~����"Dc�[=q�����p��i�y�a������e�Q�p+Ԅ�͋Y'{���N�G4���@���+���y���|�ajMu����z�#�3�n��yx�� �j���ɘ�z���q�����f�V�����p������MF�A�3��	M=�Xk(��!�k��D6�G4���M=ft|����8�3��x�I��������g{��:�c@�ƚc��d�:��A7�?��d�| w �,ϡ�����D��T?�9�f2�5��+��M�`��a�b�����z/���۹F��/=~c���@�rg�zJ�'Ds�	j�NY<��A���=����9#��[-�	ߙ�������t���CBG4����sl.�H�� ����5N��H��bͯ�l�?7_ON���Ƈ���+>���/pL����Q����:P�My�8��)�Lɫ�"��9L� :�ȷ�aS��3�6T/#�'w�-��5��g=T���ˮ	+D4��^<���_�>C�ܶ��~�G��X`CdH&��T4������F/~���Ɨ��ڶ�"�������^h���zz���x{�紳�	׈�Ub�P�g��8c�����a�)EU��s!������AFXc ��Q�/9���@vFS����1 =;V�h,X���<}����f|�2�|j�%��2�W���8��	K(˰΀�M�l�Ϩ���+\��@��5�ԏ��l@u�cf�G��4��'�kݚ1�
̎'���q����ɳ)e�)C����-ǙGL�(�tG�� D�uG2�|/P+�����ͽ�u�2Dc�ƪ3��'4���w��]�0y�]�na�~Qu��&0��P��d0"N�g��p��Nk��u���?�Y�$�k�'E��.O&��-�&����	O�|�ٓ3d
~�ج6�1��3���˕r�$�]� ��<d�"��rN��|�h��I�M��	��h�zr����0zJV����<�D�n:�L�RLU>e�;.p�n�6��	��1�X#�9D�wvk~�{�/�3������zv�	a�#T��p�2{u�
�ȹ������#��@��#��1jL;�i��Zx����C�Y+��z/���_�Yêù��м�h�Z��D2KI4�:==���������l�^��Y&P��D2	��d�.��ŧp����R�6����Y��������S7�=,�UF�Ξ2:��8{��'d<G��R!vy��i�`&�����c�T�7�ؒL���N���o����{�+��t%�_��-�@ɫYL	KJ4F��PW�0:}���)���m��F%�^L�6�i��eA�����‴��	6=ĊM�c��h��仕�XYl�m"������)�~��g(�.3\�M�ۙ�W�~���d����p�gE�s�
$�U"�>����@�1"go��(W�q�һ�+���.
;K;4�B4��7��?V�cf����	9ӶOk��#URy���[d�����_ .G$o�I�@=�����#��cF��`��fr���A��l��KĂŽ�jB��fBlFLN�QO���`29B�Fd���Y����������ٳ)2|�������#-���#�^C�J$�]�>��1"�q���f� 0mPנZ�.�ph6����M�B��P�A3�ٴ{U���;�j��������%C\���t��d}���1���ω�B����,%�A�`�L��D�}�"��̔���1��lF=9e6>a2>&6�V��L�xJ�2^�9�,�;K���s���� {i��"�?3y6&Y7��׼kA���n��.
�*2WA���Q�������N�<���t/=W"�%�,%ѴKZ�씣'az�m�}��.E�2o§j�I�#�{h���w��.����p%0�pD��,�L���}�Sj�Z��3�g�p�ŕ��ݰ��&�����94� �Bs�P��3���q�РV�L�uN��+&�v�V���A���'��qɬX0�|�����j�<�����6DkgA$�h�V�|F�	c�RP���W��	�P�X�����?SZ�i�VTA�-z��L�&Ӣ�+�����[��[��F8=D�3$���ON�t��M�0k�)�+u��W�E���w!���b:QMO�~��?#��aFA�H��+]��uN����]�C�>3{~F8�a&�~�[N����w�э�Y$���'1b�i[� /�c�q�lzB�Sb(1/�bk����^X&�1��	̎��sh��ԈYzwVc_H�P%u?�f8_�Y��}�\C�54�B�����K�Er �m#�s�<�'�4��@s2����1��=� B]M�W]QW3�zJhj,L���,>���o_X�p��y�r��R��Μ\�������@r\����\����Q��^@��un_�.�}����j��@j�iKɱG={���,��A�-aE�169��Gh��uѬ8S-Z��M�D�{�]�Z���:LrL̕8?�eC\��C�\k	��vAv��\$�)���cn�H�|�̼jh�g��O�H\G�'6�f:��&�Ռ��MĖ�8�q��s\��?��5�
��1z6bm���f�D#���X7�^F�����p�7��t�iK�v/ߎq��ƘM�����y*�8��E<El�V4|܊��h��D�K�ԄwJfTQ�T�,C����B{�H���]�-�^�"ך/J�q�!��V*���cd|�^��a�?S��^GP����������y3�fL�v"�*�njƣ1�q3#y�8��A��~�H���9���d#�zK� ��K�â�I$�y��<�9uc��h�"��c�'O�a�2�� �.�ͥ��C�p>���Z��/A����jW�h'QVp��(�:�-�o"nt��}+O��(W[\�H��9?�;qL���	6�����f�V�,~���%/m׿�"{_?SFGS~��'TϦdѷ�2��\vD����R쮣eN��{�\E1��|��k�$�����ώ�<#����.�D	�j2Q|��n��p���Xxty���<����P` �u?nv����?���L{�j����a^[��hj,F̦�l�h�]���d�v��;�O�Ů�EerT����`8Q�� g����E�X���{z_��P�?6{���L<��W�*B��蠫HS�d����!�a2>c:>��n~2K�0	�t�%�1
�u$�q�Y\�h��r��/�z��?��	7�>��c�f]+��
�ϣ���٫�08m���Fj�=~�3�*��"[�*;��Jp���C��no���~�f��d����6������������ZMX�1BS}WM���������B�f"��O;�6�*�LP�w�ë��ʥ�����\E�i�3�r�@����m��~�sJ,`�|L�n�^V�Ͽ�8	��Яs�P�_Yδ�?c>ZɆ�v��H/v" ���n.�h]4���m����A��`��T������M{�6�����9V_(�>���p�1��qnD�����5����ZɼɅY�cr�`qq҅o�gn(^),6��A���t^�b^�ምM���r`�����1�9���w�q�����*�D�%�1���9�$��vp�=��]�o����VA踰�IX��@e��)'O�D���2 �3y��)�P��͎8;��bs��Ɨ�+�%�7�/Dh�zҾ��%R0͗%�.�|�'�{D�<C�V�-���k���������-��Ah�F�/�r.���0��� -6�r�w�b��6Y�gM�g�W��ԓ�����>ujw�\,�%�!y(#V�S�/~$���k�롮4$���<Sьψ���K�[K��js?3���*�,q�����&+#ʥ�]�+���=�v�����Ռ�W�vy�U�
��p�]\�ҿ��N'%��x���z�A��>&��@� �1;��OyϘ�@�z���斻�Y��N����I���}��`�Ckc��;1V]TMǌ^<���K6Ȳ�a��{A�Q9���関�e�rg�����ǧL��h�`��=����6�;�]�l�h�p�&��0����q�=$���� �9�ܿz$���$�=5��f��0�(Q �![��H*��>@-�9��~�i*�r���/p���8��h�)����#�z�f��\����|��F�@\b���uE�N�G�F�VbwLT�+=�FI����x�7E|���+D��D�Z�ӿ�V2�N��ֽz���;Q	�K41X]�1�lD�Wc[?��l�NSM� B �k�x���!��)�;S���P�|8��D���:��\��K����Y'�6�pU�"�\�X�׃�е�ell�a}*�X�iw�$ϑ�!�����Z�آ_ڂjQ�}t�O��R�#~�&��[e����׊�ņ0>���fx�.�sy����	���樻��6)֎ёP�c�٘���e�V�K��r%����Ύ�2;��e�|��.<���ڇ{�bh��@@4t�>�y�YW�h�K��qU��ڹ�&�����~�h�G�u\y-� ���\(�r��;|��8�M�z|���Ȭ�� ��t�B��p�[hG �:���0��1�)YW�#:0�'/�Ү{3L,VO��W��{�(Ւ�f.o���&�(~���E���V��֎�
m�I`N*U7�o.��2��61�u���6:�kI&�٤U����\<����4L�'��)��pԭ��'}��bݜ&�7G��̈Ք�9!V�ɦ���
׻���`�ע�_M�������_���6m��C�	�}�h�i�v����E���al"��=��˗��`־B�;�	����-����a����%��D�xD���T8k>�	�ڶ�E�E��w�U�M��,�ClhbE�L���L��-�P���l�=@�w�W�["jM���G��?��{�c�̯C[�9O֔O񜔋]ǅY�v��6�j���V0���}4��1�=���M+W���|,�D-�hF"����Vu�O?�1k�1Y��&�Us�� �t��@�x�x|Lp�H��������l"�=@|ۢy��f�ՄfD5>��şhN���x&�4��6{9̩{�ۧY�����]����V�n:r���d�ղ݇�o��M$_C��6�C;������d��a���"���P��
Ȃ���z|�%EE4~VK��UZ�le�B@��V=e�����6�6��M��&y��sEg+��PSO�3=;dr�3L�3ߛi����.���>�->���v!�y�A34�뻐���XUA5���Wh�,C�q눮#���5$ Z�����d�A_j{~|�Iϛ�N4M=�wD�*A�!�i7+���Ixku��>I�R��ؼ�i^аN����l���F}|�ME=>��L5���xF��-,��-{Mc���$\�z�-���&nx�׀��33�g��"-�d9Z�@��h�-@�n��_�|�pCf4���"M�*��g42o���,�ZF��*�hp�S�Pj���1��3F�}L�N��Op񄢋;v,h��Q��g��}�W�M�����q������tm��@[)#.�J�[�s��E�]!���o�M�P�1�6�ﳑLWiG���4��LxG�����<9����֠�|N�LqL�vY�U3�z�A���@>`0�b�������_��]$��/�B\|{��y6P�vF�j�d�y㈦-��j��T�)��~o/P3��,�~��TJ�Ms�c�[���X\����+�*��d#3Ͱ��_���D�o@��6�
en�r]r�treI�d��h�@3��zz
q	��L 14�/�C�A[w&�<m�����
f%���\������ ���h�#.����;��.��u� ��@t�/}?{z����^w8��KC��M4f`��֌��MT>Uc��M�Y�T�	�l�i�l!6��*�mj4�H&׃l��`��C�M8������WTU�隼uM�?j���g����b �`ѥsNB»�L���i�D���Z����DRі`���_��nUb���|%��E�i	��u��5�jD����F����-�	XL��		�6Q1̚V���E^�ȥ��ο��dm�e����!�]$��f���� ���krB"�7W4�M��"q9�6,Fh�M�LD����U��k�^��o7�����n�.һ��]�6�<ynh���D4�4<*$�Pk>+��+���'$$�f%���<��N ��Y�+���o���w���[��K�$���E���	b���Iη��ܑ6}�		�$�׫�̴�bP�%��p��������.�~��cr���,ޫ���zB��!6K�:�����'c#!�&�Lgjy����[0qD<&9��"��-$�٧5���o%ɋ��&Lx�͈��Ɩ AP���!6i�]<NHH�0^��D�-�`-w�|���N̐�]v9�2�L�/�h���H\�%�����AH"焄�5�8��ͷ��]��_#~��[���d�_n���/�.l���y�R�s��Qp�ҵ����m���0r�/7�[{�߁lq{]���x���D4׭j�%K4M� �T�$$����dH��f����6��Gtt�ݍ�O+[.����Ʉ��y;Iw*k�X+�]�;#!!�\Y����{dï�b�[�G����eɂ��J'섄L4�9���\���@�&HHx�(q�wq�{H���6��/��e�斩zI�$D�|[�@m�8�MB�5h.����r��i�dk�`!��K�v�>2�,��Bd�D!֠��)�$$\�&r
�u`�n����b^%�D:	��zzW�AT���Z������i�AS1dtNˀ��X�$$|Z�QAU���Դ%��]�����6�if�F�5:��$_N�lD��JA��4�$�LHxG�k#����fB��%�e�����5��YBB����^z�^"���J4��Ղ�eMkGc!�9'$\���w�HH�hD#~H����Mk�i�#��O���U�^z>CE#� �@�.ee�ň5�k��YMBBB�
��y9@�-�C\^V�4�BE��&!!!a5f4��y��tU�8�!�Hӄg�D6		�z/%����WѸ�����%1XK4�u���A�		��h�C���i�-�::��%&�IHx�y�az>GEs�h���6��_�g��B+u��d�������f}�x���Z`�K� H��5��$$$$�ƌ&C|�5�fK�:k6��j�$$�Ϳ�{D��Y��h/�{H��4��-��	4��RE����;[>/�pe!�֪�/H�j֝��t�i�H�C���\^{ǈ"�X�$�I�s�i���|��_� tvN6��fB�kB��A\ʟIXPTy��g�ҟ҈F=��!���tZKH��pH���9��O�H�gwoQ|��α܎��M]��`�܆�S���@��D4�M֜G8'$|V��s���O��z��ؒL�$$�Z��4��d̈́��H4�������pK���I���.�\�n���6�]T�6�()�9ay*���C�X��p�N�,�g�!�";�sBBB+��j�t$,CE�3��m��A-ἪY��M5%L�Y��`�h� �IHX��F�[C�!��:�3]�֙Z�:�5���]��n+�s@R%���D���RtV4~@��(��:k�7	-�X �|��n���K2����/I�B²M��+�|��%�h��3�X�:vUM;'pk�d&:��$$,�ȡ�hV��upm6�R+�M�������Hg��I���!��}�� a�Q\V�6_vͲ^���e!2�VT�f�d3�`	���1p�}�ݙ��l��dy��p���Mۼ�h���g��n"BT��$t>g�>HX&������}��6���6��M"ĺ#�ts%p[gJ��$_�_v�LH��3�!� ]ۅ���h����&�ʘ�L	UL95	���qD@�����;��'$|t�����F�u��I1��I$V���&�I�]MNd�����W5		KE4����b-6�|��Z��K��JZ���Xn�\B��UD�A��
����IX�֙������m�6v͖��6ߩQS���*B<߶I�M�-1l.p���]5ӣunNHX2�8D3�6�m�/n�R�Y�ye�H3X0M�h	���8?@d ��C.����lD����r�{�;���4u���Ħ�:'a@�(�L5��$�
ш�E����]l��_�!6��flڪ&�x	���Q���JxѴy�2�Ċu��į��C�BemU���&�V�8��g�C�{����3\������X�I �D�~�.���͸&L�6�3I�nxތ!��м@�!�h��h��C�{ho�F���hA"�Y V���֢&��np�&"H��E�$C̈́��h��5{�"��-���X�,Q����E='�s7ϱYq�K��-87�k=aى���l����X�O�M���H5����Y5iV�p;g�h��JQ��<�0�M���/�@��.��.`V�lZ�i5X\�]���˱�pe��l! ]�	+Q��!�!������!�]V@`�0�
4� A�5M7�m֊ ��H>D\�vA3I�V�h�.'l�߾����D�
�k��q���n�����l������V���^^z;l}�7��z{a�ЉIM�U$Lc+uN'�n��,��� )v��<]�	�D4d�y��M�֩�$H��</E#]���H�5X��YQ�+���_ n(RE��b���ѹ��&M�N-�jMg�)Q�1�iM�C�@Kd�p*u4�A�{�[t�����IX��f~A{���}Ko�[�į�MQ,@5kh���YکIXu�Q�|��� ��~+�IHXE�ߧ���|������D��[h����E$I@V{�F._��;�lC��O���O��� ND{�m�ŏ��l���PG!VF=d=�S��xNX1���I�+��|Xۇ��흐�r��U�����>_��_W�Xm4��-I�V��1P��N�>�� z�*��&��L4���pW�7WE�Pa��`X*gV����$���%�I�!D����:[���b�N���V�����4B��4���j3I�u�/ݫ���8��׶���MJ�)D#�NM�rs?���u��DVÖ�ܿ9
ah�����	�^ǀY�m�A��:�I����A4�i͐b�����G�}�#u�G;���?��%�4�IXZ�1���k���o#�������p#��"�-ɷ�����Co��y^�<Bk�h����f�$���9Rb���]�5Zۙ���D4�hA�~�r��H�芕:Q�ch��4�*��&a��Zq9��B�}�}`��v&]�	���KR�C(�|�WHo��м�.v[��V!�U��X�6�ӥ(a�p0|1���?��@��v&!�fU4 ����oP��P��r�e��j4*q�F����I���R���>Y��f��0 2IM�#�C����mzk�����y�/z��j��,09��DS�s���"���"2�J�$oN�qDÂ�sF������e9����˹���%N N��i^��d�L��rq}�D.	7���F��n��_��� +���ZQ$*qj4ӈ5��T����h��ho-��$�D4	�d1�bkL�!���w�{C�f����H��0@"�i |�5PA�d���/�skH�ڿ2�lNH��DsQ<����]���q�O�p�k�,��1-� ���l<Ë�{Id��[ټ��
ɾ &�I�ED#
���]�³�ß�������-y�� 0!6�z�Pf��'�&S�j>�I�e��.�������$ܒ�F�LDu�<?X��5~v@xt��g�ي�q���i@|C^z�k�c���I] Z�$-7��_ �6��}�)E3ᦫ�.[�䇢})6���}��N +W�	�83�q �֥q&$|j��G�>Rl���V@!m�Y��$ܚ��%/s�7@�;���V�E\���	�êH���O�	�8�E�ĕ�h��H��ښ�fn1� �ZnP��;L���`��kZ���bQ�ƨ����{P;?o�FZ"��yMG��Hoͷ@ʶ{��pۉ��|�����={��YX=4B��4�3|�Q/p�˙��V�M��`��dc�A���� �輢I�L�pF�ҍX��B�� k�`���{��U��9�8�L^L�'�˳I��I��!����Q�Ю�{�h�.�m�*�ҵ��*�LDF^����[�1��!��<`��i��Ā�"�x��B�5e� Σ�#�c]�K��hcZ?D�+-��Õ����۠�p��瑐��)ȇwm�7����&'�q��+��F��83bQm�AL�͓D7�dCK��E���1''�jB !��#$��v��w�K�s@�O$!�B+A�7��������#h�(a���@Q�YC�@��P�	��knv=�\�6?� �(H�#c�c����G6���������E�]��(�<��Ѽ�^��m�#?{�� CV�6ç&!T5�".SD�ڹr����B=���ѵ�|W��;,6�`f��8������/q�}�ouv3�>�a"��D4��!R��~�Id2:%�cb3Y���‶�V�jp�w5���*���3ZQ7 Z{~�V�%ڀ����J|���P>�D_������`uB�|J��4��%kjz[?Rק�N�u�W����Xe�I��5�4kg6�f�a*3��/;yqA[���dsD
���	�0�; �,���{H~���(�0U2	�h�dMC)���a����ΎBiP�V�&�8Z��0��RJ���}H4s�H��o��U?�U�ɼj���b��꽪�*�|���E�n�2+R���h�.u �H>��|����bـ���M��F���2�q�l\�ܩ:=�1j��C�b���Z����\�9&���M��5'fCtx-�;@�6
 ]O	�h��q�}7��o}I��k�� �W��Yh�!���7�*bqq����$�.g����\^�k+q�������GQ2��@�w��$��@��k)!����HN�q��7���RK��D���Q�⸵��U�ȶIV��L���i/�8�!��2S)�[����;$�] ��>��7�@�Ѽ�I��d�F� ��iEl�sS������55��gziwV5	V���,���<�Zх���G��b߻�+�n���ȫm���D4ט�dH6�����_�cƳ�k:��޼���5��y����D7��Cgj�o%�𺓃^��Qz���.���,�fѼG/�wƷ��AV��������f��j�"_da(�bScf6��=�d$e�J�aR���a+_&kg9v��C��zC��Wh~إ�ˤ�?!���T���m�_����@5�\2'\�#p��H�F��!�*����։\��,�kHd~]�N��v1���@�M\��NW��4�IHD�/�(X{�i�ۡ������Sd6�P���m�)`�q Z�e%^�|�/�ͪ�[:��6^5_H��zFc�0O���i�[H�����$�c�|@;$C�7��S���y���V6[qN6 �83f'5�7|�s��������
�3мNѵ����wp�E��n�3�ő�����֠���Ńbk��1��OԓXhh?���o���ud#Ѱ*2�k,��x)����f��|��"n�R�t���������h[fEz��|�a+�����6�R|�xe���H5�ѬlMQ�s	���&�9��Q� ��hK�
�3�睍қH�;�]���c<@��M�����M:?��3KHD���hq}(w�K4G63��cd�mmi;�o�D�D��:�Ā��%�2�і��L��A��!���b�z�X� *��z���6�봊6w?]	�h>��]���@�2rzHTj�zz���o�gc�`4g�D�Rҳe����j���c�2�z���Z2�z��'��p�5���6|ʙIHD�i��?�������bvtH���Vr�1o�E�a3cz:���vv�I��V�
�Dzk���\M���f��TX��f�c�&n�K���ɦ3�&�YB">�=M.�#�o5�Q�����М!1��YLi�H�#�P�YD�T�K�t���J�ŵ��b���$�M$�����\)��6��=`�#�d1�����k"Hv_��7��}�RRg����;1ª��qbT�F���dW��>�5�E��E���,�v>c���BI��������@��f�|�����Gr���^�PC�P?����oʊ�p�\�``M$�H���Z3N]hɤ��~8����k�e�΂1�P�d�O�:  .#�����j���	�|R��&�
�!R|�6~�@2О�����	O���EA[;���25�1PJ�/=�ͥ��
���#�e}�:"�����14�bs>�1��&V]��w���+\��MHHD��n��Ս��v�m+�h�Es�g�������YΑ��F��*Q��uh��/Y�P�ݳ(U6��Q�{$��uJ3���06X�1�W�@@��>�p-��i&���f�^��d�C
�Ǘ&D*���E��nM�����>�ik��Db	uDD��fڴ�I��1?��#.�΍1�:�Ll���X#��8JG�����l�uxN$���f=�rA<b�E<p�Fρ�L����s���x^ݬ�C��IK8�،��k�rn��膏���f$�b � 䭽ަ��)J�М��J�����׈۠��$$$�YZ� ��@vp��)�JfO�J��'bua�{���2��k��j!������f]Zg:�e�:@�zgl�]���*b������Ey_�ɾ�g�$$$�Yr�)D܆��ȶ���$�1����֖����?�Qb��13�AF���D6����[�	ҿ�Ҭ-hbۺ�s��[�>_'�����ohS3��:KHD�aTٞ89 7��ߡEI��O���>�	, ���f�#I^&�����Udfu]S�3\�q�b2�=�6�/�g�'s}ԭ�����X:C�B3!6,T��Vl/��)6�����g��� !!��;� ��KƁ�P\�ǹ�#����b���l���>/[�H��bBۏV����'��%j3�����Ѷ��5�N�:�P������I��kh���[mK�~*cѬhus%��'G�!�?��ѿ2}�=.6���\;)�@,o����D�Q 6����_8̥�_԰���d��^�pP����	B�qQL�����"n�9@'$$�Y��F2��D�A���t�F8�3ar�y��&+�os��,`B�@�0kC�Bpd=��Xrx�wW@��/,g�Mi�8Ś3�9Em��f���/���qfBB"����qѴ)��7�7�9i�="NO�b�Zs.��	:��[iu���y\.�J;בv�#��ud�H�c�Q��W�֌���gu'���b|��M�h�ܠ�Mv�?2�+~��.g���=���)T�H���	i��ߊvm@�Ma�|�/���BP�ڞ$�y���s�h���x;��m��g#b3�uJ�v>~m��-��
d�6�,����D47��T��;q���h����`����ϭP T(����z�Ig�b��h�:b����
�y]�����іh��0-�Dbh����a�R�['��q�6���ߧuh��u�����fd��H�H�ǛHA��d�u��;̞�'}�#�N�*.i�oXb���X�PQU�KGX���u��Շ�R4�QYC=;��A=k+��W�|�[��*ͮ������f�9]�DQS���#nyL�ȉGAN��N����Dc�A�)'mrg��T*�P��w���U�J���Ȃ,���5���kN�@��k��{ho���O�fNHDs[�� ��P�@�}�l_�h�4?��9���<�jq�"����*LqQ��ئwJ#xS�$s-	'�yɣ,Z@b�Y"r�j���AW;��X�b�1N;_��	D͑|��+��饜��D4�JY��ak�\ ^M׾��������=����3hfh�s�+��э�b�h���&be�'�3�kk�)v˥v��ΐ���x�y5�,V4�#��S��f��m�w���mѦr�j&!�-#��)'��}ɷԁ�}`��h�'�'OhFO�m�Pݬ��Fh̄"!��ZD\!�\�'G�dV�3������&%��S,��͈0;"6�8��W3`�8\����A�]�y��O�_B"�[�=���!�wЍ�!�}����ӿ��XS#V���Spx$*j	�~i��l`0p�H;B��G�VEf͌:<G�1�Np�.Q7hl�Xa�h���:�x�c�EZ@~�.��U4��,!����wH�@�F���}�z��%�D5>Ab�"Y�H幛�"��sg�I Ā�+.sݢ'��U���b��c�M�4L�x��\!]3'C����kh��d�����0�����v����� �0q}�"��\�)2f��z�69B��J��K�]��,����4Ĩ�`P��]dtw:�=5{ɉ��Ah�!0��e��dB����/��`)���߇�0�.�$\����w�k(���#_�O1��?Q��_1`���y�(�GF61��a�j���b��^n����3����DS��"��� �!Ǖ���$���$�LB"���Y(+ ��/NȠD��ׇ��X5'ω�3B3C:n��2��.2��b H�� �;\���b��v4�l���9��U�]��0-E����Z~�E4�Ii���&�mQр�Cp�{��T(����?=dz��jt���Y@iV��ڶ�ZW���I����Q�s�+��e��x{�f���EL^��Q�[��,��A�����D4	�"�Z �C����(��6�8~���4'O�b|�Ci9O���v<aS�c��)y��ǹk~¥n�Ǖ��l�F�ֶV�ч�����*�������TS5���f�*�&�S��6�k����D��>�zB���r��Ȧk���#�Hl"�,"�
��zNJ�>�TQ_��-�B= �u���C����k��`���_��s��JBz?���=!!�qZv *HV���y$�3({[ۄ�������gǨ���.ɡ��NM�	D,fF5��CC1��C�ܢ6��cLޗh��dD���1܃N*��~�8�w� �]����k"rp�*j�����e���$$���m#�}k����=߃��p��p���
���-5y�#tK:ьX�H-DОtN>ov݇��t3�F��m!��Lz�>���d.�͇��q|��Dc<��r�Ll���'�JD�p��S�C�)2\>@���CʣG���C#NN!L��ʴ�%���n�h�� 
^�V�.9'���5�#���]$���:Pb�?v5������.���6��>X$$U=�<cJ3�D4	ג@;@��h�Z
l9Jq����G�'�ԣ�9�E\'�]�}A�(`�8��mJ>�d�[o�+�hm��f��yE#%�� �.Ơ�f�ܷ��n�����B����G�-�E��~~e�H)�M��������}���#�T��o7�� ��@�)֌�0[�EO��hĺu�V'�(�t�m���d���H�~�k��[E0o"��TFW͕c�u$��
�hV�`�$�H,1��(�������'~�>(z�Y��6m��&��KVn3=����1X1^�D���e�=��E��1�W��M���`�o��a�|��U'�����҂8�A׎{�(JH�D4KY�,����{�	�X.n����;0�}��'n�-���f�G�ӌ���c�ؚ8���@�p�D#b��*�yr����W��hY�l��c��	�#ΐ�>W���/�讘�ԊKD��棷���y�*
3�!���P�~�� � ��I����^T��t�b���$��	EI|���0EC��S���s��H�#����2�dڎ�n(��\y�
Y-7�F��4S�槬����?/T?�s�Y�/J������b�,Ǽy�	����پ� x�9����!��_���~�o4/�1j�J,ޟG��cf�M�a�f:�8�/��b���uD��!#�S����"3�_��/	���aGB�b�D<�h^jq���8?�1ޏ1~��O������"�d%�m�����u��9qrB��Ν�_�nl�Ti��@�#MQ�`�'펑�,+NE|��o��fK4V�@����I�����>T�f�0�x��-U>���XQМ`B�~of�oR�|�����ۦK�N,�"jg�x�͞Ǉ���|���G��9�Ȓ�ä���oО��(��C�`o�4�D{۔���߀��ʾ�a�n��l�Gn�H��J�s&'��R�\�/V)/�G����Ie��Mm4 �C�C��޾�!�Gu��-z���5��#��8=B,\Q�,[�]%Ҡ��Z�>��k�:�" ���˙�kL�`�ad$��Y"��3f.<����nKXB�y]E�Ɇ�1���^��_����|k<��(�J��b�r���S�?�g�g�(�	��Z[��f�ک�XiBkwmD �.(�Vt9D�7���}��.���"iNX�ۼ�~�h�����vR��3����/��û�U�� �7�8��;�=���Q��0%L�Ə�g���=�z����V�����03�4���s�m�m��F0q�n�ߣk�7D� PvB����/��ն�:�f=��Z�W4W-;ο6�V.�n:��F(p`�n��c��&~߹7�(���m ���8>"NϐX��7���[i�֮�� �B�+Pl���Q�6=�������&0$���fIiv��Lc���2��R�7�%���U�|{�����<�(���A��[�]��/i��ÿ09|����f�}��Y�F��b�V�&d�՚�D-p�~�$�#��zDr=HJ�D:�-���`�^0���&������ʥ#�����K��D2�L���l���4� �&�P�=�N�'O��O�條��:�sWv�F�\pů)��,,���͠��~C��[L�	�Gc��o��f��c.��n����U�-��Ͻ�r#�P;������Bs��c�4�b|�09B�1�v����-�+'1dCG>��&u�yt璑L�69S�>n�����h�wD�	ll��h�		o�����έ��/��!?n��UX�Z>f]�d��?@�����_�;?S�����O4�b5F�Tϥ���F=j�(ֲֈ�-�Rfk�~������4�a���vY»`>:����st��Ԗ��7�\z<'��/X�|>�E*�V�7�	�Dp�M���f9.���'4'O	�Sh���Y�4$
V!*�G���y���m�-4��7���"�A�	�mD��f		כ��a��?���s7�p޹uV�5M��C�/�$�lO��)���G��@<�9����{Ξ="LO�0�[�.E��u�(F�|�1���rE��*}nc�DѼO���m�E���������[�I�7�QՇY���M"��M���e>wI$�<��b��'�?8ƨM�`�#��zzL<}B<��x�qr�<6�FD���J1������ͧW�yL������߃��}̶l��F��I�hd������&����/1�T�,���C-�b�? "=�?��v�6#weA��>�tJ�E���h��I1�F�J���d�S]p~��5�`Ү���h������D����l�3�,��,ᣵ�:��=��n���ʊ&��Ҁ?�WK�V7�'V�W*�UH8ƪ��g����g��)��pZ�N�gS���dFĲ��-���)�e�o�^�-ڇW�ሒa��o|A6��w���ۣa���9-f&|���{�Oι���J󗫘�U�]��`Vu�b{��:�Rq���J�"���S��S�a�Y��y*��'�5��hH�B���uB�������o#�~p-�A׉�Ad�@?Y�$|����<\���%��*�!�>}�7�����L�E�C6����׾ƪ�������_`\A���}}�ܛ�U��h �����ٔ����3\��f������Fߠ��At�!�v�?Pt�2		|)������s���*s��d�,�f�Һ�C�J���e��1֜ь��~Ǝ$�^F'4�	���sIt��y6�m�i�4"Y;��L��p�ST�B��I�u����.�eZ��b-�B�/�(C"�y��:k��.K�-y:���e��U�D2��VڅY��8��$�t_�W�e%��A�mΞR�<#�>#������<Z ����U��k@}l���[j]�"��Ud#�As���lW���&RlC��Kd�H�@�H��pL�R�2T6����Uk�y3����G��ܒ�� ��������#� �w��n�}�=ӧ�3~�=bgͧw|��hh1m� ��ML"�!�y\�p��^Pa�q�l��h�����r�v�m!�A�ƀH�HF�ci3aIC!W��	!$U��C�"�g���HQ�ǹ�N�k��6r�9;����u�9Ͽ���vQ�,x�a;Z4�����	���{\^���u��r$�@�m$��n��&�#�ȉd.̉h��`��g��}�>��n#����B������W�5�7ܢ�Ͼ�y�W��g����b �T7��&��O��4Ĉ�~�L�#ׂ�������M�7���:�cHdH�ukz ���&a�mk��p�Zg���K��g��r_p���q���%Z� �<&>�+��s�����k�|��q�.�
x�pY�b�O�u�l�.�o �:���t	�V`���F��t$�*�V �s�*��ݜp��>��/�#��7D�]�x�/��C�	��!2="VcB]�;86w�#���u�ŵi�yNV�p�~�I�q�q�[�d�<�p/O�j�J���d:{��ۥ���<�r��Ӆ�  �'�����C�nk�pvH|�����s$κ�MD��X�\ИD��e�����p�{��6�o"�q�D9�#��/��R��r���*z����[��O`�7�b��=�"ž��<Jq�b>G���C��9��	�����ܺ�uU���6v(��h?�![�E�M$�+1-	�����%RIXm+��t����u��#�ݥ���� �}'9�}$�����c|��x���#�x��if#�-_���j�J[l1FD��AUP�H�h������ޗ�p)6�1��E��X�w�.�V���{�p]^rh�fo���>ڄ�e߰�2 4�5H!������	��9v|�l4���	�������ѱ��׎`��-QdYA���}�7@�kP��{h1D��(m�,�z�ʸ����d��IX=x���{�ϫl�y��B ��77�L������j�JDm�0Flq�"�O�g/�&#��P��8Cbq�ʣ�F@� ڶ�вU���^-zH޽�>��$;W�5V���D.	7����U'�Wb�h~�4�?��;��Ս����J�R�� ����Pca�U#h�Xa�	�gX��U q=p%H�T)��m�뷭2q�Y�@���J���=��cڃIXu8�����p��^ɣ���b���K��	o&�w`{bq�
;����
	SĦX�UO�`q�@@4Ɂ���1bR�fq݄gq�# ��D9��V��Q�ι�H�����(�l��9���&�NµOf��Q��� ��f���I�}����0��c��ȃD 	7�Xxy	��9�ϝ@�F�[�fN6�H'U8	�X��?(�XD5B�^k������d�+'�L��0M�M�^�˜\nɼ�h��p���^G6�)�9�����,�S���$c�ʳ��&筱y^L�\ٞ��$ܤ�e�h.$�7�=x'йMu�T���p�R-!!!�Jo��֘s���!�E�Yl�uU�w�4�1��$9MHH�VJ��Y�X�����K-��2��_��fuD�0�H��Б���u�nJ���ё��M���m���s!���I-����U�rD��9��y+l� ~�竖��2DëY�/��.ˤ�j��[#!!�s���ʼjYl���yՒ�D��'�@��}���r��JHH�s�א�K{-7Qv|k��M�U�\T�$�			�;S�������m��H��Μ�r�m����2	%RJH��{*o�X�3�B~�$R�ED�&�\	]AH�Qr3HH�y��e9�_Od���Ó�U�s���.W=�dtկ�K$!���G.W&���+H��U��%�J"�O�x����,hqt��%$\c���Vע��r{���$U$�hV���kZr��z�\�R��P�m"����ˤq��+I�:��D.�hnA-V@�+�w%��B�7������%���_+o���uu���+*�T�$�I�ĳ��$c��}��D�H���˻���ɣ�^\����j"!͊���Zt���:z���I�߇�n�r�5�Q�ڎ�.������Y	�h�%����%��
"����ds�.Ds�b��"*ٚ$�$����-~�n�    IEND�B`�
```

### `src/flows/kyc/components/StageBar.tsx`

```tsx
import { StageBar as L3StageBar } from '@l3/components/StageBar'
import { t } from '../copy'
import { stages } from '../data'

/** Where the user is in account setup (stage 1–3): L3 Stage bar with this flow's stage names. */
export function StageBar({ stage }: { stage: 1 | 2 | 3 }) {
  return (
    <L3StageBar
      stages={stages.length as 3}
      current={stage}
      stepText={t('stageBar.step', { stage, count: stages.length })}
      stage={t(`stage.${stages[stage - 1]}.label`)}
    />
  )
}
```

### `src/flows/kyc/copy.json`

```json
{
  "stage.identity.label": "Verify your identity",
  "stage.identity.description": "PAN and personal details · about 2 min",
  "stage.bank.label": "Add your bank account",
  "stage.bank.description": "To add money and withdraw · about 1 min",
  "stage.fno.label": "Activate F&O (optional)",
  "stage.fno.description": "Needs a bank statement · about 2 min",
  "stageBar.step": "Step {stage} of {count}",
  "start.emailVerified": "Email verified",
  "start.actionsLabel": "Start",
  "start.cta": "Start",
  "start.title": "Let’s open your account",
  "start.description": "3 quick steps, about 5 minutes. Keep your PAN card handy.",
  "start.stepsLabel": "Account setup",
  "start.trust": "Your details are verified with SEBI-registered KRAs and stay encrypted.",
  "pan.screenTitle": "Verify identity",
  "pan.actionsLabel": "Continue",
  "pan.cta": "Continue",
  "pan.title": "Enter your PAN",
  "pan.description": "It links your trading account to your tax records",
  "pan.label": "PAN",
  "pan.placeholder": "ABCDE1234F",
  "pan.error": "A PAN has 5 letters, 4 digits and a letter",
  "pan.helper": "10 characters, as printed on your PAN card",
  "panFound.title": "Is this your PAN?",
  "panFound.description": "We found a PAN linked to your mobile number",
  "panFound.actionsLabel": "Confirm PAN",
  "panFound.use": "Yes, use this PAN",
  "panFound.other": "Enter a different PAN",
  "panFound.listLabel": "PAN found",
  "panFound.name": "Name",
  "panFound.pan": "PAN",
  "fetching.slowTitle": "Slow connection",
  "fetching.slowText": "This may take a little longer. Please keep the app open.",
  "fetching.title": "Getting your details",
  "fetching.description": "From the government database, so you don’t have to type them",
  "fetching.stepsLabel": "Fetching details",
  "fetching.step.pan": "PAN details",
  "fetching.step.personal": "Personal details",
  "fetching.step.bank": "Bank details",
  "details.screenTitle": "Confirm your details",
  "details.actionsLabel": "Confirm",
  "details.cta": "Confirm and continue",
  "details.personal.title": "Personal details",
  "details.personal.description": "From the government database. Something wrong? Contact support.",
  "details.personal.listLabel": "Personal details",
  "details.personal.name": "Full name",
  "details.personal.father": "Father’s name",
  "details.personal.dob": "Date of birth",
  "details.personal.occupation": "Occupation",
  "details.personal.marital": "Marital status",
  "details.segments.title": "What you’ll trade",
  "segment.cash.label": "Stocks & mutual funds",
  "segment.cash.description": "Always included",
  "segment.fno.label": "Futures & options (F&O)",
  "segment.fno.description": "Needs a bank statement — you’ll add it after the bank",
  "details.nominee.title": "Nominee",
  "details.nominee.description": "Who receives your holdings if something happens to you",
  "details.nominee.summary": "{relationship} · born {dob}",
  "details.nominee.add": "Add a nominee",
  "details.nominee.addDescription": "Recommended · you can skip this",
  "details.funds.title": "Unused funds",
  "details.funds.label": "Return unused funds to my bank every",
  "details.funds.value": "90 days",
  "details.declarations.title": "Declarations",
  "declaration.pep": "I am not a politically exposed person.",
  "declaration.resident": "I am an Indian resident — not a US person, US citizen / green card holder or tax resident of any other country.",
  "declaration.ddpi": "I accept the DDPI (Demat Debit and Pledge Instruction).",
  "declaration.mf": "I accept the BSE StAR MF terms.",
  "declaration.ecn": "Send contract notes (ECN) and other communications to my email.",
  "declaration.capable": "I am capable of operating my account on my own.",
  "declaration.sebi": "I have no past actions from SEBI or an exchange in the last 3 years.",
  "declaration.nominee": "Print my nominee details in my statements of holdings.",
  "details.declarations.agree": "I agree to all the declarations above",
  "risk.title": "Before you trade F&O",
  "risk.description": "Risk disclosure on derivatives (SEBI)",
  "risk.point.losses": "9 out of 10 individual traders in equity F&O made net losses.",
  "risk.point.average": "On average, loss makers lost close to ₹50,000.",
  "risk.point.lossCosts": "Loss makers spent an extra 28% of their net trading losses on transaction costs.",
  "risk.point.profitCosts": "Traders who made a profit spent 15% to 50% of it on transaction costs.",
  "risk.source": "Source: SEBI study, FY 2022–24.",
  "risk.actionsLabel": "Acknowledge",
  "risk.accept": "I understand",
  "nomineeForm.screenTitle": "Add a nominee",
  "nomineeForm.actionsLabel": "Nominee",
  "nomineeForm.skip": "Skip",
  "nomineeForm.save": "Save nominee",
  "nomineeForm.who": "Who is your nominee?",
  "nomineeForm.relationshipLabel": "Relationship",
  "relationship.Father": "Father",
  "relationship.Mother": "Mother",
  "relationship.Spouse": "Spouse",
  "relationship.Son": "Son",
  "relationship.Daughter": "Daughter",
  "relationship.Other": "Other",
  "nomineeForm.name": "Full name",
  "nomineeForm.namePlaceholder": "As on their ID",
  "nomineeForm.dob": "Date of birth",
  "nomineeForm.dobPlaceholder": "DD MMM YYYY",
  "nomineeForm.aadhaar": "Last 4 digits of Aadhaar",
  "nomineeForm.aadhaarPlaceholder": "1234",
  "nomineeForm.aadhaarHelper": "Only for identification — we don’t verify it",
  "nomineeForm.sameContact": "Same contact details as mine",
  "nomineeForm.sameContactDescription": "Address, email and phone number",
  "nomineeList.screenTitle": "Nominees",
  "nomineeList.actionsLabel": "Nominees",
  "nomineeList.addAnother": "Add another",
  "nomineeList.done": "Done",
  "nomineeList.summary": "{relationship} · born {dob}",
  "nomineeList.fine": "You can add up to 10 nominees and split your holdings between them. Change this anytime in Profile.",
  "nomineeAdded.title": "Nominee added",
  "dob.title": "Nominee’s date of birth",
  "dob.actionsLabel": "Date of birth",
  "dob.confirm": "Confirm",
  "dob.label": "Date of birth",
  "nomineeSheet.title": "Nominee details",
  "nomineeSheet.actionsLabel": "Nominee",
  "nomineeSheet.edit": "Edit",
  "nomineeSheet.done": "Done",
  "nomineeSheet.listLabel": "Nominee",
  "nomineeSheet.name": "Name",
  "nomineeSheet.relationship": "Relationship",
  "nomineeSheet.dob": "Date of birth",
  "nomineeSheet.aadhaar": "Aadhaar (last 4)",
  "nomineeSheet.share": "Share",
  "nomineeSheet.shareValue": "{share}%",
  "bank.screenTitle": "Add bank account",
  "bank.actionsLabel": "Verify",
  "bank.cta": "Verify account",
  "bank.title": "Add your bank account",
  "bank.description": "Money you add or withdraw only moves between this account and Lemonn",
  "bank.accountNumber": "Account number",
  "bank.accountNumberPlaceholder": "Your account number",
  "bank.confirmNumber": "Confirm account number",
  "bank.confirmNumberPlaceholder": "Type it again",
  "bank.ifsc": "IFSC",
  "bank.ifscPlaceholder": "e.g. HDFC0001234",
  "bank.ifscFound": "{bank} · {branch}",
  "bank.ifscHelper": "11 characters, on your cheque or passbook",
  "bankFound.title": "Use this bank account?",
  "bankFound.description": "We found it linked to your PAN",
  "bankFound.actionsLabel": "Bank account",
  "bankFound.use": "Use this account",
  "bankFound.other": "Add a different account",
  "bankFound.listLabel": "Bank account found",
  "bankFound.bank": "Bank",
  "bankFound.accountNumber": "Account number",
  "bankFound.ifsc": "IFSC",
  "bankFound.type": "Type",
  "bankVerifying.title": "Verifying your bank account",
  "bankVerifying.description": "We’re sending {amount} to it. It shows as “Lemonn” in your statement.",
  "bankVerifying.fine": "Takes a few seconds — please keep the app open",
  "bankVerified.title": "Bank account verified",
  "bankVerified.description": "{bank} {account}",
  "bankVerified.actionsLabel": "Next",
  "bankVerified.fno": "Activate F&O",
  "bankVerified.skip": "Skip for now",
  "bankVerified.stepsLabel": "Account setup",
  "bankVerified.step.identity": "Identity verified",
  "bankVerified.step.bank": "Bank account verified",
  "bankVerified.step.fno": "Activate F&O",
  "bankVerified.step.fnoDescription": "Share a bank statement · about 2 min",
  "fno.screenTitle": "Activate F&O",
  "fno.actionsLabel": "Bank statement",
  "fno.continue": "Continue to CAMSfinserv",
  "fno.later": "Do this later",
  "fno.title": "Share your bank statement",
  "fno.description": "SEBI needs proof of income before you can trade futures and options",
  "fno.why.aggregator.label": "Through CAMSfinserv",
  "fno.why.aggregator.description": "An RBI-regulated account aggregator — Lemonn never sees your bank login",
  "fno.why.readonly.label": "Read-only, one time",
  "fno.why.readonly.description": "The last 6 months of statements, only to check your income",
  "fno.why.time.label": "About 2 minutes",
  "fno.why.time.description": "Approve it with an OTP on CAMSfinserv",
  "fnoHandoff.title": "Opening CAMSfinserv",
  "fnoHandoff.description": "You’ll come back here once you approve",
  "fnoHandoff.provider": "CAMSfinserv · account aggregator",
  "fnoHandoff.step1": "Verify the mobile number with a 6-digit OTP",
  "fnoHandoff.step2": "Pick the bank account to share",
  "fnoHandoff.step3": "Approve sharing the statement",
  "fnoReceived.actionsLabel": "Continue",
  "fnoReceived.cta": "Continue",
  "fnoReceived.title": "Bank statement received",
  "fnoReceived.description": "We’re reviewing it. F&O usually activates within 24–48 hours — we’ll notify you.",
  "done.actionsLabel": "What next",
  "done.addMoney": "Add money",
  "done.explore": "Explore stocks first",
  "done.title": "You’re all set, {name}",
  "done.description": "Start investing in stocks and mutual funds today",
  "done.stepsLabel": "Account status",
  "done.step.identity": "Identity verified",
  "done.step.bank": "Bank account added",
  "done.step.fnoReview": "F&O under review",
  "done.step.fnoReviewDescription": "Usually 24–48 hours",
  "done.step.fnoOff": "F&O not activated",
  "done.step.fnoOffDescription": "Activate it anytime from Profile",
  "fetching.next": "Continue"
}
```

### `src/flows/kyc/copy.ts`

```ts
import { makeCopy } from '../../shared/copy'
import copy from './copy.json'

/** Every user-facing string of Account setup (KYC) is in copy.json: t('pan.title'), t('done.title', { name }). */
export const t = makeCopy('kyc', copy)
```

### `src/flows/kyc/data.ts`

```ts
import { bankAccount } from '../../shared/data/user'

/** The three stages shown at the start and the end of account setup (texts: copy.json stage.<id>.label / .description). */
export const stages = ['identity', 'bank', 'fno'] as const

/** What's fetched from the government (NSDL / KRA) database after PAN confirmation (texts: copy.json fetching.step.<id>). */
export const fetchSteps = ['pan', 'personal', 'bank'] as const

/** Segments the user can trade. Stocks & mutual funds are always on; F&O needs income proof. */
export type Segment = { id: 'cash' | 'fno'; required?: boolean }
export const segments: Segment[] = [{ id: 'cash', required: true }, { id: 'fno' }]

/** Regulatory declarations (the live app's list, reworded; texts: copy.json declaration.<id>). The user agrees to all of them once. */
export const declarations = ['pep', 'resident', 'ddpi', 'mf', 'ecn', 'capable', 'sebi', 'nominee'] as const

/** Running-account settlement: how often unused funds go back to the bank. */
export const settlementOptions = ['30 days', '90 days']

export type Relationship = 'Mother' | 'Father' | 'Spouse' | 'Son' | 'Daughter' | 'Other'
export const relationships: Relationship[] = ['Father', 'Mother', 'Spouse', 'Son', 'Daughter', 'Other']

export type Nominee = { name: string; relationship: Relationship; dob: string; aadhaarLast4: string; share: number }
export const nominee: Nominee = { name: 'Suresh Mehta', relationship: 'Father', dob: '27 Apr 1967', aadhaarLast4: '2390', share: 100 }

/** Bank found through the PAN / mobile (shown for confirmation) and the ₹1 penny-drop check. */
export const foundBank = bankAccount
export const PENNY_DROP = 1

/** SEBI's mandated F&O risk disclosure (summary; texts: copy.json risk.point.<id>). */
export const riskDisclosure = ['losses', 'average', 'lossCosts', 'profitCosts'] as const
```

### `src/flows/kyc/index.tsx`

```tsx
import { Aerobar } from '@l3/components/Aerobar'
import { Icon } from '@l3/components/Icon'
import { msCheckCircle } from '@l3/icons/material'
import { user } from '../../shared/data/user'
import type { Flow, FlowScreen } from '../types'
import { KycFieldStyle } from '../../shared/ui/FieldStyle'
import { t } from './copy'
import { Bank } from './screens/Bank'
import { Details } from './screens/Details'
import { Done } from './screens/Done'
import { Fetching } from './screens/Fetching'
import { FnoConsent, FnoHandoff, FnoReceived } from './screens/Fno'
import { NomineeForm, NomineeList } from './screens/Nominee'
import { Pan } from './screens/Pan'
import { Start } from './screens/Start'
import { BankFoundSheet, BankVerifiedSheet, VerifyingBankSheet } from './sheets/BankSheets'
import { DobSheet } from './sheets/DobSheet'
import { NomineeSheet } from './sheets/NomineeSheet'
import { PanFoundSheet } from './sheets/PanFoundSheet'
import { RiskSheet } from './sheets/RiskSheet'

const nomineeAdded = () => <Aerobar floating type="success" emphasis="primary" icon={<Icon icon={msCheckCircle} />} heading={t('nomineeAdded.title')} />

/**
 * Account setup (KYC) — after Login: identity (PAN + government fetch), details & declarations, nominee, bank
 * (penny drop), F&O activation via the CAMSfinserv account aggregator, then "You're all set" → First deposit.
 */
/** The KYC setting "Input field" (V1 / V2, Account opening's option) reaches this flow's L3 fields too. */
const withFieldStyle = (s: FlowScreen): FlowScreen => ({ ...s, render: (go) => <KycFieldStyle>{s.render(go)}</KycFieldStyle> })

export const kyc: Flow = {
  id: 'kyc',
  title: 'Account setup',
  description: 'KYC after login: PAN, details and declarations, nominee, bank account and F&O activation.',
  figmaFile: 'sG24GPizTdwbMBxLm0IpTA',
  sections: [
    { id: 'identity', title: 'Identity' },
    { id: 'details', title: 'Details & nominee' },
    { id: 'bank', title: 'Bank account' },
    { id: 'fno', title: 'Activate F&O' },
    { id: 'done', title: 'Done' },
  ],
  screens: ([
    { id: 'kyc-01', section: 'identity', name: 'Start', figma: '5436:7920', note: 'Arrives with the "Email verified" toast from Login.', render: (go) => <Start onStart={() => go('kyc-02')} /> },
    {
      id: 'kyc-02', section: 'identity', name: 'PAN found', figma: '5436:7921',
      note: 'The PAN linked to the mobile number, masked, for confirmation.',
      render: (go) => <Pan sheet={<PanFoundSheet onUse={() => go('kyc-04')} onOther={() => go('kyc-03')} />} onBack={() => go('kyc-01')} />,
    },
    { id: 'kyc-03', section: 'identity', name: 'PAN · typed', figma: '5436:7922', render: (go) => <Pan value={user.pan} onBack={() => go('kyc-01')} onSubmit={() => go('kyc-04')} /> },
    { id: 'kyc-04', section: 'identity', name: 'Getting your details', figma: '5436:7923', note: 'Moves on by itself when the three come back.', render: () => <Fetching done={1} next="kyc-06" /> },
    { id: 'kyc-21', stateOf: 'kyc-04', section: 'identity', name: 'Getting your details → brokerage plan', figma: '4375:27294', note: 'The KYC walkthrough (rewards-04): the Lemonn lemon searching (Figma 4375:27835) over PAN, personal and bank details coming back one after another (0.9 s each); a tap anywhere opens the brokerage plan (rewards-01) — the plan is offered just after PAN verification.', render: (go) => <Fetching complete onNext={() => go('rewards-01')} /> },
    { id: 'kyc-05', stateOf: 'kyc-04', section: 'identity', name: 'Getting your details · slow network', figma: '5436:7924', render: () => <Fetching done={3} slow next="kyc-06" /> },

    { id: 'kyc-06', section: 'details', name: 'Confirm details', figma: '5436:7925', note: 'Confirm turns on when the declarations are agreed.', render: (go) => <Details onBack={() => go('kyc-03')} onFno={() => go('kyc-07')} onAddNominee={() => go('kyc-08')} onConfirm={() => go('kyc-13')} /> },
    { id: 'kyc-07', section: 'details', name: 'F&O risk disclosure', figma: '5436:7932', note: 'Shown when F&O is ticked.', render: (go) => <Details sheet={<RiskSheet onAccept={() => go('kyc-06')} onClose={() => go('kyc-06')} />} /> },
    { id: 'kyc-08', section: 'details', name: 'Add a nominee', figma: '5436:7926', render: (go) => <NomineeForm onBack={() => go('kyc-06')} onDob={() => go('kyc-09')} onSkip={() => go('kyc-06')} /> },
    { id: 'kyc-09', section: 'details', name: 'Nominee · date of birth', figma: '5436:7927', render: (go) => <NomineeForm filled sheet={<DobSheet onConfirm={() => go('kyc-10')} onClose={() => go('kyc-08')} />} /> },
    { id: 'kyc-10', section: 'details', name: 'Nominees', figma: '5436:7928', render: (go) => <NomineeList onBack={() => go('kyc-08')} onAdd={() => go('kyc-08')} onDone={() => go('kyc-11')} /> },
    { id: 'kyc-11', section: 'details', name: 'Confirm details · nominee added', figma: '5436:7933', render: (go) => <Details withNominee agreed toast={nomineeAdded()} onBack={() => go('kyc-03')} onFno={() => go('kyc-07')} onNominee={() => go('kyc-12')} onConfirm={() => go('kyc-13')} /> },
    { id: 'kyc-12', section: 'details', name: 'Nominee details', figma: '5436:7931', render: (go) => <Details withNominee agreed sheet={<NomineeSheet onClose={() => go('kyc-11')} onEdit={() => go('kyc-08')} />} /> },

    { id: 'kyc-13', section: 'bank', name: 'Bank account found', figma: '5436:7934', render: (go) => <Bank sheet={<BankFoundSheet onUse={() => go('kyc-15')} onOther={() => go('kyc-14')} />} /> },
    { id: 'kyc-14', section: 'bank', name: 'Bank account · typed', figma: '5436:7934', render: (go) => <Bank filled onBack={() => go('kyc-11')} onVerify={() => go('kyc-15')} /> },
    { id: 'kyc-15', section: 'bank', name: 'Verifying bank (₹1)', figma: '5436:7935', note: 'Penny drop. Moves on by itself.', render: () => <Bank filled sheet={<VerifyingBankSheet next="kyc-16" />} /> },
    { id: 'kyc-16', section: 'bank', name: 'Bank verified', figma: '5436:7936', render: (go) => <Bank filled sheet={<BankVerifiedSheet onFno={() => go('kyc-17')} onSkip={() => go('kyc-20')} />} /> },

    { id: 'kyc-17', section: 'fno', name: 'Share bank statement', figma: '5436:7937', render: (go) => <FnoConsent onBack={() => go('kyc-16')} onContinue={() => go('kyc-18')} onLater={() => go('kyc-20')} /> },
    { id: 'kyc-18', section: 'fno', name: 'CAMSfinserv (external)', figma: '5436:7938', note: 'Handoff placeholder: CAMSfinserv’s own OTP, account and consent pages (frames 5436:7939, 5436:7913, 5436:7940) are not built by Lemonn.', render: (go) => <FnoHandoff next="kyc-19" onBack={() => go('kyc-17')} /> },
    { id: 'kyc-19', section: 'fno', name: 'Statement received', figma: '5436:7941', render: (go) => <FnoReceived onContinue={() => go('kyc-20')} /> },

    { id: 'kyc-20', section: 'done', name: 'You’re all set', figma: '5436:7951', note: 'Replaces the live "KYC already completed" web page. Add money → First deposit.', render: (go) => <Done onAddMoney={() => go('deposit-01')} onExplore={() => go('stocks-01')} /> },
  ] as FlowScreen[]).map(withFieldStyle),
}
```

### `src/flows/kyc/screens/Bank.tsx`

```tsx
import type { ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Section } from '@l3/components/Section'
import { TextField } from '@l3/components/TextField'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { StageBar } from '../components/StageBar'
import { t } from '../copy'
import { foundBank } from '../data'
import styles from './Kyc.module.css'

/**
 * kyc-13 / 14 · Bank account: number twice + IFSC (the IFSC shows the bank and branch once valid). The account found
 * for the PAN opens as a sheet first (kyc-13).
 */
export function Bank({ filled = false, sheet, onBack, onVerify }: { filled?: boolean; sheet?: ReactNode; onBack?: () => void; onVerify?: () => void }) {
  return (
    <Screen
      top={<Actionbar title={t('bank.screenTitle')} onBack={onBack} bottom={<StageBar stage={2} />} />}
      sheet={sheet}
      bottom={<ButtonGroup aria-label={t('bank.actionsLabel')}><Button disabled={!filled} onClick={onVerify}>{t('bank.cta')}</Button></ButtonGroup>}
    >
      <Intro title={t('bank.title')} description={t('bank.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <TextField label={t('bank.accountNumber')} inputMode="numeric" readOnly value={filled ? foundBank.accountNumber : ''} placeholder={t('bank.accountNumberPlaceholder')} />
        <TextField label={t('bank.confirmNumber')} inputMode="numeric" readOnly value={filled ? foundBank.accountNumber : ''} placeholder={t('bank.confirmNumberPlaceholder')} />
        <TextField
          label={t('bank.ifsc')}
          readOnly
          value={filled ? foundBank.ifsc : ''}
          placeholder={t('bank.ifscPlaceholder')}
          status={filled ? 'success' : undefined}
          helperText={filled ? t('bank.ifscFound', { bank: foundBank.bank, branch: foundBank.branch }) : t('bank.ifscHelper')}
        />
      </Section>
    </Screen>
  )
}
```

### `src/flows/kyc/screens/Details.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Card } from '@l3/components/Card'
import { Checkbox } from '@l3/components/Checkbox'
import { Icon } from '@l3/components/Icon'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { ListCell } from '@l3/components/ListCell'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Select } from '@l3/components/Select'
import { Stack } from '@l3/components/Stack'
import { Tag } from '@l3/components/Tag'
import { msChevronRight, msPersonAdd } from '@l3/icons/material'
import { user } from '../../../shared/data/user'
import { Screen } from '../../../shared/ui/Screen'
import { StageBar } from '../components/StageBar'
import { t } from '../copy'
import { declarations, nominee, segments } from '../data'
import styles from './Kyc.module.css'

type Props = {
  /** A nominee has been added (shows their row instead of "Add a nominee"). */
  withNominee?: boolean
  /** Declarations already agreed (board states). */
  agreed?: boolean
  toast?: ReactNode
  sheet?: ReactNode
  onBack?: () => void
  onFno?: () => void
  onAddNominee?: () => void
  onNominee?: () => void
  onConfirm?: () => void
}

/**
 * kyc-06 / 07 / 11 / 12 · Confirm details: what came back from the government database (read-only), trading
 * segments, nominee, settlement and the declarations — agreed once with one checkbox. Confirm needs that tick.
 */
export function Details({ withNominee = false, agreed: initialAgreed = false, toast, sheet, onBack, onFno, onAddNominee, onNominee, onConfirm }: Props) {
  const [agreed, setAgreed] = useState(initialAgreed)
  return (
    <Screen
      top={<Actionbar title={t('details.screenTitle')} onBack={onBack} bottom={<StageBar stage={1} />} />}
      toast={toast}
      sheet={sheet}
      bottom={<ButtonGroup aria-label={t('details.actionsLabel')}><Button variant="secondary" disabled={!agreed} onClick={onConfirm}>{t('details.cta')}</Button></ButtonGroup>}
    >
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Stack as="section" gap="16">
          <SectionHeader title={t('details.personal.title')} description={t('details.personal.description')} />
          <KeyValueList variant="card" aria-label={t('details.personal.listLabel')}>
            <KeyValueRow label={t('details.personal.name')} value={user.name} />
            <KeyValueRow label={t('details.personal.father')} value={user.fatherName} />
            <KeyValueRow label={t('details.personal.dob')} value={user.dob} />
            <KeyValueRow label={t('details.personal.occupation')} value={user.occupation} />
            <KeyValueRow label={t('details.personal.marital')} value={user.maritalStatus} />
          </KeyValueList>
        </Stack>

        <Stack as="section" gap="16">
          <SectionHeader title={t('details.segments.title')} />
          <Stack gap="08">
            {segments.map((s) => (
              <ListCell
                key={s.id}
                variant="card"
                as="label"
                label={t(`segment.${s.id}.label`)}
                description={t(`segment.${s.id}.description`)}
                multiline
                trailing={<Checkbox defaultChecked disabled={s.required} onChange={s.id === 'fno' ? (e) => e.target.checked && onFno?.() : undefined} />}
              />
            ))}
          </Stack>
        </Stack>

        <Stack as="section" gap="16">
          <SectionHeader title={t('details.nominee.title')} description={t('details.nominee.description')} />
          {withNominee ? (
            <ListCell variant="card" as="button" label={nominee.name} description={t('details.nominee.summary', { relationship: nominee.relationship, dob: nominee.dob })} trailing={<Tag color="neutral">{nominee.share}%</Tag>} iconRight={<Icon icon={msChevronRight} />} onClick={onNominee} />
          ) : (
            <ListCell variant="card" as="button" iconLeft={<Icon icon={msPersonAdd} />} label={t('details.nominee.add')} description={t('details.nominee.addDescription')} iconRight={<Icon icon={msChevronRight} />} onClick={onAddNominee} />
          )}
        </Stack>

        <Stack as="section" gap="16">
          <SectionHeader title={t('details.funds.title')} />
          <ListCell variant="card" label={t('details.funds.label')} multiline trailing={<Select size="sm" onClick={() => {}}>{t('details.funds.value')}</Select>} />
        </Stack>

        <Stack as="section" gap="16">
          <SectionHeader title={t('details.declarations.title')} />
          <Card>
            <ul className={styles.bullets}>{declarations.map((d) => <li key={d} className={styles.fine}>{t(`declaration.${d}`)}</li>)}</ul>
          </Card>
          <ListCell variant="card" as="label" label={t('details.declarations.agree')} multiline trailing={<Checkbox checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />} />
        </Stack>
      </Section>
    </Screen>
  )
}
```

### `src/flows/kyc/screens/Done.tsx`

```tsx
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Card } from '@l3/components/Card'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { Steps } from '@l3/components/Steps'
import { msCelebration } from '@l3/icons/material'
import { user } from '../../../shared/data/user'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import { t } from '../copy'
import styles from './Kyc.module.css'

/** kyc-20 · Account ready. Stocks and mutual funds work now; F&O follows its review. Next: add money (or look around). */
export function Done({ fnoUnderReview = true, onAddMoney, onExplore }: { fnoUnderReview?: boolean; onAddMoney?: () => void; onExplore?: () => void }) {
  return (
    <Screen
      bottom={
        <ButtonGroup aria-label={t('done.actionsLabel')}>
          <Button variant="brand" onClick={onAddMoney}>{t('done.addMoney')}</Button>
          <Button variant="secondary" onClick={onExplore}>{t('done.explore')}</Button>
        </ButtonGroup>
      }
    >
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Spot icon={msCelebration} tone="brand" />} title={t('done.title', { name: user.name.split(' ')[0] })} description={t('done.description')} />
          <Card>
            <Steps
              label={t('done.stepsLabel')}
              steps={[
                { label: t('done.step.identity'), state: 'done' },
                { label: t('done.step.bank'), state: 'done' },
                fnoUnderReview
                  ? { label: t('done.step.fnoReview'), description: t('done.step.fnoReviewDescription'), state: 'loading' }
                  : { label: t('done.step.fnoOff'), description: t('done.step.fnoOffDescription'), state: 'todo' },
              ]}
            />
          </Card>
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/kyc/screens/Fetching.tsx`

```tsx
import { useEffect, useState } from 'react'
import { Aerobar } from '@l3/components/Aerobar'
import { Card } from '@l3/components/Card'
import { Icon } from '@l3/components/Icon'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { Steps, type StepState } from '@l3/components/Steps'
import { msDatabase, msWifiOff } from '@l3/icons/material'
import { useAutoAdvance } from '../../../shared/prototype'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import { t } from '../copy'
import { fetchSteps } from '../data'
import styles from './Kyc.module.css'
import lemon from '../assets/lemon-searching.png' // Figma 4375:27835's lemon with the magnifier, cropped

/** kyc-21: how long each of the three takes to come back (ms). */
const STEP_MS = 900

/**
 * kyc-04 / 05 · Fetching PAN, personal and bank details from the government (KRA / NSDL) database.
 * `done` = how many of the three are back. A slow connection shows a warning toast (kyc-05) — the wait continues.
 */
export function Fetching({ done = 1, slow = false, next, complete = false, onNext }: { done?: number; slow?: boolean; next?: string; complete?: boolean; onNext?: () => void }) {
  // `complete` (kyc-21): the three come back one after another, under the Lemonn lemon searching; a tap anywhere moves on
  // (to the brokerage plan) — the walkthrough is clicked through.
  const [got, setGot] = useState(complete ? 0 : done)
  useEffect(() => {
    if (!complete || got >= fetchSteps.length) return
    const id = window.setTimeout(() => setGot(got + 1), STEP_MS)
    return () => window.clearTimeout(id)
  }, [complete, got])
  useAutoAdvance(onNext ? undefined : next, complete ? STEP_MS * fetchSteps.length + 700 : 2600)
  const state = (i: number): StepState => (i < got ? 'done' : i === got ? 'loading' : 'todo')
  return (
    <Screen
      toast={slow && <Aerobar floating type="warning" icon={<Icon icon={msWifiOff} />} heading={t('fetching.slowTitle')} paragraph={t('fetching.slowText')} />}
    >
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro
            align="center"
            art={complete ? <img className={styles.lemon} src={lemon} alt="" aria-hidden="true" /> : <Spot icon={msDatabase} tone="discover" />}
            title={t('fetching.title')}
            description={t('fetching.description')}
          />
          <Card variant="filled">
            <Steps label={t('fetching.stepsLabel')} steps={fetchSteps.map((id, i) => ({ label: t(`fetching.step.${id}`), state: state(i) }))} />
          </Card>
        </Section>
      </Stack>
      {onNext && <button type="button" className={styles.tapNext} aria-label={t('fetching.next')} onClick={onNext} />}
    </Screen>
  )
}
```

### `src/flows/kyc/screens/Fno.tsx`

```tsx
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Card } from '@l3/components/Card'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Loader } from '@l3/components/Loader'
import { Section } from '@l3/components/Section'
import { Stack } from '@l3/components/Stack'
import { msCheckCircle, msLock, msReceiptLong, msSchedule, msVerifiedUser } from '@l3/icons/material'
import { useAutoAdvance } from '../../../shared/prototype'
import { External } from '../../../shared/ui/External'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { Spot } from '../../../shared/ui/Spot'
import { StageBar } from '../components/StageBar'
import { t } from '../copy'
import styles from './Kyc.module.css'
import cardRow from '../../../shared/ui/CardRow.module.css'

const why = [
  { icon: msVerifiedUser, id: 'aggregator' },
  { icon: msLock, id: 'readonly' },
  { icon: msSchedule, id: 'time' },
] as const

/** kyc-17 · Why a bank statement is needed for F&O and how it's fetched, before handing off to CAMSfinserv. */
export function FnoConsent({ onBack, onContinue, onLater }: { onBack?: () => void; onContinue?: () => void; onLater?: () => void }) {
  return (
    <Screen
      top={<Actionbar title={t('fno.screenTitle')} onBack={onBack} bottom={<StageBar stage={3} />} />}
      bottom={
        <ButtonGroup aria-label={t('fno.actionsLabel')}>
          <Button onClick={onContinue}>{t('fno.continue')}</Button>
          <Button variant="secondary" onClick={onLater}>{t('fno.later')}</Button>
        </ButtonGroup>
      }
    >
      <Intro art={<Spot icon={msReceiptLong} tone="discover" size="md" />} title={t('fno.title')} description={t('fno.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Card variant="filled">
          <Stack gap="16">
            {why.map((w) => <ListCell className={cardRow.flush} key={w.id} iconLeft={<Icon icon={w.icon} />} label={t(`fno.why.${w.id}.label`)} description={t(`fno.why.${w.id}.description`)} multiline />)}
          </Stack>
        </Card>
      </Section>
    </Screen>
  )
}

/** kyc-18 · HANDOFF: the account aggregator's own pages (not built by Lemonn). Returns to kyc-19 when approved. */
export function FnoHandoff({ next, onBack }: { next?: string; onBack?: () => void }) {
  useAutoAdvance(next, 3000)
  return (
    <Screen top={<Actionbar title={t('fno.screenTitle')} onBack={onBack} />}>
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro align="center" art={<Loader size="lg" label={null} />} title={t('fnoHandoff.title')} description={t('fnoHandoff.description')} />
          <External provider={t('fnoHandoff.provider')} steps={[t('fnoHandoff.step1'), t('fnoHandoff.step2'), t('fnoHandoff.step3')]} />
        </Section>
      </Stack>
    </Screen>
  )
}

/** kyc-19 · Back from CAMSfinserv: statement received, F&O under review. */
export function FnoReceived({ onContinue }: { onContinue?: () => void }) {
  return (
    <Screen bottom={<ButtonGroup aria-label={t('fnoReceived.actionsLabel')}><Button onClick={onContinue}>{t('fnoReceived.cta')}</Button></ButtonGroup>}>
      <Stack justify="center" className={styles.fill}>
        <Section paddingBlock="24" paddingInline="16" gap="24">
          <Intro
            align="center"
            art={<Spot icon={msCheckCircle} tone="success" />}
            title={t('fnoReceived.title')}
            description={t('fnoReceived.description')}
          />
        </Section>
      </Stack>
    </Screen>
  )
}
```

### `src/flows/kyc/screens/Kyc.module.css`

```css
/* Account-setup screens: layout is L3 Section / Stack; only text styles and what those blocks don't cover live here. */

/* The centred status screens: the Stack fills the body so justify="center" centres the Section vertically. */
.fill {
  flex: 1;
}

.fine {
  margin: 0;
  font: var(--l3-text-description-12);
  color: var(--l3-content-secondary);
}

.fineCentre {
  text-align: center;
}

/* A bulleted list: a Stack would drop the bullets (it sets list-style: none) and has no left indent for them. */
.bullets {
  display: flex;
  flex-direction: column;
  gap: var(--l3-spacing-08);
  margin: 0;
  padding-left: var(--l3-spacing-24);
  font: var(--l3-text-description-14);
  color: var(--l3-content-primary);
}

/* kyc-21: the Lemonn lemon searching (Figma 4375:27835's art, cropped), floating gently while the details come in. */
.lemon {
  display: block;
  width: calc(var(--l3-size-128) * 1.25);
  height: auto;
  margin-inline: auto;
  animation: lemonFloat 2.4s ease-in-out infinite alternate;
}

@keyframes lemonFloat { from { translate: 0 0; rotate: -2deg; } to { translate: 0 calc(var(--l3-spacing-06) * -1); rotate: 2deg; } }

/* kyc-21 in the walkthrough: a tap anywhere goes on. */
.tapNext {
  position: absolute;
  inset: 0;
  z-index: 1;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  .lemon { animation: none; }
}
```

### `src/flows/kyc/screens/Nominee.tsx`

```tsx
import { useState, type ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Checkbox } from '@l3/components/Checkbox'
import { Icon } from '@l3/components/Icon'
import { ListCell } from '@l3/components/ListCell'
import { Section } from '@l3/components/Section'
import { SectionHeader } from '@l3/components/SectionHeader'
import { Stack } from '@l3/components/Stack'
import { Tabs } from '@l3/components/Tabs'
import { Tag } from '@l3/components/Tag'
import { TextField } from '@l3/components/TextField'
import { msCalendarMonth } from '@l3/icons/material'
import { Screen } from '../../../shared/ui/Screen'
import { t } from '../copy'
import { nominee, relationships, type Relationship } from '../data'
import styles from './Kyc.module.css'

type FormProps = {
  filled?: boolean
  sheet?: ReactNode
  onBack?: () => void
  onDob?: () => void
  onSave?: () => void
  onSkip?: () => void
}

/**
 * kyc-08 / 09 · Add a nominee: relationship (one choice), name, date of birth (sheet), last 4 of Aadhaar (not
 * validated), and "same address, email and phone as mine". Save turns on when everything's filled.
 */
export function NomineeForm({ filled = false, sheet, onBack, onDob, onSave, onSkip }: FormProps) {
  const [relationship, setRelationship] = useState<Relationship | ''>(filled ? nominee.relationship : '')
  const ready = filled && relationship !== ''
  return (
    <Screen
      top={<Actionbar title={t('nomineeForm.screenTitle')} onBack={onBack} />}
      sheet={sheet}
      bottom={
        <ButtonGroup aria-label={t('nomineeForm.actionsLabel')} direction="horizontal">
          <Button variant="secondary" onClick={onSkip}>{t('nomineeForm.skip')}</Button>
          <Button disabled={!ready} onClick={onSave}>{t('nomineeForm.save')}</Button>
        </ButtonGroup>
      }
    >
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Stack as="section" gap="16">
          <SectionHeader title={t('nomineeForm.who')} />
          <Tabs
            aria-label={t('nomineeForm.relationshipLabel')}
            appearance="pill"
            emphasis="secondary"
            behavior="toggle"
            items={relationships.map((r) => ({ value: r, label: t(`relationship.${r}`) }))}
            value={relationship}
            onChange={(v) => setRelationship(v as Relationship)}
          />
        </Stack>
        <Stack as="section" gap="16">
          <TextField label={t('nomineeForm.name')} placeholder={t('nomineeForm.namePlaceholder')} defaultValue={filled ? nominee.name : ''} />
          <TextField label={t('nomineeForm.dob')} placeholder={t('nomineeForm.dobPlaceholder')} value={filled ? nominee.dob : ''} readOnly iconRight={<Icon icon={msCalendarMonth} />} onClick={onDob} />
          <TextField label={t('nomineeForm.aadhaar')} placeholder={t('nomineeForm.aadhaarPlaceholder')} inputMode="numeric" maxLength={4} defaultValue={filled ? nominee.aadhaarLast4 : ''} helperText={t('nomineeForm.aadhaarHelper')} />
          <ListCell variant="card" as="label" multiline label={t('nomineeForm.sameContact')} description={t('nomineeForm.sameContactDescription')} trailing={<Checkbox defaultChecked />} />
        </Stack>
      </Section>
    </Screen>
  )
}

/** kyc-10 · Nominees saved: each with their share (100% for one). Add another or finish. */
export function NomineeList({ onBack, onAdd, onDone }: { onBack?: () => void; onAdd?: () => void; onDone?: () => void }) {
  return (
    <Screen
      top={<Actionbar title={t('nomineeList.screenTitle')} onBack={onBack} />}
      bottom={
        <ButtonGroup aria-label={t('nomineeList.actionsLabel')} direction="horizontal">
          <Button variant="secondary" onClick={onAdd}>{t('nomineeList.addAnother')}</Button>
          <Button onClick={onDone}>{t('nomineeList.done')}</Button>
        </ButtonGroup>
      }
    >
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <ListCell variant="card" label={nominee.name} description={t('nomineeList.summary', { relationship: nominee.relationship, dob: nominee.dob })} trailing={<Tag color="neutral">{nominee.share}%</Tag>} />
        <p className={styles.fine}>{t('nomineeList.fine')}</p>
      </Section>
    </Screen>
  )
}
```

### `src/flows/kyc/screens/Pan.tsx`

```tsx
import type { ReactNode } from 'react'
import { Actionbar } from '@l3/components/Actionbar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Section } from '@l3/components/Section'
import { TextField } from '@l3/components/TextField'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { StageBar } from '../components/StageBar'
import { t } from '../copy'
import styles from './Kyc.module.css'

/** kyc-02 / 03 · PAN. A PAN found for the mobile number opens as a sheet first (kyc-02); otherwise type it (kyc-03). */
export function Pan({ value = '', sheet, onBack, onSubmit }: { value?: string; sheet?: ReactNode; onBack?: () => void; onSubmit?: () => void }) {
  const valid = /^[A-Z]{5}\d{4}[A-Z]$/.test(value)
  return (
    <Screen
      top={<Actionbar title={t('pan.screenTitle')} onBack={onBack} bottom={<StageBar stage={1} />} />}
      bottom={<ButtonGroup aria-label={t('pan.actionsLabel')}><Button fullWidth variant="buy" disabled={!valid} onClick={onSubmit}>{t('pan.cta')}</Button></ButtonGroup>}
      sheet={sheet}
    >
      <Intro title={t('pan.title')} description={t('pan.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <TextField
          label={t('pan.label')}
          value={value}
          placeholder={t('pan.placeholder')}
          readOnly
          autoCapitalize="characters"
          helperText={value && !valid ? t('pan.error') : t('pan.helper')}
          status={value && !valid ? 'error' : undefined}
        />
      </Section>
    </Screen>
  )
}
```

### `src/flows/kyc/screens/Start.tsx`

```tsx
import { Aerobar } from '@l3/components/Aerobar'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Card } from '@l3/components/Card'
import { Icon } from '@l3/components/Icon'
import { Section } from '@l3/components/Section'
import { Steps } from '@l3/components/Steps'
import { msCheckCircle } from '@l3/icons/material'
import { Intro } from '../../../shared/ui/Intro'
import { Screen } from '../../../shared/ui/Screen'
import { t } from '../copy'
import { stages } from '../data'
import styles from './Kyc.module.css'

/**
 * kyc-01 · Account setup overview: three stages and how long they take. Arrives with an "Email verified" toast.
 * No top bar: there's nothing to put in it (no back, title or action), so the content starts 24 below the status bar.
 */
export function Start({ emailVerified = true, onStart }: { emailVerified?: boolean; onStart?: () => void }) {
  return (
    <Screen
      toast={emailVerified && <Aerobar floating type="success" emphasis="primary" icon={<Icon icon={msCheckCircle} />} heading={t('start.emailVerified')} />}
      bottom={<ButtonGroup aria-label={t('start.actionsLabel')}><Button onClick={onStart}>{t('start.cta')}</Button></ButtonGroup>}
    >
      <Intro title={t('start.title')} description={t('start.description')} />
      <Section paddingBlock="24" paddingInline="16" gap="24">
        <Card>
          <Steps label={t('start.stepsLabel')} steps={stages.map((s, i) => ({ label: t(`stage.${s}.label`), description: t(`stage.${s}.description`), state: i === 0 ? 'current' : 'todo' }))} />
        </Card>
        <p className={styles.fine}>{t('start.trust')}</p>
      </Section>
    </Screen>
  )
}
```

### `src/flows/kyc/sheets/BankSheets.tsx`

```tsx
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Loader } from '@l3/components/Loader'
import { Stack } from '@l3/components/Stack'
import { Steps } from '@l3/components/Steps'
import { msAccountBalance, msCheckCircle } from '@l3/icons/material'
import { useAutoAdvance } from '../../../shared/prototype'
import { inr, mask } from '../../../shared/data/format'
import { Sheet } from '../../../shared/ui/Sheet'
import { Spot } from '../../../shared/ui/Spot'
import { t } from '../copy'
import { foundBank, PENNY_DROP } from '../data'
import styles from '../screens/Kyc.module.css'

/** kyc-13 · A bank account linked to the PAN was found: use it, or add another. */
export function BankFoundSheet({ onUse, onOther }: { onUse?: () => void; onOther?: () => void }) {
  const id = useId()
  return (
    <Sheet
      labelledBy={id}
      onClose={onOther}
      header={<BottomSheetHeader size="lg" headingId={id} icon={<Spot icon={msAccountBalance} tone="discover" size="md" />} heading={t('bankFound.title')} description={t('bankFound.description')} />}
      footer={
        <ButtonGroup aria-label={t('bankFound.actionsLabel')}>
          <Button onClick={onUse}>{t('bankFound.use')}</Button>
          <Button variant="secondary" onClick={onOther}>{t('bankFound.other')}</Button>
        </ButtonGroup>
      }
    >
      <Stack gap="16">
        <KeyValueList variant="card" aria-label={t('bankFound.listLabel')}>
          <KeyValueRow label={t('bankFound.bank')} value={foundBank.bank} />
          <KeyValueRow label={t('bankFound.accountNumber')} value={mask(foundBank.accountNumber, 0, 4)} />
          <KeyValueRow label={t('bankFound.ifsc')} value={foundBank.ifsc} />
          <KeyValueRow label={t('bankFound.type')} value={foundBank.type} />
        </KeyValueList>
      </Stack>
    </Sheet>
  )
}

/** kyc-15 · Penny drop: ₹1 is sent to the account to prove it's the user's. Can't be dismissed. */
export function VerifyingBankSheet({ next }: { next?: string }) {
  useAutoAdvance(next, 2200)
  const id = useId()
  return (
    <Sheet
      labelledBy={id}
      header={<BottomSheetHeader size="lg" headingId={id} icon={<Loader size="lg" label={null} />} heading={t('bankVerifying.title')} description={t('bankVerifying.description', { amount: inr(PENNY_DROP, 0) })} />}
    >
      <p className={`${styles.fine} ${styles.fineCentre}`}>{t('bankVerifying.fine')}</p>
    </Sheet>
  )
}

/** kyc-16 · Bank verified. F&O is the last (optional) step — it needs a bank statement. */
export function BankVerifiedSheet({ onFno, onSkip }: { onFno?: () => void; onSkip?: () => void }) {
  const id = useId()
  return (
    <Sheet
      labelledBy={id}
      header={<BottomSheetHeader size="lg" headingId={id} icon={<Spot icon={msCheckCircle} tone="success" size="md" />} heading={t('bankVerified.title')} description={t('bankVerified.description', { bank: foundBank.bank, account: mask(foundBank.accountNumber, 0, 4) })} />}
      footer={
        <ButtonGroup aria-label={t('bankVerified.actionsLabel')}>
          <Button onClick={onFno}>{t('bankVerified.fno')}</Button>
          <Button variant="secondary" onClick={onSkip}>{t('bankVerified.skip')}</Button>
        </ButtonGroup>
      }
    >
      <Stack gap="16">
        <Steps
          label={t('bankVerified.stepsLabel')}
          steps={[
            { label: t('bankVerified.step.identity'), state: 'done' },
            { label: t('bankVerified.step.bank'), state: 'done' },
            { label: t('bankVerified.step.fno'), description: t('bankVerified.step.fnoDescription'), state: 'current' },
          ]}
        />
      </Stack>
    </Sheet>
  )
}
```

### `src/flows/kyc/sheets/DobSheet.tsx`

```tsx
import { useId, useState } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { DatePicker } from '@l3/components/DatePicker'
import { Stack } from '@l3/components/Stack'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import styles from '../screens/Kyc.module.css'

/** kyc-09 · Nominee's date of birth (L3 DatePicker in a sheet; no future dates). */
export function DobSheet({ onConfirm, onClose }: { onConfirm?: () => void; onClose?: () => void }) {
  const id = useId()
  const [date, setDate] = useState<Date | null>(new Date(1967, 3, 27))
  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      header={<BottomSheetHeader headingId={id} heading={t('dob.title')} />}
      footer={<ButtonGroup aria-label={t('dob.actionsLabel')}><Button disabled={!date} onClick={onConfirm}>{t('dob.confirm')}</Button></ButtonGroup>}
    >
      <Stack gap="16">
        <DatePicker label={t('dob.label')} value={date} onChange={setDate} max={new Date()} initialMonth={new Date(1967, 3, 1)} />
      </Stack>
    </Sheet>
  )
}
```

### `src/flows/kyc/sheets/NomineeSheet.tsx`

```tsx
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Stack } from '@l3/components/Stack'
import { Sheet } from '../../../shared/ui/Sheet'
import { t } from '../copy'
import { nominee } from '../data'
import styles from '../screens/Kyc.module.css'

/** kyc-12 · Tapping the nominee on Confirm details: their details, to check before confirming. */
export function NomineeSheet({ onClose, onEdit }: { onClose?: () => void; onEdit?: () => void }) {
  const id = useId()
  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      header={<BottomSheetHeader headingId={id} heading={t('nomineeSheet.title')} />}
      footer={
        <ButtonGroup aria-label={t('nomineeSheet.actionsLabel')} direction="horizontal">
          <Button variant="secondary" onClick={onEdit}>{t('nomineeSheet.edit')}</Button>
          <Button onClick={onClose}>{t('nomineeSheet.done')}</Button>
        </ButtonGroup>
      }
    >
      <Stack gap="16">
        <KeyValueList variant="card" aria-label={t('nomineeSheet.listLabel')}>
          <KeyValueRow label={t('nomineeSheet.name')} value={nominee.name} />
          <KeyValueRow label={t('nomineeSheet.relationship')} value={nominee.relationship} />
          <KeyValueRow label={t('nomineeSheet.dob')} value={nominee.dob} />
          <KeyValueRow label={t('nomineeSheet.aadhaar')} value={nominee.aadhaarLast4} />
          <KeyValueRow label={t('nomineeSheet.share')} value={t('nomineeSheet.shareValue', { share: nominee.share })} />
        </KeyValueList>
      </Stack>
    </Sheet>
  )
}
```

### `src/flows/kyc/sheets/PanFoundSheet.tsx`

```tsx
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { KeyValueList, KeyValueRow } from '@l3/components/KeyValueList'
import { Stack } from '@l3/components/Stack'
import { msBadge } from '@l3/icons/material'
import { mask } from '../../../shared/data/format'
import { user } from '../../../shared/data/user'
import { Sheet } from '../../../shared/ui/Sheet'
import { Spot } from '../../../shared/ui/Spot'
import { t } from '../copy'
import styles from '../screens/Kyc.module.css'

/** kyc-02 · A PAN is linked to this mobile number: confirm it (masked) or type another. */
export function PanFoundSheet({ onUse, onOther }: { onUse?: () => void; onOther?: () => void }) {
  const id = useId()
  return (
    <Sheet
      labelledBy={id}
      onClose={onOther}
      header={<BottomSheetHeader size="lg" headingId={id} icon={<Spot icon={msBadge} tone="discover" size="md" />} heading={t('panFound.title')} description={t('panFound.description')} />}
      footer={
        <ButtonGroup aria-label={t('panFound.actionsLabel')}>
          <Button onClick={onUse}>{t('panFound.use')}</Button>
          <Button variant="secondary" onClick={onOther}>{t('panFound.other')}</Button>
        </ButtonGroup>
      }
    >
      <Stack gap="16">
        <KeyValueList variant="card" aria-label={t('panFound.listLabel')}>
          <KeyValueRow label={t('panFound.name')} value={user.name} />
          <KeyValueRow label={t('panFound.pan')} value={mask(user.pan, 5, 1)} />
        </KeyValueList>
      </Stack>
    </Sheet>
  )
}
```

### `src/flows/kyc/sheets/RiskSheet.tsx`

```tsx
import { useId } from 'react'
import { BottomSheetHeader } from '@l3/components/BottomSheet'
import { Button } from '@l3/components/Button'
import { ButtonGroup } from '@l3/components/ButtonGroup'
import { Stack } from '@l3/components/Stack'
import { msWarning } from '@l3/icons/material'
import { Sheet } from '../../../shared/ui/Sheet'
import { Spot } from '../../../shared/ui/Spot'
import { t } from '../copy'
import { riskDisclosure } from '../data'
import styles from '../screens/Kyc.module.css'

/** kyc-07 · SEBI's risk disclosure, shown when F&O is switched on. Must be acknowledged; the source links to SEBI. */
export function RiskSheet({ onAccept, onClose }: { onAccept?: () => void; onClose?: () => void }) {
  const id = useId()
  return (
    <Sheet
      labelledBy={id}
      onClose={onClose}
      header={<BottomSheetHeader size="lg" headingId={id} icon={<Spot icon={msWarning} tone="warning" size="md" />} heading={t('risk.title')} description={t('risk.description')} />}
      footer={<ButtonGroup aria-label={t('risk.actionsLabel')}><Button fullWidth onClick={onAccept}>{t('risk.accept')}</Button></ButtonGroup>}
    >
      <Stack gap="16">
        <ul className={styles.bullets}>{riskDisclosure.map((r) => <li key={r}>{t(`risk.point.${r}`)}</li>)}</ul>
        <p className={styles.fine}>{t('risk.source')}</p>
      </Stack>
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

### `src/shared/ui/CardRow.module.css`

```css
/*
 * Padding has one owner (30 Dec, the user: "padding in the child and in the parent, so it's double"). A plain L3
 * ListCell brings its own 8 / 16 padding; inside something that is already padded, the two add up.
 *
 * - `flush`: the row drops all of its padding. For a row inside a padded Card (filled / static / clickable: the Card
 *   brings the 12), or rows spaced by a Stack gap inside a padded sheet or section.
 * - `inSheet`: a list of rows straight in a bottom sheet's content (pickers, dropdown lists). The row keeps its own
 *   8 / 16 padding and steps out over the sheet's 16 sides, so its hover / pressed fill runs edge to edge
 *   (30 Dec, the user); the padding still has one owner, the row.
 *
 * L3 gap: ListCell has no inset-off prop for a row inside a padded container; until it does, every such row takes one
 * of these classes. `npm run check:flows` fails on a plain row in a padded Card without one. Doubled selector: it must
 * beat ListCell's `.cell[data-variant='plain'][data-size=…]`.
 */
.flush.flush[data-variant='plain'] {
  padding: 0;
}

.inSheet.inSheet[data-variant='plain'] {
  box-sizing: border-box;
  width: calc(100% + 2 * var(--l3-spacing-16));
  margin-inline: calc(-1 * var(--l3-spacing-16));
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

### `src/shared/ui/FieldStyle.tsx`

```tsx
import type { Context, ReactNode } from 'react'
import * as L3TextField from '@l3/components/TextField'
import { useFlowOption } from '../prototype'

type LabelStyle = 'stacked' | 'floating'

/** L3 TextField 1.7's default-label-style context. Missing on an older L3 pin: then the switch does nothing. */
const LabelStyleContext = (L3TextField as unknown as { TextFieldLabelStyleContext?: Context<LabelStyle> }).TextFieldLabelStyleContext

/** KYC setting "Input field" (Account opening's option, 29 Dec, the user): V1 label above (L3 today) · V2 floating
 *  label (L3 TextField labelStyle="floating", testing). Every KYC flow built on L3 fields reads this one setting. */
export const useKycFieldStyle = () => useFlowOption('account', 'fieldStyle', 'floating') as LabelStyle

/** Gives every L3 TextField inside the picked label style (a field's own labelStyle still wins). */
export function KycFieldStyle({ children }: { children: ReactNode }) {
  const style = useKycFieldStyle()
  if (!LabelStyleContext || style === 'stacked') return <>{children}</>
  return <LabelStyleContext.Provider value={style}>{children}</LabelStyleContext.Provider>
}

// Only a wrapper: the preview judges same page / sheet change on the page inside it.
KycFieldStyle.previewPassThrough = true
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
