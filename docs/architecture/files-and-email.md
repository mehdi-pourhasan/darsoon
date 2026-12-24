# Files and email

## Static files

Designed site assets live in each Next app `public/` folder.

## User uploads

Uploads go through `IFileStorage`.

Phase 0:

- Provider: `Local`
- Docker root: `/data/uploads` on volume `uploads`
- Host API root: `uploads`
- `POST /api/files` requires authentication
- Max request size: 20,000,000 bytes
- Stored name: `{guid}{originalExtension}`
- Empty files are rejected

`OpenReadAsync` exists on the storage abstraction. A public download endpoint is not shipped yet.

Later cloud storage must keep the same upload API and swap the `IFileStorage` implementation.

Do not commit uploads. `.gitignore` already ignores `**/uploads/`.

## Email

Phase 0 uses SMTP to MailHog:

- Host API: `localhost:1025`
- Docker API: `mailhog:1025`
- UI: http://localhost:8025
- From: `noreply@darsikhoon.local`

Sender: `System.Net.Mail.SmtpClient`. MailKit was removed after a package API break.

If SMTP fails, auth still succeeds.

Real transactional email is Phase 7.
