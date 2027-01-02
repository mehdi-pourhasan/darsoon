# Data model

## Current schema

Identity plus Phase 1 account, learner, and location tables.

`ApplicationUser`:

- `Id` Guid
- Identity email/username/password fields
- `FirstName`, `LastName`, `DisplayName`
- `Phone`
- `BirthDate` `DateOnly?`
- `CountryCode`, `ProvinceCode`, `CityCode`, `AddressLine`
- `HowHeard`
- `ReferralCode` nullable
- `ProfilePhotoStoredName`, `ProfilePhotoContentType` nullable
- `CreatedAt` `DateTimeOffset`, used as membership date

`Learner`:

- `Id` Guid
- `AccountUserId` owning payer
- `FirstName`, `LastName`, `BirthDate`, `Phone`
- `CreatedAt`

Location tables:

- `Country`: code, English name, Persian name
- `Province`: country code, code, English name, Persian name
- `City`: country code, province code, code, English name, Persian name

Roles: `Payer`, `Tutor`, `Admin`.

Migrations:

- `20261224181759_InitialIdentity`
- `20261229122129_AccountProfileAndLearners`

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

Use `Learner` in Darsikhoon docs. Older notes may say Student; treat that as the same domain idea. The web learner URLs still use `/account/students`.

A learner has no password and no separate login. Subject interests wait until the Phase 2 catalog exists.

## Seed

- Roles always seeded, including in Testing
- Locations seeded when the country table is empty
- Local admin seeded from config, except in Testing
- Marketplace seed later must be fake Darsikhoon data

Local location seed includes 40 countries. Iran has all 31 provinces and their capital cities, plus extra Tehran cities. Other countries currently have one province and one city so the cascade can be used before a fuller geography pass.
