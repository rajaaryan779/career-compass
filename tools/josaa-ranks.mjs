// Builds www/josaa2025.js from the JoSAA 2025 Round 6 opening/closing-rank tables saved in data-src/josaa2025/.
// Every row was copied from the official JoSAA archive page; nothing here is estimated.
import fs from 'node:fs';
const dir = 'data-src/josaa2025';
const META = {
  year: 2025, round: 6,
  source: 'JoSAA 2025 Round 6 opening and closing ranks (official archive)',
  url: 'https://josaa.admissions.nic.in/applicant/seatmatrix/openingclosingrankarchieve.aspx',
  checked: '2026-12-15',
  note: 'OPEN ranks are Common Rank List (CRL) ranks; EWS, OBC-NCL, SC and ST ranks are category ranks; PwD ranks are within the category. A P suffix means the preparatory rank list.'
};
// files without an Institute column, mapped to the name JoSAA uses
const single = {
  'vnit-all-r6.tsv': 'NIT Nagpur (VNIT)',
  'iiit-nagpur-open-r6.tsv': 'IIIT Nagpur',
  'iiit-pune-open-r6.tsv': 'IIIT Pune'
};
const G = { GN: 'GN', F: 'F' };
const inst = {};
const add = (key, r) => (inst[key] ||= []).push(r);
const rank = v => { const s = String(v).trim(); if (!/^\d+P?$/.test(s)) throw new Error('bad rank ' + s); return s.endsWith('P') ? s : Number(s); };
for (const f of fs.readdirSync(dir).sort()) {
  if (!f.endsWith('.tsv')) continue;
  const lines = fs.readFileSync(`${dir}/${f}`, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    const c = line.split('\t');
    if (c[0] === 'Program' || c[0] === 'Institute') continue;
    let key, p;
    if (single[f]) { key = single[f]; p = c; } else { key = c[0]; p = c.slice(1); }
    if (p.length !== 6) throw new Error(`${f}: expected 6 columns, got ${p.length}: ${line}`);
    const [program, quota, seat, gender, open, close] = p;
    if (!G[gender]) throw new Error(`${f}: bad gender ${gender}`);
    if (!/^(AI|HS|OS|GO|JK|LA)$/.test(quota)) throw new Error(`${f}: bad quota ${quota}`);
    add(key, [program.replace(/ \(4 Years, Bachelor of Technology\)$/, ''), quota, seat, gender, rank(open), rank(close)]);
  }
}
const total = Object.values(inst).reduce((n, a) => n + a.length, 0);
// Other names the app's college lists use for the same institute (NIRF list and the curated Maharashtra list)
const alias = {
  'Indian Institute of Technology (Banaras Hindu University) Varanasi': 'IIT (BHU) Varanasi',
  'Indian Institute of Technology (Indian School of Mines)': 'IIT (ISM) Dhanbad',
  'Visvesvaraya National Institute of Technology, Nagpur': 'NIT Nagpur (VNIT)',
  'Indian Institute of Information Technology, Nagpur': 'IIIT Nagpur',
  'Indian Institute of Information Technology, Pune': 'IIIT Pune'
};
const helpers = `
self.CCJosaaFind = function (name) {
  var J = self.CCJosaa; if (!J || !name) return null;
  var n = String(name).trim();
  if (J.inst[n]) return n;
  if (J.alias[n]) return J.alias[n];
  var m = n.match(/^Indian Institute of Technology,?\\s+(.+)$/);
  if (m && J.inst['IIT ' + m[1]]) return 'IIT ' + m[1];
  return null;
};
self.CCJosaaHTML = function (name) {
  var key = self.CCJosaaFind(name); if (!key) return '';
  var J = self.CCJosaa, M = J.meta, rows = J.inst[key];
  var e = function (v) { return String(v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var t = function (mr, hi, en) { return '<span lang-block="mr">' + mr + '</span><span lang-block="hi">' + hi + '</span><span lang-block="en">' + en + '</span>'; };
  var body = rows.map(function (r) { return '<tr><td>' + e(r[0]) + '</td><td>' + e(r[1]) + '</td><td>' + e(r[2]) + '</td><td>' + (r[3] === 'F' ? t('महिला', 'महिला', 'Female') : t('सर्व', 'सभी', 'Neutral')) + '</td><td style="text-align:right">' + e(r[4]) + '</td><td style="text-align:right"><b>' + e(r[5]) + '</b></td></tr>'; }).join('');
  return '<details class="josaa-ranks" style="margin-top:6px"><summary>' + t('JoSAA ' + M.year + ' फेरी ' + M.round + ': ओपनिंग व क्लोजिंग रँक (' + rows.length + ')', 'JoSAA ' + M.year + ' राउंड ' + M.round + ': ओपनिंग व क्लोजिंग रैंक (' + rows.length + ')', 'JoSAA ' + M.year + ' Round ' + M.round + ': opening and closing ranks (' + rows.length + ')') + '</summary>' +
    '<div style="font-size:11.5px;color:var(--ink-soft);margin:4px 0">' + t('स्रोत', 'स्रोत', 'Source') + ': <a href="' + e(M.url) + '" target="_blank" rel="noopener">' + e(M.source) + '</a>. ' + t('OPEN रँक म्हणजे CRL रँक; इतर प्रवर्गांचे रँक त्या प्रवर्गातील आहेत. पुढील वर्षी हे बदलतील.', 'OPEN रैंक CRL रैंक है; अन्य श्रेणियों की रैंक उसी श्रेणी के भीतर है। अगले वर्ष ये बदलेंगी।', 'OPEN ranks are CRL ranks; other categories are ranks within that category. These change every year.') + '</div>' +
    '<div style="max-height:260px;overflow:auto"><table style="font-size:11.5px"><thead><tr><th>' + t('अभ्यासक्रम', 'पाठ्यक्रम', 'Program') + '</th><th>' + t('कोटा', 'कोटा', 'Quota') + '</th><th>' + t('प्रवर्ग', 'श्रेणी', 'Seat type') + '</th><th>' + t('लिंग', 'लिंग', 'Gender') + '</th><th>' + t('ओपनिंग', 'ओपनिंग', 'Opening') + '</th><th>' + t('क्लोजिंग', 'क्लोजिंग', 'Closing') + '</th></tr></thead><tbody>' + body + '</tbody></table></div></details>';
};
`;
const out = `// Generated by tools/josaa-ranks.mjs from data-src/josaa2025/*.tsv. Do not edit by hand.
// Row: [program, quota, seat type, gender (GN = gender-neutral, F = female-only incl. supernumerary), opening rank, closing rank]
self.CCJosaa = ${JSON.stringify({ meta: META, alias, inst })};
${helpers}`;
fs.writeFileSync('www/josaa2025.js', out);
console.log(`josaa2025.js: ${Object.keys(inst).length} institutes, ${total} rows`);
