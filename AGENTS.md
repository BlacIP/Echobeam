# AGENTS.md: Echobeam website handover

Read this before you change anything. It tells you what the project is, what has been decided, how things look, and where the work stopped. Last updated: 2 December 2026.

The history of what was done and why is in [docs/WORKLOG.md](docs/WORKLOG.md). Add an entry there at the end of every session.

`next dev` adds its own managed block to this file, between `<!-- BEGIN:nextjs-agent-rules -->` markers. Leave that block alone and don't delete the file. Write project notes outside the markers.

## 1. What this is

Echobeam (Echobeam Digital) is a brand and design studio in Shomolu, Lagos. It started in 2018 as Edge Media. This repo is the studio website, live at **echobeamdigital.com**.

- **Branch:** all current work is on `feat/nextjs-website`. Don't merge to `main` without the owner's approval.
- **Hosting:** Aeroplane on Echobeam's own VM, which builds from GitHub. Cloudflare sits in front. The record is proxied, so Aeroplane can't verify DNS while it's proxied. The TLS certificate is valid anyway.
- **Old site:** `index.html` and `echobeam-logo.png` are the old GitHub Pages coming-soon page. Both are kept until the owner approves deleting them and turning Pages off.

## 2. Stack and commands

The stack is Next.js 16.4 (App Router, Turbopack), React 19, TypeScript, Tailwind v4 (tokens in `app/globals.css` under `@theme`), `motion/react`, MDX case studies and `next/image`.

```bash
npm run dev        # http://localhost:3030 (hot reload; the owner often has this running already)
npm run typecheck  # run before handing back
npm run build
```

Next.js ships version-matched docs in `node_modules/next/dist/docs/`. Read those, not what you remember.

## 3. Where things live

| What | Where |
|---|---|
| Site facts: contact, nav, clients, sectors | `content/site.ts` |
| Services: pillars and focus pages | `content/services.ts` |
| Branded Merchandise & Print landing page content | `content/merch.ts` |
| Packages | `content/packages.ts` |
| Case studies (live) | `content/work/*.mdx`; unpublished drafts in `content/work-drafts/` |
| Shared UI (TwoTone, Button, Pill, ArrowIcon, SelectionFrame, cx) | `components/ui/primitives.tsx` |
| Scroll reveal and photo settle | `components/ui/Reveal.tsx` |
| Nav and Services mega menu | `components/layout/Nav.tsx`, `components/layout/MegaMenu.tsx` |
| Custom dropdown (never a native `<select>`) | `components/ui/Select.tsx` |
| Design rules | `brand/echobeam-design-language.md` |
| Services strategy | `docs/service-model.md` |
| Sitemap, architecture, hosting | `docs/site-architecture.md` |
| Contact form → Zoho mail + Google Sheet | `docs/contact-form-setup.md` |
| Company profile 2026 + sales templates (outbound offer targeted / year-end, proposal), HTML → PDF | `docs/documents/` (PDFs in `pdf/`, render with `node docs/documents/render.mjs`). `docs/profile/` is the old version |
| Worklog (dated history) | `docs/WORKLOG.md` |
| Spare licensed images (not deployed) | `assets/unused/` |
| Claude's memory snapshot | `docs/claude-memory/` |

## 4. Design language (non-negotiable)

The full spec is in `brand/echobeam-design-language.md`. In short:

- **Style:** modern editorial. Big type, lots of air, real photography, one accent used sparingly.
- **Colours:**
  - Ink `#111316` and Ink 2 `#1C2026`.
  - Bone `#F4F2EC` (page), Paper `#E9E6DD`, Card `#FAF9F5`, Line `#D3CFC3`.
  - Muted `#5B616B`, Soft `#8A9099`, Mist `#A9AFB8`.
  - **Accent yellow `#F6EFA6`** marks the one thing that matters. Never use it as decoration or behind long text.
  - Never use pure black or pure white.
- **Type:** Inter Tight for display and Inter for body. Website sections open without eyebrow labels or square-dot overlines.
- **Two-tone headline (`TwoTone`):** a statement plus a quieter follow-on. The follow-on is grey on light backgrounds and yellow on dark.
- **Patterns:**
  - full-bleed photo with a scrim
  - half-bleed split hero
  - numbered index rows
  - bento tiles (24px radius)
  - glass cards on photos
  - outline pills
  - a faint 12-column grid behind light sections
- **Motion:**
  - Content rises 28px and fades in over 700ms, staggered 100ms.
  - Photos settle from 1.06 to 1 over 1.4s.
  - Respect `useReducedMotion`.
- **Never use native browser UI.** That means no native selects, date pickers, checkboxes, validation bubbles or default focus rings. Build custom, accessible controls. The owner has asked for this permanently.
- **Content rules:**
  - Copy is short, plain and in British spelling.
  - Don't copy competitors' wording.
  - Pillar numbers (01–04) belong to pillars only. Focus pages don't get numbers.

## 5. Service model (decided)

| # | Pillar | Slug | Focus pages under it |
|---|---|---|---|
| 01 | Brand Strategy & Identity | `brand` | (none) |
| 02 | Digital (web and motion in-house) | `digital` | (none) |
| 03 | Campaigns & Activations (social sits here) | `campaigns` | **Events** (`events`) |
| 04 | Branded Merchandise & Print | `merch` | **Corporate Gifting** (`gifting`) |

- **Branded Merchandise & Print vs Gifting:** Branded Merchandise & Print makes things and delivers them in bulk. Corporate Gifting is kits sent to each person on a schedule, with storage and tracking. The two pages link to each other.
- **Competitor:** WiiCreate (wiicreate.com) covers merch and gifting only. They have no print, but they run an online shop with prices. Our Branded Merchandise & Print landing page follows their page structure, with our own design and our own copy.
- **Data model:** focus pages set `parent`, and `childrenOf(slug)` lists them. The services index (`ServiceRows`), the mega menu and the mobile menu all read from this data.

## 6. Pages

| Route | Notes |
|---|---|
| `/` | Hero image is `public/images/hero/launch-stage.jpg` (Magnific). The owner likes the layout, so change only the image. |
| `/services` | Overview built from `ServiceRows`. |
| `/services/[slug]` | Generic service template. It excludes `merch`. |
| `/services/merch` | Dedicated landing page, in this order: hero with product mosaic → yellow category marquee → how it works → the range (8 tiles) → print list → five use cases with typical kits → clients → related work → Gifting cross-link + package → closing. |
| `/work`, `/work/[slug]` | MDX case studies. |
| `/packages`, `/about`, `/contact`, `/privacy` | Contact accepts `?service=<slug>` and `?package=<slug>` to preselect. |

**Mega menu behaviour:**
- Hovering Services opens it after 90ms and it closes 160ms after the pointer leaves.
- The word "Services" links to `/services`. The chevron is a separate toggle button.
- The preview card on the right follows whichever item is hovered or focused.
- It closes on Esc, on a click outside, on focus leaving it, and on route change.

## 7. Images

- **Source:** the owner's Magnific (formerly Freepik) Premium account, through the Magnific MCP (`stock_search`, then `stock_download`, then curl the signed URL). Resize with `sips -Z 1600 -s formatOptions 75`; the hero uses `-Z 2400`.
- **Never use Pinterest, Google Images or competitors' photos.** They aren't licensed. Use them only as mood references.
- Stock is a placeholder. Real Echobeam work and team photos should replace it before or after launch.
- Avoid visible third-party logos or text, foreign-looking places for local stories, and home-desk scenes.
- **Cache gotcha:** if you replace an image under the same filename, `next/image` may serve the cached version. Use a new filename instead.

## 8. Gotchas

- A `backdrop-filter` on `<header>` traps `position: fixed` children such as the mobile menu and the scrim. That's why the blur sits on a separate absolutely positioned layer inside the header.
- Hovering the Services trigger and then clicking it must not close the panel. A `pointerType` ref handles this.
- For screenshots, use headless Chrome against localhost:3030. Don't start a second `next dev`; Next refuses while one is running.

## 9. Rules for agents

- Commit or push only when the owner asks. Don't merge to `main`, delete GitHub Pages, or delete old files without approval.
- Secrets (Zoho app password, Sheet token) go only in Aeroplane env vars or a local `.env`. Never commit them, print them, or ask for them in chat. The names are in `.env.example`.
- Never ask for or accept account passwords. Integrations use OAuth (MCP).
- Don't put the owner's personal details in requests to outside services.

## 10. Where work stopped (2 Dec 2026)

**Done but not committed** on `feat/nextjs-website`:
- new hero image
- Branded Merchandise & Print rename and focus-page nesting
- service numbering fix
- mega menu with hover preview, and Services clickable through to the overview
- Branded Merchandise & Print landing page (`app/services/merch/page.tsx`, `content/merch.ts`, `public/images/merch/`)
- profile PDF and PPTX in `docs/profile/`

**Open:**
- [ ] Branded Merchandise & Print images: the owner wants them closer to WiiCreate's look. Their photos are product-forward and use brand colours, so source similar licensed images from Magnific, or generate them there. The current Kits & packaging photo is the weakest.
- [ ] Optional: "from ₦X" prices or minimum order quantities per range category, once the owner gives the numbers.
- [ ] The profile now lives in `docs/documents/` and matches the website. The old `docs/profile/` PDF/PPTX and the [hosted Claude deck](https://claude.ai/artifact/Y5Y25KTBAnUUhwvEE59eW7) are out of date: don't export from them. Delete them only with the owner's approval.
- [ ] Sales templates: the owner to fill in starting prices (`from ₦[ ]`) and production lead time in the outbound offers.
- [ ] Owner actions:
  - Purge the Cloudflare cache after deploys.
  - Set the Zoho and Sheet env vars in Aeroplane.
  - Replace the stock photos.
  - Fill the `[bracketed]` placeholders in case studies.
  - Confirm the facts in `content/site.ts`.
  - Get the privacy page reviewed (NDPA 2023).
- [ ] Awaiting approval: turn off GitHub Pages, merge to `main` and point Aeroplane at `main`, delete `index.html` and `echobeam-logo.png`.
- [ ] Ideas not yet requested:
  - Add "Customer & loyalty rewards" and "Ambassador programmes" to Gifting.
  - State the delivery area.
  - Add WiiCreate to `docs/competitor-analysis.md`.
