# Echobeam Website: Site Architecture

Status: **approved; Phase 1 scaffold built** (December 2026). See the root [README](../README.md) to run it.

Related: [brand/echobeam-design-language.md](../brand/echobeam-design-language.md)

## Decisions so far

| Decision | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Pages are pre-rendered, so search engines and link previews (WhatsApp, LinkedIn) can read them. The site also shows off Echobeam's web-build service. |
| Content | MDX for case studies and journal posts | No CMS for now. Once the site is live, decide which areas need one (e.g. Sanity Studio). |
| Structured data | Typed `.ts` files (services, packages, sectors, clients) | Kept separate from MDX so it can move into a CMS later. |
| Hosting | Echobeam's own VM | See [Hosting on the VM](#7-hosting-on-the-vm). |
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
│   ├── /services/merch          Merch & Print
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
| Forms | Server Action → transactional email (e.g. Resend or the VM's SMTP), honeypot + Cloudflare Turnstile | Briefs land in the inbox, no separate backend |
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

## 7. Hosting on the VM

Next.js runs on the VM as a Node.js server. A server (not a static export) is needed for the contact form, image optimisation and on-demand OG images.

```
Internet → Nginx (or Caddy) :443, TLS via Let's Encrypt
              → Next.js (node .next/standalone/server.js) :3000, kept alive by PM2/systemd (or Docker)
```

- **Build output:** `output: 'standalone'` in `next.config`. This produces a small self-contained server folder.
- **Process manager:** PM2 or a systemd service restarts the app on crash or reboot. Docker is an option if the VM already uses it.
- **Reverse proxy:** Nginx or Caddy handles HTTPS, gzip/brotli and long cache headers for `/_next/static`.
- **Deploys:** push to `main` → GitHub Actions builds → copies the build to the VM over SSH → restarts the service. Manual `git pull && npm run build` also works to start with.
- **Previews:** optional. A `staging.echobeamdigital.com` running the `develop` branch on the same VM.

## Open questions

1. VM details: OS (e.g. Ubuntu version), and whether Nginx, Docker or Node are already installed.
2. Which 3–6 projects launch as case studies (candidates: Credo Developer, eTranzact, Onitiri).
3. Which inbox receives project briefs, and whether the VM has SMTP or we use a transactional email service.
