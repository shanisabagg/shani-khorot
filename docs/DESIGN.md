# Design

**Status: approved.** Preview: https://claude.ai/artifact/HTw3kQRrsmXSrLtzoMKy45 (bottom row).
Change colors, fonts or layout only after the owner approves.

## Direction
Paper and ink, like a printed festival catalogue: a warm bone background, black type, no accent color.
Formal and clean. The work carries the color.

## Colors
| Use | Value |
|---|---|
| Page background | `#ECE6DB` (bone) |
| Text, rules, buttons, footer band, description band | `#141414` (ink) |
| Secondary text (inactive menu items) | `#57524A` |
| Thin dividers | `#B9B1A3` |
| Image placeholders / empty media | `#D7CFC1` |
| Text on dark (footer, description band, home intro) | `#F4EFE6` |
| Overlay on the home video | `rgba(0, 0, 0, 0.55)` |

No blue or any other accent. Selected / current states are shown by inverting (ink background, bone text),
by a 4px ink frame, or by bold weight.

## Typography
| | English | Hebrew |
|---|---|---|
| Family | **Archivo** (Google Fonts, width axis) | **IBM Plex Sans Hebrew** |
| Headings / work titles | width 125%, weight 800, uppercase | weight 600 |
| Name on home intro | width 125%, weight 300, uppercase, letter-spacing 0.22em | weight 300, letter-spacing 0.06em |
| Body, menus, descriptions | weight 400–500 | weight 400 |

- Language button only: **JetBrains Mono**, 13–14px.
- Load: Archivo `wdth,wght@62..125,300..800`; IBM Plex Sans Hebrew `300;400;600;700`; JetBrains Mono `400`.

### Sizes
| Element | Desktop EN | Desktop HE | Phone |
|---|---|---|---|
| Home name | 64px | 68px | EN 34px / HE 48px |
| Home category line | 15px, tracking 0.08em | 17px | EN 13px / HE 17px |
| Menu items | 15px | 16px | 18px in the menu panel |
| Name in header (logo) | EN 17px, weight 800, width 125%, uppercase | HE 26px, weight 700 | HE 22px / EN 14px |
| Work title (h2) | 34px (40px × 0.85, wide uppercase) | 40px | HE 24px / EN 22px |
| Description band | 21px, line-height 1.65 | same | 17px |
| Thumbnail titles | 15px | 16px | 15px |
| Footer links | 15px | 15px | 15px |

## Layout
- Max content width 1280px, centered. Side padding 48px desktop, 20px phone.
- Header: 80px tall on section pages with a 2px ink rule under it; 96px and transparent on home.
- Viewer: 16:9, full content width (full screen width on phone). Description band directly under it,
  padding 24px 48px (phone 18px 20px).
- Strip: thumbnails 300px wide on desktop, 220px on phone, gap 16px (phone 12px); titles under them.
  Arrow buttons: 44px circles, 2px ink border.
- Dropdowns: bone background, 2px ink border, items 52px tall, uppercase, arrow at the end.
- Footer: ink band, padding 20px, links in one centered row.
- Corners: square everywhere, except the round arrow and pause buttons.

## Icons
- Simple line icons, 1.8px stroke, `currentColor`: chat bubble (WhatsApp), rounded square + circle
  (Instagram), people (Facebook), menu lines, arrows, play/pause.
- She may replace the contact icons with the official logos, downloaded from each company's
  brand-resources page into `assets/icons/`.

## Motion
- Only the home background video. Nothing animates on hover beyond color/underline.
- Under `prefers-reduced-motion: reduce`: no autoplay, no smooth scrolling.

## Focus
- 2px solid outline, 3px offset — ink on light backgrounds, `#F4EFE6` on dark ones. Never removed.
