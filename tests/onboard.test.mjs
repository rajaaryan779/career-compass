import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const R = createRequire(import.meta.url)('../www/onboard.js');
const E = createRequire(import.meta.url)('../www/eligibility.js');

const base = { seenSplash: true, signedIn: false, hasProfile: false, skippedLogin: false, skippedQuestions: false };

test('first visit shows the full splash and then login', () => {
  assert.deepEqual(R.plan({ ...base, seenSplash: false }), { splash: 'full', next: 'login' });
});
test('signed-in students skip the splash; with details saved they go straight into the app', () => {
  assert.deepEqual(R.plan({ ...base, signedIn: true, hasProfile: true }), { splash: null, next: 'app' });
  assert.deepEqual(R.plan({ ...base, signedIn: true }), { splash: null, next: 'questions' });
  assert.deepEqual(R.plan({ ...base, signedIn: true, skippedQuestions: true }), { splash: null, next: 'app' });
});
test('later visits without an account: a brief splash, then login unless they chose to go on without one', () => {
  assert.deepEqual(R.plan(base), { splash: 'brief', next: 'login' });
  assert.deepEqual(R.plan({ ...base, skippedLogin: true }), { splash: 'brief', next: 'app' });
});
test('after signing in, saved details skip the questions', () => {
  assert.equal(R.afterLogin(true), 'app');
  assert.equal(R.afterLogin(false), 'questions');
});
test('Class 12 gets a stream and subjects screen; other stages do not', () => {
  assert.deepEqual(R.questionsFor('12'), ['stage', 'stream', 'marks', 'category', 'state']);
  assert.deepEqual(R.questionsFor('10'), ['stage', 'marks', 'category', 'state']);
  assert.deepEqual(R.questionsFor('diploma'), ['stage', 'marks', 'category', 'state']);
  assert.deepEqual(R.questionsFor(undefined), ['stage', 'marks', 'category', 'state']);
});
test('every field a screen asks for is one the profile accepts', () => {
  const known = new Set(['state', 'board', 'stage', 'appearing', 'passYear', 'marks10', 'stream', 'subjects', 'pct12', 'pcm', 'pcb', 'diplomaPct', 'category', 'pwd', 'dob']);
  for (const st of ['10', '12', 'diploma']) for (const q of R.questionsFor(st)) for (const f of R.fieldsFor(q, st)) assert.ok(known.has(f), `${st}/${q}/${f}`);
});
test('switching stage drops answers that belong to the old stage', () => {
  const p = R.tidy({ stage: '10', marks10: 82.4, pct12: 70, pcm: 65, stream: 'science', diplomaPct: 60, state: 'MH' });
  assert.deepEqual(p, { stage: '10', marks10: 82.4, state: 'MH' });
  assert.equal(R.tidy({ stage: '12', pct12: 70 }).pct12, 70);
  assert.equal(R.tidy({ stage: 'diploma', diplomaPct: 60 }).diplomaPct, 60);
});
test('a profile finished through the questions passes the same checks as the profile page', () => {
  const p = R.tidy({ stage: '12', board: 'state', stream: 'science', subjects: ['physics', 'chemistry', 'maths'].filter(s => E.SUBJECTS.includes(s)), pct12: 78, pcm: 81, marks10: 85, appearing: false, passYear: 2026, category: 'open', pwd: false, state: 'MH' });
  const r = E.validateProfile(p);
  assert.equal(r.ok, true, JSON.stringify(r.errors));
});
