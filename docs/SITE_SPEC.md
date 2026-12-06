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
- Section pages: name at the start (links to home) · three category buttons · contact icons · language button.
  Home: same, but no name (the name is in the intro) and the header is transparent over the video.
- Each category button opens a dropdown with its two section pages (an arrow after each).
- On a section page, the active category button reads "Category · Section" (e.g. "צילום · וידאו")
  and the current link in its dropdown is marked (`aria-current="page"`, inverted colors).
- Contact icons in the header: WhatsApp and Instagram (home also has Facebook), always kept together
  in one group that never wraps apart.
- Dropdowns: real `<button aria-expanded>`; open on click/Enter/Space; close on Escape,
  on a click outside, and when another opens. In RTL they open from the right.

## Header — phone (< 900px)
- A "תפריט / Menu" button (icon + word) at the start; on section pages it shows the current
  "Category · Section" instead of the word.
- Section pages: name (links home) and the language button at the other end.
  Home: only the menu button and the language button, over the video.
- The menu opens a full panel below the header: the three categories as headings, each with its
  two section links (current one inverted). Contact stays in the footer only.

## Home (`index.html`)
- Full-screen intro (`min-height: 100svh`): silent background video loop with a dark overlay
  (`rgba(0,0,0,0.55)`), centered:
  1. her name (h1), wide letter spacing, light weight
  2. a short thin line
  3. the three category names separated by dots (on phone: stacked)
- Pause/play button in the bottom corner of the intro.
- Nothing else between the intro and the footer.

## Section page
Top to bottom:
1. Title of the selected work (h2; the page h1 is visually hidden and names the section).
2. Viewer, full content width:
   - video sections: 16:9 YouTube/Drive iframe
   - Stills / Graphic Design: the full image (or a PDF link if the work is a PDF)
3. Description band under the viewer, styled like subtitles: black band, light text, centered.
4. Strip of thumbnails (16:9) with titles, in the set order:
   - horizontal scroll with `scroll-snap`; on desktop about 3.5 visible, on phone about 1.5
   - two small round arrow buttons (previous / more) that scroll by one thumbnail;
     dimmed at the ends; hidden when everything fits
   - in RTL the strip runs right to left and the arrows flip
   - the selected thumbnail has a 4px dark frame and bold title; others are slightly dimmed
   - clicking a thumbnail replaces the viewer, the title and the description.
     Only one iframe exists at a time. Update the URL hash (`#slug`) so a work can be linked
     directly; on load, open the work in the hash, else the first.
5. Footer.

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
