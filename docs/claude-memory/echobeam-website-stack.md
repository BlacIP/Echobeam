---
name: echobeam-website-stack
description: "Decisions for the new Echobeam studio website build (Next.js + MDX, CMS deferred)"
metadata:
  node_type: memory
  type: project
  originSessionId: 2af759e7-eaca-498c-98b7-514d3336a888
  modified: 2026-12-02T03:38:13.277Z
---

Decided 2026-12-02: the Echobeam website (this repo, currently a single coming-soon index.html) will be rebuilt as a **Next.js (App Router) site with MDX content** (case studies, journal). **No CMS for now**: user will decide which areas need a CMS (e.g. Sanity Studio) only after the full site is live. User asked to review the site architecture before any build starts. **Hosting: user's own VM running Aeroplane (aeroplane.run, self-hosted deploy platform)**: builds apps from GitHub in a build container, runs `npm start`, env vars and domains set in Aeroplane, Cloudflare DNS in front (wildcard *.echobeamdigital.com is DNS-only for Aeroplane services). User's portfolio (Proj/BlacIP → bioluwatife.com) is deployed the same way; see its buildplan/ notes. Website repo remote: github.com/BlacIP/Echobeam. Contact form: Zoho SMTP (smtppro) + Google Sheet Apps Script backup. Architecture doc lives in repo at `docs/site-architecture.md`.

Design follows [[echobeam-design-language]]; user likes nexierge.io touches (visible grid lines, Figma-style selection-frame handles, highlighter accent, mono micro-labels) as additions, but not its pastel gradients, serif display face or dreamy imagery. Services structure per [[echobeam-service-model]].

**Why:** SEO/link previews (client-only SPAs show nothing to crawlers), site doubles as proof of Echobeam's web-build service, team already uses Next.js in other projects.
**How to apply:** keep structured content (services, packages, sectors) as typed data files so it can migrate to a CMS later; MDX only for long-form pages.

**Handover (2026-12-02):** repo root `AGENTS.md` is the agent handover note (decisions, design rules, current state, open tasks); `CLAUDE.md` just imports it. Don't delete AGENTS.md — `next dev` only inserts its own marked block into it. Keep §10 "Where work stopped" current at the end of each session. 2026 profile PDF/PPTX copied to `docs/profile/`. Images come from Magnific (licensed), never Pinterest/competitor photos.
