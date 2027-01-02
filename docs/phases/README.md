# Phases

Phase 0 is on `main`. Phase 1 is on `feature/auth-profile` and is not merged yet. Every later item should land on a feature branch, then merge to `main`.

| Phase | Doc | Outcome |
| --- | --- | --- |
| 0 | [00-skeleton.md](00-skeleton.md) | Runnable monorepo skeleton |
| 1 | [01-auth-profile.md](01-auth-profile.md) | Full auth, account, learners |
| 2 | [02-catalog-tutor-profile.md](02-catalog-tutor-profile.md) | Catalog, profiles, SEO pages |
| 3 | [03-intro-course.md](03-intro-course.md) | Intro requests and courses |
| 4 | [04-dashboards.md](04-dashboards.md) | Payer and tutor dashboards |
| 5 | [05-admin.md](05-admin.md) | Admin operations |
| 6 | [06-blog-workshops.md](06-blog-workshops.md) | Blog infrastructure and workshops |
| 7 | [07-production.md](07-production.md) | Cloud files, email, domain, API host |
| 8 | [08-payments.md](08-payments.md) | Rial, PayPal, crypto |

Each phase doc lists scope, done criteria, and files that usually change. Update `implement.md` when a phase ships.

Every later Next.js change follows [`../architecture/frontend-rules.md`](../architecture/frontend-rules.md) and the vendored `nextjs-app-architecture` skill.
