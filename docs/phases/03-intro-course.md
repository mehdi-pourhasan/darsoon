# Phase 3 — intro meeting and course

Branch suggestion: `feature/intro-course`

## Scope

- `/tutors/[slug]/intro`
- Login gate, learner selection, birth year, message
- Max 3 concurrent intro requests per topic
- Duplicate warning
- Tutor class-request list can start here or in Phase 4
- Course record created from tutor + topic + payer/learners
- Booking remains blocked until intro is requested
- Payment checkout stays out until Phase 8

## Done when

- Intro rules in `docs/product/business-rules.md` are enforced by the API
- A course can exist without a paid package
