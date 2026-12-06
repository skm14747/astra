import type { LocalizedToolMap } from './index';

/** Draft copy (metropolitan French): counts as partial until listed in NATIVE_REVIEWED.fr. */
export const frTools: LocalizedToolMap = {
  kundli: {
    heading: 'Thème astral védique gratuit (Kundli)',
    faqs: [
      { question: 'Pourquoi mon signe védique diffère-t-il de mon horoscope ?', answer: "L'astrologie védique utilise le zodiaque sidéral, lié aux étoiles fixes ; l'horoscope occidental utilise le zodiaque tropical, lié à l'équinoxe. L'écart (l'ayanamsa) est d'environ 24°, donc la plupart des planètes tombent un signe plus tôt." },
      { question: 'Quelles informations faut-il ?', answer: "La date, l'heure exacte et le lieu de naissance. L'ascendant (lagna) change environ toutes les deux heures, l'heure est donc la donnée la plus sensible." },
      { question: "Et si je ne connais pas mon heure de naissance ?", answer: "Les signes des planètes et le nakshatra lunaire restent généralement justes ; l'ascendant, les maisons et les cartes divisionnaires sont alors approximatifs." },
    ],
  },
  compatibility: {
    title: 'Compatibilité amoureuse védique — Kundli Milan gratuit (36 gunas)',
    description: 'Calculez votre compatibilité védique (Kundli Milan) : 8 critères Ashtakoota sur 36 gunas, Nadi, Bhakoot et Mangal Dosha, à partir des deux dates de naissance.',
    heading: 'Compatibilité védique (Kundli Milan)',
    introHeading: "Qu'est-ce que le Kundli Milan ?",
    intro: [
      "Le Kundli Milan est la méthode indienne traditionnelle de compatibilité de couple. Il compare les deux Lunes en zodiaque sidéral selon huit critères (Ashtakoota) notés au total sur 36 points, appelés gunas.",
      "Ce n'est pas une synastrie occidentale : on ne compare pas les aspects entre les thèmes, mais le nakshatra et le signe lunaire de chacun. On vérifie aussi séparément le Mangal Dosha (Mars dans les maisons 1, 2, 4, 7, 8 ou 12).",
    ],
    faqs: [
      { question: 'Combien de points faut-il ?', answer: 'Sur 36, le minimum traditionnel est 18 ; de 24 à 32 est bon, au-delà de 32 excellent. Nadi et Mangal Dosha sont examinés à part.' },
      { question: 'Quels sont les huit critères ?', answer: 'Varna 1, Vashya 2, Tara 3, Yoni 4, Graha Maitri 5, Gana 6, Bhakoot 7 et Nadi 8 points.' },
      { question: "Est-ce la même chose qu'une synastrie ?", answer: "Non. La synastrie compare les aspects planétaires entre deux thèmes tropicaux ; le Kundli Milan note les Lunes sidérales des deux partenaires." },
    ],
  },
  'matrix/chart': {
    title: 'Matrice du Destin gratuite — Calcul par date de naissance',
    description: 'Calculez votre Matrice du Destin à partir de votre date de naissance : octogramme des 22 arcanes, queue karmique, ligne de l’amour et de l’argent. Gratuit, dans votre navigateur.',
    heading: 'Calcul de la Matrice du Destin',
    introHeading: "Qu'est-ce que la Matrice du Destin ?",
    intro: [
      "La Matrice du Destin est un système moderne, associé à Natalia Ladini (2006), qui réduit la date de naissance à des nombres de 1 à 22 et les place sur un octogramme lié aux 22 arcanes majeurs du tarot. Elle ne fait partie ni de l'astrologie védique ni de l'astrologie occidentale.",
      "Le jour, le mois et l'année donnent les points principaux ; leurs sommes produisent le reste : le centre, la queue karmique, les lignes de l'amour et de l'argent. Utilisez-la comme un outil de réflexion, pas comme un diagnostic.",
    ],
    faqs: [
      { question: 'Comment est-elle calculée ?', answer: "On additionne les chiffres du jour, du mois et de l'année jusqu'à obtenir des nombres entre 1 et 22. Ces points et leurs combinaisons forment l'octogramme." },
      { question: "Qu'est-ce que la queue karmique ?", answer: 'Trois points lus du centre vers l’extérieur, qui décrivent des schémas hérités et la leçon qu’ils tendent à répéter.' },
      { question: "Faut-il l'heure de naissance ?", answer: 'Non, la date suffit.' },
    ],
  },
  'matrix/health': {
    title: 'Carte santé de la Matrice du Destin — Chakras et énergie',
    description: 'Carte santé gratuite de la Matrice du Destin : nombres physiques, énergétiques et émotionnels des sept chakras à partir de votre date de naissance. Pour la réflexion uniquement.',
    heading: 'Carte santé de la Matrice du Destin',
    introHeading: 'Que montre la carte santé ?',
    intro: [
      "La carte santé relie les nombres de votre Matrice du Destin aux sept chakras, de Muladhara à Sahasrara, avec pour chacun un nombre physique, un nombre énergétique et un nombre émotionnel.",
      "Elle sert à réfléchir à l'équilibre entre ces niveaux. Ce n'est en aucun cas un avis médical : pour tout problème de santé, consultez un professionnel.",
    ],
    faqs: [
      { question: "Est-ce un avis médical ?", answer: "Non. C'est un outil de réflexion personnelle. Consultez un médecin pour toute question de santé." },
      { question: 'Comment les chakras sont-ils calculés ?', answer: 'Chaque chakra reçoit des nombres tirés des points de la matrice ; leur somme donne les totaux physique, énergétique et émotionnel.' },
      { question: "Faut-il l'heure de naissance ?", answer: 'Non, seulement la date.' },
    ],
  },
  dashas: {
    heading: 'Calcul des dashas — Vimshottari gratuit',
    faqs: [
      { question: "Qu'est-ce que le Vimshottari Dasha ?", answer: 'Un cycle de 120 ans où les neuf planètes gouvernent des périodes fixes : Ketu 7, Vénus 20, Soleil 6, Lune 10, Mars 7, Rahu 18, Jupiter 16, Saturne 19 et Mercure 17 ans.' },
      { question: 'Comment le premier dasha est-il déterminé ?', answer: 'Par le nakshatra de la Lune à la naissance : son maître ouvre la première période, et la part du nakshatra déjà parcourue par la Lune est déduite.' },
      { question: 'Pourquoi les dates varient-elles selon les sites ?', answer: "Un léger écart d'ayanamsa, d'heure de naissance ou de longueur d'année modifie le reste du premier dasha. Astra utilise Lahiri et l'année de 365,2425 jours par défaut." },
    ],
  },
};
