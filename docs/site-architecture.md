# Echobeam Website: Site Architecture

Status: **approved; Phase 1 scaffold built** (December 2026). See the root [README](../README.md) to run it.

Related: [brand/echobeam-design-language.md](../brand/echobeam-design-language.md)

## Decisions so far

| Decision | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Pages are pre-rendered, so search engines and link previews (WhatsApp, LinkedIn) can read them. The site also shows off Echobeam's web-build service. |
| Content | MDX for case studies and journal posts | No CMS for now. Once the site is live, decide which areas need one (e.g. Sanity Studio). |
| Structured data | Typed `.ts` files (services, packages, sectors, clients) | Kept separate from MDX so it can move into a CMS later. |
| Hosting | Aeroplane on Echobeam's VM | See [Hosting on Aeroplane](#7-hosting-on-aeroplane-echobeam-vm) and the [launch plan](#8-launch-plan-from-github-pages-to-aeroplane). |
| Design | Echobeam design language | Plus the nexierge.io-inspired touches: faint grid lines, selection-frame handles, highlighter accent, mono micro-labels. |

## 1. Sitemap

```
echobeamdigital.com
│
├── /                      Home
├── /services              All services (overview)
│   ├── /services/brand          Brand Strategy & Identity
│   ├── /services/digital        Digital
│   ├── /services/campaigns      Campaigns & Activations
│   ├── /services/events         Events (focus page)
│   ├── /services/merch          Branded Merchandise & Print
│   └── /services/gifting        Gifting (focus page)
├── /work                  Case studies, filterable by service
│   └── /work/[project]          One case study (MDX)
├── /packages              Ways to work with us
├── /about                 Story, approach, values, team
├── /contact               Project brief form + details
├── /journal               Articles (MDX), phase 2
│   └── /journal/[post]
└── /privacy · 404
```

Events and Gifting get their own focus pages because people search for them specifically ("corporate gifting Lagos", "event branding Lagos"), and they are Echobeam's most distinctive offers.

## 2. Page blueprints

### Home
1. **Hero:** full-bleed photo + dark scrim. Headline "We build brands and bring them to life." inside a selection-frame.
2. **Intro strip:** "An independent brand studio in Lagos", plus a three-part row: design / produce / deliver.
3. **Services:** numbered index rows 01–04, each linking to its service page.
4. **Selected work:** bento grid of 4–6 featured case studies.
5. **Highlight band:** Events + Gifting, with glass cards over photography.
6. **Packages preview:** four cards linking to `/packages`.
7. **Sectors and clients:** outline pills + client marquee.
8. **Closing CTA:** full-bleed Lagos photo, "Let's build something."
9. **Footer:** contact, socials, mini sitemap.

### Service page (one template, six pages)
1. Split hero: image, two-tone headline, intro.
2. What's included (hairline list).
3. How we work (3–5 steps).
4. Related case studies, pulled automatically by service tag.
5. Matching package.
6. CTA.

### Case study (MDX)
Cover → facts (client, sector, year, services) → challenge → what we did → galleries → client quote → next project.

### Contact
Brief form (services checklist, budget range, timeline, message) plus phone, WhatsApp, email and studio address.

## 3. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Pre-rendered pages for search and link previews |
| Styling | Tailwind CSS, design tokens as CSS variables | One source of truth for colour, type and spacing |
| Fonts | `next/font`: Inter Tight, Inter, Geist Mono | Self-hosted and fast. Geist Mono is for micro-labels only. |
| Motion | Framer Motion + Lenis | Rise/settle animations, smooth scrolling |
| Content | MDX compiled with the official `@mdx-js/mdx` + a small typed loader (`lib/work.ts`, gray-matter + zod) | A missing field fails the build instead of breaking a page. Chosen over Velite during the build because it has fewer moving parts. |
| Forms | Server Action → Zoho Mail (SMTP via nodemailer) + Google Sheet backup (Apps Script web app), honeypot spam trap | Briefs land in info@ and in a lead-tracking sheet, with no separate backend. Setup: [contact-form-setup.md](contact-form-setup.md) |
| Images | `next/image` with `sharp` on the server | Resized, modern formats |
| SEO | Metadata API, generated OG images, `sitemap.xml`, `robots.txt`, LocalBusiness JSON-LD | Proper Google and social previews |

## 4. Folder structure

```
/
├── app/
│   ├── layout.tsx              fonts, nav, footer, grid lines, smooth scroll
│   ├── page.tsx                Home
│   ├── services/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx     one template → 6 service pages
│   ├── work/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx     renders MDX case studies
│   ├── packages/page.tsx
│   ├── about/page.tsx
│   ├── contact/
│   │   ├── page.tsx
│   │   └── actions.ts          form submit → email
│   ├── journal/…               (phase 2)
│   ├── sitemap.ts · robots.ts · opengraph-image.tsx
│
├── content/
│   ├── work/                   one .mdx per case study
│   ├── journal/                (phase 2)
│   ├── services.ts             6 services: copy, lists, steps
│   ├── packages.ts             4 packages
│   └── site.ts                 contact details, socials, sectors, clients
│
├── components/
│   ├── ui/         Eyebrow, TwoToneHeading, Highlight, SelectionFrame,
│   │               GlassCard, Pill, Button, GridLines, Reveal
│   ├── sections/   Hero, ServiceRows, WorkBento, PackageCards,
│   │               SectorPills, ClientMarquee, CTA, SplitFeature
│   ├── layout/     Nav, Footer, MobileMenu
│   └── mdx/        Gallery, Quote, BeforeAfter, ImageFull, Video, Facts
│
├── styles/tokens.css           design language as CSS variables
├── public/images/
├── brand/                      design language
└── docs/                       this file + other project docs
```

## 5. Case study format

```mdx
---
title: Credo Developer — Launch Merch
client: Credo Developer
services: [merch, gifting]
sector: Real Estate
year: 2025
cover: /images/work/credo/cover.jpg
summary: Tote bags, tees, bottles and gift boxes for a property launch.
featured: true
---

## The brief
…
<Gallery images={[…]} />
<Quote author="…">…</Quote>
```

- `services` links the case study to the matching service pages automatically.
- `featured: true` shows it on Home.

## 6. Build phases

| Phase | Scope |
|---|---|
| 1. Launch | Home, Services (6), Work (3–6 case studies), Packages, About, Contact, SEO basics |
| 2. Grow | Journal, dedicated gifting enquiry flow, social templates from the same tokens |
| 3. Review | Decide which areas need a CMS, based on what the team actually updates |

The current coming-soon `index.html` stays live until launch day.

## 7. Hosting on Aeroplane (Echobeam VM)

The site runs on **Aeroplane**, the deploy platform on Echobeam's VM. The personal portfolio (bioluwatife.com) is deployed the same way.

```text
GitHub (BlacIP/Echobeam) → Aeroplane build container: npm install, npm run build
                         → Aeroplane app container:   npm start  (next start -H 0.0.0.0, PORT from Aeroplane)
Cloudflare DNS → Aeroplane → app
```

- **No server setup.** Nginx, PM2 and SSL are handled by Aeroplane and Cloudflare, and there is no `output: "standalone"` build.
- **Secrets** (Zoho SMTP and the Google Sheet webhook) are added as environment variables in Aeroplane's app settings, not as a `.env` file. The variable names are listed in [`.env.example`](../.env.example).
- **No database,** so Aeroplane's build container restriction (no private database hostname during builds) doesn't apply. Every page except `/contact` is prerendered at build time.
- **Deploys:** push to the branch Aeroplane watches, and Aeroplane builds and restarts the app.
- **Outbound email:** the VM must allow outgoing SMTP on port 465 (or 587) for Zoho.

## 8. Launch plan: from GitHub Pages to Aeroplane

Today, **echobeamdigital.com is served by GitHub Pages**: a legacy build of this repo's `main` branch (root `index.html`, the coming-soon page), with the custom domain `echobeamdigital.com` and Cloudflare proxying in front.

> **Don't merge the Next.js site into `main` until cutover day.** GitHub Pages rebuilds `main` with Jekyll on every push. It would try to process the new files, and the MDX frontmatter can break that build.

1. **Test deploy.** In Aeroplane, create an app from `BlacIP/Echobeam` on the `feat/nextjs-website` branch with a test domain, e.g. `new.echobeamdigital.com`. The `*` wildcard is DNS-only, so it reaches Aeroplane. Add the environment variables, then check every page and send a test brief.
2. **Add the real domains in Aeroplane:** `echobeamdigital.com` and `www.echobeamdigital.com`.
3. **Switch DNS in Cloudflare:** point the apex and `www` records away from GitHub Pages (`185.199.108–111.153` / `blacip.github.io`) to the Aeroplane server, using the same record type and proxy setting as the other Aeroplane public sites. Check that the site loads on both.
4. **Turn off GitHub Pages:** in the repo, go to **Settings → Pages**, remove the custom domain, then set **Source → None** (or run `gh api -X DELETE repos/BlacIP/Echobeam/pages`).
5. **Merge to `main`,** point Aeroplane at `main`, and delete the old `index.html` and `echobeam-logo.png`.
6. **Purge the Cloudflare cache** ("Purge everything") so no visitor gets the old coming-soon page.

## Open questions

1. Which 3–6 projects launch as case studies (candidates: Credo Developer, eTranzact, Onitiri).
2. Test subdomain name (suggested: `new.echobeamdigital.com`).
