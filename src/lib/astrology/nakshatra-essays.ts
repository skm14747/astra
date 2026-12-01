/**
 * Unique essay sections for each of the 27 nakshatra SEO pages.
 * Intentionally distinct from NAKSHATRA_PROFILES personality/strengths/career copy.
 */

export interface NakshatraEssay {
  dashaStart: string;
  muhurtaUse: string;
  relationships: string;
  practiceNote: string;
}

export const NAKSHATRA_ESSAYS: Record<string, NakshatraEssay> = {
  ashwini: {
    dashaStart:
      'A birth Moon in Ashwini opens Vimshottari with Ketu’s 7-year mahadasha. That first stretch often feels like abrupt course-corrections, medical awakenings, or a push to leave the familiar track under the Ashwini Kumaras’ healing urgency. Balance of dasha at birth depends on how far the Moon has traveled through 0°–13°20′ Aries, so two Ashwini natives rarely start with the same residual Ketu years. After Ketu, Venus follows for twenty years, which is why many Ashwini charts shift from detachment into art, relationship, or comfort themes in the second major cycle.',
    muhurtaUse:
      'Electional practice treats Ashwini as a quick, movable (chara) nakshatra—favored for travel starts, buying vehicles or horses, initiating medical treatment, and short pioneering projects. Classical lists avoid it for permanent foundations, temple consecration, and slow agricultural planting. Because Agni is not its deity—the Ashwini Kumaras are—the mansion is preferred when speed and recovery matter more than endurance.',
    relationships:
      'Ashwini’s male-horse yoni scores highest with another horse yoni and is strained with buffalo yoni partners in Ashtakoota. Its Deva gana pairs cleanly with Deva and is usually workable with Manushya, while Rakshasa Moon partners need compensating graha strength. In kundli milan, also check whether both charts share Dharma motivation in the Moon mansion; Ashwini’s dharma drive can clash with purely artha-driven partners who prioritize accumulation over purpose.',
    practiceNote:
      'On the kundli tool, confirm the Moon’s exact longitude inside Ashwini and the balance of Ketu mahadasha at birth. Then open the dasha timeline and note when Venus mahadasha begins, and cross-check Tara and Yoni scores on the compatibility calculator against a partner’s Moon nakshatra.',
  },

  bharani: {
    dashaStart:
      'Moon in Bharani starts Vimshottari in Venus mahadasha (20 years). Life often opens under themes of desire, creation, and the heavy duty of Yama—choice, consequence, and moral accounting rather than light romance alone. The residual Venus years shrink as the Moon approaches 26°40′ Aries, so late-Bharani births may exit Venus quickly into the Sun’s shorter 6-year cycle. That Venus-to-Sun handoff frequently coincides with a shift from private intensity into more visible responsibility.',
    muhurtaUse:
      'Bharani is classed as ugra (fierce). Muhurta texts recommend it for destructive or transformative acts—demolition, surgery that removes, settling debts, and rites connected with endings—not for marriage, housewarming, or soft creative launches. Because its symbol is the yoni and its deity Yama, traditional electional use leans toward birth-and-death logistics rather than celebration.',
    relationships:
      'Male-elephant yoni favors other elephant partners and is traditionally difficult with lion yoni. Bharani’s Manushya gana matches best with Manushya; Deva partners are acceptable with good overall gunas, while Rakshasa pairings need strong Venus and 7th-house support. In matching, weigh Artha motivation carefully—Bharani Moons often expect tangible loyalty and shared material effort, not only emotional chemistry.',
    practiceNote:
      'Generate the full birth chart and verify Venus as the opening mahadasha lord, then inspect Venus’s dignity, house, and aspects. On compatibility, read Yoni and Gana for Bharani specifically, and note whether the partner’s Moon falls in another Manushya mansion such as Rohini or Purva Phalguni.',
  },

  krittika: {
    dashaStart:
      'A Krittika Moon begins Vimshottari with the Sun’s 6-year mahadasha. Early life often carries Agni’s purifying heat—visibility, criticism, paternal themes, and a sharp sense of right and wrong. Because the Sun period is short, many Krittika natives enter Moon mahadasha (10 years) while still young, which softens the razor-edge into more emotional and domestic focus. Degree placement across the Aries–Taurus split also colors whether that opening Sun period feels martial or earthy.',
    muhurtaUse:
      'Krittika is a mixed/fiery electional mansion: useful for cutting, cooking projects, metallurgy, military moves, and cleansing rites, but avoided for gentle marriage muhurtas and soft artistic beginnings. Agni as deity makes fire-related and purification work more auspicious here than long-term planting. Classical advice is to use it when something false must be burned away, not when harmony must be preserved.',
    relationships:
      'Female-sheep yoni aligns with sheep partners and is inimical with monkey yoni in traditional tables. Rakshasa gana means Krittika Moons often score better with other Rakshasa Moon partners (Magha, Vishakha, Jyeshtha, etc.) than with pure Deva Moons unless other kootas compensate. Kama motivation can create strong desire chemistry—check Venus and Mars in both charts so attraction does not outrun mutual respect.',
    practiceNote:
      'In the kundli, confirm whether the Moon sits in the Aries or Taurus portion of Krittika, then open the Sun mahadasha balance. Compare Gana against the partner’s Moon nakshatra and note sheep-yoni pairings; also review the 2nd and 10th houses for how Agni’s frank speech shows in career feedback.',
  },

  rohini: {
    dashaStart:
      'Rohini Moon starts Vimshottari with the Moon’s own 10-year mahadasha—an unusually lunar opening under Brahma’s creative mansion. Early decades often emphasize beauty, growth, family bonding, and material flowering in Taurus. Residual Moon years depend on how deep the Moon is into 10°–23°20′ Taurus; late Rohini births spend less time in Moon dasha before Mars begins. The later Mars period can disrupt Rohini’s preference for stability unless Mars is well placed.',
    muhurtaUse:
      'Rohini is a classic sthira (fixed) nakshatra—preferred for sowing, founding businesses, buying land, marriage in many schools, and any work meant to last. It is avoided for travel starts, temporary contracts, and frequent relocation. Brahma’s creative blessing plus the ox-cart symbol make it a first-choice electional for growth that should take root.',
    relationships:
      'Male-serpent yoni matches strongly with serpent partners (including Mrigashira’s female serpent) and is hostile to mongoose yoni. Manushya gana favors other Manushya Moons; Moksha motivation means Rohini often seeks emotional and sensual fulfillment that leads toward contentment, not endless status chasing. In milan, high Yoni plus shared Manushya gana frequently outweighs minor Nadi friction when Venus is strong in both charts.',
    practiceNote:
      'On the kundli page, verify Moon mahadasha balance at birth and Moon’s strength in Taurus. Then run compatibility focusing on serpent yoni and Manushya gana, and check Venus and the 4th house for how Rohini’s fertility themes show in home and relationship life.',
  },

  mrigashira: {
    dashaStart:
      'Mrigashira Moon opens with Mars mahadasha (7 years). Even though the mansion is gentle and Soma-ruled in symbolism, the first dasha injects search energy with martial drive—moves, research spurts, and restless pursuit of the “right” place or person. After Mars comes Rahu’s long 18-year cycle, which can stretch Mrigashira’s curiosity into foreign, digital, or unconventional quests. Watch the Taurus–Gemini bridge: early Mrigashira leans earthy; later degrees lean airy and more verbally exploratory.',
    muhurtaUse:
      'Classed as mridu (soft), Mrigashira supports friendship rites, artistic starts, gentle travel for pleasure, and refined sensory work (perfume, music, textiles). It is less ideal for aggressive litigation, demolition, or harsh medical procedures. Deer symbolism plus Soma’s cool influence make it a preferred electional when the goal is seeking and soft opening rather than forceful conclusion.',
    relationships:
      'Female-serpent yoni bonds well with male-serpent (Rohini) and other serpent partners; mongoose remains the traditional enemy. Deva gana pairs smoothly with Deva and acceptably with Manushya. Moksha motivation often shows as a partner who keeps looking for deeper meaning—matching works better when the other chart also tolerates exploration rather than demanding immediate settlement.',
    practiceNote:
      'Confirm the Moon’s sign half (Taurus vs Gemini) and Mars dasha balance on the kundli. Use the nakshatra calculator to lock pada, then on compatibility check serpent yoni and Deva gana against the partner, paying special attention to 7th-house stability if both Moons are restless seekers.',
  },

  ardra: {
    dashaStart:
      'Ardra Moon begins Vimshottari under Rahu’s 18-year mahadasha—a long, stormy opening that matches Rudra’s tear-and-renewal myth. Early adulthood may involve foreign influences, technology, upheaval, or intense mental weather before Jupiter’s 16-year period arrives to teach and stabilize. Because Rahu’s span is long, even mid-Ardra births often spend a substantial stretch in Rahu before the handoff. The Gemini air setting amplifies Rahu’s appetite for information and disruption.',
    muhurtaUse:
      'Ardra is tikshna (sharp). Electional use favors surgery, lawsuits, chemical work, research that cuts into problems, and controlled destruction—not marriage, housewarming, or soft artistic launches. The teardrop/diamond symbol signals processes that hurt before they clarify; muhurta advice is to schedule Ardra when pain or precision is intentional.',
    relationships:
      'Female-dog yoni matches dog partners (including Mula’s male dog) and conflicts with deer yoni. Manushya gana is middle-path in matching; Kama motivation can create high desire intensity that needs clear boundaries. In milan, compensate Gana or Yoni deficits with strong overall Ashtakoota and check Mercury/Rahu links so intellectual storms do not become chronic relationship volatility.',
    practiceNote:
      'Open the kundli dasha view and confirm Rahu as the birth mahadasha with its remaining years. Inspect Rahu’s house and dispositor in Gemini, then on compatibility evaluate dog yoni and watch deer-yoni partners; also read the 3rd and 6th houses for how Ardra’s storm energy argues or heals.',
  },

  punarvasu: {
    dashaStart:
      'Punarvasu Moon starts Vimshottari with Jupiter’s 16-year mahadasha—an optimistic, restorative opening under Aditi’s boundless protection. Early life themes often include second chances, teaching, travel that returns home, and philosophical reframing after setbacks. Saturn’s 19-year period follows, which can test Punarvasu’s faith with harder structure. The Gemini–Cancer span means early Punarvasu leans communicative while later degrees lean nurturing and protective.',
    muhurtaUse:
      'As a chara mansion with a “return of the light” mythos, Punarvasu is chosen for travel that expects a safe return, renewing contracts, teaching starts, and recovery projects. It is less preferred for one-way permanent emigration muhurtas or harsh cutting rites. The quiver-of-arrows symbol supports starting again with better aim rather than never starting.',
    relationships:
      'Female-cat yoni pairs with cat partners (Ashlesha is male cat) and is inimical with rat yoni. Deva gana favors Deva Moons and works with Manushya; Rakshasa partners need stronger overall gunas. Artha motivation here is soft—security through care and wisdom rather than raw accumulation—so matching improves when both charts value growth after rupture, not perfectionism.',
    practiceNote:
      'On the kundli, verify Jupiter mahadasha balance and whether the Moon sits in Gemini or Cancer within Punarvasu. Run compatibility for cat yoni and Deva gana, and check Jupiter’s condition for how Aditi’s nurture shows in marriage and children significations.',
  },

  pushya: {
    dashaStart:
      'Pushya Moon opens with Saturn’s 19-year mahadasha—austere timing for the most auspicious nakshatra, yet coherent with Brihaspati’s long apprenticeship theme. Early decades may feel dutiful, structured, or delayed before Mercury’s 17-year period brings lighter learning and commerce. Because Saturn’s span is long, Pushya natives often build character under constraint before enjoying softer cycles. Cancer placement keeps the emotional body central even while Saturn teaches.',
    muhurtaUse:
      'Pushya is widely treated as a laghu/kshipra auspicious mansion for most constructive acts—education, medical care, business openings, and spiritual rites—while some classical lines still caution against marriage in Pushya. Cow-udder/lotus symbolism and Brihaspati’s blessing make it a default “good” electional when speed plus nourishment are needed. Avoid it mainly when the ritual specifically requires a fierce (ugra) nakshatra.',
    relationships:
      'Male-sheep yoni matches sheep (Krittika is female sheep) and conflicts with monkey yoni. Deva gana plus Dharma motivation produce high “good person” scores with other Deva Moons; Manushya is usually fine. In milan, Pushya’s protective instinct can smother freer partners—look at the 4th and 7th houses so caretaking does not become control.',
    practiceNote:
      'Confirm Saturn as the opening dasha lord and note its remaining years on the kundli timeline. Check Moon’s strength in Cancer, then on compatibility read sheep yoni and Deva gana; also open the nakshatra calculator to confirm pada before trusting name-syllable or navamsha notes.',
  },

  ashlesha: {
    dashaStart:
      'Ashlesha Moon begins Vimshottari with Mercury’s 17-year mahadasha. The Naga mansion’s penetrating mind meets a long mercurial cycle—research, speech, strategy, and sometimes secretive commerce dominate early adult patterning. Ketu’s 7-year period follows, which can strip attachments the Mercury years built. Sitting at the end of Cancer, Ashlesha often feels emotionally coiled; Mercury dasha trains how that coil speaks and calculates.',
    muhurtaUse:
      'Ashlesha is tikshna and linked with poison, occult, and serpentine work. Electional use includes pharmacy, investigation, hypnosis-related timing, and controlled destruction of pests or secrets—not marriage, childbirth rites, or gentle housewarming. Classical texts treat it as a mansion for precision strikes rather than public celebration.',
    relationships:
      'Male-cat yoni bonds with female-cat (Punarvasu) and is hostile to rat yoni (Magha / Purva Phalguni). Rakshasa gana prefers Rakshasa Moon partners; Deva partners need strong overall Ashtakoota and clear Mercury dignity. Dharma motivation in Ashlesha can look like ethical cunning—matching works when both charts respect psychological depth without glamorizing manipulation.',
    practiceNote:
      'On the kundli, lock Mercury mahadasha balance and Mercury’s dignity relative to the Cancer Moon. Use compatibility to check cat yoni and Rakshasa gana, and inspect the 8th and 12th houses for how Ashlesha’s secrecy and kundalini themes actually play out.',
  },

  magha: {
    dashaStart:
      'Magha Moon restarts the Vimshottari sequence with Ketu’s 7-year mahadasha—same lord as Ashwini, but filtered through Pitris and Leo’s throne. Early themes often involve ancestry, status shock, or ego pruning before Venus’s long 20-year comfort cycle arrives. Ketu here can feel like losing a crown to find a truer lineage role. Degree into 0°–13°20′ Leo sets how much Ketu remains at birth.',
    muhurtaUse:
      'Magha is ugra and ancestral. Prefer it for shraddha, authority rituals, coronation-like appointments, and work tied to lineage or government status; avoid soft romance muhurtas and delicate artistic openings. The royal-throne symbol supports electional timing when dignity and past-bloodlines must be honored, not when equality and play are the goals.',
    relationships:
      'Male-rat yoni matches rat partners (Purva Phalguni is female rat) and conflicts with cat yoni. Rakshasa gana prefers Rakshasa Moons; Artha motivation means Magha often expects respect and tangible provision in partnership. In milan, status mismatch between charts can hurt more than raw guna totals—check 10th-house and Sun/Ketu links alongside Yoni.',
    practiceNote:
      'Verify Ketu mahadasha residual years and the Moon’s Leo placement on the kundli. On compatibility, score rat yoni carefully against cat-yoni partners, then review Sun, 9th, and 10th houses for how Pitri pride shows in marriage and career authority.',
  },

  'purva-phalguni': {
    dashaStart:
      'Purva Phalguni Moon opens with Venus mahadasha (20 years)—a long delight cycle under Bhaga that matches the hammock symbolism of pleasure, art, and social warmth in Leo. Early adult life may prioritize creativity and romance before the Sun’s 6-year period demands more visible duty. Residual Venus shrinks toward the end of 13°20′–26°40′ Leo, so late births hand off to the Sun sooner. The Kama motivation of this mansion thrives when Venus is dignified.',
    muhurtaUse:
      'As a mridu nakshatra, Purva Phalguni is favored for marriage, arts, entertainment launches, beauty work, and festive contracts. It is avoided for austere renunciation rites, harsh litigation, and demolition. Bhaga’s delight and the front-legs-of-the-bed symbol make it a classic “enjoy and celebrate” electional window.',
    relationships:
      'Female-rat yoni pairs with male-rat (Magha) and is inimical with cat yoni. Manushya gana matches Manushya best; Kama motivation raises the importance of Venus–Mars chemistry in both charts. In milan, high pleasure compatibility can mask weak long-term duty—confirm 7th-house and Darakaraka strength so charm outlasts the party.',
    practiceNote:
      'On the kundli, confirm Venus as birth mahadasha lord and Venus’s condition in the chart. Run compatibility for rat yoni and Manushya gana, and check the 5th and 7th houses for how Purva Phalguni’s creative-romance axis actually operates.',
  },

  'uttara-phalguni': {
    dashaStart:
      'Uttara Phalguni Moon starts with the Sun’s 6-year mahadasha under Aryaman’s patronage ethic. Early patterning emphasizes contracts, helpful alliances, and public responsibility across the Leo–Virgo bridge. Moon mahadasha (10 years) follows, deepening loyalty and caretaking themes. Because the Sun period is brief, many natives feel the “helpful adult” role arrive early, then soften into more emotional bonding in the Moon cycle.',
    muhurtaUse:
      'Uttara Phalguni is sthira—good for lasting partnerships, patronage agreements, marriage in many traditions, and permanent service institutions. Avoid it for temporary flings of timing, frequent travel starts, or acts meant to be undone quickly. The back-legs-of-the-bed symbol completes what Purva Phalguni begins: commitment after delight.',
    relationships:
      'Male-cow yoni matches cow partners (Uttara Bhadrapada is female cow) and conflicts with tiger yoni. Manushya gana plus Moksha motivation favors partners who honor promises and shared service. In milan, Aryaman’s patronage can create one-sided helping—check whether both charts give and receive, not only whether gunas look high on paper.',
    practiceNote:
      'Confirm whether the Moon is in Leo or Virgo within Uttara Phalguni, then note Sun mahadasha balance on the kundli. On compatibility, evaluate cow yoni and Manushya gana, and inspect the 7th and 11th houses for contract-and-friendship durability.',
  },

  hasta: {
    dashaStart:
      'Hasta Moon opens Vimshottari with the Moon’s 10-year mahadasha in Virgo—skilled hands meeting a lunar cycle of craft, wit, and practical service. Early decades often refine manual or analytical talent before Mars (7 years) pushes competitive output. Savitar’s creative solar aspect still needs lunar pacing; rushed Mars later can spoil Hasta’s precision if Mars is afflicted. Pada choice strongly colors whether the craft leans artistic, communicative, or technical.',
    muhurtaUse:
      'Hasta is kshipra/laghu—excellent for craftsmanship, trade deals, healing-hand work, writing short projects, and clever problem-solving starts. It is less ideal for slow agricultural permanence or fierce destructive rites. The open-hand symbol makes it a go-to electional when dexterity and quick intelligence must win.',
    relationships:
      'Female-buffalo yoni pairs with male-buffalo (Swati) and is hostile to horse yoni. Deva gana matches Deva well; Moksha motivation here often shows as wanting skillful independence inside the bond. In milan, witty Hasta Moons need partners who enjoy banter—Mercury links between charts matter as much as raw Yoni score.',
    practiceNote:
      'On the kundli, verify Moon mahadasha residual years and Moon’s Virgo dignity. Use the nakshatra tool for exact pada, then on compatibility check buffalo yoni against horse-yoni partners and review Mercury for how Hasta’s hands-and-humor theme shows in daily relating.',
  },

  chitra: {
    dashaStart:
      'Chitra Moon begins with Mars mahadasha (7 years) under Tvashtar, the celestial architect. Early life often pushes design, competition, and aesthetic ambition across the Virgo–Libra divide. Rahu’s 18-year period follows, which can globalize or digitize Chitra’s design obsession. Mars opening plus jewel symbolism frequently means “build something striking,” then Rahu asks whether the image is real.',
    muhurtaUse:
      'As a mridu mansion, Chitra supports architecture starts, fashion launches, jewelry work, photography, and beautification projects. Avoid ugra-style demolition timings and austere renunciation rites. Tvashtar’s mandate is to shape form; choose Chitra when the goal is craftsmanship of beauty, not raw force.',
    relationships:
      'Female-tiger yoni matches tiger partners (Vishakha is male tiger) and conflicts with cow yoni. Rakshasa gana prefers Rakshasa Moons; Kama motivation elevates appearance and chemistry. In milan, Chitra’s glamour can outpace emotional follow-through—confirm Venus and 7th-house substance beyond first impressions.',
    practiceNote:
      'Confirm Mars dasha balance and whether the Moon sits in Virgo or Libra on the kundli. Run compatibility for tiger yoni and Rakshasa gana, and inspect Venus/Mars aspects for how Chitra’s design-desire pattern behaves in partnership.',
  },

  swati: {
    dashaStart:
      'Swati Moon opens with Rahu’s 18-year mahadasha—independent Vayu energy meeting a long nodal appetite for trade, travel, and unconventional freedom in Libra. Jupiter’s 16-year cycle follows and can mature restless independence into wiser enterprise. Because Rahu is long, many Swati natives spend their formative career years abroad, online, or off the traditional path before Jupiter teaches balance.',
    muhurtaUse:
      'Swati is chara—favored for trade, diplomacy, travel, yoga or movement practices, and flexible business launches. It is weaker for fixed foundations and immovable property rituals. The young-plant-in-wind symbol supports electional timing when adaptability is the asset.',
    relationships:
      'Male-buffalo yoni pairs with female-buffalo (Hasta) and is inimical with horse yoni. Deva gana plus Artha motivation favor entrepreneurial partners who respect autonomy. In milan, excessive independence scores can look like commitment fear—check 7th-house and Vayu-related air sign links so freedom does not erase partnership.',
    practiceNote:
      'On the kundli, open Rahu mahadasha residual years and Rahu’s dispositors from Libra. On compatibility, score buffalo yoni carefully versus horse, and review the 3rd, 7th, and 11th houses for how Swati’s wind-like independence negotiates closeness.',
  },

  vishakha: {
    dashaStart:
      'Vishakha Moon starts with Jupiter’s 16-year mahadasha under Indra-Agni—goal fire wrapped in a long guru cycle. Early decades often pursue achievement, credentials, or competitive victory across Libra–Scorpio. Saturn’s 19-year period afterward tests whether those victories were sustainable. Dharma motivation means the Jupiter opening is not only luck; it asks for righteous aim.',
    muhurtaUse:
      'Vishakha is mishra (mixed). Use it for competitive launches, research milestones, and projects that need both negotiation and force; avoid purely gentle artistic muhurtas and purely destructive rites that belong to ugra mansions. The triumphal-arch symbol favors electional timing when a finish line must be crossed.',
    relationships:
      'Male-tiger yoni matches female-tiger (Chitra) and conflicts with cow yoni. Rakshasa gana prefers Rakshasa partners; Dharma motivation can turn into righteous pressure on a spouse. In milan, watch jealousy significators (Mars, 8th house) so triumph-seeking does not erode trust.',
    practiceNote:
      'Verify Jupiter as birth mahadasha lord and the Moon’s Libra vs Scorpio half on the kundli. Check tiger yoni and Rakshasa gana on compatibility, then inspect the 10th and 7th houses for how Indra-Agni ambition shares space with partnership.',
  },

  anuradha: {
    dashaStart:
      'Anuradha Moon opens with Saturn’s 19-year mahadasha under Mitra—friendship and devotion built through long apprenticeship in Scorpio. Early life may feel austere or duty-heavy before Mercury’s 17-year period lubricates social organization and speech. Saturn here forges loyal networks the hard way; Mercury later helps administer them. Lotus symbolism still blooms, but often after delay.',
    muhurtaUse:
      'Anuradha is mridu—suited to friendship rites, organizational founding, foreign-travel alliances, and contracts meant to survive adversity. Avoid sharp surgical or poisonous timings better held for tikshna mansions. Mitra’s friendship deity makes it a preferred electional when alliance, not conquest, is the goal.',
    relationships:
      'Female-deer yoni matches deer partners (Jyeshtha is male deer) and is inimical with dog yoni. Deva gana plus Dharma motivation favor devoted, community-minded partners. In milan, over-attachment is the risk—check Moon and Venus strength so loyalty does not become jealous clinging.',
    practiceNote:
      'On the kundli, confirm Saturn mahadasha balance and Saturn’s relationship to the Scorpio Moon. Run compatibility for deer yoni versus dog, and review the 11th and 7th houses for Mitra-style friendship inside marriage.',
  },

  jyeshtha: {
    dashaStart:
      'Jyeshtha Moon begins with Mercury’s 17-year mahadasha under Indra—seniority meeting a long cycle of strategy, speech, and administrative cunning at the end of Scorpio. Ketu’s 7-year period follows and can isolate the “eldest” role or strip status. Mercury trains the protective mind; Ketu later asks what authority was for. Exact residual Mercury years hinge on longitude toward 30° Scorpio.',
    muhurtaUse:
      'Jyeshtha is tikshna. Electional use includes protection work, policing logic, occult timing, and decisive authority acts—not soft wedding muhurtas or gentle creative openings. The earring/umbrella symbols of rank support timings when seniority must be asserted or defended.',
    relationships:
      'Male-deer yoni pairs with female-deer (Anuradha) and conflicts with dog yoni. Rakshasa gana prefers Rakshasa Moons; Artha motivation expects tangible respect and provision. In milan, “eldest child” psychology can dominate the bond—check Sun/Mercury and 10th-house ego needs alongside Yoni.',
    practiceNote:
      'Confirm Mercury mahadasha residual years on the kundli and Mercury’s dignity. On compatibility, evaluate deer yoni and Rakshasa gana, then inspect the 8th and 10th houses for how Jyeshtha’s protective authority shows under stress.',
  },

  mula: {
    dashaStart:
      'Mula (Moola) Moon opens with Ketu’s 7-year mahadasha under Nirrti—uprooting at the start of Sagittarius. Early patterning often includes investigation, loss-and-rebuild cycles, or radical honesty about foundations before Venus’s 20-year period offers reconstruction through desire and values. Ketu here digs to the root; Venus later asks what is worth replanting. Birth longitude inside 0°–13°20′ Sagittarius sets Ketu’s remaining span.',
    muhurtaUse:
      'Mula is tikshna and dissolution-oriented. Prefer it for research that uproots causes, herbal/medical investigation, ending toxic contracts, and occult inquiry—not for marriage, housewarming, or sowing meant to last. The tied-roots symbol is electional for digging out, not for decorating the surface.',
    relationships:
      'Male-dog yoni matches dog partners (Ardra is female dog) and conflicts with deer yoni. Rakshasa gana plus Kama motivation can create intense, investigative bonds that scare gentler Deva Moons. In milan, compensate difficult Gana with strong overall gunas and clear 8th-house honesty agreements.',
    practiceNote:
      'On the kundli, verify Ketu mahadasha balance and Ketu’s link to the Sagittarius Moon. Check dog yoni against deer on compatibility, and review the 8th and 12th houses for how Nirrti’s uprooting theme appears in intimacy and shared resources.',
  },

  'purva-ashadha': {
    dashaStart:
      'Purva Ashadha Moon starts with Venus mahadasha (20 years) under Apas—invincible conviction wrapped in a long Venusian influence cycle in Sagittarius. Early adult life may feel persuasive, proud, and emotionally/physically fluid before the Sun’s 6-year period demands cleaner leadership. Late-degree births exit Venus sooner. Moksha motivation here often seeks liberation through winning the argument for a higher cause.',
    muhurtaUse:
      'Often treated as ugra/water-linked: useful for purification, shipping or water projects, legal advocacy starts, and forceful persuasion campaigns; weaker for meek compromise rites. The elephant-tusk/fan symbols support electional timing when influence must spread and cling like water.',
    relationships:
      'Male-monkey yoni matches monkey partners (Shravana is female monkey) and conflicts with sheep yoni. Manushya gana matches Manushya; pride is the relational risk. In milan, check whether both charts can lose gracefully—Purva Ashadha’s invincibility narrative can reject equal partnership.',
    practiceNote:
      'Confirm Venus as opening dasha lord and Venus’s dignity on the kundli. On compatibility, score monkey yoni and Manushya gana, then inspect Jupiter and the 9th house for how Apas conviction mixes with belief and marriage dharma.',
  },

  'uttara-ashadha': {
    dashaStart:
      'Uttara Ashadha Moon opens with the Sun’s 6-year mahadasha under the Vishwedevas—lasting victory themes arriving early across Sagittarius–Capricorn. Moon mahadasha (10 years) follows, humanizing the permanent-achievement drive with emotional accountability. Because the Sun span is short, many natives feel “serious purpose” early, then learn softer leadership in the Moon cycle. Sthira quality of the mansion echoes in dasha: results that stick.',
    muhurtaUse:
      'Uttara Ashadha is sthira—excellent for permanent appointments, enduring institutions, defense of principles, and victories meant to last. Avoid temporary travel-start muhurtas and reversible contracts. The later tusk/small-bed symbolism completes Purva Ashadha’s push with durable settlement.',
    relationships:
      'Male-mongoose yoni matches mongoose and is hostile to serpent yoni (Rohini/Mrigashira). Manushya gana plus Moksha motivation favor partners who respect delayed recognition and quiet duty. In milan, loneliness-in-success is the shadow—confirm 11th-house friendship support so victory is shared.',
    practiceNote:
      'Verify the Moon’s sign half and Sun mahadasha residual years on the kundli. Check mongoose versus serpent yoni on compatibility, and review the 10th and 7th houses for how lasting authority coexists with intimacy.',
  },

  shravana: {
    dashaStart:
      'Shravana Moon begins with the Moon’s own 10-year mahadasha under Vishnu—listening, learning, and connecting as the opening life curriculum in Capricorn. Mars (7 years) follows and can turn gathered knowledge into assertive teaching or media moves. Early lunar years build the ear; Mars later asks the native to speak or lead with what was heard. Artha motivation channels listening into livelihood.',
    muhurtaUse:
      'Shravana is chara—favored for education starts, media launches, travel for learning, counseling practices, and networking. It is less ideal for immovable property consecration. Three-footprints/ear symbolism supports electional timing when knowledge must move and be transmitted.',
    relationships:
      'Female-monkey yoni pairs with male-monkey (Purva Ashadha) and conflicts with sheep yoni. Deva gana matches Deva; gossip sensitivity is the matching caution. In milan, high communication chemistry can tip into information control—check Mercury and 3rd-house links for healthy listening.',
    practiceNote:
      'On the kundli, confirm Moon mahadasha balance and Moon’s Capricorn condition. Run compatibility for monkey yoni and Deva gana, then inspect the 3rd, 4th, and 9th houses for how Vishnu’s preserving-through-listening theme shows in family and study.',
  },

  dhanishta: {
    dashaStart:
      'Dhanishta Moon opens with Mars mahadasha (7 years) under the Vasus—rhythm, group drive, and wealth ambition across Capricorn–Aquarius. Rahu’s 18-year period follows and can amplify fame, music, or unconventional wealth channels. Mars starts the beat; Rahu globalizes it. Dharma motivation asks whether abundance serves a larger order or only the drum of desire.',
    muhurtaUse:
      'Often treated as chara/movable: good for music launches, group enterprises, wealth instruments, and rhythmic or timed performances. Weaker for solitary renunciation rites. Drum/flute symbolism makes it a natural electional for collective sound and resource movement.',
    relationships:
      'Female-lion yoni matches lion partners (Purva Bhadrapada is male lion) and conflicts with elephant yoni. Rakshasa gana prefers Rakshasa Moons; marital friction around resources is the classical caution. In milan, score money attitudes via 2nd/11th houses so Dhanishta’s abundance drive does not become greed conflict.',
    practiceNote:
      'Confirm Mars dasha residual years and Capricorn vs Aquarius Moon placement on the kundli. Check lion yoni versus elephant on compatibility, and review Mars/Rahu links for how rhythm and wealth ambition play in partnership.',
  },

  shatabhisha: {
    dashaStart:
      'Shatabhisha Moon starts with Rahu’s 18-year mahadasha under Varuna—the hundred healers meeting a long nodal cycle of secrecy, research, and cosmic waters in Aquarius. Jupiter’s 16 years follow and can ethicize or teach what Rahu experimented with. Isolation and healing gifts often braid through the Rahu stretch. Dharma motivation asks that secret knowledge serve repair, not mere eccentricity.',
    muhurtaUse:
      'Shatabhisha is used for medical treatment starts, pharmaceutical work, astronomy/technology launches, and healing research; avoid soft public wedding spectacles when privacy is required. Empty-circle/100-flowers symbolism supports electional timing for specialized cures and veiled knowledge.',
    relationships:
      'Female-horse yoni matches horse (Ashwini is male horse) and conflicts with buffalo yoni. Rakshasa gana plus need for solitude can score poorly with clingy Manushya partners unless space agreements are explicit. In milan, prioritize charts that respect independence and healing vocation over constant socializing.',
    practiceNote:
      'On the kundli, open Rahu mahadasha residual years and Rahu’s Aquarius network. On compatibility, evaluate horse yoni versus buffalo, then inspect the 6th, 8th, and 12th houses for how Varuna’s healing-secrecy pattern shows in daily life.',
  },

  'purva-bhadrapada': {
    dashaStart:
      'Purva Bhadrapada Moon opens with Jupiter’s 16-year mahadasha under Aja Ekapada—ideological fire across Aquarius–Pisces. Early decades may feel prophetic, sacrificial, or dual-natured before Saturn’s 19-year period grounds the vision in austerity. Artha motivation here is paradoxical: seeking resources to fund a fierce ideal. Jupiter opens the sermon; Saturn grades it.',
    muhurtaUse:
      'Classed as ugra: suited to intense research, occult study, metal work, and transformative rites that accept discomfort; avoided for gentle marriage and luxury launches. Sword/front-of-funeral-cot symbolism marks electional use when a chapter must be cut for a larger cause.',
    relationships:
      'Male-lion yoni pairs with female-lion (Dhanishta) and conflicts with elephant yoni. Manushya gana matches Manushya; fanaticism is the relational risk. In milan, check whether both charts can hold intensity without scorched-earth arguments—Mars and 8th-house links matter.',
    practiceNote:
      'Verify Jupiter mahadasha balance and Aquarius vs Pisces Moon half on the kundli. Score lion yoni on compatibility, then review Jupiter/Saturn and the 9th house for how Aja Ekapada idealism negotiates shared beliefs.',
  },

  'uttara-bhadrapada': {
    dashaStart:
      'Uttara Bhadrapada Moon starts with Saturn’s 19-year mahadasha under Ahir Budhnya—deep-serpent wisdom apprenticed through a long Saturn cycle in Pisces. Mercury’s 17-year period follows and can articulate the silent depth Saturn forged. Early life may feel withdrawn or karmically serious before speech and skill lighten. Kama motivation here seeks fulfillment through controlled depth, not flash.',
    muhurtaUse:
      'Sthira and spiritually weighted: preferred for meditation retreats, charity foundations, long research, and lasting compassionate institutions; weaker for flashy entertainment muhurtas. Back-of-funeral-cot/twins symbolism supports electional timing for completion, rest, and wise closure.',
    relationships:
      'Female-cow yoni pairs with male-cow (Uttara Phalguni) and conflicts with tiger yoni. Manushya gana favors steady partners; aloofness is the caution. In milan, ensure the other chart does not need constant fireworks—Uttara Bhadrapada thrives with patient devotion.',
    practiceNote:
      'On the kundli, confirm Saturn as birth mahadasha lord and Saturn’s dignity with the Pisces Moon. Check cow yoni versus tiger on compatibility, and inspect the 12th and 9th houses for how deep-serpent wisdom shows in spiritual and marital life.',
  },

  revati: {
    dashaStart:
      'Revati Moon opens with Mercury’s 17-year mahadasha under Pushan—the nourishing guide at the zodiac’s end. Early patterning emphasizes guidance, travel completion, caretaking commerce, and gentle intelligence in late Pisces before Ketu’s 7-year period dissolves attachments. Mercury teaches how to shepherd others; Ketu later asks what must be released at the finish line. Moksha motivation fits the last mansion’s exit themes.',
    muhurtaUse:
      'Revati is mridu—excellent for journeys’ safe completion, childcare or eldercare starts, shipping/guiding professions, and nourishing contracts. Avoid fierce ugra acts. Fish/drum symbolism supports electional timing when people or goods must be escorted to a gentle destination.',
    relationships:
      'Female-elephant yoni pairs with male-elephant (Bharani) and conflicts with lion yoni. Deva gana matches Deva cleanly; over-giving is the matching risk. In milan, look for partners who reciprocate care—Pushan’s guide role should not become unpaid labor in the relationship.',
    practiceNote:
      'Confirm Mercury mahadasha residual years and Moon at the end of Pisces on the kundli. On compatibility, evaluate elephant yoni versus lion, then review the 4th, 9th, and 12th houses for how Revati’s guiding-nourishing theme completes the chart story.',
  },
};

export function getNakshatraEssay(slug: string): NakshatraEssay | null {
  return NAKSHATRA_ESSAYS[slug] ?? null;
}
