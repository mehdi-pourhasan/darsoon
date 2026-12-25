# برنامه کامل مهاجرت به pnpm و Nx

این فایل برنامه اجرایی است. فاز ۰ تا فاز ۱۲ انجام شده‌اند و کار روی شاخه `feature/pnpm-nx-workspace` است. منبع حقیقت بعد از پیاده‌سازی `implement.md` و `docs/` است.

بعد از انجام همه تودوها باید این سه کار با هم تمام شده باشند:

1. ریپو با `pnpm` و Nx کار کند.
2. ساختار `apps` و فایل‌های ریشه با همین تصمیم هم‌تراز شود.
3. همه داک‌ها، READMEها، CI و فایل‌های عملیاتی به‌روز شوند.

زبان این سند فارسی است. مسیر فایل‌ها، دستورها و متن داک‌های رسمی ریپو انگلیسی می‌مانند، چون مستندات فعلی پروژه انگلیسی هستند.

شروع پیاده‌سازی فقط بعد از درخواست صریح انجام می‌شود.

---

## ۱. وضعیت فعلی ریپو

درسخون الان یک monorepo پوشه‌ای است. سه اپ کنار هم هستند، ولی ابزار workspace ریشه ندارد.

### آنچه الان وجود دارد

- ریشه: `AGENTS.md`، `implement.md`، `GLOSSARY.md`، `README.md`، `docker-compose.yml`، `.env.example`، `.gitignore`، `.github/workflows/ci.yml`، `.vscode/settings.json`، `docs/`، `apps/`، `.agents/skills/`
- `apps/web`: Next.js `16.5.3`، پورت `3000`، نصب جدا با `npm`، فایل `package-lock.json`
- `apps/admin`: Next.js `16.5.3` + Refine، پورت `3001`، نصب جدا با `npm`، فایل `package-lock.json`
- `apps/api`: ASP.NET Core `10`، solution `Darsikhoon.slnx`، SDK در `apps/api/global.json` برابر `10.0.405`
- Docker Compose فقط `postgres`، `mailhog` و `api` را بالا می‌آورد
- وب و ادمین بیرون Docker با `next dev` اجرا می‌شوند
- CI فرانت‌ها از `working-directory: apps/web` و `apps/admin` با `npm ci` اجرا می‌شود
- تصمیم قفل‌شده `Q4` مدیر بسته را `npm` گذاشته است
- `docs/README.md` تصمیم‌ها را تا `Q43` معرفی می‌کند

### آنچه الان وجود ندارد

- ریشه `package.json`
- ریشه `pnpm-workspace.yaml`
- ریشه `pnpm-lock.yaml`
- ریشه `nx.json`
- ریشه `.npmrc`
- ریشه `node_modules` مربوط به workspace
- پوشه `packages/`
- `project.json` برای اپ‌ها
- Turborepo یا npm workspaces

### جست‌وجوی `npm` در مستندات رسمی

این فایل‌ها الان صریحاً `npm` یا `package-lock.json` دارند و بعد از پیاده‌سازی باید عوض شوند:

| فایل | جمله فعلی |
| --- | --- |
| `implement.md` | `Frontend ... npm` |
| `docs/decisions/locked.md` | `Q4` شامل `npm` |
| `docs/architecture/overview.md` | `npm run dev` برای web و admin |
| `docs/architecture/web.md` | `TypeScript, npm` و اسکریپت‌های `npm run` |
| `docs/operations/local-development.md` | `Node.js 22 and npm` و `npm install` / `npm run dev` |
| `docs/operations/ci-cd.md` | `npm ci` و `npm run lint/build/typecheck` |
| `README.md` | `npm install` و `npm run dev` |
| `apps/web/README.md` | `npm install` و `npm run dev` |
| `apps/admin/README.md` | `npm install` و `npm run dev` |
| `.github/workflows/ci.yml` | `cache: npm` و `npm ci` |

جست‌وجو در `docs/` به‌جز موارد بالا، ارجاع `npm` پیدا نکرد. داک‌های محصول، API، auth، data-model و بیشتر فازها به مدیر بسته وابسته نیستند.

---

## ۲. تصمیم‌های ثابت این کار

این تصمیم‌ها هنگام پیاده‌سازی قفل می‌شوند و داک‌ها باید همان‌ها را بنویسند:

- ریپو همان `Desktop/darsoon` می‌ماند.
- پوشه‌های `apps/web`، `apps/admin` و `apps/api` جابه‌جا نمی‌شوند.
- مدیر بسته فرانت `pnpm` می‌شود. lockfile رسمی فقط `pnpm-lock.yaml` ریشه است.
- ارکستراسیون monorepo با Nx انجام می‌شود.
- Docker Compose فقط سرویس‌ها را نگه می‌دارد: Postgres، MailHog، API.
- وب و ادمین بیرون Docker و روی میزبان با سرور Next اجرا می‌شوند.
- اپ‌ها با generator مربوط به Nx دوباره ساخته نمی‌شوند.
- ساختار `Desktop/Web/WebUI` کپی نمی‌شود.
- پوشه `packages/` در این مرحله ساخته نمی‌شود.
- کتابخانه مشترک session ساخته نمی‌شود. کوکی وب `darsikhoon.session` و کوکی ادمین `darsikhoon.admin.session` جدا می‌مانند.
- نسخه Next همان `16.5.3` می‌ماند.
- Root Directory پروژه‌های Vercel فعلاً `apps/web` و `apps/admin` می‌ماند.
- Nx Cloud در این مرحله وصل نمی‌شود.
- `shamefully-hoist` روشن نمی‌شود.
- اسکریپت‌های `package.json` هر اپ به `nx ...` بازنویسی نمی‌شوند. Nx همان اسکریپت‌های فعلی را اجرا می‌کند.
- تاریخچه Phase 0 بازنویسی کامل نمی‌شود.

نسخه‌های هدف روی این ماشین، مگر هنگام پیاده‌سازی نسخه هم‌تراز جدیدتری لازم شود و همه پکیج‌های Nx با هم عوض شوند:

- Node: `22`
- pnpm: `12.15.0`
- Nx و پلاگین‌ها: `24.2.1` و همه هم‌نسخه

اگر هنگام اجرا `24.2.1` در دسترس نبود، آخرین نسخه پایدار هم‌خانواده گرفته شود و `nx`، `@nx/next`، `@nx/dotnet` و در صورت استفاده `@nx/eslint` همگی یک نسخه باشند.

---

## ۳. ساختار هدف ریپو

```text
darsoon/
  AGENTS.md
  implement.md
  GLOSSARY.md
  README.md
  package.json                 # جدید
  pnpm-workspace.yaml          # جدید
  pnpm-lock.yaml               # جدید
  nx.json                      # جدید
  docker-compose.yml           # بدون تغییر سرویس‌ها
  .env.example                 # بدون تغییر مقدارها
  .gitignore                   # اضافه شدن ignore مربوط به Nx و pnpm
  .github/workflows/ci.yml     # pnpm + Nx
  .vscode/settings.json        # اختیاری: مخفی کردن .nx
  docs/
  apps/web/                    # همان مسیر، بدون package-lock.json
  apps/admin/                  # همان مسیر، بدون package-lock.json
  apps/api/                    # همان مسیر، بدون package.json
  .agents/skills/
```

جریان روزانه بعد از پیاده‌سازی، از ریشه ریپو:

```bash
pnpm install
docker compose up
pnpm nx dev web
pnpm nx dev admin
```

نصب وابستگی فقط از ریشه است. `cd apps/web && npm install` دیگر مسیر رسمی نیست.

---

## ۴. تغییرات لازم در `apps`

ساختار داخلی Next و دات‌نت عوض نمی‌شود. تغییر اصلی در مرز نصب، lockfile و نحوه اجرا است.

### ۴.۱ موجودی فعلی `apps/web`

فایل‌های tracked یا تنظیمات اپ:

```text
apps/web/
  AGENTS.md
  README.md
  package.json
  package-lock.json
  next.config.ts
  tsconfig.json
  eslint.config.mjs
  next-env.d.ts
  .gitignore
  .env.example
  messages/fa.json
  messages/en.json
  src/proxy.ts
  src/i18n/routing.ts
  src/i18n/request.ts
  src/i18n/navigation.ts
  src/lib/session.ts
  src/components/auth-form.tsx
  src/components/locale-switcher.tsx
  src/components/logout-button.tsx
  src/components/site-header.tsx
  src/app/api/auth/login/route.ts
  src/app/api/auth/logout/route.ts
  src/app/api/auth/me/route.ts
  src/app/api/auth/register/route.ts
  src/app/[locale]/layout.tsx
  src/app/[locale]/page.tsx
  src/app/[locale]/not-found.tsx
  src/app/[locale]/login/page.tsx
  src/app/[locale]/register/page.tsx
  src/app/[locale]/account/page.tsx
  src/app/[locale]/tutors/page.tsx
  src/app/[locale]/workshops/page.tsx
```

تنظیمات فعلی که باید حفظ شوند:

- `package.json` نام `web`
- اسکریپت‌ها: `next dev --port 3000`، `next build`، `next start --port 3000`، `eslint`، `tsc --noEmit`
- وابستگی‌ها: Next `16.5.3`، React `19.3.1`، `next-intl`، Tailwind `4.3.3`
- `next.config.ts`: `cacheComponents`، `partialPrefetching`، قانون CSS مربوط به `@tailwindcss/turbopack`، پلاگین `next-intl`
- `tsconfig.json`: alias `@/*` به `./src/*`
- `.env.example`: `API_INTERNAL_URL=http://localhost:5001`
- کوکی `darsikhoon.session` در `src/lib/session.ts`

`src/features/` هنوز ساخته نشده. این مهاجرت نباید آن را اجباری کند. قانون feature folder برای تغییر بعدی routeها سر جایش می‌ماند.

باید تغییر کند:

- [ ] `apps/web/package-lock.json` حذف شود
- [ ] `apps/web/node_modules` فعلی npm حذف شود و با نصب workspace ریشه جایگزین شود
- [ ] `apps/web/README.md` از نصب داخل اپ به اجرای ریشه تغییر کند
- [ ] نام پکیج `web` بماند تا نام پروژه Nx همین باشد
- [ ] اگر `@nx/next` تسک‌ها را از `package.json` درست infer کرد، `project.json` دستی ساخته نشود
- [ ] اگر infer شکست خورد، فقط یک `apps/web/project.json` حداقلی برای `dev`، `build`، `start`، `lint`، `typecheck` اضافه شود

نباید تغییر کند:

- [ ] همه فایل‌های `src/**`
- [ ] `next.config.ts` مگر build واقعاً بشکند
- [ ] `tsconfig.json`
- [ ] `eslint.config.mjs`
- [ ] `messages/**`
- [ ] `.env.example`
- [ ] `.gitignore` اپ. الان `/node_modules`، `.next` و `.pnpm-debug.log*` را دارد و برای pnpm کافی است
- [ ] `AGENTS.md` تولیدشده توسط Next. بلوک Next خودش بازنویسی می‌شود و دستی دستکاری نمی‌شود
- [ ] پورت `3000`
- [ ] BFFهای `src/app/api/auth/*`

### ۴.۲ موجودی فعلی `apps/admin`

```text
apps/admin/
  AGENTS.md
  README.md
  package.json
  package-lock.json
  next.config.ts
  tsconfig.json
  eslint.config.mjs
  next-env.d.ts
  .gitignore
  .env.example
  messages/fa.json
  messages/en.json
  src/proxy.ts
  src/i18n/routing.ts
  src/i18n/request.ts
  src/i18n/navigation.ts
  src/lib/session.ts
  src/components/admin-login-form.tsx
  src/components/admin-logout-button.tsx
  src/components/admin-providers.tsx
  src/components/tutor-review-list.tsx
  src/app/api/auth/login/route.ts
  src/app/api/auth/logout/route.ts
  src/app/api/admin/[...path]/route.ts
  src/app/[locale]/layout.tsx
  src/app/[locale]/page.tsx
  src/app/[locale]/not-found.tsx
  src/app/[locale]/login/page.tsx
```

تنظیمات فعلی که باید حفظ شوند:

- `package.json` نام `admin`
- اسکریپت‌ها همان خانواده وب، با پورت `3001`
- وابستگی‌های Refine: `@refinedev/core`، `@refinedev/nextjs-router`، `@refinedev/simple-rest`
- کوکی `darsikhoon.admin.session`
- شرط نقش `Admin`

باید تغییر کند:

- [ ] `apps/admin/package-lock.json` حذف شود
- [ ] `apps/admin/node_modules` فعلی npm حذف شود
- [ ] `apps/admin/README.md` به اجرای ریشه تغییر کند
- [ ] نام پکیج `admin` بماند
- [ ] `project.json` دستی فقط اگر infer شکست بخورد

نباید تغییر کند:

- [ ] همه فایل‌های `src/**`
- [ ] `next.config.ts`
- [ ] `tsconfig.json`
- [ ] `eslint.config.mjs`
- [ ] پروکسی `src/app/api/admin/[...path]/route.ts`
- [ ] جدا بودن اپ از وب
- [ ] پورت `3001`
- [ ] `AGENTS.md` تولیدشده توسط Next

### ۴.۳ موجودی فعلی `apps/api`

```text
apps/api/
  Darsikhoon.slnx
  global.json
  Directory.Build.props
  Dockerfile
  src/Darsikhoon.Api/
  src/Darsikhoon.Application/
  src/Darsikhoon.Domain/
  src/Darsikhoon.Infrastructure/
  src/Darsikhoon.Persistence/
  tests/Darsikhoon.Api.Tests/
```

پروژه‌های solution:

- `Darsikhoon.Api`
- `Darsikhoon.Application`
- `Darsikhoon.Domain`
- `Darsikhoon.Infrastructure`
- `Darsikhoon.Persistence`
- `Darsikhoon.Api.Tests`

باید تغییر کند:

- [x] کد C# لازم نیست عوض شود
- [x] Nx با `@nx/dotnet` پروژه‌های `.csproj` را وارد گراف می‌کند
- [x] قبل از `nx build` باید `dotnet restore apps/api/Darsikhoon.slnx` اجرا شود، چون build پلاگین با `--no-restore` است
- [x] نام پروژه‌های Nx از روی نام csproj می‌آید
- [x] `dotnet run --project src/Darsikhoon.Api` برای اجرای API بیرون Docker حفظ می‌شود

نباید تغییر کند:

- [x] جابه‌جایی `global.json` به ریشه
- [x] جابه‌جایی `Directory.Build.props`
- [x] لایه‌بندی پروژه‌ها
- [x] `Dockerfile` و context مربوط به Compose یعنی `./apps/api`
- [x] پورت `5001`
- [x] connection string و MailHog
- [x] ساخت `package.json` برای API

`apps/api` داخل `pnpm-workspace.yaml` نمی‌آید، چون `package.json` ندارد.

### ۴.۴ چیزهایی که در `apps` ساخته یا جابه‌جا نمی‌شوند

- [ ] `apps/web` و `apps/admin` داخل Docker نمی‌روند
- [ ] دو اپ Next ادغام نمی‌شوند
- [ ] `packages/ui` ساخته نمی‌شود
- [ ] alias ریشه مثل WebUI ساخته نمی‌شود
- [ ] `src/` جابه‌جا نمی‌شود
- [ ] session helper مشترک ساخته نمی‌شود
- [ ] `nx g @nx/next:app` اجرا نمی‌شود

### ۴.۵ ساختار پوشه بعد از پیاده‌سازی

داخل هر اپ Next، درخت `src/` همان می‌ماند. تفاوت فقط این‌هاست:

- `package-lock.json` نیست
- `node_modules` از نصب pnpm ریشه می‌آید و ممکن است symlink باشد
- `.next/` مثل قبل خروجی build همان اپ است
- اگر Nx لازم دید، `project.json` اختیاری اضافه می‌شود

---

## ۵. فایل‌های ریشه و فایل‌های عملیاتی

### ۵.۱ فایل‌های جدید

- [ ] `package.json`
- [ ] `pnpm-workspace.yaml`
- [ ] `pnpm-lock.yaml` بعد از `pnpm install`
- [ ] `nx.json` بعد از init و تنظیم دستی

محتوای پیشنهادی `pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/web"
  - "apps/admin"
```

محتوای پیشنهادی `package.json` ریشه:

```json
{
  "name": "darsikhoon",
  "private": true,
  "packageManager": "pnpm@12.15.0",
  "engines": {
    "node": ">=22"
  },
  "scripts": {
    "dev:web": "nx dev web",
    "dev:admin": "nx dev admin",
    "lint": "nx run-many -t lint",
    "typecheck": "nx run-many -t typecheck",
    "build": "nx run-many -t build"
  }
}
```

`nx.json` بعد از init باید این‌ها را داشته باشد:

- `defaultBase` برابر `main`
- پلاگین `@nx/next/plugin` برای infer تسک‌های Next
- پلاگین `@nx/dotnet` برای پروژه‌های `.csproj`
- کش برای `build`، `lint`، `typecheck` و در صورت تعریف `test`
- بدون کش برای `dev` و `start`
- خروجی build اپ Next برابر `{projectRoot}/.next`

اگر `nx init` قالب متفاوتی نوشت، همان فایل تنظیم شود تا شرط‌های بالا برقرار باشد. کپی `nx.json` مربوط به WebUI ممنوع است.

### ۵.۲ فایل‌های موجود که باید ویرایش شوند

- [ ] `.gitignore` ریشه
- [ ] `.github/workflows/ci.yml`
- [ ] `.vscode/settings.json` در صورت شلوغی explorer

به `.gitignore` ریشه این‌ها اضافه شود:

```gitignore
# Nx
.nx/cache
.nx/workspace-data

# pnpm
.pnpm-store
pnpm-debug.log*
```

`**/node_modules/` و `**/.next/` از قبل هستند و کافی‌اند.

CI فعلی:

- job `web` و `admin` هر کدام داخل پوشه اپ، `npm ci`، بعد lint، build، typecheck
- job `api` داخل `apps/api` با `dotnet restore/build/test`
- job `compose` با `docker compose config`

CI هدف:

- checkout از ریشه
- `pnpm/action-setup` با نسخه `12.15.0`
- `actions/setup-node` با Node `22` و `cache: pnpm` و `cache-dependency-path: pnpm-lock.yaml`
- `pnpm install --frozen-lockfile`
- job وب: `pnpm nx lint web`، `pnpm nx build web`، `pnpm nx typecheck web`
- job ادمین: همان ترتیب برای `admin`
- ترتیب build قبل از typecheck حفظ شود، چون `next-env.d.ts` را build می‌سازد و gitignore است
- job API یا همان `dotnet` فعلی بماند، یا بعد از restore از Nx استفاده کند. اگر Nx آمد، restore حذف نشود
- job compose دست نخورد
- `nx affected` در این مرحله اجباری نیست

### ۵.۳ فایل‌هایی که حذف می‌شوند

- [ ] `apps/web/package-lock.json`
- [ ] `apps/admin/package-lock.json`
- [ ] `apps/web/node_modules` نصب‌شده با npm
- [ ] `apps/admin/node_modules` نصب‌شده با npm

### ۵.۴ فایل‌هایی که نباید ساخته شوند

- `turbo.json`
- `pnpm-workspace.yaml` به سبک WebUI با hoist اجباری
- Dockerfile برای web یا admin
- `packages/`
- `project.json` برای هر اپ، مگر infer شکست بخورد
- `.npmrc` با `shamefully-hoist=true`

`.npmrc` فقط اگر نصب pnpm به‌خاطر registry داخلی شکست خورد اضافه شود. پیش‌فرض pnpm حفظ شود.

### ۵.۵ Docker و env

`docker-compose.yml` از نظر سرویس عوض نمی‌شود:

- Postgres روی میزبان `5433`
- MailHog UI `8025` و SMTP `1025`
- API `5001:8080`
- volumeهای `postgres-data` و `uploads`

`.env.example` ریشه و اپ‌ها از نظر مقدار عوض نمی‌شوند.

اجرای محلی API بیرون Docker همان دستور فعلی می‌ماند:

```bash
cd apps/api
dotnet run --project src/Darsikhoon.Api
```

---

## ۶. تودوهای اجرایی به ترتیب

ترتیب را عوض نکن. هر فاز باید قبل از فاز بعد سبز شود.

### فاز ۰. آماده‌سازی

- [x] شاخه `feature/pnpm-nx-workspace` از `main` ساخته شود
- [x] Docker Desktop روشن باشد
- [x] `node -v` نسخه ۲۲ باشد
- [x] `pnpm -v` برابر `12.15.0` باشد
- [x] `dotnet --version` نسخه ۱۰ باشد
- [x] `docker compose version` جواب بدهد
- [x] سرورهای فعلی Next و Compose اگر روشن‌اند متوقف شوند
- [x] وضعیت فعلی ثبت شود: دو نصب جدا npm، دو `package-lock.json`، نبودن فایل‌های workspace ریشه
- [x] `corepack enable` اجرا نشود. روی این ماشین قبلاً مسیر pnpm را خراب کرده بود

وضعیت ثبت‌شده در فاز ۰:

- شاخه: `feature/pnpm-nx-workspace` از `main` در `7d08ddb`
- Node `v22.23.4`، pnpm `12.15.0`، .NET SDK `10.0.405`
- Docker Engine `29.7.2`، Compose `v5.5.1`
- `apps/web/node_modules` و `apps/admin/node_modules` نصب جدا npm هستند
- `apps/web/package-lock.json` و `apps/admin/package-lock.json` وجود دارند
- ریشه `package.json`، `pnpm-workspace.yaml`، `pnpm-lock.yaml`، `nx.json` و `node_modules` ندارد
- پورت‌های `3000` و `3001` آزاد بودند؛ سرور Next روشن نبود
- Compose شامل `postgres`، `mailhog` و `api` روشن بود و با `docker compose stop` متوقف شد
- `corepack enable` اجرا نشد

### فاز ۱. ثبت تصمیم قبل از کد اجرایی

- [x] در `docs/decisions/locked.md` تصمیم‌های جدید اضافه شوند
- [x] `Q4` از `npm` به `pnpm` به‌روز شود
- [x] هنوز فایل اجرایی workspace ساخته نشود تا تصمیم مکتوب باشد
- [x] `implement.md` با همین تصمیم‌ها هم‌تراز شود

متن پیشنهادی تصمیم‌ها:

- `Q4`: Next App Router, `src/`, TypeScript, Tailwind 4, `next-intl`, pnpm. Latest stable Next. .NET 10. Skills from day one.
- `Q44`: Frontend package manager is pnpm. The root workspace owns `pnpm-lock.yaml`. Per-app `package-lock.json` files are removed.
- `Q45`: Nx is the monorepo task runner for `web`, `admin`, and the .NET projects.
- `Q46`: Local Next apps stay on the host. Docker Compose runs Postgres, MailHog, and the API.

`Q22`، `Q31` و `Q37` فعلاً حفظ می‌شوند، چون Root Directory و جدا بودن admin عوض نمی‌شود.

### فاز ۲. ساخت workspace مربوط به pnpm

- [x] `pnpm-workspace.yaml` در ریشه ساخته شود
- [x] `package.json` ریشه ساخته شود
- [x] `apps/web/node_modules` حذف شود
- [x] `apps/admin/node_modules` حذف شود
- [x] `apps/web/package-lock.json` حذف شود
- [x] `apps/admin/package-lock.json` حذف شود
- [x] `package.json` هر اپ و وابستگی‌های فعلی حفظ شود
- [x] اسکریپت‌های فعلی اپ‌ها حفظ شود
- [x] از ریشه `pnpm install` اجرا شود
- [x] `pnpm-lock.yaml` در ریشه ساخته شده باشد
- [x] هیچ `package-lock.json` در اپ‌ها نمانده باشد
- [x] `pnpm --filter web run lint` موفق باشد
- [x] `pnpm --filter admin run lint` موفق باشد
- [x] `pnpm --filter web exec tsc --noEmit` فقط بعد از یک build موفق معنی دارد. این را برای فاز ۶ بگذار

یادداشت فاز ۲: اولین `pnpm install` با `ERR_PNPM_IGNORED_BUILDS` برای `@parcel/watcher` و `@swc/core` شکست خورد. در pnpm 12 باید هر دو در `allowBuilds` داخل `pnpm-workspace.yaml` با `true` تأیید شوند. اسکریپت‌های ریشه با `nx` هنوز اضافه نشدند، چون Nx مال فاز ۳ است.

اگر این فاز شکست خورد، سراغ Nx نرو.

### فاز ۳. اضافه کردن Nx

- [x] از ریشه اجرا شود: `pnpm dlx nx@24.2.1 init`
- [x] Nx Cloud رد شود
- [x] اسکریپت‌های فعلی اپ‌ها به `nx ...` بازنویسی نشوند
- [x] `nx.json` ساخته شده باشد
- [x] `nx` در وابستگی‌های ریشه آمده باشد
- [x] `pnpm nx add @nx/next@24.2.1 --updatePackageScripts=false`
- [x] `pnpm nx add @nx/dotnet@24.2.1 --updatePackageScripts=false`
- [x] `pnpm nx add @nx/eslint@24.2.1 --updatePackageScripts=false` فقط اگر lint ریشه با `eslint.config.mjs` فعلی Next سازگار بود
- [x] اگر پلاگین ESLint تداخل کرد، lint همان اسکریپت `eslint` خود اپ بماند
- [x] همه پکیج‌های Nx هم‌نسخه باشند
- [x] `pnpm nx show projects` شامل `web` و `admin` باشد
- [x] نام واقعی پروژه‌ها ثبت شود. اگر نام‌ها `web` و `admin` نبودند، دستورها با نام واقعی هماهنگ شوند و اپ rename نشود مگر لازم باشد
- [x] `pnpm nx show project web` تسک‌های `dev`، `build`، `lint`، `typecheck` را نشان دهد

کارهای ممنوع در این فاز:

- [x] `nx g @nx/next:app` اجرا نشود
- [x] اپ‌ها جابه‌جا نشوند
- [x] `src/` دست نخورد
- [x] Compose برای آوردن Next به Docker عوض نشود

یادداشت فاز ۳: `nx init` تعاملی است، بنابراین با `--interactive=false --nxCloud=false --aiAgents=none --plugins=skip` اجرا شد تا Cloud وصل نشود و پلاگین‌ها جدا با `nx add` بیایند. نام پروژه‌ها `web` و `admin` است. `@nx/next` چون اسکریپت‌های `dev` و `build` از قبل بودند، تسک‌های پلاگین را `next:dev` و `next:build` نامید. دستور رسمی محلی `pnpm nx dev web` و `pnpm nx dev admin` است و همان اسکریپت‌های اپ را با پورت‌های `3000` و `3001` اجرا می‌کند. تسک‌های inferشده `next:dev`، `next:start` و `serve-static` در `package.json` هر اپ override شده‌اند تا همان پورت‌ها را نگه دارند. `@nx/eslint` با `eslint.config.mjs` فعلی سازگار بود و تسک جدا `eslint:lint` ساخت. lint رسمی همان `pnpm nx lint web|admin` ماند. `@nx/next` ابتدا `next` و `react` را با بازه نسخه به ریشه اضافه کرد؛ آن‌ها حذف شدند تا نسخه قفل‌شده داخل اپ‌ها بماند. pnpm برای پست‌اینستال `nx` مقدار `allowBuilds.nx: true` و برای `sharp` مقدار `false` نوشت.

### فاز ۴. اتصال دات‌نت به Nx

- [x] `dotnet restore apps/api/Darsikhoon.slnx` اجرا شود
- [x] `pnpm nx show projects` این نام‌ها یا معادل واقعی‌شان را نشان دهد: `Darsikhoon.Api`، `Darsikhoon.Application`، `Darsikhoon.Domain`، `Darsikhoon.Infrastructure`، `Darsikhoon.Persistence`، `Darsikhoon.Api.Tests`
- [x] `pnpm nx show project Darsikhoon.Api` گراف وابستگی را نشان دهد
- [x] `pnpm nx build Darsikhoon.Api` موفق باشد
- [x] `pnpm nx test Darsikhoon.Api.Tests` موفق باشد
- [x] `apps/api/global.json` جابه‌جا نشود
- [x] `apps/api/Directory.Build.props` جابه‌جا نشود

یادداشت فاز ۴: `dotnet restore apps/api/Darsikhoon.slnx` موفق بود. نام پروژه‌ها همان نام csproj است. گراف وابستگی با لایه‌بندی فعلی یکی است: `Darsikhoon.Api` به `Application` و `Infrastructure`، `Application` به `Domain`، `Infrastructure` به `Application` و `Persistence`، `Persistence` به `Domain`، و `Darsikhoon.Api.Tests` به `Darsikhoon.Api`. `pnpm nx show project Darsikhoon.Api` تسک‌ها را نشان می‌دهد؛ گراف کامل در `pnpm nx graph` است. `targetDefaults.build` در `nx.json` خروجی `{projectRoot}/.next` را فقط برای `web` و `admin` گذاشت تا کش build دات‌نت `bin` و `obj` بماند. تسک restore پلاگین روشن نشد؛ restore رسمی همان `dotnet restore` است. کد C#، `global.json`، `Directory.Build.props` و Dockerfile عوض نشدند.

### فاز ۵. Docker و اجرای محلی

- [x] `docker-compose.yml` برای web و admin تغییر نکند
- [x] `API_INTERNAL_URL=http://localhost:5001` عوض نشود
- [x] جریان روزانه جدید اجرا شود: Compose + `pnpm nx dev web` + `pnpm nx dev admin`
- [x] اگر API بیرون Docker لازم شد، Postgres Compose روشن بماند

یادداشت فاز ۵: `docker-compose.yml` همان Postgres، MailHog و API ماند. Next داخل Docker نرفت. مقدار `API_INTERNAL_URL` در `.env.example` ریشه و هر دو اپ `http://localhost:5001` ماند. جریان روزانه با Compose و `pnpm nx dev web` روی `3000` و `pnpm nx dev admin` روی `3001` اجرا شد. API بیرون Docker در این فاز لازم نشد؛ Postgres در Compose سالم ماند.

### فاز ۶. تأیید محلی

کشف پروژه:

- [x] `pnpm nx show projects`
- [x] `pnpm nx show project web`
- [x] `pnpm nx show project admin`

کیفیت فرانت، با همان ترتیب CI فعلی یعنی اول build بعد typecheck:

- [x] lint وب با `pnpm nx lint web`
- [x] build وب
- [x] typecheck وب
- [x] lint ادمین با `pnpm nx lint admin`
- [x] build ادمین
- [x] typecheck ادمین
- [x] بعد از فاز ۱۰ و ۱۱، `pnpm nx format:check --all` و lint رسمی هر دو اپ هم سبز باشند

اگر پلاگین Next نام تسک را عوض کرد، یا تنظیم پلاگین روی نام‌های فعلی برود یا دستورها با نام واقعی یکی شوند. دو نام موازی برای یک کار ساخته نشود.

کش:

- [x] build وب بار دوم cache hit بدهد
- [x] build ادمین بار دوم cache hit بدهد
- [x] build مربوط به `Darsikhoon.Api` بار دوم cache hit بدهد

اجرای واقعی:

- [x] `docker compose up --build`
- [x] `http://localhost:5001/health` سالم باشد
- [x] `pnpm nx dev web` صفحه درسخون را روی `3000` نشان دهد
- [x] `pnpm nx dev admin` لاگین ادمین را روی `3001` نشان دهد
- [x] ورود ادمین با `admin@darsikhoon.local` / `ChangeMe_Admin_123!` کار کند
- [x] ثبت‌نام وب در MailHog نامه بسازد
- [x] صفحه حساب وب با API بالا کار کند

یادداشت فاز ۶: نام تسک‌های رسمی `web` و `admin` همان `dev`، `build`، `lint` و `typecheck` ماند. تسک‌های پلاگین با پیشوند `next:` موازی‌اند و دستور روزانه را عوض نکردند. `format:check` مال فاز ۱۰ است. بعد از یک build سرد، بار دوم وب و ادمین cache hit کامل دادند. برای API بعد از `--skip-nx-cache` یک اجرای میانی هنوز بعضی وابستگی‌ها را دوباره ساخت؛ اجرای بعدی `5/5` cache hit شد. ثبت‌نام `nx.phase6.20261225@darsikhoon.local` نامه `Darsikhoon account created` را در MailHog ساخت و صفحه حساب همان کاربر را نشان داد.

### فاز ۷. CI

- [x] Node همان `22` بماند
- [x] `pnpm/action-setup` با نسخه `12.15.0` اضافه شود
- [x] کش به `pnpm-lock.yaml` ریشه وصل شود
- [x] نصب CI برابر `pnpm install --frozen-lockfile` باشد
- [x] job وب دیگر `working-directory: apps/web` با `npm ci` نباشد
- [x] job ادمین دیگر `working-directory: apps/admin` با `npm ci` نباشد
- [x] ترتیب lint سپس build سپس typecheck حفظ شود
- [x] lint رسمی CI همان `pnpm nx lint web` و `pnpm nx lint admin` باشد
- [x] بعد از فاز ۱۰، CI یک گام `pnpm nx format:check --all` داشته باشد
- [x] job مربوط به API یا همان `dotnet restore/build/test` بماند یا بعد از restore از Nx استفاده کند
- [x] اگر API با Nx ساخته شد، مرحله restore حذف نشود
- [x] job مربوط به `docker compose config` بماند
- [x] در این مرحله `nx affected` اجباری نشود

یادداشت فاز ۷: jobهای وب و ادمین از ریشه با pnpm `12.15.0` و Node `22` نصب می‌شوند و همان ترتیب lint، build، typecheck را با Nx اجرا می‌کنند. job API همان `dotnet restore/build/test` ماند، چون پلن هر دو مسیر را مجاز کرده بود. restore حذف نشد. `nx affected` اضافه نشد. بعد از فاز ۱۰ یک job جدا `format` با `pnpm nx format:check --all` اضافه شد. معادل همین دستورها محلی، از جمله بدون کش Nx، سبز شد. اجرای واقعی GitHub Actions بعد از ساخت pull request یا پوش به `main` دیده می‌شود؛ این workflow روی پوش شاخه feature اجرا نمی‌شود.

### فاز ۸. Vercel

- [x] Root Directory هر پروژه همان `apps/web` و `apps/admin` بماند
- [x] Framework همان Next.js بماند
- [x] Production branch همان `main` بماند
- [x] گزینه دیدن فایل‌های بیرون از Root Directory روشن بماند تا `pnpm-lock.yaml` ریشه دیده شود
- [x] Vercel باید pnpm را از `packageManager` ریشه یا lockfile تشخیص دهد
- [x] Install Command در صورت نیاز از ریشه با pnpm باشد، مثلاً نصب workspace
- [x] Build Command فعلاً همان build خود اپ بماند، چون Root Directory هنوز پوشه اپ است
- [x] خروجی همان `.next` خود اپ بماند
- [x] انتقال build به `nx build web` از ریشه برای مرحله بعد بماند، چون Root Directory قفل‌شده را عوض می‌کند
- [x] اگر پروژه‌ها هنوز import نشده‌اند، همین تنظیم هنگام import اعمال شود

یادداشت فاز ۸: روی این ماشین Vercel CLI نصب نیست و `.vercel` وجود ندارد. پروژه‌ها هنوز import نشده‌اند. تنظیمات لازم در `docs/operations/vercel.md` ثبت شد تا هنگام import دستی اعمال شود. Root Directory عوض نشد و build به Nx از ریشه منتقل نشد.

### فاز ۹. به‌روزرسانی مستندات و فایل‌های پروژه

این فاز بخشی از پیاده‌سازی است، نه کار اختیاری آخر. کار وقتی تمام است که بخش ۷ و بخش ۸ این فایل انجام شده باشند.

ترتیب پیشنهادی به‌روزرسانی داک بعد از سبز شدن کد:

1. [x] تصمیم‌ها: `docs/decisions/locked.md` و در صورت ساخت ADR، `docs/adr/0003-pnpm-nx-workspace.md`
2. [x] وضعیت زنده: `implement.md` و `docs/changelog.md`
3. [x] معماری: `docs/architecture/overview.md`، `web.md`، `admin.md`، `api.md`، `frontend-rules.md`
4. [x] عملیات: `docs/operations/local-development.md`، `ci-cd.md`، `vercel.md`، `docker.md`، در صورت نیاز `environment.md`
5. [x] ورودی انسان و ایجنت: `README.md`، `apps/web/README.md`، `apps/admin/README.md`، `AGENTS.md`، `GLOSSARY.md`، `docs/README.md`
6. [x] موارد محدود: `docs/known-issues.md`، `docs/phases/00-skeleton.md`
7. [x] جست‌وجوی نهایی `npm` در مستندات رسمی
8. [x] بعد از فاز ۱۰ و ۱۱، دستورهای Prettier و lint رسمی در `local-development.md` و `ci-cd.md` نوشته شوند

یادداشت فاز ۹: داک‌های زنده با pnpm، Nx، CI جدید و تنظیمات Vercel هم‌تراز شدند. ADR 0003 ساخته شد. جست‌وجوی `npm install`، `npm ci` و `npm run` در مستندات رسمی مسیر اجرایی برنگرداند. اشاره‌های تاریخی در changelog، ADR و یادداشت follow-up فاز ۰ ماندند. دستورهای Prettier مال فاز ۱۰ و ۱۱ است.

### فاز ۱۰. آوردن Prettier و راه انداختن format

این فاز اختیاری نیست. مهاجرت وقتی تمام است که Prettier از ریشه نصب شده باشد و `format:check` سبز شود.

وضعیت فعلی: Prettier در ریپو نیست. `nx format:write` و `nx format:check` بدون کانفیگ formatter هشدار می‌دهند و کار واقعی انجام نمی‌دهند.

- [x] از ریشه اجرا شود: `pnpm add -Dw prettier`
- [x] `-w` یعنی نصب در ریشه workspace، نه داخل `apps/web` یا `apps/admin`
- [x] `prettier` در `devDependencies` ریشه و در `pnpm-lock.yaml` آمده باشد
- [x] فایل ریشه `.prettierrc` با سبک فعلی پروژه ساخته شود:

```json
{
  "singleQuote": false,
  "semi": true,
  "trailingComma": "all",
  "printWidth": 100
}
```

کد فعلی از `"` و `;` استفاده می‌کند. `singleQuote: true` پیش‌فرض Nx است و کل درخت را عوض می‌کند. برای این ریپو `singleQuote: false` استفاده شود.

- [x] فایل ریشه `.prettierignore` ساخته شود:

```text
node_modules
.next
out
dist
coverage
pnpm-lock.yaml
.nx
apps/api/**/bin
apps/api/**/obj
apps/web/next-env.d.ts
apps/admin/next-env.d.ts
```

- [x] برای C# از Prettier به‌عنوان فرمتر اصلی استفاده نشود. فرمت دات‌نت با این دستور است: `dotnet format apps/api/Darsikhoon.slnx`
- [x] `dotnet format` فقط وقتی اجرا شود که تغییر C# لازم باشد. این فاز نباید معماری API را عوض کند
- [x] اولین فرمت کل ریپو جدا انجام شود: `pnpm nx format:write --all`
- [x] diff همان فرمت قبل از ادامه کار مرور شود. اگر diff خیلی بزرگ یا نامربوط بود، تنظیمات یا ignore اصلاح شود
- [x] بعد از فرمت، این دستور باید سبز شود: `pnpm nx format:check --all`
- [x] دستور روزانه فایل‌های تغییرکرده کار کند: `pnpm nx format:write`
- [x] اگر فایلی عمداً نباید فرمت شود، فقط از طریق `.prettierignore` کنار گذاشته شود
- [x] در `.vscode/settings.json` در صورت توافق، `editor.formatOnSave` و فرمتر Prettier برای فایل‌های JS/TS/JSON اضافه شود. فایل C# فرمتر دات‌نت را نگه دارد
- [x] `docs/operations/local-development.md` دستورهای `pnpm nx format:write` و `pnpm nx format:check --all` را بنویسد
- [x] `docs/operations/ci-cd.md` گام `pnpm nx format:check --all` را بنویسد
- [x] `implement.md` و `docs/changelog.md` اضافه شدن Prettier را ثبت کنند

معیار راه افتادن فاز ۱۰:

- [x] `pnpm exec prettier --version` از ریشه جواب بدهد
- [x] `pnpm nx format:check --all` با exit code صفر تمام شود
- [x] `pnpm nx format:write` بعد از یک تغییر ساختگی دوباره همان فایل را مرتب کند و بعد check سبز بماند

یادداشت فاز ۱۰: Prettier `3.10.3` فقط در ریشه نصب شد. `.prettierrc` همان سبک گیومه دوتایی و نقطه‌ویرگول را نگه داشت و `endOfLine: "auto"` اضافه شد تا روی ویندوز با `core.autocrlf=true` و روی CI لینوکس هر دو سبز بمانند. بعد از مرور dry-run، Markdown، skillهای vendored، `skills-lock.json` و فایل‌های C# به `.prettierignore` اضافه شدند، چون جدول‌های داک محصول و تاریخچه نباید بازنویسی شوند و C# فرمتر دات‌نت دارد. `dotnet format` اجرا نشد چون تغییر C# لازم نبود. `pnpm nx format:write --all` فقط فایل‌های TS/TSX و `nx.json` را مرتب کرد. تغییر ساختگی روی `apps/web/src/proxy.ts` با `pnpm nx format:write` برگشت و check دوباره سبز شد.

### فاز ۱۱. راه انداختن ESLint با Nx

ESLint از قبل در هر دو اپ Next هست. این فاز باید lint را از ریشه با Nx به‌صورت پایدار و قابل‌تکرار راه بیندازد. کار اختیاری نیست.

وضعیت فعلی:

- `apps/web/eslint.config.mjs` و `apps/admin/eslint.config.mjs` وجود دارند
- اسکریپت هر اپ `"lint": "eslint"` است
- `@nx/eslint@24.2.1` نصب شده و پلاگین در `nx.json` با `targetName: "eslint:lint"` ثبت شده
- lint رسمی فعلی `pnpm nx lint web` و `pnpm nx lint admin` است
- target جدا `eslint:lint` هم وجود دارد

باید انجام شود:

- [x] `pnpm nx lint web` بدون خطا تمام شود
- [x] `pnpm nx lint admin` بدون خطا تمام شود
- [x] `pnpm lint` از ریشه هر دو اپ را lint کند
- [x] `pnpm nx show project web` target `lint` را نشان دهد
- [x] `pnpm nx show project admin` target `lint` را نشان دهد
- [x] اگر پلاگین `@nx/eslint` نگه داشته می‌شود، `include` فقط `apps/web` و `apps/admin` باشد تا برای پروژه‌های دات‌نت lint ساخته نشود
- [x] دو مسیر رسمی lint ساخته نشود. یکی از این دو باید مسیر رسمی باشد و در CI و داک همان نوشته شود:
  - مسیر فعلی پیشنهادی: `pnpm nx lint web` و `pnpm nx lint admin`
  - یا اگر `eslint:lint` مسیر رسمی شد، داک و CI فقط همان را بگویند
- [x] اگر `lint` و `eslint:lint` هر دو ماندند، داک باید بگوید دستور رسمی کدام است و دومی فقط target پلاگین است
- [x] lint بار دوم در صورت نبودن تغییر cache hit بدهد، یا اگر نداد علت در همین فایل ثبت شود
- [x] اصلاح خودکار فقط آگاهانه اجرا شود: `pnpm --filter web exec eslint --fix` و `pnpm --filter admin exec eslint --fix`
- [x] قانون `@nx/enforce-module-boundaries` در این مرحله اضافه نشود. `packages/` هنوز ساخته نمی‌شود و وب و ادمین از هم import نمی‌کنند
- [x] CI بعد از مهاجرت باید lint را این‌طور اجرا کند: `pnpm nx lint web` و `pnpm nx lint admin`، مگر مسیر رسمی فاز عوض شده باشد
- [x] `docs/operations/local-development.md` و `docs/operations/ci-cd.md` دستور lint رسمی را بنویسند
- [x] `implement.md` و `docs/changelog.md` وضعیت lint را ثبت کنند

معیار راه افتادن فاز ۱۱:

- [x] lint وب و ادمین از ریشه با Nx سبز است
- [x] CI همان دستور رسمی lint را اجرا می‌کند
- [x] هیچ داک زنده‌ای `npm run lint` را مسیر رسمی نداند

یادداشت فاز ۱۱: مسیر رسمی همان `pnpm nx lint web` و `pnpm nx lint admin` ماند. `pnpm lint` هر دو را اجرا می‌کند. `eslint:lint` target پلاگین است و در `nx.json` با `include` فقط برای `apps/web` و `apps/admin` ساخته می‌شود. پروژه‌های دات‌نت `eslint:lint` ندارند. lint بار دوم cache hit داد. `eslint --fix` اجرا نشد. `@nx/enforce-module-boundaries` اضافه نشد.

### فاز ۱۲. بستن کار

- [x] `git status` بررسی شود
- [x] فایل‌های جدید ریشه آمده باشند: `package.json`، `pnpm-workspace.yaml`، `pnpm-lock.yaml`، `nx.json`
- [x] فاز ۱۰ انجام شده باشد: `.prettierrc`، `.prettierignore` و Prettier ریشه
- [x] فاز ۱۱ انجام شده باشد: lint وب و ادمین با Nx سبز باشد
- [x] `pnpm nx format:check --all` سبز باشد
- [x] `package-lock.json` نمانده باشد
- [x] `node_modules`، `.next`، `.nx/cache`، `bin` و `obj` در git نباشند
- [x] چک‌های فاز ۶ یک‌بار دیگر اجرا شوند
- [x] جست‌وجوی `npm install`، `npm ci`، `npm run` و `package-lock.json` در مستندات رسمی خالی باشد، به‌جز تاریخچه changelog یا ADR
- [x] این فایل `to-nx-pnpm.md` یا حذف شود یا به وضعیت انجام‌شده علامت بخورد. منبع حقیقت بعد از پیاده‌سازی `implement.md` و `docs/` است، نه این برنامه
- [x] commit فقط با درخواست صریح انجام شود

یادداشت فاز ۱۲: فایل‌های ریشه و Prettier سر جایشان هستند. `package-lock.json` در git نیست. خروجی‌های ignoreشده وارد git نشده‌اند. چک‌های فاز ۶ دوباره اجرا شد: health سالم بود، خانه وب درسخون را نشان داد، ثبت‌نام `nx.phase12.20261225@darsikhoon.local` نامه MailHog ساخت، صفحه حساب همان کاربر را نشان داد، و ورود ادمین داشبورد خالی را باز کرد. جست‌وجوی مسیر قدیمی npm در داک زنده فقط `pnpm install` و اشاره‌های تاریخی changelog را دید. این فایل حذف نشد و به وضعیت انجام‌شده علامت خورد. تغییرات فاز ۱۰ تا ۱۲ برای pull request آماده می‌شوند.

---

## ۷. بررسی همه مستندات و تغییرات دقیق بعد از پیاده‌سازی

نتیجه بررسی: مستندات محصول و API و بیشتر معماری دامنه به npm وابسته نیستند. تغییر اصلی در فایل‌های وضعیت، عملیات، معماری monorepo، READMEها، تصمیم‌های قفل‌شده و CI است.

داک‌های رسمی پروژه انگلیسی هستند. متن جایگزین زیر هم انگلیسی است تا بعداً مستقیم اعمال شود.

### ۷.۱ باید حتماً به‌روز شوند

#### `implement.md`

وضعیت فعلی:

- ردیف Frontend شامل `npm` است
- layout ریشه فایل‌های workspace ندارد
- Phase 0 می‌گوید GitHub Actions و README آماده‌اند، ولی pnpm/Nx ندارد
- Daily start به `docs/operations/local-development.md` لینک می‌دهد

بعد از پیاده‌سازی باید این‌ها عوض شوند:

- [x] ردیف Frontend از `npm` به `pnpm`
- [x] ردیف جدید برای Nx
- [x] ردیف جدید: Next apps stay on the host; Compose runs Postgres, MailHog, and API
- [x] layout ریشه با `package.json`، `pnpm-workspace.yaml`، `pnpm-lock.yaml`، `nx.json`
- [x] یک بخش کوتاه مثل `pnpm and Nx` یا به‌روزرسانی Phase 0 implemented که مهاجرت زیرساخت را ثبت کند
- [x] دستور روزانه به `pnpm nx dev web` و `pnpm nx dev admin`
- [x] Agent rules اگر لازم شد بگوید نصب از ریشه است

متن پیشنهادی ردیف Frontend:

`Next.js 16.5.3, App Router, src/, TypeScript, Tailwind 4, next-intl, pnpm`

متن پیشنهادی layout:

```text
darsoon/
  AGENTS.md
  implement.md
  GLOSSARY.md
  README.md
  package.json
  pnpm-workspace.yaml
  pnpm-lock.yaml
  nx.json
  docker-compose.yml
  .env.example
  docs/
  .github/workflows/ci.yml
  .vscode/settings.json
  apps/web
  apps/admin
  apps/api
  .agents/skills/next
  .agents/skills/vercel
  .agents/skills/dotnet
```

#### `docs/changelog.md`

- [x] یک ورودی جدید با تاریخ پیاده‌سازی، بالای فهرست فعلی اضافه شود
- [x] مهاجرت npm به pnpm نوشته شود
- [x] اضافه شدن Nx نوشته شود
- [x] حذف `package-lock.json` اپ‌ها نوشته شود
- [x] تغییر CI نوشته شود
- [x] به‌روزرسانی READMEها و داک‌های عملیات نوشته شود

ورودی پیشنهادی:

```md
## YYYY-MM-DD — pnpm workspace and Nx

- Replaced per-app npm installs with a root pnpm workspace and `pnpm-lock.yaml`.
- Added Nx as the monorepo task runner for web, admin, and .NET projects.
- Kept Next apps on the host. Docker Compose still runs Postgres, MailHog, and the API.
- Updated CI, README files, locked decisions, and operations docs to the new install and run path.
```

#### `docs/decisions/locked.md`

- [x] `Q4` به‌روز شود
- [x] `Q44` تا `Q46` اضافه شوند
- [x] مقدمه فایل حفظ شود: تغییر بعدی نیاز به تصمیم جدید و به‌روزرسانی `implement.md` دارد
- [x] بخش Content correction حفظ شود

#### `docs/architecture/overview.md`

وضعیت فعلی: monorepo است، ولی اجرای محلی را `npm run dev` نوشته و layout ریشه فایل workspace ندارد. جمله `Next apps stay outside Docker in Phase 0` هم باید به تصمیم جاری تبدیل شود.

بعد از پیاده‌سازی:

- [x] توضیح workspace ریشه اضافه شود
- [x] اجرای محلی با Compose و Nx نوشته شود
- [x] layout ریشه به‌روز شود
- [x] نوشته شود Next apps stay outside Docker
- [x] اصول دامنه حفظ شوند

متن پیشنهادی Local processes:

```md
## Local processes

Full local development uses three processes:

1. `docker compose up` — Postgres, MailHog, API
2. `pnpm nx dev web` — public site on port 3000
3. `pnpm nx dev admin` — admin app on port 3001

Install frontend dependencies once from the repo root with `pnpm install`. Next apps stay outside Docker.
```

#### `docs/architecture/web.md`

وضعیت فعلی:

- `React 19.3.1, TypeScript, npm`
- اسکریپت‌ها `npm run dev/build/start/lint/typecheck`
- `CI runs lint, build, then typecheck`

بعد از پیاده‌سازی:

- [x] stack به `TypeScript, pnpm workspace` تغییر کند
- [x] اسکریپت‌های خود `package.json` حفظ شوند، چون Nx همان‌ها را اجرا می‌کند
- [x] مسیر رسمی اجرا `pnpm nx dev web` نوشته شود
- [x] جمله CI به pnpm/Nx تغییر کند
- [x] صفحات، BFF، locale و feature-folder rule حفظ شوند

متن پیشنهادی Scripts:

```md
## Scripts

App scripts stay in `apps/web/package.json`:

- `dev` — `next dev --port 3000`
- `build` — `next build`
- `start` — `next start --port 3000`
- `lint` — `eslint`
- `typecheck` — `tsc --noEmit`

Official local commands run from the repo root:

- `pnpm nx dev web`
- `pnpm nx build web`
- `pnpm nx lint web`
- `pnpm nx typecheck web`

CI runs lint, build, then typecheck, because `next-env.d.ts` is generated by the build.
```

#### `docs/architecture/admin.md`

وضعیت فعلی stack یا دستور `npm` ندارد. بعد از پیاده‌سازی:

- [x] یک بخش کوتاه Scripts اضافه شود، هم‌تراز وب، با پورت `3001` و `pnpm nx dev admin`
- [x] جدا بودن اپ، Refine، کوکی و شرط `Admin` حفظ شود

#### `docs/architecture/api.md`

- [x] لایه‌ها، پکیج‌ها و قراردادها حفظ شوند
- [x] یک بند کوتاه اضافه شود: Nx discovers the `.csproj` projects. Official solution path stays `apps/api/Darsikhoon.slnx`. Restore still happens with `dotnet restore` before an Nx build that uses `--no-restore`. Local runtime stays Compose, or `dotnet run` outside Docker.

#### `docs/architecture/frontend-rules.md`

- [x] قانون جدا ماندن `session.ts` وب و ادمین حفظ شود
- [x] ساخته شدن `packages/` به‌خاطر Nx اجباری نوشته نشود
- [x] یک جمله اضافه شود: frontend install and task running happen from the root pnpm/Nx workspace. App architecture rules do not change.

#### `docs/operations/local-development.md`

این سند بیشترین تغییر عملیاتی را لازم دارد.

وضعیت فعلی:

- Prerequisites: `Node.js 22 and npm`
- First-time: `cd apps/web && npm install && npm run dev` و همین برای admin
- Daily: `cd apps/web && npm run dev`
- Common mistakes: `Running npm install on every start is unnecessary`

بعد از پیاده‌سازی:

- [x] پیش‌نیاز: Docker Desktop، Node.js 22، pnpm، و .NET 10 اگر API بیرون Docker اجرا شود
- [x] first-time setup: `pnpm install` از ریشه، بعد Compose، بعد دو دستور Nx
- [x] daily start: اگر lockfile عوض نشده، فقط Compose و دو دستور Nx
- [x] حذف `cd apps/web && npm install`
- [x] نکته: `pnpm install` فقط بار اول و بعد از تغییر `package.json` یا `pnpm-lock.yaml`
- [x] توقف Next و Compose مثل قبل بماند
- [x] اجرای API بیرون Docker مثل قبل بماند
- [x] بخش Editor می‌تواند بگوید `.nx` در صورت نیاز مخفی می‌شود
- [x] بعد از فاز ۱۰ نوشته شود: `pnpm nx format:write` و `pnpm nx format:check --all`
- [x] بعد از فاز ۱۱ نوشته شود: `pnpm nx lint web` و `pnpm nx lint admin`

متن پیشنهادی:

```md
## Prerequisites

- Docker Desktop with Compose
- Node.js 22 and pnpm
- .NET 10 SDK if you run the API outside Docker

## First-time setup

From the repo root:

```bash
pnpm install
docker compose up --build
```

In two other terminals, still from the repo root:

```bash
pnpm nx dev web
pnpm nx dev admin
```

`pnpm install` is required the first time, and again after `package.json` or `pnpm-lock.yaml` changes.

## Daily start

You do not need `--build` or `pnpm install` every day.

```bash
docker compose up
pnpm nx dev web
pnpm nx dev admin
```
```

#### `docs/operations/ci-cd.md`

- [x] `npm ci` حذف شود
- [x] نصب با `pnpm install --frozen-lockfile` از ریشه نوشته شود
- [x] اجرای lint/build/typecheck با `pnpm nx ...` نوشته شود
- [x] lint رسمی `pnpm nx lint web` و `pnpm nx lint admin` باشد
- [x] بعد از فاز ۱۰، `pnpm nx format:check --all` در CI نوشته شود
- [x] ترتیب build قبل از typecheck حفظ شود
- [x] job مربوط به API و compose حفظ شود
- [x] Deploy و عدم استفاده از Vercel CLI Action حفظ شود

#### `docs/operations/vercel.md`

- [x] Root Directory فعلاً حفظ شود
- [x] جمله `Do not set Root Directory to the repo root` فعلاً حفظ شود
- [x] اضافه شود که lockfile رسمی `pnpm-lock.yaml` ریشه است
- [x] اضافه شود که Vercel باید فایل‌های بیرون Root Directory را ببیند
- [x] Framework و branch عوض نشوند
- [x] وضعیت import دستی حفظ شود

#### `docs/operations/docker.md`

- [x] سرویس‌ها، پورت‌ها و volumeها عوض نشوند
- [x] یک جمله اضافه شود: Next apps are not Compose services. Start them on the host with `pnpm nx dev web` and `pnpm nx dev admin`.

#### `docs/operations/environment.md`

- [x] متغیرهای env عوض نشوند
- [x] اگر لازم شد نوشته شود: Next env files stay in `apps/web` and `apps/admin`. Running from the repo root with Nx does not move those files.

#### `README.md` ریشه

- [x] First start و Daily start به `pnpm install` و `pnpm nx dev` تغییر کند
- [x] پیش‌نیاز pnpm اضافه شود
- [x] توضیح Vercel فعلاً با Root Directory فعلی بماند
- [x] Seed admin و پورت Postgres `5433` حفظ شود

#### `apps/web/README.md`

- [x] `npm install` و `npm run dev` حذف شود
- [x] نوشته شود نصب از ریشه است
- [x] اجرای محلی `pnpm nx dev web`

متن پیشنهادی:

```md
## Run

From the repo root:

```bash
pnpm install
pnpm nx dev web
```
```

#### `apps/admin/README.md`

- [x] همان تغییر README وب، با `pnpm nx dev admin` و حفظ seed admin

#### `AGENTS.md`

- [x] monorepo بودن حفظ شود
- [x] اضافه شود که workspace با pnpm و Nx است و نصب از ریشه انجام می‌شود
- [x] قانون به‌روزرسانی `implement.md` و changelog حفظ شود
- [x] قانون DRY مربوط به session جدا حفظ شود
- [x] مسیر skillها حفظ شود

#### `docs/README.md`

- [x] جدول تصمیم‌ها از `Q1–Q43` به بازه جدید بعد از `Q46` تغییر کند
- [x] اگر ADR 0003 ساخته شد، در جدول Reference لینک شود
- [x] سند عملیات جدید اجباری نیست. همان سندهای فعلی کافی‌اند اگر دقیق به‌روز شوند
- [x] اگر بعداً `docs/operations/workspace.md` ساخته شد، به جدول Operations اضافه شود. پیشنهاد این برنامه: ساخته نشود

#### `docs/known-issues.md`

- [x] مورد Vercel import حفظ شود و اضافه شود که بعد از مهاجرت باید pnpm workspace و دیدن فایل‌های بیرون Root Directory هم هنگام import تنظیم شود
- [x] اگر هنگام پیاده‌سازی مشکل resolve پکیج، نام تسک Nx یا تشخیص pnpm در Vercel پیش آمد، ثبت شود
- [x] مورد پورت Postgres `5433` حفظ شود
- [x] بقیه موارد حفظ شوند

#### `docs/phases/00-skeleton.md`

- [x] وضعیت done و commit `b285acd` حفظ شود
- [x] تاریخچه Phase 0 بازنویسی کامل نشود
- [x] یک یادداشت follow-up اضافه شود: after Phase 0, the repo moved from per-app npm installs to a root pnpm workspace and Nx. Current run instructions live in `docs/operations/local-development.md`.

#### `GLOSSARY.md`

- [x] اصطلاح‌های دامنه حفظ شوند
- [x] سه اصطلاح اضافه شود:
  - **pnpm**: Root workspace package manager. It owns `pnpm-lock.yaml` and installs `apps/web` and `apps/admin`.
  - **Nx**: Monorepo task runner. It runs app scripts, caches eligible tasks, and can build or test the .NET projects.
  - **Workspace**: The root pnpm install that treats `apps/web` and `apps/admin` as packages.

#### `.vscode/settings.json`

- [x] مخفی بودن `bin` و `obj` حفظ شود
- [ ] در صورت شلوغی explorer، `.nx` به exclude اضافه شود. این کار اختیاری است و اگر انجام شد باید در `implement.md` و local-development ثبت شود
- [x] بعد از فاز ۱۰، اگر format on save اضافه شد، فرمتر پیش‌فرض فایل‌های JS/TS/JSON باید Prettier باشد و C# فرمتر دات‌نت بماند. بعداً این شناسه‌ها برداشته شد، چون extension مربوط در این محیط نصب نبود و schema تنظیمات آن‌ها را رد می‌کرد. فرمت رسمی همان دستور CLI ماند.

#### `.gitignore` ریشه

- [x] ignore مربوط به Nx و pnpm اضافه شود
- [x] ignoreهای فعلی OS، IDE، .NET، Node و env حفظ شوند

#### `.github/workflows/ci.yml`

- [x] مطابق فاز ۷ بازنویسی شود
- [x] بعد از آن `docs/operations/ci-cd.md` باید همان رفتار را توصیف کند

### ۷.۲ باید بررسی شوند و معمولاً متن اصلی‌شان حفظ شود

این فایل‌ها رفتار محصول یا قرارداد API را می‌گویند. مهاجرت pnpm/Nx محتوایشان را عوض نمی‌کند.

| فایل | اقدام بعد از پیاده‌سازی |
| --- | --- |
| `docs/product/overview.md` | بدون تغییر محتوا |
| `docs/product/pages-and-routes.md` | بدون تغییر محتوا |
| `docs/product/roles.md` | بدون تغییر محتوا |
| `docs/product/flows.md` | بدون تغییر محتوا |
| `docs/product/business-rules.md` | بدون تغییر محتوا |
| `docs/product/catalog-and-content.md` | بدون تغییر محتوا |
| `docs/architecture/auth.md` | بدون تغییر محتوا |
| `docs/architecture/data-model.md` | بدون تغییر محتوا |
| `docs/architecture/files-and-email.md` | بدون تغییر محتوا |
| `docs/api/current.md` | بدون تغییر محتوا |
| `docs/api/planned.md` | بدون تغییر محتوا |
| `docs/phases/README.md` | سیاست شاخه حفظ شود. مهاجرت زیرساخت فاز محصول جدید نیست |
| `docs/phases/01-auth-profile.md` | بدون تغییر scope |
| `docs/phases/02-catalog-tutor-profile.md` | بدون تغییر scope |
| `docs/phases/03-intro-course.md` | بدون تغییر scope |
| `docs/phases/04-dashboards.md` | بدون تغییر scope |
| `docs/phases/05-admin.md` | بدون تغییر scope |
| `docs/phases/06-blog-workshops.md` | بدون تغییر scope |
| `docs/phases/07-production.md` | در این مرحله دست نخورد. اگر بعداً Vercel به build ریشه‌ای Nx رفت باید به‌روز شود |
| `docs/phases/08-payments.md` | بدون تغییر scope |
| `docs/adr/0001-phase-0-skeleton.md` | تاریخچه است. عوض نشود |
| `docs/adr/0002-documentation-map.md` | بدون تغییر، مگر پیامد لینک ADR جدید لازم شود |
| `docs/skills.md` | skill جدید Nx لازم نیست. skillهای vendored بازنویسی نشوند |
| `docs/operations/environment.md` | معمولاً بدون تغییر مقدار. فقط در صورت نیاز یک جمله محل فایل env |
| `.env.example` ریشه و اپ‌ها | بدون تغییر مقدار |
| `docker-compose.yml` | بدون تغییر سرویس |
| `apps/web/AGENTS.md` | دستکاری دستی نشود |
| `apps/admin/AGENTS.md` | دستکاری دستی نشود |
| `.agents/skills/**` | skillهای vendored عمومی هستند. برای این مهاجرت بازنویسی نشوند. داک محصول بر skill عمومی مقدم است |
| `skills-lock.json` | بدون تغییر، مگر skill جدیدی اضافه شود |
| `apps/web/.gitignore` و `apps/admin/.gitignore` | معمولاً کافی‌اند |
| کد `src/` وب و ادمین | بدون تغییر |
| کد C# مربوط به API | بدون تغییر |

### ۷.۳ ADR پیشنهادی

- [x] `docs/adr/0003-pnpm-nx-workspace.md` ساخته شود
- [x] زمینه: ریپو monorepo پوشه‌ای با npm جدا بود
- [x] تصمیم: pnpm workspace + Nx، Next روی میزبان، Compose برای سرویس‌ها
- [x] پیامد: یک lockfile ریشه، CI جدید، مستندات عملیات جدید
- [x] `docs/README.md` این ADR را در جدول Reference لینک کند
- [x] `docs/phases/00-skeleton.md` به همین ADR یا به changelog follow-up اشاره کند

متن پیشنهادی ADR:

```md
# ADR 0003: pnpm workspace and Nx

## Status

Accepted

## Context

Phase 0 shipped a folder monorepo. `apps/web` and `apps/admin` each used npm and their own `package-lock.json`. There was no root workspace file and no task runner.

## Decision

Use a root pnpm workspace for the two Next apps. Use Nx to run web, admin, and .NET tasks. Keep Next on the host. Keep Docker Compose for Postgres, MailHog, and the API. Keep Vercel Root Directory at `apps/web` and `apps/admin` for the first path.

## Consequences

The official frontend lockfile is `pnpm-lock.yaml`. Local start commands run from the repo root. CI installs with pnpm and runs Nx targets. Product architecture, BFF cookies, and API layers stay the same.
```

### ۷.۴ فایل‌های غیرمستند که بعد از پیاده‌سازی باید با داک یکی باشند

- `.github/workflows/ci.yml`
- `.gitignore`
- `package.json` ریشه
- `pnpm-workspace.yaml`
- `nx.json`
- `pnpm-lock.yaml`
- `apps/web/package.json`
- `apps/admin/package.json`
- `README.md`
- `apps/web/README.md`
- `apps/admin/README.md`

اگر دستور داخل README با `implement.md` یا `docs/operations/local-development.md` فرق داشت، کار تمام نشده است.

---

## ۸. چک‌لیست نهایی بعد از پیاده‌سازی

### ۸.۱ کد و ساختار

- [x] `pnpm install` از ریشه کار می‌کند
- [x] `pnpm-lock.yaml` در git است
- [x] `package-lock.json` در ریپو نیست
- [x] `pnpm nx show projects` وب، ادمین و پروژه‌های دات‌نت را می‌بیند
- [x] URLها همان قبلی هستند: `3000`، `3001`، `5001`، `8025`، Postgres میزبان `5433`
- [x] Compose همان سه سرویس را دارد
- [x] Next داخل Docker نیست
- [x] CI بدون npm سبز است
- [x] Vercel هنوز می‌تواند با Root Directory فعلی ساخته شود
- [x] Prettier از ریشه نصب است و `pnpm nx format:check --all` سبز است
- [x] `pnpm nx lint web` و `pnpm nx lint admin` سبز هستند

### ۸.۲ مستندات رسمی دیگر نباید مسیر قدیمی را بگویند

این عبارت‌ها بعد از پیاده‌سازی نباید به‌عنوان مسیر رسمی در داک‌های زنده بمانند:

- [x] `npm install`
- [x] `npm ci`
- [x] `npm run dev`
- [x] `package-lock.json` به‌عنوان lockfile رسمی
- [x] نصب جدا داخل `apps/web` و `apps/admin`
- [x] `Node.js 22 and npm`

استثنا فقط تاریخچه است: changelog قدیمی، ADR 0001، و یادداشت follow-up مربوط به Phase 0.

### ۸.۳ مستندات رسمی باید مسیر جدید را بگویند

- [x] `pnpm install` از ریشه
- [x] `pnpm-lock.yaml`
- [x] `pnpm nx dev web`
- [x] `pnpm nx dev admin`
- [x] Compose برای سرویس‌ها
- [x] Next بیرون Docker
- [x] تصمیم قفل‌شده pnpm و Nx
- [x] changelog مهاجرت
- [x] `implement.md` وضعیت جدید را بگوید
- [x] دستورهای Prettier و lint رسمی در داک عملیات آمده باشند

### ۸.۴ جست‌وجوی پایانی

بعد از به‌روزرسانی داک‌ها این جست‌وجوها باید فقط تاریخچه یا skill vendored را نشان دهند، نه README یا docs عملیات:

```bash
rg "npm install|npm ci|npm run|package-lock.json" README.md AGENTS.md implement.md GLOSSARY.md docs apps/web/README.md apps/admin/README.md .github/workflows/ci.yml
```

---

## ۹. معیار تمام شدن

کار وقتی تمام است که همه این‌ها درست باشند:

- [x] workspace ریشه با pnpm کار می‌کند
- [x] Nx پروژه‌های `web` و `admin` و دات‌نت را می‌بیند
- [x] اجرای محلی همان URLهای قبلی را می‌دهد
- [x] Compose همان سرویس‌های قبلی را می‌دهد
- [x] CI بدون npm سبز است
- [x] ساختار `apps` جابه‌جا نشده و فقط مرز نصب عوض شده
- [x] Prettier راه افتاده و `pnpm nx format:check --all` سبز است
- [x] ESLint از ریشه با `pnpm nx lint web` و `pnpm nx lint admin` سبز است
- [x] همه ردیف‌های بخش ۷ انجام شده‌اند
- [x] `implement.md` و `docs/changelog.md` وضعیت جدید را می‌گویند
- [x] هیچ داک زنده‌ای هنوز `npm` را مسیر رسمی نداند

فاز ۰ تا فاز ۱۲ انجام شده‌اند. منبع حقیقت `implement.md` و `docs/` است.
