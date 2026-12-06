/* All interface text in Hebrew and English + the language switch.
   Work text (titles, descriptions, alt) lives in works-data.js. */
(function () {
  'use strict';

  var STR = {
    he: {
      'name': 'שני סבג',
      'pt.cinematography-video': 'צילום וידיאו',
      'pt.directing': 'בימוי עלילתי ודוקומנטרי',
      'pt.production': 'הפקה',
      'pt.video-editing': 'עריכה',
      'skip': 'דלגו לתוכן',
      'menu': 'תפריט',
      'nav.aria': 'ניווט ראשי',
      'lang.button': 'EN',
      'lang.aria': 'Switch to English',
      'cat.cinematography': 'צילום',
      'cat.directing-production': 'בימוי והפקה',
      'cat.editing-design': 'עריכה ועיצוב',
      'sec.cinematography-video': 'וידאו',
      'sec.cinematography-stills': 'סטילס',
      'sec.directing': 'בימוי',
      'sec.production': 'הפקה',
      'sec.video-editing': 'עריכת וידאו',
      'sec.graphic-design': 'עיצוב גרפי',
      'video.pause': 'השהיית הווידאו ברקע',
      'video.play': 'הפעלת הווידאו ברקע',
      'strip.aria': 'בחירת עבודה',
      'strip.prev': 'עבודות קודמות',
      'strip.next': 'עוד עבודות',
      'viewer.iframe': 'נגן וידאו: ',
      'viewer.pdf': 'פתיחת קובץ ה-PDF',
      'viewer.empty': '[TO FILL: חסרים וידאו או תמונה]',
      'strip.empty': 'עדיין אין עבודות בחלק הזה.',
      'car.label': 'עבודות',
      'car.prev': 'העבודה הקודמת',
      'car.next': 'העבודה הבאה',
      'lb.label': 'תצוגת תמונה',
      'lb.close': 'סגירה',
      'lb.prev': 'התמונה הקודמת',
      'lb.next': 'התמונה הבאה',
      'footer.aria': 'יצירת קשר',
      'contact.whatsapp': 'וואטסאפ',
      'contact.instagram': 'אינסטגרם',
      'contact.facebook': 'פייסבוק',
      'page.desc': 'תיק עבודות של שני סבג: צילום, בימוי, הפקה, עריכה ועיצוב גרפי.'
    },
    en: {
      'name': 'Shani Sabag',
      'pt.cinematography-video': 'Video Cinematography',
      'pt.directing': 'Narrative and Documentary Directing',
      'pt.production': 'Production',
      'pt.video-editing': 'Editing',
      'skip': 'Skip to content',
      'menu': 'Menu',
      'nav.aria': 'Main navigation',
      'lang.button': 'עב',
      'lang.aria': 'החלפה לעברית',
      'cat.cinematography': 'Cinematography',
      'cat.directing-production': 'Directing & Production',
      'cat.editing-design': 'Editing & Design',
      'sec.cinematography-video': 'Video',
      'sec.cinematography-stills': 'Stills',
      'sec.directing': 'Directing',
      'sec.production': 'Production',
      'sec.video-editing': 'Video Editing',
      'sec.graphic-design': 'Graphic Design',
      'video.pause': 'Pause background video',
      'video.play': 'Play background video',
      'strip.aria': 'Choose a work',
      'strip.prev': 'Earlier works',
      'strip.next': 'More works',
      'viewer.iframe': 'Video player: ',
      'viewer.pdf': 'Open the PDF file',
      'viewer.empty': '[TO FILL: video or image missing]',
      'strip.empty': 'No works in this section yet.',
      'car.label': 'Works',
      'car.prev': 'Previous work',
      'car.next': 'Next work',
      'lb.label': 'Image viewer',
      'lb.close': 'Close',
      'lb.prev': 'Previous image',
      'lb.next': 'Next image',
      'footer.aria': 'Contact',
      'contact.whatsapp': 'WhatsApp',
      'contact.instagram': 'Instagram',
      'contact.facebook': 'Facebook',
      'page.desc': 'Portfolio of Shani Sabag: cinematography, directing, production, editing and graphic design.'
    }
  };

  var lang = 'he';
  try {
    var saved = localStorage.getItem('lang');
    if (saved === 'he' || saved === 'en') lang = saved;
  } catch (e) { /* default to Hebrew */ }

  function t(key) {
    var d = STR[lang];
    if (d[key] !== undefined) return d[key];
    return STR.he[key] !== undefined ? STR.he[key] : key;
  }

  function setDocument() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  }

  function apply(root) {
    root = root || document;
    var i, nodes;
    nodes = root.querySelectorAll('[data-i18n]');
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    nodes = root.querySelectorAll('[data-i18n-aria]');
    for (i = 0; i < nodes.length; i++) nodes[i].setAttribute('aria-label', t(nodes[i].getAttribute('data-i18n-aria')));
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
    setDocument();
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  setDocument();

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-lang-toggle]')) setLang(lang === 'he' ? 'en' : 'he');
  });

  window.I18N = {
    t: t,
    apply: apply,
    setLang: setLang,
    get lang() { return lang; },
    /* pick(work, 'title') -> work.title_he or work.title_en */
    pick: function (obj, base) { return obj[base + '_' + lang] || ''; }
  };
})();
