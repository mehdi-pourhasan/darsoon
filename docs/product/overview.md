# Product overview

## Identity

**Darsikhoon** (درسخون) is an online private-tutoring marketplace for Persian-speaking families worldwide.

Classes are not held inside the website. After intro and purchase, the tutor and learner schedule sessions on tools such as WhatsApp, Google Meet, or Teams.

Default language is Persian (`fa`, RTL). English is available at `/en`. URL paths stay English.

Current public host: `*.vercel.app`. A purchased domain and `admin.<domain>` come later.

## What is rebuilt

Darsikhoon rebuilds the public marketplace model:

- Pages and information architecture
- Roles
- Intro-then-package purchase
- Tutor catalog and profiles
- Payer and tutor dashboards
- Admin operations
- Workshops
- Business rules for intro, packages, sessions, reviews, and later payouts

Layout may stay close to a familiar tutoring-marketplace experience. Every implementation must stay compatible with Next.js App Router and the .NET API.

## What is original

The following belong to Darsikhoon and are written or designed from scratch:

- Brand name and later logo
- Marketing copy, FAQ, legal pages, process copy
- Tutor bios and sample seed content
- Photos, videos, and blog posts
- Visual identity, colors, and illustrations

Do not copy third-party text, photos, bios, articles, logos, or distinctive visual identity into this repository.

## Audience

- **Payer**: a parent, or the learner paying for themselves
- **Learner**: the person who attends class
- **Tutor**: the teacher
- **Admin**: operations staff who review tutors, content, and later payouts

## Current delivery

Phase 0 is the runnable skeleton on `main`. Phase 1 auth and profile is implemented on `feature/auth-profile` and waits for review. Marketplace pages after that are specified in this folder and in `docs/phases/`.

Until a public API host exists, Vercel shows the skeleton and empty data states. Full product development stays on local Docker.

## Out of scope for now

- Copying third-party assets
- Yalda seasonal microsite
- Live payments
- Azure or another production API host
- Google login
- Custom domain
- Real tutor or blog data

Workshops stay in the product and will use fake Darsikhoon data. Blog infrastructure stays in the product; current third-party articles are not imported.

## Seed data

All local and demo content is fake. Tutor names, bios, workshops, and blog posts must be invented for Darsikhoon.
