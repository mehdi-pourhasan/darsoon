# Authentication and BFF

## Source of truth

ASP.NET Identity on the API. One user store for web and admin.

## Current auth

- Email and password
- Password minimum length 8
- Unique email
- Cookie name: `darsikhoon.auth`
- HttpOnly, SameSite=Lax, SecurePolicy=SameAsRequest
- Sliding expiration
- Persistent sign-in
- `RequireConfirmedEmail` is false, so login works before confirmation
- Policy `ConfirmedEmail` protects account, learner, photo, change-password, and file routes

Google login stays later.

Public registration creates a `Payer`. The skeleton Tutor choice is gone from `/register`. Tutor application, documents, and identity review stay later.

Register, login, profile, learner, and password rules are enforced by the API. Web and admin forms do not validate those rules in the browser or the BFF.

## Register rules

- Required: first name, last name, email, password, phone, birth date, country, province, city, address line, how heard
- Optional: referral code
- First name and last name max 40
- Phone length 8 to 20
- Address line max 200
- `howHeard`: `Friend`, `Search`, `Social`, `Advertisement`, `Other`
- Location codes must exist in the API lists
- Duplicate email returns 400
- Success signs the user in, leaves `EmailConfirmed = false`, and sends a confirmation email
- Confirmation links use `Web:PublicBaseUrl`, default `http://localhost:3000`
- Mail failure is logged and does not block auth

## Confirmation and reset

- Until the email is confirmed, public pages and web login/register stay open
- `/account` and the other protected account pages show the confirmation notice
- The signed-in unconfirmed user can resend the confirmation email
- Password reset request always returns 204
- Reset and confirmation emails appear in MailHog locally

## Login rules

- Unknown email or bad password returns the same invalid-credentials error
- Success returns `CurrentUserDto`: id, email, displayName, firstName, lastName, emailConfirmed, roles
- Web login does not require a specific role
- Admin login still requires `Admin`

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

Route handlers stay thin. Web login and register call `forwardAuth`. Admin login calls `loginAdmin`. Session cookies are read and written in each app's `src/lib/session/`. Encode/decode and API auth cookie capture live in `@darsikhoon/frontend-shared`. API `fetch` goes through `requestApi` from that package. Forms and BFF routes forward the submitted payload. Shared 204 responses use a body-less `NextResponse`.
