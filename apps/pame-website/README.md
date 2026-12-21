# School Public Website

A reusable, frontend-only public website template for schools, built with Next.js (App Router), TypeScript and Tailwind CSS v4. It presents school information and sends visitors to the existing School Management SaaS for admission and login. There is no website backend or database.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Useful scripts: `npm run build`, `npm run lint`, `npm run typecheck`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SCHOOL_ID` | Which school config to build (e.g. `school-a`). |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the deployment (metadata, sitemap, robots.txt). |

## Project structure

- `src/config/schools/*.ts` – one file per school: branding, contact, SaaS links, copy and section visibility.
- `src/config/index.ts` – registers schools and selects the active one.
- `src/data/*.ts` – subjects, testimonials and profile videos.
- `src/types/` – `SchoolConfig` and navigation types.
- `src/components/ui/` – buttons, cards, containers, section titles, video card.
- `src/components/layout/` – navbar, mobile menu, footer.
- `src/components/sections/` – homepage sections.
- `src/app/` – pages (`/`, `/about`, `/programs`, `/admission`, `/contact`), layout, sitemap and robots.

Reusable components never contain school-specific text, colours or URLs; everything comes from the active school config.

## Adding another school

1. Copy `src/config/schools/school-b.ts` and change the id, name, branding, contact details and SaaS links.
2. Add real content (testimonials, videos, about text, images) for that school.
3. Register it in `src/config/index.ts`.
4. Build or deploy with `NEXT_PUBLIC_SCHOOL_ID=<new-id>`.

For a shared deployment, list the school's domains in `identity.domains` and use `getSchoolConfigByHost()`; it can later read from a public, read-only SaaS endpoint.

## SaaS integration

`links.admission` and `links.login` in each school config are the SaaS destinations. Replace the `app.example.com` placeholders with the real URLs. The website only redirects: registration, verification, admission processing and tenant validation all stay in the SaaS. Never put passwords, tokens or personal data in these URLs.

## Replacing placeholders

- Images in `public/images/` are generated placeholders. Swap in real photos (JPG/WebP) and update the paths in the school config.
- Partner logos in `public/logos/` are simple stand-ins. Use official, licensed artwork.
- Add a `youtubeId` (or a `src`) to each entry in `src/data/videos.ts` to enable playback. Videos load only after the visitor clicks play.
- The testimonials, about text and requirements are sample content.

## Performance and accessibility notes

- Server Components by default; client components are used only for the navbar, mobile menu, video card and video carousel.
- Images use `next/image` with reserved dimensions; only the hero image is prioritised.
- Animations are minimal and honour `prefers-reduced-motion`.
- Semantic landmarks, skip link, keyboard-accessible menu and carousel controls.