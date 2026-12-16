import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const dir = new URL('../www/dir/school/', import.meta.url);
const files = readdirSync(dir).filter(f => /^[A-Z]{2}\.json$/.test(f));

test('one small school list per state, each with its source', () => {
  assert.ok(files.length >= 36);
  for (const f of files) {
    const d = JSON.parse(readFileSync(new URL(f, dir)));
    assert.equal(d.state, f.slice(0, 2));
    for (const k of ['poly', 'iti', 'jc']) {
      if (!d[k]) continue;
      assert.ok(d[k].src && /^https:\/\//.test(d[k].url) && /^\d{4}-\d{2}-\d{2}$/.test(d[k].asOn), `${f} ${k} source`);
      for (const r of d[k].rows) assert.ok(r[0] && !/^\d+\s*-/.test(r[0]), `${f} ${k} name ${r[0]}`);
    }
    assert.ok(readFileSync(new URL(f, dir)).length < 400_000, `${f} stays small`);
  }
});

test('Maharashtra polytechnics come from AISHE', () => {
  const d = JSON.parse(readFileSync(new URL('MH.json', dir)));
  assert.ok(d.poly.rows.length > 600);
  assert.ok(d.poly.rows.some(r => /Government Polytechnic/i.test(r[0])));
  assert.match(d.poly.src, /AISHE/);
});
