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
