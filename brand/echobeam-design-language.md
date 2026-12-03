# Echobeam Design Language

Captured from the approved 2026 Company Profile deck (December 2026). This is the reference for the coming studio design standards across social, web, decks and every other digital surface.

Website update, 3 December 2026: omit the deck’s eyebrow labels and their square markers. Keep functional labels and captions in ordinary sentence case.

## 1. Personality

Modern editorial. Confident, calm and premium. Big type, lots of air, real photography, and one accent colour used with restraint.

- **Say less, set it bigger.** One idea per frame.
- **Dark and light, never muddy.** Work in near-black or bone white, not grey-on-grey.
- **Yellow is a spotlight.** It marks the one phrase or number that matters, never decoration.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| Ink | `#111316` | Dark backgrounds, primary text on light |
| Ink 2 | `#1C2026` | Cards and tiles on dark |
| Bone | `#F4F2EC` | Main light background |
| Paper | `#E9E6DD` | Second light background, chips |
| Card | `#FAF9F5` | Cards on light backgrounds |
| Line | `#D3CFC3` | Hairlines on light |
| Muted | `#5B616B` | Body text and labels on light |
| Soft | `#8A9099` | Second half of two-tone headlines on light |
| Muted (dark) | `#A9AFB8` | Body text on dark |
| White | `#FAF9F5` | Text on dark and on photos |
| **Accent (Echobeam yellow)** | `#F6EFA6` | Highlight phrase, eyebrows on dark, key chip |

Hairlines on dark: `rgba(255,255,255,0.14)`. Photo scrim: a gradient from Ink at 60% (top) through 20% to 92% (bottom).

**Rules**
- Use one accent only. Yellow never sits behind long text, and on yellow, text is always Ink.
- Never use pure `#000` or `#FFF`.
- The only gradient allowed is the photo scrim.

## 3. Typography

| Role | Font | Weight | Size (1920px canvas) | Tracking | Line height |
|---|---|---|---|---|---|
| Display | Inter Tight | 600 | 128px | −5px | 1.0 |
| Headline (H2) | Inter Tight | 600 | 72px | −2.5px | 1.04 |
| Lead / card title | Inter Tight | 500–600 | 40px | −1px | 1.1–1.2 |
| Body | Inter | 400 | 28px | 0 | 1.45 |
| Small / caption | Inter | 400–500 | 24px | 0 | 1.4 |
| Eyebrow | Inter | 600, UPPERCASE | 24px | +3px | 1.3 |

**Signature: the two-tone headline.** The headline splits into a statement plus a quieter follow-on. On light, the second part is Soft grey: "Clarity first. *Then character.*" On dark or photos, it's yellow: "Four disciplines. *One team.*"

**Rules**
- No script or decorative fonts.
- Emphasise with weight or colour, never with a new size.
- Use 24px as the minimum on 1920-wide formats. Scale proportionally for other formats (see §7).

## 4. Layout patterns

1. **Full-bleed photo + scrim.** The photo covers the frame, with the Ink scrim on top. The logo and an eyebrow sit top-left and top-right. The display headline sits bottom-left. Use it for covers, section openers and closers.
2. **Half-bleed split.** The photo fills one half edge to edge. The other half holds the eyebrow ("01 — Brand"), a two-tone headline, one sentence of body copy, and a two-column hairline list. Alternate the photo side from slide to slide.
3. **Numbered index rows.** Big number, title, one-line description and a yellow arrow, separated by hairlines. Use it for service menus and agendas.
4. **Bento grid.** One dark statement tile plus an image tile, over a row of light value tiles, with 16px gaps and 24px radius.
5. **Glass cards on photo.** Ink at 55% with a 16px blur, a 1px white/16% border and 20px radius. Use them for steps or timelines over imagery.
6. **Pricing cards.** Light cards with a pill chip at the top, a 40px name, a muted "for" line and hairline-separated items. The featured card is Ink with a yellow chip.
7. **Outline pills.** 1px border, 40px radius. Use them for tags, sectors and "perfect for" lists.

**Grid and spacing**
- Margins: 128px on 1920×1080.
- Gaps: 16 between tiles, 24–48 between text blocks, 64–96 between sections.
- Radius: 24px for cards and images, 20px for small tiles, 40px for pills.
- Footer row: "Echobeam · <context>" on the left and the page number on the right, both 24px Muted.

## 5. Imagery

- Real photography, warm and professional, ideally **Nigerian/Lagos people and places**. Stock is fine. Real Echobeam work and team photos are better when available.
- Show corporate settings: offices, summits, panels, Lagos streets and billboards, clean white stationery, colourful gifts and merch.
- **Avoid:** personal home desks, visibly foreign locations for local stories, visible third-party brand logos, and readable phone numbers or ads.
- Darken photos with the scrim whenever text sits on them.

## 6. Motion

- Elements rise in: 28px up and fade over 700ms, staggered 100ms apart.
- Photos settle: scale from 1.06 to 1 over 1.4s.
- No bouncing, no looping animation beside text, nothing flashing.

## 7. Applying it to other formats (to be developed into standards)

| Surface | Starting point |
|---|---|
| Instagram post 1080×1350 | Display 88px, H2 56px, body 26px, margins 72px. Full-bleed photo + scrim or bone background with two-tone headline. |
| Instagram story / reel cover 1080×1920 | Display 104px, margins 80px, headline in lower third over scrim. |
| LinkedIn / X post 1200×627 | H2 56px, half-bleed split. |
| Carousel | Slide 1 full-bleed cover, middle slides index rows or bento, last slide Ink "Let's build something." CTA. |
| Website | Same tokens as CSS variables. Hero = full-bleed + scrim; services = index rows; packages = pricing cards. |
| Decks | As the 2026 profile. |

Reference deck: https://claude.ai/artifact/Y5Y25KTBAnUUhwvEE59eW7
