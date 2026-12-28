# Authentication and BFF

## Source of truth

ASP.NET Identity on the API. One user store for web and admin.

## Skeleton auth

- Email and password
- Password minimum length 8
- Unique email
- Cookie name: `darsikhoon.auth`
- HttpOnly, SameSite=Lax, SecurePolicy=SameAsRequest
- Sliding expiration
- Persistent sign-in

Google login, email confirmation, and password reset are later.

Phase 0 sets `EmailConfirmed = true` at register so the skeleton can sign in without a mail-click flow.

## Register rules

- Email, password, display name required
- Display name max 80
- Role must be `Payer` or `Tutor`
- Duplicate email returns 400
- Success signs the user in and sends a welcome email through SMTP
- Mail failure is logged and does not block auth

## Login rules

- Unknown email or bad password returns the same invalid-credentials error
- Success returns `CurrentUserDto`: id, email, displayName, roles

## BFF cookie flow

1. Browser posts credentials to Next.
2. Next calls the API.
3. Next reads `Set-Cookie` values named `darsikhoon.auth` or `darsikhoon.authC*`.
4. Next joins those cookie pairs and stores the string as base64url in:
   - web: `darsikhoon.session`
   - admin: `darsikhoon.admin.session`
5. Later Next requests decode that cookie and send it as the `Cookie` header to the API.

The Next cookies are httpOnly, SameSite=Lax, path `/`.

## Admin gate

Admin BFF login:

1. API login must succeed.
2. `/api/auth/me` must include `Admin`.
3. Otherwise API logout is called and the admin cookie is not set.

Admin dashboard repeats the role check.

## Browser rule

The browser must not call `http://localhost:5001` for product auth. It calls Next BFF routes.

Route handlers stay thin. Web login and register call `forwardAuth`. Admin login calls `loginAdmin`. Session cookies are read and written in each app's `src/lib/session/`. Encode/decode and API auth cookie capture live in `@darsikhoon/frontend-shared`. API `fetch` goes through `requestApi` from that package. Login schema lives in `@darsikhoon/frontend-shared/models/login`. Web register schema stays in `apps/web/src/models/auth.ts`.
