/** Deep encyclopedia layers for all 27 nakshatra pages (deity, pada, remedies, FAQs). */

export interface NakshatraDeep {
  deityMyth: string;
  padaGuide: string;
  remedies: string[];
  faqs: { q: string; a: string }[];
}

export const NAKSHATRA_DEEP: Record<string, NakshatraDeep> = {
  'ashwini': {
    deityMyth: 'Ashwini is watched by Ashwini Kumaras. Myth and ritual around this deity shape the mansion\'s temperament: healing, speed, pioneering starts. The classical symbol (horse head) is not decoration — it is the working metaphor for how Moon-born natives of Ashwini move through desire, duty, and release. Vimshottari starts from Ketu for a Ashwini Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Ashwini appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Aries.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Ashwini\'s healing, speed, pioneering starts expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Ashwini Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Ashwini Kumaras with a simple weekly offering aligned to Ashwini\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Ashwini Kumaras or the Vimshottari lord Ketu after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Ashwini\'s classical electional nature when starting work that needs healing.',
      'Donate or serve in a way that mirrors the symbol (horse head) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Ketu dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Ashwini nakshatra unique?', a: 'Ashwini pairs the deity Ashwini Kumaras with the symbol of horse head, emphasising healing, speed, pioneering starts. The Moon\'s pada and the opening Ketu dasha personalise that archetype.' },
      { q: 'Which careers suit a Ashwini Moon?', a: 'Fields that reward healing tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Ashwini differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Ashwini?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Ketu years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'bharani': {
    deityMyth: 'Bharani is watched by Yama. Myth and ritual around this deity shape the mansion\'s temperament: creation, restraint, moral consequence. The classical symbol (yoni) is not decoration — it is the working metaphor for how Moon-born natives of Bharani move through desire, duty, and release. Vimshottari starts from Venus for a Bharani Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Bharani appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Aries.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Bharani\'s creation, restraint, moral consequence expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Bharani Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Yama with a simple weekly offering aligned to Bharani\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Yama or the Vimshottari lord Venus after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Bharani\'s classical electional nature when starting work that needs creation.',
      'Donate or serve in a way that mirrors the symbol (yoni) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Venus dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Bharani nakshatra unique?', a: 'Bharani pairs the deity Yama with the symbol of yoni, emphasising creation, restraint, moral consequence. The Moon\'s pada and the opening Venus dasha personalise that archetype.' },
      { q: 'Which careers suit a Bharani Moon?', a: 'Fields that reward creation tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Bharani differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Bharani?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Venus years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'krittika': {
    deityMyth: 'Krittika is watched by Agni. Myth and ritual around this deity shape the mansion\'s temperament: cutting truth, purification, courage. The classical symbol (razor/flame) is not decoration — it is the working metaphor for how Moon-born natives of Krittika move through desire, duty, and release. Vimshottari starts from Sun for a Krittika Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Krittika appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Aries/Taurus.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Krittika\'s cutting truth, purification, courage expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Krittika Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Agni with a simple weekly offering aligned to Krittika\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Agni or the Vimshottari lord Sun after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Krittika\'s classical electional nature when starting work that needs cutting truth.',
      'Donate or serve in a way that mirrors the symbol (razor/flame) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Sun dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Krittika nakshatra unique?', a: 'Krittika pairs the deity Agni with the symbol of razor/flame, emphasising cutting truth, purification, courage. The Moon\'s pada and the opening Sun dasha personalise that archetype.' },
      { q: 'Which careers suit a Krittika Moon?', a: 'Fields that reward cutting truth tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Krittika differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Krittika?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Sun years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'rohini': {
    deityMyth: 'Rohini is watched by Brahma. Myth and ritual around this deity shape the mansion\'s temperament: growth, beauty, fertile stability. The classical symbol (ox cart) is not decoration — it is the working metaphor for how Moon-born natives of Rohini move through desire, duty, and release. Vimshottari starts from Moon for a Rohini Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Rohini appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Taurus.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Rohini\'s growth, beauty, fertile stability expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Rohini Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Brahma with a simple weekly offering aligned to Rohini\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Brahma or the Vimshottari lord Moon after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Rohini\'s classical electional nature when starting work that needs growth.',
      'Donate or serve in a way that mirrors the symbol (ox cart) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Moon dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Rohini nakshatra unique?', a: 'Rohini pairs the deity Brahma with the symbol of ox cart, emphasising growth, beauty, fertile stability. The Moon\'s pada and the opening Moon dasha personalise that archetype.' },
      { q: 'Which careers suit a Rohini Moon?', a: 'Fields that reward growth tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Rohini differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Rohini?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Moon years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'mrigashira': {
    deityMyth: 'Mrigashira is watched by Soma. Myth and ritual around this deity shape the mansion\'s temperament: seeking, gentle curiosity, soft pursuit. The classical symbol (deer head) is not decoration — it is the working metaphor for how Moon-born natives of Mrigashira move through desire, duty, and release. Vimshottari starts from Mars for a Mrigashira Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Mrigashira appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Taurus/Gemini.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Mrigashira\'s seeking, gentle curiosity, soft pursuit expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Mrigashira Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Soma with a simple weekly offering aligned to Mrigashira\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Soma or the Vimshottari lord Mars after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Mrigashira\'s classical electional nature when starting work that needs seeking.',
      'Donate or serve in a way that mirrors the symbol (deer head) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Mars dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Mrigashira nakshatra unique?', a: 'Mrigashira pairs the deity Soma with the symbol of deer head, emphasising seeking, gentle curiosity, soft pursuit. The Moon\'s pada and the opening Mars dasha personalise that archetype.' },
      { q: 'Which careers suit a Mrigashira Moon?', a: 'Fields that reward seeking tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Mrigashira differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Mrigashira?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Mars years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'ardra': {
    deityMyth: 'Ardra is watched by Rudra. Myth and ritual around this deity shape the mansion\'s temperament: storm, renewal, sharp intellect. The classical symbol (teardrop) is not decoration — it is the working metaphor for how Moon-born natives of Ardra move through desire, duty, and release. Vimshottari starts from Rahu for a Ardra Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Ardra appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Gemini.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Ardra\'s storm, renewal, sharp intellect expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Ardra Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Rudra with a simple weekly offering aligned to Ardra\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Rudra or the Vimshottari lord Rahu after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Ardra\'s classical electional nature when starting work that needs storm.',
      'Donate or serve in a way that mirrors the symbol (teardrop) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Rahu dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Ardra nakshatra unique?', a: 'Ardra pairs the deity Rudra with the symbol of teardrop, emphasising storm, renewal, sharp intellect. The Moon\'s pada and the opening Rahu dasha personalise that archetype.' },
      { q: 'Which careers suit a Ardra Moon?', a: 'Fields that reward storm tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Ardra differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Ardra?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Rahu years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'punarvasu': {
    deityMyth: 'Punarvasu is watched by Aditi. Myth and ritual around this deity shape the mansion\'s temperament: return, renewal, optimistic restoration. The classical symbol (quiver of arrows) is not decoration — it is the working metaphor for how Moon-born natives of Punarvasu move through desire, duty, and release. Vimshottari starts from Jupiter for a Punarvasu Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Punarvasu appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Gemini/Cancer.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Punarvasu\'s return, renewal, optimistic restoration expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Punarvasu Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Aditi with a simple weekly offering aligned to Punarvasu\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Aditi or the Vimshottari lord Jupiter after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Punarvasu\'s classical electional nature when starting work that needs return.',
      'Donate or serve in a way that mirrors the symbol (quiver of arrows) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Jupiter dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Punarvasu nakshatra unique?', a: 'Punarvasu pairs the deity Aditi with the symbol of quiver of arrows, emphasising return, renewal, optimistic restoration. The Moon\'s pada and the opening Jupiter dasha personalise that archetype.' },
      { q: 'Which careers suit a Punarvasu Moon?', a: 'Fields that reward return tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Punarvasu differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Punarvasu?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Jupiter years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'pushya': {
    deityMyth: 'Pushya is watched by Brihaspati. Myth and ritual around this deity shape the mansion\'s temperament: nourishment, dharma, protective wisdom. The classical symbol (cow udder/lotus) is not decoration — it is the working metaphor for how Moon-born natives of Pushya move through desire, duty, and release. Vimshottari starts from Saturn for a Pushya Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Pushya appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Cancer.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Pushya\'s nourishment, dharma, protective wisdom expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Pushya Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Brihaspati with a simple weekly offering aligned to Pushya\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Brihaspati or the Vimshottari lord Saturn after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Pushya\'s classical electional nature when starting work that needs nourishment.',
      'Donate or serve in a way that mirrors the symbol (cow udder/lotus) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Saturn dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Pushya nakshatra unique?', a: 'Pushya pairs the deity Brihaspati with the symbol of cow udder/lotus, emphasising nourishment, dharma, protective wisdom. The Moon\'s pada and the opening Saturn dasha personalise that archetype.' },
      { q: 'Which careers suit a Pushya Moon?', a: 'Fields that reward nourishment tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Pushya differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Pushya?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Saturn years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'ashlesha': {
    deityMyth: 'Ashlesha is watched by Nagas. Myth and ritual around this deity shape the mansion\'s temperament: insight, secrecy, penetrating intellect. The classical symbol (coiled serpent) is not decoration — it is the working metaphor for how Moon-born natives of Ashlesha move through desire, duty, and release. Vimshottari starts from Mercury for a Ashlesha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Ashlesha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Cancer.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Ashlesha\'s insight, secrecy, penetrating intellect expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Ashlesha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Nagas with a simple weekly offering aligned to Ashlesha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Nagas or the Vimshottari lord Mercury after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Ashlesha\'s classical electional nature when starting work that needs insight.',
      'Donate or serve in a way that mirrors the symbol (coiled serpent) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Mercury dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Ashlesha nakshatra unique?', a: 'Ashlesha pairs the deity Nagas with the symbol of coiled serpent, emphasising insight, secrecy, penetrating intellect. The Moon\'s pada and the opening Mercury dasha personalise that archetype.' },
      { q: 'Which careers suit a Ashlesha Moon?', a: 'Fields that reward insight tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Ashlesha differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Ashlesha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Mercury years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'magha': {
    deityMyth: 'Magha is watched by Pitris. Myth and ritual around this deity shape the mansion\'s temperament: ancestry, authority, royal bearing. The classical symbol (royal throne) is not decoration — it is the working metaphor for how Moon-born natives of Magha move through desire, duty, and release. Vimshottari starts from Ketu for a Magha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Magha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Leo.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Magha\'s ancestry, authority, royal bearing expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Magha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Pitris with a simple weekly offering aligned to Magha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Pitris or the Vimshottari lord Ketu after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Magha\'s classical electional nature when starting work that needs ancestry.',
      'Donate or serve in a way that mirrors the symbol (royal throne) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Ketu dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Magha nakshatra unique?', a: 'Magha pairs the deity Pitris with the symbol of royal throne, emphasising ancestry, authority, royal bearing. The Moon\'s pada and the opening Ketu dasha personalise that archetype.' },
      { q: 'Which careers suit a Magha Moon?', a: 'Fields that reward ancestry tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Magha differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Magha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Ketu years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'purva-phalguni': {
    deityMyth: 'Purva Phalguni is watched by Bhaga. Myth and ritual around this deity shape the mansion\'s temperament: delight, creativity, celebration. The classical symbol (front of bed) is not decoration — it is the working metaphor for how Moon-born natives of Purva Phalguni move through desire, duty, and release. Vimshottari starts from Venus for a Purva Phalguni Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Purva Phalguni appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Leo.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Purva Phalguni\'s delight, creativity, celebration expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Purva Phalguni Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Bhaga with a simple weekly offering aligned to Purva Phalguni\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Bhaga or the Vimshottari lord Venus after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Purva Phalguni\'s classical electional nature when starting work that needs delight.',
      'Donate or serve in a way that mirrors the symbol (front of bed) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Venus dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Purva Phalguni nakshatra unique?', a: 'Purva Phalguni pairs the deity Bhaga with the symbol of front of bed, emphasising delight, creativity, celebration. The Moon\'s pada and the opening Venus dasha personalise that archetype.' },
      { q: 'Which careers suit a Purva Phalguni Moon?', a: 'Fields that reward delight tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Purva Phalguni differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Purva Phalguni?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Venus years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'uttara-phalguni': {
    deityMyth: 'Uttara Phalguni is watched by Aryaman. Myth and ritual around this deity shape the mansion\'s temperament: patronage, contracts, loyal partnership. The classical symbol (back of bed) is not decoration — it is the working metaphor for how Moon-born natives of Uttara Phalguni move through desire, duty, and release. Vimshottari starts from Sun for a Uttara Phalguni Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Uttara Phalguni appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Leo/Virgo.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Uttara Phalguni\'s patronage, contracts, loyal partnership expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Uttara Phalguni Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Aryaman with a simple weekly offering aligned to Uttara Phalguni\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Aryaman or the Vimshottari lord Sun after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Uttara Phalguni\'s classical electional nature when starting work that needs patronage.',
      'Donate or serve in a way that mirrors the symbol (back of bed) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Sun dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Uttara Phalguni nakshatra unique?', a: 'Uttara Phalguni pairs the deity Aryaman with the symbol of back of bed, emphasising patronage, contracts, loyal partnership. The Moon\'s pada and the opening Sun dasha personalise that archetype.' },
      { q: 'Which careers suit a Uttara Phalguni Moon?', a: 'Fields that reward patronage tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Uttara Phalguni differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Uttara Phalguni?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Sun years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'hasta': {
    deityMyth: 'Hasta is watched by Savitar. Myth and ritual around this deity shape the mansion\'s temperament: skillful hands, craft, clever solutions. The classical symbol (open hand) is not decoration — it is the working metaphor for how Moon-born natives of Hasta move through desire, duty, and release. Vimshottari starts from Moon for a Hasta Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Hasta appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Virgo.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Hasta\'s skillful hands, craft, clever solutions expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Hasta Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Savitar with a simple weekly offering aligned to Hasta\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Savitar or the Vimshottari lord Moon after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Hasta\'s classical electional nature when starting work that needs skillful hands.',
      'Donate or serve in a way that mirrors the symbol (open hand) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Moon dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Hasta nakshatra unique?', a: 'Hasta pairs the deity Savitar with the symbol of open hand, emphasising skillful hands, craft, clever solutions. The Moon\'s pada and the opening Moon dasha personalise that archetype.' },
      { q: 'Which careers suit a Hasta Moon?', a: 'Fields that reward skillful hands tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Hasta differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Hasta?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Moon years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'chitra': {
    deityMyth: 'Chitra is watched by Tvashtar. Myth and ritual around this deity shape the mansion\'s temperament: design, brilliance, crafted beauty. The classical symbol (bright jewel) is not decoration — it is the working metaphor for how Moon-born natives of Chitra move through desire, duty, and release. Vimshottari starts from Mars for a Chitra Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Chitra appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Virgo/Libra.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Chitra\'s design, brilliance, crafted beauty expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Chitra Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Tvashtar with a simple weekly offering aligned to Chitra\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Tvashtar or the Vimshottari lord Mars after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Chitra\'s classical electional nature when starting work that needs design.',
      'Donate or serve in a way that mirrors the symbol (bright jewel) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Mars dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Chitra nakshatra unique?', a: 'Chitra pairs the deity Tvashtar with the symbol of bright jewel, emphasising design, brilliance, crafted beauty. The Moon\'s pada and the opening Mars dasha personalise that archetype.' },
      { q: 'Which careers suit a Chitra Moon?', a: 'Fields that reward design tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Chitra differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Chitra?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Mars years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'swati': {
    deityMyth: 'Swati is watched by Vayu. Myth and ritual around this deity shape the mansion\'s temperament: independence, trade winds, flexible growth. The classical symbol (swaying plant) is not decoration — it is the working metaphor for how Moon-born natives of Swati move through desire, duty, and release. Vimshottari starts from Rahu for a Swati Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Swati appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Libra.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Swati\'s independence, trade winds, flexible growth expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Swati Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Vayu with a simple weekly offering aligned to Swati\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Vayu or the Vimshottari lord Rahu after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Swati\'s classical electional nature when starting work that needs independence.',
      'Donate or serve in a way that mirrors the symbol (swaying plant) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Rahu dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Swati nakshatra unique?', a: 'Swati pairs the deity Vayu with the symbol of swaying plant, emphasising independence, trade winds, flexible growth. The Moon\'s pada and the opening Rahu dasha personalise that archetype.' },
      { q: 'Which careers suit a Swati Moon?', a: 'Fields that reward independence tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Swati differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Swati?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Rahu years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'vishakha': {
    deityMyth: 'Vishakha is watched by Indra-Agni. Myth and ritual around this deity shape the mansion\'s temperament: ambition, focused victory, dual drive. The classical symbol (triumphal arch) is not decoration — it is the working metaphor for how Moon-born natives of Vishakha move through desire, duty, and release. Vimshottari starts from Jupiter for a Vishakha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Vishakha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Libra/Scorpio.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Vishakha\'s ambition, focused victory, dual drive expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Vishakha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Indra-Agni with a simple weekly offering aligned to Vishakha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Indra-Agni or the Vimshottari lord Jupiter after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Vishakha\'s classical electional nature when starting work that needs ambition.',
      'Donate or serve in a way that mirrors the symbol (triumphal arch) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Jupiter dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Vishakha nakshatra unique?', a: 'Vishakha pairs the deity Indra-Agni with the symbol of triumphal arch, emphasising ambition, focused victory, dual drive. The Moon\'s pada and the opening Jupiter dasha personalise that archetype.' },
      { q: 'Which careers suit a Vishakha Moon?', a: 'Fields that reward ambition tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Vishakha differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Vishakha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Jupiter years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'anuradha': {
    deityMyth: 'Anuradha is watched by Mitra. Myth and ritual around this deity shape the mansion\'s temperament: friendship, devotion, organised success. The classical symbol (lotus) is not decoration — it is the working metaphor for how Moon-born natives of Anuradha move through desire, duty, and release. Vimshottari starts from Saturn for a Anuradha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Anuradha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Scorpio.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Anuradha\'s friendship, devotion, organised success expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Anuradha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Mitra with a simple weekly offering aligned to Anuradha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Mitra or the Vimshottari lord Saturn after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Anuradha\'s classical electional nature when starting work that needs friendship.',
      'Donate or serve in a way that mirrors the symbol (lotus) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Saturn dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Anuradha nakshatra unique?', a: 'Anuradha pairs the deity Mitra with the symbol of lotus, emphasising friendship, devotion, organised success. The Moon\'s pada and the opening Saturn dasha personalise that archetype.' },
      { q: 'Which careers suit a Anuradha Moon?', a: 'Fields that reward friendship tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Anuradha differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Anuradha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Saturn years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'jyeshtha': {
    deityMyth: 'Jyeshtha is watched by Indra. Myth and ritual around this deity shape the mansion\'s temperament: seniority, protection, responsible power. The classical symbol (earring/umbrella) is not decoration — it is the working metaphor for how Moon-born natives of Jyeshtha move through desire, duty, and release. Vimshottari starts from Mercury for a Jyeshtha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Jyeshtha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Scorpio.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Jyeshtha\'s seniority, protection, responsible power expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Jyeshtha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Indra with a simple weekly offering aligned to Jyeshtha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Indra or the Vimshottari lord Mercury after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Jyeshtha\'s classical electional nature when starting work that needs seniority.',
      'Donate or serve in a way that mirrors the symbol (earring/umbrella) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Mercury dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Jyeshtha nakshatra unique?', a: 'Jyeshtha pairs the deity Indra with the symbol of earring/umbrella, emphasising seniority, protection, responsible power. The Moon\'s pada and the opening Mercury dasha personalise that archetype.' },
      { q: 'Which careers suit a Jyeshtha Moon?', a: 'Fields that reward seniority tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Jyeshtha differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Jyeshtha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Mercury years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'mula': {
    deityMyth: 'Mula is watched by Nirrti. Myth and ritual around this deity shape the mansion\'s temperament: root investigation, dissolution, radical truth. The classical symbol (tied roots) is not decoration — it is the working metaphor for how Moon-born natives of Mula move through desire, duty, and release. Vimshottari starts from Ketu for a Mula Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Mula appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Sagittarius.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Mula\'s root investigation, dissolution, radical truth expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Mula Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Nirrti with a simple weekly offering aligned to Mula\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Nirrti or the Vimshottari lord Ketu after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Mula\'s classical electional nature when starting work that needs root investigation.',
      'Donate or serve in a way that mirrors the symbol (tied roots) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Ketu dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Mula nakshatra unique?', a: 'Mula pairs the deity Nirrti with the symbol of tied roots, emphasising root investigation, dissolution, radical truth. The Moon\'s pada and the opening Ketu dasha personalise that archetype.' },
      { q: 'Which careers suit a Mula Moon?', a: 'Fields that reward root investigation tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Mula differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Mula?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Ketu years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'purva-ashadha': {
    deityMyth: 'Purva Ashadha is watched by Apas. Myth and ritual around this deity shape the mansion\'s temperament: invincible pride, purifying waters, early victory. The classical symbol (elephant tusk) is not decoration — it is the working metaphor for how Moon-born natives of Purva Ashadha move through desire, duty, and release. Vimshottari starts from Venus for a Purva Ashadha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Purva Ashadha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Sagittarius.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Purva Ashadha\'s invincible pride, purifying waters, early victory expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Purva Ashadha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Apas with a simple weekly offering aligned to Purva Ashadha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Apas or the Vimshottari lord Venus after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Purva Ashadha\'s classical electional nature when starting work that needs invincible pride.',
      'Donate or serve in a way that mirrors the symbol (elephant tusk) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Venus dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Purva Ashadha nakshatra unique?', a: 'Purva Ashadha pairs the deity Apas with the symbol of elephant tusk, emphasising invincible pride, purifying waters, early victory. The Moon\'s pada and the opening Venus dasha personalise that archetype.' },
      { q: 'Which careers suit a Purva Ashadha Moon?', a: 'Fields that reward invincible pride tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Purva Ashadha differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Purva Ashadha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Venus years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'uttara-ashadha': {
    deityMyth: 'Uttara Ashadha is watched by Vishwedevas. Myth and ritual around this deity shape the mansion\'s temperament: lasting victory, universal allies, patient triumph. The classical symbol (elephant tusk/small bed) is not decoration — it is the working metaphor for how Moon-born natives of Uttara Ashadha move through desire, duty, and release. Vimshottari starts from Sun for a Uttara Ashadha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Uttara Ashadha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Sagittarius/Capricorn.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Uttara Ashadha\'s lasting victory, universal allies, patient triumph expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Uttara Ashadha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Vishwedevas with a simple weekly offering aligned to Uttara Ashadha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Vishwedevas or the Vimshottari lord Sun after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Uttara Ashadha\'s classical electional nature when starting work that needs lasting victory.',
      'Donate or serve in a way that mirrors the symbol (elephant tusk/small bed) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Sun dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Uttara Ashadha nakshatra unique?', a: 'Uttara Ashadha pairs the deity Vishwedevas with the symbol of elephant tusk/small bed, emphasising lasting victory, universal allies, patient triumph. The Moon\'s pada and the opening Sun dasha personalise that archetype.' },
      { q: 'Which careers suit a Uttara Ashadha Moon?', a: 'Fields that reward lasting victory tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Uttara Ashadha differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Uttara Ashadha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Sun years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'shravana': {
    deityMyth: 'Shravana is watched by Vishnu. Myth and ritual around this deity shape the mansion\'s temperament: listening, learning, orderly preservation. The classical symbol (three footprints/ear) is not decoration — it is the working metaphor for how Moon-born natives of Shravana move through desire, duty, and release. Vimshottari starts from Moon for a Shravana Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Shravana appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Capricorn.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Shravana\'s listening, learning, orderly preservation expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Shravana Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Vishnu with a simple weekly offering aligned to Shravana\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Vishnu or the Vimshottari lord Moon after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Shravana\'s classical electional nature when starting work that needs listening.',
      'Donate or serve in a way that mirrors the symbol (three footprints/ear) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Moon dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Shravana nakshatra unique?', a: 'Shravana pairs the deity Vishnu with the symbol of three footprints/ear, emphasising listening, learning, orderly preservation. The Moon\'s pada and the opening Moon dasha personalise that archetype.' },
      { q: 'Which careers suit a Shravana Moon?', a: 'Fields that reward listening tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Shravana differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Shravana?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Moon years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'dhanishta': {
    deityMyth: 'Dhanishta is watched by Vasus. Myth and ritual around this deity shape the mansion\'s temperament: rhythm, wealth through groups, musical timing. The classical symbol (drum/flute) is not decoration — it is the working metaphor for how Moon-born natives of Dhanishta move through desire, duty, and release. Vimshottari starts from Mars for a Dhanishta Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Dhanishta appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Capricorn/Aquarius.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Dhanishta\'s rhythm, wealth through groups, musical timing expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Dhanishta Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Vasus with a simple weekly offering aligned to Dhanishta\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Vasus or the Vimshottari lord Mars after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Dhanishta\'s classical electional nature when starting work that needs rhythm.',
      'Donate or serve in a way that mirrors the symbol (drum/flute) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Mars dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Dhanishta nakshatra unique?', a: 'Dhanishta pairs the deity Vasus with the symbol of drum/flute, emphasising rhythm, wealth through groups, musical timing. The Moon\'s pada and the opening Mars dasha personalise that archetype.' },
      { q: 'Which careers suit a Dhanishta Moon?', a: 'Fields that reward rhythm tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Dhanishta differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Dhanishta?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Mars years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'shatabhisha': {
    deityMyth: 'Shatabhisha is watched by Varuna. Myth and ritual around this deity shape the mansion\'s temperament: healing mysteries, solitude, cosmic law. The classical symbol (empty circle/100 stars) is not decoration — it is the working metaphor for how Moon-born natives of Shatabhisha move through desire, duty, and release. Vimshottari starts from Rahu for a Shatabhisha Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Shatabhisha appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Aquarius.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Shatabhisha\'s healing mysteries, solitude, cosmic law expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Shatabhisha Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Varuna with a simple weekly offering aligned to Shatabhisha\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Varuna or the Vimshottari lord Rahu after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Shatabhisha\'s classical electional nature when starting work that needs healing mysteries.',
      'Donate or serve in a way that mirrors the symbol (empty circle/100 stars) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Rahu dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Shatabhisha nakshatra unique?', a: 'Shatabhisha pairs the deity Varuna with the symbol of empty circle/100 stars, emphasising healing mysteries, solitude, cosmic law. The Moon\'s pada and the opening Rahu dasha personalise that archetype.' },
      { q: 'Which careers suit a Shatabhisha Moon?', a: 'Fields that reward healing mysteries tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Shatabhisha differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Shatabhisha?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Rahu years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'purva-bhadrapada': {
    deityMyth: 'Purva Bhadrapada is watched by Aja Ekapada. Myth and ritual around this deity shape the mansion\'s temperament: fierce idealism, transformative speech, austerity. The classical symbol (sword/front of bier) is not decoration — it is the working metaphor for how Moon-born natives of Purva Bhadrapada move through desire, duty, and release. Vimshottari starts from Jupiter for a Purva Bhadrapada Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Purva Bhadrapada appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Aquarius/Pisces.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Purva Bhadrapada\'s fierce idealism, transformative speech, austerity expresses. Pada 1 (Aries Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Taurus Navamsa) steadies resources, body, or craft. Pada 3 (Gemini Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Cancer Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Purva Bhadrapada Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Aja Ekapada with a simple weekly offering aligned to Purva Bhadrapada\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Aja Ekapada or the Vimshottari lord Jupiter after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Purva Bhadrapada\'s classical electional nature when starting work that needs fierce idealism.',
      'Donate or serve in a way that mirrors the symbol (sword/front of bier) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Jupiter dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Purva Bhadrapada nakshatra unique?', a: 'Purva Bhadrapada pairs the deity Aja Ekapada with the symbol of sword/front of bier, emphasising fierce idealism, transformative speech, austerity. The Moon\'s pada and the opening Jupiter dasha personalise that archetype.' },
      { q: 'Which careers suit a Purva Bhadrapada Moon?', a: 'Fields that reward fierce idealism tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Purva Bhadrapada differ?', a: 'They fall in Aries, Taurus, Gemini, and Cancer Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Purva Bhadrapada?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Jupiter years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'uttara-bhadrapada': {
    deityMyth: 'Uttara Bhadrapada is watched by Ahir Budhnya. Myth and ritual around this deity shape the mansion\'s temperament: depth, wisdom after crisis, serpent of the deep. The classical symbol (back of bier) is not decoration — it is the working metaphor for how Moon-born natives of Uttara Bhadrapada move through desire, duty, and release. Vimshottari starts from Saturn for a Uttara Bhadrapada Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Uttara Bhadrapada appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Pisces.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Uttara Bhadrapada\'s depth, wisdom after crisis, serpent of the deep expresses. Pada 1 (Leo Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Virgo Navamsa) steadies resources, body, or craft. Pada 3 (Libra Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Scorpio Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Uttara Bhadrapada Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Ahir Budhnya with a simple weekly offering aligned to Uttara Bhadrapada\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Ahir Budhnya or the Vimshottari lord Saturn after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Uttara Bhadrapada\'s classical electional nature when starting work that needs depth.',
      'Donate or serve in a way that mirrors the symbol (back of bier) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Saturn dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Uttara Bhadrapada nakshatra unique?', a: 'Uttara Bhadrapada pairs the deity Ahir Budhnya with the symbol of back of bier, emphasising depth, wisdom after crisis, serpent of the deep. The Moon\'s pada and the opening Saturn dasha personalise that archetype.' },
      { q: 'Which careers suit a Uttara Bhadrapada Moon?', a: 'Fields that reward depth tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Uttara Bhadrapada differ?', a: 'They fall in Leo, Virgo, Libra, and Scorpio Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Uttara Bhadrapada?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Saturn years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
  'revati': {
    deityMyth: 'Revati is watched by Pushan. Myth and ritual around this deity shape the mansion\'s temperament: guidance, safe passage, nourishing completion. The classical symbol (fish/drum) is not decoration — it is the working metaphor for how Moon-born natives of Revati move through desire, duty, and release. Vimshottari starts from Mercury for a Revati Moon, so the deity\'s story and the opening dasha should be read together, not as separate folklore. In India\'s living practice, Revati appears in namakarana, muhurta lists, and compatibility tables because the deity names what the Moon is learning in Pisces.',
    padaGuide: 'Each pada spans 3°20′ and maps to a Navamsa sign, shifting how Revati\'s guidance, safe passage, nourishing completion expresses. Pada 1 (Sagittarius Navamsa) leads with initiative and a rawer version of the mansion. Pada 2 (Capricorn Navamsa) steadies resources, body, or craft. Pada 3 (Aquarius Navamsa) sharpens speech, trade, or social intelligence. Pada 4 (Pisces Navamsa) turns the same nakshatra toward feeling, protection, or completion. Confirm the pada on the nakshatra calculator before locking career or naming advice — two Revati Moons a few degrees apart can feel like different temperaments.',
    remedies: [
      'Honour Pushan with a simple weekly offering aligned to Revati\'s weekday lord when practical.',
      'Chant or listen to a mantra associated with Pushan or the Vimshottari lord Mercury after checking functional dignity in the kundli.',
      'Prefer muhurtas that match Revati\'s classical electional nature when starting work that needs guidance.',
      'Donate or serve in a way that mirrors the symbol (fish/drum) — practical seva beats expensive stones without chart support.',
      'On Astra, verify Moon longitude, pada, and Mercury dasha balance before committing to gemstones.',
    ],
    faqs: [
      { q: 'What makes Revati nakshatra unique?', a: 'Revati pairs the deity Pushan with the symbol of fish/drum, emphasising guidance, safe passage, nourishing completion. The Moon\'s pada and the opening Mercury dasha personalise that archetype.' },
      { q: 'Which careers suit a Revati Moon?', a: 'Fields that reward guidance tend to fit when the 10th house and dashas agree. Always cross-check the full kundli — nakshatra alone is not a job title.' },
      { q: 'How do the four padas of Revati differ?', a: 'They fall in Sagittarius, Capricorn, Aquarius, and Pisces Navamsa respectively, moving the same mansion from initiative toward resource, intellect, and emotional completion.' },
      { q: 'What should I check next if my Moon is in Revati?', a: 'Open the nakshatra calculator and kundli for exact degree and pada, then the dasha timeline for remaining Mercury years, and compatibility for yoni/gana if marriage is the question.' },
    ],
  },
};

export function getNakshatraDeep(slug: string): NakshatraDeep | null {
  return NAKSHATRA_DEEP[slug] ?? null;
}

