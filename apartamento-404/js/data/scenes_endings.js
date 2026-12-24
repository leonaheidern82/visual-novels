(function (global) {
  "use strict";

  global.VN_SCENES = global.VN_SCENES || {};

  global.VN_SCENES["ending_true_open_sky"] = {
    id: "ending_true_open_sky",
    isEnding: true,
    endingTitle: "Final I — Passos Sob o Céu Aberto",
    location: "cafeteria",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "Dia 30. O fim da tarde pinta a vitrine da cafeteria de âmbar. Olga empurra a porta com a bolsa no ombro, recém-saída da segunda sessão de terapia, e caminha até a mesa do fundo sem hesitar."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Ainda existem dias em que sair do 404 parece atravessar uma tempestade”, ela diz, encostando os dedos nos seus sobre a mesa. “Mas agora eu sei que não preciso me trancar para sobreviver — e que você não está aqui para me consertar, mas para caminhar junto.”"
      },
      {
        speaker: "Narrador",
        visible: true,
        expression: "slight_smile",
        text: "Não há curas milagrosas nem promessas irreais. Há parceria madura, limites respeitados e o começo verdadeiro de uma história fora das paredes do prédio.",
        endGame: true
      }
    ]
  };

  global.VN_SCENES["ending_codependency"] = {
    id: "ending_codependency",
    isEnding: true,
    endingTitle: "Final II — Refúgio Compartilhado",
    location: "apt_olga",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "vulnerable",
        text: "Dia 30. As cortinas do apartamento 404 continuam fechadas. Vocês estão juntos no sofá sob a luz baixa do abajur, cercados por livros e xícaras de chá."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "“Aqui dentro com você eu não preciso de mais nada lá fora”, ela murmura, encostando a cabeça no seu ombro. “Só promete que não vai me deixar sozinha aqui.”"
      },
      {
        speaker: "Narrador",
        visible: true,
        expression: "vulnerable",
        text: "O afeto entre vocês é intenso e sincero, mas o mundo inteiro encolheu ao tamanho de dois apartamentos. Você se tornou a única ponte dela — um vínculo caloroso, porém exaustivo e frágil.",
        endGame: true
      }
    ]
  };

  global.VN_SCENES["ending_closed_door"] = {
    id: "ending_closed_door",
    isEnding: true,
    endingTitle: "Final III — Vizinhos de Porta Fechada",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: false,
        expression: "overwhelmed",
        text: "O corredor do 4º andar está silencioso sob a luz fluorescente fria. Diante da sua porta, uma pequena sacola devolve o que restou das tentativas de aproximação."
      },
      {
        speaker: "Narrador",
        visible: false,
        expression: "overwhelmed",
        text: "Entre silêncios mal compreendidos, passos apressados ou promessas quebradas, o medo de rejeição venceu. A porta 404 volta a ser apenas uma superfície fechada do outro lado do corredor.",
        endGame: true
      }
    ]
  };

  global.VN_SCENES["ending_neutral_neighbors"] = {
    id: "ending_neutral_neighbors",
    isEnding: true,
    endingTitle: "Final IV — Cordialidade de Corredor",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "Dia 30. Vocês se cruzam no corredor no fim da tarde. Olga não usa mais a corrente de segurança quando fala com você e troca recomendações de livros com serenidade."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Obrigada por ter sido um bom vizinho neste mês. Fazia tempo que eu não me sentia segura morando aqui.”"
      },
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "O vínculo permaneceu cauteloso e platônico, mas deixou marcas boas: uma amizade tranquila e respeitosa entre o 402 e o 404.",
        endGame: true
      }
    ]
  };

  global.VN_SCENES["ending_exhaustion"] = {
    id: "ending_exhaustion",
    isEnding: true,
    endingTitle: "Final V — Esgotamento",
    location: "apt_protagonista",
    steps: [
      {
        speaker: "Narrador",
        visible: false,
        expression: "neutral",
        text: "O cansaço acumulado de turnos sem descanso e noites mal dormidas cobra seu preço. Seu corpo simplesmente não responde ao despertador."
      },
      {
        speaker: "Narrador",
        visible: false,
        expression: "neutral",
        text: "Na tentativa de sustentar o trabalho, a casa e a dor de outra pessoa ao mesmo tempo, você esqueceu de cuidar de si. Antes de apoiar alguém, será preciso reconstruir o próprio fôlego.",
        endGame: true
      }
    ]
  };
})(window);
