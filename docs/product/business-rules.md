# Business rules

These rules are the target product rules. Phase 0 does not enforce marketplace rules yet.

Price and tax math must live in the .NET API. The frontend may preview a quote. The API remains the source of truth.

Payment provider details wait for Phase 8. The commercial rules below still describe how Darsikhoon should price and settle tutoring.

## Intro

- Intro is required before purchase (`introRequired`).
- Intro is a short meeting, about 15 minutes, not a lesson.
- Login is required.
- At most 3 concurrent intro requests per topic per payer.
- Duplicate intro requests warn instead of silently creating another open request.

## Packages and display price

- Package sizes: 1, 5, 12, 20 sessions.
- The public tutor price is the 5-session or 12-session package rate.
- One session costs 15% more than that package rate.
- A 20-session package is 5% cheaper than that package rate.
- A tutor price change does not rewrite packages that were already paid.
- Unpaid sessions held without an active package are billed at the single-session rate.

If FAQ copy and checkout math ever disagree, checkout math in the API wins. Document the chosen copy after Phase 8.

## Duration, group, commission

- Session cost scales by `requestedDuration / defaultDuration`.
- Semi-private class: each extra learner adds 20% to the session price.
- Tutor application price includes a 20% platform commission unless a later decision changes the rate.
- Direct payer-to-tutor payment is not the official purchase path.

## Session logging

- Held = full session cost.
- Not held or cancelled = 50% session cost for tutor settlement, unless a later decision changes the factor.
- Tutor cannot add a class session before recording the intro date.
- Late cancel under 24 hours may be logged as cancelled.
- Allowed session date window: 10 days back through tomorrow.
- Logging more than 4 days late warns the tutor.
- Same date twice requires confirmation.

## Tax and billing location

Observed public-marketplace tax behavior, to be adapted when payment rails are chosen:

- Listed prices are before sales tax.
- Tax depends on payer country and province.
- Incomplete Canadian province blocks checkout.
- A school-student declaration may exempt tutoring from sales tax.
- Tax is calculated after discounts.

Phase 8 must decide how these rules map to rial, PayPal, and crypto. Do not hard-code a provider in Phase 0–7.

## Tutor payout

Reference settlement formula:

```text
sessionCost = packageSessionRate
            × (requestedDuration / defaultDuration)
            × (1 + 0.20 × (students - 1))
            × heldFactor

heldFactor: held = 1, not-held-or-cancelled = 0.5
tutorNet = sessionCost × (1 - commissionPercentage / 100) + gifts
```

- Payout window: 26th through 25th.
- Time zone: `Asia/Tehran`.
- Monthly statement shows sessions and gifts.

## Reviews and rewards

- Review requires a prior purchase with that tutor.
- Reward club can grant points for purchase, review, and buying a package in a new topic.
- Rewards may include discount codes, tutor gifts, contributions, and waiving an unpaid-session surcharge.
- Each reward has balance, per-person cap, start/end, and status.
- Ledger records earn, spend, adjust, and reverse.

## Workshops

- Free cultural events and paid group courses are both in scope.
- Fields: bilingual title, slug, cover, instructor, date, language, age group, price, free flag.
- Fake Darsikhoon data only.

## Contact and support

Contact form fields: first name, last name, email, phone, message.

Use original Darsikhoon contact details. Do not copy third-party phone numbers, emails, or postal addresses.
