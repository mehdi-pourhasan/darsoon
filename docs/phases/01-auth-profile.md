# Phase 1 — full auth and profile

Branch: `feature/auth-profile`

Status: implemented on that branch and waiting for review. Not merged to `main` yet.

## Scope

- Email confirmation
- Password reset request and completion
- Change password
- Account profile edit
- Profile photo upload through `IFileStorage`
- Learner CRUD under `/account/students`
- Signup wizard fields: phone, country/province/city, how heard, optional referral
- Public registration creates a `Payer` account. The skeleton Tutor choice is removed from `/register`
- Keep Google login out of this phase
- Keep tutor application, documents, and identity review out of this phase

## Access before confirmation

- Public pages stay visible
- Web header login and register stay available
- Protected account flows stay closed until email is confirmed
- There is no local confirmation bypass
- `apps/admin` stays separate and still requires role `Admin`

## Address

Country, province, and city are cascading searchable selects. A free-text field holds the rest of the address. Changing a parent clears the fields below it. The API serves the location lists. The API also owns the field validation. The web form forwards the submitted values.

## Account and learner fields

The paying account owns:

- first name and last name
- email and password
- phone
- birth date
- country, province, city, and free-text address
- how they heard about Darsikhoon
- optional referral code
- membership date, written by the system
- optional profile photo

A learner owns:

- first name and last name
- birth date
- phone

A learner has no password and no separate login. Subject interests wait until the Phase 2 catalog exists. Later phases may add fields.

## Done when

- A new user cannot use protected flows until email is confirmed
- Reset email appears in MailHog
- Payer can add, edit, and delete learners
- `implement.md` and changelog are updated

## Depends on

Phase 0 Identity and MailHog.
