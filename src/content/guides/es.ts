/** Spanish (LatAm + Spain) — carta astral / natal, horóscopo; tono práctico. */
export const esGuides: Record<string, string[]> = {
  'seo.kundli.text': [
    'La kundli (carta astral védica) es el mapa sidéreo de los nueve grahas al nacer — no el horóscopo del día. Para carrera, mira la casa 10, su señor, planetas ahí y si reciben mahadasha o antardasha Vimshottari en edad laboral. Una 10ª fuerte sin dasha queda como capacidad; una 10ª modesta en un periodo largo suele volverse la historia pública.',
    'Lee primero el lagna y la Luna para el temperamento; luego la 10ª y el Dasamsa (D10) para el trabajo que otros pueden nombrar. Casas de signo completo y ayanamsa Lahiri son el valor por defecto — el mismo stack de la página de metodología. Genera la carta con hora exacta: unos minutos de error mueven primero el ascendente y los vargas altos.',
    'Después abre dashas (cuándo se activa la 10ª), yogas (raja/dhana) y shadbala si un planeta parece fuerte por signo pero débil por puntuación. astronomy-engine (VSOP87) corre en el navegador: Jyotish educativo, no oferta laboral.',
  ],
  'seo.dashas.text': [
    'Las dashas son el reloj de la carta. Vimshottari (120 años) empieza en el nakshatra lunar; el planeta dueño abre la mahadasha. No interpretes “planeta bueno = años buenos”: pregunta qué casas rige, dónde está y si el periodo puede entregar temas de la 10ª, 7ª o 2ª.',
    'El timing laboral suele ser dasha del señor de la 10ª, planetas en la 10ª, Amatyakaraka o yogakaraka del lagna. El matrimonio inclina al señor de la 7ª, Venus y activadores del Upapada. Un yoga brillante cuyos planetas ya terminaron su mahadasha es biografía, no pronóstico.',
    'Astra muestra Vimshottari y alternativas clásicas. Usa un sistema como columna vertebral y el resto como contraste. Combínalo con la kundli y tránsitos: un tránsito suave dentro de una mahadasha dura es una buena temporada en una década difícil.',
  ],
  'seo.compatibility.text': [
    'El kundli milan (gun milan) puntúa dos Lunas en ocho factores Ashtakoota hasta 36 gunas. Nadi (8) y Bhakoot (7) pesan más en salud y vínculo; Gana (6) y Graha Maitri (5) en temperamento. 18+ es el mínimo habitual en conversaciones de boda: es un filtro, no una licencia.',
    'Lo que saltan las herramientas flojas: Manglik (Marte en 1, 2, 4, 7, 8 o 12) se revisa en ambas cartas aparte de la suma. Confirma las dos horas de nacimiento antes de fijar el resultado.',
    'Úsalo junto al Navamsa (D9) y la 7ª de cada carta. Los gunas preguntan si las Lunas cooperan; D9 y dashas, si los periodos de matrimonio lo sostienen. El cálculo permanece en tu dispositivo.',
  ],
  'seo.choghadiya.text': [
    'Choghadiya divide el día y la noche en ocho tramos: Amrit y Shubh para inicios favorables, Labh para ganancia, Char para viaje, Kaal/Rog/Udveg para evitar contratos nuevos. La duración cambia con la estación.',
    'Hora es otro reloj: doce horas planetarias de día y doce de noche. Usa hora cuando quieras el “sabor” de un planeta; choghadiya cuando la pregunta sea “¿este hueco es shubh para salir / firmar / empezar?”.',
    'Cruza con Rahu Kalam del panchang. Esta página apoya el día ya elegido; no sustituye un muhurta completo de boda.',
  ],
  'seo.panchang.text': [
    'El panchang es el almanaque hindú de un lugar y una fecha. Cinco miembros: tithi, vara, nakshatra, yoga y karana. La salida y puesta del Sol fijan la longitud del día; Rahu Kalam y Abhijit se mueven con estación y ciudad.',
    'La tithi a menudo empieza o termina a mitad de la fecha civil — para vrata o boda usa la hora de fin de esta página. Sin ubicación, el valor por defecto es Nueva Delhi. Lahiri + astronomy-engine (VSOP87) en el navegador. Indica calidad del momento, no el resultado de lo que inicies.',
  ],
  'seo.yogas.text': [
    'Los yogas son fórmulas de la carta: combinaciones planeta–casa que los textos clásicos tratan como amplificadores. Los raja yogas (señores de kendra con trikona) hablan de autoridad y rol público; los dhana yogas (2ª/11ª con lagna o trikona) de capacidad de ingreso. Un yoga cuyos planetas nunca reciben dasha queda como potencial — el tiempo es la mitad de la lectura.',
    'Los doshas son la fricción: Manglik (Marte en 1/2/4/7/8/12), Kaal Sarp (planetas entre Rahu–Ketu) y chequeos afines. Muchas cartas muestran dosha con cancelaciones clásicas; la página lista presencia y cancelaciones para que no trates cada alerta como destino. En carrera, prioriza la 10ª y las dashas por encima de un nombre de yoga.',
    'Astra revisa más de 60 patrones al estilo BPHS en la carta calculada en el navegador. Abre kundli para el mapa, dashas para cuándo puede actuar el yoga, y remedios solo cuando sepas qué planeta está débil. Jyotish educativo — no garantía de fama o riqueza.',
  ],
  'seo.horoscope.text': [
    'Este horóscopo del día (rashifal) es una lectura de tránsito por signo lunar, no la predicción de toda la carta natal. Elige el rashi de tu Luna natal (o el Sol si no lo sabes — y son distintos). Carrera, amor y el día salen de los planetas en tránsito en ese signo y las casas contadas desde él, con longitudes Lahiri de hoy.',
    'La nota diaria es un parte meteorológico. No anula mahadasha, Sade Sati ni un dosha natal. Si el día de aquí y la dasha que vives discrepan, cree en la dasha y usa esta página para el tono de la semana. Los doce signos usan el mismo efemérides que el panchang. Para una lectura con hora de nacimiento, genera la carta astral en lugar de quedarte solo en lo diario.',
  ],
};
