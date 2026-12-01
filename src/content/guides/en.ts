/** Visible explanations for tool pages that previously had a single sentence. */
export const enGuides: Record<string, string[]> = {
  'seo.divisional.text': [
    'A divisional chart (varga) is not a second birth. It is the same longitude cut into smaller slices so one area of life can be read on its own. Parashara’s Shodashavarga set runs from the Rashi (D1) through the Shashtiamsa (D60). The ones people actually use are the Navamsa (D9, marriage and the strength of the planets), the Dasamsa (D10, the work the public can name), the Saptamsa (D7, children), and the Dwadasamsa (D12, parents and lineage).',
    'This page builds those charts from the D1 longitudes already calculated for your birth time, with the Lahiri ayanamsa. A planet that is vargottama — the same sign in D1 and D9 — is the usual sign that the D1 promise is stable. If the birth time is off by a few minutes, the higher vargas move first, so treat D30 and D60 as sensitive and the D9 as the one worth arguing about. The chart is calculated in the browser.',
  ],
  'seo.remedies.text': [
    'A remedy (upaya) in this tradition is a way of cooperating with a planet that is weak, combust, or sitting in a difficult house. The classical set is simple: a mantra for that planet, a weekday and a colour, a form of charity, and sometimes a stone. None of these cancel a dasha. They are practices for the period in which that planet is already due to give its result.',
    'The prescription on this page follows the planet that is actually weak in the chart you calculated — not a generic list of nine gemstones. Gemstones are the most over-sold item in this list: a stone strengthens the planet, so it is a poor idea for a planet that is a functional malefic for your lagna. Read the reason next to each suggestion, and treat mantra and conduct as the part you can start without buying anything. This is not medical, legal, or financial advice.',
  ],
  'seo.transits.text': [
    'A transit (gochar) is where a planet is today, read against the houses of the birth chart. The chart’s promise does not change. What changes is which topic is being pressed. Saturn’s transit over the 12th, 1st, and 2nd from the natal Moon is Sade Sati, about seven and a half years. Jupiter’s transit through a sign lasts about a year and is the usual “expansion” transit. Rahu and Ketu spend about eighteen months in a sign.',
    'This tracker uses the same ephemeris as the kundli, with Lahiri positions, and scores the sign Saturn or Jupiter is crossing with Ashtakavarga bindus when that table is available. A transit through a sign with a high bindu score is the standard reason a feared Saturn transit turns out to be work rather than loss. Always read the transit together with the dasha. A beautiful Jupiter transit during a hostile dasha is a good year inside a hard decade, not a new life.',
  ],
  'seo.kundli.text': [
    'A kundli is the sidereal map of the nine grahas at your birth — not a daily rashifal. Career timing in India queries almost always starts here: the 10th house, its lord, planets in the 10th, and whether those lords get a Vimshottari mahadasha or antardasha while you are of working age. A strong 10th that never receives a dasha stays capacity; a modest 10th that runs for a decade often becomes the public story of the life.',
    'Read the lagna and Moon first for temperament, then the 10th and Dasamsa (D10) for work that other people can name. Benefics in kendras support delivery; a combust or debilitated 10th lord asks for effort in the same topics the chart still promises. Whole-sign houses and Lahiri ayanamsa are the defaults on this page — the same stack documented on the methodology page.',
    'Generate the chart with an exact birth time when you can. A few minutes of error moves the lagna and the higher vargas first; the Moon’s nakshatra is more stable. After the map loads, open dashas for when the 10th activates, yogas for raja/dhana combinations, and shadbala if a planet looks strong by sign but weak by score. The calculator runs astronomy-engine (VSOP87) in your browser — educational Jyotish, not a job offer.',
  ],
  'seo.dashas.text': [
    'Dashas are the clock of a birth chart. Vimshottari’s 120-year sequence starts from the Moon’s nakshatra at birth; the planet that owns that nakshatra opens the mahadasha, then antardasha and finer levels nest inside it. Interpretation is not “good planet = good years.” Ask what that planet rules in your chart, which houses it sits in, and whether its period can deliver the 10th, 7th, or 2nd topics you care about.',
    'Career timing usually means the dashas of the 10th lord, planets in the 10th, the Amatyakaraka, or yogakaraka for the lagna — especially when those periods overlap a supportive Jupiter or Saturn transit. Marriage timing leans on the 7th lord, Venus, and Upapada activators. A bright yoga whose planets finished their mahadashas decades ago is biography, not a forecast.',
    'Astra lists Vimshottari plus classical alternatives (Yogini, Ashtottari, Chara, and conditional systems where the chart qualifies). Use one system as the spine — Vimshottari for most North Indian practice — and treat the others as cross-checks, not a second fate. Pair this page with the kundli and current transits; a soft transit inside a hard mahadasha is a good season in a hard decade.',
  ],
  'seo.compatibility.text': [
    'Kundli milan (gun milan) scores two Moon charts across eight Ashtakoota factors for a maximum of 36 gunas. Nadi (8) and Bhakoot (7) carry the heaviest traditional weight for health and emotional bonding; Gana (6) and Graha Maitri (5) describe temperament and mental wavelength. A total of 18+ is the usual minimum discussed for marriage talks — it is a filter, not a wedding licence.',
    'Rules that get skipped in thin tools: Manglik (Mars in 1, 2, 4, 7, 8, or 12) must be checked on both charts separately from the guna total; a high score with unmatched Manglik is incomplete advice. Nadi dosha is often waived when other factors compensate or when the same nadi appears for reasons classical texts allow — do not treat every red flag as absolute. Always confirm both birth times before freezing a score.',
    'Use this page beside the Navamsa (D9) and the 7th-house reading from each kundli. Guna milan answers “do the Moons cooperate?”; the D9 and dashas answer “will the marriage periods support what the Moons suggest?” Remedies and muhurta can support a workable match; they do not erase a chart conflict you have not examined. Calculations stay on your device.',
  ],
  'seo.choghadiya.text': [
    'Choghadiya divides the stretch from sunrise to sunset (and sunset to next sunrise) into eight roughly equal parts, each ruled by a weekday-linked sequence: Amrit and Shubh for supportive starts, Labh for gain-oriented errands, Char for travel, and Kaal/Rog/Udveg as times most people avoid for new contracts. Exact lengths change with season because they are fractions of the real day, not fixed 90-minute blocks.',
    'Hora is a different clock: twelve planetary hours of day and twelve of night in the Sun–Venus–Mercury–Moon–Saturn–Jupiter–Mars order, starting from the weekday lord. Use hora when you want a planet’s flavour for a task (Mercury for paperwork, Jupiter for teaching). Use choghadiya when the question is the vernacular “is this slot shubh for leaving the house / signing / starting?” Same sunrise data feeds both; they are not interchangeable labels.',
    'Cross-check Rahu Kalam from the panchang before you trust a green choghadiya alone. A Labh window that sits inside Rahu Kalam is a mixed signal — local custom usually defers to Rahu Kalam for openings. This page is electional support for the day you already chose, not a substitute for a full muhurta when the event is a wedding or griha pravesh.',
  ],
  'seo.panchang.text': [
    'The panchang is the Hindu almanac for one place and one date. Five limbs come from the sidereal Sun and Moon: tithi (each 12° of Moon minus Sun), vara (the weekday), nakshatra (the Moon’s lunar mansion), yoga (Sun plus Moon, in 27 parts), and karana (half a tithi). Sunrise and sunset at the latitude you choose set the length of the day. Rahu Kalam, Gulika, Yamaganda, and Abhijit are fractions of that day, so they move with the season and the city.',
    'A tithi often starts and ends in the middle of a civil date. If a vrata or a wedding needs a particular tithi, use the end time on this page, not the printed date alone. When location access is off, the default city is New Delhi. The positions use the Lahiri ayanamsa and astronomy-engine (VSOP87 / modern lunar models), and the arithmetic stays in your browser. The panchang tells you the quality of a clock time. It does not promise the outcome of what you start then.',
  ],
  'seo.muhurta.text': [
    'Muhurta is electional astrology: choosing a clock time to start something, instead of reading a birth chart. The usual inputs are the weekday lord, the tithi, the nakshatra, the yoga, the karana, and the Moon’s sign relative to the thing being started. A marriage muhurta also has to avoid Bhadra (Vishti karana), an unsuitable yoga, and Rahu Kalam, and it has to suit both charts if you already have them.',
    'This finder lists windows from sunrise to sunrise for the city you set, using the same panchang engine as the daily almanac. A window marked favourable is favourable for starting, not a guarantee about the years that follow. If the birth charts are already known, run kundli milan as well — a pretty muhurta does not repair a serious dosha, and a dosha does not make every muhurta useless. Birth-time error does not affect this page, because it is about the sky now, not about a lagna.',
  ],
  'seo.ashtakavarga.text': [
    'Ashtakavarga is Parashara’s point system. Each of the seven planets, plus the lagna, contributes bindus (benefic points) to the twelve signs. A sign’s Sarvashtakavarga (SAV) total is the sum of those contributions. The practical rule used on this page: a sign above 28 bindus supports a transit and a planet placed there; a sign well below 28 is where effort leaks. The individual planet’s own bindu table (Bhinnashtakavarga) says whether that planet, not the sign, is comfortable.',
    'The calculator builds the tables from the chart’s sign positions. Use it when a transit looks frightening or a planet looks weak by sign but the bindus disagree — that disagreement is the useful part. Ashtakavarga does not replace dignity, aspects, or dasha. A debilitated planet in a high-bindu sign is still debilitated; it simply has more material to work with. Scores are calculated in the browser from the birth data you entered.',
  ],
  'seo.shadbala.text': [
    'Shadbala is the six-fold strength of a planet, in the units Parashara uses (virupas, grouped into rupas). The six parts are sthana bala (position, including exaltation and own sign), dig bala (direction — Jupiter and Mercury want the 1st, Venus and the Moon the 4th, Saturn the 7th, Sun and Mars the 10th), kala bala (time, including day and night and the lunar phase), cheshta bala (motion, including retrograde), naisargika bala (the planet’s natural strength), and drik bala (aspects received).',
    'Each planet has a classical minimum. A planet under that minimum can still give results, but it gives them with effort, delay, or mixed quality. This page shows the six components so you can see why a planet is weak — a Sun that fails only dig bala is a different problem from a Sun that fails sthana bala. The figures are computed from the chart in your browser. They are a measure of capacity, not a score for happiness.',
  ],
  'seo.jaimini.text': [
    'Jaimini reads signs and their lords more than the planets as natural persons. The distinctive tool is the seven Chara Karakas: the seven planets sorted by how far they have travelled inside their sign. The planet with the highest degree is the Atmakaraka (the soul’s topic). The one with the lowest degree is the Darakaraka (the spouse as a significator). In between sit the career, the mother, the father, and the siblings, depending on the seven-karaka scheme.',
    'This page ranks those karakas from the longitudes in your chart and shows the Jaimini aspects (a different aspect system from Parashara: signs aspect signs). Use it beside the Parashari chart, not instead of it. If two planets are within a degree of each other, the karaka order can flip with a small birth-time error — check the degrees before you build a theory on who the Atmakaraka is. Calculation stays on your device.',
  ],
  'seo.career.text': [
    'Career in this system is not one yoga. It is the 10th house, the 10th lord, planets sitting in the 10th, the Dasamsa (D10), and the dasha that is running. The Amatyakaraka from Jaimini and the Shadbala of the 10th lord are supporting evidence. A strong 10th lord in a kendra during its own mahadasha is the usual picture of work that becomes a public role. A strong 10th that never gets a dasha stays a capacity you have to steer yourself.',
    'The reading on this page is assembled from those factors in the chart you calculated. It will name styles of work (administration, trade, teaching, land, service) from the planets involved. It will not name an employer or a salary. If the birth time is uncertain, the Dasamsa is the first thing to distrust; the 10th house of the D1 is more stable. Compare the result with the dasha timeline before you make a decision on the back of it.',
  ],
  'seo.wealth.text': [
    'Wealth in a Parashari chart is split on purpose. The 2nd house is what is stored: family money, savings, speech that earns. The 11th house is cash flow: income, gains, the network that pays. Dhana yogas form when the lords of these houses connect with the lagna or with a trikona lord. The Indu Lagna is a separate wealth ascendant from Uttara Kalamrita, used as a cross-check rather than as a second birth chart.',
    'This page looks for those connections and then asks whether the dasha of the yoga-forming planets is current or still ahead. A yoga whose planets have already finished their mahadashas is a story about the past, not a forecast. Nothing here is a financial plan. A chart can show earning power and still be paired with habits that spend the 11th into the 12th. The arithmetic uses your chart and does not leave the browser.',
  ],
  'seo.health.text': [
    'Health in Jyotish is read from the body (1st house and lagna lord), the disease (6th), and the crises (8th), plus the Moon for the mind that has to live with all three. Maraka lords — classically the lords of the 2nd and 7th — are timing planets for illness when a dasha brings them forward. They are not “death planets” sitting in every chart. Badhaka is the obstructing house, which changes with the type of lagna (movable, fixed, or dual).',
    'The notes on this page point at vulnerabilities and at the dashas that activate them. They are not a diagnosis and they are not a substitute for a doctor. A planet in the 6th often describes both a tendency and the kind of work that manages it — medicine, law, service — so do not read every 6th-house planet as an illness you already have. Birth time matters most for the lagna; the Moon’s sign is more stable if the time is slightly off.',
  ],
  'seo.predictions.text': [
    'Varshaphal is the Tajika annual chart: the moment the Sun returns to its exact natal longitude, cast for the place you are in that year. It is a chart for one year, not a replacement of the birth chart. The pieces this page calculates are the Muntha (a point that advances one sign a year from the birth lagna), the year lord, and the Tajika yogas between the annual planets. Sahams are the sensitive points for named topics.',
    'Read the year lord and the Muntha first. If both are well placed and the birth-chart dasha of the same year is also supportive, the year is coherent. If the annual chart is bright and the birth dasha is harsh, expect a good season inside a hard period, not a reversal of the period. The solar return time shifts with the year and the city. Recalculate it when you move. It is a timing sketch, not a list of events that must happen.',
  ],
  'seo.nadi.text': [
    'The technique on this page centres on the Bhrigu Bindu, the midpoint of Rahu and the Moon. In the nadi-style reading used here, the years when Jupiter or Saturn transits that degree are the years of concrete events — a move, a marriage, a loss, a change of work — rather than a mood. Gulika and Mandi, the Saturn-based upagrahas, mark the part of the day and the part of the chart associated with obstruction.',
    'The bindu is a single degree, so the transit is a window, not a whole sign. Check the orb and the dasha before you circle a year on a calendar. Gulika in a house describes pressure on that house’s topic; it does not by itself name a disaster. All of these points are derived from the birth chart and from current positions, calculated locally. Use them as a shortlist of years to look at, then confirm with the Vimshottari periods.',
  ],
  'seo.report.text': [
    'The full report is the same calculations as the individual tools, printed as one document: the birth chart, the yogas and doshas that actually formed, the dasha sequence, Shadbala, the current transits, and the career, wealth, and health notes. It is meant to be read in that order. A yoga at the top of the report that is not running in the dasha section is not “happening now”.',
    'Generate it only after the birth time and city are right. The report does not add a secret method the other pages lack; it stops you having to hold ten pages in your head. Interpretations follow the rules described on the methodology page (BPHS for yogas and dashas, Lahiri for the zodiac, astronomy-engine / VSOP87 for positions). It is an educational reading of a chart, not a prediction you should treat as certain.',
  ],
  'seo.hora.text': [
    'A hora is a planetary hour. The daylight between sunrise and sunset is divided into twelve hours, and the night into twelve more. They are not sixty-minute hours unless the day is exactly twelve hours long. The sequence of lords is fixed — Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars — and the first hora of the day belongs to the weekday lord. Sunday starts with the Sun, Monday with the Moon, and so on.',
    'People use the hora to match a task to a planet: the Sun for authority and government, Jupiter for study and ceremony, Venus for agreement and art, Mercury for trade and writing, Mars for work that needs force, the Moon for care and the public, Saturn for labour that can be slow. This page computes the hours from today’s sunrise and sunset at your location. A favourable hora will not rescue a tithi you were told to avoid. Check the panchang as well when the task is a ceremony.',
  ],
  'seo.atmakaraka.text': [
    'The Atmakaraka is the planet that has travelled farthest inside its own sign — the highest degree among the seven Chara Karakas, Rahu excluded in the seven-planet scheme this page uses. Jaimini treats it as the soul’s significator: the topic that person cannot put down. The sign it occupies in the Navamsa is the Karakamsha, which is then read as a lagna for the soul’s path and for the Ishta Devata.',
    'Because the ranking is by degree, two planets near the end of their signs can swap the title if the birth time shifts the longitudes. Look at the degrees on this page before you build a story. The Atmakaraka’s house in the birth chart shows where that obsession lands in ordinary life; the Karakamsha shows what it is for. Neither one replaces the lagna. Calculate both from the same chart, in the browser, and read them together.',
  ],
  'seo.darakaraka.text': [
    'The Darakaraka is the planet with the lowest degree among the seven Chara Karakas. In Jaimini it signifies the spouse — not the 7th house itself, but the planet that plays the spouse’s role. Its sign describes manner and appearance in a general way; its house shows where the marriage is lived (a 10th-house Darakaraka often marries into work; a 9th-house one often across a distance or a tradition).',
    'Confirm it with the 7th lord, Venus, and the Upapada before you describe a person who does not exist yet. The Darakaraka is the weakest planet by degree, so it is sensitive to birth-time error in the same way as the Atmakaraka: if two planets are both under a few degrees, the title can flip. The page shows the degrees so you can see the margin. This is a significator, not a matchmaking result.',
  ],
  'seo.upapada.text': [
    'The Upapada is the arudha of the 12th house. Jaimini uses it for marriage as it shows up in public: the circumstances of the wedding, the spouse’s family, and whether the marriage is stable. The second house from the Upapada is the one read for how long the marriage holds and what sustains it. Planets in that second house matter as much as the Upapada sign itself.',
    'You need a reliable birth time, because arudhas are counted from house cusps. If the lagna is uncertain, do not lean on this page; use the 7th house of the D1, which moves more slowly. Read the Upapada with the Darakaraka. When they describe the same kind of spouse, the indication is stronger. When they contradict each other, the birth time or the house system is the first thing to recheck. The figure is calculated from your chart on this device.',
  ],
  'seo.karakamsha.text': [
    'The Karakamsha is the Navamsa sign of the Atmakaraka, used as a lagna. From it, Jaimini reads the soul’s direction, the kind of work that feels like a calling rather than a job, and the Ishta Devata — the form of the divine associated with the Atmakaraka’s nature. Houses counted from the Karakamsha are a separate chart from the birth lagna, and they answer different questions.',
    'Get the Atmakaraka right first. If the karaka order is unstable because two planets have nearly the same degree, the Karakamsha will jump by a whole navamsa and the reading changes. This page shows the sign and the houses from it so you can see the structure, not a slogan. It is a devotional and vocational cross-check, not a substitute for the D10 when the question is simply “what is my job”.',
  ],
  'seo.arudha-pada.text': [
    'An arudha pada is the sign that shows how a house appears to other people, as distinct from how that house actually works. The Arudha Lagna (A1) is the public image. A7 is the visible partnership, A10 the reputation of the career, A12 the Upapada used for marriage. The rule of calculation: count from the house to its lord, then the same number of signs again. If you land on the house itself or the 7th from it, special exceptions in the texts move the arudha.',
    'This page lists those padas from the chart. Use them when the life and the reputation do not match — a strong 10th with a weak A10 is competence without recognition, and the reverse is also common. Arudhas move when the lagna moves, so an uncertain birth time makes the whole table uncertain. They describe perception. They do not create the event. Pair them with the house itself before you act on them.',
  ],
  'seo.varshphal.text': [
    'Varshphal, or Varshaphal, is the Tajika solar return. The chart is cast for the exact moment the Sun this year reaches the longitude it held at birth. The Muntha is the progressed lagna, one sign per year from the birth ascendant. The year lord is the planet that rules the annual chart’s rising sign in the Tajika scheme, and the Tajika yogas are the aspect patterns — including ithasala, the applying connection that Tajika treats as an event forming.',
    'Use the annual chart to describe the season, and the birth chart’s dasha to describe the decade. When they agree, plan. When they conflict, the dasha usually sets the ceiling and the Varshphal sets the furniture. Recalculate if you spend the birthday in a different city; the ascendant of the return depends on the place. The positions use the same ephemeris as the rest of the site. Nothing in the year chart is fated in the strong sense — it is a map of emphasis.',
  ],
  'seo.yogas.text': [
    'Yogas are formulas in the birth chart: specific planet–house patterns that classical texts treat as amplifiers. Raja yogas (kendra lords with trikona lords) speak to authority and public role; dhana yogas (2nd/11th with lagna or trikona) to earning power. A yoga whose planets never get a dasha stays capacity — timing is half the reading.',
    'Doshas are the friction side: Manglik (Mars in 1/2/4/7/8/12), Kaal Sarp (planets between Rahu–Ketu), and related checks. Many charts show a dosha with classical cancellations; the page lists presence and cancellations so you do not treat every red flag as destiny. Career queries should still privilege the 10th and dashas over a single yoga name.',
    'Astra scans 60+ patterns from BPHS-style rules on the chart you calculated in the browser. Open kundli for the map, dashas for when a yoga can act, and remedies only after you know which planet is actually weak. Educational Jyotish — not a guarantee of fame or wealth.',
  ],
  'seo.horoscope.text': [
    'This daily rashifal is a Moon-sign transit reading, not a personalised birth-chart prediction. You pick the rashi of your birth Moon (or, if you do not know it, the Sun sign — and you should know those are different). The notes for career, money, and the day ahead come from the planets currently transiting that sign and the houses counted from it, using Lahiri longitudes for today.',
    'A daily note is a weather report. It will not override a mahadasha, a Sade Sati, or a dosha in the birth chart. If the day described here and the dasha you are actually running disagree, believe the dasha and use this page for tone and timing inside the week. The twelve signs are updated from the same ephemeris as the panchang. For a reading that uses your birth time, generate the kundli instead of staying on the daily page.',
  ],
  'seo.matrixChart.text': [
    'The Matrix of Destiny on this site is a numerology chart, not a Jyotish chart. It reduces the day, month, and year of birth to numbers and places those numbers on an octagram whose points are named after the 22 Major Arcana. The corners used here are the day (body), the month, the year, a karmic point, and a centre. Lines across the figure are read for money, relationships, and a “karmic tail”.',
    'You only need a date, not a birth time, which is why the result is stable when the clock time is unknown. It will not agree or disagree with the kundli in any technical way — the two systems do not share planets. Read a point as a theme for that corner of the figure, then open the arcana note for the number. It is a reflective map. It is not a prediction of events and it does not replace the Vedic chart when you have a birth time.',
  ],
  'seo.matrixHealth.text': [
    'The health view takes the same birth-date numbers as the Matrix chart and lays them against seven centres, from the base of the spine to the crown. Each centre is given three numbers — physical, energy, and emotion — so you can see which part of the figure is loud. A repeated number is emphasis. A missing number is a topic the date does not reinforce.',
    'Nothing on this page is a medical finding. A “weak” centre in a numerology figure is not an organ to treat. Use it as a prompt for rest, attention, or a conversation with a clinician if you already have a symptom. The numbers come only from the birth date, calculated in the browser, and they do not change with diet, medicine, or the Vedic 6th house. For a chart that uses the body as the 1st house, use the kundli health notes instead.',
  ],
  'seo.matrixTimeline.text': [
    'The timeline spreads the Matrix numbers across age. Each year of life is assigned an arcana from the birth date and the year number, so the figure changes on the birthday rather than on 1 January. The point of the page is to see which themes repeat at which ages, and which year you are in now.',
    'A year number describes emphasis, not an event. People with the same birth date share the same timeline, which is the limit of any system that ignores birth time and place. Use it to notice a pattern — a run of years with the same theme — and then look at the Vedic dasha if you want timing that is actually yours. The sequence is calculated on your device from the date you entered.',
  ],
  'seo.matrixCompat.text': [
    'Matrix compatibility overlays two birth-date octagrams and compares the numbers on the relationship lines: the sky and earth lines, the male and female lines in the traditional labelling of this system, and the union point. Where the numbers match or form a pair the method treats as supportive, the page says so. Where they grind, it says that too.',
    'This is a date-to-date comparison. It does not see the 7th house, the Navamsa, or Mangal Dosha. Two people can score gently here and still have a difficult Vedic match, or the reverse. If the decision is a marriage, run kundli milan with both birth times and use this page only as a second, coarser view. The overlay is calculated in the browser from the two dates. It is not a verdict.',
  ],
  'seo.western.lilith.text': [
    'Black Moon Lilith (Mean Lilith) is the Moon’s apogee — the farthest point of the lunar orbit. Astrologers treat it as a psychological sensitive point for autonomy, desire, and the parts of the psyche that refuse to be polite.',
    'This calculator places Lilith in zodiac sign and degree from your birth time using the same astronomy stack as other Astra charts. Read the sign for the style of the theme; pair it with house context from a full chart when you need “where in life.”',
    'Lilith is interpretive, not a physical body with gravity like the planets. Use the result as a study prompt beside Chiron, the lunar nodes, and your natal Moon — not as a verdict about character.',
  ],
  'seo.western.chiron.text': [
    'Chiron (2060) is a small body between Saturn and Uranus nicknamed the Wounded Healer. In a natal chart it often marks a tender skill: the place where pain becomes competence that helps others.',
    'Enter birth details to find Chiron’s sign. The sign colours the wound/gift story; house placement (from a full chart) shows the life area. Chiron’s ~50-year orbit means whole generations share sign themes.',
    'Treat Chiron as educational astrology. It does not diagnose mental or physical health. Cross-read with Saturn (structure) and the Moon (needs) before drawing strong conclusions.',
  ],
  'seo.western.saturnReturn.text': [
    'A Saturn Return happens when transiting Saturn returns to the longitude it held at birth — about every 29.5 years. The first return (late 20s) often coincides with adult commitments; the second (late 50s) with legacy and pruning; a third is rarer.',
    'This page estimates return windows from your natal Saturn. Exact hits can include retrograde revisits, so expect a season rather than a single day. Pair dates with career and relationship context you already know.',
    'Saturn themes are responsibility and consequence, not punishment. Vedic readers often compare this timeline with Sade Sati and dashas; Western readers pair it with progressed charts. Calculations stay in your browser.',
  ],
  'seo.western.northNode.text': [
    'The North Node (Rahu in Vedic naming) is one of the lunar nodes where the Moon’s orbit crosses the ecliptic. Western evolutionary astrology reads it as growth direction; the South Node opposite as familiar default.',
    'This calculator returns your North Node sign from the birth chart. Growth language is metaphorical: “develop these qualities” is a practice frame, not a guaranteed fate.',
    'For karmic node work in the Jyotish sense, also open the Vedic kundli (Rahu/Ketu) and nakshatra tools. Same sky, different interpretive dictionaries — keep the systems labelled.',
  ],
  'seo.western.synastry.text': [
    'Synastry overlays two birth charts to study attraction, friction, and support. Conjunctions intensify; trines ease; squares demand growth; oppositions polarize. Venus–Mars and Moon contacts are the usual chemistry checklist.',
    'Use the aspect list as a conversation map, not a compatibility score. House overlays (one person’s planets in the other’s houses) often matter as much as aspect orbs.',
    'For Indian marriage workflows, also run Kundli Milan. Synastry and gun milan answer different questions. Neither replaces consent, timing, or shared values.',
  ],
  'seo.numerology.hub.text': [
    'Pythagorean numerology assigns letters A–Z to numbers 1–9 and reduces birth dates and names to core digits, keeping Master Numbers 11, 22, and 33 unreduced when they appear.',
    'This hub calculates Life Path (birth date), Destiny/Expression (birth name), Personal Year (current cycle), and the Lo Shu Grid so you can see the profile together instead of hopping tools.',
    'Numbers here are symbolic frameworks for reflection. They are not financial, medical, or legal advice. Keep birth-name spelling consistent with the certificate when Destiny is the question.',
  ],
  'seo.numerology.lifePath.text': [
    'Life Path is the primary Pythagorean number from your full date of birth. Reduce month, day, and year (honouring master numbers), then reduce the total to 1–9 or keep 11/22/33.',
    'Each digit sketches a practice theme — independence (1), cooperation (2), creative expression (3), and so on. Career and relationship blurbs on this page are educational archetypes, not predictions.',
    'Life Path does not change with marriage names. If the birth time is unknown, the date alone still yields Life Path; other astrology tools may need a time for houses.',
  ],
  'seo.numerology.destiny.text': [
    'Destiny (Expression) Number comes from the full birth name: each letter maps to a Pythagorean value, then the sum reduces to a digit or master number.',
    'Where Life Path describes the road, Destiny describes the toolkit — talents and the impression you tend to make. Spelling and middle names change the total, so use the legal birth name when you can.',
    'This calculator stays on-device. Compare Destiny with Life Path for “purpose vs style,” and with Personal Year for timing flavour in the current calendar year.',
  ],
  'seo.numerology.personalYear.text': [
    'Personal Year sits inside a repeating 1–9 cycle. Add birth month + birth day + the calendar year in question, then reduce. Year 1 themes initiation; Year 9 themes completion.',
    'Use it as a pacing guide for projects and rest, not as a guarantee of events. Monthly personal numbers refine the year if you want finer grain.',
    'Vedic timing (dashas/transits) is a different clock. If you use both, label which system you are following for a decision so you do not mix metaphors.',
  ],
  'seo.numerology.loShu.text': [
    'The Lo Shu Grid places digits from your birth date into a 3×3 square historically linked to the Lo River diagram. Mental, emotional, and practical planes are read from rows and columns.',
    'Missing numbers highlight development edges; repeated numbers show concentration. Arrows (patterns across cells) are modern teaching overlays — useful mnemonics, not ancient law.',
    'Generate the grid from DD/MM/YYYY digits exactly as entered. Pair it with Life Path for a fuller numerology sketch; keep expectations educational.',
  ],
  'seo.kp.text': [
    'Krishnamurti Paddhati (KP) refines Jyotish with Nakshatra sub-lords: each star is split into nine Vimshottari-ruled parts so a cusp or planet gets a sign lord, star lord, and sub-lord.',
    'Astra’s KP view computes those lords from sidereal longitude with KP Ayanamsa. Classical KP studios often add Placidus cusps; we document that Placidus house cusps are not implemented here — use this as a sub-lord table.',
    'Read sub-lords for fructification questions (will this house’s topic actually run?) and pair with Vimshottari dashas. See Methodology for the astronomy and ayanamsa stack. Calculations stay in your browser.',
  ],
  'seo.nakshatra.text': [
    'Nakshatras are the 27 lunar mansions of ~13°20′ each. Your Janma Nakshatra is the Moon’s mansion at birth and colours temperament, yoni matching, and the start of Vimshottari dasha.',
    'Each mansion has four padas, a planetary lord, a deity, and traditional do’s and don’ts for muhurta. Career and marriage questions in India often ask for Moon nakshatra before finer vargas.',
    'This tool lists your Moon’s nakshatra and pada from the same ephemeris as the kundli. For essay-length deity and pada guides, open the individual /nakshatras/[slug] articles. Browser-only calculation.',
  ],
  'seo.sadeSati.text': [
    'Sade Sati is Saturn’s roughly 7.5-year walk through the 12th, 1st, and 2nd signs from the natal Moon. Rising, peak, and setting phases each last about 2.5 years as Saturn’s sidereal motion allows.',
    'This calculator compares current Saturn to your Moon sign and also flags related patterns such as Kantaka Shani and Dhaiya when they apply. Intensity varies with Ashtakavarga support and the dasha running at the same time.',
    'Saturn periods ask for structure and honesty, not panic. Remedies and charity are traditional supports; they do not delete the transit. Cross-check dashas and the full transit page before making major decisions.',
  ],
};
