/**
 * Rich, long-form article content for high-priority
 * planet-in-house pages (career/marriage focus). These supplement the base interpretation
 * with detailed SEO paragraphs, remedies, celebrity examples, and FAQs.
 */

export interface RichSection {
  heading: string;
  body: string;
}

export interface RichArticle {
  slug: string;
  intro: string;
  sections: RichSection[];
  remedies: string[];
  faqs: { q: string; a: string }[];
}

export const RICH_ARTICLES: Record<string, RichArticle> = {
  'sun-in-1st-house': {
    slug: 'sun-in-1st-house',
    intro:
      'When the Sun occupies the 1st house (Lagna) in a Vedic birth chart, it creates one of the most powerful placements for personal authority. The ascendant is the house of self — your physical body, vitality, and the lens through which the world sees you. A strong Sun here blesses the native with a commanding presence, leadership instincts, and natural confidence. This placement is found in the charts of politicians, CEOs, and self-made entrepreneurs who radiate an unmistakable sense of purpose.',
    sections: [
      {
        heading: 'Personality & Physical Appearance',
        body: 'Sun in the 1st house gives a broad forehead, warm complexion, and athletic build. The native carries themselves with dignity and often appears taller than they are. Eyes are bright and confident. In social situations, they naturally become the centre of attention without seeking it. The ego is strong but, when the Sun is well-placed in its own sign (Leo) or exalted (Aries), this translates to genuine self-assurance rather than arrogance.',
      },
      {
        heading: 'Career & Professional Life',
        body: 'Government service, politics, administration, and C-suite corporate roles are natural fits. The native thrives in positions where they can set the vision and lead from the front. Entrepreneurship suits them because they need autonomy. A combust or afflicted Sun may create ego clashes with authority figures, leading to frequent job changes until they find a role with sufficient independence.',
      },
      {
        heading: 'Health Implications',
        body: 'The Sun rules the heart, bones, and overall vitality. In the 1st house, it generally gives good constitution and strong immunity. However, an afflicted Sun (conjunct Rahu or Saturn) can indicate heart conditions, bone issues, or chronic headaches. Pitta dosha tends to be dominant — the native should guard against acidity, inflammation, and overheating.',
      },
      {
        heading: 'Relationships & Marriage',
        body: 'The native is an equal partner but can be domineering if the Sun is in a fiery sign. Spouse should ideally have a strong Moon or Venus to balance the intense solar energy. The 7th house (partnerships) receives the Sun\'s direct aspect, which can make the partner government-connected or authoritative. Marriage works best when both partners respect each other\'s independence.',
      },
    ],
    remedies: [
      'Offer water to the Sun (Surya Arghya) every morning at sunrise facing east.',
      'Chant the Aditya Hridayam Stotram or Gayatri Mantra daily.',
      'Wear a natural Ruby (Manik) of at least 3 carats in a gold ring on the ring finger after consulting an astrologer.',
      'Donate wheat, jaggery, or copper items on Sundays.',
      'Avoid eating non-vegetarian food on Sundays for best results.',
    ],
    faqs: [
      { q: 'Is Sun in the 1st house always good?', a: 'A strong, well-aspected Sun in the 1st house is excellent for leadership, health, and authority. However, if the Sun is debilitated (in Libra) or severely afflicted by malefics like Saturn or Rahu, the positive effects diminish — the native may struggle with ego issues, authority conflicts, and health problems.' },
      { q: 'Which ascendant benefits most from Sun in the 1st house?', a: 'Aries (exaltation) and Leo (own sign) ascendants gain the maximum benefit. Sagittarius rising also benefits because the Sun is a yoga-karaka for this lagna. Libra ascendant is the weakest placement as the Sun is debilitated.' },
      { q: 'Does Sun in the 1st house delay marriage?', a: 'Not inherently. The Sun aspects the 7th house, which can make the native choosy about partners. Marriage may be slightly delayed if the Sun is conjunct Saturn, but this is due to the Saturn influence, not the Sun alone.' },
    ],
  },

  'moon-in-4th-house': {
    slug: 'moon-in-4th-house',
    intro:
      'The Moon in the 4th house is one of the most auspicious placements in Vedic astrology. The 4th house is the natural home of the Moon — it governs mother, emotional security, home, property, vehicles, and inner peace. When the Moon sits here, the native enjoys deep emotional roots, a loving maternal bond, and material comforts. This is a classical indicator of "Sukha Yoga" — the yoga of happiness and contentment.',
    sections: [
      {
        heading: 'Emotional Foundation & Mental Peace',
        body: 'This placement gifts an extraordinarily rich inner life. The native is emotionally intelligent, intuitive, and empathetic. They find peace in familiar surroundings — their home is their sanctuary. Mental health is generally good when the Moon is waxing or full. A waning or new Moon here may create mood swings and anxiety, especially during the Dasha periods of the Moon.',
      },
      {
        heading: 'Mother & Family Life',
        body: 'The relationship with the mother is typically warm and nurturing. The mother may be influential, property-owning, or emotionally dominant in the family. The native inherits strong family values and often lives close to their birthplace. Real estate and ancestral property are significant sources of wealth.',
      },
      {
        heading: 'Property, Vehicles & Material Comforts',
        body: 'Moon in the 4th house is a classic indicator of property ownership. The native often acquires land, houses, or vehicles relatively early in life. If the Moon is in Cancer (own sign) or Taurus (exalted), property accumulation is exceptional. Even in average dignity, the native enjoys comfortable living conditions.',
      },
      {
        heading: 'Education & Academic Life',
        body: 'The 4th house rules formal education up to the undergraduate level. A strong Moon here gives excellent memory, love for learning, and academic success — especially in subjects like history, psychology, literature, and the arts. The native may have a home library or a strong connection to educational institutions.',
      },
    ],
    remedies: [
      'Wear a natural Pearl (Moti) in a silver ring on the little finger.',
      'Keep a silver bowl of water near your bed at night and pour it into a plant in the morning.',
      'Respect your mother and care for elderly women in the family.',
      'Chant "Om Chandraya Namah" 108 times on Mondays.',
      'Donate white items — rice, milk, white cloth — on Mondays.',
    ],
    faqs: [
      { q: 'Is Moon in the 4th house good for buying property?', a: 'Yes, this is one of the best placements for property acquisition. The native often owns multiple properties, especially if the Moon is in Taurus, Cancer, or aspected by Jupiter. Even a slightly afflicted Moon tends to give at least one property.' },
      { q: 'Does Moon in the 4th house make someone emotional?', a: 'It enhances emotional depth and sensitivity, but "emotional" is not the same as "unstable." A well-placed Moon gives emotional intelligence, empathy, and the ability to connect deeply with others. Only a severely afflicted Moon (conjunct Rahu or Ketu) may cause emotional turbulence.' },
      { q: 'How does Moon in the 4th house affect career?', a: 'Careers related to real estate, hospitality, food, nursing, psychology, interior design, and education are favoured. The native may work from home or in home-based businesses. Public-facing careers where emotional connection matters also suit them.' },
    ],
  },

  'jupiter-in-5th-house': {
    slug: 'jupiter-in-5th-house',
    intro:
      'Jupiter in the 5th house is celebrated as one of the finest placements in all of Vedic astrology. Known as "Putra Karaka" (significator of children), Jupiter in the house of children, intelligence, and past-life merit creates a powerful Dhana Yoga and Putra Yoga simultaneously. The native is blessed with wisdom, creative intelligence, well-mannered children, and often exceptional good fortune in speculation and investments.',
    sections: [
      {
        heading: 'Intelligence & Education',
        body: 'The 5th house governs higher intelligence, creative thinking, and the ability to advise others. Jupiter here gives a philosophical mind, excellent grasp of scriptures and mathematics, and a natural teaching ability. The native often holds advanced degrees or becomes a subject-matter expert. In the charts of professors, spiritual teachers, and research scientists, this placement appears with remarkable frequency.',
      },
      {
        heading: 'Children & Progeny',
        body: 'Jupiter is the natural significator of children, and the 5th house directly rules progeny. This placement usually blesses the native with obedient, intelligent children who bring joy and pride. The firstborn often has Jupiterian qualities — wisdom, generosity, and academic excellence. If Jupiter is retrograde, conception may be slightly delayed but the children are ultimately well-placed in life.',
      },
      {
        heading: 'Wealth Through Speculation',
        body: 'The 5th house rules speculation, stock markets, and games of chance. Jupiter\'s benefic influence here creates a protective shield around financial risks. The native often gains through the stock market, mutual funds, and creative ventures. However, this should not be taken as a guarantee — the overall chart must support speculative gains.',
      },
      {
        heading: 'Spiritual Inclination & Past-Life Merit',
        body: 'The 5th house is the house of Purva Punya — merit from past lives. Jupiter here indicates the native was a spiritual practitioner, teacher, or philanthropist in a previous birth. This manifests as innate wisdom, natural ethical sense, and an attraction to mantras, meditation, and dharmic activities.',
      },
    ],
    remedies: [
      'Wear a natural Yellow Sapphire (Pukhraj) in gold on the index finger after astrological consultation.',
      'Chant "Om Guru Devaya Namah" or the Brihaspati Mantra on Thursdays.',
      'Teach or mentor someone regularly — Jupiter rewards knowledge sharing.',
      'Donate yellow items — turmeric, bananas, yellow cloth — on Thursdays.',
      'Visit a temple or place of learning every Thursday.',
    ],
    faqs: [
      { q: 'Does Jupiter in the 5th house guarantee wealth?', a: 'It creates strong potential for wealth through intelligence, speculation, and children. However, the Dasha timing, aspects, and overall chart must also support it. Jupiter in the 5th is a wealth indicator, not a guarantee.' },
      { q: 'Is Jupiter in the 5th house good for love?', a: 'Yes, the native attracts romantic partners through their wisdom and warmth. Love marriages are possible, especially if Venus also aspects the 5th or 7th house. The romantic life is generally fulfilling.' },
      { q: 'What if Jupiter is retrograde in the 5th house?', a: 'Retrograde Jupiter in the 5th house deepens the philosophical and spiritual nature. Children may come slightly later. The native may revise their education or return to studies mid-career. The essential beneficence of Jupiter is preserved.' },
    ],
  },

  'saturn-in-7th-house': {
    slug: 'saturn-in-7th-house',
    intro:
      'Saturn in the 7th house is one of the most discussed placements in Vedic astrology because it directly impacts marriage, partnerships, and public dealings. Saturn here brings a serious, disciplined, and sometimes challenging approach to relationships. Marriage may be delayed, the spouse may be older or more mature, and partnerships require significant effort. However, a well-placed Saturn in the 7th house ultimately creates the most durable and loyal marriages — ones built on commitment, mutual respect, and realistic expectations.',
    sections: [
      {
        heading: 'Marriage Timing & Partner Characteristics',
        body: 'Saturn delays what it touches, and in the 7th house, marriage typically occurs after 28-30 years of age. Early marriages under Saturn\'s influence often face restructuring. The spouse tends to be mature, responsible, hardworking, and possibly older. They may work in government, law, real estate, or any Saturnian field. The partner brings stability rather than romance — this is a marriage of substance, not just attraction.',
      },
      {
        heading: 'Business Partnerships',
        body: 'In business, Saturn in the 7th house creates slow but reliable partnerships. The native should choose older, experienced partners. Joint ventures succeed when both parties have clearly defined roles and expectations. Legal agreements are essential — Saturn rewards structure and penalizes vagueness. The native may face partnership disputes if Saturn is afflicted but ultimately learns to set strong boundaries.',
      },
      {
        heading: 'Impact on Public Image',
        body: 'The 7th house also governs "pada prapthi" — public recognition. Saturn here gives the native a serious public image. They are seen as reliable, authoritative, and no-nonsense. Politicians with this placement often win through their reputation for integrity and hard work rather than charisma.',
      },
      {
        heading: 'Challenges & Growth',
        body: 'The main challenge is emotional coldness or detachment in relationships. Saturn restricts emotional expression, and the native may appear distant even when they care deeply. Learning to communicate feelings is the lifetime lesson. After Saturn\'s maturation age (36), relationships typically improve dramatically.',
      },
    ],
    remedies: [
      'Chant "Om Sham Shanishcharaya Namah" 108 times on Saturdays.',
      'Wear a Blue Sapphire (Neelam) only after thorough astrological analysis — this gemstone is powerful and must suit the chart.',
      'Donate black sesame, mustard oil, or iron items on Saturdays.',
      'Feed crows and help elderly people, especially on Saturdays.',
      'Maintain honesty and discipline in all partnerships — Saturn tests integrity.',
    ],
    faqs: [
      { q: 'Does Saturn in the 7th house mean no marriage?', a: 'No, it does not deny marriage. It delays it and makes the native more selective. Most people with this placement marry after 28-30 and find lasting, committed partners. The marriage is often stronger than average because it is built on realistic foundations.' },
      { q: 'Is Saturn in the 7th house bad for love?', a: 'Saturn is not the planet of romance, so the love life may feel dry or restricted initially. The native often confuses duty with love. However, Saturn aspects the 1st house (self) and the 4th house (home), creating a deep commitment to family life once married.' },
      { q: 'Which sign is worst for Saturn in the 7th house?', a: 'Aries (debilitation) and Leo (enemy sign) are the most challenging. Saturn in Aries in the 7th can create ego battles in marriage. In Libra (exaltation), Capricorn, or Aquarius (own signs), Saturn gives excellent results in partnerships.' },
    ],
  },

  'venus-in-7th-house': {
    slug: 'venus-in-7th-house',
    intro:
      'Venus in the 7th house is a textbook indicator of a happy, romantic, and aesthetically fulfilling marriage. Venus is the natural significator (karaka) of marriage, love, and beauty, and the 7th house is the house of partnerships. When the significator sits in its own signification house, the results are amplified — the native attracts beautiful, charming, and artistically inclined partners. This is one of the strongest placements for marital happiness in Vedic astrology.',
    sections: [
      {
        heading: 'Marriage & Spouse Characteristics',
        body: 'The spouse is typically attractive, well-groomed, artistic, and socially charming. They may work in fashion, beauty, entertainment, art, or luxury goods. The marriage is often love-based rather than arranged, and physical attraction plays a significant role. If Venus is in Pisces (exaltation) or Taurus/Libra (own sign), the marriage is exceptionally harmonious.',
      },
      {
        heading: 'Romantic & Social Life',
        body: 'The native is naturally romantic, diplomatic, and popular in social circles. They have excellent taste in clothing, décor, and lifestyle. Social gatherings, parties, and cultural events are important parts of their life. The native may have multiple romantic opportunities before marriage, and sometimes this placement can indicate more than one significant relationship.',
      },
      {
        heading: 'Business & Financial Partnerships',
        body: 'Venus in the 7th house favours business partnerships, especially in creative, luxury, or beauty-related industries. The native may partner with someone who brings aesthetic sensibility or financial resources. Joint ventures in hospitality, fashion, food, and entertainment are particularly successful.',
      },
      {
        heading: 'Potential Challenges',
        body: 'The "karaka in karaka sthana" principle in Jyotish warns that the significator in its own house can sometimes over-deliver — leading to excessive focus on pleasure, multiple attractions, or unrealistic expectations in marriage. If Venus is conjunct Rahu, the native may be drawn to unconventional or cross-cultural relationships.',
      },
    ],
    remedies: [
      'Wear a natural Diamond (Heera) or White Sapphire in a platinum/silver ring on the ring finger.',
      'Chant "Om Shukraya Namah" 108 times on Fridays.',
      'Donate white items — rice, sugar, white flowers — on Fridays.',
      'Respect your spouse and maintain harmony in the relationship.',
      'Avoid extramarital relationships — Venus in the 7th rewards loyalty.',
    ],
    faqs: [
      { q: 'Does Venus in the 7th house guarantee a beautiful spouse?', a: 'It strongly indicates an attractive and charming spouse, but "beauty" is also influenced by Venus\'s sign, aspects, and dignity. In all cases, the spouse has a pleasant demeanour and good taste. Physical beauty is most prominent when Venus is in Taurus, Libra, or Pisces.' },
      { q: 'Can Venus in the 7th house cause extramarital affairs?', a: 'If Venus is afflicted by Rahu or Mars, or if the native has multiple afflictions to the 7th house, there can be a tendency toward multiple relationships. However, a well-placed Venus in the 7th house promotes loyalty and genuine love in marriage.' },
      { q: 'Is Venus in the 7th house good for career?', a: 'It enhances careers involving partnerships, beauty, art, luxury, and public relations. The native may earn through their spouse or through business partnerships. Careers in diplomacy, fashion, and entertainment are especially favoured.' },
    ],
  },

  'mars-in-7th-house': {
    slug: 'mars-in-7th-house',
    intro:
      'Mars in the 7th house is one of the most significant placements to analyse in marriage compatibility. This creates the well-known "Mangal Dosha" (Manglik condition), which is believed to bring challenges to married life if not addressed. However, the reality is far more nuanced than popular fear suggests. Mars in the 7th house gives a passionate, assertive, and sexually vibrant partner. The marriage has intensity — for better or worse — and the native must learn to channel Mars\'s fiery energy constructively.',
    sections: [
      {
        heading: 'Mangal Dosha & Marriage',
        body: 'When Mars occupies the 7th house, the native is classified as "Manglik." Traditional astrology recommends matching with another Manglik or performing specific remedies. The actual effect depends heavily on Mars\'s sign, aspects, and the overall chart. Mars in its own signs (Aries, Scorpio) or exaltation (Capricorn) gives a strong, protective spouse. In enemy signs or debilitation (Cancer), conflicts are more likely.',
      },
      {
        heading: 'Spouse Characteristics',
        body: 'The spouse is energetic, athletic, competitive, and action-oriented. They may work in the military, police, sports, engineering, or surgery. Physical attraction and sexual compatibility are strong. The spouse has a sharp mind and does not back down from confrontation — the native must learn to manage arguments without escalation.',
      },
      {
        heading: 'Business & Legal Partnerships',
        body: 'Mars in the 7th house can create aggressive business partnerships. The native may face legal disputes or competitive rivalries. However, in fields that require courage — defence, real estate, construction, sports management — this placement provides a competitive edge. Contracts should have clear dispute-resolution clauses.',
      },
      {
        heading: 'Cancellation of Mangal Dosha',
        body: 'Several conditions cancel or reduce Mangal Dosha: Mars in its own sign or exaltation, Jupiter\'s aspect on the 7th house, Mars in the 7th house of both partners, or Mars conjunct benefics. After age 28, the intensity of Mangal Dosha diminishes naturally. The key is matching energy levels — a passive partner will struggle, but an equally dynamic partner thrives.',
      },
    ],
    remedies: [
      'Perform Mangal Dosha Puja or Kumbh Vivah before marriage.',
      'Chant "Om Mangalaya Namah" 108 times on Tuesdays.',
      'Wear a Red Coral (Moonga) in a gold/copper ring on the ring finger after consultation.',
      'Donate red lentils, jaggery, or red cloth on Tuesdays.',
      'Channel physical energy through regular exercise or sports.',
    ],
    faqs: [
      { q: 'Is Mars in the 7th house always bad for marriage?', a: 'No. In its own signs (Aries, Scorpio) or exaltation (Capricorn), Mars protects the marriage and gives a loyal, courageous spouse. The challenges arise mainly when Mars is debilitated (Cancer) or severely afflicted by Saturn or Rahu.' },
      { q: 'Should a Manglik only marry a Manglik?', a: 'This is the traditional recommendation, but modern astrology considers the full chart. If Mars is well-placed, the Dosha is mild and may not require Manglik matching. Consult an experienced astrologer who analyses the complete horoscope, not just Mars placement.' },
      { q: 'Does Mangal Dosha end after 28?', a: 'The intensity reduces significantly after Mars matures at age 28. After this age, the native has typically learned to manage their assertive energy. Marriages after 28 tend to work better for Mangliks.' },
    ],
  },

  'rahu-in-10th-house': {
    slug: 'rahu-in-10th-house',
    intro:
      'Rahu in the 10th house is a powerhouse placement for career ambition and worldly success. The 10th house governs career, public status, authority, and reputation — and Rahu amplifies everything it touches with an almost obsessive intensity. Natives with this placement are driven to achieve recognition, often in unconventional or groundbreaking ways. Many politicians, tech entrepreneurs, media personalities, and innovators have Rahu prominently placed in the 10th house.',
    sections: [
      {
        heading: 'Career & Ambition',
        body: 'Rahu in the 10th house creates an insatiable hunger for professional success. The native is willing to work tirelessly, take calculated risks, and break established norms to reach the top. Careers in technology, foreign trade, media, politics, diplomacy, research, and unconventional fields are strongly favoured. The native often works in industries that did not exist a generation ago.',
      },
      {
        heading: 'Public Image & Fame',
        body: 'Rahu gives a magnetic public persona. The native may become famous — or infamous — depending on Rahu\'s dignity. In benefic signs or with Jupiter\'s aspect, the fame is positive and enduring. Without benefic influence, the native may gain notoriety or face public scandals. Social media and mass communication are natural tools for this placement.',
      },
      {
        heading: 'Relationship with Authority',
        body: 'The native either becomes the authority or has a complex relationship with existing power structures. They may challenge traditional hierarchies, disrupt industries, or create new paradigms. Government connections are possible but come with political complications. The native should be careful about enemies in high places.',
      },
      {
        heading: 'Ketu in the 4th House Effect',
        body: 'Rahu in the 10th always means Ketu in the 4th house. This creates a detachment from home, mother, and emotional security in favour of career advancement. The native may live far from their birthplace, have a complicated relationship with their mother, or sacrifice personal comfort for professional goals.',
      },
    ],
    remedies: [
      'Chant "Om Rahave Namah" 108 times daily, especially during Rahu Kaal.',
      'Wear Hessonite Garnet (Gomed) in a silver ring on the middle finger after consultation.',
      'Donate black items — black cloth, black sesame, mustard oil — on Saturdays.',
      'Feed stray dogs or birds regularly.',
      'Maintain ethical conduct in career — Rahu in the 10th tests professional integrity.',
    ],
    faqs: [
      { q: 'Is Rahu in the 10th house good for career?', a: 'It is one of the best placements for career ambition and worldly success. The native achieves recognition in their field, often through innovative or unconventional means. The key is channelling Rahu\'s energy ethically — shortcuts may backfire dramatically.' },
      { q: 'Does Rahu in the 10th house give fame?', a: 'Yes, fame or public recognition is a strong possibility. Whether it is positive fame depends on Rahu\'s sign, aspects, and the native\'s ethical choices. Jupiter\'s aspect on Rahu significantly improves the quality of fame.' },
      { q: 'What careers suit Rahu in the 10th house?', a: 'Technology, digital media, foreign trade, diplomacy, politics, research, pharmaceuticals, aviation, and any cutting-edge or unconventional field. The native excels in industries that are evolving rapidly.' },
    ],
  },

  'saturn-in-10th-house': {
    slug: 'saturn-in-10th-house',
    intro:
      'Saturn in the 10th house is known as "Digbala Saturn" — Saturn gains directional strength in this house, making it one of the strongest possible placements for the taskmaster planet. The 10th house governs career, authority, government, and public reputation, and Saturn here creates individuals who achieve lasting professional success through discipline, persistence, and sheer hard work. This is the placement of self-made success stories — people who build empires brick by brick.',
    sections: [
      {
        heading: 'Career & Professional Success',
        body: 'Saturn in the 10th house creates a slow but unstoppable career trajectory. The native faces early professional struggles — delayed promotions, tough bosses, limited opportunities — but each setback builds resilience. After Saturn\'s maturation (age 36), the career accelerates. Government service, law, administration, mining, agriculture, real estate, and traditional industries are natural fits. The native becomes an authority figure in their field.',
      },
      {
        heading: 'Authority & Leadership Style',
        body: 'The native leads through competence, not charisma. They are respected for their work ethic, reliability, and deep knowledge. Decision-making is careful and methodical. This is the CEO who started in the mailroom, the judge who spent decades in courtrooms, the architect who designed their first building at 45. The leadership style is authoritarian but fair.',
      },
      {
        heading: 'Father & Parental Influence',
        body: 'The 10th house also represents the father. Saturn here may indicate a strict, disciplined, or absent father. The native may take on responsibilities early and feel burdened by parental expectations. However, the father\'s discipline ultimately shapes the native\'s work ethic. In some cases, the native surpasses their father professionally.',
      },
      {
        heading: 'Karma & Life Lessons',
        body: 'Saturn in the 10th house is intensely karmic. Professional success is directly proportional to ethical conduct. Dishonesty, shortcuts, and exploitation of subordinates bring swift karmic consequences. The native must learn patience, humility, and service. When these lessons are integrated, Saturn rewards with lasting authority and respect.',
      },
    ],
    remedies: [
      'Chant "Om Sham Shanishcharaya Namah" 108 times on Saturdays.',
      'Donate black sesame, iron items, or mustard oil on Saturdays.',
      'Serve elderly people and respect all workers, regardless of their position.',
      'Wear a Blue Sapphire (Neelam) only if Saturn is the Yoga Karaka — consult an astrologer.',
      'Practice patience in career — Saturn rewards persistence, not speed.',
    ],
    faqs: [
      { q: 'Is Saturn in the 10th house good or bad?', a: 'It is excellent for career, especially after age 36. Saturn has Digbala (directional strength) in the 10th house, making this one of its strongest placements. Early career may be slow, but the long-term trajectory is exceptional. Government jobs, law, and administration are particularly favoured.' },
      { q: 'Does Saturn in the 10th house delay success?', a: 'Yes, success is typically delayed until Saturn matures at age 36. However, the delay is purposeful — it builds the skills, discipline, and character necessary for sustained success. Natives with this placement often peak in their 40s and 50s.' },
      { q: 'What is the difference between Rahu and Saturn in the 10th house?', a: 'Saturn in the 10th gives slow, steady, traditional success through hard work. Rahu in the 10th gives rapid, unconventional success through innovation and risk-taking. Saturn\'s success lasts longer; Rahu\'s success can be more spectacular but also more volatile.' },
    ],
  },

  'jupiter-in-1st-house': {
    slug: 'jupiter-in-1st-house',
    intro:
      'Jupiter in the 1st house (Lagna) is one of the most fortunate placements in Vedic astrology. Jupiter is the "Great Benefic" — the planet of wisdom, expansion, prosperity, and divine grace. When it occupies the ascendant, it blesses the native with optimism, generosity, good health, a philosophical mind, and the ability to attract good fortune naturally. This is the placement of gurus, teachers, counsellors, and genuinely kind-hearted individuals.',
    sections: [
      {
        heading: 'Personality & Character',
        body: 'The native is generous, wise, optimistic, and morally upright. They have a natural tendency to guide and help others. Physical appearance tends toward a full, healthy body — Jupiter expands whatever house it occupies, and in the 1st house, this manifests as a robust physique. The native inspires trust and is often sought out for advice.',
      },
      {
        heading: 'Health & Vitality',
        body: 'Jupiter in the 1st house gives strong immunity and general good health. The main health risk is overindulgence — weight gain, liver issues, and diabetes are possible if Jupiter is afflicted. A disciplined diet is essential. The native tends to recover quickly from illness and has a naturally positive mental outlook that supports well-being.',
      },
      {
        heading: 'Career & Wealth',
        body: 'Teaching, law, philosophy, religion, banking, finance, and advisory roles are natural fits. Jupiter aspects the 5th house (intelligence) and 9th house (fortune) from the 1st, creating a powerful Rajayoga for wealth and status. The native earns through wisdom and ethical conduct. Financial situation improves steadily throughout life.',
      },
      {
        heading: 'Spiritual Life',
        body: 'Jupiter in the 1st house creates a natural inclination toward spirituality and dharma. The native may be drawn to meditation, yoga, scriptural study, or religious practice from a young age. They often become spiritual guides or counsellors later in life. The Jupiterian influence ensures that material success does not come at the cost of spiritual growth.',
      },
    ],
    remedies: [
      'Wear a natural Yellow Sapphire (Pukhraj) in a gold ring on the index finger.',
      'Chant "Om Guruve Namah" or Vishnu Sahasranama on Thursdays.',
      'Donate yellow items, turmeric, or books on Thursdays.',
      'Respect teachers, elders, and gurus — Jupiter rewards humility before wisdom.',
      'Maintain a clean, well-organized living space — Jupiter thrives in Sattvic environments.',
    ],
    faqs: [
      { q: 'Is Jupiter in the 1st house always beneficial?', a: 'Jupiter is a natural benefic and gives positive results in most ascendants. However, it is most powerful in Sagittarius and Pisces (own signs) and Cancer (exaltation). In Capricorn (debilitation), the beneficence is reduced but not eliminated. Jupiter in the 1st house rarely produces negative results.' },
      { q: 'Does Jupiter in the 1st house make someone overweight?', a: 'Jupiter expands, so there is a tendency toward weight gain, especially in middle age. This is most prominent when Jupiter is in water signs (Cancer, Scorpio, Pisces). Regular exercise and dietary discipline are recommended.' },
      { q: 'Which Dasha activates Jupiter in the 1st house?', a: 'Jupiter\'s own Dasha (16 years) is the most transformative period. During Jupiter Dasha, the native experiences significant growth in wisdom, wealth, family, and spiritual life. Jupiter\'s sub-periods in other Dashas also bring positive results.' },
    ],
  },

  'ketu-in-12th-house': {
    slug: 'ketu-in-12th-house',
    intro:
      'Ketu in the 12th house is a deeply spiritual placement that many Vedic astrologers consider among the most favourable positions for the South Node. The 12th house governs moksha (liberation), foreign lands, isolation, meditation, and the subconscious mind. Ketu, the planet of detachment and spiritual transcendence, finds its natural expression here. Natives with this placement often have a strong connection to meditation, mysticism, and otherworldly experiences. Many monks, mystics, and spiritual seekers have Ketu in the 12th house.',
    sections: [
      {
        heading: 'Spiritual Gifts & Meditation',
        body: 'Ketu in the 12th house gives natural meditative ability. The native can easily enter deep states of concentration, experience vivid dreams, and access intuitive knowledge. Past-life spiritual practices carry forward — the native may feel drawn to ashrams, monasteries, or secluded places from a young age. Moksha (spiritual liberation) is the ultimate gift of this placement.',
      },
      {
        heading: 'Foreign Lands & Travel',
        body: 'The 12th house governs foreign countries and distant places. Ketu here often indicates the native will spend significant time abroad or settle in a foreign country. The foreign experience is transformative — it deepens the native\'s spiritual understanding and detachment from material roots. Pilgrimages to sacred sites are common and deeply meaningful.',
      },
      {
        heading: 'Expenditure & Financial Losses',
        body: 'The 12th house also rules expenditure and losses. Ketu can create unexpected expenses, particularly related to health, travel, or spiritual pursuits. The native may be careless with money or donate generously without concern for personal finances. Financial planning is essential to prevent depletion.',
      },
      {
        heading: 'Sleep & the Subconscious',
        body: 'Dreams are vivid, symbolic, and sometimes prophetic. The native may experience lucid dreaming or astral projection. Sleep patterns can be irregular — Ketu creates a thin veil between waking and sleeping consciousness. Insomnia during major Ketu transits is common. Meditation before sleep and a regular routine help significantly.',
      },
    ],
    remedies: [
      'Chant "Om Ketave Namah" 108 times daily.',
      'Wear Cat\'s Eye (Lehsunia) in a silver ring on the middle finger after astrological confirmation.',
      'Practice daily meditation — Ketu in the 12th rewards consistent spiritual practice.',
      'Donate blankets, food, or medicine to monasteries or charitable institutions.',
      'Avoid intoxicants — the 12th house Ketu makes the native susceptible to escapism.',
    ],
    faqs: [
      { q: 'Is Ketu in the 12th house good for spirituality?', a: 'It is one of the best placements for spiritual growth and meditation. The native has a natural connection to higher consciousness and can achieve deep states of meditation. Many spiritual teachers and mystics have this placement.' },
      { q: 'Does Ketu in the 12th house mean foreign settlement?', a: 'It creates a strong possibility of foreign travel and settlement, especially during Ketu Dasha or transits. The foreign connection is usually meaningful — the native goes abroad for spiritual, educational, or healing purposes rather than purely material reasons.' },
      { q: 'Can Ketu in the 12th house cause mental health issues?', a: 'If severely afflicted by Mars or Saturn, Ketu in the 12th can create anxiety, insomnia, or a disconnection from reality. However, when well-placed, it gives exceptional mental clarity through meditation and detachment. Regular spiritual practice is the best protection.' },
    ],
  },

  'sun-in-10th-house': {
    slug: 'sun-in-10th-house',
    intro:
      'Sun in the 10th house is the Sun’s dig bala placement — directional strength for career, government, and public authority. The 10th is both a kendra and an upachaya, so visible effort compounds into status. When the Sun has dignity and the 10th lord agrees, this is one of the clearest single indicators of a profession the public can name: administration, politics, corporate leadership, or any role where the native is the face of the work.',
    sections: [
      {
        heading: 'Dig Bala & Career Authority',
        body: 'Classical texts give the Sun directional strength in the south (10th). That does not invent a job title by itself — Dasamsa (D10) and the 10th lord still decide the field — but it reliably colours ambition toward leadership, government linkage, and responsibility that cannot stay private. Own-sign Leo or exaltation in Aries in the 10th is especially potent; a Libra Sun here is neecha and needs Neecha Bhanga analysis before promising raja yoga.',
      },
      {
        heading: 'Father, Bosses & Public Reputation',
        body: 'The Sun is also the karaka of father. In the 10th it often shows a father connected to career authority, or a life spent negotiating with bosses who feel paternal. Reputation rises through visibility. Affliction by Saturn or Rahu can create chronic friction with authorities even while the native keeps climbing.',
      },
      {
        heading: 'Health Cost of Ambition',
        body: 'A 10th-house Sun that never rests taxes heart, bones, and eyes — the solar organs — especially in Sun mahadasha. Workaholic patterns appear when Mars joins. The remedy is structural rest and ethical limits on status-seeking, not only gemstones.',
      },
      {
        heading: 'Dasha Timing',
        body: 'The six-year Sun mahadasha is usually the clearest career test for this placement. Transit Saturn over the natal 10th Sun is a long pressure on title and reputation; transit Jupiter can open recognition. Always confirm with the running dasha of the 10th lord.',
      },
    ],
    remedies: [
      'Offer Surya Arghya at sunrise and keep Sunday discipline around speech and food.',
      'Chant Aditya Hridayam or Gayatri with a focus on right use of authority.',
      'Serve or mentor juniors at work — dig bala matures through responsibility, not display.',
      'Donate wheat, jaggery, or copper on Sundays after consulting dignity of the Sun.',
    ],
    faqs: [
      { q: 'Is Sun in the 10th always a raja yoga?', a: 'It is a strong career indicator, especially with dig bala, but raja yoga needs supporting yogas, dasha timing, and a functional 10th lord. A weak or heavily afflicted Sun can still show ambition with conflict.' },
      { q: 'Does dig bala cancel debilitation?', a: 'No. A debilitated Sun in the 10th still needs Neecha Bhanga and sign-lord support. Dig bala helps directional expression of career drive; it does not rewrite dignity.' },
      { q: 'Which careers fit Sun in the 10th?', a: 'Government, politics, administration, medicine leadership, corporate C-suite, and any public-facing authority role — provided D10 and the 10th lord agree.' },
    ],
  },

  'moon-in-1st-house': {
    slug: 'moon-in-1st-house',
    intro:
      'Moon in the 1st house puts the mind on the face of the chart. Personality, public appeal, and bodily rhythms move with lunar cycles. Dig bala for the Moon is the 4th, not the lagna, so this placement shows emotional visibility and adaptability more than automatic domestic peace. Paksha (waxing or waning) and combustion decide whether the same house feels charming or anxious.',
    sections: [
      {
        heading: 'Personality & Public Appeal',
        body: 'A bright Moon in the lagna often gives approachability, empathy, and a face the public likes. The native’s mood is readable. Cancer rising with Moon in lagna, or Taurus lagna with exalted Moon, intensifies nurturing presence. A dark or Rahu-afflicted Moon can make identity feel unstable from week to week.',
      },
      {
        heading: 'Health & Mental Rhythm',
        body: 'Lagna Moon ties bodily health to mental state — fluid balance, sleep, and stress show quickly. Monthly lunar returns and the ten-year Moon mahadasha are the main clocks. Sade Sati counted from this Moon hits identity harder than for most charts.',
      },
      {
        heading: 'Mother & Early Environment',
        body: 'As karaka of mother, the Moon in lagna often shows a mother who shaped self-image strongly — supportive when the Moon is strong, overwhelming or inconsistent when afflicted. Early home atmosphere becomes part of adult temperament.',
      },
      {
        heading: 'What to Check Next',
        body: 'Judge paksha, nakshatra lord, lagna lord, and Saturn’s aspect before locking predictions. Transit Saturn over lagna Moon is a maturity test on self-worth. Pair this page with the 4th house and the Moon’s sign essay for the full sukha picture.',
      },
    ],
    remedies: [
      'Keep Monday routines: calm food, water offering, and reduced late-night screen time.',
      'Chant Om Chandraya Namah or the Chandra Beej mantra under a bright Moon.',
      'Care for mother or mother-figures — lunar remedies work through relationship, not only ritual.',
      'Wear pearl only after confirming Moon dignity and consulting an astrologer.',
    ],
    faqs: [
      { q: 'Is Moon in the 1st better than Moon in the 4th?', a: 'They answer different questions. Lagna Moon is about visible temperament and public mood; 4th Moon (dig bala) is about domestic peace and emotional roots. Strength depends on paksha and aspects in both cases.' },
      { q: 'Does a waning Moon in lagna ruin the chart?', a: 'No. It reduces the easy charm of a bright Moon and can increase sensitivity. Results still depend on sign, aspects, and dasha — not paksha alone.' },
      { q: 'How does this affect career?', a: 'Careers that need empathy, public contact, hospitality, counselling, or media often fit. Stability comes from a strong lagna lord, not from the Moon’s popularity alone.' },
    ],
  },

  'mars-in-1st-house': {
    slug: 'mars-in-1st-house',
    intro:
      'Mars in the 1st house is a classical Mangal Dosha position and a marker of physical drive. The lagna shows body and temperament; Mars adds heat, courage, competitive face, and accident sensitivity when afflicted. Dig bala for Mars is the 10th, so lagna Mars is personality fuel more than polished career authority unless the 10th agrees.',
    sections: [
      {
        heading: 'Temperament & Body',
        body: 'Texts describe athletic build, marks or scars on head/face, and a quick temper when Mars is hot by sign or aspect. Exaltation in Capricorn lagna channels drive into disciplined action; Cancer lagna debilitates Mars and can turn heat inward as irritability or inflammation.',
      },
      {
        heading: 'Mangal Dosha & Marriage',
        body: 'Lagna Mars is one of the standard Manglik houses (1, 2, 4, 7, 8, 12). That is a marriage-timing and compatibility factor, not an automatic ban. Check cancellations: Jupiter aspect, own/exalted Mars, partner’s matching Manglik status, and the wider 7th/Venus/D9 picture before advising delay or fear.',
      },
      {
        heading: 'Courage Without Career Dig Bala',
        body: 'This Mars will fight and initiate. Whether that becomes engineering, sports, surgery, or chronic conflict depends on the 10th lord, D10, and whether Mercury/Jupiter add strategy and ethics. Do not invent dig bala in the 1st for Mars.',
      },
      {
        heading: 'Dasha & Transit Triggers',
        body: 'The seven-year Mars mahadasha tests anger, accidents, and initiative. Transit Mars returns to the lagna roughly every two years as short courage or conflict windows. Mars–Rahu periods deserve extra physical caution.',
      },
    ],
    remedies: [
      'Channel heat into sport, disciplined workout, or service — unused Mars invents fights.',
      'Recite Hanuman Chalisa or Subrahmanya mantras after confirming Mars dignity.',
      'Respect fire and tools; accident lore is a prompt for caution in Mars periods.',
      'For marriage questions, complete Manglik cancellation analysis before gemstone advice.',
    ],
    faqs: [
      { q: 'Is Manglik dosha from lagna Mars always serious?', a: 'It is a real classical factor for marriage timing, but cancellations are common and the full chart matters. Treat it as one input beside Venus, 7th lord, and Navamsa.' },
      { q: 'Does Mars in the 1st guarantee sports talent?', a: 'It favours physical courage and competitive temperament. Actual sports or military careers need supporting 3rd/6th/10th factors and dasha timing.' },
      { q: 'How do I reduce anger with this placement?', a: 'Physical discipline, cooling diet when pitta is high, and delaying speech in Mars antardasha help more than generic “be calm” advice. Check if Saturn or Mercury can balance the lagna.' },
    ],
  },

  'venus-in-4th-house': {
    slug: 'venus-in-4th-house',
    intro:
      'Venus in the 4th house is Venus’s dig bala placement — directional strength for comfort, vehicles, property beautification, and domestic agreement. When dignified, home becomes a place of art and ease; mother themes soften. Exaltation in Pisces here is potent; Virgo neecha Venus needs cancellation analysis before promising sukha.',
    sections: [
      {
        heading: 'Dig Bala & Domestic Comfort',
        body: 'The 4th is where Venus gains directional strength. Conveyances, interior taste, and emotional ease are classical results when Venus is bright and well-aspected. Combust Venus near the Sun can still desire comfort while struggling to feel privately satisfied.',
      },
      {
        heading: 'Mother, Property & Vehicles',
        body: 'A strong 4th Venus often shows a graceful mother bond and property or vehicles acquired with aesthetic care. Affliction by Saturn or Mars can delay property or make the home luxurious but tense. Always read the Moon and 4th lord with this Venus — the three tell one domestic story.',
      },
      {
        heading: 'Marriage Spillover',
        body: 'Venus is also the marriage karaka. In the 4th it supports marital peace through shared home life more than through public romance theatre. Still confirm the 7th house, 7th lord, and Navamsa before locking spouse predictions from dig bala alone.',
      },
      {
        heading: 'Timing',
        body: 'The twenty-year Venus mahadasha is a long comfort-and-relationship arc for this chart. Transit Saturn over 4th Venus tests home peace productively; transit Jupiter can open property or vehicle windows.',
      },
    ],
    remedies: [
      'Keep the home clean and beautiful as a living Venus practice — dig bala responds to environment.',
      'Friday discipline: white/light foods, respectful speech at home, and artistic hobby time.',
      'Chant Shukra beej or Lakshmi mantras after confirming Venus is not severely combust.',
      'Care for mother and women elders; Venus remedies work through relationship.',
    ],
    faqs: [
      { q: 'Is Venus in the 4th better than Venus in the 7th for marriage?', a: 'They emphasise different layers. 7th Venus speaks directly to partnership; 4th Venus (dig bala) supports marital ease through home and comfort. Both still need D9 and 7th-lord confirmation.' },
      { q: 'Does dig bala guarantee property?', a: 'It strengthens the capacity for domestic comfort and conveyances. Actual property yoga needs the 4th lord, cash-flow houses, and dasha timing.' },
      { q: 'What if Venus is debilitated in the 4th?', a: 'Neecha Venus can still desire beauty while struggling with criticism or dissatisfaction at home. Look for Neecha Bhanga and supportive aspects before calling the placement failed.' },
    ],
  },

  'jupiter-in-9th-house': {
    slug: 'jupiter-in-9th-house',
    intro:
      'Jupiter in the 9th house stacks the guru karaka on the house of father, dharma, fortune, and higher learning. Trikona placement is judged generously in the classics. When dignity holds, this is among the most protective single indications for bhagya — education, pilgrimage, ethical fortune, and a supportive father or guru figure.',
    sections: [
      {
        heading: 'Father, Guru & Dharma',
        body: 'The 9th rules father and teachers; Jupiter is the natural significator of both wisdom and children/teachers. Together they often show a father who is wise or status-linked through knowledge, and a life that keeps finding mentors. Affliction can still estrange father even in a “good” house — verify aspects and the 9th lord.',
      },
      {
        heading: 'Higher Education & Fortune',
        body: 'Advanced degrees, law, scripture, and teaching careers fit strongly when Jupiter has dignity. Fortune arrives through righteous channels — teachers, travel for learning, publishing — not as random luck. Capricorn Jupiter here is neecha and needs cancellation before promising easy bhagya.',
      },
      {
        heading: 'Pilgrimage & Long Travel',
        body: 'Long journeys for meaning are classical. The native may live abroad for education or dharmic work when the 12th and 10th cooperate. Tourism without purpose is a weaker reading than pilgrimage or study travel.',
      },
      {
        heading: 'Dasha Emphasis',
        body: 'Jupiter’s sixteen-year mahadasha can be a golden education/guru cycle for this chart. Transit Saturn over 9th Jupiter tests faith and father bonds; the result is usually maturity, not permanent loss, when the 9th lord remains intact.',
      },
    ],
    remedies: [
      'Thursday study or teaching seva — Jupiter in the 9th grows by transmitting dharma.',
      'Respect father and teachers in concrete ways; ritual without relationship is incomplete.',
      'Chant Brihaspati mantra or Guru Stotra after confirming Jupiter’s dignity.',
      'Donate to education or temples on Thursdays in yellow/sattvic items.',
    ],
    faqs: [
      { q: 'Is Jupiter in the 9th always lucky?', a: 'It is one of the strongest fortune indicators when dignified and supported by the 9th lord. Affliction, neecha status, or a ruined 9th lord can limit the gift to philosophy without timing.' },
      { q: 'Does this guarantee a good father relationship?', a: 'It favours it, especially with a strong Sun and 9th lord. Hard aspects from Saturn, Mars, or Rahu can still create distance that softens later in Jupiter dasha.' },
      { q: 'How does this affect career?', a: 'Teaching, law, counselling, publishing, and advisory roles are natural. Pair with the 10th and D10 — a strong 9th Jupiter without career houses may bless faith more than title.' },
    ],
  },

  'jupiter-in-10th-house': {
    slug: 'jupiter-in-10th-house',
    intro:
      'When Jupiter occupies the 10th house (Karma Bhava) in a Vedic birth chart, the life story tilts toward career authority through wisdom, teaching, and advisory roles. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Jupiter periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Career Authority & Public Status',
        body: 'Jupiter in the 10th house is a classical signature of respected public work. The native often rises through counsel, law, education, finance advisory, or institutional leadership rather than pure force. A dignified Jupiter in Sagittarius, Pisces, or exaltation Cancer produces mentors who become bosses. Debilitation in Capricorn still allows growth, but through delay, heavy structures, or ethical tests until cancellation or a supportive dasha softens the load.',
      },
      {
        heading: 'Father, Status & Reputation',
        body: 'The 10th speaks to the fathers standing and visible reputation. Jupiter here frequently shows a father linked to teaching, law, or bureaucracy, or a native who rebuilds honour through ethical work. Rahu or Saturn affliction can create belief scandals or over-expansion cleaned in Jupiter or 10th-lord periods. Verify the 10th lord and Dasamsa (D10) before promising titles.',
      },
      {
        heading: 'Dasha Timing for Peak Visibility',
        body: 'Jupiters sixteen-year mahadasha is often career-defining. Antardashas of the 10th lord, Sun, or Mercury open promotions, publications, and board roles. If Jupiter rules dusthanas for the lagna, the same dasha mixes status with ethical tests — read functional status, not only natural beneficence.',
      },
      {
        heading: 'Wealth Through Profession',
        body: 'Income arrives through profession more than windfalls. Jupiter from the 10th aspects the 2nd, 4th, and 6th, supporting savings, property, and rivals overcome when dignity holds. Pair with 11th and 2nd lords: prestige without gain houses means status without surplus cash.',
      },
      {
        heading: 'Practical Cross-Check',
        body: 'Strengthen Jupiter by teaching and Thursday study before buying gems. Use Astras kundli, dashas, and shadbala to see whether the guru in karma has stamina and timing.',
      },
    ],
    remedies: [
      'Teach or mentor weekly — Jupiter in the 10th grows by transmitting skill publicly.',
      'Chant Brihaspati mantra on Thursdays after confirming dignity.',
      'Donate yellow sattvic items (turmeric, books, chana dal) on Thursdays.',
      'Keep a reminder of dharma at the workspace — books or a simple Guru image.',
      'Yellow sapphire only after a full chart check; never for a functional malefic Jupiter.',
    ],
    faqs: [
      { q: 'Is Jupiter in the 10th always good for career?', a: 'It is a top career-respect indicator when dignified and supported by the 10th lord and D10. Capricorn Jupiter or a ruined 10th lord can limit results to advice without authority.' },
      { q: 'What careers suit this placement?', a: 'Teaching, law, consulting, banking advisory, civil service, publishing, and institutional leadership.' },
      { q: 'When does it activate?', a: 'Primarily in Jupiter periods and when transit Jupiter or Saturn presses the 10th. Check the dasha timeline.' },
      { q: 'Does this guarantee wealth?', a: 'It favours earned status. Wealth still needs the 2nd/11th and their dashas.' },
    ],
  },

  'mars-in-10th-house': {
    slug: 'mars-in-10th-house',
    intro:
      'When Mars occupies the 10th house (Karma Bhava) in a Vedic birth chart, the life story tilts toward ambitious, competitive career drive and executive force. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Mars periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Drive, Ambition & Executive Force',
        body: 'Mars in the 10th is raw career engine — engineering, military, surgery, sports ops, real estate development, or decisive startups. Capricorn Mars (exalted) is a commander signature; Cancer Mars fights for status but burns energy on emotional workplace battles until maturity or cancellation.',
      },
      {
        heading: 'Authority Conflicts & Office Politics',
        body: 'From the 10th, Mars aspects the 1st, 4th, and 7th, so self-image, home peace, and partnerships feel career heat. Early boss clashes often precede becoming the boss. Rahu adds abrupt exits; Saturn adds grinding ambition that eventually wins.',
      },
      {
        heading: 'Career Timing Through Mars Dashas',
        body: 'Mars mahadasha (7 years) brings job changes, launches, or confrontations that rewrite the resume. Yogakaraka Mars for Cancer/Leo lagnas can make those years golden; others should channel Mars into deadlines, not arguments.',
      },
      {
        heading: 'Reputation Risk Management',
        body: 'Public anger damages this placement fast. A cool Mercury or Jupiter must speak strategy. Litigation or viral conflict can appear when Mars dasha meets malefic transits — use muhurta for launches.',
      },
      {
        heading: 'Work-Life Boundary',
        body: 'Aspect to the 4th makes home the recovery zone or the casualty. Company housing and site work are common. Check the 7th and Venus before blaming Mars alone for relationship friction.',
      },
    ],
    remedies: [
      'Physical discipline before major career moves.',
      'Hanuman Chalisa or Mangal mantra on Tuesdays if Mars is functional.',
      'Donate red lentils, jaggery, or tools on Tuesdays.',
      'Avoid impulsive resignations — check timing tools first.',
      'Red coral only after confirming Mars is not a cruel functional malefic.',
    ],
    faqs: [
      { q: 'Is Mars in the 10th good for business?', a: 'Yes for competitive, operational, and technical businesses. Clear hierarchy suits Mars better than vague partnerships.' },
      { q: 'Does it cause job hopping?', a: 'It can with Rahu or a weak 10th lord. Seek autonomy and measurable wins.' },
      { q: 'How does exaltation change this?', a: 'Exalted Capricorn Mars is among the strongest career-warrior placements.' },
      { q: 'Should I wear red coral?', a: 'Only after a full kundli review.' },
    ],
  },

  'mercury-in-10th-house': {
    slug: 'mercury-in-10th-house',
    intro:
      'When Mercury occupies the 10th house (Karma Bhava) in a Vedic birth chart, the life story tilts toward commerce, communication, analytics, and skilled professional trade. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Mercury periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Commerce, Media & Skilled Trade',
        body: 'Mercury in the 10th marks careers built on words, numbers, and networks: trading, writing, software, accounting, marketing, diplomacy, and brokerage. Virgo Mercury sharpens analysis; Pisces Mercury needs structure or a strong dispositor to avoid scattered professional identity.',
      },
      {
        heading: 'Multiple Skills, Multiple Roles',
        body: 'This native often holds parallel skill stacks — side consulting, content, or teaching beside a main job. The 10th Mercury thrives when the brief is clear; open-ended bureaucracy frustrates it. Combust Mercury can still succeed but underestimates documentation risk.',
      },
      {
        heading: 'Reputation Through Communication',
        body: 'Public image hinges on how the native speaks and writes. Well-aspected Mercury builds trust through clarity; afflicted Mercury risks gossip, contract errors, or being misquoted. Pair with Jupiter for ethics and Mars for execution speed.',
      },
      {
        heading: 'Dasha & Transit Triggers',
        body: 'Mercury periods (17-year mahadasha) accelerate deals, exams, migrations for work, and media visibility. Transit Mercury retrogrades are when this chart should re-read contracts twice. Check antardashas of the 10th lord for title changes.',
      },
      {
        heading: 'Income Pattern',
        body: 'Gains often come from fees, commissions, royalties, and information arbitrage rather than a single salary ladder. Strengthen the 11th and 2nd for cash conversion of clever work.',
      },
    ],
    remedies: [
      'Journal or write professionally on Wednesdays to feed Mercury.',
      'Chant Budh mantra after confirming Mercurys functional role.',
      'Donate green items, books, or stationery on Wednesdays.',
      'Keep contracts reviewed by a second pair of eyes during Mercury affliction.',
      'Emerald only if Mercury is a clear functional benefic.',
    ],
    faqs: [
      { q: 'Best careers for Mercury in the 10th?', a: 'Trade, tech, writing, accounting, teaching communications, logistics, and advisory sales.' },
      { q: 'Is combust Mercury ruined for career?', a: 'Weakened for confidence in speech, not necessarily unemployed — documentation discipline becomes the remedy.' },
      { q: 'Does this favour freelancing?', a: 'Often yes, especially with airy signs or strong 11th. Stable retainers help restless Mercury.' },
      { q: 'How to time a career switch?', a: 'Prefer Mercury or 10th-lord antardashas; avoid signing in afflicted Mercury retrogrades when possible.' },
    ],
  },

  'venus-in-10th-house': {
    slug: 'venus-in-10th-house',
    intro:
      'When Venus occupies the 10th house (Karma Bhava) in a Vedic birth chart, the life story tilts toward public grace, arts, luxury industries, and diplomatic career presence. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Venus periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Public Charm & Professional Aesthetics',
        body: 'Venus in the 10th softens the public face of work: design, fashion, hospitality, entertainment, diplomacy, beauty, and client-facing leadership. Taurus/Libra Venus holds steady craft; Virgo Venus still works but nitpicks the brand until dignity or aspects improve.',
      },
      {
        heading: 'Career Through Relationships',
        body: 'Promotions may arrive via sponsors, clients, or a partners network. This is Venusian networking, not marrying for status by default. Affliction can show favouritism accusations; keep merit visible.',
      },
      {
        heading: 'Money, Brand & Taste',
        body: 'The profession often involves luxury, comfort, or making things beautiful. Income rises when taste becomes a service. Over-spending on image is the shadow — watch the 12th and 2nd.',
      },
      {
        heading: 'Dasha Emphasis',
        body: 'Venus mahadasha (20 years) can redefine public identity toward art, partnership business, or refined corporate roles. Transit Venus over the 10th suits launches, portfolios, and negotiations.',
      },
      {
        heading: 'Marriage-Career Overlap',
        body: 'Because Venus is kalatra karaka, career and marriage themes intertwine: spouse may be from the workplace, or work may demand social hosting. Check the 7th and Navamsa separately.',
      },
    ],
    remedies: [
      'Offer white flowers or sweets on Fridays; keep the workspace aesthetically calm.',
      'Chant Shukra mantra if Venus is functional for the lagna.',
      'Donate clothes, cosmetics, or food to women in need on Fridays.',
      'Avoid mixing office romance with unclear boundaries — Venus here already blends spheres.',
      'Diamond or white sapphire only after full chart consultation.',
    ],
    faqs: [
      { q: 'Is Venus in the 10th good for government jobs?', a: 'It favours diplomatic, cultural, and soft-power roles more than raw policing. Administration with public dealing suits.' },
      { q: 'Can this create career via spouse?', a: 'It can intertwine spheres; verify Darakaraka and 7th before assuming.' },
      { q: 'Best industries?', a: 'Arts, luxury retail, hospitality, film/music business, design, PR, and relationship-driven sales.' },
      { q: 'Any caution?', a: 'Image overspend and people-pleasing at work. Keep Mercury and Saturn for contracts and grit.' },
    ],
  },

  'moon-in-10th-house': {
    slug: 'moon-in-10th-house',
    intro:
      'When Moon occupies the 10th house (Karma Bhava) in a Vedic birth chart, the life story tilts toward public emotional intelligence, fluctuating fame, and people-facing careers. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Moon periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Public Mood & Visibility',
        body: 'Moon in the 10th ties career to public mood and emotional labour: hospitality, nursing, politics, HR, food, shipping, and mass media. A strong Moon gives likability; a waning or afflicted Moon shows mood-driven job changes and public sensitivity.',
      },
      {
        heading: 'Mother, Homeland & Profession',
        body: 'The mother may influence career choice, or the native works in maternal/care fields. Fluctuations in public status often mirror emotional cycles — protect sleep and routines before big launches.',
      },
      {
        heading: 'Fame That Ebbs and Flows',
        body: 'Visibility comes in waves. Social media eras and customer-facing peaks arrive in Moon periods. Saturn aspect stabilises; Rahu aspect sensationalises.',
      },
      {
        heading: 'Career Timing',
        body: 'Moon mahadasha (10 years) can make the native a public face or push them into caregiving professions. Monthly Moon transits through the 10th are short windows for announcements.',
      },
      {
        heading: 'Work Stress & Mind',
        body: 'Because the Moon is manas, workplace stress hits the mind first. A strong 4th and supportive Jupiter act as buffers. Meditation and water routines are practical, not merely symbolic.',
      },
    ],
    remedies: [
      'Monday fasting or milk/rice charity if the Moon is functional.',
      'Keep a consistent sleep schedule before career milestones.',
      'Chant Chandra mantra on Mondays after chart check.',
      'Pearl only when the Moon is a benefic for the lagna and not heavily afflicted.',
      'Work near water or keep a calm sensory workspace when possible.',
    ],
    faqs: [
      { q: 'Does Moon in the 10th give fame?', a: 'It gives public contact and fluctuating visibility, not guaranteed celebrity. Dignity and dashas decide scale.' },
      { q: 'Why do careers change often?', a: 'The Moon needs emotional fit. Wrong culture feels unbearable even if pay is high.' },
      { q: 'Good fields?', a: 'Healthcare, hospitality, public service, food, travel, HR, and content that connects emotionally.' },
      { q: 'How to stabilise?', a: 'Strengthen routines, seek Saturn/Mercury support in the chart, and time changes with dashas not moods alone.' },
    ],
  },

  'sun-in-11th-house': {
    slug: 'sun-in-11th-house',
    intro:
      'When Sun occupies the 11th house (Labha Bhava) in a Vedic birth chart, the life story tilts toward gains through authority networks, elder siblings, and ambitious goals. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Sun periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Gains Through Authority Networks',
        body: 'Sun in the 11th seeks income and fulfilment through powerful friends, government contacts, corporate networks, and elder-sibling style patrons. Goals are large; the native wants recognition inside the group, not anonymity.',
      },
      {
        heading: 'Elder Siblings & Social Hierarchy',
        body: 'The 11th rules elder siblings and social circles. A strong Sun can show prominent elder siblings or the native becoming the status node of the friend group. Affliction may create ego clashes with peers who should be allies.',
      },
      {
        heading: 'Career & Income Synergy',
        body: 'This is a primary wealth-from-ambition house. Sun here favours leadership of associations, political fundraising roles, and senior network effects. Pair with the 10th: 10th shows the job; 11th shows whether it pays and fulfils.',
      },
      {
        heading: 'Dasha of Fulfilment',
        body: 'Sun mahadasha (6 years) often crystallises long-held goals — or exposes hollow networks. Transit Sun through the 11th annually is a short goal-review window.',
      },
      {
        heading: 'Friendship Ethics',
        body: 'Solar friendship is hierarchical. Teach generosity without domination. Rahu with Sun can show glamorous but unreliable circles; Saturn can show older, slower, more loyal networks.',
      },
    ],
    remedies: [
      'Surya Arghya at sunrise; protect eye and heart health as solar hygiene.',
      'Donate wheat or copper on Sundays.',
      'Lead a community project without needing the spotlight every time.',
      'Gayatri or Aditya Hridayam if the Sun is functional.',
      'Ruby only after confirming the Sun is not a harsh functional malefic.',
    ],
    faqs: [
      { q: 'Is Sun in the 11th good for money?', a: 'It favours gains through status networks when supported by the 11th lord and 2nd. Ego conflicts can block cash despite ambition.' },
      { q: 'Does it help career?', a: 'Yes as a fulfilment and income amplifier for a working 10th house.' },
      { q: 'What about elder siblings?', a: 'Often prominent or influential; affliction can mean rivalry.' },
      { q: 'When do goals land?', a: 'Sun periods and when the 11th lords dasha runs.' },
    ],
  },

  'saturn-in-11th-house': {
    slug: 'saturn-in-11th-house',
    intro:
      'When Saturn occupies the 11th house (Labha Bhava) in a Vedic birth chart, the life story tilts toward slow, durable gains and mature professional networks. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Saturn periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Slow Compounding Gains',
        body: 'Saturn in the 11th is the classic late but lasting income signature. Friends are fewer, older, or professional. Gains arrive after responsibility — pensions, long contracts, seniority pay, and structured passive income.',
      },
      {
        heading: 'Network Quality Over Quantity',
        body: 'Large parties waste this native; small durable alliances pay. Capricorn/Aquarius Saturn thrives; Aries/Cancer Saturn needs extra support to avoid frustration with peers.',
      },
      {
        heading: 'Career Patience',
        body: 'Promotions may lag peers then overtake them. Saturn rewards systems, compliance, labour leadership, and industries that age well: infrastructure, law, auditing, heavy industry, governance.',
      },
      {
        heading: 'Dasha Reality Check',
        body: 'Saturn mahadasha (19 years) can build the entire financial base if the 11th and 2nd cooperate — or feel like endless dues if dignity is poor. Transit Saturn on the 11th tests which friendships are real.',
      },
      {
        heading: 'Elder Sibling Karma',
        body: 'Duties toward elder siblings or delayed sibling happiness appear in classical notes. Resolve with fairness, not scorekeeping.',
      },
    ],
    remedies: [
      'Serve elders or labour communities on Saturdays.',
      'Chant Shani mantra if Saturn is functional; else prefer charity and discipline.',
      'Donate black/blue items, sesame, or iron tools on Saturdays.',
      'Keep long-term saving habits — Saturn likes structure.',
      'Blue sapphire only with careful consultation.',
    ],
    faqs: [
      { q: 'Is Saturn in the 11th good for wealth?', a: 'Often excellent for durable wealth after delay, especially in own/exaltation signs.' },
      { q: 'Why few friends?', a: 'Saturn edits the social list. Quality replaces quantity.' },
      { q: 'Does income stay blocked forever?', a: 'Usually not — Saturn periods and maturity unlock what youth could not.' },
      { q: 'Best use of this placement?', a: 'Long careers, institutions, and compounding assets rather than speculative spikes.' },
    ],
  },

  'jupiter-in-11th-house': {
    slug: 'jupiter-in-11th-house',
    intro:
      'When Jupiter occupies the 11th house (Labha Bhava) in a Vedic birth chart, the life story tilts toward expansive gains, fortunate alliances, and goal fulfilment through wisdom. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Jupiter periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Fortunate Gains & Mentors as Friends',
        body: 'Jupiter in the 11th is a celebrated wealth and fulfilment placement. Friends include teachers, advisors, and ethical patrons. Income often grows through counsel, education businesses, and trusted referrals.',
      },
      {
        heading: 'Multiple Income Streams',
        body: 'Classical texts link Jupiter here with manifold gains when dignity holds. Cancer exaltation is especially lush; Capricorn needs workarounds. Still verify the 2nd and dashas — Jupiter expands whatever the chart already supports.',
      },
      {
        heading: 'Elder Sibling & Community Roles',
        body: 'The native may guide younger peers or benefit from a wise elder sibling. Community teaching, temple committees, and nonprofit boards fit the tone.',
      },
      {
        heading: 'Dasha of Expansion',
        body: 'Jupiter mahadasha can multiply networks and income. Over-optimism is the risk — Mercury and Saturn should keep books honest.',
      },
      {
        heading: 'Ethics of Gain',
        body: 'Because Jupiter is dharma, dirty money sits poorly here. Scandals in Jupiter periods hurt more than for other planets; keep compliance clean.',
      },
    ],
    remedies: [
      'Thursday teaching or donation of educational materials.',
      'Brihaspati mantra after dignity check.',
      'Yellow food/cloth charity on Thursdays.',
      'Mentor one person formally each year.',
      'Yellow sapphire only if Jupiter is a benefic for the lagna.',
    ],
    faqs: [
      { q: 'Is this a Dhana Yoga?', a: 'It participates strongly in gain yogas when the 11th lord and luminaries agree. Alone it is a major plus, not a complete wealth formula.' },
      { q: 'Good for business partners?', a: 'Yes for ethical, advisory, education, and finance partnerships.' },
      { q: 'Any downside?', a: 'Over-expansion, laziness after early luck, or guru-friends who flatter.' },
      { q: 'When do gains peak?', a: 'Jupiter periods and supportive Jupiter/Saturn transits to the 11th.' },
    ],
  },

  'mars-in-11th-house': {
    slug: 'mars-in-11th-house',
    intro:
      'When Mars occupies the 11th house (Labha Bhava) in a Vedic birth chart, the life story tilts toward competitive gains, athletic/technical networks, and assertive goal pursuit. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Mars periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Aggressive Goal Pursuit',
        body: 'Mars in the 11th hunts targets: sales quotas, athletic prizes, technical patents, activist wins. Friends may be teammates or rivals-turned-allies. Exalted Mars compounds ambition; debilitated Mars scatters fights across the friend group.',
      },
      {
        heading: 'Income Through Courage',
        body: 'Gains come from risk, surgical precision, engineering feats, defence contracts, or startup hustle. Impulse spending after wins is the leak — Saturn/Mercury help bank the surge.',
      },
      {
        heading: 'Sibling & Peer Conflict',
        body: 'Elder sibling friction or competitive friend circles are common until Mars matures. Channel into sports, debates, or joint ventures with clear roles.',
      },
      {
        heading: 'Dasha Spikes',
        body: 'Mars periods bring sudden gains, fights over money in groups, or breakthroughs after confrontation. Time resignations and investments carefully.',
      },
      {
        heading: 'Network Strategy',
        body: 'Fewer, high-energy allies beat large soft networks. Mars hates vague committees.',
      },
    ],
    remedies: [
      'Tuesday physical training before major financial pushes.',
      'Mangal mantra or Hanuman Chalisa if Mars is functional.',
      'Donate tools or red lentils on Tuesdays.',
      'Write goals as measurable targets, not vibes.',
      'Avoid coral if Mars fuels chronic peer conflict in the chart.',
    ],
    faqs: [
      { q: 'Is Mars in the 11th good for wealth?', a: 'It can produce sharp gains through courage and competition, with volatility.' },
      { q: 'Business teams?', a: 'Best with clear hierarchy and KPIs.' },
      { q: 'Sibling issues inevitable?', a: 'Common but workable with boundaries and shared projects.' },
      { q: 'Timing tip?', a: 'Use Mars dashas for launches; cool down before partnership contracts.' },
    ],
  },

  'mercury-in-11th-house': {
    slug: 'mercury-in-11th-house',
    intro:
      'When Mercury occupies the 11th house (Labha Bhava) in a Vedic birth chart, the life story tilts toward gains through trade networks, information, and skilled peer groups. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Mercury periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Networks of Skill & Information',
        body: 'Mercury in the 11th monetises chat, code, markets, and friend-of-friend referrals. Student groups become client pipelines. Virgo Mercury is forensic about margins; Gemini Mercury multiplies channels.',
      },
      {
        heading: 'Sibling Communication',
        body: 'Elder siblings may be intellectually influential, or the native mediates family information flow. Affliction shows mixed messages in group chats that become money disputes.',
      },
      {
        heading: 'Career Amplification',
        body: 'Whatever the 10th does, the 11th Mercury markets it. Writers, analysts, brokers, and community managers thrive. Combust Mercury still trades but under-negotiates — rehearse numbers.',
      },
      {
        heading: 'Dasha & Short Cycles',
        body: 'Mercury periods accelerate side incomes, exams that unlock pay, and digital products. Retrograde windows are for renegotiation, not panic selling.',
      },
      {
        heading: 'Ethical Speech in Groups',
        body: 'Gossip can cost this native real money. Jupiters aspect or a strong 2nd speech house protects reputation capital.',
      },
    ],
    remedies: [
      'Wednesday networking with a clear ask, not idle scrolling.',
      'Budh mantra after functional check.',
      'Donate stationery or books on Wednesdays.',
      'Keep shared finances documented in groups.',
      'Emerald only when Mercury clearly helps the lagna.',
    ],
    faqs: [
      { q: 'Best income styles?', a: 'Commissions, royalties, SaaS, tutoring, trading with rules, and community products.' },
      { q: 'Is this speculative?', a: 'Mercury can trade; Saturn/Jupiter should set risk limits.' },
      { q: 'Friends as clients — okay?', a: 'Yes with contracts. Mercury forgets oral promises.' },
      { q: 'When do peers pay off?', a: 'Mercury and 11th-lord periods.' },
    ],
  },

  'rahu-in-11th-house': {
    slug: 'rahu-in-11th-house',
    intro:
      'When Rahu occupies the 11th house (Labha Bhava) in a Vedic birth chart, the life story tilts toward unconventional gains, foreign networks, and amplified desires. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Rahu periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Unusual Income & Foreign Networks',
        body: 'Rahu in the 11th is a high-octane gains placement in many modern charts: foreign clients, online audiences, unconventional products, and sudden spikes. Desire runs hot — fulfilment requires editing goals, not endless chasing.',
      },
      {
        heading: 'Mass Networks & Influence',
        body: 'Social media, diaspora circles, and mixed-culture friend groups fit Rahu. The native may become a bridge personality. Scandal risk rises if ethics lag ambition.',
      },
      {
        heading: 'Career Disruption as Strategy',
        body: 'Rahu here often rejects traditional ladders. Tech disruption, grey-area markets, and new industries attract. Check the dispositor closely — Rahu gives the volume of that planets themes.',
      },
      {
        heading: 'Dasha Extremes',
        body: 'Rahu mahadasha (18 years) can mint wealth or inflate lifestyle beyond means. Antardashas of the dispositor and 11th lord are critical checkpoints.',
      },
      {
        heading: 'Elder Sibling / Peer Karma',
        body: 'Unusual sibling stories or foreign elder figures appear. Keep financial boundaries explicit in groups.',
      },
    ],
    remedies: [
      'Ground Rahu with Saturnine habits: sleep, accounts, compliance.',
      'Durga or Rahu remedies only with chart-specific guidance.',
      'Donate to outsiders or marginalised causes rather than feeding status addiction.',
      'Cap speculative risk; Rahu exaggerates upside stories.',
      'Prefer strengthening the dispositor over blind Rahu stones.',
    ],
    faqs: [
      { q: 'Is Rahu in the 11th always rich?', a: 'It amplifies gains and desires; results depend on dispositor, 2nd house, and dashas.' },
      { q: 'Foreign income likely?', a: 'Often favoured, especially with supportive 12th/9th links.' },
      { q: 'Main risk?', a: 'Addiction to more — status spending and unreliable glamorous networks.' },
      { q: 'How to read it practically?', a: 'Judge the sign lord Rahu occupies; Rahu multiplies that planets agenda in the 11th.' },
    ],
  },

  'sun-in-6th-house': {
    slug: 'sun-in-6th-house',
    intro:
      'When Sun occupies the 6th house (Shatru/Roga Bhava) in a Vedic birth chart, the life story tilts toward victory over rivals, service leadership, and health discipline. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Sun periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Service, Competition & Daily Labour',
        body: 'Sun in the 6th shines in competitive service: medicine, law, military admin, HR conflict roles, and entrepreneurship that defeats rivals. The native often becomes stronger through opposition.',
      },
      {
        heading: 'Health & Vitality Discipline',
        body: 'Solar focus on the 6th asks for heart, bone, and inflammation awareness. Discipline — sleep, diet, exercise — turns a difficult house into a gym for the will. Affliction needs medical partnership, not denial.',
      },
      {
        heading: 'Employees, Debts & Routine',
        body: 'Management of staff and debts suits a strong Sun here. Ego fights with subordinates are the failure mode; fair leadership is the success mode.',
      },
      {
        heading: 'Career Angle',
        body: 'Many charts with Sun in 6th succeed in healing, litigation support, quality control, and turnaround jobs. The career-of-service reading matters in dasha analysis.',
      },
      {
        heading: 'Dasha of Tests',
        body: 'Sun periods can bring rival showdowns, health resets, or promotion through crisis leadership. Face conflicts early; avoidance worsens solar 6th patterns.',
      },
    ],
    remedies: [
      'Surya Arghya and morning sunlight exposure.',
      'Sunday light fasting or sattvic discipline if health allows.',
      'Donate to hospitals or workers on Sundays.',
      'Lead teams with clear rules, not personal pride.',
      'Ruby cautiously — strengthening Sun can also strengthen conflict drive.',
    ],
    faqs: [
      { q: 'Is Sun in the 6th bad?', a: 'It is challenging but excellent for competitive victory and service careers when handled with discipline.' },
      { q: 'Good for doctors or lawyers?', a: 'Frequently yes — healing and dispute fields fit.' },
      { q: 'Health worry constant?', a: 'Awareness yes; illness not automatic. Lifestyle is the lever.' },
      { q: 'Debts?', a: 'Manageable when Sun is strong; ego spending is the trap.' },
    ],
  },

  'saturn-in-6th-house': {
    slug: 'saturn-in-6th-house',
    intro:
      'When Saturn occupies the 6th house (Shatru/Roga Bhava) in a Vedic birth chart, the life story tilts toward endurance against enemies, chronic-work mastery, and debt discipline. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Saturn periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Endurance Over Enemies',
        body: 'Saturn in the 6th is traditionally protective against enemies and debts when dignified — rivals tire first. The native wins through patience, process, and documentation.',
      },
      {
        heading: 'Work Ethic & Service Careers',
        body: 'Labour, compliance, auditing, geriatric care, factory systems, and long litigations suit this placement. Lazy charts with this Saturn still feel pressure until routines form.',
      },
      {
        heading: 'Health: Chronic Management',
        body: 'Saturnisation of the 6th emphasises chronic management: joints, nerves, longevity habits. Fear-based health anxiety can appear; practical schedules help more than panic.',
      },
      {
        heading: 'Dasha of Hard Service',
        body: 'Saturn mahadasha may feel like endless dues at work, then a durable position others cannot shake. Keep debts transparent.',
      },
      {
        heading: 'Karma of Service',
        body: 'Seva to the disadvantaged is both remedy and life theme. Bitterness toward dependents is the shadow.',
      },
    ],
    remedies: [
      'Saturday seva for workers, animals, or the elderly.',
      'Shani mantra or lighting sesame oil lamp with sincere discipline.',
      'Donate iron/black items or sesame on Saturdays.',
      'Maintain debt repayment schedules religiously.',
      'Blue sapphire only with expert chart review.',
    ],
    faqs: [
      { q: 'Is Saturn in the 6th a blessing?', a: 'Often yes for defeating rivals and lasting through hard jobs, after delay.' },
      { q: 'Does it guarantee disease?', a: 'No. It asks for long-term health systems.' },
      { q: 'Litigation?', a: 'Favours those who prepare thoroughly and wait.' },
      { q: 'Employees?', a: 'Loyal if treated fairly; neglected staff become Saturnian obstacles.' },
    ],
  },

  'mars-in-6th-house': {
    slug: 'mars-in-6th-house',
    intro:
      'When Mars occupies the 6th house (Shatru/Roga Bhava) in a Vedic birth chart, the life story tilts toward warrior against obstacles, surgical precision, and competitive service. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Mars periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Warrior of the Daily Fight',
        body: 'Mars in the 6th is a classical fighter placement: surgeons, athletes, military, crisis managers, and entrepreneurs who crush operational problems. Exalted Mars is formidable; weak Mars picks unnecessary battles.',
      },
      {
        heading: 'Health: Inflammation & Accidents',
        body: 'Watch blood, muscles, accidents, and inflammation. Martial arts or disciplined sport transform the same energy. Neglect turns it inward as irritability and injury.',
      },
      {
        heading: 'Enemies & Litigation',
        body: 'Mars here often defeats open enemies but can create them through temper. Legal wins come with sharp counsel — pair with Mercury.',
      },
      {
        heading: 'Career Through Conflict Roles',
        body: 'Quality assurance, surgery, defence, competitive sales, and turnaround COO-type roles fit. Team sports teach productive Mars.',
      },
      {
        heading: 'Dasha Heat',
        body: 'Mars periods intensify competitions, surgeries literal or organisational, and debt wars. Choose battles; do not fight every email.',
      },
    ],
    remedies: [
      'Tuesday workout before high-stakes confrontations.',
      'Hanuman Chalisa for courage with restraint.',
      'Donate blood if eligible or red lentils on Tuesdays.',
      'Cooling diet practices when Pitta runs high.',
      'Coral only if Mars is protective for the lagna.',
    ],
    faqs: [
      { q: 'Is Mars in the 6th good?', a: 'One of the better dusthana placements for victory, with health vigilance required.' },
      { q: 'Surgery indication?', a: 'Mars-6th natives appear in surgical fields and sometimes as patients during Mars dashas — timing and second opinions matter.' },
      { q: 'Workplace anger?', a: 'Channel into deadlines and training; unchannelled Mars burns teams.' },
      { q: 'Debts?', a: 'Aggressive repayment possible; avoid aggressive new debt.' },
    ],
  },

  'jupiter-in-2nd-house': {
    slug: 'jupiter-in-2nd-house',
    intro:
      'When Jupiter occupies the 2nd house (Dhana/Vak Bhava) in a Vedic birth chart, the life story tilts toward wealth through wisdom, ethical speech, and family resources. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Jupiter periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Speech, Learning & Family Wealth',
        body: 'Jupiter in the 2nd blesses speech with teaching quality and often supports family resources, food abundance, and educational spending. The native may earn through advising, tutoring, banking ethics roles, or family enterprise guided by principles.',
      },
      {
        heading: 'Savings Philosophy',
        body: 'Money is saved for dharma and education more than display when Jupiter is clean. Capricorn Jupiter still values security but worries; Cancer Jupiter can be generously abundant.',
      },
      {
        heading: 'Family Dharma',
        body: 'Second-house Jupiter often shows a family that values rituals, learning, or priesthood-like roles. Conflicts arise if the native preaches at relatives instead of listening.',
      },
      {
        heading: 'Dasha of Accumulation',
        body: 'Jupiter periods can expand savings, family assets, and reputation through speech. Over-promising with money words is the pitfall.',
      },
      {
        heading: 'Career Link',
        body: 'Voice-based careers and trust-based finance suit. Pair with the 11th for income flow and 10th for professional container.',
      },
    ],
    remedies: [
      'Speak truth without humiliation — Jupiters 2nd is vak shuddhi.',
      'Thursday family meal donation or feeding students.',
      'Brihaspati mantra after dignity check.',
      'Keep a dedicated education/savings fund.',
      'Yellow sapphire only if Jupiter benefits the lagna.',
    ],
    faqs: [
      { q: 'Is Jupiter in the 2nd a wealth yoga?', a: 'It is a major supportive factor for accumulated wealth and gracious speech when dignified.' },
      { q: 'Family money guaranteed?', a: 'Favoured, not guaranteed — 2nd lord and dashas decide.' },
      { q: 'Speech career?', a: 'Excellent for teaching, counsel, law voice roles, and ethical sales.' },
      { q: 'Any caution?', a: 'Preachiness, overspending on good causes without budgets.' },
    ],
  },

  'venus-in-2nd-house': {
    slug: 'venus-in-2nd-house',
    intro:
      'When Venus occupies the 2nd house (Dhana/Vak Bhava) in a Vedic birth chart, the life story tilts toward pleasant speech, luxury savings, and wealth through aesthetics. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Venus periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Sweet Speech & Soft Power Wealth',
        body: 'Venus in the 2nd gives pleasing voice, artistic taste in family life, and attraction to comfort spending. Earnings often link to beauty, food hospitality, arts, counselling, or relationship-driven sales.',
      },
      {
        heading: 'Family Harmony & Values',
        body: 'Family aesthetics matter — home presentation, jewellery, shared pleasures. Affliction can show disputes over money used for luxury or romantic spending.',
      },
      {
        heading: 'Income Style',
        body: 'Steady client goodwill and brand beauty convert to cash. Taurus Venus consolidates; Libra Venus negotiates; Virgo Venus budgets anxiously.',
      },
      {
        heading: 'Dasha Flavour',
        body: 'Venus mahadasha can upgrade lifestyle and family assets — or drain them into pleasure if the 12th is weak. Track the 11th for inflow.',
      },
      {
        heading: 'Marriage & Money Overlap',
        body: 'Spouse resources and family of marriage may influence the bank balance. Confirm with 7th and Darakaraka rather than assuming.',
      },
    ],
    remedies: [
      'Friday gratitude for family meals; share sweets charitably.',
      'Shukra mantra if Venus is functional.',
      'Donate clothes or cosmetics mindfully on Fridays.',
      'Separate pleasure budget from core savings.',
      'Diamond only with full chart approval.',
    ],
    faqs: [
      { q: 'Good for singers/actors?', a: 'Voice and face-based arts are favoured when Mercury/Moon support.' },
      { q: 'Is this materialistic?', a: 'It enjoys beauty; spirituality depends on the 9th/12th.' },
      { q: 'Family wealth?', a: 'Often improved living standards; legal shares still need documents.' },
      { q: 'Debt risk?', a: 'Lifestyle inflation — Saturn helps.' },
    ],
  },

  'saturn-in-1st-house': {
    slug: 'saturn-in-1st-house',
    intro:
      'When Saturn occupies the 1st house (Lagna) in a Vedic birth chart, the life story tilts toward serious persona, delayed bloom, and durable self-mastery. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Saturn periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Personality & First Impressions',
        body: 'Saturn in Lagna gives a reserved, mature, sometimes older-looking presence. The native grows into authority slowly. Capricorn/Aquarius lagna with Saturn is especially coherent; Aries/Cancer lagna Saturn needs kindness toward the self.',
      },
      {
        heading: 'Career Late Bloom',
        body: 'Public success often arrives after peers — then lasts. Fields of law, engineering, governance, research, and skilled trades reward this tempo. Early comparison is the poison.',
      },
      {
        heading: 'Health & Constitution',
        body: 'Bones, teeth, knees, and chronic fatigue themes ask for long-term care. Discipline is medicine. Fear-based identity softens as Saturn matures after the mid-thirties.',
      },
      {
        heading: 'Relationships',
        body: 'Partners may feel the native is emotionally slow to open. Reliability replaces flash. Check Venus and 7th for warmth balance.',
      },
      {
        heading: 'Dasha as Life Architecture',
        body: 'Saturn mahadasha rebuilds identity through duty. If faced young, it feels heavy; if faced later, it consolidates a legacy.',
      },
    ],
    remedies: [
      'Regular oil massage, joint care, and sleep discipline.',
      'Saturday seva without broadcasting it.',
      'Shani mantra or sincere ethical labour as primary upaya.',
      'Wear dark colours mindfully; avoid performative austerity.',
      'Blue sapphire only after rigorous consultation.',
    ],
    faqs: [
      { q: 'Is Saturn in Lagna always hard?', a: 'It is serious, not doomed. Delay and durability are the keywords.' },
      { q: 'Does it delay marriage?', a: 'It can, especially with 7th affliction — maturity often improves outcomes.' },
      { q: 'Career tip?', a: 'Choose long games: credentials, institutions, mastery crafts.' },
      { q: 'Remedies that matter most?', a: 'Service, honesty, and body care beat expensive stones.' },
    ],
  },

  'mercury-in-1st-house': {
    slug: 'mercury-in-1st-house',
    intro:
      'When Mercury occupies the 1st house (Lagna) in a Vedic birth chart, the life story tilts toward quick intellect, adaptable persona, and communication-led identity. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Mercury periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Youthful Intellect & Adaptability',
        body: 'Mercury in Lagna makes the native curious, witty, and shape-shifting in persona. They learn in public. Gemini/Virgo rising with Mercury is textbook; Pisces Mercury rising needs grounding rituals.',
      },
      {
        heading: 'Career Through Wit',
        body: 'Writing, trading, teaching, tech, and advisory identities form early. Multiple interests are normal — craft a portfolio career rather than shaming versatility.',
      },
      {
        heading: 'Nervous System & Health',
        body: 'Mercury rules nerves and skin/hands themes. Overthinking is the occupational hazard. Breathwork and journaling help more than caffeine.',
      },
      {
        heading: 'Relationships as Conversation',
        body: 'Partners are chosen for mental spark. Argumentativeness appears when Mercury is afflicted — learn repair language.',
      },
      {
        heading: 'Dasha of Reinvention',
        body: 'Mercury periods relaunch personal brand, certifications, and relocations for study/work. Combust Mercury still thinks fast but doubts voice — rehearse.',
      },
    ],
    remedies: [
      'Wednesday study blocks protected from notifications.',
      'Budh mantra after functional review.',
      'Donate books/stationery on Wednesdays.',
      'Practice one deep skill beside the many shallow ones.',
      'Emerald only if Mercury clearly benefits Lagna.',
    ],
    faqs: [
      { q: 'Is Mercury in Lagna intelligent by default?', a: 'It favours quick learning; wisdom still needs Jupiter and life experience.' },
      { q: 'Good for business?', a: 'Excellent for trade and communication businesses.' },
      { q: 'Anxiety link?', a: 'Common when afflicted — routines stabilise Mercury.' },
      { q: 'Public image?', a: 'Often youthful, articulate, and changeable across life chapters.' },
    ],
  },

  'jupiter-in-7th-house': {
    slug: 'jupiter-in-7th-house',
    intro:
      'When Jupiter occupies the 7th house (Kalatra Bhava) in a Vedic birth chart, the life story tilts toward ethical partnerships, wise spouse themes, and counsel-based alliances. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Jupiter periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Partnership as Dharma',
        body: 'Jupiter in the 7th seeks marriage and business partners who teach and elevate. The spouse may be educated, advisory, or spiritually inclined. Over-idealising partners is the risk.',
      },
      {
        heading: 'Business Alliances',
        body: 'Counseling firms, teaching partnerships, and law/finance alliances thrive. Contracts should still be Mercury-sharp — Jupiter trusts quickly.',
      },
      {
        heading: 'Foreign / Cross-Cultural Bonds',
        body: 'Jupiters expansive nature can show partners from different regions or belief systems when the 9th/12th join the story.',
      },
      {
        heading: 'Dasha of Marriage & Counsel',
        body: 'Jupiter periods often activate marriage talks or major client partnerships. Confirm Navamsa and 7th lord before celebrating.',
      },
      {
        heading: 'Career Mirror',
        body: 'Public-facing advisory careers benefit because the 7th is also the other in the marketplace — clients.',
      },
    ],
    remedies: [
      'Thursday couples study or shared charity.',
      'Brihaspati mantra for partnership grace after chart check.',
      'Respect partners teachers and elders.',
      'Avoid preaching at the spouse — listen first.',
      'Yellow sapphire only if Jupiter helps the 7th without harming lagna.',
    ],
    faqs: [
      { q: 'Does Jupiter in the 7th guarantee a good marriage?', a: 'It strongly favours wise partnership when dignity and Navamsa agree — not an unconditional guarantee.' },
      { q: 'Business partner quality?', a: 'Often high if contracts match ideals.' },
      { q: 'Late marriage?', a: 'Possible if Saturn also influences; Jupiter still blesses meaning when it happens.' },
      { q: 'Multiple marriages?', a: 'Not by default — look at afflictions and dashas.' },
    ],
  },

  'moon-in-7th-house': {
    slug: 'moon-in-7th-house',
    intro:
      'When Moon occupies the 7th house (Kalatra Bhava) in a Vedic birth chart, the life story tilts toward emotional bonding in marriage, public partnerships, and caring clients. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Moon periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Need for Emotional Partnership',
        body: 'Moon in the 7th makes relationship a primary emotional home. The native needs a caring partner and often provides care. A strong Moon gives nurturing bonds; afflicted Moon shows mood dependency.',
      },
      {
        heading: 'Public & Client Relations',
        body: 'Careers in hospitality, counselling, medicine, and public dealing benefit. The partner can be the audience.',
      },
      {
        heading: 'Spouse Image',
        body: 'Spouse may be popular, changeable, or caretaking in style depending on sign. Mothers role in marriage decisions can be strong.',
      },
      {
        heading: 'Timing & Cycles',
        body: 'Moon dashas and favourable Moon transits often trigger relationship milestones. Stability comes from routines shared with the partner.',
      },
      {
        heading: 'Career Caution',
        body: 'Public mood swings can affect marriage if career is also people-facing — protect private recovery time.',
      },
    ],
    remedies: [
      'Monday quality time with partner without screens.',
      'Chandra mantra if Moon is functional.',
      'Donate milk/white items on Mondays.',
      'Therapy or journaling for emotional regulation — practical upaya.',
      'Pearl only with a clean, supportive Moon.',
    ],
    faqs: [
      { q: 'Is Moon in the 7th good for marriage?', a: 'It favours emotional closeness when the Moon is strong; affliction needs maturity and support.' },
      { q: 'Early marriage?', a: 'More common than with Saturn-7th, but culture and dashas matter.' },
      { q: 'Business with spouse?', a: 'Possible in care/hospitality fields; keep roles clear.' },
      { q: 'Public popularity?', a: 'Often yes in client-facing work.' },
    ],
  },

  'rahu-in-7th-house': {
    slug: 'rahu-in-7th-house',
    intro:
      'When Rahu occupies the 7th house (Kalatra Bhava) in a Vedic birth chart, the life story tilts toward unconventional partnerships, foreign spouses, and intense desire for the other. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Rahu periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Unusual or Foreign Partners',
        body: 'Rahu in the 7th classically shows unconventional, intercultural, or highly desired partners. Obsession risk is real — discernment must come from the dispositor and Venus/7th lord.',
      },
      {
        heading: 'Business with the Unusual',
        body: 'Clients or partners from foreign markets, online platforms, or non-traditional industries fit. Contracts must be ironclad because Rahu blurs edges.',
      },
      {
        heading: 'Public Projection',
        body: 'The native may attract projection and rumour in relationship life. Privacy discipline helps.',
      },
      {
        heading: 'Dasha Extremes',
        body: 'Rahu periods can bring sudden marriage, sudden separation themes, or magnetic client booms. Check Navamsa and dashas together.',
      },
      {
        heading: 'Desire vs Commitment',
        body: 'Rahu amplifies wanting the other. Saturn/Venus dignity decides whether wanting becomes sustainable partnership.',
      },
    ],
    remedies: [
      'Strengthen the dispositor planet first.',
      'Clear written agreements in marriage and business.',
      'Durga/Rahu upayas only with personalised guidance.',
      'Limit fantasy consumption that feeds unrealistic partner ideals.',
      'Prefer counselling over secrecy when conflicts escalate.',
    ],
    faqs: [
      { q: 'Foreign spouse likely?', a: 'Favoured in many charts, especially with 12th/9th links — not mandatory.' },
      { q: 'Is this bad for marriage?', a: 'It is intense and unconventional; outcomes vary widely with dignity and choices.' },
      { q: 'Business caution?', a: 'Yes — irregular partners need strong legal frames.' },
      { q: 'Main growth edge?', a: 'Seeing the partner clearly, not as a Rahu mirage.' },
    ],
  },

  'sun-in-7th-house': {
    slug: 'sun-in-7th-house',
    intro:
      'When Sun occupies the 7th house (Kalatra Bhava) in a Vedic birth chart, the life story tilts toward status-linked partnerships and leadership through the other. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Sun periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Partner as Status Mirror',
        body: 'Sun in the 7th often attracts capable, authoritative, or government-linked partners. The native may shine through partnership yet struggle if ego competes with the spouse.',
      },
      {
        heading: 'Business Alliances',
        body: 'Equal partnerships need explicit respect. Sun can dominate joint ventures unless Libra-balancing Venus is strong.',
      },
      {
        heading: 'Public Marriage Theme',
        body: 'Marriage may be socially visible. Pride in the partner is common; humiliation sensitivity is too.',
      },
      {
        heading: 'Career via Partnerships',
        body: 'Diplomacy, politics, and client leadership roles fit. The 7th Sun aspects Lagna, tying identity to relationship feedback.',
      },
      {
        heading: 'Dasha Tests',
        body: 'Sun periods highlight marriage status, separations of pride, or elevation through spouse/partners. Soften ego before hard conversations.',
      },
    ],
    remedies: [
      'Surya Arghya; practice humility in disagreements.',
      'Sunday charity as a couple when possible.',
      'Avoid power struggles over who is right in public.',
      'Gayatri for clarity of self within partnership.',
      'Ruby only if Sun does not burn the 7th significations.',
    ],
    faqs: [
      { q: 'Does Sun in the 7th delay marriage?', a: 'It can make the native choosy or pride-sensitive; delay is chart-specific.' },
      { q: 'Dominant spouse?', a: 'Possible — look at dignity and other chart factors without stereotypes.' },
      { q: 'Good for business partners?', a: 'Yes with clear hierarchy or mutual respect rituals.' },
      { q: 'Divorce risk?', a: 'Elevated only with affliction and harmful dashas, not by Sun alone.' },
    ],
  },

  'mercury-in-7th-house': {
    slug: 'mercury-in-7th-house',
    intro:
      'When Mercury occupies the 7th house (Kalatra Bhava) in a Vedic birth chart, the life story tilts toward intellectual marriage, negotiated contracts, and trade partnerships. Read dignity, aspects, the house lord, and whether a dasha can deliver the promise. A strong placement that never receives a mahadasha or antardasha stays capacity; the same placement in its own period becomes the public chapter of the life. Generate your chart and dashas on Astra Destiny to see if Mercury periods fall when you can still act on them.',
    sections: [
      {
        heading: 'Mind-to-Mind Partnership',
        body: 'Mercury in the 7th wants a partner who talks, jokes, plans, and trades ideas. Boredom is a bigger threat than drama. Dual-sign Mercury can show multiple serious relationships across life if other factors agree.',
      },
      {
        heading: 'Contracts & Consulting',
        body: 'Excellent for advisors, agents, brokers, and anyone whose partner is a client contract. Read the fine print in your own marriage paperwork too.',
      },
      {
        heading: 'Youthful Spouse Themes',
        body: 'Spouse may appear youthful, curious, or professionally communicative. Affliction shows argument cycles — learn structured conflict repair.',
      },
      {
        heading: 'Dasha of Negotiation',
        body: 'Mercury periods renegotiate relationship terms, business MoUs, and relocations with partners. Retrogrades favour reviews.',
      },
      {
        heading: 'Career Synergy',
        body: 'PR, sales pairs, writing duos, and tech partnerships flourish. Keep shared calendars — Mercury loves logistics.',
      },
    ],
    remedies: [
      'Weekly device-free conversation rituals.',
      'Budh mantra if Mercury is functional.',
      'Donate educational materials on Wednesdays as a couple.',
      'Write agreements for shared finances.',
      'Emerald only with a benefic Mercury for the lagna.',
    ],
    faqs: [
      { q: 'Is Mercury in the 7th good for marriage?', a: 'It favours friendship-based marriage when Mercury is clean; affliction brings quibbling.' },
      { q: 'Business?', a: 'Strong for trade and consulting partnerships.' },
      { q: 'Multiple relationships?', a: 'Possible with dual influences — not automatic.' },
      { q: 'How to improve?', a: 'Listen as carefully as you speak; Mercury forgets the first half.' },
    ],
  },
};
