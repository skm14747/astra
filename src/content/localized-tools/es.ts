import type { LocalizedToolMap } from './index';

/** Spanish (LatAm + Spain). Sidereal framing: signs usually fall one earlier than in the Western horoscope. */
export const esTools: LocalizedToolMap = {
  kundli: {
    heading: 'Carta astral védica gratis (Kundli)',
    faqs: [
      { question: '¿Por qué mi signo sale distinto al de mi horóscopo?', answer: 'La astrología védica usa el zodiaco sidéreo, ligado a las estrellas fijas; el horóscopo occidental usa el tropical, ligado al equinoccio. La diferencia (ayanamsa) ronda los 24°, así que casi todos los planetas caen un signo antes que en tu carta occidental.' },
      { question: '¿Qué datos necesito para calcular la carta?', answer: 'Fecha, hora exacta y lugar de nacimiento. El ascendente (lagna) cambia cada dos horas aproximadamente, así que la hora es el dato más sensible.' },
      { question: '¿Y si no sé la hora de nacimiento?', answer: 'Los signos de los planetas y el nakshatra lunar suelen salir bien; el ascendente, las casas y las cartas divisionales quedan como aproximación.' },
    ],
  },
  varshphal: {
    title: 'Revolución solar védica (Varshphal) — Carta anual Tajika gratis',
    description: 'Calcula tu revolución solar védica (Varshphal): carta Tajika del momento en que el Sol vuelve a su grado sidéreo natal, Muntha, señor del año y dasha anual.',
    heading: 'Revolución solar védica (Varshphal)',
    introHeading: '¿Qué es el Varshphal?',
    intro: [
      'El Varshphal es la revolución solar de la astrología védica. Cada año, en el instante en que el Sol vuelve exactamente a su longitud sidérea de nacimiento, se levanta una carta nueva para ese lugar. Se lee con las reglas del sistema Tajika, de origen persa y adoptado en la India.',
      'A diferencia de la revolución solar occidental, se calcula con el zodiaco sidéreo (ayanamsa Lahiri), por lo que el momento exacto puede diferir algunas horas. Sus piezas clave son el Muntha, un punto que avanza un signo por año, y el señor del año (Varsheshvara), el planeta más fuerte entre los regentes del año.',
    ],
    faqs: [
      { question: '¿Es lo mismo que la revolución solar occidental?', answer: 'La idea es igual, pero el Varshphal usa el zodiaco sidéreo y las reglas Tajika (Muntha, señor del año, aspectos Tajika), así que la interpretación y a veces la hora difieren.' },
      { question: '¿Qué es el Muntha?', answer: 'Un punto que parte del ascendente natal y avanza un signo por año de vida. La casa donde cae ese año marca un tema dominante.' },
      { question: '¿Debo calcularlo para mi lugar de nacimiento o donde vivo?', answer: 'La práctica más común usa el lugar donde estás en el cumpleaños; muchos astrólogos comparan ambas cartas.' },
    ],
  },
  kp: {
    title: 'Astrología KP gratis — Sistema Krishnamurti con sub-señores',
    description: 'Calculadora de astrología KP (Krishnamurti Paddhati): cúspides Plácidus, señores de nakshatra y sub-señores para preguntas de sí/no y momento de eventos.',
    heading: 'Calculadora de astrología KP (Krishnamurti)',
    introHeading: '¿Qué es la astrología KP?',
    intro: [
      'El sistema Krishnamurti (KP) lo desarrolló el profesor K. S. Krishnamurti en el siglo XX. Divide cada nakshatra de 13°20′ en nueve partes desiguales, en la misma proporción que los periodos Vimshottari; cada parte tiene un regente llamado sub-señor.',
      'KP usa casas Plácidus y decide si una casa promete un resultado según el sub-señor de su cúspide. Por eso es popular para preguntas concretas (¿habrá trabajo este año?) y para fechar eventos. Se calcula sobre el zodiaco sidéreo con el ayanamsa KP.',
    ],
    faqs: [
      { question: '¿En qué se diferencia KP de la astrología védica clásica?', answer: 'La escuela parashari usa casas por signo entero y aspectos planetarios; KP usa cúspides Plácidus, señores de nakshatra y sub-señores.' },
      { question: '¿Qué ayanamsa usa KP?', answer: 'El ayanamsa KP, muy cercano a Lahiri pero no idéntico. Puedes elegirlo en la configuración.' },
      { question: '¿Por qué importa tanto el sub-señor?', answer: 'Según KP, el señor del nakshatra indica qué casas activa un planeta y el sub-señor decide si el resultado se concreta o no.' },
    ],
  },
  predictions: {
    title: 'Predicciones védicas del año — Dashas y tránsitos gratis',
    description: 'Predicciones anuales según tu carta védica: mahadasha y antardasha activas más los tránsitos de Saturno, Júpiter, Rahu y Ketu para trabajo, dinero y pareja.',
    heading: 'Predicciones védicas del año',
    introHeading: '¿Cómo se hacen estas predicciones?',
    intro: [
      'No son un horóscopo genérico por signo. Parten de tu carta sidérea: primero se identifica qué mahadasha y antardasha (periodos Vimshottari) están activas y qué casas rigen esos planetas en tu carta.',
      'Después se superponen los tránsitos lentos —Saturno (unos dos años y medio por signo), Júpiter (cerca de un año), Rahu y Ketu— medidos desde tu Luna y tu ascendente. Cuando un periodo y un tránsito apuntan a la misma casa, ese tema suele dominar el año.',
    ],
    faqs: [
      { question: '¿En qué se diferencia del horóscopo anual por signo?', answer: 'El horóscopo por signo es igual para millones de personas; aquí se usan tus propios periodos y la posición exacta de tu Luna y ascendente.' },
      { question: '¿Necesito la hora de nacimiento?', answer: 'Sí, para el ascendente y las casas. Sin hora, la lectura se apoya solo en la Luna.' },
      { question: '¿Las predicciones son seguras?', answer: 'No. La astrología describe tendencias y momentos propicios; las decisiones son tuyas.' },
    ],
  },
  'sade-sati': {
    title: 'Sade Sati de Saturno — Calculadora gratis de los 7 años y medio',
    description: 'Comprueba si estás en Sade Sati: el tránsito de Saturno por los signos 12, 1 y 2 desde tu Luna sidérea. Fechas de cada fase, Dhaiya y cómo vivirlo.',
    heading: 'Calculadora de Sade Sati (Saturno)',
    introHeading: '¿Qué es el Sade Sati?',
    intro: [
      'Sade Sati significa "siete y medio". Es el periodo en que Saturno transita el signo anterior a tu Luna natal, el signo de la Luna y el siguiente. Saturno pasa unos dos años y medio en cada signo, así que el ciclo dura unos siete años y medio y se repite cada 29–30 años.',
      'Se mide desde tu Luna sidérea, que suele estar un signo antes que en la astrología occidental, por eso las fechas no coinciden con lo que dicen los horóscopos tropicales. Su efecto depende de la posición de Saturno en tu carta, de sus puntos de Ashtakavarga y de la dasha en curso.',
    ],
    faqs: [
      { question: '¿Cuáles son las tres fases?', answer: 'Saturno en el signo 12 desde la Luna (inicio), sobre el signo lunar (pico) y en el signo 2 desde la Luna (cierre). Cada una dura unos dos años y medio.' },
      { question: '¿El Sade Sati siempre es malo?', answer: 'No. Para ascendentes Tauro y Libra Saturno es planeta favorable (yogakaraka), y para muchas personas es una etapa de disciplina y consolidación.' },
      { question: '¿Qué es el Dhaiya?', answer: 'El tránsito de Saturno por el signo 4 u 8 desde la Luna, unos dos años y medio con temas parecidos pero más breves.' },
    ],
  },
  'matrix/chart': {
    title: 'Matriz del Destino gratis — Calculadora por fecha de nacimiento',
    description: 'Calcula tu Matriz del Destino con tu fecha de nacimiento: carta octogonal de 22 arcanos, cola kármica, línea del amor y del dinero. Gratis y en tu navegador.',
    heading: 'Calculadora de la Matriz del Destino',
    introHeading: '¿Qué es la Matriz del Destino?',
    intro: [
      'La Matriz del Destino es un sistema moderno, asociado a Natalia Ladini (2006), que reduce tu fecha de nacimiento a números del 1 al 22 y los coloca en un octograma relacionado con los 22 Arcanos Mayores del tarot. No forma parte de la astrología védica ni de la occidental.',
      'Día, mes y año dan los puntos principales; sus sumas generan el resto: el centro (zona de confort), la cola kármica, las líneas del amor y del dinero y los puntos ancestrales. Úsala como herramienta de reflexión, no como diagnóstico.',
    ],
    faqs: [
      { question: '¿Cómo se calcula?', answer: 'Se suman los dígitos del día, el mes y el año hasta obtener números entre 1 y 22. Esos puntos y sus combinaciones forman el octograma.' },
      { question: '¿Qué es la cola kármica?', answer: 'Tres puntos leídos desde el centro hacia fuera que describen patrones heredados y la lección que tienden a repetir.' },
      { question: '¿Necesito la hora de nacimiento?', answer: 'No, solo la fecha.' },
    ],
  },
};
