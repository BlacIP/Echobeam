# Echobeam documents

The company profile and three sales templates, made to match the website. Download the PDFs from [pdf/](pdf/).

| PDF | Format | Use it when |
|---|---|---|
| [Company Profile 2026](pdf/Echobeam-Company-Profile-2026.pdf) | 14 slides, 16:9 | Anyone asks "who are you?" Send it as it is. Nothing to fill in. |
| [Outbound Offer: Targeted](pdf/Echobeam-Outbound-Offer-Targeted-Template.pdf) | 4 pages, A4 | You're approaching a company with no brief, and you've spotted something specific: old signage, a weak website, no staff kits. Page 2 is "What we noticed. What we'd do." |
| [Outbound Offer: Year-End](pdf/Echobeam-Outbound-Offer-Year-End-Template.pdf) | 4 pages, A4 | You're approaching a company with no brief and nothing specific to point at. It leads with the season: client gifts, staff appreciation, 2027 desk sets, new starters. |
| [Proposal](pdf/Echobeam-Proposal-Template.pdf) | 8 pages, A4 | A client has shared a brief or had a call with us. It covers what we heard, the recommendation, scope, timeline, investment, why Echobeam, and terms with sign-off. |

The usual order is: profile or outbound offer → call → proposal.

## Filling in a template

Everything to replace is highlighted in yellow with a dashed underline, for example `[Company]`, `from ₦[ ]` or `[Timeline]`. The examples in brackets show the kind of thing to write. Delete them.

1. Copy the source, for example `src/outbound-targeted.html` to `src/outbound-targeted-acme.html`. Edit the copy, not the template.
2. Replace every highlighted field. Search the file for `class="fill"` to make sure none are left, then remove the `<span class="fill">` wrappers so the text prints plain.
3. Render it to PDF (see below), open it and check every page before sending.

Copies for individual clients contain client details, so don't commit them. Keep them outside the repo, or delete the HTML after you've sent the PDF.

## Rendering

```bash
node docs/documents/render.mjs                      # all four
node docs/documents/render.mjs proposal             # one, by file name
node docs/documents/render.mjs --preview ~/Desktop/pages   # also save a PNG of each page
```

You need Node 22+ and Google Chrome. If Chrome isn't in `/Applications`, set `CHROME_PATH`. The script prints each page at its own size (16:9 for the profile, A4 for the rest), waits for fonts and photos, and warns if an image is missing. It also converts photos to 2000px JPEGs so the files are small enough to email, with the profile at about 5 MB and each template at about 1.5–2.5 MB.

The renderer only knows the four names in `DOCS` at the top of `render.mjs`. For a client copy, add a line there or temporarily copy the file over the template name.

## Editing

- Styles shared by all four are in [src/styles.css](src/styles.css). Colours, type and patterns follow [brand/echobeam-design-language.md](../../brand/echobeam-design-language.md).
- Photos come straight from `public/images/`, so the documents use the same images as the website. When a website photo is replaced, re-render the PDFs.
- The services, phone, email, packages and case study in the profile come from `content/site.ts`, `content/services.ts` and `content/packages.ts`. If those change, update the HTML and re-render.
- `outbound-seasonal.html` uses the same page 3 ("One team, from idea to delivery") as `outbound-targeted.html`. If you change it, change it in both.

## What replaced what

- This profile replaces `docs/profile/Echobeam-2026-Profile.pdf` and `.pptx`, and the [hosted Claude deck](https://claude.ai/artifact/Y5Y25KTBAnUUhwvEE59eW7). Those still use the old service set-up and phone number. They are kept until the owner says they can go.
- **Changes from the old profile:**
  - It uses the four website pillars, with Events and Corporate Gifting as focus areas.
  - It has the new phone number (+234 814 073 4966).
  - It includes the Credo Developer Meetup case study and the current packages.
  - It uses the same photos as the website.
