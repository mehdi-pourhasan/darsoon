# API architecture

Path: `apps/api`

Solution: `Darsikhoon.slnx`

Nx discovers the `.csproj` projects through `@nx/dotnet`. Project names match the csproj names. Official restore stays `dotnet restore apps/api/Darsikhoon.slnx` from the repo root. After restore, `pnpm nx build Darsikhoon.Api` and `pnpm nx test Darsikhoon.Api.Tests` succeed. Plugin builds pass `--no-restore` and `--no-dependencies`; Nx builds dependent projects first from the project graph. `apps/api/global.json` and `apps/api/Directory.Build.props` stay in `apps/api`. Local runtime stays Compose, or `dotnet run` outside Docker.

## Projects

| Project | Role |
| --- | --- |
| `Darsikhoon.Domain` | Roles and later domain model |
| `Darsikhoon.Application` | Commands, queries, validators, abstractions |
| `Darsikhoon.Persistence` | EF Core, Identity user, migrations |
| `Darsikhoon.Infrastructure` | Identity, SMTP, local files, DI |
| `Darsikhoon.Api` | HTTP host, controllers, OpenAPI |
| `Darsikhoon.Api.Tests` | Integration tests |

## Layer rules

```text
Api            -> Application, Infrastructure
Application    -> Domain
Infrastructure -> Application, Persistence
Persistence    -> Domain
Domain         -> nothing
```

The earlier plan sketched Infrastructure -> Application, Domain. The shipped skeleton uses Infrastructure -> Application, Persistence, and Persistence -> Domain. Keep the shipped boundaries unless a later ADR changes them.

## Packages

- Target: `net10.0`
- EF Core / Identity / OpenAPI / health checks: 10.0.16
- MediatR: **12.5.0** (Apache-2.0). Do not upgrade to MediatR 13+ without a license decision.
- FluentValidation: 12.2.0
- Scalar.AspNetCore: 3.6.0
- Npgsql is used through Persistence

## Host behavior

- Controllers, not minimal APIs, for product endpoints
- CORS allows `http://localhost:3000` and `http://localhost:3001` with credentials
- Cookie auth returns 401/403 instead of redirecting to a login page
- Development maps OpenAPI and Scalar
- Relational environments migrate and seed locations and roles
- Non-testing environments also seed the local admin
- Testing uses an InMemory database, still seeds roles and locations, and skips the admin user
- Unhandled exceptions become ProblemDetails
- Validation exceptions become ValidationProblemDetails

## Current modules

- Health
- Auth: register, login, logout, me, confirm email, resend confirmation, request password reset, reset password, change password
- Account: profile and photo
- Learners: payer-owned CRUD
- Locations: countries, provinces, cities
- Files: upload after confirmed email
- Admin: empty tutor list

## Conventions for later work

- Feature folders under Application
- Thin controllers
- DTO contracts in `Darsikhoon.Api/Contracts` or Application models
- No entity types in HTTP responses
- Idempotent payment writes when Phase 8 starts
