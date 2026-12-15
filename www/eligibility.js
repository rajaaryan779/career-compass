/* Career Compass: eligibility engine.
 * Pure functions, no DOM and no network, so it runs in the browser (window.CCElig) and in Node tests.
 * Every rule carries the year it was taken from and its source. Nothing here is a guess dressed as a rule:
 * where a source did not give a number, the rule returns status "check" and says what to confirm.
 */
(function (root) {
  'use strict';

  /* ---------------- profile ---------------- */
  const STATES = ['AN','AP','AR','AS','BR','CH','CG','DN','DL','GA','GJ','HR','HP','JK','JH','KA','KL','LA','LD','MP','MH','MN','ML','MZ','NL','OD','PY','PB','RJ','SK','TN','TS','TR','UP','UK','WB'];
  const BOARDS = ['state', 'cbse', 'icse', 'nios', 'other'];
  const STAGES = ['10', '12', 'diploma'];
  const STREAMS = ['science', 'commerce', 'arts', 'vocational'];
  const SUBJECTS = ['physics', 'chemistry', 'maths', 'biology', 'biotech', 'english', 'computer', 'economics', 'accounts', 'vocational'];
  // 'other_reserved' covers state-specific reserved groups (for example VJ/NT/SBC/SEBC in Maharashtra).
  const CATEGORIES = ['open', 'ews', 'obc', 'sc', 'st', 'other_reserved'];

  const isPct = v => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100;
  const isYear = v => Number.isInteger(v) && v >= 1990 && v <= 2100;
  const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v + 'T00:00:00Z'));

  /** Checks and cleans a profile. Returns { ok, errors: [field], value }. Unknown fields are dropped. */
  function validateProfile(p) {
    const errors = [], v = {};
    if (!p || typeof p !== 'object') return { ok: false, errors: ['profile'], value: v };
    const pick = (k, ok) => { if (p[k] === undefined || p[k] === null || p[k] === '') return; if (ok(p[k])) v[k] = p[k]; else errors.push(k); };
    pick('state', x => STATES.includes(x));
    pick('board', x => BOARDS.includes(x));
    pick('stage', x => STAGES.includes(x));
    pick('appearing', x => typeof x === 'boolean');
    pick('passYear', isYear);
    pick('marks10', isPct);
    pick('stream', x => STREAMS.includes(x));
    pick('subjects', x => Array.isArray(x) && x.length <= SUBJECTS.length && x.every(s => SUBJECTS.includes(s)) && new Set(x).size === x.length);
    pick('pct12', isPct);
    pick('pcm', isPct);
    pick('pcb', isPct);
    pick('diplomaPct', isPct);
    pick('category', x => CATEGORIES.includes(x));
    pick('pwd', x => typeof x === 'boolean');
    pick('dob', isDate);
    if (!v.stage && !errors.includes('stage')) errors.push('stage');
    return { ok: errors.length === 0, errors, value: v };
  }

  /* ---------------- sources (each rule points at one) ---------------- */
  const SOURCES = {
    jeeMain: { name: 'NTA, JEE (Main) 2026 Information Bulletin', url: 'https://jeemain.nta.nic.in', year: 2026, official: true, checked: '2026-12-14' },
    jeeAdv: { name: 'JEE (Advanced) 2027 eligibility page, IIT Delhi', url: 'https://jeeadv.ac.in/eligibility.html', year: 2027, official: true, checked: '2026-12-14' },
    neet: { name: 'NEET (UG) 2026 eligibility as reported by Careers360 from the NTA bulletin', url: 'https://neet.nta.nic.in', year: 2026, official: false, checked: '2026-12-14' },
    mhtcetCap: { name: 'State CET Cell, Maharashtra: BE/BTech CAP 2026 eligibility, as reported by Careers360 (2 Jul 2026)', url: 'https://cetcell.mahacet.org', year: 2026, official: false, checked: '2026-12-14' },
    nda: { name: 'UPSC NDA & NA (II) 2026 notification, as reported by Physics Wallah (29 May 2026)', url: 'https://upsc.gov.in', year: 2026, official: false, checked: '2026-12-15' },
    cuet: { name: 'NTA CUET (UG) 2026 Information Bulletin (released 3 Jan 2026), as reported by Physics Wallah', url: 'https://cuet.nta.nic.in', year: 2026, official: false, checked: '2026-12-15' },
    mhPoly: { name: 'DTE Maharashtra post-SSC diploma rules, as reported by Careers360 (updated 17 Nov 2026)', url: 'https://dte.maharashtra.gov.in', year: 2026, official: false, checked: '2026-12-15' },
    mhIti: { name: 'DVET Maharashtra ITI admission 2026, as reported by FreeJobAlert (2 Jun 2026)', url: 'https://admission.dvet.gov.in', year: 2026, official: false, checked: '2026-12-15' },
    mhDse: { name: 'Maharashtra Direct Second Year engineering 2026, as reported by Physics Wallah (23 Mar 2026)', url: 'https://cetcell.mahacet.org', year: 2026, official: false, checked: '2026-12-15' },
    clat: { name: 'Consortium of NLUs, CLAT 2027 UG eligibility', url: 'https://consortiumofnlus.ac.in/clat-2027/ug-eligibility.html', year: 2027, official: true, checked: '2026-12-15' },
    coa: { name: 'NATA 2026 brochure, quoting Council of Architecture Regulations 2020, Reg. 4(1)', url: 'https://www.nata.in/assets/pdf/nata-brochure-final.pdf', year: 2026, official: true, checked: '2026-12-15' },
    icarUg: { name: 'ICAR, CUET (ICAR-UG) 2026 Information Bulletin (14 Jan 2026)', url: 'https://www.icar.org.in/sites/default/files/Circulars/CUET%20%28ICAR-UG%29%202026_IB_20260114.pdf', year: 2026, official: true, checked: '2026-12-15' },
    bpharm: { name: 'B.Pharm after Class 12, as reported by Physics Wallah (4 Apr 2026); the rule itself is PCI B.Pharm Course Regulations 2014, Reg. 4', url: 'https://www.pci.nic.in', year: 2026, official: false, checked: '2026-12-15' },
    nirf: { name: 'NIRF India Rankings 2025, Ministry of Education (released 4 Sep 2025)', url: 'https://www.nirfindia.org/Rankings/2025/Ranking.html', year: 2025, official: true, checked: '2026-12-15' },
    pass10: { name: 'General rule: passing Class 10 is the entry requirement for Class 11; seats go by each college or state merit list', url: '', year: 2026, official: false, checked: '2026-12-15' },
  };

  /* ---------------- messages (Marathi, Hindi, English) ---------------- */
  const T = {
    pass10: { en: 'You have passed Class 10.', mr: 'तुम्ही दहावी उत्तीर्ण आहात.', hi: 'आपने 10वीं पास की है।' },
    appearing10: { en: 'Eligible once you pass Class 10.', mr: 'दहावी उत्तीर्ण झाल्यावर पात्र.', hi: '10वीं पास होने पर पात्र।' },
    meritSeat: { en: 'Seats are given by the college or state merit list, so higher marks mean more choice.', mr: 'जागा महाविद्यालय किंवा राज्य गुणवत्ता यादीनुसार मिळतात, त्यामुळे जास्त गुण म्हणजे जास्त पर्याय.', hi: 'सीटें कॉलेज या राज्य मेरिट सूची से मिलती हैं, इसलिए अधिक अंक मतलब अधिक विकल्प।' },
    needMarks10: { en: 'Add your Class 10 percentage to check this.', mr: 'हे तपासण्यासाठी दहावीची टक्केवारी भरा.', hi: 'यह जांचने के लिए 10वीं का प्रतिशत भरें।' },
    min: { en: 'Needs at least {n}%; you have {v}%.', mr: 'किमान {n}% आवश्यक; तुमचे {v}%.', hi: 'कम से कम {n}% चाहिए; आपके {v}% हैं।' },
    minOk: { en: 'Meets the {n}% minimum (you have {v}%).', mr: '{n}% किमान अट पूर्ण (तुमचे {v}%).', hi: '{n}% न्यूनतम शर्त पूरी (आपके {v}%)।' },
    otherState: { en: 'Rules differ by state; check your state\'s admission portal.', mr: 'नियम राज्यानुसार बदलतात; तुमच्या राज्याचे प्रवेश पोर्टल पहा.', hi: 'नियम राज्य के अनुसार बदलते हैं; अपने राज्य का प्रवेश पोर्टल देखें।' },
    itiTrade: { en: 'Some trades take Class 8 pass, others Class 10 or 12; minimum age 14.', mr: 'काही ट्रेडसाठी आठवी, काहींसाठी दहावी किंवा बारावी; किमान वय 14.', hi: 'कुछ ट्रेड के लिए 8वीं, कुछ के लिए 10वीं या 12वीं; न्यूनतम आयु 14।' },
    needSubjects: { en: 'Needs {s} in Class 12.', mr: 'बारावीत {s} आवश्यक.', hi: '12वीं में {s} आवश्यक।' },
    hasSubjects: { en: 'You have the required subjects ({s}).', mr: 'आवश्यक विषय आहेत ({s}).', hi: 'आवश्यक विषय हैं ({s})।' },
    addSubjects: { en: 'Add your Class 12 subjects to check this.', mr: 'हे तपासण्यासाठी बारावीचे विषय भरा.', hi: 'यह जांचने के लिए 12वीं के विषय भरें।' },
    passYearWindow: { en: 'Class 12 must be passed in {a} to {b}.', mr: 'बारावी {a} ते {b} मध्ये उत्तीर्ण असावी.', hi: '12वीं {a} से {b} में पास होनी चाहिए।' },
    addPassYear: { en: 'Add your Class 12 year to check the year rule.', mr: 'वर्षाची अट तपासण्यासाठी बारावीचे वर्ष भरा.', hi: 'वर्ष की शर्त जांचने के लिए 12वीं का वर्ष भरें।' },
    nit75: { en: 'Also meets the 75% rule for NITs and IIITs ({n}% for your category).', mr: 'NIT व IIIT साठीची 75% अटही पूर्ण (तुमच्या प्रवर्गासाठी {n}%).', hi: 'NIT और IIIT की 75% शर्त भी पूरी (आपकी श्रेणी के लिए {n}%)।' },
    nit75no: { en: 'For NITs and IIITs you also need {n}% in Class 12 or a top 20 percentile in your board.', mr: 'NIT व IIIT साठी बारावीत {n}% किंवा बोर्डात टॉप 20 पर्सेंटाइल आवश्यक.', hi: 'NIT और IIIT के लिए 12वीं में {n}% या बोर्ड में टॉप 20 पर्सेंटाइल चाहिए।' },
    advRank: { en: 'You must first be in the top 2,50,000 of JEE Main.', mr: 'आधी JEE Main मध्ये पहिल्या 2,50,000 मध्ये यावे लागेल.', hi: 'पहले JEE Main में शीर्ष 2,50,000 में आना होगा।' },
    advAge: { en: 'Must be born on or after {d}.', mr: '{d} रोजी किंवा नंतर जन्म असावा.', hi: '{d} को या उसके बाद जन्म होना चाहिए।' },
    advAgeNo: { en: 'Born before {d}, so over the age limit.', mr: '{d} पूर्वी जन्म, त्यामुळे वयोमर्यादा ओलांडली.', hi: '{d} से पहले जन्म, इसलिए आयु सीमा पार।' },
    addDob: { en: 'Add your date of birth to check the age rule.', mr: 'वयाची अट तपासण्यासाठी जन्मतारीख भरा.', hi: 'आयु की शर्त जांचने के लिए जन्मतिथि भरें।' },
    advFirst: { en: 'Class 12 first attempted in {a} or {b} only.', mr: 'बारावीचा पहिला प्रयत्न फक्त {a} किंवा {b} मध्ये.', hi: '12वीं का पहला प्रयास केवल {a} या {b} में।' },
    neetAge: { en: 'Must be 17 by 31 December {y}.', mr: '31 डिसेंबर {y} पर्यंत 17 वर्षे पूर्ण असावीत.', hi: '31 दिसंबर {y} तक 17 वर्ष पूरे होने चाहिए।' },
    neetYoung: { en: 'You turn 17 after 31 December {y}, so too young for NEET {y}.', mr: '31 डिसेंबर {y} नंतर 17 वर्षे पूर्ण, त्यामुळे NEET {y} साठी वय कमी.', hi: '31 दिसंबर {y} के बाद 17 वर्ष, इसलिए NEET {y} के लिए आयु कम।' },
    pwdCheck: { en: 'The PwD minimum depends on your category; confirm it in the bulletin.', mr: 'PwD साठी किमान गुण प्रवर्गानुसार बदलतात; माहितीपुस्तिकेत खात्री करा.', hi: 'PwD के लिए न्यूनतम अंक श्रेणी पर निर्भर; बुलेटिन में पुष्टि करें।' },
    addPcb: { en: 'Add your Physics, Chemistry and Biology percentage to check this.', mr: 'हे तपासण्यासाठी भौतिक, रसायन व जीवशास्त्राची टक्केवारी भरा.', hi: 'यह जांचने के लिए भौतिकी, रसायन और जीवविज्ञान का प्रतिशत भरें।' },
    addPcm: { en: 'Add your Physics, Chemistry and Maths percentage to check this.', mr: 'हे तपासण्यासाठी भौतिक, रसायन व गणिताची टक्केवारी भरा.', hi: 'यह जांचने के लिए भौतिकी, रसायन और गणित का प्रतिशत भरें।' },
    mhOnly: { en: 'This rule is for Maharashtra state candidates; others follow All-India seat rules.', mr: 'ही अट महाराष्ट्र राज्य उमेदवारांसाठी; इतरांना अखिल भारतीय जागांचे नियम.', hi: 'यह शर्त महाराष्ट्र राज्य उम्मीदवारों के लिए; अन्य के लिए अखिल भारतीय सीट नियम।' },
    ndaWindow: { en: 'NDA (II) 2026 took those born 2 Jan 2008 to 1 Jan 2011; each notice moves this window.', mr: 'NDA (II) 2026 साठी जन्म 2 जाने 2008 ते 1 जाने 2011; प्रत्येक जाहिरातीत ही मर्यादा बदलते.', hi: 'NDA (II) 2026 के लिए जन्म 2 जन 2008 से 1 जन 2011; हर अधिसूचना में यह बदलती है।' },
    ndaOld: { en: 'Born before {d}, so over the NDA age limit.', mr: '{d} पूर्वी जन्म, त्यामुळे NDA वयोमर्यादा ओलांडली.', hi: '{d} से पहले जन्म, इसलिए NDA आयु सीमा पार।' },
    ndaYoung: { en: 'Too young for NDA (II) 2026; a later NDA notice may fit.', mr: 'NDA (II) 2026 साठी वय कमी; पुढील NDA जाहिरात योग्य ठरू शकते.', hi: 'NDA (II) 2026 के लिए आयु कम; अगली NDA अधिसूचना उपयुक्त हो सकती है।' },
    ndaWings: { en: 'Army wing: any stream. Air Force and Navy: Physics and Maths needed.', mr: 'आर्मी: कोणतीही शाखा. एअर फोर्स व नेव्ही: भौतिक व गणित आवश्यक.', hi: 'थल सेना: कोई भी स्ट्रीम। वायु सेना और नौसेना: भौतिकी और गणित आवश्यक।' },
    ndaArmyOnly: { en: 'Without Physics and Maths, only the Army wing is open.', mr: 'भौतिक व गणित नसल्यास फक्त आर्मी विभाग.', hi: 'भौतिकी और गणित के बिना केवल थल सेना।' },
    unmarried: { en: 'Must stay unmarried during training.', mr: 'प्रशिक्षणादरम्यान अविवाहित असणे आवश्यक.', hi: 'प्रशिक्षण के दौरान अविवाहित रहना आवश्यक।' },
    cuetAny: { en: 'Open to Class 12 passed or appearing, with no age limit; each university sets its own course rules.', mr: 'बारावी उत्तीर्ण किंवा परीक्षा देणाऱ्यांसाठी, वयोमर्यादा नाही; प्रत्येक विद्यापीठाचे अभ्यासक्रम नियम वेगळे.', hi: '12वीं पास या परीक्षा देने वालों के लिए, कोई आयु सीमा नहीं; हर विश्वविद्यालय के अपने नियम।' },
    degreeAny: { en: 'Most B.A., B.Com and B.Sc. seats take Class 12 pass; the college sets its merit cutoff.', mr: 'बहुतेक B.A., B.Com, B.Sc. साठी बारावी उत्तीर्ण पुरेसे; गुणवत्ता कट-ऑफ महाविद्यालय ठरवते.', hi: 'अधिकांश B.A., B.Com, B.Sc. के लिए 12वीं पास पर्याप्त; मेरिट कट-ऑफ कॉलेज तय करता है।' },
    needPass12: { en: 'Eligible once you pass Class 12.', mr: 'बारावी उत्तीर्ण झाल्यावर पात्र.', hi: '12वीं पास होने पर पात्र।' },
    addDiploma: { en: 'Add your diploma percentage to check this.', mr: 'हे तपासण्यासाठी डिप्लोमाची टक्केवारी भरा.', hi: 'यह जांचने के लिए डिप्लोमा का प्रतिशत भरें।' },
    clatMarks: { en: 'CLAT asks for at least 45% in Class 12 (40% for SC, ST or PwD); any stream, no upper age limit.', mr: 'CLAT साठी बारावीत किमान 45% (SC, ST, PwD साठी 40%); कोणतीही शाखा, कमाल वयोमर्यादा नाही.', hi: 'CLAT के लिए 12वीं में कम से कम 45% (SC, ST, PwD के लिए 40%); कोई भी स्ट्रीम, अधिकतम आयु सीमा नहीं।' },
    add12: { en: 'Add your Class 12 percentage to check this.', mr: 'हे तपासण्यासाठी बारावीची टक्केवारी भरा.', hi: 'यह जांचने के लिए 12वीं का प्रतिशत भरें।' },
    nluOwn: { en: 'Some law universities use their own test (for example AILET for NLU Delhi) or MH-CET Law in Maharashtra.', mr: 'काही विधी विद्यापीठे स्वतःची परीक्षा घेतात (उदा. NLU दिल्लीसाठी AILET) किंवा महाराष्ट्रात MH-CET Law.', hi: 'कुछ विधि विश्वविद्यालय अपनी परीक्षा लेते हैं (जैसे NLU दिल्ली के लिए AILET) या महाराष्ट्र में MH-CET Law।' },
    pharmSubjects: { en: 'Needs Physics and Chemistry with Maths or Biology; commerce and arts students are not eligible.', mr: 'भौतिकशास्त्र व रसायनशास्त्र सोबत गणित किंवा जीवशास्त्र आवश्यक; वाणिज्य व कला शाखा पात्र नाहीत.', hi: 'भौतिकी और रसायन के साथ गणित या जीवविज्ञान चाहिए; कॉमर्स और आर्ट्स पात्र नहीं।' },
    pharmMarks: { en: 'Most colleges ask for 45% to 50% in Class 12; in Maharashtra seats go through MHT CET (PCM or PCB group).', mr: 'बहुतेक महाविद्यालये बारावीत 45% ते 50% मागतात; महाराष्ट्रात प्रवेश MHT CET (PCM किंवा PCB गट) मार्फत.', hi: 'अधिकांश कॉलेज 12वीं में 45% से 50% मांगते हैं; महाराष्ट्र में प्रवेश MHT CET (PCM या PCB समूह) से।' },
    archSubjects: { en: 'Needs Physics and Maths plus one of Chemistry, Biology, Computer Science, IT, a technical vocational subject, Engineering Graphics or Business Studies.', mr: 'भौतिकशास्त्र व गणित सोबत रसायन, जीवशास्त्र, संगणक, IT, तांत्रिक व्यावसायिक विषय, इंजिनिअरिंग ग्राफिक्स किंवा बिझनेस स्टडीज यापैकी एक आवश्यक.', hi: 'भौतिकी और गणित के साथ रसायन, जीवविज्ञान, कंप्यूटर, IT, तकनीकी व्यावसायिक विषय, इंजीनियरिंग ग्राफिक्स या बिज़नेस स्टडीज़ में से एक चाहिए।' },
    archTest: { en: 'You also need a valid NATA score or JEE Main Paper 2 (B.Arch).', mr: 'NATA किंवा JEE Main पेपर 2 (B.Arch) चा वैध स्कोअरही आवश्यक.', hi: 'NATA या JEE Main पेपर 2 (B.Arch) का वैध स्कोर भी चाहिए।' },
    agriSubjects: { en: 'Needs at least three of Physics, Chemistry, Maths, Biology and Agriculture; each university sets the exact group.', mr: 'भौतिक, रसायन, गणित, जीवशास्त्र, कृषी यापैकी किमान तीन विषय आवश्यक; नेमका गट विद्यापीठ ठरवते.', hi: 'भौतिकी, रसायन, गणित, जीवविज्ञान, कृषि में से कम से कम तीन विषय चाहिए; सटीक समूह विश्वविद्यालय तय करता है।' },
    agriAge: { en: 'You must be at least 16 on 31 August of the admission year.', mr: 'प्रवेश वर्षाच्या 31 ऑगस्टला वय किमान 16 असावे.', hi: 'प्रवेश वर्ष की 31 अगस्त को आयु कम से कम 16 होनी चाहिए।' },
    agriState: { en: 'ICAR fills its all-India quota through CUET UG; state seats go through your state CET (MHT CET PCB in Maharashtra).', mr: 'ICAR अखिल भारतीय कोटा CUET UG द्वारे; राज्य जागा राज्य CET द्वारे (महाराष्ट्रात MHT CET PCB).', hi: 'ICAR अखिल भारतीय कोटा CUET UG से; राज्य सीटें राज्य CET से (महाराष्ट्र में MHT CET PCB)।' },
    notCovered: { en: 'Paths after graduation are not covered yet.', mr: 'पदवीनंतरचे मार्ग अजून समाविष्ट नाहीत.', hi: 'स्नातक के बाद के रास्ते अभी शामिल नहीं हैं।' },
  };
  const SUBJECT_NAMES = {
    physics: { en: 'Physics', mr: 'भौतिकशास्त्र', hi: 'भौतिकी' }, chemistry: { en: 'Chemistry', mr: 'रसायनशास्त्र', hi: 'रसायन' },
    maths: { en: 'Maths', mr: 'गणित', hi: 'गणित' }, biology: { en: 'Biology', mr: 'जीवशास्त्र', hi: 'जीवविज्ञान' },
    biotech: { en: 'Biotechnology', mr: 'जैवतंत्रज्ञान', hi: 'जैव प्रौद्योगिकी' }, english: { en: 'English', mr: 'इंग्रजी', hi: 'अंग्रेज़ी' },
    computer: { en: 'Computer Science', mr: 'संगणकशास्त्र', hi: 'कंप्यूटर विज्ञान' }, economics: { en: 'Economics', mr: 'अर्थशास्त्र', hi: 'अर्थशास्त्र' },
    accounts: { en: 'Accounts', mr: 'लेखाशास्त्र', hi: 'लेखाशास्त्र' }, vocational: { en: 'Vocational subject', mr: 'व्यावसायिक विषय', hi: 'व्यावसायिक विषय' },
  };
  function msg(key, vars) {
    const m = T[key], out = {};
    for (const l of ['en', 'mr', 'hi']) {
      out[l] = m[l].replace(/\{(\w+)\}/g, (_, k) => {
        const x = vars && vars[k];
        if (x && typeof x === 'object' && !Array.isArray(x)) return x[l];
        if (Array.isArray(x)) return x.map(s => (SUBJECT_NAMES[s] || { [l]: s })[l]).join(l === 'en' ? ', ' : ', ');
        return x === undefined ? '' : String(x);
      });
    }
    return out;
  }
  const fmtDate = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${y}`; };

  /* ---------------- helpers ---------------- */
  const reserved = c => c && c !== 'open';
  const has = (p, s) => Array.isArray(p.subjects) && p.subjects.includes(s);
  const passed = (p, stage) => p.stage === stage ? !p.appearing : (stage === '10' ? ['12', 'diploma'].includes(p.stage) : false);
  /** The exam cycle a student is planning for now: from July onward, next year's exams. */
  function upcomingYear(now) { const d = now instanceof Date ? now : new Date(now || Date.now()); return d.getUTCMonth() >= 6 ? d.getUTCFullYear() + 1 : d.getUTCFullYear(); }
  /** Combines reasons into a status: any hard "no" wins, then any "check", else eligible. */
  function result(id, parts) {
    const status = parts.some(x => x.s === 'no') ? 'not_eligible' : parts.some(x => x.s === 'check') ? 'check' : 'eligible';
    return { id, status, reasons: parts.map(x => x.m) };
  }
  const ok = m => ({ s: 'ok', m }), no = m => ({ s: 'no', m }), check = m => ({ s: 'check', m }), info = m => ({ s: 'ok', m });
  function minPct(v, n, missingKey) {
    if (!isPct(v)) return check(msg(missingKey));
    return v >= n ? ok(msg('minOk', { n, v })) : no(msg('min', { n, v }));
  }

  /* ---------------- paths ---------------- */
  // stage: which profile stage the path is offered at. faculty: matches the college list's field names.
  const PATHS = [
    { id: 'fyjc-science', stage: '10', faculty: 'Junior College', exams: [], tab: 'careers', source: 'pass10',
      title: { en: 'Class 11 Science (PCM / PCB)', mr: 'अकरावी विज्ञान (PCM / PCB)', hi: '11वीं विज्ञान (PCM / PCB)' },
      check(p) { return [passed(p, '10') ? ok(msg('pass10')) : check(msg('appearing10')), info(msg('meritSeat'))]; } },
    { id: 'fyjc-commerce', stage: '10', faculty: 'Junior College', exams: [], tab: 'careers', source: 'pass10',
      title: { en: 'Class 11 Commerce', mr: 'अकरावी वाणिज्य', hi: '11वीं वाणिज्य' },
      check(p) { return [passed(p, '10') ? ok(msg('pass10')) : check(msg('appearing10')), info(msg('meritSeat'))]; } },
    { id: 'fyjc-arts', stage: '10', faculty: 'Junior College', exams: [], tab: 'careers', source: 'pass10',
      title: { en: 'Class 11 Arts', mr: 'अकरावी कला', hi: '11वीं कला' },
      check(p) { return [passed(p, '10') ? ok(msg('pass10')) : check(msg('appearing10')), info(msg('meritSeat'))]; } },
    { id: 'polytechnic', stage: '10', faculty: 'Polytechnic', exams: [], tab: 'colleges', source: 'mhPoly',
      title: { en: 'Polytechnic diploma (3 years, then direct second-year engineering)', mr: 'पॉलिटेक्निक डिप्लोमा (3 वर्षे, नंतर थेट द्वितीय वर्ष अभियांत्रिकी)', hi: 'पॉलिटेक्निक डिप्लोमा (3 वर्ष, फिर सीधे द्वितीय वर्ष इंजीनियरिंग)' },
      check(p) {
        const parts = [passed(p, '10') ? ok(msg('pass10')) : check(msg('appearing10'))];
        if (p.state !== 'MH') return [...parts, check(msg('otherState'))];
        return [...parts, minPct(p.marks10, 35, 'needMarks10')];
      } },
    { id: 'iti', stage: '10', faculty: 'ITI', exams: [], tab: 'colleges', source: 'mhIti',
      title: { en: 'ITI (trade certificate, 1 to 2 years)', mr: 'ITI (ट्रेड प्रमाणपत्र, 1 ते 2 वर्षे)', hi: 'ITI (ट्रेड प्रमाणपत्र, 1 से 2 वर्ष)' },
      check(p) {
        const parts = [passed(p, '10') ? ok(msg('pass10')) : check(msg('appearing10')), info(msg('itiTrade'))];
        return p.state === 'MH' ? parts : [...parts, check(msg('otherState'))];
      } },

    { id: 'jee-main', stage: '12', faculty: 'Engineering', exams: ['JEE Main + Advanced'], tab: 'exams', source: 'jeeMain',
      title: { en: 'Engineering through JEE Main (NITs, IIITs, other central institutes)', mr: 'JEE Main द्वारे अभियांत्रिकी (NIT, IIIT, इतर केंद्रीय संस्था)', hi: 'JEE Main से इंजीनियरिंग (NIT, IIIT, अन्य केंद्रीय संस्थान)' },
      check(p, ctx) {
        const parts = [];
        const third = ['chemistry', 'biology', 'biotech', 'vocational'];
        if (!p.subjects || !p.subjects.length) parts.push(check(msg('addSubjects')));
        else if (has(p, 'physics') && has(p, 'maths') && third.some(s => has(p, s))) parts.push(ok(msg('hasSubjects', { s: ['physics', 'maths', third.find(s => has(p, s))] })));
        else parts.push(no(msg('needSubjects', { s: ['physics', 'maths', 'chemistry'] })));
        // Bulletin 2026 took Class 12 passed in 2024 or 2025, or appearing in 2026: the exam year and the two before it.
        const y = ctx.examYear, a = y - 2;
        if (!isYear(p.passYear)) parts.push(check(msg('addPassYear')));
        else parts.push(p.passYear >= a && p.passYear <= y ? ok(msg('passYearWindow', { a, b: y })) : no(msg('passYearWindow', { a, b: y })));
        const nitMin = ['sc', 'st'].includes(p.category) || p.pwd ? 65 : 75;
        if (isPct(p.pct12)) parts.push(info(msg(p.pct12 >= nitMin ? 'nit75' : 'nit75no', { n: nitMin })));
        return parts;
      } },
    { id: 'jee-adv', stage: '12', faculty: 'Engineering', exams: ['JEE Main + Advanced'], tab: 'exams', source: 'jeeAdv',
      title: { en: 'IITs through JEE Advanced', mr: 'JEE Advanced द्वारे IIT', hi: 'JEE Advanced से IIT' },
      check(p, ctx) {
        const parts = [];
        if (!p.subjects || !p.subjects.length) parts.push(check(msg('addSubjects')));
        else if (['physics', 'chemistry', 'maths'].every(s => has(p, s))) parts.push(ok(msg('hasSubjects', { s: ['physics', 'chemistry', 'maths'] })));
        else parts.push(no(msg('needSubjects', { s: ['physics', 'chemistry', 'maths'] })));
        // JEE Advanced 2027: born on or after 1 Oct 2002 (5 years earlier for SC, ST, PwD): exam year minus 25.
        const y = ctx.examYear, relax = ['sc', 'st'].includes(p.category) || p.pwd;
        const cut = `${y - 25 - (relax ? 5 : 0)}-10-01`;
        if (!isDate(p.dob)) parts.push(check(msg('addDob')));
        else parts.push(p.dob >= cut ? ok(msg('advAge', { d: fmtDate(cut) })) : no(msg('advAgeNo', { d: fmtDate(cut) })));
        // First appeared for Class 12 in the exam year or the year before.
        if (isYear(p.passYear)) parts.push(p.passYear >= y - 1 && p.passYear <= y ? ok(msg('advFirst', { a: y - 1, b: y })) : no(msg('advFirst', { a: y - 1, b: y })));
        else parts.push(check(msg('addPassYear')));
        parts.push(check(msg('advRank')));
        return parts;
      } },
    { id: 'neet', stage: '12', faculty: 'Medical', also: ['Dental'], exams: ['NEET UG'], tab: 'exams', source: 'neet',
      title: { en: 'Medicine (MBBS, BDS, AYUSH) through NEET UG', mr: 'NEET UG द्वारे वैद्यकीय (MBBS, BDS, आयुष)', hi: 'NEET UG से चिकित्सा (MBBS, BDS, आयुष)' },
      check(p, ctx) {
        const parts = [];
        const need = ['physics', 'chemistry', 'biology', 'english'];
        if (!p.subjects || !p.subjects.length) parts.push(check(msg('addSubjects')));
        else if (['physics', 'chemistry', 'english'].every(s => has(p, s)) && (has(p, 'biology') || has(p, 'biotech'))) parts.push(ok(msg('hasSubjects', { s: need })));
        else parts.push(no(msg('needSubjects', { s: need })));
        if (p.pwd) parts.push(check(msg('pwdCheck')));
        else parts.push(minPct(p.pcb, reserved(p.category) && p.category !== 'ews' ? 40 : 50, 'addPcb'));
        const y = ctx.examYear;
        if (!isDate(p.dob)) parts.push(check(msg('addDob')));
        else parts.push(p.dob <= `${y - 17}-12-31` ? ok(msg('neetAge', { y })) : no(msg('neetYoung', { y })));
        return parts;
      } },
    { id: 'mhtcet-engg', stage: '12', faculty: 'Engineering', exams: ['MHT-CET'], tab: 'exams', source: 'mhtcetCap', states: ['MH'],
      title: { en: 'Engineering in Maharashtra through MHT CET (CAP rounds)', mr: 'MHT CET द्वारे महाराष्ट्रात अभियांत्रिकी (CAP फेऱ्या)', hi: 'MHT CET से महाराष्ट्र में इंजीनियरिंग (CAP राउंड)' },
      check(p) {
        const parts = [];
        if (!p.subjects || !p.subjects.length) parts.push(check(msg('addSubjects')));
        else if (has(p, 'physics') && has(p, 'maths')) parts.push(ok(msg('hasSubjects', { s: ['physics', 'maths'] })));
        else parts.push(no(msg('needSubjects', { s: ['physics', 'maths', 'chemistry'] })));
        if (p.state !== 'MH') { parts.push(check(msg('mhOnly'))); return parts; }
        parts.push(minPct(p.pcm, reserved(p.category) || p.pwd ? 40 : 45, 'addPcm'));
        return parts;
      } },
    { id: 'nda', stage: '12', faculty: 'Defence', exams: ['NDA'], tab: 'govjobs', source: 'nda',
      title: { en: 'Defence officer through NDA (Army, Navy, Air Force)', mr: 'NDA द्वारे संरक्षण अधिकारी (आर्मी, नेव्ही, एअर फोर्स)', hi: 'NDA से रक्षा अधिकारी (थल, नौ, वायु सेना)' },
      check(p) {
        const parts = [info(msg('ndaWindow'))];
        const from = '2008-01-02', to = '2011-01-01';
        if (!isDate(p.dob)) parts.push(check(msg('addDob')));
        else if (p.dob < from) parts.push(no(msg('ndaOld', { d: fmtDate(from) })));
        else if (p.dob > to) parts.push(check(msg('ndaYoung')));
        if (p.subjects && p.subjects.length && !(has(p, 'physics') && has(p, 'maths'))) parts.push(info(msg('ndaArmyOnly')));
        else parts.push(info(msg('ndaWings')));
        parts.push(info(msg('unmarried')));
        return parts;
      } },
    { id: 'cuet', stage: '12', faculty: 'Arts/Science/Commerce', exams: ['CUET UG'], tab: 'exams', source: 'cuet',
      title: { en: 'Central and other universities through CUET UG', mr: 'CUET UG द्वारे केंद्रीय व इतर विद्यापीठे', hi: 'CUET UG से केंद्रीय और अन्य विश्वविद्यालय' },
      check() { return [ok(msg('cuetAny'))]; } },
    { id: 'degree-direct', stage: '12', faculty: 'Arts/Science/Commerce', exams: [], tab: 'colleges', source: 'pass10',
      title: { en: 'B.A., B.Com or B.Sc. by direct admission', mr: 'थेट प्रवेशाने B.A., B.Com किंवा B.Sc.', hi: 'सीधे प्रवेश से B.A., B.Com या B.Sc.' },
      check(p) { return [passed(p, '12') ? ok(msg('degreeAny')) : check(msg('needPass12'))]; } },

    { id: 'clat', stage: '12', faculty: 'Law', exams: ['CLAT'], tab: 'exams', source: 'clat',
      title: { en: 'Law (5-year integrated LL.B.) through CLAT', mr: 'CLAT द्वारे विधी (5 वर्षांचा एकात्मिक LL.B.)', hi: 'CLAT से विधि (5 वर्षीय एकीकृत LL.B.)' },
      check(p) {
        const n = ['sc', 'st'].includes(p.category) || p.pwd ? 40 : 45;
        return [info(msg('clatMarks')), minPct(p.pct12, n, 'add12'), info(msg('nluOwn'))];
      } },
    { id: 'bpharm', stage: '12', faculty: 'Pharmacy', exams: [], tab: 'colleges', source: 'bpharm',
      title: { en: 'Pharmacy (B.Pharm)', mr: 'औषधनिर्माणशास्त्र (B.Pharm)', hi: 'फार्मेसी (B.Pharm)' },
      check(p) {
        const parts = [];
        if (!p.subjects || !p.subjects.length) parts.push(check(msg('addSubjects')));
        else if (has(p, 'physics') && has(p, 'chemistry') && (has(p, 'maths') || has(p, 'biology'))) parts.push(ok(msg('pharmSubjects')));
        else parts.push(no(msg('pharmSubjects')));
        parts.push(check(msg('pharmMarks')));
        return parts;
      } },
    { id: 'barch', stage: '12', faculty: 'Architecture', exams: ['NATA', 'JEE Main'], tab: 'exams', source: 'coa',
      title: { en: 'Architecture (B.Arch) through NATA or JEE Main Paper 2', mr: 'NATA किंवा JEE Main पेपर 2 द्वारे वास्तुकला (B.Arch)', hi: 'NATA या JEE Main पेपर 2 से वास्तुकला (B.Arch)' },
      check(p) {
        const parts = [];
        const second = ['chemistry', 'biology', 'computer', 'vocational'];
        if (!p.subjects || !p.subjects.length) parts.push(check(msg('addSubjects')));
        else if (has(p, 'physics') && has(p, 'maths') && second.some(s => has(p, s))) parts.push(ok(msg('archSubjects')));
        else if (has(p, 'physics') && has(p, 'maths')) parts.push(check(msg('archSubjects')));
        else parts.push(no(msg('archSubjects')));
        parts.push(minPct(p.pct12, 45, 'add12'));
        parts.push(info(msg('archTest')));
        return parts;
      } },
    { id: 'agri', stage: '12', faculty: 'Agriculture', exams: ['CUET UG'], tab: 'exams', source: 'icarUg',
      title: { en: 'Agriculture and allied sciences (B.Sc. Agriculture, Horticulture, Fisheries and more)', mr: 'कृषी व संलग्न विज्ञान (B.Sc. कृषी, उद्यानविद्या, मत्स्य व इतर)', hi: 'कृषि और संबद्ध विज्ञान (B.Sc. कृषि, बागवानी, मत्स्य आदि)' },
      check(p) {
        const parts = [];
        const pool = ['physics', 'chemistry', 'maths', 'biology'];
        if (!p.subjects || !p.subjects.length) parts.push(check(msg('addSubjects')));
        else parts.push(pool.filter(s => has(p, s)).length >= 3 ? ok(msg('agriSubjects')) : check(msg('agriSubjects')));
        parts.push(minPct(p.pct12, ['sc', 'st'].includes(p.category) || p.pwd ? 40 : 50, 'add12'));
        parts.push(info(msg('agriAge')), info(msg('agriState')));
        return parts;
      } },

    { id: 'dse', stage: 'diploma', faculty: 'Engineering', exams: [], tab: 'colleges', source: 'mhDse', states: ['MH'],
      title: { en: 'Direct second-year engineering (B.E./B.Tech) after diploma', mr: 'डिप्लोमानंतर थेट द्वितीय वर्ष अभियांत्रिकी (B.E./B.Tech)', hi: 'डिप्लोमा के बाद सीधे द्वितीय वर्ष इंजीनियरिंग (B.E./B.Tech)' },
      check(p) {
        if (p.state !== 'MH') return [check(msg('otherState'))];
        return [minPct(p.diplomaPct, reserved(p.category) || p.pwd ? 40 : 45, 'addDiploma')];
      } },
  ];

  /**
   * Works out which paths a student can take next.
   * opts.now: date used to pick the exam cycle (defaults to today). opts.examYear overrides it.
   * Returns { paths: [{ id, title, status, reasons, source, exams, tab, faculty }], note }.
   * Paths a student has already passed (after-10th paths for a Class 12 student) are not listed.
   */
  function evaluate(profile, opts = {}) {
    const { value: p } = validateProfile(profile);
    const ctx = { examYear: opts.examYear || upcomingYear(opts.now) };
    if (!p.stage) return { paths: [], note: null, examYear: ctx.examYear };
    const order = { eligible: 0, check: 1, not_eligible: 2 };
    const paths = PATHS.filter(x => x.stage === p.stage).map(x => {
      const r = result(x.id, x.check(p, ctx));
      return { ...r, title: x.title, source: SOURCES[x.source], exams: x.exams, tab: x.tab, faculty: x.faculty, also: x.also || [], states: x.states || null };
    }).sort((a, b) => order[a.status] - order[b.status]);
    return { paths, note: null, examYear: ctx.examYear };
  }

  /**
   * Colleges from a list ({n, c, t, f, state?, rank?}) that fit a path. A missing state means Maharashtra (the app's own list).
   * State-only paths (path.states, e.g. MHT CET) show that state's colleges; national paths show every state, the student's own first.
   */
  function collegesFor(path, list, state) {
    if (!Array.isArray(list) || !path || !path.faculty) return [];
    const fac = [path.faculty, ...(path.also || [])];
    const school = ['Junior College', 'ITI', 'Polytechnic'].includes(path.faculty);
    const seen = new Set();
    const st = c => c.state || 'MH';
    const hits = list.filter(c => fac.includes(c.f) || (c.f === 'Multi-faculty' && !school))
      .filter(c => !path.states || !state || st(c) === state)
      .filter(c => { const k = (c.n + '|' + (c.c || '')).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    return hits.map((c, i) => [c, i]).sort(([a, i], [b, j]) =>
      ((st(b) === state) - (st(a) === state)) || ((a.rank || 1e9) - (b.rank || 1e9)) || i - j).map(([c]) => c);
  }

  const api = { validateProfile, evaluate, collegesFor, upcomingYear, PATHS, SOURCES, STATES, BOARDS, STAGES, STREAMS, SUBJECTS, SUBJECT_NAMES, CATEGORIES };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.CCElig = api;
})(typeof self !== 'undefined' ? self : this);
