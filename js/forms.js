/* forms.js - lead core (validate, honeypot, UTM, POST, WhatsApp), booking form, lead modals. */
(function (root) {
  'use strict';
  var S = root.SITE, U = root.SiteUtils, I = root.I18n;
  var F = root.Forms = {};

  F.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var esc = F.esc;
  function $(id) { return document.getElementById(id); }
  F.store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    sget: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  var store = F.store;

  F.waLink = function (text) {
    return 'https://wa.me/' + String(S.whatsapp).replace(/\D/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');
  };

  /* ---- UTM + referrer: captured once from the landing URL ---- */
  F.captureUTM = function () {
    var q = new URLSearchParams(location.search), found = {}, any = false;
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) { if (q.get(k)) { found[k] = q.get(k); any = true; } });
    if (any) store.sset('utm', JSON.stringify(found));
    if (!store.sget('ref0')) store.sset('ref0', document.referrer || '');
  };

  F.fieldsHTML = function (id) {
    return '<div class="field"><label for="' + id + '-name" data-i18n="f_name">Your name</label>' +
      '<input id="' + id + '-name" name="name" type="text" autocomplete="name" required><p class="err" id="' + id + '-name-err" role="alert"></p></div>' +
      '<div class="field"><label for="' + id + '-phone" data-i18n="f_phone">Mobile number</label>' +
      '<input id="' + id + '-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="16" placeholder="98XXXXXXXX" required><p class="err" id="' + id + '-phone-err" role="alert"></p></div>' +
      '<div class="hp" aria-hidden="true"><label>Company<input name="company" type="text" tabindex="-1" autocomplete="off"></label></div>';
  };

  function setErr(form, id, field, msgKey) {
    var el = form.elements[field], err = $(id + '-' + field + '-err');
    if (err) err.textContent = msgKey ? I.t(msgKey) : '';
    el.setAttribute('aria-invalid', msgKey ? 'true' : 'false');
  }

  // Returns {name, phone, bot} or null (errors shown).
  F.validate = function (form, id) {
    var name = form.elements.name.value.trim(), phone = U.normalizePhone(form.elements.phone.value);
    setErr(form, id, 'name', U.validateName(name) ? '' : 'err_name');
    setErr(form, id, 'phone', phone ? '' : 'err_phone');
    if (!U.validateName(name)) { form.elements.name.focus(); return null; }
    if (!phone) { form.elements.phone.focus(); return null; }
    return { name: name, phone: phone, bot: !!(form.elements.company && form.elements.company.value) };
  };

  F.clearOnInput = function (form, id) {
    ['name', 'phone'].forEach(function (f) { form.elements[f].addEventListener('input', function () { setErr(form, id, f, ''); }); });
  };

  // Builds the payload and POSTs it. Resolves when sent (or after 3 s: never block the visitor).
  F.send = function (formName, fields, bot) {
    var d = { form: formName, lang: I.lang(), page: location.href, referrer: store.sget('ref0') || document.referrer || '' };
    var utm = {}; try { utm = JSON.parse(store.sget('utm') || '{}'); } catch (e) {}
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) { d[k] = utm[k] || ''; });
    Object.keys(fields).forEach(function (k) { if (fields[k] != null) d[k] = String(fields[k]); });
    d.company = '';
    if (bot) return Promise.resolve(d);              // honeypot hit: fake success, send nothing
    store.set('lead_done', '1');
    if (!S.leadEndpoint) return new Promise(function (r) { setTimeout(function () { r(d); }, 250); });
    var req;
    try { req = fetch(S.leadEndpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(d) }).catch(function () {}); }
    catch (e) { req = Promise.resolve(); }
    return Promise.race([req, new Promise(function (r) { setTimeout(r, 3000); })]).then(function () { return d; });
  };

  F.waMessage = function (d, extra) {
    var p = ['Hi ' + S.brandName + ', I am ' + d.name + '.'];
    if (d.interest) p.push('I want to ' + d.interest + (d.bhk ? ' a ' + d.bhk + ' BHK' : ' a property') + '.');
    if (d.budget) p.push('Budget: ' + d.budget + '.');
    if (d.locality) p.push('Area: ' + d.locality + '.');
    if (d.property) p.push('Property: ' + d.property + '.');
    if (d.visit_date) p.push('Site visit: ' + d.visit_date + ', ' + d.visit_slot + (d.pickup === 'yes' ? ' (with pickup)' : '') + '.');
    if (d.message) p.push(d.message);
    if (extra) p.push(extra);
    p.push('My number: ' + d.phone + '.');
    return p.join(' ');
  };

  // Success state with "Continue on WhatsApp".
  F.success = function (box, d, o) {
    o = o || {};
    box.innerHTML = '<div class="success" tabindex="-1"><div class="tick" aria-hidden="true">✓</div><h3>' + esc(o.title || I.t('ok_title', { name: d.name })) + '</h3>' +
      '<p>' + esc(o.text || I.t('ok_text')) + '</p>' + (o.extra || '') +
      '<a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="' + F.waLink(F.waMessage(d, o.waExtra)) + '" data-i18n="ok_wa">Continue on WhatsApp</a>' +
      (o.again ? '<button type="button" class="linkbtn" data-again data-i18n="ok_again">Send another request</button>' : '<button type="button" class="linkbtn" data-close data-i18n="close">Close</button>') + '</div>';
    I.apply(box);
    var s = box.querySelector('.success'); if (s) s.focus();
    if (o.again) box.querySelector('[data-again]').addEventListener('click', o.again);
  };

  /* ---- Generic bound lead form ---- */
  // cfg: {id, formName, extra(): fields, onDone(d, box)}
  F.bindLead = function (box, cfg) {
    var form = box.querySelector('form'), btn = form.querySelector('button[type="submit"]');
    F.clearOnInput(form, cfg.id);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn.disabled) return;
      var v = F.validate(form, cfg.id); if (!v) return;
      btn.disabled = true; btn.textContent = I.t('sending');
      var fields = Object.assign({ name: v.name, phone: v.phone }, cfg.extra ? cfg.extra() : {});
      F.send(cfg.formName, fields, v.bot).then(function (d) { cfg.onDone(d, box); });
    });
  };

  /* ---- Booking form (inline section + modal share this) ---- */
  function isoDate(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var SLOTS = [['10:00', '10:00 AM'], ['12:00', '12:00 PM'], ['14:00', '2:00 PM'], ['16:00', '4:00 PM'], ['18:00', '6:00 PM']];

  F.renderBooking = function (box, o) {
    o = o || {};
    var id = o.id || 'bk', sel = { date: 0, slot: 0 }, loc = I.lang() === 'hi' ? 'hi-IN' : 'en-IN';
    var days = [], base = new Date(); base.setHours(12, 0, 0, 0);
    for (var i = 1; i <= 14; i++) { var dd = new Date(base); dd.setDate(base.getDate() + i); days.push(dd); }
    var prop = o.property ? I.tr(o.property.title) : '';
    box.innerHTML = (o.titleId ? '<h3 id="' + o.titleId + '" tabindex="-1" data-i18n="book_h">Book your free site visit</h3>' : '<h3 data-i18n="book_h">Book your free site visit</h3>') +
      (prop ? '<p class="for-prop">' + esc(I.t('book_for', { p: prop })) + '</p>' : '') +
      '<form novalidate><p class="lbl" id="' + id + '-dl" data-i18n="book_day">Pick a day</p><div class="dates" role="radiogroup" aria-labelledby="' + id + '-dl">' +
      days.map(function (d, k) {
        return '<button type="button" class="date" role="radio" aria-checked="' + (k === 0) + '" data-i="' + k + '"><small>' + d.toLocaleDateString(loc, { weekday: 'short' }) + '</small><b>' + d.getDate() + '</b><small>' + d.toLocaleDateString(loc, { month: 'short' }) + '</small></button>';
      }).join('') + '</div>' +
      '<p class="lbl" id="' + id + '-sl" data-i18n="book_time">Pick a time</p><div class="slots" role="radiogroup" aria-labelledby="' + id + '-sl">' +
      SLOTS.map(function (s, k) { return '<button type="button" class="slot" role="radio" aria-checked="' + (k === 0) + '" data-i="' + k + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<label class="switch"><input type="checkbox" name="pickup" checked><span class="knob" aria-hidden="true"></span><span data-i18n="book_pickup">Pick me up and drop me back (free)</span></label>' +
      F.fieldsHTML(id) + '<button type="submit" class="btn btn-gold btn-block btn-lg" data-i18n="book_btn">Confirm my visit</button></form>';
    I.apply(box);
    function pick(groupSel, key) {
      Array.prototype.forEach.call(box.querySelectorAll(groupSel), function (b) {
        b.addEventListener('click', function () {
          sel[key] = +b.getAttribute('data-i');
          Array.prototype.forEach.call(box.querySelectorAll(groupSel), function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
        });
      });
    }
    pick('.date', 'date'); pick('.slot', 'slot');
    var form = box.querySelector('form'), fresh = box.innerHTML;
    F.bindLead(box, { id: id, formName: 'booking',
      extra: function () {
        var q = o.property ? { property: I.tr(o.property.title, 'en'), locality: o.property.locality, interest: o.property.type, bhk: o.property.bhk || '' } : {};
        q.visit_date = isoDate(days[sel.date]); q.visit_slot = SLOTS[sel.slot][1]; q.pickup = form.elements.pickup.checked ? 'yes' : 'no';
        return q;
      },
      onDone: function (d) {
        F.success(box, d, { title: I.t('book_ok_title'), text: I.t('book_ok_text', { d: days[sel.date].toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' }), s: d.visit_slot }),
          again: o.modal ? null : function () { F.renderBooking(box, o); } });
      } });
  };

  F.openBook = function (property) {
    var body = $('bookBody');
    F.renderBooking(body, { id: 'bkm', titleId: 'mt-book', modal: true, property: property });
    root.Modal.open('m-book', { focus: '#mt-book' });
  };

  /* ---- Lead modals: plan unlock, price list, loan check, exit popup ---- */
  var MODES = {
    plan:  { form: 'plan_unlock', body: 'unlockBody', modal: 'm-unlock', h: 'unlock_h', p: 'unlock_p', btn: 'unlock_btn' },
    price: { form: 'price_list', body: 'unlockBody', modal: 'm-unlock', h: 'price_h', p: 'price_p', btn: 'price_btn' },
    loan:  { form: 'loan_check', body: 'unlockBody', modal: 'm-unlock', h: 'loan_h', p: 'loan_p', btn: 'loan_btn' },
    exit:  { form: 'exit_price_list', body: 'exitBody', modal: 'm-exit', h: 'exit_h', p: 'exit_p', btn: 'exit_btn' }
  };

  F.openLead = function (mode, o) {
    o = o || {};
    var m = MODES[mode], body = $(m.body), id = 'ld-' + mode;
    body.innerHTML = '<h3 id="mt-' + (mode === 'exit' ? 'exit' : 'unlock') + '" tabindex="-1" data-i18n="' + m.h + '"></h3><p class="sub" data-i18n="' + m.p + '"></p>' +
      (o.property ? '<p class="for-prop">' + esc(I.tr(o.property.title)) + '</p>' : '') +
      '<form novalidate>' + F.fieldsHTML(id) + '<button type="submit" class="btn btn-gold btn-block btn-lg" data-i18n="' + m.btn + '"></button></form>';
    I.apply(body);
    F.bindLead(body, { id: id, formName: m.form,
      extra: function () {
        var q = {};
        if (o.property) { q.property = I.tr(o.property.title, 'en'); q.locality = o.property.locality; q.interest = o.property.type; q.bhk = o.property.bhk || ''; }
        if (o.message) q.message = o.message;
        return q;
      },
      onDone: function (d, box) {
        var extra = '';
        if (mode === 'plan') { store.set('plan_unlocked', '1'); if (o.onUnlock) o.onUnlock(); }
        if ((mode === 'price' || mode === 'exit' || mode === 'plan') && S.brochureUrl) {
          extra = '<a class="btn btn-ghost-dark btn-block" href="' + esc(S.brochureUrl) + '" download target="_blank" rel="noopener" data-i18n="dl_pdf">Download price list (PDF)</a>';
        }
        F.success(box, d, { title: mode === 'plan' ? I.t('unlock_ok') : null, text: mode === 'plan' ? I.t('unlock_ok_text') : null, extra: extra, waExtra: mode === 'exit' ? I.t('exit_wa', null, 'en') : '' });
      } });
    root.Modal.open(m.modal, { focus: '#mt-' + (mode === 'exit' ? 'exit' : 'unlock') });
  };
})(window);
