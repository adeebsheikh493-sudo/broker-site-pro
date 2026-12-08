/* app.js - boot: brand, static sections from config, language toggle, openers, JSON-LD. */
(function (root) {
  'use strict';
  var S = root.SITE, U = root.SiteUtils, I = root.I18n, F = root.Forms, W = root.Widgets, L = root.Listings, esc = F.esc;
  function $(id) { return document.getElementById(id); }

  var ICONS = {
    hospital: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
    plane: '<path d="M21 15l-8-4V5a1 1 0 00-2 0v6l-8 4v2l8-2v4l-2 1.500V22l3-.7 3 .7v-1.500L13 19v-4l8 2z"/>',
    train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/>',
    fort: '<path d="M3 21V9l2-1V5l2 1 2-1v3h6V5l2 1 2-1v3l2 1v12z"/><path d="M10 21v-5a2 2 0 014 0v5"/>',
    palace: '<path d="M4 21h16M6 21V11M18 21V11M12 21V9M3 11h18M12 3c2 2 3 4 3 6H9c0-2 1-4 3-6z"/>',
    school: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || ICONS.bag) + '</svg>'; }
  var tr = function (v) { return I.tr(v); };

  function applyBrand() {
    var rs = document.documentElement.style;
    if (S.colors) {
      if (S.colors.primary) rs.setProperty('--primary', S.colors.primary);
      if (S.colors.accent) rs.setProperty('--accent', S.colors.accent);
      var tc = document.querySelector('meta[name="theme-color"]');
      if (tc && S.colors.primary) tc.setAttribute('content', S.colors.primary);
    }
    $('logoInitials').textContent = S.logoInitials;
    $('brandName').textContent = S.brandName;
    var tel = 'tel:+' + String(S.phone).replace(/\D/g, '');
    $('callBtn').href = tel; $('sbCall').href = tel;
    $('callTxt').textContent = '+' + String(S.phone).replace(/^(\d{2})(\d{5})(\d{5})$/, '$1 $2 $3');
    var wa = F.waLink('Hi ' + S.brandName + ', I found your website and want to know more about homes in ' + S.city + '.');
    $('sbWa').href = wa; $('finalWa').href = wa;
    $('heroImg').src = S.hero.image; $('heroImg').alt = S.hero.imageAlt || '';
    $('locImg').src = S.location.image; $('locImg').alt = S.location.imageAlt || '';
    $('mapFrame').src = 'https://www.google.com/maps?q=' + encodeURIComponent(S.mapsQuery) + '&output=embed';
    if (S.demo) $('demoBadge').hidden = false;
  }

  // Everything that contains translatable config copy. Safe to call again on language change.
  function renderStatic() {
    var h = S.hero, lang = I.lang(), min = L.minBuy();
    $('heroEyebrow').textContent = tr(h.eyebrow);
    $('heroTitle').textContent = tr(h.headline);
    $('heroFrom').textContent = (min ? U.formatPrice(min, 'buy', lang) : '') + '*';
    $('heroCity').textContent = S.city;
    $('heroNote').textContent = tr(h.note);
    var u = tr(S.urgency); $('urgency').textContent = u; $('urgency').hidden = !u;
    if (S.reraNumber) { $('heroRera').hidden = false; $('heroRera').lastElementChild.textContent = I.t('rera_no', { n: S.reraNumber }); }

    var st = S.stats || [], r = S.rating;
    $('heroChips').innerHTML = st.slice(0, 2).map(function (s) { return '<li><b>' + esc(s.value) + esc(s.suffix || '') + '</b><span>' + esc(tr(s.label)) + '</span></li>'; }).join('') +
      (r ? '<li><b>★ ' + esc(r.value) + '</b><span>' + esc(r.source) + ' ' + I.t('trust_rating').split(' ').pop() + '</span></li>' : '');

    $('trustGrid').innerHTML = st.map(function (s) {
      return '<div class="stat"><strong data-count="' + s.value + '" data-suf="' + esc(s.suffix || '') + '">' + s.value + esc(s.suffix || '') + '</strong><span>' + esc(tr(s.label)) + '</span></div>';
    }).join('') + (r ? '<div class="stat"><strong><span class="gold" aria-hidden="true">★</span> <span data-count="' + r.value + '" data-dec="1">' + r.value + '</span></strong><span>' +
      esc(r.source) + ' · ' + esc(I.t('rating_of', { n: r.count })) + '</span></div>' : '');
    $('bankList').innerHTML = (S.banks || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');

    $('distList').innerHTML = S.location.points.map(function (p) {
      return '<li><span class="ic">' + icon(p.icon) + '</span><span class="nm">' + esc(tr(p.name)) + '</span><span class="mn"><b>' + p.mins + '</b> ' + I.t('min') + '</span></li>';
    }).join('');

    $('faqList').innerHTML = (S.faqs || []).map(function (f, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(tr(f.q)) + '</summary><p>' + esc(tr(f.a)) + '</p></details>';
    }).join('');

    $('revSlider').innerHTML = (S.testimonials || []).map(function (t) {
      var n = Math.max(1, Math.min(5, t.rating || 5));
      return '<figure class="rev"><div class="stars" role="img" aria-label="' + esc(I.t('rating_stars', { r: n })) + '">' + '★★★★★'.slice(0, n) + '<span class="off">' + '★★★★★'.slice(n) + '</span></div><blockquote>' + esc(tr(t.text)) +
        '</blockquote><figcaption><strong>' + esc(t.name) + '</strong><span>' + esc(t.locality) + ', ' + esc(S.city) + '</span></figcaption></figure>';
    }).join('');

    $('addr').innerHTML = '<strong>' + esc(S.brandName) + '</strong><br>' + esc(S.address) + '<br><a href="tel:+' + esc(String(S.phone).replace(/\D/g, '')) + '">' + esc($('callTxt').textContent) +
      '</a> &middot; <a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a>';

    $('footBrand').textContent = S.brandName; $('footTag').textContent = tr(S.tagline);
    $('footRera').textContent = S.reraNumber ? I.t('rera_no', { n: S.reraNumber }) : '';
    $('copy').textContent = I.t('copyright', { y: new Date().getFullYear(), b: S.brandName });
    $('demoBadge').textContent = I.t('demo_badge'); $('demoBadge').title = I.t('demo');
    $('mapFrame').title = I.t('office');
    $('ytBtn').setAttribute('aria-label', I.t('video_play'));
  }

  function renderVideo() {
    if (!S.videoId) return;
    $('videoBlock').hidden = false;
    $('ytThumb').src = 'https://i.ytimg.com/vi/' + encodeURIComponent(S.videoId) + '/hqdefault.jpg';
    $('ytBtn').addEventListener('click', function () {
      var wrap = this.parentNode, ifr = document.createElement('iframe');
      ifr.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(S.videoId) + '?autoplay=1&rel=0';
      ifr.title = I.t('video_h'); ifr.allow = 'autoplay; encrypted-media; picture-in-picture'; ifr.allowFullscreen = true;
      ifr.className = 'yt-frame'; wrap.replaceChild(ifr, this); ifr.focus();
    });
  }

  function jsonLd() {
    var data = { '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: S.brandName, url: location.href.split('#')[0],
      image: new URL(S.hero.image, location.href).href, telephone: '+' + String(S.phone).replace(/\D/g, ''), email: S.email,
      address: { '@type': 'PostalAddress', streetAddress: S.address, addressLocality: S.city, addressRegion: S.state, addressCountry: 'IN' },
      areaServed: S.city,
      makesOffer: L.all().map(function (p) {
        return { '@type': 'Offer', price: p.price, priceCurrency: 'INR', businessFunction: p.type === 'rent' ? 'http://purl.org/goodrelations/v1#LeaseOut' : 'http://purl.org/goodrelations/v1#Sell',
          itemOffered: { '@type': 'Residence', name: I.tr(p.title, 'en'), floorSize: { '@type': 'QuantitativeValue', value: p.area, unitCode: 'FTK' }, numberOfRooms: p.bhk || undefined,
            address: { '@type': 'PostalAddress', addressLocality: p.locality + ', ' + S.city, addressCountry: 'IN' } } };
      }) };
    var el = $('ldjson');
    if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ldjson'; document.head.appendChild(el); }
    el.textContent = JSON.stringify(data);
  }

  function setLangButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === I.lang() ? 'true' : 'false'); });
  }
  function refresh() {
    I.apply(document); renderStatic(); L.rerender(); W.paintEmi(); F.renderBooking($('bookInline'), { id: 'bki' }); I.apply(document); setLangButtons(); root.Reveal.scan(document);
  }

  document.addEventListener('click', function (e) {
    var lb = e.target.closest('.lang button');
    if (lb) { I.set(lb.getAttribute('data-lang')); refresh(); return; }
    var o = e.target.closest('[data-open]'); if (!o) return;
    var k = o.getAttribute('data-open');
    if (k === 'book') F.openBook();
    else if (k === 'price') F.openLead('price');
    else if (k === 'quiz') W.openQuiz();
    else if (k === 'loan') {
      var s = W.emiState, r = U.emi(s.amt, s.rate, s.yrs);
      F.openLead('loan', { message: 'Loan Rs ' + U.groupIndian(s.amt) + ' at ' + s.rate + '% for ' + s.yrs + ' yrs, EMI about Rs ' + U.groupIndian(r.emi) });
    }
  });

  // Hide the mobile bar while a field is focused (keyboard open)
  document.addEventListener('focusin', function (e) { if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) $('stickyBar').classList.add('is-hidden'); });
  document.addEventListener('focusout', function () { $('stickyBar').classList.remove('is-hidden'); });

  // slider arrows
  document.addEventListener('keydown', function (e) {
    var s = $('revSlider');
    if (document.activeElement === s && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) s.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 320, behavior: 'smooth' });
  });

  /* ---- boot ---- */
  F.captureUTM();
  I.set(I.lang());
  applyBrand();
  L.init();
  renderStatic();
  renderVideo();
  W.initEmi();
  F.renderBooking($('bookInline'), { id: 'bki' });
  I.apply(document); setLangButtons();
  root.Reveal.scan(document);
  W.initExit();
  jsonLd();
  L.load().then(function () { renderStatic(); L.rerender(); jsonLd(); });
})(window);
