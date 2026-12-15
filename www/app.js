/* ============ LANGUAGE SWITCH ============ */
document.querySelectorAll('.langbar button').forEach(b=>{
  b.addEventListener('click', ()=>{
    document.querySelectorAll('.langbar button').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    document.body.className = 'lang-' + b.dataset.lang;
  });
});

/* ============ TABS ============ */
document.querySelectorAll('.tab-btn').forEach(b=>{
  b.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('view-'+b.dataset.view).classList.add('active');
    window.scrollTo({top:0, behavior:'smooth'});
  });
});

/* ============ DATA: STAGES ============ */
const stages = (window.__C&&window.__C.stages)||[
  { id:'s10', num:'01', mr:'दहावीनंतर', hi:'दसवीं के बाद', en:'After 10th',
    tag_mr:'शाखा निवड', tag_hi:'शाखा चयन', tag_en:'Stream choice',
    options:[
      {mr:'विज्ञान शाखा (PCM/PCB)', hi:'विज्ञान शाखा (PCM/PCB)', en:'Science stream (PCM/PCB)'},
      {mr:'वाणिज्य शाखा', hi:'वाणिज्य शाखा', en:'Commerce stream'},
      {mr:'कला शाखा', hi:'कला शाखा', en:'Arts stream'},
      {mr:'पॉलिटेक्निक डिप्लोमा (थेट द्वितीय वर्ष इंजि. प्रवेशाचा मार्ग)', hi:'पॉलिटेक्निक डिप्लोमा (सीधे द्वितीय वर्ष प्रवेश)', en:'Polytechnic Diploma (route to direct 2nd-yr engg.)'},
      {mr:'ITI (औद्योगिक प्रशिक्षण संस्था)', hi:'ITI (औद्योगिक प्रशिक्षण संस्थान)', en:'ITI (Industrial Training Institute)'},
      {mr:'लष्करी/संरक्षण दलातील शालेय प्रवेश (सैनिक स्कूल)', hi:'सैनिक स्कूल प्रवेश', en:'Sainik School / Defence prep track'}
    ]},
  { id:'s12', num:'02', mr:'बारावीनंतर', hi:'बारहवीं के बाद', en:'After 12th',
    tag_mr:'व्यावसायिक अभ्यासक्रम', tag_hi:'व्यावसायिक कोर्स', tag_en:'Professional courses',
    options:[
      {mr:'अभियांत्रिकी — MHT-CET / JEE Main+Advanced', hi:'इंजीनियरिंग — MHT-CET / JEE Main+Advanced', en:'Engineering — MHT-CET / JEE Main+Advanced'},
      {mr:'वैद्यकीय (MBBS/BDS/BAMS/BHMS) — NEET UG', hi:'चिकित्सा (MBBS/BDS/BAMS/BHMS) — NEET UG', en:'Medical (MBBS/BDS/BAMS/BHMS) — NEET UG'},
      {mr:'औषधनिर्माणशास्त्र (Pharmacy) — MHT-CET', hi:'फार्मेसी — MHT-CET', en:'Pharmacy — MHT-CET'},
      {mr:'वास्तुकला (Architecture) — NATA / JEE Paper 2', hi:'वास्तुकला — NATA / JEE Paper 2', en:'Architecture — NATA / JEE Paper 2'},
      {mr:'कृषी अभ्यासक्रम — MHT-CET (PCB/PCM)', hi:'कृषि पाठ्यक्रम — MHT-CET', en:'Agriculture courses — MHT-CET (PCB/PCM)'},
      {mr:'विधी (Law) — CLAT / MH-CET Law', hi:'विधि — CLAT / MH-CET Law', en:'Law — CLAT / MH-CET Law'},
      {mr:'डिझाईन — NID DAT / UCEED', hi:'डिज़ाइन — NID DAT / UCEED', en:'Design — NID DAT / UCEED'},
      {mr:'हॉटेल मॅनेजमेंट — NCHM JEE', hi:'होटल प्रबंधन — NCHM JEE', en:'Hotel Management — NCHM JEE'},
      {mr:'संरक्षण दल — NDA परीक्षा (UPSC)', hi:'रक्षा सेवाएं — NDA परीक्षा (UPSC)', en:'Defence Forces — NDA exam (UPSC)'},
      {mr:'वाणिज्य/कला/विज्ञान पदवी — थेट प्रवेश', hi:'वाणिज्य/कला/विज्ञान स्नातक — सीधा प्रवेश', en:'B.Com/B.A./B.Sc — direct admission'}
    ]},
  { id:'sgrad', num:'03', mr:'पदवीनंतर', hi:'स्नातक के बाद', en:'After Graduation',
    tag_mr:'पदव्युत्तर व स्पर्धा परीक्षा', tag_hi:'स्नातकोत्तर व प्रतियोगी परीक्षा', tag_en:'PG & competitive exams',
    options:[
      {mr:'M.Tech / M.E. — GATE स्कोअर', hi:'M.Tech / M.E. — GATE स्कोर', en:'M.Tech / M.E. — via GATE score'},
      {mr:'MBA / PGDM — CAT, MAH-CET, MAT, XAT', hi:'MBA / PGDM — CAT, MAH-CET, MAT, XAT', en:'MBA / PGDM — CAT, MAH-CET, MAT, XAT'},
      {mr:'M.Sc. / M.A. / M.Com — विद्यापीठ CET', hi:'M.Sc. / M.A. / M.Com — विश्वविद्यालय CET', en:'M.Sc. / M.A. / M.Com — university CETs'},
      {mr:'सरकारी नोकरी — UPSC / MPSC / बँकिंग (IBPS/SBI)', hi:'सरकारी नौकरी — UPSC / MPSC / बैंकिंग', en:'Govt jobs — UPSC / MPSC / Banking (IBPS/SBI)'},
      {mr:'परदेशी पदव्युत्तर शिक्षण — GRE/GMAT + IELTS/TOEFL', hi:'विदेश में स्नातकोत्तर — GRE/GMAT + IELTS/TOEFL', en:'Masters abroad — GRE/GMAT + IELTS/TOEFL'},
      {mr:'प्राध्यापक पात्रता — NET/SET/JRF', hi:'प्राध्यापक पात्रता — NET/SET/JRF', en:'Teaching eligibility — NET/SET/JRF'},
      {mr:'CA/CS/CMA — व्यावसायिक अभ्यासक्रम', hi:'CA/CS/CMA — व्यावसायिक पाठ्यक्रम', en:'CA/CS/CMA — professional courses'}
    ]},
  { id:'spg', num:'04', mr:'पदव्युत्तरनंतर', hi:'स्नातकोत्तर के बाद', en:"After Master's",
    tag_mr:'संशोधन व करिअर', tag_hi:'शोध व करियर', tag_en:'Research & career',
    options:[
      {mr:'Ph.D. — विद्यापीठ / CSIR-NET / GATE आधारित प्रवेश', hi:'Ph.D. — विश्वविद्यालय / CSIR-NET / GATE आधारित', en:'Ph.D. — university / CSIR-NET / GATE based entry'},
      {mr:'पोस्ट-डॉक्टरल संशोधन (भारत व परदेश)', hi:'पोस्ट-डॉक्टरल शोध (भारत व विदेश)', en:'Post-doctoral research (India & abroad)'},
      {mr:'महाविद्यालयीन प्राध्यापक पद', hi:'कॉलेज प्राध्यापक पद', en:'College/university faculty positions'},
      {mr:'वरिष्ठ सरकारी सेवा (गट-अ अधिकारी)', hi:'वरिष्ठ सरकारी सेवा (ग्रुप-ए अधिकारी)', en:'Senior government service (Group-A officer)'},
      {mr:'उद्योग R&D / संशोधन शास्त्रज्ञ पद', hi:'उद्योग R&D / शोध वैज्ञानिक पद', en:'Industry R&D / research scientist roles'},
      {mr:'स्वतःचा स्टार्टअप / सल्लागार सेवा', hi:'स्वयं का स्टार्टअप / परामर्श सेवा', en:'Own startup / consulting practice'}
    ]}
];

const pathNodes = document.getElementById('pathNodes');
const stageBlocks = document.getElementById('stageBlocks');
stages.forEach(s=>{
  const node = document.createElement('div');
  node.className='node';
  node.innerHTML = `<div class="num">${s.num}</div>
    <h3><span lang-block="mr">${s.mr}</span><span lang-block="hi">${s.hi}</span><span lang-block="en">${s.en}</span></h3>
    <p><span lang-block="mr">${s.tag_mr}</span><span lang-block="hi">${s.tag_hi}</span><span lang-block="en">${s.tag_en}</span></p>`;
  node.addEventListener('click', ()=>{
    document.getElementById('blk-'+s.id).scrollIntoView({behavior:'smooth', block:'start'});
  });
  pathNodes.appendChild(node);

  const block = document.createElement('div');
  block.className='stage-block';
  block.id = 'blk-'+s.id;
  block.innerHTML = `<h2><span lang-block="mr">${s.mr}</span><span lang-block="hi">${s.hi}</span><span lang-block="en">${s.en}</span></h2>
    <p class="sub"><span lang-block="mr">${s.tag_mr}</span><span lang-block="hi">${s.tag_hi}</span><span lang-block="en">${s.tag_en}</span></p>
    <div class="chip-row">${s.options.map(o=>`<div class="chip"><span lang-block="mr">${o.mr}</span><span lang-block="hi">${o.hi}</span><span lang-block="en">${o.en}</span></div>`).join('')}</div>`;
  stageBlocks.appendChild(block);
});

/* ============ DATA: EXAMS ============ */
const exams = (window.__C&&window.__C.exams)||[
  {name:'MHT-CET', tag:'State · UG',
   apply:{mr:'cetcell.mahacet.org (राज्य CET सेल, महाराष्ट्र शासन)', hi:'cetcell.mahacet.org (राज्य CET सेल, महाराष्ट्र सरकार)', en:'cetcell.mahacet.org (State CET Cell, Govt. of Maharashtra)'}, mr:'महाराष्ट्रातील अभियांत्रिकी, फार्मसी व कृषी अभ्यासक्रमांसाठी राज्यस्तरीय प्रवेश परीक्षा.',
   hi:'महाराष्ट्र में इंजीनियरिंग, फार्मेसी और कृषि पाठ्यक्रमों के लिए राज्य-स्तरीय प्रवेश परीक्षा।',
   en:'State-level entrance for Engineering, Pharmacy & Agriculture courses in Maharashtra.',
   detail:{
     mr:'<b>पात्रता:</b> बारावी PCM/PCB किमान ४५% (खुला प्रवर्ग) / ४०% (राखीव प्रवर्ग); वयोमर्यादा नाही.<br><b>स्वरूप:</b> संगणकावर आधारित, MCQ. २०२६ पासून <b>दोन प्रयत्न</b> (सत्र १ + सत्र २) — सर्वोत्तम पर्सेंटाइल ग्राह्य.<br><b>अर्ज:</b> जानेवारी-फेब्रुवारी, परीक्षा एप्रिल-मे.<br><b>प्रवेश:</b> CAP (Centralized Admission Process) फेऱ्यांद्वारे.<br><b>पुढील संधी:</b> B.E./B.Tech, B.Pharm, कृषी अभ्यासक्रम → सरकारी/खाजगी इंजि. नोकऱ्या, GATE द्वारे M.Tech, स्वतःचा व्यवसाय.',
     hi:'<b>पात्रता:</b> 12वीं PCM/PCB न्यूनतम 45% (सामान्य) / 40% (आरक्षित); कोई आयु सीमा नहीं।<br><b>प्रारूप:</b> कंप्यूटर आधारित, MCQ। 2026 से <b>दो प्रयास</b> (सत्र 1 + सत्र 2) — सर्वश्रेष्ठ पर्सेंटाइल मान्य।<br><b>आवेदन:</b> जनवरी-फरवरी, परीक्षा अप्रैल-मई।<br><b>प्रवेश:</b> CAP राउंड्स द्वारा।<br><b>आगे के अवसर:</b> B.E./B.Tech, B.Pharm, कृषि पाठ्यक्रम → सरकारी/निजी इंजी. नौकरियां, GATE से M.Tech, स्वयं का व्यवसाय।',
     en:'<b>Eligibility:</b> 12th PCM/PCB, min 45% (Open) / 40% (reserved); no age limit.<br><b>Format:</b> Computer-based, MCQ. From 2026, <b>two attempts</b> (Session 1 + 2) — best percentile counted.<br><b>Apply:</b> Jan–Feb, exam in April–May.<br><b>Admission:</b> Through CAP (Centralized Admission Process) rounds.<br><b>Leads to:</b> B.E./B.Tech, B.Pharm, Agriculture courses → govt/private engineering jobs, M.Tech via GATE, entrepreneurship.'}},
  {name:'JEE Main + Advanced', tag:'National · UG',
   apply:{mr:'jeemain.nta.nic.in (Main) व jeeadv.ac.in (Advanced — दरवर्षी वेगळ्या IIT कडून आयोजित)', hi:'jeemain.nta.nic.in (Main) व jeeadv.ac.in (Advanced — हर साल अलग IIT द्वारा आयोजित)', en:'jeemain.nta.nic.in (Main) and jeeadv.ac.in (Advanced — hosted by a different IIT each year)'}, mr:'IIT, NIT, IIIT व केंद्रीय अनुदानित तंत्रशिक्षण संस्थांसाठी राष्ट्रीय परीक्षा.',
   hi:'IIT, NIT, IIIT व केंद्रीय वित्तपोषित तकनीकी संस्थानों के लिए राष्ट्रीय परीक्षा।',
   en:'National exam for IITs, NITs, IIITs and centrally-funded technical institutes.',
   detail:{
     mr:'<b>पात्रता:</b> बारावी PCM उत्तीर्ण (मागील ३ वर्षांतील); परीक्षेसाठी वयोमर्यादा नाही. NIT/IIIT/GFTI प्रवेशासाठी बारावीत किमान ७५% (खुला/OBC) किंवा ६५% (SC/ST) किंवा बोर्डात टॉप २०  पर्सेंटाइल.<br><b>स्वरूप:</b> Main – वर्षातून दोन सत्रे (जाने./एप्रिल), जास्तीत जास्त ६ प्रयत्न (सलग ३ वर्षे); Advanced – फक्त Main मधील टॉप २.५ लाख विद्यार्थ्यांसाठी.<br><b>प्रवेश:</b> JoSAA/CSAB काउन्सेलिंगद्वारे.<br><b>पुढील संधी:</b> IIT/NIT पदवी → कोअर इंजि., सॉफ्टवेअर, संशोधन, परदेशी MS, स्वतःचा स्टार्टअप, सरकारी तांत्रिक सेवा.',
     hi:'<b>पात्रता:</b> 12वीं PCM उत्तीर्ण (पिछले 3 वर्षों में); परीक्षा हेतु आयु सीमा नहीं। NIT/IIIT/GFTI प्रवेश हेतु 12वीं में न्यूनतम 75% (सामान्य/OBC) या 65% (SC/ST) या बोर्ड में टॉप 20 पर्सेंटाइल।<br><b>प्रारूप:</b> Main – वर्ष में दो सत्र (जन./अप्रैल), अधिकतम 6 प्रयास (लगातार 3 वर्ष); Advanced – Main के टॉप 2.5 लाख छात्रों हेतु।<br><b>प्रवेश:</b> JoSAA/CSAB काउंसलिंग द्वारा।<br><b>आगे के अवसर:</b> IIT/NIT डिग्री → कोर इंजी., सॉफ्टवेयर, शोध, विदेश में MS, स्वयं का स्टार्टअप, सरकारी तकनीकी सेवाएं।',
     en:'<b>Eligibility:</b> Passed 12th PCM (within last 3 years); no age limit for the exam itself. For NIT/IIIT/GFTI admission: min 75% in 12th (Gen/OBC) or 65% (SC/ST), or top-20-percentile of your board.<br><b>Format:</b> Main – two sessions/year (Jan/Apr), up to 6 attempts (3 consecutive years); Advanced – for top 2.5 lakh Main qualifiers.<br><b>Admission:</b> Via JoSAA/CSAB counselling.<br><b>Leads to:</b> IIT/NIT degree → core engineering, software, research, MS abroad, startups, government technical services.'}},
  {name:'NEET UG', tag:'National · UG',
   apply:{mr:'neet.nta.nic.in (राष्ट्रीय चाचणी संस्था, NTA)', hi:'neet.nta.nic.in (राष्ट्रीय परीक्षण एजेंसी, NTA)', en:'neet.nta.nic.in (National Testing Agency, NTA)'}, mr:'MBBS, BDS, आयुष अभ्यासक्रमांसाठी एकमेव वैद्यकीय प्रवेश परीक्षा.',
   hi:'MBBS, BDS, आयुष पाठ्यक्रमों हेतु एकमात्र चिकित्सा प्रवेश परीक्षा।',
   en:'The single medical entrance for MBBS, BDS and AYUSH courses.',
   detail:{
     mr:'<b>पात्रता:</b> बारावी PCB + इंग्रजी; किमान वय ३१ डिसेंबरला १७ वर्षे, कमाल वयोमर्यादा नाही. गुण: खुला ५०%, OBC/SC/ST ४०%, PwD ४५%. प्रयत्नांची संख्या मर्यादित नाही.<br><b>स्वरूप:</b> पेन-पेपर, MCQ, ७२० गुण.<br><b>प्रवेश:</b> अखिल भारतीय कोटा (AIQ १५%) + राज्य कोटा (८५%) काउन्सेलिंग.<br><b>पुढील संधी:</b> MBBS/BDS → MD/MS (NEET-PG), सरकारी/खाजगी वैद्यकीय सेवा, संशोधन, परदेशी वैद्यकीय शिक्षण.',
     hi:'<b>पात्रता:</b> 12वीं PCB + अंग्रेज़ी; न्यूनतम आयु 31 दिसंबर को 17 वर्ष, कोई अधिकतम आयु सीमा नहीं। अंक: सामान्य 50%, OBC/SC/ST 40%, PwD 45%। प्रयासों की संख्या असीमित।<br><b>प्रारूप:</b> पेन-पेपर, MCQ, 720 अंक।<br><b>प्रवेश:</b> अखिल भारतीय कोटा (AIQ 15%) + राज्य कोटा (85%) काउंसलिंग।<br><b>आगे के अवसर:</b> MBBS/BDS → MD/MS (NEET-PG), सरकारी/निजी चिकित्सा सेवा, शोध, विदेश में चिकित्सा शिक्षा।',
     en:'<b>Eligibility:</b> 12th PCB + English; min age 17 by Dec 31, no upper age limit. Marks: General 50%, OBC/SC/ST 40%, PwD 45%. Unlimited attempts.<br><b>Format:</b> Pen-paper, MCQ, 720 marks.<br><b>Admission:</b> All India Quota (AIQ 15%) + State quota (85%) counselling.<br><b>Leads to:</b> MBBS/BDS → MD/MS (via NEET-PG), govt/private medical practice, research, medical study abroad.'}},
  {name:'MAH-BCA/BBA/BMS/BBM CET', tag:'State · UG',
   mr:"महाराष्ट्रातील BCA, BBA, BMS, BBM व एकात्मिक MBA/MCA प्रवेशासाठी राज्यस्तरीय परीक्षा.",
   hi:"महाराष्ट्र में BCA, BBA, BMS, BBM व एकीकृत MBA/MCA प्रवेश हेतु राज्य-स्तरीय परीक्षा।",
   en:"State-level entrance for BCA, BBA, BMS, BBM and integrated MBA/MCA admission in Maharashtra.",
   apply:{mr:"cetcell.mahacet.org (राज्य CET सेल, महाराष्ट्र शासन)", hi:"cetcell.mahacet.org (राज्य CET सेल, महाराष्ट्र सरकार)", en:"cetcell.mahacet.org (State CET Cell, Govt. of Maharashtra)"},
   detail:{
     mr:"<b>पात्रता:</b> बारावी उत्तीर्ण — महाराष्ट्र राज्य उमेदवारांसाठी खुला प्रवर्ग ४५% / राखीव ४०%; भारतीय नागरिक; वयोमर्यादा नाही.<br><b>स्वरूप:</b> संगणकावर आधारित, वर्षातून एकदा (एप्रिल-मे).<br><b>प्रवेश:</b> राज्य CET सेलची CAP फेरी; २०२६-२७ साठी BBA/BMS/BBM/BCA ला MHT-CET (PCM/PCB) गुणही चालतात व CUET-UG ही स्वीकारली जाते (अखिल भारतीय उमेदवारांसाठी प्राधान्य).<br><b>पुढील संधी:</b> BCA, BBA, BMS, BBM, एकात्मिक MBA/MCA → आयटी, व्यवस्थापन, सायबर सिक्युरिटी, डेटा क्षेत्र.",
     hi:"<b>पात्रता:</b> 12वीं उत्तीर्ण — महाराष्ट्र राज्य उम्मीदवारों हेतु सामान्य 45% / आरक्षित 40%; भारतीय नागरिक; कोई आयु सीमा नहीं।<br><b>प्रारूप:</b> कंप्यूटर आधारित, वर्ष में एक बार (अप्रैल-मई)।<br><b>प्रवेश:</b> राज्य CET सेल की CAP प्रक्रिया; 2026-27 में BBA/BMS/BBM/BCA हेतु MHT-CET (PCM/PCB) अंक भी मान्य हैं व CUET-UG स्वीकार की जाती है (अखिल भारतीय उम्मीदवारों हेतु प्राथमिकता)।<br><b>आगे के अवसर:</b> BCA, BBA, BMS, BBM, एकीकृत MBA/MCA → आईटी, प्रबंधन, साइबर सिक्योरिटी, डेटा क्षेत्र।",
     en:"<b>Eligibility:</b> Class 12 pass — 45% (General) / 40% (reserved) for Maharashtra state candidates; Indian citizen; no age limit.<br><b>Format:</b> Computer-based, once a year (April–May).<br><b>Admission:</b> CAP counselling by the State CET Cell; for 2026-27 an MHT-CET (PCM/PCB) score is also accepted for BBA/BMS/BBM/BCA and CUET-UG is accepted (preferred for all-India candidates).<br><b>Leads to:</b> BCA, BBA, BMS, BBM, integrated MBA/MCA → IT, management, cyber security and data careers."}},
  {name:'ICAR AIEEA', tag:'National · Agriculture',
   apply:{mr:'icar.nta.nic.in (राष्ट्रीय चाचणी संस्था, ICAR साठी)', hi:'icar.nta.nic.in (राष्ट्रीय परीक्षण एजेंसी, ICAR हेतु)', en:'icar.nta.nic.in (National Testing Agency, for ICAR)'}, mr:'कृषी विद्यापीठांतील (ICAR संलग्न) UG/PG प्रवेशासाठी राष्ट्रीय परीक्षा.',
   hi:'कृषि विश्वविद्यालयों (ICAR संबद्ध) में UG/PG प्रवेश हेतु राष्ट्रीय परीक्षा।',
   en:'National exam for UG/PG admission to ICAR-affiliated agricultural universities.',
   detail:{ mr:'<b>पात्रता:</b> बारावी PCB/PCM किमान ५०%.<br><b>स्वरूप:</b> संगणकावर आधारित, MCQ.<br><b>पुढील संधी:</b> कृषी शास्त्रज्ञ, कृषी अधिकारी, अन्न प्रक्रिया उद्योग, ICAR संशोधन संस्था.',
     hi:'<b>पात्रता:</b> 12वीं PCB/PCM न्यूनतम 50%।<br><b>प्रारूप:</b> कंप्यूटर आधारित, MCQ।<br><b>आगे के अवसर:</b> कृषि वैज्ञानिक, कृषि अधिकारी, खाद्य प्रसंस्करण उद्योग, ICAR शोध संस्थान।',
     en:'<b>Eligibility:</b> 12th PCB/PCM, min 50%.<br><b>Format:</b> Computer-based, MCQ.<br><b>Leads to:</b> Agricultural scientist, agriculture officer, food processing industry, ICAR research institutes.'}},
  {name:'CUET UG', tag:'National · UG',
   apply:{mr:'cuet.nta.nic.in (राष्ट्रीय चाचणी संस्था, NTA)', hi:'cuet.nta.nic.in (राष्ट्रीय परीक्षण एजेंसी, NTA)', en:'cuet.nta.nic.in (National Testing Agency, NTA)'}, mr:'दिल्ली विद्यापीठ, BHU, JNU यांसह केंद्रीय व अनेक राज्य/खाजगी विद्यापीठांतील पदवी प्रवेशासाठी.',
   hi:'दिल्ली विश्वविद्यालय, BHU, JNU सहित केंद्रीय व कई राज्य/निजी विश्वविद्यालयों में स्नातक प्रवेश हेतु।',
   en:'For UG admission to Delhi University, BHU, JNU and many central/state/private universities.',
   detail:{ mr:'<b>पात्रता:</b> बारावी उत्तीर्ण/परीक्षार्थी, कोणतीही शाखा.<br><b>स्वरूप:</b> संगणकावर आधारित, भाषा + विषय पेपर + सामान्य चाचणी.<br><b>पुढील संधी:</b> B.A./B.Com/B.Sc या केंद्रीय विद्यापीठांतून → स्पर्धा परीक्षा, संशोधन, अध्यापन.',
     hi:'<b>पात्रता:</b> 12वीं उत्तीर्ण/परीक्षार्थी, कोई भी शाखा।<br><b>प्रारूप:</b> कंप्यूटर आधारित, भाषा + विषय पेपर + सामान्य परीक्षण।<br><b>आगे के अवसर:</b> केंद्रीय विश्वविद्यालयों से B.A./B.Com/B.Sc → प्रतियोगी परीक्षाएं, शोध, अध्यापन।',
     en:'<b>Eligibility:</b> 12th pass/appearing, any stream.<br><b>Format:</b> Computer-based, language + subject papers + general test.<br><b>Leads to:</b> B.A./B.Com/B.Sc at central universities → competitive exams, research, teaching.'}},
  {name:'GATE', tag:'National · PG',
   apply:{mr:'gate.iitX.ac.in (दरवर्षी वेगळ्या IIT/IISc कडून आयोजित — अचूक डोमेनसाठी gate.iitk.ac.in पासून सुरुवात करा)', hi:'gate.iitX.ac.in (हर साल अलग IIT/IISc द्वारा आयोजित — सटीक डोमेन हेतु gate.iitk.ac.in से शुरुआत करें)', en:'gate.iitX.ac.in (hosted by a different IIT/IISc each year — start at gate.iitk.ac.in to find the current host)'}, mr:'M.Tech प्रवेश व PSU भरतीसाठी वापरली जाणारी पदवीस्तरीय परीक्षा.',
   hi:'M.Tech प्रवेश व PSU भर्ती हेतु उपयोग होने वाली स्नातक-स्तरीय परीक्षा।',
   en:'Graduate-level exam used for M.Tech admission and PSU recruitment.',
   detail:{
     mr:'<b>पात्रता:</b> इंजि./तंत्रज्ञान पदवी किंवा अंतिम वर्ष विद्यार्थी.<br><b>स्वरूप:</b> संगणकावर आधारित, विषयनिहाय पेपर.<br><b>उपयोग:</b> IISc/IIT मधील M.Tech, तसेच ONGC, BHEL, NTPC सारख्या PSU मध्ये थेट भरती.<br><b>पुढील संधी:</b> M.Tech → संशोधन शास्त्रज्ञ, PSU व्यवस्थापकीय पदे, प्राध्यापक पद, परदेशी Ph.D.',
     hi:'<b>पात्रता:</b> इंजीनियरिंग/तकनीकी स्नातक या अंतिम वर्ष छात्र।<br><b>प्रारूप:</b> कंप्यूटर आधारित, विषयवार पेपर।<br><b>उपयोग:</b> IISc/IIT में M.Tech, साथ ही ONGC, BHEL, NTPC जैसी PSU में सीधी भर्ती।<br><b>आगे के अवसर:</b> M.Tech → शोध वैज्ञानिक, PSU प्रबंधकीय पद, प्राध्यापक पद, विदेश में Ph.D.',
     en:'<b>Eligibility:</b> Engineering/Tech degree or final-year student.<br><b>Format:</b> Computer-based, subject-wise paper.<br><b>Used for:</b> M.Tech at IISc/IITs, plus direct recruitment at PSUs like ONGC, BHEL, NTPC.<br><b>Leads to:</b> M.Tech → research scientist, PSU managerial roles, faculty positions, Ph.D. abroad.'}},
  {name:'CAT', tag:'National · MBA',
   apply:{mr:'iimcat.ac.in (IIM कडून आयोजित)', hi:'iimcat.ac.in (IIM द्वारा आयोजित)', en:'iimcat.ac.in (conducted by the IIMs)'}, mr:'IIM व अग्रगण्य B-School मधील MBA प्रवेशासाठीची परीक्षा.',
   hi:'IIM व प्रमुख B-School में MBA प्रवेश हेतु परीक्षा।',
   en:'The exam for MBA admission to IIMs and top B-Schools.',
   detail:{
     mr:'<b>पात्रता:</b> कोणत्याही शाखेतील पदवी (किमान ५०%).<br><b>स्वरूप:</b> संगणकावर आधारित — VARC, DILR, QA विभाग.<br><b>प्रवेश:</b> CAT स्कोअर + WAT/GD/PI फेरी.<br><b>पुढील संधी:</b> MBA → व्यवस्थापन सल्लागार, बँकिंग/फायनान्स, मार्केटिंग, उद्योजकता.',
     hi:'<b>पात्रता:</b> किसी भी शाखा में स्नातक (न्यूनतम 50%)।<br><b>प्रारूप:</b> कंप्यूटर आधारित — VARC, DILR, QA सेक्शन।<br><b>प्रवेश:</b> CAT स्कोर + WAT/GD/PI राउंड।<br><b>आगे के अवसर:</b> MBA → प्रबंधन सलाहकार, बैंकिंग/फाइनेंस, मार्केटिंग, उद्यमिता।',
     en:"<b>Eligibility:</b> Bachelor's degree in any stream (min 50%).<br><b>Format:</b> Computer-based — VARC, DILR, QA sections.<br><b>Admission:</b> CAT score + WAT/GD/PI round.<br><b>Leads to:</b> MBA → management consulting, banking/finance, marketing, entrepreneurship."}},
  {name:'MAH-CET (MBA/Law)', tag:'State · PG',
   apply:{mr:'cetcell.mahacet.org (राज्य CET सेल, महाराष्ट्र शासन)', hi:'cetcell.mahacet.org (राज्य CET सेल, महाराष्ट्र सरकार)', en:'cetcell.mahacet.org (State CET Cell, Govt. of Maharashtra)'}, mr:'महाराष्ट्रातील MBA व लॉ महाविद्यालयांसाठी राज्यस्तरीय CET.',
   hi:'महाराष्ट्र के MBA व लॉ कॉलेजों हेतु राज्य-स्तरीय CET।',
   en:'State-level CET for MBA and Law colleges in Maharashtra.',
   detail:{ mr:'<b>पात्रता:</b> पदवी (MBA-CET) किंवा बारावी/पदवी (Law-CET).<br><b>प्रवेश:</b> राज्य CAP फेरीद्वारे.',
     hi:'<b>पात्रता:</b> स्नातक (MBA-CET) या 12वीं/स्नातक (Law-CET)।<br><b>प्रवेश:</b> राज्य CAP राउंड द्वारा।',
     en:'<b>Eligibility:</b> Graduation (MBA-CET) or 12th/Graduation (Law-CET).<br><b>Admission:</b> Through state CAP rounds.'}},
  {name:'NDA', tag:'National · Defence',
   apply:{mr:'upsc.gov.in (केंद्रीय लोकसेवा आयोग)', hi:'upsc.gov.in (संघ लोक सेवा आयोग)', en:'upsc.gov.in (Union Public Service Commission)'}, mr:'बारावीनंतर लष्कर, नौदल, हवाई दलात अधिकारी होण्यासाठीची UPSC परीक्षा.',
   hi:'12वीं के बाद सेना, नौसेना, वायुसेना में अधिकारी बनने हेतु UPSC परीक्षा।',
   en:'UPSC exam to become an officer in Army/Navy/Air Force straight after 12th.',
   detail:{ mr:'<b>पात्रता:</b> अविवाहित पुरुष/महिला, बारावी (गणितासह विमान/नौदलासाठी).<br><b>स्वरूप:</b> लेखी परीक्षा + SSB मुलाखत.',
     hi:'<b>पात्रता:</b> अविवाहित पुरुष/महिला, 12वीं (गणित सहित वायु/नौसेना हेतु)।<br><b>प्रारूप:</b> लिखित परीक्षा + SSB साक्षात्कार।',
     en:'<b>Eligibility:</b> Unmarried, 12th pass (with Maths for Air Force/Navy).<br><b>Format:</b> Written exam + SSB interview.'}},
  {name:'CLAT', tag:'National · Law',
   apply:{mr:'consortiumofnlus.ac.in (NLU कन्सोर्टियम)', hi:'consortiumofnlus.ac.in (NLU कंसोर्टियम)', en:'consortiumofnlus.ac.in (Consortium of National Law Universities)'}, mr:'राष्ट्रीय विधी विद्यापीठांतील (NLU) UG/PG प्रवेशासाठी परीक्षा.',
   hi:'राष्ट्रीय विधि विश्वविद्यालयों (NLU) में UG/PG प्रवेश हेतु परीक्षा।',
   en:'Exam for UG/PG admission to National Law Universities (NLUs).',
   detail:{ mr:'<b>पात्रता:</b> बारावी (UG) / LLB पदवी (PG).<br><b>स्वरूप:</b> इंग्रजी, तर्कशक्ती, कायदा ज्ञान, गणित, चालू घडामोडी.',
     hi:'<b>पात्रता:</b> 12वीं (UG) / LLB स्नातक (PG)।<br><b>प्रारूप:</b> अंग्रेज़ी, तर्कशक्ति, विधि ज्ञान, गणित, समसामयिकी।',
     en:'<b>Eligibility:</b> 12th (UG) / LLB degree (PG).<br><b>Format:</b> English, reasoning, legal knowledge, maths, current affairs.'}},
  {name:'NATA / JEE Paper 2', tag:'National · Architecture',
   apply:{mr:'nata.in (Council of Architecture) व jeemain.nta.nic.in (Paper 2)', hi:'nata.in (Council of Architecture) व jeemain.nta.nic.in (Paper 2)', en:'nata.in (Council of Architecture) and jeemain.nta.nic.in (Paper 2)'}, mr:'वास्तुकला (B.Arch) अभ्यासक्रम प्रवेशासाठीच्या परीक्षा.',
   hi:'वास्तुकला (B.Arch) पाठ्यक्रम प्रवेश हेतु परीक्षाएं।',
   en:'Exams for admission to Architecture (B.Arch) courses.',
   detail:{ mr:'<b>पात्रता:</b> बारावी गणितासह ५०%.<br><b>स्वरूप:</b> रेखाचित्र, गणित, सौंदर्यशास्त्र चाचणी.<br><b>पुढील संधी:</b> B.Arch → वास्तुविशारद, नगररचनाकार, इंटिरियर डिझाईन, स्वतःची फर्म.',
     hi:'<b>पात्रता:</b> 12वीं गणित सहित 50%।<br><b>प्रारूप:</b> रेखांकन, गणित, सौंदर्यबोध परीक्षण।<br><b>आगे के अवसर:</b> B.Arch → वास्तुकार, नगर योजनाकार, इंटीरियर डिज़ाइन, स्वयं की फर्म।',
     en:'<b>Eligibility:</b> 12th with Maths, 50%.<br><b>Format:</b> Drawing, maths, aesthetic sensitivity test.<br><b>Leads to:</b> B.Arch → architect, urban planner, interior design, own practice.'}},
  {name:'UPSC CSE', tag:'National · Govt Service',
   apply:{mr:'upsc.gov.in (केंद्रीय लोकसेवा आयोग)', hi:'upsc.gov.in (संघ लोक सेवा आयोग)', en:'upsc.gov.in (Union Public Service Commission)'}, mr:'IAS, IPS, IFS यांसारख्या अखिल भारतीय सेवांसाठीची देशातील सर्वोच्च स्पर्धा परीक्षा.',
   hi:'IAS, IPS, IFS जैसी अखिल भारतीय सेवाओं हेतु देश की सर्वोच्च प्रतियोगी परीक्षा।',
   en:"India's top competitive exam for All-India Services like IAS, IPS, IFS.",
   detail:{ mr:'<b>पात्रता:</b> कोणत्याही शाखेतील पदवी; वय २१-३२ (प्रवर्गानुसार सूट).<br><b>स्वरूप:</b> पूर्व परीक्षा (२ पेपर, ४०० गुण — GS पेपर १: १०० प्रश्न कट-ऑफसाठी; CSAT पेपर २: ८० प्रश्न, फक्त पात्रता ३३%) → मुख्य परीक्षा (९ पेपर — २ भाषा पेपर पात्रता स्वरूपाचे + ७ गुणवत्तेसाठी गणले जाणारे, एकूण १,७५० गुण) → मुलाखत (२७५ गुण). एकूण गुणवत्ता यादी १,७५०+२७५=२,०२५ गुणांवर आधारित; पूर्व परीक्षेचे गुण अंतिम यादीत मोजले जात नाहीत.<br><b>प्रयत्न:</b> खुला प्रवर्ग ६ प्रयत्न.<br><b>पुढील संधी:</b> जिल्हाधिकारी, पोलीस अधीक्षक, परराष्ट्र सेवा अधिकारी.',
     hi:'<b>पात्रता:</b> किसी भी शाखा में स्नातक; आयु 21-32 (श्रेणी अनुसार छूट)।<br><b>प्रारूप:</b> प्रारंभिक परीक्षा (2 पेपर, 400 अंक — GS पेपर 1: 100 प्रश्न कट-ऑफ हेतु; CSAT पेपर 2: 80 प्रश्न, केवल क्वालिफाइंग 33%) → मुख्य परीक्षा (9 पेपर — 2 भाषा पेपर क्वालिफाइंग + 7 मेरिट हेतु गिने जाने वाले, कुल 1,750 अंक) → साक्षात्कार (275 अंक)। कुल मेरिट सूची 1,750+275=2,025 अंकों पर आधारित; प्रारंभिक परीक्षा के अंक अंतिम सूची में नहीं गिने जाते।<br><b>प्रयास:</b> सामान्य वर्ग हेतु 6 प्रयास।<br><b>आगे के अवसर:</b> जिलाधिकारी, पुलिस अधीक्षक, विदेश सेवा अधिकारी।',
     en:'<b>Eligibility:</b> Graduation in any stream; age 21-32 (relaxation by category).<br><b>Format:</b> Prelims (2 papers, 400 marks — GS Paper 1: 100 Qs count for cutoff; CSAT Paper 2: 80 Qs, only qualifying at 33%) → Mains (9 papers — 2 language papers qualifying + 7 counted for merit, 1,750 marks total) → Interview (275 marks). Final merit list is based on 1,750+275=2,025 marks; Prelims marks don\u2019t count toward the final list.<br><b>Attempts:</b> 6 for General category.<br><b>Leads to:</b> District Collector, Superintendent of Police, Foreign Service officer.'}},
  {name:'MPSC (State Services)', tag:'State · Govt Service',
   apply:{mr:'mpsc.gov.in (महाराष्ट्र लोकसेवा आयोग)', hi:'mpsc.gov.in (महाराष्ट्र लोक सेवा आयोग)', en:'mpsc.gov.in (Maharashtra Public Service Commission)'}, mr:'महाराष्ट्र राज्यसेवेतील उपजिल्हाधिकारी, तहसीलदार, PSI यांसारख्या पदांसाठीची परीक्षा.',
   hi:'महाराष्ट्र राज्यसेवा में उप-जिलाधिकारी, तहसीलदार, PSI जैसे पदों हेतु परीक्षा।',
   en:'Exam for Maharashtra state service posts like Deputy Collector, Tehsildar, PSI.',
   detail:{ mr:'<b>पात्रता:</b> कोणत्याही शाखेतील पदवी; वय १९-३८ (प्रवर्गानुसार सूट).<br><b>स्वरूप (सुधारित २०२६ पॅटर्न):</b> पूर्व परीक्षा (२ पेपर, ४०० गुण — GS १०० प्रश्न, CSAT पात्रता स्वरूपाचा) → मुख्य परीक्षा (९ पेपर, १,७५० गुण — पर्यायी विषय आता रद्द) → मुलाखत (२७५ गुण, गट-अ साठी).<br><b>पुढील संधी:</b> राज्य प्रशासकीय सेवा, पोलीस उपअधीक्षक, गट-अ/ब अधिकारी.',
     hi:'<b>पात्रता:</b> किसी भी शाखा में स्नातक; आयु 19-38 (श्रेणी अनुसार छूट)।<br><b>प्रारूप (संशोधित 2026 पैटर्न):</b> प्रारंभिक परीक्षा (2 पेपर, 400 अंक — GS 100 प्रश्न, CSAT क्वालिफाइंग) → मुख्य परीक्षा (9 पेपर, 1,750 अंक — वैकल्पिक विषय अब हटाया गया) → साक्षात्कार (275 अंक, ग्रुप-ए हेतु)।<br><b>आगे के अवसर:</b> राज्य प्रशासनिक सेवा, पुलिस उप-अधीक्षक, ग्रुप-ए/बी अधिकारी।',
     en:'<b>Eligibility:</b> Graduation in any stream; age 19-38 (relaxation by category).<br><b>Format (revised 2026 pattern):</b> Prelims (2 papers, 400 marks — GS 100 Qs, CSAT qualifying) → Mains (9 papers, 1,750 marks — optional subject now removed) → Interview (275 marks, for Group A).<br><b>Leads to:</b> State administrative service, Dy. SP, Group A/B officer roles.'}},
  {name:'IBPS / SBI (Banking)', tag:'National · Banking',
   apply:{mr:'ibps.in (सार्वजनिक बँका) व sbi.co.in/careers (SBI साठी)', hi:'ibps.in (सार्वजनिक बैंकों हेतु) व sbi.co.in/careers (SBI हेतु)', en:'ibps.in (for PSU banks) and sbi.co.in/careers (for SBI)'}, mr:'सार्वजनिक क्षेत्रातील बँकांमध्ये PO/क्लर्क पदांसाठीची भरती परीक्षा.',
   hi:'सार्वजनिक क्षेत्र के बैंकों में PO/क्लर्क पदों हेतु भर्ती परीक्षा।',
   en:'Recruitment exam for PO/Clerk posts in public-sector banks.',
   detail:{ mr:'<b>पात्रता:</b> कोणत्याही शाखेतील पदवी; वय २०-३०.<br><b>स्वरूप:</b> पूर्व + मुख्य परीक्षा, PO साठी मुलाखत.<br><b>पुढील संधी:</b> बँक अधिकारी, शाखा व्यवस्थापक, RBI/NABARD सारख्या संस्थांत पुढील संधी.',
     hi:'<b>पात्रता:</b> किसी भी शाखा में स्नातक; आयु 20-30।<br><b>प्रारूप:</b> प्रारंभिक + मुख्य परीक्षा, PO हेतु साक्षात्कार।<br><b>आगे के अवसर:</b> बैंक अधिकारी, शाखा प्रबंधक, RBI/NABARD जैसी संस्थाओं में आगे के अवसर।',
     en:'<b>Eligibility:</b> Graduation in any stream; age 20-30.<br><b>Format:</b> Prelims + Mains, interview for PO.<br><b>Leads to:</b> Bank officer, branch manager, further roles in RBI/NABARD-type institutions.'}},
  {name:'SSC CGL', tag:'National · Govt Jobs',
   apply:{mr:'ssc.nic.in (कर्मचारी निवड आयोग)', hi:'ssc.nic.in (कर्मचारी चयन आयोग)', en:'ssc.nic.in (Staff Selection Commission)'}, mr:'केंद्र सरकारच्या विविध खात्यांतील गट-ब/क पदांसाठीची भरती परीक्षा.',
   hi:'केंद्र सरकार के विभिन्न विभागों में ग्रुप-बी/सी पदों हेतु भर्ती परीक्षा।',
   en:'Recruitment exam for Group-B/C posts across central government departments.',
   detail:{ mr:'<b>पात्रता:</b> कोणत्याही शाखेतील पदवी; वय १८-३२ (पदानुसार बदलते).<br><b>स्वरूप:</b> टियर १, २ (संगणकावर आधारित).<br><b>पुढील संधी:</b> आयकर निरीक्षक, लेखापरीक्षक, सहाय्यक विभागीय अधिकारी.',
     hi:'<b>पात्रता:</b> किसी भी शाखा में स्नातक; आयु 18-32 (पद अनुसार भिन्न)।<br><b>प्रारूप:</b> टियर 1, 2 (कंप्यूटर आधारित)।<br><b>आगे के अवसर:</b> आयकर निरीक्षक, लेखा परीक्षक, सहायक अनुभागीय अधिकारी।',
     en:'<b>Eligibility:</b> Graduation in any stream; age 18-32 (varies by post).<br><b>Format:</b> Tier 1, 2 (computer-based).<br><b>Leads to:</b> Income Tax Inspector, Auditor, Assistant Section Officer.'}},
];
const examsGrid = document.getElementById('examsGrid');
const applyLabel = (window.__C&&window.__C.applyLabel)||{mr:'📝 अर्ज कुठे करावा',hi:'📝 आवेदन कहाँ करें',en:'📝 Apply at'};
exams.forEach(e=>{
  const c = document.createElement('div'); c.className='card';
  const applyHtml = e.apply ? `<div class="detail" style="display:block;border-top:none;padding-top:0;margin-top:8px;">
      <b><span lang-block="mr">${applyLabel.mr}</span><span lang-block="hi">${applyLabel.hi}</span><span lang-block="en">${applyLabel.en}</span>:</b>
      <span lang-block="mr">${e.apply.mr}</span><span lang-block="hi">${e.apply.hi}</span><span lang-block="en">${e.apply.en}</span>
    </div>` : '';
  c.innerHTML = `<h3>${e.name}<span class="tag">${e.tag}</span></h3>
    <p><span lang-block="mr">${e.mr}</span><span lang-block="hi">${e.hi}</span><span lang-block="en">${e.en}</span></p>
    <div class="detail"><span lang-block="mr">${e.detail.mr}</span><span lang-block="hi">${e.detail.hi}</span><span lang-block="en">${e.detail.en}</span></div>
    ${applyHtml}`;
  c.addEventListener('click', ()=>c.classList.toggle('open'));
  examsGrid.appendChild(c);
});

/* ============ DATA: OFFICIAL PAST PAPER SOURCES ============ */
const pastPaperSources = (window.__C&&window.__C.pastPaperSources)||[
  {exam: "MHT-CET", source: "Official past papers & practice sets published on cetcell.mahacet.org under the CET Cell's information brochure/practice material section."},
  {exam: "JEE Main", source: "NTA publishes official previous-year question papers and answer keys on jeemain.nta.nic.in after each session."},
  {exam: "JEE Advanced", source: "Official archive of past papers with solutions available at jeeadv.ac.in (each year's host IIT maintains the archive)."},
  {exam: "NEET UG", source: "NTA releases the official NEET question paper and answer key on neet.nta.nic.in after the result declaration each year."},
  {exam: "GATE", source: "IIT/IISc GATE portal (start at gate.iitk.ac.in) publishes official past papers with answer keys for recent years."},
  {exam: "CAT", source: "The IIM CAT convener's official site (iimcat.ac.in) publishes the previous year's official mock test and sample questions closer to exam season."},
];
const pastPaperRows = document.getElementById('pastPaperRows');
pastPaperSources.forEach(p=>{
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><b>${p.exam}</b></td><td style="font-size:12.5px;">${p.source}</td>`;
  pastPaperRows.appendChild(tr);
});

/* ============ DATA: MPSC SYLLABUS & UPSC PROCEDURE ============ */
const mpscSyllabus = (window.__C&&window.__C.mpscSyllabus)||[
  {stage: "Prelims", structure: "Paper I \u2013 General Studies: 100 questions, counts for cutoff", marks: "200"},
  {stage: "Prelims", structure: "Paper II \u2013 CSAT: 80 questions, qualifying only (min 33%)", marks: "200"},
  {stage: "Mains", structure: "Marathi & English (qualifying language papers, not counted for merit)", marks: "300 + 300"},
  {stage: "Mains", structure: "General Studies I\u2013IV + Essay (merit-counted papers, no optional subject from 2026)", marks: "1,750 (merit total)"},
  {stage: "Interview", structure: "Personality Test (for Group A gazetted posts)", marks: "275"},
];
const mpscSyllabusRows = document.getElementById('mpscSyllabusRows');
mpscSyllabus.forEach(m=>{
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><b>${m.stage}</b></td><td style="font-size:12.5px;">${m.structure}</td><td class="mono">${m.marks}</td>`;
  mpscSyllabusRows.appendChild(tr);
});

const upscProcedure = (window.__C&&window.__C.upscProcedure)||[
  {stage: "Prelims", structure: "GS Paper I: 100 questions, counts for the Prelims cutoff", marks: "200"},
  {stage: "Prelims", structure: "CSAT (GS Paper II): 80 questions, qualifying only (min 33%)", marks: "200"},
  {stage: "Mains", structure: "Indian Language & English papers (qualifying, min 25% each)", marks: "300 + 300"},
  {stage: "Mains", structure: "Essay + GS I\u2013IV + 2 Optional Subject papers (merit-counted)", marks: "1,750 (merit total)"},
  {stage: "Interview", structure: "Personality Test \u2014 final stage for all candidates", marks: "275"},
];
const upscProcedureRows = document.getElementById('upscProcedureRows');
upscProcedure.forEach(u=>{
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><b>${u.stage}</b></td><td style="font-size:12.5px;">${u.structure}</td><td class="mono">${u.marks}</td>`;
  upscProcedureRows.appendChild(tr);
});

/* ============ DATA: ORIGINAL PRACTICE QUIZ QUESTIONS ============ */
const quizBank = (window.__C&&window.__C.quizBank)||{"MHT-CET":[{"q":"SI unit of electric current is:","options":["Ampere","Volt","Ohm","Watt"],"correct":0,"explain":"Electric current is measured in Amperes (A), the base SI unit for current."},{"q":"The pH of a neutral solution at 25°C is:","options":["0","7","14","1"],"correct":1,"explain":"A pH of 7 is neutral at 25°C; below 7 is acidic, above 7 is basic."},{"q":"The derivative of sin(x) with respect to x is:","options":["cos(x)","-cos(x)","-sin(x)","tan(x)"],"correct":0,"explain":"d/dx[sin(x)] = cos(x) is a standard differentiation result."},{"q":"The most abundant gas in Earth's atmosphere is:","options":["Oxygen","Carbon dioxide","Nitrogen","Argon"],"correct":2,"explain":"Nitrogen makes up about 78% of Earth's atmosphere by volume."},{"q":"Acceleration due to gravity on Earth's surface is approximately:","options":["8.9 m/s²","9.8 m/s²","10.8 m/s²","11.2 m/s²"],"correct":1,"explain":"The standard value used is 9.8 m/s² (often approximated as 9.81 m/s²)."},{"q":"The derivative of x³ at x = 2 is:","options":["6","8","12","16"],"correct":2,"explain":"d/dx(x³) = 3x², and 3·2² = 12."},{"q":"The value of ∫₀¹ 2x dx is:","options":["0","1","2","1/2"],"correct":1,"explain":"∫2x dx = x²; from 0 to 1 gives 1."},{"q":"The sum of the roots of x² − 5x + 6 = 0 is:","options":["5","6","−5","1"],"correct":0,"explain":"Sum of roots = −b/a = 5 (the roots are 2 and 3)."},{"q":"sin 30° + cos 60° equals:","options":["0","1/2","1","2"],"correct":2,"explain":"sin 30° = 1/2 and cos 60° = 1/2, so the sum is 1."},{"q":"In how many ways can the letters of the word BAT be arranged?","options":["3","6","9","12"],"correct":1,"explain":"3! = 6, since all letters are different."},{"q":"A fair coin is tossed twice. The probability of getting two heads is:","options":["1/2","1/4","1/3","3/4"],"correct":1,"explain":"Four equally likely outcomes (HH, HT, TH, TT); one is HH."},{"q":"The distance between the points (0, 0) and (3, 4) is:","options":["5","7","4","3"],"correct":0,"explain":"√(3² + 4²) = √25 = 5."},{"q":"A 2 kg body moves at 3 m/s. Its kinetic energy is:","options":["6 J","9 J","12 J","18 J"],"correct":1,"explain":"KE = ½mv² = ½ × 2 × 9 = 9 J."},{"q":"A current of 2 A flows through a 5 Ω resistor. The potential difference across it is:","options":["2.5 V","7 V","10 V","25 V"],"correct":2,"explain":"Ohm's law: V = IR = 2 × 5 = 10 V."},{"q":"A stone is dropped from rest from a height of 19.6 m (g = 9.8 m/s²). The time to reach the ground is:","options":["1 s","2 s","3 s","4 s"],"correct":1,"explain":"h = ½gt², so t = √(2h/g) = √(39.2/9.8) = 2 s."},{"q":"The speed of light in vacuum is approximately:","options":["3 × 10⁶ m/s","3 × 10⁸ m/s","3 × 10¹⁰ m/s","3 × 10⁵ m/s"],"correct":1,"explain":"c ≈ 3 × 10⁸ m/s."},{"q":"The atomic number of carbon is:","options":["4","6","8","12"],"correct":1,"explain":"Carbon has 6 protons, so its atomic number is 6."},{"q":"The pH of a 0.01 M solution of the strong acid HCl is:","options":["1","2","7","12"],"correct":1,"explain":"pH = −log[H⁺] = −log(10⁻²) = 2."},{"q":"The chemical formula of common table salt is:","options":["KCl","NaCl","CaCl₂","NaOH"],"correct":1,"explain":"Table salt is sodium chloride, NaCl."},{"q":"The molar mass of water (H = 1, O = 16) is:","options":["16 g/mol","17 g/mol","18 g/mol","20 g/mol"],"correct":2,"explain":"2 × 1 + 16 = 18 g/mol."}],"JEE Main":[{"q":"The SI unit of Planck's constant is:","options":["Joule","Joule-second","Joule/second","Joule-second²"],"correct":1,"explain":"Planck's constant has units of energy × time, i.e., Joule-seconds (J·s)."},{"q":"The IUPAC name of CH3-CH2-OH is:","options":["Methanol","Ethanol","Ethanal","Ethanoic acid"],"correct":1,"explain":"CH3-CH2-OH is ethanol, a two-carbon alcohol."},{"q":"If f(x) = x², then f'(x) equals:","options":["x","2x","x²","2"],"correct":1,"explain":"Using the power rule, d/dx[x²] = 2x."},{"q":"Which of these is a vector quantity?","options":["Mass","Speed","Displacement","Temperature"],"correct":2,"explain":"Displacement has both magnitude and direction, making it a vector; the others are scalars."},{"q":"The chemical formula of common table salt is:","options":["NaCl","KCl","CaCl2","MgCl2"],"correct":0,"explain":"Table salt is sodium chloride, NaCl."}],"NEET":[{"q":"The 'powerhouse of the cell' is the:","options":["Nucleus","Mitochondria","Ribosome","Golgi body"],"correct":1,"explain":"Mitochondria generate ATP through cellular respiration, earning this nickname."},{"q":"The human heart has how many chambers?","options":["2","3","4","5"],"correct":2,"explain":"The human heart has 4 chambers: 2 atria and 2 ventricles."},{"q":"DNA stands for:","options":["Deoxyribonucleic acid","Dinitrogen acid","Diribonucleic acid","Deoxyribose acid"],"correct":0,"explain":"DNA is short for deoxyribonucleic acid, the molecule carrying genetic information."},{"q":"Which blood group is the universal donor?","options":["A","B","AB","O negative"],"correct":3,"explain":"O negative blood lacks A, B, and Rh antigens, so it can be given to most recipients."},{"q":"Photosynthesis occurs mainly in the:","options":["Roots","Leaves","Stem","Flowers"],"correct":1,"explain":"Leaves contain the most chloroplasts and are the primary site of photosynthesis."},{"q":"Which cell organelle is called the powerhouse of the cell?","options":["Ribosome","Mitochondrion","Golgi body","Lysosome"],"correct":1,"explain":"Mitochondria produce most of the cell's ATP by aerobic respiration."},{"q":"In DNA, adenine pairs with:","options":["Guanine","Cytosine","Thymine","Uracil"],"correct":2,"explain":"A pairs with T (two hydrogen bonds); G pairs with C (three)."},{"q":"The number of chromosomes in a normal human somatic cell is:","options":["23","44","46","48"],"correct":2,"explain":"Humans have 23 pairs, so 46 chromosomes."},{"q":"Photosynthesis takes place in the:","options":["Mitochondria","Chloroplast","Nucleus","Vacuole"],"correct":1,"explain":"Chloroplasts contain chlorophyll, which captures light energy."},{"q":"Haemoglobin contains which metal?","options":["Iron","Copper","Zinc","Magnesium"],"correct":0,"explain":"The haem group of haemoglobin contains Fe²⁺, which binds oxygen."},{"q":"The structural and functional unit of the kidney is the:","options":["Neuron","Nephron","Alveolus","Villus"],"correct":1,"explain":"Each kidney has about a million nephrons that filter blood."},{"q":"Which blood group is considered the universal red-cell donor?","options":["A⁺","AB⁺","O⁻","B⁻"],"correct":2,"explain":"O⁻ red cells lack A, B and Rh antigens, so they are widely compatible."},{"q":"The enzyme that unwinds the DNA double helix during replication is:","options":["DNA ligase","Helicase","Primase","Polymerase"],"correct":1,"explain":"Helicase breaks the hydrogen bonds between the two strands."},{"q":"The light reactions of photosynthesis produce:","options":["Glucose and CO₂","ATP and NADPH","Starch only","Pyruvate and NADH"],"correct":1,"explain":"ATP and NADPH made in the light reactions power the Calvin cycle."},{"q":"A force acts on a 5 kg body and gives it an acceleration of 2 m/s². The force is:","options":["2.5 N","7 N","10 N","20 N"],"correct":2,"explain":"F = ma = 5 × 2 = 10 N."},{"q":"A lens has a focal length of 50 cm. Its power is:","options":["+0.5 D","+2 D","+5 D","+50 D"],"correct":1,"explain":"P = 1/f (in metres) = 1/0.5 = +2 D."},{"q":"The hybridisation of carbon in methane (CH₄) is:","options":["sp","sp²","sp³","dsp²"],"correct":2,"explain":"Carbon forms four sigma bonds, so it is sp³ hybridised (tetrahedral)."},{"q":"Which gas is released when zinc reacts with dilute HCl?","options":["Oxygen","Hydrogen","Chlorine","Carbon dioxide"],"correct":1,"explain":"Zn + 2HCl → ZnCl₂ + H₂↑."},{"q":"Avogadro's number is approximately:","options":["6.022 × 10²³","6.022 × 10²⁰","3.0 × 10⁸","9.1 × 10⁻³¹"],"correct":0,"explain":"One mole contains 6.022 × 10²³ particles."},{"q":"Deficiency of which vitamin causes scurvy?","options":["Vitamin A","Vitamin B₁₂","Vitamin C","Vitamin D"],"correct":2,"explain":"Lack of vitamin C impairs collagen formation, causing scurvy."}],"CAT":[{"q":"A train travels 60 km in 1.5 hours. Its speed is:","options":["30 km/h","40 km/h","45 km/h","90 km/h"],"correct":1,"explain":"Speed = distance/time = 60/1.5 = 40 km/h."},{"q":"Choose the synonym of 'Abundant':","options":["Scarce","Plentiful","Limited","Rare"],"correct":1,"explain":"'Plentiful' means existing in large quantities, same as 'abundant'."},{"q":"If 20% of a number is 50, the number is:","options":["100","200","250","300"],"correct":2,"explain":"Number = 50 ÷ 0.20 = 250."},{"q":"Find the next number: 2, 6, 12, 20, 30, ?","options":["40","42","36","38"],"correct":1,"explain":"Differences increase by 2 each time (4,6,8,10,12), so 30+12=42."},{"q":"Choose the antonym of 'Frugal':","options":["Thrifty","Wasteful","Careful","Economical"],"correct":1,"explain":"'Frugal' means careful with money; its opposite is 'wasteful'."},{"q":"What is 20% of 250?","options":["25","40","50","60"],"correct":2,"explain":"0.20 × 250 = 50."},{"q":"The simple interest on ₹1,000 at 10% per annum for 2 years is:","options":["₹100","₹200","₹210","₹220"],"correct":1,"explain":"SI = P·R·T/100 = 1000 × 10 × 2 / 100 = ₹200."},{"q":"A 120 m long train runs at 60 km/h. How long does it take to pass a pole?","options":["6 s","7.2 s","8 s","10 s"],"correct":1,"explain":"60 km/h = 50/3 m/s; time = 120 ÷ (50/3) = 7.2 s."},{"q":"The average of 10, 20, 30, 40 and 50 is:","options":["25","30","35","150"],"correct":1,"explain":"Sum = 150; 150 ÷ 5 = 30."},{"q":"If x + y = 10 and xy = 21, then x² + y² equals:","options":["42","58","79","100"],"correct":1,"explain":"x² + y² = (x + y)² − 2xy = 100 − 42 = 58."},{"q":"A can finish a job in 10 days and B in 15 days. Working together, they finish it in:","options":["5 days","6 days","8 days","12.5 days"],"correct":1,"explain":"Combined rate = 1/10 + 1/15 = 1/6 per day."},{"q":"Two numbers are in the ratio 3 : 5 and their sum is 40. The larger number is:","options":["15","20","25","30"],"correct":2,"explain":"Each part = 40 ÷ 8 = 5, so the larger is 5 × 5 = 25."},{"q":"An article bought for ₹800 is sold for ₹920. The profit percentage is:","options":["12%","15%","18%","20%"],"correct":1,"explain":"Profit = 120; 120 ÷ 800 × 100 = 15%."},{"q":"How many positive factors does 36 have?","options":["6","8","9","12"],"correct":2,"explain":"36 = 2² × 3², so factors = (2 + 1)(2 + 1) = 9."},{"q":"Find the next term: 2, 6, 12, 20, 30, ?","options":["38","40","42","44"],"correct":2,"explain":"Terms are n(n + 1): 1·2, 2·3, 3·4, 4·5, 5·6, so the next is 6·7 = 42."},{"q":"The compound interest on ₹1,000 at 10% per annum for 2 years is:","options":["₹200","₹205","₹210","₹220"],"correct":2,"explain":"Amount = 1000 × 1.1² = 1210; CI = 1210 − 1000 = ₹210."},{"q":"A is taller than B, and B is taller than C. Who is the shortest?","options":["A","B","C","Cannot be determined"],"correct":2,"explain":"A > B > C, so C is the shortest."},{"q":"Choose the antonym of \"benevolent\":","options":["Kind","Malevolent","Generous","Gentle"],"correct":1,"explain":"Benevolent means well-meaning; malevolent means wishing harm."},{"q":"Choose the correctly spelt word:","options":["Accomodate","Acommodate","Accommodate","Acomodate"],"correct":2,"explain":"The correct spelling has double c and double m."},{"q":"The value of log₂ 32 is:","options":["4","5","6","16"],"correct":1,"explain":"2⁵ = 32, so log₂ 32 = 5."}],"GATE":[{"q":"The SI unit of electrical resistance is:","options":["Ampere","Ohm","Volt","Watt"],"correct":1,"explain":"Electrical resistance is measured in Ohms (Ω)."},{"q":"Which data structure follows FIFO (First-In-First-Out)?","options":["Stack","Queue","Tree","Graph"],"correct":1,"explain":"A Queue processes elements in the order they were added — First-In-First-Out."},{"q":"Newton's second law relates force to:","options":["Mass and velocity","Mass and acceleration","Only acceleration","Only mass"],"correct":1,"explain":"F = m×a — force equals mass times acceleration."},{"q":"The decimal number 10 in binary is:","options":["1000","1010","1100","1001"],"correct":1,"explain":"10 in decimal = 8+2 = 1010 in binary."},{"q":"The SI unit of power is:","options":["Joule","Newton","Watt","Pascal"],"correct":2,"explain":"Power is measured in Watts (W), equal to one Joule per second."},{"q":"The worst-case time complexity of binary search on a sorted array of n elements is:","options":["O(1)","O(log n)","O(n)","O(n log n)"],"correct":1,"explain":"Each step halves the search range."},{"q":"Which data structure follows the LIFO principle?","options":["Queue","Stack","Array","Heap"],"correct":1,"explain":"Last in, first out: the most recently pushed item is popped first."},{"q":"The binary representation of decimal 13 is:","options":["1011","1101","1110","1001"],"correct":1,"explain":"13 = 8 + 4 + 1 = 1101₂."},{"q":"The number of edges in the complete graph K₅ is:","options":["5","10","15","20"],"correct":1,"explain":"n(n − 1)/2 = 5 × 4 / 2 = 10."},{"q":"The determinant of the matrix [[1, 2], [3, 4]] is:","options":["−2","2","10","−10"],"correct":0,"explain":"ad − bc = 1·4 − 2·3 = −2."},{"q":"The eigenvalues of the matrix [[2, 0], [0, 3]] are:","options":["2 and 3","0 and 5","1 and 6","−2 and −3"],"correct":0,"explain":"For a diagonal matrix the eigenvalues are the diagonal entries."},{"q":"The maximum number of nodes in a binary tree of height 3 (root at height 0) is:","options":["7","8","15","16"],"correct":2,"explain":"2^(h+1) − 1 = 2⁴ − 1 = 15."},{"q":"In Boolean algebra, A + A·B simplifies to:","options":["A","B","A·B","A + B"],"correct":0,"explain":"Absorption law: A + AB = A(1 + B) = A."},{"q":"The worst-case time complexity of bubble sort is:","options":["O(n)","O(n log n)","O(n²)","O(log n)"],"correct":2,"explain":"Up to n(n − 1)/2 comparisons are made on a reverse-sorted input."},{"q":"The value of ∫₀^π sin x dx is:","options":["0","1","2","π"],"correct":2,"explain":"[−cos x] from 0 to π = 1 − (−1) = 2."},{"q":"Two fair dice are thrown. The probability that the sum is 7 is:","options":["1/12","1/6","1/4","7/36"],"correct":1,"explain":"Six of the 36 outcomes sum to 7, so the probability is 6/36 = 1/6."},{"q":"Which OSI layer is mainly responsible for routing packets between networks?","options":["Data link","Network","Transport","Session"],"correct":1,"explain":"The network layer (IP) handles logical addressing and routing."},{"q":"The minimum number of bits needed to represent 256 distinct values is:","options":["6","7","8","9"],"correct":2,"explain":"2⁸ = 256."},{"q":"The derivative of e^(2x) with respect to x is:","options":["e^(2x)","2e^(2x)","2x·e^(2x)","e^(2x)/2"],"correct":1,"explain":"Chain rule: d/dx e^(2x) = e^(2x) · 2."},{"q":"The postfix form of the expression A + B * C is:","options":["AB+C*","ABC*+","A+BC*","+A*BC"],"correct":1,"explain":"Multiplication binds tighter: B*C → BC*, then A + that → ABC*+."}],"MPSC":[{"q":"Who is the head of the Maharashtra state government?","options":["Governor","Chief Minister","Chief Secretary","Speaker"],"correct":1,"explain":"The Chief Minister heads the state government and exercises executive authority; the Governor is the constitutional/nominal head."},{"q":"The Maharashtra Legislative Council is also known as:","options":["Lok Sabha","Vidhan Sabha","Vidhan Parishad","Rajya Sabha"],"correct":2,"explain":"Maharashtra's upper house of the state legislature is called the Vidhan Parishad (Legislative Council)."},{"q":"Which river is known as the 'Ganga of the South' and originates in Maharashtra?","options":["Krishna","Godavari","Tapi","Narmada"],"correct":1,"explain":"The Godavari, originating near Trimbakeshwar (Nashik), is called the Dakshin Ganga (Ganga of the South)."},{"q":"The Panchayati Raj system in India has how many tiers?","options":["2","3","4","5"],"correct":1,"explain":"Panchayati Raj has 3 tiers: Gram Panchayat (village), Panchayat Samiti (block), and Zilla Parishad (district)."},{"q":"Maharashtra was formed as a separate state in which year?","options":["1947","1956","1960","1966"],"correct":2,"explain":"Maharashtra was formed on 1 May 1960 after the bifurcation of the Bombay State."}],"Banking":[{"q":"RBI stands for:","options":["Reserve Bank of India","Regional Bank of India","Rural Bank of India","Registered Bank of India"],"correct":0,"explain":"RBI, the Reserve Bank of India, is the country's central bank."},{"q":"What does 'IFSC' stand for in banking?","options":["Indian Financial System Code","International Financial Service Code","Indian Fund Security Code","Interbank Fund Settlement Code"],"correct":0,"explain":"IFSC (Indian Financial System Code) identifies a specific bank branch for electronic transactions like NEFT/RTGS."},{"q":"Repo rate is the rate at which:","options":["RBI lends to commercial banks","Banks lend to customers","Customers deposit money","Government collects tax"],"correct":0,"explain":"Repo rate is the rate at which RBI lends short-term funds to commercial banks against securities."},{"q":"Which of these is NOT a public sector bank in India?","options":["State Bank of India","Bank of Baroda","HDFC Bank","Punjab National Bank"],"correct":2,"explain":"HDFC Bank is a private sector bank; SBI, Bank of Baroda, and PNB are public sector banks."},{"q":"NEFT stands for:","options":["National Electronic Funds Transfer","National Express Funds Transfer","National Efficient Fund Transaction","Network Electronic Fund Transfer"],"correct":0,"explain":"NEFT (National Electronic Funds Transfer) is a nationwide electronic payment system for fund transfers."}]};

const quizExamChips = document.getElementById('quizExamChips');
const quizArea = document.getElementById('quizArea');
let currentQuizExam = null;
let userAnswers = {};

function renderQuizChips(){
  quizExamChips.innerHTML = '';
  Object.keys(quizBank).forEach(examName=>{
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.style.cursor = 'pointer';
    chip.textContent = examName;
    if(examName === currentQuizExam) chip.style.background = '#FFD500';
    chip.addEventListener('click', ()=>{
      currentQuizExam = examName;
      userAnswers = {};
      renderQuizChips();
      startQuiz(examName);
    });
    quizExamChips.appendChild(chip);
  });
}

function renderQuiz(){
  if(!currentQuizExam){ quizArea.innerHTML = ''; return; }
  const questions = quizBank[currentQuizExam];
  let html = '';
  questions.forEach((qz, qi)=>{
    html += `<div class="card" style="cursor:default; margin-bottom:12px;" data-qidx="${qi}">
      <h3 style="font-size:14.5px;">Q${qi+1}. ${qz.q}</h3>
      <div class="quiz-options" data-qidx="${qi}">`;
    qz.options.forEach((opt, oi)=>{
      html += `<div class="quiz-opt" data-qidx="${qi}" data-oidx="${oi}" style="padding:8px 12px; margin:6px 0; border:1px solid rgba(0,0,0,.25); border-radius:8px; cursor:pointer; font-size:13px;">${String.fromCharCode(65+oi)}. ${opt}</div>`;
    });
    html += `</div><div class="quiz-explain" data-qidx="${qi}" style="display:none; margin-top:8px; padding-top:8px; border-top:1px dashed rgba(0,0,0,.2); font-size:12.5px;"></div></div>`;
  });
  html += `<button id="quizSubmitBtn" style="background:#000; color:#fff; border:none; padding:12px 24px; border-radius:10px; font-size:14px; font-weight:700; cursor:pointer; margin-top:8px;">Submit &amp; See Result</button>
    <div id="quizResult" style="margin-top:14px; font-size:15px; font-weight:700;"></div>`;
  quizArea.innerHTML = html;

  document.querySelectorAll('.quiz-opt').forEach(opt=>{
    opt.addEventListener('click', ()=>{
      const qi = opt.getAttribute('data-qidx');
      document.querySelectorAll(`.quiz-opt[data-qidx="${qi}"]`).forEach(o=>{
        o.style.background = '';
        o.style.fontWeight = '400';
      });
      opt.style.background = '#FFD500';
      opt.style.fontWeight = '700';
      userAnswers[qi] = parseInt(opt.getAttribute('data-oidx'));
      (function(){ const qz = questions[qi], sel = userAnswers[qi];
        document.querySelectorAll('.quiz-opt[data-qidx="'+qi+'"]').forEach(o=>{ const oi = +o.dataset.oidx; o.style.pointerEvents='none';
          if(oi===qz.correct){o.style.background='#C8F7C5';o.style.fontWeight='700';} else if(oi===sel){o.style.background='#FFC5C5';} });
        const ex = document.querySelector('.quiz-explain[data-qidx="'+qi+'"]'); ex.style.display='block';
        ex.innerHTML = (sel===qz.correct ? '\u2705 Correct! ' : '\u274c Incorrect. ') + qz.explain; })();
    });
  });

  document.getElementById('quizSubmitBtn').addEventListener('click', ()=>{
    let score = 0;
    questions.forEach((qz, qi)=>{
      const selected = userAnswers[qi];
      const isCorrect = selected === qz.correct;
      if(isCorrect) score++;
      document.querySelectorAll(`.quiz-opt[data-qidx="${qi}"]`).forEach(o=>{
        const oi = parseInt(o.getAttribute('data-oidx'));
        o.style.pointerEvents = 'none';
        if(oi === qz.correct){
          o.style.background = '#C8F7C5';
          o.style.fontWeight = '700';
        } else if(oi === selected && !isCorrect){
          o.style.background = '#FFC5C5';
        }
      });
      const explainDiv = document.querySelector(`.quiz-explain[data-qidx="${qi}"]`);
      explainDiv.style.display = 'block';
      explainDiv.innerHTML = (isCorrect ? '\u2705 Correct! ' : (selected === undefined ? '\u26a0\ufe0f Not answered. ' : '\u274c Incorrect. ')) + qz.explain;
    });
    document.getElementById('quizResult').textContent = `Your Score: ${score} / ${questions.length}`; window.onQuizDone&&onQuizDone(currentQuizExam,score,questions.length);
    document.getElementById('quizSubmitBtn').style.display = 'none';
  });
}

renderQuizChips();

/* ============ DATA: CAREERS ============ */
const careers = (window.__C&&window.__C.careers)||[
  {stage:'10', name_mr:'पॉलिटेक्निक अभियांत्रिकी (डिप्लोमा)', name_hi:'पॉलिटेक्निक इंजीनियरिंग (डिप्लोमा)', name_en:'Polytechnic Engineering (Diploma)',
   mr:'सिव्हिल, मेकॅनिकल, इलेक्ट्रिकल, IT — ३ वर्षे, नंतर थेट द्वितीय वर्ष अभियांत्रिकी पदवीत प्रवेश शक्य.',
   hi:'सिविल, मैकेनिकल, इलेक्ट्रिकल, IT — 3 वर्ष, बाद में सीधे द्वितीय वर्ष इंजीनियरिंग डिग्री में प्रवेश संभव।',
   en:'Civil, Mechanical, Electrical, IT — 3 years, with lateral entry into 2nd-year engineering degree.'},
  {stage:'10', name_mr:'ITI व्यवसाय अभ्यासक्रम', name_hi:'ITI व्यवसाय पाठ्यक्रम', name_en:'ITI Trade Courses',
   mr:'फिटर, इलेक्ट्रिशियन, वेल्डर इ. — जलद रोजगारक्षम कौशल्य.',
   hi:'फिटर, इलेक्ट्रीशियन, वेल्डर आदि — त्वरित रोजगार योग्य कौशल।',
   en:'Fitter, Electrician, Welder etc. — fast, job-ready technical skills.'},
  {stage:'12', name_mr:'अभियांत्रिकी (B.Tech/B.E.)', name_hi:'इंजीनियरिंग (B.Tech/B.E.)', name_en:'Engineering (B.Tech/B.E.)',
   mr:'CS, IT, मेकॅनिकल, सिव्हिल, इलेक्ट्रॉनिक्स, AI-ML, डेटा सायन्स — उच्च मागणी असलेल्या शाखा.',
   hi:'CS, IT, मैकेनिकल, सिविल, इलेक्ट्रॉनिक्स, AI-ML, डेटा साइंस — उच्च मांग वाली शाखाएं।',
   en:'CS, IT, Mechanical, Civil, Electronics, AI-ML, Data Science — high-demand branches.'},
  {stage:'12', name_mr:'वैद्यकीय व आरोग्य विज्ञान', name_hi:'चिकित्सा व स्वास्थ्य विज्ञान', name_en:'Medical & Health Sciences',
   mr:'MBBS, BDS, BAMS, BHMS, नर्सिंग, फिजिओथेरपी, पॅरामेडिकल.',
   hi:'MBBS, BDS, BAMS, BHMS, नर्सिंग, फिजियोथेरेपी, पैरामेडिकल।',
   en:'MBBS, BDS, BAMS, BHMS, Nursing, Physiotherapy, Paramedical.'},
  {stage:'12', name_mr:'कृषी व संलग्न विज्ञान', name_hi:'कृषि व संबद्ध विज्ञान', name_en:'Agriculture & Allied Sciences',
   mr:'B.Sc. Agri, Horticulture, Forestry, फूड टेक्नॉलॉजी, कृषी अभियांत्रिकी.',
   hi:'B.Sc. Agri, Horticulture, Forestry, फूड टेक्नोलॉजी, कृषि इंजीनियरिंग।',
   en:'B.Sc. Agri, Horticulture, Forestry, Food Technology, Agricultural Engineering.'},
  {stage:'12', name_mr:'व्यवस्थापन व वाणिज्य', name_hi:'प्रबंधन व वाणिज्य', name_en:'Management & Commerce',
   mr:'BBA, B.Com, CA, CS, CMA — फायनान्स व व्यवसाय क्षेत्रातील पाया.',
   hi:'BBA, B.Com, CA, CS, CMA — वित्त व व्यवसाय क्षेत्र की नींव।',
   en:'BBA, B.Com, CA, CS, CMA — foundation for finance & business careers.'},
  {stage:'12', name_mr:'विधी (Law)', name_hi:'विधि (Law)', name_en:'Law',
   mr:'BA LLB / BBA LLB (५ वर्षे) — NLU किंवा राज्यातील लॉ महाविद्यालये.',
   hi:'BA LLB / BBA LLB (5 वर्ष) — NLU या राज्य के लॉ कॉलेज।',
   en:'BA LLB / BBA LLB (5 years) — NLUs or state law colleges.'},
  {stage:'12', name_mr:'डिझाईन व सर्जनशील क्षेत्र', name_hi:'डिज़ाइन व रचनात्मक क्षेत्र', name_en:'Design & Creative Fields',
   mr:'फॅशन, प्रॉडक्ट, UX/UI, अ‍ॅनिमेशन, इंटिरियर डिझाईन.',
   hi:'फैशन, प्रोडक्ट, UX/UI, एनिमेशन, इंटीरियर डिज़ाइन।',
   en:'Fashion, Product, UX/UI, Animation, Interior Design.'},
  {stage:'grad', name_mr:'M.Tech / M.E.', name_hi:'M.Tech / M.E.', name_en:'M.Tech / M.E.',
   mr:'GATE स्कोअरद्वारे IIT/NIT/शासकीय अभियांत्रिकी महाविद्यालयांत प्रवेश; संशोधन व उच्च तांत्रिक करिअरचा पाया.',
   hi:'GATE स्कोर से IIT/NIT/सरकारी इंजीनियरिंग कॉलेज में प्रवेश; शोध व उच्च तकनीकी करियर की नींव।',
   en:'GATE score gets entry to IITs/NITs/govt engg. colleges; foundation for R&D and advanced tech careers.'},
  {stage:'grad', name_mr:'MBA / PGDM', name_hi:'MBA / PGDM', name_en:'MBA / PGDM',
   mr:'मार्केटिंग, फायनान्स, HR, ऑपरेशन्स, अ‍ॅनालिटिक्स — CAT/MAH-CET द्वारे प्रवेश.',
   hi:'मार्केटिंग, फाइनेंस, HR, ऑपरेशन्स, एनालिटिक्स — CAT/MAH-CET द्वारा प्रवेश।',
   en:'Marketing, Finance, HR, Operations, Analytics — entry via CAT/MAH-CET.'},
  {stage:'grad', name_mr:'स्पर्धा परीक्षा (UPSC/MPSC/बँकिंग)', name_hi:'प्रतियोगी परीक्षाएं (UPSC/MPSC/बैंकिंग)', name_en:'Competitive Exams (UPSC/MPSC/Banking)',
   mr:'IAS/IPS, राज्यसेवा, बँक PO/क्लर्क, SSC — स्थिर व प्रतिष्ठेच्या सरकारी करिअरसाठी.',
   hi:'IAS/IPS, राज्यसेवा, बैंक PO/क्लर्क, SSC — स्थिर व प्रतिष्ठित सरकारी करियर हेतु।',
   en:'IAS/IPS, State services, Bank PO/Clerk, SSC — for stable, prestigious government careers.'},
  {stage:'grad', name_mr:'परदेशी पदव्युत्तर शिक्षण (MS/MBA Abroad)', name_hi:'विदेश में स्नातकोत्तर (MS/MBA Abroad)', name_en:'Masters Abroad (MS/MBA)',
   mr:'अमेरिका, UK, जर्मनी, कॅनडा, ऑस्ट्रेलिया — GRE/GMAT + IELTS/TOEFL आवश्यक.',
   hi:'अमेरिका, UK, जर्मनी, कनाडा, ऑस्ट्रेलिया — GRE/GMAT + IELTS/TOEFL आवश्यक।',
   en:'USA, UK, Germany, Canada, Australia — GRE/GMAT + IELTS/TOEFL required.'},
  {stage:'pg', name_mr:'Ph.D. व संशोधन', name_hi:'Ph.D. व शोध', name_en:'Ph.D. & Research',
   mr:'CSIR-NET/GATE/विद्यापीठ प्रवेश परीक्षेद्वारे संशोधन शिष्यवृत्तीसह प्रवेश.',
   hi:'CSIR-NET/GATE/विश्वविद्यालय प्रवेश परीक्षा द्वारा शोध छात्रवृत्ति सहित प्रवेश।',
   en:'Entry with research fellowship via CSIR-NET/GATE/university entrance tests.'},
  {stage:'pg', name_mr:'प्राध्यापक व शैक्षणिक करिअर', name_hi:'प्राध्यापक व शैक्षणिक करियर', name_en:'Academia & Teaching Career',
   mr:'NET/SET पात्रतेसह महाविद्यालय/विद्यापीठात अध्यापन.',
   hi:'NET/SET योग्यता सहित कॉलेज/विश्वविद्यालय में अध्यापन।',
   en:'Teaching at college/university level with NET/SET qualification.'},
  {stage:'pg', name_mr:'उद्योग R&D व शास्त्रज्ञ पदे', name_hi:'उद्योग R&D व वैज्ञानिक पद', name_en:'Industry R&D & Scientist Roles',
   mr:'DRDO, ISRO, BARC, खाजगी R&D प्रयोगशाळांमध्ये संशोधक पदे.',
   hi:'DRDO, ISRO, BARC, निजी R&D प्रयोगशालाओं में शोधकर्ता पद।',
   en:'Researcher roles at DRDO, ISRO, BARC, and private R&D labs.'},
];
const careerFilter = document.getElementById('careerFilter');
const stageLabels = (window.__C&&window.__C.stageLabels)||{all:{mr:'सर्व',hi:'सभी',en:'All'}, '10':{mr:'दहावीनंतर',hi:'दसवीं बाद',en:'After 10th'}, '12':{mr:'बारावीनंतर',hi:'बारहवीं बाद',en:'After 12th'}, grad:{mr:'पदवीनंतर',hi:'स्नातक बाद',en:'After Grad'}, pg:{mr:'पदव्युत्तरनंतर',hi:'PG बाद',en:'After PG'}};
let activeStageFilter='all';
Object.keys(stageLabels).forEach(k=>{
  const chip = document.createElement('div'); chip.className='chip'; chip.style.cursor='pointer';
  if(k==='all') chip.style.background='var(--marigold)';
  chip.innerHTML = `<span lang-block="mr">${stageLabels[k].mr}</span><span lang-block="hi">${stageLabels[k].hi}</span><span lang-block="en">${stageLabels[k].en}</span>`;
  chip.addEventListener('click', ()=>{
    activeStageFilter=k;
    document.querySelectorAll('#careerFilter .chip').forEach(c=>c.style.background='#fff');
    chip.style.background='var(--marigold)';
    renderCareers();
  });
  careerFilter.appendChild(chip);
});
const careersGrid = document.getElementById('careersGrid');
function renderCareers(){
  careersGrid.innerHTML='';
  careers.filter(c=>activeStageFilter==='all'||c.stage===activeStageFilter).forEach(c=>{
    const el = document.createElement('div'); el.className='card';
    el.innerHTML = `<h3><span lang-block="mr">${c.name_mr}</span><span lang-block="hi">${c.name_hi}</span><span lang-block="en">${c.name_en}</span></h3>
      <p><span lang-block="mr">${c.mr}</span><span lang-block="hi">${c.hi}</span><span lang-block="en">${c.en}</span></p>`;
    careersGrid.appendChild(el);
  });
}
renderCareers();

/* ============ DATA: ENGINEERING BRANCHES AFTER CET ============ */
const branches = (window.__C&&window.__C.branches)||[
  {name:'Computer Engineering', mr:'सॉफ्टवेअर, अ‍ॅप्स, अल्गोरिदम — सर्वाधिक मागणी असलेली शाखा.', hi:'सॉफ्टवेयर, ऐप्स, एल्गोरिदम — सबसे अधिक मांग वाली शाखा।', en:'Software, apps, algorithms — the highest-demand branch.'},
  {name:'Information Technology (IT)', mr:'नेटवर्किंग, डेटाबेस, वेब व एंटरप्राइझ सिस्टीम्सवर भर.', hi:'नेटवर्किंग, डेटाबेस, वेब व एंटरप्राइज़ सिस्टम पर फोकस।', en:'Focus on networking, databases, web and enterprise systems.'},
  {name:'Electronics & Telecommunication (ENTC)', mr:'दूरसंचार, एम्बेडेड सिस्टीम्स, सिग्नल प्रोसेसिंग.', hi:'दूरसंचार, एम्बेडेड सिस्टम, सिग्नल प्रोसेसिंग।', en:'Telecom, embedded systems, signal processing.'},
  {name:'Mechanical Engineering', mr:'यंत्रे, उत्पादन, ऑटोमोबाईल व थर्मल सिस्टीम्स.', hi:'मशीनें, उत्पादन, ऑटोमोबाइल व थर्मल सिस्टम।', en:'Machines, manufacturing, automobiles and thermal systems.'},
  {name:'Civil Engineering', mr:'इमारती, रस्ते, पूल — पायाभूत सुविधा उभारणी.', hi:'इमारतें, सड़कें, पुल — बुनियादी ढांचा निर्माण।', en:'Buildings, roads, bridges — infrastructure development.'},
  {name:'Electrical Engineering', mr:'ऊर्जानिर्मिती, पॉवर ग्रीड, विद्युत यंत्रणा.', hi:'ऊर्जा उत्पादन, पावर ग्रिड, विद्युत तंत्र।', en:'Power generation, grids, and electrical systems.'},
  {name:'Chemical Engineering', mr:'रसायन प्रक्रिया उद्योग, रिफायनरी, खत उद्योग.', hi:'रासायनिक प्रक्रिया उद्योग, रिफाइनरी, उर्वरक उद्योग।', en:'Chemical process industries, refineries, fertilizer plants.'},
  {name:'Instrumentation Engineering', mr:'सेन्सर्स, नियंत्रण प्रणाली, प्रक्रिया ऑटोमेशन.', hi:'सेंसर, नियंत्रण प्रणाली, प्रोसेस ऑटोमेशन।', en:'Sensors, control systems, process automation.'},
  {name:'AI & Data Science', mr:'मशीन लर्निंग, बिग डेटा — नवीन व वेगाने वाढणारी शाखा.', hi:'मशीन लर्निंग, बिग डेटा — नई व तेज़ी से बढ़ती शाखा।', en:'Machine learning, big data — a new, fast-growing branch.'},
  {name:'Robotics & Automation', mr:'औद्योगिक रोबोट्स व स्वयंचलित उत्पादन प्रणाली.', hi:'औद्योगिक रोबोट व स्वचालित उत्पादन प्रणाली।', en:'Industrial robots and automated production systems.'},
  {name:'Biomedical Engineering', mr:'वैद्यकीय उपकरणे व आरोग्य तंत्रज्ञान.', hi:'चिकित्सा उपकरण व स्वास्थ्य तकनीक।', en:'Medical devices and healthcare technology.'},
  {name:'Automobile Engineering', mr:'वाहन डिझाईन, EV तंत्रज्ञान, उत्पादन.', hi:'वाहन डिज़ाइन, EV तकनीक, उत्पादन।', en:'Vehicle design, EV technology, manufacturing.'},
  {name:'Production/Industrial Engineering', mr:'उत्पादन प्रक्रिया व औद्योगिक व्यवस्थापन अनुकूलन.', hi:'उत्पादन प्रक्रिया व औद्योगिक प्रबंधन अनुकूलन।', en:'Optimising manufacturing processes and industrial management.'},
  {name:'Textile Engineering', mr:'कापड निर्मिती व वस्त्रोद्योग तंत्रज्ञान.', hi:'कपड़ा निर्माण व वस्त्र उद्योग तकनीक।', en:'Fabric manufacturing and textile industry technology.'},
  {name:'Mining Engineering', mr:'खाणकाम, भूगर्भ संसाधन उत्खनन.', hi:'खनन, भूगर्भीय संसाधन उत्खनन।', en:'Mining operations and mineral resource extraction.'},
];
const branchesGrid = document.getElementById('branchesGrid');
branches.forEach(b=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${b.name}</h3><p><span lang-block="mr">${b.mr}</span><span lang-block="hi">${b.hi}</span><span lang-block="en">${b.en}</span></p>`;
  branchesGrid.appendChild(c);
});

/* ============ DATA: DEGREE -> JOB MAP ============ */
const degreeJobs = (window.__C&&window.__C.degreeJobs)||[
  {degree:'B.E./B.Tech (Computer/IT)', sector:'IT & Software', mr:'सॉफ्टवेअर डेव्हलपर, फुल-स्टॅक इंजिनिअर — अ‍ॅप्लिकेशन्स व सिस्टीम्स तयार करणे व सांभाळणे.', hi:'सॉफ्टवेयर डेवलपर, फुल-स्टैक इंजीनियर — एप्लिकेशन व सिस्टम बनाना व बनाए रखना।', en:'Software Developer, Full-Stack Engineer — building and maintaining applications and systems.'},
  {degree:'B.E./B.Tech (Mechanical)', sector:'Manufacturing & Automotive', mr:'डिझाईन इंजिनिअर, उत्पादन इंजिनिअर — यंत्रांची रचना व उत्पादन प्रक्रिया सांभाळणे.', hi:'डिज़ाइन इंजीनियर, उत्पादन इंजीनियर — मशीनों की डिज़ाइन व उत्पादन प्रक्रिया संभालना।', en:'Design Engineer, Production Engineer — designing machinery and managing manufacturing processes.'},
  {degree:'B.E./B.Tech (Civil)', sector:'Construction & Infrastructure', mr:'साईट इंजिनिअर, स्ट्रक्चरल डिझाईन इंजिनिअर — बांधकाम प्रकल्पांचे नियोजन व देखरेख.', hi:'साइट इंजीनियर, संरचनात्मक डिज़ाइन इंजीनियर — निर्माण परियोजनाओं की योजना व निगरानी।', en:'Site Engineer, Structural Design Engineer — planning and supervising construction projects.'},
  {degree:'B.E./B.Tech (Electrical)', sector:'Power & Energy', mr:'इलेक्ट्रिकल डिझाईन इंजिनिअर, पॉवर प्लांट इंजिनिअर — ऊर्जा प्रणालींची रचना व देखभाल.', hi:'इलेक्ट्रिकल डिज़ाइन इंजीनियर, पावर प्लांट इंजीनियर — ऊर्जा प्रणालियों की डिज़ाइन व रखरखाव।', en:'Electrical Design Engineer, Power Plant Engineer — designing and maintaining power systems.'},
  {degree:'MBBS', sector:'Healthcare', mr:'वैद्यकीय अधिकारी / डॉक्टर — रुग्ण तपासणी, निदान व उपचार.', hi:'चिकित्सा अधिकारी / डॉक्टर — रोगी जांच, निदान व उपचार।', en:'Medical Officer / Physician — patient examination, diagnosis and treatment.'},
  {degree:'BDS', sector:'Dental Healthcare', mr:'दंतवैद्य — दंत रोगनिदान व उपचार, स्वतःचा दवाखाना.', hi:'दंत चिकित्सक — दंत निदान व उपचार, स्वयं का क्लिनिक।', en:'Dentist — dental diagnosis and treatment, own clinic practice.'},
  {degree:'B.Pharm', sector:'Pharmaceutical', mr:'फार्मासिस्ट, ड्रग रेग्युलेटरी अफेअर्स एक्झिक्युटिव्ह — औषध उत्पादन व वितरण गुणवत्ता.', hi:'फार्मासिस्ट, ड्रग रेगुलेटरी अफेयर्स एक्जीक्यूटिव — दवा उत्पादन व वितरण गुणवत्ता।', en:'Pharmacist, Drug Regulatory Affairs Executive — medicine production and distribution quality.'},
  {degree:'B.Sc Agriculture', sector:'Agriculture & Agribusiness', mr:'कृषी अधिकारी, फार्म मॅनेजर — शेती तंत्रज्ञान सल्ला व व्यवस्थापन.', hi:'कृषि अधिकारी, फार्म मैनेजर — कृषि तकनीक सलाह व प्रबंधन।', en:'Agriculture Officer, Farm Manager — farming technology advisory and management.'},
  {degree:'B.Arch', sector:'Architecture & Urban Planning', mr:'वास्तुविशारद, नगररचनाकार — इमारती व शहरी अवकाशाची रचना.', hi:'वास्तुकार, नगर योजनाकार — इमारतों व शहरी स्थान की डिज़ाइन।', en:'Architect, Urban Planner — designing buildings and urban spaces.'},
  {degree:'LLB', sector:'Legal', mr:'वकील, कायदेशीर सल्लागार — खटले लढणे व करार तपासणी.', hi:'वकील, विधि सलाहकार — मुकदमे लड़ना व अनुबंध जांच।', en:'Advocate, Legal Advisor — litigation and contract review.'},
  {degree:'B.Com', sector:'Finance & Accounting', mr:'अकाउंटंट, टॅक्स कन्सल्टंट — हिशोब व कर सल्ला (CA सोबत अधिक संधी).', hi:'अकाउंटेंट, टैक्स कंसल्टेंट — लेखा व कर सलाह (CA के साथ अधिक अवसर)।', en:'Accountant, Tax Consultant — bookkeeping and tax advisory (more scope with CA).'},
  {degree:'BBA/BMS', sector:'Business & Management', mr:'मॅनेजमेंट ट्रेनी, बिझनेस अ‍ॅनालिस्ट — व्यवसाय कार्यचालनात मदत.', hi:'मैनेजमेंट ट्रेनी, बिज़नेस एनालिस्ट — व्यवसाय संचालन में सहायता।', en:'Management Trainee, Business Analyst — supporting business operations.'},
  {degree:'B.A. (any subject)', sector:'Media, Govt, Education', mr:'कंटेंट रायटर, स्पर्धा परीक्षा उमेदवार, HR एक्झिक्युटिव्ह — शाखेनुसार विविध संधी.', hi:'कंटेंट राइटर, प्रतियोगी परीक्षा उम्मीदवार, HR एक्जीक्यूटिव — विषय अनुसार विविध अवसर।', en:'Content Writer, competitive-exam aspirant, HR Executive — varied paths depending on subject.'},
  {degree:'B.Ed', sector:'Education', mr:'शालेय शिक्षक — प्राथमिक/माध्यमिक स्तरावर अध्यापन.', hi:'स्कूल शिक्षक — प्राथमिक/माध्यमिक स्तर पर अध्यापन।', en:'School Teacher — teaching at primary/secondary level.'},
  {degree:'BFA', sector:'Design & Visual Arts', mr:'ग्राफिक डिझायनर, इलस्ट्रेटर — दृश्यकला व जाहिरात क्षेत्रात संधी.', hi:'ग्राफिक डिज़ाइनर, इलस्ट्रेटर — दृश्य कला व विज्ञापन क्षेत्र में अवसर।', en:'Graphic Designer, Illustrator — opportunities in visual arts and advertising.'},
  {degree:'BHM (Hotel Management)', sector:'Hospitality', mr:'हॉटेल ऑपरेशन्स मॅनेजर, शेफ — हॉटेल व रेस्टॉरंट व्यवस्थापन.', hi:'होटल ऑपरेशंस मैनेजर, शेफ — होटल व रेस्टोरेंट प्रबंधन।', en:'Hotel Operations Manager, Chef — hotel and restaurant management.'},
  {degree:'B.Sc Nursing', sector:'Healthcare', mr:'स्टाफ नर्स — रुग्णालयीन काळजी व रुग्णसेवा.', hi:'स्टाफ नर्स — अस्पताल देखभाल व रोगी सेवा।', en:'Staff Nurse — hospital care and patient service.'},
  {degree:'M.Tech', sector:'Core Industry / R&D', mr:'डिझाईन/R&D इंजिनिअर — उच्च तांत्रिक व संशोधनात्मक भूमिका.', hi:'डिज़ाइन/R&D इंजीनियर — उच्च तकनीकी व शोध भूमिका।', en:'Design/R&D Engineer — advanced technical and research roles.'},
  {degree:'MBA', sector:'Corporate Management', mr:'मार्केटिंग/फायनान्स/HR/ऑपरेशन्स मॅनेजर — कॉर्पोरेट नेतृत्व भूमिका.', hi:'मार्केटिंग/फाइनेंस/HR/ऑपरेशंस मैनेजर — कॉर्पोरेट नेतृत्व भूमिका।', en:'Marketing/Finance/HR/Operations Manager — corporate leadership roles.'},
  {degree:'M.Sc', sector:'Research & Teaching', mr:'रिसर्च असोसिएट, कनिष्ठ प्राध्यापक — संशोधन व अध्यापन.', hi:'रिसर्च एसोसिएट, कनिष्ठ प्राध्यापक — शोध व अध्यापन।', en:'Research Associate, Junior Lecturer — research and teaching.'},
  {degree:'Ph.D.', sector:'Academia & Advanced R&D', mr:'प्राध्यापक, वरिष्ठ शास्त्रज्ञ — उच्च शिक्षण व मूलभूत संशोधन.', hi:'प्राध्यापक, वरिष्ठ वैज्ञानिक — उच्च शिक्षा व मूल शोध।', en:'Professor, Senior Scientist — higher education and fundamental research.'},
  {degree:'CA (Chartered Accountancy)', sector:'Finance & Audit', mr:'ऑडिटर, टॅक्स कन्सल्टंट, भविष्यात CFO — आर्थिक लेखापरीक्षण व सल्ला.', hi:'ऑडिटर, टैक्स कंसल्टेंट, भविष्य में CFO — वित्तीय लेखा परीक्षा व सलाह।', en:'Auditor, Tax Consultant, future CFO track — financial audit and advisory.'},
];
const degreeJobRows = document.getElementById('degreeJobRows');
function renderDegreeJobs(){
  const q = document.getElementById('fDegreeSearch').value.trim().toLowerCase();
  degreeJobRows.innerHTML='';
  degreeJobs.filter(d=>
    q===''||d.degree.toLowerCase().includes(q)||d.sector.toLowerCase().includes(q)||d.en.toLowerCase().includes(q)
  ).forEach(d=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><b>${d.degree}</b></td><td>${d.sector}</td>
      <td><span lang-block="mr">${d.mr}</span><span lang-block="hi">${d.hi}</span><span lang-block="en">${d.en}</span></td>`;
    degreeJobRows.appendChild(tr);
  });
}
document.getElementById('fDegreeSearch').addEventListener('input', renderDegreeJobs);
renderDegreeJobs();

/* ============ DATA: NEW PROFESSIONAL COURSES (GOVT/AUTONOMOUS) ============ */
const newCourses = (window.__C&&window.__C.newCourses)||[
  {name:'B.Tech Artificial Intelligence & Data Science', mr:'अनेक सरकारी/स्वायत्त अभियांत्रिकी महाविद्यालयांत नव्याने सुरू, उच्च मागणी.', hi:'कई सरकारी/स्वायत्त इंजीनियरिंग कॉलेजों में नई शुरुआत, उच्च मांग।', en:'Newly introduced at many government/autonomous engineering colleges — high demand.'},
  {name:'B.Tech Robotics & Automation', mr:'औद्योगिक ऑटोमेशन व स्मार्ट मॅन्युफॅक्चरिंगसाठी.', hi:'औद्योगिक ऑटोमेशन व स्मार्ट मैन्युफैक्चरिंग हेतु।', en:'For industrial automation and smart manufacturing.'},
  {name:'B.Tech Cyber Security', mr:'सायबर सुरक्षा तज्ज्ञांची वाढती गरज लक्षात घेऊन सुरू.', hi:'साइबर सुरक्षा विशेषज्ञों की बढ़ती जरूरत को देखते हुए शुरू।', en:'Launched given the growing need for cybersecurity specialists.'},
  {name:'B.Sc Actuarial Science', mr:'विमा व जोखीम विश्लेषण क्षेत्रातील उच्च वेतनाची संधी.', hi:'बीमा व जोखिम विश्लेषण क्षेत्र में उच्च वेतन का अवसर।', en:'High-paying opportunities in insurance and risk analysis.'},
  {name:'BBA Business Analytics', mr:'डेटा-आधारित व्यवसाय निर्णयक्षमतेवर भर.', hi:'डेटा-आधारित व्यावसायिक निर्णय क्षमता पर फोकस।', en:'Focus on data-driven business decision-making.'},
  {name:'B.Tech Renewable Energy Engineering', mr:'सौर, पवन ऊर्जा क्षेत्रातील वाढत्या संधींसाठी.', hi:'सौर, पवन ऊर्जा क्षेत्र में बढ़ते अवसरों हेतु।', en:'For growing opportunities in solar and wind energy.'},
  {name:'B.Sc/B.Tech Biotechnology', mr:'औषधनिर्माण व जैवसंशोधन क्षेत्रात संधी.', hi:'औषध निर्माण व जैव अनुसंधान क्षेत्र में अवसर।', en:'Opportunities in pharma and biological research.'},
  {name:'B.Tech Food Technology', mr:'अन्न प्रक्रिया उद्योगातील गुणवत्ता व नवोपक्रम भूमिका.', hi:'खाद्य प्रसंस्करण उद्योग में गुणवत्ता व नवाचार भूमिका।', en:'Quality and innovation roles in the food processing industry.'},
  {name:'BA LLB / BBA LLB (Integrated 5-yr)', mr:'बारावीनंतर थेट ५ वर्षांत कायदा पदवी.', hi:'12वीं के बाद सीधे 5 वर्षों में विधि डिग्री।', en:'Direct 5-year law degree straight after 12th.'},
  {name:'B.Voc (Vocational Degrees)', mr:'सरकारी पॉलिटेक्निक/महाविद्यालयांत सॉफ्टवेअर डेव्हलपमेंट, रिटेल मॅनेजमेंट यांसारखे कौशल्याधारित पदवी अभ्यासक्रम.', hi:'सरकारी पॉलिटेक्निक/कॉलेजों में सॉफ्टवेयर डेवलपमेंट, रिटेल मैनेजमेंट जैसे कौशल-आधारित डिग्री पाठ्यक्रम।', en:'Skill-based degree courses like Software Development, Retail Management at govt polytechnics/colleges.'},
  {name:'B.Sc Forensic Science', mr:'गुन्हे अन्वेषण व न्यायवैद्यक प्रयोगशाळांमध्ये संधी.', hi:'अपराध अन्वेषण व फॉरेंसिक प्रयोगशालाओं में अवसर।', en:'Opportunities in crime investigation and forensic labs.'},
  {name:'Marine Engineering (Merchant Navy)', mr:'सरकारी सागरी प्रशिक्षण संस्थांमार्फत — उच्च आंतरराष्ट्रीय वेतन.', hi:'सरकारी समुद्री प्रशिक्षण संस्थानों के माध्यम से — उच्च अंतरराष्ट्रीय वेतन।', en:'Via government maritime training institutes — high international pay.'},
];
const newCoursesGrid = document.getElementById('newCoursesGrid');
newCourses.forEach(c0=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${c0.name}</h3><p><span lang-block="mr">${c0.mr}</span><span lang-block="hi">${c0.hi}</span><span lang-block="en">${c0.en}</span></p>`;
  newCoursesGrid.appendChild(c);
});

/* ============ DATA: STREAM-WISE AFTER 12TH ============ */
const streamData = (window.__C&&window.__C.streamData)||[
  {name:'Arts', mr:'कला शाखा', hi:'कला शाखा',
   opts:[
     {mr:'BA (इतिहास, मानसशास्त्र, समाजशास्त्र, राज्यशास्त्र, अर्थशास्त्र, इंग्रजी)', hi:'BA (इतिहास, मनोविज्ञान, समाजशास्त्र, राजनीति विज्ञान, अर्थशास्त्र, अंग्रेज़ी)', en:'BA (History, Psychology, Sociology, Political Science, Economics, English)'},
     {mr:'पत्रकारिता व जनसंवाद (BJMC)', hi:'पत्रकारिता व जनसंचार (BJMC)', en:'Journalism & Mass Communication (BJMC)'},
     {mr:'ललित कला (BFA)', hi:'ललित कला (BFA)', en:'Fine Arts (BFA)'},
     {mr:'हॉटेल मॅनेजमेंट (BHM)', hi:'होटल प्रबंधन (BHM)', en:'Hotel Management (BHM)'},
     {mr:'फॅशन डिझाईन', hi:'फैशन डिज़ाइन', en:'Fashion Design'},
     {mr:'एकात्मिक कायदा (BA LLB)', hi:'एकीकृत विधि (BA LLB)', en:'Integrated Law (BA LLB)'},
     {mr:'समाजकार्य (BSW)', hi:'समाज कार्य (BSW)', en:'Social Work (BSW)'},
     {mr:'परदेशी भाषा (फ्रेंच, जर्मन, जपानी) — भाषांतरकार/दुभाषी करिअर', hi:'विदेशी भाषा (फ्रेंच, जर्मन, जापानी) — अनुवादक/दुभाषिया करियर', en:'Foreign Languages (French, German, Japanese) — translator/interpreter career'},
   ]},
  {name:'Commerce', mr:'वाणिज्य शाखा', hi:'वाणिज्य शाखा',
   opts:[
     {mr:'B.Com (सर्वसाधारण / अकाउंटिंग व फायनान्स / बँकिंग व इन्शुरन्स)', hi:'B.Com (सामान्य / अकाउंटिंग व फाइनेंस / बैंकिंग व बीमा)', en:'B.Com (General / Accounting & Finance / Banking & Insurance)'},
     {mr:'BBA / BMS', hi:'BBA / BMS', en:'BBA / BMS'},
     {mr:'CA / CS / CMA — व्यावसायिक अभ्यासक्रम', hi:'CA / CS / CMA — व्यावसायिक पाठ्यक्रम', en:'CA / CS / CMA — professional courses'},
     {mr:'अ‍ॅक्च्युरिअल सायन्स', hi:'एक्चुरियल साइंस', en:'Actuarial Science'},
     {mr:'BBA LLB', hi:'BBA LLB', en:'BBA LLB'},
     {mr:'अर्थशास्त्र (Economics Honours)', hi:'अर्थशास्त्र (Economics Honours)', en:'Economics Honours'},
     {mr:'बिझनेस/डेटा अ‍ॅनालिटिक्स', hi:'बिज़नेस/डेटा एनालिटिक्स', en:'Business/Data Analytics'},
     {mr:'डिजिटल मार्केटिंग', hi:'डिजिटल मार्केटिंग', en:'Digital Marketing'},
   ]},
  {name:'Science (PCM)', mr:'विज्ञान शाखा (PCM)', hi:'विज्ञान शाखा (PCM)',
   opts:[
     {mr:'अभियांत्रिकी (सर्व शाखा)', hi:'इंजीनियरिंग (सभी शाखाएं)', en:'Engineering (all branches)'},
     {mr:'वास्तुकला (B.Arch)', hi:'वास्तुकला (B.Arch)', en:'Architecture (B.Arch)'},
     {mr:'मर्चंट नेव्ही / सागरी अभियांत्रिकी', hi:'मर्चेंट नेवी / समुद्री इंजीनियरिंग', en:'Merchant Navy / Marine Engineering'},
     {mr:'संरक्षण दल (NDA)', hi:'रक्षा सेवाएं (NDA)', en:'Defence Forces (NDA)'},
     {mr:'विमान वाहतूक — पायलट प्रशिक्षण (CPL)', hi:'विमानन — पायलट प्रशिक्षण (CPL)', en:'Aviation — Pilot training (CPL)'},
     {mr:'डेटा सायन्स / सांख्यिकी (B.Sc)', hi:'डेटा साइंस / सांख्यिकी (B.Sc)', en:'Data Science / Statistics (B.Sc)'},
   ]},
  {name:'Science (PCB)', mr:'विज्ञान शाखा (PCB)', hi:'विज्ञान शाखा (PCB)',
   opts:[
     {mr:'वैद्यकीय (MBBS/BDS/BAMS/BHMS)', hi:'चिकित्सा (MBBS/BDS/BAMS/BHMS)', en:'Medical (MBBS/BDS/BAMS/BHMS)'},
     {mr:'नर्सिंग (B.Sc Nursing)', hi:'नर्सिंग (B.Sc Nursing)', en:'Nursing (B.Sc Nursing)'},
     {mr:'औषधनिर्माणशास्त्र (B.Pharm)', hi:'फार्मेसी (B.Pharm)', en:'Pharmacy (B.Pharm)'},
     {mr:'जैवतंत्रज्ञान (Biotechnology)', hi:'जैव प्रौद्योगिकी (Biotechnology)', en:'Biotechnology'},
     {mr:'कृषी विज्ञान', hi:'कृषि विज्ञान', en:'Agricultural Science'},
     {mr:'न्यायवैद्यक शास्त्र (Forensic Science)', hi:'फॉरेंसिक विज्ञान', en:'Forensic Science'},
     {mr:'पशुवैद्यकशास्त्र (B.V.Sc)', hi:'पशु चिकित्सा विज्ञान (B.V.Sc)', en:'Veterinary Science (B.V.Sc)'},
     {mr:'पॅरामेडिकल (फिजिओथेरपी, रेडिओलॉजी, ऑप्टोमेट्री)', hi:'पैरामेडिकल (फिजियोथेरेपी, रेडियोलॉजी, ऑप्टोमेट्री)', en:'Paramedical (Physiotherapy, Radiology, Optometry)'},
   ]},
];
const streamGrid = document.getElementById('streamGrid');
streamData.forEach(s=>{
  const c = document.createElement('div'); c.className='card';
  const items = s.opts.map(o=>`<li style="margin-bottom:4px;"><span lang-block="mr">${o.mr}</span><span lang-block="hi">${o.hi}</span><span lang-block="en">${o.en}</span></li>`).join('');
  c.innerHTML = `<h3><span lang-block="mr">${s.mr}</span><span lang-block="hi">${s.hi}</span><span lang-block="en">${s.name}</span></h3>
    <ul style="margin:6px 0 0; padding-left:18px; font-size:12.5px; color:var(--ink-soft); line-height:1.5;">${items}</ul>`;
  streamGrid.appendChild(c);
});

/* ============ DATA: CREATIVE INSTITUTES (ACTING / FASHION / MUSIC) ============ */
const creativeInstitutes = (window.__C&&window.__C.creativeInstitutes)||[
  {cat:'🎭', name:'FTII Pune (Film & Television Institute of India)', mr:'सरकारी संस्था — अभिनय पदविका, JET प्रवेश परीक्षा.', hi:'सरकारी संस्थान — अभिनय डिप्लोमा, JET प्रवेश परीक्षा।', en:'Government institute — Acting diploma, entrance via JET.'},
  {cat:'🎭', name:'National School of Drama (NSD), Delhi', mr:'नाट्यकलेतील पदविका — स्वतःची प्रवेश परीक्षा व मुलाखत.', hi:'नाट्यकला में डिप्लोमा — स्वयं की प्रवेश परीक्षा व साक्षात्कार।', en:'Diploma in Dramatic Arts — own entrance test and interview.'},
  {cat:'🎭', name:'Whistling Woods International, Mumbai', mr:'चित्रपट व टीव्हीसाठी अभिनय अभ्यासक्रम — मुलाखत आधारित प्रवेश.', hi:'फिल्म व टीवी हेतु अभिनय पाठ्यक्रम — साक्षात्कार आधारित प्रवेश।', en:'Acting for Film & TV — interview-based admission.'},
  {cat:'🎭', name:'Roshan Taneja School of Acting, Mumbai', mr:'अनुभवी अभिनय प्रशिक्षकांद्वारे व्यावहारिक प्रशिक्षण — ऑडिशन आधारित प्रवेश.', hi:'अनुभवी अभिनय प्रशिक्षकों द्वारा व्यावहारिक प्रशिक्षण — ऑडिशन आधारित प्रवेश।', en:'Practical training by veteran acting coaches — audition-based entry.'},
  {cat:'👗', name:'NIFT (National Institute of Fashion Technology)', mr:'B.Des/M.Des — NIFT प्रवेश परीक्षा (देशभर व मुंबईसह अनेक शाखा).', hi:'B.Des/M.Des — NIFT प्रवेश परीक्षा (देशभर व मुंबई सहित कई शाखाएं)।', en:'B.Des/M.Des — NIFT entrance exam (campuses nationwide incl. Mumbai).'},
  {cat:'👗', name:'Pearl Academy', mr:'फॅशन डिझाईन व मर्चंडायझिंग — स्वतःची प्रवेश परीक्षा.', hi:'फैशन डिज़ाइन व मर्चेंडाइज़िंग — स्वयं की प्रवेश परीक्षा।', en:'Fashion Design & Merchandising — own entrance test.'},
  {cat:'👗', name:"SNDT Women's University, Mumbai", mr:'B.Sc फॅशन व टेक्स्टाईल डिझाईन — विद्यापीठ पदवी अभ्यासक्रम.', hi:'B.Sc फैशन व टेक्सटाइल डिज़ाइन — विश्वविद्यालय डिग्री पाठ्यक्रम।', en:'B.Sc Fashion & Textile Design — a university degree programme.'},
  {cat:'👗', name:'Symbiosis Institute of Design, Pune', mr:'UG/PG डिझाईन अभ्यासक्रम — स्वतःची प्रवेश परीक्षा.', hi:'UG/PG डिज़ाइन पाठ्यक्रम — स्वयं की प्रवेश परीक्षा।', en:'UG/PG design programmes — own entrance test.'},
  {cat:'🎵', name:'Gandharva Mahavidyalaya (Maharashtra centres)', mr:'शास्त्रीय संगीत — संगीत विशारद/अलंकार पदविका, परीक्षा-आधारित श्रेणी.', hi:'शास्त्रीय संगीत — संगीत विशारद/अलंकार डिप्लोमा, परीक्षा-आधारित ग्रेड।', en:'Classical Indian music — Sangeet Visharad/Alankar diplomas, exam-graded levels.'},
  {cat:'🎵', name:'Bhartiya Vidya Bhavan', mr:'संगीत प्रमाणपत्र ते पदवी स्तरापर्यंत अभ्यासक्रम.', hi:'संगीत में प्रमाणपत्र से डिग्री स्तर तक पाठ्यक्रम।', en:'Music courses from certificate up to degree level.'},
  {cat:'🎵', name:'Trinity College London / ABRSM Grades', mr:'पाश्चात्त्य संगीत श्रेणी परीक्षा — मुंबई/पुण्यातील खाजगी केंद्रांमार्फत.', hi:'पाश्चात्य संगीत ग्रेड परीक्षा — मुंबई/पुणे के निजी केंद्रों के माध्यम से।', en:'Western music grade exams — via private centres in Mumbai/Pune.'},
  {cat:'🎵', name:'True School of Music, Mumbai', mr:'आधुनिक/पाश्चात्त्य संगीत निर्मिती — स्वतःची प्रवेश प्रक्रिया.', hi:'आधुनिक/पाश्चात्य संगीत निर्माण — स्वयं की प्रवेश प्रक्रिया।', en:'Contemporary/Western music production — own admission process.'},
];
const creativeGrid = document.getElementById('creativeGrid');
creativeInstitutes.forEach(i=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${i.cat} ${i.name}</h3><p><span lang-block="mr">${i.mr}</span><span lang-block="hi">${i.hi}</span><span lang-block="en">${i.en}</span></p>`;
  creativeGrid.appendChild(c);
});

/* ============ DATA: MBA SPECIALISATIONS ============ */
const mbaSpecs = (window.__C&&window.__C.mbaSpecs)||['Marketing','Finance','Human Resources (HR)','Operations Management','Business Analytics','International Business','Rural Management','Healthcare Management','IT & Systems Management','Supply Chain Management'];
const mbaSpecChips = document.getElementById('mbaSpecChips');
mbaSpecs.forEach(s=>{
  const chip = document.createElement('div'); chip.className='chip'; chip.textContent = s;
  mbaSpecChips.appendChild(chip);
});

/* ============ DATA: PG COURSES, COLLEGES, FEES & ENTRANCE ============ */
const pgCourses = (window.__C&&window.__C.pgCourses)||[
  {course:'MBA / PGDM', exam:'CAT / MAH-CET / XAT / CMAT', duration:'2 years', colleges:'JBIMS Mumbai, SIBM Pune, Welingkar Mumbai, IIM Nagpur', fee:'₹2L - ₹25L (total, varies widely)'},
  {course:'M.Tech', exam:'GATE', duration:'2 years', colleges:'IIT Bombay, VJTI Mumbai, COEP Pune, VNIT Nagpur', fee:'₹50K - ₹2L/yr (govt) · ₹1L - ₹3L/yr (private)'},
  {course:'M.Sc (Physics/Chemistry/Botany/Zoology/CS)', exam:'University CET / Merit', duration:'2 years', colleges:'Fergusson College Pune, Institute of Science Mumbai', fee:'₹10K - ₹1L/yr'},
  {course:'M.Com', exam:'University CET / Merit', duration:'2 years', colleges:'Sydenham College Mumbai, Pune University', fee:'₹10K - ₹50K/yr'},
  {course:'MA (Economics/Psychology/Sociology etc.)', exam:'University CET / Merit', duration:'2 years', colleges:"SNDT Women's University, Savitribai Phule Pune University", fee:'₹10K - ₹40K/yr'},
  {course:'MSW (Social Work)', exam:'TISS-NET / University CET', duration:'2 years', colleges:'TISS Mumbai, Nirmala Niketan Mumbai', fee:'₹1L - ₹3L (total)'},
  {course:'M.Pharm', exam:'GPAT / PG-CET', duration:'2 years', colleges:'ICT Mumbai, Govt. College of Pharmacy Karad', fee:'₹50K - ₹1.5L/yr'},
  {course:'MD / MS', exam:'NEET-PG', duration:'3 years', colleges:'BJ Medical College Pune, GMC Nagpur', fee:'₹50K - ₹1L/yr (govt) · much higher (private)'},
  {course:'LLM', exam:'CLAT-PG / MH-CET Law', duration:'1-2 years', colleges:'ILS Law College Pune, Government Law College Mumbai', fee:'₹20K - ₹1L/yr'},
  {course:'M.Arch', exam:'GATE / CEED', duration:'2 years', colleges:'VJTI Mumbai, Sir J.J. College of Architecture Mumbai', fee:'₹50K - ₹2L/yr'},
];
const pgCourseRows = document.getElementById('pgCourseRows');
pgCourses.forEach(p=>{
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><b>${p.course}</b></td><td>${p.exam}</td><td>${p.duration}</td><td style="font-size:12px;">${p.colleges}</td><td class="mono">${p.fee}</td>`;
  pgCourseRows.appendChild(tr);
});

/* ============ DATA: HOSTEL FACILITY INFO ============ */
const hostelInfo = (window.__C&&window.__C.hostelInfo)||[
  {title:'Government/Autonomous College Hostels', mr:'सर्वसाधारण वार्षिक शुल्क ₹२०,०००-₹४०,०००; मेस स्वतंत्र (साधारण ₹३,०००-₹५,०००/महिना); मुला-मुलींसाठी वेगळे विभाग; मर्यादित जागा — गुणवत्ता व अंतरावर आधारित प्रवेश.',
   hi:'सामान्य वार्षिक शुल्क ₹20,000-₹40,000; मेस अलग (लगभग ₹3,000-₹5,000/माह); लड़के-लड़कियों हेतु अलग विंग; सीमित सीटें — मेरिट व दूरी के आधार पर प्रवेश।',
   en:'Typical annual fee ₹20,000-₹40,000; mess charged separately (~₹3,000-₹5,000/month); separate wings for boys & girls; limited seats — allotted by merit and distance from home.'},
  {title:'Private/Deemed University Hostels', mr:'वार्षिक शुल्क ₹६०,०००-₹१.५ लाख (मेससह); AC/non-AC पर्याय, वाय-फाय, जिम, लॉन्ड्री सुविधा सामान्यतः समाविष्ट.',
   hi:'वार्षिक शुल्क ₹60,000-₹1.5 लाख (मेस सहित); AC/non-AC विकल्प, वाई-फाई, जिम, लॉन्ड्री सुविधा सामान्यतः शामिल।',
   en:'Annual fee ₹60,000-₹1.5L (mess included); AC/non-AC options, Wi-Fi, gym, and laundry usually included.'},
  {title:'Documents Needed for Hostel Admission', mr:'महाविद्यालय प्रवेश पावती, आधार कार्ड, पासपोर्ट फोटो, पालकांचे संमतीपत्र, वैद्यकीय फिटनेस प्रमाणपत्र, स्थानिक हमीदार (काही ठिकाणी).',
   hi:'कॉलेज प्रवेश रसीद, आधार कार्ड, पासपोर्ट फोटो, अभिभावक सहमति पत्र, चिकित्सा फिटनेस प्रमाणपत्र, स्थानीय गारंटर (कुछ जगह)।',
   en:'College admission receipt, Aadhaar card, passport photos, parental consent letter, medical fitness certificate, local guarantor (at some institutes).'},
  {title:'If Hostel Seats Are Full', mr:'बहुतांश महाविद्यालयांजवळ खाजगी वसतिगृहे/PG (Paying Guest) उपलब्ध — साधारण भाडे ₹८,०००-₹१५,०००/महिना (जेवणासह).',
   hi:'अधिकांश कॉलेजों के पास निजी छात्रावास/PG (Paying Guest) उपलब्ध — सामान्य किराया ₹8,000-₹15,000/माह (भोजन सहित)।',
   en:'Private hostels/PG (Paying Guest) accommodations are available near most colleges — typical rent ₹8,000-₹15,000/month (meals included).'},
];
const hostelInfoGrid = document.getElementById('hostelInfoGrid');
hostelInfo.forEach(h=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${h.title}</h3><p><span lang-block="mr">${h.mr}</span><span lang-block="hi">${h.hi}</span><span lang-block="en">${h.en}</span></p>`;
  hostelInfoGrid.appendChild(c);
});

/* ============ DATA: COLLEGES (sample) ============ */
const colleges = (window.__C&&window.__C.colleges)||[
  {name:'COEP Technological University, Pune', type:'gov', field:'Engineering', univ:'State University (autonomous status)', cutoff:'99.5+ %ile (Open, CS)', fee:'₹1.1L', hostel:'Yes', placement:'₹9-12L',
   cat3:{open:['99.5','99.4','99.3'],obc:['99.1','99.0','98.8'],sc:['96.5','96.1','95.6'],st:['92.0','91.2','90.5'],ews:['99.0','98.8','98.5']}, programs:"B.Tech: Computer (intake 120), IT (60), Mechanical (120), Civil (120), Electrical (60), ENTC (60) · M.Tech: CSE (18), Structural Engg (18), Machine Design (18), VLSI (18) · Ph.D. across all departments", curriculum:"Choice-based credit system with industry electives; 6-month capstone project in final year; strong tie-ups for internships.", activities:"Technovanza tech fest, NCC/NSS units, robotics & coding clubs, inter-collegiate sports, industry-mentored startup incubation cell."},
  {name:'VJTI, Mumbai', type:'gov', field:'Engineering', univ:'Autonomous, affiliated to Mumbai Univ. norms', cutoff:'99.3+ %ile (Open, CS)', fee:'₹1.2L', hostel:'Yes', placement:'₹10-14L',
   cat3:{open:['99.3','99.2','99.0'],obc:['98.8','98.5','98.2'],sc:['96.0','95.5','95.0'],st:['91.0','90.0','89.2'],ews:['98.7','98.4','98.0']}, programs:"B.Tech: Computer (120), IT (60), Mechanical (120), Civil (60), Electrical (60) · M.Tech: CSE (18), Electronics (18), Structural (18), Production (18)", curriculum:"Autonomous curriculum revised every 2 years with industry input; mandatory internship; open electives across departments.", activities:"Technovation fest, VJTI Robotics Club, ACM/IEEE student chapters, NSS, cultural fest Wildfire, placement cell workshops."},
  {name:'Walchand College of Engineering, Sangli', type:'auto', field:'Engineering', univ:'Autonomous (Shivaji Univ. linked)', cutoff:'98+ %ile (Open, CS)', fee:'₹1.0L', hostel:'Yes', placement:'₹7-10L',
   cat3:{open:['98.0','97.6','97.2'],obc:['96.5','95.9','95.3'],sc:['90.0','88.8','87.5'],st:['82.0','80.5','79.0'],ews:['96.0','95.4','94.8']}, programs:"B.Tech: Computer (120), Mechanical (120), Civil (120), Electrical (60), ENTC (60) · M.Tech: CSE (18), Mechanical Design (18), Structural (18)", curriculum:"Shivaji University-linked syllabus with autonomous flexibility in electives; industry-sponsored projects in final year.", activities:"Technical fest Vishwotsav, NCC, NSS, sports complex, coding & robotics clubs, alumni mentorship programme."},
  {name:'PICT, Pune', type:'auto', field:'Engineering', univ:'Autonomous (SPPU linked)', cutoff:'98.5+ %ile (Open, CS)', fee:'₹1.3L', hostel:'Limited', placement:'₹8-11L',
   cat3:{open:['98.5','98.2','97.9'],obc:['97.2','96.8','96.3'],sc:['91.5','90.7','90.0'],st:['84.0','82.8','81.5'],ews:['97.0','96.5','96.0']}, programs:"B.E.: Computer (180), IT (120), ENTC (60), Electronics (60) · M.E.: Computer Engg (18), VLSI & Embedded (18)", curriculum:"SPPU-affiliated with autonomous freedom in electives; strong focus on AI/ML, cloud computing, and cybersecurity tracks.", activities:"Technical fest Advitiya, ACM/GDSC student chapters, hackathons, NSS, placement-focused skill bootcamps."},
  {name:'Government Medical College, Nagpur', type:'gov', field:'Medical', univ:'MUHS, Nashik', cutoff:'NEET AIR ~15,000 (Open)', fee:'₹0.9L', hostel:'Yes', placement:'—',
   cat3:{open:['AIR ~15,000','AIR ~14,200','AIR ~13,800'],obc:['AIR ~28,000','AIR ~26,500','AIR ~25,000'],sc:['AIR ~85,000','AIR ~80,000','AIR ~76,000'],st:['AIR ~1,20,000','AIR ~1,12,000','AIR ~1,05,000'],ews:['AIR ~22,000','AIR ~21,000','AIR ~20,000']}, programs:"MBBS (intake 200) · MD/MS in General Medicine, Surgery, Pediatrics, Gynaecology, Orthopaedics, Radiology & more (varies by department, 2-6 seats each) · Diploma courses (DGO, DCH etc.)", curriculum:"MUHS-prescribed curriculum with CBME (Competency Based Medical Education) framework, clinical rotations from 3rd year, compulsory rural internship.", activities:"Medical fest, NSS medical camps, sports, cultural events, student research forums, hospital-based community health programmes."},
  {name:'BJ Medical College, Pune', type:'gov', field:'Medical', univ:'MUHS, Nashik', cutoff:'NEET AIR ~8,000 (Open)', fee:'₹0.9L', hostel:'Yes', placement:'—',
   cat3:{open:['AIR ~8,000','AIR ~7,600','AIR ~7,200'],obc:['AIR ~16,000','AIR ~15,200','AIR ~14,500'],sc:['AIR ~55,000','AIR ~52,000','AIR ~49,000'],st:['AIR ~80,000','AIR ~75,000','AIR ~71,000'],ews:['AIR ~12,000','AIR ~11,400','AIR ~10,900']}, programs:"MBBS (intake 200) · MD/MS across major clinical departments (2-8 seats each) · Super-speciality DM/MCh in select departments", curriculum:"MUHS CBME curriculum; attached to Sassoon General Hospital for extensive clinical exposure from early years.", activities:"Annual medical fest, NSS health camps, research symposiums, sports meets, student clubs for various specialities."},
  {name:'Mahatma Phule Krishi Vidyapeeth, Rahuri', type:'agri', field:'Agriculture', univ:'MPKV (State Agri University)', cutoff:'MHT-CET ~85 %ile', fee:'₹0.7L', hostel:'Yes', placement:'₹4-6L',
   cat3:{open:['85','84','82'],obc:['78','76','74'],sc:['62','60','58'],st:['50','48','46'],ews:['80','78','76']}, programs:"B.Sc. Agriculture (intake 120), Horticulture (60) · M.Sc. Agronomy, Plant Breeding, Soil Science, Entomology (10-15 seats each) · Ph.D. in select departments", curriculum:"ICAR-aligned curriculum with compulsory Rural Agricultural Work Experience (RAWE) and hands-on farm training.", activities:"Krishi Mela (agri-fest), NSS rural camps, farm demonstration visits, agri-startup cell, sports & cultural events."},
  {name:'Dr. PDKV, Akola', type:'agri', field:'Agriculture', univ:'PDKV (State Agri University)', cutoff:'MHT-CET ~80 %ile', fee:'₹0.7L', hostel:'Yes', placement:'₹4-6L',
   cat3:{open:['80','78','76'],obc:['72','70','68'],sc:['58','56','54'],st:['45','43','41'],ews:['75','73','71']}, programs:"B.Sc. Agriculture (intake 120) · M.Sc. Agronomy, Entomology, Plant Pathology (10-12 seats each) · Ph.D. in select departments", curriculum:"ICAR-pattern curriculum with RAWE, farm attachment training, and seed-technology practicals.", activities:"Agri-fest, NSS, Krishi Vigyan Kendra outreach, sports, cultural programmes, student agri-clubs."},
  {name:'Symbiosis Institute of Technology, Pune', type:'pvt', field:'Engineering', univ:'Symbiosis International (Deemed Univ.)', cutoff:'SET score based', fee:'₹3.5L', hostel:'Yes', placement:'₹6-9L',
   cat3:{open:['SET top ~15%ile','SET top ~16%ile','SET top ~17%ile'],obc:['Institute merit list','Institute merit list','Institute merit list'],sc:['Institute merit list','Institute merit list','Institute merit list'],st:['Institute merit list','Institute merit list','Institute merit list'],ews:['Institute merit list','Institute merit list','Institute merit list']}, programs:"B.Tech: Computer (120), AI & Data Science (60), Civil (60), Mechanical (60), Electronics & Telecom (60) · M.Tech: select specialisations (18-30 seats)", curriculum:"Outcome-based curriculum with mandatory internships, industry-integrated capstone projects, and international exchange options.", activities:"Symbiosis Sports Fest, cultural fest Basanti, NCC, entrepreneurship cell, international student exchange programmes."},
  {name:'MIT World Peace University, Pune', type:'pvt', field:'Engineering', univ:'Deemed-to-be University', cutoff:'MIT-WPU CET based', fee:'₹2.8L', hostel:'Yes', placement:'₹5-8L',
   cat3:{open:['Institute CET merit','Institute CET merit','Institute CET merit'],obc:['Institute CET merit','Institute CET merit','Institute CET merit'],sc:['Institute CET merit','Institute CET merit','Institute CET merit'],st:['Institute CET merit','Institute CET merit','Institute CET merit'],ews:['Institute CET merit','Institute CET merit','Institute CET merit']}, programs:"B.Tech: Computer (180), AI & ML (120), Mechanical (60), Civil (60), Electronics (60) · M.Tech: select specialisations (30-60 seats) · MBA, B.Des, LLB also offered", curriculum:"Industry 4.0-aligned curriculum, mandatory minor specialisation tracks, semester-long internship option in final year.", activities:"MIT-WPU Sports & Cultural Fest, NCC/NSS, 50+ student clubs, incubation centre, Model United Nations chapter."},
  {name:'Institute of Chemical Technology (ICT), Mumbai', type:'gov', field:'Engineering', univ:'State University (deemed status)', cutoff:'99.4+ %ile (Open)', fee:'₹1.4L', hostel:'Yes', placement:'₹10-13L',
   cat3:{open:['99.4','99.3','99.1'],obc:['98.9','98.6','98.3'],sc:['96.2','95.7','95.2'],st:['90.5','89.5','88.6'],ews:['98.8','98.5','98.1']}, programs:"B.Tech: Chemical Engg (60), Pharmaceutical Sciences (60), Food Engg (30), Oils/Fats/Surfactant Tech (30) · M.Tech/M.Pharm across departments (10-20 seats each) · Ph.D.", curriculum:"State-funded deemed-university curriculum focused heavily on process/chemical industry linkages and mandatory industrial training.", activities:"Chemophilia tech fest, NSS, industry visits, research symposiums, strong alumni network in chemical/pharma sector."},
  {name:'Sydenham College, Mumbai', type:'gov', field:'Arts/Commerce/Science', univ:'University of Mumbai', cutoff:'~95% (Open, B.Com)', fee:'₹0.2L', hostel:'No', placement:'—',
   cat3:{open:['95%','94.5%','94%'],obc:['91%','90.3%','89.6%'],sc:['80%','78.5%','77%'],st:['70%','68.5%','67%'],ews:['90%','89.2%','88.5%']}, programs:"B.Com (intake 600+), BMS, B.Com (Accounting & Finance), B.Com (Banking & Insurance) · M.Com, MMS (60-120 seats each)", curriculum:"University of Mumbai syllabus, strong focus on commerce fundamentals, CA/CS-aligned electives, case-study based teaching.", activities:"Sydenham Management Festival, NSS, commerce & finance clubs, inter-collegiate debate & quiz competitions, placement cell."},
  {name:'Fergusson College, Pune', type:'auto', field:'Arts/Commerce/Science', univ:'Autonomous (SPPU linked)', cutoff:'~92% (Open, B.Sc)', fee:'₹0.15L', hostel:'Limited', placement:'—',
   cat3:{open:['92%','91.3%','90.6%'],obc:['87%','86.1%','85.2%'],sc:['75%','73.8%','72.5%'],st:['65%','63.6%','62.2%'],ews:['86%','85.1%','84.2%']}, programs:"BA (multiple subjects, intake 600+), B.Sc. (Physics, Chemistry, Botany, Zoology, Computer Science), B.Com · MA/M.Sc. in select departments (30-60 seats)", curriculum:"SPPU-affiliated with autonomous flexibility in electives, strong research culture in sciences, choice-based credit system.", activities:"Ferguson College Gymkhana (100+ years old), NCC/NSS, drama & literary societies, sports teams, alumni association events."},
  {name:'NIT Nagpur (VNIT)', type:'gov', field:'Engineering', univ:'Institute of National Importance', cutoff:'JEE Main ~99.2 %ile (Open, HS)', fee:'₹1.5L', hostel:'Yes', placement:'₹12-18L',
   cat3:{open:['99.2','99.0','98.8'],obc:['98.5','98.1','97.7'],sc:['95.0','94.3','93.6'],st:['88.0','86.8','85.6'],ews:['98.2','97.8','97.3']}, programs:"B.Tech: Computer Science (120), Electronics (60), Mechanical (120), Civil (90), Electrical (60), Metallurgical (30) · M.Tech across all departments (18-30 seats) · Ph.D.", curriculum:"Institute of National Importance curriculum with strong research focus, mandatory summer internship, flexible elective basket.", activities:"Technical fest Vidyut, cultural fest Rhythm, NCC/NSS, robotics & coding clubs, research paper publication support."},
  {name:'Symbiosis Institute of Business Management', type:'pvt', field:'Management', univ:'Symbiosis International (Deemed Univ.)', cutoff:'SNAP score based', fee:'₹9L (2yr)', hostel:'Yes', placement:'₹9-15L',
   cat3:{open:['SNAP top ~2%ile','SNAP top ~2.2%ile','SNAP top ~2.5%ile'],obc:['Institute merit list','Institute merit list','Institute merit list'],sc:['Institute merit list','Institute merit list','Institute merit list'],st:['Institute merit list','Institute merit list','Institute merit list'],ews:['Institute merit list','Institute merit list','Institute merit list']}, programs:"MBA/PGDM in Marketing, Finance, HR, Operations, Business Analytics (intake 180-300 combined across specialisations)", curriculum:"Case-study & industry-project heavy pedagogy, mandatory summer internship, international immersion module option.", activities:"Management fest Wall Street Journey, corporate mentorship programme, sports meet, cultural fest, live industry projects."},
  {name:'College of Engineering, Osmanabad (Govt.)', type:'gov', field:'Engineering', univ:'Dr. BATU, Lonere', cutoff:'MHT-CET ~90 %ile (Open)', fee:'₹0.9L', hostel:'Yes', placement:'₹4-6L',
   cat3:{open:['90','88.5','87'],obc:['82','80.4','78.8'],sc:['65','63.5','62'],st:['52','50.6','49.2'],ews:['85','83.5','82']}, programs:"B.Tech: Computer (60), Mechanical (60), Civil (60), Electrical (60) · Diploma-to-degree lateral entry seats also available", curriculum:"Dr. BATU Lonere-affiliated curriculum, semester pattern with mandatory industrial training in 6th/7th semester.", activities:"Annual technical fest, NSS rural development camps, sports, placement-oriented skill development workshops."},
  {name:'Government College of Pharmacy, Karad', type:'gov', field:'Pharmacy', univ:'Shivaji University', cutoff:'MHT-CET ~90 %ile (Open)', fee:'₹0.6L', hostel:'Yes', placement:'₹4-5L',
   cat3:{open:['90','88.7','87.4'],obc:['83','81.5','80.1'],sc:['66','64.6','63.2'],st:['53','51.6','50.2'],ews:['86','84.6','83.2']}, programs:"B.Pharm (intake 100) · M.Pharm in Pharmaceutics, Pharmacology, Quality Assurance (10-15 seats each)", curriculum:"PCI (Pharmacy Council of India) prescribed curriculum with mandatory hospital & industrial pharmacy internship.", activities:"Pharma fest, NSS health-awareness camps, sports, industry visits to pharmaceutical manufacturing units."},
];
const catLabels = (window.__C&&window.__C.catLabels)||{mr:{open:'खुला',obc:'OBC',sc:'SC',st:'ST',ews:'EWS'}, hi:{open:'सामान्य',obc:'OBC',sc:'SC',st:'ST',ews:'EWS'}, en:{open:'Open',obc:'OBC',sc:'SC',st:'ST',ews:'EWS'}};
const yearLabels = (window.__C&&window.__C.yearLabels)||['2026','2025','2024'];
function collegeRow(c, idx){
  const tr = document.createElement('tr');
  tr.style.cursor='pointer';
  const pillClass = {gov:'gov',auto:'auto',agri:'agri',pvt:'pvt'}[c.type];
  const pillLabel = {gov:'Government',auto:'Autonomous',agri:'Agriculture',pvt:'Private'}[c.type];
  tr.innerHTML = `<td><b>${c.name}</b></td>
    <td><span class="pill ${pillClass}">${pillLabel}</span></td>
    <td>${c.univ}</td>
    <td>${c.field}</td>
    <td class="mono">${c.cutoff} <span style="color:var(--marigold-deep);font-size:11px;">▼</span></td>
    <td class="mono">${c.fee}</td>
    <td>${c.hostel}</td>
    <td class="mono">${c.placement}</td>`;

  const trDetail = document.createElement('tr');
  trDetail.style.display='none';
  trDetail.className='cat-detail-row';
  const catRows = Object.keys(c.cat3).map(k=>
    `<tr>
       <td style="font-weight:700;color:var(--marigold-deep);font-size:11.5px;">
         <span lang-block="mr">${catLabels.mr[k]}</span><span lang-block="hi">${catLabels.hi[k]}</span><span lang-block="en">${catLabels.en[k]}</span>
       </td>
       <td class="mono" style="font-size:12px;">${c.cat3[k][0]}</td>
       <td class="mono" style="font-size:12px;">${c.cat3[k][1]}</td>
       <td class="mono" style="font-size:12px;">${c.cat3[k][2]}</td>
     </tr>`
  ).join('');
  trDetail.innerHTML = `<td colspan="8" style="background:var(--blue-soft);">
    <div style="padding:8px 4px;">
      <div style="font-size:11px;font-weight:700;color:var(--marigold-deep);margin-bottom:4px;">
        <span lang-block="mr">प्रवर्गनिहाय ३ वर्षांचा कट-ऑफ ट्रेंड</span><span lang-block="hi">श्रेणीवार 3 वर्षों का कट-ऑफ ट्रेंड</span><span lang-block="en">3-Year Category-wise Cutoff Trend</span>
      </div>
      <table style="width:100%;max-width:520px;border-collapse:collapse;">
        <thead><tr style="background:transparent;">
          <th style="text-align:left;color:var(--ink-soft);font-size:11px;padding:4px 8px;"><span lang-block="mr">प्रवर्ग</span><span lang-block="hi">श्रेणी</span><span lang-block="en">Category</span></th>
          <th style="text-align:left;color:var(--ink-soft);font-size:11px;padding:4px 8px;">${yearLabels[0]}</th>
          <th style="text-align:left;color:var(--ink-soft);font-size:11px;padding:4px 8px;">${yearLabels[1]}</th>
          <th style="text-align:left;color:var(--ink-soft);font-size:11px;padding:4px 8px;">${yearLabels[2]}</th>
        </tr></thead>
        <tbody>${catRows}</tbody>
      </table>
      ${c.programs ? `
      <div style="margin-top:14px;padding-top:10px;border-top:1px dashed var(--line);">
        <div style="font-size:11px;font-weight:700;color:var(--marigold-deep);margin-bottom:3px;">🎓 <span lang-block="mr">पदवी व पदव्युत्तर अभ्यासक्रम (प्रवेश क्षमतेसह)</span><span lang-block="hi">डिग्री व स्नातकोत्तर पाठ्यक्रम (प्रवेश क्षमता सहित)</span><span lang-block="en">UG & PG Courses (with Intake)</span></div>
        <div style="font-size:12px;color:var(--ink-soft);line-height:1.6;">${c.programs}</div>
      </div>
      <div style="margin-top:10px;">
        <div style="font-size:11px;font-weight:700;color:var(--marigold-deep);margin-bottom:3px;">📘 <span lang-block="mr">अभ्यासक्रम रचना</span><span lang-block="hi">पाठ्यक्रम संरचना</span><span lang-block="en">Curriculum</span></div>
        <div style="font-size:12px;color:var(--ink-soft);line-height:1.6;">${c.curriculum}</div>
      </div>
      <div style="margin-top:10px;">
        <div style="font-size:11px;font-weight:700;color:var(--marigold-deep);margin-bottom:3px;">🎭 <span lang-block="mr">इतर उपक्रम</span><span lang-block="hi">अन्य गतिविधियां</span><span lang-block="en">Other Activities</span></div>
        <div style="font-size:12px;color:var(--ink-soft);line-height:1.6;">${c.activities}</div>
      </div>` : ''}
    </div>
  </td>`;

  tr.addEventListener('click', ()=>{
    trDetail.style.display = trDetail.style.display==='none' ? 'table-row' : 'none';
  });
  return [tr, trDetail];
}
const collegeRows = document.getElementById('collegeRows');
function renderColleges(){
  const type = document.getElementById('fType').value;
  const field = document.getElementById('fField').value;
  const q = document.getElementById('fSearch').value.trim().toLowerCase();
  collegeRows.innerHTML='';
  colleges.filter(c=>
    (type==='all'||c.type===type) &&
    (field==='all'||c.field===field) &&
    (q===''||c.name.toLowerCase().includes(q)||c.univ.toLowerCase().includes(q))
  ).forEach((c,idx)=>{
    const [tr, trDetail] = collegeRow(c, idx);
    collegeRows.appendChild(tr);
    collegeRows.appendChild(trDetail);
  });
}
document.getElementById('fType').addEventListener('change', renderColleges);
document.getElementById('fField').addEventListener('change', renderColleges);
document.getElementById('fSearch').addEventListener('input', renderColleges);
renderColleges();

/* ============ DATA: DEEMED UNIVERSITIES ============ */
const deemedUnis = (window.__C&&window.__C.deemedUnis)||[
  {name:'Symbiosis International (Deemed University)', loc:'Pune, Maharashtra',
   entrance:'SET (Symbiosis Entrance Test) — own test for each programme',
   fee:'₹2.5L – ₹9L / year depending on course',
   mr:'अभियांत्रिकी, कायदा, व्यवस्थापन, कला या शाखांसाठी प्रसिद्ध.', hi:'इंजीनियरिंग, कानून, प्रबंधन, कला शाखाओं हेतु प्रसिद्ध।', en:'Known for Engineering, Law, Management, and Liberal Arts programmes.'},
  {name:'MIT World Peace University', loc:'Pune, Maharashtra',
   entrance:'MIT-WPU CET (own entrance) or MHT-CET/JEE score accepted for some seats',
   fee:'₹2L – ₹4.5L / year',
   mr:'अभियांत्रिकी, डिझाईन, कायदा, व्यवस्थापन अभ्यासक्रम.', hi:'इंजीनियरिंग, डिज़ाइन, कानून, प्रबंधन पाठ्यक्रम।', en:'Engineering, Design, Law, and Management programmes.'},
  {name:'Bharati Vidyapeeth (Deemed University)', loc:'Pune (multiple campuses across Maharashtra)',
   entrance:'BVP CET (own entrance) for most professional courses',
   fee:'₹1.2L – ₹3.5L / year',
   mr:'वैद्यकीय, अभियांत्रिकी, व्यवस्थापन, कायदा — अनेक शहरांत शाखा.', hi:'चिकित्सा, इंजीनियरिंग, प्रबंधन, कानून — कई शहरों में शाखाएं।', en:'Medical, Engineering, Management, Law — branches across multiple cities.'},
  {name:'D. Y. Patil Vidyapeeth', loc:'Pune & Navi Mumbai, Maharashtra',
   entrance:'Own CET for Engineering/Management; NEET for Medical/Dental',
   fee:'₹1.5L – ₹6L / year (Medical significantly higher)',
   mr:'वैद्यकीय, दंतवैद्यक, अभियांत्रिकी, व्यवस्थापनासाठी प्रसिद्ध.', hi:'चिकित्सा, दंत चिकित्सा, इंजीनियरिंग, प्रबंधन हेतु प्रसिद्ध।', en:'Known for Medical, Dental, Engineering, and Management.'},
  {name:'Institute of Chemical Technology (ICT)', loc:'Mumbai, Maharashtra (state-funded, deemed status)',
   entrance:'MHT-CET / JEE Main score',
   fee:'₹1.4L / year (government-subsidised despite deemed status)',
   mr:'रसायन तंत्रज्ञान क्षेत्रात भारतातील अग्रगण्य संस्था.', hi:'रसायन प्रौद्योगिकी क्षेत्र में भारत की अग्रणी संस्था।', en:"India's leading institute for chemical technology."},
  {name:'VIT (Vellore Institute of Technology)', loc:'Vellore & Chennai, Tamil Nadu',
   entrance:'VITEEE (own national-level entrance test)',
   fee:'₹2.2L – ₹2.5L / year',
   mr:'अभियांत्रिकीसाठी देशभरातील विद्यार्थ्यांची पसंती.', hi:'इंजीनियरिंग हेतु देशभर के छात्रों की पसंद।', en:'A popular pan-India choice for Engineering.'},
  {name:'Manipal Academy of Higher Education', loc:'Manipal, Karnataka',
   entrance:'MET (Manipal Entrance Test) — own test',
   fee:'₹3L – ₹6L / year (Medical: significantly higher)',
   mr:'वैद्यकीय, अभियांत्रिकी व आंतरराष्ट्रीय अभ्यासक्रमांसाठी प्रसिद्ध.', hi:'चिकित्सा, इंजीनियरिंग व अंतरराष्ट्रीय पाठ्यक्रमों हेतु प्रसिद्ध।', en:'Known for Medical, Engineering and international programmes.'},
  {name:'BITS Pilani', loc:'Pilani (Rajasthan), Goa, Hyderabad campuses',
   entrance:'BITSAT (own national-level entrance test)',
   fee:'₹2L – ₹2.5L / year',
   mr:'अभियांत्रिकी व विज्ञान क्षेत्रात IIT च्या तोडीचे मानले जाते.', hi:'इंजीनियरिंग व विज्ञान क्षेत्र में IIT के समकक्ष माना जाता है।', en:'Considered on par with IITs for Engineering & Sciences.'},
  {name:'SRM Institute of Science and Technology', loc:'Chennai (Kattankulathur), Tamil Nadu + other campuses',
   entrance:'SRMJEEE (own entrance test)',
   fee:'₹2.5L – ₹4L / year',
   mr:'अभियांत्रिकी, वैद्यकीय व व्यवस्थापन अभ्यासक्रमांसाठी मोठी संस्था.', hi:'इंजीनियरिंग, चिकित्सा व प्रबंधन पाठ्यक्रमों हेतु बड़ी संस्था।', en:'A large institution for Engineering, Medical, and Management.'},
  {name:'Amrita Vishwa Vidyapeetham', loc:'Coimbatore, Amritapuri, Bengaluru & other campuses',
   entrance:'Amrita Entrance Exam – Engineering (AEEE)',
   fee:'₹2L – ₹4.5L / year',
   mr:'अभियांत्रिकी, वैद्यकीय, व्यवस्थापन — संशोधनावर भर.', hi:'इंजीनियरिंग, चिकित्सा, प्रबंधन — शोध पर जोर।', en:'Engineering, Medical, Management — strong research focus.'},
];
const deemedGrid = document.getElementById('deemedGrid');
const deemedLabels = (window.__C&&window.__C.deemedLabels)||{
  loc:{mr:'📍 ठिकाण',hi:'📍 स्थान',en:'📍 Location'},
  entrance:{mr:'📝 प्रवेश आवश्यकता',hi:'📝 प्रवेश आवश्यकता',en:'📝 Admission requirement'},
  fee:{mr:'💰 अंदाजे फी',hi:'💰 अनुमानित फीस',en:'💰 Indicative fee'}
};
deemedUnis.forEach(u=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${u.name}</h3>
    <p><span lang-block="mr">${u.mr}</span><span lang-block="hi">${u.hi}</span><span lang-block="en">${u.en}</span></p>
    <div class="detail" style="display:block;border-top:1px dashed var(--line);margin-top:8px;padding-top:8px;">
      <div><b><span lang-block="mr">${deemedLabels.loc.mr}</span><span lang-block="hi">${deemedLabels.loc.hi}</span><span lang-block="en">${deemedLabels.loc.en}</span>:</b> ${u.loc}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${deemedLabels.entrance.mr}</span><span lang-block="hi">${deemedLabels.entrance.hi}</span><span lang-block="en">${deemedLabels.entrance.en}</span>:</b> ${u.entrance}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${deemedLabels.fee.mr}</span><span lang-block="hi">${deemedLabels.fee.hi}</span><span lang-block="en">${deemedLabels.fee.en}</span>:</b> ${u.fee}</div>
    </div>`;
  deemedGrid.appendChild(c);
});

/* ============ DATA: OPEN / DISTANCE UNIVERSITIES ============ */
const openUnis = (window.__C&&window.__C.openUnis)||[
  {name:'IGNOU — Indira Gandhi National Open University', loc:'New Delhi (National, with regional centres across Maharashtra incl. Mumbai, Pune, Nagpur, Nashik)',
   courses:'BA, B.Com, BSc, BCA, MA, MBA, MSW, Diplomas & Certificates (200+ programmes)',
   eligibility:'10+2 for UG programmes; Bachelor\'s degree for PG programmes',
   docs:'10th & 12th marksheet, graduation certificate (for PG), category certificate (if applicable), photo ID proof, address proof, passport-size photographs',
   phone:'011-2957 2513 / 011-2957 2514 (Student Support Centre) · 011-2957 1000 (general helpline) · 011-2957 1301 / 1528 (admissions)',
   mr:'भारतातील सर्वात मोठे मुक्त विद्यापीठ — जवळपास सर्व विषयांत अभ्यासक्रम.', hi:'भारत का सबसे बड़ा मुक्त विश्वविद्यालय — लगभग सभी विषयों में पाठ्यक्रम।', en:"India's largest open university — courses across almost every subject."},
  {name:'YCMOU — Yashwantrao Chavan Maharashtra Open University', loc:'Nashik, Maharashtra (regional centres in Pune, Nagpur, Kolhapur & more)',
   courses:'BA, B.Com, BSc, Agriculture, Education, Computer Science, Vocational & Skill programmes',
   eligibility:'10+2 for UG programmes; graduation for PG programmes',
   docs:'10th & 12th marksheet, graduation certificate (for PG), domicile/category certificate, photo ID, passport-size photographs',
   phone:'0253-2231714 (HQ Nashik) · 0253-2230459 (toll-free student support, Mon-Sat 10am-1:30pm & 2pm-5:30pm) · Pune RC: 020-24457914 · Nagpur RC: 0712-2273370 · Kolhapur RC: 0231-2607022',
   mr:'महाराष्ट्राचे स्वतःचे राज्यस्तरीय मुक्त विद्यापीठ — प्रादेशिक भाषेत साहित्य उपलब्ध.', hi:'महाराष्ट्र का अपना राज्य-स्तरीय मुक्त विश्वविद्यालय — क्षेत्रीय भाषा में सामग्री उपलब्ध।', en:"Maharashtra's own state-level open university — study material available in the regional language."},
  {name:'Netaji Subhas Open University (NSOU)', loc:'Kolkata, West Bengal (state open university)',
   courses:'BA, B.Com, BSc, Education, Journalism, Computer Applications',
   eligibility:'10+2 for UG; graduation for PG',
   docs:'10th & 12th marksheet, graduation certificate (for PG), category certificate, photo ID, photographs',
   phone:'Check nsou.ac.in official contact page for the current helpline',
   mr:'पूर्व भारतातील एक प्रमुख राज्य मुक्त विद्यापीठ.', hi:'पूर्वी भारत का एक प्रमुख राज्य मुक्त विश्वविद्यालय।', en:'A leading state open university in eastern India.'},
  {name:'Dr. B.R. Ambedkar Open University (BRAOU)', loc:'Hyderabad, Telangana (state open university)',
   courses:'BA, B.Com, BSc, MBA, Education, Computer Science',
   eligibility:'10+2 for UG; graduation for PG',
   docs:'10th & 12th marksheet, graduation certificate (for PG), category certificate, photo ID, photographs',
   phone:'Check braou.ac.in official contact page for the current helpline',
   mr:'भारतातील पहिले मुक्त विद्यापीठ (स्थापना १९८२).', hi:'भारत का पहला मुक्त विश्वविद्यालय (स्थापना 1982)।', en:"India's first open university (established 1982)."},
];
const openUniGrid = document.getElementById('openUniGrid');
const openUniLabels = (window.__C&&window.__C.openUniLabels)||{
  loc:{mr:'📍 ठिकाण',hi:'📍 स्थान',en:'📍 Location'},
  courses:{mr:'📚 अभ्यासक्रम',hi:'📚 पाठ्यक्रम',en:'📚 Courses'},
  eligibility:{mr:'✅ पात्रता',hi:'✅ पात्रता',en:'✅ Eligibility'},
  docs:{mr:'📄 आवश्यक कागदपत्रे',hi:'📄 आवश्यक दस्तावेज़',en:'📄 Documents Required'},
  phone:{mr:'☎️ संपर्क',hi:'☎️ संपर्क',en:'☎️ Contact'}
};
openUnis.forEach(u=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${u.name}</h3>
    <p><span lang-block="mr">${u.mr}</span><span lang-block="hi">${u.hi}</span><span lang-block="en">${u.en}</span></p>
    <div class="detail">
      <div><b><span lang-block="mr">${openUniLabels.loc.mr}</span><span lang-block="hi">${openUniLabels.loc.hi}</span><span lang-block="en">${openUniLabels.loc.en}</span>:</b> ${u.loc}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${openUniLabels.courses.mr}</span><span lang-block="hi">${openUniLabels.courses.hi}</span><span lang-block="en">${openUniLabels.courses.en}</span>:</b> ${u.courses}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${openUniLabels.eligibility.mr}</span><span lang-block="hi">${openUniLabels.eligibility.hi}</span><span lang-block="en">${openUniLabels.eligibility.en}</span>:</b> ${u.eligibility}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${openUniLabels.docs.mr}</span><span lang-block="hi">${openUniLabels.docs.hi}</span><span lang-block="en">${openUniLabels.docs.en}</span>:</b> ${u.docs}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${openUniLabels.phone.mr}</span><span lang-block="hi">${openUniLabels.phone.hi}</span><span lang-block="en">${openUniLabels.phone.en}</span>:</b> ${u.phone}</div>
    </div>`;
  c.addEventListener('click', ()=>c.classList.toggle('open'));
  openUniGrid.appendChild(c);
});

const distanceDocs = (window.__C&&window.__C.distanceDocs)||[
  {mr:'१०वी व १२वी गुणपत्रिका', hi:'10वीं व 12वीं मार्कशीट', en:'10th & 12th Marksheet'},
  {mr:'पदवी प्रमाणपत्र (PG साठी)', hi:'स्नातक प्रमाणपत्र (PG हेतु)', en:'Graduation Certificate (for PG)'},
  {mr:'ओळखपत्र (आधार/पॅन)', hi:'पहचान पत्र (आधार/पैन)', en:'ID Proof (Aadhaar/PAN)'},
  {mr:'पत्ता पुरावा', hi:'पता प्रमाण', en:'Address Proof'},
  {mr:'पासपोर्ट आकाराचे फोटो', hi:'पासपोर्ट साइज़ फोटो', en:'Passport-size Photographs'},
  {mr:'जात/प्रवर्ग प्रमाणपत्र (लागू असल्यास)', hi:'जाति/श्रेणी प्रमाणपत्र (लागू होने पर)', en:'Category Certificate (if applicable)'},
  {mr:'स्थानांतर प्रमाणपत्र (TC)', hi:'स्थानांतरण प्रमाणपत्र (TC)', en:'Transfer Certificate (TC)'},
];
const distanceDocsChips = document.getElementById('distanceDocsChips');
distanceDocs.forEach(d=>{
  const chip = document.createElement('div'); chip.className='chip';
  chip.innerHTML = `<span lang-block="mr">${d.mr}</span><span lang-block="hi">${d.hi}</span><span lang-block="en">${d.en}</span>`;
  distanceDocsChips.appendChild(chip);
});

/* ============ DATA: SCHOLARSHIPS ============ */
const scholarships = (window.__C&&window.__C.scholarships)||[
  {name:'Post-Matric Scholarship (SC/ST/OBC/VJNT)', mr:'शासकीय — SC/ST/OBC/VJNT विद्यार्थ्यांसाठी शिक्षण शुल्क व निर्वाह भत्ता.', hi:'सरकारी — SC/ST/OBC/VJNT छात्रों हेतु शिक्षण शुल्क व निर्वाह भत्ता।', en:'Government — tuition fee & maintenance allowance for SC/ST/OBC/VJNT students.',
   elig:'SC/ST/OBC/VJNT/SBC category; family income below state-notified limit; studying class 11 onward', docs:'Caste certificate, income certificate, previous marksheet, Aadhaar, bank passbook, bonafide certificate'},
  {name:'Rajarshi Chhatrapati Shahu Maharaj Scholarship', mr:'महाराष्ट्र शासन — EBC प्रवर्गातील व्यावसायिक अभ्यासक्रमांच्या विद्यार्थ्यांसाठी शुल्क सवलत.', hi:'महाराष्ट्र सरकार — EBC श्रेणी के व्यावसायिक पाठ्यक्रम छात्रों हेतु शुल्क छूट।', en:'Maharashtra govt — fee concession for EBC-category students in professional courses.',
   elig:'EBC (Economically Backward Class), Maharashtra domicile, professional course admission via CAP', docs:'Income certificate, domicile certificate, CAP allotment letter, Aadhaar, bank passbook'},
  {name:'Central Sector Scheme of Scholarship', mr:'केंद्र सरकार — बारावीत उच्च गुण मिळवलेल्या विद्यार्थ्यांसाठी पदवी शिक्षणासाठी.', hi:'केंद्र सरकार — 12वीं में उच्च अंक प्राप्त छात्रों हेतु स्नातक शिक्षा के लिए।', en:'Central govt — for students with high 12th-marks pursuing graduation.',
   elig:'Top ~80th percentile in 12th board; family income below ₹4.5L/year; pursuing regular UG course', docs:'12th marksheet, income certificate, Aadhaar, bank passbook, college bonafide certificate'},
  {name:'National Means-cum-Merit Scholarship (NMMS)', mr:'आर्थिकदृष्ट्या दुर्बल पण गुणवंत विद्यार्थ्यांसाठी ९वी ते १२वी.', hi:'आर्थिक रूप से कमजोर पर मेधावी छात्रों हेतु 9वीं से 12वीं तक।', en:'For economically weak but meritorious students, classes 9-12.',
   elig:'Studying in govt/aided school, class 8 pass with 55%+, family income below ₹3.5L/year, qualify NMMS exam', docs:'Marksheet, income certificate, Aadhaar, bank passbook, school bonafide certificate'},
  {name:'INSPIRE Scholarship', mr:'विज्ञान शाखेतील गुणवंत विद्यार्थ्यांसाठी — DST, भारत सरकार.', hi:'विज्ञान शाखा के मेधावी छात्रों हेतु — DST, भारत सरकार।', en:'For meritorious Science-stream students — DST, Govt. of India.',
   elig:'Top 1% in 12th board (Science) or top rank in specified exams, pursuing B.Sc/M.Sc', docs:'12th marksheet, admission proof, Aadhaar, bank passbook'},
  {name:'Minority Scholarship Schemes', mr:'अल्पसंख्यांक विद्यार्थ्यांसाठी प्री-मॅट्रिक व पोस्ट-मॅट्रिक शिष्यवृत्ती.', hi:'अल्पसंख्यक छात्रों हेतु प्री-मैट्रिक व पोस्ट-मैट्रिक छात्रवृत्ति।', en:'Pre-matric & post-matric scholarships for minority-community students.',
   elig:'Muslim/Christian/Sikh/Buddhist/Parsi/Jain community, family income below notified limit, min 50% marks', docs:'Minority community/caste certificate, income certificate, marksheet, Aadhaar, bank passbook'},
  {name:'Fulbright-Nehru Fellowship', mr:'आंतरराष्ट्रीय — अमेरिकेतील पदव्युत्तर/संशोधन शिक्षणासाठी.', hi:'अंतरराष्ट्रीय — अमेरिका में स्नातकोत्तर/शोध शिक्षा हेतु।', en:'International — for postgraduate/research study in the USA.',
   elig:"Bachelor's degree with strong academic record, competitive GRE/TOEFL scores, statement of purpose", docs:'Transcripts, LORs, SOP, standardised test scores, passport, resume/CV'},
  {name:'Chevening Scholarship', mr:'आंतरराष्ट्रीय — UK मधील पदव्युत्तर शिक्षणासाठी ब्रिटिश शासनाची शिष्यवृत्ती.', hi:'अंतरराष्ट्रीय — UK में स्नातकोत्तर शिक्षा हेतु ब्रिटिश सरकार की छात्रवृत्ति।', en:"International — UK government scholarship for postgraduate study in the UK.",
   elig:"Bachelor's degree, min 2 years work experience, unconditional offer from a UK university (usually needed before final award)", docs:'Transcripts, work experience proof, references, essays, passport'},
  {name:'DAAD Scholarship', mr:'आंतरराष्ट्रीय — जर्मनीतील पदव्युत्तर/Ph.D. शिक्षणासाठी.', hi:'अंतरराष्ट्रीय — जर्मनी में स्नातकोत्तर/Ph.D. शिक्षा हेतु।', en:"International — for postgraduate/Ph.D. study in Germany.",
   elig:"Bachelor's degree relevant to chosen Master's/Ph.D. programme, strong academics, German/English proficiency as required", docs:'Transcripts, LORs, SOP, language certificate, CV, passport'},
  {name:'Erasmus Mundus', mr:'आंतरराष्ट्रीय — युरोपमधील संयुक्त पदव्युत्तर अभ्यासक्रमांसाठी शिष्यवृत्ती.', hi:'अंतरराष्ट्रीय — यूरोप में संयुक्त स्नातकोत्तर पाठ्यक्रमों हेतु छात्रवृत्ति।', en:"International — for joint Master's programmes across Europe.",
   elig:"Bachelor's degree, admission to an Erasmus Mundus Joint Master programme, English proficiency (IELTS/TOEFL)", docs:'Transcripts, LORs, SOP, language certificate, passport, CV'},
  {name:'Commonwealth Scholarship', mr:'आंतरराष्ट्रीय — राष्ट्रकुल देशांतील पदव्युत्तर/Ph.D. शिक्षणासाठी.', hi:'अंतरराष्ट्रीय — राष्ट्रमंडल देशों में स्नातकोत्तर/Ph.D. शिक्षा हेतु।', en:"International — for postgraduate/Ph.D. study in Commonwealth countries.",
   elig:"Bachelor's degree with first-class or equivalent, citizen of a Commonwealth country, unable to afford study without funding", docs:'Transcripts, LORs, SOP, passport, proof of financial need'},
];
const scholLabels = (window.__C&&window.__C.scholLabels)||{
  elig:{mr:'✅ पात्रता',hi:'✅ पात्रता',en:'✅ Eligibility'},
  docs:{mr:'📄 आवश्यक कागदपत्रे',hi:'📄 आवश्यक दस्तावेज़',en:'📄 Documents Required'}
};
const scholGrid = document.getElementById('scholGrid');
scholarships.forEach(s=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${s.name}</h3><p><span lang-block="mr">${s.mr}</span><span lang-block="hi">${s.hi}</span><span lang-block="en">${s.en}</span></p>
    <div class="detail">
      <div><b><span lang-block="mr">${scholLabels.elig.mr}</span><span lang-block="hi">${scholLabels.elig.hi}</span><span lang-block="en">${scholLabels.elig.en}</span>:</b> ${s.elig}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${scholLabels.docs.mr}</span><span lang-block="hi">${scholLabels.docs.hi}</span><span lang-block="en">${scholLabels.docs.en}</span>:</b> ${s.docs}</div>
    </div>`;
  c.addEventListener('click', ()=>c.classList.toggle('open'));
  scholGrid.appendChild(c);
});

/* ============ DATA: ABROAD ============ */
const abroadFeatures = (window.__C&&window.__C.abroadFeatures)||[
  {t:'🌍', name_mr:'जागतिक मान्यताप्राप्त पदवी', name_hi:'वैश्विक मान्यता प्राप्त डिग्री', name_en:'Globally recognised degree',
   mr:'जगभरातील उद्योगांमध्ये स्वीकारली जाणारी पदवी व नेटवर्क.', hi:'दुनिया भर के उद्योगों में स्वीकृत डिग्री व नेटवर्क।', en:'A degree and network accepted across global industries.'},
  {t:'🔬', name_mr:'संशोधन व निधी संधी', name_hi:'शोध व फंडिंग अवसर', name_en:'Research & funding opportunities',
   mr:'अद्ययावत प्रयोगशाळा, शिष्यवृत्ती व सहाय्यकत्व (TA/RA).', hi:'आधुनिक प्रयोगशालाएं, छात्रवृत्ति व सहायकत्व (TA/RA)।', en:'Advanced labs, scholarships, and TA/RA assistantships.'},
  {t:'💼', name_mr:'उच्च कमाई क्षमता', name_hi:'उच्च कमाई क्षमता', name_en:'Higher earning potential',
   mr:'अनेक देशांमध्ये अभ्यासोत्तर कामाचा व्हिसा (PSW) उपलब्ध.', hi:'कई देशों में अध्ययन के बाद कार्य वीज़ा (PSW) उपलब्ध।', en:'Post-study work visas (PSW) available in many countries.'},
];
const af = document.getElementById('abroadFeatures');
abroadFeatures.forEach(a=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${a.t} <span lang-block="mr">${a.name_mr}</span><span lang-block="hi">${a.name_hi}</span><span lang-block="en">${a.name_en}</span></h3>
   <p><span lang-block="mr">${a.mr}</span><span lang-block="hi">${a.hi}</span><span lang-block="en">${a.en}</span></p>`;
  af.appendChild(c);
});

const abroadExamsData = (window.__C&&window.__C.abroadExamsData)||[
  {name:'IELTS / TOEFL', mr:'इंग्रजी भाषा प्रावीण्य चाचणी — जवळपास सर्व देशांसाठी आवश्यक.', hi:'अंग्रेज़ी भाषा प्रवीणता परीक्षण — लगभग सभी देशों हेतु आवश्यक।', en:'English proficiency test — required for almost all destinations.'},
  {name:'GRE', mr:'अमेरिका व काही युरोपीय देशांतील MS/Ph.D. प्रवेशासाठी.', hi:'अमेरिका व कुछ यूरोपीय देशों में MS/Ph.D. प्रवेश हेतु।', en:'For MS/Ph.D. admission in the USA and some European countries.'},
  {name:'GMAT', mr:'परदेशातील MBA प्रवेशासाठी प्रमाणित चाचणी.', hi:'विदेश में MBA प्रवेश हेतु मानक परीक्षण।', en:'Standard test for MBA admissions abroad.'},
  {name:'SAT', mr:'अमेरिकेतील पदवीपूर्व (UG) प्रवेशासाठी.', hi:'अमेरिका में स्नातक पूर्व (UG) प्रवेश हेतु।', en:'For undergraduate (UG) admission in the USA.'},
];
const ae = document.getElementById('abroadExams');
abroadExamsData.forEach(x=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${x.name}</h3><p><span lang-block="mr">${x.mr}</span><span lang-block="hi">${x.hi}</span><span lang-block="en">${x.en}</span></p>`;
  ae.appendChild(c);
});

const countries = (window.__C&&window.__C.countries)||['USA','UK','Germany','Canada','Australia','Ireland','Singapore','New Zealand','France','Netherlands'];
const ac = document.getElementById('abroadCountries');
countries.forEach(c=>{
  const chip = document.createElement('div'); chip.className='chip'; chip.textContent = c;
  ac.appendChild(chip);
});

/* ============ DATA: FOREIGN UNIVERSITIES & ADMISSION PROCESS ============ */
const foreignUnis = (window.__C&&window.__C.foreignUnis)||[
  {country:'🇺🇸 USA', unis:'MIT, Stanford, Harvard, Arizona State University, Northeastern University',
   process:'1) Shortlist universities & courses → 2) Give GRE/GMAT + TOEFL/IELTS → 3) Prepare SOP, LORs, transcripts → 4) Apply via each university\'s portal (Common App/direct) → 5) Receive I-20 after admit → 6) Apply for F-1 visa',
   mr:'जगातील सर्वोच्च क्रमवारीतील विद्यापीठे — संशोधन व तंत्रज्ञान क्षेत्रात अग्रेसर.', hi:'दुनिया के शीर्ष रैंकिंग वाले विश्वविद्यालय — शोध व तकनीक में अग्रणी।', en:"World's top-ranked universities — leading in research and technology."},
  {country:'🇬🇧 UK', unis:'Oxford, Cambridge, Imperial College London, University of Manchester, University of Edinburgh',
   process:"1) Shortlist via UCAS (UG) or direct (PG) → 2) IELTS/TOEFL score → 3) SOP, LORs, transcripts → 4) Receive Conditional/Unconditional offer → 5) Pay deposit, get CAS letter → 6) Apply for Student visa",
   mr:'एक वर्षाच्या पदव्युत्तर अभ्यासक्रमांसाठी लोकप्रिय — कमी कालावधीत पदवी.', hi:'एक वर्षीय स्नातकोत्तर पाठ्यक्रमों हेतु लोकप्रिय — कम समय में डिग्री।', en:'Popular for one-year Master\'s programmes — a degree in less time.'},
  {country:'🇩🇪 Germany', unis:'TU Munich, RWTH Aachen, Technical University of Berlin, University of Stuttgart',
   process:'1) Choose course & check APS certification requirement → 2) IELTS/TOEFL or German language proof → 3) Apply via uni-assist/university portal → 4) Get admission letter → 5) Show blocked account funds → 6) Apply for National (Type D) student visa',
   mr:'बहुतांश सार्वजनिक विद्यापीठांत नाममात्र शिक्षण शुल्क — अभियांत्रिकीसाठी उत्तम.', hi:'अधिकांश सार्वजनिक विश्वविद्यालयों में मामूली शिक्षण शुल्क — इंजीनियरिंग हेतु उत्तम।', en:'Nominal tuition fees at most public universities — excellent for engineering.'},
  {country:'🇨🇦 Canada', unis:'University of Toronto, University of British Columbia, McGill University, University of Waterloo',
   process:'1) Shortlist university & programme → 2) IELTS/TOEFL score → 3) SOP, LORs, transcripts → 4) Receive Letter of Acceptance (LOA) → 5) Show proof of funds (GIC/bank) → 6) Apply for Study Permit',
   mr:'शिक्षणानंतर काम व स्थायिकतेच्या (PR) संधींसाठी लोकप्रिय.', hi:'शिक्षा के बाद काम व स्थायी निवास (PR) के अवसरों हेतु लोकप्रिय।', en:'Popular for post-study work and permanent residency (PR) pathways.'},
  {country:'🇦🇺 Australia', unis:'University of Melbourne, Australian National University, University of Sydney, Monash University',
   process:'1) Shortlist course via CRICOS-registered institution → 2) IELTS/PTE score → 3) SOP, transcripts → 4) Get Confirmation of Enrolment (CoE) → 5) Show Genuine Temporary Entrant (GTE) statement & funds → 6) Apply for Subclass 500 Student visa',
   mr:'भारतीय विद्यार्थ्यांसाठी लोकप्रिय गंतव्य — काम करत शिकण्याची सोय.', hi:'भारतीय छात्रों हेतु लोकप्रिय गंतव्य — काम करते हुए पढ़ाई की सुविधा।', en:'Popular destination for Indian students — work-while-you-study options.'},
];
const foreignUnisGrid = document.getElementById('foreignUnisGrid');
const foreignLabels = (window.__C&&window.__C.foreignLabels)||{
  unis:{mr:'🏛 उदाहरणादाखल विद्यापीठे',hi:'🏛 उदाहरण विश्वविद्यालय',en:'🏛 Example Universities'},
  process:{mr:'📝 प्रवेश प्रक्रियेचे टप्पे',hi:'📝 प्रवेश प्रक्रिया के चरण',en:'📝 Admission Process Steps'}
};
foreignUnis.forEach(u=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${u.country}</h3>
    <p><span lang-block="mr">${u.mr}</span><span lang-block="hi">${u.hi}</span><span lang-block="en">${u.en}</span></p>
    <div class="detail">
      <div><b><span lang-block="mr">${foreignLabels.unis.mr}</span><span lang-block="hi">${foreignLabels.unis.hi}</span><span lang-block="en">${foreignLabels.unis.en}</span>:</b> ${u.unis}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${foreignLabels.process.mr}</span><span lang-block="hi">${foreignLabels.process.hi}</span><span lang-block="en">${foreignLabels.process.en}</span>:</b> ${u.process}</div>
    </div>`;
  c.addEventListener('click', ()=>c.classList.toggle('open'));
  foreignUnisGrid.appendChild(c);
});

/* ============ DATA: INTERNSHIP & HOSTEL FACILITY BY INSTITUTE ============ */
const internHostel = (window.__C&&window.__C.internHostel)||[
  {name: "Northeastern University", country: "🇺🇸 USA",
   intern: "World-renowned co-op programme (running since 1909, ranked #1 in the US) — paid, full-time work terms of 3-8 months integrated into the degree; 651+ co-op employer partners.",
   hostel: "On-campus residence halls available for undergrads (first-year housing typically guaranteed); students usually arrange their own housing during co-op terms — university offers a co-op housing guide and some intern-housing options."},
  {name: "University of Waterloo", country: "🇨🇦 Canada",
   intern: "World's largest co-op programme — 26,000+ students, 8,000+ employer partners in 70+ countries; students can earn up to CAD $137,000 across their degree through paid work terms.",
   hostel: "100% guaranteed on-campus residence for incoming first-year, transfer, and PhD students; guarantee does not extend automatically to upper-year or co-op terms, when many students rent off-campus nearby."},
  {name: "University of Toronto", country: "🇨🇦 Canada",
   intern: "Professional Experience Year (PEY Co-op) and various faculty-specific internship programmes with paid work terms of 12-16 months.",
   hostel: "On-campus residence guaranteed for most first-year students; limited/competitive for upper years — many students move to off-campus housing after year one."},
  {name: "Arizona State University", country: "🇺🇸 USA",
   intern: "Strong career services with structured internship placement support across most majors; many programmes have internship or applied-project requirements.",
   hostel: "On-campus dorms available and guaranteed for first-year students; various meal plan and suite options."},
  {name: "TU Munich (Technical University of Munich)", country: "🇩🇪 Germany",
   intern: "Strong industry ties with German engineering firms (Siemens, BMW, etc.); many programmes require a compulsory internship (Pflichtpraktikum) before or during study.",
   hostel: "Student dorms are managed by the Studentenwerk (student welfare organisation), not the university directly — demand is high and waitlists are common, so apply early."},
  {name: "Monash University", country: "🇦🇺 Australia",
   intern: "Work-integrated learning (WIL) embedded in many degrees, plus a dedicated careers & employability service connecting students to internships.",
   hostel: "On-campus residential colleges available (separate application/fee from tuition); off-campus share-housing is also common near the Clayton campus."},
];
const internHostelGrid = document.getElementById('internHostelGrid');
const internHostelLabels = (window.__C&&window.__C.internHostelLabels)||{
  intern: {mr: "💼 इंटर्नशिप/को-ऑप सुविधा", hi: "💼 इंटर्नशिप/को-ऑप सुविधा", en: "💼 Internship/Co-op Support"},
  hostel: {mr: "🏠 वसतिगृह सुविधा", hi: "🏠 छात्रावास सुविधा", en: "🏠 Hostel/Accommodation"}
};
internHostel.forEach(x=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${x.name}<span class="tag">${x.country}</span></h3>
    <div class="detail" style="display:block;border-top:none;padding-top:0;">
      <div><b><span lang-block="mr">${internHostelLabels.intern.mr}</span><span lang-block="hi">${internHostelLabels.intern.hi}</span><span lang-block="en">${internHostelLabels.intern.en}</span>:</b> ${x.intern}</div>
      <div style="margin-top:6px;"><b><span lang-block="mr">${internHostelLabels.hostel.mr}</span><span lang-block="hi">${internHostelLabels.hostel.hi}</span><span lang-block="en">${internHostelLabels.hostel.en}</span>:</b> ${x.hostel}</div>
    </div>`;
  internHostelGrid.appendChild(c);
});

/* ============ DATA: VISA TYPES ============ */
const visaData = (window.__C&&window.__C.visaData)||[
  {country:'🇺🇸 USA', type:'F-1 Student Visa', process:'I-20 from university → pay SEVIS fee → DS-160 form → visa interview at US Embassy/Consulate', fee:'~$185 visa fee + $350 SEVIS fee'},
  {country:'🇬🇧 UK', type:'Student Visa (Route)', process:'CAS letter from university → online application → biometrics appointment', fee:'~£490 (main applicant)'},
  {country:'🇩🇪 Germany', type:'National Visa (Type D) — study purpose', process:'Admission letter → blocked account (~€11,904/yr) → apply at German Embassy/Consulate', fee:'~€75-100'},
  {country:'🇨🇦 Canada', type:'Study Permit', process:'Letter of Acceptance → proof of funds (GIC) → biometrics → apply via IRCC portal', fee:'~CAD 150'},
  {country:'🇦🇺 Australia', type:'Subclass 500 (Student Visa)', process:'CoE from institution → GTE statement → health insurance (OSHC) → apply via ImmiAccount', fee:'~AUD 710'},
];
const visaRows = document.getElementById('visaRows');
visaData.forEach(v=>{
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><b>${v.country}</b></td><td>${v.type}</td><td style="font-size:12px;">${v.process}</td><td class="mono">${v.fee}</td>`;
  visaRows.appendChild(tr);
});

/* ============ DATA: EDUCATION LOAN ============ */
const loanData = (window.__C&&window.__C.loanData)||[
  {title:'Eligibility', mr:'भारतीय नागरिक, मान्यताप्राप्त विद्यापीठात प्रवेश निश्चित, सह-अर्जदार (पालक/पालक) आवश्यक.',
   hi:'भारतीय नागरिक, मान्यता प्राप्त विश्वविद्यालय में प्रवेश निश्चित, सह-आवेदक (माता-पिता/अभिभावक) आवश्यक।',
   en:'Indian citizen, confirmed admission at a recognised university, co-applicant (parent/guardian) required.'},
  {title:'Loan Amount & Collateral', mr:'भारतात शिक्षणासाठी ₹७.५ लाखांपर्यंत विनातारण; परदेशी शिक्षणासाठी सामान्यतः ₹७.५ लाखांवर तारण (मालमत्ता/FD) आवश्यक.',
   hi:'भारत में शिक्षा हेतु ₹7.5 लाख तक बिना जमानत; विदेश शिक्षा हेतु सामान्यतः ₹7.5 लाख से ऊपर जमानत (संपत्ति/FD) आवश्यक।',
   en:'Up to ₹7.5L collateral-free for study in India; for study abroad, collateral (property/FD) usually required above ₹7.5L.'},
  {title:'Documents Required', mr:'प्रवेश पत्र, शुल्क रचना, गुणपत्रिका, उत्पन्नाचा दाखला, ओळखपत्र-पत्ता पुरावा, तारण कागदपत्रे (लागू असल्यास), सह-अर्जदाराचे उत्पन्न प्रमाणपत्र.',
   hi:'प्रवेश पत्र, शुल्क संरचना, मार्कशीट, आय प्रमाणपत्र, पहचान-पता प्रमाण, जमानत दस्तावेज़ (लागू होने पर), सह-आवेदक का आय प्रमाणपत्र।',
   en:'Admission letter, fee structure, marksheets, income proof, ID-address proof, collateral documents (if applicable), co-applicant income proof.'},
  {title:'Process', mr:'१) बँकेत/NBFC कडे अर्ज → २) कागदपत्रे सादर करणे → ३) पडताळणी व मंजुरी → ४) मंजुरी पत्र (Sanction Letter) → ५) रक्कम थेट महाविद्यालयाला वितरित.',
   hi:'1) बैंक/NBFC में आवेदन → 2) दस्तावेज़ जमा करना → 3) सत्यापन व मंजूरी → 4) मंजूरी पत्र (Sanction Letter) → 5) राशि सीधे कॉलेज को वितरित।',
   en:'1) Apply at bank/NBFC → 2) Submit documents → 3) Verification & approval → 4) Sanction Letter issued → 5) Amount disbursed directly to the college.'},
  {title:'Where to Apply', mr:'सार्वजनिक बँका (SBI, BOB, PNB — कमी व्याजदर), खाजगी बँका व NBFC (HDFC Credila, Avanse — जलद प्रक्रिया, तारणाशिवायही उपलब्ध).',
   hi:'सार्वजनिक बैंक (SBI, BOB, PNB — कम ब्याज दर), निजी बैंक व NBFC (HDFC Credila, Avanse — तेज़ प्रक्रिया, बिना जमानत भी उपलब्ध)।',
   en:'Public banks (SBI, BOB, PNB — lower interest rates), private banks & NBFCs (HDFC Credila, Avanse — faster processing, collateral-free options too).'},
];
const loanGrid = document.getElementById('loanGrid');
loanData.forEach(l=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${l.title}</h3><p><span lang-block="mr">${l.mr}</span><span lang-block="hi">${l.hi}</span><span lang-block="en">${l.en}</span></p>`;
  loanGrid.appendChild(c);
});

/* ============ HELPER: EXPANDABLE DETAIL CARDS ============ */
function renderDetailCards(containerId, items, fieldDefs){
  const box = document.getElementById(containerId);
  box.innerHTML = '';
  items.forEach(it=>{
    const c = document.createElement('div'); c.className = 'card';
    let detail = '';
    fieldDefs.forEach(f=>{
      if(it[f.key]){
        detail += `<div style="margin-top:4px;"><b><span lang-block="mr">${f.mr}</span><span lang-block="hi">${f.hi}</span><span lang-block="en">${f.en}</span>:</b> ${it[f.key]}</div>`;
      }
    });
    const tagHtml = it.tag ? `<span class="tag">${it.tag}</span>` : '';
    c.innerHTML = `<h3>${it.name}${tagHtml}</h3>
      <p><span lang-block="mr">${it.mr}</span><span lang-block="hi">${it.hi}</span><span lang-block="en">${it.en}</span></p>
      <div class="detail">${detail}</div>`;
    c.addEventListener('click', ()=>c.classList.toggle('open'));
    box.appendChild(c);
  });
}

/* ============ DATA: COMPLETE LOAN DOCUMENTS CHECKLIST ============ */
const loanDocs = (window.__C&&window.__C.loanDocs)||[
  {mr: "प्रवेश पत्र (Admission Letter)", hi: "प्रवेश पत्र (Admission Letter)", en: "Admission Letter"},
  {mr: "शुल्क रचना (Fee Schedule)", hi: "शुल्क संरचना (Fee Schedule)", en: "Fee Schedule / Structure"},
  {mr: "१०वी, १२वी व पदवी गुणपत्रिका", hi: "10वीं, 12वीं व स्नातक मार्कशीट", en: "10th, 12th & Graduation Marksheets"},
  {mr: "ओळखपत्र (आधार / पॅन / पासपोर्ट)", hi: "पहचान पत्र (आधार / पैन / पासपोर्ट)", en: "KYC (Aadhaar / PAN / Passport)"},
  {mr: "सह-अर्जदाराचा उत्पन्न पुरावा (पगार स्लिप / ITR / Form-16)", hi: "सह-आवेदक का आय प्रमाण (सैलरी स्लिप / ITR / Form-16)", en: "Co-applicant Income Proof (salary slips / ITR / Form-16)"},
  {mr: "मागील ६ महिन्यांचे बँक स्टेटमेंट", hi: "पिछले 6 महीनों का बैंक स्टेटमेंट", en: "Last 6 Months Bank Statement"},
  {mr: "तारण कागदपत्रे (मालमत्ता / FD — लागू असल्यास)", hi: "जमानत दस्तावेज़ (संपत्ति / FD — लागू होने पर)", en: "Collateral Documents (property / FD, if applicable)"},
  {mr: "पासपोर्ट आकाराचे फोटो", hi: "पासपोर्ट साइज़ फोटो", en: "Passport-size Photographs"},
  {mr: "जात / उत्पन्न दाखला (सवलत किंवा सबसिडीसाठी)", hi: "जाति / आय प्रमाणपत्र (छूट या सब्सिडी हेतु)", en: "Caste / Income Certificate (for concessions or subsidy)"},
  {mr: "व्हिसा प्रत व GRE/GMAT/IELTS/TOEFL स्कोअर (परदेशी शिक्षणासाठी)", hi: "वीज़ा प्रति व GRE/GMAT/IELTS/TOEFL स्कोर (विदेश शिक्षा हेतु)", en: "Visa Copy & GRE/GMAT/IELTS/TOEFL Score (for study abroad)"},
];
const loanDocsChips = document.getElementById('loanDocsChips');
loanDocs.forEach(d=>{
  const chip = document.createElement('div'); chip.className = 'chip';
  chip.innerHTML = `<span lang-block="mr">${d.mr}</span><span lang-block="hi">${d.hi}</span><span lang-block="en">${d.en}</span>`;
  loanDocsChips.appendChild(chip);
});

/* ============ DATA: WHO PAYS & WHEN ============ */
const repaymentData = (window.__C&&window.__C.repaymentData)||[
  {title: "Who Is Responsible for Repayment",
   mr: "विद्यार्थी हा मुख्य कर्जदार असतो व नोकरी लागल्यावर EMI तोच भरतो. सह-अर्जदार (सामान्यतः पालक) कायदेशीररीत्या तितकाच जबाबदार असतो — विद्यार्थ्याला हप्ता भरता आला नाही तर बँक सह-अर्जदाराकडून वसुली करू शकते. शिक्षण सुरू असताना व्याज साधारणपणे पालक भरतात.",
   hi: "छात्र मुख्य कर्जदार होता है और नौकरी लगने पर EMI वही चुकाता है। सह-आवेदक (सामान्यतः माता-पिता) कानूनी रूप से उतना ही जिम्मेदार होता है — छात्र किश्त न चुका पाए तो बैंक सह-आवेदक से वसूली कर सकता है। पढ़ाई के दौरान ब्याज आमतौर पर माता-पिता चुकाते हैं।",
   en: "The student is the primary borrower and pays the EMIs once employed. The co-applicant (usually a parent) is equally liable in law — if the student defaults, the bank can recover from the co-applicant. During the course, parents usually pay the interest."},
  {title: "Moratorium: When EMI Starts",
   mr: "EMI लगेच सुरू होत नाही. साधारणपणे अभ्यासक्रमाचा कालावधी + ६ ते १२ महिने (किंवा नोकरी लागल्यानंतर ६ महिने — जे आधी असेल ते) हा मोहलत काळ (moratorium) असतो; त्यानंतर EMI सुरू होतो.",
   hi: "EMI तुरंत शुरू नहीं होती। सामान्यतः पाठ्यक्रम की अवधि + 6 से 12 महीने (या नौकरी लगने के 6 महीने बाद — जो पहले हो) मोहलत अवधि (moratorium) होती है; उसके बाद EMI शुरू होती है।",
   en: "EMI does not start immediately. The moratorium is typically the course duration + 6 to 12 months (or 6 months after getting a job, whichever is earlier); EMIs begin after that."},
  {title: "During the Moratorium",
   mr: "या काळात मुद्दल भरावे लागत नाही, पण साधे व्याज (simple interest) जमा होत राहते. ते वेळोवेळी भरल्यास एकूण बोजा कमी राहतो; न भरल्यास ते मुद्दलात जोडले जाते व पुढील प्रत्येक EMI वाढतो.",
   hi: "इस दौरान मूलधन नहीं चुकाना पड़ता, पर साधारण ब्याज (simple interest) जुड़ता रहता है। इसे समय-समय पर चुकाने से कुल बोझ कम रहता है; न चुकाने पर यह मूलधन में जुड़ जाता है और आगे की हर EMI बढ़ जाती है।",
   en: "No principal is due, but simple interest keeps accruing. Paying it as you go keeps the total burden lower; if unpaid, it is usually added to the principal and every later EMI gets bigger."},
  {title: "Repayment Tenure",
   mr: "मोहलत काळानंतर साधारण ५ ते १५ वर्षांत EMI द्वारे परतफेड करावी लागते; कालावधी रकमेवर व बँकेच्या धोरणावर अवलंबून. बहुतांश शिक्षण कर्जांत मुदतपूर्व परतफेडीवर दंड नसतो — मंजुरी पत्रात खात्री करा.",
   hi: "मोहलत अवधि के बाद सामान्यतः 5 से 15 वर्षों में EMI द्वारा चुकौती करनी होती है; अवधि राशि व बैंक नीति पर निर्भर। अधिकांश शिक्षा ऋणों में समय-पूर्व चुकौती पर जुर्माना नहीं होता — मंजूरी पत्र में पुष्टि करें।",
   en: "After the moratorium, the loan is repaid through EMIs over roughly 5 to 15 years, depending on amount and bank policy. Most education loans have no pre-payment penalty — confirm in the sanction letter."},
  {title: "How the Money Is Disbursed",
   mr: "रक्कम विद्यार्थ्याला रोख दिली जात नाही — शिक्षण शुल्क थेट महाविद्यालय/विद्यापीठाला (सेमिस्टर/वर्षनिहाय हप्त्यांत) दिले जाते; राहणीमान खर्चाचा भाग असल्यास तो ठराविक कालावधीने विद्यार्थ्याच्या खात्यात जमा होतो.",
   hi: "राशि छात्र को नकद नहीं दी जाती — शिक्षण शुल्क सीधे कॉलेज/विश्वविद्यालय को (सेमेस्टर/वर्ष अनुसार किश्तों में) दिया जाता है; रहने के खर्च का हिस्सा हो तो वह समय-समय पर छात्र के खाते में जमा होता है।",
   en: "Money is not handed to the student in cash — tuition goes directly to the college or university in semester/year-wise instalments; any living-expense part is credited to the student account periodically."},
];
const repaymentGrid = document.getElementById('repaymentGrid');
repaymentData.forEach(r=>{
  const c = document.createElement('div'); c.className = 'card';
  c.innerHTML = `<h3>${r.title}</h3><p><span lang-block="mr">${r.mr}</span><span lang-block="hi">${r.hi}</span><span lang-block="en">${r.en}</span></p>`;
  repaymentGrid.appendChild(c);
});

/* ============ DATA: INTEREST RATES, SUBSIDIES, TAX ============ */
const interestData = (window.__C&&window.__C.interestData)||[
  {title: "Typical Interest Rates (2026, Indicative)",
   mr: "सार्वजनिक बँका: अंदाजे ८%–११% प्रतिवर्ष; IIT/IIM/NIT सारख्या नामांकित संस्थांसाठीच्या विशेष स्कॉलर योजनांत दर ७%–९% च्या आसपास सुरू होऊ शकतात. खाजगी बँका व NBFC (HDFC Credila, Avanse इ.): अंदाजे ९.५%–१४.५% — तारणाशिवाय कर्जाचे दर वरच्या टोकाला. काही बँका मुलींना थोडी सवलत देतात.",
   hi: "सार्वजनिक बैंक: लगभग 8%–11% प्रति वर्ष; IIT/IIM/NIT जैसे प्रतिष्ठित संस्थानों की विशेष स्कॉलर योजनाओं में दर 7%–9% के आसपास शुरू हो सकती हैं। निजी बैंक व NBFC (HDFC Credila, Avanse आदि): लगभग 9.5%–14.5% — बिना जमानत ऋण की दरें ऊपरी सिरे पर। कुछ बैंक लड़कियों को थोड़ी छूट देते हैं।",
   en: "Public-sector banks: roughly 8%–11% a year; special Scholar schemes for premier institutes (IIT/IIM/NIT etc.) can start near 7%–9%. Private banks and NBFCs (HDFC Credila, Avanse etc.): roughly 9.5%–14.5%, with collateral-free loans at the higher end. Some banks give girl students a small concession."},
  {title: "Floating Rate",
   mr: "बहुतांश शिक्षण कर्जे फ्लोटिंग दराने असतात — बँकेच्या बेंचमार्कनुसार (रेपो दराशी जोडलेले) दर बदलू शकतो; त्यामुळे EMI किंवा कालावधी बदलू शकतो.",
   hi: "अधिकांश शिक्षा ऋण फ्लोटिंग दर पर होते हैं — बैंक के बेंचमार्क (रेपो दर से जुड़े) के अनुसार दर बदल सकता है; इससे EMI या अवधि बदल सकती है।",
   en: "Most education loans carry a floating rate linked to the lender benchmark (repo-linked), so the rate — and your EMI or tenure — can change over time."},
  {title: "Simple Interest During the Course",
   mr: "शिक्षण व मोहलत काळात बँक साधे व्याज आकारते. ते भरत राहिल्यास थकबाकी वाढत नाही; न भरल्यास EMI सुरू होताना ते मुद्दलात जोडले जाते. काही बँका शिक्षण काळात व्याज भरल्यास दरात थोडी सवलत देतात.",
   hi: "पढ़ाई व मोहलत अवधि में बैंक साधारण ब्याज लेता है। इसे चुकाते रहने से बकाया नहीं बढ़ता; न चुकाने पर EMI शुरू होते समय यह मूलधन में जुड़ जाता है। कुछ बैंक पढ़ाई के दौरान ब्याज चुकाने पर दर में थोड़ी छूट देते हैं।",
   en: "The bank charges simple interest during the course and moratorium. Paying it keeps the balance from growing; if unpaid, it is added to the principal when EMIs begin. Some lenders give a small rate concession for servicing interest during the course."},
  {title: "Section 80E Tax Benefit",
   mr: "कलम ८०E अंतर्गत EMI मधील संपूर्ण व्याजाची (कमाल मर्यादा नाही) करपात्र उत्पन्नातून वजावट मिळते — परतफेड सुरू झालेल्या वर्षापासून जास्तीत जास्त ८ वर्षे (किंवा कर्ज फिटेपर्यंत, जे आधी). ही वजावट फक्त जुन्या कर प्रणालीत (old tax regime) मिळते, नवीन प्रणालीत नाही. मुद्दलाची वजावट नाही.",
   hi: "धारा 80E के तहत EMI में चुकाए गए पूरे ब्याज (कोई ऊपरी सीमा नहीं) की कर योग्य आय से कटौती मिलती है — चुकौती शुरू होने के वर्ष से अधिकतम 8 वर्ष (या ऋण चुकने तक, जो पहले हो)। यह कटौती केवल पुरानी कर प्रणाली (old tax regime) में मिलती है, नई प्रणाली में नहीं। मूलधन की कटौती नहीं।",
   en: "Under Section 80E, the full interest portion of EMIs (no upper limit) is deductible from taxable income for up to 8 years from the year repayment begins (or until the loan is cleared, whichever is earlier). Available only under the old tax regime, not the new default regime. Principal repayment is not deductible."},
  {title: "PM-Vidyalaxmi & Interest Subsidy",
   mr: "PM-विद्यालक्ष्मी (२०२४ पासून): नामांकित संस्थांतील प्रवेशासाठी तारण व जामीनदाराशिवाय कर्ज; कुटुंबाचे उत्पन्न ₹८ लाखांपर्यंत असल्यास ₹१० लाखांपर्यंतच्या कर्जावर ३% व्याज अनुदान; ₹७.५ लाखांपर्यंतच्या कर्जावर ७५% सरकारी हमी. अर्ज: pmvidyalaxmi.in. ₹४.५ लाखांपर्यंत उत्पन्नाच्या कुटुंबांना मोहलत काळात अधिक सबसिडी मिळू शकते — सध्याचे नियम पोर्टलवर तपासा.",
   hi: "PM-विद्यालक्ष्मी (2024 से): प्रतिष्ठित संस्थानों में प्रवेश हेतु बिना जमानत व गारंटर के ऋण; परिवार की आय ₹8 लाख तक हो तो ₹10 लाख तक के ऋण पर 3% ब्याज अनुदान; ₹7.5 लाख तक के ऋण पर 75% सरकारी गारंटी। आवेदन: pmvidyalaxmi.in। ₹4.5 लाख तक आय वाले परिवारों को मोहलत अवधि में अधिक सब्सिडी मिल सकती है — वर्तमान नियम पोर्टल पर जांचें।",
   en: "PM-Vidyalaxmi (since 2024): collateral- and guarantor-free loans for admission to top-ranked institutions; 3% interest subvention on loans up to ₹10 lakh for families with income up to ₹8 lakh; 75% government credit guarantee on loans up to ₹7.5 lakh. Apply at pmvidyalaxmi.in. Families with income up to ₹4.5 lakh may get fuller interest subsidy during the moratorium — check current rules on the portal."},
  {title: "Processing Fee & Other Charges",
   mr: "प्रोसेसिंग शुल्क साधारण ०.५%–१.५% + GST (अनेक सार्वजनिक बँका छोट्या कर्जांवर ते माफ/कमी करतात); हप्ता चुकल्यास दंडात्मक व्याज लागू होते.",
   hi: "प्रोसेसिंग शुल्क सामान्यतः 0.5%–1.5% + GST (कई सार्वजनिक बैंक छोटे ऋणों पर इसे माफ/कम करते हैं); किश्त चूकने पर दंडात्मक ब्याज लगता है।",
   en: "Processing fee is typically 0.5%–1.5% + GST (many public banks waive or reduce it for smaller loans); a missed EMI attracts penal charges."},
];
const interestGrid = document.getElementById('interestGrid');
interestData.forEach(i=>{
  const c = document.createElement('div'); c.className = 'card';
  c.innerHTML = `<h3>${i.title}</h3><p><span lang-block="mr">${i.mr}</span><span lang-block="hi">${i.hi}</span><span lang-block="en">${i.en}</span></p>`;
  interestGrid.appendChild(c);
});

/* ============ DATA: GOVT & DEFENCE RECRUITMENT ============ */
const govFieldDefs = (window.__C&&window.__C.govFieldDefs)||[
  {key: "qual", mr: "🎓 पात्रता", hi: "🎓 पात्रता", en: "🎓 Qualification"},
  {key: "age", mr: "🎂 वयोमर्यादा", hi: "🎂 आयु सीमा", en: "🎂 Age Limit"},
  {key: "stages", mr: "📝 निवड प्रक्रिया", hi: "📝 चयन प्रक्रिया", en: "📝 Selection Stages"},
  {key: "site", mr: "🌐 संकेतस्थळ", hi: "🌐 वेबसाइट", en: "🌐 Website"},
  {key: "note", mr: "ℹ️ टीप", hi: "ℹ️ नोट", en: "ℹ️ Note"},
];
const govExams = (window.__C&&window.__C.govExams)||[
  {name: "MPSC Rajyaseva", tag: "Civil Services · State",
   mr: "महाराष्ट्र राज्यसेवेतील उपजिल्हाधिकारी, पोलीस उपअधीक्षक, तहसीलदार इ. गट-अ/ब पदे.",
   hi: "महाराष्ट्र राज्यसेवा के उप-जिलाधिकारी, पुलिस उप-अधीक्षक, तहसीलदार आदि ग्रुप-ए/बी पद।",
   en: "Group A/B posts in Maharashtra state service — Deputy Collector, Dy. SP, Tahsildar and more.",
   qual: "Bachelor's degree in any discipline from a recognised university.",
   age: "19–38 years for open category (relaxation for reserved categories and others as per the notification).",
   stages: "Prelims → Mains (9 papers; Marathi & English are qualifying; no optional subject from 2026) → Interview. See the Practice Test tab for the detailed pattern.",
   site: "mpsc.gov.in"},
  {name: "UPSC Civil Services (IAS / IPS / IFS)", tag: "Civil Services · Central",
   mr: "IAS, IPS, IFS यांसारख्या अखिल भारतीय सेवा व केंद्रीय गट-अ सेवा.",
   hi: "IAS, IPS, IFS जैसी अखिल भारतीय सेवाएं व केंद्रीय ग्रुप-ए सेवाएं।",
   en: "All-India and central Group A services such as IAS, IPS and IFS.",
   qual: "Bachelor's degree in any discipline.",
   age: "21–32 years for General (OBC +3, SC/ST +5). Attempts: 6 for General, 9 for OBC, unlimited up to the age limit for SC/ST.",
   stages: "Prelims (GS Paper I counts; CSAT Paper II is qualifying at 33%) → Mains (9 papers, 1,750 marks) → Interview (275 marks).",
   site: "upsc.gov.in"},
  {name: "SSC CGL", tag: "SSC",
   mr: "केंद्र सरकारची गट-ब/क पदे — आयकर निरीक्षक, सहायक विभाग अधिकारी, लेखापरीक्षक इ.",
   hi: "केंद्र सरकार के ग्रुप-बी/सी पद — आयकर निरीक्षक, सहायक अनुभाग अधिकारी, ऑडिटर आदि।",
   en: "Central government Group B/C posts — Income Tax Inspector, Assistant Section Officer, Auditor and more.",
   qual: "Bachelor's degree. Some posts (statistics, accounts/audit) need specific subjects or extra qualifications.",
   age: "Ranges from 18–27 up to 18–32 depending on the post (relaxation for reserved categories).",
   stages: "Tier 1 (CBT) → Tier 2 (CBT) → skill test / document verification as per post.",
   site: "ssc.gov.in"},
  {name: "SSC CHSL", tag: "SSC",
   mr: "बारावीनंतर लिपिक, डेटा एंट्री ऑपरेटर व पोस्टल असिस्टंट पदे.",
   hi: "12वीं के बाद क्लर्क, डेटा एंट्री ऑपरेटर व पोस्टल असिस्टेंट पद।",
   en: "After Class 12 — clerk, data entry operator and postal assistant posts.",
   qual: "Class 12 (10+2) pass.",
   age: "18–27 years.",
   stages: "Tier 1 (CBT) → Tier 2 (CBT) → skill / typing test as per post.",
   site: "ssc.gov.in"},
  {name: "SSC MTS & Havaldar", tag: "SSC",
   mr: "दहावीनंतर केंद्र सरकारच्या कार्यालयांतील बहुउद्देशीय कर्मचारी व हवालदार पदे.",
   hi: "10वीं के बाद केंद्र सरकार कार्यालयों में मल्टी-टास्किंग स्टाफ व हवलदार पद।",
   en: "After Class 10 — Multi-Tasking Staff and Havaldar posts in central offices.",
   qual: "Class 10 pass.",
   age: "18–25 years (some posts up to 27).",
   stages: "CBT → (for Havaldar) physical efficiency and measurement tests.",
   site: "ssc.gov.in"},
  {name: "SSC GD Constable", tag: "SSC",
   mr: "दहावीनंतर CAPF, NIA, SSF व आसाम रायफल्समधील कॉन्स्टेबल पदे.",
   hi: "10वीं के बाद CAPF, NIA, SSF व असम राइफल्स में कांस्टेबल पद।",
   en: "After Class 10 — Constable posts in CAPF, NIA, SSF and Assam Rifles.",
   qual: "Class 10 pass.",
   age: "18–23 years.",
   stages: "CBT → physical efficiency / standard tests → medical examination.",
   site: "ssc.gov.in"},
  {name: "IBPS PO / Clerk", tag: "Banking",
   mr: "सार्वजनिक क्षेत्रातील बँकांतील परिविक्षाधीन अधिकारी (PO) व लिपिक भरती.",
   hi: "सार्वजनिक क्षेत्र के बैंकों में परिवीक्षाधीन अधिकारी (PO) व क्लर्क भर्ती।",
   en: "Probationary Officer (PO) and clerk recruitment for public-sector banks.",
   qual: "Bachelor's degree in any discipline; computer literacy needed; clerks need proficiency in the local language.",
   age: "PO: 20–30 years. Clerk: 20–28 years.",
   stages: "Prelims → Mains → Interview (PO only; clerks have Prelims + Mains).",
   site: "ibps.in"},
  {name: "SBI PO / Clerk", tag: "Banking",
   mr: "स्टेट बँक ऑफ इंडियातील PO व लिपिक पदांची स्वतंत्र भरती.",
   hi: "स्टेट बैंक ऑफ इंडिया में PO व क्लर्क पदों की अलग भर्ती।",
   en: "Separate PO and clerk recruitment by the State Bank of India.",
   qual: "Bachelor's degree in any discipline.",
   age: "PO: 21–30 years. Clerk: 20–28 years.",
   stages: "PO: Prelims → Mains → Group exercise / Interview. Clerk: Prelims → Mains → local language test.",
   site: "sbi.co.in/careers"},
  {name: "RBI Grade B Officer", tag: "Banking",
   mr: "रिझर्व्ह बँक ऑफ इंडियातील अधिकारी (ग्रेड B) — उच्च वेतन व प्रतिष्ठा.",
   hi: "रिज़र्व बैंक ऑफ इंडिया में अधिकारी (ग्रेड B) — उच्च वेतन व प्रतिष्ठा।",
   en: "Officer (Grade B) at the Reserve Bank of India — high pay and prestige.",
   qual: "Graduation with about 60% marks (50% for SC/ST/PwBD) or a postgraduate degree with the prescribed marks.",
   age: "21–30 years (higher limits for postgraduate / PhD holders).",
   stages: "Phase I → Phase II → Interview.",
   site: "rbi.org.in (Opportunities)"},
  {name: "NDA / NA Exam", tag: "Defence",
   mr: "बारावीनंतर लष्कर, नौदल व हवाई दलात अधिकारी — प्रशिक्षण NDA, खडकवासला (पुणे) येथे.",
   hi: "12वीं के बाद सेना, नौसेना व वायुसेना में अधिकारी — प्रशिक्षण NDA, खडकवासला (पुणे) में।",
   en: "Officer entry into the Army, Navy and Air Force after Class 12 — trained at NDA Khadakwasla, Pune.",
   qual: "Class 12 (passed or appearing). Army wing: any stream. Navy and Air Force wings: Physics and Mathematics in Class 12.",
   age: "16.5–19.5 years; unmarried. Men and women can apply.",
   stages: "UPSC written test (Mathematics 300 + General Ability Test 600 marks) → SSB interview (5 days) → medical → merit list.",
   site: "upsc.gov.in"},
  {name: "CDS (Combined Defence Services)", tag: "Defence",
   mr: "पदवीनंतर IMA, OTA, नौदल व हवाई दल अकादमीतून अधिकारी.",
   hi: "स्नातक के बाद IMA, OTA, नौसेना व वायुसेना अकादमी से अधिकारी।",
   en: "Officer entry after graduation via IMA, OTA and the Naval and Air Force academies.",
   qual: "IMA / OTA: any bachelor's degree. Naval Academy: B.E./B.Tech. Air Force Academy: B.E./B.Tech or a degree with Physics and Mathematics in Class 12.",
   age: "IMA 19–24, Naval Academy 19–22, Air Force Academy 20–24, OTA 19–25 years.",
   stages: "UPSC written test → SSB interview → medical → merit list.",
   site: "upsc.gov.in"},
  {name: "AFCAT (Air Force)", tag: "Defence",
   mr: "पदवीधरांसाठी भारतीय हवाई दलातील फ्लाइंग व ग्राउंड ड्युटी अधिकारी पदे.",
   hi: "स्नातकों हेतु भारतीय वायुसेना में फ्लाइंग व ग्राउंड ड्यूटी अधिकारी पद।",
   en: "Flying and ground-duty officer posts in the Indian Air Force for graduates.",
   qual: "Flying branch: graduation with Physics and Mathematics in Class 12 (about 60%) or B.E./B.Tech. Ground duty: engineering degree (technical) or graduation (non-technical).",
   age: "Flying branch: 20–24 years. Ground-duty age limits are higher — check the notification.",
   stages: "AFCAT online test (+ engineering knowledge test for technical branch) → AFSB interview → medical.",
   site: "afcat.cdac.in"},
  {name: "Agniveer — Army", tag: "Defence",
   mr: "दहावी/बारावीनंतर ४ वर्षांसाठी लष्करातील सैनिक भरती (अग्निपथ योजना).",
   hi: "10वीं/12वीं के बाद 4 वर्ष हेतु सेना में सैनिक भर्ती (अग्निपथ योजना)।",
   en: "Four-year soldier enrolment in the Army after Class 10/12 (Agnipath scheme).",
   qual: "General Duty: Class 10 (about 45% aggregate). Technical / Clerk / Store Keeper: Class 12 with higher marks as per category. Tradesman: Class 8/10.",
   age: "17.5–21 years at enrolment (confirm in the latest notification; temporary relaxations have applied before).",
   stages: "Online Common Entrance Exam → physical fitness and measurement tests → medical → merit list.",
   note: "Four-year engagement; up to 25% of each batch is retained in the regular cadre.",
   site: "joinindianarmy.nic.in"},
  {name: "Agniveer — Navy (SSR / MR)", tag: "Defence",
   mr: "दहावी/बारावीनंतर नौदलात SSR/MR पदांवर ४ वर्षांची भरती.",
   hi: "10वीं/12वीं के बाद नौसेना में SSR/MR पदों पर 4 वर्ष की भर्ती।",
   en: "Four-year enrolment in the Navy as SSR or MR after Class 12 or 10.",
   qual: "SSR: Class 12 with Mathematics and Physics plus one of Chemistry / Biology / Computer Science. MR: Class 10.",
   age: "17.5–21 years at enrolment (confirm in the latest notification).",
   stages: "Written exam → physical fitness test → medical.",
   site: "joinindiannavy.gov.in"},
  {name: "Agniveer Vayu — Air Force", tag: "Defence",
   mr: "बारावीनंतर हवाई दलात ४ वर्षांची एअरमन भरती.",
   hi: "12वीं के बाद वायुसेना में 4 वर्ष की एयरमैन भर्ती।",
   en: "Four-year airman enrolment in the Air Force after Class 12.",
   qual: "Science group: Class 12 with Physics, Mathematics and English (about 50%). Other group: Class 12 in any stream (about 50%). Diploma holders as per the notification.",
   age: "17.5–21 years at enrolment (confirm in the latest notification).",
   stages: "Online test → physical tests → adaptability test → medical.",
   site: "agnipathvayu.cdac.in"},
  {name: "Indian Army — Officer Entry Routes", tag: "Defence",
   mr: "लष्करात अधिकारी होण्याचे मार्ग — NDA, TES व CDS.",
   hi: "सेना में अधिकारी बनने के मार्ग — NDA, TES व CDS।",
   en: "Ways to become an Army officer — NDA, TES and CDS.",
   qual: "After Class 12: NDA (any stream) or TES (Class 12 PCM with a valid JEE Main score). After graduation: CDS (IMA / OTA) or SSC Technical for engineers.",
   age: "NDA / TES: 16.5–19.5 years. CDS: IMA 19–24, OTA 19–25 years.",
   stages: "NDA / CDS: UPSC exam → SSB interview. TES: JEE Main score → SSB interview.",
   site: "joinindianarmy.nic.in"},
  {name: "Indian Navy — Officer Entry Routes", tag: "Defence",
   mr: "नौदलात अधिकारी होण्याचे मार्ग — NDA, 10+2 B.Tech कॅडेट एन्ट्री, CDS.",
   hi: "नौसेना में अधिकारी बनने के मार्ग — NDA, 10+2 B.Tech कैडेट एंट्री, CDS।",
   en: "Ways to become a Navy officer — NDA, 10+2 B.Tech Cadet Entry and CDS.",
   qual: "After Class 12: NDA (Physics and Mathematics) or the 10+2 B.Tech Cadet Entry (Class 12 PCM with high marks and a JEE Main rank). After engineering: CDS (Naval Academy) or SSC officer entry.",
   age: "NDA / 10+2 B.Tech Cadet Entry: 16.5–19.5 years. CDS (Naval Academy): 19–22 years.",
   stages: "NDA / CDS: UPSC exam → SSB. 10+2 B.Tech Cadet Entry: JEE Main rank → SSB interview → medical.",
   site: "joinindiannavy.gov.in"},
  {name: "Indian Air Force — Entry Routes", tag: "Defence",
   mr: "हवाई दलात प्रवेशाचे मार्ग — Agniveer Vayu, NDA, AFCAT व CDS.",
   hi: "वायुसेना में प्रवेश के मार्ग — Agniveer Vayu, NDA, AFCAT व CDS।",
   en: "Ways into the Air Force — Agniveer Vayu, NDA, AFCAT and CDS.",
   qual: "After Class 12: Agniveer Vayu (airman) or NDA (Physics and Mathematics) for officers. After graduation: AFCAT or CDS (Air Force Academy).",
   age: "Agniveer Vayu 17.5–21; NDA 16.5–19.5; AFCAT flying 20–24; CDS (AFA) 20–24 years.",
   stages: "Agniveer: online test → physical → medical. Officers: UPSC exam / AFCAT → SSB / AFSB → medical.",
   site: "agnipathvayu.cdac.in · afcat.cdac.in"},
  {name: "RRB NTPC", tag: "Railway",
   mr: "रेल्वेतील तिकीट क्लर्क, ट्रेन्स क्लर्क, गुड्स ट्रेन मॅनेजर इ. बिगर-तांत्रिक पदे.",
   hi: "रेलवे में टिकट क्लर्क, ट्रेन्स क्लर्क, गुड्स ट्रेन मैनेजर आदि गैर-तकनीकी पद।",
   en: "Non-technical railway posts — ticket clerk, trains clerk, goods train manager and more.",
   qual: "Graduate posts: bachelor's degree. Undergraduate posts: Class 12 pass.",
   age: "Graduate posts: 18–33 years. Undergraduate posts: 18–30 years (counted as on the date in the notification; reserved-category relaxation applies).",
   stages: "CBT 1 → CBT 2 → typing / computer skill test (for some posts) → document verification and medical.",
   site: "Regional RRB websites listed on indianrailways.gov.in"},
  {name: "RRB Group D (Level 1)", tag: "Railway",
   mr: "दहावी/ITI नंतर रेल्वेतील लेव्हल-१ पदे (ट्रॅक मेंटेनर, हेल्पर इ.).",
   hi: "10वीं/ITI के बाद रेलवे में लेवल-1 पद (ट्रैक मेंटेनर, हेल्पर आदि)।",
   en: "Level-1 railway posts (track maintainer, helper etc.) after Class 10 or ITI.",
   qual: "Class 10 pass or ITI (NCVT/SCVT).",
   age: "18–33 years.",
   stages: "CBT → physical efficiency test → document verification → medical.",
   site: "Regional RRB websites listed on indianrailways.gov.in"},
  {name: "RRB ALP & Technician", tag: "Railway",
   mr: "रेल्वे असिस्टंट लोको पायलट व तंत्रज्ञ — ITI/डिप्लोमाधारकांसाठी.",
   hi: "रेलवे असिस्टेंट लोको पायलट व टेक्नीशियन — ITI/डिप्लोमा धारकों हेतु।",
   en: "Assistant Loco Pilot and Technician posts — for ITI and diploma holders.",
   qual: "ALP: Class 10 + ITI in relevant trades, or a diploma in engineering.",
   age: "ALP: 18–30 years (varies by post).",
   stages: "CBT 1 → CBT 2 → computer-based aptitude test (for ALP) → document verification and medical.",
   site: "Regional RRB websites listed on indianrailways.gov.in"},
];
const govCategories = (window.__C&&window.__C.govCategories)||[
  {key: "All", mr: "सर्व", hi: "सभी", en: "All"},
  {key: "Civil Services", mr: "नागरी सेवा", hi: "सिविल सेवा", en: "Civil Services"},
  {key: "SSC", mr: "SSC", hi: "SSC", en: "SSC"},
  {key: "Banking", mr: "बँकिंग", hi: "बैंकिंग", en: "Banking"},
  {key: "Defence", mr: "संरक्षण", hi: "रक्षा", en: "Defence"},
  {key: "Railway", mr: "रेल्वे", hi: "रेलवे", en: "Railway"},
];
let govActiveCat = "All";
function renderGovJobs(){
  const list = govActiveCat === "All" ? govExams : govExams.filter(g=>g.tag.indexOf(govActiveCat) === 0);
  renderDetailCards('govJobsGrid', list, govFieldDefs);
  const chipBox = document.getElementById('govFilterChips');
  chipBox.innerHTML = '';
  govCategories.forEach(cat=>{
    const chip = document.createElement('div'); chip.className = 'chip'; chip.style.cursor = 'pointer';
    if(cat.key === govActiveCat){ chip.style.background = '#000'; chip.style.color = '#fff'; }
    chip.innerHTML = `<span lang-block="mr">${cat.mr}</span><span lang-block="hi">${cat.hi}</span><span lang-block="en">${cat.en}</span>`;
    chip.addEventListener('click', ()=>{ govActiveCat = cat.key; renderGovJobs(); });
    chipBox.appendChild(chip);
  });
}
renderGovJobs();

/* ============ DATA: NEW-AGE COURSES ============ */
const newCourseFieldDefs = (window.__C&&window.__C.newCourseFieldDefs)||[
  {key: "duration", mr: "⏱ कालावधी", hi: "⏱ अवधि", en: "⏱ Duration"},
  {key: "qual", mr: "✅ पात्रता", hi: "✅ पात्रता", en: "✅ Eligibility"},
  {key: "admission", mr: "📝 प्रवेश", hi: "📝 प्रवेश", en: "📝 Admission"},
  {key: "institutes", mr: "🏛 संस्था", hi: "🏛 संस्थान", en: "🏛 Institutes"},
  {key: "fees", mr: "💰 फी", hi: "💰 फीस", en: "💰 Fees"},
  {key: "roles", mr: "💼 करिअर संधी", hi: "💼 करियर अवसर", en: "💼 Career Roles"},
  {key: "note", mr: "ℹ️ टीप", hi: "ℹ️ नोट", en: "ℹ️ Note"},
];
const newCourseList = (window.__C&&window.__C.newCourseList)||[
  {name: "B.Tech Cyber Security", tag: "After 12th",
   mr: "सायबर हल्ले रोखणे, डेटा सुरक्षा व डिजिटल फॉरेन्सिक्स — अभियांत्रिकी पदवी.",
   hi: "साइबर हमले रोकना, डेटा सुरक्षा व डिजिटल फॉरेंसिक्स — इंजीनियरिंग डिग्री।",
   en: "Stopping cyber attacks, protecting data and digital forensics — an engineering degree.",
   duration: "4 years (B.Tech / B.E.); direct second-year (lateral) entry is available for diploma holders at many colleges.",
   qual: "Class 12 with Physics, Chemistry and Mathematics (PCM), usually 45–50% minimum.",
   admission: "MHT-CET + CAP counselling (Maharashtra state quota); JEE Main for other states; some universities use their own tests (for example NMIMS-CET for MPSTME Mumbai).",
   institutes: "DY Patil University Navi Mumbai (B.Tech Cyber Security & Digital Forensics), MPSTME NMIMS Mumbai, MGM University Chhatrapati Sambhajinagar, Punyashlok Ahilyadevi Holkar Solapur University, RAIT Navi Mumbai, SAKEC Mumbai and more.",
   fees: "Roughly ₹5–10 lakh in total at most private campuses and up to about ₹20 lakh at NMIMS MPSTME (listing figures; they change every year).",
   roles: "SOC analyst, ethical hacker / penetration tester, security engineer, digital forensics analyst, cloud security and compliance (GRC) roles.",
   note: "Industry certifications (for example CEH, CompTIA Security+) add value alongside the degree."},
  {name: "B.Sc Cyber Security / Cyber Security & Digital Forensics", tag: "After 12th",
   mr: "३ वर्षांची (किंवा ४ वर्षांची ऑनर्स) विज्ञान पदवी — सायबर सुरक्षा व डिजिटल फॉरेन्सिक्स.",
   hi: "3 वर्षीय (या 4 वर्षीय ऑनर्स) विज्ञान डिग्री — साइबर सुरक्षा व डिजिटल फॉरेंसिक्स।",
   en: "A 3-year (or 4-year Honours) science degree in cyber security and digital forensics.",
   duration: "3 years (4 years with Honours under NEP).",
   qual: "Class 12 — Science with Maths / Computer Science is preferred; check each college because some accept other streams.",
   admission: "Mostly merit-based on Class 12 marks or the university's own entrance test; there is no single state CET for it.",
   institutes: "Offered mainly by private universities and colleges in Maharashtra, for example Atharva University (Mumbai), Indira University (Pune), Pimpri Chinchwad University (Pune), GH Raisoni Skill Tech University (Nagpur) and DY Patil International University (Akurdi, Pune).",
   fees: "Varies widely by university — compare prospectuses and ask for the total 3-year cost in writing.",
   roles: "Junior security analyst, SOC trainee, digital forensics associate, IT auditor; M.Sc / M.Tech opens senior roles.",
   note: "Confirm the university is UGC-recognised and the programme follows NEP before paying fees."},
  {name: "B.Sc Data Science (& Artificial Intelligence)", tag: "After 12th",
   mr: "डेटा विश्लेषण, सांख्यिकी, मशीन लर्निंग व AI — ३ वर्षांची विज्ञान पदवी.",
   hi: "डेटा विश्लेषण, सांख्यिकी, मशीन लर्निंग व AI — 3 वर्षीय विज्ञान डिग्री।",
   en: "Data analysis, statistics, machine learning and AI — a 3-year science degree.",
   duration: "3 years (some colleges run 4-year Honours under NEP).",
   qual: "Class 12 with Mathematics or Statistics, usually 45–50% minimum; popular colleges often close at 85%+ in practice. Check each college's subject rule.",
   admission: "Mostly Class 12 merit (especially Maths marks) at University of Mumbai and SPPU colleges; some autonomous colleges and private universities use their own entrance tests.",
   institutes: "St. Xavier's College Mumbai (autonomous, B.Sc Data Science & AI, about 40 seats), Mithibai College, KC College, R.J. College (University of Mumbai), Dr Homi Bhabha State University (Mumbai), MIT-WPU Pune, Symbiosis (Applied Statistics & Data Science), NMIMS and Somaiya (Mumbai), SPPU-affiliated colleges.",
   fees: "Listings show roughly ₹50,000–₹70,000 a year at aided / autonomous colleges and about ₹2–8 lakh in total at private universities (MIT-WPU ₹2.4–4.65 lakh, NMIMS about ₹6 lakh, Somaiya about ₹8 lakh).",
   roles: "Data analyst, business-intelligence developer, junior ML / AI associate, statistician; M.Sc Data Science or MBA (Analytics) opens senior roles."},
  {name: "B.Tech Artificial Intelligence & Data Science / AI & ML", tag: "After 12th",
   mr: "मशीन लर्निंग, डीप लर्निंग व बिग डेटा — अभियांत्रिकीतील सर्वाधिक मागणीची नवी शाखा.",
   hi: "मशीन लर्निंग, डीप लर्निंग व बिग डेटा — इंजीनियरिंग की सबसे अधिक मांग वाली नई शाखा।",
   en: "Machine learning, deep learning and big data — one of the most in-demand new engineering branches.",
   duration: "4 years.",
   qual: "Class 12 with Physics, Chemistry and Mathematics.",
   admission: "MHT-CET + CAP, JEE Main, or the university's own entrance test.",
   institutes: "Offered at many government-aided, autonomous and private engineering colleges across Maharashtra — see the Colleges tab and the branches list in Degrees & Jobs.",
   fees: "See the Fee Structure table in the Colleges tab.",
   roles: "Machine learning engineer, data scientist, AI engineer, MLOps engineer, computer vision engineer.",
   note: "Strong Maths, statistics and Python are the foundation."},
  {name: "B.Tech Electronics (Semiconductor & VLSI Design)", tag: "After 12th",
   mr: "चिप डिझाईन व सेमीकंडक्टर उत्पादन — भारताच्या सेमीकंडक्टर मिशनमुळे वाढती संधी.",
   hi: "चिप डिज़ाइन व सेमीकंडक्टर निर्माण — भारत के सेमीकंडक्टर मिशन से बढ़ते अवसर।",
   en: "Chip design and semiconductor manufacturing — growing opportunities with India's Semiconductor Mission.",
   duration: "4 years (B.Tech). A Diploma in IC Manufacturing is also AICTE-approved.",
   qual: "Class 12 with Physics, Chemistry and Mathematics; the diploma route follows AICTE norms.",
   admission: "As per the institute (entrance test / MHT-CET / JEE Main) — check the prospectus.",
   institutes: "MIT World Peace University Pune (B.Tech Electronics — Semiconductor & VLSI Design); other engineering colleges are adding VLSI and semiconductor tracks.",
   roles: "VLSI design / verification engineer, embedded engineer, semiconductor process engineer, chip packaging and testing roles.",
   note: "AICTE approved the B.Tech/B.E. Electronics (VLSI Design & Technology) and the Diploma in IC Manufacturing in 2022."},
  {name: "BCA (Cyber / AI / Data tracks) & Integrated MCA", tag: "After 12th",
   mr: "संगणक अर्ज पदवी — MAH-BCA/BBA/BMS/BBM CET द्वारे प्रवेश; सायबर/AI/डेटा विशेषीकरण उपलब्ध.",
   hi: "कंप्यूटर एप्लीकेशन डिग्री — MAH-BCA/BBA/BMS/BBM CET से प्रवेश; साइबर/AI/डेटा विशेषज्ञता उपलब्ध।",
   en: "Computer applications degree — admission via the MAH-BCA/BBA/BMS/BBM CET; cyber, AI and data tracks available.",
   duration: "3–4 years for BCA (4-year Honours under NEP); 5-year Integrated MCA.",
   qual: "Class 12 pass with at least 45% (40% for reserved categories) as per the university admission policy; some colleges prefer Maths.",
   admission: "Maharashtra: a non-zero score in the MAH-BCA/BBA/BMS/BBM CET (State CET Cell); for 2026-27 an MHT-CET PCM/PCB score may also be accepted as per the CAP brochure; then CAP counselling. All-India candidates: CUET-UG (preferred) or the Maharashtra CETs.",
   institutes: "Government, aided and private colleges across Maharashtra through CAP (cetcell.mahacet.org).",
   roles: "Software / web / app developer, tester, junior analyst; MCA or MBA (IT) as the next step.",
   note: "The CET Cell widened the eligibility routes for 2026-27 — read the latest brochure every year."},
  {name: "Animation, VFX, Gaming & AR/VR (AVGC)", tag: "After 12th",
   mr: "ॲनिमेशन, VFX, गेम डिझाईन व AR/VR — सर्जनशील व तांत्रिक कौशल्यांचा संगम.",
   hi: "एनिमेशन, VFX, गेम डिज़ाइन व AR/VR — रचनात्मक व तकनीकी कौशल का संगम।",
   en: "Animation, VFX, game design and AR/VR — a blend of creative and technical skills.",
   duration: "3 years (B.Sc / BA / BFA); B.Des 4 years; 1–2 year diplomas and PG courses.",
   qual: "Class 12 in any stream; a portfolio or drawing aptitude helps. B.Des needs an entrance test.",
   admission: "B.Des: UCEED (IITs) or NID DAT; private universities: own entrance or merit, often with a portfolio review.",
   institutes: "Amity University Mumbai (B.Sc Animation & VFX), MIT-WPU Pune (design schools), Whistling Woods International Mumbai, NID (B.Des / M.Des).",
   roles: "2D/3D animator, VFX artist, game designer, UI/UX designer, AR/VR developer, motion-graphics artist.",
   note: "Prefer institutes with studio tie-ups and check alumni showreels."},
  {name: "Space Technology & Geospatial (GIS)", tag: "After 12th",
   mr: "अंतराळ तंत्रज्ञान, रिमोट सेन्सिंग व GIS — ISRO व खाजगी स्पेस स्टार्टअप्समध्ये संधी.",
   hi: "अंतरिक्ष प्रौद्योगिकी, रिमोट सेंसिंग व GIS — ISRO व निजी स्पेस स्टार्टअप में अवसर।",
   en: "Space technology, remote sensing and GIS — opportunities at ISRO and private space start-ups.",
   duration: "B.Tech 4 years; M.Sc / M.Tech in Geoinformatics or Remote Sensing 2 years.",
   qual: "Class 12 PCM for B.Tech; science or engineering graduates for PG courses.",
   admission: "IIST Thiruvananthapuram admits through a JEE Advanced rank; other Aerospace / ECE B.Tech seats via MHT-CET / JEE Main; PG via university entrance or GATE.",
   institutes: "IIST Thiruvananthapuram (Indian Institute of Space Science and Technology), engineering colleges with aerospace or ECE branches, universities offering geoinformatics / GIS.",
   roles: "Satellite / aerospace engineer, remote-sensing analyst, GIS specialist, surveying and mapping professional, drone-data analyst.",
   note: "For ISRO recruitment routes see the More Careers tab."},
  {name: "EV & Renewable Energy Technology", tag: "After 12th",
   mr: "इलेक्ट्रिक वाहने, बॅटरी, सौर व हरित ऊर्जा — वेगाने वाढणारे क्षेत्र.",
   hi: "इलेक्ट्रिक वाहन, बैटरी, सौर व हरित ऊर्जा — तेज़ी से बढ़ता क्षेत्र।",
   en: "Electric vehicles, batteries, solar and green energy — a fast-growing sector.",
   duration: "B.Tech 4 years; diploma 3 years; short NSQF skill courses of a few months.",
   qual: "Class 12 PCM for B.Tech; Class 10 for diploma and ITI-level trades.",
   admission: "B.Tech via MHT-CET / JEE Main; diploma via the Maharashtra polytechnic CAP; skill courses by direct enrolment.",
   institutes: "Engineering colleges and polytechnics adding EV / renewable tracks to electrical, mechanical or automobile branches; skill programmes aligned with sector skill councils (for example Skill Council for Green Jobs, Automotive Skills Development Council).",
   roles: "EV design / battery engineer, charging-infrastructure technician, solar design / installation engineer, energy auditor.",
   note: "Availability differs by college — confirm the exact programme name and approval."},
  {name: "M.Sc / M.Tech — Cyber Security, Data Science & AI", tag: "After Graduation",
   mr: "पदवीनंतर २ वर्षांचे विशेषीकृत अभ्यासक्रम — उच्च पगाराच्या तांत्रिक भूमिकांसाठी.",
   hi: "स्नातक के बाद 2 वर्षीय विशेष पाठ्यक्रम — उच्च वेतन वाली तकनीकी भूमिकाओं हेतु।",
   en: "Two-year specialised programmes after graduation — a route to higher-paying technical roles.",
   duration: "2 years.",
   qual: "M.Sc: bachelor's degree (B.Sc / BCA / B.E. / B.Tech) with about 50% marks. M.Tech: engineering or science graduates, usually with GATE or the state M.Tech entrance.",
   admission: "M.Sc: university entrance or merit (for example University of Mumbai departments); M.Tech: GATE / state CAP; private universities: own tests.",
   institutes: "Data Science / AI: University of Mumbai (M.Sc Data Science), Science College Mumbai, Usha Pravin Gandhi College Mumbai (M.Sc AI & Data Science). Cyber Security: several private universities in Mumbai and Pune offer M.Sc — compare prospectuses.",
   fees: "Listings show roughly ₹80,000 in total for University of Mumbai M.Sc Data Science and about ₹1.5–1.9 lakh at Science College / Usha Pravin Gandhi College; verify yearly.",
   roles: "Senior data scientist / ML engineer, security architect, forensic investigator, researcher or lecturer."},
  {name: "C-DAC PG Diplomas (Advanced Computing, Big Data, IT Security)", tag: "After Graduation",
   mr: "C-DAC चे सुमारे ६ महिन्यांचे PG डिप्लोमा — प्रगत संगणन, बिग डेटा, IT सुरक्षा (C-CAT द्वारे प्रवेश).",
   hi: "C-DAC के लगभग 6 माह के PG डिप्लोमा — एडवांस्ड कंप्यूटिंग, बिग डेटा, IT सुरक्षा (C-CAT से प्रवेश)।",
   en: "C-DAC PG diplomas of about six months — advanced computing, big data, IT security (admission through C-CAT).",
   duration: "About 6 months, campus-based.",
   qual: "Engineering graduates (B.E./B.Tech) and, for some courses, other science or computer graduates — check each course page.",
   admission: "C-CAT entrance test followed by counselling; apply at cdac.in (C-DAC's Advanced Computing Training School in Pune serves Maharashtra).",
   roles: "Software developer, data engineer, security analyst, IT infrastructure engineer.",
   note: "Verify the current course list, eligibility and fees on the C-DAC site before applying."},
  {name: "New-Age ITI Trades (IoT, Semiconductor, Drone, 3D Printing)", tag: "After 10th",
   mr: "ITI मधील नवीन ट्रेड — IoT, सेमीकंडक्टर टेक्निशियन, ड्रोन, 3D प्रिंटिंग, मेकॅट्रॉनिक्स, नवीकरणीय ऊर्जा.",
   hi: "ITI के नए ट्रेड — IoT, सेमीकंडक्टर टेक्नीशियन, ड्रोन, 3D प्रिंटिंग, मेकाट्रॉनिक्स, नवीकरणीय ऊर्जा।",
   en: "New ITI trades — IoT, semiconductor technician, drone, 3D printing, mechatronics, renewable energy.",
   duration: "6 months to 2 years depending on the trade (for example Industrial IoT 2 years, Semiconductor Technician 1 year, Drone Pilot (Junior) and Drone Technician about 6 months).",
   qual: "Class 10 pass in most trades — check the trade-specific norms.",
   admission: "Maharashtra ITI admissions run through the DVET centralised online process (check dvet.gov.in); trade availability varies by ITI.",
   institutes: "Government and private ITIs approved under DGT / NCVT. These trades are recent, so confirm which ITIs near you offer them.",
   roles: "IIoT / automation technician, semiconductor and electronics technician, drone pilot or technician, 3D-printing operator, mechatronics technician, solar technician, GIS assistant.",
   note: "NCVT certificates also help with diploma lateral entry and railway ALP / Group D posts."},
  {name: "Drone Remote Pilot (DGCA Certificate)", tag: "After 10th",
   mr: "ड्रोन उडवण्यासाठी DGCA चे रिमोट पायलट प्रमाणपत्र — मान्यताप्राप्त RPTO मधून प्रशिक्षण.",
   hi: "ड्रोन उड़ाने हेतु DGCA का रिमोट पायलट प्रमाणपत्र — मान्यता प्राप्त RPTO से प्रशिक्षण।",
   en: "DGCA Remote Pilot Certificate for flying drones — trained at a DGCA-authorised RPTO.",
   duration: "Short course — length varies by drone category and training organisation.",
   qual: "Class 10 pass; at least 18 years old (an upper age limit of 65 applies under the cited drone rules).",
   admission: "Enrol with a DGCA-authorised Remote Pilot Training Organisation (RPTO); after training the RPTO applies for your certificate on DGCA's eGCA portal.",
   institutes: "DGCA-authorised RPTOs (hundreds are approved across India) — verify the RPTO on the DGCA website before paying.",
   fees: "Varies by RPTO and drone category — ask for a written fee quote.",
   roles: "Drone pilot for photography / videography, agricultural spraying, surveying and mapping, inspection.",
   note: "Commercial drone operation requires valid DGCA certification."},
  {name: "Short Certificates — Cyber, Cloud, Generative AI, Digital Marketing", tag: "Short Skill",
   mr: "६–१२ महिन्यांचे सर्टिफिकेट — सायबर सुरक्षा, क्लाउड, जनरेटिव्ह AI, डिजिटल मार्केटिंग; अनेक विनामूल्य पर्याय.",
   hi: "6–12 माह के सर्टिफिकेट — साइबर सुरक्षा, क्लाउड, जनरेटिव AI, डिजिटल मार्केटिंग; कई निःशुल्क विकल्प।",
   en: "Certificates of up to about 12 months in cyber security, cloud, generative AI and digital marketing — many free options.",
   duration: "Weeks to about 12 months, self-paced or instructor-led.",
   qual: "Usually nothing beyond basic computer skills; Class 12 Maths helps for AI and data courses.",
   admission: "Enrol online. Free or low-cost sources: NPTEL and SWAYAM (IIT / IISc courses; the certificate exam is paid), Google Skillshop, HubSpot Academy, Skill India Digital Hub; C-DAC also runs short courses.",
   institutes: "NPTEL / SWAYAM, C-DAC, Google, Microsoft, AWS and other vendor programmes; university continuing-education schools.",
   roles: "Entry-level analyst, cloud support, junior developer, marketing executive — works best combined with a degree and projects.",
   note: "Prefer certificates recognised by employers or government bodies; avoid paying large fees for unrecognised programmes."},
];
const newCourseCats = (window.__C&&window.__C.newCourseCats)||[
  {key: "All", mr: "सर्व", hi: "सभी", en: "All"},
  {key: "After 10th", mr: "दहावीनंतर", hi: "10वीं के बाद", en: "After 10th"},
  {key: "After 12th", mr: "बारावीनंतर", hi: "12वीं के बाद", en: "After 12th"},
  {key: "After Graduation", mr: "पदवीनंतर", hi: "स्नातक के बाद", en: "After Graduation"},
  {key: "Short Skill", mr: "कौशल्य / शॉर्ट कोर्स", hi: "कौशल / शॉर्ट कोर्स", en: "Short Skill"},
];
let newCourseActiveCat = "All";
function renderNewCourses(){
  const list = newCourseActiveCat === "All" ? newCourseList : newCourseList.filter(n=>n.tag === newCourseActiveCat);
  renderDetailCards('newCourseGrid', list, newCourseFieldDefs);
  const chipBox = document.getElementById('newCourseChips');
  chipBox.innerHTML = '';
  newCourseCats.forEach(cat=>{
    const chip = document.createElement('div'); chip.className = 'chip'; chip.style.cursor = 'pointer';
    if(cat.key === newCourseActiveCat){ chip.style.background = '#000'; chip.style.color = '#fff'; }
    chip.innerHTML = `<span lang-block="mr">${cat.mr}</span><span lang-block="hi">${cat.hi}</span><span lang-block="en">${cat.en}</span>`;
    chip.addEventListener('click', ()=>{ newCourseActiveCat = cat.key; renderNewCourses(); });
    chipBox.appendChild(chip);
  });
}
renderNewCourses();

/* ============ DATA: GRANTED / NON-GRANTED COLLEGES (MAHARASHTRA) ============ */
const mhColleges = (window.__C&&window.__C.mhColleges)||[
  {n: "COEP Technological University", c: "Pune", t: "Government", f: "Engineering", u: "Autonomous; state technological university"},
  {n: "Government College of Engineering", c: "Chhatrapati Sambhajinagar (Aurangabad)", t: "Government", f: "Engineering", u: "Autonomous"},
  {n: "Government College of Engineering", c: "Karad", t: "Government", f: "Engineering", u: "Autonomous; Shivaji University"},
  {n: "Government College of Engineering", c: "Jalgaon", t: "Government", f: "Engineering", u: "Autonomous; KBC North Maharashtra University"},
  {n: "Government College of Engineering", c: "Chandrapur", t: "Government", f: "Engineering", u: "Gondwana University"},
  {n: "Government College of Engineering & Research", c: "Avasari (Pune)", t: "Government", f: "Engineering", u: "SPPU"},
  {n: "Government College of Engineering", c: "Nagpur", t: "Government", f: "Engineering", u: "RTM Nagpur University"},
  {n: "Government College of Engineering", c: "Yavatmal", t: "Government", f: "Engineering", u: ""},
  {n: "Government College of Engineering", c: "Ratnagiri", t: "Government", f: "Engineering", u: ""},
  {n: "Sydenham College of Commerce & Economics", c: "Mumbai", t: "Government", f: "Arts/Science/Commerce", u: "University of Mumbai"},
  {n: "Ismail Yusuf College of Arts, Science & Commerce", c: "Mumbai (Jogeshwari)", t: "Government", f: "Arts/Science/Commerce", u: "University of Mumbai"},
  {n: "Institute of Science", c: "Mumbai", t: "Government", f: "Arts/Science/Commerce", u: "Government institute"},
  {n: "B.J. Government Medical College", c: "Pune", t: "Government", f: "Medical", u: "MUHS"},
  {n: "Government Medical College", c: "Nagpur", t: "Government", f: "Medical", u: "MUHS"},
  {n: "Government College of Pharmacy", c: "Karad", t: "Government", f: "Pharmacy", u: "Shivaji University"},
  {n: "Mahatma Phule Krishi Vidyapeeth", c: "Rahuri", t: "Government", f: "Agriculture", u: "State agricultural university"},
  {n: "Dr. Panjabrao Deshmukh Krishi Vidyapeeth (PDKV)", c: "Akola", t: "Government", f: "Agriculture", u: "State agricultural university"},
  {n: "Walchand College of Engineering", c: "Sangli", t: "Aided", f: "Engineering", u: "Autonomous; Shivaji University"},
  {n: "Shri Guru Gobind Singhji Institute of Engineering & Technology (SGGSIE&T)", c: "Nanded", t: "Aided", f: "Engineering", u: "Autonomous; SRTM University"},
  {n: "Sardar Patel College of Engineering", c: "Mumbai (Andheri)", t: "Aided", f: "Engineering", u: "Autonomous; University of Mumbai"},
  {n: "Fergusson College", c: "Pune", t: "Aided", f: "Arts/Science/Commerce", u: "Autonomous; SPPU"},
  {n: "Modern College of Arts, Science & Commerce", c: "Pune (Shivajinagar)", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "Modern College of Arts, Science & Commerce", c: "Pune (Ganeshkhind)", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "Abasaheb Garware College", c: "Pune", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "Symbiosis College of Arts & Commerce", c: "Pune", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "St. Xavier's College", c: "Mumbai", t: "Aided", f: "Arts/Science/Commerce", u: "Autonomous; University of Mumbai"},
  {n: "R. Ruia College", c: "Mumbai (Matunga)", t: "Aided", f: "Arts/Science/Commerce", u: "University of Mumbai"},
  {n: "Wilson College", c: "Mumbai", t: "Aided", f: "Arts/Science/Commerce", u: "University of Mumbai"},
  {n: "Mithibai College (with Chauhan Institute of Science and Amrutben Jivanlal College)", c: "Mumbai (Vile Parle)", t: "Aided", f: "Arts/Science/Commerce", u: "University of Mumbai; check division-wise funding"},
  {n: "Vaze College", c: "Mumbai (Mulund)", t: "Aided", f: "Arts/Science/Commerce", u: "University of Mumbai"},
  {n: "St. Joseph College of Arts & Commerce", c: "Virar", t: "Aided", f: "Arts/Science/Commerce", u: "University of Mumbai"},
  {n: "Mahatma Phule Arts, Science & Commerce College", c: "Panvel", t: "Aided", f: "Arts/Science/Commerce", u: "University of Mumbai"},
  {n: "Kalwan Education Society's Arts, Commerce & Science College", c: "Kalwan (Nashik)", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "GMD Arts, Commerce & Science College", c: "Sinnar (Nashik)", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "Loknete Vyankatrao Hiray Mahila Mahavidyalaya", c: "Malegaon (Nashik)", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "K.P.G. Arts, Commerce & Science College", c: "Igatpuri (Nashik)", t: "Aided", f: "Arts/Science/Commerce", u: "SPPU"},
  {n: "ILS Law College", c: "Pune", t: "Aided", f: "Law", u: "SPPU"},
  {n: "Advani Law College", c: "Mumbai (Bandra)", t: "Aided", f: "Law", u: "University of Mumbai"},
  {n: "St. Xavier's Institute of Education", c: "Mumbai", t: "Aided", f: "Education", u: "University of Mumbai"},
  {n: "PICT (Pune Institute of Computer Technology)", c: "Pune", t: "Unaided", f: "Engineering", u: "Autonomous; SPPU"},
  {n: "Pimpri Chinchwad College of Engineering (PCCOE)", c: "Pune", t: "Unaided", f: "Engineering", u: "Autonomous"},
  {n: "Vishwakarma Institute of Technology (VIT)", c: "Pune", t: "Unaided", f: "Engineering", u: "Autonomous"},
  {n: "Dwarkadas J. Sanghvi College of Engineering", c: "Mumbai", t: "Unaided", f: "Engineering", u: "Autonomous; University of Mumbai"},
  {n: "Sardar Patel Institute of Technology (SPIT)", c: "Mumbai (Andheri)", t: "Unaided", f: "Engineering", u: "Autonomous; University of Mumbai"},
  {n: "K. J. Somaiya College of Engineering", c: "Mumbai (Vidyavihar)", t: "Unaided", f: "Engineering", u: "Autonomous; University of Mumbai"},
  {n: "Yeshwantrao Chavan College of Engineering", c: "Nagpur", t: "Unaided", f: "Engineering", u: "RTM Nagpur University"},
  {n: "G H Raisoni College of Engineering", c: "Nagpur", t: "Unaided", f: "Engineering", u: "RTM Nagpur University"},
  {n: "Indira College of Arts, Commerce & Science", c: "Pune", t: "Unaided", f: "Arts/Science/Commerce", u: "SPPU; private"},
  {n: "Symbiosis International (Deemed University)", c: "Pune", t: "Unaided", f: "Multi-faculty", u: "Deemed university (self-financed)"},
  {n: "MIT World Peace University", c: "Pune", t: "Unaided", f: "Multi-faculty", u: "Deemed-to-be university (self-financed)"},
  {n: "Bharati Vidyapeeth (Deemed University)", c: "Pune", t: "Unaided", f: "Multi-faculty", u: "Deemed university (self-financed)"},
  {n: "D. Y. Patil Vidyapeeth", c: "Pune / Navi Mumbai", t: "Unaided", f: "Multi-faculty", u: "Deemed university (self-financed)"},
];
const grantedTypes = (window.__C&&window.__C.grantedTypes)||[
  {key: "All", mr: "सर्व", hi: "सभी", en: "All"},
  {key: "Government", mr: "सरकारी", hi: "सरकारी", en: "Government"},
  {key: "Aided", mr: "अनुदानित (Granted)", hi: "अनुदानित (Granted)", en: "Granted / Aided"},
  {key: "Unaided", mr: "विना अनुदानित (Non-Granted)", hi: "गैर-अनुदानित (Non-Granted)", en: "Non-Granted / Unaided"},
];
const grantedFaculties = (window.__C&&window.__C.grantedFaculties)||["All", "Engineering", "Arts/Science/Commerce", "Law", "Education", "Medical", "Pharmacy", "Agriculture", "Multi-faculty"];
const grantedPill = (window.__C&&window.__C.grantedPill)||{Government: ["gov", "Government"], Aided: ["auto", "Aided (Granted)"], Unaided: ["pvt", "Unaided (Non-Granted)"]};
let grantedType = "All";
let grantedFaculty = "All";
function renderGranted(){
  const q = document.getElementById('grantedSearch').value.trim().toLowerCase();
  const tbody = document.getElementById('grantedRows');
  tbody.innerHTML = '';
  const list = mhColleges.filter(x=>
    (grantedType === "All" || x.t === grantedType) &&
    (grantedFaculty === "All" || x.f === grantedFaculty) &&
    (q === "" || x.n.toLowerCase().includes(q) || x.c.toLowerCase().includes(q) || x.u.toLowerCase().includes(q))
  );
  list.forEach(x=>{
    const p = grantedPill[x.t];
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><b>${x.n}</b></td><td>${x.c}</td><td><span class="pill ${p[0]}">${p[1]}</span></td><td>${x.f}</td><td style="font-size:12px;">${x.u}</td>`;
    tbody.appendChild(tr);
  });
  document.getElementById('grantedCount').textContent = list.length + " / " + mhColleges.length;

  const typeBox = document.getElementById('grantedTypeChips');
  typeBox.innerHTML = '';
  grantedTypes.forEach(tp=>{
    const chip = document.createElement('div'); chip.className = 'chip'; chip.style.cursor = 'pointer';
    if(tp.key === grantedType){ chip.style.background = '#000'; chip.style.color = '#fff'; }
    chip.innerHTML = `<span lang-block="mr">${tp.mr}</span><span lang-block="hi">${tp.hi}</span><span lang-block="en">${tp.en}</span>`;
    chip.addEventListener('click', ()=>{ grantedType = tp.key; renderGranted(); });
    typeBox.appendChild(chip);
  });
  const facBox = document.getElementById('grantedFacultyChips');
  facBox.innerHTML = '';
  grantedFaculties.forEach(fc=>{
    const chip = document.createElement('div'); chip.className = 'chip'; chip.style.cursor = 'pointer';
    if(fc === grantedFaculty){ chip.style.background = '#000'; chip.style.color = '#fff'; }
    chip.textContent = fc;
    chip.addEventListener('click', ()=>{ grantedFaculty = fc; renderGranted(); });
    facBox.appendChild(chip);
  });
}
document.getElementById('grantedSearch').addEventListener('input', renderGranted);
renderGranted();

const grantedSourceFields = (window.__C&&window.__C.grantedSourceFields)||[
  {key: "what", mr: "📋 काय मिळते", hi: "📋 क्या मिलता है", en: "📋 What You Get"},
  {key: "site", mr: "🌐 संकेतस्थळ", hi: "🌐 वेबसाइट", en: "🌐 Website"},
];
const grantedSources = (window.__C&&window.__C.grantedSources)||[
  {name: "Directorate of Higher Education (DHE), Maharashtra",
   mr: "अनुदानित व सरकारी महाविद्यालयांच्या अधिकृत वार्षिक याद्या (PDF).",
   hi: "अनुदानित व सरकारी कॉलेजों की आधिकारिक वार्षिक सूचियां (PDF)।",
   en: "Official yearly lists of aided (granted) and government colleges (PDFs).",
   what: "University-wise lists of Aided colleges and Government colleges for arts, science, commerce, law, education and more.",
   site: "dhepune.gov.in"},
  {name: "Maharashtra State CET Cell",
   mr: "CET आधारित अभ्यासक्रमांसाठी CAP संस्था यादी, जागा व माहितीपुस्तिका.",
   hi: "CET आधारित पाठ्यक्रमों हेतु CAP संस्थान सूची, सीटें व सूचना पुस्तिका।",
   en: "CAP institute lists, seats and brochures for CET-based courses.",
   what: "Institute-wise CAP lists and admission brochures for B.E./B.Tech, B.Pharm, MBA, B.Ed, BCA/BBA, law and other CET courses.",
   site: "cetcell.mahacet.org"},
  {name: "Directorate of Technical Education (DTE), Maharashtra",
   mr: "अभियांत्रिकी, फार्मसी, पॉलिटेक्निक व व्यवस्थापन संस्थांच्या याद्या.",
   hi: "इंजीनियरिंग, फार्मेसी, पॉलिटेक्निक व प्रबंधन संस्थानों की सूचियां।",
   en: "Lists of engineering, pharmacy, polytechnic and management institutes.",
   what: "Technical institute lists and admission information. Search for the official DTE Maharashtra website to get the current address.",
   site: "Official DTE Maharashtra website"},
  {name: "Admission Regulating Authority (ARA) & Fee Regulating Authority (FRA)",
   mr: "विना अनुदानित व्यावसायिक संस्थांतील प्रवेश व फीचे नियमन.",
   hi: "गैर-अनुदानित व्यावसायिक संस्थानों में प्रवेश व फीस का नियमन।",
   en: "Regulation of admissions and fees in unaided professional institutions.",
   what: "Rules under the Maharashtra Unaided Private Professional Educational Institutions (Regulation of Admissions and Fees) Act, 2015, and the approved fees of unaided institutes.",
   site: "maha-ara.org"},
  {name: "Affiliating Universities",
   mr: "प्रत्येक विद्यापीठाच्या संकेतस्थळावर संलग्न महाविद्यालयांची यादी.",
   hi: "हर विश्वविद्यालय की वेबसाइट पर संबद्ध कॉलेजों की सूची।",
   en: "Affiliated-college lists on each university website.",
   what: "Complete lists of colleges affiliated to the university — for example SPPU, University of Mumbai, RTM Nagpur University, SGB Amravati University, Dr. BAM University, Shivaji University, KBC North Maharashtra University, SRTM University and Gondwana University.",
   site: "unipune.ac.in · mu.ac.in · and each university website"},
  {name: "UGC (University Grants Commission)",
   mr: "UGC मान्यताप्राप्त व अनुदानित महाविद्यालयांच्या याद्या.",
   hi: "UGC मान्यता प्राप्त व अनुदानित कॉलेजों की सूचियां।",
   en: "Lists of UGC-recognised and aided colleges.",
   what: "Public lists of colleges recognised under UGC sections, including aided colleges.",
   site: "ugc.gov.in"},
  {name: "AICTE Approved Institutes",
   mr: "अभियांत्रिकी, फार्मसी व व्यवस्थापन संस्थांची मान्यता व प्रवेश क्षमता.",
   hi: "इंजीनियरिंग, फार्मेसी व प्रबंधन संस्थानों की मान्यता व प्रवेश क्षमता।",
   en: "Approval status and intake of engineering, pharmacy and management institutes.",
   what: "AICTE approved-institute dashboard with sanctioned intake per course.",
   site: "facilities.aicte-india.org"},
  {name: "MUHS and Professional Councils",
   mr: "वैद्यकीय/दंत/आयुष/नर्सिंग महाविद्यालये (MUHS) व मान्यता देणाऱ्या परिषदा (NMC, NCTE, BCI, PCI).",
   hi: "चिकित्सा/दंत/आयुष/नर्सिंग कॉलेज (MUHS) व मान्यता देने वाली परिषदें (NMC, NCTE, BCI, PCI)।",
   en: "Medical, dental, AYUSH and nursing colleges (MUHS) and approving councils (NMC, NCTE, BCI, PCI).",
   what: "MUHS affiliated-college lists; check approval with NMC (medical), NCTE (B.Ed), BCI (law) and PCI (pharmacy).",
   site: "muhs.ac.in"},
];
renderDetailCards('grantedSourcesGrid', grantedSources, grantedSourceFields);

const grantedTips = (window.__C&&window.__C.grantedTips)||[
  {title: "Aided Does Not Mean Free",
   mr: "अनुदानित महाविद्यालयातही फी भरावी लागते — फक्त ती सरकारी दराजवळ व कमी असते.",
   hi: "अनुदानित कॉलेज में भी फीस देनी होती है — बस वह सरकारी दर के करीब व कम होती है।",
   en: "Aided colleges still charge fees — they are just low and close to government rates."},
  {title: "Check Course-wise Funding",
   mr: "एकाच महाविद्यालयात काही तुकड्या/अभ्यासक्रम अनुदानित व काही विना अनुदानित असू शकतात (उदा. BA अनुदानित, BBA विना अनुदानित) — अभ्यासक्रमनिहाय तपासा.",
   hi: "एक ही कॉलेज में कुछ डिवीजन/पाठ्यक्रम अनुदानित व कुछ गैर-अनुदानित हो सकते हैं (जैसे BA अनुदानित, BBA गैर-अनुदानित) — पाठ्यक्रम अनुसार जांचें।",
   en: "One college can have aided and unaided divisions (for example BA aided, BBA unaided) — check course by course."},
  {title: "Confirm the Approved Fee",
   mr: "विना अनुदानित व्यावसायिक संस्थेत शुल्क नियामक प्राधिकरणाने (FRA) मंजूर केलेलीच फी भरा व लेखी पावती घ्या; ती त्या विद्यार्थ्यासाठी अभ्यासक्रम संपेपर्यंत बदलत नाही.",
   hi: "गैर-अनुदानित व्यावसायिक संस्थान में शुल्क नियामक प्राधिकरण (FRA) द्वारा स्वीकृत फीस ही दें व लिखित रसीद लें; वह उस छात्र हेतु पाठ्यक्रम पूरा होने तक नहीं बदलती।",
   en: "In an unaided professional institute, pay only the fee approved by the Fee Regulating Authority and get a written receipt; it stays fixed for that student through the course."},
  {title: "Verify Approval Before Paying",
   mr: "AICTE / UGC / NCTE / BCI / PCI / NMC मान्यता व विद्यापीठ संलग्नता अधिकृत संकेतस्थळावर तपासा; \"थेट प्रवेश\" व \"१००% खात्री\" च्या आश्वासनांपासून सावध रहा.",
   hi: "AICTE / UGC / NCTE / BCI / PCI / NMC मान्यता व विश्वविद्यालय संबद्धता आधिकारिक वेबसाइट पर जांचें; \"सीधा प्रवेश\" व \"100% गारंटी\" के वादों से सावधान रहें।",
   en: "Check AICTE / UGC / NCTE / BCI / PCI / NMC approval and university affiliation on official sites; be wary of direct-admission and 100%-guarantee promises."},
  {title: "Cut-offs vs Fees",
   mr: "अनुदानित व सरकारी महाविद्यालयांत फी कमी पण कट-ऑफ जास्त; विना अनुदानितमध्ये कट-ऑफ कमी पण फी जास्त — तुमचे गुण व बजेट दोन्ही पाहून निवडा.",
   hi: "अनुदानित व सरकारी कॉलेजों में फीस कम पर कट-ऑफ अधिक; गैर-अनुदानित में कट-ऑफ कम पर फीस अधिक — अपने अंक व बजट दोनों देखकर चुनें।",
   en: "Aided and government colleges mean low fees but high cut-offs; unaided mean lower cut-offs but higher fees — choose using both your marks and your budget."},
];
const grantedTipsGrid = document.getElementById('grantedTipsGrid');
grantedTips.forEach(tp=>{
  const cd = document.createElement('div'); cd.className = 'card';
  cd.innerHTML = `<h3>${tp.title}</h3><p><span lang-block="mr">${tp.mr}</span><span lang-block="hi">${tp.hi}</span><span lang-block="en">${tp.en}</span></p>`;
  grantedTipsGrid.appendChild(cd);
});

/* ============ DATA: MORE CAREER FIELDS ============ */
const otherFieldDefs = (window.__C&&window.__C.otherFieldDefs)||[
  {key: "path", mr: "🎓 अभ्यासक्रम / मार्ग", hi: "🎓 पाठ्यक्रम / मार्ग", en: "🎓 Courses / Path"},
  {key: "qual", mr: "✅ पात्रता", hi: "✅ पात्रता", en: "✅ Eligibility"},
  {key: "admission", mr: "📝 प्रवेश / निवड", hi: "📝 प्रवेश / चयन", en: "📝 Admission / Selection"},
  {key: "institutes", mr: "🏛 संस्था", hi: "🏛 संस्थान", en: "🏛 Institutes"},
  {key: "fees", mr: "💰 फी", hi: "💰 फीस", en: "💰 Fees"},
  {key: "roles", mr: "💼 करिअर संधी", hi: "💼 करियर अवसर", en: "💼 Career Roles"},
  {key: "note", mr: "ℹ️ टीप", hi: "ℹ️ नोट", en: "ℹ️ Note"},
];
const otherCareers = (window.__C&&window.__C.otherCareers)||[
  {name: "Professor / Lecturer", tag: "Academia",
   mr: "महाविद्यालय/विद्यापीठात सहायक प्राध्यापक ते प्राध्यापक — अध्यापन व संशोधन.",
   hi: "कॉलेज/विश्वविद्यालय में सहायक प्राध्यापक से प्राध्यापक — अध्यापन व शोध।",
   en: "Teaching and research from Assistant Professor to Professor at colleges and universities.",
   path: "Bachelor's → Master's (M.A. / M.Sc. / M.Com. / M.Tech.) → UGC NET or Maharashtra SET → PhD for senior posts.",
   qual: "Master's degree with about 55% marks (50% for reserved categories) in the relevant subject. No upper age limit for Assistant Professor eligibility through NET/SET. PhD holders under UGC 2022 regulations are exempt from NET/SET.",
   admission: "UGC NET is conducted by NTA twice a year (JRF, Assistant Professor eligibility and PhD admission). Maharashtra SET is conducted by Savitribai Phule Pune University.",
   institutes: "Universities and government, aided and private colleges — appointments follow institution advertisements and state selection processes.",
   roles: "Assistant Professor → Associate Professor → Professor; research guide; department head.",
   note: "UGC revises eligibility rules from time to time — check the latest regulations."},
  {name: "Scientist (ISRO / DRDO / BARC / CSIR)", tag: "Research",
   mr: "ISRO, DRDO, BARC, CSIR संस्थांमध्ये शास्त्रज्ञ/अभियंता व संशोधक.",
   hi: "ISRO, DRDO, BARC, CSIR संस्थानों में वैज्ञानिक/इंजीनियर व शोधकर्ता।",
   en: "Scientist, engineer and researcher roles at ISRO, DRDO, BARC and CSIR labs.",
   path: "B.E./B.Tech or M.Sc. → M.Tech / PhD (optional) → recruitment boards. Research route: M.Sc. → CSIR-NET or GATE JRF → PhD.",
   qual: "ISRO Scientist/Engineer SC: B.E./B.Tech with about 65% marks (CGPA 6.84/10) as per the advertisement. DRDO Scientist B: B.E./B.Tech (about 60%) with a valid GATE score. BARC: OCES/DGFS through GATE or the BARC screening test, then one-year training.",
   admission: "ISRO: ICRB — a GATE-score advertisement or its own written test, followed by an interview (varies by advertisement). DRDO: RAC (rac.gov.in). BARC: OCES / DGFS. Websites: isro.gov.in · barc.gov.in.",
   institutes: "For M.Sc./PhD routes: IISc Bengaluru, IISER Pune, TIFR Mumbai, CSIR-NCL Pune, IITs and universities.",
   roles: "Scientist/Engineer, research associate, project scientist.",
   note: "Age limits and vacancies change with every advertisement."},
  {name: "Media & Mass Communication / Journalism", tag: "Media",
   mr: "पत्रकारिता, जाहिरात, जनसंपर्क, रेडिओ-टीव्ही व डिजिटल मीडियातील करिअर.",
   hi: "पत्रकारिता, विज्ञापन, जनसंपर्क, रेडियो-टीवी व डिजिटल मीडिया में करियर।",
   en: "Careers in journalism, advertising, PR, radio-TV and digital media.",
   path: "BJMC / B.A. (Mass Communication) / BMM after Class 12 → M.A. or PG Diploma in Journalism, Advertising & PR, Digital Media after graduation.",
   qual: "UG: Class 12 in any stream (usually about 50%). IIMC PG Diploma: bachelor's degree in any discipline; age limit 25 (General), 28 (OBC), 30 (SC/ST/PwD) on the date in the notification.",
   admission: "UG: CUET-UG, university/college entrance or merit. IIMC: CUET-PG score for most PG Diplomas; own entrance test for regional-language journalism such as Marathi. SIMC Pune: SNAP + GD/PI.",
   institutes: "IIMC (Amravati campus in Maharashtra), Symbiosis Institute of Media & Communication (SIMC) Pune, University of Mumbai and SPPU (Communication & Journalism) and many affiliated colleges.",
   roles: "Reporter, news anchor, editor, PR executive, copywriter, radio/TV producer, digital media strategist.",
   note: "IIMC has reportedly been moving its PG Diplomas to MA degrees — check iimc.gov.in for the current programme names and eligibility."},
  {name: "Filmmaker (Direction, Cinematography, Editing, Sound)", tag: "Film",
   mr: "दिग्दर्शन, छायांकन, संकलन, ध्वनी व पटकथा लेखन — चित्रपट निर्मितीतील करिअर.",
   hi: "निर्देशन, छायांकन, संपादन, ध्वनि व पटकथा लेखन — फिल्म निर्माण में करियर।",
   en: "Direction, cinematography, editing, sound and screenwriting — careers in film-making.",
   path: "Any bachelor's degree → PG Diploma / MFA in Cinema (2–3 years). Private film schools also offer BA and diploma programmes after Class 12.",
   qual: "FTII / SRFTI: bachelor's degree in any discipline (Art Direction needs a related background such as architecture or fine arts).",
   admission: "Joint Entrance Test (JET) written exam, then orientation, interview and (for acting) audition. Apply at ftii.ac.in.",
   institutes: "FTII Pune (government), SRFTI Kolkata (government), Whistling Woods International Mumbai (private).",
   roles: "Director, cinematographer, editor, sound designer, screenwriter, production designer, assistant director.",
   note: "FTII seats are very limited — roughly 10–12 per specialisation (reported)."},
  {name: "Content Creator", tag: "Digital Media",
   mr: "यूट्यूब, इन्स्टाग्राम, पॉडकास्टद्वारे स्वतःचा प्रेक्षकवर्ग तयार करून कमाई.",
   hi: "यूट्यूब, इंस्टाग्राम, पॉडकास्ट के ज़रिए अपना दर्शक वर्ग बनाकर कमाई।",
   en: "Build an audience on YouTube, Instagram or podcasts and earn from it.",
   path: "No mandatory degree. Learn videography, editing, scripting, SEO and analytics; optional BMM / BJMC / digital media courses.",
   qual: "No formal qualification — a smartphone or camera, a clear niche and consistent uploads. Payouts need an adult account holder.",
   admission: "Self-driven. Platform monetisation thresholds apply — YouTube Partner Programme commonly asks 1,000 subscribers + 4,000 public watch-hours in 12 months (or 10 million Shorts views in 90 days); check current rules in YouTube Studio.",
   institutes: "Free creator-education resources from the platforms; film and media schools for formal training.",
   roles: "YouTuber, Instagram creator, podcaster, video editor, social media manager, brand-deal creator.",
   note: "Disclose paid promotions as per advertising/consumer-protection guidelines and keep records for income tax and GST."},
  {name: "Digital Marketing", tag: "Marketing",
   mr: "SEO, सोशल मीडिया, जाहिरात मोहिमा व अ‍ॅनालिटिक्स — वेगाने वाढणारे क्षेत्र.",
   hi: "SEO, सोशल मीडिया, विज्ञापन अभियान व एनालिटिक्स — तेज़ी से बढ़ता क्षेत्र।",
   en: "SEO, social media, ad campaigns and analytics — a fast-growing field.",
   path: "Certificates (free / low-cost) → BBA / BMS / B.Com or any degree + diploma → MBA / PGDM in Marketing or Digital Marketing.",
   qual: "Certificates: anyone with basic computer skills. MBA: bachelor's degree in any discipline (usually 50%+); online or working-executive MBAs may need work experience.",
   admission: "MBA entrance: CAT / MAH-CET / CMAT, NMAT by GMAC (NMIMS) or SNAP (Symbiosis). Free certifications: Google Skillshop (Google Ads, GA4), HubSpot Academy; Meta Blueprint training is free but its certification exam is paid (roughly ₹8,000–12,000).",
   institutes: "NMIMS Mumbai, Symbiosis (SIBM and Symbiosis Institute of Digital & Telecom Management, Pune), DY Patil (Mumbai / Pune).",
   roles: "SEO/SEM executive, social media manager, performance marketer, content strategist, analytics specialist, brand manager.",
   note: "Indicative MBA fees: roughly ₹4L–₹20L+ at NMIMS and about ₹12L–₹15L at Symbiosis, varying by programme and year."},
  {name: "Fine Arts (BFA / MFA)", tag: "Fine Arts",
   mr: "चित्रकला, शिल्पकला, उपयोजित कला — BFA व MFA, MAH-AAC-CET द्वारे प्रवेश.",
   hi: "चित्रकला, मूर्तिकला, अनुप्रयुक्त कला — BFA व MFA, MAH-AAC-CET से प्रवेश।",
   en: "Painting, sculpture and applied arts — BFA and MFA, admission via MAH-AAC-CET.",
   path: "BFA (4 years) → MFA (2 years). Art Teacher Diploma (2 years). Sir J.J. School of Art specialisations: Painting, Sculpture, Metalwork, Ceramics, Textile Design, Interior Decoration.",
   qual: "BFA: Class 12 in any stream with at least 45% marks. MFA: BFA degree (about 45%), merit-based on BFA marks at Sir J.J.",
   admission: "BFA: MAH-AAC-CET by the Maharashtra State CET Cell, then CAP counselling at cetcell.mahacet.org (application fee reported as ₹1,700 General / ₹1,200 reserved). No management quota at the government institutes.",
   institutes: "Sir J.J. School of Art (Mumbai, since 1878), Sir J.J. Institute of Applied Art (Mumbai), other government and private art colleges in Maharashtra.",
   roles: "Painter, sculptor, illustrator, art teacher, graphic / textile designer, interior decorator, gallery or museum professional, art director."},
  {name: "Photography & Cinematography", tag: "Photography",
   mr: "प्रमाणपत्रापासून M.Des पर्यंत — छायाचित्रण व सिनेमॅटोग्राफीचे अभ्यासक्रम.",
   hi: "सर्टिफिकेट से M.Des तक — फोटोग्राफी व सिनेमैटोग्राफी पाठ्यक्रम।",
   en: "From certificates to M.Des — photography and cinematography courses.",
   path: "Certificate (weeks–months) → Diploma (up to 1 year) → B.Voc / BA / BFA (3–4 years) → M.Des / MFA. Cinematography: FTII PG Diploma (3 years).",
   qual: "UG / diploma: Class 12 in any stream (private institutes usually 50–60%; a portfolio helps). PG: bachelor's degree.",
   admission: "NID M.Des Photography Design: NID DAT (prelims → studio test → interview). Private schools such as Symbiosis use their own entrance / interview; many universities admit on merit.",
   institutes: "Maharashtra: Symbiosis School of Photography (Pune), MIT-WPU School of Photography (Pune), SGBAU Amravati (B.Voc Photography & Videography), RTMNU Nagpur (MFA Photography), MGM University Chhatrapati Sambhajinagar, Tilak Maharashtra Vidyapeeth Pune. National: NID Gandhinagar (M.Des, 30 months).",
   roles: "Photojournalist, fashion / product / wildlife / wedding photographer, cinematographer, photo editor, visual storyteller.",
   note: "Fees vary widely — roughly ₹8,000 (government MFA) to ₹11–13 lakh (private 3-year degrees) and about ₹10 lakh for NID M.Des; verify on the institute site."},
  {name: "Acting", tag: "Performing Arts",
   mr: "FTII, NSD व खाजगी संस्थांमधून अभिनय प्रशिक्षण — चित्रपट, रंगभूमी, OTT.",
   hi: "FTII, NSD व निजी संस्थानों से अभिनय प्रशिक्षण — फिल्म, रंगमंच, OTT।",
   en: "Acting training at FTII, NSD and private schools — film, theatre, OTT.",
   path: "Short courses (3 months–1 year) → FTII PG Diploma in Screen Acting (2 years) or NSD Diploma in Dramatic Arts (3 years) → theatre, TV, film, OTT.",
   qual: "FTII: bachelor's degree in any discipline. NSD: graduation in any discipline; age limit around 18–30 (relaxable for SC/ST) and documented theatre experience as per the brochure.",
   admission: "FTII: JET written test → interview and audition (about 10 seats). NSD: multi-stage selection (preliminary round, workshop, interview), about 30 seats, small fee plus monthly stipend (as reported). Websites: ftii.ac.in · nsd.gov.in.",
   institutes: "FTII Pune, NSD New Delhi, Whistling Woods International Mumbai, Roshan Taneja School of Acting, Barry John Acting Studio.",
   roles: "Film / TV / OTT actor, theatre artist, voice-over artist, casting director, acting coach.",
   note: "FTII total fees are reported around ₹1–1.5 lakh; verify before applying."},
  {name: "Engineering — All Branches", tag: "Engineering",
   mr: "सर्व अभियांत्रिकी शाखा — पदवीनंतर खाजगी, सरकारी व PSU संधी.",
   hi: "सभी इंजीनियरिंग शाखाएं — डिग्री के बाद निजी, सरकारी व PSU अवसर।",
   en: "All engineering branches — private, government and PSU opportunities after the degree.",
   path: "B.E./B.Tech (4 years) in Computer, IT, Mechanical, Civil, Electrical, ENTC, Chemical, Instrumentation, AI & Data Science, Robotics, Biomedical, Automobile, Production, Textile, Mining and more → M.Tech / MBA / PhD or jobs.",
   qual: "Class 12 with Physics, Chemistry and Mathematics; diploma holders can join in the second year (lateral entry).",
   admission: "MHT-CET + CAP (Maharashtra), JEE Main / JoSAA (NITs, IIITs, IITs). See the Exams and Colleges tabs.",
   institutes: "COEP, VJTI, VNIT Nagpur, PICT, Walchand Sangli, ICT Mumbai and many more (Colleges tab).",
   roles: "Computer/IT — software, data, cybersecurity. Mechanical — design, manufacturing, automotive. Civil — construction, infrastructure. Electrical — power, energy. ENTC — telecom, embedded. Chemical — process, refinery, fertiliser. Instrumentation — automation. Biomedical — medical devices.",
   note: "Government routes: GATE-based PSUs (e.g., IOCL, ONGC, NTPC, BHEL), UPSC Engineering Services, SSC JE, MPSC Engineering Services, railway JE / ALP."},
  {name: "Chemical & Fertiliser Industry", tag: "Chemical",
   mr: "रासायनिक व खत उद्योग — RCF, NFL, IFFCO सारख्या कंपन्यांतील संधी.",
   hi: "रासायनिक व उर्वरक उद्योग — RCF, NFL, IFFCO जैसी कंपनियों में अवसर।",
   en: "Chemical and fertiliser industry — opportunities at RCF, NFL, IFFCO and similar companies.",
   path: "Diploma in Chemical Engineering (after Class 10) / B.Sc. Chemistry or Industrial Chemistry / B.E.-B.Tech in Chemical, Chemical Technology or Petrochemical → M.Tech / M.Sc. / PhD. Agriculture route: B.Sc. Agriculture → M.Sc. Soil Science & Agricultural Chemistry.",
   qual: "B.E./B.Tech: Class 12 PCM + MHT-CET / JEE. RCF Management Trainee (Chemical): regular 4-year B.E./B.Tech in Chemical / Chemical Technology / Petrochemical with about 60% marks (55% SC/ST); maximum age about 27 as per the notification.",
   admission: "RCF Management Trainee: the recent notification used the company's own computer-based test followed by interview (earlier cycles used GATE). Other PSUs and private firms recruit through GATE, own tests or campus placement. Check rcfltd.com careers.",
   institutes: "ICT Mumbai (chemical technology), COEP, VJTI, government polytechnics (diploma), MPKV Rahuri and other agricultural universities (soil science / agricultural chemistry).",
   roles: "Process / production engineer, plant operator, quality (CC-lab) chemist, safety officer, R&D chemist, fertiliser sales and agronomy.",
   note: "Major employers: RCF (Mumbai — Chembur and Thal), NFL, FACT, IFFCO, KRIBHCO, Chambal Fertilisers and private chemical and pharma companies. Vacancies and pay vary yearly."},
  {name: "Teaching — B.Ed, D.El.Ed, M.Ed & TET", tag: "Teaching",
   mr: "शिक्षक होण्याचे मार्ग — D.El.Ed, B.Ed, M.Ed व शिक्षक पात्रता परीक्षा (TET).",
   hi: "शिक्षक बनने के मार्ग — D.El.Ed, B.Ed, M.Ed व शिक्षक पात्रता परीक्षा (TET)।",
   en: "Routes into teaching — D.El.Ed, B.Ed, M.Ed and the Teacher Eligibility Test (TET).",
   path: "After Class 12: D.El.Ed (2 years, primary teaching) or a 4-year integrated B.A./B.Sc.-B.Ed (ITEP, as per NCTE). After graduation: B.Ed (2 years). After B.Ed: M.Ed (2 years); 3-year Integrated B.Ed-M.Ed after a master's degree. Physical education: B.P.Ed / M.P.Ed.",
   qual: "B.Ed: bachelor's or master's degree with at least 50% marks (45% for reserved categories of Maharashtra); 55% / 50% for engineering, management, IT, law and agriculture graduates; final-year students may apply; no upper age limit. M.Ed: B.Ed, an integrated B.Ed degree or D.El.Ed. Integrated B.Ed-M.Ed: a postgraduate degree with 55% (50% reserved).",
   admission: "MAH B.Ed CET, M.Ed CET, B.Ed-M.Ed Integrated CET and M.P.Ed CET conducted by the State CET Cell (cetcell.mahacet.org) around March — computer-based; the B.Ed CET is 90 minutes, 100 marks, in English and Marathi — followed by CAP counselling. Most Maharashtra B.Ed colleges admit through the CET; a few private colleges allow direct admission.",
   institutes: "BTTC Colaba (Mumbai), Hansraj Jivandas College of Education, K J Somaiya College of Education, RTMNU Nagpur and many University of Mumbai / SPPU affiliated colleges.",
   roles: "Primary, secondary and higher-secondary teacher, school principal (with experience), education officer, curriculum / e-learning designer; B.Ed college lecturer with M.Ed + NET/SET.",
   note: "To teach Classes 1–8 you must also pass the Teacher Eligibility Test — MAHA TET (Maharashtra) or CTET (CBSE). Maharashtra school teacher recruitment runs through the state's centralised process (Pavitra portal) — check the latest notices."},
  {name: "M.A. & Other Postgraduate Degrees (M.Com., MSW, MLISc)", tag: "Postgraduate",
   mr: "M.A., M.Com., MSW, ग्रंथालय शास्त्र — विषयातील विशेष पदव्युत्तर पदव्या; अध्यापन, स्पर्धा परीक्षा व संशोधनासाठी.",
   hi: "M.A., M.Com., MSW, पुस्तकालय विज्ञान — विषय की विशेष स्नातकोत्तर डिग्रियां; अध्यापन, प्रतियोगी परीक्षा व शोध हेतु।",
   en: "M.A., M.Com., MSW, library science and similar postgraduate degrees — for teaching, competitive exams and research.",
   path: "Bachelor's degree → 2-year Master's (M.A. in English, Marathi, Hindi, History, Economics, Psychology, Political Science, Sociology and more; M.Com.; M.Sc.; MSW; Master of Library & Information Science) → NET/SET → PhD.",
   qual: "Bachelor's degree, usually in the same or a related subject, with marks as set by the university (often about 45–50%); MSW and Psychology accept graduates from several streams.",
   admission: "Merit or a university entrance test at state universities (University of Mumbai, SPPU, RTMNU and others); CUET-PG for central universities; TISS-NET for MSW at TISS. Check each university's PG admission notice.",
   institutes: "University departments and affiliated colleges across Maharashtra; TISS Mumbai for social work; central universities through CUET-PG.",
   roles: "Lecturer / Assistant Professor (after NET/SET), civil services aspirant, journalist, counsellor or psychologist (with specialisation), social worker, librarian, researcher, policy and content analyst.",
   note: "A master's degree with about 55% marks plus NET/SET is the route to a college lectureship — see the Professor card."},
  {name: "Commercial Pilot (CPL)", tag: "Aviation",
   mr: "DGCA चा व्यावसायिक वैमानिक परवाना (CPL) — बारावी (भौतिकशास्त्र-गणित), वैद्यकीय तपासणी व २०० उड्डाण तास.",
   hi: "DGCA का वाणिज्यिक पायलट लाइसेंस (CPL) — 12वीं (भौतिकी-गणित), चिकित्सा जांच व 200 उड़ान घंटे।",
   en: "DGCA Commercial Pilot Licence (CPL) — Class 12 (Physics-Maths), medical fitness and 200 flying hours.",
   path: "Class 12 → DGCA Class 2 medical and computer number → Student Pilot Licence (from age 17) → ground school and six DGCA written exams (five theory papers + RTR(A) radio telephony) → about 200 flying hours at a DGCA-approved flying school (Private Pilot Licence along the way) → Class 1 medical + skill test → CPL (age 18+) → airline recruitment.",
   qual: "Class 12 with Physics and Mathematics (DGCA recommended relaxing this rule in 2025 — confirm the current rule before enrolling; non-science students can complete the subjects through NIOS). Age 17 to start and 18 for the CPL. DGCA Class 2 medical to begin and Class 1 for the CPL. Good English. Flying schools commonly ask for 50–60%.",
   admission: "Apply directly to a DGCA-approved flying school or an airline cadet programme; some use their own aptitude tests and interviews. Get the Class 1 medical done before paying flying fees.",
   institutes: "IGRUA Raebareli (government), Bombay Flying Club (Mumbai), CAE Oxford Aviation Academy (Gondia, Maharashtra) and other DGCA-approved flying training organisations; airline cadet programmes (for example IndiGo partners, Air India, Akasa).",
   fees: "Roughly ₹40–60 lakh for the complete CPL course (reported); DGCA exam fees are extra. Cadet programmes and education loans can reduce the upfront burden (see the Education Loan tab).",
   roles: "Airline first officer, later captain; charter / corporate pilot; flight instructor; cargo or helicopter pilot with the relevant rating.",
   note: "Flying training takes about 12–20 months. DGCA sets no upper age limit for the CPL, but airline cadet schemes have age caps, and finding a job after the CPL can take time — plan finances carefully."},
  {name: "Aeronautical / Aerospace Engineering & Aircraft Maintenance (AME)", tag: "Aviation",
   mr: "विमान व अंतराळयान रचना (B.Tech) किंवा विमान देखभाल अभियांत्रिकी (AME — DGCA CAR-147) — दोन वेगळे मार्ग.",
   hi: "विमान व अंतरिक्ष यान डिज़ाइन (B.Tech) या विमान रखरखाव इंजीनियरिंग (AME — DGCA CAR-147) — दो अलग मार्ग।",
   en: "Aircraft and spacecraft design (B.Tech) or aircraft maintenance (AME, DGCA CAR-147) — two different routes.",
   path: "Design route: B.Tech / B.E. in Aeronautical or Aerospace Engineering (4 years) → M.Tech or jobs. Maintenance route: DGCA-approved AME / B.Sc Aviation programmes (about 3 years) → B1 (mechanical) or B2 (avionics) licence → airline / MRO engineer.",
   qual: "Class 12 with Physics, Chemistry and Mathematics, usually 45–50% minimum, for both routes.",
   admission: "B.Tech: MHT-CET + CAP or JEE Main; IIT Bombay through JEE Advanced; M.Tech at DIAT Pune through GATE. AME: institute-level admission (some use an AME CET or merit) — confirm the institute holds DGCA CAR-147 approval.",
   institutes: "B.Tech in Maharashtra: IIT Bombay, MIT-ADT Pune, Sandip University Nashik, Ajeenkya DY Patil University Pune, Amity University Mumbai, A.C. Patil College of Engineering Navi Mumbai, Sanjay Ghodawat University Kolhapur, TGPCET Nagpur. AME: for example Indira Institute of Aircraft Engineering (IIAE) Pune, approved under DGCA CAR-147 for B1.1, B1.3 and B2.",
   fees: "B.Tech listings show roughly ₹4.8–5.7 lakh in total (A.C. Patil, Sandip), about ₹10 lakh (MIT-ADT, ADYPU) and about ₹12 lakh (Amity) — verify every year.",
   roles: "Aerospace design / stress / propulsion engineer (HAL, DRDO, ISRO, private firms), aircraft maintenance engineer (airlines, MRO), quality and certification engineer, aviation operations roles.",
   note: "DGCA approval decides whether an AME licence is valid — verify the institute on the DGCA website. A B.Tech in aeronautical engineering does not give a pilot licence; that needs separate CPL training."},
  {name: "ICWA / CMA (Cost & Management Accountancy)", tag: "Commerce",
   mr: "ICMAI (पूर्वीचे ICWAI) चा CMA अभ्यासक्रम — कॉस्ट व व्यवस्थापन लेखाशास्त्र; फाउंडेशन → इंटरमिजिएट → फायनल.",
   hi: "ICMAI (पूर्व ICWAI) का CMA पाठ्यक्रम — कॉस्ट व प्रबंधन लेखांकन; फाउंडेशन → इंटरमीडिएट → फाइनल।",
   en: "ICMAI (formerly ICWAI) CMA course — cost and management accounting; Foundation → Intermediate → Final.",
   path: "Foundation (after Class 12) → Intermediate → Final + practical training. Graduates skip Foundation through direct entry.",
   qual: "Foundation: Class 12 pass in any stream (registration is allowed after Class 10, but the exam needs Class 12). Intermediate: Foundation pass, or a graduate degree in any discipline except Fine Arts (direct entry), or CA Intermediate / CS Foundation. Final: both Intermediate groups plus practical training (about 15 months, reduced in some cases). No age limit.",
   admission: "No entrance exam — register online with ICMAI (icmai.in). Exams are held twice a year (June and December); pass 40% in each paper and 50% aggregate per group. Registration is valid for 7 years.",
   institutes: "ICMAI chapters and coaching centres in Mumbai, Pune, Nagpur and other cities; self-study is also common.",
   fees: "ICMAI registration fees are reported around ₹6,000 (Foundation), ₹23,100 (Intermediate) and ₹25,000 (Final), excluding coaching and exam fees — verify current fees.",
   roles: "Cost accountant, management accountant, financial analyst, internal auditor, cost auditor, finance manager / CFO track in manufacturing and PSU firms.",
   note: "Related courses: CA (ICAI) — register after Class 10, Foundation exam after Class 12, direct entry to Intermediate for commerce graduates with 55% or other graduates with 60%, exams thrice a year. CS (ICSI) — CSEET after Class 12; graduates enter Executive level directly. Check icai.org and icsi.edu."},
  {name: "SAP (ERP) Modules & Certification", tag: "IT / ERP",
   mr: "SAP ERP मॉड्यूल — FICO, MM, SD, PP, ABAP, S/4HANA; कंपन्यांतील व्यवसाय प्रणाली सांभाळण्याचे कौशल्य.",
   hi: "SAP ERP मॉड्यूल — FICO, MM, SD, PP, ABAP, S/4HANA; कंपनियों की व्यावसायिक प्रणाली संभालने का कौशल।",
   en: "SAP ERP modules — FICO, MM, SD, PP, ABAP, S/4HANA; skills to run business systems inside companies.",
   path: "Any graduation → short SAP module course (about 2–4 months with live-system practice) → optional SAP certification → junior SAP consultant. Module choice: Commerce / MBA → FICO or HCM; engineering → MM, SD, PP, PM; CS / IT → ABAP, Basis.",
   qual: "No strict prerequisite for basic modules — any graduate can learn SAP; a commerce or finance background helps FICO and computer science / IT helps ABAP. Employers often prefer a degree plus a certificate and project work.",
   admission: "Enrol with an SAP-authorised training partner (SAP's Training Shop lists authorised centres) or start free on SAP Learning; the official SAP certification exam is booked separately through SAP (open-book format from 2026).",
   institutes: "SAP-authorised training partners and SAP Learning (free learning journeys); many institutes in Pune and Mumbai run module batches.",
   fees: "Module training is typically ₹20,000–₹60,000 in Pune and Mumbai (premium programmes up to about ₹2 lakh). SAP's India page lists a two-attempt certification package at about ₹26,000; other sources quote ₹30,000–₹55,000 per exam plus GST — check SAP's page.",
   roles: "SAP functional consultant (FICO, MM, SD, PP), SAP ABAP developer, SAP Basis administrator, SAP analyst, support consultant.",
   note: "Be careful with 100% placement promises — ask for the SAP partner status, trainer credentials and a demo class before paying."},
];
renderDetailCards('otherCareersGrid', otherCareers, otherFieldDefs);

/* ============ DATA: FINANCE COMPANIES FOR EDUCATION LOANS ============ */
const financeCompanies = (window.__C&&window.__C.financeCompanies)||[
  {name: "State Bank of India (SBI)", type: "Public Sector Bank", collateral: "Collateral-free up to ₹7.5L; above that, collateral required", site: "sbi.co.in"},
  {name: "Bank of Baroda", type: "Public Sector Bank", collateral: "Collateral-free up to ₹7.5L; above that, collateral required", site: "bankofbaroda.in"},
  {name: "Punjab National Bank (PNB)", type: "Public Sector Bank", collateral: "Collateral-free up to ₹7.5L; above that, collateral required", site: "pnbindia.in"},
  {name: "HDFC Credila", type: "NBFC (specialised education lender)", collateral: "Collateral-free options available for select institutes/courses", site: "hdfccredila.com"},
  {name: "Avanse Financial Services", type: "NBFC (specialised education lender)", collateral: "Collateral-free options for select premier institutes", site: "avanse.com"},
  {name: "Auxilo Finserve", type: "NBFC (specialised education lender)", collateral: "Collateral-free for select premier institutes", site: "auxilo.com"},
  {name: "InCred Finance", type: "NBFC", collateral: "Faster processing; collateral requirement varies by profile", site: "incred.com"},
  {name: "Prodigy Finance", type: "International lender (study abroad only)", collateral: "No collateral required; for admits at partner global universities", site: "prodigyfinance.com"},
];
const financeCoRows = document.getElementById('financeCoRows');
financeCompanies.forEach(f=>{
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><b>${f.name}</b></td><td>${f.type}</td><td style="font-size:12px;">${f.collateral}</td><td class="mono">${f.site}</td>`;
  financeCoRows.appendChild(tr);
});

/* ============ DATA: LOAN AMOUNT BY COURSE/DESTINATION ============ */
const loanAmounts = (window.__C&&window.__C.loanAmounts)||[
  {course: "UG in India (Engineering/Medical/Commerce etc.)", amount: "Up to ₹10L - ₹12L", collateralFree: "Yes, up to ₹7.5L"},
  {course: "PG in India — MBA/M.Tech/M.Pharm", amount: "₹10L - ₹20L", collateralFree: "Yes, up to ₹7.5L"},
  {course: "PG in India — MD/MS (Medical)", amount: "₹15L - ₹30L", collateralFree: "Rarely — usually needs collateral"},
  {course: "UG Abroad (USA/UK/Canada/Australia)", amount: "₹20L - ₹40L", collateralFree: "Sometimes, for top-ranked universities"},
  {course: "PG Abroad — MS (Engineering/Tech)", amount: "₹30L - ₹60L", collateralFree: "Yes, at select NBFCs for top-100 ranked universities"},
  {course: "PG Abroad — MBA (Top B-Schools)", amount: "₹40L - ₹1 Cr+", collateralFree: "Yes, at select NBFCs for top global B-schools"},
];
const loanAmountRows = document.getElementById('loanAmountRows');
loanAmounts.forEach(l=>{
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><b>${l.course}</b></td><td class="mono">${l.amount}</td><td>${l.collateralFree}</td>`;
  loanAmountRows.appendChild(tr);
});

/* ============ DATA: INTERNSHIP & EARNING WHILE STUDYING ============ */
const internEarn = (window.__C&&window.__C.internEarn)||[
  {title: "On-Campus Placement Cell Internships", mr: "बहुतांश महाविद्यालयांत ६-८ आठवड्यांची सशुल्क इंटर्नशिप अनिवार्य असते — स्टायपेंड साधारण ₹५,०००-₹२५,०००/महिना, कंपनी व शहरानुसार बदलते.",
   hi: "अधिकांश कॉलेजों में 6-8 सप्ताह की सवैतनिक इंटर्नशिप अनिवार्य होती है — स्टाइपेंड सामान्यतः ₹5,000-₹25,000/माह, कंपनी व शहर अनुसार बदलता है।",
   en: "Most colleges have a compulsory 6-8 week paid internship — stipend typically ₹5,000-₹25,000/month, varying by company and city."},
  {title: "Internship Portals (India)", mr: "Internshala, LinkedIn, AICTE इंटर्नशिप पोर्टल यांवर पार्ट-टाइम व रिमोट इंटर्नशिप शोधता येतात — अभ्यासासोबतच कमाई शक्य.",
   hi: "Internshala, LinkedIn, AICTE इंटर्नशिप पोर्टल पर पार्ट-टाइम व रिमोट इंटर्नशिप ढूंढी जा सकती हैं — पढ़ाई के साथ कमाई संभव।",
   en: "Internshala, LinkedIn, and the AICTE Internship Portal list part-time & remote internships — lets you earn alongside your studies."},
  {title: "Work While Studying Abroad", mr: "UK, कॅनडा, ऑस्ट्रेलिया, जर्मनी — विद्यार्थी व्हिसावर साधारण आठवड्याला २० तास काम करण्याची परवानगी असते (सुट्टीत पूर्णवेळ). यातून राहणीमान खर्च व काही कर्ज हप्ते भागवता येतात.",
   hi: "UK, कनाडा, ऑस्ट्रेलिया, जर्मनी — छात्र वीज़ा पर सामान्यतः सप्ताह में 20 घंटे काम की अनुमति होती है (छुट्टियों में पूर्णकालिक)। इससे रहने का खर्च व कुछ ऋण किश्तें चुकाई जा सकती हैं।",
   en: "UK, Canada, Australia, Germany — student visas typically allow ~20 hours/week of work during term (full-time during holidays). This can cover living costs and some loan instalments."},
  {title: "Teaching/Research Assistantships (Abroad)", mr: "अनेक परदेशी विद्यापीठांत TA/RA पदे मिळाल्यास शिक्षण शुल्कात सूट व मासिक स्टायपेंड मिळतो — विशेषतः M.S./Ph.D. विद्यार्थ्यांसाठी उपयुक्त, कर्जाचा बोजा मोठ्या प्रमाणात कमी होतो.",
   hi: "कई विदेशी विश्वविद्यालयों में TA/RA पद मिलने पर शिक्षण शुल्क में छूट व मासिक स्टाइपेंड मिलता है — विशेषकर M.S./Ph.D. छात्रों हेतु उपयोगी, ऋण का बोझ काफी हद तक कम होता है।",
   en: "Teaching/Research Assistant (TA/RA) roles at many foreign universities offer tuition waivers plus a monthly stipend — especially useful for MS/Ph.D. students, significantly reducing the loan burden."},
  {title: "Pay Simple Interest During the Moratorium", mr: "अभ्यासक्रम सुरू असताना कर्जावरील व्याज भरत राहिल्यास (Simple Interest Scheme), पदवीनंतरचा एकूण परतफेडीचा बोजा मोठ्या प्रमाणात कमी होतो — इंटर्नशिप/पार्ट-टाइम कमाईतून हे शक्य आहे.",
   hi: "पढ़ाई के दौरान ही ऋण पर ब्याज चुकाते रहने से (Simple Interest Scheme), स्नातक होने के बाद कुल चुकौती का बोझ काफी हद तक कम हो जाता है — इंटर्नशिप/पार्ट-टाइम कमाई से यह संभव है।",
   en: "Paying simple interest on the loan while still studying (Simple Interest Scheme) significantly reduces the total repayment burden after graduation — internship/part-time earnings can fund this."},
  {title: "Freelancing & Remote Skills", mr: "कोडिंग, डिझाईन, कंटेंट रायटिंग, डेटा अ‍ॅनालिसिस यांसारखी कौशल्ये शिकून Upwork/Fiverr सारख्या प्लॅटफॉर्मवर फ्रीलान्स काम करून जागतिक स्तरावर कमाई शक्य.",
   hi: "कोडिंग, डिज़ाइन, कंटेंट राइटिंग, डेटा एनालिसिस जैसे कौशल सीखकर Upwork/Fiverr जैसे प्लेटफॉर्म पर फ्रीलांस काम करके वैश्विक स्तर पर कमाई संभव।",
   en: "Learning skills like coding, design, content writing, or data analysis and freelancing on platforms like Upwork/Fiverr can bring in global-rate earnings."},
];
const internEarnGrid = document.getElementById('internEarnGrid');
internEarn.forEach(i=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${i.title}</h3><p><span lang-block="mr">${i.mr}</span><span lang-block="hi">${i.hi}</span><span lang-block="en">${i.en}</span></p>`;
  internEarnGrid.appendChild(c);
});

/* ============ DATA: FOREIGN LANGUAGE / PROFICIENCY EXAMS ============ */
const langExams = (window.__C&&window.__C.langExams)||[
  {name:'IELTS (English)', duration:'2 hrs 45 min', fee:'₹17,000 - ₹19,000 (Academic/General); ₹18,250 (UKVI)',
   centres:'British Council & IDP India centres — available in Mumbai, Pune, Nagpur, Nashik & most major cities',
   phone:'Book & check nearest centre at ieltsidpindia.com or britishcouncil.in',
   mr:'सर्वाधिक स्वीकारली जाणारी इंग्रजी भाषा चाचणी — UK, ऑस्ट्रेलिया, कॅनडासाठी आवश्यक.', hi:'सबसे अधिक स्वीकृत अंग्रेज़ी भाषा परीक्षा — UK, ऑस्ट्रेलिया, कनाडा हेतु आवश्यक।', en:'Most widely accepted English test — required for UK, Australia, Canada.'},
  {name:'TOEFL iBT (English)', duration:'~2 hrs', fee:'~$185-195 (~₹15,500-16,500)',
   centres:'ETS-authorised test centres — available in Mumbai, Pune & major Indian cities; also available online (Home Edition)',
   phone:'Book & check nearest centre at ets.org/toefl',
   mr:'अमेरिकेतील विद्यापीठांसाठी सर्वाधिक मान्यताप्राप्त इंग्रजी चाचणी.', hi:'अमेरिका के विश्वविद्यालयों हेतु सर्वाधिक मान्यता प्राप्त अंग्रेज़ी परीक्षा।', en:'The most widely recognised English test for US universities.'},
  {name:'PTE Academic (English)', duration:'~2 hrs', fee:'₹18,900 (incl. GST)',
   centres:'Pearson test centres — available in Mumbai, Pune & major cities; near-daily test dates',
   phone:'Book & check nearest centre at pearsonpte.com',
   mr:'जलद निकाल (सुमारे ४८ तासांत) — ऑस्ट्रेलिया व UK व्हिसासाठी लोकप्रिय.', hi:'तेज़ परिणाम (लगभग 48 घंटों में) — ऑस्ट्रेलिया व UK वीज़ा हेतु लोकप्रिय।', en:'Fast results (~48 hours) — popular for Australia & UK visas.'},
  {name:'DELF / DALF (French)', duration:'~1.5 hrs (A1) to ~4 hrs (C2), varies by level', fee:'~₹3,000 - ₹8,000 depending on level',
   centres:'Alliance Française de Bombay (Churchgate, Mumbai) & Alliance Française de Pune',
   phone:'Mumbai: 022-2203 5993 · Pune: +91 98 23 59 85 38',
   mr:'फ्रेंच भाषा प्रावीण्याचे अधिकृत प्रमाणपत्र — फ्रान्समधील शिक्षण/नोकरीसाठी उपयुक्त.', hi:'फ्रेंच भाषा प्रवीणता का आधिकारिक प्रमाणपत्र — फ्रांस में शिक्षा/नौकरी हेतु उपयोगी।', en:"Official French proficiency certification — useful for study/work in France."},
  {name:'Goethe-Zertifikat / TestDaF (German)', duration:'~1.5 hrs (A1) to ~3.5 hrs (higher levels)', fee:'~₹3,000 - ₹9,000 depending on level',
   centres:'Goethe-Institut / Max Mueller Bhavan — Mumbai, Pune, New Delhi',
   phone:'Mumbai: +91 9167403569 · Pune: +91 20 6902 2320',
   mr:'जर्मन भाषा प्रावीण्य प्रमाणपत्र — जर्मनीतील शिक्षण व नोकरीसाठी अनिवार्य.', hi:'जर्मन भाषा प्रवीणता प्रमाणपत्र — जर्मनी में शिक्षा व नौकरी हेतु अनिवार्य।', en:"German proficiency certificate — mandatory for study & work in Germany."},
  {name:'DELE (Spanish)', duration:'~2-4 hrs depending on level', fee:'~₹4,000 - ₹9,000 depending on level',
   centres:'Instituto Cervantes, New Delhi (exam centre for India)',
   phone:'Check delhi.cervantes.es for current exam schedule & contact',
   mr:'स्पॅनिश भाषा प्रावीण्याचे जागतिक मान्यताप्राप्त प्रमाणपत्र.', hi:'स्पेनिश भाषा प्रवीणता का वैश्विक मान्यता प्राप्त प्रमाणपत्र।', en:'Globally recognised certificate of Spanish proficiency.'},
  {name:'JLPT (Japanese)', duration:'~105-170 min depending on level (N5-N1)', fee:'~₹1,500 - ₹2,000',
   centres:'Conducted twice a year (July & December) at select centres incl. Mumbai & Pune — via local Japanese language institutes',
   phone:'Check jlpt.jp or your nearest Japanese language institute for registration',
   mr:'जपानमधील नोकरी व शिक्षणासाठी आवश्यक भाषा प्रमाणपत्र — वर्षातून दोनदा.', hi:'जापान में नौकरी व शिक्षा हेतु आवश्यक भाषा प्रमाणपत्र — वर्ष में दो बार।', en:'Language certificate needed for jobs & study in Japan — held twice a year.'},
  {name:'TOPIK (Korean)', duration:'~200 min (combined levels)', fee:'~₹1,000 - ₹1,500',
   centres:'Korean Cultural Centre India, New Delhi',
   phone:'Check overseas.topik.go.kr for exam dates & registration',
   mr:'दक्षिण कोरियात शिक्षण व नोकरीसाठी आवश्यक कोरियन भाषा चाचणी.', hi:'दक्षिण कोरिया में शिक्षा व नौकरी हेतु आवश्यक कोरियाई भाषा परीक्षा।', en:'Korean language test required for study & work in South Korea.'},
];
const langExamGrid = document.getElementById('langExamGrid');
const langExamLabels = (window.__C&&window.__C.langExamLabels)||{
  duration:{mr:'⏱ कालावधी',hi:'⏱ अवधि',en:'⏱ Duration'},
  fee:{mr:'💰 शुल्क',hi:'💰 शुल्क',en:'💰 Fee'},
  centres:{mr:'🏫 शिकवणी केंद्रे',hi:'🏫 शिक्षण केंद्र',en:'🏫 Teaching Centres'},
  phone:{mr:'☎️ संपर्क',hi:'☎️ संपर्क',en:'☎️ Contact'}
};
langExams.forEach(x=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${x.name}</h3>
    <p><span lang-block="mr">${x.mr}</span><span lang-block="hi">${x.hi}</span><span lang-block="en">${x.en}</span></p>
    <div class="detail">
      <div><b><span lang-block="mr">${langExamLabels.duration.mr}</span><span lang-block="hi">${langExamLabels.duration.hi}</span><span lang-block="en">${langExamLabels.duration.en}</span>:</b> ${x.duration}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${langExamLabels.fee.mr}</span><span lang-block="hi">${langExamLabels.fee.hi}</span><span lang-block="en">${langExamLabels.fee.en}</span>:</b> ${x.fee}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${langExamLabels.centres.mr}</span><span lang-block="hi">${langExamLabels.centres.hi}</span><span lang-block="en">${langExamLabels.centres.en}</span>:</b> ${x.centres}</div>
      <div style="margin-top:4px;"><b><span lang-block="mr">${langExamLabels.phone.mr}</span><span lang-block="hi">${langExamLabels.phone.hi}</span><span lang-block="en">${langExamLabels.phone.en}</span>:</b> ${x.phone}</div>
    </div>`;
  c.addEventListener('click', ()=>c.classList.toggle('open'));
  langExamGrid.appendChild(c);
});

/* ============ DATA: AUTHORISED OVERSEAS JOB SUPPORT ============ */
const overseasJobSupport = (window.__C&&window.__C.overseasJobSupport)||[
  {name:'Protector General of Emigrants (PGE)', mr:'परराष्ट्र मंत्रालयाअंतर्गत — परदेशी नोकरीसाठीच्या भरती एजंटांना अधिकृत नोंदणी देणारी व नियंत्रित करणारी संस्था.',
   hi:'विदेश मंत्रालय के अंतर्गत — विदेश नौकरी हेतु भर्ती एजेंटों को आधिकारिक पंजीकरण देने व नियंत्रित करने वाली संस्था।',
   en:'Under the Ministry of External Affairs — the authority that registers and regulates overseas recruiting agents.',
   contact:'Website: mea.gov.in (search "Protector General of Emigrants")'},
  {name:'eMigrate Portal', mr:'१,८००हून अधिक नोंदणीकृत खाजगी भरती एजन्सींची अधिकृत यादी — कोणतीही एजन्सी अधिकृत आहे का हे इथे पडताळा.',
   hi:'1,800 से अधिक पंजीकृत निजी भर्ती एजेंसियों की आधिकारिक सूची — कोई भी एजेंसी अधिकृत है या नहीं यहां जांचें।',
   en:'The official list of 1,800+ registered private recruiting agencies — verify whether any agency is authorised here.',
   contact:'Website: emigrate.gov.in'},
  {name:'Protector of Emigrants (POE) — Regional Offices', mr:'मुंबईसह देशभरातील प्रादेशिक कार्यालये — तक्रारी व पडताळणीसाठी थेट संपर्क.',
   hi:'मुंबई सहित देशभर के क्षेत्रीय कार्यालय — शिकायत व सत्यापन हेतु सीधा संपर्क।',
   en:'Regional offices across India, including Mumbai — direct contact for complaints and verification.',
   contact:'Find your nearest POE office via mea.gov.in → "Protector of Emigrants"'},
  {name:'Skill India International / NSDC International', mr:'सरकारची कौशल्य विकास योजना — परदेशी नोकरीसाठी प्रशिक्षण व अधिकृत प्लेसमेंट सहाय्य.',
   hi:'सरकार की कौशल विकास योजना — विदेश नौकरी हेतु प्रशिक्षण व आधिकारिक प्लेसमेंट सहायता।',
   en:"Government skill-development scheme — training and officially facilitated placement support for overseas jobs.",
   contact:'Website: nsdcinternational.org'},
];
const overseasJobGrid = document.getElementById('overseasJobGrid');
overseasJobSupport.forEach(o=>{
  const c = document.createElement('div'); c.className='card';
  c.innerHTML = `<h3>${o.name}</h3><p><span lang-block="mr">${o.mr}</span><span lang-block="hi">${o.hi}</span><span lang-block="en">${o.en}</span></p>
    <div class="detail" style="display:block;border-top:1px dashed var(--line);margin-top:8px;padding-top:8px;">${o.contact}</div>`;
  overseasJobGrid.appendChild(c);
});

const scamFlags = (window.__C&&window.__C.scamFlags)||[
  {mr:'व्हिसा/नोकरी "१००% खात्री" असल्याचा दावा', hi:'वीज़ा/नौकरी "100% गारंटी" का दावा', en:'"100% guaranteed" visa/job claims'},
  {mr:'आगाऊ मोठी रोख रक्कम मागणे', hi:'अग्रिम बड़ी नकद राशि मांगना', en:'Demanding large cash payment upfront'},
  {mr:'लेखी करार किंवा पावती नाकारणे', hi:'लिखित अनुबंध या रसीद देने से इनकार', en:'Refusing a written contract or receipt'},
  {mr:'नोंदणी प्रमाणपत्र (RC) दाखवण्यास टाळाटाळ', hi:'पंजीकरण प्रमाणपत्र (RC) दिखाने में आनाकानी', en:'Reluctance to show Registration Certificate (RC)'},
  {mr:'उप-एजंटामार्फत व्यवहार (कायद्याने अवैध)', hi:'उप-एजेंट के माध्यम से लेनदेन (कानूनन अवैध)', en:'Dealing through a sub-agent (illegal under the Act)'},
  {mr:'पासपोर्ट मूळ प्रत जमा करण्याचा आग्रह', hi:'पासपोर्ट की मूल प्रति जमा करने का आग्रह', en:'Insisting you deposit your original passport'},
];
const scamFlagsChips = document.getElementById('scamFlagsChips');
scamFlags.forEach(f=>{
  const chip = document.createElement('div'); chip.className='chip';
  chip.innerHTML = `<span lang-block="mr">⚠️ ${f.mr}</span><span lang-block="hi">⚠️ ${f.hi}</span><span lang-block="en">⚠️ ${f.en}</span>`;
  scamFlagsChips.appendChild(chip);
});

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

/* ============ STAGES: open only the stage you tap ============ */
(function(){ const nodes=[...pathNodes.children], blocks=[...stageBlocks.children];
  blocks.forEach(b=>b.style.display='none');
  nodes.forEach((n,i)=>{ n.style.cursor='pointer'; n.addEventListener('click',()=>{ const open=blocks[i].style.display==='none';
    blocks.forEach(b=>b.style.display='none'); nodes.forEach(x=>x.classList.remove('active'));
    if(open){ blocks[i].style.display=''; n.classList.add('active'); blocks[i].scrollIntoView({behavior:'smooth',block:'start'}); } }); });
})();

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
