/* ============ STAGE CHIPS: tap an option to see its details ============ */
(function(){
  const MAP = { // option (English text) -> [exam names from the Exams tab, tab to open for more]
    'Science stream (PCM/PCB)': [['MHT-CET','JEE Main + Advanced','NEET UG'],'careers'],
    'Commerce stream': [['MAH-BCA/BBA/BMS/BBM CET','CUET UG'],'careers'],
    'Arts stream': [['CUET UG'],'careers'],
    'Polytechnic Diploma (route to direct 2nd-yr engg.)': [[],'colleges'],
    'ITI (Industrial Training Institute)': [[],'colleges'],
    'Sainik School / Defence prep track': [['NDA'],'govjobs'],
    'Engineering — MHT-CET / JEE Main+Advanced': [['MHT-CET','JEE Main + Advanced'],'colleges'],
    'Medical (MBBS/BDS/BAMS/BHMS) — NEET UG': [['NEET UG'],'colleges'],
    'Pharmacy — MHT-CET': [['MHT-CET'],'colleges'],
    'Architecture — NATA / JEE Paper 2': [['NATA / JEE Paper 2'],'colleges'],
    'Agriculture courses — MHT-CET (PCB/PCM)': [['MHT-CET','ICAR AIEEA'],'colleges'],
    'Law — CLAT / MH-CET Law': [['CLAT','MAH-CET (MBA/Law)'],'colleges'],
    'Design — NID DAT / UCEED': [[],'careers'],
    'Hotel Management — NCHM JEE': [[],'careers'],
    'Defence Forces — NDA exam (UPSC)': [['NDA'],'govjobs'],
    'B.Com/B.A./B.Sc — direct admission': [['CUET UG'],'colleges'],
    'M.Tech / M.E. — via GATE score': [['GATE'],'colleges'],
    'MBA / PGDM — CAT, MAH-CET, MAT, XAT': [['CAT','MAH-CET (MBA/Law)'],'colleges'],
    'M.Sc. / M.A. / M.Com — university CETs': [[],'colleges'],
    'Govt jobs — UPSC / MPSC / Banking (IBPS/SBI)': [['UPSC CSE','MPSC (State Services)','IBPS / SBI (Banking)'],'govjobs'],
    'Masters abroad — GRE/GMAT + IELTS/TOEFL': [[],'abroad'],
    'Teaching eligibility — NET/SET/JRF': [[],'degreejobs'],
    'CA/CS/CMA — professional courses': [[],'degreejobs'],
    'Ph.D. — university / CSIR-NET / GATE based entry': [['GATE'],'colleges'],
    'Post-doctoral research (India & abroad)': [[],'abroad'],
    'College/university faculty positions': [[],'othercareers'],
    'Senior government service (Group-A officer)': [['UPSC CSE','MPSC (State Services)'],'govjobs'],
    'Industry R&D / research scientist roles': [[],'othercareers'],
    'Own startup / consulting practice': [[],'othercareers'],
  };
  const MORE = {mr:'अधिक माहिती →', hi:'और जानकारी →', en:'More details →'};
  const NONE = {mr:'या पर्यायाची सविस्तर माहिती पुढील विभागात आहे.', hi:'इस विकल्प की विस्तृत जानकारी अगले अनुभाग में है।', en:'Full details for this option are in the section below.'};
  const L = o => `<span lang-block="mr">${o.mr}</span><span lang-block="hi">${o.hi}</span><span lang-block="en">${o.en}</span>`;
  const byName = n => exams.find(e => e.name === n);
  [...stageBlocks.children].forEach((blk, bi) => {
    const row = blk.querySelector('.chip-row'), panel = document.createElement('div');
    panel.style.cssText = 'display:none;margin-top:12px;padding:14px;border:2px solid #000;border-radius:12px;background:#fff;font-size:14px;line-height:1.6';
    row.after(panel);
    [...row.children].forEach((chip, ci) => {
      const o = stages[bi].options[ci], m = MAP[o.en] || [[], 'exams'];
      chip.style.cursor = 'pointer';
      chip.addEventListener('click', () => {
        const open = panel.dataset.k !== String(ci) || panel.style.display === 'none';
        [...row.children].forEach(c => c.style.outline = '');
        if (!open) { panel.style.display = 'none'; return; }
        panel.dataset.k = ci; chip.style.outline = '3px solid #000';
        const ex = m[0].map(byName).filter(Boolean);
        panel.innerHTML = `<h3 style="margin:0 0 8px">${L(o)}</h3>` +
          (ex.length ? ex.map(e => `<div style="margin-bottom:12px"><b>${e.name}</b> <span style="opacity:.7">· ${e.tag}</span><p style="margin:4px 0">${L(e)}</p><div>${L(e.detail)}</div><div style="margin-top:4px"><b>🌐</b> ${L(e.apply)}</div></div>`).join('') : `<p>${L(NONE)}</p>`) +
          `<button style="padding:8px 14px;border:2px solid #000;border-radius:10px;background:#FFD700;font-weight:700;cursor:pointer">${L(MORE)}</button>`;
        panel.lastElementChild.onclick = () => { const b = document.querySelector(`.tab-btn[data-view="${m[1]}"]`); if (b) b.click(); };
        panel.style.display = 'block';
      });
    });
  });
})();
