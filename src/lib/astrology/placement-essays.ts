/**
 * Reference notes for planet-in-house pages.
 * Planet notes repeat across 12 houses and house notes repeat across 9 planets;
 * each URL pairs one of each with that combination's own interpretation.
 */

export const PLANET_ESSAYS: Record<string, { nature: string; check: string }> = {
  Sun: {
    nature: 'The Sun is the natural significator of the father, authority, vitality, bones, and the sense of self. It is exalted in Aries, debilitated in Libra, and strongest by direction in the 10th house. A solar placement describes where the person seeks recognition and where ego either organises life or creates friction with other authorities.',
    check: 'Before reading the house result as fame or as conflict, note the Sun’s sign, whether it is within a few degrees of the exact Sun (combustion does not apply to the Sun itself), and whether Saturn, Rahu, or the 6th/8th lords aspect it. The Sun mahadasha lasts six years and is usually the clearest test of this placement.',
  },
  Moon: {
    nature: 'The Moon is the mind, the mother, fluids, and the public. It is exalted in Taurus, debilitated in Scorpio, and directionally strongest in the 4th. Vedic judgement starts from the Moon as often as from the lagna: nakshatra, paksha (waxing or waning), and the houses counted from the Moon all change how a lunar placement behaves.',
    check: 'A waning Moon close to the Sun (dark and combust) will not give the same result as a bright Moon in its own sign. Check the birth paksha, the Moon’s nakshatra lord, and Saturn’s transit from this Moon before treating Sade Sati or a house result as fixed.',
  },
  Mars: {
    nature: 'Mars is courage, siblings, land, surgery, conflict, and the blood. It is exalted in Capricorn, debilitated in Cancer, and directionally strongest in the 10th. In the 1st, 2nd, 4th, 7th, 8th, or 12th it is one of the classical Mangal Dosha positions, which is a marriage-timing factor, not an automatic ban on marriage.',
    check: 'See whether Mars is in its own sign or exalted, whether Jupiter aspects it, and whether the same house is occupied in the partner’s chart. Those are the usual cancellation checks. Also separate the house result from Mangal Dosha: a strong Mars can still be technically Manglik.',
  },
  Mercury: {
    nature: 'Mercury is speech, trade, study, nerves, and skill. It is exalted in Virgo, debilitated in Pisces, and directionally strongest in the 1st. It is the planet most often combust, because it never travels far from the Sun. A combust Mercury can still give intelligence, but speech and nerves tend to be under pressure.',
    check: 'Note the sign, whether Mercury is retrograde, and how close it is to the Sun. Retrograde Mercury is not “bad”; in Jyotish it often intensifies the sign’s topics and can change the dasha reading. Confirm with the Mercury mahadasha (17 years) or antardasha rather than the sign alone.',
  },
  Jupiter: {
    nature: 'Jupiter is the guru, children, wealth, law, and wisdom. It is exalted in Cancer, debilitated in Capricorn, and directionally strongest in the 1st. It is the main natural benefic. Its aspect reaches the 5th, 7th, and 9th houses from itself, so a Jupiter placement repairs houses it does not occupy.',
    check: 'A debilitated Jupiter in a kendra can form Neecha Bhanga if the cancellation rules are met — do not stop at the word “debilitated”. Check the 5th and 9th lords as well, because Jupiter’s promise about children and dharma depends on those houses, not only on Jupiter’s sign.',
  },
  Venus: {
    nature: 'Venus is marriage (as a natural karaka), comfort, art, vehicles, and the spouse in many charts. It is exalted in Pisces, debilitated in Virgo, and directionally strongest in the 4th. A strong Venus describes the capacity for agreement and pleasure; a afflicted Venus describes disappointment in those same topics, not a lack of feeling.',
    check: 'Look at the 7th lord and the Navamsa of Venus before concluding anything about marriage. Venus combust the Sun often shows a private or complicated affection even when the house looks favourable. The Venus mahadasha lasts twenty years and usually makes this placement obvious.',
  },
  Saturn: {
    nature: 'Saturn is labour, delay, longevity, servants, and the structures that outlast a mood. It is exalted in Libra, debilitated in Aries, and directionally strongest in the 7th. Saturn’s results ripen late. A difficult house placement often describes a long apprenticeship rather than a permanent denial.',
    check: 'Judge Saturn by sign dignity, whether it is retrograde, and the Ashtakavarga score of the sign it occupies. A high bindu score in Saturn’s sign often turns a hard house into slow, durable gain. Time it with the nineteen-year Saturn mahadasha and with Sade Sati from the Moon, which is a different Saturn question.',
  },
  Rahu: {
    nature: 'Rahu is the north node: appetite, foreignness, amplification, and the topics the person chases out of proportion. It has no exaltation in the simple Parashari sense used here; it gives the result of the sign lord and of the planet it conjoins. Rahu in a house enlarges that house. It does not, by itself, name the method.',
    check: 'Always read the sign lord of Rahu and any planet sitting with it. Rahu with a benefic and a strong sign lord behaves differently from Rahu with Saturn or Mars. The Rahu mahadasha is eighteen years. Eclipses and transits of Rahu over this sign are the short-term triggers.',
  },
  Ketu: {
    nature: 'Ketu is the south node: release, specialty, doubt, and the topics the person already knows and is asked to loosen. Like Rahu, it acts through its sign lord and through conjunctions. Ketu in a house often shows a gift that does not satisfy, or a skill practiced without wanting the spotlight.',
    check: 'Read the sign lord first. Ketu with Jupiter is the classical combination for detached study; Ketu with Mars is sharper and more surgical. The Ketu mahadasha is seven years and is usually inward. Do not treat a Ketu house as empty — treat it as a house whose rewards come by subtraction.',
  },
};

export const HOUSE_ESSAYS: Record<number, string> = {
  1: 'The 1st house is the body, the temperament, and the way a life starts. Planets here are visible. They colour health and the first impression more reliably than planets buried in the 12th. The lagna lord’s condition still outranks a single planet in the 1st: if the lagna lord is strong, a difficult planet here is a style of personality, not a ruined chart.',
  2: 'The 2nd house is accumulated money, the family one is born into, food, and speech. A planet here describes both the voice and the store of resources. It is a maraka house in the classical list, so its lords and planets can time illness when they are also death-significators — that is a technical rule, not a reason to fear every 2nd-house planet.',
  3: 'The 3rd house is siblings, courage, writing, hands, and short travel. It is an upachaya: planets here, including malefics, often improve with effort and age. A natural benefic in the 3rd can be lazy about initiative; a malefic often supplies the nerve the house needs.',
  4: 'The 4th house is the mother, home, land, vehicles, and the private emotional base. It is a kendra. Planets here show up in where the person lives and how settled they feel, more than in public rank. Check the 4th lord and the Moon together; the house and the Moon tell the same story from two sides.',
  5: 'The 5th house is intelligence, children, romance, speculation, and purva punya (merit carried in). It is a trikona. A planet here is read for both creativity and offspring, and those are not the same result: dignity and the 5th lord decide which topic is louder. Mantra and study are the traditional remedies for a weak 5th, because the house is already the house of practice.',
  6: 'The 6th house is disease, debt, enemies, and service. It is a dusthana and an upachaya. Malefics here often give the ability to fight competition, medicine, law, or the armed forces. The same planet can also describe the illness it is willing to fight. Read both: the work, and the vulnerability.',
  7: 'The 7th house is marriage, the business partner, and open enemies. It is a kendra and a maraka house. A planet here describes the spouse and also the kind of public one-to-one the person attracts. It does not replace the 7th lord, Venus, or the Navamsa. Use this page as the planet’s contribution, then check those three.',
  8: 'The 8th house is longevity, sudden breaks, inheritance, surgery, and research. It is a dusthana. Planets here are easy to over-read. In practice they often show a life that changes shape suddenly, an interest in what is hidden, or money that comes through other people. The lagna lord and the 8th lord together say more about lifespan than this one planet.',
  9: 'The 9th house is the father, the guru, long travel, law, and fortune. It is a trikona. Planets here are judged generously in the texts, but a malefic 9th still needs the 9th lord’s condition. Fortune from this house usually arrives through a teacher, a father-figure, or a journey, not as an abstract lucky streak.',
  10: 'The 10th house is the career, the authority one answers to, and the work the public can name. It is the strongest kendra. A planet here is part of the profession even when the 10th lord sits elsewhere. Read it with the Dasamsa and with the mahadasha: a 10th-house planet that never rules a period may stay a talent rather than a job title.',
  11: 'The 11th house is income, gains, elder siblings, and the network. It is an upachaya. Planets here tend to improve if the person keeps showing up. This is the house of cash flow, not of savings — savings are the 2nd. A strong 11th with a weak 2nd earns well and keeps little.',
  12: 'The 12th house is loss, foreign residence, sleep, expense, and liberation. It is a dusthana. Planets here are not simply “bad”: they often describe life abroad, work in hospitals or ashrams, or money spent on a private life. The question is whether the expense has a purpose. The 12th lord and the planet’s dignity answer that.',
};
