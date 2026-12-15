// Independent audit of www/qb/*.json: structure of every question + answers recomputed from the question TEXT only.
import fs from 'node:fs';
const sup2n = s => +s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c));
const num = s => parseFloat(String(s).replace('−', '-').replace(/[^\d.\-]/g, ''));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const checks = [ // [regex on question, (match, answerText) => boolean]
  [/^A body of mass (\d+) kg moves with a speed of (\d+) m\/s/, (m, a) => num(a) === 0.5 * m[1] * m[2] ** 2],
  [/^A current of (\d+) A flows through a resistor of (\d+)/, (m, a) => num(a) === m[1] * m[2]],
  [/^The value of (\d+)C(\d+) is/, (m, a) => { let x = 1n; const n = BigInt(m[1]), r = BigInt(m[2]); for (let i = 1n; i <= r; i++) x = x * (n - r + i) / i; return BigInt(num(a)) === x; }],
  [/^The value of (\d+)P(\d+) is/, (m, a) => { let x = 1; for (let i = 0; i < m[2]; i++) x *= m[1] - i; return num(a) === x; }],
  [/^How many positive factors does (\d+) have/, (m, a) => { let c = 0; for (let i = 1; i <= m[1]; i++) if (m[1] % i === 0) c++; return num(a) === c; }],
  [/^The HCF of (\d+) and (\d+) is/, (m, a) => num(a) === gcd(+m[1], +m[2])],
  [/^The LCM of (\d+) and (\d+) is/, (m, a) => num(a) === m[1] * m[2] / gcd(+m[1], +m[2])],
  [/^What is the remainder when (\d+) is divided by (\d+)/, (m, a) => num(a) === m[1] % m[2]],
  [/^What is the units digit of (\d)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/, (m, a) => num(a) === Number(BigInt(m[1]) ** BigInt(sup2n(m[2])) % 10n)],
  [/^The binary representation of decimal (\d+) is/, (m, a) => parseInt(a, 2) === +m[1]],
  [/^The decimal value of the binary number ([01]+) is/, (m, a) => num(a) === parseInt(m[1], 2)],
  [/^The hexadecimal representation of decimal (\d+) is/, (m, a) => parseInt(a, 16) === +m[1]],
  [/^The decimal value of the hexadecimal number ([0-9A-F]+) is/, (m, a) => num(a) === parseInt(m[1], 16)],
  [/^The number of edges in the complete graph K[₀-₉]+ is/, null],
  [/^Find the simple interest on ₹(\d+) at (\d+)% per annum for (\d+) years/, (m, a) => num(a) === m[1] * m[2] * m[3] / 100],
  [/^What is (\d+)% of (\d+)\?/, (m, a) => Math.abs(num(a) - m[1] * m[2] / 100) < 1e-9],
  [/^A \/(\d+) IPv4 network/, (m, a) => num(a) === 2 ** (32 - m[1]) - 2],
  [/^The determinant of \[\[(-?\d+), (-?\d+)\], \[(-?\d+), (-?\d+)\]\] is/, (m, a) => num(a) === m[1] * m[4] - m[2] * m[3]],
  [/^The number of subsets of a set with (\d+) elements/, (m, a) => num(a) === 2 ** m[1]],
  [/^In a row of (\d+) students, Ravi is (\d+)th from the left end/, (m, a) => num(a) === m[1] - m[2] + 1],
  [/^The minimum number of moves needed to solve the Tower of Hanoi puzzle with (\d+) discs/, (m, a) => num(a) === 2 ** m[1] - 1],
  [/^The distance between the points \((\d+), (\d+)\) and \((\d+), (\d+)\) is/, (m, a) => Math.abs(num(a) - Math.hypot(m[3] - m[1], m[4] - m[2])) < 1e-9],
  [/^The sum of the first (\d+) terms of the A\.P\. (\d+), (\d+),/, (m, a) => { const n = +m[1], A = +m[2], d = m[3] - m[2]; let s = 0; for (let i = 0; i < n; i++) s += A + i * d; return num(a) === s; }],
  [/^The molar mass of /, null],
];
let bad = 0, checked = 0;
for (const f of fs.readdirSync('www/qb')) {
  const qs = JSON.parse(fs.readFileSync('www/qb/' + f)); const seen = new Set(); let n = 0;
  for (const q of qs) {
    const fail = m => { bad++; console.log('BAD', f, m, q.q); };
    if (q.options.length !== 4 || new Set(q.options).size !== 4) fail('options');
    if (!(q.correct >= 0 && q.correct < 4)) fail('index');
    if (!q.explain || q.explain.length < 4) fail('explain');
    const key = q.q + '|' + [...q.options].sort().join('|'); if (seen.has(key)) fail('dup'); seen.add(key);
    const ans = q.options[q.correct];
    for (const [re, fn] of checks) { const m = q.q.match(re); if (m && fn) { n++; checked++; if (!fn(m, ans)) fail('WRONG ANSWER'); break; } }
  }
  console.log(f.padEnd(14), qs.length, 'questions;', n, 'answers independently recomputed');
}
console.log(bad ? `${bad} PROBLEMS` : 'ALL OK', '— total independently recomputed:', checked);
process.exit(bad ? 1 : 0);
