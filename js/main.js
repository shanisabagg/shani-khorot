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
    pause: svg('<path d="M8 5v14M16 5v14"/>', 'i-pause'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>')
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
         contactLink('facebook') + '</div>';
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

    /* Phone only: slim fixed bar so contact is always one tap away (CSS hides it on desktop). */
    var bar = document.createElement('nav');
    bar.className = 'contact-bar';
    bar.setAttribute('data-i18n-aria', 'footer.aria');
    bar.innerHTML = contactLink('whatsapp') + contactLink('instagram') + contactLink('facebook');
    document.body.appendChild(bar);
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
    if (h1) {
      var pt = T('pt.' + current);
      h1.textContent = pt !== 'pt.' + current ? pt : sectionLabel(current);
    }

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

  /* ---------- Lightbox (full-screen image viewer) ---------- */
  var LB = (function () {
    var root, imgEl, capEl, countEl, closeB, prevB, nextB;
    var items = [], idx = 0, opener = null;

    function build() {
      root = document.createElement('div');
      root.className = 'lightbox';
      root.hidden = true;
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'true');
      root.setAttribute('data-i18n-aria', 'lb.label');
      root.innerHTML =
        '<div class="lb-stage"><img class="lb-img" alt=""><p class="lb-cap"></p></div>' +
        '<p class="lb-count" aria-live="polite"><span dir="ltr"></span></p>' +
        '<button type="button" class="lb-btn lb-close" data-i18n-aria="lb.close">' + ICON.close + '</button>' +
        '<button type="button" class="lb-btn lb-prev" data-i18n-aria="lb.prev">' + ICON.prev + '</button>' +
        '<button type="button" class="lb-btn lb-next" data-i18n-aria="lb.next">' + ICON.next + '</button>';
      document.body.appendChild(root);
      imgEl = qs('.lb-img', root); capEl = qs('.lb-cap', root); countEl = qs('.lb-count span', root);
      closeB = qs('.lb-close', root); prevB = qs('.lb-prev', root); nextB = qs('.lb-next', root);
      closeB.addEventListener('click', close);
      prevB.addEventListener('click', function () { go(-1); });
      nextB.addEventListener('click', function () { go(1); });
      root.addEventListener('click', function (e) {
        if (e.target === root || e.target.classList.contains('lb-stage')) close();
      });
      document.addEventListener('keydown', onKey);
      document.addEventListener('langchange', function () { if (!root.hidden) render(); });
      I18N.apply(root);
    }

    function render() {
      var it = items[idx];
      imgEl.src = it.src;
      imgEl.alt = I18N.pick(it.data, 'alt');
      var cap = I18N.pick(it.data, 'caption');
      capEl.textContent = cap;
      capEl.hidden = !cap;
      var many = items.length > 1;
      countEl.textContent = many ? (idx + 1) + ' / ' + items.length : '';
      prevB.hidden = nextB.hidden = !many;
    }

    function go(step) {
      if (items.length < 2) return;
      idx = (idx + step + items.length) % items.length;
      render();
    }

    function open(list, index, trigger) {
      if (!root) build();
      items = list; idx = index; opener = trigger || null;
      render();
      root.hidden = false;
      document.body.style.overflow = 'hidden';
      closeB.focus();
    }

    function close() {
      if (!root || root.hidden) return;
      root.hidden = true;
      document.body.style.overflow = '';
      if (opener && document.body.contains(opener)) opener.focus();
    }

    function onKey(e) {
      if (root.hidden) return;
      var rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(rtl ? -1 : 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(rtl ? 1 : -1); }
      else if (e.key === 'Tab') {
        var f = [closeB, prevB, nextB].filter(function (b) { return !b.hidden; });
        var i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    }

    return { open: open };
  })();

  /* ---------- Section page ---------- */
  function parseVideo(url) {
    if (!url) return null;
    var m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtube-nocookie\.com\/embed\/)([\w-]{11})/);
    if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1];
    m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
    return null;
  }

  /* Text with **bold** parts, built with text nodes (no innerHTML). */
  function setRich(el, text) {
    el.textContent = '';
    text.split('**').forEach(function (part, i) {
      if (!part) return;
      if (i % 2) {
        var b = document.createElement('strong');
        b.textContent = part;
        el.appendChild(b);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function mediaPath(w, file) { return 'assets/images/' + w.slug + '/' + file; }

  /* Fills `viewerEl` with a work's video, gallery, single image or PDF link.
     Returns { isVideo, update() }; update() refreshes text after a language switch. */
  function buildMedia(w, viewerEl) {
    viewerEl.textContent = '';
    var iframe = null, img = null, gallery = [];
    var src = parseVideo(w.video);

    /* Images that can open in the lightbox */
    var list = [];
    if (w.images && w.images.length) {
      w.images.forEach(function (it) { list.push({ src: mediaPath(w, it.file), data: it }); });
    } else if (w.image) {
      list.push({ src: mediaPath(w, w.image), data: { alt_he: w.alt_he, alt_en: w.alt_en } });
    }

    function zoomButton(index, im) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'zoom-btn';
      b.setAttribute('aria-haspopup', 'dialog');
      b.appendChild(im);
      b.addEventListener('click', function () { LB.open(list, index, b); });
      return b;
    }

    if (src) {
      viewerEl.className = 'viewer viewer-video';
      iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      viewerEl.appendChild(iframe);
    } else if (w.images && w.images.length) {
      viewerEl.className = 'viewer viewer-gallery';
      var ul = document.createElement('ul');
      ul.className = 'gallery';
      w.images.forEach(function (it, i) {
        var li = document.createElement('li');
        var ar = it.w / it.h;
        li.style.flexGrow = String(Math.round(ar * 100));
        li.style.flexBasis = 'calc(var(--gallery-row) * ' + ar.toFixed(4) + ')';
        var fig = document.createElement('figure');
        var im = document.createElement('img');
        im.src = list[i].src;
        im.width = it.w; im.height = it.h;
        im.loading = 'lazy';
        fig.appendChild(zoomButton(i, im));
        var cap = null;
        if (it.caption_he) {
          cap = document.createElement('figcaption');
          fig.appendChild(cap);
        }
        li.appendChild(fig);
        ul.appendChild(li);
        gallery.push({ item: it, img: im, cap: cap });
      });
      viewerEl.appendChild(ul);
    } else {
      if (w.image) {
        viewerEl.className = 'viewer viewer-image';
        img = document.createElement('img');
        img.src = list[0].src;
        viewerEl.appendChild(zoomButton(0, img));
      } else {
        viewerEl.className = 'viewer viewer-empty';
        if (!w.pdf) {
          var msg = document.createElement('span');
          msg.setAttribute('data-i18n', 'viewer.empty');
          viewerEl.appendChild(msg);
        }
      }
      if (w.pdf) {
        var a = document.createElement('a');
        a.className = 'pdf-link';
        a.href = 'assets/pdf/' + w.pdf;
        a.target = '_blank';
        a.rel = 'noopener';
        a.setAttribute('data-i18n', 'viewer.pdf');
        viewerEl.appendChild(a);
      }
      I18N.apply(viewerEl);
    }

    return {
      isVideo: !!src,
      update: function () {
        if (iframe) iframe.title = T('viewer.iframe') + I18N.pick(w, 'title');
        if (img) img.alt = I18N.pick(w, 'alt');
        gallery.forEach(function (g) {
          g.img.alt = I18N.pick(g.item, 'alt');
          if (g.cap) g.cap.textContent = I18N.pick(g.item, 'caption');
        });
      }
    };
  }

  function initSection() {
    var stage = qs('#stage');
    if (!stage) return;
    var titleEl = qs('#work-title'), introEl = qs('#section-intro'), viewer = qs('#viewer'),
        descEl = qs('#work-desc'), stack = qs('#stack');

    var works = (window.WORKS || []).filter(function (w) { return w.sections.indexOf(current) > -1; });
    var layout = body.getAttribute('data-layout') || 'single';

    function updateIntro() {
      var i = (window.SECTION_INTRO || {})[current];
      introEl.textContent = i ? i[I18N.lang] : '';
      introEl.hidden = !i;
    }
    updateIntro();
    document.addEventListener('langchange', updateIntro);

    if (!works.length) {
      stage.hidden = true;
      var note = document.createElement('p');
      note.className = 'empty-note';
      note.setAttribute('data-i18n', 'strip.empty');
      stack.parentNode.insertBefore(note, stack);
      I18N.apply(note.parentNode);
      return;
    }

    function hashWork() {
      var slug = '';
      try { slug = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* ignore */ }
      for (var i = 0; i < works.length; i++) if (works[i].slug === slug) return i;
      return 0;
    }

    /* ----- Stacked: every work one under the other (Production) ----- */
    if (layout === 'stacked') {
      stage.hidden = true;
      stack.parentNode.insertBefore(introEl, stack);
      var refreshers = works.map(function (w) {
        var sec = document.createElement('section');
        sec.className = 'work-block';
        sec.id = w.slug;
        var h = document.createElement('h2');
        h.className = 'work-title';
        h.id = 'title-' + w.slug;
        sec.setAttribute('aria-labelledby', h.id);
        var p = document.createElement('p');
        p.className = 'work-desc';
        var v = document.createElement('div');
        sec.appendChild(h); sec.appendChild(p); sec.appendChild(v);
        stack.appendChild(sec);
        var media = buildMedia(w, v);
        function refresh() {
          h.textContent = I18N.pick(w, 'title');
          var desc = I18N.pick(w, 'description');
          setRich(p, desc);
          p.hidden = !desc;
          media.update();
        }
        refresh();
        return refresh;
      });
      document.addEventListener('langchange', function () { refreshers.forEach(function (f) { f(); }); });
      var target = null;
      try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* ignore */ }
      if (target) target.scrollIntoView();
      return;
    }

    /* ----- Single work (Stills, Graphic Design) ----- */
    if (layout !== 'carousel') {
      var one = works[0];
      var m1 = buildMedia(one, viewer);
      function refreshOne() {
        titleEl.textContent = I18N.pick(one, 'title');
        var d = I18N.pick(one, 'description');
        setRich(descEl, d);
        descEl.hidden = !d;
        m1.update();
      }
      refreshOne();
      document.addEventListener('langchange', refreshOne);
      return;
    }

    /* ----- Carousel: one work at a time, wraps around, sized to fit the screen ----- */
    stage.hidden = true;
    var car = document.createElement('section');
    car.className = 'carousel';
    car.setAttribute('aria-roledescription', 'carousel');
    car.setAttribute('data-i18n-aria', 'car.label');
    car.innerHTML =
      '<div class="slide"><h2 class="work-title"></h2><div class="viewer"></div><div class="desc-band"></div></div>' +
      '<div class="car-controls">' +
      '<button type="button" class="car-btn car-prev" data-i18n-aria="car.prev">' + ICON.prev + '</button>' +
      '<p class="car-count" aria-live="polite"><span dir="ltr"></span></p>' +
      '<ul class="dots"></ul>' +
      '<button type="button" class="car-btn car-next" data-i18n-aria="car.next">' + ICON.next + '</button></div>';
    stack.appendChild(car);

    var slide = qs('.slide', car), cCount = qs('.car-count span', car), cTitle = qs('.work-title', car), cView = qs('.viewer', car),
        cDesc = qs('.desc-band', car), controls = qs('.car-controls', car), dotsEl = qs('.dots', car);
    var idx = -1, media = null, dots = [];

    works.forEach(function (w, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.innerHTML = '<span></span>';
      b.addEventListener('click', function () { show(i, true); });
      li.appendChild(b);
      dotsEl.appendChild(li);
      dots.push(b);
    });
    I18N.apply(car);

    /* Largest player that still leaves room for counter, title, description and controls on
       screen. Title and description keep a comfortable width (up to 680px) even when the
       player has to be smaller than that. */
    function fit() {
      var maxW = Math.min(car.clientWidth, 1100);
      var textW = Math.min(maxW, 680);
      var room = car.clientHeight - 24 - controls.offsetHeight - 16;
      var w = maxW, sw = maxW;
      for (var i = 0; i < 4; i++) {
        slide.style.width = sw + 'px';
        cView.style.width = w + 'px';
        var chrome = slide.offsetHeight - cView.offsetHeight;
        var nw = Math.max(260, Math.min(maxW, (room - chrome) * 16 / 9));
        var nsw = Math.max(nw, textW);
        if (Math.abs(nw - w) < 2 && Math.abs(nsw - sw) < 2) break;
        w = nw; sw = nsw;
      }
      slide.style.width = sw + 'px';
      cView.style.width = w + 'px';
    }

    function text() {
      var w = works[idx];
      cTitle.textContent = I18N.pick(w, 'title');
      var d = I18N.pick(w, 'description');
      setRich(cDesc, d);
      cDesc.hidden = !d;
      cCount.textContent = (idx + 1) + ' / ' + works.length;
      media.update();
      dots.forEach(function (b, i) {
        b.setAttribute('aria-label', I18N.pick(works[i], 'title'));
      });
    }

    function show(i, updateHash) {
      idx = (i + works.length) % works.length;
      var w = works[idx];
      media = buildMedia(w, cView);
      dots.forEach(function (b, k) { b.setAttribute('aria-current', k === idx ? 'true' : 'false'); });
      text();
      fit();
      if (updateHash && window.history && history.replaceState) history.replaceState(null, '', '#' + w.slug);
    }

    qs('.car-prev', car).addEventListener('click', function () { show(idx - 1, true); });
    qs('.car-next', car).addEventListener('click', function () { show(idx + 1, true); });
    car.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var rtl = document.documentElement.dir === 'rtl';
      var forward = (e.key === 'ArrowRight') !== rtl;
      show(idx + (forward ? 1 : -1), true);
    });
    window.addEventListener('hashchange', function () { show(hashWork(), false); });
    window.addEventListener('resize', fit);
    document.addEventListener('langchange', function () { text(); fit(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

    show(hashWork(), false);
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
