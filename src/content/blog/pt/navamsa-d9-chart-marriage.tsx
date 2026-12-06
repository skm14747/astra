import Link from '@/components/shared/LocaleLink';

export default function Article() {
  return (
    <>
      <p>
        O <strong>Navamsa (D9)</strong> é o mapa divisional mais consultado da astrologia védica. Ele mostra o casamento, o
        cônjuge e o propósito (dharma), e revela a força real de cada planeta. Gere o seu na{' '}
        <Link href="/vedic/navamsa">calculadora de Navamsa</Link>.
      </p>

      <h2>Como o D9 é calculado</h2>
      <p>
        Cada signo de 30° é dividido em nove partes de 3°20′. A parte em que um planeta cai determina o seu signo no Navamsa.
        Signos de fogo começam a contagem em Áries, signos de terra em Capricórnio, de ar em Libra e de água em Câncer. Tudo
        é feito no zodíaco sideral, cerca de 24° atrás do tropical do horóscopo ocidental.
      </p>
      <p>
        Como cada parte tem só 3°20′, o ascendente do Navamsa muda a cada 13 minutos, aproximadamente. Sem uma hora de
        nascimento confiável, trate o ascendente do D9 como provisório.
      </p>

      <h2>Planetas vargottama</h2>
      <p>
        Quando um planeta ocupa o mesmo signo no mapa natal (D1) e no Navamsa, ele é <strong>vargottama</strong> e ganha força
        extra. É comum ver planetas que parecem fracos no D1 mas estão bem colocados no D9: eles tendem a melhorar com a
        idade, especialmente depois dos 30 anos.
      </p>

      <h2>Lendo o casamento no Navamsa</h2>
      <ol>
        <li><strong>Sétima casa do D9</strong>: signo, planetas presentes e aspectos.</li>
        <li><strong>Regente da 7ª do D9</strong>: forte e bem posicionado indica união estável.</li>
        <li><strong>Vênus</strong> (e, pela tradição, Júpiter em mapas femininos): dignidade e casa no D9.</li>
        <li><strong>Darakaraka</strong>: o planeta de menor grau no mapa, que a escola Jaimini liga ao cônjuge. Veja a{' '}
          <Link href="/vedic/darakaraka">calculadora de Darakaraka</Link>.</li>
      </ol>

      <h2>Navamsa e propósito</h2>
      <p>
        O D9 também é chamado de mapa do dharma. O signo do Navamsa onde está o Atmakaraka (o planeta de maior grau) é o
        Karakamsha, usado para ler a direção espiritual e o trabalho que dá sentido à vida.
      </p>

      <h2>Erros comuns</h2>
      <ul>
        <li><strong>Ler o D9 sozinho</strong>: ele refina o mapa natal, não o substitui.</li>
        <li><strong>Ignorar o tempo</strong>: as promessas do D9 se manifestam nos <Link href="/vedic/dashas">dashas</Link> dos planetas envolvidos.</li>
        <li><strong>Confundir com sinastria</strong>: o D9 descreve o seu lado do casamento; para o casal, use a{' '}
          <Link href="/vedic/compatibility">compatibilidade védica</Link>.</li>
      </ul>
      <p>
        Para ver todos os vargas, do D1 ao D60, abra os <Link href="/vedic/divisional">mapas divisionais</Link>.
      </p>
    </>
  );
}
