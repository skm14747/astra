import type { SiteLocale } from '@/lib/i18n/locales';
import type { RashiLord, SaturnPhase } from '@/lib/vedic/rashifal';

export type RashifalLocale = 'en' | 'hi';

/** Locales with native rashifal copy; every other locale is served English and kept out of the index. */
export const RASHIFAL_LOCALES: readonly SiteLocale[] = ['en', 'hi'];

export const rashifalLocale = (locale: SiteLocale): RashifalLocale => (locale === 'hi' ? 'hi' : 'en');

export interface HouseReading {
  overview: string;
  career: string;
  love: string;
  health: string;
}

export interface RashifalCopy {
  hub: { title: string; description: string; h1: string; intro: string[] };
  sign: {
    title: (name: string, latin: string) => string;
    description: (name: string, latin: string) => string;
    h1: (name: string) => string;
  };
  names: readonly string[];
  /** Romanised Sanskrit names shown alongside (Mesh / Aries). */
  latin: readonly string[];
  ordinal: (n: number) => string;
  lords: Record<RashiLord, string>;
  colors: Record<RashiLord, string>;
  elements: readonly [string, string, string, string];
  modalities: readonly [string, string, string];
  houses: readonly HouseReading[];
  jupiter: (house: string, favourable: boolean) => string;
  saturn: (house: string, phase: SaturnPhase) => string;
  chandrashtama: string;
  ingress: (time: string, sign: string, house: string) => string;
  labels: {
    date: string;
    moonIn: (sign: string) => string;
    overview: string;
    career: string;
    love: string;
    health: string;
    transits: string;
    luckyNumber: string;
    luckyColor: string;
    lord: string;
    score: string;
    timings: string;
    rahuKaal: string;
    abhijit: string;
    tithi: string;
    nakshatra: string;
    vara: string;
    about: (name: string) => string;
    element: string;
    modality: string;
    syllables: string;
    otherSigns: string;
    readFull: string;
    allSigns: string;
    faq: string;
    method: string;
    findSign: string;
    timeNote: string;
  };
  method: string[];
  hubFaqs: { question: string; answer: string }[];
  signFaqs: (p: { name: string; lord: string; number: number; color: string; syllables: string }) => { question: string; answer: string }[];
}

const HI_ORDINALS = ['पहले', 'दूसरे', 'तीसरे', 'चौथे', 'पांचवें', 'छठे', 'सातवें', 'आठवें', 'नौवें', 'दसवें', 'ग्यारहवें', 'बारहवें'];
const EN_ORDINALS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

const LATIN = ['Mesh', 'Vrishabh', 'Mithun', 'Kark', 'Singh', 'Kanya', 'Tula', 'Vrishchik', 'Dhanu', 'Makar', 'Kumbh', 'Meen'];

const hi: RashifalCopy = {
  hub: {
    title: 'आज का राशिफल — सभी 12 राशियों का दैनिक राशिफल (चंद्र गोचर पर आधारित)',
    description:
      'आज का राशिफल: मेष से मीन तक हर राशि के लिए चंद्रमा, गुरु और शनि के वास्तविक गोचर से बना दैनिक फल। करियर, प्रेम, स्वास्थ्य, शुभ अंक, राहुकाल और अभिजित मुहूर्त।',
    h1: 'आज का राशिफल',
    intro: [
      'यह राशिफल किसी रैंडम टेम्पलेट से नहीं, बल्कि आज के वास्तविक ग्रह गोचर से बनता है। दिल्ली के सूर्योदय के समय चंद्रमा जिस राशि में होता है, उससे हर चंद्र राशि के लिए भाव गिना जाता है — यही पारंपरिक चंद्र गोचर फल का आधार है।',
      'इसके साथ गुरु (बृहस्पति) और शनि की स्थिति भी देखी जाती है, ताकि साढ़े साती, ढैय्या और गुरु के शुभ गोचर का असर दैनिक फल में शामिल हो। अपनी राशि पर क्लिक करके पूरा राशिफल पढ़ें।',
    ],
  },
  sign: {
    title: (name) => `${name} राशिफल आज — आज का ${name} राशि का दैनिक राशिफल`,
    description: (name) =>
      `आज का ${name} राशिफल: चंद्रमा, गुरु और शनि के वास्तविक गोचर पर आधारित करियर, प्रेम, स्वास्थ्य, शुभ अंक, शुभ रंग और राहुकाल। ${name} राशि के नामाक्षर और स्वामी ग्रह भी।`,
    h1: (name) => `${name} राशिफल आज`,
  },
  names: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
  latin: LATIN,
  ordinal: (n) => HI_ORDINALS[n - 1],
  lords: { Sun: 'सूर्य', Moon: 'चंद्रमा', Mars: 'मंगल', Mercury: 'बुध', Jupiter: 'गुरु (बृहस्पति)', Venus: 'शुक्र', Saturn: 'शनि' },
  colors: { Sun: 'केसरिया', Moon: 'सफेद', Mars: 'लाल', Mercury: 'हरा', Jupiter: 'पीला', Venus: 'सफेद / हल्का गुलाबी', Saturn: 'नीला' },
  elements: ['अग्नि', 'पृथ्वी', 'वायु', 'जल'],
  modalities: ['चर', 'स्थिर', 'द्विस्वभाव'],
  houses: [
    {
      overview: 'चंद्रमा आपकी ही राशि में गोचर कर रहा है। मन प्रसन्न रहेगा और आत्मविश्वास बढ़ेगा। अपनी बात खुलकर रखने के लिए अच्छा दिन है।',
      career: 'नई शुरुआत, प्रस्ताव या ज़रूरी मुलाकात के लिए दिन अनुकूल है। लोग आपकी बात ध्यान से सुनेंगे।',
      love: 'परिवार और साथी के साथ अच्छा समय बीतेगा। भावनाएं तीव्र रहेंगी, इसलिए छोटी बातों को दिल पर न लें।',
      health: 'ऊर्जा अच्छी रहेगी। भोजन समय पर करें और भावुकता में ज़्यादा खाने से बचें।',
    },
    {
      overview: 'चंद्रमा दूसरे भाव (धन और वाणी) में है। खर्च और बोलचाल, दोनों पर ध्यान देने का दिन है।',
      career: 'पैसों से जुड़े फैसले सोच-समझकर लें। उधार देना या बड़ी खरीदारी आज टालना बेहतर है।',
      love: 'परिवार में बातचीत से काम बनेगा, पर कड़वे शब्दों से बचें — एक वाक्य पूरा दिन बिगाड़ सकता है।',
      health: 'गले, दांत और आंखों का ध्यान रखें। सादा, घर का भोजन लाभ देगा।',
    },
    {
      overview: 'तीसरे (पराक्रम) भाव में चंद्रमा साहस और पहल बढ़ाता है। रुके हुए काम आगे बढ़ाने का दिन है।',
      career: 'छोटी यात्राएं, फ़ोन कॉल, लेखन और मार्केटिंग के काम सफल होंगे। जिस काम को टाल रहे थे, उसे आज शुरू करें।',
      love: 'भाई-बहनों और दोस्तों से सहयोग मिलेगा। एक संदेश या छोटी मुलाकात रिश्ते में गर्माहट लाएगी।',
      health: 'स्फूर्ति बनी रहेगी। व्यायाम या सुबह टहलने की आदत शुरू करने के लिए अच्छा दिन है।',
    },
    {
      overview: 'चौथे भाव का चंद्रमा मन में बेचैनी या घर से जुड़ी चिंता दे सकता है। आज धीमी गति से चलें।',
      career: 'काम में ध्यान भटक सकता है। बड़े फैसले टालें और पुराने अधूरे काम पूरे करें।',
      love: 'माता और घर के लोगों के साथ धैर्य रखें। पुरानी बातें न छेड़ें।',
      health: 'नींद और छाती से जुड़ी परेशानी का ध्यान रखें। शाम को आराम का समय निकालें।',
    },
    {
      overview: 'पांचवें भाव में चंद्रमा भावनाओं और रचनात्मकता को सक्रिय करता है, पर मन चंचल रह सकता है।',
      career: 'पढ़ाई और रचनात्मक काम में मन लगेगा, लेकिन सट्टा या जोखिम भरा निवेश आज न करें।',
      love: 'प्रेम संबंधों में भावुकता बढ़ेगी। संतान से जुड़ी कोई चिंता हो सकती है, जो शांत बातचीत से सुलझेगी।',
      health: 'पेट और पाचन का ध्यान रखें। ज़्यादा मीठा या तला भोजन न लें।',
    },
    {
      overview: 'छठे भाव का चंद्रमा प्रतिस्पर्धा और बाधाओं पर जीत दिलाता है। मेहनत का सीधा फल मिलेगा।',
      career: 'विरोधी कमज़ोर पड़ेंगे। लंबित काम, कानूनी मामले या ऑफिस की उलझनें सुलझाने का अच्छा दिन है।',
      love: 'रिश्तों में व्यावहारिक रहें। सेवा और मदद से अपनापन बढ़ेगा।',
      health: 'सेहत में सुधार के योग हैं। इलाज या नई दिनचर्या शुरू करने के लिए दिन ठीक है।',
    },
    {
      overview: 'सातवें भाव में चंद्रमा साझेदारी और दांपत्य जीवन के लिए शुभ है। लोगों से मेल-जोल बढ़ेगा।',
      career: 'समझौते, मीटिंग और साझेदारी के काम सफल होंगे। ग्राहकों से अच्छा संवाद होगा।',
      love: 'जीवनसाथी के साथ मधुर समय बीतेगा। अविवाहितों को अच्छा रिश्ता या प्रस्ताव मिल सकता है।',
      health: 'सेहत सामान्यतः अच्छी रहेगी। बाहर का खाना सीमित रखें।',
    },
    {
      overview: 'चंद्रमा आठवें भाव में है (चंद्राष्टम)। मन संवेदनशील रहेगा और काम में अड़चनें आ सकती हैं।',
      career: 'नया काम, बड़ा निवेश या ज़रूरी हस्ताक्षर आज टालें। रोज़ के काम पर टिके रहें।',
      love: 'गलतफहमी जल्दी हो सकती है। भावनाओं में आकर तुरंत प्रतिक्रिया न दें।',
      health: 'थकान और छोटी-मोटी बीमारी की संभावना है। वाहन ध्यान से चलाएं और पूरा आराम करें।',
    },
    {
      overview: 'नौवें भाव का चंद्रमा धर्म, गुरु और भाग्य से जुड़ा है, पर आज काम की गति धीमी रह सकती है।',
      career: 'काम में देरी हो सकती है, धैर्य रखें। सलाह लेने या आगे की योजना बनाने के लिए दिन अच्छा है।',
      love: 'पिता या बड़ों का मार्गदर्शन काम आएगा। साथ में पूजा या तीर्थ यात्रा की योजना बन सकती है।',
      health: 'हल्की थकान रह सकती है। ध्यान और प्राणायाम से मन शांत रहेगा।',
    },
    {
      overview: 'दसवें भाव में चंद्रमा कर्म और प्रतिष्ठा को बल देता है। आपके काम पर लोगों की नज़र रहेगी।',
      career: 'काम में पहचान मिलेगी। वरिष्ठों से बात करने, प्रेज़ेंटेशन या इंटरव्यू के लिए अनुकूल दिन है।',
      love: 'काम की व्यस्तता रहेगी, पर परिवार का साथ मिलेगा। शाम का समय अपनों को दें।',
      health: 'ऊर्जा अच्छी है, पर काम के दबाव में भोजन न छोड़ें।',
    },
    {
      overview: 'ग्यारहवें भाव का चंद्रमा लाभ और इच्छापूर्ति का सबसे शुभ गोचर माना जाता है।',
      career: 'आय, बिक्री और नेटवर्किंग से लाभ होगा। रुका हुआ पैसा मिल सकता है।',
      love: 'दोस्तों और बड़े भाई-बहनों के साथ खुशी के पल मिलेंगे। प्रेम संबंधों में मधुरता रहेगी।',
      health: 'मन प्रसन्न रहेगा और सेहत अच्छी रहेगी।',
    },
    {
      overview: 'बारहवें भाव का चंद्रमा खर्च और थकान बढ़ाता है। आज ऊर्जा बचाकर चलें।',
      career: 'अनावश्यक खर्च पर रोक लगाएं। विदेश, अस्पताल या दूर के कामों में व्यस्तता रह सकती है।',
      love: 'थोड़ा अकेलापन महसूस हो सकता है। उम्मीदें मन में रखने के बजाय अपनी बात साफ कहें।',
      health: 'नींद पूरी करें, आंखों और पैरों का ध्यान रखें। ध्यान और दान से मन हल्का होगा।',
    },
  ],
  jupiter: (house, ok) =>
    ok
      ? `गुरु आपकी चंद्र राशि से ${house} भाव में है — यह शुभ गोचर है, जो लंबी अवधि में सहयोग, मार्गदर्शन और अवसर देता है।`
      : `गुरु आपकी चंद्र राशि से ${house} भाव में है — इस गोचर में बड़े फैसलों से पहले बड़ों या अनुभवी लोगों की सलाह लें।`,
  saturn: (house, phase) => {
    switch (phase) {
      case 'sade-sati-1':
        return `शनि आपकी राशि से ${house} भाव में है — साढ़े साती का पहला चरण चल रहा है। खर्च और नींद पर नियंत्रण रखें।`;
      case 'sade-sati-2':
        return `शनि आपकी ही राशि में है — साढ़े साती का दूसरा (शिखर) चरण। ज़िम्मेदारियां बढ़ेंगी; धैर्य और अनुशासन सबसे बड़ा उपाय है।`;
      case 'sade-sati-3':
        return `शनि आपकी राशि से ${house} भाव में है — साढ़े साती का अंतिम चरण। धन और परिवार के मामलों में सावधानी रखें, राहत धीरे-धीरे आएगी।`;
      case 'dhaiya-4':
        return `शनि ${house} भाव में है — शनि की ढैय्या (कंटक शनि) चल रही है। घर और मन की शांति पर ध्यान दें।`;
      case 'dhaiya-8':
        return `शनि ${house} भाव में है — अष्टम शनि की ढैय्या। सेहत और अचानक खर्च के प्रति सतर्क रहें।`;
      case 'good':
        return `शनि ${house} भाव में शुभ है — मेहनत का पक्का फल मिलेगा और विरोधी कमज़ोर रहेंगे।`;
      default:
        return `शनि ${house} भाव में है — काम में अनुशासन और धैर्य बनाए रखें।`;
    }
  },
  chandrashtama: 'आज चंद्राष्टम है — नई शुरुआत, बड़े सौदे और विवाद से दूर रहें।',
  ingress: (time, sign, house) => `${time} बजे के बाद चंद्रमा ${sign} राशि में प्रवेश करेगा, जिसके बाद यह आपके ${house} भाव से फल देगा।`,
  labels: {
    date: 'तारीख',
    moonIn: (sign) => `आज चंद्रमा ${sign} राशि में`,
    overview: 'आज का दिन',
    career: 'करियर और धन',
    love: 'प्रेम और परिवार',
    health: 'स्वास्थ्य',
    transits: 'आज के गोचर',
    luckyNumber: 'शुभ अंक',
    luckyColor: 'शुभ रंग',
    lord: 'राशि स्वामी',
    score: 'आज का दिन',
    timings: 'आज के शुभ-अशुभ समय (दिल्ली)',
    rahuKaal: 'राहुकाल (टालें)',
    abhijit: 'अभिजित मुहूर्त (शुभ)',
    tithi: 'तिथि',
    nakshatra: 'नक्षत्र',
    vara: 'वार',
    about: (name) => `${name} राशि के बारे में`,
    element: 'तत्व',
    modality: 'स्वभाव',
    syllables: 'नामाक्षर',
    otherSigns: 'अन्य राशियों का राशिफल',
    readFull: 'पूरा राशिफल पढ़ें',
    allSigns: 'सभी राशियां',
    faq: 'अक्सर पूछे जाने वाले प्रश्न',
    method: 'यह राशिफल कैसे बनता है',
    findSign: 'अपनी चंद्र राशि नहीं पता? मुफ्त कुंडली बनाएं',
    timeNote: 'समय भारतीय मानक समय (IST) में, दिल्ली के सूर्योदय के अनुसार।',
  },
  method: [
    'हर सुबह दिल्ली के सूर्योदय पर चंद्रमा की निरयण (लाहिरी अयनांश) स्थिति निकाली जाती है। आपकी चंद्र राशि से चंद्रमा जितने भाव आगे है, उसी भाव का पारंपरिक गोचर फल दिया जाता है — पहले, तीसरे, छठे, सातवें, दसवें और ग्यारहवें भाव का चंद्रमा शुभ और चौथे, आठवें और बारहवें का कष्टकारी माना जाता है।',
    'यदि अगले सूर्योदय से पहले चंद्रमा राशि बदलता है, तो उसका समय भी बताया जाता है। गुरु और शनि धीमे ग्रह हैं, इसलिए उनका असर (साढ़े साती, ढैय्या, गुरु का शुभ गोचर) दिन के स्टार स्कोर में जोड़ा जाता है।',
    'यह सामान्य चंद्र राशि फल है। आपकी व्यक्तिगत कुंडली की दशा, योग और ग्रहबल इसे बदल सकते हैं, इसलिए बड़े फैसलों के लिए अपनी कुंडली देखें।',
  ],
  hubFaqs: [
    {
      question: 'राशिफल चंद्र राशि से देखें या सूर्य राशि से?',
      answer: 'वैदिक ज्योतिष में दैनिक राशिफल चंद्र राशि (जन्म के समय चंद्रमा की राशि) से देखा जाता है। अखबारों का पश्चिमी "सन साइन" राशिफल अलग पद्धति है। अपनी चंद्र राशि जानने के लिए जन्म तिथि, समय और स्थान से कुंडली बनाएं।',
    },
    {
      question: 'यह राशिफल रोज़ कब बदलता है?',
      answer: 'राशिफल हर दिन भारतीय समय के अनुसार नई तारीख पर बदलता है और दिल्ली के सूर्योदय की ग्रह स्थिति पर आधारित होता है। चंद्रमा लगभग सवा दो दिन एक राशि में रहता है, इसलिए दिन के बीच राशि बदलने पर उसका समय भी दिखाया जाता है।',
    },
    {
      question: 'चंद्राष्टम क्या होता है?',
      answer: 'जब गोचर का चंद्रमा आपकी जन्म राशि से आठवें भाव में होता है, उसे चंद्राष्टम कहते हैं। यह हर महीने लगभग ढाई दिन रहता है। इस दौरान नई शुरुआत, बड़े सौदे और विवाद से बचने की सलाह दी जाती है।',
    },
  ],
  signFaqs: ({ name, lord, number, color, syllables }) => [
    {
      question: `${name} राशि का स्वामी ग्रह कौन है?`,
      answer: `${name} राशि का स्वामी ${lord} है। इसी आधार पर ${name} राशि का शुभ अंक ${number} और शुभ रंग ${color} माना जाता है।`,
    },
    {
      question: `${name} राशि के नामाक्षर कौन से हैं?`,
      answer: `${name} राशि के नामाक्षर हैं: ${syllables}। ये अक्षर चंद्रमा के नक्षत्र चरण से आते हैं, इसलिए नाम के पहले अक्षर से बनी "नाम राशि" और जन्म की चंद्र राशि अलग भी हो सकती है।`,
    },
    {
      question: `आज का ${name} राशिफल कैसे निकाला गया है?`,
      answer: `आज दिल्ली के सूर्योदय पर चंद्रमा ${name} राशि से जिस भाव में है, उसका पारंपरिक चंद्र गोचर फल यहां दिया गया है। गुरु और शनि का ${name} राशि से गोचर (साढ़े साती और ढैय्या सहित) दिन के स्कोर में जोड़ा गया है।`,
    },
  ],
};

const en: RashifalCopy = {
  hub: {
    title: 'Rashifal Today (आज का राशिफल) — Daily Horoscope for All 12 Moon Signs',
    description:
      "Today's rashifal for Mesh to Meen, worked out from the real transits of the Moon, Jupiter and Saturn. Career, love, health, lucky number, Rahu Kaal and Abhijit Muhurta for every Moon sign.",
    h1: "Rashifal Today — Daily Horoscope by Moon Sign",
    intro: [
      "This rashifal is not drawn from random templates. Each morning we take the Moon's sidereal position at Delhi sunrise and count which house it occupies from every Moon sign (Chandra Rashi) — the basis of classical Chandra gochar readings.",
      "Jupiter and Saturn are checked too, so Sade Sati, Dhaiya and favourable Jupiter transits shape each day's rating. Pick your Moon sign below to read the full rashifal.",
    ],
  },
  sign: {
    title: (_name, latin) => `${latin} Rashifal Today — Daily Horoscope for ${latin} Moon Sign`,
    description: (_name, latin) =>
      `Today's ${latin} rashifal from the real Moon, Jupiter and Saturn transits: career, love, health, lucky number and colour, Rahu Kaal, plus ${latin} name syllables and ruling planet.`,
    h1: (name) => `${name} Rashifal Today`,
  },
  names: LATIN,
  latin: LATIN,
  ordinal: (n) => EN_ORDINALS[n - 1],
  lords: { Sun: 'the Sun', Moon: 'the Moon', Mars: 'Mars', Mercury: 'Mercury', Jupiter: 'Jupiter', Venus: 'Venus', Saturn: 'Saturn' },
  colors: { Sun: 'saffron', Moon: 'white', Mars: 'red', Mercury: 'green', Jupiter: 'yellow', Venus: 'white / light pink', Saturn: 'blue' },
  elements: ['Fire', 'Earth', 'Air', 'Water'],
  modalities: ['Movable', 'Fixed', 'Dual'],
  houses: [
    {
      overview: 'The Moon is transiting your own sign. Your mood lifts and confidence grows — a good day to speak up for what you want.',
      career: 'Favourable for fresh starts, proposals and important meetings. People will listen closely to what you say.',
      love: 'Good time with family and your partner. Feelings run strong, so try not to take small remarks to heart.',
      health: 'Energy is good. Eat on time and avoid comfort-eating when emotions run high.',
    },
    {
      overview: 'The Moon is in your 2nd house of money and speech. Watch both your spending and your words today.',
      career: 'Think money decisions through. Better to postpone lending or large purchases today.',
      love: 'Talking things out with family helps, but avoid sharp words — one sentence can sour the whole day.',
      health: 'Take care of your throat, teeth and eyes. Simple home food suits you.',
    },
    {
      overview: 'The Moon in your 3rd house of effort boosts courage and initiative. Push stalled work forward.',
      career: 'Short trips, calls, writing and marketing go well. Start the task you have been putting off.',
      love: 'Siblings and friends are supportive. A message or quick meet-up brings warmth to a relationship.',
      health: 'You feel active. A good day to start exercising or a morning walk.',
    },
    {
      overview: 'The Moon in your 4th house can bring restlessness or worries about home. Move at a slower pace today.',
      career: 'Focus may wander. Postpone big decisions and finish pending work instead.',
      love: 'Be patient with your mother and people at home. Do not reopen old arguments.',
      health: 'Look after your sleep and chest. Make time to rest in the evening.',
    },
    {
      overview: 'The Moon in your 5th house stirs emotions and creativity, though the mind may feel restless.',
      career: 'Study and creative work go well, but avoid speculation or risky investments today.',
      love: 'Romance feels more emotional. A worry about children may come up that a calm talk resolves.',
      health: 'Mind your stomach and digestion; skip very sweet or fried food.',
    },
    {
      overview: 'The Moon in your 6th house helps you beat competition and obstacles. Effort pays off directly.',
      career: 'Rivals lose ground. A good day to clear backlogs, legal matters or office friction.',
      love: 'Be practical in relationships. Helping out brings people closer.',
      health: 'Health improves. Fine for starting treatment or a new routine.',
    },
    {
      overview: 'The Moon in your 7th house favours partnerships and married life. Social contact increases.',
      career: 'Agreements, meetings and joint ventures succeed. Conversations with clients go well.',
      love: 'Sweet time with your spouse. Singles may receive a good proposal or match.',
      health: 'Health is generally fine. Limit eating out.',
    },
    {
      overview: 'The Moon is in your 8th house (Chandrashtama). You may feel sensitive and meet obstacles at work.',
      career: 'Postpone new ventures, big investments or signing key papers. Stick to routine tasks.',
      love: 'Misunderstandings arise quickly. Do not react in the heat of the moment.',
      health: 'Fatigue or minor illness is possible. Drive carefully and rest well.',
    },
    {
      overview: 'The Moon in your 9th house relates to dharma, teachers and fortune, though work may move slowly.',
      career: 'Expect delays; stay patient. Good for seeking advice or planning ahead.',
      love: "Guidance from your father or elders helps. Plans for worship or a pilgrimage together may form.",
      health: 'Mild tiredness is possible. Meditation and pranayama calm the mind.',
    },
    {
      overview: 'The Moon in your 10th house strengthens career and reputation. Your work gets noticed.',
      career: 'Recognition at work. Favourable for talking to seniors, presentations or interviews.',
      love: 'Work keeps you busy, but family is supportive. Give your evening to loved ones.',
      health: 'Energy is good, but do not skip meals under work pressure.',
    },
    {
      overview: 'The Moon in your 11th house is traditionally the most auspicious transit — gains and wishes fulfilled.',
      career: 'Income, sales and networking bring gains. Money that was stuck may come through.',
      love: 'Happy moments with friends and elder siblings. Romance feels sweet.',
      health: 'Cheerful mood and good health.',
    },
    {
      overview: 'The Moon in your 12th house raises expenses and fatigue. Conserve your energy today.',
      career: 'Curb unnecessary spending. Work involving travel abroad, hospitals or distant places may keep you busy.',
      love: 'You may feel a little lonely. Say what you need clearly instead of expecting others to guess.',
      health: 'Get full sleep; look after your eyes and feet. Meditation and charity lighten the mind.',
    },
  ],
  jupiter: (house, ok) =>
    ok
      ? `Jupiter is in the ${house} house from your Moon sign — a favourable transit that brings support, guidance and openings over the longer term.`
      : `Jupiter is in the ${house} house from your Moon sign — during this transit, consult elders or experienced people before big decisions.`,
  saturn: (house, phase) => {
    switch (phase) {
      case 'sade-sati-1':
        return `Saturn is in the ${house} house from your sign — the first phase of Sade Sati. Keep spending and sleep in check.`;
      case 'sade-sati-2':
        return 'Saturn is in your own sign — the second (peak) phase of Sade Sati. Responsibilities grow; patience and discipline are the best remedy.';
      case 'sade-sati-3':
        return `Saturn is in the ${house} house from your sign — the final phase of Sade Sati. Be careful with money and family matters; relief comes gradually.`;
      case 'dhaiya-4':
        return `Saturn is in the ${house} house — Shani Dhaiya (Kantak Shani). Look after peace at home and of mind.`;
      case 'dhaiya-8':
        return `Saturn is in the ${house} house — Ashtama Shani Dhaiya. Stay alert to health and sudden expenses.`;
      case 'good':
        return `Saturn is favourable in the ${house} house — hard work is rewarded and rivals stay weak.`;
      default:
        return `Saturn is in the ${house} house — keep discipline and patience at work.`;
    }
  },
  chandrashtama: 'Chandrashtama today — avoid new beginnings, big deals and arguments.',
  ingress: (time, sign, house) => `After ${time}, the Moon enters ${sign}, and from then on it acts from your ${house} house.`,
  labels: {
    date: 'Date',
    moonIn: (sign) => `Moon in ${sign} today`,
    overview: 'Today',
    career: 'Career & money',
    love: 'Love & family',
    health: 'Health',
    transits: "Today's transits",
    luckyNumber: 'Lucky number',
    luckyColor: 'Lucky colour',
    lord: 'Ruling planet',
    score: 'Day rating',
    timings: "Today's timings (Delhi)",
    rahuKaal: 'Rahu Kaal (avoid)',
    abhijit: 'Abhijit Muhurta (auspicious)',
    tithi: 'Tithi',
    nakshatra: 'Nakshatra',
    vara: 'Weekday',
    about: (name) => `About ${name} rashi`,
    element: 'Element',
    modality: 'Nature',
    syllables: 'Name syllables (नामाक्षर)',
    otherSigns: 'Rashifal for other signs',
    readFull: 'Read full rashifal',
    allSigns: 'All signs',
    faq: 'Frequently asked questions',
    method: 'How this rashifal is calculated',
    findSign: "Don't know your Moon sign? Generate a free Kundli",
    timeNote: 'Times in Indian Standard Time (IST), based on Delhi sunrise.',
  },
  method: [
    "Every morning we compute the Moon's sidereal (Lahiri ayanamsa) position at Delhi sunrise. The house it occupies counted from your Moon sign gives the classical transit result — the Moon in the 1st, 3rd, 6th, 7th, 10th and 11th is considered favourable, and in the 4th, 8th and 12th troublesome.",
    'If the Moon changes sign before the next sunrise, the time is shown. Jupiter and Saturn move slowly, so their influence (Sade Sati, Dhaiya, favourable Jupiter) feeds into the day rating.',
    'This is a general Moon-sign reading. The dashas, yogas and planetary strengths in your own birth chart can override it, so check your Kundli before major decisions.',
  ],
  hubFaqs: [
    {
      question: 'Should I read rashifal by Moon sign or Sun sign?',
      answer: 'Vedic daily rashifal is read from your Moon sign (the sign the Moon occupied at birth). Newspaper "Sun sign" horoscopes follow a different, Western system. To find your Moon sign, generate a Kundli from your birth date, time and place.',
    },
    {
      question: 'When does the rashifal change each day?',
      answer: 'It updates with the new date in Indian Standard Time and is based on planetary positions at Delhi sunrise. The Moon spends about two and a quarter days in each sign, so if it changes sign during the day, the time is shown.',
    },
    {
      question: 'What is Chandrashtama?',
      answer: 'Chandrashtama is when the transiting Moon is in the 8th house from your birth Moon sign. It lasts about two and a half days each month, and tradition advises avoiding new beginnings, big deals and arguments during it.',
    },
  ],
  signFaqs: ({ name, lord, number, color, syllables }) => [
    {
      question: `Which planet rules ${name} rashi?`,
      answer: `${name} rashi is ruled by ${lord}. On that basis its lucky number is ${number} and its lucky colour is ${color}.`,
    },
    {
      question: `What are the name syllables of ${name} rashi?`,
      answer: `The name syllables (namakshar) of ${name} rashi are ${syllables}. They come from the nakshatra padas of the Moon, so a "name sign" based on the first letter of your name can differ from your birth Moon sign.`,
    },
    {
      question: `How is today's ${name} rashifal calculated?`,
      answer: `We take the house the Moon occupies from ${name} at Delhi sunrise today and give its classical Chandra gochar result. Jupiter's and Saturn's transits from ${name} (including Sade Sati and Dhaiya) feed into the day rating.`,
    },
  ],
};

export const RASHIFAL_COPY: Record<RashifalLocale, RashifalCopy> = { hi, en };
