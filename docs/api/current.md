# Current API

Base URL local: `http://localhost:5001`

Development docs: OpenAPI + Scalar at the API root mapping from `Program.cs`.

The browser should call Next BFF routes. These API routes are the backend contract.

This file describes the API on branch `feature/auth-profile`. `main` still has the Phase 0 auth contract until that branch merges.

## Health

`GET /health`

- 200 when the API and EF health check succeed

## Auth

`RequireConfirmedEmail` stays false. An unconfirmed user can log in. Protected account, learner, photo, and file routes use policy `ConfirmedEmail` and return 403 until the email is confirmed.

### `POST /api/auth/register`

Body:

```json
{
  "email": "payer@example.com",
  "password": "Password1",
  "firstName": "Sara",
  "lastName": "Karimi",
  "phone": "09121111111",
  "birthDate": "1994-03-12",
  "countryCode": "IR",
  "provinceCode": "tehran",
  "cityCode": "tehran",
  "addressLine": "Valiasr",
  "howHeard": "Search",
  "referralCode": ""
}
```

- Always assigns role `Payer`
- Leaves `emailConfirmed` false
- Writes `displayName` as first name plus last name
- Writes membership date as `CreatedAt`
- `howHeard` must be `Friend`, `Search`, `Social`, `Advertisement`, or `Other`
- Country, province, and city must exist in the location lists
- 200 + user DTO + `Set-Cookie: darsikhoon.auth`
- Sends a confirmation email with `/confirm-email?userId=&token=`
- 400 on validation, duplicate email, or an unknown location

### `POST /api/auth/login`

Body: `{ "email", "password" }`

- 200 + user DTO + auth cookie
- 401 on invalid credentials
- Unconfirmed email does not block login

### `POST /api/auth/logout`

- 204
- Clears the API cookie

### `GET /api/auth/me`

- Requires auth cookie
- 200 + `{ id, email, displayName, firstName, lastName, emailConfirmed, roles }`
- 401 if anonymous

### `POST /api/auth/confirm-email`

Body: `{ "userId", "token" }`

- 204 on success
- 400 if the link is invalid or expired

### `POST /api/auth/resend-confirmation`

- Requires auth cookie
- 204
- 400 if the caller is anonymous

### `POST /api/auth/request-password-reset`

Body: `{ "email" }`

- Always 204
- Sends a reset email only when the account exists
- Link: `/set-new-password?email=&token=`

### `POST /api/auth/reset-password`

Body: `{ "email", "token", "newPassword" }`

- 204 on success
- 400 if the link is invalid or expired

### `POST /api/auth/change-password`

Body: `{ "currentPassword", "newPassword" }`

- Requires confirmed email
- 204 on success
- 400 on validation failure
- 401 if anonymous, 403 if the email is unconfirmed

## Account

All account routes require confirmed email.

### `GET /api/account/profile`

- 200 + `{ id, email, firstName, lastName, displayName, phone, birthDate, countryCode, provinceCode, cityCode, addressLine, howHeard, referralCode, membershipDate, hasPhoto, emailConfirmed }`

### `PUT /api/account/profile`

Body matches the writable account fields: first name, last name, phone, birth date, country, province, city, address line, how heard, and optional referral.

- 204 on success
- 400 on validation or an unknown location
- Email is not writable

### `GET /api/account/photo`

- 200 with the stored image bytes
- 404 if no photo is stored

### `POST /api/account/photo`

- Multipart field `file`
- JPEG, PNG, or WebP
- Max 2,000,000 bytes
- 204 on success
- 400 if empty, too large, or the content type is not allowed

## Learners

All learner routes require confirmed email. A payer can only read and write learners owned by that account.

### `GET /api/account/learners`

- 200 + learner array

### `GET /api/account/learners/{learnerId}`

- 200 + `{ id, firstName, lastName, birthDate, phone }`
- 404 if missing or owned by another account

### `POST /api/account/learners`

Body: `{ firstName, lastName, birthDate, phone }`

- 200 + created learner
- 401 if the current user cannot be loaded

### `PUT /api/account/learners/{learnerId}`

- 200 + updated learner
- 404 if missing or owned by another account

### `DELETE /api/account/learners/{learnerId}`

- 204 on success
- 404 if missing or owned by another account

## Locations

Anonymous. Used by cascading address selects.

### `GET /api/locations/countries`

- 200 + `[{ code, nameEn, nameFa }]`

### `GET /api/locations/countries/{countryCode}/provinces`

- 200 + province list for that country

### `GET /api/locations/countries/{countryCode}/provinces/{provinceCode}/cities`

- 200 + city list for that province

## Files

### `POST /api/files`

- Requires confirmed email
- Multipart field `file`
- 200 + stored file DTO
- 400 if empty

## Admin

### `GET /api/admin/tutors`

- Requires role `Admin`
- Phase 0 returns `[]`

## Error shape

- Auth failures currently return `{ "error": "..." }`
- Validation middleware returns ProblemDetails
- Unhandled errors return ProblemDetails 500
- Cookie auth challenges return 401/403 with empty redirect

Later endpoints should prefer ProblemDetails consistently.
