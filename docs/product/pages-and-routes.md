# Pages and routes

URL paths are English. Persian is unprefixed. English uses `/en`.

Status values:

- **skeleton**: exists now as a Phase 0 page
- **phase 1**: shipped on branch `feature/auth-profile`, pending merge to `main`
- **planned**: required later
- **out**: excluded from Darsikhoon

## Public web (`apps/web`)

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Home: hero, search, stats, categories, how it works, reviews, FAQ, tutor CTA, later blog teasers | skeleton (minimal hero) |
| `/en` | English home | skeleton |
| `/subjects` | Tutor catalog with filters | planned |
| `/tutors` | Skeleton placeholder catalog | skeleton (empty state) |
| `/tutors/[slug]` | Public tutor profile | planned |
| `/tutors/[slug]/intro` | Intro-meeting request | planned |
| `/tutors/[slug]/booking` | Package booking | planned; payments later |
| `/tutors/[slug]/booking/[result]` | Booking result | planned; payments later |
| `/[category]` | Category listing | planned |
| `/[topic]` | Topic listing | planned |
| `/[topic]/[city]` | City SEO landing | planned |
| `/process` | How signup and matching work | planned |
| `/faq` | FAQ | planned |
| `/contact` | Contact form | planned |
| `/tutor-application` | Public tutor application | planned |
| `/blog` | Blog index | planned; infrastructure later |
| `/blog/[slug]` | Blog article | planned; original Darsikhoon posts later |
| `/workshops` | Workshop list | skeleton (empty state) |
| `/workshops/[slug]` | Workshop detail | planned |
| `/workshops/[slug]/payment/[result]` | Workshop payment result | planned; payments later |
| `/login` | Email/password login | skeleton |
| `/register` | Payer signup with Phase 1 account fields | phase 1 |
| `/signup` | Alias or later wizard; current site uses `/register` | planned rename/wizard |
| `/confirm-email` | Email confirmation from the MailHog or later email link | phase 1 |
| `/request-reset-password` | Password reset request | phase 1 |
| `/set-new-password` | Password reset completion | phase 1 |
| `/terms-of-use` | Terms | planned |
| `/privacy-policy` | Privacy | planned |
| `/report-bug` | Bug report | planned |
| `/yalda` and children | Seasonal microsite | out |

`/subjects` is the long-term catalog URL. Phase 0 used `/tutors` as a placeholder empty state.

## Account and dashboards (`apps/web`)

| Route | Purpose | Status |
| --- | --- | --- |
| `/account` | Current user summary. Unconfirmed users see the confirmation notice | phase 1 |
| `/account/edit-profile` | Profile edit | phase 1 |
| `/account/change-profile-picture` | Profile photo | phase 1 |
| `/account/change-password` | Password change | phase 1 |
| `/account/students` | Learner list | phase 1 |
| `/account/students/add` | Add learner | phase 1 |
| `/account/students/[userId]` | Learner detail, edit, and delete | phase 1 |
| `/payer-dashboard` | Payer home | planned |
| `/payer-dashboard/courses` | Courses | planned |
| `/payer-dashboard/workshops` | Workshops | planned |
| `/payer-dashboard/sessions` | Sessions | planned |
| `/payer-dashboard/packages` | Packages | planned |
| `/payer-dashboard/payments` | Payments | planned |
| `/payer-dashboard/gift-to-tutor` | Gift to tutor | planned |
| `/payer-dashboard/add-course-feedback` | Course feedback | planned |
| `/payer-dashboard/progress-reports` | Progress reports | planned |
| `/payer-dashboard/progress-reports/[courseId]` | One report | planned |
| `/payer-dashboard/reward-program` | Reward club | planned |
| `/payer-dashboard/inbox` | Inbox | planned |
| `/teacher-dashboard` | Tutor home | planned |
| `/teacher-dashboard/class-requests` | Intro and class requests | planned |
| `/teacher-dashboard/add-session` | Log a session | planned |
| `/teacher-dashboard/availability` | Availability | planned |
| `/teacher-dashboard/payments` | Monthly payouts | planned |
| `/teacher-dashboard/progress-report` | Progress reports | planned |
| `/teacher-dashboard/stats` | Stats | planned |
| `/teacher-dashboard/inbox` | Inbox | planned |
| `/tutor` | Tutor profile editor | planned |
| `/tutor/account` | Tutor account settings | planned |
| `/tutor/availability` | Tutor availability editor | planned |
| `/tutor/info` | Tutor public info | planned |
| `/tutor/media` | Photo and intro video | planned |
| `/tutor/text` | Bio and teaching copy | planned |
| `/tutor/courses` | Tutor courses | planned |
| `/teacher/onboarding/[slug]` | Post-acceptance onboarding | planned |

Private routes should be blocked in `robots.txt` when they exist: `/payer-dashboard*`, `/teacher-dashboard*`, `/tutor`, `/account*`, `/report-bug`, `/request-reset-password`, plus `/en` equivalents.

## Admin (`apps/admin`)

Local: `http://localhost:3001`. Later: `admin.<domain>`.

| Route | Purpose | Status |
| --- | --- | --- |
| `/login` | Admin login | skeleton |
| `/` | Admin dashboard | skeleton |
| `/tutors` | Tutor review queue | planned |
| `/applications` | Tutor applications | planned |
| `/users` | Users and roles | planned |
| `/courses` | Courses | planned |
| `/packages` | Packages | planned |
| `/payouts` | Tutor payouts | planned |
| `/content` | CMS pages, blog, banners | planned |
| `/workshops` | Workshop admin | planned |

## Navigation target

Header later: classes, how it works, become a tutor, FAQ, contact, language switch, login, signup.

Phase 0 header: home, tutors, workshops, login, register, account, language switch.

Footer later: workshops, blog, terms, privacy, original Darsikhoon social links.

A floating contact widget may be added later with Darsikhoon contact details.

## BFF routes that exist now

Web:

- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/confirm-email`
- `POST /api/auth/resend-confirmation`
- `POST /api/auth/request-password-reset`
- `POST /api/auth/reset-password`
- `POST /api/auth/change-password`
- `GET` and `PUT /api/account/profile`
- `GET` and `POST /api/account/photo`
- `GET` and `POST /api/account/learners`
- `GET`, `PUT`, and `DELETE /api/account/learners/[learnerId]`
- `GET /api/locations/countries`
- `GET /api/locations/countries/[countryCode]/provinces`
- `GET /api/locations/countries/[countryCode]/provinces/[provinceCode]/cities`

Admin:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` on `/api/admin/[...path]`, currently used for `tutors`
