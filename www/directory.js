// All recognised institutions, state by state, from the official AISHE Higher Education Directory
// (Department of Higher Education, Ministry of Education): https://dashboard.aishe.gov.in/hedirectory
// The data files in dir/ are made by tools/aishe-directory.mjs from the directory's own Excel exports.
// They list institutions only: no cutoffs, fees or seats, and the page says so.
(function () {
  const view = document.getElementById('view-colleges');
  if (!view || !window.fetch) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = (mr, hi, en) => `<span lang-block="mr">${mr}</span><span lang-block="hi">${hi}</span><span lang-block="en">${en}</span>`;
  const KIND = { u: 'विद्यापीठे / Universities', c: 'महाविद्यालये / Colleges', s: 'स्वतंत्र संस्था / Standalone (polytechnic, nursing, B.Ed.)' };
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
    const extra = ['t', 'm', 'au', 'mb', 'loc'].map(at).filter(i => i >= 0);
    $('dirRows').innerHTML = rows.slice(0, shown).map(r => `<tr>
      <td><b>${esc(r[ni])}</b><br><small>${esc(r[at('id')])}</small></td>
      <td>${esc(r[di])}</td><td>${esc(r[at('y')])}</td>
      <td>${extra.map(i => r[i]).filter(Boolean).map(esc).join(' · ')}</td>
      <td>${site(r[at('w')])}</td></tr>`).join('');
    $('dirMore').hidden = rows.length <= shown;
    const kk = index.kinds[k];
    $('dirSrc').innerHTML = `Source: <a href="${esc(index.source.url)}" target="_blank" rel="noopener noreferrer">${esc(index.source.name)}</a> · ${L('माहिती दिनांक', 'डेटा दिनांक', 'data as on')} ${esc(kk.asOn)}`;
  }

  function fillKinds() {
    const sc = index.states[$('dirState').value] || {};
    const keep = $('dirKind').value;
    const ks = ['u', 'c', 's'].filter(k => index.kinds[k]);
    $('dirKind').innerHTML = ks.map(k => `<option value="${k}">${KIND[k]} (${sc[k] || 0})</option>`).join('');
    if (ks.includes(keep)) $('dirKind').value = keep;
  }

  function fillDistricts() {
    const k = $('dirKind').value, di = index.kinds[k].cols.indexOf('d');
    const ds = [...new Set((data[k] || []).map(r => r[di]).filter(Boolean))].sort();
    $('dirDistrict').innerHTML = `<option value="">All districts</option>` + ds.map(d => `<option>${esc(d)}</option>`).join('');
  }

  async function loadState(st) {
    data = null; shown = PAGE;
    $('dirRows').innerHTML = '<tr><td colspan="5">…</td></tr>';
    fillKinds();
    try {
      data = await (await fetch(`dir/${encodeURIComponent(st)}.json`)).json();
    } catch {
      $('dirRows').innerHTML = `<tr><td colspan="5">${L('ही यादी आत्ता उघडता आली नाही.', 'यह सूची अभी नहीं खुल सकी.', 'Could not load this list right now.')}</td></tr>`;
      return;
    }
    fillDistricts(); render();
  }

  fetch('dir/index.json').then(r => r.json()).then(ix => {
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
  }).catch(() => { box.hidden = true; });
})();
