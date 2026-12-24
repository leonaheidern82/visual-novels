(function (global) {
  "use strict";

  global.VN_SCENES = global.VN_SCENES || {};

  global.VN_SCENES["hallway_first_contact"] = {
    id: "hallway_first_contact",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "guarded",
        text: "A lâmpada fluorescente do corredor zumbe baixo. Quando você bate suavemente na porta 404, a corrente metálica desliza antes de a madeira abrir apenas alguns centímetros."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "guarded",
        text: "Ela observa você pela fresta, vestindo um suéter preto largo demais para os ombros. “Oi... desculpa, eu não estava esperando ninguém. O meu som estava alto?”",
        choices: [
          {
            text: "“Não estava alto, fique tranquila. Só queria me apresentar — sou do 402. Se precisar de algo do mercado algum dia, pode avisar.”",
            effects: { trust: 6, affection: 3, stability: 4, socialBattery: -12 },
            setFlag: { metAtHallway: true },
            nextStep: 2
          },
          {
            text: "“Você quase nunca sai daí de dentro. Vim ver se finalmente consigo te arrastar para tomar um ar.”",
            effects: { trust: -10, stability: -12, socialBattery: -35, lockedDays: 2 },
            setFlag: { metAtHallway: true },
            unlockClue: "trigger_invasao_precoce",
            nextStep: 3
          },
          {
            text: "“Só passei para deixar algo simples com você, sem precisar conversar se estiver ocupada.”",
            condition: function (state) {
              return global.VN.ShopAndGifts.getGiftableEntries(state).length > 0;
            },
            setFlag: { metAtHallway: true },
            openGiftModal: true
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "Os ombros dela relaxam quase imperceptivelmente. “...Obrigada. Eu sou a Olga. Geralmente eu me viro com entregas, mas é bom saber que o vizinho da frente não é do tipo que faz festa até amanhecer.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "overwhelmed",
        text: "O olhar dela endurece no mesmo segundo. “Eu não preciso de ninguém monitorando quando eu saio ou deixo de sair.” A porta se fecha com um clique seco.",
        endTurn: true
      }
    ]
  };

  global.VN_SCENES["hallway_early_package"] = {
    id: "hallway_early_package",
    location: "corredor",
    steps: [
      {
        speaker: "Narrador",
        visible: true,
        expression: "neutral",
        text: "Você encontra Olga abaixada no corredor recolhendo um pacote de papel pardo com carimbo de um sebo antigo. Ela se assusta levemente ao ouvir seus passos."
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "guarded",
        text: "“Ah, é você. O entregador deixou aqui fora sem tocar o interfone... melhor assim, na verdade.”",
        unlockClue: "like_poesia",
        choices: [
          {
            text: "“Cheiro de papel antigo de sebo é inconfundível. O que você costuma ler?”",
            effects: { trust: 5, affection: 5, stability: 3, socialBattery: -10 },
            nextStep: 2
          },
          {
            text: "“Se quiser, quando eu descer à portaria posso recolher suas encomendas para não ficarem no chão.”",
            effects: { trust: 6, affection: 3, stability: 4, socialBattery: -8 },
            nextStep: 3
          }
        ]
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "slight_smile",
        text: "“Poesia simbolista, ensaios de estética, coisas fora de catálogo...” Ela ajeita o pacote sob o braço. “Quase ninguém repara nisso hoje em dia.”",
        endTurn: true
      },
      {
        speaker: "Olga",
        visible: true,
        expression: "neutral",
        text: "“Não precisa se incomodar... mas se algum dia você já estiver subindo, eu agradeço. Obrigada por não fazer disso um grande assunto.”",
        endTurn: true
      }
    ]
  };
})(window);
