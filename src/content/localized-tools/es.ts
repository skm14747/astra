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
  divisional: {
    title: 'Cartas divisionales védicas (Varga) — Navamsa D9, D10 y D1 a D60',
    description: 'Calcula las 16 cartas divisionales védicas (Shodasha Varga): Navamsa D9 para el matrimonio, Dasamsa D10 para la carrera, D12 y hasta D60, con planetas vargottama.',
    heading: 'Cartas divisionales védicas (Varga)',
    introHeading: '¿Qué son las cartas divisionales?',
    intro: [
      'Las cartas divisionales (Varga) dividen cada signo de la carta natal en partes más pequeñas para ampliar un área concreta de la vida. Las describe Parashara en el BPHS y se calculan sobre el zodiaco sidéreo con el ayanamsa Lahiri, así que no tienen equivalente en la astrología occidental.',
      'La Navamsa (D9) divide cada signo en nueve partes de 3°20′ y es la carta del matrimonio, del dharma y de la fuerza real de los planetas. La Dasamsa (D10) se usa para la carrera y la Dwadasamsa (D12) para los padres. El conjunto clásico de 16 cartas (Shodasha Varga) alimenta el cálculo de fuerza Vimsopaka Bala.',
      'Un planeta que cae en el mismo signo en la carta natal (D1) y en la D9 se llama vargottama y se considera reforzado. Como las divisiones finas cambian en pocos minutos, la hora de nacimiento debe ser exacta para leer bien de la D10 en adelante.',
    ],
    faqs: [
      { question: '¿Qué es la carta Navamsa (D9)?', answer: 'Es la división de cada signo en nueve partes de 3°20′. Es la carta principal para el matrimonio y el dharma, y muestra si un planeta fuerte en la carta natal conserva esa fuerza. Un planeta en el mismo signo en D1 y D9 es vargottama.' },
      { question: '¿Qué carta divisional se usa para la carrera?', answer: 'La Dasamsa (D10). Se lee junto con la casa 10 de la carta natal y el Amatyakaraka. La D9 y la D12 completan los temas de pareja y de padres.' },
      { question: '¿Por qué la hora de nacimiento es tan importante aquí?', answer: 'Las divisiones más finas cambian de signo en pocos minutos: la D60 puede variar con un error de dos minutos. Con una hora dudosa, confía más en la D1 y la D9 que en las cartas superiores.' },
    ],
  },
  shadbala: {
    title: 'Calculadora de Shadbala — Fuerza de los planetas en astrología védica',
    description: 'Calcula el Shadbala (fuerza séxtuple) de cada planeta: Sthana, Dig, Kala, Cheshta, Naisargika y Drig Bala, con el mínimo clásico y el Ishta/Kashta Phala.',
    heading: 'Calculadora de Shadbala (fuerza planetaria)',
    introHeading: '¿Qué es el Shadbala?',
    intro: [
      'El Shadbala es el sistema más completo de la astrología védica para medir la fuerza de cada planeta en la carta natal. Lo describe el BPHS en los capítulos 27 y 28 y suma seis fuentes de fuerza: posición (Sthana), dirección (Dig), tiempo (Kala), movimiento (Cheshta), fuerza natural (Naisargika) y aspectos (Drig).',
      'El resultado se expresa en Shashtiamsas (sesentavos) y en Rupas. Cada planeta tiene un mínimo clásico: por encima de él puede dar con más facilidad lo que promete su casa y sus yogas; por debajo, el resultado llega con más esfuerzo o retraso.',
      'Esta página muestra las seis partes por separado para que veas de dónde viene la debilidad: no es lo mismo un Sol débil solo en Dig Bala que uno débil en Sthana Bala. Es una medida de capacidad, no de buena o mala suerte.',
    ],
    faqs: [
      { question: '¿Qué mide el Shadbala?', answer: 'Seis tipos de fuerza planetaria del BPHS: posicional, direccional, temporal, de movimiento, natural y por aspectos. Se suman en Shashtiamsas (unidades de 1/60).' },
      { question: '¿Qué es un buen puntaje de Shadbala?', answer: 'El que supera el mínimo clásico de cada planeta. Un planeta por encima de su umbral cumple mejor lo que promete; uno por debajo necesita el apoyo de yogas, del dasha o de remedios.' },
      { question: '¿En qué se diferencia del Ashtakavarga?', answer: 'El Shadbala mide la fuerza natal de cada planeta. El Ashtakavarga puntúa cuánto apoya cada signo a los tránsitos. Conviene usar los dos: un planeta fuerte también sufre al transitar un signo con pocos puntos.' },
    ],
  },
  health: {
    title: 'Astrología védica de la salud — Ayush, Maraka y longevidad',
    description: 'Analiza la salud en tu carta védica: casas 1, 6 y 8, niveles de Ayush (longevidad), señores Maraka, planetas Badhaka y zonas del cuerpo más sensibles.',
    heading: 'Salud y longevidad en la carta védica',
    introHeading: '¿Cómo se lee la salud en la astrología védica?',
    intro: [
      'La astrología védica estudia la salud a partir de tres casas: la 1 (constitución y vitalidad), la 6 (enfermedades y desgaste) y la 8 (longevidad y problemas crónicos), junto con sus regentes y el estado de Saturno.',
      'El Ayush (duración de la vida) se clasifica en niveles clásicos según la casa 8, su señor y Saturno. Los señores Maraka, regentes de las casas 2 y 7, indican momentos sensibles cuando se activan por dasha o tránsito, y los planetas Badhaka señalan obstáculos ocultos. Cada casa corresponde a una zona del cuerpo.',
      'Estas notas son astrología educativa: sirven para reflexionar sobre los momentos de más cuidado, nunca para diagnosticar. Ante cualquier síntoma, consulta a un profesional de la salud.',
    ],
    faqs: [
      { question: '¿Qué casas tienen que ver con la salud?', answer: 'La casa 1 muestra la constitución, la 6 las enfermedades y la 8 la longevidad y los problemas crónicos. Sus regentes, los aspectos que reciben y el estado de Saturno forman la lectura del Ayush.' },
      { question: '¿Qué son los señores Maraka?', answer: 'Normalmente los regentes de las casas 2 y 7. En los textos clásicos son indicadores de momento que pueden coincidir con crisis de salud cuando los activa un dasha o un tránsito; no son predicciones automáticas.' },
      { question: '¿La astrología médica sustituye al médico?', answer: 'No. Las notas de salud de la carta son solo orientación astrológica. Para diagnóstico y tratamiento, acude siempre a un profesional sanitario.' },
    ],
  },
  remedies: {
    title: 'Remedios de astrología védica — Gemas, mantras y Rudraksha',
    description: 'Remedios védicos (upaya) para tu carta: gema, mantra, Rudraksha, caridad y ayuno para cada planeta débil, combusto o afligido, según las reglas clásicas del Jyotish.',
    heading: 'Remedios védicos (upaya) para tu carta',
    introHeading: '¿Qué son los remedios en la astrología védica?',
    intro: [
      'Los remedios (upaya) son prácticas clásicas del Jyotish para reforzar un planeta débil o suavizar una aflicción: llevar una gema en el dedo y metal correctos, recitar el mantra semilla (bija) del planeta, usar el Rudraksha adecuado, hacer caridad en su día de la semana y ayunar.',
      'Esta página revisa tu carta y detecta planetas debilitados, combustos, débiles en Shadbala o casas con pocos puntos de Ashtakavarga, y propone un remedio para cada caso con su día y número de repeticiones.',
      'Una gema refuerza al planeta, también si es maléfico funcional para tu ascendente, así que conviene revisar la carta completa antes de usarla. Los mantras y la caridad son la opción más segura. Ningún remedio sustituye el consejo médico, legal o financiero.',
    ],
    faqs: [
      { question: '¿Cuándo recomienda remedios la astrología védica?', answer: 'Cuando un planeta está debilitado, combusto, débil en Shadbala o forma parte de un dosha. El objetivo es reforzar lo favorable y reducir fricciones, no reemplazar el consejo médico o financiero.' },
      { question: '¿Las gemas son seguras para todos?', answer: 'No. La gema debe corresponder al planeta que necesita apoyo y se usa tras revisar su dignidad, el dasha y las reglas de metal y dedo. Si el planeta es maléfico funcional, reforzarlo puede ser contraproducente.' },
      { question: '¿Los mantras y la caridad reemplazan el análisis de la carta?', answer: 'No, lo complementan. Mantras, stotras, Rudraksha, ayuno y caridad son upayas clásicas ligadas a planetas y días; úsalas junto con el dasha y los tránsitos, no como solución aislada.' },
    ],
  },
};
