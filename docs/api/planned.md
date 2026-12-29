# Planned API

These contracts are the target map. Names may be refined in the implementing phase, but the modules should stay.

All writes go through the API. Next BFF proxies authenticated browser calls.

## Auth and profile

- Email confirmation
- Request password reset
- Set new password
- Change password
- Update profile
- Upload profile photo
- Google login later
- Payer learner CRUD
- Country, province, and city lists for address selects

## Catalog

- List categories and topics
- Search tutors with filters and paging
- Tutor public profile
- Similar tutors
- City and topic landing data

## Intro and course

- Create intro request
- List payer intro requests
- List tutor class requests
- Record intro date
- Create course after intro

## Packages and booking

- Quote package price, duration, group size, coupon, debt, tax
- Create checkout
- Complete checkout
- Booking result
- Unpaid session debt

Live charging waits for Phase 8. Quote endpoints can land earlier if they do not charge.

## Sessions and progress

- Tutor add/edit session
- Payer session list
- Progress report create/read

## Dashboards and inbox

- Payer dashboard summaries
- Tutor dashboard summaries and stats
- Inbox list/archive
- Authorized learner contact reveal

## Reviews and rewards

- Create/edit/delete review
- Tutor reply
- Club balance, reasons, rewards, redeem, history

## Workshops and blog

- Workshop list/detail/register
- Post list/detail, admin draft publish

## Tutor application and admin

- Submit tutor application
- Admin review application
- Admin CRUD for users, tutors, courses, packages, payouts, content, workshops
- Admin payout adjustments

## Files

- Keep `POST /api/files`
- Add authorized download/read
- Swap Local storage for cloud without changing the public upload contract

## Notifications

- Intro, unpaid session, package end, feedback request
- Email first, later other channels
