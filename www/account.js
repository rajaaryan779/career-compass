/* Career Compass: login page (Google + email), student profile and "what can I do next" results.
 * Loaded after firebase.js and eligibility.js, before backend.js. No inline scripts (the CSP forbids them).
 * Profile lives at users/{uid}/profile/main (owner-only, see firestore.rules) and in localStorage when signed out.
 */
(function () {
  'use strict';
  const fb = window.fb, E = window.CCElig;
  const { auth, db, doc, getDoc, setDoc, serverTimestamp, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult,
    signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } = fb;
  const LOCAL = 'cc_profile';
  let user = null, profile = {};

  /* ---------- small helpers ---------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const L = o => typeof o === 'string' ? esc(o) : ['mr', 'hi', 'en'].map(l => `<span lang-block="${l}">${esc(o[l] ?? o.en)}</span>`).join('');
  const lang = () => (document.body.className.match(/lang-(mr|hi|en)/) || [, 'mr'])[1];
  const $ = (root, sel) => root.querySelector(sel);
  // Browser storage can be missing or throw (private mode, some webviews): never let that break the page.
  const box = name => ({
    get: k => { try { return window[name].getItem(k); } catch { return null; } },
    set: (k, v) => { try { window[name].setItem(k, v); } catch { /* ignore */ } },
    del: k => { try { window[name].removeItem(k); } catch { /* ignore */ } },
  });
  const ss = box('sessionStorage'), ls = box('localStorage');
  function showView(id) {
    document.querySelectorAll('.tab-btn').forEach(x => x.classList.toggle('active', x.dataset.view === id));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + id));
    scrollTo(0, 0);
  }
  function section(id) {
    let s = document.getElementById('view-' + id);
    if (!s) { s = document.createElement('section'); s.className = 'view'; s.id = 'view-' + id; document.querySelector('main').appendChild(s); }
    return s;
  }

  /* ---------- words ---------- */
  const W = {
    loginTitle: { mr: 'लॉगिन किंवा नवीन खाते', hi: 'लॉगिन या नया खाता', en: 'Log in or create an account' },
    loginSub: { mr: 'तुमचे प्रोफाइल, जतन केलेल्या गोष्टी व सराव गुण फोन व लॅपटॉप, कुठेही मिळतील.', hi: 'आपकी प्रोफ़ाइल, सहेजी चीज़ें और अभ्यास अंक फ़ोन हो या लैपटॉप, हर जगह मिलेंगे।', en: 'Your profile, saved items and practice scores follow you to any phone or laptop.' },
    google: { mr: 'Google ने पुढे जा', hi: 'Google से जारी रखें', en: 'Continue with Google' },
    or: { mr: 'किंवा ईमेलने', hi: 'या ईमेल से', en: 'or with email' },
    email: { mr: 'ईमेल', hi: 'ईमेल', en: 'Email' },
    password: { mr: 'पासवर्ड (किमान 6 अक्षरे)', hi: 'पासवर्ड (कम से कम 6 अक्षर)', en: 'Password (at least 6 characters)' },
    login: { mr: 'लॉगिन', hi: 'लॉगिन', en: 'Log in' },
    create: { mr: 'नवीन खाते तयार करा', hi: 'नया खाता बनाएं', en: 'Create account' },
    haveAcc: { mr: 'आधीच खाते आहे? लॉगिन करा', hi: 'पहले से खाता है? लॉगिन करें', en: 'Already have an account? Log in' },
    noAcc: { mr: 'खाते नाही? नवीन तयार करा', hi: 'खाता नहीं है? नया बनाएं', en: 'No account? Create one' },
    forgot: { mr: 'पासवर्ड विसरलात?', hi: 'पासवर्ड भूल गए?', en: 'Forgot password?' },
    resetSent: { mr: 'पासवर्ड बदलण्याची लिंक तुमच्या ईमेलवर पाठवली आहे.', hi: 'पासवर्ड बदलने का लिंक आपके ईमेल पर भेजा गया है।', en: 'A password reset link is on its way to your email.' },
    needEmail: { mr: 'आधी ईमेल भरा.', hi: 'पहले ईमेल भरें।', en: 'Type your email first.' },
    skip: { mr: 'खात्याशिवाय पुढे जा', hi: 'बिना खाते के जारी रखें', en: 'Continue without an account' },
    logout: { mr: 'लॉगआउट', hi: 'लॉगआउट', en: 'Log out' },
    loginBtn: { mr: 'लॉगिन', hi: 'लॉगिन', en: 'Log in' },
    profileTab: { mr: '👤 माझे प्रोफाइल', hi: '👤 मेरी प्रोफ़ाइल', en: '👤 My profile' },
  };
  const ERR = {
    'auth/invalid-credential': { mr: 'ईमेल किंवा पासवर्ड चुकीचा आहे.', hi: 'ईमेल या पासवर्ड गलत है।', en: 'The email or password is wrong.' },
    'auth/wrong-password': { mr: 'ईमेल किंवा पासवर्ड चुकीचा आहे.', hi: 'ईमेल या पासवर्ड गलत है।', en: 'The email or password is wrong.' },
    'auth/user-not-found': { mr: 'ईमेल किंवा पासवर्ड चुकीचा आहे.', hi: 'ईमेल या पासवर्ड गलत है।', en: 'The email or password is wrong.' },
    'auth/email-already-in-use': { mr: 'या ईमेलचे खाते आधीच आहे. लॉगिन करा.', hi: 'इस ईमेल का खाता पहले से है। लॉगिन करें।', en: 'This email already has an account. Log in instead.' },
    'auth/invalid-email': { mr: 'ईमेल पत्ता बरोबर नाही.', hi: 'ईमेल पता सही नहीं है।', en: 'That email address doesn\'t look right.' },
    'auth/weak-password': { mr: 'पासवर्ड किमान 6 अक्षरांचा हवा.', hi: 'पासवर्ड कम से कम 6 अक्षर का हो।', en: 'Use at least 6 characters for the password.' },
    'auth/too-many-requests': { mr: 'खूप प्रयत्न झाले. थोड्या वेळाने पुन्हा करा.', hi: 'बहुत प्रयास हुए। थोड़ी देर बाद फिर करें।', en: 'Too many tries. Wait a little and try again.' },
    'auth/network-request-failed': { mr: 'इंटरनेट कनेक्शन नाही.', hi: 'इंटरनेट कनेक्शन नहीं है।', en: 'No internet connection.' },
    'auth/popup-closed-by-user': { mr: 'Google लॉगिन मध्येच बंद झाले.', hi: 'Google लॉगिन बीच में बंद हुआ।', en: 'The Google window was closed before finishing.' },
    'auth/account-exists-with-different-credential': { mr: 'हा ईमेल आधी पासवर्डने वापरला आहे; ईमेल-पासवर्डने लॉगिन करा.', hi: 'यह ईमेल पहले पासवर्ड से उपयोग हुआ है; ईमेल-पासवर्ड से लॉगिन करें।', en: 'This email already signs in with a password; use email and password.' },
    'auth/unauthorized-domain': { mr: 'या पत्त्यावरून Google लॉगिन चालू नाही.', hi: 'इस पते से Google लॉगिन चालू नहीं है।', en: 'Google sign-in isn\'t turned on for this web address yet.' },
    'auth/operation-not-allowed': { mr: 'ही लॉगिन पद्धत अजून चालू केलेली नाही.', hi: 'यह लॉगिन तरीका अभी चालू नहीं है।', en: 'This sign-in method isn\'t turned on yet.' },
    other: { mr: 'काहीतरी चुकले. पुन्हा प्रयत्न करा.', hi: 'कुछ गलत हुआ। फिर से प्रयास करें।', en: 'Something went wrong. Please try again.' },
  };
  const errText = e => L(ERR[e && e.code] || ERR.other);

  /* ---------- login and forgot password (shared by the opening flow and the header Login button) ---------- */
  const W2 = {
    showPw: { mr: 'पासवर्ड दाखवा', hi: 'पासवर्ड दिखाएं', en: 'Show password' },
    hidePw: { mr: 'पासवर्ड लपवा', hi: 'पासवर्ड छिपाएं', en: 'Hide password' },
    localOnly: { mr: 'खात्याशिवाय तुमची उत्तरे फक्त या डिव्हाइसवर राहतील.', hi: 'बिना खाते के आपके उत्तर सिर्फ़ इस डिवाइस पर रहेंगे।', en: 'Without an account, your answers stay on this device only.' },
    fTitle: { mr: 'पासवर्ड बदला', hi: 'पासवर्ड रीसेट करें', en: 'Reset your password' },
    fSub: { mr: 'ज्या ईमेलने खाते बनवले तो भरा. नवीन पासवर्ड ठेवण्याची लिंक पाठवू.', hi: 'जिस ईमेल से खाता बनाया वह भरें। नया पासवर्ड रखने का लिंक भेजेंगे।', en: 'Type the email you signed up with. We\'ll send a link to set a new password.' },
    fSend: { mr: 'लिंक पाठवा', hi: 'लिंक भेजें', en: 'Send reset link' },
    fSent: { mr: 'या ईमेलचे खाते असल्यास, पासवर्ड बदलण्याची लिंक पाठवली आहे. स्पॅम फोल्डरही पहा.', hi: 'अगर इस ईमेल का खाता है, तो पासवर्ड बदलने का लिंक भेजा गया है। स्पैम फ़ोल्डर भी देखें।', en: 'If an account exists for this email, a reset link is on its way. Check spam too.' },
    fBack: { mr: 'लॉगिनवर परत', hi: 'लॉगिन पर वापस', en: 'Back to log in' },
  };
  const GOOGLE_G = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.2a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
  const EYE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';

  /** Draws the login form into box. opts: after() once signed in, onSkip(), onForgot(email), flow (true inside the opening flow). */
  function renderLogin(box, opts = {}) {
    let mode = 'in';
    box.innerHTML = `<div class="ccf-body">
      <div><h1 class="ccf-h" tabindex="-1">${L(W.loginTitle)}</h1><p class="ccf-sub">${L(W.loginSub)}</p></div>
      <button type="button" class="ccf-google" data-id="google">${GOOGLE_G}<span>${L(W.google)}</span></button>
      <div class="ccf-or"><i></i>${L(W.or)}<i></i></div>
      <form class="ccf-form" novalidate>
        <label class="ccf-label">${L(W.email)}<input class="ccf-input" name="e" type="email" autocomplete="email" required></label>
        <label class="ccf-label">${L(W.password)}<span class="ccf-pw"><input class="ccf-input" name="p" type="password" autocomplete="current-password" minlength="6" required>
          <button type="button" class="ccf-eye" data-id="eye" aria-pressed="false">${EYE}<span class="ccf-sr">${L(W2.showPw)}</span></button></span></label>
        <div class="ccf-right"><button type="button" class="ccf-link" data-id="forgot">${L(W.forgot)}</button></div>
        <div class="ccf-msg" role="status" aria-live="polite"></div>
        <button class="ccf-primary" data-id="submit">${L(W.login)}</button>
      </form>
      <button type="button" class="ccf-link ccf-center" data-id="mode">${L(W.noAcc)}</button>
      <div class="ccf-grow"></div>
      <button type="button" class="ccf-quiet" data-id="skip">${L(W.skip)}</button>
      <p class="ccf-note">${L(W2.localOnly)}</p>
    </div>`;
    const q = id => $(box, `[data-id="${id}"]`), f = $(box, 'form'), m = $(box, '.ccf-msg');
    const say = (html, bad) => { m.innerHTML = html; m.classList.toggle('bad', !!bad); };
    const done = () => (opts.after || defaultAfterLogin)();
    q('google').onclick = async () => {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try { await signInWithPopup(auth, provider); done(); }
      catch (e) {
        // Phones and installed PWAs often block popups: fall back to a full-page redirect.
        if (['auth/popup-blocked', 'auth/operation-not-supported-in-environment', 'auth/web-storage-unsupported'].includes(e.code)) {
          ss.set('cc_after_login', opts.flow ? 'flow' : '1'); // the opening flow picks up again by itself after the redirect
          try { await signInWithRedirect(auth, provider); } catch (e2) { say(errText(e2), true); }
        } else if (e.code !== 'auth/cancelled-popup-request') say(errText(e), true);
      }
    };
    q('eye').onclick = () => {
      const show = f.elements.p.type === 'password';
      f.elements.p.type = show ? 'text' : 'password';
      q('eye').setAttribute('aria-pressed', String(show));
      $(q('eye'), '.ccf-sr').innerHTML = L(show ? W2.hidePw : W2.showPw);
    };
    q('mode').onclick = () => {
      mode = mode === 'in' ? 'up' : 'in';
      q('submit').innerHTML = L(mode === 'in' ? W.login : W.create);
      q('mode').innerHTML = L(mode === 'in' ? W.noAcc : W.haveAcc);
      f.elements.p.autocomplete = mode === 'in' ? 'current-password' : 'new-password';
      say('');
    };
    q('forgot').onclick = () => (opts.onForgot || (em => renderForgot(box, { email: em, onBack: () => renderLogin(box, opts) })))(f.elements.e.value.trim());
    q('skip').onclick = () => (opts.onSkip || (() => showView('home')))();
    f.onsubmit = async ev => {
      ev.preventDefault();
      const email = f.elements.e.value.trim(), pw = f.elements.p.value;
      if (!email) return say(L(W.needEmail), true);
      if (pw.length < 6) return say(L(ERR['auth/weak-password']), true);
      q('submit').disabled = true;
      try { await (mode === 'up' ? createUserWithEmailAndPassword : signInWithEmailAndPassword)(auth, email, pw); done(); }
      catch (e) { say(errText(e), true); }
      finally { q('submit').disabled = false; }
    };
  }

  /** Forgot password: always the same answer, so nobody can use it to check which emails have accounts. */
  function renderForgot(box, opts = {}) {
    box.innerHTML = `<div class="ccf-body">
      <div class="ccf-badge" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
      <div><h1 class="ccf-h" tabindex="-1">${L(W2.fTitle)}</h1><p class="ccf-sub">${L(W2.fSub)}</p></div>
      <form class="ccf-form" novalidate>
        <label class="ccf-label">${L(W.email)}<input class="ccf-input" name="e" type="email" autocomplete="email" required value="${esc(opts.email || '')}"></label>
        <div class="ccf-msg" role="status" aria-live="polite"></div>
        <button class="ccf-primary">${L(W2.fSend)}</button>
      </form>
      <div class="ccf-grow"></div>
      <button type="button" class="ccf-secondary" data-id="back">${L(W2.fBack)}</button>
    </div>`;
    const f = $(box, 'form'), m = $(box, '.ccf-msg');
    const say = (html, bad) => { m.innerHTML = html; m.classList.toggle('bad', !!bad); };
    $(box, '[data-id="back"]').onclick = () => (opts.onBack || (() => openLogin()))();
    f.onsubmit = async ev => {
      ev.preventDefault();
      const email = f.elements.e.value.trim();
      if (!email) return say(L(W.needEmail), true);
      try { await sendPasswordResetEmail(auth, email); say(L(W2.fSent)); }
      catch (e) { if (e.code === 'auth/user-not-found') say(L(W2.fSent)); else say(errText(e), true); }
    };
  }

  /** The header's Login button: the same form as a page of the site. */
  function openLogin(after) {
    const s = section('login');
    s.innerHTML = '<div class="ccf-pagecard"></div>';
    renderLogin($(s, '.ccf-pagecard'), { after });
    showView('login');
  }
  function defaultAfterLogin() { E.validateProfile(profile).value.stage ? showView('home') : openProfile(); }

  /* ---------- profile ---------- */
  const STATE_NAMES = { AN: 'Andaman & Nicobar', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh', AS: 'Assam', BR: 'Bihar', CH: 'Chandigarh', CG: 'Chhattisgarh', DN: 'Dadra & Nagar Haveli and Daman & Diu', DL: 'Delhi', GA: 'Goa', GJ: 'Gujarat', HR: 'Haryana', HP: 'Himachal Pradesh', JK: 'Jammu & Kashmir', JH: 'Jharkhand', KA: 'Karnataka', KL: 'Kerala', LA: 'Ladakh', LD: 'Lakshadweep', MP: 'Madhya Pradesh', MH: 'Maharashtra', MN: 'Manipur', ML: 'Meghalaya', MZ: 'Mizoram', NL: 'Nagaland', OD: 'Odisha', PY: 'Puducherry', PB: 'Punjab', RJ: 'Rajasthan', SK: 'Sikkim', TN: 'Tamil Nadu', TS: 'Telangana', TR: 'Tripura', UP: 'Uttar Pradesh', UK: 'Uttarakhand', WB: 'West Bengal' };
  const P = {
    title: { mr: 'माझे प्रोफाइल', hi: 'मेरी प्रोफ़ाइल', en: 'My profile' },
    sub: { mr: 'तुमचे शिक्षण व गुण भरा; पुढे कोणते पर्याय खुले आहेत ते लगेच दिसेल.', hi: 'अपनी पढ़ाई और अंक भरें; आगे कौन से रास्ते खुले हैं वह तुरंत दिखेगा।', en: 'Fill in your studies and marks to see which paths are open to you next.' },
    state: { mr: 'राज्य', hi: 'राज्य', en: 'State' }, board: { mr: 'बोर्ड', hi: 'बोर्ड', en: 'Board' },
    stage: { mr: 'सध्याचा टप्पा', hi: 'वर्तमान चरण', en: 'Where you are now' },
    s10: { mr: 'दहावी', hi: '10वीं', en: 'Class 10' }, s12: { mr: 'बारावी', hi: '12वीं', en: 'Class 12' }, sdip: { mr: 'डिप्लोमा', hi: 'डिप्लोमा', en: 'Diploma' },
    appearing: { mr: 'परीक्षा अजून द्यायची / निकाल बाकी', hi: 'परीक्षा अभी देनी है / परिणाम बाकी', en: 'Exam still to come or result awaited' },
    passYear: { mr: 'उत्तीर्ण वर्ष (किंवा परीक्षेचे वर्ष)', hi: 'पास होने का वर्ष (या परीक्षा वर्ष)', en: 'Year passed (or exam year)' },
    marks10: { mr: 'दहावी टक्केवारी', hi: '10वीं प्रतिशत', en: 'Class 10 percentage' },
    stream: { mr: 'बारावी शाखा', hi: '12वीं स्ट्रीम', en: 'Class 12 stream' },
    subjects: { mr: 'बारावीचे विषय', hi: '12वीं के विषय', en: 'Class 12 subjects' },
    pct12: { mr: 'बारावी एकूण टक्केवारी', hi: '12वीं कुल प्रतिशत', en: 'Class 12 overall percentage' },
    pcm: { mr: 'PCM टक्केवारी (भौतिक, रसायन, गणित)', hi: 'PCM प्रतिशत (भौतिकी, रसायन, गणित)', en: 'PCM percentage (Physics, Chemistry, Maths)' },
    pcb: { mr: 'PCB टक्केवारी (भौतिक, रसायन, जीवशास्त्र)', hi: 'PCB प्रतिशत (भौतिकी, रसायन, जीवविज्ञान)', en: 'PCB percentage (Physics, Chemistry, Biology)' },
    diplomaPct: { mr: 'डिप्लोमा टक्केवारी', hi: 'डिप्लोमा प्रतिशत', en: 'Diploma percentage' },
    category: { mr: 'प्रवर्ग', hi: 'श्रेणी', en: 'Category' }, pwd: { mr: 'दिव्यांग (PwD)', hi: 'दिव्यांग (PwD)', en: 'Person with disability (PwD)' },
    dob: { mr: 'जन्मतारीख (वयाच्या अटींसाठी, ऐच्छिक)', hi: 'जन्मतिथि (आयु शर्तों के लिए, वैकल्पिक)', en: 'Date of birth (for age rules, optional)' },
    save: { mr: 'जतन करा व पर्याय पहा', hi: 'सहेजें और विकल्प देखें', en: 'Save and see my options' },
    savedCloud: { mr: 'तुमच्या खात्यात जतन केले.', hi: 'आपके खाते में सहेजा गया।', en: 'Saved to your account.' },
    savedLocal: { mr: 'या डिव्हाइसवर जतन केले. फोन व लॅपटॉप दोन्हीवर हवे असल्यास लॉगिन करा.', hi: 'इस डिवाइस पर सहेजा गया। फ़ोन और लैपटॉप दोनों पर चाहिए तो लॉगिन करें।', en: 'Saved on this device. Log in to have it on your phone and laptop.' },
    fix: { mr: 'हे तपासा:', hi: 'इन्हें जांचें:', en: 'Please check:' },
    options: { mr: 'तुमचे पुढील पर्याय', hi: 'आपके अगले विकल्प', en: 'Your next options' },
    eligible: { mr: '✅ पात्र', hi: '✅ पात्र', en: '✅ Eligible' }, check: { mr: '🔎 तपासा', hi: '🔎 जांचें', en: '🔎 Check' }, not_eligible: { mr: '❌ सध्या पात्र नाही', hi: '❌ अभी पात्र नहीं', en: '❌ Not eligible now' },
    source: { mr: 'स्रोत', hi: 'स्रोत', en: 'Source' }, checked: { mr: 'तपासले', hi: 'जांचा गया', en: 'checked' },
    secondary: { mr: '(बातमी स्रोत; अधिकृत सूचनेत खात्री करा)', hi: '(समाचार स्रोत; आधिकारिक सूचना में पुष्टि करें)', en: '(news source; confirm in the official notice)' },
    exam: { mr: 'परीक्षा माहिती पहा', hi: 'परीक्षा जानकारी देखें', en: 'See exam details' },
    colleges: { mr: 'या मार्गासाठी महाविद्यालये', hi: 'इस रास्ते के कॉलेज', en: 'Colleges for this path' },
    rankNote: { mr: 'NIRF 2025 (शिक्षण मंत्रालय) क्रमवारी यादी; क्रमांक हा प्रवेश कट-ऑफ नाही. तुमच्या राज्यातील संस्था आधी दाखवल्या आहेत.', hi: 'NIRF 2025 (शिक्षा मंत्रालय) रैंकिंग सूची; रैंक प्रवेश कट-ऑफ नहीं है। आपके राज्य के संस्थान पहले दिखाए गए हैं।', en: 'Ranked lists from NIRF 2025 (Ministry of Education); a rank is not an admission cutoff. Institutions in your state are shown first.' },
    schoolNote: { mr: 'यादी: {src}, {as} पर्यंत. फी, जागा व प्रवेश तारखा संस्थेकडून किंवा राज्याच्या प्रवेश पोर्टलवरून तपासा.', hi: 'सूची: {src}, {as} तक. फीस, सीटें और प्रवेश तिथियाँ संस्थान या राज्य के प्रवेश पोर्टल से जाँचें।', en: 'List: {src}, as on {as}. Check fees, seats and admission dates with the institute or your state\'s admission portal.' },
    filter: { mr: 'नाव किंवा जिल्हा शोधा', hi: 'नाम या ज़िला खोजें', en: 'Search name or district' },
    loading: { mr: 'यादी आणत आहे…', hi: 'सूची ला रहे हैं…', en: 'Loading the list…' },
    noColleges: { mr: 'या मार्गाची महाविद्यालय यादी अजून ॲपमध्ये नाही.', hi: 'इस रास्ते की कॉलेज सूची अभी ऐप में नहीं है।', en: 'The college list for this path isn\'t in the app yet.' },
    disclaimer: { mr: 'हे मार्गदर्शन आहे. अर्ज करण्यापूर्वी अधिकृत माहितीपुस्तिकेत अटी तपासा.', hi: 'यह मार्गदर्शन है। आवेदन से पहले आधिकारिक सूचना पुस्तिका में शर्तें जांचें।', en: 'This is guidance. Check the official information bulletin before you apply.' },
    empty: { mr: 'प्रोफाइल भरल्यावर तुमचे पर्याय येथे दिसतील.', hi: 'प्रोफ़ाइल भरने के बाद आपके विकल्प यहां दिखेंगे।', en: 'Your options show here once you fill in the profile.' },
  };
  const BOARD_NAMES = { state: { mr: 'राज्य मंडळ', hi: 'राज्य बोर्ड', en: 'State board' }, cbse: 'CBSE', icse: 'ICSE / ISC', nios: 'NIOS', other: { mr: 'इतर', hi: 'अन्य', en: 'Other' } };
  const STREAM_NAMES = { science: { mr: 'विज्ञान', hi: 'विज्ञान', en: 'Science' }, commerce: { mr: 'वाणिज्य', hi: 'वाणिज्य', en: 'Commerce' }, arts: { mr: 'कला', hi: 'कला', en: 'Arts' }, vocational: { mr: 'व्यावसायिक', hi: 'व्यावसायिक', en: 'Vocational' } };
  const CAT_NAMES = { open: { mr: 'खुला', hi: 'सामान्य', en: 'Open / General' }, ews: 'EWS', obc: 'OBC', sc: 'SC', st: 'ST', other_reserved: { mr: 'इतर राखीव (VJ/NT/SBC/SEBC इ.)', hi: 'अन्य आरक्षित', en: 'Other reserved (e.g. VJ/NT/SBC/SEBC)' } };
  const opt = (v, label, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${typeof label === 'string' ? esc(label) : esc(label[lang()] || label.en)}</option>`;
  const field = (key, inner, show) => `<label data-f="${key}" style="display:${show === false ? 'none' : 'grid'};gap:4px">${L(P[key])}${inner}</label>`;
  const num = (k, v) => `<input name="${k}" type="number" inputmode="decimal" min="0" max="100" step="0.01" value="${v ?? ''}" style="padding:10px">`;

  function openProfile() { renderProfile(); showView('profile'); }
  function renderProfile() {
    const s = section('profile'), p = profile;
    s.innerHTML = `<h2>${L(P.title)}</h2><p class="sub">${L(P.sub)}</p>
      <form id="ccProfile" style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px" novalidate>
        ${field('state', `<select name="state" style="padding:10px"><option value=""></option>${E.STATES.map(c => opt(c, STATE_NAMES[c], p.state || 'MH')).join('')}</select>`)}
        ${field('board', `<select name="board" style="padding:10px"><option value=""></option>${E.BOARDS.map(b => opt(b, BOARD_NAMES[b], p.board)).join('')}</select>`)}
        ${field('stage', `<select name="stage" style="padding:10px" required>${opt('10', P.s10, p.stage)}${opt('12', P.s12, p.stage)}${opt('diploma', P.sdip, p.stage)}</select>`)}
        ${field('passYear', `<input name="passYear" type="number" min="1990" max="2100" value="${p.passYear ?? ''}" style="padding:10px">`)}
        <label style="display:flex;gap:8px;align-items:center"><input name="appearing" type="checkbox"${p.appearing ? ' checked' : ''}>${L(P.appearing)}</label>
        ${field('marks10', num('marks10', p.marks10))}
        ${field('stream', `<select name="stream" style="padding:10px"><option value=""></option>${E.STREAMS.map(x => opt(x, STREAM_NAMES[x], p.stream)).join('')}</select>`)}
        <fieldset data-f="subjects" style="grid-column:1/-1;border:1px solid var(--line);border-radius:10px"><legend>${L(P.subjects)}</legend>
          ${E.SUBJECTS.map(x => `<label style="display:inline-flex;gap:6px;margin:4px 10px 4px 0"><input type="checkbox" name="subjects" value="${x}"${(p.subjects || []).includes(x) ? ' checked' : ''}>${L(E.SUBJECT_NAMES[x])}</label>`).join('')}</fieldset>
        ${field('pct12', num('pct12', p.pct12))}
        ${field('pcm', num('pcm', p.pcm))}
        ${field('pcb', num('pcb', p.pcb))}
        ${field('diplomaPct', num('diplomaPct', p.diplomaPct))}
        ${field('category', `<select name="category" style="padding:10px"><option value=""></option>${E.CATEGORIES.map(c => opt(c, CAT_NAMES[c], p.category)).join('')}</select>`)}
        <label style="display:flex;gap:8px;align-items:center"><input name="pwd" type="checkbox"${p.pwd ? ' checked' : ''}>${L(P.pwd)}</label>
        ${field('dob', `<input name="dob" type="date" value="${esc(p.dob || '')}" style="padding:10px">`)}
        <div style="grid-column:1/-1;display:grid;gap:8px"><div id="ccProfileMsg" role="status" style="font-size:14px"></div>
          <button style="padding:12px;background:var(--header-blue);color:#fff;border:0;border-radius:10px;font-weight:600;cursor:pointer">${L(P.save)}</button></div>
      </form>
      <h2>${L(P.options)}</h2><div class="notice"><span>ℹ️</span><span>${L(P.disclaimer)}</span></div><div id="ccResults"></div>`;
    const f = $(s, '#ccProfile');
    const sync = () => { // only ask what the chosen stage needs
      const st = f.elements.stage.value;
      const show = { marks10: true, stream: st === '12', subjects: st === '12', pct12: st === '12', pcm: st === '12', pcb: st === '12', diplomaPct: st === 'diploma' };
      for (const [k, on] of Object.entries(show)) { const el = $(f, `[data-f="${k}"]`); if (el) el.style.display = on ? (el.tagName === 'FIELDSET' ? 'block' : 'grid') : 'none'; }
    };
    f.elements.stage.onchange = sync; sync();
    f.onsubmit = async ev => { ev.preventDefault(); await saveFromForm(f, $(s, '#ccProfileMsg')); };
    renderResults();
  }
  function readForm(f) {
    const n = k => f.elements[k].value === '' ? undefined : Number(f.elements[k].value);
    const st = f.elements.stage.value;
    return {
      state: f.elements.state.value || undefined, board: f.elements.board.value || undefined, stage: st, appearing: f.elements.appearing.checked,
      passYear: n('passYear'), marks10: n('marks10'),
      stream: st === '12' ? f.elements.stream.value || undefined : undefined,
      subjects: st === '12' ? [...f.querySelectorAll('input[name="subjects"]:checked')].map(x => x.value) : undefined,
      pct12: st === '12' ? n('pct12') : undefined, pcm: st === '12' ? n('pcm') : undefined, pcb: st === '12' ? n('pcb') : undefined,
      diplomaPct: st === 'diploma' ? n('diplomaPct') : undefined,
      category: f.elements.category.value || undefined, pwd: f.elements.pwd.checked, dob: f.elements.dob.value || undefined,
    };
  }
  /** Checks and stores a profile: in the account when signed in, always on this phone. Returns { ok, errors, where }. */
  async function saveProfile(p) {
    const r = E.validateProfile(p);
    if (!r.ok) return { ok: false, errors: r.errors };
    profile = r.value;
    ls.set(LOCAL, JSON.stringify(profile));
    if (!user) return { ok: true, where: 'local' };
    try { await setDoc(doc(db, 'users', user.uid, 'profile', 'main'), { ...profile, v: 1, updated: serverTimestamp() }); return { ok: true, where: 'cloud' }; }
    catch (e) { return { ok: true, where: 'local', error: e }; }
  }
  async function saveFromForm(f, msgEl) {
    const r = await saveProfile(readForm(f));
    if (!r.ok) {
      msgEl.style.color = '#b00020';
      msgEl.innerHTML = L(P.fix) + ' ' + r.errors.map(k => P[k] ? L(P[k]) : esc(k)).join(', ');
      return;
    }
    msgEl.style.color = r.error ? '#b00020' : '#1b5e20';
    msgEl.innerHTML = r.error ? errText(r.error) : L(r.where === 'cloud' ? P.savedCloud : P.savedLocal);
    renderResults();
    document.getElementById('ccResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- results ---------- */
  function collegeList() {
    const lists = [];
    try { if (typeof mhColleges !== 'undefined') lists.push(...mhColleges); } catch { /* app.js not loaded yet */ }
    if (Array.isArray(window.CCColleges)) lists.push(...window.CCColleges);
    return lists;
  }
  // Per-state lists for Class 10 paths (polytechnic, ITI, junior college), loaded only for the student's state.
  const SCHOOL_FAC = { poly: 'Polytechnic', iti: 'ITI', jc: 'Junior College' };
  const SCHOOL_TAG = { poly: 'AISHE', iti: 'Skill India', jc: 'State list' };
  const school = {};
  function schoolList(st) {
    if (school[st] !== undefined) return school[st] && school[st].list;
    school[st] = null;
    fetch(`dir/school/${encodeURIComponent(st)}.json`).then(r => r.ok ? r.json() : null).then(d => {
      const list = [], meta = {};
      if (d) for (const k of Object.keys(SCHOOL_FAC)) {
        const L2 = d[k]; if (!L2) continue;
        meta[SCHOOL_FAC[k]] = { src: L2.src, asOn: L2.asOn };
        for (const r of L2.rows) list.push({ n: r[0], c: r[1], state: st, f: SCHOOL_FAC[k], t: SCHOOL_TAG[k], src: L2.src, url: L2.url, year: L2.asOn, note: r[2], trades: L2.tradeNames && Array.isArray(r[3]) ? r[3].map(i => L2.tradeNames[i]).join(', ') : '' });
      }
      school[st] = { list, meta };
      renderResults();
    }).catch(() => { delete school[st]; });
    return undefined;
  }
  function renderResults() {
    const box = document.getElementById('ccResults'); if (!box) return;
    const { paths } = E.evaluate(profile);
    if (!paths.length) { box.innerHTML = `<p>${L(P.empty)}</p>`; return; }
    const colour = { eligible: '#e8f5e9', check: '#fff8e1', not_eligible: '#fdecea' };
    const st = profile.state || 'MH';
    const needSchool = paths.some(x => Object.values(SCHOOL_FAC).includes(x.faculty));
    const extra = needSchool ? schoolList(st) : [];
    const all = collegeList().concat(extra || []);
    const meta = (school[st] && school[st].meta) || {};
    box.innerHTML = paths.map(x => {
      const cols = E.collegesFor(x, all, st);
      const sm = meta[x.faculty];
      const waiting = needSchool && extra === undefined && Object.values(SCHOOL_FAC).includes(x.faculty) && !cols.length;
      const src = x.source;
      return `<div style="background:${colour[x.status]};border:1px solid var(--line);border-radius:var(--radius);padding:14px;margin:10px 0">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h4 style="margin:0">${L(x.title)}</h4><b>${L(P[x.status])}</b></div>
        <ul style="margin:8px 0 8px 18px;padding:0">${x.reasons.map(r => `<li>${L(r)}</li>`).join('')}</ul>
        <div style="font-size:12px;color:var(--slate)">${L(P.source)}: ${src.url ? `<a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.name)}</a>` : esc(src.name)} · ${esc(src.year)} · ${L(P.checked)} ${esc(src.checked)} ${src.official ? '' : L(P.secondary)}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          ${x.exams.length ? `<button type="button" class="chip" data-tab="${esc(x.tab)}" style="cursor:pointer">${L(P.exam)}</button>` : ''}
        </div>
        <details style="margin-top:8px"><summary>${L(P.colleges)} (${cols.length})</summary>
          ${cols.length ? `${cols.length > 30 ? `<input type="search" class="cc-colfilter" placeholder="${esc((P.filter[lang()] || P.filter.en))}" aria-label="${esc((P.filter[lang()] || P.filter.en))}" style="width:100%;margin:6px 0;padding:8px;border:1px solid var(--line);border-radius:8px">` : ''}${sm ? `<p style="font-size:12px;color:var(--slate);margin:6px 0">${L(Object.fromEntries(['mr', 'hi', 'en'].map(l => [l, P.schoolNote[l].replace('{src}', sm.src).replace('{as}', sm.asOn)])))}</p>` : ''}<ul class="cc-collist" style="margin:6px 0 0 18px;padding:0;max-height:260px;overflow:auto">${cols.slice(0, sm ? 3000 : 200).map(c => `<li>${esc(c.n)}${c.c ? ', ' + esc(c.c) : ''}${c.state && c.state !== st ? ' (' + esc(c.state) + ')' : ''}${self.CCJosaaHTML ? self.CCJosaaHTML(c.n || c.name) : ''}${c.t ? ` ${c.url ? `<a class="pill" href="${esc(c.url)}" target="_blank" rel="noopener" title="${esc((c.src || '') + ' ' + (c.year || ''))}">${esc(c.t)}</a>` : `<span class="pill">${esc(c.t)}</span>`}` : ''}${c.note ? ` <small${c.trades ? ` title="${esc(c.trades)}"` : ''}>(${esc(c.note)})</small>` : ''}${c.trades ? `<br><small style="color:var(--slate)">${esc(c.trades)}</small>` : ''}</li>`).join('')}</ul>${cols.some(c => c.rank) ? `<p style="font-size:12px;color:var(--slate);margin:6px 0 0">${L(P.rankNote)}</p>` : ''}` : `<p>${L(waiting ? P.loading : P.noColleges)}</p>`}
        </details></div>`;
    }).join('');
    box.querySelectorAll('.cc-colfilter').forEach(inp => inp.oninput = () => {
      const q = inp.value.trim().toLowerCase();
      inp.parentElement.querySelectorAll('.cc-collist li').forEach(li => { li.hidden = !!q && !li.textContent.toLowerCase().includes(q); });
    });
    box.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { const t = document.querySelector(`.tab-btn[data-view="${b.dataset.tab}"]`); if (t) t.click(); });
  }

  /* ---------- wiring ---------- */
  function addProfileTab() {
    if (document.querySelector('.tab-btn[data-view="profile"]')) return;
    const btn = document.createElement('button');
    btn.className = 'tab-btn'; btn.dataset.view = 'profile'; btn.innerHTML = L(W.profileTab);
    const nav = document.querySelector('nav.tabs'); nav.insertBefore(btn, nav.children[1] || null);
    btn.addEventListener('click', () => { renderProfile(); showView('profile'); });
  }
  async function setUser(u) {
    user = u || null;
    let local = {};
    try { local = JSON.parse(ls.get(LOCAL)) || {}; } catch { /* bad JSON: start fresh */ }
    profile = E.validateProfile(local).value;
    if (user) {
      try {
        const snap = await getDoc(doc(db, 'users', user.uid, 'profile', 'main'));
        if (snap.exists()) { profile = E.validateProfile(snap.data()).value; ls.set(LOCAL, JSON.stringify(profile)); }
        else if (profile.stage) await setDoc(doc(db, 'users', user.uid, 'profile', 'main'), { ...profile, v: 1, updated: serverTimestamp() }); // carry the phone's profile into the new account
      } catch { /* offline: keep the local copy */ }
    }
    if (document.getElementById('view-profile')?.classList.contains('active')) renderProfile();
  }
  function logoutLabel() { return L(W.logout); }
  function loginLabel() { return L(W.loginBtn); }

  addProfileTab();
  getRedirectResult(auth).then(r => { const k = ss.get('cc_after_login'); if (r && k) { ss.del('cc_after_login'); if (k !== 'flow') defaultAfterLogin(); } }) // 'flow': the opening flow carries on by itself
    .catch(e => { ss.del('cc_after_login'); openLogin(); const m = document.querySelector('#view-login .ccf-msg'); if (m) { m.innerHTML = errText(e); m.classList.add('bad'); } });
  function currentProfile() { return { ...profile }; }
  function currentUser() { return user; }
  window.CCAccount = { openLogin, openProfile, setUser, logoutLabel, loginLabel, renderLogin, renderForgot, saveProfile, currentProfile, currentUser,
    words: { L, esc, lang, W, P, STATE_NAMES, BOARD_NAMES, STREAM_NAMES, CAT_NAMES } };
})();
