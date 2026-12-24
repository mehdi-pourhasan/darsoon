# Phase 1 — full auth and profile

Branch suggestion: `feature/auth-profile`

## Scope

- Email confirmation
- Password reset request and completion
- Change password
- Account profile edit
- Profile photo upload through `IFileStorage`
- Learner CRUD under `/account/students`
- Signup wizard fields: WhatsApp, country/province, how heard, optional referral
- Keep Google login out of this phase

## Done when

- A new user cannot use protected flows until email is confirmed, except any explicitly documented local bypass
- Reset email appears in MailHog
- Payer can add and edit learners
- `implement.md` and changelog are updated

## Depends on

Phase 0 Identity and MailHog.
