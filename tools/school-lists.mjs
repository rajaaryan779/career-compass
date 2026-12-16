// Builds www/dir/school/<ST>.json: small per-state lists for the Class 10 paths
// (polytechnic, ITI, junior college), so the profile loads only one small file.
// Polytechnics come from the AISHE standalone rows already in www/dir/<ST>.json.
// ITI and junior-college lists are added here only from official files in data/school/.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
const dir = new URL('../www/dir/', import.meta.url);
const out = new URL('../www/dir/school/', import.meta.url);
const index = JSON.parse(readFileSync(new URL('index.json', dir)));
const asOn = index.kinds.s.asOn;
const cleanName = n => String(n).replace(/^\d+\s*-\s*/, '').trim();
const counts = {};
for (const f of readdirSync(dir)) {
  if (!/^[A-Z]{2}\.json$/.test(f)) continue;
  const st = f.slice(0, 2);
  const d = JSON.parse(readFileSync(new URL(f, dir)));
  // s cols: id, n, d, y, loc, t, m
  const poly = (d.s || []).filter(r => r[5] === 'Technical/Polytechnic')
    .map(r => [cleanName(r[1]), r[2] || '', r[6] || '', r[3] || ''])
    .sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]));
  const lists = {
    poly: { src: index.source.name, url: index.source.url, asOn, cols: ['n', 'district', 'management', 'estd'], rows: poly },
  };
  for (const k of ['iti', 'jc']) {
    const p = new URL(`../data/school/${k}-${st}.json`, import.meta.url);
    if (!existsSync(p)) continue;
    const L = JSON.parse(readFileSync(p));
    if (L.cols && L.cols[3] === 'trades') {
      // store each trade name once per state and refer to it by number, to keep the file small
      const names = [...new Set(L.rows.flatMap(r => r[3] ? r[3].split('; ') : []))].sort();
      const ix = new Map(names.map((n, i) => [n, i]));
      L.tradeNames = names;
      L.cols = [...L.cols.slice(0, 3), 'trade numbers'];
      L.rows = L.rows.map(r => [r[0], r[1], r[2], r[3] ? r[3].split('; ').map(t => ix.get(t)) : []]);
    }
    lists[k] = L;
  }
  counts[st] = Object.fromEntries(Object.entries(lists).map(([k, v]) => [k, v.rows.length]));
  writeFileSync(new URL(`${st}.json`, out), JSON.stringify({ state: st, ...lists }));
}
writeFileSync(new URL('counts.json', out), JSON.stringify(counts, null, 0));
console.log(JSON.stringify(counts));
