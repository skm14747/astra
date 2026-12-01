/**
 * Combination-specific notes for all 108 planet-in-house placements.
 * These describe THIS planet IN THIS house — not the planet essay or house essay alone.
 * Sources: BPHS, Phaladeepika, Saravali house/planet rules; dig bala, upachaya, dusthana, maraka.
 */

export interface CombinationNote {
  reading: string;
  timing: string;
  caution: string;
}

type PlanetKey = 'sun' | 'moon' | 'mars' | 'mercury' | 'jupiter' | 'venus' | 'saturn' | 'rahu' | 'ketu';

const NOTES: Record<PlanetKey, Record<number, CombinationNote>> = {
  sun: {
    1: {
      reading:
        'Sun in the lagna puts the karaka of father, vitality, and authority into the house of body and temperament. The person is often recognised early for presence rather than for a title. Dig bala is not here — that belongs to the 10th — so the Sun in the 1st shows identity and stamina more than public office unless the 10th lord agrees. Own-sign Leo or exaltation in Aries lagna turns this into classical raja yoga material; Libra lagna makes the same Sun neecha and softens the authority story.',
      timing:
        'The six-year Sun mahadasha and its antardashas are the clearest tests of this lagna Sun: health, father, and how the person handles being seen. Transit Sun over the natal lagna each birthday year reactivates the theme. Next checks: lagna lord dignity, Saturn/Rahu aspects on the lagna, and whether the 9th (father/dharma) supports the solar promise.',
      caution:
        'Do not equate a bright lagna Sun with guaranteed leadership. Combust Mercury beside it, or Saturn aspecting the lagna, can make the person look authoritative while feeling blocked. Heart, bones, and right-eye themes deserve attention when malefics join the lagna Sun.',
    },
    2: {
      reading:
        'Sun in the 2nd (Dhana, also a maraka house) ties speech, family status, and accumulated wealth to solar themes — government pay, father’s resources, or a voice that carries rank. The native often speaks with finality; family pride and education values run hot. This is not dig bala and not an upachaya, so results depend heavily on whether the Sun is in a friendly sign and whether the 2nd lord is sound.',
      timing:
        'Sun dasha can bring family restructuring, eye/dental care costs, or income through administrative roles. Transit of Saturn or Rahu over the 2nd stresses speech and savings. Check the 11th (gains) and 9th (father’s fortune) before calling this a wealth yoga; a strong 2nd Sun with a weak 11th talks status without cash flow.',
      caution:
        'Harsh speech and ego around money are the usual shadow. As a maraka house occupant, the Sun can time health scares for the native or father when also linked to the 7th or 8th — treat that as a timing rule, not a doom reading.',
    },
    3: {
      reading:
        'Sun in the 3rd (Sahaja, upachaya) puts authority into courage, siblings, short travel, and skilled effort. Malefics improve in upachaya houses with age and work; a Sun here often becomes bolder after the twenties. Writing, media, sales, or sibling-led ventures carry a solar stamp — the person wants to own the message, not ghostwrite it.',
      timing:
        'Sun periods activate short journeys for status, sibling events, and courage tests. Mars and Mercury as co-significators of the 3rd should be checked: if they are weak, the Sun’s drive has no skills engine. Transit Sun through the 3rd each year is a short window for publishing or launching effort-based projects.',
      caution:
        'Sibling rivalry and dominating neighbours show when the Sun is afflicted. Ear and shoulder complaints are classical; do not ignore them during Sun antardasha. Upachaya does not cancel a neecha Sun — Libra Sun here still needs Neecha Bhanga analysis.',
    },
    4: {
      reading:
        'Sun in the 4th (Sukha, kendra) brings fatherly authority into home, mother, vehicles, and emotional base — often a household run with rules, government quarters, or property linked to father’s status. The Moon’s dig bala is the 4th, not the Sun’s, so a solar 4th can feel hot domestically: pride in the house, friction with mother if aspects are harsh.',
      timing:
        'Sun dasha may move residence, change vehicles, or put the mother–father dynamic on stage. Check the Moon and 4th lord together with this Sun; the three tell one domestic story. Transit Saturn through the 4th over a natal Sun there is a classic pressure on home peace.',
      caution:
        'Heart and chest themes rise when the Sun sits in the house of chest and comfort. An afflicted 4th Sun can show a controlling domestic style or education interrupted by ego clashes. Do not promise “happy home” from house number alone.',
    },
    5: {
      reading:
        'Sun in the 5th (Putra, trikona) links authority to intelligence, children, romance, and purva punya. The person may teach, advise, or speculate with a commanding style. Children often carry solar traits — confident, status-conscious — when the Sun is strong. Trikona placement is judged generously in the texts, but children and romance are separate results; dignity decides which dominates.',
      timing:
        'Sun periods highlight exams, creative launches, or events with children. Check the 5th lord and Jupiter (putra karaka) before predicting progeny outcomes. Transit Jupiter over this Sun can open education or advisory opportunities; Saturn over it can delay romance or first child without denying them.',
      caution:
        'Ego in romance and authoritarian parenting are the common traps. Stomach and “pitta” complaints follow an afflicted 5th Sun. Speculative losses come when the Sun is weak but the native still bets from pride rather than analysis.',
    },
    6: {
      reading:
        'Sun in the 6th (Ari — dusthana and upachaya) is a classical placement for defeating competition through authority: law, medicine, police, administration, or disciplined service. Dusthana shows the battlefield; upachaya shows improvement with effort. The Sun here often describes both the capacity to fight and the health vulnerabilities tied to overwork and pitta.',
      timing:
        'Sun dasha can bring legal wins, workplace rank, or chronic digestive/heart strain — often both. Check the 6th lord and Mars (enemies/surgery) with this Sun. Transit of the Sun through the 6th each year is a short window for health discipline and clearing debts or enemies.',
      caution:
        'Victory yoga does not mean unchecked health. An afflicted 6th Sun may show paternal illness themes or fights with subordinates. Service roles suit this Sun; ego battles with bosses do not.',
    },
    7: {
      reading:
        'Sun in the 7th (Yuvati — kendra and maraka) aspects the lagna and colours marriage and open partnerships with authority. Spouse may be older, government-linked, or strongly independent. The Sun’s full aspect on the 1st raises the native’s visibility through the partner. This is not Venus’s dig bala house; solar 7th is about status in partnership more than soft agreement.',
      timing:
        'Sun periods often time marriage negotiations, business partners with rank, or public one-to-one conflicts. Always cross-check the 7th lord, Venus, and Navamsa (D9) before locking a marriage prediction. Transit Saturn over a 7th-house Sun delays or tests the partnership contract.',
      caution:
        'Domineering behaviour and choosiness delay commitment when the Sun is strong but unafflicted by softer benefics. As maraka, linked Sun–7th periods can coincide with health events for the native or spouse — read with the lagna lord, not in isolation.',
    },
    8: {
      reading:
        'Sun in the 8th (Randhra, dusthana) pushes solar themes into longevity, inheritance, research, and sudden status shifts. Father’s secrets, government research, or occult/administrative investigation appear in strong charts. Inheritance from the paternal side is a classical hint when the Sun and 8th lord cooperate. Dusthana placement makes results abrupt rather than steady.',
      timing:
        'Sun dasha can bring inheritance paperwork, surgery for self or father, or a dramatic career pivot through crisis. Check the 8th lord, lagna lord, and ayur bal indicators before speaking of longevity. Eclipses on this degree are short but sharp triggers.',
      caution:
        'Do not over-read death from an 8th-house Sun. More often it shows power struggles over shared resources and a life that reinvents after a break. Affliction can strain father’s longevity themes — verify with the 9th and Sun’s aspects.',
    },
    9: {
      reading:
        'Sun in the 9th (Dharma, trikona) is a classical father–fortune–guru combination. The father is often authoritative or government-placed; higher education and dharmic leadership come naturally when the Sun has dignity. Trikona Sun is judged as fortune through righteous authority, not luck by chance. Long journeys for status or pilgrimage with purpose fit this map.',
      timing:
        'Sun periods activate father events, higher studies, or recognition through teaching/law. Check the 9th lord and Jupiter; a strong 9th Sun with a ruined 9th lord promises less than the house alone suggests. Transit Jupiter over this Sun expands fortune themes; Saturn can estrange the father temporarily.',
      caution:
        'Dogmatism and spiritual pride appear when the Sun is afflicted. A weak 9th Sun can show distance from father or conflict with gurus — repair that with remedies and 9th-lord timing, not fatalism.',
    },
    10: {
      reading:
        'Sun in the 10th (Karma) is the Sun’s dig bala house — directional strength for career, government, and public authority. This is one of the strongest single placements for visible profession: politics, administration, corporate leadership, or any role where the person is the face of the work. The 10th is both kendra and upachaya, so effort compounds into status.',
      timing:
        'Sun mahadasha is often the career peak window for this chart. Check Dasamsa (D10) and the 10th lord: dig bala without a supporting 10th lord can give ambition without a stable title. Annual solar return and transit Sun over the natal 10th Sun mark promotion years.',
      caution:
        'Ego clashes with bosses and ethical shortcuts for status are the failure modes. Health may be sacrificed to work when Mars or Saturn also sit in the 10th. Dig bala does not cancel neecha — Libra Sun in the 10th still needs cancellation analysis.',
    },
    11: {
      reading:
        'Sun in the 11th (Labha, upachaya) ties gains, elder siblings, and networks to solar authority — income through government, leadership circles, or high-status friends. Desires are large and status-linked. Upachaya nature means gains often improve after sustained effort; early life may show ambition ahead of delivery.',
      timing:
        'Sun periods bring networking payoffs, elder-sibling events, or fulfilment of a long-held status goal. Check the 2nd (savings) against this 11th Sun: strong Labha with weak Dhana earns and spends. Transit Jupiter over the 11th Sun is a classic gain window.',
      caution:
        'Friends in power can become rivals when the Sun is afflicted. Gains that require ego compromise create later regret. Elder-sibling friction is common if Mars or Saturn aspects this Sun.',
    },
    12: {
      reading:
        'Sun in the 12th (Vyaya, dusthana) directs authority into foreign lands, hospitals, ashrams, research isolation, or expenditure on status abroad. Father may live away or work overseas. Spiritual authority and surrender of ego are the constructive readings; wasteful spending on pride is the shadow. Liberation themes appear when the Sun has sattvic company.',
      timing:
        'Sun dasha often times foreign posting, retreat, or heavy expenditure tied to father/status. Check the 12th lord and whether the 9th/10th support foreign career versus plain loss. Transit Rahu/Ketu over this Sun can trigger exile-like career moves or spiritual crisis.',
      caution:
        'Low vitality, eye strain, and estrangement from father are classical warnings when afflicted. Do not romanticise every 12th Sun as “moksha” — many charts simply show work abroad with high living costs.',
    },
  },

  moon: {
    1: {
      reading:
        'Moon in the lagna makes the mind and public face the same house: mood, attractiveness, and changeability sit on the body. The person is often popular and emotionally readable. Dig bala for the Moon is the 4th, not the 1st, so lagna Moon shows social/emotional visibility more than deep domestic peace unless Cancer rises or the Moon is exalted in Taurus lagna.',
      timing:
        'Moon mahadasha (ten years) and monthly lunar cycles colour health and reputation. Paksha matters: a bright Moon here gives charm; a dark combust Moon gives anxiety in the same house. Check the lagna lord and Saturn’s aspect — Sade Sati from this Moon hits identity hard.',
      caution:
        'Identity shifts with mood when the Moon is waning or afflicted by Rahu/Ketu. Water retention and mental restlessness are physical tells. Do not read public appeal as emotional stability.',
    },
    2: {
      reading:
        'Moon in the 2nd links family wealth, food, and speech to the mind — musical or soft speech, emotional eating, and money that fluctuates with feelings. Family environment shapes the native’s sense of security. Maraka house occupancy means lunar periods can also time vulnerability; that is technical, not a reason to fear the placement.',
      timing:
        'Moon periods bring family cash events, diet changes, and speech-related opportunities (teaching, counselling, food business). Check the 2nd lord and Venus for lasting wealth versus mood-based spending. Transit Saturn over this Moon stresses family peace and savings.',
      caution:
        'Financial anxiety and emotional speech cut both ways. A weak Moon here can show unstable early family or inconsistent education funding. Guard against reading every money mood as permanent poverty.',
    },
    3: {
      reading:
        'Moon in the 3rd (upachaya) puts emotional courage into writing, siblings, and short travel. Communication is mood-coloured but can become a craft with age. Younger siblings often feature in the life story. Upachaya Moon improves when the person keeps producing rather than waiting to “feel ready.”',
      timing:
        'Moon dasha activates sibling bonds, short trips for emotional reasons, and publishing or performance. Mercury’s condition decides whether the feelings become clear words. Monthly Moon transits through the 3rd are small courage windows.',
      caution:
        'Nervous energy and sibling jealousy appear under affliction. Restless short travel can become escapism. Ears and arms need care in hard lunar antardashas.',
    },
    4: {
      reading:
        'Moon in the 4th is the Moon’s dig bala house — directional strength for mother, home, property, and sukha. This is a classical comfort and emotional-rooting placement when the Moon is bright and well-aspected. Own-sign Cancer or exaltation in Taurus here is textbook Sukha Yoga material. The house and the karaka agree, which is why texts praise this combination.',
      timing:
        'Moon periods buy property, deepen mother bonds, or settle the person domestically. Check the 4th lord and whether the Moon is waxing. Transit Saturn over a 4th Moon (and Sade Sati) is the main stress test on home peace.',
      caution:
        'A dark or Rahu-afflicted 4th Moon can still disturb the mother and create residential instability despite dig bala. Dig bala is strength of direction, not automatic immunity from affliction.',
    },
    5: {
      reading:
        'Moon in the 5th ties mind to children, romance, creativity, and mantra. Emotional intelligence and artistic imagination are loud. Romance is felt deeply; children need emotional presence. Trikona Moon is generally protective for intelligence, but progeny results still need Jupiter and the 5th lord.',
      timing:
        'Moon dasha highlights pregnancy themes, creative output, or speculative decisions made from feeling. Check Jupiter before promising children. Transit of Rahu over this Moon can intensify romance drama or creative obsession.',
      caution:
        'Anxiety about children and emotional drama in love are the shadows. Stomach and mind move together here — treat gut health as mental hygiene during hard Moon periods.',
    },
    6: {
      reading:
        'Moon in the 6th (dusthana + upachaya) shows service through care — nursing, counselling, hospitality — and a mind that absorbs workplace conflict. Enemies are often overcome through public sympathy rather than force. Health sensitivity is real: the Moon here describes both the healer and the person who catches others’ stress.',
      timing:
        'Moon periods can bring service promotions or health anxiety spikes. Check Mars and the 6th lord for disease versus victory. Daily routine and diet become medical factors in Moon antardasha.',
      caution:
        'Do not confuse empathy with poor boundaries. Digestive and fluid-balance issues follow an afflicted 6th Moon. Upachaya improvement requires actual service discipline, not worry alone.',
    },
    7: {
      reading:
        'Moon in the 7th makes partnership the emotional centre — spouse is nurturing or publicly visible, and the native seeks mirroring in marriage. Kendra Moon here supports public-facing business and counselling partnerships. Maraka status means lunar periods can also time health for the couple; read with lagna strength.',
      timing:
        'Moon dasha often times marriage, public partnerships, or emotional renegotiation of the contract. Venus, 7th lord, and D9 remain mandatory checks. Transit Saturn over the 7th Moon is a maturity test for the relationship.',
      caution:
        'Emotional dependency and partner moodiness are common. Multiple attachments appear when the Moon is afflicted by Mars or Rahu. Public image of the couple can outweigh private peace if the Moon is only strong by aspect from benefics in open houses.',
    },
    8: {
      reading:
        'Moon in the 8th takes the mind into transformation, occult interest, inheritance from the maternal line, and emotional crisis as a teacher. Intuition about hidden matters is strong. Dusthana Moon is easy to over-read; in practice it often shows resilience earned through upheaval rather than constant misery.',
      timing:
        'Moon periods can unlock inheritance, therapy breakthroughs, or sudden emotional resets. Check the 8th lord and mother’s chart themes via the 4th. Eclipses on this Moon are psychologically loud.',
      caution:
        'Fear, anxiety, and mother’s health worries rise under affliction. Mental health support during Moon–Saturn or Moon–Rahu periods is practical Jyotish, not weakness. Longevity talk needs lagna and 8th lord — not Moon alone.',
    },
    9: {
      reading:
        'Moon in the 9th links fortune, father, guru, and long travel to the emotional mind — faith is heart-centred, mother may be spiritually inclined, and pilgrimages feel necessary. Trikona Moon supports dharma through feeling rather than dogma when unafflicted.',
      timing:
        'Moon dasha brings travel for meaning, guru meetings, or mother–father emotional themes. Check the 9th lord and Jupiter. Transit Jupiter over this Moon expands faith and fortune; Saturn can create disillusionment that later matures belief.',
      caution:
        'Conflicting feelings about religion and guru disappointment appear when afflicted. Do not confuse emotional highs on pilgrimage with a stable 9th-lord yoga.',
    },
    10: {
      reading:
        'Moon in the 10th puts the public and emotions into career — hospitality, real estate, food, nursing, politics with popular appeal, or any profession that needs a human face. Fame comes through emotional connection more than cold authority. The 10th is upachaya, so reputation can grow with consistent public work.',
      timing:
        'Moon periods shift career toward public or caregiving roles. Check the 10th lord and D10. Monthly full Moons over this degree can mark visibility spikes if the Moon is strong.',
      caution:
        'Career mood swings and oversharing at work are risks. Separating private feeling from public role is the skill this placement must learn. A weak 10th Moon can show fluctuating job status tied to public opinion.',
    },
    11: {
      reading:
        'Moon in the 11th (upachaya) draws income and fulfilment through networks, women, food/hospitality circles, or elder siblings. Desires are emotional; gains often arrive via people who feel like family. Cash flow improves when the native maintains the network rather than withdrawing.',
      timing:
        'Moon dasha can fulfil a long desire or bring income through public/women-related work. Check the 2nd for retention. Transit Jupiter over the 11th Moon is a gains window; Saturn can thin the friend circle temporarily.',
      caution:
        'Emotional dependency on friends and fluctuating income follow affliction. Elder-sibling bonds may be needy. Do not treat every social high as durable Labha yoga.',
    },
    12: {
      reading:
        'Moon in the 12th turns the mind toward foreign residence, sleep, charity, dreams, and private expense. Spiritual emotion and vivid dreaming are constructive; insomnia and emotional isolation are the shadow. Mother may live abroad or feel emotionally distant. Dusthana Moon here asks whether expense and solitude have purpose.',
      timing:
        'Moon periods often time foreign moves, retreat, or heavy emotional expenditure. Check the 12th lord and whether 3rd/9th support travel versus loss. Transit Ketu over this Moon can deepen meditation or detachment abruptly.',
      caution:
        'Sleep hygiene and mental peace need conscious work. Do not read every 12th Moon as moksha — many charts show homesickness and night anxiety until the Moon is supported by benefics or a strong 12th lord.',
    },
  },

  mars: {
    1: {
      reading:
        'Mars in the lagna gives athletic drive, competitive face, and visible courage — also a classical Mangal Dosha position. The body runs hot; scars or marks on head/face appear in many texts. Dig bala for Mars is the 10th, so lagna Mars is temperament and vitality more than polished career authority unless the 10th agrees.',
      timing:
        'Mars mahadasha (seven years) tests anger, accidents, and initiative. Marriage timing must include Manglik cancellation checks (Jupiter aspect, own/exalted Mars, partner’s Mars, etc.). Transit Mars returns to the lagna roughly every two years as short courage/conflict windows.',
      caution:
        'Aggression and accident-proneness are real when afflicted. Manglik status is a timing/compatibility factor, not a lifelong ban. Separate “strong Mars personality” from “marriage delay” — both can be true.',
    },
    2: {
      reading:
        'Mars in the 2nd fuels speech with heat, family arguments, and wealth through land, military, engineering, or hard effort. Another Manglik house. The voice commands or wounds; family is action-oriented. Maraka house plus Mars needs careful health timing in Mars periods.',
      timing:
        'Mars dasha can bring earned wealth spikes and family quarrels in the same stretch. Check the 2nd lord and Venus for speech polish. Transit Mars over natal 2nd Mars inflames money fights briefly.',
      caution:
        'Harsh speech and dental/eye issues are classical. Impulsive spending after aggressive earning undoes Labha. Treat family conflict as a Mars skill to manage, not as destiny.',
    },
    3: {
      reading:
        'Mars in the 3rd (upachaya) is often excellent for courage, sports, military writing, and bold siblings. Effort compounds; malefics here gain with age. Hands, arms, and short adventurous travel carry Mars signatures. This is not a standard Manglik house — read courage without forcing marriage dosha.',
      timing:
        'Mars periods push bold initiatives, sibling competition, and skill-based wins. Mercury decides whether courage becomes strategy. Transit Mars through the 3rd is a short action window for launches.',
      caution:
        'Sibling fights and injuries to arms/ears appear under affliction. Upachaya improvement still needs skill practice — raw anger is not the yoga.',
    },
    4: {
      reading:
        'Mars in the 4th energises property, vehicles, and domestic climate — construction, real estate, or a restless home. Classical Manglik house. Mother relationship can be heated; education may be interrupted by conflict. Kendra Mars is visible in where the person lives and drives.',
      timing:
        'Mars dasha often buys land/vehicles or sparks domestic conflict. Check Moon and 4th lord with this Mars. Transit Saturn over 4th Mars pressures home and chest health.',
      caution:
        'Domestic peace requires anger management. Chest injuries and blood pressure themes rise when afflicted. Manglik analysis applies for marriage; property yoga still depends on dignity and 4th lord.',
    },
    5: {
      reading:
        'Mars in the 5th sharpens competitive intellect, sports, strategy games, and strong-willed children. Romance is passionate. Trikona Mars can be productive for education when channelled; speculation becomes gambling when dignity is poor. Not a classical Manglik house by the common list.',
      timing:
        'Mars periods highlight exams, children events, or risky speculation. Check Jupiter and 5th lord for progeny. Transit Rahu over 5th Mars can create obsessive romance or speculative fever.',
      caution:
        'Stomach inflammation and fights with children follow affliction. Passionate romance without 7th support does not equal marriage yoga. Teach the intellect discipline before praising “sharp Mars.”',
    },
    6: {
      reading:
        'Mars in the 6th is a textbook victory placement — dusthana battlefield plus upachaya improvement. Military, surgery, police, competitive sports, and litigation favour a strong Mars here. The same planet describes the diseases it fights (blood, inflammation, injury).',
      timing:
        'Mars dasha brings competitive wins or surgical/health events. Check 6th lord and Sun. Transit Mars returns energise conflict clearing — use them, do not sleepwalk into office wars.',
      caution:
        'Workplace aggression and blood-related illness are the costs of unmanaged heat. Victory over enemies is not permission to create them. Service discipline turns this Mars into a professional asset.',
    },
    7: {
      reading:
        'Mars in the 7th is a major Manglik position: passionate marriage, dominant partnerships, and business drive with friction. Kendra + maraka. Spouse may be athletic, military, or assertive. The Mars aspect pattern (4th, 7th, 8th from itself) hits lagna, 10th, and 2nd — personality, career, and speech all feel the heat.',
      timing:
        'Mars periods time marriage events, partnership battles, or business launches with partners. Mandatory: Manglik cancellation, Venus, 7th lord, D9. Transit Saturn over 7th Mars matures or delays the contract.',
      caution:
        'Marital conflict and anger at partners are the headline risk. Multiple relationships appear when Mars is with Rahu. Health events for the couple can coincide with Mars–maraka periods — read with lagna lord.',
    },
    8: {
      reading:
        'Mars in the 8th (dusthana, Manglik) points to surgery, investigation, tantra, insurance, sudden crises, and hidden strength. Longevity themes are dramatic rather than fragile when Mars is strong. Inheritance fights and shared-resource conflict are common plots.',
      timing:
        'Mars dasha can bring operations, inheritance battles, or occult/technical research breakthroughs. Check 8th lord and lagna for ayur. Eclipses and Mars–Rahu periods over this degree are accident windows — practical caution, not panic.',
      caution:
        'Accident and piles/fistula lore in the classics is a prompt for preventive care, not a curse. Do not predict early death from 8th Mars alone. Channel into surgery, engineering forensics, or crisis management careers.',
    },
    9: {
      reading:
        'Mars in the 9th drives active dharma — father in military/sports/engineering, adventurous long travel, martial or activist philosophy. Trikona Mars can protect fortune when dignified; afflicted, it fights gurus and fathers. Law and ethics become arenas of force.',
      timing:
        'Mars periods activate father conflicts or collaborations, long trips with risk, and dharmic crusades. Check 9th lord and Jupiter. Transit Jupiter over 9th Mars can sanctify the drive; Saturn can litigate it.',
      caution:
        'Aggressive religiosity and legal trouble on travel appear under affliction. Father relationship needs conscious respect practices. Fortune here is earned through righteous action, not aggression alone.',
    },
    10: {
      reading:
        'Mars in the 10th has dig bala — directional strength for career action: engineering, military, police, surgery, sports, construction, fire services. Upachaya + kendra. The profession is visible and effort-based; status comes through bold execution more than diplomacy.',
      timing:
        'Mars mahadasha is often a career-defining fight-and-win cycle. Check D10 and 10th lord. Transit Mars over natal 10th Mars marks project heat; Saturn over it tests endurance and authority clashes.',
      caution:
        'Workaholism, legal issues at work, and fights with bosses are the shadows. Dig bala does not cancel neecha Cancer Mars — check dignity. Health cost of career heat shows in blood pressure and injuries.',
    },
    11: {
      reading:
        'Mars in the 11th (upachaya) pursues gains aggressively — income through competition, sports, technical networks, or elder siblings who are fighters. Ambitions are pursued hard and often achieved when dignity holds. Friends may be military/sports-linked.',
      timing:
        'Mars periods deliver goal fulfilment through effort or conflict with the network. Check 2nd for retention and 11th lord. Transit Jupiter over 11th Mars expands gains; Rahu can make ambition reckless.',
      caution:
        'Conflicts with elder siblings/friends and injury in social/sports settings follow affliction. Risky income ventures need Mercury’s analysis beside Mars’s push.',
    },
    12: {
      reading:
        'Mars in the 12th (dusthana, Manglik) sends heat abroad, into hospitals, bedrooms, or hidden conflicts — foreign military/engineering work, expenditure on land, or anger that stays private. Spiritual practice that uses physical discipline (yoga, martial arts) suits this Mars.',
      timing:
        'Mars dasha may hospitalise, post abroad, or drain money through conflict. Check 12th lord and whether 9th/10th support foreign career. Transit Ketu over 12th Mars can cut anger through detachment or isolate the person.',
      caution:
        'Hidden enemies, excessive expenditure, and unmanaged private anger are key risks. Manglik rules apply. Channel expenditure into purposeful foreign work or sadhana rather than nocturnal conflict.',
    },
  },

  mercury: {
    1: {
      reading:
        'Mercury in the lagna (Mercury’s dig bala house) makes intellect, speech, and youthful adaptability the face of the chart. Witty, multi-skilled, business-minded when strong. Combustion is frequent because Mercury stays near the Sun — intelligence remains, but nerves and speech feel pressured when too close.',
      timing:
        'Mercury mahadasha (seventeen years) is a long study/trade/communication arc. Check combustion degree, retrograde status, and lagna lord. Transit Mercury retrograde cycles over this degree revise identity narratives and contracts.',
      caution:
        'Indecisiveness and skin/nerve sensitivity appear when afflicted. Multiple identities without a lagna-lord anchor scatter the life. Dig bala helps expression; it does not fix a combust Mercury’s anxiety alone.',
    },
    2: {
      reading:
        'Mercury in the 2nd ties speech, education, and family money to intellect — eloquent trade, writing income, family that values schooling. Maraka house: Mercury periods can also time vocal/nervous vulnerability. Wealth comes through skill more than inheritance when Mercury is the story.',
      timing:
        'Mercury dasha boosts education completion, trading, or speech careers. Check 2nd lord and Venus. Transit Jupiter over 2nd Mercury expands teaching/wealth-through-words; Saturn can stall education funding.',
      caution:
        'Inconsistent speech and scattered finances follow a weak Mercury. Earnings that track mental state need budgeting systems. Maraka timing is technical — pair with lagna before alarming anyone.',
    },
    3: {
      reading:
        'Mercury in the 3rd is a natural fit — writing, media, advertising, dexterity, sibling communication, short information travel. Upachaya: skills improve with practice. This is one of the clearest “craft of communication” placements when Mercury has dignity.',
      timing:
        'Mercury periods publish, launch media work, or intensify sibling logistics. Mars adds courage; without it, Mercury may overthink instead of ship. Transit Mercury through the 3rd is a short writing sprint window.',
      caution:
        'Information overload and restless siblings appear under affliction. Arms/shoulders need ergonomic care. Upachaya rewards consistency — cleverness without output stalls the yoga.',
    },
    4: {
      reading:
        'Mercury in the 4th intellectualises home and education — scholarly household, property through trade/writing, communicative mother. Comfort comes from books and conversation as much as from walls. Kendra Mercury is visible in domestic style.',
      timing:
        'Mercury dasha can complete degrees, buy property via business, or relocate for education. Check Moon and 4th lord. Transit Saturn over 4th Mercury pressures mental peace at home and academic load.',
      caution:
        'Mental restlessness at home and mother’s nervous health themes rise when afflicted. Academic pressure without emotional grounding burns out the student. Dig bala is not in the 4th for Mercury — do not invent it.',
    },
    5: {
      reading:
        'Mercury in the 5th sharpens analytical creativity, children’s education, mantra study, and speculation through calculation. Romance is talked through. Trikona Mercury supports intelligence; putra results still need Jupiter’s nod.',
      timing:
        'Mercury periods favour exams, creative writing, and analytical investing. Check 5th lord and Jupiter. Transit Rahu over 5th Mercury can create obsessive ideation or speculative overconfidence.',
      caution:
        'Over-analysis kills romance and parenting warmth. Nervous stomach follows affliction. Teach the chart to feel as well as compute before calling this a perfect putra yoga.',
    },
    6: {
      reading:
        'Mercury in the 6th analyses disease, debt, and competition — accounting, medicine, legal paperwork, service industries. Dusthana + upachaya: skill at solving problems improves with practice; health anxiety is the mirror skill.',
      timing:
        'Mercury dasha can win through documentation or spiral into hypochondria — dignity decides. Check Mars and 6th lord. Transit Mercury retrograde over this degree revisits unpaid debts and unfinished service tasks.',
      caution:
        'Skin, nerves, and overthinking health are classical. Enemies are defeated with paperwork, not wit alone. Boundaries against absorbing colleagues’ mental load are required.',
    },
    7: {
      reading:
        'Mercury in the 7th makes partnership intellectual — spouse as communicator/trader, business through clear contracts, commerce-friendly marriage. Kendra + maraka. Agreement is negotiated; misunderstanding is the main threat.',
      timing:
        'Mercury periods time business partnerships, marriage talks, or contract revisions. Venus, 7th lord, and D9 remain essential. Transit Saturn over 7th Mercury delays or formalises the partnership heavily.',
      caution:
        'Over-talking feelings and business disputes from fine print follow affliction. Mercury needs emotional grounding from Moon/Venus in relationship houses. Maraka caution applies in health timing for the couple.',
    },
    8: {
      reading:
        'Mercury in the 8th researches the hidden — psychology, insurance maths, codes, occult study, investigative journalism. Dusthana intellect sees patterns others miss. Shared finances and inheritance paperwork become Mercury’s desk.',
      timing:
        'Mercury dasha unlocks research careers or anxiety about secrets. Check 8th lord. Eclipses and Mercury retrograde over this degree revise trust and hidden agreements.',
      caution:
        'Obsessive worry about death/secrets and deceptive mental habits appear when afflicted. Trust issues need conscious repair. Channel into legitimate research rather than conspiracy loops.',
    },
    9: {
      reading:
        'Mercury in the 9th studies dharma — higher education, languages, philosophy, teaching, travel for learning. Trikona Mercury supports intellectual fortune when the 9th lord agrees. Guru may be a scholar more than a mystic.',
      timing:
        'Mercury periods complete advanced degrees or publish philosophical work. Check Jupiter and 9th lord. Transit Jupiter over 9th Mercury is a classic education/teaching expansion.',
      caution:
        'Scattered higher learning and unfinished degrees follow a weak Mercury. Conflicting philosophies create mental noise. Finish one lineage of study before collecting credentials.',
    },
    10: {
      reading:
        'Mercury in the 10th professionalises communication — IT, media, accounting, teaching, trade, consulting. Upachaya + kendra: reputation grows through visible skill. Career identity is “the one who explains, trades, or systems-builds.”',
      timing:
        'Mercury mahadasha can define the professional brand for nearly two decades. Check D10 and 10th lord. Mercury retrograde seasons revise job contracts and public messaging.',
      caution:
        'Job-hopping and ethical shortcuts in business are failure modes. Nervous stress from work follows affliction. Stabilize with a strong 10th lord before praising versatility as a career plan.',
    },
    11: {
      reading:
        'Mercury in the 11th gains through networks, writing income, intellectual friends, and diverse streams. Upachaya: showing up to the network compounds returns. Elder siblings may be traders or communicators.',
      timing:
        'Mercury periods diversify income or monetise content/networks. Check 2nd for savings. Transit Jupiter over 11th Mercury expands gains; Saturn can prune unreliable friends.',
      caution:
        'Scattered financial planning and income that dies when mental output stops are risks. Unreliable friends mirror a poorly dignified Mercury. Systematise Labha rather than chasing every idea.',
    },
    12: {
      reading:
        'Mercury in the 12th thinks abroad or in retreat — foreign IT/research/writing, education expenses, meditation that quiets the mind. Dusthana: intellect turns private. Sleep and nervous peace become study subjects.',
      timing:
        'Mercury dasha may relocate for tech/study or spend heavily on education. Check 12th lord and foreign house links (3/9/12). Transit Ketu over 12th Mercury can silence mental chatter or deepen insomnia first.',
      caution:
        'Insomnia from overthinking and deceptive expenditure appear when afflicted. Mental peace is a practice, not a side effect. Foreign work yoga needs 10th/12th cooperation — not Mercury alone.',
    },
  },

  jupiter: {
    1: {
      reading:
        'Jupiter in the lagna is Jupiter’s dig bala house — wisdom, optimism, teaching presence, and generally protected vitality when dignified. The person is often treated as an advisor. Exaltation in Cancer lagna is celebrated; Capricorn lagna makes Jupiter neecha and needs Neecha Bhanga before promising grace.',
      timing:
        'Jupiter mahadasha (sixteen years) is a long fortune-and-teaching arc for this chart. Check lagna lord and whether Jupiter aspects 5/7/9 from lagna (it will). Transit Saturn over lagna Jupiter tests weight, ethics, and over-promise habits.',
      caution:
        'Self-righteousness, weight gain, and over-promising are the shadows. Dig bala does not erase a combust or heavily afflicted Jupiter. Health discipline keeps the blessing usable.',
    },
    2: {
      reading:
        'Jupiter in the 2nd blesses family wealth, wise speech, and traditional food/education values when strong. Dhana themes expand; speech carries teaching. Maraka house occupancy means Jupiter periods can also time health for the family line — rare but classical.',
      timing:
        'Jupiter dasha expands family resources or teaching income. Check 2nd lord and 11th. Transit Saturn over 2nd Jupiter can temporarily tighten speech/wealth while demanding ethical earning.',
      caution:
        'Over-spending, over-eating, and dogmatic family values follow affliction. Weight and liver themes are practical. Wealth yoga still needs Labha (11th) support for cash flow.',
    },
    3: {
      reading:
        'Jupiter in the 3rd ethicises courage and communication — writing on dharma, ethical entrepreneurship, supportive younger siblings, short pilgrimages. Upachaya: wisdom applied to effort improves with age. Benefics here can reduce raw initiative unless Jupiter is fiery by sign.',
      timing:
        'Jupiter periods publish philosophical work or bless sibling matters. Mars should be checked for drive. Transit Jupiter returns to the 3rd expand teaching-through-media windows.',
      caution:
        'Philosophy without action and sibling belief conflicts appear when weak. Ear/shoulder issues are minor classical notes. Pair Jupiter’s counsel with Mars’s execution.',
    },
    4: {
      reading:
        'Jupiter in the 4th expands home, property, mother’s blessing, and education — a domestic temple or learning household when strong. Kendra Jupiter protects sukha; multiple properties appear in dignified charts. Comfort and wisdom share the same address.',
      timing:
        'Jupiter dasha buys property, blesses mother, or completes education. Check Moon and 4th lord. Transit Saturn over 4th Jupiter can delay property while demanding maturity in family roles.',
      caution:
        'Over-expansion in real estate and mother’s health from excess follow affliction. Do not buy every house Jupiter “promises” without 4th-lord and cash-flow checks.',
    },
    5: {
      reading:
        'Jupiter in the 5th is a classical putra and intelligence yoga — children, teaching, mantra, speculation shielded by wisdom, purva punya activated. Trikona + putra karaka in putra house is why texts praise this combination so highly. Creative counsel becomes a life theme.',
      timing:
        'Jupiter mahadasha often times children, advanced teaching roles, or ethical speculative gains. Check 5th lord and Venus for romance vs progeny emphasis. Transit Rahu over 5th Jupiter can inflate speculative confidence dangerously.',
      caution:
        'Over-indulgence in romance and liver/stomach excess are shadows. Retrograde Jupiter may delay children without denying them. Dignity and D9/D7 still matter — house praise is not a guarantee.',
    },
    6: {
      reading:
        'Jupiter in the 6th fights disease, debt, and enemies with counsel — medicine, law, advisory service. Dusthana + upachaya: improvement through service; health protection is conditional on lifestyle. Enemies among the “religious” appear when Jupiter is afflicted.',
      timing:
        'Jupiter periods win legal/medical contests or create debts from over-generosity. Check 6th lord and Mars. Transit Saturn over 6th Jupiter is a long service apprenticeship.',
      caution:
        'Debts from generosity and excess-related illness are the traps. Victory yoga needs disciplined service, not sermons at enemies. Monitor liver and blood sugar in hard periods.',
    },
    7: {
      reading:
        'Jupiter in the 7th blesses marriage and partnerships with wisdom — educated spouse, expansive business trust, foreign-leaning partnerships when linked to travel houses. Kendra + maraka. Jupiter’s aspects hit 11th, 1st, and 3rd from itself — gains, self, and effort feel the guru’s hand.',
      timing:
        'Jupiter dasha often times fortunate marriage or partnership expansion. Venus, 7th lord, and D9 remain mandatory. Transit Saturn over 7th Jupiter delays then stabilises the bond.',
      caution:
        'Spouse over-optimism, weight, or legalism appear when afflicted. Excessive dependency on partners weakens lagna agency. Maraka health timing still deserves a quiet check with the lagna lord.',
    },
    8: {
      reading:
        'Jupiter in the 8th brings occult wisdom, research depth, inheritance, and longevity themes when strong. Dusthana Jupiter can transform crisis into philosophy. Insurance, estate, and tantric/vedantic study fit dignified placements.',
      timing:
        'Jupiter periods unlock inheritance, deep study, or mid-life spiritual crisis that upgrades the chart. Check 8th lord and lagna for ayur. Eclipses on this Jupiter rewrite shared-resource stories.',
      caution:
        'Inheritance conflicts and borrowing against future grace follow affliction. Liver issues from hidden indulgence appear. Do not promise longevity from Jupiter alone — use standard ayur methods.',
    },
    9: {
      reading:
        'Jupiter in the 9th is fortune stacked on fortune — father/guru/dharma house occupied by the guru karaka. Higher education, pilgrimage, and dharmic life are strongly indicated when dignity holds. Trikona Jupiter is among the most protective single placements for bhagya.',
      timing:
        'Jupiter mahadasha can be a golden education/guru/father cycle. Check 9th lord anyway — a ruined lord limits the house gift. Transit Saturn over 9th Jupiter tests faith and father bonds maturely.',
      caution:
        'Spiritual pride and over-reliance on luck are the shadows. Dogmatic belief blocks real guru yoga. Verify father support in the chart before assuming an easy 9th.',
    },
    10: {
      reading:
        'Jupiter in the 10th elevates career through wisdom — education, law, banking, government advising, religious institutions. Upachaya + kendra: public reputation as a guide. Authority comes by counsel more than force.',
      timing:
        'Jupiter periods promote teaching/advisory status. Check D10 and 10th lord. Transit Saturn over 10th Jupiter loads professional responsibility and ethical tests.',
      caution:
        'Over-expansion and status-seeking that bends ethics undo the yoga. Weight of responsibility can exhaust. Keep 6th/8th clear of unresolved debts while climbing.',
    },
    11: {
      reading:
        'Jupiter in the 11th is a classical gains placement — abundant income potential, wealthy friends, elder-sibling support, fulfilled desires when dignified. Upachaya: networks compound. This is Labha with a guru stamp — gains through teaching, advisory, or ethical enterprise.',
      timing:
        'Jupiter dasha often fulfils major desires and expands income. Check 2nd for retention. Transit Saturn over 11th Jupiter prunes networks then rewards durable ones.',
      caution:
        'Gains through questionable means and social over-reliance follow affliction. Strong 11th with weak 2nd earns and leaks. Audit friends’ ethics as part of the yoga.',
    },
    12: {
      reading:
        'Jupiter in the 12th spends on dharma — charity, ashrams, foreign fortune, potential for spiritual liberation. Dusthana: expense with meaning. Excellent for teachers abroad, monks, and hospital/ashram philanthropy when strong.',
      timing:
        'Jupiter periods move the person abroad for teaching or deepen sadhana with costs. Check 12th lord and 9th. Transit Ketu over 12th Jupiter can accelerate detachment or isolate from family.',
      caution:
        'Spiritual bypassing and hidden indulgence (liver) are shadows. Excessive isolation from family needs balance. Foreign fortune yoga requires 10th/12th links — not hope alone.',
    },
  },

  venus: {
    1: {
      reading:
        'Venus in the lagna beautifies presence, manners, and the capacity for agreement — artistic or diplomatic face. Dig bala for Venus is the 4th, so lagna Venus shows charm and taste more than settled domestic sukha unless the 4th also agrees. Exaltation in Pisces lagna is potent; Virgo lagna debilitates Venus.',
      timing:
        'Venus mahadasha (twenty years) is a long comfort-and-relationship arc. Check combustion (near Sun), lagna lord, and Navamsa of Venus. Transit Saturn over lagna Venus matures taste and tests vanity.',
      caution:
        'Pleasure-seeking without boundaries and skin/reproductive sensitivity appear when afflicted. Charm is not character — verify 7th and D9 before marriage promises from lagna Venus alone.',
    },
    2: {
      reading:
        'Venus in the 2nd sweetens speech, family pleasures, food, and luxury spending — wealth through arts, beauty, hospitality, or spouse’s family when supported. Maraka house: Venus periods can also time indulgence-related health. Family values aesthetic comfort.',
      timing:
        'Venus dasha boosts luxury income or family celebrations. Check 2nd lord and 11th. Transit Saturn over 2nd Venus can temporarily restrict pleasures while demanding earned taste.',
      caution:
        'Over-spending on comfort and sweet-food excess follow affliction. Speech can become overly pleasing and avoid truth. Maraka health notes apply in long Venus–2nd periods.',
    },
    3: {
      reading:
        'Venus in the 3rd artisticises courage — creative writing, media beauty, skilled hands, pleasant sibling ties, short pleasure travel. Upachaya: craft improves with practice. Initiative may prefer charm over force unless Mars supports.',
      timing:
        'Venus periods launch creative media or beautify skill-based work. Check Mars for drive. Transit Venus through the 3rd is a short aesthetic-output window each year.',
      caution:
        'Lazy initiative masked as art and sibling jealousy over attention appear when weak. Hands/arms need care in artistic trades. Upachaya still requires shipping work.',
    },
    4: {
      reading:
        'Venus in the 4th is Venus’s dig bala house — comfort at home, vehicles, property beautification, mother’s grace, emotional ease when dignified. Classical sukha and conveyance indications strengthen. Home becomes a place of art and agreement.',
      timing:
        'Venus mahadasha often settles domestic comforts and vehicles. Check Moon and 4th lord. Transit Saturn over 4th Venus tests home peace and may delay property pleasures productively.',
      caution:
        'Over-attachment to luxury at home and mother’s health through excess follow affliction. Dig bala is directional strength, not immunity from Virgo neecha or harsh aspects.',
    },
    5: {
      reading:
        'Venus in the 5th romanticises creativity, children, mantra of devotion, and speculative pleasures. Trikona Venus supports artistic intelligence and sweet romance. Children may be artistic; speculation needs Mercury’s math beside Venus’s hope.',
      timing:
        'Venus periods heighten romance, creative launches, or pleasures with children. Check Jupiter for progeny and 5th lord. Transit Rahu over 5th Venus can create obsessive love affairs.',
      caution:
        'Romantic idealism and speculative losses for pleasure follow affliction. Reproductive and kidney themes deserve care. Do not equate romance yoga with marriage yoga without the 7th.',
    },
    6: {
      reading:
        'Venus in the 6th serves through care and aesthetics under pressure — healing arts, hospitality service, legal beauty industries — while showing debt/illness linked to pleasure excess. Dusthana + upachaya: skill at service improves; enemies may be rivals in love or taste.',
      timing:
        'Venus dasha can clear competitors through diplomacy or create debts from lifestyle. Check 6th lord and Mars. Transit Saturn over 6th Venus is a long apprenticeship in disciplined pleasure.',
      caution:
        'Workplace romance complications and lifestyle diseases are key risks. Victory over enemies via charm fails if health collapses. Service routines protect the yoga.',
    },
    7: {
      reading:
        'Venus in the 7th is a headline marriage/partnership placement — karaka of marriage in the house of marriage. Spouse is often attractive, artistic, or comfort-oriented. Kendra + maraka. Business partnerships thrive on agreement when Venus has dignity. Still requires 7th lord and D9 confirmation.',
      timing:
        'Venus mahadasha frequently times marriage or major partnership contracts. Check combustion and Navamsa carefully. Transit Saturn over 7th Venus delays then commits; Rahu can foreignise or complicate the spouse story.',
      caution:
        'Pleasure without commitment and partner disappointment follow affliction. Combust Venus often shows private or complicated affection. Maraka health timing for the couple deserves a quiet lagna check.',
    },
    8: {
      reading:
        'Venus in the 8th ties pleasure to transformation — deep intimacy, inheritance through spouse/partner, occult aesthetics, sudden relationship changes. Dusthana Venus is intense rather than light. Shared finances and private life dominate the love story.',
      timing:
        'Venus periods unlock inheritance via partner, crisis-driven intimacy shifts, or research into tantra/arts of the hidden. Check 8th lord and 7th. Eclipses on this Venus rewrite intimacy contracts.',
      caution:
        'Secret affairs and financial entanglement with partners follow affliction. Reproductive/urinary health needs attention. Do not romanticise every crisis as growth without dignity support.',
    },
    9: {
      reading:
        'Venus in the 9th finds grace in dharma — fortunate travel, artistic higher learning, pleasant guru/father relations when strong, love of beauty in ritual. Trikona Venus supports bhagya through refinement and cross-cultural taste.',
      timing:
        'Venus dasha brings pleasurable long journeys, arts education, or fortunate introductions via teachers. Check Jupiter and 9th lord. Transit Saturn over 9th Venus tests values in love and belief.',
      caution:
        'Hedonistic pilgrimage and guru disappointment through attachment appear when afflicted. Fortune is not the same as discipline — keep 9th lord strong.',
    },
    10: {
      reading:
        'Venus in the 10th professionalises beauty and diplomacy — arts, fashion, luxury brands, hospitality leadership, client-facing harmony careers. Upachaya + kendra: public reputation for taste and agreement. Career thrives where aesthetics meet status.',
      timing:
        'Venus periods elevate public artistic or luxury roles. Check D10 and 10th lord. Transit Saturn over 10th Venus demands professional maturity in creative work.',
      caution:
        'Career choices made only for glamour and workplace romance risks follow affliction. Status without craft collapses. Pair with Mercury/Mars for durable professional systems.',
    },
    11: {
      reading:
        'Venus in the 11th gains through networks of pleasure, arts friends, elder siblings, and desire fulfilment in comfort. Upachaya: social grace compounds income. Labha comes via beauty industries, hospitality, or spouse’s network when supported.',
      timing:
        'Venus dasha fulfils desires and monetises social/aesthetic networks. Check 2nd for retention. Transit Jupiter over 11th Venus expands gains; Saturn prunes frivolous circles.',
      caution:
        'Friends who drain wallets and desire chasing without savings follow affliction. Strong 11th/weak 2nd is classic earn-and-spend. Curate the network.',
    },
    12: {
      reading:
        'Venus in the 12th spends on private pleasure, foreign romance, bed comforts, charity with beauty, or ashram arts. Dusthana: pleasure turns inward or overseas. Strong Venus here can give refined foreign life; weak Venus shows secret losses in love.',
      timing:
        'Venus periods may relocate for love/art, increase private expenditure, or deepen mystical devotion. Check 12th lord and 7th for foreign spouse themes. Transit Ketu over 12th Venus can detach from pleasure abruptly.',
      caution:
        'Secret relationships and wasteful luxury expenditure are key risks. Sleep and reproductive health need care. Purpose the 12th expense — travel, sadhana, or art — or it leaks.',
    },
  },

  saturn: {
    1: {
      reading:
        'Saturn in the lagna slows the body and matures the face early — lean build, serious temperament, delayed confidence that lasts. Dig bala is the 7th, not the 1st, so lagna Saturn is endurance of self more than partnership mastery. Exaltation in Libra lagna is strong; Aries lagna debilitates Saturn.',
      timing:
        'Saturn mahadasha (nineteen years) is a long structural rebuild of identity. Check lagna lord and Ashtakavarga bindus on Saturn’s sign. Sade Sati from the Moon is a separate clock — do not conflate it with lagna Saturn’s dasha.',
      caution:
        'Melancholy, delayed starts, and bone/joint themes are classical. Do not read delay as denial. Cold afflictions need lifestyle warmth and routine more than panic remedies.',
    },
    2: {
      reading:
        'Saturn in the 2nd structures speech and wealth slowly — frugal family, earned savings, serious voice, food austerity. Maraka house: Saturn periods can time vulnerability. Wealth accumulates late and lasts when dignity holds; early life may feel resource-tight.',
      timing:
        'Saturn dasha builds durable savings or tests family finances. Check 2nd lord and 11th. Transit Jupiter over 2nd Saturn temporarily eases scarcity narratives.',
      caution:
        'Harsh or inhibited speech and dental/bone issues follow affliction. Hoarding from fear blocks Labha. Maraka timing with lagna deserves respect in health years.',
    },
    3: {
      reading:
        'Saturn in the 3rd (upachaya) disciplines courage — steady skills, responsible siblings, writing that endures, short travel for work. Malefics in upachaya often improve with age; Saturn here rewards relentless practice over flash.',
      timing:
        'Saturn periods apprentice the hands and voice. Mars should be checked so discipline does not become paralysis. Transit Saturn returns to the 3rd deepen craft mastery.',
      caution:
        'Fear of initiative and sibling burdens appear when weak. Arms/shoulders stiffen under overwork. Upachaya gains require showing up daily — Saturn’s favourite advice.',
    },
    4: {
      reading:
        'Saturn in the 4th cools the home — delayed property, serious mother dynamic, vehicles that are practical, emotional reserve. Kendra Saturn is visible in domestic austerity or duty. Peace comes through structure, not mood.',
      timing:
        'Saturn dasha may finally settle property after delay or demand caregiving at home. Check Moon and 4th lord. Transit Jupiter over 4th Saturn softens the domestic load temporarily.',
      caution:
        'Emotional coldness at home and mother’s hardship themes rise when afflicted. Chest/lung care matters. Property yoga is late but durable when bindus and dignity support Saturn.',
    },
    5: {
      reading:
        'Saturn in the 5th delays or disciplines children, romance, and creative output — serious student, cautious speculation, mantra as labour. Trikona Saturn can give enduring intelligence when dignified; afflicted, it blocks joy in the 5th topics.',
      timing:
        'Saturn periods delay romance/children then stabilise them. Check Jupiter and 5th lord. Transit Rahu over 5th Saturn can create obsessive study or speculative fear.',
      caution:
        'Anxiety about progeny and dry romance follow affliction. Stomach and chronic worry link. Do not rush remedies that promise instant children — time with dasha and medical reality.',
    },
    6: {
      reading:
        'Saturn in the 6th is often excellent for service careers — law, medicine admin, labour leadership, defeating enemies through endurance. Dusthana + upachaya: slow victory. Disease themes are chronic rather than acute when afflicted; work capacity is the gift when strong.',
      timing:
        'Saturn mahadasha can be a long competitive grind that ends in mastery. Check Mars and 6th lord. Transit Jupiter over 6th Saturn brings relief and recognition in service.',
      caution:
        'Chronic illness and workplace oppression appear when weak. Victory requires ethics — Saturn punishes dirty fights late. Joints and Vata care are practical.',
    },
    7: {
      reading:
        'Saturn in the 7th is Saturn’s dig bala house — directional strength in partnership, often delaying marriage then stabilising it with an older/serious/dutiful spouse. Kendra + maraka. Business partnerships are contractual and long-term when dignified. Classics both fear and respect this placement.',
      timing:
        'Saturn mahadasha frequently times late but lasting marriage or heavy partnership karma. Venus, 7th lord, and D9 are mandatory. Transit Jupiter over 7th Saturn can open the marriage window; Rahu can foreignise the spouse.',
      caution:
        'Coldness, delay, and duty without affection are shadows. Dig bala helps endurance in partnership, not automatic romance. Maraka health timing for the couple needs lagna context. Exaltation in Libra here is markedly better than neecha in Aries.',
    },
    8: {
      reading:
        'Saturn in the 8th deepens longevity research, slow transformation, inheritance delays, and occult labour. Dusthana Saturn is heavy but can give long life when ayur factors agree. Crisis becomes a long apprenticeship.',
      timing:
        'Saturn periods restructure shared finances, bring delayed inheritance, or demand research endurance. Check 8th lord and lagna. Eclipses on this Saturn are existential resets.',
      caution:
        'Fear, secrecy, and chronic hidden illness themes follow affliction. Do not predict short life from 8th Saturn alone. Channel into research, insurance, or crisis management careers.',
    },
    9: {
      reading:
        'Saturn in the 9th austere-ifies dharma — serious father/guru, delayed fortune that lasts, orthodoxy or hard-won faith, long travel as duty. Trikona Saturn can protect bhagya through discipline when dignified; afflicted, it estranges father and freezes belief.',
      timing:
        'Saturn dasha tests father/guru bonds and matures worldview. Check Jupiter and 9th lord. Transit Jupiter over 9th Saturn restores faith windows.',
      caution:
        'Cynical atheism or rigid dogma are opposite traps. Father hardship themes need compassion practices. Fortune arrives late — plan careers accordingly.',
    },
    10: {
      reading:
        'Saturn in the 10th is a classical karma placement — slow career climb, government/labour/engineering/admin authority, reputation for reliability. Upachaya + kendra: status earned by years. Many charts of lasting public roles carry a strong 10th Saturn.',
      timing:
        'Saturn mahadasha often delivers the title after apprenticeship. Check D10 and 10th lord. Transit Jupiter over 10th Saturn brings recognition; Rahu can foreignise or disrupt the career structure.',
      caution:
        'Overwork, authoritarian dryness, and career delay bitterness are shadows. Health cost shows in Vata and joints. Patience is the technique — not resignation.',
    },
    11: {
      reading:
        'Saturn in the 11th structures gains slowly — durable income, older friends, elder-sibling duty, desires fulfilled late. Upachaya: persistence pays. Labha becomes a pension-like stream when dignity and bindus support Saturn.',
      timing:
        'Saturn periods mature the network into income. Check 2nd for retention. Transit Jupiter over 11th Saturn expands hard-won gains.',
      caution:
        'Lonely ambition and friends who are burdens follow affliction. Delayed desires are not denied desires. Avoid illegal shortcuts — Saturn’s 11th punishes them late and thoroughly.',
    },
    12: {
      reading:
        'Saturn in the 12th institutionalises loss and liberation — foreign labour, hospitals, prisons, ashrams, chronic expense, long solitude practice. Dusthana: expenditure with structure. Moksha labour suits strong Saturn; isolation without purpose suits weak Saturn.',
      timing:
        'Saturn dasha may post abroad for hard work, increase care costs, or deepen disciplined sadhana. Check 12th lord and 10th. Transit Ketu over 12th Saturn accelerates detachment or depression — support matters.',
      caution:
        'Chronic loneliness, sleep debt, and foot/Vata issues appear when afflicted. Purpose the exile — career abroad or sadhana — or Saturn simply withholds ease. Remedies work best as routine, not one-off rituals.',
    },
  },

  rahu: {
    1: {
      reading:
        'Rahu in the lagna amplifies identity hunger — unconventional appearance, foreign or outsider self-image, appetite to be seen as exceptional. Rahu has no simple Parashari exaltation here; results run through the sign lord and conjunct planets. The person chases a self that feels larger than the birth story.',
      timing:
        'Rahu mahadasha (eighteen years) remakes public identity, often with foreign, tech, or taboo flavour. Check lagna lord and any planet with Rahu. Eclipses on the lagna and Rahu returns are identity earthquakes.',
      caution:
        'Impostor swings and body/image obsession follow affliction. Do not treat Rahu lagna as automatic fame — without a strong sign lord it is appetite without form. Health fads and experimental lifestyles need grounding.',
    },
    2: {
      reading:
        'Rahu in the 2nd hungers for wealth and unusual speech — foreign money, unconventional family values, obsessive earning, speech that shocks or innovates. Maraka house: Rahu periods can time instability in family resources. The voice may carry accent, jargon, or taboo topics.',
      timing:
        'Rahu dasha can spike income through unconventional means or rupture family finances. Check 2nd lord and Venus/Mercury for speech. Transit Saturn over 2nd Rahu forces ethical earning tests.',
      caution:
        'Fraud temptation and family alienation around values are risks. Savings vanish into appetite without 11th/2nd balance. Treat speech carefully in Rahu–Mercury combinations.',
    },
    3: {
      reading:
        'Rahu in the 3rd obsesses over courage, media, skills, and siblings — viral communication, bold short travel, unconventional crafts. Upachaya: appetite can become mastery with practice. Hands and messaging want edge.',
      timing:
        'Rahu periods launch risky media plays or sibling dramas with foreign/tech colour. Check Mars and Mercury. Transit Jupiter over 3rd Rahu can legitimise the craft.',
      caution:
        'Reckless courage and sibling envy spirals follow affliction. Upachaya helps only if skill hours are real. Nervous overstimulation is common.',
    },
    4: {
      reading:
        'Rahu in the 4th unsettles home — foreign residence early, unusual property, complicated mother story, vehicles as status appetite. Kendra Rahu makes private life publicly strange. Emotional security is chased in unconventional houses or cities.',
      timing:
        'Rahu dasha relocates, complicates property, or foreignises the domestic base. Check Moon and 4th lord. Eclipses on the 4th are home resets.',
      caution:
        'Rootlessness and mother’s health/secrecy themes rise when afflicted. Property deals need forensic due diligence. Do not confuse perpetual moving with dig bala — Moon owns that house’s peace.',
    },
    5: {
      reading:
        'Rahu in the 5th obsesses over romance, children, speculation, and creative fame — unconventional love, IVF/foreign education themes, high-risk markets, viral creativity. Trikona Rahu intensifies purva-punya hunger; dignity of the sign lord decides whether it becomes genius or compulsion.',
      timing:
        'Rahu periods bring dramatic romance or speculative booms/busts. Check Jupiter and 5th lord for children. Transit Saturn over 5th Rahu grounds creativity painfully but usefully.',
      caution:
        'Obsessive love and gambling losses are headline risks. Children themes can involve unusual paths — support with medical and 5th-lord timing, not fear. Mantra without ethics becomes performance.',
    },
    6: {
      reading:
        'Rahu in the 6th amplifies competition and service in unconventional arenas — tech medicine, foreign legal battles, startup warfare. Dusthana + upachaya: enemies and debts become a sport Rahu wants to win. Illness may be unusual or hard to diagnose when afflicted.',
      timing:
        'Rahu dasha can crush competitors or create exotic health/debt plots. Check Mars and 6th lord. Transit Jupiter over 6th Rahu brings strategic wins in service fields.',
      caution:
        'Invisible enemies and chronic mysterious complaints follow affliction. Victory addiction creates new wars. Use upachaya discipline — documentation, medicine, routine — not conspiracy.',
    },
    7: {
      reading:
        'Rahu in the 7th foreignises or unconventionalises marriage — spouse from another culture/caste/field, obsessive partnership, open-enemy drama with unusual flavour. Kendra + maraka. Partnership is a Rahu laboratory; status through spouse is often sought.',
      timing:
        'Rahu mahadasha frequently times unusual marriage or partnership upheaval. Venus, 7th lord, and D9 are mandatory. Eclipses on the 7th rewrite the contract abruptly.',
      caution:
        'Illusion in love and sudden breaks are risks. Maraka health events can coincide with Rahu–7th stress — check lagna. Foreign spouse yoga needs 12th/9th support, not Rahu alone.',
    },
    8: {
      reading:
        'Rahu in the 8th obsesses over secrets, occult, inheritance, surgery, and sudden transformation — research into taboo fields, foreign shared money, crisis as addiction. Dusthana Rahu is volatile; sign lord and conjunctions decide genius vs chaos.',
      timing:
        'Rahu periods bring inheritance fights, occult deep-dives, or sudden life rewrites. Check 8th lord and lagna for ayur. Eclipses on this degree are maximum voltage.',
      caution:
        'Trauma loops and illegal shared-resource schemes are shadows. Longevity talk needs classical ayur — not node fear. Channel into research, surgery tech, or crisis psychology.',
    },
    9: {
      reading:
        'Rahu in the 9th unconventionalises dharma — foreign gurus, heterodox faith, long travel hunger, father story with outsider themes. Trikona Rahu can give breakthrough fortune through unconventional belief when the 9th lord is strong; otherwise, guru shopping.',
      timing:
        'Rahu dasha foreignises worldview, education, or father dynamics. Check Jupiter and 9th lord. Transit Saturn over 9th Rahu forces authentic philosophy under pressure.',
      caution:
        'Cultish attachment and father alienation follow affliction. Fortune through shortcuts backfires. Verify teachers; Rahu loves costumes of wisdom.',
    },
    10: {
      reading:
        'Rahu in the 10th amplifies career ambition — foreign corporations, tech/politics/media fame hunger, unconventional profession. Upachaya + kendra: public appetite compounds with effort. One of the most searched “power” Rahu placements; still wholly dependent on the 10th lord and sign.',
      timing:
        'Rahu mahadasha can mint a public career or a public scandal — dignity decides. Check D10 and 10th lord. Eclipses on the MC/10th are career pivots.',
      caution:
        'Status obsession and ethical blindness are the traps. Fame without craft collapses. Foreign career yoga needs 12th/9th cooperation. Do not equate Rahu-10 with guaranteed success.',
    },
    11: {
      reading:
        'Rahu in the 11th hungers for gains and networks — large desires, foreign income streams, unusual friends, elder-sibling plots with edge. Upachaya: appetite can become durable Labha if the sign lord delivers method.',
      timing:
        'Rahu periods spike gains or network drama. Check 2nd for retention. Transit Jupiter over 11th Rahu can legitimise big desires; Saturn demands clean money.',
      caution:
        'Pyramid-scheme friends and desire inflation follow affliction. Strong 11th/weak 2nd earns wildly and keeps little. Curate networks ruthlessly.',
    },
    12: {
      reading:
        'Rahu in the 12th amplifies foreign exile, secret expenses, psychic appetite, hospitals/ashrams with unusual flavour. Dusthana: loss and liberation get Rahu’s hunger — more foreign, more hidden, more extreme. Moksha can become another craving.',
      timing:
        'Rahu dasha often relocates abroad chaotically or deepens secret life. Check 12th lord and 9th/10th. Transit Ketu opposite (on the 6th axis) rebalances enemies/service while Rahu spends.',
      caution:
        'Addiction, secret losses, and sleep disruption are key risks. Spiritual materialism thrives here. Purpose foreign moves with career/sadhana maps or Rahu only drains.',
    },
  },

  ketu: {
    1: {
      reading:
        'Ketu in the lagna detaches identity — spiritual or eccentric presence, past-life skill without craving the spotlight, body that feels “not entirely here.” Results run through the sign lord and conjunctions. The person often masters something they do not want to perform publicly.',
      timing:
        'Ketu mahadasha (seven years) is inward — identity stripping, health purification, spiritual reset. Check lagna lord. Eclipses on the lagna detach public roles abruptly.',
      caution:
        'Dissociation and neglect of the body follow affliction. Do not read Ketu lagna as automatic saint — without a strong sign lord it is confusion. Ground with routine and lagna-lord remedies.',
    },
    2: {
      reading:
        'Ketu in the 2nd detaches from family wealth narratives — frugal or irregular speech/food patterns, disinterest in hoarding, sharp intuitive speech when the sign lord is Mercury/Jupiter-like. Maraka house: Ketu periods can time odd family-resource events.',
      timing:
        'Ketu dasha may cut family financial ties or purify speech habits. Check 2nd lord. Transit Jupiter over 2nd Ketu can restore meaningful earning without greed.',
      caution:
        'Neglect of nutrition and abrupt speech that wounds family appear when afflicted. Detachment is not financial irresponsibility — keep a 11th/2nd plan.',
    },
    3: {
      reading:
        'Ketu in the 3rd specialises courage and craft while detaching from sibling drama — precise skills, writing with cut-through insight, short travel for purpose not thrill. Upachaya: mastery through subtraction of distraction.',
      timing:
        'Ketu periods refine a craft and reduce noisy sibling/media loops. Check Mars and Mercury. Transit Saturn over 3rd Ketu deepens disciplined skill.',
      caution:
        'Apathy toward effort and sudden sibling cuts follow affliction. Upachaya still needs practice hours. Hands/nerves need care in precision trades.',
    },
    4: {
      reading:
        'Ketu in the 4th detaches from conventional home — early boarding, spiritualised mother themes, minimal property desire, or home as ashram. Kendra Ketu makes private life inwardly focused. Emotional peace comes by releasing the need for a perfect nest.',
      timing:
        'Ketu dasha may sell property, leave the birth home, or deepen meditation at home. Check Moon and 4th lord. Eclipses on the 4th sever residential attachments.',
      caution:
        'Emotional numbness and mother’s health/secrecy themes rise when afflicted. Do not abandon shelter needs in the name of detachment. Vehicles and land deals need extra due diligence.',
    },
    5: {
      reading:
        'Ketu in the 5th detaches from ordinary romance/speculation while sharpening occult intelligence and mantra — past-life skill in learning, unusual children themes, creative work without craving applause. Trikona Ketu can be highly spiritual when the sign lord is strong.',
      timing:
        'Ketu periods deepen mantra, reduce romantic drama, or bring unconventional children paths. Check Jupiter and 5th lord. Transit Rahu opposite (11th) pulls desire while Ketu releases creativity’s ego.',
      caution:
        'Coldness in romance and speculative apathy that becomes neglect follow affliction. Children need presence, not only spiritual theory. Genius without ethics is still Ketu’s trap.',
    },
    6: {
      reading:
        'Ketu in the 6th detaches from petty enmity while giving surgical precision in service — healing, research medicine, quiet victory over competitors. Dusthana + upachaya: problems dissolve when not fed; illness can be subtle.',
      timing:
        'Ketu dasha can end long rivalries or reveal hard-to-see health patterns. Check Mars and 6th lord. Transit Jupiter over 6th Ketu supports precise healing work.',
      caution:
        'Ignoring real enemies and undiagnosed chronic issues follow affliction. Service burnout from self-erasure is common. Fight what must be fought; release the rest.',
    },
    7: {
      reading:
        'Ketu in the 7th detaches from ordinary partnership scripts — spiritual or unusual spouse, disinterest in social marriage theatre, past-life partner themes. Kendra + maraka. Agreement comes through unspoken understanding more than romance performance when dignified.',
      timing:
        'Ketu periods redefine marriage vows or separate without drama. Venus, 7th lord, and D9 remain essential. Eclipses on the 7th detach partnership identities.',
      caution:
        'Emotional unavailability and sudden separations follow affliction. Maraka health timing still matters. Foreign/spiritual spouse yoga needs supporting houses — Ketu alone is not the passport.',
    },
    8: {
      reading:
        'Ketu in the 8th is a classical occult/research detachment — deep investigation, surgical specialty, inheritance with indifference, crisis that liberates. Dusthana Ketu sees through fear. Longevity and shared resources become laboratories of non-attachment.',
      timing:
        'Ketu dasha can bring mystical breakthroughs, surgery, or inheritance release. Check 8th lord and lagna. Eclipses on this degree are profound but not automatically fatal — avoid scare readings.',
      caution:
        'Trauma fixation and secret self-destruction are shadows. Channel into research, surgery, or transformative therapy. Ayur conclusions need classical methods, not node myths.',
    },
    9: {
      reading:
        'Ketu in the 9th detaches from orthodox dharma while carrying past-life wisdom — direct insight, unusual gurus, pilgrimage without tourism, father themes of absence or spirituality. Trikona Ketu can give effortless faith strips when the 9th lord is sound.',
      timing:
        'Ketu periods strip dogmas and may distance from father/guru forms. Check Jupiter and 9th lord. Transit Saturn over 9th Ketu matures a quieter dharma.',
      caution:
        'Cynical rejection of all teachers and father wounds follow affliction. Fortune still needs 9th-lord timing. Keep one sincere practice rather than collecting voids.',
    },
    10: {
      reading:
        'Ketu in the 10th detaches from career ego — specialist work without craving titles, spiritualisation of profession, sudden resignation from status games. Upachaya + kendra: mastery can still grow, but applause is optional. Public role feels like a past costume.',
      timing:
        'Ketu dasha may quit a high-status path for meaningful work or refine a niche craft. Check D10 and 10th lord. Eclipses on the 10th sever career identities.',
      caution:
        'Career apathy and self-sabotage of hard-won status follow affliction. Specialty without income planning fails. Keep Labha (11th) linked so detachment does not become poverty romance.',
    },
    11: {
      reading:
        'Ketu in the 11th detaches from desire inflation — selective networks, gains through specialised skill, elder-sibling distance, fulfilment by wanting less. Upachaya: refined goals compound. Friends may be spiritual or few.',
      timing:
        'Ketu periods prune networks and can still deliver gains through niche expertise. Check 2nd and 11th lord. Transit Jupiter over 11th Ketu brings quiet, clean fulfilment.',
      caution:
        'Social isolation and ignoring legitimate desires follow affliction. Labha still needs action. Do not confuse numbness with contentment.',
    },
    12: {
      reading:
        'Ketu in the 12th is a classical moksha-leaning placement — ashram life, foreign solitude, sleep as yoga, expenditure on liberation, past-life completion themes. Dusthana Ketu here is often constructive when the sign lord supports sadhana. Private life becomes the temple.',
      timing:
        'Ketu mahadasha deepens retreat, foreign spiritual moves, or hospital/ashram service. Check 12th lord and 9th. Transit Saturn over 12th Ketu can feel like enforced solitude that later clarifies purpose.',
      caution:
        'Escapism, sleep disorders, and neglect of worldly duties follow affliction. Moksha talk without ethics is still ego. Balance 10th duties with 12th release so liberation is not unemployment in costume.',
    },
  },
};

function normalizePlanet(planet: string): PlanetKey | null {
  const key = planet.trim().toLowerCase() as PlanetKey;
  if (key in NOTES) return key;
  return null;
}

export function getCombinationNote(planet: string, house: number): CombinationNote | null {
  const key = normalizePlanet(planet);
  if (!key || house < 1 || house > 12) return null;
  return NOTES[key][house] ?? null;
}

/** Count of planet×house notes shipped (should be 108). */
export function getCombinationNoteCount(): number {
  let n = 0;
  for (const planet of Object.keys(NOTES) as PlanetKey[]) {
    n += Object.keys(NOTES[planet]).length;
  }
  return n;
}
