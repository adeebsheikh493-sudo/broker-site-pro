/**
 * Lead capture + automation for the PRO broker website.
 * Setup: bind to a Google Sheet (Extensions > Apps Script), paste this file,
 * Deploy > New deployment > Web app > Execute as: Me, Access: Anyone.
 * Paste the Web app URL into leadEndpoint in config.js.
 * Then run setupTriggers() ONCE from the editor (Run button) to enable the 9am daily digest.
 */

var NOTIFY_EMAIL = true;               // instant email for every lead
var DIGEST_EMAIL = true;               // daily 9am summary
var OWNER_EMAIL = '';                  // leave '' to use the account that owns the script

var LEADS = 'Leads', VISITS = 'Visits';
var HEADERS = ['Timestamp', 'Form', 'Name', 'Phone', 'Interest', 'BHK', 'Budget', 'Locality', 'Property', 'Message',
  'Visit date', 'Slot', 'Pickup', 'UTM source', 'UTM medium', 'UTM campaign', 'Referrer', 'Lang', 'Page', 'Score', 'Status'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var p = (e && e.parameter) || {};
    if (p.company) return ContentService.createTextOutput('OK');       // honeypot: a bot filled it, drop silently

    var isBooking = clean_(p.form) === 'booking';
    var sheet = getSheet_(isBooking ? VISITS : LEADS);
    var score = leadScore_(clean_(p.form), p.budget_min, clean_(p.interest));

    var row = [new Date(), clean_(p.form), clean_(p.name), "'" + clean_(p.phone), clean_(p.interest), clean_(p.bhk),
      clean_(p.budget), clean_(p.locality), clean_(p.property), clean_(p.message),
      clean_(p.visit_date), clean_(p.visit_slot), clean_(p.pickup),
      clean_(p.utm_source), clean_(p.utm_medium), clean_(p.utm_campaign), clean_(p.referrer),
      clean_(p.lang), clean_(p.page), score, 'New'];
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      try { notify_(p, score); } catch (mailErr) { console.error('Mail failed: ' + mailErr); }
    }
    return ContentService.createTextOutput('OK');
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput('ERROR');
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Health check: open the web-app URL in a browser.
function doGet() { return ContentService.createTextOutput('Lead endpoint is running.'); }

/**
 * LEAD SCORE RULE (keep in sync with leadScore() in js/util.js):
 *   Hot  = a booked visit, OR an unlocked floor plan, OR a BUY budget of Rs 75 Lakh or more
 *          (budget_min is the lower bound of the chosen band, in rupees)
 *   Warm = quiz, price list (hero or exit popup), or loan check
 *   Cold = anything else
 */
function leadScore_(form, budgetMin, interest) {
  if (form === 'booking' || form === 'plan_unlock') return 'Hot';
  if (String(interest).toLowerCase() === 'buy' && Number(budgetMin) >= 7500000) return 'Hot';
  if (form === 'quiz' || form === 'price_list' || form === 'exit_price_list' || form === 'loan_check') return 'Warm';
  return 'Cold';
}

function getSheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); }
  if (sh.getLastRow() === 0) {                      // header row auto-created
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function owner_() { return OWNER_EMAIL || Session.getEffectiveUser().getEmail(); }

function notify_(p, score) {
  var hot = score === 'Hot';
  var digits = clean_(p.phone).replace(/\D/g, '');
  var wa = 'https://wa.me/91' + digits.slice(-10);
  var subject = (hot ? '🔥 HOT lead: ' : 'New lead: ') + clean_(p.name) + ' (' + clean_(p.form) + ')';
  var body = 'Score: ' + score + '\n' +
    'Name: ' + clean_(p.name) + '\nPhone: ' + clean_(p.phone) + '\n' +
    'Reply on WhatsApp: ' + wa + '\n\n' +
    'Form: ' + clean_(p.form) + '\nInterest: ' + clean_(p.interest) + '  BHK: ' + clean_(p.bhk) + '\n' +
    'Budget: ' + clean_(p.budget) + '\nLocality: ' + clean_(p.locality) + '\nProperty: ' + clean_(p.property) + '\n' +
    (clean_(p.visit_date) ? 'Visit: ' + clean_(p.visit_date) + ' ' + clean_(p.visit_slot) + ' (pickup: ' + clean_(p.pickup) + ')\n' : '') +
    'Message: ' + clean_(p.message) + '\n\n' +
    'Source: ' + clean_(p.utm_source) + ' / ' + clean_(p.utm_medium) + ' / ' + clean_(p.utm_campaign) + '\n' +
    'Referrer: ' + clean_(p.referrer) + '\nLanguage: ' + clean_(p.lang) + '\nPage: ' + clean_(p.page);
  MailApp.sendEmail(owner_(), subject, body);
}

/** Emails yesterday's lead counts and hot leads. Runs from the daily trigger. */
function dailyDigest() {
  try {
    if (!DIGEST_EMAIL) return;
    var tz = Session.getScriptTimeZone();
    var y = new Date(); y.setDate(y.getDate() - 1);
    var key = Utilities.formatDate(y, tz, 'yyyy-MM-dd');
    var counts = { Hot: 0, Warm: 0, Cold: 0 }, total = 0, visits = 0, hotLines = [];
    [LEADS, VISITS].forEach(function (name) {
      var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
      if (!sh || sh.getLastRow() < 2) return;
      sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getValues().forEach(function (r) {
        if (!(r[0] instanceof Date) || Utilities.formatDate(r[0], tz, 'yyyy-MM-dd') !== key) return;
        total++; if (name === VISITS) visits++;
        var s = r[19]; counts[s] = (counts[s] || 0) + 1;
        if (s === 'Hot') hotLines.push('- ' + r[2] + ' | ' + String(r[3]).replace("'", '') + ' | ' + r[1] + ' | ' + r[8]);
      });
    });
    var body = 'Leads on ' + key + ': ' + total + '\nVisit bookings: ' + visits + '\n' +
      'Hot: ' + counts.Hot + '  Warm: ' + counts.Warm + '  Cold: ' + counts.Cold + '\n\n' +
      (hotLines.length ? 'Hot leads, call these first:\n' + hotLines.join('\n') : 'No hot leads yesterday.');
    MailApp.sendEmail(owner_(), 'Daily lead summary: ' + total + ' new (' + counts.Hot + ' hot)', body);
  } catch (err) { console.error(err); }
}

/** Run ONCE from the editor. Installs a 9am daily trigger and removes old duplicates first. */
function setupTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'dailyDigest') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('dailyDigest').timeBased().everyDays(1).atHour(9).create();
}

// Trim, cap length, and stop spreadsheet formula injection (=, +, -, @ at start).
function clean_(v) {
  var s = (v === undefined || v === null) ? '' : String(v).trim().slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
