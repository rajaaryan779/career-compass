import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('www/quiz.js', 'utf8'), ctx);
const Q = ctx.CCQuizCore;
const pool = id => JSON.parse(fs.readFileSync(`www/qb/${Q.EXAMS.find(e => e.id === id).file}.json`, 'utf8'));

test('every exam in paper mode has a question pool with well-formed questions', () => {
  for (const e of Q.EXAMS) {
    const p = pool(e.id);
    assert.ok(p.length >= 60 * 10, e.id + ' has room for at least 10 full papers');
    for (const q of p) {
      assert.equal(typeof q.q, 'string'); assert.equal(q.options.length, 4);
      assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 4, e.id + ': ' + q.q);
      assert.ok(q.explain, 'every question has an explanation: ' + q.q);
    }
  }
});

test('Maharashtra exams come first', () => {
  assert.deepEqual([...Q.EXAMS.slice(0, 2).map(e => e.id)], ['MHT-CET', 'MPSC']);
});

test('a paper is the same on every retake, and papers of one size never share a question', () => {
  const p = pool('MHT-CET');
  const a = Q.makePaper(p, 'MHT-CET', 30, 3), b = Q.makePaper(p, 'MHT-CET', 30, 3);
  assert.deepEqual(a, b);
  const seen = new Set();
  for (let n = 1; n <= Q.paperCount(p.length, 30); n++) for (const q of Q.makePaper(p, 'MHT-CET', 30, n)) { assert.ok(!seen.has(q), 'repeated question'); seen.add(q); }
  assert.equal(seen.size, Q.paperCount(p.length, 30) * 30);
  assert.throws(() => Q.makePaper(p, 'MHT-CET', 30, 0)); assert.throws(() => Q.makePaper(p, 'MHT-CET', 30, 9999));
  assert.notDeepEqual(Q.makePaper(pool('NEET'), 'NEET', 15, 1).map(q => q.q), Q.makePaper(pool('NEET'), 'NEET', 15, 2).map(q => q.q));
});

test('scoring counts right, wrong and skipped, with both practice markings', () => {
  const qs = [{ correct: 0 }, { correct: 1 }, { correct: 2 }, { correct: 3 }];
  const ans = { 0: 0, 1: 1, 2: 0 }; // 2 right, 1 wrong, 1 skipped
  const s = Q.score(qs, ans, 'simple');
  assert.deepEqual([s.correct, s.wrong, s.skipped, s.score, s.max], [2, 1, 1, 2, 4]);
  const n = Q.score(qs, ans, 'negative');
  assert.deepEqual([n.score, n.max], [7, 16]);
  assert.equal(Q.pct(Q.score(qs, { 0: 1, 1: 0, 2: 0, 3: 0 }, 'negative')), 0, 'a negative score shows as 0%');
});

test('history keeps the last 50 attempts per exam and summarises them', () => {
  let h = {};
  for (let i = 1; i <= 55; i++) h = Q.addHistory(h, 'NEET', { paper: i, size: 15, score: i % 16, max: 15, at: '2026-12-16T00:00:00Z' });
  assert.equal(h.NEET.length, Q.MAX_PER_EXAM); assert.equal(h.NEET[0].paper, 6);
  const s = Q.summary([{ score: 6, max: 10 }, { score: 9, max: 10 }].map(r => ({ ...r, at: 'x' })));
  assert.deepEqual([s.attempts, s.best, s.last, s.change], [2, 90, 90, 30]);
  assert.equal(Q.summary([]), null);
});

test('stored history is cleaned: unknown exams and broken records are dropped', () => {
  const h = Q.cleanHistory({ NEET: [{ paper: 1, size: 15, score: 3, max: 15, at: 'x' }, { paper: 'x' }], Hacker: [{ paper: 1, size: 15, score: 1, max: 15, at: 'x' }] });
  assert.deepEqual([...Object.keys(h)], ['NEET']); assert.equal(h.NEET.length, 1);
  assert.deepEqual(JSON.parse(JSON.stringify(Q.cleanHistory('junk'))), {});
});

test('suggestions follow the eligibility paths still open, Maharashtra exam first', () => {
  const paths = [{ id: 'jee-main', status: 'eligible' }, { id: 'mhtcet-engg', status: 'check' }, { id: 'neet', status: 'not_eligible' }, { id: 'cuet', status: 'eligible' }];
  assert.deepEqual([...Q.suggest({ state: 'MH' }, paths)], ['MHT-CET', 'JEE Main']);
  assert.deepEqual([...Q.suggest({ state: 'KA' }, paths)], ['JEE Main', 'MHT-CET']);
  assert.deepEqual([...Q.suggest({ state: 'MH' }, [])], []);
});

test('suggestions work with the real eligibility rules for a Maharashtra PCM student', () => {
  const ectx = {}; vm.createContext(ectx);
  vm.runInContext(fs.readFileSync('www/eligibility.js', 'utf8'), ectx);
  const E = ectx.CCElig;
  const prof = { state: 'MH', stage: '12', stream: 'science', subjects: ['physics', 'chemistry', 'maths', 'english'], pct12: 78, pcm: 70, marks10: 80, category: 'open', passYear: 2026 };
  const s = Q.suggest(prof, E.evaluate(prof, { now: new Date('2026-12-16') }).paths);
  assert.equal(s[0], 'MHT-CET'); assert.ok(s.includes('JEE Main')); assert.ok(!s.includes('NEET'));
});

test('paper mode is loaded, cached offline, saves to the account and says its questions are not real papers', () => {
  assert.match(fs.readFileSync('www/index.html', 'utf8'), /quiz\.js\?v=/);
  assert.match(fs.readFileSync('www/sw.js', 'utf8'), /'quiz\.js'/);
  assert.match(fs.readFileSync('www/backend.js', 'utf8'), /window\.CCQuizSync = async/);
  const src = fs.readFileSync('www/quiz.js', 'utf8');
  assert.match(src, /not a real exam paper/);
  assert.doesNotMatch(src, /innerHTML\s*=\s*[^`'"]*\+\s*q\.q/); // question text always goes through esc()
});
