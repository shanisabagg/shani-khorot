# Site spec

Approved preview: https://claude.ai/artifact/HTw3kQRrsmXSrLtzoMKy45 — bottom row
(desktop home, desktop section page, phone home, phone section page). Build to match it.

## Pages
Seven pages. Three categories, each split into two section pages:

| Category (he / en) | Section page (he / en) | File |
|---|---|---|
| צילום / Cinematography | וידאו / Video | `cinematography-video.html` |
| | סטילס / Stills | `cinematography-stills.html` |
| בימוי והפקה / Directing & Production | בימוי / Directing | `directing.html` |
| | הפקה / Production | `production.html` |
| עריכה ועיצוב / Editing & Design | עריכת וידאו / Video Editing | `video-editing.html` |
| | עיצוב גרפי / Graphic Design | `graphic-design.html` |

Plus `index.html` (home). No project pages, no About page, no CV.

The six section pages share one layout. Each is a small HTML file that names its section;
`js/main.js` fills it from `js/works-data.js`.

## Header — desktop (≥ 900px)
- Section pages: name at the start (links to `index.html`; bold, larger, it is the logo) · three category buttons · contact icons · language button.
  Home: same, but no name (the name is in the intro) and the header is transparent over the video.
- Each category button opens a dropdown with its two section pages (an arrow after each).
- On a section page, the active category button reads "Category · Section" (e.g. "צילום · וידאו")
  and the current link in its dropdown is marked (`aria-current="page"`, inverted colors).
- Contact icons in the header: WhatsApp, Instagram and Facebook, always kept together
  in one group that never wraps apart.
- The header is sticky (`position: sticky; top: 0`; on home `fixed`), so the icons are always on screen.
- Dropdowns: real `<button aria-expanded>`; open on click/Enter/Space; close on Escape,
  on a click outside, and when another opens. In RTL they open from the right.

## Header — phone (< 900px)
- A "תפריט / Menu" button (icon + word) at the start; on section pages it shows the current
  "Category · Section" instead of the word.
- Section pages: name (links home) and the language button at the other end.
  Home: only the menu button and the language button, over the video.
- The menu opens a full panel below the header: the three categories as headings, each with its
  two section links (current one inverted). Contact is not in the header on phone: a slim fixed bar at the bottom of the screen (56px, ink, three 56×56 icons, `.contact-bar`) keeps WhatsApp, Instagram and Facebook one tap away on every page, plus the normal footer.

## Home (`index.html`)
- Full-screen intro (`min-height: 100svh`): silent background video loop with a dark overlay
  (`rgba(0,0,0,0.55)`), centered:
  1. her name (h1), wide letter spacing, light weight
  2. a short thin line
  3. the three category names separated by dots (on phone: stacked)
- Pause/play button in the bottom corner of the intro.
- Nothing else between the intro and the footer.

## Section page
`<body data-layout="...">` picks one of three layouts.
The page h1 is visible on the four pages that have a page title (set in `js/i18n.js`, keys `pt.<section>`):
Video Cinematography (צילום וידיאו), Narrative and Documentary Directing (בימוי עלילתי ודוקומנטרי),
Production (הפקה), Editing (עריכה). On Stills and Graphic Design the h1 is visually hidden and the
work title (h2) is the visible heading.

### Carousel (`cinematography-video`, `directing`, `video-editing`)
- One work at a time: title (h2), 16:9 player, description band (black, light text, centered).
  Only one iframe exists at a time. A work with only an image (Sparks) shows the image inside the
  same 16:9 frame, uncropped (`object-fit: contain`), and opens the lightbox.
- Below: round previous / next buttons with the counter (`2 / 6`, updates on every change) and one dot per work between them (the dots are hidden on phone, the counter stays). It wraps around
  (after the last work comes the first, and the reverse). No slide animation.
  In RTL the first work and the previous button are on the right, and the arrows flip.
  Left/Right arrow keys work when focus is inside the carousel (physical direction).
- Fits the screen: the carousel is `100dvh` minus the header and the page title tall, and `js/main.js`
  (`fit()`) sizes the player so title + player + description + controls are all visible
  without scrolling (player at most 1100px wide, at least 260px). Title and description keep up to
  680px width even when the player is narrower. On phone the player is full width.
- The dots are labelled with the work titles; the selected one is filled (`aria-current`).
- `#slug` in the URL opens that work; the hash is updated on every change.

### Stacked (`production`)
All works one under the other, no arrows or tabs. Each: title, then the description as plain text
(no band; a part written as `**like this**` in the data is shown bold, used for the award line), then the gallery. A section intro line (`SECTION_INTRO` in `works-data.js`) sits above the
first title. `#slug` scrolls to that work.

### Single (`cinematography-stills`, `graphic-design`)
Title, then the section intro text (if any) directly under it, then the gallery.

### Galleries and lightbox (all image works)
- A gallery (`images` in the data) is rows of images that keep their own proportions (no cropping,
  portrait and landscape mixed), in the listed order. An image can have a caption (e.g. a photo credit)
  shown under it.
- Every image opens in a full-screen lightbox on click/Enter. It steps through all images of the same
  work with previous/next buttons and the arrow keys (physical direction: in RTL the left arrow goes to
  the next image), shows the caption, and shows a counter at the top center (never next to the close
  button, which is in the top corner). Closes with Escape, the close button or a click on the
  backdrop. Focus is trapped inside and returns to the image that was opened.
- PDF works: a link to the PDF.

## Footer (every page)
- Black band, one compact centered row: WhatsApp, Instagram, Facebook — small icon + label each,
  44px tap height. No phone number on screen.
- WhatsApp link: `https://wa.me/[TO FILL: number in international format, digits only]`
- Instagram: [TO FILL: URL]
- Facebook: [TO FILL: URL]

## Language switch
- Every text on the site exists in Hebrew and English: interface text in `js/i18n.js`,
  work text in `js/works-data.js` (`title_he/title_en`, `description_he/description_en`, `alt_he/alt_en`).
- Default Hebrew. The button shows "EN" in Hebrew mode and "עב" in English mode.
- On switch: set `<html lang>` and `<html dir>`, replace all text, update iframe titles and alt text,
  swap the font (see DESIGN.md), keep the selected work and scroll position.
- Remember the choice in `localStorage` (wrapped in try/catch; on failure, default to Hebrew).

## Data
- `js/works-data.js`: one array, in display order, loaded with a plain `<script>` tag (not `fetch`),
  so the site also works when opened locally.
- `docs/WORKS.md` is the human-readable source. When she updates it, update `works-data.js` to match.
- A work can appear in more than one section (`sections` is a list).

## Performance
- No libraries. One CSS file and three small JS files.
- Thumbnails `loading="lazy"` with `width` and `height` set.
- Fonts from Google Fonts with `display=swap`; only the weights listed in DESIGN.md.

## Meta
- Each page: `<title>` and `<meta name="description">` (Hebrew), Open Graph title and image.
- Favicon: [TO FILL: does she have a logo or mark?]
