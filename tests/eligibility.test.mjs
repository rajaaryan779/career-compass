import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const E = createRequire(import.meta.url)('../www/eligibility.js');

const run = (p, examYear = 2027) => Object.fromEntries(E.evaluate(p, { examYear }).paths.map(x => [x.id, x]));
const st = (p, id, y) => run(p, y)[id]?.status;

test('every path has a title in three languages and a dated source', () => {
  for (const p of E.PATHS) {
    for (const l of ['en', 'mr', 'hi']) assert.ok(p.title[l], `${p.id} title ${l}`);
    const s = E.SOURCES[p.source];
    assert.ok(s, `${p.id} source`);
    assert.ok(Number.isInteger(s.year) && s.year >= 2026, `${p.id} source year`);
    assert.match(s.checked, /^\d{4}-\d{2}-\d{2}$/, `${p.id} checked date`);
    assert.equal(typeof s.official, 'boolean');
  }
});

test('reasons come back in all three languages with no empty placeholders', () => {
  const r = E.evaluate({ stage: '12', state: 'MH', subjects: ['physics', 'chemistry', 'maths', 'english'], pcm: 60, pct12: 80, passYear: 2026, dob: '2008-05-01', category: 'open' }, { examYear: 2027 });
  for (const p of r.paths) for (const m of p.reasons) for (const l of ['en', 'mr', 'hi']) {
    assert.ok(m[l] && !/\{\w+\}/.test(m[l]), `${p.id} ${l}: ${m[l]}`);
  }
});

test('validateProfile keeps good fields, rejects bad ones and drops unknown ones', () => {
  const r = E.validateProfile({ stage: '10', state: 'MH', marks10: 72.5, category: 'obc', hack: '<script>' });
  assert.equal(r.ok, true);
  assert.deepEqual(r.value, { stage: '10', state: 'MH', marks10: 72.5, category: 'obc' });
  const bad = E.validateProfile({ stage: '11', marks10: 120, subjects: ['physics', 'physics'], dob: '2008-13-40', state: 'XX' });
  assert.equal(bad.ok, false);
  for (const f of ['stage', 'marks10', 'subjects', 'dob', 'state']) assert.ok(bad.errors.includes(f), f);
  assert.equal(E.validateProfile(null).ok, false);
});

test('after Class 10 in Maharashtra: 35% is the polytechnic line', () => {
  assert.equal(st({ stage: '10', state: 'MH', marks10: 35 }, 'polytechnic'), 'eligible');
  assert.equal(st({ stage: '10', state: 'MH', marks10: 34.9 }, 'polytechnic'), 'not_eligible');
  assert.equal(st({ stage: '10', state: 'MH' }, 'polytechnic'), 'check');
  assert.equal(st({ stage: '10', state: 'KA', marks10: 90 }, 'polytechnic'), 'check', 'other states are not guessed');
});

test('after Class 10: streams and ITI open on passing, wait while appearing', () => {
  const r = run({ stage: '10', state: 'MH', marks10: 50 });
  for (const id of ['fyjc-science', 'fyjc-commerce', 'fyjc-arts', 'iti']) assert.equal(r[id].status, 'eligible', id);
  assert.equal(r['jee-main'], undefined, 'Class 12 paths are not shown at Class 10');
  assert.equal(st({ stage: '10', state: 'MH', appearing: true }, 'fyjc-science'), 'check');
});

test('JEE Main: subjects and the three-year window', () => {
  const p = { stage: '12', subjects: ['physics', 'chemistry', 'maths', 'english'], passYear: 2026 };
  assert.equal(st(p, 'jee-main', 2027), 'eligible');
  assert.equal(st({ ...p, passYear: 2025 }, 'jee-main', 2027), 'eligible');
  assert.equal(st({ ...p, passYear: 2024 }, 'jee-main', 2027), 'not_eligible');
  assert.equal(st({ ...p, passYear: 2024 }, 'jee-main', 2026), 'eligible', '2026 bulletin took 2024 passers');
  assert.equal(st({ ...p, subjects: ['physics', 'chemistry', 'biology', 'english'] }, 'jee-main'), 'not_eligible', 'no maths');
  assert.equal(st({ ...p, subjects: ['physics', 'maths', 'biotech'] }, 'jee-main'), 'eligible', 'biotech counts as the third subject');
});

test('JEE Main: NIT 75% note uses 65% for SC, ST and PwD', () => {
  const base = { stage: '12', subjects: ['physics', 'chemistry', 'maths'], passYear: 2026 };
  const en = p => run(p)['jee-main'].reasons.map(r => r.en).join(' ');
  assert.match(en({ ...base, pct12: 75 }), /Also meets the 75% rule/);
  assert.match(en({ ...base, pct12: 74 }), /need 75%/);
  assert.match(en({ ...base, pct12: 66, category: 'sc' }), /\(65% for your category\)/);
  assert.match(en({ ...base, pct12: 66, pwd: true }), /65%/);
});

test('JEE Advanced: age limit with SC/ST relaxation, attempt window, always needs the JEE Main rank', () => {
  const p = { stage: '12', subjects: ['physics', 'chemistry', 'maths'], passYear: 2026, dob: '2008-01-01', category: 'open' };
  assert.equal(st(p, 'jee-adv', 2027), 'check', 'rank is still to come');
  assert.equal(st({ ...p, dob: '2002-09-30' }, 'jee-adv', 2027), 'not_eligible');
  assert.equal(st({ ...p, dob: '2002-10-01' }, 'jee-adv', 2027), 'check');
  assert.equal(st({ ...p, dob: '1997-10-01', category: 'st' }, 'jee-adv', 2027), 'check', '5-year relaxation');
  assert.equal(st({ ...p, dob: '1997-09-30', category: 'st' }, 'jee-adv', 2027), 'not_eligible');
  assert.equal(st({ ...p, passYear: 2027, appearing: true }, 'jee-adv', 2027), 'check');
  assert.equal(st({ ...p, passYear: 2025 }, 'jee-adv', 2027), 'not_eligible', '2027 takes first attempts in 2026 or 2027 only');
  assert.equal(st({ ...p, subjects: ['physics', 'maths'] }, 'jee-adv', 2027), 'not_eligible');
});

test('NEET: 50% open, 40% reserved, age 17 by 31 Dec, PwD sent to the bulletin', () => {
  const p = { stage: '12', subjects: ['physics', 'chemistry', 'biology', 'english'], pcb: 50, dob: '2009-12-31', category: 'open' };
  assert.equal(st(p, 'neet', 2026), 'eligible');
  assert.equal(st({ ...p, pcb: 49.9 }, 'neet', 2026), 'not_eligible');
  assert.equal(st({ ...p, pcb: 40, category: 'obc' }, 'neet', 2026), 'eligible');
  assert.equal(st({ ...p, pcb: 40, category: 'ews' }, 'neet', 2026), 'not_eligible', 'EWS follows the general 50%');
  assert.equal(st({ ...p, dob: '2010-01-01' }, 'neet', 2026), 'not_eligible');
  assert.equal(st({ ...p, pwd: true }, 'neet', 2026), 'check');
  assert.equal(st({ ...p, subjects: ['physics', 'chemistry', 'biology'] }, 'neet', 2026), 'not_eligible', 'English needed');
});

test('MHT CET engineering: 45% open, 40% reserved/EWS/PwD, Maharashtra candidates only', () => {
  const p = { stage: '12', state: 'MH', subjects: ['physics', 'chemistry', 'maths'], pcm: 45, category: 'open' };
  assert.equal(st(p, 'mhtcet-engg'), 'eligible');
  assert.equal(st({ ...p, pcm: 44 }, 'mhtcet-engg'), 'not_eligible');
  assert.equal(st({ ...p, pcm: 40, category: 'ews' }, 'mhtcet-engg'), 'eligible');
  assert.equal(st({ ...p, pcm: 40, pwd: true }, 'mhtcet-engg'), 'eligible');
  assert.equal(st({ ...p, state: 'GJ' }, 'mhtcet-engg'), 'check');
});

test('NDA: birth window and wings', () => {
  const p = { stage: '12', dob: '2009-06-01', subjects: ['physics', 'maths', 'chemistry'] };
  assert.equal(st(p, 'nda'), 'eligible');
  assert.equal(st({ ...p, dob: '2008-01-01' }, 'nda'), 'not_eligible');
  assert.equal(st({ ...p, dob: '2011-06-01' }, 'nda'), 'check');
  const en = run({ ...p, subjects: ['economics', 'accounts', 'english'] }).nda.reasons.map(r => r.en).join(' ');
  assert.match(en, /only the Army wing/);
});

test('after diploma in Maharashtra: direct second year at 45% / 40%', () => {
  assert.equal(st({ stage: 'diploma', state: 'MH', diplomaPct: 45 }, 'dse'), 'eligible');
  assert.equal(st({ stage: 'diploma', state: 'MH', diplomaPct: 42, category: 'open' }, 'dse'), 'not_eligible');
  assert.equal(st({ stage: 'diploma', state: 'MH', diplomaPct: 42, category: 'sc' }, 'dse'), 'eligible');
  assert.equal(st({ stage: 'diploma', state: 'UP', diplomaPct: 80 }, 'dse'), 'check');
});

test('results are sorted: eligible first, then to check, then not eligible', () => {
  const r = E.evaluate({ stage: '12', state: 'MH', subjects: ['physics', 'chemistry', 'biology', 'english'], pcb: 70, passYear: 2026, dob: '2008-03-01' }, { examYear: 2027 }).paths;
  const rank = { eligible: 0, check: 1, not_eligible: 2 };
  for (let i = 1; i < r.length; i++) assert.ok(rank[r[i - 1].status] <= rank[r[i].status]);
});

test('exam cycle switches in July', () => {
  assert.equal(E.upcomingYear(new Date('2026-06-30T00:00:00Z')), 2026);
  assert.equal(E.upcomingYear(new Date('2026-07-01T00:00:00Z')), 2027);
});

test('collegesFor matches faculty; national paths list every state with the student\'s own first', () => {
  const list = [{ n: 'A', f: 'Engineering' }, { n: 'B', f: 'Medical' }, { n: 'C', f: 'Multi-faculty' }, { n: 'D', f: 'Engineering', state: 'KA', rank: 3 }, { n: 'E', f: 'Engineering', state: 'KA', rank: 1 }];
  const eng = E.PATHS.find(p => p.id === 'jee-main');
  assert.deepEqual(E.collegesFor(eng, list, 'MH').map(c => c.n), ['A', 'C', 'E', 'D']);
  assert.deepEqual(E.collegesFor(eng, list, 'KA').map(c => c.n), ['E', 'D', 'A', 'C']);
  assert.deepEqual(E.collegesFor(E.PATHS.find(p => p.id === 'iti'), list, 'MH'), []);
});

test('state-only paths keep to that state, NEET includes dental colleges, duplicates drop', () => {
  const list = [{ n: 'A', f: 'Engineering' }, { n: 'D', f: 'Engineering', state: 'KA' }, { n: 'M', f: 'Medical', state: 'DL' }, { n: 'M', f: 'Dental', state: 'DL' }, { n: 'T', f: 'Dental', state: 'TN' }];
  assert.deepEqual(E.collegesFor(E.PATHS.find(p => p.id === 'mhtcet-engg'), list, 'MH').map(c => c.n), ['A']);
  assert.deepEqual(E.collegesFor(E.PATHS.find(p => p.id === 'neet'), list, 'MH').map(c => c.n), ['M', 'T']);
});

const twelve = { stage: '12', state: 'MH', board: 'state', category: 'open', stream: 'science', subjects: ['physics', 'chemistry', 'maths', 'english'], pct12: 72, pcm: 70 };
const pathOf = (p, id) => E.evaluate(p).paths.find(x => x.id === id);

test('CLAT uses 45% (40% for SC/ST/PwD) from the consortium page', () => {
  assert.equal(pathOf({ ...twelve, pct12: 44 }, 'clat').status, 'not_eligible');
  assert.equal(pathOf({ ...twelve, pct12: 44, category: 'sc' }, 'clat').status, 'eligible');
  assert.equal(pathOf({ ...twelve, pct12: 46 }, 'clat').status, 'eligible');
  assert.equal(pathOf({ ...twelve, pct12: undefined }, 'clat').status, 'check');
});

test('B.Arch needs Physics and Maths plus one more listed subject and 45%', () => {
  assert.equal(pathOf(twelve, 'barch').status, 'eligible');
  assert.equal(pathOf({ ...twelve, pct12: 40 }, 'barch').status, 'not_eligible');
  assert.equal(pathOf({ ...twelve, subjects: ['physics', 'chemistry', 'biology', 'english'] }, 'barch').status, 'not_eligible');
});

test('B.Pharm needs Physics, Chemistry and Maths or Biology; marks are left to check', () => {
  assert.equal(pathOf(twelve, 'bpharm').status, 'check');
  assert.equal(pathOf({ ...twelve, stream: 'commerce', subjects: ['accounts', 'economics', 'english'] }, 'bpharm').status, 'not_eligible');
});

test('Agriculture uses ICAR 50% (40% for SC/ST/PwD)', () => {
  assert.equal(pathOf(twelve, 'agri').status, 'eligible');
  assert.equal(pathOf({ ...twelve, pct12: 45 }, 'agri').status, 'not_eligible');
  assert.equal(pathOf({ ...twelve, pct12: 45, category: 'st' }, 'agri').status, 'eligible');
});

test('every path names a dated source', () => {
  for (const p of E.PATHS) {
    const s = E.SOURCES[p.source];
    assert.ok(s, p.id + ' has no source');
    assert.ok(Number.isInteger(s.year) && s.checked, p.id + ' source has no year or check date');
  }
});

test('an empty or stage-less profile gives no paths instead of throwing', () => {
  assert.deepEqual(E.evaluate({}).paths, []);
  assert.deepEqual(E.evaluate(null).paths, []);
});
