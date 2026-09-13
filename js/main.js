/* ============ Digital Creative Group — app logic ============ */
(function () {
  'use strict';

  /* ---- Site config: EDIT THESE ---- */
  var SITE = {
    email: 'digitalcreativegroup@yahoo.com', // TODO: your real public email
  };

  var RTL = ['fa', 'ar'];
  var LANG_NAMES = { en: 'English', fa: 'فارسی', zh: '中文', ar: 'العربية' };

  /* ---- Language-independent metadata (icons / images), merged by id ---- */
  var ICONS = {
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15.5 0 18M12 3c-2.5 2.5-2.5 15.5 0 18"/>',
    spark: '<path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2zM18 14l.9 2.6L21 17.5l-2.1.9L18 21l-.9-2.6L15 17.5l2.1-.9L18 14z"/>',
    device: '<rect x="3" y="4" width="14" height="11" rx="1.5"/><path d="M2 19h16"/><rect x="16" y="9" width="6" height="11" rx="1.5"/>',
    pen: '<path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/><path d="M15 5l3 3"/>',
    diamond: '<path d="M6 3h12l3 6-9 12L3 9l3-6zM3 9h18M9 3l-3 6 6 12 6-12-3-6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 0 2 2h13"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6M20 16v-2"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="0.8" fill="currentColor"/>',
    camera: '<path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/><circle cx="12" cy="12.5" r="3.5"/>',
    cube: '<path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M12 2v20M3 7l9 5 9-5"/>'
  };
  var SERVICE_ICONS = { web: 'globe', automation: 'spark', apps: 'device', content: 'pen', brand: 'diamond', docs: 'book', research: 'chart', campaigns: 'target', media: 'camera', web3: 'cube' };
  var POINT_ICONS = ['target', 'spark', 'diamond', 'globe'];

  // Replace these image URLs and add entries as you get real projects / photos.
  var PROJECT_META = {
    p1: { category: 'web',   image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1100&q=80' },
    p2: { category: 'automation', image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1100&q=80' },
    p3: { category: 'apps',  image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1100&q=80' },
    p4: { category: 'web3',  image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?auto=format&fit=crop&w=1100&q=80' },
    p5: { category: 'media', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1100&q=80' },
    p6: { category: 'automation', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1100&q=80' }
  };
  var TEAM_IMAGES = {
    henry: 'https://i2.wp.com/ui-avatars.com/api//Henry%20Talebi/600?ssl=1',
    member2: 'https://i2.wp.com/ui-avatars.com/api//Amir%20Catanic/600?ssl=1',
    member3: 'https://i2.wp.com/ui-avatars.com/api//Yasaman%20Jahani/600?ssl=1',
    member4: 'https://i2.wp.com/ui-avatars.com/api//James%20Smith/600?ssl=1'
  };
  var FILTER_ORDER = ['all', 'web', 'automation', 'apps', 'media', 'web3'];

  /* ---- Helpers ---- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function get(obj, path) { return path.split('.').reduce(function (o, k) { return (o || {})[k]; }, obj); }
  function svg(iconKey) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[iconKey] || ICONS.spark) + '</svg>';
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  var currentLang = 'en';

  /* ---- Render dynamic sections for a language ---- */
  function render(lang) {
    var t = window.I18N[lang];

    // Stats
    $('#stats').innerHTML = t.hero.stats.map(function (s) {
      return '<div><dt class="gradient-text">' + esc(s.value) + '</dt><dd>' + esc(s.label) + '</dd></div>';
    }).join('');

    // About points
    $('#points').innerHTML = t.about.points.map(function (p, i) {
      return '<div class="point"><div class="pic">' + svg(POINT_ICONS[i] || 'spark') + '</div>' +
        '<h3>' + esc(p.title) + '</h3><p>' + esc(p.desc) + '</p></div>';
    }).join('');

    // Services
    $('#servicesGrid').innerHTML = t.services.items.map(function (it) {
      var tags = it.tags.map(function (tg) { return '<span>' + esc(tg) + '</span>'; }).join('');
      return '<article class="card"><div class="glw"></div><div class="pic">' + svg(SERVICE_ICONS[it.id]) + '</div>' +
        '<h3>' + esc(it.title) + '</h3><p>' + esc(it.desc) + '</p><div class="tags">' + tags + '</div></article>';
    }).join('');

    // Work filters
    $('#filters').innerHTML = FILTER_ORDER.map(function (f) {
      return '<button data-filter="' + f + '"' + (f === 'all' ? ' class="active"' : '') + '>' + esc(t.work.filters[f]) + '</button>';
    }).join('');

    // Work grid
    renderWork(lang, 'all');
    $$('#filters button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('#filters button').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderWork(currentLang, b.getAttribute('data-filter'));
      });
    });

    // Team
    $('#teamGrid').innerHTML = t.team.members.map(function (m, i) {
      var badge = i === 0 ? '<span class="member-badge">' + esc(t.team.founderBadge) + '</span>' : '';
      return '<div class="member' + (i === 0 ? ' lead' : '') + '">' +
        '<div class="member-photo">' + badge + '<img src="' + (TEAM_IMAGES[m.id] || '') + '" alt="' + esc(m.name) + '" loading="lazy"></div>' +
        '<div class="member-info"><h3>' + esc(m.name) + '</h3><div class="role">' + esc(m.role) + '</div>' +
        '<p class="bio">' + esc(m.bio) + '</p></div></div>';
    }).join('');

    // Contact service options
    var sel = $('#f-service');
    sel.innerHTML = '<option value="">' + esc(t.contact.form.servicePlaceholder) + '</option>' +
      t.services.items.map(function (it) { return '<option value="' + esc(it.title) + '">' + esc(it.title) + '</option>'; }).join('');

    // Footer lists
    $('#footerExplore').innerHTML = ['about', 'services', 'work', 'team', 'contact'].map(function (k) {
      return '<li><a href="#' + k + '">' + esc(t.nav[k]) + '</a></li>';
    }).join('');
    $('#footerServices').innerHTML = t.services.items.slice(0, 6).map(function (it) {
      return '<li><a href="#services">' + esc(it.title) + '</a></li>';
    }).join('');
    $('#footerRights').textContent = '© ' + new Date().getFullYear() + ' Digital Creative Group. ' + t.footer.rights;

    observeReveals();
  }

  function renderWork(lang, filter) {
    var t = window.I18N[lang];
    var html = t.work.items.filter(function (it) {
      var meta = PROJECT_META[it.id];
      return meta && (filter === 'all' || meta.category === filter);
    }).map(function (it, i) {
      var meta = PROJECT_META[it.id];
      return '<article class="work-item" style="animation-delay:' + (i * 0.05) + 's">' +
        '<div class="work-thumb"><img src="' + meta.image + '" alt="' + esc(it.title) + '" loading="lazy"></div>' +
        '<div class="work-body"><span class="work-cat">' + esc(it.category) + '</span>' +
        '<h3>' + esc(it.title) + '</h3><p>' + esc(it.desc) + '</p></div></article>';
    }).join('');
    $('#workGrid').innerHTML = html;
  }

  /* ---- Apply static [data-i18n] text + placeholders + email ---- */
  function applyStatic(lang) {
    var t = window.I18N[lang];
    $$('[data-i18n]').forEach(function (el) {
      var val = get(t, el.getAttribute('data-i18n'));
      if (val != null) el.textContent = val;
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var val = get(t, el.getAttribute('data-i18n-ph'));
      if (val != null) el.setAttribute('placeholder', val);
    });
    // hide empty hero line 2 (e.g. Chinese)
    var l2 = $('#heroLine2');
    if (l2) l2.style.display = t.hero.titleLine2 ? '' : 'none';
    // email everywhere
    $('#emailText').textContent = SITE.email;
    $('#emailCard').setAttribute('href', 'mailto:' + SITE.email);
    $('#footerEmail').textContent = SITE.email;
    $('#footerEmail').setAttribute('href', 'mailto:' + SITE.email);
  }

  /* ---- Switch language ---- */
  function setLang(lang) {
    if (!window.I18N[lang]) lang = 'en';
    currentLang = lang;
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', RTL.indexOf(lang) > -1 ? 'rtl' : 'ltr');
    $('#langCurrent').textContent = LANG_NAMES[lang];
    $$('#langMenu button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem('dcg-lang', lang); } catch (e) {}
    applyStatic(lang);
    render(lang);
  }

  /* ---- Scroll reveal ---- */
  var io;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (el) { el.classList.add('in-view'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
        });
      }, { rootMargin: '-60px' });
    }
    $$('.reveal:not(.in-view)').forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i, 6) * 0.06) + 's';
      io.observe(el);
    });
  }

  /* ---- Init ---- */
  document.addEventListener('DOMContentLoaded', function () {
    // language: saved or browser default
    var saved;
    try { saved = localStorage.getItem('dcg-lang'); } catch (e) {}
    var nav = (navigator.language || 'en').slice(0, 2);
    setLang(saved || (window.I18N[nav] ? nav : 'en'));

    // language dropdown
    var lang = $('#lang');
    $('#langBtn').addEventListener('click', function (e) {
      e.stopPropagation(); lang.classList.toggle('open');
      $('#langBtn').setAttribute('aria-expanded', lang.classList.contains('open'));
    });
    $$('#langMenu button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); lang.classList.remove('open'); });
    });
    document.addEventListener('click', function (e) { if (!lang.contains(e.target)) lang.classList.remove('open'); });

    // header scrolled + scroll progress
    var header = $('#header'), bar = $('#scrollProgress');
    function onScroll() {
      header.classList.toggle('scrolled', window.scrollY > 24);
      var h = document.documentElement;
      var p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      bar.style.transform = 'scaleX(' + p + ')';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // mobile menu
    var burger = $('#burger'), mm = $('#mobileMenu');
    burger.addEventListener('click', function () { burger.classList.toggle('open'); mm.classList.toggle('open'); });
    $$('#mobileMenu a').forEach(function (a) {
      a.addEventListener('click', function () { burger.classList.remove('open'); mm.classList.remove('open'); });
    });

    // contact form -> mailto
    $('#contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#f-name').value, email = $('#f-email').value, service = $('#f-service').value, msg = $('#f-message').value;
      var subject = encodeURIComponent('New project enquiry' + (service ? ' — ' + service : ''));
      var body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nService: ' + service + '\n\n' + msg);
      window.location.href = 'mailto:' + SITE.email + '?subject=' + subject + '&body=' + body;
      $('#formSuccess').hidden = false;
    });
  });
})();
