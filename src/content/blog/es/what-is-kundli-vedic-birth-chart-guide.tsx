import Link from '@/components/shared/LocaleLink';

export default function Article() {
  return (
    <>
      <p>
        Una <strong>kundli</strong> (o janam kundli) es la carta astral de la astrología védica: el mapa de dónde estaban el
        Sol, la Luna, Marte, Mercurio, Júpiter, Venus, Saturno, Rahu y Ketu en el momento y lugar de tu nacimiento. Puedes
        calcular la tuya gratis con la <Link href="/vedic/kundli">calculadora de carta astral védica</Link>; el cálculo se hace
        en tu navegador con astronomy-engine y ayanamsa Lahiri.
      </p>

      <h2>Por qué tu signo védico es distinto</h2>
      <p>
        El horóscopo occidental usa el <strong>zodiaco tropical</strong>, anclado al equinoccio de marzo. La astrología védica
        usa el <strong>zodiaco sidéreo</strong>, anclado a las estrellas. Entre ambos hay hoy unos 24° de diferencia (el
        ayanamsa), así que la mayoría de los planetas cae un signo antes. Si tu Sol occidental es Tauro, tu Sol védico suele
        estar en Aries. No es un error: son dos sistemas de referencia distintos.
      </p>

      <h2>Qué necesitas</h2>
      <ul>
        <li><strong>Fecha de nacimiento</strong> — fija los signos de los planetas.</li>
        <li><strong>Hora exacta</strong> — el ascendente (lagna) cambia cada dos horas, y con él todas las casas.</li>
        <li><strong>Lugar</strong> — latitud, longitud y zona horaria.</li>
      </ul>

      <h2>El ascendente y la Luna</h2>
      <p>
        El <strong>lagna</strong> es el signo que asciende por el horizonte este al nacer; marca la casa 1 y, desde ahí, las
        otras once. Describe el cuerpo, el temperamento y la dirección general de la vida. La <strong>Luna</strong> describe la
        mente; en la práctica védica tu signo lunar se usa para los tránsitos y el horóscopo diario, y su{' '}
        <Link href="/vedic/nakshatra">nakshatra</Link> (una de 27 mansiones lunares) inicia tus periodos de dasha.
      </p>

      <h2>Las 12 casas en una línea</h2>
      <table>
        <thead><tr><th>Casa</th><th>Temas</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Cuerpo, personalidad</td></tr>
          <tr><td>2</td><td>Dinero, familia, palabra</td></tr>
          <tr><td>3</td><td>Iniciativa, hermanos, comunicación</td></tr>
          <tr><td>4</td><td>Hogar, madre, paz interior</td></tr>
          <tr><td>5</td><td>Inteligencia, hijos, creatividad</td></tr>
          <tr><td>6</td><td>Salud, deudas, rivales, empleo</td></tr>
          <tr><td>7</td><td>Pareja, matrimonio, socios</td></tr>
          <tr><td>8</td><td>Crisis, transformación, longevidad</td></tr>
          <tr><td>9</td><td>Suerte, maestros, creencias</td></tr>
          <tr><td>10</td><td>Carrera, reputación</td></tr>
          <tr><td>11</td><td>Ingresos, amistades, metas</td></tr>
          <tr><td>12</td><td>Gastos, extranjero, retiro</td></tr>
        </tbody>
      </table>

      <h2>Un orden de lectura sencillo</h2>
      <ol>
        <li>Mira el ascendente y su regente: en qué casa está y qué tan fuerte es.</li>
        <li>Mira la Luna: signo y nakshatra.</li>
        <li>Para cada pregunta, revisa su casa, el regente de esa casa y el planeta natural del tema (la 10ª para carrera, la 7ª y Venus para pareja).</li>
        <li>Revisa los <Link href="/vedic/yogas">yogas y doshas</Link>, siempre según la fuerza de los planetas.</li>
        <li>Usa las <Link href="/vedic/dashas">dashas Vimshottari</Link> para saber cuándo se activa cada promesa.</li>
      </ol>

      <h2>Siguientes pasos</h2>
      <p>
        Para pareja, revisa el <Link href="/vedic/navamsa">Navamsa (D9)</Link> y la{' '}
        <Link href="/vedic/compatibility">compatibilidad védica</Link>. Para el año en curso, la{' '}
        <Link href="/vedic/varshphal">revolución solar védica</Link> y las{' '}
        <Link href="/vedic/predictions">predicciones del año</Link>.
      </p>
    </>
  );
}
