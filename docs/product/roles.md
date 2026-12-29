# Roles and permissions

Identity roles exist from Phase 0: `Payer`, `Tutor`, `Admin`.

A learner is a domain record under a payer. A learner is not a separate Identity role unless a later decision says otherwise.

## Payer

Can:

- Register and sign in
- Manage own account and learners
- Request intro meetings
- Buy packages after a successful intro, once payments exist
- View courses, sessions, packages, payments, progress reports, reviews, rewards, and inbox
- Write a review only after a purchase with that tutor

Cannot:

- Open the admin app
- Log sessions as a tutor
- See another payer's learners or payments

## Learner

A learner attends class. The payer account owns the learner records.

A payer may also be the learner.

Learners do not need a separate login in the current model. A learner record stores first name, last name, birth date, and phone.

## Tutor

Can:

- Apply through the public tutor application
- After acceptance, edit public profile, media, text, availability, and courses
- See intro and class requests
- Record intro dates and session outcomes
- View own monthly payout statement
- Write progress reports
- Read tutor inbox

Cannot:

- Open the admin app
- Buy packages as a tutor unless the same person also has a payer account
- Receive direct off-platform payment from a payer as the official purchase path

Phase 0 lets a user register as `Tutor`. That creates the Identity role only. Phase 1 removes that public Tutor choice. Tutor application, documents, identity review, public profile, and tutor dashboard come later.

## Admin

Can:

- Sign in to `apps/admin` only with role `Admin`
- Later: review tutor applications, manage users, courses, packages, payouts, content, and workshops

Cannot:

- Use a payer or tutor account to enter the admin app

Seeded local admin:

- Email: `admin@darsikhoon.local`
- Password: `ChangeMe_Admin_123!`

## Phase 0 actual behavior

- Register accepts `Payer` or `Tutor`. Any other role becomes `Payer`.
- Register signs the user in immediately and marks email as confirmed.
- Admin login on `apps/admin` succeeds only when `/api/auth/me` includes `Admin`.
- Web login does not require a specific role.
