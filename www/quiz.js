/* Career Compass: timed practice papers, one question at a time, with scoring, explanations and history on the student profile.
 * The questions are Career Compass's own practice questions (www/qb/<exam>.json), written in each exam's style.
 * They are NOT real exam papers; official previous-year papers are linked, not copied, in the table above the quiz.
 * Loaded after account.js and backend.js. No inline scripts (the CSP forbids them).
 * The pure part (Core) has no DOM and is also loaded by tests/quiz.test.mjs.
 */
(function (root) {
  'use strict';

  /* ================= pure logic ================= */
  // Maharashtra exams first, then national ones.
  const EXAMS = [
    { id: 'MHT-CET', file: 'MHT-CET', mh: true, name: { mr: 'MHT-CET (PCM)', hi: 'MHT-CET (PCM)', en: 'MHT-CET (PCM)' } },
    { id: 'MPSC', file: 'MPSC', mh: true, name: { mr: 'MPSC राज्यसेवा', hi: 'MPSC राज्य सेवा', en: 'MPSC State Services' } },
    { id: 'JEE Main', file: 'JEE-Main', name: { mr: 'JEE Main', hi: 'JEE Main', en: 'JEE Main' } },
    { id: 'NEET', file: 'NEET', name: { mr: 'NEET UG', hi: 'NEET UG', en: 'NEET UG' } },
    { id: 'GATE', file: 'GATE', name: { mr: 'GATE', hi: 'GATE', en: 'GATE' } },
    { id: 'CAT', file: 'CAT', name: { mr: 'CAT', hi: 'CAT', en: 'CAT' } },
    { id: 'Banking', file: 'Banking', name: { mr: 'बँकिंग परीक्षा', hi: 'बैंकिंग परीक्षा', en: 'Banking exams' } },
  ];
  const SIZES = [15, 30, 60];
  const SECS_PER_Q = 60; // practice setting, not an official exam rule
  const MARKING = { simple: { right: 1, wrong: 0 }, negative: { right: 4, wrong: -1 } }; // practice settings the student picks
  const HKEY = 'cc_quiz_history', MAX_PER_EXAM = 50;
  // Eligibility paths (eligibility.js ids) whose entrance exam has a practice pool here.
  const PATH_EXAM = { 'mhtcet-engg': 'MHT-CET', 'jee-main': 'JEE Main', 'jee-adv': 'JEE Main', barch: 'JEE Main', neet: 'NEET' };

  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // Papers are fixed windows of one seeded order of the pool, so "Paper 3" is the same paper on every retake and papers never share a question.
  function order(poolLen, exam) {
    const idx = Array.from({ length: poolLen }, (_, i) => i), r = rng(hashStr('cc-paper:' + exam));
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx;
  }
  function paperCount(poolLen, size) { return Math.floor(poolLen / size); }
  function makePaper(pool, exam, size, n) {
    const count = paperCount(pool.length, size);
    if (!(n >= 1 && n <= count)) throw new RangeError('paper ' + n + ' of ' + count);
    return order(pool.length, exam).slice((n - 1) * size, n * size).map(i => pool[i]);
  }
  function score(questions, answers, marking) {
    const m = MARKING[marking] || MARKING.simple;
    let correct = 0, wrong = 0, skipped = 0;
    questions.forEach((q, i) => { const a = answers[i]; if (a === undefined || a === null) skipped++; else if (a === q.correct) correct++; else wrong++; });
    return { correct, wrong, skipped, total: questions.length, score: correct * m.right + wrong * m.wrong, max: questions.length * m.right };
  }
  function pct(r) { return r.max ? Math.round(Math.max(0, r.score) / r.max * 100) : 0; }
  function addHistory(hist, exam, rec) { const h = { ...(hist || {}) }; h[exam] = [...(h[exam] || []), rec].slice(-MAX_PER_EXAM); return h; }
  function summary(list) {
    if (!list || !list.length) return null;
    const ps = list.map(pct), last = ps[ps.length - 1], prev = ps.length > 1 ? ps[ps.length - 2] : null;
    const recent = ps.slice(-5);
    return { attempts: list.length, best: Math.max(...ps), last, change: prev === null ? null : last - prev, avg5: Math.round(recent.reduce((a, b) => a + b, 0) / recent.length), lastAt: list[list.length - 1].at };
  }
  // Which exams to practise: the entrance exams of paths still open to the student, Maharashtra's first.
  function suggest(profile, paths) {
    const out = [];
    for (const p of paths || []) { const e = PATH_EXAM[p.id]; if (e && p.status !== 'not_eligible' && !out.includes(e)) out.push(e); }
    const rank = e => (EXAMS.find(x => x.id === e) || {}).mh && (!profile || !profile.state || profile.state === 'MH') ? 0 : 1;
    return out.sort((a, b) => rank(a) - rank(b));
  }
  function validRecord(r) {
    return r && typeof r === 'object' && Number.isInteger(r.paper) && SIZES.includes(r.size) && typeof r.score === 'number' && Number.isInteger(r.max) && r.max > 0 && typeof r.at === 'string';
  }
  function cleanHistory(h) {
    const out = {};
    if (!h || typeof h !== 'object') return out;
    for (const e of EXAMS) if (Array.isArray(h[e.id])) { const l = h[e.id].filter(validRecord).slice(-MAX_PER_EXAM); if (l.length) out[e.id] = l; }
    return out;
  }
  const Core = { EXAMS, SIZES, SECS_PER_Q, MARKING, PATH_EXAM, hashStr, order, paperCount, makePaper, score, pct, addHistory, summary, suggest, cleanHistory, MAX_PER_EXAM };
  root.CCQuizCore = Core;
  if (typeof document === 'undefined') return; // tests load only the pure part

  /* ================= page ================= */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const lang = () => (document.body.className.match(/lang-(mr|hi|en)/) || [, 'mr'])[1];
  const T = o => esc(o[lang()] ?? o.en); // plain text for <option>, which can't hold the language spans
  const L = o => typeof o === 'string' ? esc(o) : ['mr', 'hi', 'en'].map(l => `<span lang-block="${l}">${esc(o[l] ?? o.en)}</span>`).join('');
  const store = {
    get() { try { return cleanHistory(JSON.parse(localStorage.getItem(HKEY) || '{}')); } catch { return {}; } },
    set(h) { try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch { /* storage full or blocked: keep going */ } },
  };
  const profileNow = () => { try { return JSON.parse(localStorage.getItem('cc_profile') || '{}') || {}; } catch { return {}; } };
  const examOf = id => EXAMS.find(e => e.id === id);
  const POOLS = {};
  async function pool(id) {
    if (!POOLS[id]) {
      const r = await fetch('qb/' + examOf(id).file + '.json');
      if (!r.ok) throw new Error('pool ' + r.status);
      const d = await r.json();
      POOLS[id] = d.filter(q => q && typeof q.q === 'string' && Array.isArray(q.options) && Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length);
    }
    return POOLS[id];
  }

  const W = {
    title: { mr: '⏱️ वेळेवर सराव प्रश्नपत्रिका', hi: '⏱️ समयबद्ध अभ्यास प्रश्नपत्र', en: '⏱️ Timed practice papers' },
    sub: { mr: 'एका वेळी एक प्रश्न, घड्याळ, गुण व प्रत्येक उत्तराचे स्पष्टीकरण. निकाल तुमच्या प्रोफाइलमध्ये जतन होतात.', hi: 'एक बार में एक प्रश्न, घड़ी, अंक और हर उत्तर की व्याख्या। परिणाम आपकी प्रोफ़ाइल में सहेजे जाते हैं।', en: 'One question at a time, a timer, a score and an explanation for every answer. Results are saved to your profile.' },
    notReal: { mr: 'हे Career Compass ने त्या परीक्षेच्या शैलीत लिहिलेले मूळ सराव प्रश्न आहेत, खरी परीक्षा प्रश्नपत्रिका नाही. वेळ (प्रति प्रश्न 1 मिनिट) व गुणपद्धती ही सरावासाठीची निवड आहे; खऱ्या परीक्षेचे स्वरूप अधिकृत माहितीपत्रकात पहा. प्रश्न इंग्रजीत आहेत.', hi: 'ये Career Compass द्वारा उस परीक्षा की शैली में लिखे मूल अभ्यास प्रश्न हैं, असली परीक्षा प्रश्नपत्र नहीं। समय (प्रति प्रश्न 1 मिनट) और अंक पद्धति अभ्यास हेतु चुनी गई है; असली परीक्षा का प्रारूप आधिकारिक बुलेटिन में देखें। प्रश्न अंग्रेज़ी में हैं।', en: 'These are original practice questions written by Career Compass in each exam\'s style, not a real exam paper. The timing (1 minute per question) and marking are practice settings; check the official bulletin for the real exam pattern. Questions are in English.' },
    forYou: { mr: 'तुमच्या प्रोफाइलनुसार सुचवलेले', hi: 'आपकी प्रोफ़ाइल के अनुसार सुझाव', en: 'Suggested from your profile' },
    fillProfile: { mr: 'कोणत्या परीक्षेचा सराव करावा हे सुचवण्यासाठी प्रोफाइल भरा.', hi: 'कौन सी परीक्षा का अभ्यास करें, यह सुझाने हेतु प्रोफ़ाइल भरें।', en: 'Fill in your profile to get exam suggestions.' },
    openProfile: { mr: 'प्रोफाइल उघडा', hi: 'प्रोफ़ाइल खोलें', en: 'Open profile' },
    exam: { mr: 'परीक्षा', hi: 'परीक्षा', en: 'Exam' }, size: { mr: 'प्रश्नसंख्या', hi: 'प्रश्न संख्या', en: 'Questions' },
    paper: { mr: 'प्रश्नपत्रिका क्र.', hi: 'प्रश्नपत्र क्र.', en: 'Paper no.' }, of: { mr: 'पैकी', hi: 'में से', en: 'of' },
    marking: { mr: 'गुणपद्धती', hi: 'अंक पद्धति', en: 'Marking' },
    mSimple: { mr: 'बरोबर +1, चूक 0', hi: 'सही +1, गलत 0', en: 'Right +1, wrong 0' },
    mNeg: { mr: 'बरोबर +4, चूक −1', hi: 'सही +4, गलत −1', en: 'Right +4, wrong −1' },
    minutes: { mr: 'मिनिटे', hi: 'मिनट', en: 'minutes' },
    start: { mr: '▶ सुरू करा', hi: '▶ शुरू करें', en: '▶ Start paper' },
    nextUnseen: { mr: 'पुढील न सोडवलेली प्रश्नपत्रिका', hi: 'अगला बिना हल किया प्रश्नपत्र', en: 'Next paper you haven\'t taken' },
    loading: { mr: 'प्रश्न येत आहेत…', hi: 'प्रश्न आ रहे हैं…', en: 'Loading questions…' },
    loadFail: { mr: 'प्रश्न उघडले नाहीत. इंटरनेट तपासून पुन्हा प्रयत्न करा.', hi: 'प्रश्न नहीं खुले। इंटरनेट जांचकर फिर प्रयास करें।', en: 'Couldn\'t load the questions. Check your connection and try again.' },
    poolInfo: { mr: '{q} प्रश्न · {n} प्रश्नपत्रिका · ✓ = सोडवलेली', hi: '{q} प्रश्न · {n} प्रश्नपत्र · ✓ = हल किया', en: '{q} questions · {n} papers · ✓ = taken' },
    q: { mr: 'प्रश्न', hi: 'प्रश्न', en: 'Question' },
    prev: { mr: '← मागे', hi: '← पीछे', en: '← Back' }, next: { mr: 'पुढे →', hi: 'आगे →', en: 'Next →' },
    clear: { mr: 'उत्तर पुसा', hi: 'उत्तर हटाएं', en: 'Clear answer' },
    mark: { mr: '🔖 नंतर पाहा', hi: '🔖 बाद में देखें', en: '🔖 Mark for review' }, unmark: { mr: '🔖 खूण काढा', hi: '🔖 निशान हटाएं', en: '🔖 Unmark' },
    submit: { mr: 'प्रश्नपत्रिका जमा करा', hi: 'प्रश्नपत्र जमा करें', en: 'Submit paper' },
    sure: { mr: 'नक्की जमा करायची?', hi: 'पक्का जमा करें?', en: 'Submit now?' },
    unanswered: { mr: 'प्रश्न सोडवायचे बाकी', hi: 'प्रश्न बाकी', en: 'questions not answered' },
    yesSubmit: { mr: 'हो, जमा करा', hi: 'हां, जमा करें', en: 'Yes, submit' }, keepGoing: { mr: 'परत जा', hi: 'वापस जाएं', en: 'Keep going' },
    quit: { mr: 'सोडून द्या', hi: 'छोड़ें', en: 'Quit' },
    timeUp: { mr: 'वेळ संपली — प्रश्नपत्रिका आपोआप जमा झाली.', hi: 'समय समाप्त — प्रश्नपत्र अपने आप जमा हुआ।', en: 'Time\'s up. The paper was submitted for you.' },
    result: { mr: 'निकाल', hi: 'परिणाम', en: 'Result' },
    correct: { mr: 'बरोबर', hi: 'सही', en: 'Right' }, wrong: { mr: 'चूक', hi: 'गलत', en: 'Wrong' }, skipped: { mr: 'सोडलेले', hi: 'छोड़े', en: 'Skipped' },
    time: { mr: 'वेळ', hi: 'समय', en: 'Time' }, scoreW: { mr: 'गुण', hi: 'अंक', en: 'Score' },
    best: { mr: 'सर्वोत्तम', hi: 'सर्वश्रेष्ठ', en: 'Best' },
    review: { mr: 'उत्तरे व स्पष्टीकरण', hi: 'उत्तर और व्याख्या', en: 'Answers and explanations' },
    onlyWrong: { mr: 'फक्त चुकलेले/सोडलेले दाखवा', hi: 'केवल गलत/छोड़े दिखाएं', en: 'Show only wrong or skipped' },
    yours: { mr: 'तुमचे उत्तर', hi: 'आपका उत्तर', en: 'Your answer' }, right: { mr: 'बरोबर उत्तर', hi: 'सही उत्तर', en: 'Right answer' }, none: { mr: 'सोडवला नाही', hi: 'हल नहीं किया', en: 'Not answered' },
    retake: { mr: '🔁 पुन्हा सोडवा', hi: '🔁 फिर से हल करें', en: '🔁 Retake this paper' }, nextPaper: { mr: 'पुढील प्रश्नपत्रिका →', hi: 'अगला प्रश्नपत्र →', en: 'Next paper →' },
    back: { mr: 'परीक्षा निवडीकडे', hi: 'परीक्षा चुनाव पर', en: 'Back to papers' },
    savedLocal: { mr: 'या फोनवर जतन झाले. सर्व फोनवर पाहण्यासाठी लॉगिन करा.', hi: 'इस फ़ोन पर सहेजा गया। हर फ़ोन पर देखने हेतु लॉगिन करें।', en: 'Saved on this phone. Log in to see it on any phone.' },
    savedCloud: { mr: 'तुमच्या खात्यात जतन झाले.', hi: 'आपके खाते में सहेजा गया।', en: 'Saved to your account.' },
    histTitle: { mr: '📈 माझा सराव', hi: '📈 मेरा अभ्यास', en: '📈 My practice' },
    histNone: { mr: 'अजून एकही प्रश्नपत्रिका सोडवलेली नाही.', hi: 'अभी तक कोई प्रश्नपत्र हल नहीं किया।', en: 'No papers taken yet.' },
    attempts: { mr: 'प्रयत्न', hi: 'प्रयास', en: 'Attempts' }, last: { mr: 'मागील', hi: 'पिछला', en: 'Last' }, avg5: { mr: 'शेवटच्या 5 ची सरासरी', hi: 'पिछले 5 का औसत', en: 'Average of last 5' },
    practise: { mr: 'सराव करा', hi: 'अभ्यास करें', en: 'Practise' },
    suggestWhy: { mr: 'तुमच्यासाठी खुल्या असलेल्या मार्गांच्या प्रवेश परीक्षा', hi: 'आपके लिए खुले रास्तों की प्रवेश परीक्षाएं', en: 'Entrance exams for the paths open to you' },
    noSuggest: { mr: 'तुमच्या सध्याच्या टप्प्यासाठी इथे सराव प्रश्नपत्रिका नाहीत; खालील कोणतीही परीक्षा निवडू शकता.', hi: 'आपके वर्तमान चरण के लिए यहां अभ्यास प्रश्नपत्र नहीं हैं; नीचे कोई भी परीक्षा चुन सकते हैं।', en: 'There are no practice papers here for your current stage yet; you can still pick any exam below.' },
  };

  let run = null; // the paper in progress
  let host = null;
  let pending = null; // exam to preselect when the practice view opens

  function chooser(msg) {
    stopTimer();
    run = null;
    const prof = profileNow(), hist = store.get();
    let sug = [];
    try { if (prof.stage && root.CCElig) sug = suggest(prof, root.CCElig.evaluate(prof).paths); } catch { /* bad profile: no suggestions */ }
    const prefer = pending || sug[0] || 'MHT-CET';
    pending = null;
    const opts = EXAMS.map(e => `<option value="${esc(e.id)}"${e.id === prefer ? ' selected' : ''}>${T(e.name)}${sug.includes(e.id) ? ' ★' : ''}</option>`).join('');
    host.innerHTML = `<div style="background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px;display:grid;gap:12px">
      <div><h3 style="margin:0 0 4px">${L(W.title)}</h3><p class="sub" style="margin:0">${L(W.sub)}</p></div>
      <div class="notice" style="margin:0"><span>⚠️</span><span>${L(W.notReal)}</span></div>
      ${msg ? `<div style="background:#fff8e1;border-radius:8px;padding:8px 10px">${L(msg)}</div>` : ''}
      ${prof.stage ? (sug.length ? `<div style="font-size:14px"><b>${L(W.forYou)}:</b> ${sug.map(e => `<button type="button" class="chip" data-pick="${esc(e)}" style="cursor:pointer">★ ${L(examOf(e).name)}</button>`).join(' ')} <small style="color:var(--slate)">(${L(W.suggestWhy)})</small></div>` : `<div style="font-size:14px">${L(W.noSuggest)}</div>`)
        : `<div style="font-size:14px">${L(W.fillProfile)} <button type="button" class="chip" id="ccQzProfile" style="cursor:pointer">${L(W.openProfile)}</button></div>`}
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:end">
        <label style="display:grid;gap:4px">${L(W.exam)}<select id="ccQzExam" style="padding:8px">${opts}</select></label>
        <label style="display:grid;gap:4px">${L(W.size)}<select id="ccQzSize" style="padding:8px">${SIZES.map(s => `<option value="${s}"${s === 30 ? ' selected' : ''}>${s} · ${s * SECS_PER_Q / 60} min</option>`).join('')}</select></label>
        <label style="display:grid;gap:4px">${L(W.paper)}<select id="ccQzPaper" style="padding:8px"></select></label>
        <label style="display:grid;gap:4px">${L(W.marking)}<select id="ccQzMark" style="padding:8px"><option value="simple">${T(W.mSimple)}</option><option value="negative">${T(W.mNeg)}</option></select></label>
        <button type="button" id="ccQzStart" style="padding:10px 16px;border-radius:10px;border:0;background:var(--maroon,#8E0E44);color:#fff;font-weight:700;cursor:pointer">${L(W.start)}</button>
      </div>
      <div id="ccQzInfo" style="font-size:13px;color:var(--slate)"></div>
    </div>`;
    const ex = host.querySelector('#ccQzExam'), sz = host.querySelector('#ccQzSize'), pp = host.querySelector('#ccQzPaper'), info = host.querySelector('#ccQzInfo');
    const fill = async () => {
      const id = ex.value, size = +sz.value;
      pp.innerHTML = `<option>…</option>`; pp.disabled = true;
      let p;
      try { p = await pool(id); } catch { info.innerHTML = L(W.loadFail); return; }
      if (ex.value !== id || +sz.value !== size) return; // changed while loading
      const n = paperCount(p.length, size), taken = new Set((hist[id] || []).filter(r => r.size === size).map(r => r.paper));
      const firstNew = Array.from({ length: n }, (_, i) => i + 1).find(i => !taken.has(i)) || 1;
      pp.innerHTML = Array.from({ length: n }, (_, i) => i + 1).map(i => `<option value="${i}"${i === firstNew ? ' selected' : ''}>${i}${taken.has(i) ? ' ✓' : ''}</option>`).join('');
      pp.disabled = false;
      const s = summary(hist[id]);
      info.innerHTML = `${L(W.poolInfo).replace(/\{q\}/g, esc(p.length.toLocaleString('en-IN'))).replace(/\{n\}/g, n)}${s ? ` · ${L(W.best)} ${s.best}% · ${L(W.last)} ${s.last}%` : ''}`;
    };
    ex.onchange = fill; sz.onchange = fill; fill();
    host.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { ex.value = b.dataset.pick; fill(); });
    const pb = host.querySelector('#ccQzProfile'); if (pb) pb.onclick = () => document.querySelector('.tab-btn[data-view="profile"]')?.click();
    host.querySelector('#ccQzStart').onclick = () => { if (!pp.disabled) begin(ex.value, +sz.value, +pp.value, host.querySelector('#ccQzMark').value); };
  }

  async function begin(exam, size, n, marking) {
    host.innerHTML = `<p>${L(W.loading)}</p>`;
    let qs;
    try { qs = makePaper(await pool(exam), exam, size, n); } catch { chooser(W.loadFail); return; }
    run = { exam, size, n, marking, qs, ans: {}, marked: new Set(), i: 0, start: Date.now(), limit: size * SECS_PER_Q * 1000, confirm: false };
    draw();
    stopTimer();
    run.timer = setInterval(tick, 1000);
  }
  function stopTimer() { if (run && run.timer) { clearInterval(run.timer); run.timer = null; } }
  const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function tick() {
    if (!run) return;
    const left = run.limit - (Date.now() - run.start);
    const t = host.querySelector('#ccQzClock');
    if (t) { t.textContent = fmt(left); t.style.color = left < 60000 ? '#b00020' : ''; }
    if (left <= 0) finish(true);
  }
  function draw() {
    const r = run, q = r.qs[r.i], a = r.ans[r.i];
    const left = r.qs.length - Object.keys(r.ans).length;
    host.innerHTML = `<div style="background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px;display:grid;gap:12px">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center">
        <b>${L(examOf(r.exam).name)} · ${L(W.paper)} ${r.n} · ${L(W.q)} ${r.i + 1}/${r.qs.length}</b>
        <span style="font-size:20px;font-weight:700;font-variant-numeric:tabular-nums" id="ccQzClock" aria-live="off">${fmt(r.limit - (Date.now() - r.start))}</span>
      </div>
      <div style="height:6px;background:#eee;border-radius:3px"><div style="height:6px;border-radius:3px;background:var(--maroon,#8E0E44);width:${Math.round((r.qs.length - left) / r.qs.length * 100)}%"></div></div>
      <div style="font-size:17px;line-height:1.5">${esc(q.q)}</div>
      <div style="display:grid;gap:8px" role="radiogroup">${q.options.map((o, k) => `<button type="button" role="radio" aria-checked="${a === k}" data-opt="${k}" style="text-align:left;padding:12px;border-radius:10px;border:2px solid ${a === k ? 'var(--maroon,#8E0E44)' : 'var(--line,#ddd)'};background:${a === k ? '#fbe9f0' : '#fff'};cursor:pointer;font-size:15px"><b>${'ABCD'[k] || k + 1}.</b> ${esc(o)}</button>`).join('')}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" id="ccQzPrev" ${r.i === 0 ? 'disabled' : ''} style="padding:8px 12px;border-radius:8px;border:1px solid #444;background:#fff;cursor:pointer">${L(W.prev)}</button>
        <button type="button" id="ccQzNext" ${r.i === r.qs.length - 1 ? 'disabled' : ''} style="padding:8px 12px;border-radius:8px;border:1px solid #444;background:#fff;cursor:pointer">${L(W.next)}</button>
        <button type="button" id="ccQzMarkQ" style="padding:8px 12px;border-radius:8px;border:1px solid #444;background:${r.marked.has(r.i) ? '#fff3c4' : '#fff'};cursor:pointer">${L(r.marked.has(r.i) ? W.unmark : W.mark)}</button>
        ${a !== undefined ? `<button type="button" id="ccQzClear" style="padding:8px 12px;border-radius:8px;border:1px solid #444;background:#fff;cursor:pointer">${L(W.clear)}</button>` : ''}
        <span style="flex:1"></span>
        <button type="button" id="ccQzQuit" style="padding:8px 12px;border-radius:8px;border:1px solid #999;background:#fff;cursor:pointer">${L(W.quit)}</button>
        <button type="button" id="ccQzSubmit" style="padding:8px 14px;border-radius:8px;border:0;background:var(--maroon,#8E0E44);color:#fff;font-weight:700;cursor:pointer">${L(W.submit)}</button>
      </div>
      ${r.confirm ? `<div style="background:#fff8e1;border-radius:8px;padding:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b>${L(W.sure)}</b>${left ? ` ${left} ${L(W.unanswered)}.` : ''}<button type="button" id="ccQzYes" style="padding:6px 12px;border-radius:8px;border:0;background:var(--maroon,#8E0E44);color:#fff;cursor:pointer">${L(W.yesSubmit)}</button><button type="button" id="ccQzNo" style="padding:6px 12px;border-radius:8px;border:1px solid #444;background:#fff;cursor:pointer">${L(W.keepGoing)}</button></div>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:4px" aria-label="question map">${r.qs.map((_, k) => `<button type="button" data-go="${k}" style="width:34px;height:30px;border-radius:6px;cursor:pointer;font-size:12px;border:${k === r.i ? '2px solid #000' : '1px solid #bbb'};background:${r.marked.has(k) ? '#ffe08a' : r.ans[k] !== undefined ? '#c8e6c9' : '#fff'}">${k + 1}</button>`).join('')}</div>
    </div>`;
    const go = k => { r.i = k; r.confirm = false; draw(); };
    host.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => { r.ans[r.i] = +b.dataset.opt; r.confirm = false; draw(); });
    host.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));
    host.querySelector('#ccQzPrev').onclick = () => r.i > 0 && go(r.i - 1);
    host.querySelector('#ccQzNext').onclick = () => r.i < r.qs.length - 1 && go(r.i + 1);
    host.querySelector('#ccQzMarkQ').onclick = () => { r.marked.has(r.i) ? r.marked.delete(r.i) : r.marked.add(r.i); draw(); };
    const c = host.querySelector('#ccQzClear'); if (c) c.onclick = () => { delete r.ans[r.i]; draw(); };
    host.querySelector('#ccQzQuit').onclick = () => chooser();
    host.querySelector('#ccQzSubmit').onclick = () => { r.confirm = true; draw(); };
    const y = host.querySelector('#ccQzYes'); if (y) y.onclick = () => finish(false);
    const no = host.querySelector('#ccQzNo'); if (no) no.onclick = () => { r.confirm = false; draw(); };
  }

  async function finish(timedOut) {
    const r = run; if (!r) return;
    stopTimer(); run = null;
    const res = score(r.qs, r.ans, r.marking), secs = Math.min(Math.round((Date.now() - r.start) / 1000), r.size * SECS_PER_Q);
    const rec = { paper: r.n, size: r.size, marking: r.marking, score: res.score, max: res.max, correct: res.correct, wrong: res.wrong, skipped: res.skipped, secs, at: new Date().toISOString() };
    const hist = addHistory(store.get(), r.exam, rec);
    store.set(hist);
    let saved = W.savedLocal;
    try { if (root.CCQuizSync) { if (await root.CCQuizSync(r.exam, res.correct, res.total)) saved = W.savedCloud; } } catch { /* offline: the phone copy is kept */ }
    const s = summary(hist[r.exam]);
    const p = pct(res);
    const count = paperCount((POOLS[r.exam] || []).length, r.size);
    host.innerHTML = `<div style="background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px;display:grid;gap:12px">
      ${timedOut ? `<div style="background:#fdecea;border-radius:8px;padding:8px 10px">${L(W.timeUp)}</div>` : ''}
      <h3 style="margin:0">${L(W.result)}: ${L(examOf(r.exam).name)} · ${L(W.paper)} ${r.n}</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;text-align:center">
        <div style="background:#f5f5f5;border-radius:10px;padding:10px"><div style="font-size:26px;font-weight:800">${res.score}/${res.max}</div><small>${L(W.scoreW)} · ${p}%</small></div>
        <div style="background:#e8f5e9;border-radius:10px;padding:10px"><div style="font-size:22px;font-weight:700">${res.correct}</div><small>${L(W.correct)}</small></div>
        <div style="background:#fdecea;border-radius:10px;padding:10px"><div style="font-size:22px;font-weight:700">${res.wrong}</div><small>${L(W.wrong)}</small></div>
        <div style="background:#fff8e1;border-radius:10px;padding:10px"><div style="font-size:22px;font-weight:700">${res.skipped}</div><small>${L(W.skipped)}</small></div>
        <div style="background:#f5f5f5;border-radius:10px;padding:10px"><div style="font-size:22px;font-weight:700">${fmt(secs * 1000)}</div><small>${L(W.time)}</small></div>
      </div>
      <div style="font-size:13px;color:var(--slate)">${L(saved)}${s && s.attempts > 1 ? ` · ${L(W.best)} ${s.best}% · ${L(W.avg5)} ${s.avg5}%` : ''}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" id="ccQzRetake" style="padding:8px 12px;border-radius:8px;border:1px solid #444;background:#fff;cursor:pointer">${L(W.retake)}</button>
        ${r.n < count ? `<button type="button" id="ccQzNextP" style="padding:8px 12px;border-radius:8px;border:0;background:var(--maroon,#8E0E44);color:#fff;cursor:pointer">${L(W.nextPaper)}</button>` : ''}
        <button type="button" id="ccQzBack" style="padding:8px 12px;border-radius:8px;border:1px solid #444;background:#fff;cursor:pointer">${L(W.back)}</button>
      </div>
      <h4 style="margin:4px 0 0">${L(W.review)}</h4>
      <label style="font-size:14px"><input type="checkbox" id="ccQzOnlyWrong"> ${L(W.onlyWrong)}</label>
      <ol id="ccQzReview" style="margin:0;padding-left:22px;display:grid;gap:10px">${r.qs.map((q, k) => {
        const a = r.ans[k], ok = a === q.correct;
        return `<li data-ok="${ok}" style="background:${ok ? '#f1f8f1' : a === undefined ? '#fffaf0' : '#fdf2f2'};border-radius:8px;padding:8px 10px">
          <div>${esc(q.q)}</div>
          <div style="font-size:14px;margin-top:4px">${L(W.yours)}: <b>${a === undefined ? L(W.none) : esc('ABCD'[a] + '. ' + q.options[a])}</b> ${ok ? '✅' : a === undefined ? '' : '❌'}</div>
          ${ok ? '' : `<div style="font-size:14px">${L(W.right)}: <b>${esc('ABCD'[q.correct] + '. ' + q.options[q.correct])}</b></div>`}
          ${q.explain ? `<div style="font-size:13px;color:var(--slate);margin-top:4px">💡 ${esc(q.explain)}</div>` : ''}</li>`;
      }).join('')}</ol>
    </div>`;
    host.querySelector('#ccQzRetake').onclick = () => begin(r.exam, r.size, r.n, r.marking);
    const np = host.querySelector('#ccQzNextP'); if (np) np.onclick = () => begin(r.exam, r.size, r.n + 1, r.marking);
    host.querySelector('#ccQzBack').onclick = () => chooser();
    host.querySelector('#ccQzOnlyWrong').onchange = e => host.querySelectorAll('#ccQzReview > li').forEach(li => { li.style.display = e.target.checked && li.dataset.ok === 'true' ? 'none' : ''; });
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
    renderProfileBox();
  }

  /* ---------- the "My practice" box on the profile page ---------- */
  function renderProfileBox() {
    const view = document.getElementById('view-profile'); if (!view) return;
    let box = document.getElementById('ccQzProfileBox');
    if (!box) { box = document.createElement('div'); box.id = 'ccQzProfileBox'; view.appendChild(box); }
    const prof = profileNow(), hist = store.get();
    let sug = [];
    try { if (prof.stage && root.CCElig) sug = suggest(prof, root.CCElig.evaluate(prof).paths); } catch { /* none */ }
    const rows = EXAMS.filter(e => hist[e.id]).map(e => {
      const s = summary(hist[e.id]);
      const ch = s.change === null ? '' : s.change > 0 ? ` <span style="color:#1b5e20">▲${s.change}</span>` : s.change < 0 ? ` <span style="color:#b00020">▼${-s.change}</span>` : ' =';
      return `<tr><td>${L(e.name)}</td><td>${s.attempts}</td><td>${s.best}%</td><td>${s.last}%${ch}</td><td>${s.avg5}%</td><td>${esc(new Date(s.lastAt).toLocaleDateString('en-IN'))}</td><td><button type="button" class="chip" data-practise="${esc(e.id)}" style="cursor:pointer">${L(W.practise)}</button></td></tr>`;
    }).join('');
    box.innerHTML = `<div style="background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px;margin:14px 0;display:grid;gap:10px">
      <h3 style="margin:0">${L(W.histTitle)}</h3>
      ${sug.length ? `<div style="font-size:14px"><b>${L(W.forYou)}:</b> ${sug.map(e => `<button type="button" class="chip" data-practise="${esc(e)}" style="cursor:pointer">★ ${L(examOf(e).name)}</button>`).join(' ')}</div>` : prof.stage ? `<div style="font-size:14px">${L(W.noSuggest)}</div>` : ''}
      ${rows ? `<div style="overflow-x:auto"><table style="width:100%;font-size:14px"><thead><tr><th>${L(W.exam)}</th><th>${L(W.attempts)}</th><th>${L(W.best)}</th><th>${L(W.last)}</th><th>${L(W.avg5)}</th><th></th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p style="margin:0">${L(W.histNone)}</p>`}
    </div>`;
    box.querySelectorAll('[data-practise]').forEach(b => b.onclick = () => openFor(b.dataset.practise));
  }
  function openFor(exam) {
    pending = exam;
    const t = document.querySelector('.tab-btn[data-view="practice"]');
    if (t) t.click();
    if (host && !run) chooser();
    host && host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function mount() {
    const view = document.getElementById('view-practice'), chips = document.getElementById('quizExamChips');
    if (!view || host) return;
    host = document.createElement('div'); host.id = 'ccPaperMode'; host.style.margin = '0 0 20px';
    const title = chips && chips.previousElementSibling && chips.previousElementSibling.classList.contains('block-title') ? chips.previousElementSibling : null;
    view.insertBefore(host, title || view.firstChild);
    chooser();
  }
  // Build when a view first opens, so the start-up stays light.
  let profObs = null;
  function watch() {
    const prac = document.getElementById('view-practice');
    const onActive = () => {
      if (prac && prac.classList.contains('active')) { if (!host) mount(); else if (!run && pending) chooser(); }
      const pv = document.getElementById('view-profile');
      if (pv && pv.classList.contains('active') && !document.getElementById('ccQzProfileBox')) renderProfileBox();
      if (pv && !profObs) { // account.js rewrites the profile page; put the box back each time
        profObs = new MutationObserver(() => { if (pv.classList.contains('active') && !document.getElementById('ccQzProfileBox')) renderProfileBox(); });
        profObs.observe(pv, { childList: true });
      }
    };
    new MutationObserver(onActive).observe(document.querySelector('main') || document.body, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true });
    onActive();
  }
  root.CCQuiz = { openFor, renderProfileBox };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})(typeof window !== 'undefined' ? window : globalThis);
