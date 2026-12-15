# Worklog

A dated record of what was done on the Echobeam website, and why. Newest entries are at the top. Add an entry at the end of every working session.

For each entry, record:
- what changed
- the decisions behind it, and who made them
- the files affected
- anything left open

The current state and the rules live in [../AGENTS.md](../AGENTS.md). This file is the history.

## 2026-12-05 — Company profile rebuilt, three sales templates

The owner said the profile had drifted from the website, and asked for it to be updated. They also asked for three sales document templates saved in the repo as downloadable PDFs.

- **What changed.** Everything is in `docs/documents/`. The documents are HTML sources (`src/`, shared `styles.css`) rendered to PDF by headless Chrome (`render.mjs`). Output is in `pdf/`.
- **Company Profile 2026** (14 slides, 16:9). Rebuilt from the website's content and photos.
  - It uses the four pillars, with Events and Corporate Gifting as focus areas.
  - It has the new phone number, the Credo Developer Meetup case study, the current packages, and sectors and clients.
  - The gifting slide uses `gift-link.webp` because `packing.webp` shows a third-party logo.
- **Outbound offer, targeted** (A4, 4 pages). For companies with no brief where we've spotted something specific. The core page is "What we noticed. What we'd do."
- **Outbound offer, year-end** (A4, 4 pages). For when there's nothing specific to point at. It leads with seasonal moments: client gifts, staff appreciation, 2027 desk sets and new starters. It also has a production deadline bar.
- **Proposal** (A4, 8 pages). For use after a brief. It covers what we heard, recommendation, scope tables, timeline, three investment options with VAT, why Echobeam, terms and sign-off.
- **Decisions.**
  - The owner agreed three document types, with the outbound offer in two variants.
  - Fields still to fill are yellow with a dashed underline.
  - Photos are converted to 2000px JPEGs at render time. Total size dropped from 63 MB to 10 MB.
- **Replaced.** `docs/profile/` (PDF/PPTX) and the hosted Claude deck are out of date. They're kept until the owner approves removal. Docs indexes, README and AGENTS.md now point to `docs/documents/`.
- **Open.**
  - Starting prices and lead times in the templates are left as `[ ]` for the owner.
  - The owner asked for social media screens (10+) in a new Figma file next.

## 2026-12-04 — Homepage hero shortlist

Compared two Magnific stock previews and an existing Credo photograph with the current stage hero in the homepage layout at 1440px and 390px. Saved the comparison in `assets/unused/home-hero-review/index.html` for image selection.

## 2026-12-04 — Local dev port

`npm run dev` now always serves on http://localhost:3030 (`next dev -p 3030` in `package.json`). README and AGENTS.md updated. Production is unchanged: `npm start` still uses the port Aeroplane provides.

## 2026-12-04 — Studio contact number

Updated the displayed studio number and its call and WhatsApp links in `content/site.ts`.

## 2026-12-04 — Services, Packages, Work metadata and enquiries

Removed the repeated package comparison from Services, exposed mobile service summaries and grouped Packages by one-off and monthly work. Work metadata now uses published project data. Improved Contact touch targets, error focus and brief retention after validation, and linked the privacy notice from the form. Removed the log-only success fallback. Updated Privacy to describe the fields and configured delivery providers. The owner still needs to confirm the retention period and lawful basis with their privacy reviewer. Browser checks covered 320px, 390px and 1440px without sending a valid brief.

## 2026-12-04 — Brand Strategy & Identity review

Replaced the stationery hero with a Magnific-generated concept for a fictional tea brand. The window lettering and cartons demonstrate one identity across physical applications. Magnific Personal creation nVwk91XYQD, 65 credits.

Grouped all ten capabilities under Strategy, Identity and Application, clarified the handover and linked both “Discuss your brand” buttons to the Brand brief. The identity showcase is deferred until a project is selected.

Reviewed the page at 390px and 1440px. The service model has concrete examples that could clarify the deliverables, and the closing enquiry currently loses the Brand selection. No page edits were made during the review.

## 2026-12-04 — Corporate Gifting review

Grouped the three gifting occasions above the six fulfilment services. The closing “Discuss your gifting brief” button opens the contact form with Corporate Gifting selected.

Removed the Credo meetup tile from Corporate Gifting. Reviewed the remaining service list, process, package and enquiry links.

## 2026-12-04 — Events hero source

Checked the original Events list against the revised page and restored explicit wording for event strategy and theme in the planning card.

Featured the Credo speaker photograph directly below the Events hero. Separated event formats from production responsibilities and connected the closing enquiry to the Events brief.

Switched Events to the supplied 1600 × 901 WebP original without re-encoding it. The menu and social preview share the service image.

## 2026-12-03 — Events hero and page review

Applied the owner’s InnovateAI conference photograph to Events and reused the homepage’s full-screen hero layout with the existing Events copy. Checked the stage framing on desktop and mobile. Reviewed the sections below the hero against Livespot360 and Balmoral, with the Credo launch identified as the first project to bring forward.

## 2026-12-03 — Merch page review

Moved the eight product categories directly below the hero and folded the print list into their examples. Mobile accordion rows now indicate their open or closed state. Moved the Corporate Gifting link into Corporate gift kits and routed the closing quote button to the Merch brief.

Removed the Credo meetup from the Merch page’s related projects. Its project entry still credits the merchandise work.

Reviewed the rendered Merch page at 390px and 1440px. Identified repeated product lists, the single half-width Credo card and the generic closing enquiry link. No page edits were made in this review.

## 2026-12-03 — Service package links

Applied Digital’s two-column package layout to all six service pages through `ServicePackage`. Each page asks a service-specific question and links to its package. Removed the repeated service directories and retained the contextual links from Campaigns to Events and from Merch to Corporate Gifting.

## 2026-12-03 — Campaigns & Activations page review

Replaced the standalone Credo feature with the Our Projects grid component. The campaign caption now sits on the full-width photograph using the portfolio’s type, tint and hover treatment.

Switched the shared Campaigns hero to the owner’s choice, the illuminated street billboard from https://www.pinterest.com/pin/1099582065818440160/.

Selected the second of the owner’s five Pinterest references for the campaign hero. The Eviso Creative Independence Day billboard mockup is temporary third-party imagery, sourced from https://www.pinterest.com/pin/1101833865137525815/. The shared service image also supplies the menu and social preview. The owner is handling licensing.

Implemented the approved changes in the service template, campaign content and closing CTA. The Credo launch now follows the hero with a wide venue photograph and caption. Grouped the social deliverables, linked Events from the list and connected both campaign enquiry buttons to the preselected brief.

Inspected the local page at desktop and mobile widths. The Events deliverable has no link to its focus page, and the single Credo project sits in a two-column grid below the process section. Reviewed the layout and links without changing the page.

## 2026-12-03 — Services mega menu previews

Updated `components/layout/MegaMenu.tsx` to show the four Merch hero tiles in their original order on hover and keyboard focus. The menu reads the same mosaic as the landing page. The other five service previews already share their hero image source.

## 2026-12-03 — Digital service hero

Restored the Digital introduction from the owner’s screenshot in `content/services.ts`. E-commerce remains in the service summary and deliverables.

Added online shops to the Digital introduction and service summary, and listed e-commerce website design and development in the deliverables and service model.

Reviewed the full Digital page. Consolidated related deliverables, clarified the build process, shortened the Brand Launch cross-link and routed the closing enquiry to the Digital brief.

Applied the owner’s choice, option 6 from the Digital hero review (Magnific stock 426511070), to the Digital hero and its social preview.

Prepared six Magnific options for review in `assets/unused/digital-hero-review/`, alongside the original laptop image. The HTML comparison includes desktop and mobile screenshots. Option 2 uses the stock preview resolution.

Replaced the retail handover with a licensed Magnific photograph of a designer reviewing mobile wireframes beside a phone interface (34523273). The photo illustrates the Digital service and supplies its social preview.

Previewed a licensed Magnific stock photograph of a shop-counter handover (53950550) as the Digital hero and share image.

Restored the owner’s preferred two-tone headline, “Your brand, working online.”

Replaced the stock laptop with a desktop and phone composition of Echobeam’s actual Work page. Updated the Digital headline, service description and launch step, and tightened its mobile hero spacing.

## 2026-12-03 — Digital product development

Added product design and development to the existing Digital pillar, homepage introduction, metadata and service model. The Digital process now covers product user journeys alongside website delivery.

## 2026-12-03 — Branded link preview

Created a 1200 × 630 share image from the studio wordmark on Ink. The homepage preview uses the studio tagline and a concise description. Pages with their own preview photography retain it.

## 2026-12-03 — Notes index heading

Applied the shared framed header and compact Work-page spacing to the Notes index. The heading and metadata now use “Our notes”.

## 2026-12-03 — eTranzact and Onitiri case studies hidden

The owner chose to keep only Credo live for now. The eTranzact and Onitiri drafts moved to `content/work-drafts/`, which the site doesn't read. To publish one, move it back into `content/work/`.

## 2026-12-03 — Whole-site design audit

Reviewed all current sitemap pages, Privacy and the 404 against the design-language file. Recorded route-level findings, priorities and browser checks in [the design audit](design-audit-2026-12-03.md).

## 2026-12-03 — Work gallery spacing

Removed the Work grid’s top margin and reduced bottom padding on the Work header to bring the first photographs closer to the introduction.

## 2026-12-03 — Site metadata

Added a shared metadata helper and applied it to public pages, service pages, projects and Notes. The Work introduction feeds its search and social description. Checked rendered titles, descriptions, canonical URLs and social image assets for all sitemap entries plus Privacy and a preselected Contact URL. Privacy retains its noindex setting.

## 2026-12-03 — Work index showcase

Updated the Work introduction to “From printed keepsakes to live events.” and removed service filtering. Retained the framed two-tone heading and project gallery styling.

Adapted the paired photographs and wide spotlight from FourthCanvas’s homepage for `/work`. Service filters still operate on the gallery. Client names and short briefs sit on the photographs, with Credo’s backdrop in the wide row.

## 2026-12-03 — Homepage project showcase

Restored the original moving client strip below the projects. Homepage and Studio now share the ClientMarquee component.

The latest layout follows Koto’s scrolling project presentation. Desktop pairs a sticky caption with the current photograph. Smaller screens keep captions beside their corresponding entries in reading order. Verified all three projects at 390px and 1440px.

Updated FeaturedWork with a landscape Credo lead and two secondary projects. Simplified homepage captions and linked to the full project index. The eTranzact and Onitiri photographs are still placeholders.

Extended the photographs to the viewport edges, with inset captions and a narrow gutter between the two supporting desktop images.

## 2026-12-03 — Five-section homepage

Updated the homepage and its FeaturedWork, ServiceRows and Intro components. Credo leads the project grid with client names below. Services links to Packages, and a shorter Lagos studio introduction links to Studio. Removed the standalone specialities, package comparison and sectors sections from the homepage.

## 2026-12-03 — Homepage design review

Reviewed the local homepage at 1440px and 390px. Recommended moving projects earlier, leading with Credo and shortening the introduction and packages on the homepage.

## 2026-12-03 — Studio opening

Reworked the opening in `app/studio/page.tsx` around the Edge Media origin and how client briefs grew. Paired the story with a captioned photograph of the Credo meetup boxes. The statement tile now fits its content on phones and shares the photo’s height on desktop.

## 2026-12-03 — Studio route and design review

Moved the existing page to `app/studio/page.tsx` and added a permanent redirect from `/about` in `next.config.ts`. Verified both routes and refreshed generated route types. Reviewed Studio at 1440px and 390px against the design language. Reported the mobile statement tile height, generic stock image and low prominence of the studio story for design follow-up.

## 2026-12-03 — Work page title

Updated the heading and browser title in `app/work/page.tsx` to “Our projects” at the owner’s request.

## 2026-12-03 — Credo photo tint

Replaced the brightness filter with a translucent black overlay on the photo frames at the owner’s request. The two Notes templates now wrap their images to clip the overlay to the rounded corners.

Applied a 10% darkening treatment to the Credo Work and Notes photography, including preview cards, using a project-scoped rule in `app/globals.css`.

## 2026-12-03 — Credo programme interview

Rewrote the Credo Note in `content/notes.ts` using the owner’s account of the adoption brief, incentive design, meetup and ongoing developer reporting. The referral portal is in user testing. Credo’s public announcement confirms revenue sharing. The exact developer rate still needs a source.

## 2026-12-03 — Work and Notes

Split Credo into a photo-led showcase at its existing Work address and a companion Note on developer incentives, attribution and community. Added Notes to navigation and the sitemap, with links in both directions. Wide venue and group photos sit alongside paired detail shots on the showcase.

## 2026-12-03 — Credo editorial case study

Reviewed FourthCanvas’s Ceviant, Belonwus’s Bamboo TVC and Koto’s Fluz project pages. Gave Credo an opt-in wide editorial layout: four short chapters paired with event photography, including two additional pictures from the supplied album. The original speaker hero and separate backdrop thumbnail remain. Other case studies retain their article layout.

## 2026-12-03 — Credo project thumbnail

Selected the empty-room photograph for the project cards so the Credo logo is visible. The case study keeps the speaker photograph as its header.

## 2026-12-03 — Pushed, merged to main, spare images archived

Committed all outstanding work (`e2d98e7`) and merged it to `main` through PR #2. Unused images were left out of `public/` and moved into `assets/unused/`, at the owner's choice to keep them as spares that aren't deployed. That folder holds the hero runner-up, the first merch photo batch and four unused merch-selection photos, and has its own README.

## 2026-12-03 — Credo Developer Program launch case study

Replaced the 2025 draft and stock photographs with the November 2026 Lagos meetup story. Echobeam’s role in strategy, event delivery, print, merchandise and ongoing integration and Slack support comes from the owner's account. Credo’s LinkedIn posts document the meetup and programme proposition. Referral tracking is described as a proposal. The Instagram profile required login.

Five photographs from the [owner’s event folder](https://drive.google.com/drive/folders/1OBFSnlsMQagNtc9YpAt17AsgeCWBgyRS) are stored under `public/images/work/credo-developer/`: 3K3A2955 (cover), 3K3A2735 (room), 3K3A3050 and 3K3A3053 (boxes), and 3K3A3065 (group).

## 2026-12-03 — Removed website eyebrows

Removed decorative section overlines and their square markers throughout the website. Kept functional labels, captions and navigation in sentence case. Updated the website design guidance.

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
