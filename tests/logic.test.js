// Run: node tests/logic.test.js  (no dependencies)
const assert = require('assert');
const U = require('../js/util.js');
let n = 0;
function t(name, fn) { try { fn(); n++; console.log('ok   ' + name); } catch (e) { console.error('FAIL ' + name + '\n     ' + e.message); process.exitCode = 1; } }

t('groupIndian', () => { assert.strictEqual(U.groupIndian(1234567), '12,34,567'); assert.strictEqual(U.groupIndian(999), '999'); assert.strictEqual(U.groupIndian(1000), '1,000'); assert.strictEqual(U.groupIndian(45000), '45,000'); assert.strictEqual(U.groupIndian(100000), '1,00,000'); });
t('formatPrice buy', () => {
  assert.strictEqual(U.formatPrice(2800000, 'buy'), '₹ 28 Lakh'); assert.strictEqual(U.formatPrice(25000000, 'buy'), '₹ 2.5 Cr');
  assert.strictEqual(U.formatPrice(12000000, 'buy'), '₹ 1.2 Cr'); assert.strictEqual(U.formatPrice(8500000, 'buy'), '₹ 85 Lakh'); assert.strictEqual(U.formatPrice(95000, 'buy'), '₹ 95,000');
});
t('formatPrice rent + hindi + invalid', () => {
  assert.strictEqual(U.formatPrice(9000, 'rent'), '₹ 9,000/month'); assert.strictEqual(U.formatPrice(45000, 'rent', 'hi'), '₹ 45,000/माह');
  assert.strictEqual(U.formatPrice(4500000, 'buy', 'hi'), '₹ 45 लाख'); assert.strictEqual(U.formatPrice(0, 'buy'), 'Price on request'); assert.strictEqual(U.formatPrice('x', 'buy'), 'Price on request');
});
t('normalizePhone', () => {
  assert.strictEqual(U.normalizePhone('98765 43210'), '9876543210'); assert.strictEqual(U.normalizePhone('+91 98765-43210'), '9876543210');
  assert.strictEqual(U.normalizePhone('09876543210'), '9876543210'); assert.strictEqual(U.normalizePhone('5876543210'), null);
  assert.strictEqual(U.normalizePhone('98765'), null); assert.strictEqual(U.normalizePhone(''), null); assert.strictEqual(U.normalizePhone(null), null);
});
t('validateName', () => { assert.strictEqual(U.validateName('Al'), true); assert.strictEqual(U.validateName(' A '), false); assert.strictEqual(U.validateName(''), false); });

t('parseCSV basic + empty cells', () => {
  assert.deepStrictEqual(U.parseCSV('a,b,c\n1,,3\n'), [['a', 'b', 'c'], ['1', '', '3']]);
  assert.deepStrictEqual(U.parseCSV('a,b\n,\n'), [['a', 'b'], ['', '']]);
});
t('parseCSV quotes, commas, newlines, escaped quotes, CRLF, BOM', () => {
  const r = U.parseCSV('\uFEFFtitle,desc\r\n"Hello, world","line1\nline2"\r\n"He said ""hi""",x');
  assert.deepStrictEqual(r, [['title', 'desc'], ['Hello, world', 'line1\nline2'], ['He said "hi"', 'x']]);
});
t('parseCSV no trailing newline / empty last cell', () => { assert.deepStrictEqual(U.parseCSV('a,b\n1,'), [['a', 'b'], ['1', '']]); assert.deepStrictEqual(U.parseCSV(''), []); });
t('csvToProperties maps columns, pipes, skips bad/inactive rows', () => {
  const csv = 'title,type,price,bhk,area,locality,gallery,amenities,plan,description,title_hi,active\n' +
    '"3 BHK, Corner",buy,"85,00,000",3,1900,Basni,a.jpg | b.jpg,"Lift|Parking||",plan.svg,"Nice\nhome",तीन,yes\n' +
    'No price,buy,,2,1,X,,,,,,\n' + 'Hidden,rent,9000,1,500,Y,c.jpg,,,,,no\n' + ',,,,,,,,,,,\n';
  const p = U.csvToProperties(csv);
  assert.strictEqual(p.length, 1);
  assert.strictEqual(p[0].price, 8500000); assert.deepStrictEqual(p[0].gallery, ['a.jpg', 'b.jpg']); assert.deepStrictEqual(p[0].amenities, ['Lift', 'Parking']);
  assert.deepStrictEqual(p[0].title, { en: '3 BHK, Corner', hi: 'तीन' }); assert.strictEqual(p[0].desc, 'Nice\nhome'); assert.strictEqual(p[0].type, 'buy');
});

t('EMI P=50L r=8.5% n=240 ~ 43,391', () => {
  const r = U.emi(5000000, 8.5, 20);
  assert.strictEqual(Math.round(r.emi), 43391); assert.ok(Math.abs(r.total - r.emi * 240) < 1e-6); assert.ok(Math.abs(r.interest - (r.total - 5000000)) < 1e-6);
});
t('EMI zero rate and invalid', () => { assert.strictEqual(U.emi(1200000, 0, 10).emi, 10000); assert.strictEqual(U.emi(0, 8, 10).emi, 0); assert.strictEqual(U.emi(100, 8, 0).emi, 0); });

t('leadScore', () => {
  assert.strictEqual(U.leadScore('booking', '', ''), 'Hot'); assert.strictEqual(U.leadScore('plan_unlock', '', ''), 'Hot');
  assert.strictEqual(U.leadScore('quiz', 7500000, 'buy'), 'Hot'); assert.strictEqual(U.leadScore('quiz', 5000000, 'buy'), 'Warm');
  assert.strictEqual(U.leadScore('quiz', 20000000, 'rent'), 'Warm'); assert.strictEqual(U.leadScore('price_list', '', ''), 'Warm');
  assert.strictEqual(U.leadScore('exit_price_list', '', ''), 'Warm'); assert.strictEqual(U.leadScore('loan_check', '', ''), 'Warm');
  assert.strictEqual(U.leadScore('contact', '', ''), 'Cold');
});
console.log(n + ' tests passed' + (process.exitCode ? ' (with FAILURES)' : ''));
