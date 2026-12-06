import Link from '@/components/shared/LocaleLink';

export default function Article() {
  return (
    <>
      <p>
        A <strong>kundli</strong> (janam kundli) é o mapa astral da astrologia védica: o registro de onde estavam o Sol, a Lua,
        Marte, Mercúrio, Júpiter, Vênus, Saturno, Rahu e Ketu no momento e no local do seu nascimento. Você pode gerar o seu
        grátis no <Link href="/vedic/kundli">mapa astral védico</Link>; o cálculo roda no seu navegador com astronomy-engine e
        ayanamsa Lahiri.
      </p>

      <h2>Por que o seu signo védico é diferente</h2>
      <p>
        O horóscopo ocidental usa o <strong>zodíaco tropical</strong>, preso ao equinócio de março. A astrologia védica usa o{' '}
        <strong>zodíaco sideral</strong>, preso às estrelas. Hoje a diferença entre eles (o ayanamsa) é de cerca de 24°, então
        a maioria dos planetas cai um signo antes. Quem tem Sol em Touro no mapa ocidental costuma ter Sol em Áries no védico.
        Não é erro: são dois referenciais diferentes.
      </p>

      <h2>O que você precisa</h2>
      <ul>
        <li><strong>Data de nascimento</strong> — define os signos dos planetas.</li>
        <li><strong>Hora exata</strong> — o ascendente (lagna) muda a cada duas horas, e as casas mudam junto.</li>
        <li><strong>Local</strong> — latitude, longitude e fuso horário.</li>
      </ul>

      <h2>Ascendente, Lua e nakshatras</h2>
      <p>
        O <strong>lagna</strong> é o signo que nasce no horizonte leste; ele forma a casa 1 e, a partir dela, as outras onze.
        Descreve corpo, temperamento e direção de vida. A <strong>Lua</strong> descreve a mente: na prática védica o signo lunar
        é usado para trânsitos e previsões diárias, e o <Link href="/vedic/nakshatra">nakshatra</Link> da Lua (uma das 27
        mansões lunares) abre a sequência de <Link href="/vedic/dashas">dashas</Link>.
      </p>

      <h2>As 12 casas</h2>
      <table>
        <thead><tr><th>Casa</th><th>Temas</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Corpo, personalidade</td></tr>
          <tr><td>2</td><td>Dinheiro, família, fala</td></tr>
          <tr><td>3</td><td>Iniciativa, irmãos, comunicação</td></tr>
          <tr><td>4</td><td>Lar, mãe, paz interior</td></tr>
          <tr><td>5</td><td>Inteligência, filhos, criatividade</td></tr>
          <tr><td>6</td><td>Saúde, dívidas, rivais, emprego</td></tr>
          <tr><td>7</td><td>Casamento, parceiros</td></tr>
          <tr><td>8</td><td>Crises, transformação, longevidade</td></tr>
          <tr><td>9</td><td>Sorte, mestres, fé</td></tr>
          <tr><td>10</td><td>Carreira, reputação</td></tr>
          <tr><td>11</td><td>Ganhos, amizades, metas</td></tr>
          <tr><td>12</td><td>Gastos, exterior, recolhimento</td></tr>
        </tbody>
      </table>

      <h2>Uma ordem de leitura que funciona</h2>
      <ol>
        <li>Ascendente e regente do ascendente: casa e força.</li>
        <li>Lua: signo e nakshatra.</li>
        <li>Para cada pergunta, a casa do tema, o regente dela e o planeta natural (10ª para carreira, 7ª e Vênus para relacionamento).</li>
        <li><Link href="/vedic/yogas">Yogas e doshas</Link>, sempre pesando a força dos planetas.</li>
        <li>Dashas para saber quando cada promessa se ativa.</li>
      </ol>

      <h2>Próximos passos</h2>
      <p>
        Para casamento, veja o <Link href="/vedic/navamsa">Navamsa (D9)</Link> e a{' '}
        <Link href="/vedic/compatibility">compatibilidade védica</Link>. Para aprofundar, os{' '}
        <Link href="/vedic/divisional">mapas divisionais</Link> mostram cada área da vida em detalhe.
      </p>
    </>
  );
}
