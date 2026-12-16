// All recognised institutions, state by state, from the official AISHE Higher Education Directory
// (Department of Higher Education, Ministry of Education): https://dashboard.aishe.gov.in/hedirectory
// The data files in dir/ are made by tools/aishe-directory.mjs from the directory's own Excel exports.
// They list institutions only: no cutoffs, fees or seats, and the page says so.
(function () {
  const view = document.getElementById('view-colleges');
  if (!view || !window.fetch) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = (mr, hi, en) => `<span lang-block="mr">${mr}</span><span lang-block="hi">${hi}</span><span lang-block="en">${en}</span>`;
  const KIND = {
    u: 'विद्यापीठे / Universities', c: 'महाविद्यालये / Colleges',
    s: 'स्वतंत्र संस्था / Standalone (polytechnic, nursing, B.Ed.)',
    f: 'परदेशी विद्यापीठांचे भारतातील कॅम्पस / Foreign university campuses in India',
    r: 'संशोधन संस्था / Research institutes (PhD & research careers)',
  };
  const PAGE = 100;
  let index = null, data = null, shown = PAGE;

  const box = document.createElement('div');
  box.id = 'aisheDir';
  box.innerHTML = `
  <section class="block-title">
    <h2>${L('सर्व अधिकृत संस्था (AISHE निर्देशिका)', 'सभी मान्यता प्राप्त संस्थान (AISHE निर्देशिका)', 'All recognised institutions (AISHE directory)')}</h2>
    <p class="sub">${L('शिक्षण मंत्रालयाच्या अधिकृत यादीतून. येथे फक्त संस्थांची नावे व माहिती आहे; कट-ऑफ, फी किंवा जागा नाहीत.',
      'शिक्षा मंत्रालय की आधिकारिक सूची से. यहाँ केवल संस्थानों के नाम व जानकारी है; कट-ऑफ, फीस या सीटें नहीं.',
      'From the Ministry of Education\'s official list. It shows the institutions only, not cutoffs, fees or seats.')}</p>
  </section>
  <div class="filters">
    <select id="dirState" aria-label="State"></select>
    <select id="dirKind" aria-label="Type"></select>
    <select id="dirDistrict" aria-label="District"></select>
    <input id="dirQ" type="search" placeholder="Search name / नाव" aria-label="Search">
  </div>
  <p class="sub" id="dirCount"></p>
  <div class="tbl-wrap"><table><thead><tr>
    <th>${L('नाव', 'नाम', 'Name')}</th><th>${L('जिल्हा', 'ज़िला', 'District')}</th><th>${L('स्थापना', 'स्थापना', 'Founded')}</th><th>${L('माहिती', 'जानकारी', 'Details')}</th><th>${L('संकेतस्थळ', 'वेबसाइट', 'Website')}</th>
  </tr></thead><tbody id="dirRows"></tbody></table></div>
  <p style="text-align:center;margin:10px 0"><button type="button" id="dirMore" hidden>${L('आणखी दाखवा', 'और दिखाएँ', 'Show more')}</button></p>
  <p class="sub" id="dirSrc"></p>`;
  view.appendChild(box);
  const $ = id => box.querySelector('#' + id);

  const site = w => {
    w = String(w || '').trim();
    if (!/^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+([\/?#].*)?$/i.test(w)) return w ? esc(w) : '';
    const href = /^https?:\/\//i.test(w) ? w : 'http://' + w;
    return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(w.replace(/^https?:\/\//i, '').replace(/\/$/, ''))}</a>`;
  };

  function profileState() {
    try { return (JSON.parse(localStorage.getItem('cc_profile') || '{}').state) || 'MH'; } catch { return 'MH'; }
  }

  function render() {
    if (!data) return;
    const k = $('dirKind').value, cols = index.kinds[k].cols, at = n => cols.indexOf(n);
    const di = at('d'), ni = at('n'), q = $('dirQ').value.trim().toLowerCase(), dist = $('dirDistrict').value;
    const rows = (data[k] || []).filter(r => (!dist || r[di] === dist) && (!q || r[ni].toLowerCase().includes(q)));
    $('dirCount').textContent = `${rows.length.toLocaleString('en-IN')} / ${(data[k] || []).length.toLocaleString('en-IN')}`;
    const extra = ['t', 'm', 'au', 'pu', 'mb', 'loc'].map(at).filter(i => i >= 0);
    const pv = new Set((data.pv || []).map(r => r[0]));
    $('dirRows').innerHTML = rows.slice(0, shown).map(r => `<tr>
      <td><b>${esc(r[ni])}</b><br><small>${esc(r[at('id')])}</small>${pv.has(r[0]) ? ` <span class="tag" title="${esc(index.kinds.pv.source)}">PM Vidyalaxmi</span>` : ''}</td>
      <td>${esc(r[di])}</td><td>${esc(r[at('y')])}</td>
      <td>${extra.map(i => r[i]).filter(Boolean).map(esc).join(' · ')}</td>
      <td>${at('w') >= 0 ? site(r[at('w')]) : ''}</td></tr>`).join('');
    $('dirMore').hidden = rows.length <= shown;
    const kk = index.kinds[k];
    $('dirSrc').innerHTML = `Source: <a href="${esc(index.source.url)}" target="_blank" rel="noopener noreferrer">${esc(index.source.name)}</a> (${esc(kk.title || kk.kind)}) · ${L('माहिती दिनांक', 'डेटा दिनांक', 'data as on')} ${esc(kk.asOn)}`
      + (index.kinds.pv ? `<br>PM Vidyalaxmi: ${esc(index.kinds.pv.source)}, ${esc(index.kinds.pv.asOn)}` : '');
  }

  function fillKinds() {
    const sc = index.states[$('dirState').value] || {};
    const keep = $('dirKind').value;
    const ks = ['u', 'c', 's', 'f', 'r'].filter(k => index.kinds[k] && sc[k]);
    $('dirKind').innerHTML = ks.map(k => `<option value="${k}">${KIND[k]} (${sc[k] || 0})</option>`).join('');
    if (ks.includes(keep)) $('dirKind').value = keep;
  }

  function fillDistricts() {
    const k = $('dirKind').value, di = index.kinds[k].cols.indexOf('d');
    const ds = [...new Set((data[k] || []).map(r => r[di]).filter(Boolean))].sort();
    $('dirDistrict').innerHTML = `<option value="">All districts</option>` + ds.map(d => `<option>${esc(d)}</option>`).join('');
  }

  const cache = {};
  const getState = st => (cache[st] ||= fetch(`dir/${encodeURIComponent(st)}.json`).then(r => r.json()).catch(e => { delete cache[st]; throw e; }));

  async function loadState(st) {
    data = null; shown = PAGE;
    $('dirRows').innerHTML = '<tr><td colspan="5">…</td></tr>';
    fillKinds();
    try {
      data = await getState(st);
    } catch {
      $('dirRows').innerHTML = `<tr><td colspan="5">${L('ही यादी आत्ता उघडता आली नाही.', 'यह सूची अभी नहीं खुल सकी.', 'Could not load this list right now.')}</td></tr>`;
      return;
    }
    fillDistricts(); render();
  }

  // Nothing is downloaded until the Colleges or Loans view is first opened, so the home screen stays as fast as before.
  let started = false;
  const start = () => { if (started) return; started = true; init(); };
  const views = [view, document.getElementById('view-loan')].filter(Boolean);
  if (views.some(v => v.classList.contains('active'))) start();
  else if (window.MutationObserver) {
    const mo = new MutationObserver(() => { if (views.some(v => v.classList.contains('active'))) { mo.disconnect(); start(); } });
    views.forEach(v => mo.observe(v, { attributes: true, attributeFilter: ['class'] }));
  } else start();

  function init() { fetch('dir/index.json').then(r => r.json()).then(ix => {
    index = ix;
    const states = Object.entries(ix.states).sort((a, b) => a[1].name.localeCompare(b[1].name));
    $('dirState').innerHTML = states.map(([c, s]) => `<option value="${esc(c)}">${esc(s.name)}</option>`).join('');
    const want = profileState();
    $('dirState').value = ix.states[want] ? want : (ix.states.MH ? 'MH' : states[0][0]);
    $('dirState').onchange = () => loadState($('dirState').value);
    $('dirKind').onchange = () => { shown = PAGE; fillDistricts(); render(); };
    $('dirDistrict').onchange = () => { shown = PAGE; render(); };
    $('dirQ').oninput = () => { shown = PAGE; render(); };
    $('dirMore').onclick = () => { shown += PAGE; render(); };
    loadState($('dirState').value);
    loanCard(states, $('dirState').value);
  }).catch(() => { box.hidden = true; }); }

  // Education loans tab: which institutes in a state are on the PM Vidyalaxmi list.
  function loanCard(states, start) {
    const loan = document.getElementById('view-loan');
    if (!loan || !index.kinds.pv) return;
    const pvc = index.kinds.pv.cols, at = n => pvc.indexOf(n);
    const card = document.createElement('div');
    card.id = 'pvDir';
    card.innerHTML = `
    <section class="block-title">
      <h2>${L('PM विद्यालक्ष्मी यादीतील संस्था', 'PM विद्यालक्ष्मी सूची के संस्थान', 'Institutes on the PM Vidyalaxmi list')}</h2>
      <p class="sub">${L('PM विद्यालक्ष्मी शैक्षणिक कर्ज योजनेच्या संस्था-यादीत असलेल्या संस्था. तुमची स्वतःची पात्रता बँकेकडे तपासा.',
        'PM विद्यालक्ष्मी शिक्षा ऋण योजना की संस्थान-सूची में शामिल संस्थान. अपनी पात्रता बैंक से जाँचें.',
        'Institutes on the PM Vidyalaxmi education-loan scheme\'s list. Check your own eligibility with the bank.')}</p>
    </section>
    <div class="filters">
      <select id="pvState" aria-label="State">${states.filter(([, s]) => s.pv).map(([c, s]) => `<option value="${esc(c)}">${esc(s.name)} (${s.pv})</option>`).join('')}</select>
      <input id="pvQ" type="search" placeholder="Search name / नाव" aria-label="Search">
    </div>
    <div class="tbl-wrap"><table><thead><tr><th>${L('नाव', 'नाम', 'Name')}</th><th>${L('जिल्हा', 'ज़िला', 'District')}</th><th>${L('व्यवस्थापन', 'प्रबंधन', 'Management')}</th><th>${L('संकेतस्थळ', 'वेबसाइट', 'Website')}</th></tr></thead>
    <tbody id="pvRows"></tbody></table></div>
    <p class="sub">Source: ${esc(index.kinds.pv.source)} · ${L('माहिती दिनांक', 'डेटा दिनांक', 'data as on')} ${esc(index.kinds.pv.asOn)}</p>`;
    loan.appendChild(card);
    const q = card.querySelector('#pvQ'), sel = card.querySelector('#pvState'), body = card.querySelector('#pvRows');
    if ([...sel.options].some(o => o.value === start)) sel.value = start;
    const draw = async () => {
      let d; try { d = await getState(sel.value); } catch { body.innerHTML = ''; return; }
      const t = q.value.trim().toLowerCase();
      body.innerHTML = (d.pv || []).filter(r => !t || r[at('n')].toLowerCase().includes(t)).map(r => `<tr>
        <td><b>${esc(r[at('n')])}</b><br><small>${esc(r[0])}</small></td><td>${esc(r[at('d')])}</td><td>${esc(r[at('m')])}</td><td>${site(r[at('w')])}</td></tr>`).join('');
    };
    sel.onchange = draw; q.oninput = draw; draw();
  }
})();
