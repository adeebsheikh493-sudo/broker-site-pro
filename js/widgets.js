/* widgets.js - modal system, scroll reveal + counters, EMI calculator, quiz, exit popup. */
(function (root) {
  'use strict';
  var S = root.SITE, U = root.SiteUtils, I = root.I18n, F = root.Forms, esc = F.esc;
  function $(id) { return document.getElementById(id); }
  var reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = root.Widgets = { t0: Date.now() };

  /* ================= Modal (focus trap, Esc, aria-modal, return focus, scroll lock, stack) ================= */
  var stack = [];
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),select,textarea,[tabindex]:not([tabindex="-1"])';
  var BACKGROUND = ['header.site-header', 'main', 'footer.site-footer', '#stickyBar'];

  function setBackgroundInert(on) {
    BACKGROUND.forEach(function (sel) { var el = document.querySelector(sel); if (el) { if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } });
  }
  function refreshInert() {
    setBackgroundInert(stack.length > 0);
    stack.forEach(function (m, i) { if (i < stack.length - 1) m.el.setAttribute('inert', ''); else m.el.removeAttribute('inert'); });
  }

  var Modal = root.Modal = {
    top: function () { return stack.length ? stack[stack.length - 1].el.id : null; },
    open: function (id, o) {
      o = o || {};
      var el = $(id); if (!el) return;
      if (stack.some(function (m) { return m.el === el; })) return;
      stack.push({ el: el, opener: document.activeElement });
      el.hidden = false; el.classList.remove('open');
      void el.offsetWidth;
      el.classList.add('open');
      document.body.classList.add('noscroll');
      refreshInert();
      var sheet = el.querySelector('.sheet'); sheet.scrollTop = 0;
      var target = (o.focus && el.querySelector(o.focus)) || el.querySelector(FOCUSABLE) || sheet;
      if (target === sheet) sheet.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    },
    close: function (id) {
      var i = -1; stack.forEach(function (m, k) { if (m.el.id === id) i = k; });
      if (i < 0) return;
      var m = stack.splice(i, 1)[0];
      m.el.classList.remove('open'); m.el.hidden = true;
      if (!stack.length) document.body.classList.remove('noscroll');
      refreshInert();
      var back = m.opener && document.body.contains(m.opener) && !m.opener.closest('[inert]') ? m.opener : null;
      if (back) back.focus({ preventScroll: true });
    }
  };

  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-close]');
    if (c) { var m = c.closest('.modal'); if (m) Modal.close(m.id); }
  });
  document.addEventListener('keydown', function (e) {
    if (!stack.length) return;
    var top = stack[stack.length - 1].el;
    if (e.key === 'Escape') { e.preventDefault(); Modal.close(top.id); return; }
    if (e.key !== 'Tab') return;
    var items = Array.prototype.filter.call(top.querySelectorAll(FOCUSABLE), function (n) { return n.offsetParent !== null; });
    if (!items.length) { e.preventDefault(); return; }
    var first = items[0], last = items[items.length - 1];
    if (!top.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ================= Scroll reveal + counters ================= */
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count')), dec = +(el.getAttribute('data-dec') || 0), suf = el.getAttribute('data-suf') || '';
    function paint(v) { el.textContent = v.toFixed(dec) + suf; }
    if (reduce) { paint(to); return; }
    var start = null, dur = 1200;
    function step(ts) {
      if (start === null) start = ts;
      var k = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - k, 3);
      paint(to * e); if (k < 1) requestAnimationFrame(step); else paint(to);
    }
    requestAnimationFrame(step);
  }
  var io = (!reduce && 'IntersectionObserver' in root) ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
      Array.prototype.forEach.call(en.target.querySelectorAll('[data-count]'), countUp);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }) : null;
  root.Reveal = {
    scan: function (scope) {
      Array.prototype.forEach.call((scope || document).querySelectorAll('.reveal:not(.in)'), function (el) {
        if (io) io.observe(el);
        else { el.classList.add('in'); Array.prototype.forEach.call(el.querySelectorAll('[data-count]'), countUp); }
      });
    }
  };

  /* ================= EMI calculator ================= */
  W.emiState = { amt: 5000000, rate: 8.5, yrs: 20 };
  W.initEmi = function () {
    var st = W.emiState;
    var map = { amt: ['emiAmt', 'emiAmtN'], rate: ['emiRate', 'emiRateN'], yrs: ['emiYrs', 'emiYrsN'] };
    function clamp(v, el) { v = parseFloat(v); if (!isFinite(v)) return null; return Math.min(+el.max, Math.max(+el.min, v)); }
    function paint() {
      var r = U.emi(st.amt, st.rate, st.yrs);
      $('emiVal').textContent = '₹ ' + U.groupIndian(r.emi) + I.t('per_month');
      $('emiP').textContent = '₹ ' + U.groupIndian(st.amt);
      $('emiI').textContent = '₹ ' + U.groupIndian(r.interest);
      $('emiT').textContent = '₹ ' + U.groupIndian(r.total);
      $('emiBar').style.width = (r.total ? Math.round(st.amt / r.total * 100) : 100) + '%';
    }
    Object.keys(map).forEach(function (k) {
      var rng = $(map[k][0]), num = $(map[k][1]);
      rng.value = st[k]; num.value = st[k];
      rng.addEventListener('input', function () { st[k] = +rng.value; num.value = st[k]; paint(); });
      num.addEventListener('input', function () {
        var v = clamp(num.value, num); if (v === null) return;
        st[k] = v; rng.value = v; paint();       // range clamps itself to its own min/max
      });
      num.addEventListener('blur', function () { num.value = st[k]; });
    });
    paint();
    W.paintEmi = paint;
  };

  /* ================= "Find my home" quiz ================= */
  var Q = { step: 1, interest: '', bhk: '', bi: -1, loc: '' };
  function qBudgets() { return Q.interest === 'rent' ? S.rentBudgets : S.buyBudgets; }

  W.openQuiz = function () {
    Q = { step: 1, interest: '', bhk: '', bi: -1, loc: '' };
    renderQuiz(); Modal.open('m-quiz', { focus: '#mt-quiz' });
  };

  function renderQuiz() {
    var body = $('quizBody'), n = Q.step, opts = [];
    if (n === 1) opts = [['buy', I.t('q_buy')], ['rent', I.t('q_rent')]];
    if (n === 2) opts = [1, 2, 3, 4].map(function (b) { return [String(b), b === 4 ? I.t('bhk_4') : I.t('bhk_n', { n: b })]; });
    if (n === 3) opts = qBudgets().map(function (b, i) { return [String(i), I.tr(b.label)]; });
    if (n === 4) opts = (S.localities || []).map(function (l) { return [l, l]; }).concat([['', I.t('q_any')]]);
    var head = '<div class="q-top">' + (n > 1 ? '<button type="button" class="q-back" data-i18n="q_back">Back</button>' : '<span></span>') +
      '<span class="q-step">' + (n <= 4 ? I.t('q_step', { n: n }) : I.t('q_last')) + '</span></div>' +
      '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="' + n + '"><i style="width:' + (n / 5 * 100) + '%"></i></div>';
    if (n <= 4) {
      body.innerHTML = head + '<h3 id="mt-quiz" tabindex="-1">' + I.t('q' + n) + '</h3><div class="opts n' + n + '">' +
        opts.map(function (o) { return '<button type="button" class="opt" data-v="' + esc(o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>';
      Array.prototype.forEach.call(body.querySelectorAll('.opt'), function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-v');
          if (n === 1) Q.interest = v; else if (n === 2) Q.bhk = v; else if (n === 3) Q.bi = +v; else Q.loc = v;
          b.classList.add('chosen');
          setTimeout(function () { Q.step = n + 1; renderQuiz(); var h = $('mt-quiz'); if (h) h.focus({ preventScroll: true }); }, reduce ? 0 : 180);
        });
      });
    } else {
      var band = qBudgets()[Q.bi];
      body.innerHTML = head + '<h3 id="mt-quiz" tabindex="-1">' + I.t('q5') + '</h3><ul class="sumchips"><li>' + I.t(Q.interest === 'rent' ? 'q_rent' : 'q_buy') + '</li><li>' +
        (Q.bhk === '4' ? I.t('bhk_4') : I.t('bhk_n', { n: Q.bhk })) + '</li><li>' + esc(I.tr(band.label)) + '</li><li>' + esc(Q.loc || I.t('q_any')) + '</li></ul>' +
        '<form novalidate>' + F.fieldsHTML('qz') + '<button type="submit" class="btn btn-gold btn-block btn-lg" data-i18n="q_send">Show my matches</button></form>';
      F.bindLead(body, { id: 'qz', formName: 'quiz',
        extra: function () {
          return { interest: Q.interest, bhk: Q.bhk, budget: I.tr(band.label, 'en'), budget_min: Q.interest === 'buy' ? band.min : '', locality: Q.loc };
        },
        onDone: function (d, box) {
          var key = Q.interest + ':' + Q.bi, f = { type: Q.interest, bhk: Q.bhk, budget: key, loc: Q.loc };
          var cnt = root.Listings.matchCount(f);
          F.success(box, d, { title: I.t('ok_title', { name: d.name }), text: cnt ? I.t(cnt === 1 ? 'q_done_1' : 'q_done_n', { n: cnt }) : I.t('q_done_0'),
            extra: cnt ? '<button type="button" class="btn btn-ghost-dark btn-block" data-see>' + I.t('q_see') + '</button>' : '' });
          var see = box.querySelector('[data-see]');
          if (see) see.addEventListener('click', function () {
            root.Listings.applyFilters(f); Modal.close('m-quiz');
            $('listings').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
          });
        } });
    }
    I.apply(body);
    var back = body.querySelector('.q-back');
    if (back) back.addEventListener('click', function () { Q.step = Math.max(1, Q.step - 1); renderQuiz(); $('mt-quiz').focus({ preventScroll: true }); });
  }

  /* ================= Exit / timed popup: once per session, never in first 15 s, never after a lead ================= */
  W.exitMaybe = function () {
    if (F.store.sget('exit_shown') === '1' || F.store.get('lead_done') === '1') return false;
    if (Date.now() - W.t0 < 15000 || Modal.top()) return false;
    F.store.sset('exit_shown', '1');
    F.openLead('exit');
    return true;
  };
  W.initExit = function () {
    var fine = root.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) {
      document.documentElement.addEventListener('mouseleave', function (e) { if (e.clientY <= 0) W.exitMaybe(); });
    } else {
      setTimeout(W.exitMaybe, 35000);
      var onScroll = function () {
        var h = document.documentElement.scrollHeight - root.innerHeight;
        if (h > 0 && root.scrollY / h >= 0.6 && W.exitMaybe()) root.removeEventListener('scroll', onScroll);
      };
      root.addEventListener('scroll', onScroll, { passive: true });
    }
  };
})(window);
