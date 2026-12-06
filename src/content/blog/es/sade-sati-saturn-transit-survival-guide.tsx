import Link from '@/components/shared/LocaleLink';

export default function Article() {
  return (
    <>
      <p>
        El <strong>Sade Sati</strong> ("siete y medio") es el tránsito de Saturno por el signo anterior a tu Luna natal, por el
        signo de la Luna y por el siguiente. Saturno pasa unos dos años y medio en cada signo, así que el ciclo dura unos siete
        años y medio. Consulta tus fechas en la <Link href="/vedic/sade-sati">calculadora de Sade Sati</Link>.
      </p>

      <h2>Antes de empezar: tu Luna sidérea</h2>
      <p>
        El Sade Sati se mide desde la Luna en el zodiaco sidéreo, que suele quedar un signo antes que en el horóscopo
        occidental. Por eso un artículo tropical puede decirte que "no te toca" cuando en tu carta védica sí estás en pleno
        tránsito, o al revés.
      </p>

      <h2>Las tres fases</h2>
      <h3>1. Inicio — Saturno en el signo 12 desde la Luna</h3>
      <p>Gastos, sueño irregular, mudanzas o temas del extranjero. Aparecen los hábitos y compromisos que ya no sirven.</p>
      <h3>2. Pico — Saturno sobre la Luna</h3>
      <p>
        Saturno toca directamente la mente: más responsabilidad, cansancio y necesidad de cuidar la salud. Es la fase más
        intensa y también la que más madurez deja.
      </p>
      <h3>3. Cierre — Saturno en el signo 2 desde la Luna</h3>
      <p>Dinero, familia y forma de hablar. El esfuerzo empieza a dar fruto y la vida se reorganiza.</p>

      <h2>¿Siempre es negativo?</h2>
      <p>No. El resultado depende de:</p>
      <ul>
        <li><strong>Tu ascendente</strong>: para Tauro y Libra Saturno es yogakaraka (planeta muy favorable); para Capricornio y Acuario es el regente del ascendente.</li>
        <li><strong>La dignidad de Saturno</strong> en tu carta: exaltado en Libra o en signo propio pesa menos.</li>
        <li><strong>Los puntos de <Link href="/vedic/ashtakavarga">Ashtakavarga</Link></strong> de Saturno en los signos que recorre.</li>
        <li><strong>La <Link href="/vedic/dashas">dasha</Link> activa</strong>: un buen periodo amortigua mucho el tránsito.</li>
      </ul>

      <h2>Dhaiya, el "medio Sade Sati"</h2>
      <p>
        Cuando Saturno transita el signo 4 u 8 desde tu Luna, se habla de Dhaiya: unos dos años y medio con temas parecidos
        pero más acotados (hogar en el caso del 4, crisis o cambios bruscos en el caso del 8).
      </p>

      <h2>Cómo atravesarlo</h2>
      <ul>
        <li><strong>Disciplina</strong>: Saturno premia la constancia y el trabajo honesto.</li>
        <li><strong>Riesgos medidos</strong>: planifica antes de grandes inversiones o cambios de empleo bruscos.</li>
        <li><strong>Salud</strong>: huesos, articulaciones y descanso.</li>
        <li><strong>Servicio</strong>: ayudar a mayores y a quien trabaja con las manos es el remedio tradicional más sencillo.</li>
      </ul>
      <p>
        Para remedios según tu carta concreta, abre la <Link href="/vedic/remedies">calculadora de remedios védicos</Link>, y
        para ver dónde está Saturno hoy, los <Link href="/vedic/transits">tránsitos</Link>.
      </p>
    </>
  );
}
