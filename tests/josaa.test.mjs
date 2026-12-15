import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const ctx = { self: {} };
vm.runInNewContext(fs.readFileSync(new URL('../www/josaa2025.js', import.meta.url), 'utf8'), ctx);
const J = ctx.self.CCJosaa;

test('JoSAA data names its year, round and official source', () => {
  assert.equal(J.meta.year, 2025);
  assert.equal(J.meta.round, 6);
  assert.match(J.meta.url, /^https:\/\/josaa\.admissions\.nic\.in\//);
  assert.ok(J.meta.source.includes('JoSAA 2025'));
});

test('row counts match the official pages that were copied', () => {
  const iits = Object.keys(J.inst).filter(k => k.startsWith('IIT '));
  assert.equal(iits.length, 23);
  const iitRows = iits.flatMap(k => J.inst[k]);
  assert.equal(iitRows.filter(r => r[3] === 'GN').length, 303);
  assert.equal(iitRows.filter(r => r[3] === 'F').length, 297);
  assert.equal(J.inst['NIT Nagpur (VNIT)'].length, 208);
  assert.equal(J.inst['IIIT Nagpur'].length, 6);
  assert.equal(J.inst['IIIT Pune'].length, 4);
});

test('every row has a seat type, gender and opening rank not above closing rank', () => {
  for (const [k, rows] of Object.entries(J.inst)) for (const r of rows) {
    assert.equal(r.length, 6, k);
    assert.ok(['GN', 'F'].includes(r[3]), k);
    const num = v => typeof v === 'number' ? v : Number(String(v).replace(/P$/, ''));
    assert.ok(Number.isInteger(num(r[4])) && Number.isInteger(num(r[5])), `${k} ${r}`);
    if (typeof r[4] === typeof r[5]) assert.ok(num(r[4]) <= num(r[5]), `${k} ${r}`);
  }
});

test('spot check against the official page: IIT Kanpur CSE, OPEN, gender-neutral', () => {
  const r = J.inst['IIT Kanpur'].find(x => x[0].startsWith('Computer Science and Engineering') && x[2] === 'OPEN' && x[3] === 'GN');
  assert.deepEqual([r[4], r[5]], [147, 271]);
});

test('college names from the app lists find their JoSAA ranks', () => {
  const find = ctx.self.CCJosaaFind;
  assert.equal(find('Indian Institute of Technology Bombay'), 'IIT Bombay');
  assert.equal(find('Indian Institute of Technology (Banaras Hindu University) Varanasi'), 'IIT (BHU) Varanasi');
  assert.equal(find('NIT Nagpur (VNIT)'), 'NIT Nagpur (VNIT)');
  assert.equal(find('College of Engineering Pune'), null);
  assert.match(ctx.self.CCJosaaHTML('Indian Institute of Technology Kanpur'), /josaa\.admissions\.nic\.in/);
});
