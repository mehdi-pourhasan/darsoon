# Current API

Base URL local: `http://localhost:5001`

Development docs: OpenAPI + Scalar at the API root mapping from `Program.cs`.

The browser should call Next BFF routes. These API routes are the backend contract.

## Health

`GET /health`

- 200 when the API and EF health check succeed

## Auth

### `POST /api/auth/register`

Body:

```json
{
  "email": "payer@example.com",
  "password": "Password1",
  "displayName": "Sample Payer",
  "role": "Payer"
}
```

- 200 + user DTO + `Set-Cookie: darsikhoon.auth`
- 400 on validation or duplicate email

### `POST /api/auth/login`

Body: `{ "email", "password" }`

- 200 + user DTO + auth cookie
- 401 on invalid credentials

### `POST /api/auth/logout`

- 204
- Clears the API cookie

### `GET /api/auth/me`

- Requires auth cookie
- 200 + `{ id, email, displayName, roles }`
- 401 if anonymous

## Files

### `POST /api/files`

- Requires authentication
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
