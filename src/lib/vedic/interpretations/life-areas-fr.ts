/**
 * French life-area interpretation generators.
 * Provides authentic, culturally rooted, language-native astrological readings for:
 * Career, Marriage, Wealth, Health, and Spirituality in fluent metropolitan French.
 */
import type { Planet, KundliChart } from '../types';
import type { CareerReading, MarriageReading, WealthReading, HealthReading, SpiritualReading } from './life-areas';
import { PLANET_NAME_FR, SIGN_NAME_FR, ordinalFr } from './fr';

function planetsInHouse(chart: KundliChart, house: number): Planet[] { return chart.houses[house - 1]?.planets ?? []; }
function houseLord(chart: KundliChart, house: number): string { return chart.houses[house - 1]?.lord ?? ''; }
function planetHouse(chart: KundliChart, planet: Planet): number { return chart.planets[planet]?.house ?? 0; }
function planetSign(chart: KundliChart, planet: Planet): string { return chart.planets[planet]?.rashiName ?? ''; }
function p(name: string): string { return PLANET_NAME_FR[name] || name; }
function s(name: string): string { return SIGN_NAME_FR[name] || name; }

/** Planet name with its French definite article: « le Soleil », « la Lune », « Mars ». */
function leP(name: string): string {
  if (name === 'Sun') return 'le Soleil';
  if (name === 'Moon') return 'la Lune';
  return p(name);
}

/** Planet name with the contracted preposition « de »: « du Soleil », « de la Lune », « de Mars ». */
function deP(name: string): string {
  if (name === 'Sun') return 'du Soleil';
  if (name === 'Moon') return 'de la Lune';
  const n = p(name);
  return /^[AEIOUÉÈaeiouéè]/.test(n) ? `d’${n}` : `de ${n}`;
}

/** Sign name with the contracted preposition « de »: « du Lion », « de la Balance », « des Gémeaux ». */
function duS(name: string): string {
  if (name === 'Virgo' || name === 'Libra') return `de la ${s(name)}`;
  if (name === 'Gemini' || name === 'Pisces') return `des ${s(name)}`;
  return `du ${s(name)}`;
}

function cap(text: string): string { return text.charAt(0).toUpperCase() + text.slice(1); }

function joinFr(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`;
}

const SIGN_CAREER_FR: Record<string, string[]> = {
  Aries: ['Forces de l’ordre et Défense', 'Ingénierie mécanique', 'Chirurgie', 'Sport de compétition', 'Entrepreneuriat innovant'],
  Taurus: ['Banque et Finance', 'Agriculture et Agroalimentaire', 'Gastronomie', 'Industrie du luxe', 'Architecture et Patrimoine'],
  Gemini: ['Médias et Communication', 'Informatique et Numérique', 'Journalisme', 'Commerce international', 'Publicité'],
  Cancer: ['Santé et Soins', 'Hôtellerie et Tourisme', 'Immobilier', 'Action sociale', 'Restauration et Alimentation'],
  Leo: ['Fonction publique et Politique', 'Direction d’entreprise', 'Arts du spectacle', 'Management d’équipes', 'Industrie du divertissement'],
  Virgo: ['Audit et Expertise comptable', 'Médecine diagnostique', 'Édition technique', 'Contrôle qualité', 'Recherche'],
  Libra: ['Droit et Magistrature', 'Diplomatie internationale', 'Design et Mode', 'Relations publiques', 'Sociétés en partenariat'],
  Scorpio: ['Expertise judiciaire et Enquête', 'Psychologie des profondeurs', 'Assurances', 'Industrie minière', 'Recherche scientifique'],
  Sagittarius: ['Enseignement supérieur et Philosophie', 'Droit international', 'Édition', 'Tourisme international', 'Commerce transnational'],
  Capricorn: ['Administration publique', 'Génie civil et Infrastructures', 'Industrie minière', 'Direction stratégique', 'Grande industrie'],
  Aquarius: ['Technologies de rupture et IA', 'Aéronautique et Spatial', 'Organisations humanitaires', 'Sciences sociales', 'Télécommunications'],
  Pisces: ['Médecine intégrative', 'Cinéma et Arts visuels', 'Coopération internationale', 'Photographie', 'Psychologie transpersonnelle'],
};

const PLANET_CAREER_FR: Record<string, string[]> = {
  Sun: ['Hautes fonctions publiques', 'Direction d’entreprise', 'Médecine', 'Leadership institutionnel', 'Stratégie politique'],
  Moon: ['Accueil et Services au public', 'Hôtellerie', 'Soins infirmiers', 'Psychologie', 'Métiers de la mer et de l’alimentation'],
  Mars: ['Ingénierie et Travaux publics', 'Chirurgie', 'Défense et Sécurité', 'Promotion immobilière', 'Sport professionnel'],
  Mercury: ['Développement logiciel', 'Analyse financière', 'Communication et Lettres', 'Commerce en ligne', 'Conseil'],
  Jupiter: ['Magistrature et Barreau', 'Enseignement universitaire', 'Finance éthique', 'Philosophie', 'Conseil spirituel'],
  Venus: ['Design et Haute couture', 'Cinéma et Production musicale', 'Hôtellerie de luxe', 'Architecture d’intérieur', 'Diplomatie'],
  Saturn: ['Industrie lourde', 'BTP et Construction', 'Agronomie', 'Administration générale', 'Gestion institutionnelle et Ressources humaines'],
  Rahu: ['Technologies de pointe', 'Aviation', 'Médias numériques', 'Industrie pharmaceutique', 'Import-export'],
  Ketu: ['Recherche avancée', 'Thérapies alternatives', 'Programmation informatique', 'Astrologie et Savoirs anciens', 'Philanthropie'],
};

export function generateCareerReadingFr(chart: KundliChart): CareerReading {
  const tenth = chart.houses[9];
  const tenthLordPlanet = tenth.lord;
  const tenthLordHouse = planetHouse(chart, tenthLordPlanet as Planet);
  const tenthSign = tenth.rashiName;
  const planetsIn10 = planetsInHouse(chart, 10);

  const fields = new Set<string>();
  (SIGN_CAREER_FR[tenthSign] ?? []).forEach(f => fields.add(f));
  planetsIn10.forEach(pp => (PLANET_CAREER_FR[pp] ?? []).forEach(f => fields.add(f)));
  (PLANET_CAREER_FR[tenthLordPlanet] ?? []).forEach(f => fields.add(f));

  const tenthHouseAnalysis = `Votre maison 10 (Karma Bhava — le secteur de la vocation et du statut social) se trouve dans le signe sidéral ${duS(tenthSign)}, sous la maîtrise ${deP(tenthLordPlanet)}. Ce maître occupe votre ${ordinalFr(tenthLordHouse)} maison natale${
    planetsIn10.length > 0
      ? `, tandis que la présence ${joinFr(planetsIn10.map(deP))} en maison 10 insuffle du dynamisme et une empreinte singulière à votre trajectoire professionnelle`
      : ', ce qui indique que vos réussites se bâtissent avant tout grâce à la dignité et aux connexions de ce maître'
  }.`;

  const rahu12 = planetHouse(chart, 'Rahu') === 12 || planetHouse(chart, 'Rahu') === 9;
  const ketu12 = planetHouse(chart, 'Ketu') === 12 || planetHouse(chart, 'Ketu') === 9;
  const foreignWork = (rahu12 || ketu12)
    ? 'L’activation des maisons 9 ou 12 par les nœuds lunaires favorise nettement les carrières internationales, les groupes multinationaux et les collaborations professionnelles au-delà des frontières natales.'
    : 'La trajectoire professionnelle tend à se consolider solidement dans le pays d’origine, même si des périodes de transit favorables ouvrent la porte à des collaborations temporaires à l’étranger.';

  const saturn10 = planetsIn10.includes('Saturn');
  const sun10 = planetsIn10.includes('Sun');
  const jobVsBusiness = saturn10
    ? 'Saturne en maison 10 soutient les parcours structurés et méthodiques — comme la fonction publique de carrière ou les grandes entreprises où l’on progresse au mérite et par la persévérance.'
    : sun10
    ? 'Le Soleil en maison 10 confère une vocation innée pour le commandement autonome, la direction d’entreprise ou les responsabilités publiques où vous exercez l’autorité principale.'
    : planetsIn10.includes('Mercury')
    ? 'Mercure en maison 10 favorise puissamment le commerce, l’intermédiation, le conseil, les médias et les projets aux multiples facettes.'
    : 'Votre thème natal offre la souplesse nécessaire pour concilier postes à responsabilité et initiatives entrepreneuriales indépendantes.';

  return {
    summary: `Votre vocation est portée par l’énergie archétypale ${duS(tenthSign)} et canalisée par le talent ${deP(tenthLordPlanet)}. Les domaines d’épanouissement et de prospérité les plus prometteurs sont : ${[...fields].slice(0, 6).join(', ')}.`,
    tenthHouseAnalysis,
    suitableFields: [...fields].slice(0, 8),
    timingHint: `L’essor professionnel le plus marquant coïncide avec les périodes de Mahadasha ou d’Antardasha ${deP(tenthLordPlanet)}, ou lorsque Jupiter transite favorablement sur votre maison 10.`,
    jobVsBusiness,
    foreignWork,
  };
}

const SIGN_TRAITS_FR: Record<string, string> = {
  Aries: 'courageux, énergique, audacieux et déterminé', Taurus: 'fidèle, patient, serein et épicurien',
  Gemini: 'communicatif, éloquent, plein d’esprit et vif', Cancer: 'affectueux, protecteur, sensible et attaché au foyer',
  Leo: 'noble, généreux, loyal et rayonnant', Virgo: 'méticuleux, dévoué, pragmatique et attentionné',
  Libra: 'harmonieux, raffiné, diplomate et complice', Scorpio: 'profond, magnétique, fidèle et d’une loyauté intense',
  Sagittarius: 'optimiste, libre, cultivé et idéaliste', Capricorn: 'engagé, mûr, sérieux et persévérant',
  Aquarius: 'indépendant, visionnaire, juste et solidaire', Pisces: 'empathique, compatissant, sensible et à l’âme poétique',
};

export function generateMarriageReadingFr(chart: KundliChart): MarriageReading {
  const seventh = chart.houses[6];
  const seventhLord = seventh.lord;
  const seventhSign = seventh.rashiName;
  const seventhLordHouse = planetHouse(chart, seventhLord as Planet);
  const planetsIn7 = planetsInHouse(chart, 7);
  const venusSign = planetSign(chart, 'Venus');
  const venusHouse = planetHouse(chart, 'Venus');

  const spouseNature = `Votre maison 7 (le domaine de l’engagement conjugal et du couple) se trouve en ${s(seventhSign)}, ce qui décrit un partenaire au tempérament ${SIGN_TRAITS_FR[seventhSign] || 'singulier et remarquable'}. ` +
    `Vénus placée en ${s(venusSign)} (dans votre ${ordinalFr(venusHouse)} maison) apporte une dévotion sincère, une chaleur des sentiments et l’aspiration à une vie commune harmonieuse.` +
    (planetsIn7.length > 0 ? ` La présence ${joinFr(planetsIn7.map(deP))} en maison 7 introduit des dynamiques d’apprentissage intense dans la vie partagée.` : '');

  const hasJupiterAspect7 = planetHouse(chart, 'Jupiter') === 7 || [1, 5, 9].some(offset => {
    const jh = planetHouse(chart, 'Jupiter');
    return (jh + offset - 1) % 12 + 1 === 7;
  });

  return {
    summary: `Le mariage et les unions profondes sont principalement dessinés par la maison 7 en ${s(seventhSign)}, dont le maître, ${leP(seventhLord)}, occupe votre ${ordinalFr(seventhLordHouse)} maison natale.`,
    spouseNature,
    marriageTiming: `Les périodes les plus propices pour officialiser une union correspondent à la Dasha ${deP(seventhLord)} ou de Vénus, ainsi qu’aux transits protecteurs de Jupiter sur l’axe de la maison 7.`,
    challenges: planetsIn7.includes('Saturn') ? 'Saturne en maison 7 favorise souvent les unions mûres ou qui s’épanouissent avec le temps, où la loyauté et la patience sont le plus précieux des trésors.' :
      planetsIn7.includes('Rahu') ? 'Rahu en maison 7 oriente vers des partenaires issus de milieux non conventionnels ou d’horizons lointains, ce qui demande ouverture d’esprit et compréhension.' :
      planetsIn7.includes('Mars') ? 'Mars en maison 7 insuffle une passion intense et invite à la tempérance pour transformer l’affirmation de soi en complicité constructive.' :
      'Tendances affectives harmonieuses — les nuances particulières seront modulées par les cycles de Dasha en cours et par les transits du moment.',
    strengths: hasJupiterAspect7 ? 'Le regard bienveillant de Jupiter sur la maison 7 constitue une précieuse protection cosmique pour le mariage, favorisant un respect sincère et une stabilité durable.' :
      'La disposition à un dialogue transparent et la reconnaissance mutuelle assurent un climat de paix et de complicité au sein du foyer.',
  };
}

export function generateWealthReadingFr(chart: KundliChart): WealthReading {
  const secondLord = houseLord(chart, 2);
  const eleventhLord = houseLord(chart, 11);
  const secondLordHouse = planetHouse(chart, secondLord as Planet);
  const eleventhLordHouse = planetHouse(chart, eleventhLord as Planet);
  const planetsIn2 = planetsInHouse(chart, 2);
  const planetsIn11 = planetsInHouse(chart, 11);
  const fourthLord = houseLord(chart, 4);
  const marsHouse = planetHouse(chart, 'Mars');

  return {
    summary: `Votre structure financière repose sur la maison 2 (épargne et patrimoine stable), gouvernée par ${leP(secondLord)} en ${ordinalFr(secondLordHouse)} maison, et s’étend grâce à la maison 11 (sources de revenus et gains), gouvernée par ${leP(eleventhLord)} en ${ordinalFr(eleventhLordHouse)} maison. ${
      planetsIn2.length > 0 ? `La présence ${joinFr(planetsIn2.map(deP))} en maison 2 renforce la capacité naturelle à épargner et à préserver le capital.` : ''
    }`,
    wealthSources: `Les principales voies de gain sont liées à la nature vocationnelle ${deP(eleventhLord)}. ${
      planetsIn11.length > 0 ? `${cap(joinFr(planetsIn11.map(leP)))} en maison 11 ${planetsIn11.length > 1 ? 'multiplient' : 'multiplie'} les revenus grâce aux projets collectifs et à un précieux réseau de contacts.` : ''
    }`,
    wealthTiming: `Les pics de consolidation financière surviennent pendant les cycles de Dasha ${deP(secondLord)}, ${deP(eleventhLord)} ou de Jupiter, amplifiés lorsque ce dernier transite par les maisons de l’argent.`,
    propertyIndication: `L’acquisition de biens immobiliers, de terres et d’un patrimoine durable est favorisée par le maître de la maison 4, ${leP(fourthLord)}, et par la force de Mars en ${ordinalFr(marsHouse)} maison.`,
  };
}

const HOUSE_BODY_FR: Record<number, string> = {
  1: 'la tête, la vitalité générale et la constitution physique',
  2: 'le visage, le cou, la gorge, les dents et l’œil droit',
  3: 'les bras, les épaules, l’audition et les voies respiratoires supérieures',
  4: 'la poitrine, le cœur, les poumons et l’équilibre émotionnel',
  5: 'l’estomac, le foie, la digestion et le système nerveux',
  6: 'les intestins, les reins et l’immunité générale',
  7: 'la région lombaire et les organes de l’appareil reproducteur',
  8: 'la vitalité profonde, la régénération cellulaire et la longévité',
  9: 'les hanches, les cuisses et la circulation artérielle',
  10: 'les genoux, les articulations, les os et la peau',
  11: 'les jambes, les chevilles et l’oreille gauche',
  12: 'les pieds, le système lymphatique, le sommeil et l’œil gauche',
};

export function generateHealthReadingFr(chart: KundliChart): HealthReading {
  const sixthLord = houseLord(chart, 6);
  const sixthLordHouse = planetHouse(chart, sixthLord as Planet);
  const planetsIn6 = planetsInHouse(chart, 6);
  const planetsIn8 = planetsInHouse(chart, 8);

  const vulnerable: string[] = [];
  if (planetsIn6.length > 0) {
    planetsIn6.forEach(pp => { vulnerable.push(`${cap(leP(pp))} en maison 6 — attention portée sur ${HOUSE_BODY_FR[6]}`); });
  }
  if (planetsIn8.length > 0) {
    planetsIn8.forEach(pp => { vulnerable.push(`${cap(leP(pp))} en maison 8 — vigilance nécessaire pour ${HOUSE_BODY_FR[8]}`); });
  }
  const ascLord = chart.houses[0].lord;
  const ascLordHouse = planetHouse(chart, ascLord as Planet);
  if (ascLordHouse === 6 || ascLordHouse === 8 || ascLordHouse === 12) {
    vulnerable.push(`${vulnerable.length > 0 ? 'le' : 'Le'} maître de l’Ascendant, ${leP(ascLord)}, en ${ordinalFr(ascLordHouse)} maison invite à adopter une hygiène de vie régulière pour préserver une vitalité élevée`);
  }

  return {
    summary: `Le maître de la maison 6, ${leP(sixthLord)}, en ${ordinalFr(sixthLordHouse)} maison indique que la santé physique se préserve grâce à l’équilibre des routines quotidiennes, à la modération dans les habitudes et à une alimentation adaptée à votre constitution naturelle.`,
    vulnerableAreas: vulnerable.length > 0 ? vulnerable.slice(0, 3).join(' ; ') : 'Aucun point de vulnérabilité sérieux n’apparaît — une prévention régulière garantit une excellente vigueur.',
    healthPeriods: `Les bilans préventifs et la régularité du repos prennent tout leur sens pendant les cycles ${deP(sixthLord)} ou des maîtres des maisons d’effort.`,
    preventiveMeasures: 'L’équilibre entre un repos réparateur, une activité physique douce, le contact avec la nature et la sérénité intérieure préserve une longévité pleinement vécue.',
  };
}

export function generateSpiritualReadingFr(chart: KundliChart): SpiritualReading {
  const ninth = chart.houses[8];
  const ninthLord = ninth.lord;
  const ninthSign = ninth.rashiName;
  const ninthLordHouse = planetHouse(chart, ninthLord as Planet);
  const ketuHouse = planetHouse(chart, 'Ketu');

  return {
    summary: `Le chemin spirituel et la quête d’un sens supérieur s’éclairent à travers la maison 9 en ${s(ninthSign)}, guidée par ${leP(ninthLord)} en ${ordinalFr(ninthLordHouse)} maison. La position de Ketu en ${ordinalFr(ketuHouse)} maison renforce l’intuition intérieure et la liberté vis-à-vis des attachements passagers.`,
    spiritualStrengths: 'Intégrité éthique, compassion spontanée, respect de la sagesse ancestrale et grande sensibilité intuitive.',
    meditationStyle: 'Des moments de retraite consciente, la contemplation dans la nature, la méditation silencieuse et des lectures méditatives apaisent et clarifient le mental.',
    karmaTheme: 'Le dessein principal de ce cycle de vie consiste à conjuguer avec sagesse les tâches pratiques du monde et un regard compatissant, libre en esprit.',
  };
}
