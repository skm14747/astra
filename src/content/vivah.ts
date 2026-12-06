import type { RashifalLocale } from '@/content/rashifal';
import type { ExclusionReason } from '@/lib/vedic/vivah-muhurat';

export interface VivahCopy {
  title: (y: number) => string;
  description: (y: number) => string;
  h1: (y: number) => string;
  intro: (y: number, count: number) => string[];
  months: readonly string[];
  monthHeading: (month: string, y: number) => string;
  noDates: (reasons: string) => string;
  noDatesPlain: string;
  reasons: Record<ExclusionReason, string>;
  labels: {
    date: string;
    weekday: string;
    nakshatra: string;
    tithi: string;
    time: string;
    nextDay: string;
    summary: string;
    periods: (y: number) => string;
    rules: string;
    faq: string;
    countByMonth: string;
    dates: string;
    tools: string;
    gunMilan: string;
    mangalDosha: string;
    muhurtaTool: string;
    panchang: string;
  };
  summary: (p: { y: number; count: number; best: string; first: string; last: string }) => string;
  rules: string[];
  disclaimer: string;
  faqs: (p: { y: number; count: number; best: string; kharmas: string; devshayani: string; devuthani: string }) => { question: string; answer: string }[];
}

const hi: VivahCopy = {
  title: (y) => `विवाह मुहूर्त ${y} — शादी की शुभ तारीखें और समय (महीनेवार सूची)`,
  description: (y) =>
    `विवाह मुहूर्त ${y}: जनवरी से दिसंबर तक शादी की सभी शुभ तारीखें, नक्षत्र, तिथि और समय। खरमास, चातुर्मास, गुरु-शुक्र अस्त और देवउठनी एकादशी ${y} की तारीखें भी।`,
  h1: (y) => `विवाह मुहूर्त ${y}`,
  intro: (y, count) => [
    `${y} में दिल्ली के लिए शास्त्रीय नियमों से निकले कुल ${count} विवाह मुहूर्त यहां महीनेवार दिए गए हैं। हर तारीख के साथ नक्षत्र, तिथि और वह समय दिया गया है जब सभी शर्तें एक साथ पूरी होती हैं।`,
    'यह सूची चंद्रमा, सूर्य, गुरु और शुक्र की वास्तविक निरयण स्थिति से बनी है — खरमास, चातुर्मास, होलाष्टक और गुरु या शुक्र के अस्त होने की अवधि अपने आप हटा दी गई है।',
  ],
  months: ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  monthHeading: (month, y) => `${month} ${y} विवाह मुहूर्त`,
  noDates: (reasons) => `इस महीने विवाह का कोई शुभ मुहूर्त नहीं है — कारण: ${reasons}।`,
  noDatesPlain: 'इस महीने विवाह का कोई शुभ मुहूर्त नहीं बनता।',
  reasons: {
    kharmas: 'खरमास (सूर्य धनु या मीन राशि में)',
    chaturmas: 'चातुर्मास (देवशयनी से देवउठनी एकादशी तक)',
    holashtak: 'होलाष्टक',
    'guru-asta': 'गुरु अस्त',
    'shukra-asta': 'शुक्र अस्त',
  },
  labels: {
    date: 'तारीख',
    weekday: 'वार',
    nakshatra: 'नक्षत्र',
    tithi: 'तिथि',
    time: 'शुभ समय (IST)',
    nextDay: 'अगले दिन',
    summary: 'साल का सार',
    periods: (y) => `${y} में विवाह वर्जित अवधि`,
    rules: 'विवाह मुहूर्त कैसे तय होता है',
    faq: 'अक्सर पूछे जाने वाले प्रश्न',
    countByMonth: 'महीनेवार मुहूर्तों की संख्या',
    dates: 'मुहूर्त',
    tools: 'शादी से पहले ये भी देखें',
    gunMilan: 'कुंडली मिलान (36 गुण)',
    mangalDosha: 'मांगलिक दोष जांच',
    muhurtaTool: 'किसी भी दिन का मुहूर्त देखें',
    panchang: 'आज का पंचांग',
  },
  summary: ({ y, count, best, first, last }) =>
    `${y} में कुल ${count} विवाह मुहूर्त हैं। पहला मुहूर्त ${first} और अंतिम ${last} को है। सबसे ज़्यादा मुहूर्त ${best} में हैं।`,
  rules: [
    'नक्षत्र: रोहिणी, मृगशिरा, मघा, उत्तरा फाल्गुनी, हस्त, स्वाति, अनुराधा, मूल, उत्तराषाढ़ा, उत्तरा भाद्रपद या रेवती — विवाह के लिए यही 11 नक्षत्र शास्त्रों में शुभ माने गए हैं।',
    'तिथि: रिक्ता तिथियां (चतुर्थी, नवमी, चतुर्दशी) और अमावस्या वर्जित हैं।',
    'भद्रा (विष्टि करण) के समय विवाह नहीं किया जाता, और मंगलवार को भी टाला जाता है।',
    'खरमास में (जब सूर्य धनु या मीन राशि में हो), चातुर्मास में (देवशयनी से देवउठनी एकादशी तक) और होलाष्टक में विवाह नहीं होते।',
    'गुरु या शुक्र अस्त (सूर्य के बहुत पास) हों तो विवाह वर्जित है, क्योंकि ये दोनों ग्रह विवाह सुख के कारक हैं।',
  ],
  disclaimer:
    'यह सूची दिल्ली के सूर्योदय और सामान्य नियमों पर आधारित है। लग्न शुद्धि और वर-वधू की कुंडली, चंद्र बल और तारा बल व्यक्तिगत होते हैं, इसलिए अंतिम तारीख तय करने से पहले अपने पंडित या स्थानीय पंचांग से मिलान ज़रूर करें।',
  faqs: ({ y, count, best, kharmas, devshayani, devuthani }) => [
    { question: `${y} में विवाह के कितने शुभ मुहूर्त हैं?`, answer: `${y} में दिल्ली के लिए कुल ${count} विवाह मुहूर्त बनते हैं, जिनमें सबसे ज़्यादा ${best} में हैं।` },
    { question: `${y} में खरमास कब है?`, answer: `${y} में खरमास की अवधि: ${kharmas}। इस दौरान सूर्य धनु या मीन राशि में रहता है और विवाह नहीं होते।` },
    {
      question: `देवउठनी एकादशी ${y} कब है?`,
      answer: `${y} में देवशयनी एकादशी ${devshayani} को और देवउठनी (प्रबोधिनी) एकादशी ${devuthani} को है। इन दोनों के बीच चातुर्मास रहता है, जिसमें विवाह नहीं होते; देवउठनी के बाद शादियों का मौसम फिर शुरू होता है।`,
    },
    {
      question: 'क्या मुहूर्त के बिना शादी कर सकते हैं?',
      answer: 'परंपरा में विवाह के लिए शुभ मुहूर्त ज़रूरी माना जाता है। अगर सूची की तारीखें संभव न हों, तो पंडित वर-वधू की कुंडली के आधार पर लग्न शुद्धि वाला समय निकाल सकते हैं।',
    },
  ],
};

const en: VivahCopy = {
  title: (y) => `Vivah Muhurat ${y} — Hindu Wedding Dates & Timings, Month by Month`,
  description: (y) =>
    `Vivah muhurat ${y}: every auspicious Hindu wedding date from January to December with nakshatra, tithi and timings, plus Kharmas, Chaturmas, combust Jupiter/Venus and Devuthani Ekadashi ${y}.`,
  h1: (y) => `Vivah Muhurat ${y}: Hindu Wedding Dates`,
  intro: (y, count) => [
    `Here are all ${count} wedding muhurats of ${y} for Delhi, worked out from the classical rules and listed month by month. Each date shows the nakshatra, tithi and the time window during which every condition holds together.`,
    'The list comes from the real sidereal positions of the Moon, Sun, Jupiter and Venus — Kharmas, Chaturmas, Holashtak and the periods when Jupiter or Venus are combust are removed automatically.',
  ],
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  monthHeading: (month, y) => `Vivah Muhurat ${month} ${y}`,
  noDates: (reasons) => `No wedding muhurat this month — reason: ${reasons}.`,
  noDatesPlain: 'No wedding muhurat falls in this month.',
  reasons: {
    kharmas: 'Kharmas (Sun in Sagittarius or Pisces)',
    chaturmas: 'Chaturmas (Devshayani to Devuthani Ekadashi)',
    holashtak: 'Holashtak',
    'guru-asta': 'Jupiter combust (Guru asta)',
    'shukra-asta': 'Venus combust (Shukra asta)',
  },
  labels: {
    date: 'Date',
    weekday: 'Day',
    nakshatra: 'Nakshatra',
    tithi: 'Tithi',
    time: 'Auspicious time (IST)',
    nextDay: 'next day',
    summary: 'The year at a glance',
    periods: (y) => `Periods without weddings in ${y}`,
    rules: 'How a wedding muhurat is chosen',
    faq: 'Frequently asked questions',
    countByMonth: 'Muhurats per month',
    dates: 'muhurats',
    tools: 'Before the wedding, also check',
    gunMilan: 'Kundli matching (36 gunas)',
    mangalDosha: 'Mangal Dosha check',
    muhurtaTool: 'Muhurta for any day',
    panchang: "Today's Panchang",
  },
  summary: ({ y, count, best, first, last }) =>
    `${y} has ${count} wedding muhurats. The first falls on ${first} and the last on ${last}. ${best} has the most.`,
  rules: [
    'Nakshatra: Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada or Revati — the 11 nakshatras the texts name for marriage.',
    'Tithi: the Rikta tithis (Chaturthi, Navami, Chaturdashi) and Amavasya are avoided.',
    'No wedding during Bhadra (Vishti karana), and Tuesdays are avoided.',
    'No weddings in Kharmas (Sun in Sagittarius or Pisces), Chaturmas (Devshayani to Devuthani Ekadashi) or Holashtak.',
    'No weddings while Jupiter or Venus is combust (too close to the Sun), as these two planets signify married happiness.',
  ],
  disclaimer:
    "This list uses Delhi sunrise and the general rules. Lagna shuddhi and the couple's own charts, Chandra bala and Tara bala are personal, so confirm the final date with your pandit or local panchang.",
  faqs: ({ y, count, best, kharmas, devshayani, devuthani }) => [
    { question: `How many wedding muhurats are there in ${y}?`, answer: `There are ${count} wedding muhurats in ${y} for Delhi, with the most in ${best}.` },
    { question: `When is Kharmas in ${y}?`, answer: `Kharmas in ${y}: ${kharmas}. The Sun is in Sagittarius or Pisces during these periods and weddings are not held.` },
    {
      question: `When is Devuthani Ekadashi ${y}?`,
      answer: `In ${y}, Devshayani Ekadashi falls on ${devshayani} and Devuthani (Prabodhini) Ekadashi on ${devuthani}. Chaturmas runs between them with no weddings; the wedding season resumes after Devuthani.`,
    },
    {
      question: 'Can we marry without a muhurat?',
      answer: "Tradition treats an auspicious muhurat as essential for a Hindu wedding. If none of these dates work, a pandit can pick a time with lagna shuddhi based on the couple's charts.",
    },
  ],
};

export const VIVAH_COPY: Record<RashifalLocale, VivahCopy> = { hi, en };
