# Data model

## Current schema

Phase 0 stores ASP.NET Identity only.

`ApplicationUser`:

- `Id` Guid
- Identity email/username/password fields
- `DisplayName`
- `CreatedAt` `DateTimeOffset`

Roles: `Payer`, `Tutor`, `Admin`.

Migration: `20261224181759_InitialIdentity`.

Database: PostgreSQL `darsikhoon`.

## Future entities

| Entity | Meaning |
| --- | --- |
| User | Identity account |
| Payer | Paying account profile |
| Learner | Person who attends class |
| Tutor | Teacher account profile |
| TutorProfile | Public topic profile |
| Category | Catalog category |
| Topic | Catalog topic |
| Course | Tutor + topic + payer/learners |
| CourseStudent | Learner on a course |
| IntroRequest | Intro meeting request |
| Package | Purchased session bundle |
| Session | Logged class meeting |
| Payment | Payment record |
| TutorPayout | Monthly tutor settlement |
| Gift | Gift to tutor |
| Coupon | Discount code |
| ClubLedger | Reward points ledger |
| Reward | Redeemable reward |
| Redemption | Reward claim |
| Review | Tutor review |
| ProgressReport | End-of-package report |
| Workshop | Group event or course |
| WorkshopRegistration | Workshop signup |
| TutorApplication | Public tutor application |
| Post | Blog post |
| InboxMessage | Dashboard inbox item |
| AppConfig | Runtime product settings |

Use `Learner` in Darsikhoon docs. Older notes may say Student; treat that as the same domain idea.

Phase 1 account fields: first name, last name, email, password, phone, birth date, country, province, city, address line, how heard, optional referral, membership date, optional profile photo.

Phase 1 learner fields: first name, last name, birth date, phone. A learner has no password and no separate login. Subject interests wait until the Phase 2 catalog exists.

## Seed

- Roles always seeded
- Local admin seeded from config
- Marketplace seed later must be fake Darsikhoon data
