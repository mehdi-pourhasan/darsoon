# Catalog and content

## Categories

Home later shows these category groups, with original Darsikhoon labels and art:

- Music
- Language
- Persian
- Chess
- Math and science
- Sport
- Programming
- Art
- Software skills
- Personal development

Example topics: piano, guitar, violin, Iranian instruments, English, French, German, math, chemistry, yoga, Excel, web design, Persian alphabet, Shahnameh reading.

Seed topics and tutor-topic profiles with fake Darsikhoon data.

## Tutor profile

Target public profile:

- Photo and intro video
- About, teaching method, background
- Age groups, session duration, price
- Reviews
- Similar tutors
- Intro and booking actions

Media uploads go through `IFileStorage`, not `public/`.

Profile slug target: `/tutors/{firstname-lastname}-{numericId}` or a later Darsikhoon slug scheme. Keep the scheme stable once chosen.

## SEO pages

- Category and topic pages list tutors.
- City landings can exist for cities Darsikhoon actually serves. Do not copy third-party city copy.
- Catalog and profile pages should be server-rendered for SEO.
- Sitemap and `robots.txt` come with the catalog phase.

## Blog

- Infrastructure is required later: `Post` model, API, `/blog`, `/blog/[slug]`.
- Do not import existing third-party articles.
- Posts may be language-specific.
- Draft posts stay unpublished.

## Workshops

- Remain in the product.
- After the skeleton, add list and detail pages with fake data.
- Paid workshop checkout waits for Phase 8.

## Static vs uploaded files

- Site chrome, logos, and designed marketing images: `apps/web/public/` or `apps/admin/public/`.
- User uploads: tutor photo, intro video, resume, later attachments: `IFileStorage`.

## Legal and process pages

`/process`, `/faq`, `/terms-of-use`, and `/privacy-policy` use original Darsikhoon text.

## Yalda

Yalda pages are out of scope and must not be added.
