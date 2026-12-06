import type { Dignity } from '../types';

export const DIGNITY_TEXT_FR: Record<Dignity, { label: string; effect: string; modifier: string }> = {
  exalted: {
    label: 'Exaltation (Uccha)',
    effect: 'au sommet absolu de sa souveraineté, dispensant ses bienfaits les plus élevés avec une plénitude totale',
    modifier: 'Dignité suprême : la planète déploie ses significations avec noblesse, aisance et une éclatante fécondité.',
  },
  own: {
    label: 'En son domicile (Sva-kshetra)',
    effect: 'confortablement établie en son domaine, protégeant et soutenant durablement ses attributions naturelles',
    modifier: 'À l’image du maître en sa demeure : sereine, maîtresse de ses moyens et dispensatrice de fruits stables et durables.',
  },
  moolatrikona: {
    label: 'Moolatrikona',
    effect: 'en son sanctuaire d’activité, hautement fonctionnelle, productive et directrice',
    modifier: 'Lieu de rayonnement par excellence : un peu plus exigeant que le domicile mais garantissant une efficacité maximale.',
  },
  friendly: {
    label: 'Signe ami (Mitra Rashi)',
    effect: 'en terre hospitalière, accueillie avec bienveillance et libre d’exprimer ses dons en harmonie',
    modifier: 'Les fruits positifs se manifestent avec fluidité grâce au soutien naturel du maître du signe.',
  },
  neutral: {
    label: 'Signe neutre (Sama Rashi)',
    effect: 'en terrain mesuré, produisant des effets réguliers modulés par les aspects et maîtres conjoints',
    modifier: 'Ni favorisée ni entravée : le discernement et les autres configurations astrales déterminent l’aboutissement final.',
  },
  enemy: {
    label: 'Signe ennemi (Shatru Rashi)',
    effect: 'en terre hostile, faisant face à des résistances nécessitant persévérance et patience pour se réaliser',
    modifier: 'Comme œuvrer dans un milieu exigeant : les résultats sont acquis au prix d’efforts réfléchis et d’adaptation.',
  },
  debilitated: {
    label: 'Débilité (Neecha)',
    effect: 'au creux de sa vigueur extérieure, appelant un travail d’intériorisation et de transformation spirituelle',
    modifier: 'Épreuve karmique féconde : l’annulation de débilité (Neecha Bhanga) transmute souvent cette vulnérabilité en une force singulière.',
  },
};

export const RETRO_TEXT_FR = {
  label: 'Rétrograde (Vakri)',
  effect: 'Son rayonnement s’intériorise, intensifiant la réflexion sur soi et manifestant ses leçons par des voies profondes et non conventionnelles.',
  modifier: 'En astrologie védique, la rétrogradation confère un surcroît de force d’effort (Cheshta Bala) : ses effets touchent les racines profondes du karma.',
};

export const COMBUST_TEXT_FR = {
  label: 'Combustion (Asta)',
  effect: 'Sous le feu éclatant du Soleil, son rayonnement extérieur s’efface au profit d’une quête spirituelle et d’une fidélité à l’idéal.',
  modifier: 'Les qualités de la planète fusionnent avec la lumière solaire : l’expression égotique cède le pas à une vocation d’âme plus élevée.',
};

export const ASPECT_RECEIVED_FR: Record<string, string> = {
  Sun: 'L’aspect du Soleil confère autorité, clarté de vision, fierté légitime et exigence morale.',
  Moon: 'L’aspect de la Lune diffuse douceur bienveillante, sensibilité intuitive, réceptivité et tendresse.',
  Mars: 'L’aspect de Mars insuffle courage conquérant, détermination sans faille, vigueur motrice et tranchant.',
  Mercury: 'L’aspect de Mercure apporte vivacité d’esprit, discernement analytique, souplesse et éloquence.',
  Jupiter: 'L’aspect de Jupiter dispense bénédiction protectrice, haute sagesse, expansion heureuse et élévation spirituelle.',
  Venus: 'L’aspect de Vénus distille grâce esthétique, harmonie relationnelle, raffinement des sens et douceur de vivre.',
  Saturn: 'L’aspect de Saturne impose discipline réfléchie, maturation patiente, sens du devoir et endurance inébranlable.',
  Rahu: 'L’aspect de Rahu apporte audace novatrice, fascination pour l’inconnu, originalité et ambitions d’avant-garde.',
  Ketu: 'L’aspect de Ketu suscite détachement spirituel, clairvoyance intuitive et dépassement des contingences matérielles.',
};

export const HOUSE_AREA_MAP_FR = [
  'la vitalité, le soi et le rayonnement personnel',
  'la richesse patrimoniale, la parole et l’harmonie familiale',
  'la fratrie, le courage d’entreprendre et la communication',
  'le foyer, la mère, le bonheur intérieur et l’enracinement',
  'l’intelligence créative, la descendance et les mérites passés',
  'la santé, la victoire sur les obstacles et le service dévoué',
  'le mariage, les partenariats d’affaires et la vie à deux',
  'la longévité, les métamorphoses de l’âme et les sciences occultes',
  'la haute sagesse, le dharma, la foi et la providence',
  'la carrière, le statut public, l’autorité et l’accomplissement social',
  'les gains nobles, la réalisation des souhaits et le réseau d’alliances',
  'l’intériorité spirituelle, le détachement, la libération (Moksha) et les voyages lointains',
];

const FR_ORDINALS: Record<number, string> = {
  1: '1re', 2: '2e', 3: '3e', 4: '4e', 5: '5e', 6: '6e',
  7: '7e', 8: '8e', 9: '9e', 10: '10e', 11: '11e', 12: '12e',
};

export function ordinalFr(n: number): string { return FR_ORDINALS[n] || `${n}e`; }
export function houseAreaFr(h: number): string { return HOUSE_AREA_MAP_FR[h - 1] || ''; }

export const PLANET_NAME_FR: Record<string, string> = {
  Sun: 'Soleil', Moon: 'Lune', Mars: 'Mars', Mercury: 'Mercure',
  Jupiter: 'Jupiter', Venus: 'Vénus', Saturn: 'Saturne', Rahu: 'Rahu', Ketu: 'Ketu',
};

export function planetNameFr(p: string): string { return PLANET_NAME_FR[p] || p; }

type SignText = [positive: string, challenges: string, nature: string];

const SUN_FR: Record<string, SignText> = {
  Aries:    ['Leader né à la présence imposante, courageux et pionnier. Vitalité puissante et esprit d’indépendance.', 'Peut se montrer agressif, impatient ou autoritaire s’il ne se maîtrise pas.', 'Le Soleil est exalté ici : l’ego, l’ambition et l’autorité y atteignent leur pleine puissance.'],
  Taurus:   ['Déterminé, pragmatique et constant dans ses objectifs. Apprécie le confort matériel et possède une réelle sensibilité artistique.', 'Peut être têtu, possessif ou trop attaché à la sécurité.', 'Le Soleil dans le signe de Vénus donne le goût du luxe et de la beauté, avec un ego fiable et bien ancré.'],
  Gemini:   ['Intellectuellement polyvalent, excellent communicant, curieux et adaptable. Apprend vite et cultive des intérêts variés.', 'Peut disperser son énergie, manquer de concentration ou rester superficiel dans ses engagements.', 'Le Soleil dans le signe de Mercure exprime l’identité à travers l’intellect, la communication et les liens sociaux.'],
  Cancer:   ['Perceptif sur le plan émotionnel, attentionné, protecteur envers la famille. Intuition profonde et fort attachement aux racines.', 'Peut être lunatique, hypersensible ou trop dépendant de la sécurité affective.', 'Le Soleil dans le signe de la Lune donne une nature bienveillante, patriote et casanière, avec de puissants instincts parentaux.'],
  Leo:      ['Confiant, magnanime, doté d’une autorité naturelle. Expression créative et tempérament royal et généreux.', 'L’ego peut gonfler jusqu’à l’arrogance, l’entêtement ou un besoin constant de reconnaissance.', 'Le Soleil en son propre signe est très fort : l’identité est claire, la volonté solide et le leadership naturel.'],
  Virgo:    ['Analytique, tourné vers le service, soucieux de sa santé. Attention précise aux détails et approche méthodique.', 'Peut être trop critique, anxieux ou obsédé par les imperfections.', 'Le Soleil dans le signe de terre de Mercure donne un ego pratique et modeste qui trouve son sens dans le travail utile et le service.'],
  Libra:    ['Diplomate, équitable, d’une grande aisance sociale. Recherche l’harmonie dans les relations et apprécie la beauté.', 'Peut sacrifier son identité pour les autres, se montrer indécis ou fuir les conflits nécessaires.', 'Le Soleil est débilité ici : l’ego peine à s’affirmer, mais gagne en raffinement et en art du partenariat.'],
  Scorpio:  ['Intensément concentré, d’une perception profonde, résilient. Volonté puissante et grande capacité de transformation.', 'Peut être secret, dominateur, méfiant ou rancunier lorsqu’il est blessé.', 'Le Soleil dans le signe d’eau de Mars donne un ego pénétrant et investigateur, attiré par les savoirs cachés.'],
  Sagittarius: ['Optimiste, philosophe, épris de liberté. Solide boussole morale et amour des études supérieures.', 'Peut se montrer moralisateur, trop sûr de lui, maladroit ou agité.', 'Le Soleil dans le signe de feu de Jupiter donne un ego noble et dharmique, animé par la quête de vérité, les voyages et la sagesse.'],
  Capricorn: ['Discipliné, ambitieux, responsable. Ascension régulière vers l’autorité grâce à la patience et à l’endurance.', 'Peut être froid, trop sérieux, obsédé par le statut ou distant sur le plan affectif.', 'Le Soleil dans le signe de terre de Saturne donne un ego dévoué et autoritaire qui gagne le respect par un effort persévérant.'],
  Aquarius:  ['Humaniste, innovant, penseur indépendant. Visionnaire aux approches non conventionnelles.', 'Peut être détaché sur le plan affectif, rebelle sans cause ou excentrique.', 'Le Soleil dans le signe d’air de Saturne oriente l’ego vers le bien commun, la réforme et l’indépendance intellectuelle.'],
  Pisces:   ['Compatissant, intuitif, porté vers la spiritualité. Nature artiste et profondément empathique.', 'Peut manquer de limites, fuir la réalité ou sacrifier sa propre identité pour les autres.', 'Le Soleil dans le signe d’eau de Jupiter donne un ego altruiste et spirituel, doté de dons artistiques et de guérison.'],
};

const MOON_FR: Record<string, SignText> = {
  Aries:    ['Audacieux et spontané sur le plan émotionnel, prompt à agir selon ses sentiments. Esprit pionnier dans la vie affective.', 'Impulsivité émotionnelle, colère rapide, difficulté à faire preuve de patience.', 'La Lune dans le signe de Mars donne une nature émotionnelle ardente et tournée vers l’action : les sentiments s’expriment immédiatement et sans détour.'],
  Taurus:   ['Stable sur le plan émotionnel, patient, sensuel. Profonde appréciation de la beauté, du confort et de la sécurité matérielle.', 'Entêtement émotionnel, possessivité, résistance au changement.', 'La Lune est exaltée ici : la nature émotionnelle est à son apogée. Paix intérieure, sensibilité artistique et contentement matériel viennent naturellement.'],
  Gemini:   ['Adaptable sur le plan émotionnel, communicatif, intellectuellement curieux. Assimile ses ressentis en parlant et en apprenant.', 'Agitation émotionnelle, sentiments dispersés, difficulté à s’engager affectivement en profondeur.', 'La Lune dans le signe de Mercure donne un mental qui intellectualise les émotions : les sentiments sont analysés plutôt que simplement vécus.'],
  Cancer:   ['Profondément attentionné, intuitif, protecteur. Fort attachement au foyer, à la mère et à la sécurité affective.', 'Hypersensible, possessif, lunatique, sujet aux débordements émotionnels.', 'La Lune en son propre signe est très forte : intelligence émotionnelle, instinct maternel et sensibilité psychique sont exacerbés.'],
  Leo:      ['Généreux sur le plan émotionnel, chaleureux, fier. A besoin de se sentir unique et apprécié.', 'Drames émotionnels, besoin d’attention, orgueil blessé en l’absence de reconnaissance.', 'La Lune dans le signe du Soleil donne une nature émotionnelle digne et chaleureuse, avide d’expression créative et d’admiration.'],
  Virgo:    ['Analytique sur le plan émotionnel, tourné vers le service, soucieux de sa santé. Trouve du réconfort dans l’ordre et l’utilité.', 'Anxiété émotionnelle, autocritique, inquiétude face aux imperfections.', 'La Lune dans le signe de terre de Mercure donne une nature émotionnelle nerveuse et minutieuse, qui cherche la sécurité dans la compétence.'],
  Libra:    ['Équilibré sur le plan émotionnel, tourné vers la relation, d’un grand raffinement esthétique. A besoin d’harmonie et de partenariat.', 'Indécision émotionnelle, humeur dépendante des autres, évitement des conflits.', 'La Lune dans le signe de Vénus donne une nature émotionnelle gracieuse et sociable, qui s’épanouit dans le partenariat et la beauté.'],
  Scorpio:  ['Intense sur le plan émotionnel, d’une perception profonde, transformateur. Puissante résilience affective.', 'Turbulences émotionnelles, jalousie, tendance à la rancune, peur de la vulnérabilité.', 'La Lune est débilitée ici : les émotions sont profondes et parfois tumultueuses. Une grande force psychologique naît de la confrontation avec ses propres ombres.'],
  Sagittarius: ['Optimiste sur le plan émotionnel, aventurier, porté vers la philosophie. Trouve du réconfort dans le sens et la liberté.', 'Agitation émotionnelle, évitement des émotions lourdes, tendance à trop promettre.', 'La Lune dans le signe de feu de Jupiter donne une nature émotionnelle enthousiaste et éprise de liberté, qui cherche un sens à chaque expérience.'],
  Capricorn: ['Réservé sur le plan émotionnel, discipliné, d’une maturité précoce. Sens profond du devoir et des responsabilités.', 'Froideur émotionnelle, difficulté à montrer sa vulnérabilité, tendance à refouler ses sentiments.', 'La Lune dans le signe de Saturne donne une nature émotionnelle sérieuse et structurée : la maturité affective arrive tôt, mais la chaleur se développe lentement.'],
  Aquarius:  ['Indépendant sur le plan émotionnel, humaniste, tourné vers l’intellect. Trouve du réconfort dans l’amitié et les causes collectives.', 'Détachement émotionnel, difficulté avec l’intimité, tendance à rationaliser ses sentiments.', 'La Lune dans le signe d’air de Saturne donne une nature émotionnelle progressiste et tournée vers le groupe, qui privilégie la liberté à la dépendance affective.'],
  Pisces:   ['Compatissant sur le plan émotionnel, intuitif, d’une grande sensibilité spirituelle. Empathie profonde et sens artistique.', 'Absorbe la douleur d’autrui, tendance à la fuite, difficulté à poser des limites.', 'La Lune dans le signe d’eau de Jupiter donne une nature émotionnelle profondément compatissante et mystique, dotée de puissants dons psychiques et artistiques.'],
};

const MARS_FR: Record<string, SignText> = {
  Aries:    ['Très énergique, courageux, combatif. Excellent esprit d’initiative et grande vitalité physique.', 'Agressivité, impatience, imprudence, propension aux accidents.', 'Mars en son propre signe est très fort : énergie brute, courage et prouesses physiques sont à leur apogée.'],
  Taurus:   ['Énergie persévérante, action concrète, grande endurance. Détermination dans l’acquisition de ressources matérielles.', 'Entêtement dans les conflits, agressivité possessive, lent à pardonner.', 'Mars dans le signe de terre de Vénus canalise l’agressivité vers l’acquisition matérielle, les questions immobilières et l’effort soutenu.'],
  Gemini:   ['Esprit vif dans les débats, polyvalent dans l’action, habile communicant. Énergie exprimée à travers les mots et les idées.', 'Goût de la polémique, énergie dispersée, agressivité nerveuse.', 'Mars dans le signe de Mercure donne une parole acérée, un talent pour l’écriture et une combativité intellectuelle.'],
  Cancer:   ['Protecteur de la famille, action guidée par les émotions, forte énergie domestique.', 'Agressivité passive, instabilité émotionnelle, conflits au sein du foyer.', 'Mars est débilité ici : l’énergie devient émotionnellement réactive. La protection de la famille est farouche, mais la colère peut se déplacer.'],
  Leo:      ['Action pleine d’autorité, courage fier, leadership dans la compétition. Grandes ambitions.', 'Agressivité dictée par l’ego, comportement dominateur, conflits théâtraux.', 'Mars dans le signe du Soleil donne un courage audacieux et digne, ainsi qu’une autorité naturelle dans les situations de compétition.'],
  Virgo:    ['Action précise et méthodique. Habile dans le travail technique, la chirurgie et les opérations minutieuses.', 'Énergie nerveuse, agressivité critique, anxiété face à une exécution imparfaite.', 'Mars dans le signe de terre de Mercure donne une énergie méticuleuse, propice à l’ingénierie, à la médecine et à l’artisanat.'],
  Libra:    ['Action diplomatique, approche stratégique du conflit. Concilie affirmation de soi et équité.', 'Passivité face aux conflits, difficulté à exprimer ses besoins, tendance à trop concéder.', 'Mars dans le signe de Vénus canalise l’énergie vers les partenariats, les négociations et les activités esthétiques.'],
  Scorpio:  ['Intensément puissant, stratège, d’une profonde résilience. Concentration exceptionnelle et énergie d’investigation.', 'Vindicatif, obsessionnel, destructeur lorsqu’il est provoqué.', 'Mars en son propre signe (Scorpion) offre les plus grandes réserves de volonté, de pensée stratégique et d’énergie transformatrice.'],
  Sagittarius: ['Énergie aventureuse, action juste, amour de la liberté physique et des voyages.', 'Enthousiasme imprudent, agressivité moralisatrice, tendance à se surmener.', 'Mars dans le signe de feu de Jupiter donne une quête énergique de la vérité, de l’éthique, de l’aventure en plein air et du savoir supérieur.'],
  Capricorn: ['Énergie disciplinée, action calculée, endurance remarquable. Stratège de l’ascension.', 'Ambition impitoyable, agressivité froide, tendance à travailler jusqu’à l’épuisement.', 'Mars est exalté ici : l’énergie est organisée, patiente et efficace au plus haut point. Le guerrier devient général.'],
  Aquarius:  ['Action progressiste, élan humaniste, méthodes non conventionnelles.', 'Rebelle sans plan, accès d’énergie erratiques, agressivité détachée.', 'Mars dans le signe d’air de Saturne oriente l’énergie vers les causes sociales, la technologie et la réforme.'],
  Pisces:   ['Action compatissante, énergie spirituelle, élan créatif.', 'Énergie diffuse, manque d’affirmation, tendance à fuir sous la pression.', 'Mars dans le signe d’eau de Jupiter oriente l’énergie vers la quête spirituelle, l’imagination et la guérison.'],
};

const MERCURY_FR: Record<string, SignText> = {
  Aries:    ['Pensée rapide, intellect acéré, communication décisive. Apprend vite.', 'Conclusions hâtives, parole agressive, impatience envers les esprits plus lents.', 'Mercure dans le signe de Mars donne un esprit rapide, direct et compétitif, vif dans le débat et tranchant dans l’analyse.'],
  Taurus:   ['Intellect pratique, pensée méthodique, bon sens des affaires financières. Communication posée.', 'Lent à faire évoluer ses idées, entêtement mental, difficulté avec la pensée abstraite.', 'Mercure dans le signe de Vénus donne un esprit concret et sensoriel, propice à la finance, à l’appréciation artistique et à l’apprentissage pratique.'],
  Gemini:   ['Communicant brillant, intellect polyvalent, esprit exceptionnel. Talents et centres d’intérêt multiples.', 'Agitation mentale, superficialité, difficulté à terminer ce qui est commencé.', 'Mercure en son propre signe est très fort : l’intellect est au sommet de sa vivacité, de sa polyvalence et de sa force de communication.'],
  Cancer:   ['Pensée intuitive, intelligence émotionnelle, excellente mémoire. Beau talent de conteur.', 'Raisonnement biaisé par les émotions, difficulté à rester objectif, ruminations.', 'Mercure dans le signe de la Lune donne un esprit teinté d’émotions : la pensée est intuitive, bienveillante et tournée vers la mémoire.'],
  Leo:      ['Expression assurée, parole d’autorité, intellect créatif. Don pour la présentation théâtrale.', 'Opinions arrêtées, arrogance intellectuelle, réticence à accepter les idées d’autrui.', 'Mercure dans le signe du Soleil donne une communication audacieuse et créative, propice aux discours de leader, à l’enseignement et à la scène.'],
  Virgo:    ['Exceptionnellement analytique, précis, méthodique. Maître du détail, de la logique et de la résolution concrète des problèmes.', 'Suranalyse, critique excessive, anxiété face à l’imperfection.', 'Mercure est exalté ici : l’intellect atteint le sommet de la précision, du discernement et de la puissance analytique.'],
  Libra:    ['Communication diplomatique, jugement équilibré, intellect esthétique. Bon négociateur.', 'Pensée indécise, tendance à voir trop de points de vue, évitement des positions tranchées.', 'Mercure dans le signe d’air de Vénus donne un intellect harmonieux et équitable, propice au droit, à la diplomatie et aux arts.'],
  Scorpio:  ['Esprit pénétrant, aptitude à la recherche, finesse psychologique. Excellent enquêteur.', 'Pensée soupçonneuse, communication secrète, tendance à manipuler par les mots.', 'Mercure dans le signe d’eau de Mars donne un intellect profond et fouilleur, propice à la recherche, à la psychologie et aux enquêtes.'],
  Sagittarius: ['Pensée philosophique, vision d’ensemble, communication enthousiaste.', 'Exagération, négligence des détails, tendance à faire la morale.', 'Mercure dans le signe de feu de Jupiter donne un esprit large et optimiste, propice à l’enseignement, à l’édition et à la communication interculturelle.'],
  Capricorn: ['Pensée structurée, intelligence pratique, sens des affaires. Communication sérieuse.', 'Pensée pessimiste, rigidité mentale, raisonnement trop prudent.', 'Mercure dans le signe de Saturne donne un esprit discipliné et organisé, propice au management, à l’administration et à l’apprentissage structuré.'],
  Aquarius:  ['Pensée innovante, idées originales, esprit scientifique. Communication progressiste.', 'Idées excentriques, entêtement sur des vues non conventionnelles, détachement mental.', 'Mercure dans le signe d’air de Saturne donne un esprit futuriste et inventif, propice à la technologie, aux sciences et à la théorie sociale.'],
  Pisces:   ['Pensée imaginative, expression poétique, compréhension intuitive.', 'Logique floue, difficulté avec les détails concrets, confusion entre réalité et imaginaire.', 'Mercure est débilité ici : le mental rationnel est teinté d’imagination. Le génie s’exprime dans les domaines créatifs et spirituels plutôt que dans l’analyse linéaire.'],
};

const JUPITER_FR: Record<string, SignText> = {
  Aries:    ['Sagesse audacieuse, éthique pionnière, enseignant né. Foi optimiste en l’action.', 'Croyances dogmatiques, excès de confiance dans ses positions morales, zèle excessif.', 'Jupiter dans le signe de feu de Mars donne une sagesse dynamique et tournée vers l’action : le guru qui montre l’exemple.'],
  Taurus:   ['Sagesse ancrée, prospérité matérielle, nature généreuse. Valorise la stabilité et la croissance.', 'Attachement au confort matériel, complaisance spirituelle, avidité déguisée en abondance.', 'Jupiter dans le signe de terre de Vénus apporte prospérité, mécénat artistique et amour de la bonne chère, de la musique et du confort.'],
  Gemini:   ['Intellectuellement expansif, savoir polyvalent, excellent enseignant et écrivain.', 'Sagesse dispersée, philosophie superficielle, trop d’intérêts sans profondeur.', 'Jupiter dans le signe de Mercure donne une grande étendue de connaissances, un talent de communication et des recherches intellectuelles variées.'],
  Cancer:   ['Profondément compatissant, sage sur le plan émotionnel, enseignant bienveillant. Foi solide et protection.', 'Sentimentalisme qui obscurcit le jugement, surprotection, attachement émotionnel aux croyances.', 'Jupiter est exalté ici : la sagesse est à son sommet, nourrie par une compassion profonde, l’intuition et une bienveillance inconditionnelle.'],
  Leo:      ['Sagesse royale, leadership généreux, enseignant inspirant. Autorité naturelle dans les questions spirituelles.', 'Orgueil spirituel, besoin de reconnaissance dans l’enseignement, ego dans la sagesse.', 'Jupiter dans le signe du Soleil donne une sagesse grandiose et digne : le roi-philosophe qui guide par l’exemple et la générosité.'],
  Virgo:    ['Sagesse pratique, éthique tournée vers le service, approche analytique de la philosophie.', 'Trop critique envers les croyances, voit l’arbre mais pas la forêt, anxiété spirituelle.', 'Jupiter dans le signe de terre de Mercure donne une approche minutieuse et serviable de la sagesse, propice à la médecine, à l’enseignement et à la guérison.'],
  Libra:    ['Sagesse équitable, éthique diplomatique, goût pour la beauté et l’harmonie.', 'Relativisme moral, difficulté à prendre des positions éthiques fermes, compromis excessifs dans ses convictions.', 'Jupiter dans le signe d’air de Vénus donne une sagesse qui s’exprime à travers le partenariat, la justice, l’art et l’harmonie sociale.'],
  Scorpio:  ['Sagesse profonde, vision transformatrice, compréhension spirituelle intime.', 'Intensité dogmatique, usage du savoir pour contrôler, attrait pour les extrêmes occultes.', 'Jupiter dans le signe d’eau de Mars donne une sagesse profonde et pénétrante : intérêt pour le tantra, la psychologie, les sciences occultes et la transformation.'],
  Sagittarius: ['Très optimiste, profondément philosophe, guru naturel. Amour des voyages, du savoir et du dharma.', 'Expansion excessive, foi aveugle, tendance à promettre plus qu’il n’est possible de tenir.', 'Jupiter en son propre signe est très fort : sagesse, foi, fortune et études supérieures s’épanouissent naturellement.'],
  Capricorn: ['Philosophie pratique, éthique disciplinée, sagesse acquise à travers les épreuves.', 'Vision pessimiste du monde, bénédictions retardées, austérité dans les questions spirituelles.', 'Jupiter est débilité ici : la sagesse naît de la difficulté et d’une reconnaissance tardive. La patience finit par apporter une compréhension profonde.'],
  Aquarius:  ['Sagesse humaniste, éthique progressiste, approche innovante de la spiritualité.', 'Détachement de la foi personnelle, spiritualité trop intellectualisée, croyances excentriques.', 'Jupiter dans le signe d’air de Saturne donne une sagesse universelle et réformatrice, propice à la justice sociale, aux sciences et au bien commun.'],
  Pisces:   ['Profondément spirituel, compatissant, d’une sagesse intuitive. Mystique et guérisseur né.', 'Fuite spirituelle, crédulité, dissolution des limites dans la foi.', 'Jupiter en son propre signe (Poissons) donne la plus haute sagesse spirituelle : compassion, intuition et dévotion coulent sans effort.'],
};

const VENUS_FR: Record<string, SignText> = {
  Aries:    ['Amour passionné, romance audacieuse, expression directe de l’affection. Spontanéité dans les plaisirs.', 'Impulsivité en amour, passions éphémères, conflits dans les relations.', 'Vénus dans le signe de Mars donne un amour passionné et direct : l’attirance est immédiate et la conquête audacieuse.'],
  Taurus:   ['Profondément sensuel, fidèle en amour, amateur de beauté et de luxe. Affection constante.', 'Possessivité en amour, tendances matérialistes, résistance au changement dans la relation.', 'Vénus en son propre signe est très forte : l’amour, la beauté, le luxe et les plaisirs des sens sont pleinement savourés et exprimés.'],
  Gemini:   ['Charmant, plein d’esprit, socialement polyvalent en amour. Apprécie la complicité intellectuelle dans le couple.', 'Inconstance amoureuse, attirances superficielles, difficulté avec la profondeur émotionnelle.', 'Vénus dans le signe de Mercure donne un style amoureux léger et communicatif : l’attirance passe par les mots, l’humour et la stimulation intellectuelle.'],
  Cancer:   ['Amour protecteur, dévotion émotionnelle, bonheur domestique. Partenaire attentionné et protecteur.', 'Possessivité dans la relation, manipulation émotionnelle, confusion entre rôle maternel et rôle de partenaire.', 'Vénus dans le signe de la Lune donne une nature amoureuse profondément attentionnée et tournée vers le foyer : la romance est liée à la sécurité affective et à la famille.'],
  Leo:      ['Grande romance, amour généreux, affection théâtrale. Aime être adoré et gâter l’être aimé.', 'Orgueil en amour, jalousie, besoin d’admiration dans la relation.', 'Vénus dans le signe du Soleil donne une nature amoureuse royale et généreuse : la romance est théâtrale, chaleureuse et plus grande que nature.'],
  Virgo:    ['Amour dévoué et pragmatique. Exprime son affection par le service et l’attention aux besoins du partenaire.', 'Critique envers le partenaire, peu romantique, difficulté à exprimer spontanément son affection.', 'Vénus est débilitée ici : l’amour s’exprime par le service concret plutôt que par les gestes romantiques. L’affection grandit lentement mais reste profondément loyale.'],
  Libra:    ['Amour harmonieux, fort élan vers le partenariat, sens esthétique raffiné. Charme naturel.', 'Dépendance excessive à la relation, identité diluée dans le couple, élégance superficielle.', 'Vénus en son propre signe (Balance) est très forte : l’amour, la beauté, l’art et le partenariat s’expriment avec grâce et équilibre.'],
  Scorpio:  ['Profondément passionné, d’un magnétisme irrésistible, amour transformateur. Dévotion du tout ou rien.', 'Jalousie, attachement obsessionnel, luttes de pouvoir dans la relation.', 'Vénus dans le signe d’eau de Mars donne une nature amoureuse intense et profondément passionnée : l’attirance est magnétique et dévorante.'],
  Sagittarius: ['Amour aventureux, connexion philosophique, liberté dans la relation.', 'Difficulté à s’engager, attrait pour l’exotique plutôt que le familier, agitation en amour.', 'Vénus dans le signe de feu de Jupiter donne une nature romantique expansive et éprise de liberté : l’amour et le voyage s’entremêlent.'],
  Capricorn: ['Amour mûr, partenariat fidèle, romance pragmatique. Valorise l’engagement à long terme.', 'Froideur émotionnelle en amour, relations guidées par le statut, épanouissement amoureux tardif.', 'Vénus dans le signe de Saturne donne une nature amoureuse sérieuse et durable : la romance peut commencer tard, mais elle s’approfondit avec le temps.'],
  Aquarius:  ['Amour non conventionnel, romance fondée sur l’amitié, valeurs progressistes dans le couple.', 'Détachement émotionnel, difficulté avec l’intimité, imprévisibilité en amour.', 'Vénus dans le signe d’air de Saturne donne une nature amoureuse moderne et indépendante : l’amitié et la complicité intellectuelle précèdent la romance.'],
  Pisces:   ['Profondément romantique, amour spirituellement relié, dévotion désintéressée. Expression artistique et créative.', 'Attentes irréalistes, sacrifice de soi en amour, difficulté à poser des limites dans la relation.', 'Vénus est exaltée ici : l’amour atteint sa plus haute expression, inconditionnel, spirituel et profondément compatissant.'],
};

const SATURN_FR: Record<string, SignText> = {
  Aries:    ['Action disciplinée, initiative structurée, courage durement acquis.', 'Frustration face à la lenteur des progrès, colère née des restrictions, maux de tête chroniques ou problèmes dentaires.', 'Saturne dans le signe de Mars crée une tension entre patience et urgence : les leçons viennent en apprenant à agir avec discipline.'],
  Taurus:   ['Accumulation patiente, discipline financière, savoir-faire pratique durable.', 'Insécurité matérielle, peur de la pauvreté, lenteur de la croissance financière.', 'Saturne dans le signe de terre de Vénus donne une croissance matérielle lente mais sûre : la sécurité financière s’obtient par un effort persévérant.'],
  Gemini:   ['Pensée structurée, communication disciplinée, réel talent pour l’écriture sérieuse.', 'Blocages de communication, difficultés d’apprentissage dans la jeunesse, lourdeur mentale.', 'Saturne dans le signe de Mercure donne un esprit prudent et méthodique, propice à la recherche, à la rédaction technique et aux études approfondies.'],
  Cancer:   ['Maturité émotionnelle, vie de famille responsable, dévouement envers la mère et le foyer.', 'Refoulement émotionnel, enfance difficile, bonheur domestique tardif.', 'Saturne dans le signe de la Lune impose une retenue émotionnelle : les débuts de la vie peuvent être durs, mais une grande profondeur affective se développe avec le temps.'],
  Leo:      ['Autorité méritée, leadership discipliné, approche humble du pouvoir.', 'Ego frustré, reconnaissance tardive, conflits avec les figures d’autorité.', 'Saturne dans le signe du Soleil crée une tension entre ambition et humilité : l’autorité vient tard mais elle est bien méritée.'],
  Virgo:    ['Éthique de travail méticuleuse, approche systématique, expertise acquise par la pratique.', 'Anxiété, soucis de santé chroniques, perfectionnisme paralysant.', 'Saturne dans le signe de terre de Mercure donne une discipline exceptionnelle dans le travail minutieux : la maîtrise s’acquiert par la répétition et la patience.'],
  Libra:    ['Jugement équitable, autorité équilibrée, relations justes. Excellent dans le droit et la gouvernance.', 'Mariage tardif, obligations relationnelles, difficulté à dire non.', 'Saturne est exalté ici : discipline, justice et autorité équilibrée sont à leur apogée. Juge et administrateur né.'],
  Scorpio:  ['Endurance profonde, résilience psychologique, discipline transformatrice.', 'Peur de la perte, besoin de contrôle, problèmes de santé chroniques et cachés.', 'Saturne dans le signe d’eau de Mars donne une résilience remarquable forgée dans l’épreuve : la transformation passe par la patience et l’endurance.'],
  Sagittarius: ['Philosophie disciplinée, enseignement structuré, quête patiente de la sagesse.', 'Rigidité dogmatique, voyages restreints, désillusion envers les gurus.', 'Saturne dans le signe de feu de Jupiter donne une sagesse acquise à travers les épreuves : le philosophe qui a traversé la difficulté.'],
  Capricorn: ['Discipline maximale, autorité naturelle, réussite ambitieuse. Éthique de travail exceptionnelle.', 'Bourreau de travail, froideur, solitude au sommet, sérieux excessif.', 'Saturne en son propre signe est très fort : autorité professionnelle, pouvoir d’organisation et réussite durable s’expriment pleinement.'],
  Aquarius:  ['Discipline humaniste, méthode scientifique, service du collectif.', 'Isolement émotionnel, rigidité excentrique, difficulté dans les liens personnels.', 'Saturne en son propre signe (Verseau) donne un service discipliné des causes collectives : le réformateur et l’architecte social.'],
  Pisces:   ['Discipline spirituelle, service compatissant, acceptation de la souffrance.', 'Anxiété spirituelle, peur de la dissolution, problèmes chroniques aux pieds ou au système lymphatique.', 'Saturne dans le signe d’eau de Jupiter donne une discipline spirituelle forgée dans la souffrance : le moine ou le guérisseur qui sert par le sacrifice de soi.'],
};

const RAHU_FR: Record<string, SignText> = {
  Aries:    ['Élan ambitieux, quête intrépide d’identité, pionnier dans des domaines non conventionnels.', 'Ambition téméraire, confusion identitaire, propension aux accidents.', 'Rahu dans le signe de Mars amplifie l’ambition conquérante : un élan considérable pour être le premier et se démarquer, souvent par des voies non conventionnelles.'],
  Taurus:   ['Magnétisme matériel, accumulation de luxe, sources de richesse non conventionnelles.', 'Matérialisme obsessionnel, consommation toxique, troubles de la parole.', 'Rahu est fort ici : le désir de confort, de bonne chère, de richesse et de beauté est amplifié. Peut apporter des gains matériels soudains.'],
  Gemini:   ['Communication brillante, intellect non conventionnel, maîtrise de la technologie et des médias.', 'Parole trompeuse, surcharge d’informations, troubles nerveux.', 'Rahu dans le signe de Mercure amplifie la communication : médias, technologie, langues étrangères et apprentissages non conventionnels prospèrent.'],
  Cancer:   ['Vie domestique non conventionnelle, intérêt pour les cultures étrangères, intensité émotionnelle.', 'Manipulation émotionnelle, vie de foyer perturbée, relation difficile avec la mère.', 'Rahu dans le signe de la Lune trouble la paix émotionnelle mais apporte des expériences domestiques et culturelles fascinantes et hors du commun.'],
  Leo:      ['Présence publique puissante, autorité non conventionnelle, charisme magnétique.', 'Ego surdimensionné, tromperie dans l’exercice du pouvoir, prétentions frauduleuses à l’autorité.', 'Rahu dans le signe du Soleil amplifie le désir de reconnaissance : peut apporter une célébrité soudaine, un pouvoir politique ou une grande notoriété.'],
  Virgo:    ['Maîtrise analytique, guérison non conventionnelle, innovation technique.', 'Anxiété liée à la santé, analyse obsessionnelle, service trompeur.', 'Rahu dans le signe de terre de Mercure donne une capacité d’analyse obsessionnelle, propice à la technologie, aux médecines alternatives et à la recherche minutieuse.'],
  Libra:    ['Charme magnétique, partenariats non conventionnels, habileté diplomatique dans un contexte étranger.', 'Illusions dans les relations, partenariats trompeurs, difficulté à poser des limites.', 'Rahu dans le signe de Vénus amplifie le désir de relation et de beauté : les partenariats étrangers ou non conventionnels sont probables.'],
  Scorpio:  ['Maîtrise de l’occulte, grande aptitude à la recherche, ambition transformatrice.', 'Comportements obsessionnels, dangers cachés, manipulation du pouvoir.', 'Rahu dans le signe d’eau de Mars donne un désir intense de connaissances cachées : pratiques tantriques, recherche et activités souterraines.'],
  Sagittarius: ['Sagesse non conventionnelle, enseignement venu de l’étranger, philosophie innovante.', 'Tromperie dans les milieux religieux ou universitaires, problèmes avec les gurus, croyances exagérées.', 'Rahu dans le signe de Jupiter amplifie la quête de sens : voyages à l’étranger, études non conventionnelles et philosophie qui repousse les frontières.'],
  Capricorn: ['Réussite ambitieuse, carrière non conventionnelle, ascension soudaine du statut.', 'Ambition peu éthique, tromperies professionnelles, activités dans des zones moralement grises.', 'Rahu dans le signe de Saturne amplifie l’ambition professionnelle : peut apporter une ascension soudaine et spectaculaire du statut.'],
  Aquarius:  ['Réforme innovante, maîtrise technologique, ambition humaniste.', 'Extrémisme excentrique, manipulation de groupes, déconnexion de la réalité.', 'Rahu dans le signe d’air de Saturne amplifie le désir d’innovation : excellent pour la technologie, les sciences et la réforme sociale.'],
  Pisces:   ['Magnétisme spirituel, guérison non conventionnelle, expériences psychiques.', 'Illusions spirituelles, fuite à travers les substances, dissolution des limites.', 'Rahu dans le signe d’eau de Jupiter amplifie le désir spirituel : expériences psychiques, traditions spirituelles étrangères et quêtes mystiques.'],
};

const KETU_FR: Record<string, SignText> = {
  Aries:    ['Courage spirituel, détachement des combats de l’ego, énergie guerrière issue des vies passées.', 'Confusion identitaire, action sans direction, déconnexion de la vitalité physique.', 'Ketu dans le signe de Mars apporte une maîtrise du courage acquise dans les vies passées : l’âme a déjà combattu et cherche désormais le combat spirituel.'],
  Taurus:   ['Détachement de la sécurité matérielle, simplicité spirituelle, abondance des vies passées.', 'Instabilité financière, déconnexion du confort physique, troubles de la parole.', 'Ketu dans le signe de Vénus signifie que l’âme a déjà connu la richesse matérielle : le détachement envers les possessions vient naturellement.'],
  Gemini:   ['Savoir intuitif, maîtrise de la communication issue des vies passées, détachement de la suranalyse.', 'Difficultés de communication, pensée dispersée, difficultés dans l’éducation formelle.', 'Ketu dans le signe de Mercure signifie une maîtrise intellectuelle acquise dans les vies passées : l’apprentissage formel semble superflu, l’intuition remplace l’analyse.'],
  Cancer:   ['Détachement spirituel envers les dépendances affectives, karma maternel issu des vies passées.', 'Engourdissement émotionnel, difficulté à se lier à la mère, sentiment de déracinement.', 'Ketu dans le signe de la Lune signifie que l’âme a déjà vécu des liens affectifs profonds : elle cherche désormais à se détacher du besoin émotionnel.'],
  Leo:      ['Humilité, détachement envers la célébrité et l’autorité, leadership spirituel.', 'Faible estime de soi, déconnexion de l’expression créative, difficulté avec l’autorité.', 'Ketu dans le signe du Soleil signifie une royauté ou une autorité dans les vies passées : l’âme pratique désormais l’humilité et le pouvoir spirituel.'],
  Virgo:    ['Guérison intuitive, détachement du perfectionnisme, maîtrise du service issue des vies passées.', 'Négligence de la santé, difficulté avec les détails pratiques, désorganisation.', 'Ketu dans le signe de terre de Mercure signifie une maîtrise du service et de l’analyse acquise dans les vies passées : l’âme recherche désormais une compréhension spirituelle plus vaste.'],
  Libra:    ['Détachement envers les relations, indépendance spirituelle, karma de partenariat issu des vies passées.', 'Difficultés dans le mariage, détachement envers les conventions sociales, isolement.', 'Ketu dans le signe de Vénus signifie une maîtrise des relations acquise dans les vies passées : l’âme cherche désormais son identité au-delà du couple.'],
  Scorpio:  ['Profonde clairvoyance spirituelle, maîtrise de l’occulte, détachement envers les jeux de pouvoir.', 'Problèmes psychologiques cachés, difficulté à faire confiance, traumatismes des vies passées.', 'Ketu est fort ici : connaissance mystique profonde, intuition occulte et pouvoir spirituel transformateur viennent naturellement.'],
  Sagittarius: ['Sagesse spirituelle, détachement envers le dogme, énergie de guru issue des vies passées.', 'Déconnexion des études supérieures, crises de foi, sentiment d’absence de but.', 'Ketu dans le signe de Jupiter signifie une maîtrise philosophique acquise dans les vies passées : l’âme a déjà été enseignante et cherche désormais l’expérience directe.'],
  Capricorn: ['Détachement envers l’ambition professionnelle, autorité spirituelle, accomplissements des vies passées.', 'Instabilité professionnelle, difficulté avec les structures, autorité contestée.', 'Ketu dans le signe de Saturne signifie une maîtrise professionnelle acquise dans les vies passées : l’ambition matérielle cède la place à l’autorité spirituelle.'],
  Aquarius:  ['Innovation spirituelle, détachement envers les groupes, œuvre humaniste des vies passées.', 'Isolement social, déconnexion des causes collectives, retrait excentrique.', 'Ketu dans le signe d’air de Saturne signifie un service collectif accompli dans les vies passées : l’âme recherche désormais sa libération spirituelle individuelle.'],
  Pisces:   ['Accomplissement spirituel profond, sagesse intuitive, orientation naturelle vers le Moksha.', 'Fuite de la réalité, dissolution des capacités pratiques, déconnexion du monde concret.', 'Ketu dans le signe d’eau de Jupiter donne le plus haut accomplissement spirituel : l’âme gravite naturellement vers la libération, la méditation et la transcendance.'],
};

export const ALL_PLANETS_FR: Record<string, Record<string, SignText>> = {
  Sun: SUN_FR, Moon: MOON_FR, Mars: MARS_FR, Mercury: MERCURY_FR,
  Jupiter: JUPITER_FR, Venus: VENUS_FR, Saturn: SATURN_FR, Rahu: RAHU_FR, Ketu: KETU_FR,
};

export const SIGN_NAME_FR: Record<string, string> = {
  Aries: 'Bélier', Taurus: 'Taureau', Gemini: 'Gémeaux', Cancer: 'Cancer',
  Leo: 'Lion', Virgo: 'Vierge', Libra: 'Balance', Scorpio: 'Scorpion',
  Sagittarius: 'Sagittaire', Capricorn: 'Capricorne', Aquarius: 'Verseau', Pisces: 'Poissons',
};
