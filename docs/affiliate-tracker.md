# Affiliate Programs — Tracker & Working Rules

> Living document. Update it every time a status changes so any future session
> picks up exactly where we left off. Last update: January 2027.

## 1. Current status (all programs)

| Program | Network / route | Status | Next action | Owner |
|---|---|---|---|---|
| **Wise** | Partnerize (account `geniuswilson`) | Wise campaigns joined, first tracking link built; validation email sent 2026-12-21 | Await reply; resend polite follow-up if no answer after ~2 weeks (via Willy) | Willy clicks, EML prepares |
| **Revolut** | Partnerize | Application submitted — **awaiting validation**. NOTE: the 2026-12-21 email was addressed "Hello Wise Partnerships team" (Wise line). Keep the two threads separate. | If Revolut validation arrives, test tracking link, then wire into guides | Willy clicks, EML prepares |
| **Payoneer** | Direct | **Awaiting validation** — blocks the CJ profile | Complete CJ profile once Payoneer validates | Willy |
| **CJ** | CJ Affiliate | Profile blocked by Payoneer step above | Finish profile → then source advertisers (see §4) | Willy clicks, EML prepares |
| Discover (cards + banking) | Unknown | No public program found on their site | Try via CJ/Impact advertiser search; else park | EML research |
| Bankrate / CreditCards.com | Unknown | No program visible (they are affiliates themselves) | Park unless found inside a network | EML research |
| Raisin (US/UK/EU savings) | Unknown | No program found | Try network search or contact partnerships@ | EML research |
| N26 | Direct | `n26.com/en-eu/affiliate` + `affiliate@n26.com` = **404** | Periodically re-check; try LinkedIn partnerships contact | EML research |
| SoFi | Unknown | No program found on site | Try CJ/Impact search for "SoFi"; else park | EML research |

Legend: **EML prepares** = Claude researches, drafts, checks contracts, integrates
links. **Willy clicks** = account creation and the legal "I accept" click stay
with the site owner (see §2).

## 2. Division of labor (agreed January 2027)

Claude (EML) does **all the research and all the code**:

1. Finds programs matching each guide/corridor, checks commission rates,
   cookie windows, restrictions, and reads the terms.
2. Produces a plain-language contract summary (payment terms, prohibited
   claims, disclosure requirements, cookie window) **before** Willy accepts
   anything.
3. Drafts every application text (site description, traffic, content plan,
   disclosure wording — the wording already used with Partnerize is the
   standard).
4. Once a tracking link exists: inserts it with
   `rel="sponsored nofollow noopener noreferrer"`, puts the FTC disclosure next
   to the link (never only in the footer), tests the page, ships it.
5. Keeps this tracker updated.

Willy does **the things that must stay human**:

1. Creates the accounts (identity, tax details, bank/Payoneer info are his).
2. Reads the Claude-made contract summary and clicks "I accept" — a contract
   signature is a legal act that must remain with the site owner.
3. Pastes validation emails / tracking links into the chat (or uploads them as
   files). Claude never needs the mailbox password — **never share passwords**.

Security rules that hold regardless: Claude never stores or prints credentials;
all push access goes through the repo token file that is already in use.

## 3. Standing commitments to partners (already promised to Wise/Partnerize)

- Disclosure beside the money links (FTC wording already on both compare pages
  and every guide).
- `rel="sponsored nofollow noopener"` on every outbound money link.
- Never claim any provider is "always cheapest" or "free"; every example is
  reproducible from the provider's own calculator (e.g. $5,000 USD→EUR: bank ≈
  $25 wire + ~2% margin + up to $15 correspondent fees vs small fixed fee +
  ~0.45%).
- New comparison content is sent for review before publication when the
  partner's program requires it.
- Only approved brand assets (currently the Wise visuals in
  `public/images/wise/`).

## 4. Sourcing queue (programs we still want)

Priority by guide traffic potential:

1. **Multi-currency accounts** — Wise (done, pending), Revolut (pending).
2. **Remittances** — corridor-specific providers for India/Mexico/Philippines/
   Egypt/Pakistan (Remitly, WorldRemit, Western Union, Xoom — search CJ,
   Impact, Awin, Partnerize).
3. **Credit cards (US/UK/EU)** — networks are the realistic door: CJ, Impact,
   Awin (search "credit card", "credit builder").
4. **Insurance** — SafetyWing, World Nomads (both have known programs — apply
   via their sites/networks).
5. **Investing** — beginner brokers (search networks; strict ad rules, review
   terms carefully).

FlexOffers is unavailable from Madagascar (country list) — use CJ, Impact,
Awin, Partnerize instead.

## 5. Integration checklist (every new link)

- [ ] Contract summary reviewed by Willy before acceptance.
- [ ] Link tested with a real click (tracking param intact).
- [ ] `rel="sponsored nofollow noopener noreferrer"` present.
- [ ] FTC disclosure visible next to the block (not footer-only).
- [ ] Claims on the page re-checked against the partner's live page (date it:
      "checked January 2027").
- [ ] Page added to this tracker's log below.

## 6. Log

- 2026-12-21: Partnerize validation email sent (Wise thread) — disclosure
  wording + two guides submitted for pre-review.
- 2027-01-01: Tracker created; Wise campaigns joined on Partnerize, first
  tracking link built; Revolut awaiting validation; CJ blocked on Payoneer.
