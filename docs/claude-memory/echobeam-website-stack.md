---
name: echobeam-website-stack
description: "Decisions for the new Echobeam studio website build (Next.js + MDX, CMS deferred)"
metadata:
  node_type: memory
  type: project
  originSessionId: 2af759e7-eaca-498c-98b7-514d3336a888
  modified: 2026-12-02T02:56:40.240Z
---

Decided 2026-12-02: the Echobeam website (this repo, currently a single coming-soon index.html) will be rebuilt as a **Next.js (App Router) site with MDX content** (case studies, journal). **No CMS for now**: user will decide which areas need a CMS (e.g. Sanity Studio) only after the full site is live. User asked to review the site architecture before any build starts. **Hosting: user's own VM (not Vercel)**, so plan Next.js `output: 'standalone'` behind Nginx/Caddy with PM2/systemd. Architecture doc lives in repo at `docs/site-architecture.md`.

Design follows [[echobeam-design-language]]; user likes nexierge.io touches (visible grid lines, Figma-style selection-frame handles, highlighter accent, mono micro-labels) as additions, but not its pastel gradients, serif display face or dreamy imagery. Services structure per [[echobeam-service-model]].

**Why:** SEO/link previews (client-only SPAs show nothing to crawlers), site doubles as proof of Echobeam's web-build service, team already uses Next.js in other projects.
**How to apply:** keep structured content (services, packages, sectors) as typed data files so it can migrate to a CMS later; MDX only for long-form pages.
