/* util.js - pure helpers (no DOM). Tested in node: tests/logic.test.js */
(function (root) {
  'use strict';

  // Indian digit grouping: 1234567 -> "12,34,567"
  function groupIndian(n) {
    var s = String(Math.round(n));
    if (s.length <= 3) return s;
    return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3);
  }

  function trimNum(x) { return String(parseFloat(x.toFixed(2))); } // 1.20 -> "1.2"

  var UNITS = { en: { lakh: 'Lakh', cr: 'Cr', mo: '/month', none: 'Price on request' },
                hi: { lakh: 'लाख', cr: 'करोड़', mo: '/माह', none: 'कीमत पूछें' } };

  // price in rupees; type "rent" => per month
  function formatPrice(n, type, lang) {
    var u = UNITS[lang] || UNITS.en;
    n = Number(n);
    if (!isFinite(n) || n <= 0) return u.none;
    if (type === 'rent') return '₹ ' + groupIndian(n) + u.mo;
    if (n >= 1e7) return '₹ ' + trimNum(n / 1e7) + ' ' + u.cr;
    if (n >= 1e5) return '₹ ' + trimNum(n / 1e5) + ' ' + u.lakh;
    return '₹ ' + groupIndian(n);
  }

  // Returns the clean 10-digit number or null
  function normalizePhone(raw) {
    var d = String(raw || '').replace(/\D/g, '');
    if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
    else if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : null;
  }

  function validateName(v) { return String(v || '').trim().length >= 2; }

  // RFC-4180 style CSV parser: quoted fields, "" escapes, commas and newlines inside quotes.
  function parseCSV(text) {
    var rows = [], row = [], f = '', q = false, i = 0, c;
    text = String(text || '');
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    for (; i < text.length; i++) {
      c = text.charAt(i);
      if (q) {
        if (c === '"') { if (text.charAt(i + 1) === '"') { f += '"'; i++; } else q = false; }
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text.charAt(i + 1) === '\n') i++;
        row.push(f); f = ''; rows.push(row); row = [];
      } else f += c;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row); }
    return rows;
  }

  // Rows -> objects keyed by lower-cased header; blank lines skipped.
  function csvToObjects(rows) {
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return String(h).trim().toLowerCase(); });
    return rows.slice(1).filter(function (r) {
      return r.some(function (x) { return String(x).trim() !== ''; });
    }).map(function (r) {
      var o = {};
      head.forEach(function (h, i) { if (h) o[h] = r[i] === undefined ? '' : String(r[i]).trim(); });
      return o;
    });
  }

  function pipeList(s) {
    return String(s || '').split('|').map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function bi(en, hi) { return hi ? { en: en, hi: hi } : en; }

  // Sheet row -> property object (same shape as config.properties). null = skip row.
  function rowToProperty(o, idx) {
    var price = Number(String(o.price || '').replace(/[^\d.]/g, ''));
    var type = String(o.type || '').toLowerCase() === 'rent' ? 'rent' : 'buy';
    var gallery = pipeList(o.gallery || o.images || o.image);
    if (!o.title || !price || String(o.active || 'yes').toLowerCase() === 'no') return null;
    return {
      id: o.id || 'sheet' + idx,
      title: bi(o.title, o.title_hi), type: type, price: price,
      bhk: parseInt(o.bhk, 10) || 0, area: parseInt(String(o.area || '').replace(/\D/g, ''), 10) || 0,
      baths: parseInt(o.baths, 10) || 0, facing: o.facing || '', status: bi(o.status || '', o.status_hi),
      locality: o.locality || '', gallery: gallery, amenities: pipeList(o.amenities), plan: o.plan || '',
      desc: bi(o.description || '', o.description_hi)
    };
  }

  function csvToProperties(text) {
    var out = [];
    csvToObjects(parseCSV(text)).forEach(function (o, i) {
      var p = rowToProperty(o, i); if (p) out.push(p);
    });
    return out;
  }

  // Standard EMI: P*r*(1+r)^n / ((1+r)^n - 1); r = monthly rate, n = months
  function emi(principal, annualRatePct, years) {
    var P = Number(principal), n = Math.round(Number(years) * 12), r = Number(annualRatePct) / 12 / 100;
    if (!(P > 0) || !(n > 0)) return { emi: 0, total: 0, interest: 0 };
    var m = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    return { emi: m, total: m * n, interest: m * n - P };
  }

  // Lead score. Keep in sync with leadScore_ in apps-script/Code.gs.
  // Hot: booked a visit, unlocked a floor plan, or buy budget lower bound >= Rs 75 Lakh.
  // Warm: quiz, price list or loan check. Everything else: Cold.
  function leadScore(form, budgetMin, interest) {
    if (form === 'booking' || form === 'plan_unlock') return 'Hot';
    if (String(interest).toLowerCase() === 'buy' && Number(budgetMin) >= 7500000) return 'Hot';
    if (form === 'quiz' || form === 'price_list' || form === 'exit_price_list' || form === 'loan_check') return 'Warm';
    return 'Cold';
  }

  var utils = { groupIndian: groupIndian, formatPrice: formatPrice, normalizePhone: normalizePhone, validateName: validateName,
    parseCSV: parseCSV, csvToObjects: csvToObjects, csvToProperties: csvToProperties, emi: emi, leadScore: leadScore };
  root.SiteUtils = utils;
  if (typeof module !== 'undefined' && module.exports) module.exports = utils;
})(typeof window !== 'undefined' ? window : globalThis);
