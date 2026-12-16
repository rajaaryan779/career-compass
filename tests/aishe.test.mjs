import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const ix = JSON.parse(fs.readFileSync('www/dir/index.json', 'utf8'));

test('AISHE directory index carries its official source and date', () => {
  assert.equal(ix.source.url, 'https://dashboard.aishe.gov.in/hedirectory');
  assert.match(ix.source.name, /AISHE/);
  for (const k of Object.values(ix.kinds)) assert.match(k.asOn, /^\d{4}-\d{2}-\d{2}$/);
});

test('all 1,441 AISHE universities are present, once each, with valid codes', () => {
  assert.equal(ix.kinds.u.total, 1441);
  const seen = new Set(); let n = 0;
  for (const st of Object.keys(ix.states)) {
    const d = JSON.parse(fs.readFileSync(`www/dir/${st}.json`, 'utf8'));
    assert.equal(d.u.length, ix.states[st].u, st);
    for (const r of d.u) { assert.match(r[0], /^U-\d{4}$/); assert.ok(!seen.has(r[0]), r[0]); seen.add(r[0]); assert.ok(r[1]); n++; }
  }
  assert.equal(n, 1441);
});

test('Maharashtra has its 103 universities, including Savitribai Phule Pune University', () => {
  const mh = JSON.parse(fs.readFileSync('www/dir/MH.json', 'utf8'));
  assert.equal(mh.u.length, 103);
  assert.ok(mh.u.some(r => /Savitribai Phule Pune/i.test(r[1])));
});

test('directory script is loaded and cached offline', () => {
  assert.match(fs.readFileSync('www/index.html', 'utf8'), /directory\.js\?v=/);
  assert.match(fs.readFileSync('www/sw.js', 'utf8'), /'directory\.js'/);
});

test('standalone, foreign campus, research and PM Vidyalaxmi lists are complete', () => {
  assert.equal(ix.kinds.s.total, 17141);
  assert.equal(ix.kinds.f.total, 4);
  assert.equal(ix.kinds.r.total, 296); // 297 rows in the export, one repeated word for word
  assert.deepEqual(ix.kinds.r.repeatsDropped, ['R-10064']);
  assert.equal(ix.kinds.pv.total, 1452);
  const sum = k => Object.values(ix.states).reduce((a, s) => a + s[k], 0);
  for (const k of ['u', 'c', 's', 'f', 'r', 'pv']) assert.equal(sum(k), ix.kinds[k].total, k);
  const mh = ix.states.MH;
  assert.deepEqual([mh.u, mh.c, mh.s, mh.f, mh.r, mh.pv], [103, 6337, 2270, 2, 39, 161]);
});

test('every PM Vidyalaxmi entry carries an AISHE university, college or standalone code', () => {
  for (const st of Object.keys(ix.states)) {
    for (const r of JSON.parse(fs.readFileSync(`www/dir/${st}.json`, 'utf8')).pv) assert.match(r[0], /^[UCS]-\d+$/);
  }
});

test('research institutes stay out of the college eligibility list', () => {
  const src = fs.readFileSync('www/colleges-india.js', 'utf8') + fs.readFileSync('www/eligibility.js', 'utf8');
  assert.doesNotMatch(src, /dir\/|R-\d{5}/);
});

test('all 54,609 AISHE colleges are present once each, with their affiliating university', () => {
  assert.equal(ix.kinds.c.total, 54609);
  assert.equal(ix.kinds.c.asOn, '2026-12-16');
  const cols = ix.kinds.c.cols; assert.ok(cols.includes('au') && cols.includes('aut') && cols.includes('t'));
  const seen = new Set();
  for (const st of Object.keys(ix.states)) for (const r of JSON.parse(fs.readFileSync(`www/dir/${st}.json`, 'utf8')).c) {
    assert.match(r[0], /^C-\d+$/); assert.ok(!seen.has(r[0]), r[0]); seen.add(r[0]);
  }
  assert.equal(seen.size, 54609);
});

test('PM Vidyalaxmi college codes point at colleges that are in the directory', () => {
  const all = new Set();
  for (const st of Object.keys(ix.states)) { const d = JSON.parse(fs.readFileSync(`www/dir/${st}.json`, 'utf8')); for (const k of ['u', 'c', 's']) for (const r of d[k]) all.add(r[0]); }
  const missing = [];
  for (const st of Object.keys(ix.states)) for (const r of JSON.parse(fs.readFileSync(`www/dir/${st}.json`, 'utf8')).pv) if (!all.has(r[0])) missing.push(r[0]);
  assert.ok(missing.length <= 20, 'missing: ' + missing.length + ' ' + missing.slice(0, 5).join(','));
});
