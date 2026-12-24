(function (global) {
  "use strict";

  global.VN_SCENES = global.VN_SCENES || {};

  global.VN_SCENES["olga_crisis_intervention"] = {
    id: "olga_crisis_intervention",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "overwhelmed",
        text: "A porta 404 abre apenas uma fresta. O quarto atrás dela está escuro e os olhos de Olga estão vermelhos e tensos."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "overwhelmed",
        text: "“Não sei por que você continua insistindo em falar comigo. Todo mundo cansa quando vê como eu fico nesses dias. Se quiser ir embora logo, é mais fácil do que fingir paciência.”",
        choices: [
          {
            text: "“Eu imagino que esteja pesado hoje, Olga. Não vou embora por causa disso, mas também não vou te forçar a conversar. Posso só ficar aqui um minuto em silêncio?”",
            effects: { trust: 10, affection: 5, stability: 18, socialBattery: -8 },
            unlockClue: "like_validacao_calma",
            nextStep: 2
          },
          {
            text: "“Você está exagerando de novo. Não aconteceu nada tão grave assim para ficar trancada no escuro.”",
            effects: { trust: -14, affection: -8, stability: -12, lockedDays: 2, forceCrisis: true },
            nextStep: 3
          },
          {
            text: "“Eu nunca vou me afastar de você, prometo que vou resolver tudo o que estiver te machucando.”",
            effects: { trust: -4, affection: 2, stability: -6 },
            nextStep: 4
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "O silêncio dura alguns segundos, mas a rigidez nos ombros dela cede. “...Obrigada por não discutir comigo nem dizer que é drama. Quando minha cabeça dispara assim, tudo parece definitivo. Fica só mais um pouco aqui na porta.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "overwhelmed",
        text: "“Exagerando... claro. Era exatamente isso que eu sabia que você pensava.” Ela empurra a porta com força e gira a chave duas vezes.",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "guarded",
        text: "Ela balança a cabeça, desconfiada. “Ninguém consegue cumprir promessa desse tamanho. Quando as pessoas falam assim, são as primeiras a sumir depois.”",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["olga_crisis_splitting"] = {
    id: "olga_crisis_splitting",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "guarded",
        text: "Olga atende com os braços cruzados e expressão distante, como se levantasse um muro de vidro entre vocês dois."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "guarded",
        text: "“Estive pensando hoje e acho que foi um erro te deixar entrar aqui. Você só está sendo legal por pena ou curiosidade. Melhor voltarmos a ser só vizinhos de corredor.”",
        choices: [
          {
            text: "“Não estou aqui por pena, Olga. Sei que quando a insegurança bate, parece mais seguro empurrar quem está perto. Vou respeitar seu espaço hoje, mas continuo aqui amanhã.”",
            effects: { trust: 12, affection: 6, stability: 18, socialBattery: -6 },
            unlockClue: "like_validacao_calma",
            nextStep: 2
          },
          {
            text: "“Tudo bem então, se você quer jogar fora tudo o que conversamos, eu não vou insistir.”",
            effects: { trust: -16, affection: -10, stability: -14, lockedDays: 2, forceCrisis: true },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "vulnerable",
        text: "O olhar defensivo vacila. “...Desculpa. Às vezes eu ataco antes porque acho que vou ser descartada primeiro. Obrigada por não reagir com raiva.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "overwhelmed",
        text: "“Eu sabia.” A voz dela sai quase inaudível antes da porta fechar.",
        endTurn: true
      }
    ]
  };
})(window);
