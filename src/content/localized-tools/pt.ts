import type { LocalizedToolMap } from './index';

/** Brazilian Portuguese. Sidereal framing: signs usually fall one earlier than in the Western horoscope. */
export const ptTools: LocalizedToolMap = {
  yogas: {
    heading: 'Yogas e doshas no mapa astral védico',
    faqs: [
      { question: 'O que é um Raja Yoga?', answer: 'Uma combinação entre os regentes das casas angulares (1, 4, 7, 10) e das casas de trígono (1, 5, 9) por conjunção, aspecto mútuo ou troca de signos. Indica autoridade e reconhecimento quando os planetas são fortes.' },
      { question: 'Tenho vários yogas, mas a vida está comum. Por quê?', answer: 'Um yoga entrega resultado na proporção da força dos planetas e geralmente só durante o dasha deles. Planetas fracos ou combustos formam yogas mais discretos.' },
      { question: 'O que são os Pancha Mahapurusha Yogas?', answer: 'Marte, Mercúrio, Júpiter, Vênus ou Saturno no próprio signo ou em exaltação, em casa angular a partir do ascendente: formam Ruchaka, Bhadra, Hamsa, Malavya e Shasha.' },
    ],
  },
  dashas: {
    heading: 'Calculadora de Dashas — Vimshottari grátis',
    faqs: [
      { question: 'O que é o Vimshottari Dasha?', answer: 'Um ciclo de 120 anos em que os nove planetas governam períodos fixos: Ketu 7, Vênus 20, Sol 6, Lua 10, Marte 7, Rahu 18, Júpiter 16, Saturno 19 e Mercúrio 17 anos.' },
      { question: 'Como se define o primeiro dasha?', answer: 'Pelo nakshatra em que a Lua estava no nascimento. O regente desse nakshatra abre o primeiro período, e a parte do nakshatra já percorrida pela Lua é descontada.' },
      { question: 'Por que as datas mudam entre sites?', answer: 'Pequenas diferenças de ayanamsa, hora de nascimento ou duração do ano alteram o saldo do primeiro dasha. Astra usa Lahiri e o ano de 365,2425 dias por padrão.' },
    ],
  },
  compatibility: {
    heading: 'Compatibilidade védica — Kundli Milan (Gun Milan)',
    faqs: [
      { question: 'Quantos pontos são bons no Gun Milan?', answer: 'De 36, o mínimo tradicional é 18; de 24 a 32 é bom e acima de 32 é excelente. Manglik e Nadi são verificados à parte.' },
      { question: 'É o mesmo que sinastria?', answer: 'Não. A sinastria ocidental compara aspectos entre os mapas; o Kundli Milan pontua oito fatores ligados às Luas siderais dos dois.' },
      { question: 'Quais são os oito fatores (Ashtakoota)?', answer: 'Varna 1, Vashya 2, Tara 3, Yoni 4, Graha Maitri 5, Gana 6, Bhakoot 7 e Nadi 8 pontos.' },
    ],
  },
  divisional: {
    title: 'Mapas divisionais védicos (D1–D60) grátis — Navamsa, Dasamsa',
    description: 'Calcule os mapas divisionais (vargas) do D1 ao D60: Navamsa para casamento, Dasamsa para carreira, Saptamsa para filhos. Zodíaco sideral, ayanamsa Lahiri.',
    heading: 'Mapas divisionais védicos (D1–D60)',
    introHeading: 'O que são os mapas divisionais?',
    intro: [
      'Na astrologia védica, cada signo pode ser dividido em partes menores para redesenhar o mapa em torno de um tema. Esses mapas derivados se chamam vargas ou mapas divisionais. O D1 é o mapa natal; o D9 (Navamsa) trata do casamento e da força interna dos planetas; o D10 (Dasamsa), da carreira.',
      'Tudo é calculado no zodíaco sideral (ayanamsa Lahiri), que fica cerca de 24° atrás do tropical usado no horóscopo ocidental. Como as divisões ficam pequenas, mapas altos como o D60 mudam a cada poucos minutos de diferença na hora de nascimento.',
    ],
    faqs: [
      { question: 'Qual é o mapa divisional mais importante?', answer: 'O Navamsa (D9). Um planeta forte tanto no D1 quanto no D9 é considerado confiável.' },
      { question: 'O que é um planeta vargottama?', answer: 'Um planeta que ocupa o mesmo signo no D1 e no D9. É tido como especialmente forte.' },
      { question: 'Posso confiar no D60?', answer: 'Só com a hora de nascimento muito precisa. Alguns minutos de erro mudam o D60.' },
    ],
  },
  navamsa: {
    title: 'Navamsa (D9) grátis — Mapa védico do casamento',
    description: 'Calcule seu Navamsa (D9), o mapa védico do casamento e do propósito: sétima casa do D9, planetas vargottama e força real dos planetas. Zodíaco sideral.',
    heading: 'Calculadora de Navamsa (D9)',
    introHeading: 'Por que o Navamsa é tão importante?',
    intro: [
      'O Navamsa divide cada signo em nove partes de 3°20′. É o mapa do casamento, do cônjuge e do dharma (propósito), e mostra a força interna de cada planeta: um planeta fraco no mapa natal mas forte no D9 tende a melhorar com o tempo.',
      'Para casamento, olha-se a sétima casa do Navamsa, seu regente e Vênus. O ascendente do Navamsa muda a cada 13 minutos, aproximadamente, por isso a hora de nascimento precisa ser confiável.',
    ],
    faqs: [
      { question: 'Como ver o casamento no Navamsa?', answer: 'Pela sétima casa do D9, seu regente e Vênus (e Júpiter em mapas femininos, pela tradição). Um regente da 7ª forte indica união estável.' },
      { question: 'O que é vargottama?', answer: 'Um planeta no mesmo signo no mapa natal e no Navamsa, considerado forte.' },
      { question: 'O Navamsa substitui a sinastria?', answer: 'Não. Ele descreve o seu lado do casamento; para o casal, use a compatibilidade védica.' },
    ],
  },
  nadi: {
    title: 'Astrologia Nadi grátis — Bhrigu Bindu, Pranapada e Gulika',
    description: 'Calcule pontos da tradição Nadi: Bhrigu Bindu, Pranapada, Gulika, Mandi e amsas Nadi (D150), usados para sinalizar trânsitos importantes.',
    heading: 'Calculadora de astrologia Nadi',
    introHeading: 'O que esta calculadora mostra?',
    intro: [
      'A tradição Nadi do sul da Índia usa pontos sensíveis além dos planetas. O mais conhecido é o Bhrigu Bindu, o ponto médio entre a Lua e Rahu: quando Júpiter ou Saturno transitam sobre ele, costuma-se esperar eventos marcantes.',
      'Também são calculados Gulika e Mandi (pontos ligados a Saturno, derivados das partes do dia ou da noite), o Pranapada e as divisões Nadi (D150). Não é uma leitura de folhas de palmeira: é o cálculo dos pontos que essa tradição utiliza.',
    ],
    faqs: [
      { question: 'O que é o Bhrigu Bindu?', answer: 'O ponto médio entre a Lua e Rahu no mapa sideral. Trânsitos de Júpiter e Saturno sobre ele são acompanhados como gatilhos.' },
      { question: 'É o mesmo que leitura de folhas Nadi?', answer: 'Não. As folhas Nadi são um serviço tradicional; aqui só calculamos os pontos matemáticos dessa escola.' },
      { question: 'Preciso da hora exata?', answer: 'Sim. Gulika, Mandi, Pranapada e o D150 dependem da hora com precisão de minutos.' },
    ],
  },
  remedies: {
    title: 'Remédios da astrologia védica — Gemas, mantras e Rudraksha',
    description: 'Remédios védicos (upaya) para o seu mapa: gema, mantra, Rudraksha, caridade e jejum para cada planeta fraco, combusto ou aflito, segundo as regras clássicas do Jyotish.',
    heading: 'Remédios védicos (upaya) para o seu mapa',
    introHeading: 'O que são os remédios na astrologia védica?',
    intro: [
      'Os remédios (upaya) são práticas clássicas do Jyotish para fortalecer um planeta fraco ou suavizar uma aflição: usar uma gema no dedo e no metal certos, recitar o mantra semente (bija) do planeta, usar o Rudraksha adequado, fazer caridade no dia da semana do planeta e jejuar.',
      'Esta página analisa o seu mapa, encontra planetas debilitados, combustos, fracos em Shadbala ou casas com poucos pontos de Ashtakavarga, e sugere um remédio para cada caso, com dia e número de repetições.',
      'Uma gema fortalece o planeta mesmo quando ele é maléfico funcional para o seu ascendente, por isso vale revisar o mapa completo antes de usá-la. Mantras e caridade são a opção mais segura. Nenhum remédio substitui orientação médica, jurídica ou financeira.',
    ],
    faqs: [
      { question: 'Quando a astrologia védica recomenda remédios?', answer: 'Quando um planeta está debilitado, combusto, fraco em Shadbala ou envolvido em um dosha. O objetivo é fortalecer o que é favorável e reduzir atritos, não substituir orientação médica ou financeira.' },
      { question: 'As gemas são seguras para todos?', answer: 'Não. A gema deve corresponder ao planeta que precisa de apoio e é usada depois de verificar a dignidade, o dasha e as regras de metal e dedo. Se o planeta for maléfico funcional, fortalecê-lo pode piorar a situação.' },
      { question: 'Mantras e caridade substituem a análise do mapa?', answer: 'Não, eles a complementam. Mantras, stotras, Rudraksha, jejum e caridade são upayas clássicas ligadas aos planetas e aos dias da semana; use-as junto com o dasha e os trânsitos, não como solução isolada.' },
    ],
  },
};
