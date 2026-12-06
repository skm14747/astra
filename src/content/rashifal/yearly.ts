import type { RashifalLocale } from './index';

export interface YearlyCopy {
  hub: { title: (y: number) => string; description: (y: number) => string; h1: (y: number) => string; intro: (y: number) => string[] };
  sign: {
    title: (name: string, latin: string, y: number) => string;
    description: (name: string, latin: string, y: number) => string;
    h1: (name: string, y: number) => string;
  };
  months: readonly string[];
  jupiter: readonly string[];
  saturn: readonly string[];
  rahu: readonly string[];
  eclipseKind: Record<string, string>;
  eclipseType: { solar: string; lunar: string };
  penumbralNote: string;
  labels: {
    summary: string;
    monthByMonth: string;
    month: string;
    rating: string;
    jupiterIn: (y: number) => string;
    saturnIn: (y: number) => string;
    rahuIn: (y: number) => string;
    eclipses: (y: number) => string;
    keyTransits: (y: number) => string;
    span: (from: string, to: string, planet: string, sign: string, house: string) => string;
    hubSpan: (from: string, to: string, sign: string) => string;
    house: string;
    yourHouse: (house: string) => string;
    sign: string;
    bestMonths: string;
    hardMonths: string;
    saturnStatus: string;
    sadeSati: string;
    dhaiya: string;
    none: string;
    readYear: string;
    daily: (name: string) => string;
    otherSigns: (y: number) => string;
    allSigns: (y: number) => string;
    faq: string;
    method: string;
  };
  planet: { Jupiter: string; Saturn: string; Rahu: string; Ketu: string };
  summary: (p: { name: string; y: number; overall: number; best: string; hard: string; sadeSati: boolean; dhaiya: boolean }) => string;
  method: (y: number) => string[];
  hubFaqs: (p: { y: number; sadeSati: string; dhaiya: string; saturnDates: string; jupiterDates: string }) => { question: string; answer: string }[];
  signFaqs: (p: { name: string; y: number; sadeSatiAnswer: string; jupiterAnswer: string; best: string; hard: string }) => { question: string; answer: string }[];
  sadeSatiAnswer: (p: { name: string; y: number; phases: string }) => string;
  noSadeSatiAnswer: (p: { name: string; y: number; dhaiya: string }) => string;
  jupiterAnswer: (p: { name: string; y: number; good: string }) => string;
  noJupiterAnswer: (p: { name: string; y: number }) => string;
}

const hi: YearlyCopy = {
  hub: {
    title: (y) => `राशिफल ${y} — सभी 12 राशियों का वार्षिक राशिफल (गुरु, शनि, राहु गोचर)`,
    description: (y) =>
      `राशिफल ${y}: मेष से मीन तक हर राशि के लिए ${y} के वास्तविक गुरु, शनि और राहु-केतु गोचर, महीनेवार स्कोर, साढ़े साती-ढैय्या और ${y} के ग्रहण।`,
    h1: (y) => `राशिफल ${y}`,
    intro: (y) => [
      `${y} का यह वार्षिक राशिफल पूरे साल के धीमे ग्रहों — गुरु (बृहस्पति), शनि और राहु-केतु — के वास्तविक निरयण (लाहिरी) गोचर से बना है। हर ग्रह का राशि परिवर्तन मिनट तक निकाला गया है, वक्री होकर पिछली राशि में लौटने सहित।`,
      `हर चंद्र राशि के लिए इन ग्रहों के भाव से हर महीने का स्कोर निकाला गया है, ताकि आप देख सकें कि ${y} के कौन से महीने आपके लिए अनुकूल हैं और कब सावधानी चाहिए। अपनी राशि चुनकर पूरा वार्षिक फल पढ़ें।`,
    ],
  },
  sign: {
    title: (name, _l, y) => `${name} राशिफल ${y} — ${name} राशि का वार्षिक भविष्यफल`,
    description: (name, _l, y) =>
      `${name} राशिफल ${y}: गुरु, शनि और राहु-केतु के ${y} गोचर का ${name} राशि पर असर, महीनेवार स्कोर, सबसे अच्छे महीने, साढ़े साती/ढैय्या और ग्रहण।`,
    h1: (name, y) => `${name} राशिफल ${y}`,
  },
  months: ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  jupiter: [
    'जन्म राशि पर गुरु आत्मविश्वास और ज्ञान बढ़ाता है, पर स्थान परिवर्तन, खर्च और वज़न बढ़ने की प्रवृत्ति भी देता है। बड़े फैसले जल्दबाज़ी में न लें।',
    'धन भाव में गुरु आय में बढ़ोतरी, परिवार में शुभ कार्य और वाणी का प्रभाव देता है। बचत और निवेश शुरू करने का अच्छा समय है।',
    'तीसरे भाव में गुरु मेहनत ज़्यादा और नतीजे धीमे देता है। नौकरी में बदलाव या छोटी यात्राएं हो सकती हैं; भाई-बहनों से तालमेल रखें।',
    'चौथे भाव में गुरु घर, वाहन या संपत्ति के मामले आगे बढ़ाता है, पर मन की शांति और माता की सेहत पर ध्यान चाहिए।',
    'पांचवें भाव का गुरु सबसे शुभ गोचरों में से एक है — संतान सुख, पढ़ाई में सफलता, प्रेम और रचनात्मकता को बल मिलता है।',
    'छठे भाव में गुरु काम का दबाव, कर्ज़ या सेहत से जुड़ी चिंता देता है। नियमित दिनचर्या और खर्च पर नियंत्रण ज़रूरी है।',
    'सातवें भाव का गुरु विवाह, साझेदारी और नए संबंधों के लिए बहुत शुभ है। अविवाहितों के लिए विवाह के योग बनते हैं।',
    'आठवें भाव में गुरु अचानक खर्च, रुकावटें या सेहत की परेशानी दे सकता है। शोध, आध्यात्म और बीमा या विरासत के मामलों में लाभ संभव है।',
    'नौवें भाव का गुरु भाग्य का साथ, उच्च शिक्षा, धार्मिक यात्रा और गुरुजनों का आशीर्वाद देता है। लंबे समय से रुके काम बनते हैं।',
    'दसवें भाव में गुरु करियर में बदलाव या ज़िम्मेदारी बढ़ाता है, पर पद को लेकर असंतोष हो सकता है। काम की गुणवत्ता पर ध्यान दें।',
    'ग्यारहवें भाव का गुरु आय, लाभ और इच्छापूर्ति का उत्तम समय है। मित्रों और प्रभावशाली लोगों से सहयोग मिलता है।',
    'बारहवें भाव में गुरु खर्च बढ़ाता है और विदेश या दूर स्थान से जुड़ाव देता है। दान, धर्म और आध्यात्मिक कार्यों में मन लगेगा।',
  ],
  saturn: [
    'जन्म राशि पर शनि साढ़े साती का शिखर है — ज़िम्मेदारियां, थकान और धीमी प्रगति। अनुशासन, नियमित दिनचर्या और धैर्य से यही समय मज़बूत नींव बनाता है।',
    'दूसरे भाव में शनि साढ़े साती का अंतिम चरण है — धन और परिवार के मामलों में सावधानी रखें और वाणी संयमित रखें। राहत धीरे-धीरे आती है।',
    'तीसरे भाव का शनि शुभ है — साहस, मेहनत का फल और विरोधियों पर जीत। नए प्रयास शुरू करने का अच्छा समय है।',
    'चौथे भाव में शनि कंटक शनि (ढैय्या) है — घर, संपत्ति और मन की शांति पर दबाव। माता की सेहत और घरेलू ज़िम्मेदारियों पर ध्यान दें।',
    'पांचवें भाव में शनि संतान, पढ़ाई और प्रेम संबंधों में देरी या चिंता देता है। जोखिम भरे निवेश से बचें।',
    'छठे भाव का शनि बहुत शुभ है — कर्ज़ और रोग से मुक्ति, प्रतियोगिता और नौकरी में सफलता।',
    'सातवें भाव में शनि दांपत्य और साझेदारी में धैर्य की परीक्षा लेता है; यात्राएं बढ़ती हैं। समझौते लिखित में करें।',
    'आठवें भाव में शनि अष्टम शनि (ढैय्या) है — सेहत, अचानक खर्च और रुकावटों के प्रति सतर्क रहें और वाहन सावधानी से चलाएं।',
    'नौवें भाव में शनि भाग्य की गति धीमी करता है और पिता या गुरुजनों से जुड़ी चिंता देता है। लंबी अवधि की योजनाएं धैर्य से आगे बढ़ाएं।',
    'दसवें भाव में शनि काम का भारी बोझ और करियर में बदलाव लाता है। मेहनत दिखती है, पर पहचान देर से मिलती है।',
    'ग्यारहवें भाव का शनि बहुत शुभ है — स्थिर आय, पुराने निवेश से लाभ और बड़ी इच्छाओं की पूर्ति।',
    'बारहवें भाव में शनि साढ़े साती का पहला चरण है — खर्च, नींद और दूर स्थानों से जुड़े मामलों पर ध्यान दें। विदेश या अस्पताल से जुड़े काम बढ़ सकते हैं।',
  ],
  rahu: [
    'राहु जन्म राशि पर और केतु सातवें भाव में मन में भ्रम और बेचैनी देते हैं। सेहत और रिश्तों में स्पष्टता बनाए रखें।',
    'राहु दूसरे और केतु आठवें भाव में धन के अचानक उतार-चढ़ाव और परिवार में कड़वी बातें दे सकते हैं। खान-पान पर नियंत्रण रखें।',
    'राहु तीसरे और केतु नौवें भाव में शुभ हैं — साहस, संपर्क, मीडिया और तकनीक से लाभ मिलता है।',
    'राहु चौथे और केतु दसवें भाव में घर में अशांति या स्थान परिवर्तन और करियर की दिशा को लेकर असमंजस दे सकते हैं।',
    'राहु पांचवें और केतु ग्यारहवें भाव में सट्टे और शॉर्टकट से नुकसान का संकेत देते हैं। प्रेम संबंधों में भ्रम से बचें।',
    'राहु छठे और केतु बारहवें भाव में शुभ हैं — विरोधियों पर जीत, प्रतियोगिता और नौकरी में सफलता।',
    'राहु सातवें और केतु पहले भाव में साझेदारी और दांपत्य में गलतफहमी दे सकते हैं। अनजान लोगों पर जल्दी भरोसा न करें।',
    'राहु आठवें और केतु दूसरे भाव में अचानक घटनाओं का संकेत है — सेहत और धन में सावधानी रखें। गुप्त विद्या और शोध में रुचि बढ़ती है।',
    'राहु नौवें और केतु तीसरे भाव में परंपराओं या गुरुजनों से मतभेद, पर विदेश या लंबी यात्रा के अवसर देते हैं।',
    'राहु दसवें और केतु चौथे भाव में करियर में महत्वाकांक्षा और तेज़ बदलाव लाते हैं; घर के लिए समय कम पड़ सकता है।',
    'राहु ग्यारहवें और केतु पांचवें भाव में शुभ हैं — अचानक लाभ, बड़ा नेटवर्क और इच्छापूर्ति।',
    'राहु बारहवें और केतु छठे भाव में खर्च, नींद और विदेश से जुड़े मामले बढ़ाते हैं, जबकि केतु विरोधियों पर विजय देता है।',
  ],
  eclipseKind: { total: 'पूर्ण', annular: 'कंकण (वलयाकार)', partial: 'आंशिक', penumbral: 'उपच्छाया' },
  eclipseType: { solar: 'सूर्य ग्रहण', lunar: 'चंद्र ग्रहण' },
  penumbralNote: 'उपच्छाया चंद्र ग्रहण में चंद्रमा पृथ्वी की मुख्य छाया में नहीं आता, इसलिए परंपरा में इसका सूतक नहीं माना जाता।',
  labels: {
    summary: 'साल का सार',
    monthByMonth: 'महीनेवार स्कोर',
    month: 'महीना',
    rating: 'स्कोर',
    jupiterIn: (y) => `${y} में गुरु (बृहस्पति) का गोचर`,
    saturnIn: (y) => `${y} में शनि का गोचर`,
    rahuIn: (y) => `${y} में राहु-केतु`,
    eclipses: (y) => `${y} के ग्रहण`,
    keyTransits: (y) => `${y} के प्रमुख गोचर`,
    span: (from, to, planet, sign, house) => `${from} – ${to}: ${planet} ${sign} राशि में (आपके ${house} भाव में)`,
    hubSpan: (from, to, sign) => `${from} – ${to}: ${sign}`,
    house: 'भाव',
    yourHouse: (house) => `आपके ${house} भाव में`,
    sign: 'राशि',
    bestMonths: 'सबसे अच्छे महीने',
    hardMonths: 'सावधानी के महीने',
    saturnStatus: 'शनि की स्थिति',
    sadeSati: 'साढ़े साती',
    dhaiya: 'ढैय्या',
    none: '—',
    readYear: 'पूरा वार्षिक राशिफल',
    daily: (name) => `आज का ${name} राशिफल`,
    otherSigns: (y) => `अन्य राशियों का राशिफल ${y}`,
    allSigns: (y) => `सभी राशियों का राशिफल ${y}`,
    faq: 'अक्सर पूछे जाने वाले प्रश्न',
    method: 'यह वार्षिक राशिफल कैसे बनता है',
  },
  planet: { Jupiter: 'गुरु', Saturn: 'शनि', Rahu: 'राहु', Ketu: 'केतु' },
  summary: ({ name, y, overall, best, hard, sadeSati, dhaiya }) =>
    [
      `${y} में ${name} राशि का औसत स्कोर ${overall}/5 है।`,
      best ? `सबसे अनुकूल महीने: ${best}।` : 'पूरे साल ग्रहों का असर लगभग एक जैसा रहेगा।',
      hard ? `सावधानी के महीने: ${hard}।` : '',
      sadeSati ? `इस साल ${name} राशि पर शनि की साढ़े साती का असर है।` : '',
      dhaiya ? `इस साल ${name} राशि पर शनि की ढैय्या का असर है।` : '',
    ]
      .filter(Boolean)
      .join(' '),
  method: (y) => [
    `${y} के हर दिन के लिए गुरु, शनि और राहु (मध्यम राहु, केतु ठीक सामने) की निरयण राशि लाहिरी अयनांश से निकाली गई है, और हर राशि परिवर्तन का समय मिनट तक खोजा गया है। तारीखें भारतीय मानक समय में हैं।`,
    'हर महीने की 15 तारीख को आपकी चंद्र राशि से इन ग्रहों के भाव देखे जाते हैं: गुरु 2, 5, 7, 9, 11 भाव में शुभ; शनि और राहु 3, 6, 11 में शुभ; साढ़े साती, ढैय्या और राहु के कठिन भाव स्कोर घटाते हैं। 3 का स्कोर तटस्थ है।',
    'यह सामान्य चंद्र राशि फल है। आपकी कुंडली की महादशा, अंतर्दशा और योग इसे बदल सकते हैं, इसलिए बड़े फैसलों से पहले अपनी कुंडली और दशा देखें।',
  ],
  hubFaqs: ({ y, sadeSati, dhaiya, saturnDates, jupiterDates }) => [
    { question: `${y} में साढ़े साती किन राशियों पर है?`, answer: `${y} में शनि की साढ़े साती ${sadeSati} राशि पर है। शनि का गोचर: ${saturnDates}।` },
    { question: `${y} में शनि की ढैय्या किन राशियों पर है?`, answer: `${y} में ढैय्या (कंटक या अष्टम शनि) ${dhaiya} राशि पर है।` },
    { question: `${y} में गुरु कब राशि बदलेगा?`, answer: `${y} में गुरु का गोचर: ${jupiterDates}। गुरु का गोचर चंद्र राशि से 2, 5, 7, 9 और 11 भाव में शुभ माना जाता है।` },
  ],
  signFaqs: ({ name, y, sadeSatiAnswer, jupiterAnswer, best, hard }) => [
    { question: `क्या ${y} में ${name} राशि पर साढ़े साती है?`, answer: sadeSatiAnswer },
    { question: `${y} में ${name} राशि के लिए गुरु कब शुभ है?`, answer: jupiterAnswer },
    {
      question: `${y} में ${name} राशि के लिए सबसे अच्छे महीने कौन से हैं?`,
      answer: best
        ? `ग्रह गोचर के स्कोर के अनुसार ${name} राशि के लिए ${best} सबसे अनुकूल हैं${hard ? ` और ${hard} में सावधानी रखें` : ''}।`
        : `${y} में ${name} राशि के लिए हर महीने का स्कोर लगभग बराबर है; कोई महीना खास तौर पर कठिन नहीं है।`,
    },
  ],
  sadeSatiAnswer: ({ name, y, phases }) => `हां। ${y} में ${name} राशि पर साढ़े साती चल रही है: ${phases}।`,
  noSadeSatiAnswer: ({ name, y, dhaiya }) => `नहीं, ${y} में ${name} राशि पर साढ़े साती नहीं है।${dhaiya ? ` लेकिन ${dhaiya} में शनि की ढैय्या रहेगी।` : ''}`,
  jupiterAnswer: ({ name, y, good }) => `${y} में गुरु ${name} राशि से शुभ भाव में ${good} रहेगा।`,
  noJupiterAnswer: ({ name, y }) => `${y} में गुरु ${name} राशि से पारंपरिक शुभ भावों (2, 5, 7, 9, 11) में नहीं आता, इसलिए बड़े फैसलों में अनुभवी लोगों की सलाह लें।`,
};

const en: YearlyCopy = {
  hub: {
    title: (y) => `Rashifal ${y} (राशिफल ${y}) — Yearly Horoscope for All 12 Moon Signs`,
    description: (y) =>
      `Rashifal ${y} for Mesh to Meen from the real ${y} transits of Jupiter, Saturn and Rahu-Ketu: month-by-month ratings, Sade Sati and Dhaiya, and the eclipses of ${y}.`,
    h1: (y) => `Rashifal ${y} — Yearly Horoscope by Moon Sign`,
    intro: (y) => [
      `This yearly rashifal is built from the real sidereal (Lahiri) transits of the slow planets in ${y} — Jupiter, Saturn and Rahu-Ketu. Every sign change is computed to the minute, including retrograde returns to the previous sign.`,
      `For each Moon sign we score every month of ${y} from the houses these planets occupy, so you can see which months favour you and when to be careful. Choose your Moon sign for the full yearly reading.`,
    ],
  },
  sign: {
    title: (_n, latin, y) => `${latin} Rashifal ${y} — ${latin} Moon Sign Yearly Horoscope`,
    description: (_n, latin, y) =>
      `${latin} rashifal ${y}: how the ${y} transits of Jupiter, Saturn and Rahu-Ketu affect ${latin} Moon sign, with month-by-month ratings, best months, Sade Sati/Dhaiya and eclipses.`,
    h1: (name, y) => `${name} Rashifal ${y}`,
  },
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  jupiter: [
    'Jupiter over your Moon sign lifts confidence and learning, but also brings relocation, expenses and a tendency to gain weight. Avoid rushed big decisions.',
    'Jupiter in the 2nd house of wealth brings rising income, auspicious family events and persuasive speech. A good time to start saving and investing.',
    'Jupiter in the 3rd house means more effort for slower results. A job change or short trips are possible; keep good terms with siblings.',
    'Jupiter in the 4th house moves home, vehicle or property matters forward, but your peace of mind and your mother’s health need attention.',
    'Jupiter in the 5th house is one of the best transits — joy through children, success in studies, and support for romance and creativity.',
    'Jupiter in the 6th house brings work pressure and worries about debt or health. Keep a steady routine and control spending.',
    'Jupiter in the 7th house is very favourable for marriage, partnerships and new relationships. Strong marriage prospects for singles.',
    'Jupiter in the 8th house can bring sudden expenses, obstacles or health issues. Research, spirituality and insurance or inheritance matters may gain.',
    'Jupiter in the 9th house brings good fortune, higher education, pilgrimage and blessings from teachers. Long-stalled work moves.',
    'Jupiter in the 10th house brings career change or added responsibility, though you may feel dissatisfied with your position. Focus on quality of work.',
    'Jupiter in the 11th house is an excellent period for income, gains and fulfilled wishes, with support from friends and influential people.',
    'Jupiter in the 12th house raises expenses and links you to foreign or distant places. Charity, dharma and spiritual work draw you in.',
  ],
  saturn: [
    'Saturn over your Moon sign is the peak of Sade Sati — responsibility, fatigue and slow progress. With discipline, routine and patience this period builds a lasting foundation.',
    'Saturn in the 2nd house is the final phase of Sade Sati — be careful with money and family matters and measured in speech. Relief comes gradually.',
    'Saturn in the 3rd house is favourable — courage, rewards for hard work and victory over rivals. A good time to start new efforts.',
    'Saturn in the 4th house is Kantak Shani (Dhaiya) — pressure on home, property and peace of mind. Look after your mother’s health and household duties.',
    'Saturn in the 5th house brings delays or worries around children, studies and romance. Avoid risky investments.',
    'Saturn in the 6th house is very favourable — freedom from debt and illness, success in competition and jobs.',
    'Saturn in the 7th house tests patience in marriage and partnerships, and travel increases. Put agreements in writing.',
    'Saturn in the 8th house is Ashtama Shani (Dhaiya) — stay alert to health, sudden expenses and obstacles, and drive carefully.',
    'Saturn in the 9th house slows fortune and brings concern around your father or teachers. Move long-term plans forward patiently.',
    'Saturn in the 10th house brings a heavy workload and career changes. Effort shows, but recognition comes late.',
    'Saturn in the 11th house is very favourable — steady income, gains from past investments and fulfilment of big goals.',
    'Saturn in the 12th house is the first phase of Sade Sati — watch expenses, sleep and matters tied to distant places. Work involving travel abroad or hospitals may grow.',
  ],
  rahu: [
    'Rahu over your Moon sign with Ketu in the 7th brings confusion and restlessness. Keep clarity in health and relationships.',
    'Rahu in the 2nd and Ketu in the 8th can bring sudden swings in money and harsh words in the family. Watch your diet.',
    'Rahu in the 3rd and Ketu in the 9th are favourable — gains through courage, communication, media and technology.',
    'Rahu in the 4th and Ketu in the 10th can bring unrest or relocation at home and uncertainty about career direction.',
    'Rahu in the 5th and Ketu in the 11th warn against speculation and shortcuts. Avoid confusion in romance.',
    'Rahu in the 6th and Ketu in the 12th are favourable — victory over rivals and success in competition and jobs.',
    'Rahu in the 7th and Ketu in the 1st can cause misunderstandings in partnership and marriage. Don’t trust strangers too quickly.',
    'Rahu in the 8th and Ketu in the 2nd signal sudden events — be careful with health and money. Interest in occult study and research grows.',
    'Rahu in the 9th and Ketu in the 3rd bring disagreements with tradition or teachers, but open chances for foreign or long-distance travel.',
    'Rahu in the 10th and Ketu in the 4th bring career ambition and rapid change; time for home may run short.',
    'Rahu in the 11th and Ketu in the 5th are favourable — sudden gains, a wide network and fulfilled wishes.',
    'Rahu in the 12th and Ketu in the 6th raise expenses, disturb sleep and tie you to foreign matters, while Ketu helps defeat rivals.',
  ],
  eclipseKind: { total: 'Total', annular: 'Annular', partial: 'Partial', penumbral: 'Penumbral' },
  eclipseType: { solar: 'solar eclipse', lunar: 'lunar eclipse' },
  penumbralNote: 'In a penumbral lunar eclipse the Moon does not enter Earth’s main shadow, so tradition does not observe sutak for it.',
  labels: {
    summary: 'The year at a glance',
    monthByMonth: 'Month-by-month rating',
    month: 'Month',
    rating: 'Rating',
    jupiterIn: (y) => `Jupiter in ${y}`,
    saturnIn: (y) => `Saturn in ${y}`,
    rahuIn: (y) => `Rahu and Ketu in ${y}`,
    eclipses: (y) => `Eclipses of ${y}`,
    keyTransits: (y) => `Key transits of ${y}`,
    span: (from, to, planet, sign, house) => `${from} – ${to}: ${planet} in ${sign} (your ${house} house)`,
    hubSpan: (from, to, sign) => `${from} – ${to}: ${sign}`,
    house: 'House',
    yourHouse: (house) => `your ${house} house`,
    sign: 'Sign',
    bestMonths: 'Best months',
    hardMonths: 'Months to be careful',
    saturnStatus: 'Saturn status',
    sadeSati: 'Sade Sati',
    dhaiya: 'Dhaiya',
    none: '—',
    readYear: 'Full yearly rashifal',
    daily: (name) => `Today's ${name} rashifal`,
    otherSigns: (y) => `Rashifal ${y} for other signs`,
    allSigns: (y) => `All signs — Rashifal ${y}`,
    faq: 'Frequently asked questions',
    method: 'How this yearly rashifal is calculated',
  },
  planet: { Jupiter: 'Jupiter', Saturn: 'Saturn', Rahu: 'Rahu', Ketu: 'Ketu' },
  summary: ({ name, y, overall, best, hard, sadeSati, dhaiya }) =>
    [
      `${name}'s average rating for ${y} is ${overall}/5.`,
      best ? `Most favourable months: ${best}.` : 'The slow planets weigh evenly across the year.',
      hard ? `Months to be careful: ${hard}.` : '',
      sadeSati ? `Saturn’s Sade Sati affects ${name} this year.` : '',
      dhaiya ? `Saturn’s Dhaiya affects ${name} this year.` : '',
    ]
      .filter(Boolean)
      .join(' '),
  method: (y) => [
    `For every day of ${y} we compute the sidereal sign of Jupiter, Saturn and Rahu (mean node, with Ketu opposite) using the Lahiri ayanamsa, and find each sign change to the minute. Dates are in Indian Standard Time.`,
    'On the 15th of each month we take each planet’s house from your Moon sign: Jupiter is favourable in the 2nd, 5th, 7th, 9th and 11th; Saturn and Rahu in the 3rd, 6th and 11th; Sade Sati, Dhaiya and Rahu’s difficult houses lower the rating. A rating of 3 is neutral.',
    'This is a general Moon-sign reading. The Mahadasha, Antardasha and yogas in your own chart can override it, so check your Kundli and dasha before major decisions.',
  ],
  hubFaqs: ({ y, sadeSati, dhaiya, saturnDates, jupiterDates }) => [
    { question: `Which signs have Sade Sati in ${y}?`, answer: `In ${y}, Saturn’s Sade Sati affects ${sadeSati}. Saturn’s transit: ${saturnDates}.` },
    { question: `Which signs have Shani Dhaiya in ${y}?`, answer: `In ${y}, Dhaiya (Kantak or Ashtama Shani) affects ${dhaiya}.` },
    { question: `When does Jupiter change sign in ${y}?`, answer: `Jupiter in ${y}: ${jupiterDates}. Jupiter is considered favourable in the 2nd, 5th, 7th, 9th and 11th houses from the Moon sign.` },
  ],
  signFaqs: ({ name, y, sadeSatiAnswer, jupiterAnswer, best, hard }) => [
    { question: `Does ${name} have Sade Sati in ${y}?`, answer: sadeSatiAnswer },
    { question: `When is Jupiter favourable for ${name} in ${y}?`, answer: jupiterAnswer },
    {
      question: `Which are the best months for ${name} in ${y}?`,
      answer: best
        ? `By the transit ratings, ${best} are the most favourable for ${name}${hard ? `, and ${hard} call for caution` : ''}.`
        : `In ${y} every month rates about the same for ${name}; no month stands out as especially difficult.`,
    },
  ],
  sadeSatiAnswer: ({ name, y, phases }) => `Yes. ${name} is under Sade Sati in ${y}: ${phases}.`,
  noSadeSatiAnswer: ({ name, y, dhaiya }) => `No, ${name} has no Sade Sati in ${y}.${dhaiya ? ` Shani Dhaiya applies during ${dhaiya}.` : ''}`,
  jupiterAnswer: ({ name, y, good }) => `In ${y}, Jupiter is in a favourable house from ${name} during ${good}.`,
  noJupiterAnswer: ({ name, y }) => `In ${y}, Jupiter does not reach the traditionally favourable houses (2, 5, 7, 9, 11) from ${name}, so seek experienced advice before big decisions.`,
};

export const YEARLY_COPY: Record<RashifalLocale, YearlyCopy> = { hi, en };
