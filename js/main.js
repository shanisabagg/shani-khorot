/* Header, menus, footer, home video and the section page viewer + strip. */
(function () {
  'use strict';

  var T = I18N.t;
  var body = document.body;
  var isHome = body.classList.contains('home');
  var current = body.getAttribute('data-section') || '';

  var NAV = [
    { id: 'cinematography', sections: [
      { id: 'cinematography-video', file: 'cinematography-video.html' },
      { id: 'cinematography-stills', file: 'cinematography-stills.html' } ] },
    { id: 'directing-production', sections: [
      { id: 'directing', file: 'directing.html' },
      { id: 'production', file: 'production.html' } ] },
    { id: 'editing-design', sections: [
      { id: 'video-editing', file: 'video-editing.html' },
      { id: 'graphic-design', file: 'graphic-design.html' } ] }
  ];

  var currentCat = '';
  NAV.forEach(function (c) {
    c.sections.forEach(function (s) { if (s.id === current) currentCat = c.id; });
  });

  function svg(inner, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  var ICON = {
    whatsapp: svg('<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8L4 20z"/>'),
    instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="fill" cx="17.3" cy="6.7" r="1"/>'),
    facebook: svg('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.2"/><path d="M16 14.2c2.7.2 5 2.4 5 5.8"/>'),
    menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    chevron: svg('<path d="M6 9l6 6 6-6"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 'icon-arrow'),
    prev: svg('<path d="M14 5l-7 7 7 7"/>'),
    next: svg('<path d="M10 5l7 7-7 7"/>'),
    play: svg('<path d="M8 5l11 7-11 7z"/>', 'i-play'),
    pause: svg('<path d="M8 5v14M16 5v14"/>', 'i-pause')
  };

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Contact links ---------- */
  function contactHref(key) {
    var v = (window.SITE_CONTACT && window.SITE_CONTACT[key]) || '';
    if (key === 'whatsapp') {
      return /^\d{6,}$/.test(v) ? 'https://wa.me/' + v : '#';
    }
    return /^https?:\/\//.test(v) ? v : '#';
  }
  function contactLink(key, withLabel) {
    var href = contactHref(key);
    var ext = href !== '#' ? ' target="_blank" rel="noopener"' : '';
    var label = withLabel ? '<span data-i18n="contact.' + key + '"></span>' : '';
    var aria = withLabel ? '' : ' data-i18n-aria="contact.' + key + '"';
    return '<a href="' + href + '"' + ext + aria + '>' + ICON[key] + label + '</a>';
  }

  /* ---------- Header ---------- */
  function buildHeader() {
    var host = qs('#site-header');
    if (!host) return;
    var h = '<div class="header-inner">';
    h += '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="menu-panel">' +
         ICON.menu + '<span data-menu-label></span></button>';
    if (!isHome) h += '<a class="brand" href="index.html" data-i18n="name"></a>';

    h += '<nav class="nav-desktop" data-i18n-aria="nav.aria"><ul class="cats">';
    NAV.forEach(function (c) {
      h += '<li class="cat"><button type="button" class="cat-btn' + (c.id === currentCat ? ' is-active' : '') +
           '" aria-expanded="false" aria-controls="dd-' + c.id + '"><span data-cat-label="' + c.id + '"></span>' +
           ICON.chevron + '</button><ul class="dropdown" id="dd-' + c.id + '" hidden>';
      c.sections.forEach(function (s) {
        h += '<li><a href="' + s.file + '"' + (s.id === current ? ' aria-current="page"' : '') +
             '><span data-i18n="sec.' + s.id + '"></span>' + ICON.arrow + '</a></li>';
      });
      h += '</ul></li>';
    });
    h += '</ul></nav>';

    h += '<div class="contact-icons">' + contactLink('whatsapp') + contactLink('instagram') +
         (isHome ? contactLink('facebook') : '') + '</div>';
    h += '<button type="button" class="lang-btn" data-lang-toggle data-i18n="lang.button" data-i18n-aria="lang.aria"></button>';
    h += '</div>';

    h += '<div class="menu-panel" id="menu-panel" hidden>';
    NAV.forEach(function (c) {
      h += '<p class="mp-head" data-i18n="cat.' + c.id + '"></p><ul>';
      c.sections.forEach(function (s) {
        h += '<li><a href="' + s.file + '"' + (s.id === current ? ' aria-current="page"' : '') +
             '><span data-i18n="sec.' + s.id + '"></span>' + ICON.arrow + '</a></li>';
      });
      h += '</ul>';
    });
    h += '</div>';
    host.innerHTML = h;
  }

  function buildFooter() {
    var host = qs('#site-footer');
    if (!host) return;
    host.innerHTML = '<div class="footer-row" role="group" data-i18n-aria="footer.aria">' +
      contactLink('whatsapp', true) + contactLink('instagram', true) + contactLink('facebook', true) + '</div>';
  }

  function sectionLabel(sectionId) {
    var cat = '';
    NAV.forEach(function (c) {
      c.sections.forEach(function (s) { if (s.id === sectionId) cat = c.id; });
    });
    return T('cat.' + cat) + ' · ' + T('sec.' + sectionId);
  }

  function renderLabels() {
    qsa('[data-cat-label]').forEach(function (n) {
      var id = n.getAttribute('data-cat-label');
      n.textContent = id === currentCat ? sectionLabel(current) : T('cat.' + id);
    });
    var ml = qs('[data-menu-label]');
    if (ml) ml.textContent = current ? sectionLabel(current) : T('menu');
    var h1 = qs('#page-h1');
    if (h1) h1.textContent = sectionLabel(current);

    var title = T('name') + (current ? ' · ' + sectionLabel(current) : '');
    document.title = title;
    var d = qs('meta[name="description"]');
    if (d) d.setAttribute('content', T('page.desc'));
    var og = qs('meta[property="og:title"]');
    if (og) og.setAttribute('content', title);
  }

  /* ---------- Dropdowns and phone menu ---------- */
  function setDropdown(btn, open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
  }
  function closeDropdowns(except) {
    qsa('.cat-btn').forEach(function (b) { if (b !== except) setDropdown(b, false); });
  }
  function menuBtn() { return qs('.menu-btn'); }
  function setMenu(open) {
    var b = menuBtn(), p = qs('#menu-panel');
    if (!b || !p) return;
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    p.hidden = !open;
  }
  function closeMenu() { setMenu(false); }

  function wireMenus() {
    document.addEventListener('click', function (e) {
      var cb = e.target.closest('.cat-btn');
      if (cb) {
        var open = cb.getAttribute('aria-expanded') === 'true';
        closeDropdowns(cb);
        setDropdown(cb, !open);
        return;
      }
      if (e.target.closest('.menu-btn')) {
        setMenu(menuBtn().getAttribute('aria-expanded') !== 'true');
        return;
      }
      if (!e.target.closest('.cat')) closeDropdowns();
      if (!e.target.closest('.menu-panel')) closeMenu();

      var todo = e.target.closest('a[href="#"]');
      if (todo) e.preventDefault();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openBtn = qs('.cat-btn[aria-expanded="true"]');
      if (openBtn) { closeDropdowns(); openBtn.focus(); }
      var mb = menuBtn();
      if (mb && mb.getAttribute('aria-expanded') === 'true') { closeMenu(); mb.focus(); }
    });
    document.addEventListener('focusin', function (e) {
      if (!e.target.closest('.cat')) closeDropdowns();
      if (!e.target.closest('.site-header')) closeMenu();
    });
    var mq = window.matchMedia('(min-width: 900px)');
    var onMq = function () { closeMenu(); closeDropdowns(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);
  }

  /* ---------- Home background video ---------- */
  function initHero() {
    var vid = qs('.intro-video'), pb = qs('.pause-btn');
    if (!vid || !pb) return;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    function state(playing) {
      pb.setAttribute('data-state', playing ? 'playing' : 'paused');
      pb.setAttribute('data-i18n-aria', playing ? 'video.pause' : 'video.play');
      I18N.apply(pb.parentNode);
    }
    state(false);
    vid.addEventListener('play', function () { state(true); });
    vid.addEventListener('pause', function () { state(false); });
    if (!reduced.matches) {
      var p = vid.play();
      if (p && p.catch) p.catch(function () { state(false); });
    }
    pb.addEventListener('click', function () {
      if (vid.paused) { var q = vid.play(); if (q && q.catch) q.catch(function () {}); } else vid.pause();
    });
  }

  /* ---------- Section page ---------- */
  function parseVideo(url) {
    if (!url) return null;
    var m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtube-nocookie\.com\/embed\/)([\w-]{11})/);
    if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1];
    m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
    return null;
  }

  /* YouTube poster frame, used when a work has no thumbnail file of its own. */
  function ytThumb(url) {
    var m = (url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/))([\w-]{11})/);
    return m ? 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg' : '';
  }

  function initSection() {
    var viewer = qs('#viewer'), titleEl = qs('#work-title'), descEl = qs('#work-desc'),
        strip = qs('#strip'), prevBtn = qs('#strip-prev'), nextBtn = qs('#strip-next'),
        controls = qs('.strip-controls');
    if (!viewer) return;

    var works = (window.WORKS || []).filter(function (w) { return w.sections.indexOf(current) > -1; });
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var selected = null;
    var iframe = null, img = null;
    var gallery = [];
    var thumbs = [];
    var introEl = qs('#section-intro');

    function updateIntro() {
      var i = (window.SECTION_INTRO || {})[current];
      introEl.textContent = i ? i[I18N.lang] : '';
      introEl.hidden = !i;
    }
    updateIntro();

    if (!works.length) {
      titleEl.hidden = viewer.hidden = descEl.hidden = true;
      controls.hidden = true;
      var note = document.createElement('p');
      note.className = 'empty-note';
      note.setAttribute('data-i18n', 'strip.empty');
      strip.parentNode.insertBefore(note, strip);
      strip.hidden = true;
      I18N.apply(note.parentNode);
      return;
    }

    function mediaPath(w, file) { return 'assets/images/' + w.slug + '/' + file; }

    function buildViewer(w) {
      viewer.textContent = '';
      iframe = img = null;
      gallery = [];
      var src = parseVideo(w.video);
      if (src) {
        viewer.className = 'viewer viewer-video';
        iframe = document.createElement('iframe');
        iframe.src = src;
        iframe.loading = 'lazy';
        iframe.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        viewer.appendChild(iframe);
        return;
      }
      if (w.images && w.images.length) {
        viewer.className = 'viewer viewer-gallery';
        var ul = document.createElement('ul');
        ul.className = 'gallery';
        w.images.forEach(function (it) {
          var li = document.createElement('li');
          var ar = it.w / it.h;
          li.style.flexGrow = String(Math.round(ar * 100));
          li.style.flexBasis = 'calc(var(--gallery-row) * ' + ar.toFixed(4) + ')';
          var fig = document.createElement('figure');
          var im = document.createElement('img');
          im.src = mediaPath(w, it.file);
          im.width = it.w; im.height = it.h;
          im.loading = 'lazy';
          fig.appendChild(im);
          var cap = null;
          if (it.caption_he) {
            cap = document.createElement('figcaption');
            fig.appendChild(cap);
          }
          li.appendChild(fig);
          ul.appendChild(li);
          gallery.push({ item: it, img: im, cap: cap });
        });
        viewer.appendChild(ul);
        return;
      }
      if (w.image) {
        viewer.className = 'viewer viewer-image';
        img = document.createElement('img');
        img.src = mediaPath(w, w.image);
        viewer.appendChild(img);
      } else {
        viewer.className = 'viewer viewer-empty';
        if (!w.pdf) {
          var msg = document.createElement('span');
          msg.setAttribute('data-i18n', 'viewer.empty');
          viewer.appendChild(msg);
        }
      }
      if (w.pdf) {
        var a = document.createElement('a');
        a.className = 'pdf-link';
        a.href = 'assets/pdf/' + w.pdf;
        a.target = '_blank';
        a.rel = 'noopener';
        a.setAttribute('data-i18n', 'viewer.pdf');
        viewer.appendChild(a);
      }
      I18N.apply(viewer);
    }

    function updateText() {
      if (!selected) return;
      var title = I18N.pick(selected, 'title');
      titleEl.textContent = title;
      var desc = I18N.pick(selected, 'description');
      descEl.textContent = desc;
      descEl.hidden = !desc;
      if (iframe) iframe.title = T('viewer.iframe') + title;
      if (img) img.alt = I18N.pick(selected, 'alt');
      gallery.forEach(function (g) {
        g.img.alt = I18N.pick(g.item, 'alt');
        if (g.cap) g.cap.textContent = I18N.pick(g.item, 'caption');
      });
      thumbs.forEach(function (t) {
        t.title.textContent = I18N.pick(t.work, 'title');
        if (t.img) t.img.alt = I18N.pick(t.work, 'alt');
      });
      strip.setAttribute('aria-label', T('strip.aria'));
    }

    function select(w, updateHash) {
      if (selected === w) return;
      selected = w;
      buildViewer(w);
      thumbs.forEach(function (t) {
        t.btn.setAttribute('aria-current', t.work === w ? 'true' : 'false');
      });
      updateText();
      if (updateHash && window.history && history.replaceState) {
        history.replaceState(null, '', '#' + w.slug);
      }
    }

    function revealThumb(w) {
      thumbs.forEach(function (t) {
        if (t.work !== w) return;
        var r = t.btn.getBoundingClientRect(), s = strip.getBoundingClientRect();
        if (r.right > s.right) strip.scrollBy({ left: r.right - s.right, behavior: 'auto' });
        else if (r.left < s.left) strip.scrollBy({ left: r.left - s.left, behavior: 'auto' });
      });
    }

    works.forEach(function (w) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'thumb';
      var box = document.createElement('span');
      box.className = 'thumb-img';
      box.style.display = 'block';
      var im = null;
      var thumbSrc = w.thumbnail ? mediaPath(w, w.thumbnail) : ytThumb(w.video);
      if (thumbSrc) {
        im = document.createElement('img');
        im.src = thumbSrc;
        im.width = 800; im.height = 450;
        im.loading = 'lazy';
        box.appendChild(im);
      }
      var ttl = document.createElement('span');
      ttl.className = 'thumb-title';
      btn.appendChild(box);
      btn.appendChild(ttl);
      li.appendChild(btn);
      strip.appendChild(li);
      thumbs.push({ work: w, btn: btn, img: im, title: ttl });
      btn.addEventListener('click', function () { select(w, true); });
    });

    /* Arrows */
    function step() {
      var first = strip.querySelector('li');
      var gap = parseFloat(getComputedStyle(strip).columnGap) || 0;
      return (first ? first.offsetWidth : 300) + gap;
    }
    function scrollByDir(dir) {
      var rtl = document.documentElement.dir === 'rtl';
      strip.scrollBy({ left: dir * (rtl ? -1 : 1) * step(), behavior: reduced.matches ? 'auto' : 'smooth' });
    }
    function updateArrows() {
      var fits = strip.scrollWidth <= strip.clientWidth + 1;
      controls.style.visibility = fits ? 'hidden' : 'visible';
      var pos = Math.abs(strip.scrollLeft);
      prevBtn.disabled = pos <= 1;
      nextBtn.disabled = pos + strip.clientWidth >= strip.scrollWidth - 1;
    }
    prevBtn.addEventListener('click', function () { scrollByDir(-1); });
    nextBtn.addEventListener('click', function () { scrollByDir(1); });
    strip.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);

    function fromHash() {
      var slug = '';
      try { slug = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* ignore */ }
      for (var i = 0; i < works.length; i++) if (works[i].slug === slug) return works[i];
      return works[0];
    }
    window.addEventListener('hashchange', function () { var w = fromHash(); select(w, false); revealThumb(w); });
    document.addEventListener('langchange', function () { updateText(); updateIntro(); updateArrows(); });

    if (works.length === 1) qs('.strip-area').hidden = true;

    var first = fromHash();
    select(first, false);
    revealThumb(first);
    updateArrows();
  }

  /* ---------- Start ---------- */
  buildHeader();
  buildFooter();
  I18N.apply();
  renderLabels();
  document.addEventListener('langchange', renderLabels);
  wireMenus();
  initHero();
  initSection();
})();
