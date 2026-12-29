/* Official Brazilian Portuguese (pt-BR) localization pack for Elsen Kingdom: Tale of Starlight.
 * Translated directly from the Japanese original into natural nationwide Brazilian Portuguese.
 * Internal save keys (知性, 武術, 騎士, etc.) remain unchanged for 100% save compatibility.
 * Tone: warm, understated storybook fantasy; guardian-ward trust; 3-stage age growth (12-13, 14-15, 16-18).
 */
(() => {
  'use strict';

  const PT_BR = {
    defaultName: 'Lilia',

    stats: {
      '知性': 'Intelecto',
      '武術': 'Marcial',
      '魔力': 'Magia',
      '芸術': 'Arte',
      '魅力': 'Charme',
      '社交': 'Social',
      '体力': 'Vigor',
      '所持金': 'Ouro',
      '疲労': 'Fadiga',
      'ストレス': 'Estresse',
      '信頼度': 'Confiança',
    },

    places: {
      academy: 'Academia Real de Lieverk',
      knights: 'Ordem do Carvalho Branco',
      artisans: 'Guilda dos Artesãos de Lieverk',
      merchants: 'Guilda dos Mercadores do Lago',
      explorers: 'Guilda dos Exploradores “Corvo Errante”',
      church: 'Capela da Lanterna',
      home: 'Casa no Bairro dos Artesãos',
    },

    actions: {
      study: {
        name: 'Estudo',
        desc: 'Assistiu às aulas preparatórias de aritmética e filosofia natural na Academia Real de Lieverk.',
        desc16: 'Participou de aulas abertas de registros históricos e ciências naturais avançadas na Academia Real de Lieverk.',
      },
      sword: {
        name: 'Esgrima',
        desc: 'Praticou fundamentos de espada de madeira e artes marciais com um instrutor da Ordem do Carvalho Branco.',
      },
      magic: {
        name: 'Magia',
        desc: 'Estudou fórmulas básicas de iluminação e propriedades de materiais no curso preparatório de magia da academia.',
        desc16: 'Aprendeu fórmulas aplicadas de conservação e medição com um mago licenciado da academia.',
      },
      art: {
        name: 'Arte',
        desc: 'Misturou tintas em uma oficina do Bairro dos Artesãos e pintou paisagens à beira do lago.',
      },
      etiquette: {
        name: 'Etiqueta',
        desc: 'Aprendeu saudações, escrita de cartas e boas maneiras com educadores da Capela da Lanterna.',
      },
      work: {
        name: 'Trabalho',
        desc: 'Ajudou a organizar mercadorias no mercado pela Guilda dos Mercadores do Lago e recebeu seu pagamento.',
      },
      adventure: {
        name: 'Aventura',
        desc: 'Coletou ervas medicinais por estradas seguras sob supervisão da guilda “Corvo Errante”.',
        desc14: 'Explorou a entrada da Floresta de Abetos Negros com um guia da “Corvo Errante” em uma coleta segura.',
        desc16: 'Reconheceu a estrada para as Montanhas Grau com veteranos da “Corvo Errante” e auxiliou na escolta.',
      },
      rest: {
        name: 'Descanso',
        desc: 'Leu calmamente na casa de dois andares perto do Bairro dos Artesãos e passeou às margens do Lago Elsen.',
        descWinter: 'Leu histórias junto à lareira da casa e descansou em volta de refeições quentinhas.',
        descSummer: 'Passeou pela brisa fresca do Lago Elsen e passou dias tranquilos descansando em casa.',
        descMild: 'Ajudou a cuidar do jardim e aproveitou dias serenos na casa de enxaimel.',
      },
    },

    adventureResults: {
      '大成功': 'Grande sucesso na aventura! Ela voltou com uma recompensa valiosa!',
      '成功': 'Aventura bem-sucedida! Todo o esforço rendeu uma boa recompensa.',
      '小成功': 'Não houve grandes achados, mas ela trouxe uma pequena recompensa.',
      '失敗': 'A aventura falhou… Ela voltou sem recompensa e exausta de corpo e mente.',
    },

    fatigueGrades: {
      '良好': 'Boa',
      '軽度': 'Leve',
      '中度': 'Moderada',
      '重度': 'Alta',
      '限界': 'No limite',
    },

    months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    seasons: {
      '冬': 'Inverno',
      '春': 'Primavera',
      '夏': 'Verão',
      '秋': 'Outono',
      '春から夏': 'Prim.–Ver.',
      '秋から冬': 'Out.–Inv.',
      '冬から春': 'Inv.–Prim.',
      '夏から秋': 'Ver.–Out.',
    },

    novelMedia: {
      study: {
        place: 'Academia Real de Lieverk',
        lines: [
          '“Já estou entendendo este exercício um pouquinho melhor do que ontem!”',
          '“Aprender coisas novas é tão divertido!”',
        ],
      },
      sword: {
        place: 'Campo da Ordem do Carvalho Branco',
        lines: [
          '“A espada de madeira é pesada, mas vou me esforçar mais um pouco!”',
          '“Desta vez, acho que consigo acompanhar os movimentos do instrutor!”',
        ],
      },
      magic: {
        place: 'Curso de Magia da Academia',
        lines: [
          '“Acendeu uma luzinha! As fórmulas mágicas são mesmo incríveis!”',
          '“Se eu aprender bem cada material, com certeza vai ser muito útil.”',
        ],
      },
      art: {
        place: 'Oficina do Bairro dos Artesãos',
        lines: [
          '“Olha! Acho que consegui capturar a cor do lago desta vez!”',
          '“Misturar tintas talvez seja a parte de que eu mais gosto.”',
        ],
      },
      etiquette: {
        place: 'Sala da Capela da Lanterna',
        lines: [
          '“Só de escolher bem as palavras, dá para transmitir o que a gente sente.”',
          '“Quero aprender a escrever cartas bem bonitas e caprichadas.”',
        ],
      },
      work: {
        place: 'Mercado de Lieverk',
        lines: [
          '“Arrumei direitinho as mercadorias e o dono da banca ficou super feliz!”',
          '“Trabalhar cansa um pouco, mas também dá um certo orgulho.”',
        ],
      },
      adventure: {
        place: 'Estrada para os Abetos Negros',
        lines: [
          '“Que tipo de paisagem será que existe mais adiante?”',
          '“Tantas plantas que eu nunca tinha visto! Vou perguntar ao guia.”',
        ],
      },
      rest: {
        place: 'Casa no Bairro dos Artesãos',
        lines: [
          '“Acho que hoje vou ler um livro e relaxar bastante.”',
          '“Depois de descansar um pouco, já estou cheia de energia de novo!”',
        ],
      },
    },

    novelStatusLines: {
      forcedRest: '“Acho que forcei demais… Hoje vou descansar quietinha.”',
      tired: '“Estou bem cansada… Preciso me cuidar e ir com calma.”',
      stressed: '“Hoje está difícil de me concentrar…”',
      turnStart: '“Vamos dar o nosso melhor nos próximos dois meses!”',
    },

    seasonalAgeLines: {
      festival: [
        'Nossa! Quanta comida gostosa! Por onde a gente começa?',
        'O mais legal do Festival da Colheita é ver a cidade inteira comemorando junta.',
        'Quanta gente deve trabalhar nos bastidores para um festival assim acontecer, né?',
      ],
      lake: [
        'Nossa! Quantas luzes flutuando no lago! Que lindo!',
        'Só de olhar as luzes refletidas na água, o coração já fica calminho.',
        'Passar momentos assim vendo a paisagem com você com certeza vai virar uma lembrança preciosa.',
      ],
      birthday: [
        'Com tantas lanternas acesas, dá até um friozinho bom na barriga!',
        'Escolher um presente pensando em alguém especial também é muito gostoso, né?',
        'Expressar gratidão a quem amamos dá um pouquinho de vergonha… mas é algo lindo.',
      ],
      spring: [
        'Começar uma fase nova sempre dá uma empolgação gostosa!',
        'Este ano, quero aprender ainda mais coisas do que no ano passado.',
        'Tudo o que eu aprender daqui em diante pode acabar me guiando para o futuro.',
      ],
    },

    dailyLines: {
      study: [
        ['Quero pesquisar ainda mais sobre o que aprendi hoje!', 'Entender algo que eu não sabia antes é tão legal!'],
        ['Questões que antes eram difíceis já estou conseguindo resolver aos poucos.', 'Os estudos todos se conectam entre si, né?'],
        ['Ainda há tantas coisas que eu gostaria de estudar mais a fundo.', 'Não quero só acumular conhecimento — quero usar o que sei para ajudar alguém um dia.'],
      ],
      sword: [
        ['Me movimentei bastante hoje! Será que fiquei um pouco mais forte?', 'Acho que já estou segurando a espada bem melhor do que antes!'],
        ['Só usar força bruta não basta, né?', 'Já consigo observar os movimentos do oponente com muito mais calma.'],
        ['Não quero apenas ser forte — quero ser alguém capaz de proteger outras pessoas.', 'Nenhuma hora de treino foi em vão, eu tenho certeza.'],
      ],
      magic: [
        ['Minha magia deu um pouquinho mais certo hoje!', 'Magia é tão fascinante! Quero testar vários feitiços diferentes!'],
        ['Dizem que manter a concentração é o segredo para conduzir bem a magia.', 'Sinto que estou entendendo cada vez melhor como a magia funciona.'],
        ['Saber usar magia também traz responsabilidade, não é?', 'Um dia, quero usar minha magia para ajudar quem precisar.'],
      ],
      art: [
        ['Acho que hoje pintei bem melhor do que antes!', 'Quando estou com o pincel na mão, o tempo voa!'],
        ['Ultimamente, pensar na combinação das cores tem sido muito divertido.', 'Sinto que já consigo colocar na tela aquilo de que eu gosto.'],
        ['Um dia, quero que muitas pessoas vejam minhas pinturas.', 'Mais do que pintar bem, quero pintar de um jeito que seja realmente meu.'],
      ],
      etiquette: [
        ['Será que eu cumprimentei direitinho hoje?', 'Falar com toda essa gentileza é um pouquinho difícil, né?'],
        ['Pensar nos sentimentos da outra pessoa faz toda a diferença na hora de conversar.', 'Já me sinto bem mais tranquila conversando com as pessoas.'],
        ['Quero cuidar com carinho dos laços que construo com quem está à minha volta.', 'Às vezes, uma única palavra pode mudar o coração de alguém.'],
      ],
      work: [
        ['O trabalho hoje cansou um pouco, mas foi bem divertido!', 'Ganhar o próprio dinheiro dá bastante trabalho, né?'],
        ['Já começaram a me confiar tarefas maiores lá no mercado.', 'Trabalhar não é só pelo dinheiro — também é um jeito de ajudar as pessoas.'],
        ['Trabalhar tem seus dias difíceis, mas também traz uma grande satisfação.', 'Qual será o ofício que mais combina comigo?'],
      ],
      adventure: [
        ['Hoje vi um monte de coisas que nunca tinha visto na vida!', 'O mundo lá fora é cheio de novidades!'],
        ['Sinto que já consigo observar tudo ao meu redor com bem mais calma.', 'Para se aventurar, preparar-se bem é tão importante quanto ter coragem.'],
        ['Tudo o que vi nas estradas parece que ainda vai me ajudar muito um dia.', 'Onde quer que eu vá, quero pensar por conta própria e saber agir bem.'],
      ],
      rest: [
        ['Hoje eu descansei tão bem!', 'Quando recuperar as forças, quero tentar mil coisas de novo!'],
        ['Se esforçar é importante, mas saber descansar também é essencial.', 'Depois de uma pausa, minha cabeça ficou bem mais leve.'],
        ['Cuidar do próprio ritmo também faz parte de crescer, né?', 'Quero continuar firme no que faço, sem exagerar demais.'],
      ],
    },

    dailyHighLines: {
      '知性': 'Ultimamente, cada livro que leio faz surgir um monte de perguntas novas na minha cabeça.',
      '武術': 'Quando me lembro do primeiro dia de treino, parece que eu mudei tanto.',
      '魔力': 'Feitiços que antes pareciam impossíveis já estão ficando naturais para mim.',
      '芸術': 'O mestre disse que minhas pinturas já estão ganhando uma marca bem minha!',
      '社交': 'Conversando com tanta gente, percebi como cada pessoa enxerga o mundo do seu próprio jeito.',
      '魅力': 'Talvez ser fiel a quem eu sou seja o mais importante de tudo.',
      '体力': 'Coisas que antes me deixavam sem fôlego hoje consigo fazer com tranquilidade.',
    },

    earlyTrustLines: {
      low: [
        'Ainda fico um pouquinho nervosa… mas espero me acostumar aos poucos.',
        'Ainda tem tanta coisa que eu não conheço sobre a vida nesta casa.',
        'Ehehe… Ainda fico meio sem jeito por aqui.',
      ],
      warming: [
        'Acho que já estou começando a me sentir em casa por aqui.',
        'Passar mais tempo com você me deixa bem mais tranquila.',
        'No começo eu estava nervosa, mas agora fico animada com cada dia.',
      ],
    },

    lowTrustLines: [
      'Queria que você me perguntasse como eu estou de vez em quando.',
      'Ultimamente, tenho me sentido um pouquinho sozinha.',
      'Seria tão bom se a gente pudesse conversar mais juntos.',
    ],

    specialQuotes: {
      '「新しい暮らし、わくわくするね！」': '“Estou tão animada com a nossa vida nova!”',
      '「少し疲れちゃった。次は休む時間もほしいな……」': '“Cansei um pouquinho… Na próxima, queria um tempinho para descansar…”',
      '「最近、ちょっと気持ちが落ち着かないの。」': '“Ultimamente, meu coração anda meio inquieto.”',
      'あなたと一緒なら、どんな未来も楽しみ！': 'Com você ao meu lado, qualquer futuro me deixa animada!',
    },

    events: {
      injury: {
        title: 'Lesão no Treino',
        description: 'Por insistir demais mesmo exausta, ela acabou machucando o pé. Precisa de cuidados e repouso, mas não ficará nenhuma sequela.',
        opening: ['Acho que exagerei um pouquinho…'],
        choices: [
          { label: 'Passar no médico para tratar' },
          { label: 'Descansar quietinha em casa' },
        ],
        outcome: 'Com cuidados e descanso tranquilo, ela foi recuperando o ânimo aos poucos.',
        reactions: ['Obrigada. Depois de descansar um pouco, vou conseguir me esforçar de novo.'],
      },
      teacher: {
        title: 'Elogio na Academia',
        description: 'Durante uma aula preparatória na Academia Real de Lieverk, o professor olhou a tarefa de aritmética dela e elogiou seu empenho.',
        opening: [
          'O professor me elogiou! A questão era bem difícil, então fiquei muito feliz!',
          'Só que ainda tem partes que eu não entendi direito. O que eu deveria fazer agora?',
        ],
        choices: [
          {
            label: 'Vamos tentar questões um pouco mais difíceis',
            outcome: 'De volta em casa, ela revisou a aula e encarou exercícios ainda mais difíceis. Entendeu bem melhor, mas pensar tanto deixou sua cabeça um pouco cansada.',
            reactions: ['Nossa, é difícil! Mas o que eu não entendia há pouco já está começando a fazer sentido. Quero continuar mais um pouco.'],
          },
          {
            label: 'Agradeça ao professor com carinho',
            outcome: 'Ela agradeceu ao professor com um sorriso sincero. Ele respondeu com simpatia e disse que ela pode tirar dúvidas sempre que precisar.',
            reactions: ['Ainda bem que eu agradeci direitinho! Sinto que ficou bem mais fácil conversar com o professor agora!'],
          },
        ],
      },
      workfail: {
        title: 'Um Pequeno Deslize no Mercado',
        description: 'Ela entregou uma encomenda na banca errada do distrito comercial. O comerciante da Guilda dos Mercadores do Lago se ofereceu para resolver tudo junto com ela.',
        opening: [
          'Entreguei no lugar errado… O dono da loja nem ficou bravo, mas acabei dando trabalho.',
          'O que eu faço agora…?',
        ],
        choices: [
          {
            label: 'Peça desculpas direitinho e entregue de novo junto com ele',
            outcome: 'Ela pediu desculpas ao dono da banca e ao cliente, depois levou o pacote ao lugar certo. Deu trabalho, mas cumpriu sua responsabilidade até o fim.',
            reactions: ['Ainda bem que pedi desculpas e ajudei até terminar. Quando a gente erra, o mais importante é não fugir.'],
          },
          {
            label: 'Cubra o prejuízo e respire fundo para seguir em frente',
            outcome: 'Ela pagou a pequena despesa do engano e acertou tudo com o comerciante. Depois, descansou um pouco para acalmar o coração.',
            reactions: ['Custou um dinheirinho, mas fico aliviada de ter resolvido tudo certinho. Da próxima vez vou conferir bem o endereço.'],
          },
        ],
      },
      friend: {
        title: 'Nova Amizade na Praça do Relógio',
        description: 'Na Feira da Primavera, na praça central da torre do relógio, uma criança da mesma idade puxou conversa com ela.',
        opening: [
          'Uma pessoa da minha idade veio falar comigo na praça! Queria conversar mais.',
          'Acabamos de nos conhecer… Como a gente faz para virar amigas?',
        ],
        choices: [
          {
            label: 'Que tal passearem pela feira juntas?',
            outcome: 'Ela percorreu as barraquinhas com a nova amiga, conversando sobre comidas favoritas e o dia a dia. Sem perceber, toda a timidez do começo desapareceu.',
            reactions: ['A gente conversou tanto! Até combinamos de nos encontrar de novo outro dia.'],
          },
          {
            label: 'Que tal convidá-la para visitar nossa casa?',
            outcome: 'Ela convidou a nova amiga para ir até sua casa. Dias depois, preparou chá e doces e a recebeu com um sorriso tímido e orgulhoso.',
            reactions: ['Conversar com calma em casa foi tão gostoso! Obrigada por deixar eu convidá-la.'],
          },
        ],
      },
      dream_young: {
        title: 'Sonhos para o Futuro · 12–13 anos',
        description: 'À janela no fim da tarde, ela observa as ruas da Capital Real, onde cavaleiros, mercadores e artesãos passam sem parar.',
        opening: [
          'Os adultos sabem fazer tantas coisas diferentes, né?',
          'Quando eu crescer, será que também vou conseguir fazer algo incrível?',
        ],
        choices: [
          {
            label: 'Vamos descobrir aos poucos o que você ama fazer',
            outcome: 'Ela sorriu aliviada e começou a falar animada sobre o que anda curtindo e tudo o que quer experimentar.',
            reactions: ['Verdade, eu não preciso decidir hoje! Quero descobrir um monte de coisas daqui para frente!'],
          },
          {
            label: 'Vamos começar estudando um pouco de tudo',
            outcome: 'Ela abriu livros sobre ofícios e lugares que não conhecia. Aprender era divertido, mas a imensidão do mundo a deixou um pouco impressionada.',
            reactions: ['Existe tanta coisa que eu não conhecia! Decorar tudo parece difícil, mas dá uma empolgação gostosa!'],
          },
          {
            label: 'Vamos visitar vários ofícios juntos qualquer dia',
            outcome: 'Vocês caminharam pela Capital Real ouvindo comerciantes e artesãos falarem sobre o trabalho de cada dia.',
            reactions: ['Cada pessoa faz um trabalho tão diferente! Hoje ouvi tantas histórias novas!'],
          },
        ],
      },
      dream_middle: {
        title: 'Sonhos para o Futuro · 14–15 anos',
        description: 'Relembrando seus estudos e experiências de trabalho até aqui, ela passou a refletir mais a sério sobre o próprio futuro.',
        opening: [
          'Antes, eu achava que crescer significava poder me tornar qualquer coisa.',
          'Mas escolher um caminho também significa abrir mão dos outros, né?',
          'Como será que a gente descobre qual caminho realmente combina com a gente?',
        ],
        choices: [
          {
            label: 'Sem pressa — pense no que você mais valoriza',
            outcome: 'Ela relembrou os momentos que a deixaram feliz e orgulhosa. Ainda não veio uma resposta definitiva, mas seu coração ficou mais leve.',
            reactions: ['Ainda não sei decidir… mas vou pensar com calma no que eu realmente quero guardar com carinho.'],
          },
          {
            label: 'Continue estudando para manter suas opções abertas',
            outcome: 'Ela reuniu anotações sobre diversas profissões e os conhecimentos necessários. Aprendeu muito, embora sentisse um pouco mais o peso do futuro.',
            reactions: ['Para qualquer caminho, saber mais sempre ajuda. Dá trabalho, mas vou me preparar aos poucos.'],
          },
          {
            label: 'Vamos conhecer de perto os ofícios que despertam seu interesse',
            outcome: 'Vocês visitaram várias oficinas e guildas em Lieverk, ouvindo tanto as alegrias quanto as dificuldades de quem trabalha lá.',
            reactions: ['Tem tanta coisa que só olhando de fora a gente não vê. Que bom que ouvimos as histórias deles!'],
          },
        ],
      },
      dream_mature: {
        title: 'Sonhos para o Futuro · 16–17 anos',
        description: 'Com a maioridade se aproximando, ela passa cada vez mais momentos refletindo em silêncio sobre o futuro.',
        opening: [
          'Logo vou chegar à idade de tomar minhas próprias decisões.',
          'Fico animada, mas também dá um pouco de medo. Nada garante que o caminho escolhido vá dar certo…',
          'Ei, como você acha que eu devo encarar um sentimento assim?',
        ],
        choices: [
          {
            label: 'Qualquer caminho que você escolher será uma experiência valiosa',
            outcome: 'Depois de pensar por um instante, ela assentiu em silêncio. A apreensão não sumiu de vez, mas o medo de escolher por si mesma diminuiu.',
            reactions: ['Posso até tropeçar às vezes, mas isso também faz parte da minha vida. …Sim, quero escolher por conta própria.'],
          },
          {
            label: 'Aproveite este tempo para reunir o conhecimento necessário',
            outcome: 'Ela pesquisou sobre trabalho e vida adulta e anotou o que precisava preparar. Viu com mais clareza o que fazer, sentindo também o peso da responsabilidade.',
            reactions: ['Estar preparada traz um pouco de paz. Tem bastante coisa para fazer, então vou um passo de cada vez.'],
          },
          {
            label: 'Vamos conversar com pessoas que já seguem esses caminhos',
            outcome: 'Vocês conversaram com artesãos, mercadores e membros da academia. Ela conheceu não só o orgulho deles, mas também os desafios de cada profissão.',
            reactions: ['Ninguém tinha total certeza no começo, né? Acho que posso ir avançando aos poucos também.'],
          },
        ],
      },
      festival: {
        title: 'Festival da Colheita',
        description: 'Grãos e frutas vindos das Planícies de Verden enchem a praça central, enquanto a música dos artesãos ecoa pelo ar de outono.',
        opening: [
          'Olha! O Festival da Colheita começou de novo este ano!',
          'Tem barraquinhas deliciosas e artistas de rua por toda parte. Como a gente aproveita o dia hoje?',
        ],
        choices: [
          {
            label: 'Aproveitar as barraquinhas juntos',
            outcome: 'Vocês provaram pratos quentinhos e doces assados enquanto passeavam pela praça animada.',
            reactions: ['Estava tudo uma delícia! Passear pelo festival com você foi a melhor parte!'],
          },
          {
            label: 'Assistir com atenção aos artistas de rua',
            outcome: 'Ela observou atentamente os músicos e malabaristas, admirando cada gesto feito para encantar o público.',
            reactions: ['Que incrível! Com um pequeno gesto ou expressão, eles conseguem alegrar tanta gente.'],
          },
          {
            label: 'Dar uma mãozinha em uma barraquinha movimentada',
            outcome: 'Ela ajudou em uma barraca cheia de fregueses e recebeu um pagamento generoso quando o movimento acalmou.',
            reactions: ['Foi bem corrido, mas conversar com os clientes foi divertido! E ainda ganhei pelo trabalho.'],
          },
        ],
      },
      library: {
        title: 'Registros Antigos da Biblioteca',
        description: 'Na biblioteca da Academia Real de Lieverk, mostraram a ela antigos registros botânicos deixados pelos elfos da Floresta de Abetos Negros.',
        opening: [
          'Disseram que este livro é antiquíssimo! Além de plantas, tem uns símbolos misteriosos anotados nele.',
          'Já que temos a chance, por onde eu devo começar a ler?',
        ],
        choices: [
          {
            label: 'Ler primeiro os registros de plantas com calma',
            outcome: 'Ela decifrou as letras antigas uma a uma e anotou no caderno as características e os usos de cada planta.',
            reactions: ['Tinha tantas plantas que eu nunca tinha visto! Deu trabalho para ler, mas aprendi demais.'],
          },
          {
            label: 'Investigar o significado dos símbolos misteriosos',
            outcome: 'Com a ajuda do bibliotecário, ela pesquisou os símbolos e descobriu que faziam parte de uma antiga fórmula mágica.',
            reactions: ['Então era assim que registravam magias antigamente! Não entendi tudo, mas achei fascinante!'],
          },
        ],
      },
      spark: {
        title: 'Uma Pequena Fórmula de Luz',
        description: 'No curso preparatório de magia, ela conseguiu acender uma pequena luminária com uma fórmula básica. O professor disse que foi fruto de prática cuidadosa.',
        opening: [
          'Olha! A luminária acendeu direitinho!',
          'Treinei tantas vezes que estou radiante! O que eu tento agora?',
        ],
        choices: [
          {
            label: 'Praticar para manter a luz firme e estável',
            outcome: 'Ela repetiu a fórmula verificando o brilho e a duração, até a luz se manter constante.',
            reactions: ['Acho que ficou bem mais estável agora! Cansei um pouco, mas valeu muito a pena praticar.'],
          },
          {
            label: 'Explicar como funciona para os colegas',
            outcome: 'Ela mostrou o passo a passo da fórmula aos amigos e tirou dúvidas enquanto praticavam juntos.',
            reactions: ['Explicar é mais difícil do que parece! Mas ver todo mundo entendendo me deixou muito feliz!'],
          },
        ],
      },
      gallery: {
        title: 'Exposição do Bairro dos Artesãos',
        description: 'Na exposição de outono da Guilda dos Artesãos de Lieverk, o mestre da oficina elogiou a pintura dela e sugeriu que a exibisse.',
        opening: [
          'O mestre perguntou se eu não quero expor uma das minhas pinturas!',
          'Fiquei feliz, mas mostrar meu quadro para desconhecidos dá um frio na barriga… O que eu faço?',
        ],
        choices: [
          {
            label: 'Criar coragem e inscrever o quadro na exposição',
            outcome: 'Ela retocou a tela, providenciou uma moldura simples e deixou tudo pronto para a exposição, com um pequeno custo.',
            reactions: ['Meu quadro vai mesmo ficar exposto! Meu coração está disparado pensando em quem vai vê-lo.'],
          },
          {
            label: 'Mostrar primeiro para os amigos',
            outcome: 'Ela mostrou a pintura aos amigos e ouviu com carinho o que chamou a atenção deles.',
            reactions: ['Foi tão bom ouvir a opinião dos meus amigos! Eles repararam até em detalhes que eu nem tinha notado.'],
          },
        ],
      },
      knight: {
        title: 'Torneio de Aprendizes do Carvalho Branco',
        description: 'No campo de treino de outono, um instrutor da Ordem do Carvalho Branco a convidou para uma luta amistosa com espada de madeira.',
        opening: [
          'O instrutor me convidou para participar de um combate amistoso!',
          'Parece que tem aprendizes bem fortes, então estou meio nervosa. O que eu devo fazer?',
        ],
        choices: [
          {
            label: 'Entrar no combate e testar sua força atual',
            outcome: 'Empunhando a espada de madeira, ela aceitou o desafio. Mesmo pressionada pelo adversário, lutou com garra até o fim.',
            reactions: ['Foi bem mais difícil do que eu imaginava! Mas enfrentar alguém de verdade me ensinou tanta coisa.'],
          },
          {
            label: 'Ouvir bem as orientações do instrutor primeiro',
            outcome: 'Ela cumprimentou com cortesia o instrutor e os participantes, observando as demonstrações de postura e manejo da espada.',
            reactions: ['Não basta só ter força com a espada — o respeito pelo oponente também conta muito. Que bom ter aprendido isso.'],
          },
        ],
      },
      merchant: {
        title: 'Preços no Mercado do Lago',
        description: 'No cais do Lago Elsen, um mercador da Guilda dos Mercadores do Lago propôs que ela experimentasse definir o preço de mercadorias recém-chegadas.',
        opening: [
          'Um mercador me pediu para pensar por quanto deveríamos vender estes produtos.',
          'Como será que se decide um preço justo? Parece mais complicado do que eu pensava.',
        ],
        choices: [
          {
            label: 'Conversar com o mercador e tentar negociar na prática',
            outcome: 'Ela conferiu o custo e a qualidade dos produtos, negociou com um comprador sob o olhar atento do mercador e recebeu uma gratificação pela ajuda.',
            reactions: ['Fiquei nervosa, mas me ouviram direitinho! E ainda recebi um pagamento por ter ajudado.'],
          },
          {
            label: 'Perguntar primeiro como funcionam compra e precificação',
            outcome: 'Ela fez perguntas ao mercador e aprendeu como o preço de compra, o transporte e a margem de venda se equilibram.',
            reactions: ['Não é só vender caro — existe muita conta e confiança por trás de cada negócio.'],
          },
        ],
      },
      rain: {
        title: 'Abrigo da Chuva na Casa de Enxaimel',
        description: 'Numa tarde em que a chuva tamborila nas telhas avermelhadas, ela olha pela janela querendo ouvir uma velha história de Lieverk.',
        opening: [
          'A chuva não parece que vai parar tão cedo, né?',
          'Ei, você conhece histórias antigas da Capital Real? Ou a gente faz alguma coisa juntos aqui dentro?',
        ],
        choices: [
          {
            label: 'Contar uma história antiga da Capital Real',
            outcome: 'Sentados perto da janela, vocês conversaram sobre velhas histórias de Lieverk enquanto a chuva embalava a tarde tranquila.',
            reactions: ['Eu não conhecia essa história! Conta mais — dias de chuva ficam tão gostosos quando passamos assim.'],
          },
          {
            label: 'Pintar juntos enquanto chove',
            outcome: 'Vocês espalharam papel e tintas para pintar a rua molhada pela chuva, enquanto ela olhava pela janela ajustando cada tom.',
            reactions: ['A paisagem de dia chuvoso é linda quando a gente olha bem. Pintar com você foi tão divertido!'],
          },
        ],
      },
      homesick: {
        title: 'Uma Noite de Inverno Meio Solitária',
        description: 'Numa noite de neve, junto à lareira da casa de dois andares, ela observa as chamas com um olhar um pouco melancólico.',
        opening: [
          'Faz tempo que a gente não conversa com calma, né?',
          'Eu sei que andamos ocupados… mas hoje podemos ficar um pouquinho mais juntos?',
        ],
        choices: [
          {
            label: 'Claro — vamos conversar sem pressa hoje à noite',
            outcome: 'Sentados perto do fogo quentinho, vocês conversaram longamente sobre os últimos dias e lembranças simples.',
            reactions: ['Fiquei tão feliz de conversar bastante com você. Meu peito ficou quentinho de novo.'],
          },
          {
            label: 'Amanhã vamos sem exageros e descansamos um pouco',
            outcome: 'Tranquilizada pela promessa de um dia calmo amanhã, ela foi dormir mais cedo e teve um sono profundo no quarto aquecido.',
            reactions: ['Obrigada. Amanhã vamos com calma, tá? Hoje acho que vou dormir bem tranquila.'],
          },
        ],
      },
      birthday: {
        title: 'Presente do Festival das Lanternas',
        description: 'No solstício de inverno, luzes cálidas brilham nas janelas da Capela da Lanterna. É o dia de oferecer um presente de gratidão a alguém querido.',
        opening: [
          'Estou em dúvida sobre o que escolher para o presente do Festival das Lanternas.',
          'Quero dizer obrigada a alguém que sempre cuida de mim. O que será que deixaria essa pessoa feliz?',
        ],
        choices: [
          {
            label: 'Escolher materiais de pintura juntos para presentear',
            outcome: 'Na loja de materiais, vocês aprenderam sobre pigmentos e pincéis ao escolher um presente para um amigo que ama pintar. Ela o entregou com palavras de gratidão.',
            reactions: ['Que bom que adorou! Aprendi tanto sobre pincéis que até me deu vontade de usar também.'],
          },
          {
            label: 'Escolher um livro especial para presentear',
            outcome: 'Procurando na livraria o livro ideal, ela mesma descobriu assuntos novos. Quem recebeu o presente agradeceu com um largo sorriso.',
            reactions: ['Escolher um livro pensando em alguém é tão gostoso! Acabei descobrindo várias coisas novas também.'],
          },
          {
            label: 'Escrever uma carta de coração aberto',
            outcome: 'Ela abriu uma folha de papel e colocou no texto toda a gratidão que normalmente ficava com vergonha de dizer. Ao entregar a carta, sorriu aliviada.',
            reactions: ['Fiquei meio sem jeito, mas que bom que consegui mostrar o que sentia. Não precisa gastar dinheiro para dar algo especial.'],
          },
        ],
      },
      lake: {
        title: 'Festival do Lago Elsen',
        description: 'No verão, barquinhos e lanternas flutuantes iluminam o Lago Elsen, enquanto um concerto ao ar livre embala a margem.',
        opening: [
          'Quantas luzes sobre o lago! Que vista linda!',
          'Podemos passear de barquinho ou ouvir música lá perto da margem. Qual a gente escolhe?',
        ],
        choices: [
          {
            label: 'Aproveitar um passeio de barquinho juntos',
            outcome: 'Vocês alugaram um pequeno barco de madeira e deslizaram entre as lanternas refletidas na água, sentindo a brisa fresca da noite.',
            reactions: ['Ver as luzes de dentro da água é ainda mais bonito! Nunca vou esquecer esta noite.'],
          },
          {
            label: 'Ouvir o concerto ao ar livre à beira do lago',
            outcome: 'Ela escutou encantada o som dos vários instrumentos junto à água e depois trocou impressões com quem estava por perto.',
            reactions: ['Aquela melodia era maravilhosa! Cada instrumento tem uma voz tão própria, né?'],
          },
        ],
      },
      spring: {
        title: 'Novo Período de Primavera',
        description: 'A primavera chegou trazendo um novo período na Academia Real de Lieverk. O professor conversou com ela sobre o que estudar a seguir.',
        opening: [
          'Um novo período vai começar! O professor pediu para eu pensar no que quero estudar agora.',
          'Posso me aprofundar em algo mais difícil ou estudar junto com os colegas. O que você acha?',
        ],
        choices: [
          {
            label: 'Encarar um novo desafio de estudo',
            outcome: 'Seguindo o conselho do professor, ela escolheu um tema mais exigente e reuniu livros para mergulhar de cabeça.',
            reactions: ['Tem partes difíceis, mas aprender algo novo é gostoso demais. Vou avançando aos poucos!'],
          },
          {
            label: 'Estudar junto com os colegas',
            outcome: 'Ela se reuniu com colegas de estudo para trocar perguntas e explicações, e a conversa fluiu alegremente enquanto se ajudavam.',
            reactions: ['Percebi coisas que sozinha eu nunca teria notado! Estudar em grupo também é ótimo.'],
          },
        ],
      },
      forest: {
        title: 'Aula de Coleta nos Abetos Negros',
        description: 'No curso de verão da “Corvo Errante”, na entrada da Floresta de Abetos Negros, um guia experiente ensina a identificar plantas silvestres.',
        opening: [
          'O guia disse que existem muitas plantas parecidas na floresta.',
          'Algumas podem até ser perigosas se a gente confundir. O que eu devo focar em aprender hoje?',
        ],
        choices: [
          {
            label: 'Treinar bem como diferenciar cada planta',
            outcome: 'Orientada pelo guia, ela observou folhas e caules com atenção, praticando a coleta segura enquanto caminhava pelas trilhas.',
            reactions: ['Mesmo as plantas quase iguais têm diferenças quando a gente olha direito. Sempre vou conferir bem antes de colher!'],
          },
          {
            label: 'Ouvir histórias e lendas da floresta',
            outcome: 'À sombra fresca das árvores, ela ouviu relatos sobre a fauna e antigas lendas da mata, sentindo-se totalmente à vontade.',
            reactions: ['Quantas histórias incríveis existem nessa floresta! É um lugar mágico — quero voltar um dia.'],
          },
        ],
      },
    },

    birthdays: {
      13: {
        title: 'A Primeira Festa de Aniversário',
        lines: [
          'Um aroma doce de bolos assados se espalha pela casinha em Lieverk, onde flores e um bolo de aniversário enfeitam a mesa.',
          '“Nossa! Você preparou tudo isso para mim?”',
          '“Obrigada! Já fiz treze anos… Nem parece verdade ainda!”',
          '“Tenho certeza de que nunca vou esquecer o dia de hoje!”',
          'O riso alegre dela ecoou com calor por todo o quarto iluminado.',
        ],
      },
      14: {
        title: 'Um Buquê e um Pequeno Presente',
        lines: [
          'Num quarto banhado pela luz suave da primavera, ela recebe um buquê de flores e um pequeno pacote embrulhado com carinho.',
          '“Ué, é para mim? …Obrigada.”',
          '“No ano passado eu fiquei tão agitada que prometi me comportar com mais calma desta vez…”',
          '“Ehehe… Não adianta, estou feliz demais!”',
          'Em seu sorriso levemente tímido brilhava um traço de amadurecimento que não existia um ano antes.',
        ],
      },
      15: {
        title: 'Hoje Sou Eu Quem Prepara',
        lines: [
          'Desde cedo no dia do aniversário, ela ficou ocupada na cozinha. Sobre a mesa, há pratos um pouco desiguais, mas feitos com todo carinho.',
          '“Hoje, eu também queria fazer algo por você.”',
          '“Você sempre comemora comigo, então queria dizer obrigada do meu jeitinho.”',
          '“Ainda não cozinho muito bem… mas come comigo?”',
          'Mais do que o sabor da comida, aquele gesto carinhoso tornou o aniversário inesquecível.',
        ],
      },
      16: {
        title: 'Um Aniversário Animado',
        lines: [
          'Neste aniversário, amigos da mesma idade que ela conheceu na Capital Real vieram comemorar. A mesa se encheu de risadas mais vivas do que nunca.',
          '“Nunca imaginei que viria tanta gente!”',
          '“Que coisa boa… Pessoas que eu nem conhecia há alguns anos hoje são amigos tão queridos.”',
          '“Passar este dia com todo mundo me deixa muito feliz!”',
          'Aos poucos, o mundo dela se abria muito além das portas de casa.',
        ],
      },
      17: {
        title: 'Promessa Sob o Céu Estrelado',
        lines: [
          'Na noite do aniversário, depois que a comemoração termina, ela fica no jardim olhando para o céu estrelado em silêncio.',
          '“Já tenho dezessete anos… Falta só mais um para fazer dezoito.”',
          '“Como será que eu vou estar nesta época no ano que vem?”',
          '“Mas, seja qual for o futuro que me espera, eu nunca vou esquecer o tempo que passei aqui.”',
          'Sorrindo suavemente, ela contemplou a luz das estrelas por um longo instante.',
        ],
      },
    },

    growthNotices: {
      14: {
        title: 'Marco do Crescimento',
        lines: [
          'Ela completou catorze anos. Com tudo o que vocês cultivaram até aqui, seus pontos fortes começam a se destacar.',
          'Quando quiser conferir possíveis caminhos para o futuro, abra “Caminhos” a qualquer momento.',
        ],
      },
      16: {
        title: 'Preparativos para o Amanhã',
        lines: [
          'Ela completou dezesseis anos — faltam apenas dois anos até completar dezoito.',
          'Relembre as habilidades desenvolvidas até agora e decida como aproveitar estes dois anos finais.',
          'Você pode consultar os requisitos de cada carreira em “Caminhos” sempre que quiser.',
        ],
      },
    },

    turningEvents: {
      14: [
        {
          name: 'Dúvida Sobre o Próprio Talento',
          speech: 'Me esforcei tanto… mas ultimamente não consigo fazer direito o que antes eu fazia bem.\nSerá que devo continuar assim mesmo…?',
          intro: 'Ela perdeu momentaneamente a confiança naquilo que era seu maior talento.',
          closing: '',
        },
        {
          name: 'Uma Nova Possibilidade',
          speech: 'Ainda gosto muito do que sempre amei… mas ultimamente outra coisa tem chamado minha atenção.\nQuero tentar algo novo — só não quero desistir fácil de tudo o que já conquistei…',
          intro: 'A curiosidade dela mudou de direção, despertando um novo talento.',
          closing: '',
        },
        {
          name: 'Despesa Inesperada',
          speech: 'Ei, preciso de alguns materiais importantes para continuar aprendendo daqui para frente…\nSó que custa mais caro do que eu pensava. Desculpa…\nTambém vou me esforçar para ajudar no que eu puder.',
          intro: 'Surgiu um gasto imprevisto com ferramentas e materiais para os estudos dela.',
          closing: 'O Ouro diminuiu (perda padrão: 100G).',
        },
        {
          name: 'Limite do Corpo e da Mente',
          speech: 'Ultimamente, mesmo quando quero me esforçar, meu corpo não acompanha…\nAcho que fiquei cansada demais. O que eu devo fazer…?',
          intro: 'Ela está sentindo um cansaço profundo no corpo e na mente.',
          closing: 'Considere dar a ela um tempo de descanso em breve.',
        },
      ],
      16: [
        {
          name: 'Um Novo Talento Floresce',
          speech: 'Sabe, ultimamente uma coisa em que eu sempre achei que era ruim começou a ficar super divertida!\nAinda não sou ótima nisso… mas parece que descobri um lado novo de mim mesma!',
          intro: 'Uma nova possibilidade floresceu dentro dela.',
          closing: '',
        },
        {
          name: 'Horizontes Mais Amplos',
          speech: 'Continuo gostando muito do que sempre amei, mas agora quero me desafiar em áreas novas também.\nE claro que não esqueci nada do que me esforcei para aprender!',
          intro: 'Os interesses dela se expandiram para uma nova área.',
          closing: '',
        },
        {
          name: 'Esforços Dando Frutos',
          speech: 'Que bom que eu continuei…! Sinto que finalmente ganhei um pouco mais de confiança em mim mesma!\nDaqui para frente, quero continuar cuidando com carinho do que eu amo.',
          intro: 'Todo o esforço constante dela amadureceu em um crescimento sólido.',
          closing: '',
        },
      ],
    },

    previousTurning14: [
      {
        name: 'Insegurança no Ponto Forte',
        speech: 'Ultimamente, justamente o que eu fazia melhor não tem dado certo… Perdi um pouco da confiança.',
        intro: 'Ela parece ter perdido um pouco de confiança em sua melhor habilidade.',
        closing: 'Momentos difíceis também fazem parte do crescimento.',
      },
      {
        name: 'Broto de um Novo Talento',
        speech: 'Ultimamente, algo que eu quase nunca tinha tentado ficou muito divertido! Até eu estou surpresa.',
        intro: 'Um novo talento brotou em uma área inesperada.',
        closing: 'As possibilidades dela estão se ampliando aos poucos.',
      },
      {
        name: 'Novos Interesses',
        speech: 'Antes eu só pensava em uma coisa, mas agora tantas outras áreas chamam minha atenção!',
        intro: 'A curiosidade dela se voltou para novos horizontes.',
        closing: 'Pense em como deseja guiá-la daqui para frente.',
      },
      {
        name: 'Um Pequeno Salto',
        speech: 'Escuta! Ultimamente consigo fazer muito mais coisas bem do que antes. Estou ficando mais confiante!',
        intro: 'As experiências acumuladas se uniram, gerando um avanço no ponto forte dela.',
        closing: 'O esforço constante dela começa a dar frutos.',
      },
    ],

    previousTurning16: [
      {
        name: 'Um Grande Obstáculo',
        speech: 'Ei… ultimamente não consigo fazer direito o que antes eu dominava. Dá um pouco de medo… mas quero tentar mais uma vez.',
        intro: 'Ela encontrou um grande obstáculo em sua melhor área.',
        closing: 'Faltam dois anos até os dezoito. Repense o plano para esta reta final.',
      },
      {
        name: 'Talento Oculto Desperta',
        speech: 'Escuta! Algo em que eu nunca tinha reparado de repente deu certo! Eu nem sabia que tinha esse dom!',
        intro: 'Um talento inesperado despertou dentro dela.',
        closing: 'Aproveitar esse novo dom ou seguir o plano anterior — decida como viver estes dois anos finais.',
      },
      {
        name: 'Mudança de Valores',
        speech: 'Ultimamente passei a me interessar por coisas bem diferentes, e até o que eu amava parece ter mudado um pouco. Até eu acho curioso…',
        intro: 'Uma grande mudança chegou aos interesses e valores dela.',
        closing: 'Faltam dois anos até os dezoito. Imagine o novo futuro à frente.',
      },
      {
        name: 'Salto de Talento',
        speech: 'Coisas que antes eu não conseguia de repente começaram a dar certo! Sinto que posso encarar desafios ainda maiores!',
        intro: 'Toda a experiência acumulada floresceu de maneira surpreendente.',
        closing: 'Veja como aproveitar melhor esse crescimento nos dois anos finais.',
      },
    ],

    openingV3: [
      { title: 'Prazer em Conhecer', text: 'Capital Real de Lieverk, no Reino de Elsen. Numa tarde de inverno de sol suave, chega à sua casa uma garota — a filha que um velho amigo confiou aos seus cuidados.' },
      { title: 'Prazer em Conhecer', text: '“C-com licença… muito prazer! Obrigada por me receber. Conto com você a partir de hoje!”' },
      { title: 'Prazer em Conhecer', text: 'Segurando uma pequena mala de viagem, ela mantém a postura bem ereta, meio nervosa. Quando você sorri com gentileza, ela relaxa aliviada e retribui o sorriso.' },
      { title: 'Prazer em Conhecer', text: '“A Capital Real é bem maior do que eu imaginava! Ops… quero dizer, é realmente grandiosa!\nEhehe… Fiquei pensando que precisava me comportar direitinho.”' },
      { title: 'Prazer em Conhecer', text: '“Sabe, eu ainda não sei direito o que quero ser quando crescer.\nMas quero experimentar de tudo! Estudar, trabalhar… esta cidade parece cheia de coisas incríveis!”' },
      { title: 'Prazer em Conhecer', text: 'Nos olhos dela, o nervosismo inicial já deu lugar ao brilho vivo da curiosidade.' },
      { title: 'Prazer em Conhecer', text: '“Um dia, quero dizer com orgulho: ‘Este é o meu caminho!’\nEntão… você cuida de mim até eu fazer dezoito anos?”' },
      { title: 'Prazer em Conhecer', text: '' },
      { title: 'Prazer em Conhecer', text: '“Ehehe… obrigada! Vamos nos dar muito bem!”' },
    ],

    openingV2: [
      { title: 'Capital Real de Lieverk', text: 'À margem sul do Lago Elsen estende-se Lieverk, a Capital Real do Reino de Elsen. Sob o som dos sinos da torre do relógio, as pessoas estudam, trabalham e perseguem seus sonhos. Um dia, uma carta chega à sua porta.' },
      { title: 'Carta de um Velho Amigo', text: 'O remetente era um amigo de longa data.\n“Perdoe-me pelo pedido repentino. Por questões familiares, você poderia cuidar da minha filha por algum tempo?”' },
      { title: 'Carta de um Velho Amigo', text: '“Ela acaba de fazer doze anos — ainda é cedo demais para decidir seu futuro. Durante os seis anos até completar dezoito, ficarei imensamente grato se você puder acompanhá-la enquanto ela encontra o próprio caminho.”' },
      { title: 'Carta de um Velho Amigo', text: 'Você aceitou o pedido do velho amigo. Pouco tempo depois, chegou o dia de a garota vir para a Capital Real.' },
      { title: 'Prazer em Conhecer', text: 'No ar límpido do inverno, a luz suave da tarde entra pela rua. Uma garota chega à sua casa com uma pequena mala, de postura ereta e um pouco nervosa.' },
      { title: 'Prazer em Conhecer', text: '“C-com licença… muito prazer! Obrigada por me receber. Conto com você!”' },
      { title: 'Prazer em Conhecer', text: '“A Capital Real é bem maior do que eu imaginava! Ops… quero dizer, é muito grande!”' },
      { title: 'Prazer em Conhecer', text: 'Vendo-a se corrigir às pressas, você sorri, e ela ri um pouco envergonhada.' },
      { title: 'Prazer em Conhecer', text: '“Ehehe… Fiquei pensando que precisava agir direitinho. Sabe, eu ainda não sei direito o que quero ser no futuro.”' },
      { title: 'Prazer em Conhecer', text: '“Mas quero tentar de tudo! Estudar, trabalhar… esta cidade tem tanta coisa interessante!”' },
      { title: 'Prazer em Conhecer', text: 'Nos olhos dela, o brilho da curiosidade substituiu o nervosismo de antes.' },
      { title: 'Prazer em Conhecer', text: '“Como serão os nossos dias nos próximos seis anos?”' },
      { title: 'Prazer em Conhecer', text: 'Assim começou a nova vida de vocês dois. O que ela vai aprender, quem vai conhecer e qual futuro escolherá dependem dos dias que virão.' },
      { title: 'Prazer em Conhecer', text: '“Ah, verdade! Vamos nos dar muito bem daqui para frente!”' },
    ],

    openingV1: [
      { title: 'Capital Real de Lieverk', text: 'À margem sul do Lago Elsen estende-se Lieverk, a Capital Real do Reino de Elsen.' },
      { title: 'Capital Real de Lieverk', text: 'Sob o som dos sinos da torre do relógio, as pessoas estudam, trabalham e seguem seus sonhos.' },
      { title: 'Capital Real de Lieverk', text: 'Em um canto tranquilo da cidade, uma carta chega até você.' },
      { title: 'Carta de um Velho Amigo', text: 'O remetente era um velho amigo de longa data.' },
      { title: 'Carta de um Velho Amigo', text: '“Perdoe-me por este pedido repentino.”' },
      { title: 'Carta de um Velho Amigo', text: '“Por motivos familiares, você poderia acolher minha filha por algum tempo?”' },
      { title: 'Carta de um Velho Amigo', text: '“Ela faz doze anos este ano — ainda é cedo para decidir o próprio destino.”' },
      { title: 'Carta de um Velho Amigo', text: '“Nos seis anos até os dezoito, ficaria grato se você pudesse acompanhá-la enquanto descobre seu caminho.”' },
      { title: 'Carta de um Velho Amigo', text: 'Você aceitou o pedido do velho amigo.' },
      { title: 'Carta de um Velho Amigo', text: 'Logo chegou o dia da vinda dela para a Capital Real.' },
      { title: 'Prazer em Conhecer', text: 'No ar límpido do inverno, a luz suave da tarde brilha enquanto uma garota chega à sua porta com uma pequena mala.' },
      { title: 'Prazer em Conhecer', text: '“C-com licença… muito prazer! Obrigada por me receber!”' },
      { title: 'Prazer em Conhecer', text: 'Ela mantém a postura ereta, um pouco nervosa.' },
      { title: 'Prazer em Conhecer', text: '“A Capital Real é bem maior do que eu imaginava! Ops… muito grande!”' },
      { title: 'Prazer em Conhecer', text: 'Quando você sorri diante da correção apressada, ela ri sem jeito.' },
      { title: 'Prazer em Conhecer', text: '“Ehehe… Achei que precisava me comportar direitinho.”' },
      { title: 'Prazer em Conhecer', text: '“Sabe, eu ainda não sei bem o que quero ser no futuro.”' },
      { title: 'Prazer em Conhecer', text: '“Mas quero tentar de tudo! Estudar, trabalhar… há tantas coisas legais aqui!”' },
      { title: 'Prazer em Conhecer', text: 'Nos olhos dela brilha agora uma viva curiosidade.' },
      { title: 'Prazer em Conhecer', text: '“Como serão os próximos seis anos?”' },
      { title: 'Prazer em Conhecer', text: 'E assim começa a nova vida de vocês.' },
      { title: 'Prazer em Conhecer', text: 'O que ela vai aprender, quem vai conhecer e o futuro que escolherá dependem destes dias.' },
      { title: 'Prazer em Conhecer', text: '“Ah, verdade! Vamos nos dar muito bem!”' },
    ],

    trust100: {
      title: 'Algo que Eu Queria Te Dizer',
      lines: [
        ['', 'Certa noite, alguém bate suavemente à porta do seu quarto.'],
        ['girl', 'Ei… você pode vir comigo só um minutinho?'],
        ['', 'Guiado por ela até a janela, você vê incontáveis estrelas brilhando no céu noturno.'],
        ['girl', 'As estrelas vistas daqui são tão lindas. Faz tempo que eu queria olhar para elas com você.'],
        ['girl', 'Sabe… logo que eu cheguei aqui, no fundo eu estava um pouco insegura.'],
        ['girl', 'Uma cidade desconhecida, uma casa nova… Eu ficava pensando no que seria de mim.'],
        ['', 'Olhando para fora da janela, ela murmurou baixinho.'],
        ['girl', 'Mas sempre que olho para as estrelas à noite, meu coração fica em paz.'],
        ['girl', 'Mesmo no escuro, sei que sempre existe uma luz ali em cima.'],
        ['', 'Ela se virou para você e sorriu com uma leve timidez.'],
        ['girl', '…Para mim, você também é assim.'],
        ['girl', 'Quando não sei o que fazer ou quando algo dá errado, você continua ao meu lado.'],
        ['girl', 'É por isso que consigo procurar meu próprio caminho sem medo.'],
        ['', 'Do outro lado da janela, uma estrela cintilou em silêncio.'],
        ['girl', 'Obrigada por tudo, de verdade. Continue olhando por mim daqui para frente, tá?'],
        ['', 'No céu que ela contemplava, incontáveis luzes estelares brilhavam suavemente.'],
      ],
    },

    careers: {
      '騎士': {
        name: 'Cavaleira',
        short: 'O caminho da espada dedicado a proteger as pessoas.',
        hint: 'Referência: Marcial 90+ e Vigor 65+. Invista em Marcial e Vigor.',
      },
      '魔術師': {
        name: 'Maga',
        short: 'O caminho da magia e da busca por forças desconhecidas.',
        hint: 'Referência: Magia 90+ e Intelecto 55+. Combine Magia e Estudo.',
      },
      '学者': {
        name: 'Erudita',
        short: 'O caminho do saber profundo para desvendar os mistérios do mundo.',
        hint: 'Referência: Intelecto 95+. Cultive o Intelecto com Estudo.',
      },
      '芸術家': {
        name: 'Artista',
        short: 'O caminho da sensibilidade e da criação de obras belas.',
        hint: 'Referência: Arte 95+. Foque principalmente em Arte.',
      },
      '商人': {
        name: 'Mercadora',
        short: 'O caminho do comércio guiado pelos laços entre pessoas.',
        hint: 'Referência: Social 95+ e Charme 90+. Desenvolva Social e Charme.',
      },
      '一般市民': {
        name: 'Vida Serena',
        short: 'Construir uma vida própria e acolhedora, sem se prender a títulos.',
        hint: 'Caminho seguido quando nenhum dos cinco acima é atingido. Cultive o que ela ama.',
      },
    },

    endingStory: {
      stageLabels: {
        prologue: 'Prólogo',
        career: '18 Anos · Seu Caminho',
        later: 'Anos Depois',
        closing: 'Nova Jornada',
        epilogue: 'Epílogo',
      },
      laterTitle: 'Anos Depois',
      prologue: {
        title: 'A Manhã dos Dezoito Anos',
        body: 'Uma manhã serena amanheceu na Capital Real de Lieverk. A brisa do lago balança as flores na janela, e ao longe ecoam os sinos do mercado. Sobre a mesa descansam lembranças dos seis anos vividos ali. Há seis anos, aos doze anos de idade, ela mal podia imaginar que vida a esperava. Houve dias alegres e dias difíceis; momentos leves e tropeços — e cada um deles virou uma experiência preciosa. Hoje, ela completa dezoito anos. Nem tudo saiu exatamente como o esperado, mas cada dia vivido permanece vivo dentro dela. Lá fora estende-se a mesma paisagem de sempre da Capital Real, mas a jovem que a observa já não é a menina de seis anos atrás.',
        lines: [
          '“Ei, você se lembra de quando eu tinha doze anos? Naquela época, fazer dezoito parecia tão distante.”',
          '“Tanta coisa não saiu como eu queria… mas hoje, até isso virou uma lembrança querida.”',
          '“A partir de agora, vou escolher meu caminho e andar com as próprias pernas. …Dá um friozinho na barriga.”',
        ],
      },
      jobs: {
        '騎士': {
          title: 'Cavaleira do Carvalho Branco',
          body: 'As ordens matinais ecoam pelo campo de treino da Ordem do Carvalho Branco, onde o orvalho da noite ainda brilha sobre as pedras. Ela ajeita a gola do uniforme recém-entregue e confere a espada à cintura. Hoje começa seu serviço como integrante oficial da ordem. Claro, ainda é uma novata — lado a lado com cavaleiros veteranos, às vezes sente o quanto ainda precisa aprender. Ainda assim, recorda-se de quando segurou uma espada de madeira pela primeira vez. Houve dias difíceis, mas ela nunca deixou de treinar. A verdadeira força não nasce da noite para o dia; por isso mesmo, hoje ela empunha a espada mais uma vez. Além dos portões da cidade estendem-se as estradas do reino e a vida cotidiana das pessoas que aguardam proteção.',
          lines: [
            '“Antes, eu achava que ficar forte bastava para fazer qualquer coisa. Agora sei que o mais difícil é o que se faz depois de ficar forte.”',
            '“Quero usar esta espada para proteger alguém. Ainda tenho muito a aprender… mas vou me tornar uma cavaleira da qual você tenha orgulho.”',
          ],
          later: 'Em patrulhas por todo o reino, ela às vezes duvidou da própria força, mas conquistou aos poucos a confiança dos companheiros. Num inverno rigoroso, liderou o envio de suprimentos a uma aldeia isolada pela neve — não foi uma batalha gloriosa, mas os moradores jamais esqueceram aquele gesto. Com o tempo, os aprendizes mais jovens passaram a admirá-la como uma veterana confiável. Mesmo assim, sempre que volta a Lieverk de folga, atravessa o portão da casa onde cresceu com o mesmo sorriso tímido e caloroso.',
          closing: '— Essa espada existe para proteger o amanhã tranquilo de alguém.',
        },
        '魔術師': {
          title: 'Maga que Lê as Estrelas',
          body: 'No andar mais alto de uma velha torre da Capital Real, o laboratório transborda de grimórios e instrumentos de experimento. Pela janela, o pôr do sol tinge de vermelho as águas do Lago Elsen enquanto a primeira estrela desponta no céu. Ela acaba de ser recebida como assistente de pesquisa. Ainda há muitas fórmulas avançadas fora do seu alcance, e em vários dias termina limpando experimentos que deram errado. Mesmo assim, seus olhos brilham quando se senta à mesa. Houve um tempo em que até acender uma pequena luz parecia difícil. Graças às noites reescrevendo fórmulas e dominando a magia, cada mistério diante dela agora lhe parece mais fascinante do que tudo.',
          lines: [
            '“Quanto mais eu estudo, mais perguntas aparecem. Antes eu talvez desanimasse, mas hoje é justamente isso que me diverte.”',
            '“A magia é tão misteriosa… Quero descobrir aos poucos os segredos deste mundo.”',
          ],
          later: 'Ela participou de um estudo sobre os fenômenos luminosos do Lago Elsen e apresentou os resultados diante dos magos da Capital Real. Na primeira apresentação quase travou de nervosismo, mas sua pesquisa foi muito elogiada. Parte desse estudo ajudou a aperfeiçoar lanternas mágicas mais seguras, guiando barqueiros que cruzam o lago à noite. Mesmo após madrugadas inteiras no laboratório, basta olhar para o céu estrelado para reviver a mesma emoção de quando aprendeu seu primeiro feitiço.',
          closing: '— As respostas que ela procura ainda brilham além das estrelas.',
        },
        '学者': {
          title: 'Pesquisadora da Academia Real',
          body: 'A luz suave da tarde entra pelas janelas altas da biblioteca da Academia Real de Lieverk. Entre as estantes imponentes, ela abre com cuidado um registro antigo. Reconhecida pelo conhecimento e pela curiosidade incansável, foi convidada a permanecer na academia como pesquisadora assistente. A maior parte do trabalho consiste em organizar e transcrever documentos, e às vezes uma única linha apagada consome o dia inteiro. Ainda assim, seu coração se ilumina toda vez que encontra um pequeno fato esquecido na história. Ela foi muito longe desde os dias em que suava com exercícios básicos — e sua jornada de aprendizado está só começando.',
          lines: [
            '“Antes, eu achava que estudar era decorar as respostas que os professores já sabiam.”',
            '“Mas hoje quero pensar sobre perguntas que ninguém ainda respondeu. …Isso me deixa tão animada!”',
          ],
          later: 'Investigando documentos antigos por todo o Reino de Elsen, ela trouxe à tona a história há muito esquecida das aldeias do lago. Não foi uma descoberta espalhafatosa, mas tornou-se referência essencial para compreender o passado do reino. Logo passou também a orientar estudantes mais jovens. Certo dia, vendo um aluno quebrando a cabeça com um problema difícil, sorriu sem querer — parecia ver a si mesma anos antes.',
          closing: '— A cada livro que ela abre, o mundo fica um pouco maior.',
        },
        '芸術家': {
          title: 'Pincel à Beira do Lago',
          body: 'Em um canto do Bairro dos Artesãos próximo ao lago, ela segura seu pincel. A pequena oficina tem cheiro de tinta, e o lago visto da janela brilha sob a luz do entardecer. Aprendendo o ofício com um pintor local, ela começou a criar suas próprias obras. Amar a pintura, claro, não paga sozinho o dia a dia — ela pinta placas sob encomenda, enfeites de festivais e passa dias quebrando a cabeça quando uma tela não sai como imagina. Ainda assim, jamais larga o pincel. Ela nunca esqueceu a alegria de misturar tintas pela primeira vez. Sobre o cavalete diante dela repousa um dia simples e luminoso às margens do lago.',
          lines: [
            '“Fazer outras pessoas amarem o que eu amo é bem mais difícil do que eu imaginava.”',
            '“Mas eu não quero parar de pintar. Ainda há tanta coisa no mundo que eu quero colocar na tela.”',
          ],
          later: 'Aos poucos, os pedidos cresceram até surgir a chance de expor em uma pequena galeria da Capital Real. Em vez de retratos da nobreza, seus quadros de trabalhadores do mercado e paisagens do lago tocaram suavemente o coração dos visitantes. Num cantinho da mostra havia uma pequena tela fora de venda: uma velha casa com flores na janela e uma luz acolhedora lá dentro — o lar cheio de lembranças onde ela cresceu.',
          closing: '— Seu pincel encontra luz nos dias mais simples.',
        },
        '商人': {
          title: 'Mercadora da Beira do Lago',
          body: 'Desde bem cedo, as vozes dos mercadores ecoam pelo mercado da Capital Real, entre o aroma de pão quente e carroças cruzando as pedras. Como integrante da Guilda dos Mercadores do Lago, ela já cuida de compras e negociações. Há seis anos era apenas uma menina; hoje negocia com fornecedores de cabeça erguida. Claro que o comércio nem sempre corre sem percalços — às vezes uma mercadoria encalha e vem uma bronca merecida. Mesmo assim, ela ama conversar com as pessoas, ouvir histórias de terras distantes e achar algo que faça alguém sorrir. Cada dia é uma pequena aventura.',
          lines: [
            '“O comércio não é só ganhar dinheiro — é onde as pessoas se encontram e coisas boas circulam de mão em mão.”',
            '“Um dia quero abrir minha própria lojinha e reunir coisas maravilhosas de todo o reino!”',
          ],
          later: 'Com a experiência acumulada, ela finalmente abriu uma pequena loja em um canto da Capital Real. Não vendia apenas artigos luxuosos, mas sua honestidade e bom olho conquistaram fregueses fiéis. Certo ano, foi convidada a acompanhar uma caravana para cidades distantes. Na véspera da partida, arrumando as malas, pegou-se pensando em que lembrancinha traria para a casa onde cresceu. Seu comércio agora se abria para um mundo ainda maior.',
          closing: '— Cada novo encontro amplia o mapa do seu mundo.',
        },
        '一般市民': {
          title: 'Luz de uma Pequena Casa',
          body: 'A manhã na Capital Real de Lieverk está animada como sempre: carroças rumo ao mercado, o sino da torre e o cheiro de pão fresquinho. Ela abre a janela e respira fundo a brisa que vem do lago. Aos dezoito anos, ainda não decidiu uma única profissão ou destino fixo. Trabalhar no mercado, pintar nas horas livres, ler livros novos — tudo isso segue como uma porta aberta. Será mesmo preciso escolher um só rótulo? Enquanto pensa nisso, olha para as flores na janela: pequenos brotos abriram folhas novas sem que ela percebesse. Não há por que ter pressa; a vida ainda é longa pela frente.',
          lines: [
            '“Eu ainda não decidi cada detalhe do meu futuro.”',
            '“Mas há tanta coisa que eu quero viver — tentar trabalhos diferentes, conhecer cidades novas.”',
            '“Não precisa ter pressa, né? Aos poucos, vou construindo a vida que me faz bem.”',
          ],
          later: 'Trabalhando na cidade à beira do lago, ela foi moldando sua rotina no próprio ritmo — trocando de ofícios conforme as estações, aprendendo novas habilidades e ajudando os vizinhos. Logo alugou uma casinha e encheu as janelas com suas flores favoritas: cuidava do jardim na primavera, passeava no lago no verão, curtia os festivais de outono e lia perto da lareira no inverno. Não tinha grandes títulos, mas havia ali a alegria que ela mesma escolheu. Anos depois, quando uma velha amiga perguntou se ela era feliz, pensou um instante e sorriu: “Sim. Eu gosto muito desta vida.”',
          closing: '— Dias simples e serenos tecem uma vida insubstituível.',
        },
      },
      epilogue: {
        title: 'Luz Estelar',
        body: 'Assim se encerram os seis anos em que você a acompanhou de perto. Mas a história da vida dela não termina aqui. Talvez ela parta para lugares que você nunca viu, ou construa novos dias nesta cidade tão querida. Vai conhecer novas pessoas, hesitar às vezes e colecionar alegrias e tristezas. Mesmo que um dia as lembranças da infância fiquem distantes, o tempo vivido naquela casa jamais se apagará. Como uma pequena luz acesa na janela, ele continuará brilhando suavemente em algum lugar do coração dela para sempre.',
        closing: '— Conto de Luz Estelar · Fim —',
      },
      trustEpilogue: {
        high: '“Ei, você se lembra do primeiro dia em que cheguei nesta casa? No começo eu estava tão nervosa… mas hoje sei que este é o meu lar querido. Obrigada por ficar ao meu lado por seis anos inteiros. Continue cuidando de mim daqui para frente!”',
        middle: '“Quanta coisa aconteceu nesses seis anos, né? Ainda nem sempre sei colocar tudo em palavras, mas nunca vou esquecer o que aprendi aqui com você. Obrigada por tudo — vou seguir me esforçando aos poucos.”',
        low: '“Obrigada por estes seis anos. Na verdade, houve momentos em que eu queria ter conversado mais, mas não sabia bem como começar… Um dia, espero conseguir falar do que sinto com mais leveza.”',
      },
      trust100Epilogue: 'O céu estrelado que vocês dois contemplaram juntos naquela noite — agora ela caminha rumo ao futuro que escolheu. Assim como aquela luz estelar, o tempo que viveram juntos seguirá iluminando suavemente o coração dela para sempre.',
    },

    ui: {
      titleAria: 'Tela Inicial de Conto de Luz Estelar',
      titleArtAlt: 'Conto de Luz Estelar. Seis anos juntos moldarão o amanhã dela.',
      newGameAria: 'Novo Jogo',
      continueAria: 'Continuar',
      nameDialogTitle: 'Escolha o Nome Dela',
      nameLabel: 'Nome da Garota',
      nameBack: 'Voltar',
      nameConfirm: 'Começar com Este Nome',
      nameRequired: 'Digite um nome para continuar.',
      overwriteMsg: 'Isto vai sobrescrever os dados salvos atuais. Deseja começar um novo jogo?',
      overwriteConfirm: 'Sobrescrever e Começar',
      cancel: 'Voltar',
      ok: 'OK',
      noSave: 'Nenhum progresso salvo foi encontrado.',
      saveSuccess: 'Progresso salvo com sucesso.',
      saveError: 'Não foi possível salvar neste navegador. Verifique o espaço disponível ou o modo anônimo.',
      topbarEyebrow: 'REINO DE ELSEN · CAPITAL REAL DE LIEVERK',
      topbarTitle: 'Conto de Luz Estelar',
      topbarSave: 'Salvar',
      topbarHome: 'Título',
      footerText: 'Mundo Ver.1.0 · 36 Turnos · Salvo localmente neste navegador · © 2026 Tovrinea Studio',
      trainingTitle: 'Conto de Luz Estelar',
      trainingSub: '— Reino de Elsen —',
      trainingAria: 'Tela Principal de Criação em Lieverk',
      portraitAria: (age) => `Retrato aos ${age} anos`,
      noticeLabel: 'Aviso',
      ageYears: (age) => `${age} anos`,
      close: 'Fechar',
      listenBtn: 'Ouvir ▾',
      confirmBtn: 'OK ✓',
      turnCount: (turn) => `Turno ${turn} / 36`,
      goldLabel: 'Ouro',
      careerGuideBtn: '✦ Caminhos',
      careerGuideKicker: 'FUTURE PATHS',
      careerGuideTitle: 'Guia de Caminhos',
      careerGuideIntro: 'Seis futuros diferentes aguardam à frente, cada um com seu próprio brilho. Use este guia para planejar como cultivar os talentos dela.',
      careerGuideHintLabel: 'Dica de Criação',
      careerGuideNote: 'Obs.: Esta tela não trava um destino. Se mais de uma condição for cumprida, o final é definido pela maior pontuação.',
      careerGuideReturn: 'Voltar à Criação',
      planSlot: (n) => `Plano ${n}`,
      planCardAria: (n, name) => `Plano ${n}: ${name}. Selecione para trocar`,
      pickerSub: (n) => `Escolha a atividade do Plano ${n}`,
      pickerTitle: 'Agenda dos 2 Meses',
      pickerAria: 'Escolher atividade de criação',
      costPrefix: (g) => `Custo ${g}G`,
      basePayPrefix: (g) => `Salário ${g}G`,
      basePayDetail: (g) => `Salário base ${g}G (varia com a saúde)`,
      rewardRange: 'Prêmio 0–150G',
      rewardDetail: 'Prêmio 0–150G (4 níveis de sorte)',
      free: 'Grátis',
      recoversBoth: 'Alivia Fadiga e Estresse',
      adventureBurden: 'Fadiga +15–35 · Estresse +0–20',
      estCost: 'Custo',
      estBalance: 'Saldo est.',
      estVaries: '(varia)',
      beginTwoMonths: 'Iniciar 2 Meses',
      helpText: 'Selecione um cartão da agenda para ver detalhes e trocar a atividade.',
      helpMobile: 'Em celulares, recomenda-se usar na horizontal.',
      debugToggle: 'Opções de Depuração',
      potionSpeech: 'Ai… acho que exagerei um pouco demais. Será que preciso descansar…?',
      potionHeading: '[Oferta do Boticário]',
      potionOfferBody: 'A fadiga dela está quase no limite. O boticário oferece um Tônico Especial por 100G (reduz 35 de Fadiga). Deseja comprar?',
      potionBuy: 'Comprar (100G)',
      potionDecline: 'Recusar',
      potionNoGold: ' São necessários 100G para o tônico. Deixe-a descansar para se recuperar.',
      potionBought: 'Usou o Tônico Especial. A Fadiga diminuiu em 35.',
      warnDeficit: (slots) => `O Plano ${slots.join(', ')} pode ficar sem Ouro e virar Descanso gratuito.`,
      warnLimit: 'Fadiga ou Estresse no limite. Atividades que não sejam Descanso mudarão para Descanso.',
      warnHigh: 'Fadiga ou Estresse altos reduzem o rendimento. Recomenda-se descansar.',
      warnInjury: 'Alto risco de lesão durante Esgrima ou Aventura.',
      warnAdvTired: 'Aventurar-se cansada traz risco de exaustão severa. Considere descansar.',
      novelAria: 'Cena de Atividade',
      novelNormal: 'Normal',
      novelFast: 'Rápido',
      novelSkipping: 'Pulando',
      novelSkip: 'Pular',
      eventAria: 'Cena de Evento',
      choicesAria: 'Escolhas',
      choosePrompt: 'Que palavras você dirá a ela?',
      toChoices: 'Escolher',
      backToTraining: 'Continuar',
      next: 'Avançar ▾',
      openingAria: 'Abertura',
      openingSkipAria: 'Pular abertura',
      openingBegin: 'Começar Jornada',
      openingPromise: 'Claro que sim',
      birthdayAria: (age) => `Aniversário de ${age} anos`,
      trust100Aria: 'Evento Especial de Confiança Máxima',
      reportAria: 'Relatório de 2 Meses',
      reportTitle: (season) => `Resumo · ${season}`,
      reportPeriod: (age, m1, m2) => `${age} anos · ${m1}–${m2}`,
      reportStatsHeading: 'Evolução de Atributos',
      reportLifeHeading: 'Mudanças no Dia a Dia',
      reportNoStats: 'Nenhuma mudança de atributos.',
      reportNoLife: 'Nenhuma mudança de rotina.',
      reportDetailsSummary: 'Ver Valores Atuais e Registro',
      reportNext: 'Próximos 2 Meses →',
      reportToFuture: 'Ver seu Futuro →',
      endingAria: 'Cena Final',
      endingLoadError: 'Não foi possível carregar o final.',
      endingCloseStory: 'Encerrar História',
      endingFinishLine: (name) => `A história de ${name} continua daqui em diante.`,
      endingSummaryTitle: 'Conto de Luz Estelar · Fim',
      endingSummaryFuture: (name, job) => `O futuro de ${name}: ${job}`,
      endingSummaryThanks: 'Obrigado por cuidar dela ao longo destes seis anos.',
      endingSummaryDebug: '/ Final de Depuração',
      endingCredit: 'Produção: Tovrinea Studio © 2026',
      replayBtn: 'Criar Novamente',
      replayConfirmMsg: 'Sobrescrever o progresso atual e começar uma nova jornada de seis anos?',
      replayConfirmBtn: 'Recomeçar',
      seMute: '♪ MUDO',
      seOn: '♪ SE',
      seAria: 'Configurações de efeitos sonoros',
      seVolAria: 'Volume dos efeitos sonoros',
      bgmAria: 'Configurações de música',
      bgmVolAria: 'Volume da música',
      trustPenaltyFatigue: 'O cansaço prolongado criou uma pequena distância entre vocês.',
      trustPenaltyStress: 'O estresse acumulado a deixou sem fôlego para relaxar.',
    },
  };

  // Build exact JA -> PT-BR quote lookup for seamless mid-playthrough language switching
  const QUOTE_MAP = new Map();
  function stripJaQuotes(str) {
    return String(str || '').replace(/^「/, '').replace(/」$/, '');
  }
  function addQuotePair(jaText, ptText) {
    if (!jaText || !ptText) return;
    const cleanJa = stripJaQuotes(jaText);
    const cleanPt = String(ptText).replace(/^“/, '').replace(/”$/, '');
    QUOTE_MAP.set(cleanJa, cleanPt);
    QUOTE_MAP.set('「' + cleanJa + '」', '“' + cleanPt + '”');
  }

  for (const [ja, pt] of Object.entries(PT_BR.specialQuotes)) {
    addQuotePair(ja, pt);
  }

  PT_BR.registerQuoteCatalog = function registerQuoteCatalog(catalog) {
    if (!catalog) return;
    const { DAILY_LINES, DAILY_HIGH_LINES, EARLY_TRUST_LINES, LOW_TRUST_LINES, EVENT_STORY } = catalog;
    if (DAILY_LINES) {
      for (const [k, stages] of Object.entries(DAILY_LINES)) {
        const ptStages = PT_BR.dailyLines[k];
        if (!ptStages) continue;
        stages.forEach((lines, si) => lines.forEach((line, li) => addQuotePair(line, ptStages[si]?.[li])));
      }
    }
    if (DAILY_HIGH_LINES) {
      for (const [stat, line] of Object.entries(DAILY_HIGH_LINES)) {
        addQuotePair(line, PT_BR.dailyHighLines[stat]);
      }
    }
    if (EARLY_TRUST_LINES) {
      EARLY_TRUST_LINES.low.forEach((l, i) => addQuotePair(l, PT_BR.earlyTrustLines.low[i]));
      EARLY_TRUST_LINES.warming.forEach((l, i) => addQuotePair(l, PT_BR.earlyTrustLines.warming[i]));
    }
    if (LOW_TRUST_LINES) {
      LOW_TRUST_LINES.forEach((l, i) => addQuotePair(l, PT_BR.lowTrustLines[i]));
    }
    if (EVENT_STORY) {
      for (const [id, story] of Object.entries(EVENT_STORY)) {
        const ptStory = PT_BR.events[id];
        if (!ptStory || !story?.choices) continue;
        story.choices.forEach((ch, ci) => {
          (ch.reactions || []).forEach((r, ri) => addQuotePair(r, ptStory.choices?.[ci]?.reactions?.[ri]));
        });
      }
    }
    addQuotePair('ありがとう。少し休んだらまた頑張れるよ。', PT_BR.events.injury.reactions[0]);
  };

  PT_BR.translateQuote = function translateQuote(rawQuote, name) {
    const str = String(rawQuote || '');
    const stripped = stripJaQuotes(str);
    if (QUOTE_MAP.has(stripped)) {
      const hasOuter = str.startsWith('「') && str.endsWith('」');
      const translated = QUOTE_MAP.get(stripped).replace(/\{\{name\}\}/g, name || PT_BR.defaultName);
      return hasOuter ? `“${translated}”` : translated;
    }
    return str;
  };

  PT_BR.translateLogLine = function translateLogLine(line) {
    const str = String(line || '');
    if (str === '信頼度：疲労が続き、心に少し距離ができた。') return `Confiança: ${PT_BR.ui.trustPenaltyFatigue}`;
    if (str === '信頼度：ストレスが重なり、気持ちに余裕がなくなった。') return `Confiança: ${PT_BR.ui.trustPenaltyStress}`;

    // Format: "{slot}枠目｜{actName}：{body}"
    const m = str.match(/^(\d+)枠目｜([^：]+)：(.*)$/);
    if (!m) return str;
    const slotNum = m[1];
    const jaActName = m[2];
    const body = m[3];
    const actNameMap = {
      '学問': 'Estudo',
      '武術訓練': 'Esgrima',
      '魔法学校': 'Magia',
      '芸術教室': 'Arte',
      '礼儀作法': 'Etiqueta',
      'アルバイト': 'Trabalho',
      '冒険': 'Aventura',
      '休養': 'Descanso',
    };
    const ptAct = actNameMap[jaActName] || jaActName;

    if (body.includes('疲労が限界のため、無料の休養に変更した。')) {
      return `Plano ${slotNum} | ${ptAct}: Alterado para Descanso gratuito devido à Fadiga extrema.`;
    }
    if (body.includes('心身の負担が限界のため、無料の休養に変更した。')) {
      return `Plano ${slotNum} | ${ptAct}: Alterado para Descanso gratuito devido ao Estresse extremo.`;
    }
    const deficitMatch = body.match(/教育費(\d+)Gに対して所持金が不足し、無料の休養に変更した。/);
    if (deficitMatch) {
      return `Plano ${slotNum} | ${ptAct}: Ouro insuficiente para o custo de ${deficitMatch[1]}G; alterado para Descanso gratuito.`;
    }

    let ptBody = body;
    const descMap = [
      ['冒険は大成功！ 貴重な報酬を手に入れた！', PT_BR.adventureResults['大成功']],
      ['冒険は成功！ 頑張った分だけ報酬を得られた。', PT_BR.adventureResults['成功']],
      ['大きな成果はなかったけれど、少しだけ報酬を持ち帰れた。', PT_BR.adventureResults['小成功']],
      ['冒険は失敗……。報酬は得られず、心も体も疲れ切ってしまった。', PT_BR.adventureResults['失敗']],
      ['王立リーヴェルク学院の予備講義で、算術と自然学を学んだ。', PT_BR.actions.study.desc],
      ['王立リーヴェルク学院の公開講義で歴史資料と高度な自然学に取り組んだ。', PT_BR.actions.study.desc16],
      ['白樫騎士団の教官に木剣と体術の基礎を教わった。', PT_BR.actions.sword.desc],
      ['王立リーヴェルク学院の魔術予備課程で、照明術式と材料の性質を習った。', PT_BR.actions.magic.desc],
      ['学院の認可魔術師から保存と測量の応用術式を学んだ。', PT_BR.actions.magic.desc16],
      ['職人地区の工房で絵具を混ぜ、湖畔の景色を描いた。', PT_BR.actions.art.desc],
      ['灯火教会の教育者から挨拶や手紙、相手への配慮を学んだ。', PT_BR.actions.etiquette.desc],
      ['湖畔商人組合の紹介で、市場の商品整理を手伝い報酬を得た。', PT_BR.actions.work.desc],
      ['「渡り鴉」の監督つきで安全な街道沿いの薬草を採集した。', PT_BR.actions.adventure.desc],
      ['「渡り鴉」の案内人と黒樅の森の入口を探索し、安全な採集依頼を果たした。', PT_BR.actions.adventure.desc14],
      ['「渡り鴉」の先輩とグラウ山地へ続く街道を調査し、護衛の補助も経験した。', PT_BR.actions.adventure.desc16],
      ['職人地区近くの二階家で読書をし、エルゼン湖のほとりを散歩した。', PT_BR.actions.rest.desc],
      ['二階家の炉端で物語を読み、暖かな食卓を囲んで休んだ。', PT_BR.actions.rest.descWinter],
      ['エルゼン湖の涼しい湖畔を散歩し、家でゆっくり休んだ。', PT_BR.actions.rest.descSummer],
      ['家の庭仕事を手伝い、木組みの家でのんびり過ごした。', PT_BR.actions.rest.descMild],
    ];
    for (const [jaD, ptD] of descMap) {
      if (ptBody.startsWith(jaD)) {
        ptBody = ptD + ptBody.slice(jaD.length);
        break;
      }
    }
    for (const [jaStat, ptStat] of Object.entries(PT_BR.stats)) {
      ptBody = ptBody.replaceAll(jaStat, ptStat + ' ');
    }
    ptBody = ptBody.replaceAll('、', ', ');
    return `Plano ${slotNum} | ${ptAct}: ${ptBody}`;
  };

  window.ELSEN_PT_BR = PT_BR;
})();
