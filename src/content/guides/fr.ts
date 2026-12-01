/** French (metropolitan) — thème astral / horoscope; avoid Quebec-only idioms. */
export const frGuides: Record<string, string[]> = {
  'seo.kundli.text': [
    'Le kundli (thème astral védique) est la carte sidérale des neuf grahas à la naissance — pas l’horoscope du jour. Pour la carrière, regardez la maison 10, son maître, les planètes qui s’y trouvent, et si leurs périodes Vimshottari tombent en âge actif. Une 10e forte sans dasha reste un potentiel ; une 10e modeste sur une longue période devient souvent le récit public de la vie.',
    'Lisez d’abord le lagna et la Lune pour le tempérament, puis la 10e et le Dasamsa (D10) pour le travail que les autres peuvent nommer. Maisons en signes entiers et ayanamsa Lahiri sont les défauts — la même pile que la page Méthodologie. Un horaire de naissance exact compte : quelques minutes déplacent d’abord l’ascendant et les vargas élevés.',
    'Ensuite ouvrez les dashas, les yogas, et le shadbala si une planète paraît forte en signe mais faible en score. astronomy-engine (VSOP87) tourne dans le navigateur : Jyotish éducatif, pas une offre d’emploi.',
  ],
  'seo.dashas.text': [
    'Les dashas sont l’horloge du thème. Vimshottari (120 ans) commence au nakshatra lunaire ; la planète maîtresse ouvre la mahadasha. Ce n’est pas « planète bénéfique = bonnes années » : demandez ce qu’elle gouverne, où elle est, et si la période peut livrer les thèmes des maisons 10, 7 ou 2.',
    'Le timing professionnel suit souvent le maître de la 10e, les planètes en 10e, l’Amatyakaraka ou le yogakaraka du lagna. Le mariage penche vers le maître de la 7e, Vénus et les activateurs de l’Upapada. Un yoga brillant dont les planètes ont déjà fini leur mahadasha est une biographie, pas une prévision.',
    'Astra propose Vimshottari et des alternatives classiques. Gardez un système comme colonne vertébrale. Associez kundli et transits : un transit doux dans une mahadasha dure est une bonne saison dans une décennie difficile.',
  ],
  'seo.compatibility.text': [
    'Le kundli milan (gun milan) note deux Lunes sur huit critères Ashtakoota (36 gunas max). Nadi (8) et Bhakoot (7) pèsent le plus pour la santé et le lien ; Gana (6) et Graha Maitri (5) pour le tempérament. 18+ est le seuil habituel des discussions de mariage — un filtre, pas une licence.',
    'Ce que les outils minces oublient : le Manglik (Mars en 1, 2, 4, 7, 8 ou 12) se vérifie sur les deux thèmes à part du total. Confirmez les deux heures de naissance avant de figer le score.',
    'Croisez avec le Navamsa (D9) et la 7e de chaque carte. Les gunas demandent si les Lunes coopèrent ; D9 et dashas, si les périodes de mariage le soutiennent. Le calcul reste sur votre appareil.',
  ],
  'seo.choghadiya.text': [
    'Le choghadiya découpe le jour et la nuit en huit plages : Amrit et Shubh pour les débuts favorables, Labh pour le gain, Char pour le voyage, Kaal/Rog/Udveg à éviter pour les nouveaux contrats. La durée varie avec la saison.',
    'L’hora est une autre horloge : douze heures planétaires de jour et de nuit. Utilisez l’hora pour la « couleur » d’une planète ; le choghadiya pour « ce créneau est-il shubh pour sortir / signer / commencer ? ».',
    'Croisez avec le Rahu Kalam du panchang. Cette page soutient le jour déjà choisi ; elle ne remplace pas un muhurta complet de mariage.',
  ],
  'seo.panchang.text': [
    'Le panchang est l’almanach hindou d’un lieu et d’une date. Cinq membres : tithi, vara, nakshatra, yoga, karana. Lever et coucher du Soleil fixent la longueur du jour ; Rahu Kalam et Abhijit bougent avec la saison et la ville.',
    'La tithi commence ou finit souvent au milieu de la date civile — pour un vœu ou un mariage, utilisez l’heure de fin de cette page. Sans géolocalisation, New Delhi est la valeur par défaut. Lahiri + astronomy-engine (VSOP87) dans le navigateur. Qualité du moment, pas garantie du résultat.',
  ],
  'seo.yogas.text': [
    'Les yogas sont des formules du thème : combinaisons planète–maison que les textes classiques traitent comme amplificateurs. Les raja yogas (maîtres de kendra avec trikona) parlent d’autorité et de rôle public ; les dhana yogas (2e/11e avec lagna ou trikona) de capacité de gain. Un yoga dont les planètes n’ont jamais de dasha reste un potentiel — le temps est la moitié de la lecture.',
    'Les doshas sont le frottement : Manglik (Mars en 1/2/4/7/8/12), Kaal Sarp (planètes entre Rahu–Ketu) et contrôles associés. Beaucoup de thèmes montrent un dosha avec annulations classiques ; la page liste présence et annulations pour ne pas traiter chaque alerte comme un destin. En carrière, privilégiez la 10e et les dashas plutôt qu’un seul nom de yoga.',
    'Astra balaye plus de 60 motifs de type BPHS sur le thème calculé dans le navigateur. Ouvrez le kundli pour la carte, les dashas pour quand le yoga peut agir, et les remèdes seulement quand vous savez quelle planète est faible. Jyotish éducatif — pas une garantie de renommée ou de fortune.',
  ],
  'seo.horoscope.text': [
    'Cet horoscope du jour (rashifal) est une lecture de transit par signe lunaire, pas la prédiction du thème natal complet. Choisissez le rashi de votre Lune de naissance (ou le Soleil si vous ne le savez pas — ce ne sont pas les mêmes). Carrière, amour et journée viennent des planètes en transit dans ce signe et des maisons comptées depuis lui, avec longitudes Lahiri du jour.',
    'La note quotidienne est un bulletin météo. Elle n’annule pas une mahadasha, une Sade Sati ou un dosha natal. Si le jour ici et la dasha que vous vivez divergent, croyez la dasha et utilisez cette page pour le ton de la semaine. Les douze signes partagent l’éphéméride du panchang. Pour une lecture avec heure de naissance, générez le thème astral plutôt que de rester sur le quotidien.',
  ],
};
