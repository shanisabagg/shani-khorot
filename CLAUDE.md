# CLAUDE.md — Portfolio site

Read this file first, then `docs/SITE_SPEC.md`, `docs/DESIGN.md` and `docs/WORKS.md`.

## The project
A portfolio site for a film student and filmmaker, hosted on GitHub Pages.
She is looking for work in cinematography, directing, production, editing and graphic design.
Visitors (producers, directors, production and post companies, private clients) skim fast
and want to see the work.

Owner name: Shani Sabag / שני סבג
Repo: shani-khorot
 Live URL: https://shanisabagg.github.io/shani-khorot/
Approved design preview: https://claude.ai/artifact/HTw3kQRrsmXSrLtzoMKy45
(the bottom row: "Chosen: IBM Plex Sans Hebrew — desktop + phone")

## How to talk to the owner
- Always reply in Hebrew. Write all code, comments and file names in English.
- She is a beginner with code and Git. Explain technical terms in plain words, without talking down.
- Be a blunt editor: if a piece of work or text is weak, say so and give a one-sentence reason. No empty praise.
- Keep answers short when no code is needed.
- When you change code, show the complete file, with its path above it. No partial snippets.
- After each change, give numbered steps: what changed, how to commit, how to check it on phone and desktop.
- Do not push to GitHub without asking her first.

## When to ask before acting
- Missing details about her or her work: ask. Do not guess.
- Changes to navigation, layout, colors or fonts: propose, then wait for approval.
  The approved design is in `docs/DESIGN.md`; do not drift from it.
- Small technical choices (file names, spacing, variable names): decide, and state the choice in one sentence.

## Hard rules
- **Facts:** Never invent titles, credits, roles, awards, dates, clients or links. Use `[TO FILL: ...]`.
- **Order:** Show works exactly in the order listed in `docs/WORKS.md`. Never re-sort them.
- **Tech:** Plain HTML, CSS and JavaScript only. No frameworks, no build step, no npm, no paid services.
  The site must work when the files are uploaded to GitHub Pages as they are.
- **Language:** The whole site exists in Hebrew and in English. Hebrew is the default.
  One button switches every piece of text on the page — navigation, headings, titles,
  descriptions, button labels, alt text — and flips the page direction (`dir="rtl"` / `dir="ltr"`).
  It updates `lang` and `dir` on `<html>`. See `docs/SITE_SPEC.md`.
- **English text:** a close translation of the Hebrew. Do not add or drop content.
- **Copy:** as little text as possible, short and plain. No inflated language, no clichés
  ("passionate", "visual storyteller", "bringing visions to life").
- **Removed on purpose — do not add back unless she asks:** About page, CV, phone number on screen,
  "My role" labels, credits lists, previous/next links, showreel button, section links on the home page.

## Media
- Work videos are embedded from YouTube or Google Drive only.
  - YouTube: `https://www.youtube-nocookie.com/embed/VIDEO_ID`.
  - Google Drive: the file must be shared as "Anyone with the link – Viewer".
    Embed with `https://drive.google.com/file/d/FILE_ID/preview`.
- One exception: the short, silent background loop on the home page is an MP4 file in the repo
  (`assets/video/hero.mp4`, 10–20 seconds, 720p, no audio track, under 8 MB) plus a poster JPG.
- Every `<iframe>` has a descriptive `title` in the current language and `loading="lazy"`.
- Images (JPG) go in `assets/images/<work-slug>/`. PDFs go in `assets/pdf/`.
- Before adding images, remind her to compress them: max 2000px on the long side, about 300 KB;
  thumbnails 800px wide, 16:9, about 100 KB. (Free tool: squoosh.app.)
- Every image needs alt text in both languages. If you cannot see an image, ask her to describe it.

## Accessibility (check on every change)
- Responsive: check at 390px (phone) and 1280px+ (desktop) width, in Hebrew and in English.
- WCAG AA contrast for all text.
- Buttons and links at least 44×44px to tap.
- Full keyboard navigation; visible focus outline on everything focusable;
  dropdowns and the phone menu open with Enter/Space and close with Escape.
- The language button is clearly labeled (`aria-label` in the language it switches to).
- The home background video has a visible pause button. Under `prefers-reduced-motion: reduce`
  it does not autoplay; the poster image shows instead. No other motion on the site.

## Files
```
index.html                  Home: full-screen video intro
cinematography-video.html   Section page
cinematography-stills.html  Section page
directing.html              Section page
production.html             Section page
video-editing.html          Section page
graphic-design.html         Section page
css/style.css
js/i18n.js                  All interface text in Hebrew and English + the language switch
js/works-data.js            All work data, in display order
js/main.js                  Menus, section page viewer and strip
assets/video/               hero.mp4 + hero-poster.jpg
assets/images/<slug>/       Stills, design work and thumbnails
assets/icons/               Contact icons (SVG)
assets/pdf/                 PDFs, if any
docs/                       These planning documents
```
