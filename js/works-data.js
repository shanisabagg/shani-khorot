/* All work data, in display order. Source of truth for people: docs/WORKS.md.
   Order of this list = order on the site (within each section). Never re-sort.

   Fields:
     slug         short id, lowercase, dashes (used in the URL hash: page.html#slug)
     sections     one or more of: cinematography-video, cinematography-stills, directing,
                  production, video-editing, graphic-design
     video        YouTube or Google Drive link, or ""
     image        file name inside assets/images/<slug>/ (stills, design), or ""
     pdf          file name inside assets/pdf/, or ""
     thumbnail    file name inside assets/images/<slug>/ (16:9, 800px wide), or ""
     alt_he/en    what the image shows (stills and design work)
*/

window.SITE_CONTACT = {
  whatsapp: '[TO FILL: number in international format, digits only]',
  instagram: '[TO FILL: URL]',
  facebook: '[TO FILL: URL]'
};

window.WORKS = [
  /* PLACEHOLDER — replace with the real works from docs/WORKS.md. */
  {
    slug: 'to-fill',
    sections: [
      'cinematography-video', 'cinematography-stills', 'directing',
      'production', 'video-editing', 'graphic-design'
    ],
    title_he: '[TO FILL: שם העבודה]',
    title_en: '[TO FILL: work title]',
    video: '',
    image: '',
    pdf: '',
    thumbnail: '',
    alt_he: '',
    alt_en: '',
    description_he: '[TO FILL: משפט או שניים על מה שעשיתי בעבודה]',
    description_en: '[TO FILL: one or two sentences on what I did in the work]'
  }
];
