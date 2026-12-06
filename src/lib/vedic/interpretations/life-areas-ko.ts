/**
 * Korean life-area interpretation generators.
 * Provides authentic, language-native astrological readings for:
 * Career, Marriage, Wealth, Health, and Spirituality in fluent Korean.
 */
import type { Planet, KundliChart } from '../types';
import type { CareerReading, MarriageReading, WealthReading, HealthReading, SpiritualReading } from './life-areas';
import { PLANET_NAME_KO, SIGN_NAME_KO, ordinalKo } from './ko';

function planetsInHouse(chart: KundliChart, house: number): Planet[] { return chart.houses[house - 1]?.planets ?? []; }
function houseLord(chart: KundliChart, house: number): string { return chart.houses[house - 1]?.lord ?? ''; }
function planetHouse(chart: KundliChart, planet: Planet): number { return chart.planets[planet]?.house ?? 0; }
function planetSign(chart: KundliChart, planet: Planet): string { return chart.planets[planet]?.rashiName ?? ''; }
function p(name: string): string { return PLANET_NAME_KO[name] || name; }
function s(name: string): string { return SIGN_NAME_KO[name] || name; }
function h(n: number): string { return `${ordinalKo(n)}하우스`; }

/** Picks the Korean particle form that matches whether the word ends in a final consonant (batchim). */
function j(word: string, withBatchim: string, withoutBatchim: string): string {
  const code = word.charCodeAt(word.length - 1);
  const hasBatchim = code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 !== 0;
  return word + (hasBatchim ? withBatchim : withoutBatchim);
}

const SIGN_CAREER_KO: Record<string, string[]> = {
  Aries: ['군·경찰 및 치안', '기계 공학', '외과 의학', '프로 스포츠', '혁신 창업'],
  Taurus: ['은행·금융', '농업·축산', '고급 요식업', '명품·럭셔리 산업', '건축·문화유산'],
  Gemini: ['언론·미디어', '정보기술(IT)', '저널리즘', '무역', '광고'],
  Cancer: ['보건·간호', '호텔·관광', '부동산', '사회복지', '식품 산업'],
  Leo: ['정부·정치', '기업 경영', '공연 예술', '조직 관리', '엔터테인먼트 산업'],
  Virgo: ['회계·감사', '진단 의학', '기술 편집', '품질 관리', '연구'],
  Libra: ['법조·사법', '국제 외교', '디자인·패션', '홍보(PR)', '기업 파트너십'],
  Scorpio: ['수사·감식', '심층 심리학', '보험', '광업', '과학 연구'],
  Sagittarius: ['고등 교육·철학', '국제법', '출판', '글로벌 여행업', '국제 무역'],
  Capricorn: ['공공 행정', '토목·인프라', '광업', '전략 경영', '중공업'],
  Aquarius: ['첨단 기술·인공지능', '항공우주', '인도주의 단체', '사회과학', '통신'],
  Pisces: ['통합 의학', '영화·시각 예술', '국제 협력', '사진', '자아초월 심리학'],
};

const PLANET_CAREER_KO: Record<string, string[]> = {
  Sun: ['공공 기관의 지휘직', '기업 경영', '의학', '기관 리더십', '정책·전략'],
  Moon: ['대민 서비스', '호텔·숙박업', '간호', '심리학', '해양 자원·식품'],
  Mars: ['공학·건설', '외과 의학', '국방·보안', '부동산 개발', '프로 스포츠'],
  Mercury: ['소프트웨어 개발', '금융 분석', '커뮤니케이션·문학', '전자상거래', '컨설팅'],
  Jupiter: ['법조·변호', '대학 교육', '윤리 금융', '철학', '정책 자문'],
  Venus: ['디자인·오트쿠튀르', '영화·음악 제작', '럭셔리 호스피탈리티', '인테리어 건축', '외교'],
  Saturn: ['중공업', '건설', '농학', '일반 행정', '노무·기관 관리'],
  Rahu: ['첨단 기술', '항공', '디지털 미디어', '제약 산업', '수출입'],
  Ketu: ['첨단 연구', '대체 요법', '컴퓨터 프로그래밍', '점성술·고대 지식', '자선 사업'],
};

export function generateCareerReadingKo(chart: KundliChart): CareerReading {
  const tenth = chart.houses[9];
  const tenthLordPlanet = tenth.lord;
  const tenthLordHouse = planetHouse(chart, tenthLordPlanet as Planet);
  const tenthSign = tenth.rashiName;
  const planetsIn10 = planetsInHouse(chart, 10);

  const fields = new Set<string>();
  (SIGN_CAREER_KO[tenthSign] ?? []).forEach(f => fields.add(f));
  planetsIn10.forEach(pp => (PLANET_CAREER_KO[pp] ?? []).forEach(f => fields.add(f)));
  (PLANET_CAREER_KO[tenthLordPlanet] ?? []).forEach(f => fields.add(f));

  const tenthHouseAnalysis = `당신의 제10하우스(카르마 바바 — 천직과 사회적 지위의 자리)는 항성 황도의 ${s(tenthSign)}에 놓여 있으며, 지배성은 ${p(tenthLordPlanet)}입니다. 이 지배성은 출생 차트의 ${h(tenthLordHouse)}에 자리하고 있으며${
    planetsIn10.length > 0
      ? `, 제10하우스에 머무는 ${j(planetsIn10.map(pp => p(pp)).join(', '), '이', '가')} 직업적 행보에 역동성과 남다른 개성을 불어넣습니다`
      : ', 이는 성취가 주로 지배성의 품위와 그 연결 관계를 통해 쌓여 간다는 뜻입니다'
  }.`;

  const rahu12 = planetHouse(chart, 'Rahu') === 12 || planetHouse(chart, 'Rahu') === 9;
  const ketu12 = planetHouse(chart, 'Ketu') === 12 || planetHouse(chart, 'Ketu') === 9;
  const foreignWork = (rahu12 || ketu12)
    ? '달의 교점(라후·케투)이 제9하우스나 제12하우스를 활성화하고 있어 국제적인 경력, 다국적 기업, 고국을 넘어서는 업무 인연이 뚜렷하게 열립니다.'
    : '직업적 기반은 주로 모국에서 단단히 다져지는 경향이 있으며, 유리한 트랜싯 시기에는 해외와의 일시적인 협업 기회도 찾아옵니다.';

  const saturn10 = planetsIn10.includes('Saturn');
  const sun10 = planetsIn10.includes('Sun');
  const jobVsBusiness = saturn10
    ? '제10하우스의 토성은 체계적이고 단계적인 경력을 뒷받침합니다. 공직이나 대기업처럼 실력과 인내로 차근차근 승진하는 길이 잘 맞습니다.'
    : sun10
    ? '제10하우스의 태양은 독립적인 지휘, 기업 경영, 또는 스스로 최종 권한을 쥐는 공적 책무에 대한 타고난 소명을 줍니다.'
    : planetsIn10.includes('Mercury')
    ? '제10하우스의 수성은 상업, 중개, 컨설팅, 미디어, 그리고 여러 분야를 넘나드는 프로젝트에 강한 힘을 실어 줍니다.'
    : '출생 차트는 책임 있는 직책과 독립적인 사업을 함께 병행할 수 있는 유연함을 보여 줍니다.';

  return {
    summary: `당신의 천직은 ${s(tenthSign)}의 원형적 에너지에서 힘을 얻고, ${p(tenthLordPlanet)}의 재능을 통해 발현됩니다. 가장 큰 보람과 번영을 누릴 수 있는 분야는 ${[...fields].slice(0, 6).join(', ')}입니다.`,
    tenthHouseAnalysis,
    suitableFields: [...fields].slice(0, 8),
    timingHint: `가장 중요한 직업적 도약은 ${p(tenthLordPlanet)}의 마하다샤 또는 안타르다샤 시기, 혹은 목성이 제10하우스를 길하게 트랜싯할 때 찾아옵니다.`,
    jobVsBusiness,
    foreignWork,
  };
}

const SIGN_TRAITS_KO: Record<string, string> = {
  Aries: '용감하고 활기차며 대담하고 결단력 있는', Taurus: '충실하고 참을성 있으며 온화하고 삶의 여유를 즐기는',
  Gemini: '소통에 능하고 말솜씨가 좋으며 재치 있고 생각이 민첩한', Cancer: '다정하고 보호 본능이 강하며 섬세하고 가정적인',
  Leo: '고결하고 너그러우며 충실하고 존재감이 빛나는', Virgo: '세심하고 헌신적이며 실용적이고 배려 깊은',
  Libra: '조화롭고 세련되며 외교적이고 좋은 동반자가 되어 주는', Scorpio: '깊이 있고 매력적이며 신의가 두텁고 한결같은',
  Sagittarius: '낙관적이고 자유로우며 교양 있고 뜻이 높은', Capricorn: '책임감 있고 성숙하며 진중하고 끈기 있는',
  Aquarius: '독립적이고 선견지명이 있으며 공정하고 연대 의식이 강한', Pisces: '공감 능력이 뛰어나고 자비로우며 섬세하고 시적인 영혼을 지닌',
};

export function generateMarriageReadingKo(chart: KundliChart): MarriageReading {
  const seventh = chart.houses[6];
  const seventhLord = seventh.lord;
  const seventhSign = seventh.rashiName;
  const seventhLordHouse = planetHouse(chart, seventhLord as Planet);
  const planetsIn7 = planetsInHouse(chart, 7);
  const venusSign = planetSign(chart, 'Venus');
  const venusHouse = planetHouse(chart, 'Venus');

  const spouseNature = `당신의 제7하우스(혼인과 동반자 관계의 자리)는 ${s(seventhSign)}에 놓여 있어, ${SIGN_TRAITS_KO[seventhSign] || '개성이 뚜렷하고 남다른'} 성품의 배우자를 나타냅니다. ` +
    `${s(venusSign)}에 자리한 금성(${h(venusHouse)})은 진실한 헌신, 따뜻한 감정, 조화로운 공동생활에 대한 갈망을 더해 줍니다.` +
    (planetsIn7.length > 0 ? ` 제7하우스에 머무는 ${j(planetsIn7.map(pp => p(pp)).join(', '), '은', '는')} 함께하는 삶 속에서 깊은 배움의 역학을 만들어 냅니다.` : '');

  const hasJupiterAspect7 = planetHouse(chart, 'Jupiter') === 7 || [1, 5, 9].some(offset => {
    const jh = planetHouse(chart, 'Jupiter');
    return (jh + offset - 1) % 12 + 1 === 7;
  });

  return {
    summary: `결혼과 깊은 인연은 주로 ${s(seventhSign)}에 놓인 제7하우스로 그려지며, 그 지배성인 ${j(p(seventhLord), '은', '는')} 출생 차트의 ${h(seventhLordHouse)}에 자리하고 있습니다.`,
    spouseNature,
    marriageTiming: `혼인을 맺기에 가장 좋은 시기는 ${p(seventhLord)} 또는 금성의 다샤, 그리고 목성이 제7하우스 축을 보호하듯 트랜싯하는 때입니다.`,
    challenges: planetsIn7.includes('Saturn') ? '제7하우스의 토성은 성숙한 인연, 혹은 시간이 흐르며 결실을 맺는 결합을 선호합니다. 이 관계에서는 신의와 인내가 가장 큰 보물입니다.' :
      planetsIn7.includes('Rahu') ? '제7하우스의 라후는 관습을 벗어난 배경이나 먼 곳 출신의 배우자에게 끌리게 하므로, 열린 마음과 이해가 필요합니다.' :
      planetsIn7.includes('Mars') ? '제7하우스의 화성은 강렬한 열정을 불어넣으므로, 자기주장을 건설적인 동반자 정신으로 바꾸는 절제가 필요합니다.' :
      '애정 운의 흐름은 대체로 조화롭습니다. 세부적인 결은 현재 진행 중인 다샤 주기와 그때그때의 트랜싯에 따라 달라집니다.',
    strengths: hasJupiterAspect7 ? '목성의 길한 시선이 제7하우스에 닿아 결혼에 소중한 우주적 보호를 베풀며, 진실한 존중과 오래가는 안정을 북돋웁니다.' :
      '투명한 대화와 서로에 대한 인정이 가정에 평화와 깊은 유대의 분위기를 지켜 줍니다.',
  };
}

export function generateWealthReadingKo(chart: KundliChart): WealthReading {
  const secondLord = houseLord(chart, 2);
  const eleventhLord = houseLord(chart, 11);
  const secondLordHouse = planetHouse(chart, secondLord as Planet);
  const eleventhLordHouse = planetHouse(chart, eleventhLord as Planet);
  const planetsIn2 = planetsInHouse(chart, 2);
  const planetsIn11 = planetsInHouse(chart, 11);
  const fourthLord = houseLord(chart, 4);
  const marsHouse = planetHouse(chart, 'Mars');

  return {
    summary: `당신의 재정 구조는 ${h(secondLordHouse)}에 자리한 ${p(secondLord)}의 지배를 받는 제2하우스(저축과 안정된 재산)를 토대로 하며, ${h(eleventhLordHouse)}에 자리한 ${p(eleventhLord)}의 지배를 받는 제11하우스(수입원과 이익)를 통해 확장됩니다. ${
      planetsIn2.length > 0 ? `제2하우스에 머무는 ${j(planetsIn2.map(pp => p(pp)).join(', '), '은', '는')} 타고난 저축 능력과 자산을 지키는 힘을 더욱 단단하게 합니다.` : ''
    }`,
    wealthSources: `주된 수입의 길은 ${p(eleventhLord)}의 직업적 성향과 이어져 있습니다. ${
      planetsIn11.length > 0 ? `제11하우스의 ${j(planetsIn11.map(pp => p(pp)).join(', '), '은', '는')} 공동 프로젝트와 귀한 인맥을 통해 수입을 크게 불려 줍니다.` : ''
    }`,
    wealthTiming: `경제적 기반이 가장 크게 다져지는 때는 ${p(secondLord)}, ${p(eleventhLord)} 또는 목성의 다샤 주기이며, 특히 목성이 재물의 하우스를 트랜싯할 때 그 힘이 커집니다.`,
    propertyIndication: `부동산, 토지, 오래가는 자산의 취득은 제4하우스의 지배성인 ${p(fourthLord)}, 그리고 ${h(marsHouse)}에 자리한 화성의 힘이 뒷받침합니다.`,
  };
}

const HOUSE_BODY_KO: Record<number, string> = {
  1: '머리, 전반적인 생명력과 체질',
  2: '얼굴, 목, 인후, 치아, 오른쪽 시력',
  3: '팔, 어깨, 청력, 상기도',
  4: '가슴, 심장, 폐, 정서적 균형',
  5: '위, 간, 소화 기능, 신경계',
  6: '장, 신장, 전반적인 면역력',
  7: '허리 부위와 생식 기관',
  8: '깊은 생명력, 세포 재생, 장수',
  9: '엉덩이, 허벅지, 동맥 순환',
  10: '무릎, 관절, 뼈, 피부',
  11: '다리, 발목, 왼쪽 청력',
  12: '발, 림프계, 수면, 왼쪽 시력',
};

export function generateHealthReadingKo(chart: KundliChart): HealthReading {
  const sixthLord = houseLord(chart, 6);
  const sixthLordHouse = planetHouse(chart, sixthLord as Planet);
  const planetsIn6 = planetsInHouse(chart, 6);
  const planetsIn8 = planetsInHouse(chart, 8);

  const vulnerable: string[] = [];
  if (planetsIn6.length > 0) {
    planetsIn6.forEach(pp => { vulnerable.push(`제6하우스의 ${p(pp)} — ${HOUSE_BODY_KO[6]}에 주의를 기울이세요`); });
  }
  if (planetsIn8.length > 0) {
    planetsIn8.forEach(pp => { vulnerable.push(`제8하우스의 ${p(pp)} — ${HOUSE_BODY_KO[8]}에 세심한 관리가 필요합니다`); });
  }
  const ascLord = chart.houses[0].lord;
  const ascLordHouse = planetHouse(chart, ascLord as Planet);
  if (ascLordHouse === 6 || ascLordHouse === 8 || ascLordHouse === 12) {
    vulnerable.push(`라그나(어센던트)의 지배성 ${j(p(ascLord), '이', '가')} ${h(ascLordHouse)}에 있으므로, 규칙적인 생활 습관으로 생명력을 늘 높게 유지하는 것이 좋습니다`);
  }

  return {
    summary: `제6하우스의 지배성 ${j(p(sixthLord), '이', '가')} ${h(sixthLordHouse)}에 자리하고 있어, 신체 건강은 균형 잡힌 일상, 절제된 습관, 그리고 타고난 체질에 맞춘 영양을 통해 지켜진다는 것을 보여 줍니다.`,
    vulnerableAreas: vulnerable.length > 0 ? vulnerable.slice(0, 3).join('; ') : '뚜렷하게 취약한 부분은 보이지 않습니다. 평소의 예방적 관리만으로도 뛰어난 활력을 유지할 수 있습니다.',
    healthPeriods: `${p(sixthLord)}의 다샤 주기나 노력의 하우스를 지배하는 행성의 시기에는 예방 검진과 규칙적인 휴식이 특히 중요합니다.`,
    preventiveMeasures: '충분한 휴식, 가벼운 운동, 자연과의 교감, 마음의 평온 사이의 균형이 건강한 장수를 온전히 지켜 줍니다.',
  };
}

export function generateSpiritualReadingKo(chart: KundliChart): SpiritualReading {
  const ninth = chart.houses[8];
  const ninthLord = ninth.lord;
  const ninthSign = ninth.rashiName;
  const ninthLordHouse = planetHouse(chart, ninthLord as Planet);
  const ketuHouse = planetHouse(chart, 'Ketu');

  return {
    summary: `영적인 길과 더 높은 의미에 대한 탐구는 ${s(ninthSign)}에 놓인 제9하우스를 통해 밝혀지며, ${h(ninthLordHouse)}에 자리한 지배성 ${j(p(ninthLord), '이', '가')} 그 길을 이끕니다. ${h(ketuHouse)}에 놓인 케투는 내면의 직관을 키우고 덧없는 집착으로부터의 자유를 북돋웁니다.`,
    spiritualStrengths: '윤리적 정직함, 자연스럽게 우러나는 자비, 옛 지혜에 대한 존중, 그리고 예리한 직관적 감수성을 지니고 있습니다.',
    meditationStyle: '의식적인 홀로 있음의 시간, 자연 속의 관조, 고요한 명상, 사색적인 독서가 마음을 가라앉히고 맑게 해 줍니다.',
    karmaTheme: '이번 생의 핵심 과제는 세상의 실제적인 책무를 지혜롭게 감당하면서도 자비롭고 자유로운 영혼의 시선을 잃지 않는 것입니다.',
  };
}
