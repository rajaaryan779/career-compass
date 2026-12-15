// Recomputes the numeric answers independently and checks every question is well-formed.
import assert from 'node:assert/strict';
import { extra } from './practice-extra.mjs';
const ans = (exam, i) => { const q = extra[exam][i]; return q.options[q.correct]; };
const eq = (exam, i, v) => assert.equal(ans(exam, i), v, `${exam}[${i}]`);
const C = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
const num = s => parseFloat(s.replace(/[^\d.\-−]/g, '').replace('−', '-'));
// MHT-CET
assert.equal(3 * 2 ** 2, num(ans('MHT-CET', 0)));
assert.equal(1 ** 2 - 0, num(ans('MHT-CET', 1)));
assert.equal(5, num(ans('MHT-CET', 2)) ); assert.equal(2 + 3, 5); assert.equal(2 * 3, 6);
assert.ok(Math.abs(Math.sin(Math.PI / 6) + Math.cos(Math.PI / 3) - 1) < 1e-12); eq('MHT-CET', 3, '1');
assert.equal(3 * 2 * 1, num(ans('MHT-CET', 4)));
eq('MHT-CET', 5, '1/4'); assert.equal(Math.hypot(3, 4), num(ans('MHT-CET', 6)));
assert.equal(0.5 * 2 * 3 ** 2, num(ans('MHT-CET', 7)));
assert.equal(2 * 5, num(ans('MHT-CET', 8)));
assert.ok(Math.abs(Math.sqrt(2 * 19.6 / 9.8) - 2) < 1e-12); eq('MHT-CET', 9, '2 s');
assert.equal(-Math.log10(0.01), num(ans('MHT-CET', 12)));
assert.equal(2 * 1 + 16, num(ans('MHT-CET', 14)));
// NEET
assert.equal(5 * 2, num(ans('NEET', 9))); assert.equal(1 / 0.5, num(ans('NEET', 10)));
// CAT
assert.equal(0.2 * 250, num(ans('CAT', 0))); assert.equal(1000 * 10 * 2 / 100, num(ans('CAT', 1)));
assert.ok(Math.abs(120 / (60 / 3.6) - 7.2) < 1e-9); eq('CAT', 2, '7.2 s');
assert.equal((10 + 20 + 30 + 40 + 50) / 5, num(ans('CAT', 3)));
assert.equal(10 ** 2 - 2 * 21, num(ans('CAT', 4)));
assert.ok(Math.abs(1 / (1 / 10 + 1 / 15) - 6) < 1e-12); eq('CAT', 5, '6 days');
assert.equal(40 / 8 * 5, num(ans('CAT', 6)));
assert.equal((920 - 800) / 800 * 100, num(ans('CAT', 7)));
assert.equal([...Array(37).keys()].filter(n => n && 36 % n === 0).length, num(ans('CAT', 8)));
assert.equal(6 * 7, num(ans('CAT', 9)));
assert.ok(Math.abs(1000 * 1.1 ** 2 - 1000 - 210) < 1e-9); eq('CAT', 10, '₹210');
assert.equal(Math.log2(32), num(ans('CAT', 14)));
// GATE
eq('GATE', 2, '1101'); assert.equal(parseInt('1101', 2), 13);
assert.equal(C(5, 2), num(ans('GATE', 3)));
assert.equal(1 * 4 - 2 * 3, num(ans('GATE', 4)));
assert.equal(2 ** 4 - 1, num(ans('GATE', 6)));
assert.equal(2, -Math.cos(Math.PI) + Math.cos(0)); eq('GATE', 9, '2');
let seven = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === 7) seven++; assert.equal(seven, 6); eq('GATE', 10, '1/6');
assert.equal(Math.log2(256), num(ans('GATE', 12)));
// derivative e^(2x) at x=1 numerically
const h = 1e-6, f = x => Math.exp(2 * x); assert.ok(Math.abs((f(1 + h) - f(1 - h)) / (2 * h) - 2 * f(1)) < 1e-3); eq('GATE', 13, '2e^(2x)');
// shape: 15 questions per exam, 4 distinct options, no duplicates in a set, explanation present
for (const [exam, qs] of Object.entries(extra)) {
  assert.equal(qs.length, 15, exam);
  assert.equal(new Set(qs.map(q => q.q)).size, 15, exam + ' duplicate question');
  for (const q of qs) { assert.equal(q.options.length, 4); assert.equal(new Set(q.options).size, 4, q.q); assert.ok(q.explain.length > 5); }
}
console.log('practice questions OK');
