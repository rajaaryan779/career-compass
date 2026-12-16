// Builds www/dir/index.json and one www/dir/<STATE>.json per state from the AISHE HE Directory
// exports saved in data-src/aishe/ (see tools/aishe-xlsx.py for how they are made).
// Source: AISHE Higher Education Directory, Department of Higher Education, Ministry of Education,
// https://dashboard.aishe.gov.in/hedirectory . Rows are copied as published; nothing is added.
// Run: node tools/aishe-directory.mjs
import fs from 'node:fs';

const DIR = 'data-src/aishe';
const OUT = 'www/dir';
export const SOURCE = {
  name: 'AISHE Higher Education Directory, Department of Higher Education, Ministry of Education',
  url: 'https://dashboard.aishe.gov.in/hedirectory',
};
export const KINDS = { universities: 'u', colleges: 'c', standalone: 's' };
export const STATES = {
  'Andaman and Nicobar Islands': 'AN', 'Andhra Pradesh': 'AP', 'Arunachal Pradesh': 'AR', 'Assam': 'AS', 'Bihar': 'BR',
  'Chandigarh': 'CH', 'Chhattisgarh': 'CG', 'The Dadra and Nagar Haveli and Daman and Diu': 'DN',
  'Dadra and Nagar Haveli and Daman and Diu': 'DN', 'Delhi': 'DL', 'Goa': 'GA', 'Gujarat': 'GJ', 'Haryana': 'HR',
  'Himachal Pradesh': 'HP', 'Jammu and Kashmir': 'JK', 'Jharkhand': 'JH', 'Karnataka': 'KA', 'Kerala': 'KL', 'Ladakh': 'LA',
  'Lakshadweep': 'LD', 'Madhya Pradesh': 'MP', 'Maharashtra': 'MH', 'Manipur': 'MN', 'Meghalaya': 'ML', 'Mizoram': 'MZ',
  'Nagaland': 'NL', 'Odisha': 'OD', 'Puducherry': 'PY', 'Punjab': 'PB', 'Rajasthan': 'RJ', 'Sikkim': 'SK',
  'Tamil Nadu': 'TN', 'Telangana': 'TS', 'Tripura': 'TR', 'Uttar Pradesh': 'UP', 'Uttarakhand': 'UK', 'West Bengal': 'WB',
};
// Column names in the exports -> short keys in the app's files. An unknown column stops the build.
const COLS = {
  'aishe code': 'id', 'name': 'n', 'state': 'st', 'district': 'd', 'website': 'w', 'web url': 'w',
  'year of establishment': 'y', 'location': 'loc', 'college type': 't', 'university type': 't', 'standalone type': 't',
  'type': 't', 'management': 'm', 'affiliated university name': 'au', 'affiliated university type': 'aut',
  'ministry/body': 'mb', 'ministry': 'mb', 'body': 'mb',
};

export function readKind(kind) {
  const file = `${DIR}/${kind}.tsv`;
  if (!fs.existsSync(file)) return null;
  const meta = JSON.parse(fs.readFileSync(`${DIR}/${kind}.meta.json`, 'utf8'));
  const [head, ...lines] = fs.readFileSync(file, 'utf8').trimEnd().split('\n');
  const keys = head.split('\t').map(h => {
    const k = COLS[h.trim().toLowerCase()];
    if (!k) throw new Error(`${kind}: unknown column "${h}"`);
    return k;
  });
  const rows = lines.map((l, i) => {
    const v = l.split('\t');
    const o = Object.fromEntries(keys.map((k, j) => [k, (v[j] || '').trim()]));
    if (!o.id || !o.n) throw new Error(`${kind} line ${i + 2}: missing code or name`);
    o.state = STATES[o.st];
    if (!o.state) throw new Error(`${kind} line ${i + 2}: unknown state "${o.st}"`);
    if (!/^\d{4}$/.test(o.y)) o.y = '';
    return o;
  });
  if (rows.length !== meta.rows) throw new Error(`${kind}: ${rows.length} rows but meta says ${meta.rows}`);
  const ids = new Set();
  for (const r of rows) { if (ids.has(r.id)) throw new Error(`${kind}: duplicate code ${r.id}`); ids.add(r.id); }
  return { meta, keys: keys.filter(k => k !== 'st'), rows };
}

export function build() {
  const index = { source: SOURCE, kinds: {}, states: {} };
  const perState = {};
  for (const [kind, key] of Object.entries(KINDS)) {
    const got = readKind(kind);
    if (!got) continue;
    index.kinds[key] = { kind, asOn: got.meta.asOn, total: got.rows.length, cols: got.keys };
    for (const r of got.rows) {
      const s = (perState[r.state] ||= { name: r.st, u: [], c: [], s: [] });
      s[key].push(got.keys.map(k => r[k]));
    }
  }
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  for (const [code, s] of Object.entries(perState).sort()) {
    for (const k of ['u', 'c', 's']) s[k].sort((a, b) => a[1].localeCompare(b[1]));
    fs.writeFileSync(`${OUT}/${code}.json`, JSON.stringify({ state: code, u: s.u, c: s.c, s: s.s }));
    index.states[code] = { name: s.name, u: s.u.length, c: s.c.length, s: s.s.length };
  }
  fs.writeFileSync(`${OUT}/index.json`, JSON.stringify(index));
  return index;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const ix = build();
  const tot = Object.values(ix.kinds).map(k => `${k.kind} ${k.total} (as on ${k.asOn})`).join(', ');
  console.log(tot, '| states:', Object.keys(ix.states).length, '| Maharashtra:', JSON.stringify(ix.states.MH));
}
