# User flows

These flows describe the target product. Current code implements home, empty tutors, empty workshops, Phase 1 auth and profile, admin login, and the admin empty dashboard. Catalog, intro, dashboards, blog, and workshops stay later.

## Discover a tutor

1. Visitor opens home or `/subjects`.
2. Catalog shows about 10 tutor cards per page.
3. Filters: search, availability, age group, English fluency, price, sort. Default sort is newest.
4. Card shows name, topic, rating, short intro points, English level, price, session duration, and profile action.
5. Inactive tutors may remain public with intro and purchase actions hidden.
6. Topic and city pages reuse the listing and add original Darsikhoon FAQ or local sections.

## Register and sign in

Target:

1. Visitor starts signup.
2. Email uniqueness is checked.
3. Password is at least 8 characters.
4. Wizard collects first name, last name, phone, birth date, address, how they heard about Darsikhoon, and optional referral.
5. Public registration creates a regular user account. Tutor onboarding is a later phase.
6. Email confirmation is required. Until then, public pages and web login/register stay available.
7. Password reset uses an email link.
8. Google login is a later addition.

Current code:

1. `/register` collects first name, last name, email, password, phone, birth date, cascading address, how heard, and optional referral.
2. API creates a `Payer`, signs in, leaves email unconfirmed, and sends a MailHog confirmation email.
3. `/login` signs in with email and password even before confirmation.
4. Until confirmation, `/account` shows the confirmation notice. After confirmation, the payer can edit the profile, upload a photo, change the password, and manage learners.
5. `/request-reset-password` and `/set-new-password` complete a MailHog reset.

## Intro meeting

1. Payer opens `/tutors/[slug]/intro`.
2. Login is required.
3. Payer selects learner, birth year, and message.
4. If phone or location is missing, the form asks for it.
5. A payer may have at most 3 concurrent intro requests for one topic.
6. A duplicate request shows a warning.
7. Intro is about 15 minutes and is not a teaching session.
8. Booking stays blocked until an intro has been requested.
9. Tutor coordinates the meeting, later on WhatsApp or the agreed channel.

## Buy a package

Payments are out of current implementation scope. The flow still belongs in the product spec:

1. After intro, payer opens booking.
2. Steps: learners, billing location, payment.
3. Package sizes: 1, 5, 12, 20.
4. Coupon, unpaid-session debt, tax, and school-student exemption are calculated by the API.
5. After payment, learners on that purchase stay locked unless support changes them.
6. Direct payment to the tutor is not an official purchase path.

Future payment rails: rial, PayPal, and crypto. The gateway is not chosen in Phase 0.

## After purchase

1. Tutor and learner schedule class time outside the site.
2. Tutor records the intro date. Session logging stays blocked until that date exists.
3. Tutor logs each session with date and held status.
4. If the learner cancels with less than 24 hours notice, the session may be logged as cancelled.
5. Session date may be from 10 days ago through tomorrow.
6. Logging more than 4 days late shows a warning.
7. A repeated date asks for confirmation.
8. When a package ends, the tutor progress report becomes available.

## Reviews

1. Only a payer who purchased with that tutor can review.
2. Review has score and text, optional anonymity, edit, delete, and tutor reply.
3. A review can grant reward points. Deleting the last review reverses those points.
4. Course feedback asks about punctuality, technical quality, preparedness, and overall satisfaction.

## Tutor application

1. Public form, not instant tutor signup for a public profile.
2. Fields: identity, country/city, subjects, English level, session duration, price including platform commission, age groups, education, teaching experience, honors, how they heard, note, PDF resume, consent.
3. Submission is not an interview invitation.
4. After acceptance: onboarding, profile edit, photo/video, text, availability.

Public register no longer offers a Tutor role.

## Payer dashboard

Courses, workshops, sessions, packages, payments, gift to tutor, feedback, progress reports, reward program, inbox and archive.

Inbox events: intro meeting, unpaid session, end of package, feedback request.

## Tutor dashboard

Class requests, intro date, add/edit session, monthly payments, progress reports, stats, inbox, availability, profile.

Viewing learner phone or email is a separate authorized request, not a default public field.

## Admin flow

1. Admin signs in at `apps/admin`.
2. Phase 0 shows an empty tutor review list.
3. Later: application review, user operations, courses, packages, payouts, content, workshops.
