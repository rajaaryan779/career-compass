// Generates large practice pools. Every numeric answer is COMPUTED, and cross-checked by a second method (same()).
// Fact questions come from small lookup tables where each value is unique, so exactly one option is right.
// Run: node tools/gen-pools.mjs  ->  www/qb/<exam>.json
import fs from 'node:fs';
import { extra } from './practice-extra.mjs';

/* ---------- helpers ---------- */
let seed = 20261129;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = (n, u = '') => (Number.isInteger(n) ? String(n) : String(+n.toFixed(2))) + u;
const same = (a, b, m = '') => { if (Math.abs(a - b) > 1e-9) throw new Error(`cross-check failed ${m}: ${a} vs ${b}`); return a; };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
const sup = n => String(n).replace(/\d/g, d => SUP[d]);
const sub = n => String(n).replace(/\d/g, d => SUB[d]);
const pw = n => (n === 1 ? '' : sup(n));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => a / gcd(a, b) * b;
const frac = (n, d) => { const g = gcd(n, d); const a = n / g, b = d / g; return b === 1 ? String(a) : `${a}/${b}`; };
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const choose = (n, r) => { let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); };
const pascal = (n, r) => { let row = [1]; for (let i = 1; i <= n; i++) { const nx = [1]; for (let j = 1; j < i; j++) nx.push(row[j - 1] + row[j]); nx.push(1); row = nx; } return row[r]; };
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function numOpts(n, u = '', x = []) {
  const c = [n + 1, n - 1, n + 2, n - 2, n * 2, n / 2, n + 10, n - 10, n + 5, n - 5, n * 3, Math.round(n * 1.5), n + 3, n - 3, ...x]
    .filter(v => v !== n && Number.isFinite(v) && (n >= 0 ? v >= 0 : true)).map(v => fmt(v, u));
  return shuffle([...new Set(c)].filter(s => s !== fmt(n, u))).slice(0, 3);
}
// family returns {q, e, n[,u,x]} for numbers or {q, e, a, d[]} for text answers
function build(f) {
  const r = f(); if (!r) return null;
  const a = r.a ?? fmt(r.n, r.u);
  const d = [...new Set(r.d ?? numOpts(r.n, r.u, r.x || []))].filter(s => s !== a);
  if (d.length < 3) return null;
  const options = shuffle([a, ...shuffle(d).slice(0, 3)]);
  return { q: r.q, options, correct: options.indexOf(a), explain: r.e };
}
function makePool(fams, target = 2100) {
  const keys = Object.keys(fams); let per = 60, out = [];
  while (per <= 4000) {
    const seen = new Set(); out = [];
    for (const k of keys) {
      let got = 0, tries = 0;
      while (got < per && tries < per * 12) {
        tries++;
        const q = build(fams[k]); if (!q) continue;
        const key = q.q + '|' + [...q.options].sort().join('|');
        if (seen.has(key)) continue; seen.add(key); out.push(q); got++;
      }
    }
    if (out.length >= target) break; per *= 2;
  }
  return shuffle(out);
}

/* ---------- chemistry helpers ---------- */
const AM = { H: 1, C: 12, N: 14, O: 16, F: 19, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 63.5, Zn: 65 };
function molar(formula) { // supports nested parentheses
  let i = 0;
  const grp = () => { let m = 0; while (i < formula.length && formula[i] !== ')') {
    if (formula[i] === '(') { i++; const g = grp(); i++; m += g * num(); }
    else { const s = formula.slice(i).match(/^[A-Z][a-z]?/)[0]; i += s.length; m += AM[s] * num(); } }
    return m; };
  const num = () => { const s = formula.slice(i).match(/^\d+/); if (!s) return 1; i += s[0].length; return +s[0]; };
  return grp();
}
const subf = f => f.replace(/\d+/g, d => sub(d));
const COMPOUNDS = ['H2O', 'CO2', 'CH4', 'NH3', 'NaCl', 'HCl', 'H2SO4', 'HNO3', 'NaOH', 'KOH', 'CaCO3', 'Ca(OH)2', 'Mg(OH)2', 'Al2O3', 'NaHCO3', 'Na2CO3', 'C6H12O6', 'C2H5OH', 'CaO', 'MgO', 'KCl', 'K2SO4', 'NH4Cl', 'CuSO4', 'FeSO4', 'ZnO', 'SO2', 'H2O2', 'HF', 'C2H6', 'Al(OH)3', 'Ca(NO3)2'];
const ELEMENTS = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium', 'Boron', 'Carbon', 'Nitrogen', 'Oxygen', 'Fluorine', 'Neon', 'Sodium', 'Magnesium', 'Aluminium', 'Silicon', 'Phosphorus', 'Sulphur', 'Chlorine', 'Argon', 'Potassium', 'Calcium'];

/* ---------- generic fact-table question builder ---------- */
// table: [[key, value], ...] with unique values. forward: key->value; reverse: value->key
function factFams(name, table, fwd, rev, both = true) {
  const f = {};
  f[name + 'F'] = () => { const [k, v] = pick(table); return { q: fwd(k), a: v, d: table.map(t => t[1]).filter(x => x !== v), e: `${k} → ${v}.` }; };
  if (both) f[name + 'R'] = () => { const [k, v] = pick(table); return { q: rev(v), a: k, d: table.map(t => t[0]).filter(x => x !== k), e: `${k} → ${v}.` }; };
  return f;
}

/* ---------- shared families ---------- */
const PHYS = {
  ke() { const m = ri(1, 20), v = ri(1, 15); return { q: `A body of mass ${m} kg moves with a speed of ${v} m/s. Its kinetic energy is:`, n: same(0.5 * m * v * v, m * v * v / 2), u: ' J', e: `KE = ½mv² = ½ × ${m} × ${v}² = ${fmt(0.5 * m * v * v)} J.` }; },
  pe() { const m = ri(1, 20), h = ri(1, 30); return { q: `A ${m} kg object is raised through ${h} m (take g = 10 m/s²). The gain in potential energy is:`, n: m * 10 * h, u: ' J', e: `PE = mgh = ${m} × 10 × ${h} = ${m * 10 * h} J.` }; },
  ohmV() { const I = ri(1, 9), R = ri(1, 20); return { q: `A current of ${I} A flows through a resistor of ${R} Ω. The voltage across it is:`, n: I * R, u: ' V', e: `V = IR = ${I} × ${R} = ${I * R} V.` }; },
  ohmI() { const I = ri(1, 9), R = ri(2, 20); return { q: `A potential difference of ${I * R} V is applied across a ${R} Ω resistor. The current is:`, n: I, u: ' A', e: `I = V/R = ${I * R}/${R} = ${I} A.` }; },
  power() { const V = pick([6, 9, 12, 24, 110, 220]), I = ri(1, 10); return { q: `A device runs on ${V} V and draws ${I} A. Its power is:`, n: V * I, u: ' W', e: `P = VI = ${V} × ${I} = ${V * I} W.` }; },
  speed() { const s = ri(2, 40), t = ri(2, 12); return { q: `A vehicle covers ${s * t} km in ${t} hours at uniform speed. Its speed is:`, n: s, u: ' km/h', e: `Speed = distance/time = ${s * t}/${t} = ${s} km/h.` }; },
  force() { const m = ri(1, 20), a = ri(1, 15); return { q: `A force acts on a ${m} kg body and gives it an acceleration of ${a} m/s². The force is:`, n: m * a, u: ' N', e: `F = ma = ${m} × ${a} = ${m * a} N.` }; },
  momentum() { const m = ri(1, 20), v = ri(1, 25); return { q: `The momentum of a ${m} kg body moving at ${v} m/s is:`, n: m * v, u: ' kg·m/s', e: `p = mv = ${m} × ${v} = ${m * v} kg·m/s.` }; },
  work() { const F = ri(1, 30), d = ri(1, 20); return { q: `A force of ${F} N moves a body ${d} m along its direction. The work done is:`, n: F * d, u: ' J', e: `W = F·d = ${F} × ${d} = ${F * d} J.` }; },
  vel() { const u = ri(0, 20), a = ri(1, 9), t = ri(1, 10); return { q: `A body with initial velocity ${u} m/s accelerates at ${a} m/s² for ${t} s. Its final velocity is:`, n: u + a * t, u: ' m/s', e: `v = u + at = ${u} + ${a} × ${t} = ${u + a * t} m/s.` }; },
  disp() { const u = ri(0, 10), a = pick([2, 4, 6, 8]), t = ri(1, 8); const s = u * t + a * t * t / 2; return { q: `A body starts with ${u} m/s and accelerates uniformly at ${a} m/s². The distance covered in ${t} s is:`, n: same(s, [...Array(t)].reduce((acc, _, i) => acc + (u + a * i) + a / 2, 0)), u: ' m', e: `s = ut + ½at² = ${u}×${t} + ½×${a}×${t}² = ${s} m.` }; },
  series() { const [a, b, c] = [ri(1, 20), ri(1, 20), ri(1, 20)]; return { q: `Resistors of ${a} Ω, ${b} Ω and ${c} Ω are connected in series. The equivalent resistance is:`, n: a + b + c, u: ' Ω', e: `R = ${a} + ${b} + ${c} = ${a + b + c} Ω.` }; },
  parallel() { const [a, b] = pick([[2, 2], [3, 6], [4, 4], [6, 6], [4, 12], [6, 12], [10, 10], [10, 15], [15, 30], [20, 20], [12, 12], [30, 30], [5, 20], [20, 30], [12, 24]]); const r = a * b / (a + b); return { q: `Two resistors of ${a} Ω and ${b} Ω are connected in parallel. The equivalent resistance is:`, n: same(r, 1 / (1 / a + 1 / b)), u: ' Ω', e: `1/R = 1/${a} + 1/${b}, so R = ${fmt(r)} Ω.` }; },
  pressure() { const A = ri(1, 10), P = ri(2, 50); return { q: `A force of ${P * A} N acts on an area of ${A} m². The pressure is:`, n: P, u: ' Pa', e: `P = F/A = ${P * A}/${A} = ${P} Pa.` }; },
  wave() { const f = ri(1, 20), l = ri(1, 15); return { q: `A wave has frequency ${f} Hz and wavelength ${l} m. Its speed is:`, n: f * l, u: ' m/s', e: `v = fλ = ${f} × ${l} = ${f * l} m/s.` }; },
  density() { const d = ri(1, 13), V = ri(2, 20); return { q: `A body has mass ${d * V} g and volume ${V} cm³. Its density is:`, n: d, u: ' g/cm³', e: `ρ = m/V = ${d * V}/${V} = ${d} g/cm³.` }; },
};
const CHEM = {
  molarMass() { const f = pick(COMPOUNDS); const M = molar(f); return { q: `The molar mass of ${subf(f)} (H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35.5, K = 39, Ca = 40, Cu = 63.5, Fe = 56, Zn = 65, F = 19) is:`, n: M, u: ' g/mol', e: `Add the atomic masses of every atom in ${subf(f)}: ${fmt(M)} g/mol.` }; },
  moles() { const f = pick(COMPOUNDS), k = ri(1, 10), M = molar(f); return { q: `How many moles are present in ${fmt(k * M)} g of ${subf(f)}? (molar mass = ${fmt(M)} g/mol)`, n: k, u: ' mol', e: `n = mass / molar mass = ${fmt(k * M)} / ${fmt(M)} = ${k} mol.` }; },
  phAcid() { const k = ri(1, 6); return { q: `The pH of a 10${sup('-' + k).replace('-', '⁻')} M solution of a strong monobasic acid (e.g. HCl) is:`, n: k, e: `[H⁺] = 10⁻${k} M, so pH = ${k}.` }; },
  phBase() { const k = ri(1, 6); return { q: `The pH of a 10${('⁻' + sup(k))} M NaOH solution at 25 °C is:`, n: 14 - k, e: `pOH = ${k}, so pH = 14 − ${k} = ${14 - k}.` }; },
  atomicNo() { const i = ri(0, 19); return { q: `The atomic number of ${ELEMENTS[i]} is:`, n: i + 1, e: `${ELEMENTS[i]} has ${i + 1} proton(s).` }; },
  elementFromZ() { const i = ri(0, 19); return { q: `The element with atomic number ${i + 1} is:`, a: ELEMENTS[i], d: ELEMENTS.filter((_, j) => j !== i), e: `Z = ${i + 1} is ${ELEMENTS[i]}.` }; },
  gasVol() { const k = ri(1, 10); return { q: `At STP, the volume occupied by ${k} mol of an ideal gas is (molar volume = 22.4 L):`, n: +(22.4 * k).toFixed(1), u: ' L', e: `V = ${k} × 22.4 = ${+(22.4 * k).toFixed(1)} L.` }; },
  avogadro() { const k = ri(1, 9); const a = `${+(6.022 * k).toFixed(3)} × 10²³`; return { q: `The number of molecules in ${k} mol of a substance is (N_A = 6.022 × 10²³):`, a, d: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== k).map(x => `${+(6.022 * x).toFixed(3)} × 10²³`), e: `${k} × 6.022 × 10²³ = ${a}.` }; },
  boyle() { for (;;) { const P1 = ri(1, 8), V1 = ri(2, 12), P2 = ri(1, 8); if (P1 !== P2 && (P1 * V1) % P2 === 0) return { q: `A gas at ${P1} atm occupies ${V1} L. At constant temperature, its volume at ${P2} atm is:`, n: P1 * V1 / P2, u: ' L', e: `P₁V₁ = P₂V₂, so V₂ = ${P1}×${V1}/${P2} = ${P1 * V1 / P2} L.` }; } },
};

/* ================= MHT-CET ================= */
const CET = {
  deriv() { const a = ri(1, 9), n = ri(2, 6), k = ri(1, 4); return { q: `If y = ${a}x${sup(n)}, the value of dy/dx at x = ${k} is:`, n: a * n * k ** (n - 1), e: `dy/dx = ${a * n}x${pw(n - 1)}; at x = ${k} it equals ${a * n * k ** (n - 1)}.` }; },
  integ1() { const t = ri(1, 9), k = ri(1, 9); return { q: `The value of the definite integral ∫ ${2 * t}x dx from x = 0 to x = ${k} is:`, n: t * k * k, e: `∫${2 * t}x dx = ${t}x²; at x = ${k} this is ${t * k * k}.` }; },
  integ2() { const t = ri(1, 6), k = ri(1, 5); return { q: `The value of ∫ ${3 * t}x² dx from x = 0 to x = ${k} is:`, n: t * k ** 3, e: `∫${3 * t}x² dx = ${t}x³; at x = ${k} this is ${t * k ** 3}.` }; },
  roots() { for (;;) { const p = ri(-9, 9), q = ri(-9, 9); if (!p || !q || p + q === 0) continue; const b = -(p + q), c = p * q;
    const poly = `x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0`; const t = ri(0, 2);
    return t === 0 ? { q: `The sum of the roots of ${poly} is:`, n: -b, e: `Sum of roots = −b/a = ${-b} (roots ${p} and ${q}).` }
      : t === 1 ? { q: `The product of the roots of ${poly} is:`, n: c, e: `Product of roots = c/a = ${c} (roots ${p} and ${q}).` }
      : { q: `The larger root of ${poly} is:`, n: Math.max(p, q), e: `The roots are ${p} and ${q}; the larger is ${Math.max(p, q)}.` }; } },
  dist() { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), m = ri(1, 4), x1 = ri(0, 9), y1 = ri(0, 9);
    return { q: `The distance between the points (${x1}, ${y1}) and (${x1 + a * m}, ${y1 + b * m}) is:`, n: same(c * m, Math.hypot(a * m, b * m)), e: `√((${a * m})² + (${b * m})²) = ${c * m}.` }; },
  perm() { const n = ri(4, 12), r = ri(2, 4); return { q: `The value of ${n}P${r} is:`, n: same(fact(n) / fact(n - r), [...Array(r)].reduce((x, _, i) => x * (n - i), 1)), e: `ⁿPᵣ = n!/(n − r)! = ${fact(n) / fact(n - r)}.` }; },
  comb() { const n = ri(4, 14), r = ri(2, 5); return { q: `The value of ${n}C${r} is:`, n: same(choose(n, r), pascal(n, r)), e: `ⁿCᵣ = n!/(r!(n − r)!) = ${choose(n, r)}.` }; },
  apTerm() { const a = ri(1, 20), d = ri(1, 9), n = ri(5, 25); let t = a; for (let i = 1; i < n; i++) t += d; return { q: `The ${n}th term of the A.P. ${a}, ${a + d}, ${a + 2 * d}, … is:`, n: same(a + (n - 1) * d, t), e: `aₙ = a + (n − 1)d = ${a} + ${n - 1}×${d} = ${t}.` }; },
  apSum() { const a = ri(1, 20), d = ri(1, 9), n = ri(5, 20); let s = 0; for (let i = 0; i < n; i++) s += a + i * d; return { q: `The sum of the first ${n} terms of the A.P. ${a}, ${a + d}, ${a + 2 * d}, … is:`, n: same(n * (2 * a + (n - 1) * d) / 2, s), e: `Sₙ = n/2 [2a + (n − 1)d] = ${s}.` }; },
  gpTerm() { const a = ri(1, 5), r = ri(2, 4), n = ri(3, 7); let t = a; for (let i = 1; i < n; i++) t *= r; return { q: `The ${n}th term of the G.P. ${a}, ${a * r}, ${a * r * r}, … is:`, n: same(a * r ** (n - 1), t), e: `aₙ = a·r^(n−1) = ${a}×${r}^${n - 1} = ${t}.` }; },
  det2() { const [a, b, c, d] = [ri(-5, 9), ri(-5, 9), ri(-5, 9), ri(-5, 9)]; return { q: `The determinant of the matrix [[${a}, ${b}], [${c}, ${d}]] is:`, n: a * d - b * c, e: `ad − bc = ${a}×${d} − ${b}×${c} = ${a * d - b * c}.` }; },
  slope() { const m = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), x1 = ri(-5, 5), y1 = ri(-5, 5), dx = ri(1, 5); return { q: `The slope of the line joining (${x1}, ${y1}) and (${x1 + dx}, ${y1 + m * dx}) is:`, n: m, e: `Slope = Δy/Δx = ${m * dx}/${dx} = ${m}.` }; },
  logv() { const b = pick([2, 3, 4, 5, 10]), k = ri(2, 6); return { q: `The value of log${sub(b)} ${b ** k} is:`, n: k, e: `${b}${sup(k)} = ${b ** k}, so the log is ${k}.` }; },
  dice() { const s = ri(2, 12); let w = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) w++;
    return { q: `Two fair dice are thrown. The probability that the sum of the numbers is ${s} is:`, a: frac(w, 36), d: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== s).map(x => frac(Math.min(x - 1, 13 - x), 36)), e: `${w} of the 36 outcomes give a sum of ${s}.` }; },
  coins() { const n = ri(3, 6), r = ri(0, n); const a = frac(choose(n, r), 2 ** n);
    return { q: `A fair coin is tossed ${n} times. The probability of getting exactly ${r} head${r === 1 ? '' : 's'} is:`, a, d: [...Array(n + 1).keys()].map(x => frac(choose(n, x), 2 ** n)).concat([...Array(2 ** n - 1).keys()].map(x => frac(x + 1, 2 ** n))), e: `ⁿCᵣ/2ⁿ = ${choose(n, r)}/${2 ** n}.` }; },
  ...PHYS, ...CHEM,
};

/* ================= NEET ================= */
const BIO = {
  ...factFams('organelle', [['Mitochondria', 'Production of ATP by aerobic respiration'], ['Ribosome', 'Protein synthesis'], ['Lysosome', 'Digestion of cellular waste'], ['Golgi apparatus', 'Packaging and secretion of proteins'], ['Nucleus', 'Storage of hereditary material (DNA)'], ['Chloroplast', 'Photosynthesis'], ['Smooth endoplasmic reticulum', 'Lipid synthesis'], ['Centriole', 'Formation of the spindle in animal cell division'], ['Cell wall', 'Rigidity and protection in plant cells'], ['Vacuole', 'Storage of water and dissolved substances']],
    k => `What is the main function of the ${k.toLowerCase()}?`, v => `Which cell structure is responsible for: ${v.charAt(0).toLowerCase() + v.slice(1)}?`),
  ...factFams('vitamin', [['Vitamin A', 'Night blindness'], ['Vitamin B₁ (thiamine)', 'Beri-beri'], ['Vitamin C', 'Scurvy'], ['Vitamin D', 'Rickets'], ['Vitamin K', 'Delayed blood clotting'], ['Vitamin B₁₂', 'Pernicious anaemia'], ['Vitamin B₃ (niacin)', 'Pellagra']],
    k => `Deficiency of ${k} causes:`, v => `${v} is caused by a deficiency of:`),
  ...factFams('gland', [['Pancreas (β cells)', 'Insulin'], ['Thyroid', 'Thyroxine'], ['Adrenal medulla', 'Adrenaline'], ['Anterior pituitary', 'Growth hormone'], ['Testes', 'Testosterone'], ['Ovary', 'Oestrogen'], ['Pineal gland', 'Melatonin'], ['Parathyroid', 'Parathormone'], ['Thymus', 'Thymosin']],
    k => `Which hormone is secreted by the ${k.toLowerCase()}?`, v => `${v} is secreted by the:`),
  ...factFams('pathogen', [['Malaria', 'Plasmodium'], ['Tuberculosis', 'Mycobacterium tuberculosis'], ['Cholera', 'Vibrio cholerae'], ['Typhoid', 'Salmonella typhi'], ['Amoebiasis', 'Entamoeba histolytica'], ['AIDS', 'HIV'], ['Pneumonia', 'Streptococcus pneumoniae'], ['Tetanus', 'Clostridium tetani'], ['Diphtheria', 'Corynebacterium diphtheriae'], ['Ringworm', 'Trichophyton (a fungus)']],
    k => `The causative organism of ${k.toLowerCase() === 'aids' ? 'AIDS' : k.toLowerCase()} is:`, v => `${v} causes:`),
  ...factFams('planthormone', [['Auxin', 'Cell elongation and apical dominance'], ['Gibberellin', 'Stem elongation and bolting'], ['Cytokinin', 'Promotion of cell division'], ['Abscisic acid', 'Stomatal closure and seed dormancy'], ['Ethylene', 'Fruit ripening']],
    k => `A major role of ${k.toLowerCase()} in plants is:`, v => `Which plant hormone is mainly responsible for: ${v.charAt(0).toLowerCase() + v.slice(1)}?`),
  ...factFams('enzyme', [['Salivary amylase', 'Starch in the mouth'], ['Pepsin', 'Proteins in the stomach'], ['Trypsin', 'Proteins in the small intestine'], ['Lipase', 'Fats'], ['Lactase', 'Lactose'], ['Maltase', 'Maltose'], ['Sucrase', 'Sucrose'], ['Catalase', 'Hydrogen peroxide']],
    k => `${k} acts on:`, v => `Which enzyme acts on ${v.charAt(0).toLowerCase() + v.slice(1)}?`),
  ...factFams('count', [['human somatic cell', '46'], ['Drosophila (fruit fly) somatic cell', '8'], ['garden pea somatic cell', '14'], ['onion root-tip cell', '16'], ['rice somatic cell', '24'], ['maize somatic cell', '20'], ['cat somatic cell', '38']],
    k => `The diploid chromosome number (2n) of a ${k} is:`, v => '', false),
  ...factFams('body', [['chambers in the human heart', '4'], ['pairs of cranial nerves in humans', '12'], ['pairs of ribs in humans', '12'], ['bones in an adult human body', '206'], ['permanent teeth in an adult human', '32'], ['codons in the genetic code', '64'], ['stop codons in the genetic code', '3']],
    k => `The number of ${k} is:`, v => '', false),
  dnaComp() { const s = Array.from({ length: ri(5, 9) }, () => pick('ATGC')).join(''); const m = { A: 'T', T: 'A', G: 'C', C: 'G' };
    const a = [...s].map(c => m[c]).join(''); return { q: `The complementary base sequence of the DNA strand ${s} is:`, a, d: [[...s].map(c => c).reverse().join(''), [...s].map(c => ({ A: 'U', T: 'A', G: 'C', C: 'G' })[c]).join(''), [...s].map(c => ({ A: 'C', T: 'G', G: 'A', C: 'T' })[c]).join(''), [...a].reverse().join('')], e: 'A pairs with T and G pairs with C.' }; },
  mrna() { const s = Array.from({ length: ri(5, 9) }, () => pick('ATGC')).join(''); const a = [...s].map(c => ({ A: 'U', T: 'A', G: 'C', C: 'G' })[c]).join('');
    return { q: `The mRNA transcribed from the DNA template strand ${s} is:`, a, d: [[...s].map(c => ({ A: 'T', T: 'A', G: 'C', C: 'G' })[c]).join(''), s.replace(/T/g, 'U'), [...a].reverse().join(''), [...s].map(c => ({ A: 'U', T: 'A', G: 'G', C: 'C' })[c]).join('')], e: 'RNA pairs A–U, T–A, G–C, C–G with the template.' }; },
  codons() { const n = 3 * ri(1, 100); return { q: `A coding region of mRNA has ${n} nucleotides (excluding the stop codon). How many amino acids does it code for?`, n: n / 3, e: `Each codon has 3 nucleotides, so ${n}/3 = ${n / 3}.` }; },
  chargaff() { const x = ri(10, 40); return { q: `In a double-stranded DNA, adenine is ${x}%. The percentage of guanine is:`, n: 50 - x, u: '%', e: `A = T = ${x}%, so G + C = ${100 - 2 * x}% and G = ${50 - x}%.` }; },
  punnett() { const G = ['AA', 'Aa', 'aa']; const p1 = pick(G), p2 = pick(G); const cnt = { AA: 0, Aa: 0, aa: 0 };
    for (const x of p1) for (const y of p2) cnt[[x, y].sort().join('')]++; const t = ri(0, 3), tgt = G[ri(0, 2)];
    const dom = (cnt.AA + cnt.Aa) / 4; const a = t < 3 ? frac(cnt[tgt], 4) : frac(cnt.AA + cnt.Aa, 4);
    return { q: t < 3 ? `In a cross between ${p1} and ${p2} (A is dominant), the probability of an offspring with genotype ${tgt} is:` : `In a cross between ${p1} and ${p2} (A is dominant), the probability of an offspring showing the dominant phenotype is:`, a, d: ['0', '1/4', '1/2', '3/4', '1'], e: t < 3 ? `Offspring genotypes: AA ${cnt.AA}/4, Aa ${cnt.Aa}/4, aa ${cnt.aa}/4.` : `Dominant phenotype = AA + Aa = ${(cnt.AA + cnt.Aa)}/4 (${dom}).` }; },
};
const ORG = {
  ...factFams('hybrid', [['CH₄', 'sp³'], ['C₂H₄', 'sp²'], ['C₂H₂', 'sp'], ['BF₃', 'sp²'], ['NH₃', 'sp³'], ['BeCl₂', 'sp'], ['CO₂', 'sp'], ['SF₆', 'sp³d²'], ['PCl₅', 'sp³d']], k => `The hybridisation of the central atom in ${k} is:`, v => '', false),
  alkane() { const n = ri(1, 20); return { q: `The molecular formula of the straight-chain alkane with ${n} carbon atom${n > 1 ? 's' : ''} is:`, a: `C${n === 1 ? '' : sub(n)}H${sub(2 * n + 2)}`, d: [`C${n === 1 ? '' : sub(n)}H${sub(2 * n)}`, `C${n === 1 ? '' : sub(n)}H${sub(2 * n - 2)}`, `C${n === 1 ? '' : sub(n)}H${sub(2 * n + 1)}`, `C${n === 1 ? '' : sub(n)}H${sub(2 * n + 4)}`], e: `Alkanes follow CₙH₂ₙ₊₂ → C${sub(n)}H${sub(2 * n + 2)}.` }; },
  alkene() { const n = ri(2, 20); return { q: `The molecular formula of an alkene with ${n} carbon atoms and one double bond is:`, a: `C${sub(n)}H${sub(2 * n)}`, d: [`C${sub(n)}H${sub(2 * n + 2)}`, `C${sub(n)}H${sub(2 * n - 2)}`, `C${sub(n)}H${sub(2 * n + 1)}`, `C${sub(n)}H${sub(2 * n - 1)}`], e: `Alkenes follow CₙH₂ₙ.` }; },
  ...(() => { const N = ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane', 'nonane', 'decane'];
    return { alkName() { const i = ri(0, 9); return { q: `The IUPAC name of the straight-chain alkane with ${i + 1} carbon atom${i ? 's' : ''} is:`, a: N[i], d: N.filter((_, j) => j !== i), e: `${i + 1} carbons → ${N[i]}.` }; },
      alkNum() { const i = ri(0, 9); return { q: `How many carbon atoms are present in ${N[i]}?`, n: i + 1, e: `${N[i]} has ${i + 1} carbon atom(s).` }; } }; })(),
};
const NEET = {
  ...BIO, ...ORG, ...CHEM,
  ke: PHYS.ke, pe: PHYS.pe, ohmV: PHYS.ohmV, ohmI: PHYS.ohmI, power: PHYS.power, force: PHYS.force, momentum: PHYS.momentum, work: PHYS.work, vel: PHYS.vel, disp: PHYS.disp, series: PHYS.series, parallel: PHYS.parallel, pressure: PHYS.pressure, wave: PHYS.wave, density: PHYS.density,
  lens() { const f = pick([10, 20, 25, 40, 50, 100, 200, -10, -20, -25, -50, -100]); const P = 100 / f; return { q: `A ${f > 0 ? 'convex' : 'concave'} lens has a focal length of ${Math.abs(f)} cm. Its power is:`, n: P, u: ' D', x: [-P, 1 / P], e: `P = 1/f(m) = 100/${f} = ${fmt(P)} D.` }; },
  heat() { const m = ri(1, 5), dT = ri(1, 20); return { q: `How much heat is needed to raise the temperature of ${m} kg of water by ${dT} °C? (c = 4200 J/kg·°C)`, n: m * 4200 * dT, u: ' J', e: `Q = mcΔT = ${m} × 4200 × ${dT} = ${m * 4200 * dT} J.` }; },
};

/* ================= CAT ================= */
const VOC = [['benevolent', 'kind', 'malevolent'], ['abundant', 'plentiful', 'scarce'], ['ancient', 'old', 'modern'], ['brave', 'courageous', 'cowardly'], ['frugal', 'thrifty', 'extravagant'], ['obstinate', 'stubborn', 'flexible'], ['transparent', 'see-through', 'opaque'], ['diligent', 'hardworking', 'lazy'], ['humble', 'modest', 'arrogant'], ['rapid', 'quick', 'slow'], ['expand', 'enlarge', 'contract'], ['victory', 'triumph', 'defeat'], ['assist', 'help', 'hinder'], ['conceal', 'hide', 'reveal'], ['vague', 'unclear', 'precise'], ['ascend', 'climb', 'descend'], ['permanent', 'lasting', 'temporary'], ['hostile', 'unfriendly', 'friendly'], ['generous', 'giving', 'stingy'], ['fragile', 'delicate', 'sturdy'], ['verbose', 'wordy', 'concise'], ['lucid', 'easily understood', 'obscure'], ['optimistic', 'hopeful', 'pessimistic'], ['novice', 'beginner', 'expert'], ['ephemeral', 'short-lived', 'enduring'], ['zenith', 'peak', 'nadir'], ['candid', 'frank', 'deceitful'], ['scant', 'meagre', 'ample'], ['amiable', 'friendly and pleasant', 'hostile']];
const SPELL = ['accommodate', 'necessary', 'separate', 'definitely', 'occurrence', 'embarrass', 'environment', 'government', 'independent', 'knowledge', 'maintenance', 'millennium', 'privilege', 'recommend', 'schedule', 'tomorrow', 'vacuum', 'weird', 'calendar', 'committee', 'conscience', 'discipline', 'exaggerate', 'February', 'guarantee', 'harass', 'immediately', 'license', 'mischievous', 'noticeable', 'pronunciation', 'questionnaire', 'rhythm', 'successful', 'temperature', 'Wednesday', 'withhold', 'yacht', 'beginning', 'achievement'];
const WORDS = ['LEVEL', 'BANANA', 'APPLE', 'PEPPER', 'MISSISSIPPI', 'STATISTICS', 'BALLOON', 'COMMITTEE', 'SUCCESS', 'GOOGLE', 'LETTER', 'ANAGRAM', 'PAPER', 'MATHEMATICS', 'ENGINEER', 'DIFFICULT', 'KITTEN', 'BOOKKEEPER'];
const CATQ = {
  pct() { const x = ri(1, 19) * 5, N = ri(1, 50) * 20; return { q: `What is ${x}% of ${N}?`, n: same(x * N / 100, N * (x / 100)), e: `${x}% of ${N} = ${x * N / 100}.` }; },
  si() { const P = ri(1, 30) * 100, R = ri(2, 15), T = ri(1, 8); return { q: `Find the simple interest on ₹${P} at ${R}% per annum for ${T} years.`, n: P * R * T / 100, u: '', a: undefined, e: `SI = PRT/100 = ${P}×${R}×${T}/100 = ${P * R * T / 100}.` }; },
  ci() { const R = pick([10, 20, 5]), P = R === 5 ? ri(1, 5) * 400 : ri(1, 20) * 100; const amt = P * (100 + R) ** 2 / 10000; if (!Number.isInteger(amt)) return null;
    return { q: `Find the compound interest on ₹${P} at ${R}% per annum for 2 years (compounded annually).`, n: amt - P, e: `Amount = ${P}×(1+${R}/100)² = ${amt}; CI = ${amt} − ${P} = ${amt - P}.` }; },
  train() { const v = pick([18, 36, 54, 72, 90, 108]), t = ri(2, 20), ms = v * 5 / 18; return { q: `A train ${ms * t} m long runs at ${v} km/h. How many seconds does it take to cross a pole?`, n: same(t, ms * t / ms), u: ' s', e: `Speed = ${ms} m/s; time = ${ms * t}/${ms} = ${t} s.` }; },
  avg() { const n = ri(5, 8); const xs = Array.from({ length: n - 1 }, () => ri(10, 99)); let s = xs.reduce((a, b) => a + b, 0); const last = 10 + ((n - s % n) % n) + n * ri(0, 8); xs.push(last); s += last; return { q: `Find the average of ${xs.join(', ')}.`, n: same(s / n, xs.reduce((a, b) => a + b) / n), e: `Sum = ${s}; ${s}/${n} = ${s / n}.` }; },
  work() { const pairs = []; for (let a = 2; a <= 60; a++) for (let b = a; b <= 60; b++) if ((a * b) % (a + b) === 0) pairs.push([a, b]); const [a, b] = pick(pairs);
    return { q: `A can do a piece of work in ${a} days and B can do it in ${b} days. Working together, they finish it in how many days?`, n: same(a * b / (a + b), 1 / (1 / a + 1 / b)), e: `Rate = 1/${a} + 1/${b}; time = ${a * b / (a + b)} days.` }; },
  ratio() { const [p, q] = pick([[1, 2], [2, 3], [3, 4], [3, 5], [4, 5], [5, 7], [2, 5], [1, 3], [5, 8], [7, 9]]), k = ri(2, 20); return { q: `Two numbers are in the ratio ${p} : ${q} and their sum is ${(p + q) * k}. The larger number is:`, n: q * k, e: `One part = ${(p + q) * k}/${p + q} = ${k}; larger = ${q}×${k} = ${q * k}.` }; },
  profit() { const p = pick([10, 15, 20, 25, 30, 40, 50]), CP = ri(1, 40) * 20; if ((CP * p) % 100) return null; const SP = CP + CP * p / 100; return { q: `An article bought for ₹${CP} is sold for ₹${SP}. The profit percentage is:`, n: p, u: '%', e: `Profit = ${SP - CP}; ${SP - CP}/${CP} × 100 = ${p}%.` }; },
  factors() { const n = ri(12, 500); let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return { q: `How many positive factors does ${n} have?`, n: c, e: `Counting all divisors of ${n} gives ${c}.` }; },
  hcf() { const a = ri(12, 120), b = ri(12, 120); let g = 1; for (let i = 1; i <= Math.min(a, b); i++) if (a % i === 0 && b % i === 0) g = i; const t = ri(0, 1); return t ? { q: `The HCF of ${a} and ${b} is:`, n: same(g, gcd(a, b)), e: `The highest common factor is ${g}.` } : { q: `The LCM of ${a} and ${b} is:`, n: same(a * b / g, lcm(a, b)), e: `LCM = ${a}×${b}/HCF(${g}) = ${a * b / g}.` }; },
  remainder() { const N = ri(100, 999), m = ri(3, 19); let r = N; while (r >= m) r -= m; return { q: `What is the remainder when ${N} is divided by ${m}?`, n: same(r, N % m), e: `${N} = ${m}×${Math.floor(N / m)} + ${r}.` }; },
  lastDigit() { const a = ri(2, 9), n = ri(10, 99); return { q: `What is the units digit of ${a}${sup(n)}?`, n: same(Number(BigInt(a) ** BigInt(n) % 10n), (() => { let x = 1; for (let i = 0; i < n; i++) x = (x * a) % 10; return x; })()), e: `Units digits of powers of ${a} repeat in a cycle; ${a}${sup(n)} ends in ${Number(BigInt(a) ** BigInt(n) % 10n)}.` }; },
  series() { const t = ri(0, 4); let seq, nx, why;
    if (t === 0) { const a = ri(1, 20), d = ri(2, 9); seq = [0, 1, 2, 3, 4].map(i => a + i * d); nx = a + 5 * d; why = `Common difference ${d}.`; }
    else if (t === 1) { const a = ri(1, 5), r = ri(2, 4); seq = [0, 1, 2, 3, 4].map(i => a * r ** i); nx = a * r ** 5; why = `Common ratio ${r}.`; }
    else if (t === 2) { const k = ri(1, 10); seq = [0, 1, 2, 3, 4].map(i => (k + i) ** 2); nx = (k + 5) ** 2; why = 'Consecutive perfect squares.'; }
    else if (t === 3) { const k = ri(1, 8); seq = [0, 1, 2, 3, 4].map(i => (k + i) * (k + i + 1)); nx = (k + 5) * (k + 6); why = 'Terms of the form n(n + 1).'; }
    else { const a = ri(1, 5), b = ri(1, 8); seq = [a, b]; for (let i = 2; i < 6; i++) seq.push(seq[i - 1] + seq[i - 2]); nx = seq.pop(); why = 'Each term is the sum of the previous two.'; }
    return { q: `Find the next term: ${seq.join(', ')}, ?`, n: nx, e: why }; },
  avgSpeed() { const pairs = []; for (let a = 10; a <= 90; a += 5) for (let b = a + 5; b <= 100; b += 5) if ((2 * a * b) % (a + b) === 0) pairs.push([a, b]); const [a, b] = pick(pairs);
    return { q: `A man goes from A to B at ${a} km/h and returns at ${b} km/h along the same route. His average speed for the whole journey is:`, n: 2 * a * b / (a + b), u: ' km/h', e: `Average speed = 2ab/(a + b) = ${2 * a * b / (a + b)} km/h.` }; },
  boat1() { const b = ri(6, 30), s = ri(1, 5); return { q: `A boat's speed in still water is ${b} km/h and the stream flows at ${s} km/h. Its downstream speed is:`, n: b + s, u: ' km/h', e: `Downstream = ${b} + ${s} = ${b + s} km/h.` }; },
  boat2() { const b = ri(6, 30), s = ri(1, 5); return { q: `A boat goes downstream at ${b + s} km/h and upstream at ${b - s} km/h. Its speed in still water is:`, n: b, u: ' km/h', e: `(${b + s} + ${b - s})/2 = ${b} km/h.` }; },
  wordPerm() { const w = pick(WORDS); const c = {}; for (const ch of w) c[ch] = (c[ch] || 0) + 1; let a = fact(w.length); for (const k in c) a /= fact(c[k]);
    return { q: `In how many distinct ways can the letters of the word ${w} be arranged?`, a: String(a), d: [String(fact(w.length)), String(a * 2), String(a / 2), String(fact(w.length - 1)), String(a + 1)], e: `n!/(product of repeated-letter factorials) = ${a}.` }; },
  sumSq() { const S = ri(5, 20), P = ri(1, Math.floor(S * S / 4)); return { q: `If x + y = ${S} and xy = ${P}, then x² + y² = ?`, n: S * S - 2 * P, e: `x² + y² = (x + y)² − 2xy = ${S * S} − ${2 * P} = ${S * S - 2 * P}.` }; },
  clock() { const h = ri(1, 12), m = pick([0, 10, 20, 30, 40, 50]); let ang = Math.abs(30 * (h % 12) + m / 2 - 6 * m); if (ang > 180) ang = 360 - ang;
    return { q: `What is the smaller angle between the hour and minute hands of a clock at ${h}:${String(m).padStart(2, '0')}?`, n: same(ang, Math.abs(30 * (h % 12) - 5.5 * m) > 180 ? 360 - Math.abs(30 * (h % 12) - 5.5 * m) : Math.abs(30 * (h % 12) - 5.5 * m)), u: '°', e: `|30h − 5.5m| = ${fmt(ang)}°.` }; },
  rowPos() { const N = ri(10, 60), p = ri(2, N - 1); return { q: `In a row of ${N} students, Ravi is ${p}th from the left end. What is his position from the right end?`, n: N - p + 1, e: `Position from right = ${N} − ${p} + 1 = ${N - p + 1}.` }; },
  dayAfter() { const i = ri(0, 6), k = ri(10, 99); const a = DAYS[(i + k) % 7]; return { q: `Today is ${DAYS[i]}. What day of the week will it be after ${k} days?`, a, d: DAYS.filter(x => x !== a), e: `${k} mod 7 = ${k % 7}, so the day is ${a}.` }; },
  syn() { const [w, s, a] = pick(VOC); return { q: `Choose the word closest in meaning to "${w}":`, a: s, d: [a, ...VOC.filter(v => v[0] !== w).map(v => v[2]), ...VOC.filter(v => v[0] !== w).map(v => v[1])], e: `"${w}" means ${s}; its opposite is "${a}".` }; },
  ant() { const [w, s, a] = pick(VOC); return { q: `Choose the word opposite in meaning to "${w}":`, a, d: [s, ...VOC.filter(v => v[0] !== w).map(v => v[1]), ...VOC.filter(v => v[0] !== w).map(v => v[2])], e: `The opposite of "${w}" is "${a}".` }; },
  spell() { const w = pick(SPELL), valid = new Set(SPELL.map(x => x.toLowerCase())); const bad = new Set();
    for (let tries = 0; tries < 60 && bad.size < 6; tries++) { const t = ri(0, 2), i = ri(1, w.length - 2); let v;
      if (t === 0) v = w.slice(0, i) + w.slice(i + 1); else if (t === 1) v = w.slice(0, i) + w[i] + w.slice(i); else v = w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2);
      if (v !== w && !valid.has(v.toLowerCase())) bad.add(v); }
    return { q: 'Choose the correctly spelt word:', a: w, d: [...bad], e: `The correct spelling is "${w}".` }; },
};
const CAT = { ...CATQ };
// numeric CAT items that were written with `a: undefined`; make sure build() uses n
for (const k of Object.keys(CAT)) { const f = CAT[k]; CAT[k] = () => { const r = f(); if (r && r.a === undefined) delete r.a; return r; }; }

/* ================= GATE ================= */
const COMPLEX = [['Binary search (worst case)', 'O(log n)'], ['Linear search (worst case)', 'O(n)'], ['Bubble sort (worst case)', 'O(n²)'], ['Merge sort (worst case)', 'O(n log n)'], ['Heap sort (worst case)', 'O(n log n) with O(1) extra space'], ['Quick sort (worst case)', 'O(n²) when the pivot is always the smallest or largest'], ['Insertion sort (best case)', 'O(n) on an already sorted array'], ['Hash-table lookup (average case)', 'O(1)'], ['Breadth-first search on a graph', 'O(V + E)'], ['Naive multiplication of two n × n matrices', 'O(n³)'], ['Naive recursive Fibonacci', 'O(2ⁿ)'], ['Finding the maximum in an unsorted array', 'O(n)']];
const OPS = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b };
const PREC = { '+': 1, '-': 1, '*': 2 };
function toPostfix(tokens, prec = PREC) { const out = [], st = [];
  for (const t of tokens) { if (t in OPS) { while (st.length && st[st.length - 1] !== '(' && prec[st[st.length - 1]] >= prec[t]) out.push(st.pop()); st.push(t); } else if (t === '(') st.push(t); else if (t === ')') { while (st[st.length - 1] !== '(') out.push(st.pop()); st.pop(); } else out.push(t); }
  while (st.length) out.push(st.pop()); return out; }
function evalPostfix(p) { const st = []; for (const t of p) { if (t in OPS) { const b = st.pop(), a = st.pop(); st.push(OPS[t](a, b)); } else st.push(+t); } return st[0]; }
const GATEQ = {
  dec2bin() { const n = ri(5, 255); return { q: `The binary representation of decimal ${n} is:`, a: n.toString(2), d: [(n + 1).toString(2), (n - 1).toString(2), (n ^ 1 << ri(0, 3)).toString(2), (n + 2).toString(2), (n - 2).toString(2)], e: `${n} in binary is ${n.toString(2)}.` }; },
  bin2dec() { const n = ri(5, 255), s = n.toString(2); let v = 0; for (const c of s) v = v * 2 + +c; return { q: `The decimal value of the binary number ${s} is:`, n: same(v, parseInt(s, 2)), e: `Sum of powers of two for each 1-bit = ${v}.` }; },
  dec2hex() { const n = ri(16, 4095); return { q: `The hexadecimal representation of decimal ${n} is:`, a: n.toString(16).toUpperCase(), d: [(n + 1), (n - 1), (n + 16), (n - 16), (n + 2)].map(x => x.toString(16).toUpperCase()), e: `${n} = ${n.toString(16).toUpperCase()} in hex.` }; },
  hex2dec() { const n = ri(16, 4095), h = n.toString(16).toUpperCase(); return { q: `The decimal value of the hexadecimal number ${h} is:`, n: same(n, parseInt(h, 16)), e: `${h}₁₆ = ${n}.` }; },
  gray() { const n = ri(1, 63), g = n ^ (n >> 1); const w = 6; return { q: `The ${w}-bit Gray code equivalent of binary ${n.toString(2).padStart(w, '0')} is:`, a: g.toString(2).padStart(w, '0'), d: [n.toString(2).padStart(w, '0'), ((n + 1) ^ ((n + 1) >> 1)).toString(2).padStart(w, '0'), ((n - 1) ^ ((n - 1) >> 1)).toString(2).padStart(w, '0'), (n ^ (n << 1) & 63).toString(2).padStart(w, '0')], e: 'Gray code = binary XOR (binary shifted right by 1).' }; },
  twos() { const n = ri(1, 127), w = 8; return { q: `The ${w}-bit two's complement representation of −${n} is:`, a: ((256 - n) & 255).toString(2).padStart(w, '0'), d: [n.toString(2).padStart(w, '0'), ((255 - n) & 255).toString(2).padStart(w, '0'), ((257 - n) & 255).toString(2).padStart(w, '0'), (n | 128).toString(2).padStart(w, '0')], e: `Invert the bits of ${n} and add 1.` }; },
  range() { const n = ri(4, 16); return { q: `The range of integers representable in ${n}-bit two's complement is:`, a: `−${2 ** (n - 1)} to ${2 ** (n - 1) - 1}`, d: [`−${2 ** (n - 1) - 1} to ${2 ** (n - 1)}`, `0 to ${2 ** n - 1}`, `−${2 ** n} to ${2 ** n - 1}`, `−${2 ** (n - 1)} to ${2 ** (n - 1)}`], e: `−2^(n−1) to 2^(n−1) − 1.` }; },
  kn() { const n = ri(3, 30); return { q: `The number of edges in the complete graph K${sub(n)} is:`, n: same(n * (n - 1) / 2, [...Array(n).keys()].reduce((a, i) => a + i, 0)), e: `n(n − 1)/2 = ${n * (n - 1) / 2}.` }; },
  kmn() { const m = ri(2, 12), n = ri(2, 12); return { q: `The number of edges in the complete bipartite graph K${sub(m)},${sub(n)} is:`, n: m * n, e: `Every one of the ${m} vertices joins every one of the ${n} vertices: ${m * n}.` }; },
  treeEdges() { const n = ri(5, 200); return { q: `A tree has ${n} vertices. The number of edges is:`, n: n - 1, e: 'A tree on n vertices has n − 1 edges.' }; },
  handshake() { const e = ri(5, 100); return { q: `A graph has ${e} edges. The sum of the degrees of all its vertices is:`, n: 2 * e, e: 'Handshaking lemma: sum of degrees = 2|E|.' }; },
  perfectTree() { const h = ri(2, 12), t = ri(0, 1); return t ? { q: `A perfect binary tree has height ${h} (root at height 0). The total number of nodes is:`, n: 2 ** (h + 1) - 1, e: `2^(h+1) − 1 = ${2 ** (h + 1) - 1}.` } : { q: `A perfect binary tree has height ${h} (root at height 0). The number of leaf nodes is:`, n: 2 ** h, e: `2^h = ${2 ** h}.` }; },
  planar() { const v = ri(3, 30); return { q: `The maximum number of edges in a simple planar graph with ${v} vertices (v ≥ 3) is:`, n: 3 * v - 6, e: 'For simple planar graphs, E ≤ 3V − 6.' }; },
  chromatic() { const t = ri(0, 2), n = ri(3, 20); return t === 0 ? { q: `The chromatic number of the complete graph K${sub(n)} is:`, n: n, e: 'Every vertex is adjacent to all others, so n colours are needed.' } : t === 1 ? { q: `The chromatic number of the cycle graph C${sub(n)} is:`, a: n % 2 === 0 ? '2' : '3', d: ['1', '2', '3', '4', String(n)].filter(x => x !== (n % 2 === 0 ? '2' : '3')), e: n % 2 === 0 ? 'An even cycle is bipartite.' : 'An odd cycle needs 3 colours.' } : { q: `The chromatic number of a tree with ${n} vertices (n ≥ 2) is:`, n: 2, x: [1, 3, 4], e: 'Trees are bipartite.' }; },
  catalan() { const n = ri(1, 10); const cat = choose(2 * n, n) / (n + 1); let c = [1]; for (let i = 1; i <= n; i++) { c[i] = 0; for (let j = 0; j < i; j++) c[i] += c[j] * c[i - 1 - j]; } return { q: `The number of structurally distinct binary trees with ${n} nodes is:`, n: same(cat, c[n]), e: `Catalan number C${sub(n)} = ${cat}.` }; },
  subsets() { const n = ri(3, 16); return { q: `The number of subsets of a set with ${n} elements is:`, n: 2 ** n, e: `2^${n} = ${2 ** n}.` }; },
  strings() { const k = ri(2, 6), n = ri(2, 6); return { q: `How many strings of length ${n} can be formed from an alphabet of ${k} symbols?`, n: k ** n, e: `${k}^${n} = ${k ** n}.` }; },
  onesBits() { const n = ri(4, 12), r = ri(1, n - 1); return { q: `How many binary strings of length ${n} contain exactly ${r} ones?`, n: same(choose(n, r), pascal(n, r)), e: `C(${n}, ${r}) = ${choose(n, r)}.` }; },
  bits() { const n = ri(5, 5000); return { q: `The minimum number of bits needed to represent ${n} distinct values is:`, n: same(Math.ceil(Math.log2(n)), n.toString(2).length - ((n & (n - 1)) === 0 ? 1 : 0)), e: `⌈log₂ ${n}⌉ = ${Math.ceil(Math.log2(n))}.` }; },
  subnet() { const p = ri(16, 30); return { q: `A /${p} IPv4 network can have how many usable host addresses?`, n: 2 ** (32 - p) - 2, e: `2^(32 − ${p}) − 2 = ${2 ** (32 - p) - 2}.` }; },
  pages() { const v = ri(16, 40), p = ri(10, 14); return { q: `A system has ${v}-bit virtual addresses and a page size of 2${sup(p)} bytes. The number of virtual pages is:`, a: `2${sup(v - p)}`, d: [`2${sup(v + p)}`, `2${sup(v)}`, `2${sup(p)}`, `2${sup(v - p + 1)}`, `2${sup(v - p - 1)}`], e: `Pages = 2^(${v} − ${p}) = 2^${v - p}.` }; },
  eat() { const h = pick([0.8, 0.9, 0.95, 0.98]), tl = pick([10, 20]), mm = pick([100, 200]); const v = h * (tl + mm) + (1 - h) * (tl + 2 * mm);
    return { q: `In a paging system, the TLB hit ratio is ${h}, TLB access time is ${tl} ns and memory access time is ${mm} ns. The effective access time is:`, n: same(+v.toFixed(6), +(tl + mm + (1 - h) * mm).toFixed(6)), u: ' ns', e: `EAT = h(t + m) + (1 − h)(t + 2m) = ${fmt(v)} ns.` }; },
  fcfs() { for (;;) { const b = [ri(2, 20), ri(2, 20), ri(2, 20)]; const w = [0, b[0], b[0] + b[1]]; const s = w[0] + w[1] + w[2]; if (s % 3) continue; return { q: `Three processes with CPU burst times ${b[0]}, ${b[1]} and ${b[2]} ms arrive at time 0 in that order and are scheduled FCFS. The average waiting time is:`, n: s / 3, u: ' ms', e: `Waiting times 0, ${w[1]}, ${w[2]}; average = ${s}/3 = ${s / 3} ms.` }; } },
  sjf() { for (;;) { const b = [ri(2, 20), ri(2, 20), ri(2, 20), ri(2, 20)]; const s = [...b].sort((x, y) => x - y); const w = [0, s[0], s[0] + s[1], s[0] + s[1] + s[2]]; const sum = w.reduce((a, c) => a + c, 0); if (sum % 4) continue; return { q: `Four processes with burst times ${b.join(', ')} ms all arrive at time 0 and are scheduled by non-preemptive SJF. The average waiting time is:`, n: sum / 4, u: ' ms', e: `Order ${s.join(', ')}; waiting times ${w.join(', ')}; average ${sum / 4} ms.` }; } },
  amat() { const t = ri(1, 5), mr = pick([0.02, 0.05, 0.1, 0.2]), pen = pick([20, 50, 100]); return { q: `A cache has hit time ${t} ns, miss rate ${mr} and miss penalty ${pen} ns. The average memory access time is:`, n: +(t + mr * pen).toFixed(6), u: ' ns', e: `AMAT = hit time + miss rate × miss penalty = ${fmt(+(t + mr * pen).toFixed(6))} ns.` }; },
  cross() { const m = ri(2, 30), n = ri(2, 30); return { q: `The Cartesian product of relations with ${m} and ${n} tuples has how many tuples?`, n: m * n, e: `${m} × ${n} = ${m * n}.` }; },
  boolFns() { const n = ri(1, 4); const a = String(2 ** (2 ** n)); return { q: `The number of distinct Boolean functions of ${n} variable${n > 1 ? 's' : ''} is:`, a, d: [String(2 ** n), String(2 ** (n + 1)), String(n * n), String(2 ** (2 ** n + 1)), String(2 ** (2 ** n - 1))], e: `2^(2^${n}) = ${a}.` }; },
  hanoi() { const n = ri(3, 20); return { q: `The minimum number of moves needed to solve the Tower of Hanoi puzzle with ${n} discs is:`, n: 2 ** n - 1, e: `2^${n} − 1 = ${2 ** n - 1}.` }; },
  ...factFams('complexity', COMPLEX, k => `The time complexity of ${k.charAt(0).toLowerCase() + k.slice(1)} is:`, v => `Which operation has the complexity ${v}?`, false),
  postfixEval() { const nums = [ri(1, 9), ri(1, 9), ri(1, 9), ri(1, 9)], ops = [pick(['+', '-', '*']), pick(['+', '-', '*']), pick(['+', '-', '*'])];
    const tok = [nums[0], ops[0], nums[1], ops[1], nums[2], ops[2], nums[3]].map(String); const post = toPostfix(tok); const v = evalPostfix(post);
    same(v, Function('return ' + tok.join(''))()); return { q: `The infix expression ${tok.join(' ')} is converted to postfix and then evaluated. The result is:`, n: v, e: `Postfix: ${post.join(' ')} = ${v}.` }; },
  infixPost() { const L = ['A', 'B', 'C', 'D'], ops = [pick(['+', '-', '*']), pick(['+', '-', '*']), pick(['+', '-', '*'])]; const paren = rnd() < 0.5;
    const tok = paren ? ['(', 'A', ops[0], 'B', ')', ops[1], 'C', ops[2], 'D'] : ['A', ops[0], 'B', ops[1], 'C', ops[2], 'D']; const a = toPostfix(tok).join('');
    const flat = { '+': 1, '-': 1, '*': 1 }, rev = { '+': 2, '-': 2, '*': 1 };
    return { q: `The postfix form of the infix expression ${tok.join(' ')} (standard precedence: * above + and −; equal precedence is left-to-right) is:`, a, d: [toPostfix(tok, flat).join(''), toPostfix(tok, rev).join(''), (a.slice(0, -2) + a.slice(-1) + a.slice(-2, -1)), [...a].reverse().join('')], e: `Convert with the shunting-yard method: ${a}.` }; },
  det2() { const [a, b, c, d] = [ri(-9, 9), ri(-9, 9), ri(-9, 9), ri(-9, 9)]; return { q: `The determinant of [[${a}, ${b}], [${c}, ${d}]] is:`, n: a * d - b * c, e: `ad − bc = ${a * d - b * c}.` }; },
  trace() { const [a, b, c, d] = [ri(-9, 9), ri(-9, 9), ri(-9, 9), ri(-9, 9)]; return { q: `The sum of the eigenvalues of the matrix [[${a}, ${b}], [${c}, ${d}]] is:`, n: a + d, e: `Sum of eigenvalues = trace = ${a} + ${d} = ${a + d}.` }; },
  eigprod() { const [a, b, c, d] = [ri(-9, 9), ri(-9, 9), ri(-9, 9), ri(-9, 9)]; return { q: `The product of the eigenvalues of [[${a}, ${b}], [${c}, ${d}]] is:`, n: a * d - b * c, e: 'Product of eigenvalues = determinant.' }; },
  det3() { const d = [ri(1, 6), ri(1, 6), ri(1, 6)], x = () => ri(-5, 5); return { q: `The determinant of the upper-triangular matrix [[${d[0]}, ${x()}, ${x()}], [0, ${d[1]}, ${x()}], [0, 0, ${d[2]}]] is:`, n: d[0] * d[1] * d[2], e: `Product of diagonal entries = ${d[0] * d[1] * d[2]}.` }; },
  derivPt() { const a = ri(1, 9), n = ri(2, 6), k = ri(1, 4); return { q: `If f(x) = ${a}x${sup(n)}, then f′(${k}) = ?`, n: a * n * k ** (n - 1), e: `f′(x) = ${a * n}x${pw(n - 1)}.` }; },
  integ() { const n = ri(2, 5), k = ri(1, 5); return { q: `The value of ∫ ${n}x${pw(n - 1)} dx from 0 to ${k} is:`, n: k ** n, e: `The antiderivative is x${pw(n)}; at ${k} it is ${k ** n}.` }; },
  limit1() { const a = ri(2, 9); return { q: `lim (x → 0) sin(${a}x)/x = ?`, n: a, e: 'lim sin(kx)/x = k.' }; },
  limit2() { const c = ri(1, 5), t = ri(1, 5), b = ri(-5, 5), d = ri(-5, 5); return { q: `lim (x → ∞) (${c * t}x ${b < 0 ? '−' : '+'} ${Math.abs(b) || 1}) / (${c}x ${d < 0 ? '−' : '+'} ${Math.abs(d) || 1}) = ?`, n: t, e: 'Ratio of leading coefficients = ' + t + '.' }; },
  limit3() { const a = ri(1, 12); return { q: `lim (x → ${a}) (x² − ${a * a}) / (x − ${a}) = ?`, n: 2 * a, e: `(x² − a²)/(x − a) = x + a → ${2 * a}.` }; },
  dice: CET.dice, coins: CET.coins,
  pct: CATQ.pct, work: CATQ.work, ratio: CATQ.ratio, avg: CATQ.avg,
};
const GATE = { ...GATEQ };
for (const k of Object.keys(GATE)) { const f = GATE[k]; GATE[k] = () => { const r = f(); if (r && r.a === undefined) delete r.a; return r; }; }

/* ================= JEE Main / MPSC / Banking ================= */
const JEE = {
  ...CET,
  projRange() { const u = pick([10, 20, 30, 40, 50, 60]); return { q: `A projectile is launched at 45° to the horizontal with speed ${u} m/s (g = 10 m/s²). Its horizontal range is:`, n: same(u * u * Math.sin(Math.PI / 2) / 10, u * u / 10), u: ' m', e: `R = u² sin2θ / g = ${u}² × 1 / 10 = ${u * u / 10} m.` }; },
  maxH() { const u = pick([10, 20, 30, 40, 50]); return { q: `A ball is thrown vertically upwards with speed ${u} m/s (g = 10 m/s²). The maximum height it reaches is:`, n: same(u * u / 20, u * u / (2 * 10)), u: ' m', e: `H = u² / 2g = ${u * u} / 20 = ${u * u / 20} m.` }; },
  lens() { const pairs = []; for (let b = 5; b <= 40; b += 5) for (let a = b + 5; a <= 120; a += 5) if ((a * b) % (a - b) === 0) pairs.push([a, b]);
    const [a, b] = pick(pairs), v = a * b / (a - b); same(1 / v, 1 / b - 1 / a, 'lens');
    return { q: `An object is placed ${a} cm in front of a convex lens of focal length ${b} cm. The image distance from the lens is:`, n: v, u: ' cm', e: `1/v = 1/f + 1/u (u = −${a}) = 1/${b} − 1/${a}, so v = ${v} cm.` }; },
  capE() { const C = ri(1, 10), V = ri(2, 20); return { q: `A ${C} μF capacitor is charged to ${V} V. The energy stored is:`, n: same(0.5 * C * V * V, C * V * V / 2), u: ' μJ', e: `U = ½CV² = ½ × ${C} × ${V}² = ${fmt(C * V * V / 2)} μJ.` }; },
  heat() { const m = ri(1, 10), dT = ri(5, 60), c = pick([4200, 900, 390, 460]); return { q: `The heat needed to raise the temperature of ${m} kg of a substance (specific heat ${c} J/kg·K) by ${dT} K is:`, n: m * c * dT, u: ' J', e: `Q = mcΔT = ${m} × ${c} × ${dT} = ${m * c * dT} J.` }; },
  shm() { const q = ri(1, 6), m = ri(1, 5), k = m * q * q; const a = q === 1 ? '2π s' : `2π/${q} s`;
    return { q: `A mass of ${m} kg attached to a spring of constant ${k} N/m performs simple harmonic motion. Its time period is:`, a, d: [`${2 * q}π s`, `π/${q + 1} s`, `π s`, `4π/${q} s`, `2π×${q + 1} s`, `π/${q} s`].filter(x => x !== a), e: `T = 2π√(m/k) = 2π√(${m}/${k}) = ${a}.` }; },
  binomCoef() { const n = ri(4, 12), r = ri(1, n - 1); return { q: `The coefficient of x${pw(r)} in the expansion of (1 + x)${pw(n)} is:`, n: same(choose(n, r), pascal(n, r)), e: `Coefficient = ${n}C${r} = ${choose(n, r)}.` }; },
  binomSum() { const n = ri(3, 12); return { q: `The sum of all the binomial coefficients in the expansion of (1 + x)${pw(n)} is:`, n: 2 ** n, e: `Put x = 1: 2${pw(n)} = ${2 ** n}.` }; },
  discr() { const [a, b, c] = [ri(1, 6), ri(-12, 12), ri(-8, 8)]; return { q: `The discriminant of the quadratic ${a}x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0 is:`, n: b * b - 4 * a * c, e: `D = b² − 4ac = ${b * b} − ${4 * a * c} = ${b * b - 4 * a * c}.` }; },
  modC() { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = ri(1, 4); return { q: `The modulus of the complex number ${a * k} + ${b * k}i is:`, n: same(Math.hypot(a * k, b * k), c * k), e: `|z| = √(${a * k}² + ${b * k}²) = ${c * k}.` }; },
  iPow() { const n = ri(5, 99); const r = ['1', 'i', '−1', '−i'][n % 4]; return { q: `The value of i${sup(n)} (where i² = −1) is:`, a: r, d: ['1', 'i', '−1', '−i'].filter(x => x !== r), e: `i⁴ = 1, and ${n} mod 4 = ${n % 4}, so i${sup(n)} = ${r}.` }; },
  lineDist() { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), k = ri(1, 9); return { q: `The distance of the origin from the line ${a}x + ${b}y = ${c * k} is:`, n: same(c * k / Math.hypot(a, b), k), e: `d = |c| / √(a² + b²) = ${c * k} / ${c} = ${k}.` }; },
  sumSqN() { const n = ri(3, 30); let s = 0; for (let i = 1; i <= n; i++) s += i * i; return { q: `The value of 1² + 2² + 3² + … + ${n}² is:`, n: same(n * (n + 1) * (2 * n + 1) / 6, s), e: `n(n+1)(2n+1)/6 = ${s}.` }; },
  sumCubeN() { const n = ri(3, 20); let s = 0; for (let i = 1; i <= n; i++) s += i ** 3; return { q: `The value of 1³ + 2³ + 3³ + … + ${n}³ is:`, n: same((n * (n + 1) / 2) ** 2, s), e: `[n(n+1)/2]² = ${s}.` }; },
  circleR() { const r = ri(2, 20); return { q: `The radius of the circle x² + y² = ${r * r} is:`, n: r, e: `x² + y² = r², so r = ${r}.` }; },
};
const STATECAP = [['Arunachal Pradesh', 'Itanagar'], ['Assam', 'Dispur'], ['Bihar', 'Patna'], ['Chhattisgarh', 'Raipur'], ['Goa', 'Panaji'], ['Gujarat', 'Gandhinagar'], ['Himachal Pradesh', 'Shimla'], ['Jharkhand', 'Ranchi'], ['Karnataka', 'Bengaluru'], ['Kerala', 'Thiruvananthapuram'], ['Madhya Pradesh', 'Bhopal'], ['Maharashtra', 'Mumbai'], ['Manipur', 'Imphal'], ['Meghalaya', 'Shillong'], ['Mizoram', 'Aizawl'], ['Nagaland', 'Kohima'], ['Odisha', 'Bhubaneswar'], ['Rajasthan', 'Jaipur'], ['Sikkim', 'Gangtok'], ['Tamil Nadu', 'Chennai'], ['Telangana', 'Hyderabad'], ['Tripura', 'Agartala'], ['Uttar Pradesh', 'Lucknow'], ['West Bengal', 'Kolkata']];
const DIV = { 'Konkan': ['Mumbai City', 'Mumbai Suburban', 'Thane', 'Palghar', 'Raigad', 'Ratnagiri', 'Sindhudurg'], 'Pune': ['Pune', 'Satara', 'Sangli', 'Solapur', 'Kolhapur'], 'Nashik': ['Nashik', 'Dhule', 'Nandurbar', 'Jalgaon', 'Ahilyanagar (Ahmednagar)'], 'Chhatrapati Sambhajinagar (Aurangabad)': ['Chhatrapati Sambhajinagar (Aurangabad)', 'Jalna', 'Beed', 'Latur', 'Dharashiv (Osmanabad)', 'Nanded', 'Parbhani', 'Hingoli'], 'Amravati': ['Amravati', 'Akola', 'Washim', 'Buldhana', 'Yavatmal'], 'Nagpur': ['Nagpur', 'Wardha', 'Bhandara', 'Gondia', 'Chandrapur', 'Gadchiroli'] };
const DISTR = Object.entries(DIV).flatMap(([dv, ds]) => ds.map(d => [d, dv]));
const ARTS = [['Article 14', 'equality before law'], ['Article 15', 'prohibition of discrimination on grounds of religion, race, caste, sex or place of birth'], ['Article 17', 'abolition of untouchability'], ['Article 19', 'the freedoms of speech and expression, assembly, association, movement, residence and profession'], ['Article 21', 'protection of life and personal liberty'], ['Article 21A', 'the right to free and compulsory education for children aged 6–14'], ['Article 23', 'prohibition of trafficking in human beings and forced labour'], ['Article 24', 'prohibition of child labour in hazardous employment'], ['Article 32', 'the right to constitutional remedies'], ['Article 40', 'organisation of village panchayats'], ['Article 44', 'a uniform civil code'], ['Article 51A', 'the Fundamental Duties'], ['Article 76', 'the Attorney General of India'], ['Article 110', 'the definition of a Money Bill'], ['Article 124', 'the establishment of the Supreme Court'], ['Article 148', 'the Comptroller and Auditor General'], ['Article 280', 'the Finance Commission'], ['Article 315', 'the Public Service Commissions'], ['Article 324', 'the Election Commission'], ['Article 352', 'proclamation of National Emergency'], ['Article 356', "President's Rule in a state"], ['Article 360', 'Financial Emergency'], ['Article 368', 'the power of Parliament to amend the Constitution']];
const HIST = [['the Battle of Plassey', '1757'], ['the First Battle of Panipat', '1526'], ['the Third Battle of Panipat', '1761'], ['the Battle of Buxar', '1764'], ['the Battle of Haldighati', '1576'], ['the Second Battle of Tarain', '1192'], ['the Revolt of 1857', '1857'], ['the founding of the Indian National Congress', '1885'], ['the Partition of Bengal', '1905'], ['the Jallianwala Bagh massacre', '1919'], ['the launch of the Non-Cooperation Movement', '1920'], ['the Dandi March', '1930'], ['the Quit India Movement', '1942'], ['the Cabinet Mission', '1946'], ["India's independence", '1947'], ['the adoption of the Constitution of India', '1949'], ['the Constitution of India coming into force', '1950'], ['the coronation of Chhatrapati Shivaji Maharaj at Raigad', '1674']];
const MFACTS = [ // [question, answer, distractors (all clearly wrong)]
  ['The capital of Maharashtra is:', 'Mumbai', ['Pune', 'Nagpur', 'Nashik', 'Thane', 'Kolhapur']],
  ['The winter session of the Maharashtra legislature is held at:', 'Nagpur', ['Pune', 'Mumbai', 'Nashik', 'Amravati', 'Kolhapur']],
  ['Maharashtra State was formed on:', '1 May 1960', ['15 August 1947', '26 January 1950', '1 November 1956', '2 October 1960', '26 January 1960']],
  ['The highest peak in Maharashtra is:', 'Kalsubai', ['Mahabaleshwar', 'Harishchandragad', 'Torna', 'Raigad', 'Salher']],
  ['The longest river flowing through Maharashtra is:', 'Godavari', ['Krishna', 'Tapi', 'Bhima', 'Narmada', 'Wardha']],
  ['The district of Maharashtra with the largest area is:', 'Ahilyanagar (Ahmednagar)', ['Mumbai City', 'Pune', 'Thane', 'Kolhapur', 'Sindhudurg']],
  ['The smallest district of Maharashtra by area is:', 'Mumbai City', ['Pune', 'Thane', 'Hingoli', 'Sindhudurg', 'Bhandara']],
  ['The Ajanta and Ellora caves are located near:', 'Chhatrapati Sambhajinagar (Aurangabad)', ['Nashik', 'Pune', 'Nagpur', 'Kolhapur', 'Satara']],
  ['The Jayakwadi dam is built on the river:', 'Godavari', ['Krishna', 'Bhima', 'Tapi', 'Koyna', 'Wardha']],
  ['The Koyna dam is located in the district of:', 'Satara', ['Pune', 'Nashik', 'Nagpur', 'Latur', 'Jalgaon']],
  ['The Sahyadri mountain range is also known as the:', 'Western Ghats', ['Eastern Ghats', 'Satpura range', 'Aravalli range', 'Vindhya range', 'Himalayas']],
  ['The Gateway of India is located in:', 'Mumbai', ['Pune', 'Nagpur', 'Thane', 'Nashik', 'Goa']],
  ['The Lonar crater lake is located in the district of:', 'Buldhana', ['Nagpur', 'Pune', 'Nashik', 'Satara', 'Latur']],
  ['The Tadoba-Andhari Tiger Reserve is in the district of:', 'Chandrapur', ['Nagpur', 'Pune', 'Ratnagiri', 'Thane', 'Nashik']],
  ['The Kumbh Mela in Maharashtra is held at:', 'Nashik', ['Pune', 'Nagpur', 'Kolhapur', 'Mumbai', 'Satara']],
  ['The Bombay High Court has a permanent bench at:', 'Nagpur', ['Pune', 'Nashik', 'Thane', 'Satara', 'Latur']],
];
const MPSC = {
  ...CATQ,
  ...factFams('statecap', STATECAP, k => `The capital of ${k} is:`, v => `${v} is the capital of which state?`),
  divF() { const [d, dv] = pick(DISTR); return { q: `${d} district belongs to which administrative division of Maharashtra?`, a: dv, d: Object.keys(DIV).filter(x => x !== dv), e: `${d} is in the ${dv} division.` }; },
  divR() { const dv = pick(Object.keys(DIV)); const a = pick(DIV[dv]); return { q: `Which of the following districts belongs to the ${dv} division of Maharashtra?`, a, d: DISTR.filter(x => x[1] !== dv).map(x => x[0]), e: `${a} is in the ${dv} division.` }; },
  ...factFams('article', ARTS, k => `${k} of the Indian Constitution deals with:`, v => `Which Article of the Constitution deals with ${v}?`),
  ...factFams('hist', HIST, k => `In which year did ${k} take place?`, v => `Which event took place in ${v}?`),
  mfact() { const [q, a, d] = pick(MFACTS); return { q, a, d: shuffle(d).slice(0, 4), e: `Correct answer: ${a}.` }; },
};
const BANKACR = [['NEFT', 'National Electronic Funds Transfer'], ['RTGS', 'Real Time Gross Settlement'], ['UPI', 'Unified Payments Interface'], ['KYC', 'Know Your Customer'], ['NPA', 'Non-Performing Asset'], ['CRR', 'Cash Reserve Ratio'], ['SLR', 'Statutory Liquidity Ratio'], ['MICR', 'Magnetic Ink Character Recognition'], ['IFSC', 'Indian Financial System Code'], ['NABARD', 'National Bank for Agriculture and Rural Development'], ['SIDBI', 'Small Industries Development Bank of India'], ['ECS', 'Electronic Clearing Service'], ['IMPS', 'Immediate Payment Service'], ['PAN', 'Permanent Account Number'], ['GST', 'Goods and Services Tax'], ['SEBI', 'Securities and Exchange Board of India'], ['IRDAI', 'Insurance Regulatory and Development Authority of India'], ['NPCI', 'National Payments Corporation of India'], ['EMI', 'Equated Monthly Instalment'], ['FDI', 'Foreign Direct Investment'], ['GDP', 'Gross Domestic Product'], ['ATM', 'Automated Teller Machine'], ['PIN', 'Personal Identification Number'], ['DICGC', 'Deposit Insurance and Credit Guarantee Corporation'], ['FEMA', 'Foreign Exchange Management Act'], ['MSME', 'Micro, Small and Medium Enterprises']];
const CURR = [['Japan', 'Yen'], ['the United Kingdom', 'Pound Sterling'], ['the United States', 'US Dollar'], ['Russia', 'Ruble'], ['China', 'Yuan (Renminbi)'], ['Bangladesh', 'Taka'], ['Switzerland', 'Swiss Franc'], ['Thailand', 'Baht'], ['South Africa', 'Rand'], ['Saudi Arabia', 'Saudi Riyal'], ['Malaysia', 'Ringgit'], ['Indonesia', 'Rupiah'], ['Brazil', 'Real'], ['South Korea', 'Won'], ['Vietnam', 'Dong'], ['Poland', 'Zloty'], ['Turkey', 'Turkish Lira'], ['Iran', 'Iranian Rial']];
const BFACTS = [
  ['The Reserve Bank of India was established in the year:', '1935', ['1947', '1949', '1969', '1991', '1955']],
  ['The headquarters of the Reserve Bank of India is in:', 'Mumbai', ['New Delhi', 'Kolkata', 'Chennai', 'Bengaluru', 'Hyderabad']],
  ['The rate at which the RBI lends short-term funds to commercial banks against securities is the:', 'Repo rate', ['Reverse repo rate', 'Cash Reserve Ratio', 'Statutory Liquidity Ratio', 'Savings rate', 'Prime lending rate']],
  ['The rate at which the RBI borrows money from commercial banks is the:', 'Reverse repo rate', ['Repo rate', 'Cash Reserve Ratio', 'Statutory Liquidity Ratio', 'Savings rate', 'Prime lending rate']],
  ['The percentage of net demand and time liabilities that banks keep as cash with the RBI is the:', 'Cash Reserve Ratio (CRR)', ['Statutory Liquidity Ratio (SLR)', 'Repo rate', 'Reverse repo rate', 'Savings rate', 'Prime lending rate']],
  ['The percentage of net demand and time liabilities that banks keep with themselves in liquid assets such as gold and government securities is the:', 'Statutory Liquidity Ratio (SLR)', ['Cash Reserve Ratio (CRR)', 'Repo rate', 'Reverse repo rate', 'Savings rate', 'Prime lending rate']],
  ['The 14 major commercial banks of India were nationalised in the year:', '1969', ['1947', '1955', '1980', '1991', '1935']],
  ['The State Bank of India was formed in 1955 by taking over the:', 'Imperial Bank of India', ['Punjab National Bank', 'Reserve Bank of India', 'Bank of India', 'Central Bank of India', 'Canara Bank']],
  ['The central bank of India is the:', 'Reserve Bank of India', ['State Bank of India', 'NABARD', 'SEBI', 'IRDAI', 'Punjab National Bank']],
  ['The regulator of the securities (stock) market in India is:', 'SEBI', ['RBI', 'IRDAI', 'NABARD', 'PFRDA', 'NPCI']],
  ['The regulator of the insurance sector in India is:', 'IRDAI', ['RBI', 'SEBI', 'NABARD', 'PFRDA', 'NPCI']],
  ['The apex institution for agricultural and rural credit in India is:', 'NABARD', ['SIDBI', 'RBI', 'SEBI', 'EXIM Bank', 'IRDAI']],
];
const BANK = {
  ...CATQ,
  ...factFams('acr', BANKACR, k => `In banking and finance, ${k} stands for:`, v => `Which abbreviation stands for "${v}"?`),
  ...factFams('curr', CURR, k => `The currency of ${k} is:`, v => `${v} is the currency of:`),
  bfact() { const [q, a, d] = pick(BFACTS); return { q, a, d: shuffle(d).slice(0, 4), e: `Correct answer: ${a}.` }; },
  rateSI() { const P = ri(1, 40) * 500, R = ri(2, 15), T = ri(1, 6), I = P * R * T / 100; return { q: `A sum of ₹${P} earns simple interest of ₹${I} in ${T} year${T > 1 ? 's' : ''}. The rate of interest per annum is:`, n: same(I * 100 / (P * T), R), u: '%', e: `R = (SI × 100)/(P × T) = ${I * 100}/${P * T} = ${R}%.` }; },
  timeSI() { const P = ri(1, 40) * 500, R = pick([4, 5, 8, 10, 12]), T = ri(1, 8), I = P * R * T / 100; return { q: `At ${R}% simple interest per annum, ₹${P} earns ₹${I}. The time taken is:`, n: same(I * 100 / (P * R), T), u: ' years', e: `T = (SI × 100)/(P × R) = ${T} years.` }; },
  ciSi() { const R = pick([5, 10, 20]), P = ri(1, 10) * 1000; const d = P * R * R / 10000; return { q: `The difference between compound interest and simple interest on ₹${P} for 2 years at ${R}% per annum is:`, n: same(d, +(P * ((1 + R / 100) ** 2 - 1) - P * R * 2 / 100).toFixed(6)), e: `Difference = P(R/100)² = ${P} × ${R * R}/10000 = ${d}.` }; },
  disc() { const M = ri(1, 40) * 50, d = pick([5, 10, 15, 20, 25, 30]); if ((M * d) % 100) return null; return { q: `An item marked at ₹${M} is sold at a discount of ${d}%. The selling price is:`, n: M - M * d / 100, e: `SP = ${M} − ${d}% of ${M} = ${M - M * d / 100}.` }; },
  pctChange() { const a = ri(2, 40) * 10, p = pick([5, 10, 20, 25, 50]); if ((a * p) % 100) return null; return { q: `A deposit of ₹${a} increases by ${p}%. The new amount is:`, n: a + a * p / 100, e: `${a} + ${p}% of ${a} = ${a + a * p / 100}.` }; },
  share() { const [p, q] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5]]), k = ri(2, 20); return { q: `₹${(p + q) * k * 100} is divided between A and B in the ratio ${p} : ${q}. A's share is:`, n: p * k * 100, e: `A's share = ${p}/${p + q} × ${(p + q) * k * 100} = ${p * k * 100}.` }; },
};

/* ---------- generate ---------- */
fs.mkdirSync('www/qb', { recursive: true });
const SETS = { 'MHT-CET': CET, NEET, CAT, GATE, 'JEE-Main': JEE, MPSC, Banking: BANK };
const report = {};
for (const [exam, fams] of Object.entries(SETS)) {
  const pool = [...(extra[exam] || []), ...makePool(fams)];
  const seen = new Set(), uniq = pool.filter(q => { const k = q.q + '|' + [...q.options].sort().join('|'); if (seen.has(k)) return false; seen.add(k); return true; });
  fs.writeFileSync(`www/qb/${exam}.json`, JSON.stringify(uniq));
  report[exam] = uniq.length;
}
console.log(report);
