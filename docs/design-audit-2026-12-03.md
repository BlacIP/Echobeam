# Echobeam website design audit

3 December 2026. Reviewed the local site against [the studio design language](../brand/echobeam-design-language.md), including its website amendment on eyebrows and captions.

## Overall

The site has a recognisable visual identity. The Home hero, Studio bento, numbered Services index and featured package are the clearest expressions of the guide. The main opportunities are stronger evidence of the studio’s own work, clearer alignment on wide screens and more restraint around labels.

## Priorities

| Priority | Observation | Proposed action |
|---|---|---|
| 1 · Portfolio | Only Credo currently renders on Home and Work. The other two files are named `etranzactmdx` and `onitirimdx`; the loader reads files ending in `.mdx`. Work metadata still names all three. Both excluded entries contain draft prompts. | If this is the intended public selection, make Work’s description reflect it and compose Home deliberately around one featured story. Bring other projects back with finished copy and photography. |
| 2 · Imagery | The Campaigns hero prominently reads “Advertise here”. The Digital hero shows a computer screen and keyboard. The Merch mosaic combines several unrelated identities. The guide calls for professional photography and specifically flags readable advertisements and prominent third-party branding. | Prioritise a finished campaign in context, an identifiable digital deliverable and a coordinated merch kit. Retain approved interim assets until replacements are ready. Use the real Credo gallery as the visual benchmark. |
| 3 · Wide-screen alignment | At 1920px, the shared container begins its text at 304px. Full-width split sections use a 64px inset. The reference canvas specifies 128px. Body text tops out at 19px while display type reaches the specified 128px. | Agree a wide-screen content rail and align neighbouring text sections to it. Keep full-bleed photography and the narrower journal reading column. Review body and caption sizes on an actual wide screen before changing shared tokens. |
| 4 · Mobile service openings | Five service pages put a half-screen photograph first and add 112px of top padding to the copy beneath it. Merch puts its headline and action first. The difference is visible when moving between sibling services. | Keep the desktop half-bleed split. Test a smaller mobile gap below the photograph on Brand, Digital, Campaigns, Events and Gifting. |
| 5 · Accent and labels | The Merch category strip uses uppercase 12px monospaced text. The closing contact section uses yellow on the headline and three labels. The footer repeats it on three column headings. | Set the category strip in sentence-case Inter, or remove it if the range list covers the same navigation need. Use Mist for secondary contact labels and reserve yellow for the closing headline. |

## Page-by-page inspection

| Page | Assessment |
|---|---|
| Home | The stage hero, lower-left framed headline, scrim and yellow phrase match the guide. The project section currently has one entry, so the scrolling presentation has no second project to reveal. Preserve the approved client marquee. |
| Services | Four numbered pillars, unnumbered focus pages, hairlines and arrows establish a clear hierarchy. The Services index is a good reference for future lists. |
| Brand | The split composition and two-tone title work. Generic stationery communicates the category; an actual identity across several applications would demonstrate the service. |
| Digital | The headline reads clearly. The tight screen crop leaves little context for the finished website or interface. |
| Campaigns | The billboard has the right physical scale but its advertising-space message draws attention away from the studio’s work. Highest-priority service image. |
| Events | The close-up speaker photograph communicates the occasion. A wider Echobeam event view could also communicate production scale. |
| Merch | The range accordion and cursor preview support the product catalogue. The four-photo mosaic and uppercased category strip are the main departures. The route measured 8,090px tall at 390px wide; review repetition before adding sections. |
| Corporate Gifting | The open kit, packing sequence and finished bags tell a coherent story. The included-items list and process rows are good references for Merch. |
| Work | The framed header and full-width image fit the approved portfolio direction. “From printed keepsakes to live events” currently introduces a single event project. |
| Credo project | The full-bleed opening, quieter facts and photographic details show the work clearly. The owner-set blue treatment is specific to this project. Record it as a photography exception if the guide is updated. |
| Notes index and Credo Note | The index uses a simpler title and the Note has a readable column with a wider photograph. This distinction supports the agreed split between showcase and journal. |
| Packages | The light cards, hairlines and one dark featured card with a yellow chip closely match the guide. Four packages stack into a long comparison on mobile; the dedicated page is a suitable place for that detail. |
| Studio | The origin story, dark statement tile, real project photo and value cards closely follow the prescribed bento. Keep this as the reference for studio-facing pages. |
| Contact | Custom selects, underlined fields and outlined service choices fit the language. The source uses a separate red for errors; document a semantic error colour if the token system is expanded. |
| Privacy and 404 | Both carry the site typography and framed heading. Privacy keeps a narrow reading column; the 404 gives a single direct route home. |

## Verification and limits

Checked all 15 routes in the current sitemap, Privacy and a missing URL in local Chrome at 1440×900 and 390×844. All 16 content routes returned 200, the missing URL returned 404, all rendered main-content images decoded, and none of the pages produced document-level horizontal overflow at those sizes. Also sampled the type scale and margins at 1920×1080.

Opened the desktop Services menu, mobile navigation and Contact budget list. Checked the Merch hover preview and accordion, including Escape. Reviewed the shared 28px reveal, 700ms timing, 100ms stagger, 1.06 photo settle and reduced-motion rules in source. The contact form was not submitted. These checks cover the local build, rather than production, other browsers or every interactive state.
