# Echobeam Website

The Echobeam studio website: Next.js (App Router) + Tailwind + MDX. Hosted on Echobeam's own VM.

- Design rules: [brand/echobeam-design-language.md](brand/echobeam-design-language.md)
- Architecture and hosting: [docs/site-architecture.md](docs/site-architecture.md)
- Services content source: [docs/service-model.md](docs/service-model.md)

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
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
- [ ] Copy `.env.example` to `.env` on the server and add the Resend key and inbox. Without a key, briefs are only logged to the server console.
- [ ] Have the privacy page reviewed (NDPA 2023).

## Deploying to the VM

`next.config.ts` sets `output: "standalone"`. After `npm run build`, copy `public/` and `.next/static/` into `.next/standalone/`, then run `node .next/standalone/server.js` behind Nginx/Caddy. Full details are in [docs/site-architecture.md §7](docs/site-architecture.md#7-hosting-on-the-vm).

The old coming-soon page (`index.html`) is kept until launch. It isn't used by the Next.js app.
