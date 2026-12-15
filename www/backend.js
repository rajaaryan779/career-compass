// Firebase glue (window.fb from firebase.js): content loading (with offline cache), auth, saved items, quiz scores.
const { db, auth, collection, getDocs, doc, setDoc, deleteDoc, addDoc, serverTimestamp, query, orderBy, limit,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } = window.fb;
let user = null, saved = new Set();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);
const ukey = k => encodeURIComponent(k); // doc ids can't contain "/"
const mine = sub => collection(db, 'users', user.uid, sub);

async function loadContent() {
  try {
    const snap = await getDocs(collection(db, 'content'));
    if (snap.empty) throw new Error('empty'); // not seeded yet: use cache/embedded data
    const c = Object.fromEntries(snap.docs.map(d => [d.id, JSON.parse(d.data().json)]));
    localStorage.setItem('cc_content', JSON.stringify(c));
    return c;
  } catch { // offline / backend down: last cache, else the literals embedded in the page
    try { return JSON.parse(localStorage.getItem('cc_content')) || {}; } catch { return {}; }
  }
}

async function boot() {
  window.__C = await loadContent();
  await new Promise((ok, fail) => { // app code is a same-origin file, so the CSP can forbid inline scripts
    const s = document.createElement('script'); s.src = 'app.js'; s.onload = ok; s.onerror = fail; document.body.appendChild(s);
  });
  addSavedTab();
  onAuthStateChanged(auth, u => setUser(u));
  new MutationObserver(decorate).observe(document.querySelector('main'), { childList: true, subtree: true });
}

async function setUser(u) {
  user = u || null;
  saved = new Set();
  if (user) {
    (await getDocs(mine('saved'))).forEach(d => saved.add(d.data().key));
  }
  renderAuthBtn(); decorate(); renderSaved();
}

/* ---------- auth (email + password, small prompt UI) ---------- */
function renderAuthBtn() {
  let b = document.getElementById('authBtn');
  if (!b) {
    b = document.createElement('button'); b.id = 'authBtn';
    b.style.cssText = 'border:none;border-radius:8px;padding:6px 12px;font-weight:600;cursor:pointer;background:#fff;color:#8E0E44';
    document.querySelector('header').appendChild(b);
  }
  b.textContent = user ? 'Logout' : 'Login';
  b.onclick = () => user ? signOut(auth) : loginForm();
}
function loginForm() {
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100;display:flex;align-items:center;justify-content:center';
  d.innerHTML = `<form style="background:#fff;padding:20px;border-radius:12px;width:min(320px,90vw);display:grid;gap:10px">
    <b>Login / Sign up</b>
    <input name="e" type="email" placeholder="Email" required style="padding:10px">
    <input name="p" type="password" placeholder="Password (min 6 chars)" minlength="6" required style="padding:10px">
    <div id="lfMsg" style="color:#c00;font-size:13px"></div>
    <button data-m="in" style="padding:10px;background:#8E0E44;color:#fff;border:0;border-radius:8px">Login</button>
    <button data-m="up" style="padding:10px;border:1px solid #8E0E44;background:#fff;border-radius:8px">Create account</button>
    <button data-m="x" type="button" style="border:0;background:none">Cancel</button></form>`;
  document.body.appendChild(d);
  const f = d.querySelector('form'), msg = d.querySelector('#lfMsg');
  let mode = 'in';
  f.querySelectorAll('button').forEach(b => b.onclick = () => { mode = b.dataset.m; if (mode === 'x') d.remove(); });
  f.onsubmit = async ev => {
    ev.preventDefault();
    try {
      await (mode === 'up' ? createUserWithEmailAndPassword : signInWithEmailAndPassword)(auth, f.e.value, f.p.value);
      d.remove();
    } catch (e) { msg.textContent = e.code.replace('auth/', '').replace(/-/g, ' '); }
  };
}

/* ---------- saved items: a star on every card ---------- */
function cardInfo(card) {
  const view = card.closest('section.view')?.id.replace('view-', '') || '';
  const h = card.querySelector('h3');
  const title = (h.querySelector('[lang-block="en"]') || h).textContent.trim();
  return { view, title, key: view + '|' + title };
}
function decorate() {
  document.querySelectorAll('main .card').forEach(card => {
    const h = card.querySelector('h3'); if (!h) return;
    const { key } = cardInfo(card);
    let st = h.querySelector('.star');
    if (!st) {
      st = document.createElement('span'); st.className = 'star';
      st.style.cssText = 'cursor:pointer;font-size:18px;flex-shrink:0';
      st.onclick = async e => {
        e.stopPropagation();
        if (!user) return alert('Login to save items');
        const i = cardInfo(card);
        const ref = doc(db, 'users', user.uid, 'saved', ukey(i.key));
        if (saved.has(i.key)) { saved.delete(i.key); await deleteDoc(ref); }
        else { saved.add(i.key); await setDoc(ref, { key: i.key, view: i.view, title: i.title }); }
        decorate(); renderSaved();
      };
      h.appendChild(st);
    }
    const t = saved.has(key) ? '★' : '☆';
    if (st.textContent !== t) st.textContent = t; // guard: avoids observer loop
  });
}
function addSavedTab() {
  const btn = document.createElement('button');
  btn.className = 'tab-btn'; btn.dataset.view = 'saved'; btn.textContent = '★ Saved';
  document.querySelector('nav.tabs').appendChild(btn);
  const sec = document.createElement('section'); sec.className = 'view'; sec.id = 'view-saved';
  sec.innerHTML = '<h2>★ Saved</h2><div id="savedList"></div><h2>Quiz history</h2><div id="scoreList"></div>';
  document.querySelector('main').appendChild(sec);
  btn.addEventListener('click', () => { renderSaved(); loadScores(); });
  // app script registered tab handlers before this button existed
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active'); sec.classList.add('active'); scrollTo(0, 0);
  });
}
async function renderSaved() {
  const el = document.getElementById('savedList'); if (!el) return;
  if (!user) return (el.textContent = 'Login to see saved items.');
  const data = (await getDocs(mine('saved'))).docs.map(d => d.data());
  el.innerHTML = data.map(r => `<div class="chip" style="margin:4px;display:inline-block">${esc(r.view)}: ${esc(r.title)}</div>`).join('') || 'Nothing saved yet — tap ☆ on a card.';
}

/* ---------- quiz scores ---------- */
window.onQuizDone = async (exam, score, total) => {
  if (user) await addDoc(mine('scores'), { exam, score, total, created: serverTimestamp() });
};
async function loadScores() {
  const el = document.getElementById('scoreList');
  if (!user) return (el.textContent = 'Login to track scores.');
  const snap = await getDocs(query(mine('scores'), orderBy('created', 'desc'), limit(20)));
  el.innerHTML = snap.docs.map(d => d.data()).map(r => `<div>${r.created ? r.created.toDate().toLocaleDateString() : ''} · ${esc(r.exam)}: ${esc(r.score)}/${esc(r.total)}</div>`).join('') || 'No attempts yet.';
}

/* ---------- start-up (kept here so index.html has no inline scripts) ---------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
boot();
