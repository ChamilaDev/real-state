# Laurel & Vale design system

**In one line:** a premium, quiet real estate brand — deep forest green on clean white, sage sections, a touch of brass, Poppins headlines, generous space and soft rounded cards.

## 1. Colour
| Token | Hex | Use |
|---|---|---|
| forest | #0d2b22 | dark sections, footer, dark buttons, active chips, headline accents |
| forest-2 | #143a2e | giant footer wordmark, dark hover |
| green | #18573f | primary buttons, links, eyebrows, prices |
| green-hover | #1f6d4f | |
| leaf | #2f8a62 | accent words in headlines, progress bars, "+" in stats |
| mint | #dcefe4 | soft tags, focus ring halo, icon tiles on white |
| mint-on-dark | #9fd3b6 | eyebrows, accents and links on forest |
| sage | #f1f5f2 | alternate section background, wells |
| sage-2 | #e5ece7 | segmented-control track, meter tracks |
| white | #ffffff | page background, cards |
| ink / ink-2 / ink-3 | #10201a / #4b5953 / #7b8781 | text levels |
| line / line-2 | #e2e8e4 / #cfd9d3 | hairlines / input and outline-button borders |
| brass / brass-soft | #b08d57 / #f5efe4 | stars, "Coming soon" and "Listed 2 days ago" tags only |
| on-dark text | #e8efe9 / #a9bcb2 / #7f978b | text levels on forest |

**Photo placeholder tones** (`tone` in content): sage #c9d8cd, stone #ddd6ca, deep #2b4a3e, clay #d6c3ad, mist #d9e3df, sand #e9e0d1, olive #a9b79a, dusk #3e5248. `deep` and `dusk` use a dark caption chip.

No gradient backgrounds. The only gradients are the soft shade on photo placeholders and the dark fade at the bottom of the hero/suburb photos so white text reads.

## 2. Type
- **Poppins** for headings, numbers, buttons and nav (500 weight for headings, letter-spacing −0.025 to −0.035em).
- **Figtree** for everything else (16px / 1.6 body).
- Scale: d1 `clamp(48px, 6.2vw, 88px)` / 1.02 · d2 `clamp(36px, 4.2vw, 58px)` / 1.06 · d3 `clamp(28px, 2.8vw, 38px)` / 1.12 · h4 20px / 1.3 · lead 19px / 1.6 ink-2 · small 14px · xs 12.5px.
- **Eyebrow:** 12.5px 600, 0.16em tracking, uppercase, green, with a 22px line before it.
- Prices and stats: Poppins with tabular figures.
- A headline can end with an accent word in `leaf` ("Homes worth staying **for.**") or continue in `ink-3` for a softer second clause.

## 3. Shape and space
- Radius: chips/buttons pill (999px) · inputs 14px · cards 22px · panels 24–28px · hero and feature images 28–32px.
- Container 1320px, 40px side padding (20px mobile). Section padding 100–120px vertical.
- Shadows: cards have none at rest; on hover `0 24px 50px -24px rgba(13,43,34,.28)` with a 6px lift. Floating panels (search, enquiry) use `0 30px 70px -30px rgba(13,43,34,.35)`.

## 4. Components
- **Button** h-52 pill, Poppins 500 15.5px. Variants: primary (green → forest on hover), dark (forest → green), line (transparent, line-2 border → ink), white (on forest), ghost-white (translucent on forest). Sizes sm h-42, xs h-36. Optional **arrow badge**: 30px circle inside the right edge that moves 3px right and rotates −45° on hover.
- **Icon button** 44px circle, white with line-2 border.
- **Link** green Poppins 500 with an underline that grows from the left on hover.
- **Chip** h-40 (sm h-34) pill, white, line-2 border; on = forest fill, white text. Toggle chips use `aria-pressed`.
- **Tag** h-28 pill, 12.5px 600: white (default), green (For sale / For rent), mint, brass, dark (on photos).
- **Segmented** sage-2 track, pills h-38; active = white with a soft shadow.
- **Checkbox** 20px, radius 6, green when checked; the check scales in.
- **Input** h-52, radius 14, line-2 border; focus = green border + 4px mint halo.
- **Property card**: white card, 4:3 photo with "For sale" + status tag top-left and a 40px round **heart** top-right (fills green with a pop when saved), price (Poppins 23–24px, forest), address (500), suburb (ink-2), hairline, facts row with bed/bath/car/area icons.
- **Suburb tile**: photo tile with region eyebrow, suburb name and a white price tag; the large tile is dark with white text.
- **Map**: flat stylised map (pale green land #e6ece5, water #cfe0dc, parks #d5e3d2, white roads). **Pins** are white pills with the short price ("$4.85M", "$1,400/wk") and a pointer; hover/selected = forest with white text and scale 1.08.
- **Feature row**: 38px sage icon tile + label, hairline below.
- **FAQ**: question in Poppins 19px; a 40px round "+" that rotates to "×" and fills forest when open.

## 5. Voice
Calm, specific and honest. Short sentences, real numbers, no hype words ("stunning", "dream home"). Australian spelling.
