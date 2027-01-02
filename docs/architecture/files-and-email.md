# Files and email

## Static files

Designed site assets live in each Next app `public/` folder.

## User uploads

Uploads go through `IFileStorage`.

Current storage:

- Provider: `Local`
- Docker root: `/data/uploads` on volume `uploads`
- Host API root: `uploads`
- `POST /api/files` requires confirmed email
- Generic upload max request size: 20,000,000 bytes
- Profile photo: JPEG, PNG, or WebP, max 2,000,000 bytes
- Stored name: `{guid}{originalExtension}`
- Empty files are rejected
- `GET /api/account/photo` returns the current user's stored photo

`OpenReadAsync` exists on the storage abstraction. A public download endpoint for generic uploads is not shipped yet. Profile photos are served only to the owning confirmed account through the web BFF.

Later cloud storage must keep the same upload API and swap the `IFileStorage` implementation.

Do not commit uploads. `.gitignore` already ignores `**/uploads/`.

## Email

Current mail uses SMTP to MailHog:

- Host API: `localhost:1025`
- Docker API: `mailhog:1025`
- UI: http://localhost:8025
- From: `noreply@darsikhoon.local`

Sender: `System.Net.Mail.SmtpClient`. MailKit was removed after a package API break.

Register sends a confirmation email. Password reset sends a reset email. Links use `Web:PublicBaseUrl`.

If SMTP fails, auth still succeeds.

Real transactional email is Phase 7.
