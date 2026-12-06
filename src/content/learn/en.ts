import type { LearnMap, VedicHubCopy } from './index';

export const enVedicHub: VedicHubCopy = {
  title: 'Vedic Astrology Calculators — Free Jyotish Tools by Topic',
  description:
    'Every free Vedic astrology calculator on Astra Destiny, grouped by topic: birth chart, dashas, yogas and doshas, Kundli Milan, Jaimini, Panchang and muhurta.',
  heading: 'Vedic Astrology Calculators',
  intro: [
    'Vedic astrology (Jyotish) reads the sky against the sidereal zodiac, the fixed stars, rather than the seasons. Every calculator here converts planetary positions from astronomy-engine to sidereal longitude with the Lahiri (Chitrapaksha) ayanamsa by default, then applies the classical rules from texts such as Brihat Parashara Hora Shastra and the Jaimini Sutras.',
    'The tools are grouped the way an astrologer actually works. You start with the birth chart, check planetary strength, then move to timing (dashas and transits), specific combinations (yogas and doshas), relationships (Kundli Milan), the Jaimini system, and finally day-to-day timing with the Panchang. Each topic guide explains what the calculators measure and how their results connect.',
    'Calculations run in your browser. Birth details are not sent to a server, and nothing needs an account.',
  ],
  clustersHeading: 'Topic guides',
  allToolsHeading: 'All Vedic calculators',
};

export const enLearn: LearnMap = {
  'birth-chart': {
    title: 'Vedic Birth Chart (Kundli) Guide — How to Read Your Chart',
    description:
      'How a Vedic birth chart is built and read: lagna, houses, planets, nakshatras, divisional charts, Shadbala and Ashtakavarga, with free calculators for each step.',
    heading: 'The Vedic Birth Chart (Kundli): A Practical Guide',
    intro: [
      'A kundli, or janam kundli, is a map of where the nine grahas (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu) stood in the sidereal zodiac at the moment and place of your birth. Everything else in Vedic astrology, from dashas to compatibility, is calculated from this one chart, so it is worth understanding before you use any other tool.',
      'The chart has twelve houses (bhavas). The first house starts with the lagna, the sign rising on the eastern horizon at birth. Because the lagna moves through all twelve signs in roughly 24 hours, it changes about every two hours, which is why an accurate birth time matters more than almost any other input.',
    ],
    sections: [
      {
        heading: 'Why the Vedic chart differs from a Western chart',
        paragraphs: [
          'Western astrology uses the tropical zodiac, tied to the March equinox. Jyotish uses the sidereal zodiac, tied to the stars. The gap between them, the ayanamsa, is currently about 24 degrees, so most planets fall one sign earlier in a Vedic chart than in a Western one. If your Western Sun sign is Taurus, your Vedic Sun is often in Aries.',
          'Astra uses the Lahiri ayanamsa by default because it is the Indian government standard and the most common choice among practising astrologers. Raman and KP ayanamsas are available in settings; they shift positions by a fraction of a degree, which matters for planets near the edge of a sign or nakshatra.',
        ],
      },
      {
        heading: 'A reading order that works',
        paragraphs: [
          'Start with the lagna and its lord: the rising sign describes temperament and body, and the house where the lagna lord sits shows where life energy is directed. Next, look at the Moon. Its sign (rashi) and nakshatra describe the mind, and in Vedic practice the Moon sign is used for daily horoscopes and for transit timing.',
          'Then judge each planet by dignity (exalted, own sign, friendly, enemy or debilitated), by the houses it rules from your lagna, and by the houses it occupies. A planet that rules good houses and is strong tends to deliver its results clearly; one that is weak or combust (too close to the Sun) delivers them with more friction.',
          'Finally read the nakshatras. The zodiac is divided into 27 lunar mansions of 13°20′ each, and the nakshatra of the Moon also sets the starting point of the Vimshottari dasha. The 27 nakshatra pages and the 108 planet-in-house pages linked from this guide go into each placement in detail.',
        ],
      },
      {
        heading: 'Divisional charts: zooming into one area of life',
        paragraphs: [
          'The birth chart (D1, the rashi chart) shows the whole life. Divisional charts (vargas) divide each sign into smaller parts and redraw the chart for one theme. The Navamsa (D9) is the most important: it shows marriage and the inner strength of planets, and a planet that is strong in both D1 and D9 is considered reliable. The Dashamsa (D10) is used for career, and the Saptamsa (D7) for children.',
          'Higher divisions such as D60 change every few minutes of birth time, so treat them with caution unless your time is recorded precisely.',
        ],
      },
      {
        heading: 'Measuring planetary strength',
        paragraphs: [
          'Two numerical systems help when the chart gives mixed signals. Shadbala combines six sources of strength (positional, directional, temporal, motional, natural and aspectual) into a score measured in rupas, and compares it with the minimum each planet needs. Ashtakavarga counts benefic points (bindus) that each planet contributes to every sign; signs with 28 or more points in the Sarvashtakavarga are generally supportive, and the same table is used to judge transits.',
          'KP (Krishnamurti Paddhati) is a separate method that divides each nakshatra into unequal sub-lords and uses Placidus house cusps. It is popular for precise yes/no and timing questions and sits alongside the Parashari chart rather than replacing it.',
        ],
      },
    ],
    toolsHeading: 'Birth chart calculators',
    articlesHeading: 'Guides and reference pages',
    faqs: [
      {
        question: 'What if I do not know my exact birth time?',
        answer:
          'Planet signs and the Moon nakshatra are usually still correct, because only the Moon moves quickly (about 13° a day). The lagna, house placements and divisional charts depend on the time, so treat them as provisional. A time within 15 minutes is usually enough for the D1 and D9 charts.',
      },
      {
        question: 'Should I use the North Indian or South Indian chart style?',
        answer:
          'They show the same information. The North Indian style fixes houses in place and moves signs; the South Indian style fixes signs and marks the lagna. Use whichever you read more easily — Astra lets you switch in settings.',
      },
      {
        question: 'Why is my Vedic Sun sign different from my zodiac sign?',
        answer:
          'Because of the ayanamsa. The sidereal zodiac is about 24° behind the tropical zodiac, so a Sun in the first three weeks or so of a Western sign usually falls in the previous sign in a Vedic chart.',
      },
      {
        question: 'Which is more important, the lagna or the Moon sign?',
        answer:
          'Both. The lagna describes the body and the overall direction of life and is the basis for house rulership. The Moon describes the mind and is used for dashas, transits and daily predictions. Experienced astrologers read the chart from both.',
      },
    ],
  },

  'dasha-timing': {
    title: 'Dasha and Timing in Vedic Astrology — Vimshottari, Sade Sati, Transits',
    description:
      'How Vedic astrology times events: Vimshottari mahadashas and antardashas, Saturn’s Sade Sati, transits, Varshphal annual charts and how to combine them.',
    heading: 'Dashas and Timing: When the Chart Delivers',
    intro: [
      'A birth chart shows what is promised; timing techniques show when. Vedic astrology is distinctive for its planetary period (dasha) systems, which divide life into chapters ruled by different planets. Transits and annual charts then refine the timing within each chapter.',
      'A useful rule of thumb from classical practice: an event needs to be promised in the birth chart, active in the running dasha, and supported by transits. When all three agree, the timing is usually reliable.',
    ],
    sections: [
      {
        heading: 'Vimshottari dasha: the 120-year cycle',
        paragraphs: [
          'Vimshottari is the most widely used dasha system. It assigns a fixed number of years to each planet: Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19 and Mercury 17, adding up to 120 years. The sequence always runs in that order.',
          'Your starting point depends on the Moon’s nakshatra at birth. Each nakshatra is ruled by one of the nine planets, and the portion of the nakshatra the Moon had already crossed determines how much of the first mahadasha was used up before birth. That is why two people born a day apart can begin life in different dashas.',
          'Each mahadasha divides into nine antardashas (sub-periods) in the same sequence, starting with the mahadasha lord, and each antardasha divides again into pratyantardashas. A Venus–Saturn period, for example, means Venus mahadasha with Saturn antardasha; the results mix the two planets as placed in your chart.',
        ],
      },
      {
        heading: 'Reading a dasha period',
        paragraphs: [
          'Judge the dasha lord the same way you judge any planet: the houses it rules from the lagna, the house it occupies, its dignity and its strength in the Navamsa. A well-placed lord of the 10th house running its mahadasha often coincides with career growth; the same planet weak or afflicted may bring the same themes with more effort.',
          'Rahu and Ketu have no signs of their own, so their dashas give the results of the sign they occupy, the lord of that sign, and the planets conjunct them.',
        ],
      },
      {
        heading: 'Transits and Sade Sati',
        paragraphs: [
          'Transits (gochara) compare the current position of each planet with your natal Moon and lagna. The slow planets matter most: Saturn takes about two and a half years per sign and Jupiter about one year, so their movements mark long phases.',
          'Sade Sati is the roughly seven-and-a-half-year period when Saturn transits the 12th, 1st and 2nd signs from your natal Moon. It has a heavy reputation, but its effect depends on Saturn’s strength and role in your chart and on the dasha running at the time. Many people find it a period of discipline and restructuring rather than misfortune.',
          'Many astrologers also use the double-transit rule: a house is strongly activated when both Jupiter and Saturn aspect or occupy it at the same time.',
        ],
      },
      {
        heading: 'Annual charts and life-area timing',
        paragraphs: [
          'Varshphal, the Tajika annual chart, is cast for the moment the Sun returns to its exact sidereal birth longitude each year. It has its own year lord (varshesha), muntha and short dasha, and is used to describe the themes of a single year.',
          'The career, wealth and health calculators apply these timing tools to one area of life, highlighting the houses and dasha periods that matter most for that question.',
        ],
      },
    ],
    toolsHeading: 'Timing calculators',
    articlesHeading: 'Timing guides',
    faqs: [
      {
        question: 'Which dasha am I running now?',
        answer:
          'Enter your birth details in the Dasha calculator. It finds your Moon nakshatra, works out the balance of the first mahadasha at birth, and lists every mahadasha, antardasha and pratyantardasha with exact dates.',
      },
      {
        question: 'Is Sade Sati always bad?',
        answer:
          'No. Results depend on Saturn’s placement and rulership in your chart, its strength in Ashtakavarga, and the running dasha. For some lagnas, such as Taurus and Libra, Saturn is a functional benefic and Sade Sati can bring steady achievement.',
      },
      {
        question: 'How is a Saturn return different from Sade Sati?',
        answer:
          'A Saturn return is a Western concept: Saturn coming back to its natal position about every 29.5 years. Sade Sati is measured from the natal Moon and lasts about 7.5 years. They are separate cycles and can overlap.',
      },
      {
        question: 'Why do different websites give different dasha dates?',
        answer:
          'Small differences in ayanamsa, birth time or the year length used (a solar year of about 365.24 days versus a 360-day savana year) change the balance of the first dasha and shift every later date. Astra uses Lahiri ayanamsa by default and a 365.2425-day year.',
      },
    ],
  },

  'yogas-doshas': {
    title: 'Yogas and Doshas Explained — Raja Yoga, Mangal Dosha, Kaal Sarp',
    description:
      'What yogas and doshas are in Vedic astrology, how Raja, Dhana and Mahapurusha yogas form, how Mangal Dosha and Kaal Sarp are judged, and when remedies apply.',
    heading: 'Yogas and Doshas: Combinations That Shape a Chart',
    intro: [
      'In Jyotish a yoga is a specific combination of planets, houses and signs that produces a recognisable result. A dosha is a combination considered troublesome, usually for one area of life such as marriage. Both are shortcuts that classical texts use to summarise complex patterns.',
      'The most important point is that a yoga or dosha only gives results in proportion to the strength of the planets that form it and the dasha periods that activate it. Seeing a named yoga in a list is the start of the analysis, not the end.',
    ],
    sections: [
      {
        heading: 'Yogas that raise a chart',
        paragraphs: [
          'Raja yogas form when lords of the kendras (houses 1, 4, 7 and 10) combine with lords of the trikonas (houses 1, 5 and 9) by conjunction, mutual aspect or exchange of signs. They are associated with status and authority. Dhana yogas link the lords of wealth houses, mainly the 2nd, 5th, 9th and 11th.',
          'The five Pancha Mahapurusha yogas occur when Mars, Mercury, Jupiter, Venus or Saturn sits in its own or exaltation sign in a kendra from the lagna. They are called Ruchaka, Bhadra, Hamsa, Malavya and Sasa respectively, and each emphasises the qualities of its planet. Gajakesari yoga, Jupiter in a kendra from the Moon, is among the most commonly quoted.',
        ],
      },
      {
        heading: 'Mangal Dosha',
        paragraphs: [
          'Mangal Dosha (being Manglik) is traditionally present when Mars occupies the 1st, 2nd, 4th, 7th, 8th or 12th house. Many astrologers check it from the lagna, the Moon and Venus, and the intensity is graded rather than all-or-nothing.',
          'Classical rules list many cancellations, for example Mars in its own sign or exaltation, or both partners having a comparable dosha. Because so many charts qualify on a simple count, the cancellations and the overall chart matter more than the label itself.',
        ],
      },
      {
        heading: 'Kaal Sarp Dosha',
        paragraphs: [
          'Kaal Sarp Dosha describes a chart where all seven visible planets fall on one side of the Rahu–Ketu axis. It is widely discussed in modern practice, but it does not appear in the major classical texts such as Brihat Parashara Hora Shastra. Astra reports it with that context and names the variant (Anant, Kulik and so on) by the houses Rahu and Ketu occupy.',
          'A partial Kaal Sarp, where one planet is outside the axis or conjunct a node, is usually treated as weaker.',
        ],
      },
      {
        heading: 'Remedies, honestly',
        paragraphs: [
          'Traditional remedies include mantra, charity, fasting on the planet’s weekday, and gemstones. Gemstones strengthen a planet, so they are generally recommended only for planets that are functional benefics for your lagna; strengthening a malefic can backfire. The remedies tool explains why each suggestion is made so you can judge it yourself.',
        ],
      },
    ],
    toolsHeading: 'Yoga and dosha calculators',
    articlesHeading: 'In-depth guides',
    faqs: [
      {
        question: 'How many yogas does the calculator check?',
        answer:
          'The Yogas calculator checks the commonly used Raja, Dhana, Mahapurusha, lunar and solar yogas, plus the main doshas, and shows which planets form each one so you can judge their strength.',
      },
      {
        question: 'Is Mangal Dosha a reason to reject a match?',
        answer:
          'Not on its own. Check whether it is cancelled, how strong it is, and whether the other partner has a similar placement. Most astrologers weigh it alongside the full Kundli Milan and the 7th house of both charts.',
      },
      {
        question: 'Why does my chart show many yogas but life feels ordinary?',
        answer:
          'Yogas need strong planets and a supporting dasha to manifest. A Raja yoga formed by weak or combust planets, or one whose planets never run their dashas during active years, gives modest results.',
      },
    ],
  },

  compatibility: {
    title: 'Kundli Matching and Compatibility Guide — Gun Milan to Navamsa',
    description:
      'How Vedic compatibility works: the 36-point Ashtakoota Gun Milan, Nadi and Bhakoot doshas, Mangal Dosha matching, the Navamsa, Upapada Lagna and Darakaraka.',
    heading: 'Compatibility and Marriage in Vedic Astrology',
    intro: [
      'Kundli Milan, or horoscope matching, is the Vedic method for judging compatibility before marriage. The best-known part is the Ashtakoota Gun Milan score out of 36, but experienced astrologers treat that score as a first filter and then compare the two birth charts in depth.',
      'This guide walks through the score, the doshas that are checked alongside it, and the chart-level factors — the 7th house, the Navamsa, Upapada Lagna and Darakaraka — that describe the relationship itself.',
    ],
    sections: [
      {
        heading: 'Ashtakoota: the eight kootas',
        paragraphs: [
          'Ashtakoota compares the Moon signs and nakshatras of both partners across eight categories, each with a maximum score: Varna 1, Vashya 2, Tara 3, Yoni 4, Graha Maitri 5, Gana 6, Bhakoot 7 and Nadi 8. The total is out of 36.',
          'A score of 18 or more is conventionally considered acceptable and above 24 good. Because the method uses only the Moon, two charts with a high score can still be a difficult match if the rest of the charts disagree.',
        ],
      },
      {
        heading: 'Nadi and Bhakoot doshas',
        paragraphs: [
          'Nadi dosha occurs when both partners have the same nadi (Adi, Madhya or Antya) and scores zero out of 8; it is traditionally linked with health and progeny. Bhakoot dosha arises from certain Moon-sign relationships, such as 6–8 or 2–12, and scores zero out of 7. Both have classical exceptions, for example when the Moon-sign lords are the same or friendly, which the calculator checks.',
        ],
      },
      {
        heading: 'Beyond the score: the charts themselves',
        paragraphs: [
          'The 7th house and its lord in each chart describe the partner and the marriage. Venus is the general significator of relationships, and Jupiter is often read as well. The Navamsa (D9) is examined closely because it describes married life after the wedding; a strong 7th lord in D9 supports a lasting bond.',
          'Jaimini astrology adds two indicators. Upapada Lagna, the arudha of the 12th house, shows how the marriage appears and how it is sustained. Darakaraka, the planet with the lowest degree among the chara karakas, describes the spouse.',
        ],
      },
      {
        heading: 'Other systems',
        paragraphs: [
          'Matrix of Destiny compatibility and Western synastry are different methods with different assumptions. Matrix compatibility compares numerological energies derived from birth dates, and synastry compares tropical planetary aspects between two charts. They can be interesting second opinions, but they do not replace a Vedic match.',
        ],
      },
    ],
    toolsHeading: 'Compatibility calculators',
    articlesHeading: 'Relationship guides',
    faqs: [
      {
        question: 'What is a good Gun Milan score?',
        answer:
          'Conventionally 18 out of 36 is the minimum, 24 to 32 is good, and above 32 is excellent. The score should be read with Nadi, Bhakoot and Mangal Dosha checks and the full charts.',
      },
      {
        question: 'Can a marriage work with Nadi dosha?',
        answer:
          'Classical texts list exceptions, such as both partners sharing the same nakshatra lord or Moon-sign lord. Many astrologers also weigh the rest of the charts heavily. Treat Nadi dosha as a reason for closer analysis rather than an automatic rejection.',
      },
      {
        question: 'Do I need exact birth times for matching?',
        answer:
          'The Gun Milan score needs only the Moon sign and nakshatra, which are usually correct without an exact time. The 7th house, Navamsa and Upapada need accurate times.',
      },
    ],
  },

  jaimini: {
    title: 'Jaimini Astrology Guide — Chara Karakas, Karakamsha, Arudha',
    description:
      'An introduction to Jaimini astrology: Atmakaraka and the chara karakas, Karakamsha, Arudha Padas, Upapada, sign aspects, Chara Dasha and Nadi techniques.',
    heading: 'Jaimini Astrology: The Soul’s Map',
    intro: [
      'Jaimini astrology comes from the Jaimini Upadesa Sutras, a terse text attributed to the sage Jaimini. It shares the same birth chart as Parashari astrology but reads it with different tools: variable significators chosen by degree, sign-based aspects, arudha padas and sign-based dashas.',
      'Jaimini techniques are especially valued for questions of purpose, career direction and marriage, and they complement the Parashari reading rather than replacing it.',
    ],
    sections: [
      {
        heading: 'Chara karakas: significators chosen by degree',
        paragraphs: [
          'In Parashari astrology each planet has fixed significations. In Jaimini the roles are assigned per chart: the planets are ranked by how far they have travelled within their sign, ignoring the sign itself. The planet with the highest degree becomes the Atmakaraka (significator of the self), followed by Amatyakaraka (career and counsel), Bhratrikaraka, Matrikaraka, Putrakaraka, Gnatikaraka, and finally Darakaraka, the lowest degree, which signifies the spouse.',
          'Astra uses the seven-karaka scheme (Sun to Saturn). Some astrologers include Rahu for an eight-karaka scheme, measuring its degree in reverse, so their karaka list can differ.',
        ],
      },
      {
        heading: 'Karakamsha and the Atmakaraka',
        paragraphs: [
          'The Karakamsha is the sign the Atmakaraka occupies in the Navamsa. Treated as a lagna, it describes the soul’s inclinations, spiritual direction and the kind of work that feels meaningful. Planets in and aspecting the Karakamsha, and the 12th house from it, are read for liberation and inner life.',
        ],
      },
      {
        heading: 'Arudha padas: how life appears',
        paragraphs: [
          'An arudha pada is the reflection of a house: count from the house to its lord, then the same distance again from the lord. The Arudha Lagna (A1) shows the image you project and how the world sees you, which can differ from the lagna itself. The Upapada Lagna (A12) is the arudha of the 12th house and is the key Jaimini indicator for marriage.',
        ],
      },
      {
        heading: 'Sign aspects, Chara Dasha and Nadi points',
        paragraphs: [
          'Jaimini uses rashi drishti, aspects between signs: movable signs aspect fixed signs except the one adjacent, fixed signs aspect movable signs except the adjacent one, and dual signs aspect each other. Chara Dasha, a sign-based period system, runs through the signs rather than the planets.',
          'Nadi astrology is a separate southern tradition. Astra’s Nadi calculator computes points used in it such as the Bhrigu Bindu, the midpoint of the Moon and Rahu, which is watched for transit triggers.',
        ],
      },
    ],
    toolsHeading: 'Jaimini calculators',
    articlesHeading: 'Jaimini reading',
    faqs: [
      {
        question: 'How is the Atmakaraka different from the lagna lord?',
        answer:
          'The lagna lord is fixed by the rising sign and describes the body and life direction. The Atmakaraka is the planet with the highest degree in its sign and describes the soul’s desire and the lessons it seeks.',
      },
      {
        question: 'Why is my Darakaraka different on another website?',
        answer:
          'Some sites use the eight-karaka scheme with Rahu, while Astra uses seven, and small ayanamsa or time differences can swap two planets with close degrees. Check which scheme is used before comparing.',
      },
      {
        question: 'Do I need Parashari astrology to use Jaimini?',
        answer:
          'Jaimini can be learned on its own, but most practitioners combine the two: Parashari for the overall chart and Vimshottari timing, Jaimini for purpose, status and relationships.',
      },
    ],
  },

  'panchang-muhurta': {
    title: 'Panchang and Muhurta Guide — Tithi, Rahu Kaal, Choghadiya, Hora',
    description:
      'Understand the Panchang’s five limbs (tithi, vara, nakshatra, yoga, karana) and how Rahu Kaal, Abhijit, Choghadiya, Hora and muhurta choose auspicious times.',
    heading: 'Panchang and Muhurta: Choosing the Right Time',
    intro: [
      'The Panchang is the Hindu almanac. Its name means “five limbs”, the five daily factors that describe the quality of time: tithi, vara, nakshatra, yoga and karana. Muhurta is the practice of using those factors, together with planetary hours and the rising sign, to choose a good time for an important beginning.',
      'Because the Panchang depends on local sunrise, the same date can have a different tithi or nakshatra at sunrise in Delhi and in New York. Always use a Panchang for your own location.',
    ],
    sections: [
      {
        heading: 'The five limbs',
        paragraphs: [
          'Tithi is the lunar day: each tithi is 12° of separation between the Moon and the Sun, giving 30 tithis in a lunar month across the waxing (Shukla) and waning (Krishna) fortnights. Vara is the weekday, ruled by a planet. Nakshatra is the lunar mansion the Moon occupies.',
          'Yoga, in the Panchang sense, comes from the sum of the Sun’s and Moon’s longitudes divided into 27 parts of 13°20′. Karana is half a tithi; there are 11 karanas, of which Vishti (also called Bhadra) is avoided for auspicious work.',
        ],
      },
      {
        heading: 'Daily windows: Rahu Kaal, Abhijit and Choghadiya',
        paragraphs: [
          'Rahu Kaal is one-eighth of the daytime, from sunrise to sunset, and its position depends on the weekday. It is traditionally avoided for starting new work. Gulika Kaal and Yamaganda are calculated the same way. Abhijit Muhurta is the window around local midday, the eighth of the fifteen daytime muhurtas, and is considered favourable for most beginnings.',
          'Choghadiya divides day and night into eight parts each. Amrit, Shubh, Labh and Char periods are used for travel, business and new tasks; Rog, Kaal and Udveg are avoided. It is popular in western India for quick everyday decisions.',
        ],
      },
      {
        heading: 'Hora: planetary hours',
        paragraphs: [
          'Each day is divided into 24 horas, each ruled by a planet in the order Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars. The first hora after sunrise belongs to the weekday lord. Activities are matched to the hora of a suitable planet: Jupiter for learning and finance, Venus for relationships and the arts, Mercury for communication.',
        ],
      },
      {
        heading: 'Choosing a muhurta',
        paragraphs: [
          'A full muhurta combines a suitable tithi, nakshatra and weekday for the activity, avoids Rikta tithis (the 4th, 9th and 14th) and Vishti karana, and places benefic planets well in the lagna chart for the chosen moment. Weddings, house-warmings and vehicle purchases each have their own preferred nakshatras.',
          'The date pages linked from the Panchang give tithi, nakshatra, Rahu Kaal, sunrise and Abhijit for each day, and the monthly calendar shows the whole month at a glance.',
        ],
      },
    ],
    toolsHeading: 'Panchang and muhurta tools',
    articlesHeading: 'Festival and muhurta guides',
    faqs: [
      {
        question: 'Why does the tithi change in the middle of the day?',
        answer:
          'A tithi is defined by the Moon–Sun angle, not by the clock, so it can begin at any time. By convention the tithi in force at local sunrise is the tithi of that day.',
      },
      {
        question: 'Is Rahu Kaal the same everywhere?',
        answer:
          'No. It is one-eighth of the time between local sunrise and sunset, so it shifts with your location and the season. The Panchang calculator computes it for the coordinates you choose.',
      },
      {
        question: 'Which is better for daily use, Choghadiya or Hora?',
        answer:
          'Both are quick tools. Choghadiya gives a simple good/avoid label for each period, while Hora matches the activity to a ruling planet. Many people check Rahu Kaal first, then pick a favourable Choghadiya or Hora within the remaining time.',
      },
    ],
  },

  numerology: {
    title: 'Numerology and Destiny Matrix Guide — Life Path, Lo Shu, Arcana',
    description:
      'How numerology works: life path, destiny and personal year numbers, the Lo Shu grid, and the Matrix of Destiny with its 22 arcana, with free calculators.',
    heading: 'Numerology and the Destiny Matrix',
    intro: [
      'Numerology reads meaning from the numbers in your birth date and name. It is a separate tradition from Vedic astrology: it needs no birth time or location, and its calculations are simple enough to check by hand.',
      'Astra includes the Pythagorean core numbers, the Chinese Lo Shu grid and the Matrix of Destiny. Each tool shows its working so you can see exactly how a number was reached.',
    ],
    sections: [
      {
        heading: 'The core numbers',
        paragraphs: [
          'The life path number comes from your full birth date, reduced digit by digit to a single number from 1 to 9. In the Pythagorean method the master numbers 11, 22 and 33 are kept unreduced. It is read as the main theme of your life.',
          'The destiny (or expression) number converts the letters of your full birth name into numbers (A=1, B=2 through I=9, then repeating) and reduces the total. It describes the talents you bring. The personal year number adds your birth day and month to the current year and runs in a nine-year cycle, describing the theme of each year.',
        ],
      },
      {
        heading: 'The Lo Shu grid',
        paragraphs: [
          'The Lo Shu is a three-by-three magic square from Chinese tradition in which every row, column and diagonal adds up to 15. Placing the digits of your birth date into the grid shows which numbers repeat and which are missing. Complete lines, such as 4-9-2 or 3-5-7, are read as strengths, and missing numbers as areas to develop.',
        ],
      },
      {
        heading: 'The Matrix of Destiny',
        paragraphs: [
          'The Matrix of Destiny is a modern system, attributed to Natalia Ladini (2006), that maps the 22 Major Arcana of the tarot onto an octagram built from your birth date. Day, month and year are reduced to numbers from 1 to 22, and further points are derived from their sums to describe personality, karmic patterns, love and money lines, and health zones. The timeline view spreads the same energies across ages.',
          'Because it is recent and not part of a classical tradition, Astra presents the Matrix as a reflective tool rather than as predictive astrology.',
        ],
      },
    ],
    toolsHeading: 'Numerology and Matrix calculators',
    articlesHeading: 'Further reading',
    faqs: [
      {
        question: 'Is numerology part of Vedic astrology?',
        answer:
          'Not strictly. Indian numerology (ank jyotish) exists, but the life path, destiny number and Matrix of Destiny come from Pythagorean and modern traditions. Astra keeps them separate from the Jyotish calculators.',
      },
      {
        question: 'Why keep master numbers 11, 22 and 33?',
        answer:
          'Pythagorean numerology treats them as intensified forms of 2, 4 and 6. The calculators show both the master number and its reduced digit.',
      },
      {
        question: 'Do I need my birth time for numerology?',
        answer:
          'No. Numerology uses only the birth date and, for the destiny number, the full name at birth.',
      },
    ],
  },
};
