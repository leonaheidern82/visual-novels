(function (global) {
  "use strict";

  global.VN_SCENES = global.VN_SCENES || {};

  global.VN_SCENES["hallway_daily_chat"] = {
    id: "hallway_daily_chat",
    location: "corredor",
    steps: [
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "Olga abre a porta um pouco mais do que nos primeiros dias, segurando um livro marcado com tiras de papel. “Você trabalha em casa, né? Às vezes ouço o som do seu teclado quando o corredor fica silencioso.”",
        choices: [
          {
            text: "“Sim, passo o dia na frente da tela. Às vezes faz bem dar uma pausa rápida só para ouvir outra voz humana.”",
            effects: { trust: 5, affection: 4, stability: 3, socialBattery: -10 },
            nextStep: 1
          },
          {
            text: "“Prometo passar aqui hoje à noite quando terminar meu turno, se você quiser conversar com mais calma.”",
            condition: function (state) {
              return state.meta.periodIndex < 2 && !state.flags.promisedToReturnTonight;
            },
            effects: { trust: 4, affection: 5, socialBattery: -8 },
            setFlag: { promisedToReturnTonight: true },
            nextStep: 2
          },
          {
            text: "“Trouxe uma coisa para você.”",
            condition: function (state) {
              return global.VN.ShopAndGifts.getGiftableEntries(state).length > 0 && !state.olga.giftedToday;
            },
            openGiftModal: true
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Eu entendo. Ficar só dentro da própria cabeça o dia inteiro cansa de um jeito estranho.” Ela acena brevemente antes de voltar para o silêncio do 404.",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Ela hesita por um instante, apertando a capa do livro contra o peito. “...Tá bom. Eu vou ficar acordada mesmo. Só não fala que vem se não puder aparecer, por favor.”",
        unlockClue: "trigger_promessa_quebrada",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["hallway_promise_kept"] = {
    id: "hallway_promise_kept",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "vulnerable",
        text: "Quando você bate à noite, a porta abre quase de imediato. Dá para perceber pelo olhar dela que ela esperava que você tivesse esquecido."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Você veio mesmo...” Ela solta o ar devagar, como se carregasse uma tensão desde a tarde. “Desculpa a cara de surpresa. Eu costumo me preparar para o pior antes da hora.”",
        effects: { trust: 10, affection: 8, stability: 10, socialBattery: -10 },
        setFlag: { promisedToReturnTonight: false },
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["hallway_rain_evening"] = {
    id: "hallway_rain_evening",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "Chove fino lá fora. Pelo corredor, escuta-se o som abafado de pós-punk instrumental vindo do 404. Olga abre a porta segurando uma caneca fumegante."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "“Dias de chuva são os únicos em que o bairro inteiro parece desacelerar para o meu ritmo.” Ela olha para a xícara. “Você também prefere o silêncio da noite?”",
        choices: [
          {
            text: "“Gosto da calma da noite, mas é bom ter alguém por perto para dividir o silêncio.”",
            effects: { trust: 6, affection: 7, stability: 5, socialBattery: -8 },
            nextStep: 2
          },
          {
            text: "“Prefiro quando o dia tem sol e movimento, mas respeito o seu jeito.”",
            effects: { trust: 5, affection: 2, stability: 3, socialBattery: -8 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela desvia o olhar com um sorriso discreto. “Dividir o silêncio sem precisar preencher cada segundo com conversa fiada... isso é raro.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "“Agradeço a sinceridade. Muita gente finge que gosta das mesmas coisas só para agradar, e depois se cansa.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["apt_olga_conversation"] = {
    id: "apt_olga_conversation",
    location: "apt_olga",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "O apartamento 404 tem cortinas densas, cheiro de papel antigo e uma luminária baixa sobre a escrivaninha coberta de fichamentos da faculdade."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Ela encolhe os joelhos no sofá gasto, girando uma caneca fria entre os dedos. “Eu tranquei metade das matérias presenciais neste semestre. Só a ideia de pegar ônibus ou encarar a sala cheia já me deixa sem ar antes de calçar o tênis.”",
        unlockClue: "like_insonia_cuidado",
        choices: [
          {
            text: "“Você já pensou em retomar acompanhamento com um terapeuta? Se algum dia decidir marcar, posso ir com você até a porta e esperar na cafeteria.”",
            condition: function (state) {
              return state.olga.trust >= 45 && !state.flags.discussedTherapy;
            },
            effects: { trust: 8, affection: 6, stability: 8, socialBattery: -12 },
            setFlag: { discussedTherapy: true },
            nextStep: 2
          },
          {
            text: "“Não precisa resolver o semestre inteiro hoje. A gente pode ir aos poucos — um dia desses, subir até o telhado do prédio à noite já é um começo.”",
            effects: { trust: 6, affection: 6, stability: 6, socialBattery: -10 },
            nextStep: 3
          },
          {
            text: "“Se você não se forçar a ir à aula amanhã, só vai ficar pior.”",
            effects: { trust: -10, stability: -10, socialBattery: -25 },
            unlockClue: "trigger_invasao_precoce",
            nextStep: 4
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Ela fica em silêncio olhando para o tapete antes de responder. “Eu tenho o contato de uma clínica a três quarteirões daqui... só nunca tive coragem de ligar. Mas saber que eu não precisaria fazer o caminho de volta sozinha muda um pouco a sensação.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“O telhado à noite não tem ninguém... talvez eu consiga lidar com isso.” Pela primeira vez, o sorriso dela dura mais do que um segundo.",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "guarded",
        text: "Ela recua no sofá, abraçando os braços. “Você fala como se fosse só falta de força de vontade. Acho melhor eu ficar sozinha agora.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["apt_olga_sink_help"] = {
    id: "apt_olga_sink_help",
    location: "apt_olga",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "guarded",
        text: "Um gotejamento ritmado vem da pequena cozinha do 404. Olga mexe nas mangas do suéter, constrangida."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "“O sifão da pia está vazando faz uma semana. Eu sei que deveria chamar o zelador, mas a ideia de ter um estranho mexendo nas minhas coisas me travou.”",
        choices: [
          {
            text: "“Se você se sentir confortável, eu tenho ferramentas no 402. Posso apertar o sifão agora em dez minutos.”",
            effects: { trust: 9, affection: 6, stability: 7, energy: -10, socialBattery: -8 },
            setFlag: { fixedKitchenSink: true },
            nextStep: 2
          },
          {
            text: "“Posso te ajudar a mandar uma mensagem curta para o zelador combinando um horário exato.”",
            effects: { trust: 5, affection: 3, stability: 5, socialBattery: -8 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Enquanto você ajusta o encaixe sob a pia, ela observa encostada no batente. “Obrigada por não me fazer sentir idiota por uma coisa tão pequena. O barulho dessa gota estava me deixando louca de madrugada.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "“Ter um horário fechado ajuda bastante. O que me angustia é gente batendo sem avisar.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["apt_olga_books_tea"] = {
    id: "apt_olga_books_tea",
    location: "apt_olga",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "A sala está iluminada apenas pelo abajur âmbar. Olga preparou duas xícaras de chá e deixou espaço no tapete ao lado da estante."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Eu não costumo deixar ninguém chegar perto dos meus cadernos de anotação... mas você tem um jeito calmo que não me dá vontade de esconder tudo.”",
        choices: [
          {
            text: "“Fico honrado com a confiança, Olga. Gosto de conhecer o mundo que você construiu aqui dentro.”",
            effects: { trust: 7, affection: 9, stability: 6, socialBattery: -5 },
            nextStep: 2
          },
          {
            text: "“Se algum dia você quiser, podemos levar dois livros para ler na cafeteria da esquina, bem longe do balcão.”",
            condition: function (state) {
              return state.olga.trust >= 50;
            },
            effects: { trust: 6, affection: 7, stability: 5, socialBattery: -8 },
            nextStep: 3
          },
          {
            text: "“Comento o terceiro poema daquela tradução que te presenteiei? Eu tenho uma teoria sobre a rima final.”",
            condition: function (state) {
              return global.VN.ShopAndGifts.hasGifted(state, "livro_poesia");
            },
            effects: { trust: 4, affection: 6, stability: 3, socialBattery: -6 },
            nextStep: 4
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela apoia o queixo na mão e sorri de verdade. “É estranho perceber que eu não estou mais esperando a hora em que você vai se cansar de mim.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "“Ler em silêncio numa mesa de canto... parece bem menos assustador quando penso em ir com você.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela desce do sofá, busca o livro na estante e abre na página marcada com um bilhete de telefone antigo seu. “Sua teoria está errada, mas é a resposta mais generosa que esse poema já recebeu. Vamos discutir até o chá esfriar.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["rooftop_olga_evening"] = {
    id: "rooftop_olga_evening",
    location: "telhado",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "O vento frio sopra sobre a mureta do terraço. Olga respira fundo ao atravessar a porta metálica, segurando as mangas do casaco."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Faz meses que eu não vejo o céu sem uma janela no meio.” Ela se apoia ao seu lado, perto o suficiente para o ombro dela encostar de leve no seu.",
        choices: [
          {
            text: "“Fico feliz de dividir essa vista com você, Olga. No seu ritmo, sempre.”",
            effects: { trust: 8, affection: 10, stability: 8, socialBattery: -5 },
            nextStep: 2
          },
          {
            text: "“Viu como não era tão difícil? Amanhã a gente já pode ir direto ao centro.”",
            effects: { trust: -8, affection: -4, stability: -10, socialBattery: -20 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela olha para você sob a luz pálida da cidade. “Você é a primeira pessoa que não tenta me apressar nem me tratar como vidro. Obrigada por estar aqui.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "guarded",
        text: "Ela dá um passo para trás da mureta. “Para você não é difícil. Para mim, subir essas escadas já custou o dia inteiro.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["rooftop_olga_deep"] = {
    id: "rooftop_olga_deep",
    location: "telhado",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "vulnerable",
        text: "As luzes da avenida brilham lá embaixo. Olga apoia os antebraços na mureta e observa o horizonte em silêncio por um longo momento."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "“Eu tenho medo de gostar demais de alguém e virar um peso. Quando eu começo a confiar, qualquer silêncio já parece o começo do fim.”",
        choices: [
          {
            text: "“Você não é um peso, Olga. A gente pode conversar sempre que o medo aparecer, sem adivinhações e sem sumir.”",
            effects: { trust: 10, affection: 12, stability: 10, socialBattery: -5 },
            nextStep: 2
          },
          {
            text: "“Eu também tenho meus limites e dias cansativos, mas isso não significa que vou te abandonar.”",
            effects: { trust: 12, affection: 9, stability: 12, socialBattery: -5 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Os dedos dela tocam os seus sobre a mureta fria. “Obrigada por falar isso olhando nos meus olhos.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela assente devagar, aliviada. “Saber que você é honesto sobre seus limites me faz confiar mais do que qualquer promessa exagerada.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["cafe_olga_date"] = {
    id: "cafe_olga_date",
    location: "cafeteria",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "Vocês ocupam a mesa mais reservada ao fundo da cafeteria, perto da estante de sebo. Olga escolhe um chá morno e olha discretamente para a rua pela vitrine."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Eu achava que ia ter vontade de sair correndo nos primeiros cinco minutos... mas aqui, com você na minha frente, o barulho das xícaras até parece suportável.”",
        choices: [
          {
            text: "“Você deu um passo enorme hoje. Podemos ficar o tempo que for bom para você — dez minutos ou uma hora.”",
            effects: { trust: 10, affection: 12, stability: 10, money: -24, socialBattery: 0 },
            setFlag: { cafeDateDone: true },
            nextStep: 2
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela segura sua mão por cima da mesa de madeira por alguns segundos. “Então vamos ficar mais um pouco.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["therapy_first_visit"] = {
    id: "therapy_first_visit",
    location: "terapeuta",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "vulnerable",
        text: "Diante da fachada discreta da clínica, Olga segura a alça da bolsa com força. As mãos dela tremem de leve, mas ela não recua."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Eu vou entrar. Você ainda vai estar na cafeteria da esquina quando eu sair?”",
        choices: [
          {
            text: "“Estarei na mesa do fundo, perto da estante de livros. Sem pressa.”",
            effects: { trust: 12, affection: 12, stability: 15, socialBattery: 0 },
            setFlag: { attendedFirstTherapy: true },
            nextStep: 2
          }
        ]
      },
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "Ela assente, respira fundo e empurra a porta de vidro da clínica. Uma hora depois, encontra você na cafeteria com o olhar cansado, porém genuinamente mais leve.",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["olga_kitchen_tea"] = {
    id: "olga_kitchen_tea",
    location: "apt_olga_cozinha",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "A cozinha do 404 é pequena e silenciosa. Olga ajeita os óculos com o dorso da mão enquanto a chaleira começa a chiar baixo no fogão."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Os fios ruivos caem sobre o suéter preto enquanto ela separa duas canecas. “Eu geralmente só esquento água e como qualquer coisa fria. Ter alguém aqui enquanto o chá fica pronto muda o clima da casa inteira.”",
        choices: [
          {
            text: "“Se quiser, podemos cozinhar algo simples juntos um dia desses. Sem pressa, só nós dois.”",
            effects: { trust: 6, affection: 8, stability: 6, socialBattery: -6 },
            nextStep: 2
          },
          {
            text: "“Gosto de ver você mais à vontade no seu espaço. Posso lavar as canecas depois.”",
            effects: { trust: 8, affection: 5, stability: 5, socialBattery: -4 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela toca de leve o piercing no lábio, pensativa, antes de sorrir. “Acho que eu gostaria disso. Só não prometo saber temperar nada direito.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "“Obrigada por não agir como se estivesse inspecionando a bagunça. Com você, a cozinha não parece tão pequena.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["olga_bathroom_care"] = {
    id: "olga_bathroom_care",
    location: "apt_olga_banheiro",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "vulnerable",
        text: "Sob a luz quente e baixa do banheiro, o espelho está levemente embaçado. Olga lava o rosto com água fria após um dia tenso de estudos, deixando os óculos apoiados ao lado da pia."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Sem os óculos, as sardas no nariz ficam ainda mais visíveis sob o brilho âmbar. “Desculpa te chamar até aqui... eu só precisava de água fria para baixar a ansiedade e não queria ficar sozinha no silêncio.”",
        choices: [
          {
            text: "“Não precisa pedir desculpa. Respira fundo comigo — passo a toalha e espero aqui na porta até você se sentir firme.”",
            effects: { trust: 10, affection: 8, stability: 12, socialBattery: -4 },
            unlockClue: "like_validacao_calma",
            nextStep: 2
          },
          {
            text: "“Você está bem segura aqui. Quando estiver pronta, preparo um chá quente na cozinha.”",
            effects: { trust: 8, affection: 9, stability: 10, socialBattery: -5 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela seca o rosto devagar e recoloca os óculos, olhando para você pelo reflexo do espelho. “Você nunca me faz sentir exposta demais. Isso vale muito para mim.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela encosta brevemente a testa no seu ombro ao passar pela porta. “Obrigada por cuidar dos detalhes sem fazer alarde.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["olga_bedroom_intimate"] = {
    id: "olga_bedroom_intimate",
    location: "apt_olga_quarto",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "O quarto de Olga é o coração do 404: cortinas pesadas, roupas de cama em bordô e carvão, estantes abarrotadas de poesia simbolista e o abajur lançando uma luz suave sobre os cadernos abertos."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Ela se senta na beira da cama puxando as mangas do suéter sobre as mãos. “Ninguém nunca entrou aqui antes. É o lugar onde eu me escondo quando o mundo lá fora parece alto demais... mas hoje eu queria que você conhecesse.”",
        choices: [
          {
            text: "“Obrigado por me deixar entrar no seu refúgio, Olga. Prometo respeitar sempre esse espaço e o que você sente.”",
            effects: { trust: 10, affection: 12, stability: 10, socialBattery: -4 },
            nextStep: 2
          },
          {
            text: "“Aqui tem a sua cara — os livros, a luz baixa, a calma. Fico feliz de poder estar perto de você assim.”",
            effects: { trust: 8, affection: 14, stability: 8, socialBattery: -4 },
            nextStep: 3
          },
          {
            text: "“A vela de sândalo que te dei está acesa aí no canto? Combina demais com esse quarto.”",
            condition: function (state) {
              return global.VN.ShopAndGifts.hasGifted(state, "vela_sandalo");
            },
            effects: { trust: 3, affection: 6, stability: 4, socialBattery: -4 },
            nextStep: 4
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela se aproxima e entrelaça os dedos nos seus, descansando a cabeça no seu ombro. “Pela primeira vez em muito tempo, estar aqui dentro não parece solidão.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "As sardas dela parecem brilhar discretamente sob o abajur enquanto ela sorri, menos defensiva do que nunca. “Fica mais um pouco comigo ouvindo esse disco?”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Ela indica, com o queixo, o vidro fosco aceso perto da cabeceira. “Acendei no dia em que você entregou. Desde então, só leio de noite com ela acesa. É como se uma parte do corredor tivesse aprendido a ser gentil.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["cafe_olga_reunion"] = {
    id: "cafe_olga_reunion",
    location: "cafeteria",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "O reencontro tem o ritmo de uma rotina pequena e precisa: a mesa do fundo, perto da estante de sebo, já os aguarda como um lugar que existe para os dois. Olga chega com um livro novo e pede o mesmo chá morno de sempre, sem cerimônia."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Saber que essa mesa existe faz os dias difíceis ficarem menores.” Ela abre o livro no meio e reserva um espaço ao lado para você. “Podemos ficar só mais quarenta minutos hoje. Tenho uma leitura para terminar antes de dormir.”",
        effects: { trust: 4, affection: 4, stability: 3, money: -18, socialBattery: -6 },
        choices: [
          {
            text: "“Combina perfeitamente. Eu também trouxe um capítulo para comentar com você.”",
            effects: { trust: 3, affection: 3, socialBattery: -4 },
            nextStep: 2
          },
          {
            text: "“Hoje eu fico só acompanhando. Conta como foi a sua semana.”",
            effects: { trust: 2, affection: 2, stability: 2, socialBattery: -4 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela desliza o livro aberto até o meio da mesa, dividindo as páginas sem anunciar o gesto. Dividir o silêncio, você aprendeu, também é uma forma de companhia.",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Ela indica, com o queixo, o vidro fosco aceso perto da cabeceira. “Acendei no dia em que você entregou. Desde então, só leio de noite com ela acesa. É como se uma parte do corredor tivesse aprendido a ser gentil.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["olga_rain_kitchen"] = {
    id: "olga_rain_kitchen",
    location: "apt_olga_cozinha",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "A chuva martela na janela estreita da cozinha do 404 e o som fino da água no vidro preenche os espaços onde a conversa não chega. Olga aquece a água devagar, como se fosse cerimônia."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "“Dias de chuva são meus favoritos sem que eu precise justificar.” Ela separa as duas canecas do escorredor. “Aqui dentro, o barulho lá fora abafa o barulho daqui dentro. Você entende?”",
        choices: [
          {
            text: "“Entendo. A chuva dá licença para o silêncio existir sem ninguém perguntar por quê.”",
            effects: { trust: 6, affection: 5, stability: 8, socialBattery: -6 },
            nextStep: 2
          },
          {
            text: "“Entendo de um jeito parecido: dias assim fazem até o trabalho render mais devagar, e isso é bom.”",
            effects: { trust: 5, affection: 4, stability: 6, socialBattery: -6 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Ela serve o chá nas duas canecas e encosta a dela na sua num toque breve. “Você não tenta traduzir o que eu sinto para palavras erradas. Isso é raro.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "“Métricas à parte, se todo mundo usasse dias de chuva para desacelerar, a gente vivia num mundo mais calmo.” Ela assume a própria ironia com um sorriso torto e bebe o chá devagar.",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["rooftop_rain_covered"] = {
    id: "rooftop_rain_covered",
    location: "telhado",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "Sob a laje do acesso do telhado, a chuva cai em cortina além da mureta. Olga fica na parte coberta, protegida, com o rosto virado para a névoa que sobe da rua."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“O telhado coberto é o meu ponto de fuga favorito no prédio. A chuva cuida de afastar todo mundo e sobra o céu para nós dois.” Ela abre espaço ao lado com um leve gesto de ombro.",
        choices: [
          {
            text: "“Fico aqui, então. Assistir a chuva em companhia é bem melhor do que assisti-la de qualquer janela.”",
            effects: { trust: 7, affection: 8, stability: 9, socialBattery: -6 },
            nextStep: 2
          },
          {
            text: "“Se um dia a chuva apertar mais, descemos sem pressa. Eu trago até um guarda-chuva decente.”",
            effects: { trust: 6, affection: 6, stability: 7, socialBattery: -5 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Vocês ficam em silêncio enquanto o trovão rola longe. Ela respira fundo, e por um momento a cidade inteira parece ter reduzido ao som da água.",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "“Guarda-chuva decente é plano de contingência aceitável.” Ela segura um riso curto. “É bom saber que você planeja as coisas sem me planejar junto.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["olga_study_support"] = {
    id: "olga_study_support",
    location: "apt_olga",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "vulnerable",
        text: "Semana de entregas: fichas coloridas cobrem a mesa da sala do 404 e o caderno de referências está aberto numa página de correções. Olga respira fundo antes de apontar o desarranjo."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "“Entrega do artigo na sexta e o professor pediu normalização completa.” Ela aperta a caneta contra a palma. “Eu sei escrever. O que trava não é o texto, é a ideia de mandar e ser devolvido.”",
        unlockClue: "contexto_marco_estudos",
        choices: [
          {
            text: "“Vamos organizar as referências juntos, ficha por ficha. Eu leio em voz alta e você só aponta o que soa certo.”",
            effects: { trust: 6, affection: 5, stability: 10, socialBattery: -8, energy: -10 },
            setFlag: { studySupportDone: true },
            nextStep: 2
          },
          {
            text: "“Revisamos o texto com calma, marcando o que já funciona. O que der tudo certo, você não mexe mais.”",
            effects: { trust: 5, affection: 6, stability: 8, socialBattery: -8, energy: -10 },
            setFlag: { studySupportDone: true },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Duas horas depois, as fichas seguem em ordem e o sumário fechou. “Eu consigo terminar sozinha a partir daqui. O medo ficava na desordem, não no texto. Obrigada por dividir o cansaço comigo.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "Ela guarda o caderno com o cuidado de quem embala algo frágil. “Se essa entrega der certo, talvez eu tente uma matéria presencial no próximo semestre. Uma só. Com você sabendo que eu vou precisar desse tipo de ajuda de novo.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["olga_cooking_together"] = {
    id: "olga_cooking_together",
    location: "apt_olga_cozinha",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "Os ingredientes comprados no mercado se espalham pelo balcão estreito. Olga amarra as mangas do suéter e divide as tarefas sem cerimônia, como se a cozinha já tivesse sido de vocês dois por anos."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Eu não sei temperar nada direito, você sabia, né?” Ela mexe o molho com atenção excessiva. “Mas cozinha com companhia é diferente: os erros viram piada em vez de fracasso.”",
        choices: [
          {
            text: "“Deixa o molho comigo e você cuida da massa. Divisão justa, e eu atesto sua coordenação.”",
            effects: { trust: 5, affection: 8, stability: 6, energy: 25, socialBattery: -8 },
            unlockClue: "like_cozinhar_juntos",
            nextStep: 2
          },
          {
            text: "“Nós dois em cada etapa, então. Errar o ponto da massa em dupla é quase tradição de família.”",
            effects: { trust: 6, affection: 6, stability: 5, energy: 25, socialBattery: -8 },
            unlockClue: "like_cozinhar_juntos",
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "O jantar sai honesto e quente. Ela repete a travessa duas vezes e, entre uma garfada e outra, admite que a casa inteira parece outra quando tem fogo aceso e voz por perto.",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "Na louça para lavar, ela divide a pia com você de novo, o ombro dela encostado no seu. “Da próxima vez eu escolho o cardápio. Com aviso prévio, claro, para eu não entrar em pânico no mercado.”",
        endTurn: true
      }
    ]
  };

})(window);
