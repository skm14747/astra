/**
 * Japanese life-area interpretation generators.
 * Provides authentic, language-native astrological readings for:
 * Career, Marriage, Wealth, Health, and Spirituality in natural Japanese.
 */
import type { Planet, KundliChart } from '../types';
import type { CareerReading, MarriageReading, WealthReading, HealthReading, SpiritualReading } from './life-areas';
import { PLANET_NAME_JA, SIGN_NAME_JA, ordinalJa } from './ja';

function planetsInHouse(chart: KundliChart, house: number): Planet[] { return chart.houses[house - 1]?.planets ?? []; }
function houseLord(chart: KundliChart, house: number): string { return chart.houses[house - 1]?.lord ?? ''; }
function planetHouse(chart: KundliChart, planet: Planet): number { return chart.planets[planet]?.house ?? 0; }
function planetSign(chart: KundliChart, planet: Planet): string { return chart.planets[planet]?.rashiName ?? ''; }
function p(name: string): string { return PLANET_NAME_JA[name] || name; }
function s(name: string): string { return SIGN_NAME_JA[name] || name; }
function list(planets: string[]): string { return planets.map(pp => p(pp)).join('・'); }

const SIGN_CAREER_JA: Record<string, string[]> = {
  Aries: ['警察・防衛', '機械工学', '外科医療', '競技スポーツ', '革新的な起業'],
  Taurus: ['銀行・金融', '農業・畜産', '高級飲食', 'ラグジュアリー産業', '建築・文化財'],
  Gemini: ['メディア・報道', 'IT・情報技術', 'ジャーナリズム', '貿易', '広告'],
  Cancer: ['医療・介護', 'ホテル・観光', '不動産', '社会福祉', '食品産業'],
  Leo: ['行政・政治', '企業経営', '舞台芸術', 'チームマネジメント', 'エンターテインメント産業'],
  Virgo: ['監査・会計', '臨床検査・診断医療', '技術編集', '品質管理', '研究職'],
  Libra: ['法曹・司法', '国際外交', 'デザイン・ファッション', '広報・PR', '共同経営'],
  Scorpio: ['調査・鑑識', '深層心理学', '保険業', '鉱業', '科学研究'],
  Sagittarius: ['高等教育・哲学', '国際法', '出版業', '国際観光', '国際貿易'],
  Capricorn: ['公務・行政', '土木・インフラ', '鉱業', '経営戦略', '重工業'],
  Aquarius: ['先端技術・AI', '航空宇宙', '人道支援団体', '社会科学', '通信'],
  Pisces: ['統合医療', '映画・映像芸術', '国際協力', '写真', 'トランスパーソナル心理学'],
};

const PLANET_CAREER_JA: Record<string, string[]> = {
  Sun: ['公的機関の要職', '企業経営', '医療', '組織のリーダー', '政策立案'],
  Moon: ['接客・公共サービス', 'ホスピタリティ', '看護', '心理カウンセリング', '水産・食品'],
  Mars: ['工学・建設', '外科医療', '防衛・警備', '不動産開発', 'プロスポーツ'],
  Mercury: ['ソフトウェア開発', '金融アナリスト', '文筆・コミュニケーション', 'Eコマース', 'コンサルティング'],
  Jupiter: ['裁判官・弁護士', '大学教員', '倫理的金融', '哲学', '行政顧問'],
  Venus: ['デザイン・オートクチュール', '映画・音楽制作', '高級ホテル業', 'インテリア設計', '外交'],
  Saturn: ['重工業', '建設業', '農学', '総務・管理', '労務・組織管理'],
  Rahu: ['最先端テクノロジー', '航空', 'デジタルメディア', '製薬業', '輸出入'],
  Ketu: ['先端研究', '代替療法', 'プログラミング', '占星術・古代の叡智', '慈善活動'],
};

export function generateCareerReadingJa(chart: KundliChart): CareerReading {
  const tenth = chart.houses[9];
  const tenthLordPlanet = tenth.lord;
  const tenthLordHouse = planetHouse(chart, tenthLordPlanet as Planet);
  const tenthSign = tenth.rashiName;
  const planetsIn10 = planetsInHouse(chart, 10);

  const fields = new Set<string>();
  (SIGN_CAREER_JA[tenthSign] ?? []).forEach(f => fields.add(f));
  planetsIn10.forEach(pp => (PLANET_CAREER_JA[pp] ?? []).forEach(f => fields.add(f)));
  (PLANET_CAREER_JA[tenthLordPlanet] ?? []).forEach(f => fields.add(f));

  const tenthHouseAnalysis = `あなたの第10室（カルマ・バーヴァ：天職と社会的地位を司る室）はサイデリアル方式の${s(tenthSign)}にあり、その支配星は${p(tenthLordPlanet)}です。第10室の支配星は出生図の${ordinalJa(tenthLordHouse)}室に位置しています${
    planetsIn10.length > 0
      ? `。さらに第10室に${list(planetsIn10)}が在室し、あなたの職業的な歩みに躍動感と独自の個性を与えています`
      : '。第10室に在室する惑星はなく、あなたの成果は主に支配星の品格と他の室とのつながりを通じて築かれることを示しています'
  }。`;

  const rahu12 = planetHouse(chart, 'Rahu') === 12 || planetHouse(chart, 'Rahu') === 9;
  const ketu12 = planetHouse(chart, 'Ketu') === 12 || planetHouse(chart, 'Ketu') === 9;
  const foreignWork = (rahu12 || ketu12)
    ? 'ラーフ・ケートゥ軸が第9室または第12室を活性化しており、海外でのキャリア、多国籍企業、国境を越えた仕事上のつながりを強く後押しします。'
    : 'キャリアは主に母国でしっかりと築かれる傾向にあります。ただし、良好なトランジットの時期には、一時的な海外との協働の扉が開かれます。';

  const saturn10 = planetsIn10.includes('Saturn');
  const sun10 = planetsIn10.includes('Sun');
  const jobVsBusiness = saturn10
    ? '第10室の土星は、公務員や大企業など、実力と忍耐によって昇進していく体系的で着実なキャリアを支えます。'
    : sun10
    ? '第10室の太陽は、自ら指揮をとる立場、企業経営、あるいは主導的な権限を担う公的な責任への生来の適性を与えます。'
    : planetsIn10.includes('Mercury')
    ? '第10室の水星は、商取引、仲介、コンサルティング、メディア、そして多面的なプロジェクトに強い恩恵をもたらします。'
    : 'あなたの出生図は、責任ある役職と独立した事業の両立を可能にする柔軟性を示しています。';

  return {
    summary: `あなたの天職は${s(tenthSign)}の原型的なエネルギーに突き動かされ、${p(tenthLordPlanet)}の才能を通じて発揮されます。最も充実と繁栄が期待できる分野：${[...fields].slice(0, 6).join('、')}。`,
    tenthHouseAnalysis,
    suitableFields: [...fields].slice(0, 8),
    timingHint: `職業上の大きな飛躍は、${p(tenthLordPlanet)}のマハーダシャーまたはアンタルダシャーの時期、あるいは木星が第10室を吉意的にトランジットする時期に重なります。`,
    jobVsBusiness,
    foreignWork,
  };
}

const SIGN_TRAITS_JA: Record<string, string> = {
  Aries: '勇敢でエネルギッシュ、大胆で決断力のある', Taurus: '誠実で忍耐強く、穏やかで暮らしの豊かさを愛する',
  Gemini: '話し上手で雄弁、機知に富み頭の回転が速い', Cancer: '愛情深く面倒見がよく、繊細で家庭的な',
  Leo: '高潔で寛大、誠実で輝くような存在感を持つ', Virgo: '細やかで献身的、実際的で気配りのできる',
  Libra: '調和を重んじ洗練され、外交的で良き伴侶となる', Scorpio: '奥深く魅力的で、ひたむきに誠実な',
  Sagittarius: '楽観的で自由を愛し、教養があり志の高い', Capricorn: '責任感が強く成熟し、誠実で粘り強い',
  Aquarius: '自立心があり先見性に富み、公正で思いやりのある', Pisces: '共感力に富み慈悲深く、繊細で詩的な心を持つ',
};

export function generateMarriageReadingJa(chart: KundliChart): MarriageReading {
  const seventh = chart.houses[6];
  const seventhLord = seventh.lord;
  const seventhSign = seventh.rashiName;
  const seventhLordHouse = planetHouse(chart, seventhLord as Planet);
  const planetsIn7 = planetsInHouse(chart, 7);
  const venusSign = planetSign(chart, 'Venus');
  const venusHouse = planetHouse(chart, 'Venus');

  const spouseNature = `あなたの第7室（婚姻とパートナーシップを司る室）は${s(seventhSign)}にあり、${SIGN_TRAITS_JA[seventhSign] || '個性豊かで際立った'}性格の伴侶を示しています。` +
    `${s(venusSign)}に位置する金星（${ordinalJa(venusHouse)}室）は、誠実な献身、温かな情愛、そして調和ある共同生活への願いをもたらします。` +
    (planetsIn7.length > 0 ? `第7室に在室する${list(planetsIn7)}は、共に歩む人生に深い学びのダイナミクスをもたらします。` : '');

  const hasJupiterAspect7 = planetHouse(chart, 'Jupiter') === 7 || [1, 5, 9].some(offset => {
    const jh = planetHouse(chart, 'Jupiter');
    return (jh + offset - 1) % 12 + 1 === 7;
  });

  return {
    summary: `結婚と深い縁は主に${s(seventhSign)}にある第7室によって描かれ、第7室の支配星である${p(seventhLord)}は出生図の${ordinalJa(seventhLordHouse)}室に位置しています。`,
    spouseNature,
    marriageTiming: `結婚を正式に結ぶのに最も適した時期は、${p(seventhLord)}または金星のダシャー期、そして木星が第7室の軸を守護するようにトランジットする時期です。`,
    challenges: planetsIn7.includes('Saturn') ? '第7室の土星は、成熟した縁や時間をかけて実を結ぶ結婚を示し、誠実さと忍耐が最大の宝となります。' :
      planetsIn7.includes('Rahu') ? '第7室のラーフは、型にはまらない環境や遠方・異文化出身のパートナーとの縁を示し、柔軟な心と理解が求められます。' :
      planetsIn7.includes('Mars') ? '第7室の火星は強い情熱をもたらします。自己主張を建設的な協力関係へと変える節度が大切です。' :
      '調和のとれた愛情傾向です。具体的な展開は、その時々のダシャーとトランジットによって左右されます。',
    strengths: hasJupiterAspect7 ? '木星の吉意的なアスペクトが第7室に及んでおり、結婚にとって貴重な天の守護となります。心からの敬意と長く続く安定を育みます。' :
      '率直な対話と互いを認め合う姿勢が、家庭に平和と深い信頼をもたらします。',
  };
}

export function generateWealthReadingJa(chart: KundliChart): WealthReading {
  const secondLord = houseLord(chart, 2);
  const eleventhLord = houseLord(chart, 11);
  const secondLordHouse = planetHouse(chart, secondLord as Planet);
  const eleventhLordHouse = planetHouse(chart, eleventhLord as Planet);
  const planetsIn2 = planetsInHouse(chart, 2);
  const planetsIn11 = planetsInHouse(chart, 11);
  const fourthLord = houseLord(chart, 4);
  const marsHouse = planetHouse(chart, 'Mars');

  return {
    summary: `あなたの財運は、第2室（貯蓄と安定した資産）の支配星である${p(secondLord)}が${ordinalJa(secondLordHouse)}室にあることに支えられ、第11室（収入源と利得）の支配星である${p(eleventhLord)}が${ordinalJa(eleventhLordHouse)}室にあることで拡大していきます。${
      planetsIn2.length > 0 ? `第2室に在室する${list(planetsIn2)}は、生来の貯蓄力と資産を守る力を強めます。` : ''
    }`,
    wealthSources: `主な収入の道は、${p(eleventhLord)}の職業的な性質と結びついています。${
      planetsIn11.length > 0 ? `第11室の${list(planetsIn11)}は、共同プロジェクトや価値ある人脈を通じて収入を大きく増やします。` : ''
    }`,
    wealthTiming: `経済的な基盤が最も固まるのは、${p(secondLord)}、${p(eleventhLord)}、または木星のダシャー期です。特に木星が財運の室をトランジットする時期に一層強まります。`,
    propertyIndication: `不動産・土地・長く残る資産の取得は、第4室の支配星である${p(fourthLord)}と、${ordinalJa(marsHouse)}室にある火星の強さによって後押しされます。`,
  };
}

const HOUSE_BODY_JA: Record<number, string> = {
  1: '頭部、全身の活力、体質',
  2: '顔、首、喉、歯、右目の視力',
  3: '腕、肩、聴覚、上気道',
  4: '胸部、心臓、肺、情緒の安定',
  5: '胃、肝臓、消化機能、神経系',
  6: '腸、腎臓、免疫機能全般',
  7: '腰部と生殖器系',
  8: '根源的な活力、細胞の再生、長寿',
  9: '腰回り、太もも、動脈の血行',
  10: '膝、関節、骨、皮膚',
  11: '脚、足首、左耳の聴覚',
  12: '足、リンパ系、睡眠、左目の視力',
};

export function generateHealthReadingJa(chart: KundliChart): HealthReading {
  const sixthLord = houseLord(chart, 6);
  const sixthLordHouse = planetHouse(chart, sixthLord as Planet);
  const planetsIn6 = planetsInHouse(chart, 6);
  const planetsIn8 = planetsInHouse(chart, 8);

  const vulnerable: string[] = [];
  if (planetsIn6.length > 0) {
    planetsIn6.forEach(pp => { vulnerable.push(`第6室の${p(pp)}：${HOUSE_BODY_JA[6]}に注意を向けましょう`); });
  }
  if (planetsIn8.length > 0) {
    planetsIn8.forEach(pp => { vulnerable.push(`第8室の${p(pp)}：${HOUSE_BODY_JA[8]}へのケアが必要です`); });
  }
  const ascLord = chart.houses[0].lord;
  const ascLordHouse = planetHouse(chart, ascLord as Planet);
  if (ascLordHouse === 6 || ascLordHouse === 8 || ascLordHouse === 12) {
    vulnerable.push(`アセンダントの支配星である${p(ascLord)}が${ordinalJa(ascLordHouse)}室にあるため、規則正しい生活習慣で活力を高く保つことが勧められます`);
  }

  return {
    summary: `第6室の支配星である${p(sixthLord)}が${ordinalJa(sixthLordHouse)}室にあることから、身体の健康は日々の生活リズムのバランス、節度ある習慣、そして生まれ持った体質に合った食養生によって保たれることが示されています。`,
    vulnerableAreas: vulnerable.length > 0 ? vulnerable.slice(0, 3).join('；') : '深刻な弱点は見られません。日頃の予防的なケアを続けることで、優れた活力が保たれます。',
    healthPeriods: `${p(sixthLord)}や労苦の室の支配星のダシャー期には、予防的な健診と休息の管理が特に意味を持ちます。`,
    preventiveMeasures: '十分な休養、穏やかな運動、自然とのふれあい、そして心の平静のバランスが、健やかな長寿を支えます。',
  };
}

export function generateSpiritualReadingJa(chart: KundliChart): SpiritualReading {
  const ninth = chart.houses[8];
  const ninthLord = ninth.lord;
  const ninthSign = ninth.rashiName;
  const ninthLordHouse = planetHouse(chart, ninthLord as Planet);
  const ketuHouse = planetHouse(chart, 'Ketu');

  return {
    summary: `霊的な道とより高い意味の探求は、${s(ninthSign)}にある第9室によって照らされ、${ordinalJa(ninthLordHouse)}室に位置する第9室の支配星である${p(ninthLord)}がその歩みを導きます。${ordinalJa(ketuHouse)}室にあるケートゥは、内なる直感と、移ろいゆく執着からの自由を高めます。`,
    spiritualStrengths: '倫理的な誠実さ、自然に湧き出る慈悲、古来の叡智への敬意、そして鋭い直感的感受性。',
    meditationStyle: '意識的に静かな時間をもつこと、自然の中での瞑想的な観照、沈黙の瞑想、そして思索的な読書が、心を静め澄ませてくれます。',
    karmaTheme: 'この人生の主な目的は、世の中での実際的な務めと、慈悲深く自由な精神のまなざしとを、叡智をもって調和させることにあります。',
  };
}
