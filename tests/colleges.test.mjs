import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { parseRow, parsePipe, build, STATE_CODES } from '../tools/nirf-colleges.mjs';
import E from '../www/eligibility.js';

const ctx = { self: {} };
vm.runInNewContext(fs.readFileSync('www/colleges-india.js', 'utf8'), ctx);
const list = ctx.self.CCColleges;

test('generated file matches the saved NIRF lists', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(list)), build());
});

test('every college carries its source, year, official link, field and state', () => {
  const codes = new Set(Object.values(STATE_CODES));
  for (const c of list) {
    assert.ok(c.n && c.c, 'name and city: ' + JSON.stringify(c));
    assert.equal(c.year, 2025);
    assert.match(c.src, /NIRF India Rankings 2025/);
    assert.match(c.url, /^https:\/\/www\.nirfindia\.org\/Rankings\/2025\/\w+Ranking\.html$/);
    assert.ok(codes.has(c.state), 'state code: ' + c.n);
    assert.ok(Number.isInteger(c.rank) && c.rank > 0);
  }
});

test('every field in the data is reachable from some path', () => {
  const reach = new Set(E.PATHS.flatMap(p => [p.faculty, ...(p.also || [])]));
  const unreached = [...new Set(list.map(c => c.f))].filter(f => !reach.has(f));
  assert.deepEqual(unreached, ['Management'], 'only the MBA list (after graduation) has no path yet');
});

test('row parser splits multi-word cities and states', () => {
  assert.deepEqual(parseRow('IR-C-C-6376 Delhi College of Arts & Commerce More Details | | South West Delhi 63.11 30'),
    { id: 'IR-C-C-6376', n: 'Delhi College of Arts & Commerce', city: 'South West', state: 'DL', score: 63.11, rank: 30 });
  assert.equal(parseRow('IR-G-U-0200 X More Details | | Srinagar Jammu and Kashmir 65.81 7').state, 'JK');
  assert.equal(parsePipe('3|Indian Institute of Technology Bombay|Mumbai|Maharashtra').state, 'MH');
  assert.throws(() => parseRow('garbage'));
});

test('Colleges tab shows no simulated cutoffs, fees, placements or intakes', () => {
  const src = fs.readFileSync(new URL('../tools/source.html', import.meta.url), 'utf8');
  const start = src.indexOf('const colleges = [');
  const end = src.indexOf('\n];', start);
  const list = new Function('return ' + src.slice(start + 'const colleges = '.length, end + 3))();
  assert.ok(list.length > 10);
  for (const c of list) {
    for (const k of ['cat3', 'cutoff', 'fee', 'placement', 'hostel']) assert.ok(!(k in c), `${c.name} still has ${k}`);
    assert.doesNotMatch(c.programs || '', /intake|\d+\s*seats/i, c.name);
    assert.ok(c.cut && c.cut.label, `${c.name} has no cutoff source`);
    if (c.cut.url) assert.match(c.cut.url, /^https:\/\/(cetcell\.mahacet\.org|mcc\.nic\.in|josaa\.nic\.in)$/);
  }
  assert.doesNotMatch(src, /simulated|सिम्युलेट/i);
});
