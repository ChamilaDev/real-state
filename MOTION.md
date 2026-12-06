# Laurel & Vale motion spec

Motion should feel expensive: slow to land, never bouncy (except the small heart pop). Use `easeOutExpo` (0.2, 0.8, 0.2, 1) for almost everything.
**Only animate transform, opacity and clip-path.** Everything turns off under `prefers-reduced-motion` (content simply visible).
Variants live in `design-system/motion.ts`.

## On load (page heroes)
| Element | Animation | Timing |
|---|---|---|
| Eyebrow | fade in | 1s, 0.2s delay |
| H1 words (`SplitHeadline`) | rise from 40% below inside an overflow-hidden line | 1s each, 100ms stagger |
| Home hero photo | slow zoom out (Ken Burns), scale 1.12 → 1 | 18s ease-out, once |
| Home search panel | rises 28px + fades | 1s at 0.6s |
| Lead paragraph / stats beside the H1 | rise 28px + fade | 1s at 0.4–0.6s |
| Feature photos (property gallery, project spotlight, About hero) | clip-path reveal from top to bottom | 1.4s, ease (0.7, 0, 0.2, 1) |

## On scroll (`Reveal`, viewport once, 25% visible)
| Element | Animation |
|---|---|
| Section heading blocks | rise 28px + fade, 1s |
| Stats row (Home, Projects) | stagger 100ms; numbers count up with `Counter` over 1.6s |
| Card grids (featured, listings, projects, agents, journal) | stagger 60–80ms, each rises 28px |
| About timeline | four columns stagger 100ms |
| Photos in tiles | clip-path reveal when first in view |

## Continuous
| Element | Animation |
|---|---|
| Suburb marquee (Home) | CSS translateX loop, 40s, two copies, edge fade mask, pauses on hover |
| "Sales progress" card on the project image | float ±10px, 6s ease-in-out |

## Hover and press
| Element | Animation |
|---|---|
| Buttons | background colour 250ms; arrow badge moves 3px right and rotates −45° (350ms) |
| Text links | underline grows left → right (350ms) |
| Property / project / agent cards | lift 6px + soft shadow (450ms); the photo inside zooms to 1.06 (1.4s) |
| Suburb and journal tiles | photo zoom to 1.06 |
| Heart (save) | fills green and pops (scale 0.6 → 1, 450ms, slight overshoot) |
| Map pins | scale 1.08 and turn forest |
| Gallery thumbnails | opacity 0.86 → 1 |
| FAQ "+" | rotates 45° and fills forest (350ms); answer fades in and height animates with `AnimatePresence` |

## Interaction motion
| Interaction | Animation |
|---|---|
| Filter change | results grid uses `layout` + `AnimatePresence`: removed cards fade/scale out, new cards rise in with 60ms stagger; the "N homes found" number cross-fades |
| Grid ↔ Map toggle | cross-fade 300ms |
| Selecting a map pin | preview card slides up 16px + fades in |
| Gallery photo change | cross-fade 600ms between photos |
| Repayment calculator | the monthly figure counts to its new value over 500ms |
| Form sent | form fades out; success block rises in; check icon pops |
| Mobile filter Sheet | slides up from the bottom, 400ms, with a scrim fade |
| Page change | content fades and rises 24px (`pageEnter`) |
