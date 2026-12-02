# Worklog

A dated record of what was done on the Echobeam website, and why. Newest entries are at the top. Add an entry at the end of every working session.

For each entry, record:
- what changed
- the decisions behind it, and who made them
- the files affected
- anything left open

The current state and the rules live in [../AGENTS.md](../AGENTS.md). This file is the history.

## 2026-12-03 — Pushed, merged to main, spare images archived

Committed all outstanding work (`e2d98e7`) and merged it to `main` through PR #2. Unused images were left out of `public/` and moved into `assets/unused/`, at the owner's choice to keep them as spares that aren't deployed. That folder holds the hero runner-up, the first merch photo batch and four unused merch-selection photos, and has its own README.

## 2026-12-03 — Corporate Gifting design review

Reviewed the full page on desktop and mobile. Simplified its focus-page label, changed the process cards to numbered editorial rows, kept both fulfilment photos at their natural proportions and paired the related work with the monthly package. The included-services layout and bottom-aligned hero remain in place.

## 2026-12-02 — Merchandise hero alignment

Matched the hero height, bottom alignment and copy spacing to the service template.

## 2026-12-02 — Merchandise hero typography

Restored the shared service hero display style for “Things people actually keep.”

## 2026-12-02 — Merchandise editorial layout

Reviewed the merchandise page against the studio design language. Brought the headline ahead of the mosaic on phones, simplified the category strip, and used hairline rows for process and use cases. Kept the selected photography, shared included-section layout, cursor previews and accordion. Added a reduced-motion visibility override to the shared reveal and photo components.

## 2026-12-02 — Merchandise hover crop

The floating preview now centre-crops each photo to fill its square frame edge to edge.

## 2026-12-02 — Merchandise inclusion labels

Matched the eight included items to the owner's screenshot in row order, omitting sourcing and kit personalisation. Retained the separate product marquee and interactive previews.

## 2026-12-02 — Merchandise cursor previews and accordion

Mouse hover previews follow the pointer outside the page layout. Clicking, tapping or activating a category with the keyboard toggles its inline image and product examples, with one category open at a time.

## 2026-12-02 — Match the gifting layout

Merchandise and gifting now use the same included-section heading, grid and row styles. Merchandise photos appear on interaction and can be dismissed.

## 2026-12-02 — Interactive merchandise range

Rebuilt the eight-category range as a split heading and ruled list, following the gifting page. Hover and keyboard focus preview each category. Clicking or tapping selects it. On smaller screens the photo appears beneath its row.

## 2026-12-02 — Gifting process photo layout

Separated the two photographs in the selected fulfilment image at their existing seam. Each now displays at its original proportions beneath the process cards, side by side on larger screens and stacked on mobile.

## 2026-12-02 — Corporate Gifting callout

Removed the merchandise team callout beneath the included services at the owner's request.

## 2026-12-02 — Corporate Gifting imagery

Removed the welcome-kit photo beneath “Everything you need” at the owner's request.

## 2026-12-02 — Badges and lanyards range tile

Updated the range tile with the owner's [selected Milaq badge and lanyard image](https://www.pinterest.com/pin/1024357877752901036/). Licensing follow-up remains with the owner.

## 2026-12-02 — Notebooks hero image

Updated the hero tile in `content/merch.ts` with the owner's [selected spiral notebook image](https://www.pinterest.com/pin/633459503880268122/). Licensing follow-up remains with the owner.

## 2026-12-02 — Drinkware hero image

The hero and range Drinkware tiles now share the owner's selected two-bottle image in `content/merch.ts`.

## 2026-12-02 — Stationery tile

Replaced the folder image with the owner's [selected navy stationery suite](https://www.pinterest.com/pin/1097259896737213013/). Licensing follow-up remains with the owner.

## 2026-12-02 — Owner-selected merchandise and gifting imagery

The owner requested the selected Pinterest images directly for the local pages and will handle licensing. Source list below for clearance before publication. The badges tile retains its existing photograph because the selection contains no dedicated badge and lanyard shot. Client case study covers remain specific to their projects.

- [hero-tote](https://www.pinterest.com/pin/318981586128193167/)
- [hero-bottle](https://www.pinterest.com/pin/1112107701767438381/)
- [hero-notebook](https://www.pinterest.com/pin/1000432504750724233/)
- [hero-kit](https://www.pinterest.com/pin/1139058930793499433/)
- [stationery](https://www.pinterest.com/pin/679128818851400175/)
- [apparel](https://www.pinterest.com/pin/1084382416557510099/)
- [drinkware](https://www.pinterest.com/pin/835065955950107838/)
- [bags](https://www.pinterest.com/pin/326018460541675351/)
- [notebooks](https://www.pinterest.com/pin/1140888518125184758/)
- [signage](https://www.pinterest.com/pin/1090504497301238540/)
- [packaging](https://www.pinterest.com/pin/4611615777288372224/)
- [gift-link](https://www.pinterest.com/pin/646196246578422220/)
- [packing](https://www.pinterest.com/pin/1118933469931448014/)
- [onboarding](https://www.pinterest.com/pin/1095571046871558235/)
- [batch](https://www.pinterest.com/pin/1095571046871684410/)

## 2026-12-02 — Branded Merchandise & Print

Applied the owner's approved pillar name and landing-page introduction in the shared service content. Retained “Things people actually keep.” and the Corporate Gifting focus page. Updated the current project docs and renamed the service on slides 1, 3 and 8 of the local company profile. Checked the rendered PDF pages, local service routes and TypeScript. The separate hosted Claude deck still needs syncing.

## 2026-12-02 — Repository walkthrough

Reviewed the branch, service routes and contact action. `npm run typecheck` passed. The contact action reports success and logs the brief when both delivery channels are unconfigured. Production delivery still needs verification. This walkthrough changed only the worklog.

---

## 2026-12-02 (afternoon and evening): images, services cleanup, mega menu, Merch & Print page

Branch: `feat/nextjs-website`. **Nothing in this entry is committed yet.**

### Hosting
- Explained why Aeroplane shows the domain as "Pending". The Cloudflare record is proxied (orange cloud), so Aeroplane's DNS check sees Cloudflare's IPs instead of the VM's. The TLS certificate was already valid, until 2 March 2027.
- Optional fix: switch the record to DNS-only (grey), let Aeroplane verify, then switch it back to orange.

### Home hero image
- The owner said the old hero photo didn't tell the story. The layout was to stay exactly as it was; only the image changed.
- New image: `public/images/hero/launch-stage.jpg`, a speaker on a designed event stage. It's a premium Magnific photo, 2400×1600. A backup, `alt-media-wall.jpg`, sits in the same folder.
- The Open Graph image in `app/layout.tsx` now uses the same photo.
- `public/images/stock/hero-lagos-team.jpg` is no longer used.

### Magnific (formerly Freepik)
- Connected the Magnific MCP with user scope and OAuth: `claude mcp add --scope user --transport http magnific https://mcp.magnific.com`. The account is on the Premium plan.
- From now on, all site imagery comes from here, because it's licensed. No password was shared.

### Competitor review: WiiCreate
- They overlap with our Merch & Print and Corporate Gifting.
- They don't offer print. They do run a Shopify shop with naira prices, ten categories, and onboarding, loyalty and ambassador use cases.
- Not yet added to `docs/competitor-analysis.md`.

### Service model change (owner decision: "do this")
- Pillar 04 is renamed from **Merch & Gifting** to **Merch & Print**.
- **Corporate Gifting** is now a focus page under Merch & Print, and it's the only page about gifting.
- The two pages link to each other through a new `crossLink` field: Merch & Print says "Need it delivered to each person?", and Gifting says "Kit items are made by Merch & Print".
- Files: `content/services.ts`, `app/services/[slug]/page.tsx`, `docs/service-model.md` (new section 4.1), and memory snapshot `docs/claude-memory/echobeam-service-model.md`.

### Numbering and "What we do"
- Only the pillars carry numbers (01–04). Focus pages have no number and set a `parent`. **Events** now sits under 03 Campaigns; it was renamed from "Events & Activations" and that name still needs the owner's confirmation. **Corporate Gifting** sits under 04.
- Added the `childrenOf(slug)` helper.
- `ServiceRows` was rewritten. It shows each pillar row with its focus pages nested underneath, marked with "↳".
- The home page shows "Four disciplines. One team." The `/services` page shows "Four disciplines. Two specialities."
- The numbers were removed from the trio in `Intro.tsx`.
- The "Focus" tag was removed at the owner's request.

### Mega menu (owner reviewed it live)
- New file `components/layout/MegaMenu.tsx`, and `components/layout/Nav.tsx` was rewritten.
- **Layout:** a 2×2 grid of pillars with their focus pages, a preview card on the right, and a bottom strip with "All services →" and "Have a brief? Start a project →". The page behind is dimmed.
- **Preview card:** it changes image and text to match the hovered or focused item. All images stay loaded, so the swap is instant. Before anything is hovered, it shows "Not sure where to start? See our packages".
- **Opening and closing:**
  - Hover opens it after 90ms and leaving closes it after 160ms.
  - It also closes on Esc (focus goes back to the trigger), a click outside, focus leaving it, and a route change.
  - The down arrow key moves into the panel.
  - A mouse click after hovering doesn't close it again.
- **Trigger:** the word "Services" links to `/services` (the owner's request). The chevron next to it is a separate toggle button. "All services" stays in the panel.
- **Mobile:** the menu now has a Services accordion with the same structure.
- **Fix:** the header blur moved to its own layer. A `backdrop-filter` on `<header>` had trapped the fixed mobile menu and the dimmed background.

### Merch & Print landing page (modelled on WiiCreate's page structure)
- New route `app/services/merch/page.tsx`. The generic `[slug]` template now excludes `merch`.
- Content is in `content/merch.ts`: the range, the print list, the use cases and the hero promises.
- **Sections, in order:**
  1. Split hero with a four-photo product grid and two buttons, "Get a quote" and "See the range".
  2. Yellow band scrolling through the categories.
  3. How it works.
  4. The range: eight category tiles. Each one opens the contact form with Merch & Print preselected.
  5. "Print, under the same roof" list.
  6. Five use cases, each with a typical kit, plus a "Something else?" tile.
  7. Client names scrolling past.
  8. Related work.
  9. Gifting card and recommended package.
  10. Closing section.
- **Images:** nine licensed Magnific photos in `public/images/merch/`, resized to 1600px.
- Checked on desktop and mobile with headless Chrome. The typecheck passes.
- **Open:** the owner wants images closer to WiiCreate's product-forward, colourful look. They asked about Pinterest. That was declined because the images aren't licensed for commercial use; Pinterest can only be used for mood references. The Kits & packaging photo is the weakest.

### Handover
- Added the root `AGENTS.md`, the handover note for agents and contributors. `CLAUDE.md` imports it.
- `next dev` inserts its own marked block into `AGENTS.md`. Leave the file in place; don't delete it.
- Copied the 2026 Company Profile exports into `docs/profile/` (PDF and PPTX). **They predate the Merch & Print rename.** The live deck (https://claude.ai/artifact/Y5Y25KTBAnUUhwvEE59eW7) still says "Merch & Gifting" on the cover, "What we do" and packages slides.
- Added this worklog, and linked everything from `README.md` and `docs/README.md`.

---

## 2026-12-02 04:41: commit `67664d2`, deploy and contact delivery
- **Hosting:** deployed on Aeroplane on the Echobeam VM. `npm start` binds 0.0.0.0 on Aeroplane's port. Added the cutover plan from GitHub Pages to Aeroplane. echobeamdigital.com is now served by Aeroplane.
- **Contact form:** briefs go out by email through Zoho Mail (SMTP via nodemailer) and are added to a Google Sheet through Apps Script, both at the same time. The send succeeds if either one works. See `docs/contact-form-setup.md`.
- **Native browser UI replaced** (the owner's standing rule): custom `Select`, a branded focus ring, autofill styling, no resize grip on text areas, an on-brand scrollbar. Added a favicon.

## 2026-12-02 04:22: commit `e697234`, Phase 1 site and docs
- Built the Next.js 16 site in the Echobeam design language: home, services, work (MDX case studies), packages, about, contact, privacy, 404, sitemap and robots.
- Content is typed data in `content/`. Case studies are MDX, validated at build time.
- **Docs:**
  - competitor analysis (9 studios)
  - service model v3
  - site architecture
  - design language (captured from the approved 2026 Company Profile deck)
- Uses placeholder stock photos and draft case studies.

## 2026-12-02 early morning: strategy and profile (before code)
- Benchmarked competitors against the 2024 profile, then agreed the v3 service model: four pillars, plus packages and sectors.
- Designed the **Echobeam 2026 Profile** deck and exported it as PDF and PPTX. Its modern editorial style (ink, bone and yellow, Inter Tight, two-tone headlines) became the approved design language for everything else.
- Agreed the website stack: Next.js and MDX, with a CMS deferred until after launch. The owner reviewed the architecture before the build started.

## 2025-10-25: commit `5653d7a`, init
- The coming-soon page (`index.html`) was served from GitHub Pages.
