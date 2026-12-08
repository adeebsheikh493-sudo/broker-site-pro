/* listings.js - load listings (Sheet CSV or config), filters, cards, detail modal with gallery + floor plan. */
(function (root) {
  'use strict';
  var S = root.SITE, U = root.SiteUtils, I = root.I18n, F = root.Forms, esc = F.esc;
  function $(id) { return document.getElementById(id); }
  var reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var L = root.Listings = {};
  var props = (S.properties || []).slice();
  var flt = { type: 'all', bhk: '', budget: '', loc: '' };

  L.all = function () { return props; };
  L.minBuy = function () {
    var p = props.filter(function (x) { return x.type === 'buy'; }).map(function (x) { return x.price; });
    return p.length ? Math.min.apply(null, p) : 0;
  };

  // Sheet CSV first; on any failure keep config.properties (silent).
  L.load = function () {
    if (!S.listingsCsvUrl) return Promise.resolve();
    return fetch(S.listingsCsvUrl, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.text();
    }).then(function (txt) {
      var list = U.csvToProperties(txt);
      if (list.length) props = list;
    }).catch(function () { /* silent fallback */ });
  };

  function budgetList(type) { return type === 'rent' ? S.rentBudgets : S.buyBudgets; }

  function matches(p, f) {
    if (f.type !== 'all' && p.type !== f.type) return false;
    if (f.bhk !== '' && f.bhk != null) { var b = +f.bhk; if (b >= 4 ? p.bhk < 4 : p.bhk !== b) return false; }
    if (f.loc && p.locality !== f.loc) return false;
    if (f.budget) {
      var parts = f.budget.split(':'), band = budgetList(parts[0])[+parts[1]];
      if (!band || p.type !== parts[0] || p.price < band.min || p.price >= band.max) return false;
    }
    return true;
  }
  L.matchCount = function (f) {
    return props.filter(function (p) { return matches(p, Object.assign({ type: 'all', bhk: '', budget: '', loc: '' }, f)); }).length;
  };

  function opt(v, label, sel) { return '<option value="' + esc(v) + '"' + (sel ? ' selected' : '') + '>' + esc(label) + '</option>'; }

  function renderFilterOptions() {
    var bhk = [opt('', I.t('f_any_bhk'), flt.bhk === '')];
    [1, 2, 3, 4].forEach(function (n) { bhk.push(opt(String(n), n === 4 ? I.t('bhk_4') : I.t('bhk_n', { n: n }), String(flt.bhk) === String(n))); });
    $('fBhk').innerHTML = bhk.join('');

    var groups = flt.type === 'all' ? ['buy', 'rent'] : [flt.type], h = opt('', I.t('f_any_budget'), flt.budget === '');
    groups.forEach(function (g) {
      var o = budgetList(g).map(function (b, i) { return opt(g + ':' + i, I.tr(b.label), flt.budget === g + ':' + i); }).join('');
      h += flt.type === 'all' ? '<optgroup label="' + esc(I.t(g === 'buy' ? 'f_buy_g' : 'f_rent_g')) + '">' + o + '</optgroup>' : o;
    });
    $('fBudget').innerHTML = h;

    var locs = (S.localities || []).slice();
    props.forEach(function (p) { if (p.locality && locs.indexOf(p.locality) < 0) locs.push(p.locality); });
    $('fLoc').innerHTML = opt('', I.t('f_any_loc'), flt.loc === '') + locs.map(function (l) { return opt(l, l, flt.loc === l); }).join('');
  }

  function bhkLabel(p) { return p.bhk > 0 ? I.t('bhk_n', { n: p.bhk }) : I.t('studio'); }

  function cardHTML(p, i) {
    var img = (p.gallery && p.gallery[0]) || '';
    var tag = p.type === 'rent' ? 'for_rent' : 'for_sale';
    return '<article class="card reveal"><div class="card-img"><img src="' + esc(img) + '" alt="' + esc(I.tr(p.title)) + ', ' + esc(p.locality) + '" width="900" height="675"' + (i < 2 ? '' : ' loading="lazy"') + ' decoding="async">' +
      '<span class="tag ' + esc(p.type) + '">' + I.t(tag) + '</span></div><div class="card-body">' +
      '<p class="price">' + esc(U.formatPrice(p.price, p.type, I.lang())) + '</p>' +
      '<h3><button type="button" class="card-link" data-id="' + esc(p.id) + '">' + esc(I.tr(p.title)) + '</button></h3>' +
      '<ul class="meta"><li>' + esc(bhkLabel(p)) + '</li><li>' + esc(U.groupIndian(p.area)) + ' ' + I.t('sqft') + '</li><li>' + esc(p.locality) + '</li></ul>' +
      '<span class="more" aria-hidden="true">' + I.t('view_details') + ' →</span></div></article>';
  }

  L.render = function () {
    var list = props.filter(function (p) { return matches(p, flt); });
    $('propGrid').innerHTML = list.map(cardHTML).join('');
    $('propGrid').hidden = !list.length;
    $('emptyState').hidden = !!list.length;
    $('resCount').textContent = list.length === 1 ? I.t('count_1') : I.t('count_n', { n: list.length });
    if (root.Reveal) root.Reveal.scan($('propGrid'));
  };

  L.rerender = function () { renderFilterOptions(); L.render(); };

  // Used by the quiz: f = {type, bhk, budget, loc}
  L.applyFilters = function (f) {
    flt = Object.assign({ type: 'all', bhk: '', budget: '', loc: '' }, f);
    syncTypeButtons(); renderFilterOptions(); L.render();
  };

  function syncTypeButtons() {
    Array.prototype.forEach.call($('fType').querySelectorAll('button'), function (b) {
      var on = b.getAttribute('data-v') === flt.type;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  L.init = function () {
    $('fType').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      flt.type = b.getAttribute('data-v');
      if (flt.budget && flt.type !== 'all' && flt.budget.split(':')[0] !== flt.type) flt.budget = '';
      syncTypeButtons(); renderFilterOptions(); L.render();
    });
    $('fBhk').addEventListener('change', function () { flt.bhk = this.value; L.render(); });
    $('fBudget').addEventListener('change', function () {
      flt.budget = this.value;
      if (flt.budget && flt.type === 'all') { flt.type = flt.budget.split(':')[0]; syncTypeButtons(); renderFilterOptions(); }
      L.render();
    });
    $('fLoc').addEventListener('change', function () { flt.loc = this.value; L.render(); });
    $('propGrid').addEventListener('click', function (e) {
      var b = e.target.closest('.card-link'); if (b) L.openDetail(b.getAttribute('data-id'));
    });
    renderFilterOptions(); L.render();
  };

  /* ---------- Detail modal ---------- */
  var cur = null, galEl = null;

  function planUnlocked() { return F.store.get('plan_unlocked') === '1'; }

  function planHTML(p) {
    if (!p.plan) return '';
    var open = planUnlocked();
    return '<h4>' + I.t('d_plan') + '</h4><div class="plan' + (open ? '' : ' locked') + '" id="planBox"><img src="' + esc(p.plan) + '" alt="' + esc(I.t('d_plan')) + '" width="640" height="560" loading="lazy">' +
      (open ? '' : '<div class="plan-lock"><button type="button" class="btn btn-gold" id="unlockBtn">' + I.t('unlock_btn_open') + '</button><small>' + I.t('unlock_hint') + '</small></div>') + '</div>' +
      (open && S.brochureUrl ? '<a class="linkbtn" href="' + esc(S.brochureUrl) + '" target="_blank" rel="noopener" download>' + I.t('dl_pdf') + '</a>' : '');
  }

  L.openDetail = function (id) {
    var p = props.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    cur = p;
    var g = p.gallery && p.gallery.length ? p.gallery : [''];
    var spec = [[I.t('s_type'), I.t(p.type === 'rent' ? 'for_rent' : 'for_sale')], [I.t('s_bhk'), bhkLabel(p)], [I.t('s_area'), U.groupIndian(p.area) + ' ' + I.t('sqft')]];
    if (p.baths) spec.push([I.t('s_baths'), p.baths]);
    if (p.facing) spec.push([I.t('s_facing'), I.facing(p.facing)]);
    if (I.tr(p.status)) spec.push([I.t('s_status'), I.tr(p.status)]);
    var msg = 'Hi ' + S.brandName + ', I want to know more about "' + I.tr(p.title, 'en') + '" (' + p.locality + ') listed at ' + U.formatPrice(p.price, p.type, 'en') + '.';
    $('detailBody').innerHTML =
      '<div class="gal" role="region" aria-roledescription="carousel" aria-label="' + esc(I.t('d_gallery')) + '"><div class="track" id="galTrack" tabindex="0">' +
      g.map(function (src, i) { return '<img src="' + esc(src) + '" alt="' + esc(I.tr(p.title)) + ' (' + (i + 1) + '/' + g.length + ')" width="900" height="675"' + (i ? ' loading="lazy"' : '') + '>'; }).join('') + '</div>' +
      (g.length > 1 ? '<button type="button" class="gal-btn prev" aria-label="' + I.t('d_prev') + '">‹</button><button type="button" class="gal-btn next" aria-label="' + I.t('d_next') + '">›</button>' +
        '<div class="dots" id="galDots">' + g.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="d-info"><span class="tag ' + esc(p.type) + ' inline">' + I.t(p.type === 'rent' ? 'for_rent' : 'for_sale') + '</span>' +
      '<h3 id="mt-detail" tabindex="-1">' + esc(I.tr(p.title)) + '</h3><p class="d-loc">' + esc(p.locality) + ', ' + esc(S.city) + '</p>' +
      '<p class="price big">' + esc(U.formatPrice(p.price, p.type, I.lang())) + '</p>' + (I.tr(p.desc) ? '<p class="d-desc">' + esc(I.tr(p.desc)) + '</p>' : '') +
      '<dl class="specs">' + spec.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (p.amenities && p.amenities.length ? '<h4>' + I.t('d_amen') + '</h4><ul class="amen">' + p.amenities.map(function (a) { return '<li>' + esc(I.amen(a)) + '</li>'; }).join('') + '</ul>' : '') +
      planHTML(p) +
      '<div class="d-actions"><button type="button" class="btn btn-gold btn-lg btn-block" id="dBook">' + I.t('d_book_prop') + '</button>' +
      '<a class="btn btn-ghost-dark btn-block" target="_blank" rel="noopener" href="' + F.waLink(msg) + '">' + I.t('d_wa') + '</a></div></div>';

    galEl = $('galTrack');
    if (galEl && g.length > 1) {
      var dots = $('galDots').children;
      galEl.addEventListener('scroll', function () {
        var i = Math.round(galEl.scrollLeft / Math.max(1, galEl.clientWidth));
        Array.prototype.forEach.call(dots, function (d, k) { d.classList.toggle('on', k === i); });
      }, { passive: true });
      $('detailBody').querySelector('.prev').addEventListener('click', function () { L.galNav(-1); });
      $('detailBody').querySelector('.next').addEventListener('click', function () { L.galNav(1); });
    }
    $('dBook').addEventListener('click', function () { F.openBook(p); });
    var ub = $('unlockBtn');
    if (ub) ub.addEventListener('click', function () {
      F.openLead('plan', { property: p, onUnlock: function () {
        var box = $('planBox'); if (!box) return;
        box.classList.remove('locked'); var lk = box.querySelector('.plan-lock'); if (lk) lk.remove();
        if (S.brochureUrl) box.insertAdjacentHTML('afterend', '<a class="linkbtn" href="' + esc(S.brochureUrl) + '" target="_blank" rel="noopener" download>' + I.t('dl_pdf') + '</a>');
      } });
    });
    root.Modal.open('m-detail', { focus: '#mt-detail' });
  };

  // dir: -1 / +1. Wraps around.
  L.galNav = function (dir) {
    if (!galEl) return;
    var w = galEl.clientWidth, n = galEl.children.length, i = Math.round(galEl.scrollLeft / Math.max(1, w)) + dir;
    if (i < 0) i = n - 1; if (i >= n) i = 0;
    galEl.scrollTo({ left: i * w, behavior: reduce ? 'auto' : 'smooth' });
  };

  document.addEventListener('keydown', function (e) {
    if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || !root.Modal || root.Modal.top() !== 'm-detail') return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    e.preventDefault(); L.galNav(e.key === 'ArrowLeft' ? -1 : 1);
  });
})(window);
