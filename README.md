# Echobeam Website

The Echobeam studio website: Next.js (App Router) + Tailwind + MDX. Hosted on Echobeam's own VM.

- **Agents / new contributors start here:** [AGENTS.md](AGENTS.md)
- Design rules: [brand/echobeam-design-language.md](brand/echobeam-design-language.md)
- Architecture and hosting: [docs/site-architecture.md](docs/site-architecture.md)
- Services content source: [docs/service-model.md](docs/service-model.md)
- Company profile 2026 and sales templates (PDF): [docs/documents/](docs/documents/)

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3030
```

Other commands:

```bash
npm run build      # production build (fails if any case study frontmatter is invalid)
npm run start      # serve the production build
npm run typecheck
```

## Editing content

| What | Where |
|---|---|
| Contact details, sectors, clients, values | `content/site.ts` |
| The six services (copy, lists, steps, images) | `content/services.ts` |
| Branded Merchandise & Print landing page (range, print list, use cases) | `content/merch.ts` |
| Packages | `content/packages.ts` |
| Case studies | `content/work/*.mdx` (one file each) |
| Images | `public/images/` |

### Adding a case study

1. Create `content/work/<project-name>.mdx`. The file name becomes the URL, e.g. `/work/project-name`.
2. Copy the frontmatter block from an existing case study and fill it in. `services` must use the slugs `brand`, `digital`, `campaigns`, `events`, `merch` or `gifting`.
3. Put images in `public/images/work/<project-name>/` and reference them as `/images/work/<project-name>/cover.jpg`.
4. In the body you can use `<Gallery images={[...]} />`, `<ImageFull src="" alt="" caption="" />` and `<Quote author="">…</Quote>`.
5. Set `featured: true` to show it on the Home page. `order` controls sorting (lower comes first).

## Before launch

- [ ] Replace placeholder stock photos in `public/images/stock/` with real Echobeam work and team photos.
- [ ] Fill the `[bracketed]` placeholders in `content/work/*.mdx`, and get client approval to be named.
- [ ] Confirm the facts in `content/site.ts`: founding year, email, Instagram handle, address.
- [ ] Set up the contact form (Zoho Mail app password + Google Sheet backup) as Aeroplane environment variables. Follow [docs/contact-form-setup.md](docs/contact-form-setup.md). Until it's configured, briefs are only logged to the server console.
- [ ] Have the privacy page reviewed (NDPA 2023).

## Deploying (Aeroplane)

Aeroplane on the Echobeam VM builds this repo from GitHub (`npm run build`) and runs `npm start`. Secrets are set as environment variables in Aeroplane, using the names in `.env.example`. The hosting setup and the plan for moving echobeamdigital.com off GitHub Pages are in [docs/site-architecture.md §7–8](docs/site-architecture.md#7-hosting-on-aeroplane-echobeam-vm).

The old coming-soon page (`index.html`) is kept until launch. It isn't used by the Next.js app.
