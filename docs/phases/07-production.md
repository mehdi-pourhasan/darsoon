# Phase 7 — production readiness

Branch suggestion: `feature/production`

## Scope

- Cloud `IFileStorage` implementation, same upload API
- Real transactional email
- Production API host decision and deploy
- Custom domain and `admin.<domain>`
- Vercel env for public `API_INTERNAL_URL`
- Secret handling beyond local seed passwords

Azure is optional until an account and host are chosen.

## Done when

- Uploads survive container replacement
- Auth emails send through the real provider
- Vercel frontends can reach the public API through BFF
