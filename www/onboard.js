/* Career Compass opening flow: splash -> login (with forgot password) -> student questions, one per screen.
 * Loaded after account.js. Phone: full screen. Laptop: a centred card (see onboard.css).
 * The pure rules (which screen comes first, which questions a stage needs) are exported for tests.
 */
(function (root) {
  'use strict';

  /* ---------- rules (no page needed) ---------- */
  /** What to show when the site opens. s: { seenSplash, signedIn, hasProfile, skippedLogin, skippedQuestions } */
  function plan(s) {
    if (!s.seenSplash) return { splash: 'full', next: s.signedIn ? (s.hasProfile ? 'app' : 'questions') : 'login' };
    if (s.signedIn) return { splash: null, next: s.hasProfile || s.skippedQuestions ? 'app' : 'questions' };
    return { splash: 'brief', next: s.skippedLogin ? 'app' : 'login' };
  }
  /** After signing in: straight to the app if the student's details are already saved. */
  const afterLogin = hasProfile => hasProfile ? 'app' : 'questions';
  /** The question screens for a stage, in order. */
  function questionsFor(stage) {
    if (stage === '12') return ['stage', 'stream', 'marks', 'category', 'state'];
    return ['stage', 'marks', 'category', 'state'];
  }
  /** Which fields a question screen fills, so a screen only checks its own. */
  function fieldsFor(q, stage) {
    if (q === 'stage') return ['stage'];
    if (q === 'stream') return ['board', 'stream', 'subjects'];
    if (q === 'marks') {
      if (stage === '12') return ['pct12', 'pcm', 'pcb', 'marks10', 'appearing', 'passYear'];
      if (stage === 'diploma') return ['board', 'marks10', 'diplomaPct', 'appearing', 'passYear'];
      return ['board', 'marks10', 'appearing', 'passYear'];
    }
    if (q === 'category') return ['category', 'pwd'];
    if (q === 'state') return ['state', 'dob'];
    return [];
  }
  /** Drops answers that don't belong to the chosen stage (for example Class 12 marks after switching to Class 10). */
  function tidy(p) {
    const keep = new Set(['state', 'board', 'stage', 'appearing', 'passYear', 'marks10', 'category', 'pwd', 'dob']);
    if (p.stage === '12') ['stream', 'subjects', 'pct12', 'pcm', 'pcb'].forEach(k => keep.add(k));
    if (p.stage === 'diploma') keep.add('diplomaPct');
    const out = {};
    for (const [k, v] of Object.entries(p)) if (keep.has(k) && v !== undefined && v !== '') out[k] = v;
    return out;
  }
  const rules = { plan, afterLogin, questionsFor, fieldsFor, tidy };
  if (typeof module === 'object' && module.exports) { module.exports = rules; return; }
  root.CCOnboardRules = rules;
  if (typeof document === 'undefined' || !root.CCAccount || !root.fb) return;

  /* ---------- page ---------- */
  const A = root.CCAccount, E = root.CCElig, fb = root.fb;
  const { L, esc, lang, W, P, STATE_NAMES, BOARD_NAMES, STREAM_NAMES, CAT_NAMES } = A.words;
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  const K = { seen: 'cc_seen_splash', skipLogin: 'cc_skip_login', skipQ: 'cc_skip_questions' };
  const T = {
    tag: { mr: 'विद्यार्थी व पालकांसाठी मार्गदर्शक: पुढे काय शिकायचे, कुठे आणि प्रवेश कसा मिळवायचा.', hi: 'छात्रों और अभिभावकों के लिए मार्गदर्शक: आगे क्या पढ़ें, कहाँ और दाखिला कैसे मिले।', en: 'A guide for students and parents: what to study next, where, and how to get in.' },
    f1: { mr: 'भारतातील 54,609 महाविद्यालये, सरकारी AISHE यादीतून', hi: 'पूरे भारत के 54,609 कॉलेज, सरकारी AISHE सूची से', en: '54,609 colleges across India, from the government AISHE list' },
    f2: { mr: 'CET, NEET, JEE व इतर परीक्षांचे वेळेनुसार सराव पेपर', hi: 'CET, NEET, JEE और अन्य परीक्षाओं के समयबद्ध अभ्यास पेपर', en: 'Timed practice papers for CET, NEET, JEE and more' },
    f3: { mr: 'तुमच्या गुणांवरून तुमचे पुढील पर्याय', hi: 'आपके अंकों के आधार पर आपके अगले विकल्प', en: 'Your next options worked out from your own marks' },
    start: { mr: 'सुरू करा', hi: 'शुरू करें', en: 'Get started' },
    have: { mr: 'माझे आधीच खाते आहे', hi: 'मेरा पहले से खाता है', en: 'I already have an account' },
    name: { mr: 'करिअर होकायंत्र', hi: 'करियर कम्पास', en: 'Career Compass' },
    s1: { mr: 'स्वागत', hi: 'स्वागत', en: 'Welcome' }, s2: { mr: 'खाते', hi: 'खाता', en: 'Account' }, s3: { mr: 'तुमच्याबद्दल', hi: 'आपके बारे में', en: 'About you' },
    back: { mr: 'मागे', hi: 'पीछे', en: 'Back' },
    qOf: { mr: 'प्रश्न {n} / {t}', hi: 'प्रश्न {n} / {t}', en: 'Question {n} of {t}' },
    next: { mr: 'पुढे', hi: 'आगे', en: 'Next' }, skip: { mr: 'नंतर भरू', hi: 'बाद में भरें', en: 'Skip for now' },
    finish: { mr: 'माझे पर्याय पहा', hi: 'मेरे विकल्प देखें', en: 'See my options' },
    optional: { mr: '(ऐच्छिक)', hi: '(वैकल्पिक)', en: '(optional)' },
    qStage: { mr: 'विद्यार्थी सध्या कुठे आहे?', hi: 'छात्र अभी कहाँ है?', en: 'Where is the student right now?' },
    qStageSub: { mr: 'यावरून कोणते पर्याय दाखवायचे ते ठरते.', hi: 'इससे तय होता है कि कौन से विकल्प दिखें।', en: 'This decides which options we show.' },
    st10: { mr: 'या वर्षी परीक्षा किंवा उत्तीर्ण', hi: 'इस साल परीक्षा या पास', en: 'Appearing this year or already passed' },
    st12: { mr: 'विज्ञान, वाणिज्य किंवा कला', hi: 'विज्ञान, वाणिज्य या कला', en: 'Science, Commerce or Arts' },
    stDip: { mr: 'पॉलिटेक्निक, दहावीनंतर', hi: 'पॉलिटेक्निक, 10वीं के बाद', en: 'Polytechnic, after Class 10' },
    qStream: { mr: 'बारावीची शाखा व विषय कोणते?', hi: '12वीं की स्ट्रीम और विषय कौन से हैं?', en: 'Which Class 12 stream and subjects?' },
    qStreamSub: { mr: 'JEE, NEET सारख्या परीक्षांसाठी विषय महत्त्वाचे आहेत.', hi: 'JEE, NEET जैसी परीक्षाओं के लिए विषय ज़रूरी हैं।', en: 'Subjects decide entrance exams such as JEE and NEET.' },
    q10: { mr: 'दहावीत किती गुण मिळाले?', hi: '10वीं में कितने अंक मिले?', en: 'What did the student score in Class 10?' },
    q12: { mr: 'बारावीचे गुण किती?', hi: '12वीं के अंक कितने हैं?', en: 'What are the Class 12 marks?' },
    qDip: { mr: 'डिप्लोमा व दहावीचे गुण किती?', hi: 'डिप्लोमा और 10वीं के अंक कितने हैं?', en: 'What are the diploma and Class 10 marks?' },
    qMarksSub: { mr: 'निकाल बाकी असल्यास अपेक्षित गुण भरा.', hi: 'परिणाम बाकी हो तो अपेक्षित अंक भरें।', en: 'If the result is not out yet, enter the expected marks.' },
    qCat: { mr: 'प्रवर्ग कोणता?', hi: 'श्रेणी कौन सी है?', en: 'Which category?' },
    qCatSub: { mr: 'राखीव जागा व सवलतींसाठी.', hi: 'आरक्षित सीटों और छूट के लिए।', en: 'For reserved seats and relaxations.' },
    qState: { mr: 'तुम्ही कोणत्या राज्यात राहता?', hi: 'आप किस राज्य में रहते हैं?', en: 'Which state do you live in?' },
    qStateSub: { mr: 'तुमच्या राज्यातील महाविद्यालये आधी दाखवू.', hi: 'आपके राज्य के कॉलेज पहले दिखाएंगे।', en: 'We\'ll show colleges in your state first.' },
    pickOne: { mr: 'एक पर्याय निवडा.', hi: 'एक विकल्प चुनें।', en: 'Pick one option.' },
    pct: { mr: 'टक्केवारी 0 ते 100 दरम्यान भरा.', hi: 'प्रतिशत 0 से 100 के बीच भरें।', en: 'Enter a percentage between 0 and 100.' },
    year: { mr: 'वर्ष बरोबर नाही.', hi: 'वर्ष सही नहीं है।', en: 'That year doesn\'t look right.' },
    saving: { mr: 'जतन करत आहे…', hi: 'सहेज रहे हैं…', en: 'Saving…' },
  };
  const ICON = {
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    college: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/></svg>',
    clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
    path: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20l6-6 4 4 6-8"/><path d="M15 10h5v5"/></svg>',
    tick: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
  };
  const fill = (o, vars) => { const r = {}; for (const l of ['mr', 'hi', 'en']) r[l] = o[l].replace(/\{(\w+)\}/g, (_, k) => vars[k]); return r; };
  const name = o => typeof o === 'string' ? o : (o[lang()] || o.en);

  let el = null, draft = {}, qs = [], qi = 0;

  /* ---------- frame ---------- */
  function langPills() {
    return `<div class="ccf-langs" role="group" aria-label="Language">${[['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']].map(([l, t]) =>
      `<button type="button" data-lang="${l}" aria-pressed="${lang() === l}">${t}</button>`).join('')}</div>`;
  }
  function setLang(l) {
    const b = document.querySelector(`.langbar button[data-lang="${l}"]`);
    document.querySelectorAll('.langbar button').forEach(x => x.classList.toggle('active', x === b));
    document.body.className = 'lang-' + l;
    el.querySelectorAll('.ccf-langs button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.lang === l)));
    // select options can't hold language spans, so redraw question screens (keeping what was typed)
    if (el.dataset.screen === 'question') { const f = el.querySelector('.ccf-slot form'); if (f) read(f, qs[qi]); drawQuestion(); }
  }
  function open() {
    if (!el) {
      el = document.createElement('div'); el.id = 'ccFlow';
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Career Compass');
      el.addEventListener('click', e => { const b = e.target.closest('.ccf-langs button'); if (b) setLang(b.dataset.lang); });
      document.body.appendChild(el);
    }
    document.documentElement.classList.add('ccf-open');
    document.documentElement.classList.remove('ccf-pending');
  }
  function close() {
    if (el) { el.remove(); el = null; }
    document.documentElement.classList.remove('ccf-open', 'ccf-pending');
  }
  /** The white card with the maroon bar, step marks and a back button. */
  function card(step, onBack, inner) {
    open();
    el.className = '';
    el.innerHTML = `<div class="ccf-wrap"><div class="ccf-card">
      <div class="ccf-top">
        ${onBack ? `<button type="button" class="ccf-back" data-id="back" aria-label="${esc(name(T.back))}">${ICON.back}</button>` : ''}
        <div class="ccf-mark" aria-hidden="true">CC</div><span class="ccf-name">${L(T.name)}</span>
        <div class="ccf-grow"></div>${langPills()}
      </div>
      <ol class="ccf-steps" aria-label="Steps">${[T.s1, T.s2, T.s3].map((s, i) => `<li class="${i < step ? 'on' : ''}"${i === step - 1 ? ' aria-current="step"' : ''}>${L(s)}</li>`).join('')}</ol>
      <div class="ccf-slot"></div></div></div>`;
    if (onBack) el.querySelector('[data-id="back"]').onclick = onBack;
    const slot = el.querySelector('.ccf-slot');
    slot.style.cssText = 'display:flex;flex-direction:column;flex-grow:1';
    if (inner) slot.innerHTML = inner;
    el.scrollTop = 0;
    return slot;
  }
  const focusHeading = () => { const h = el && el.querySelector('.ccf-h, .ccf-title'); if (h) h.focus({ preventScroll: true }); };

  /* ---------- 1. splash ---------- */
  function splash(kind, then) {
    open();
    el.className = 'ccf-is-splash'; el.dataset.screen = 'splash';
    el.innerHTML = `<div class="ccf-wrap"><div class="ccf-card"><div class="ccf-splash${kind === 'brief' ? ' ccf-brief' : ''}">
      ${langPills()}
      <div class="ccf-hero"><div class="ccf-logo" aria-hidden="true">CC</div>
        <h1 class="ccf-title" tabindex="-1">${L(T.name)}</h1><p class="ccf-tag">${L(T.tag)}</p></div>
      <ul class="ccf-facts"><li>${ICON.college}<span>${L(T.f1)}</span></li><li>${ICON.clock}<span>${L(T.f2)}</span></li><li>${ICON.path}<span>${L(T.f3)}</span></li></ul>
      <div class="ccf-grow"></div>
      <div class="ccf-actions" style="display:flex;flex-direction:column;gap:8px">
        <button type="button" class="ccf-light" data-id="start">${L(T.start)}</button>
        <button type="button" class="ccf-quiet" data-id="have">${L(T.have)}</button>
      </div></div></div></div>`;
    const go = () => { store.set(K.seen, '1'); then(); };
    if (kind === 'brief') { setTimeout(go, 1200); return; }
    el.querySelector('[data-id="start"]').onclick = go;
    el.querySelector('[data-id="have"]').onclick = go;
    focusHeading();
  }

  /* ---------- 2. login and forgot password ---------- */
  function login() {
    if (fb.auth.currentUser) return afterSignIn();
    const slot = card(2, () => splash('full', login));
    el.dataset.screen = 'login';
    A.renderLogin(slot, {
      flow: true,
      after: afterSignIn,
      onSkip: async () => { store.set(K.skipLogin, '1'); const p = await loadProfile(false); if (p.stage) finishToApp(); else startQuestions(p); },
      onForgot: email => forgot(email),
    });
    focusHeading();
  }
  function forgot(email) {
    const slot = card(2, login);
    el.dataset.screen = 'forgot';
    A.renderForgot(slot, { email, onBack: login });
    focusHeading();
  }
  async function afterSignIn() {
    const p = await loadProfile(true);
    if (afterLogin(!!p.stage) === 'app') return finishToApp();
    startQuestions(p);
  }

  /* ---------- 3. student questions ---------- */
  function startQuestions(p) {
    draft = { ...(p || A.currentProfile()) };
    if (!draft.state) draft.state = 'MH';
    qs = questionsFor(draft.stage); qi = 0;
    drawQuestion();
  }
  const optCard = (val, title, sub, on) => `<button type="button" class="ccf-opt" data-v="${esc(val)}" aria-pressed="${on}">
      <span class="ccf-dot">${on ? ICON.tick : ''}</span><span><span class="ccf-opt-t">${L(title)}</span>${sub ? `<span class="ccf-opt-s">${L(sub)}</span>` : ''}</span></button>`;
  const select = (key, values, names, cur, blank = true) => `<select class="ccf-select" name="${key}">${blank ? '<option value=""></option>' : ''}${values.map(v =>
      `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(name(names[v] ?? v))}</option>`).join('')}</select>`;
  const pctBox = (key, label) => `<label class="ccf-label">${L(label)}<input class="ccf-input ccf-num" name="${key}" type="number" inputmode="decimal" min="0" max="100" step="0.01" value="${draft[key] ?? ''}"></label>`;

  function drawQuestion() {
    const q = qs[qi];
    const slot = card(3, () => { if (qi === 0) login(); else { qi--; drawQuestion(); } });
    el.dataset.screen = 'question';
    const head = (h, sub) => `<span class="ccf-count">${L(fill(T.qOf, { n: qi + 1, t: qs.length }))}</span>
      <div><h1 class="ccf-h" tabindex="-1">${L(h)}</h1>${sub ? `<p class="ccf-sub">${L(sub)}</p>` : ''}</div>`;
    let body = '';
    if (q === 'stage') {
      body = head(T.qStage, T.qStageSub) + `<div class="ccf-opts" role="group">${optCard('10', P.s10, T.st10, draft.stage === '10')}${optCard('12', P.s12, T.st12, draft.stage === '12')}${optCard('diploma', P.sdip, T.stDip, draft.stage === 'diploma')}</div>`;
    } else if (q === 'stream') {
      body = head(T.qStream, T.qStreamSub)
        + `<label class="ccf-label">${L(P.board)}${select('board', E.BOARDS, BOARD_NAMES, draft.board)}</label>`
        + `<label class="ccf-label">${L(P.stream)}${select('stream', E.STREAMS, STREAM_NAMES, draft.stream)}</label>`
        + `<fieldset class="ccf-chips"><legend>${L(P.subjects)}</legend>${E.SUBJECTS.map(x => `<label><input type="checkbox" name="subjects" value="${x}"${(draft.subjects || []).includes(x) ? ' checked' : ''}>${L(E.SUBJECT_NAMES[x])}</label>`).join('')}</fieldset>`;
    } else if (q === 'marks') {
      const st = draft.stage;
      body = head(st === '12' ? T.q12 : st === 'diploma' ? T.qDip : T.q10, T.qMarksSub);
      if (st !== '12') body += `<label class="ccf-label">${L(P.board)}${select('board', E.BOARDS, BOARD_NAMES, draft.board)}</label>`;
      if (st === '12') body += pctBox('pct12', P.pct12) + (draft.stream === 'science' ? pctBox('pcm', P.pcm) + pctBox('pcb', P.pcb) : '');
      if (st === 'diploma') body += pctBox('diplomaPct', P.diplomaPct);
      body += pctBox('marks10', P.marks10)
        + `<label class="ccf-check"><input type="checkbox" name="appearing"${draft.appearing ? ' checked' : ''}>${L(P.appearing)}</label>`
        + `<label class="ccf-label">${L(P.passYear)}<input class="ccf-input ccf-num" name="passYear" type="number" inputmode="numeric" min="1990" max="2100" value="${draft.passYear ?? ''}"></label>`;
    } else if (q === 'category') {
      body = head(T.qCat, T.qCatSub) + `<div class="ccf-opts ccf-grid" role="group">${E.CATEGORIES.map(c => optCard(c, CAT_NAMES[c], '', draft.category === c)).join('')}</div>`
        + `<label class="ccf-check"><input type="checkbox" name="pwd"${draft.pwd ? ' checked' : ''}>${L(P.pwd)}</label>`;
    } else if (q === 'state') {
      body = head(T.qState, T.qStateSub)
        + `<label class="ccf-label">${L(P.state)}${select('state', E.STATES, STATE_NAMES, draft.state || 'MH', false)}</label>`
        + `<label class="ccf-label">${L(P.dob)}<input class="ccf-input" name="dob" type="date" value="${esc(draft.dob || '')}"></label>`;
    }
    const last = qi === qs.length - 1;
    slot.innerHTML = `<form class="ccf-body" novalidate>${body}
      <div class="ccf-msg bad" role="alert"></div>
      <div class="ccf-grow"></div>
      <div class="ccf-row">${qi > 0 ? `<button type="button" class="ccf-secondary" data-id="prev">${L(T.back)}</button>` : ''}<button class="ccf-primary" data-id="next">${L(last ? T.finish : T.next)}</button></div>
      <button type="button" class="ccf-quiet" data-id="skip">${L(T.skip)}</button></form>`;
    const f = slot.querySelector('form'), msg = slot.querySelector('.ccf-msg');
    slot.querySelectorAll('.ccf-opt').forEach(b => b.onclick = () => {
      slot.querySelectorAll('.ccf-opt').forEach(x => { const on = x === b; x.setAttribute('aria-pressed', String(on)); x.querySelector('.ccf-dot').innerHTML = on ? ICON.tick : ''; });
      if (q === 'stage') { draft.stage = b.dataset.v; draft = tidy(draft); qs = questionsFor(draft.stage); }
      if (q === 'category') draft.category = b.dataset.v;
      msg.innerHTML = '';
    });
    const prev = slot.querySelector('[data-id="prev"]'); if (prev) prev.onclick = () => { read(f, q); qi--; drawQuestion(); };
    slot.querySelector('[data-id="skip"]').onclick = () => { store.set(K.skipQ, '1'); close(); };
    f.onsubmit = async ev => {
      ev.preventDefault();
      const bad = read(f, q);
      if (bad) { msg.innerHTML = L(bad); return; }
      if (!last) { qi++; drawQuestion(); return; }
      const btn = slot.querySelector('[data-id="next"]'); btn.disabled = true; btn.innerHTML = L(T.saving);
      const r = await A.saveProfile(tidy(draft));
      if (!r.ok) { btn.disabled = false; btn.innerHTML = L(T.finish); msg.innerHTML = L(P.fix) + ' ' + r.errors.map(k => P[k] ? L(P[k]) : esc(k)).join(', '); return; }
      close(); A.openProfile();
      const res = document.getElementById('ccResults'); if (res) setTimeout(() => res.scrollIntoView({ block: 'start' }), 50); // land on "Your next options"
    };
    focusHeading();
  }
  /** Copies this screen's answers into the draft. Returns a message if something needs fixing. */
  function read(f, q) {
    const v = k => f.elements[k] ? f.elements[k].value.trim() : undefined;
    const pct = k => { const x = v(k); if (x === undefined) return; if (x === '') { delete draft[k]; return; } const n = Number(x); if (!(n >= 0 && n <= 100)) return T.pct; draft[k] = n; };
    if (q === 'stage') return draft.stage ? null : T.pickOne;
    if (q === 'stream') {
      for (const k of ['board', 'stream']) { const x = v(k); if (x) draft[k] = x; else delete draft[k]; }
      draft.subjects = [...f.querySelectorAll('input[name="subjects"]:checked')].map(x => x.value);
      return null;
    }
    if (q === 'marks') {
      const b = v('board'); if (b !== undefined) { if (b) draft.board = b; else delete draft.board; }
      for (const k of ['pct12', 'pcm', 'pcb', 'diplomaPct', 'marks10']) { const e = pct(k); if (e) return e; }
      draft.appearing = !!(f.elements.appearing && f.elements.appearing.checked);
      const y = v('passYear');
      if (y) { const n = Number(y); if (!(Number.isInteger(n) && n >= 1990 && n <= 2100)) return T.year; draft.passYear = n; } else delete draft.passYear;
      return null;
    }
    if (q === 'category') { draft.pwd = !!(f.elements.pwd && f.elements.pwd.checked); return null; }
    if (q === 'state') { draft.state = v('state') || 'MH'; const d = v('dob'); if (d) draft.dob = d; else delete draft.dob; return null; }
    return null;
  }

  function finishToApp() { close(); }

  /* ---------- start ---------- */
  async function loadProfile(signedIn) {
    let local = {};
    try { local = E.validateProfile(JSON.parse(store.get('cc_profile')) || {}).value; } catch { /* none yet */ }
    if (!signedIn || !fb.auth.currentUser) return local;
    try {
      const snap = await fb.getDoc(fb.doc(fb.db, 'users', fb.auth.currentUser.uid, 'profile', 'main'));
      if (snap.exists()) return E.validateProfile(snap.data()).value;
    } catch { /* offline: the phone's copy */ }
    return local;
  }
  function go(next) {
    if (next === 'login') login();
    else if (next === 'questions') loadProfile(!!fb.auth.currentUser).then(startQuestions);
    else finishToApp();
  }
  /* remember the language choice between visits (the page itself always started in Marathi) */
  function applySavedLang() {
    let l = null; try { l = localStorage.getItem('cc_lang'); } catch (e) {}
    if (!['mr', 'hi', 'en'].includes(l) || document.body.classList.contains('lang-' + l)) return;
    document.body.className = 'lang-' + l;
    document.querySelectorAll('.langbar button').forEach(x => x.classList.toggle('active', x.dataset.lang === l));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.langbar button, .ccf-langs button');
    if (b && b.dataset.lang) try { localStorage.setItem('cc_lang', b.dataset.lang); } catch (err) {}
  }, true);

  async function begin() {
    applySavedLang();
    const seenSplash = store.get(K.seen) === '1';
    if (!seenSplash) splash('full', async () => { await ready; go(plan(await state()).next); }); // first visit: show at once, no waiting on sign-in
    const ready = fb.auth.authStateReady ? fb.auth.authStateReady() : Promise.resolve();
    await ready;
    if (seenSplash) {
      const p = plan(await state());
      if (p.splash) splash(p.splash, () => go(p.next)); else go(p.next);
    }
  }
  async function state() {
    const signedIn = !!fb.auth.currentUser;
    return {
      seenSplash: store.get(K.seen) === '1', signedIn,
      hasProfile: !!(await loadProfile(signedIn)).stage,
      skippedLogin: store.get(K.skipLogin) === '1', skippedQuestions: store.get(K.skipQ) === '1',
    };
  }
  begin().catch(() => close()); // never leave the page covered if something unexpected fails
  root.CCOnboard = { begin, splash: () => splash('full', () => go('login')), questions: () => loadProfile(!!fb.auth.currentUser).then(startQuestions) };
})(typeof self !== 'undefined' ? self : this);
