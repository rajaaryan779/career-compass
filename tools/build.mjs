// Splits source.html into: www/index.html (data read from window.__C, literal kept as offline fallback)
// and supabase/seed.sql (one row per dataset). Run: node tools/build.mjs
import fs from 'node:fs';
import { extra } from './practice-extra.mjs';

const src = fs.readFileSync('tools/source.html', 'utf8');
const a = src.indexOf('<script>\n') + 9, b = src.lastIndexOf('</script>');
const head = src.slice(0, a - 9), body = src.slice(a, b), tail = src.slice(b + 9);

const lines = body.split('\n'), out = [], data = {};
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^const (\w+) = ([\[{])/);
  if (!m || lines[i].includes('document.')) { out.push(lines[i]); continue; }
  // grow the literal until it parses as a standalone expression
  let j = i, val, text;
  for (; j < lines.length; j++) {
    text = lines.slice(i, j + 1).join('\n').replace(/^const \w+ = /, '').replace(/;\s*$/, '');
    try { val = new Function('return ' + text)(); break; } catch {}
  }
  if (val === undefined) { out.push(lines[i]); continue; }
  if (m[1] === 'quizBank') { // add the extra practice questions, then emit the merged bank instead of the original literal
    for (const [exam, qs] of Object.entries(extra)) val[exam] = [...(val[exam] || []), ...qs];
    data.quizBank = val;
    out.push('const quizBank = (window.__C&&window.__C.quizBank)||' + JSON.stringify(val) + ';');
    i = j; continue;
  }
  data[m[1]] = val;
  out.push(lines[i].replace(/^const (\w+) = /, 'const $1 = (window.__C&&window.__C.$1)||'));
  for (let k = i + 1; k <= j; k++) out.push(lines[k]);
  i = j;
}
let js = out.join('\n');
// report quiz result to backend
js = js.replace("textContent = `Your Score: ${score} / ${questions.length}`;",
  "textContent = `Your Score: ${score} / ${questions.length}`; window.onQuizDone&&onQuizDone(currentQuizExam,score,questions.length);");

// instant feedback: tapping an option shows the correct answer + explanation right away and locks that question
const pick = "userAnswers[qi] = parseInt(opt.getAttribute('data-oidx'));";
if (!js.includes(pick)) throw new Error('quiz click handler not found');
js = js.replace(pick, pick + `
      (function(){ const qz = questions[qi], sel = userAnswers[qi];
        document.querySelectorAll('.quiz-opt[data-qidx="'+qi+'"]').forEach(o=>{ const oi = +o.dataset.oidx; o.style.pointerEvents='none';
          if(oi===qz.correct){o.style.background='#C8F7C5';o.style.fontWeight='700';} else if(oi===sel){o.style.background='#FFC5C5';} });
        const ex = document.querySelector('.quiz-explain[data-qidx="'+qi+'"]'); ex.style.display='block';
        ex.innerHTML = (sel===qz.correct ? '\\u2705 Correct! ' : '\\u274c Incorrect. ') + qz.explain; })();`);

// big practice pools: loaded on demand from qb/<exam>.json, a fresh random set per attempt
const chipOld = `currentQuizExam = examName;
      userAnswers = {};
      renderQuizChips();
      renderQuiz();`;
if (!js.includes(chipOld)) throw new Error('quiz chip handler not found');
js = js.replace(chipOld, `currentQuizExam = examName;
      userAnswers = {};
      renderQuizChips();
      startQuiz(examName);`);
js += `
/* ============ BIG PRACTICE POOLS ============ */
const POOL_EXAMS = ['MHT-CET','NEET','CAT','GATE','JEE Main','MPSC','Banking'];
const POOLS = {}; let quizSize = 20;
async function startQuiz(exam){
  userAnswers = {};
  if(POOL_EXAMS.includes(exam)){
    quizArea.innerHTML = '<p>Loading questions…</p>';
    if(!POOLS[exam]){ try{ POOLS[exam] = await (await fetch('qb/'+exam.replace(' ','-')+'.json')).json(); }catch(e){ POOLS[exam] = null; } }
    if(POOLS[exam]){
      const p = POOLS[exam].slice();
      for(let i=p.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [p[i],p[j]]=[p[j],p[i]]; }
      quizBank[exam] = p.slice(0, quizSize);
    }
  }
  if(currentQuizExam !== exam) return;
  renderQuiz();
  const n = POOLS[exam] ? POOLS[exam].length : quizBank[exam].length;
  quizArea.insertAdjacentHTML('afterbegin', '<div id="quizBar" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px;font-size:13px"><b>'+exam+'</b><span>'+(POOLS[exam]?'Pool of '+n.toLocaleString()+' questions · random set each time':'')+'</span><label>Questions: <select id="quizSizeSel">'+[10,20,30,50].map(s=>'<option'+(s===quizSize?' selected':'')+'>'+s+'</option>').join('')+'</select></label><button id="quizNewBtn" style="padding:6px 12px;border-radius:8px;border:1px solid #000;background:#fff;cursor:pointer">🔄 New set</button><span>Tap an option to see the answer instantly</span></div>');
  document.getElementById('quizNewBtn').onclick = ()=>startQuiz(exam);
  document.getElementById('quizSizeSel').onchange = e=>{ quizSize = +e.target.value; startQuiz(exam); };
}
`;

js += `
/* ============ STAGES: open only the stage you tap ============ */
(function(){ const nodes=[...pathNodes.children], blocks=[...stageBlocks.children];
  blocks.forEach(b=>b.style.display='none');
  nodes.forEach((n,i)=>{ n.style.cursor='pointer'; n.addEventListener('click',()=>{ const open=blocks[i].style.display==='none';
    blocks.forEach(b=>b.style.display='none'); nodes.forEach(x=>x.classList.remove('active'));
    if(open){ blocks[i].style.display=''; n.classList.add('active'); blocks[i].scrollIntoView({behavior:'smooth',block:'start'}); } }); });
})();
`;
js += '\n' + fs.readFileSync('tools/stage-chips.js', 'utf8');
const ver = Date.now().toString(36); // cache-bust: index.html is always revalidated, so new URLs force fresh scripts
const loader = `<script src="firebase.js?v=${ver}"></script>
<script src="colleges-india.js?v=${ver}"></script>
<script src="josaa2025.js?v=${ver}"></script>
<script src="eligibility.js?v=${ver}"></script>
<script src="account.js?v=${ver}"></script>
<script src="onboard.js?v=${ver}"></script>
<script src="backend.js?v=${ver}"></script>
<script src="directory.js?v=${ver}"></script>
<script src="quiz.js?v=${ver}"></script>`; // no inline scripts: lets the CSP use script-src 'self'
fs.writeFileSync('www/app.js', js);
fs.mkdirSync('www', { recursive: true });
const pwa = '<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#8E0E44"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">';
const early = `<link rel="stylesheet" href="onboard.css?v=${ver}"><script src="onboard-early.js?v=${ver}"></script>`; // opening flow: styles + first-visit cover
fs.writeFileSync('www/index.html', (head + loader + tail).replace('</head>', pwa + early + '</head>'));

const esc = s => s.replace(/'/g, "''");
fs.mkdirSync('supabase', { recursive: true }); // supabase/ is gitignored, so a fresh clone doesn't have it
fs.writeFileSync('supabase/seed.sql',
  Object.entries(data).map(([k, v]) =>
    `insert into content(key,data) values ('${k}', '${esc(JSON.stringify(v))}'::jsonb) on conflict (key) do update set data=excluded.data, updated_at=now();`).join('\n'));
fs.writeFileSync('admin/seed.json', JSON.stringify(data));
console.log(Object.keys(data).length, 'datasets:', Object.keys(data).join(', '));
