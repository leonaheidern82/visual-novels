/* ============================================================================
   KARNSTEIN — TRINTA NOITES COM CARMILLA
   Os 10 ambientes (7 do domínio + 3 locais de caça no vilarejo) e seus hubs.
   ============================================================================ */

(function () {
  const C = DADOS.cenas;

  DADOS.ambientes = {
    aposentos: {
      nome: "Aposentos de Hóspedes", fundo: "aposentos", ir: "para os aposentos",
      explorar: "Organizar os aposentos", vasculhar: "Revirar os baús antigos",
      conecta: ["salao", "jardim", "lago", "estufa", "boticario", "biblioteca", "taverna", "vielas", "solar"],
    },
    salao: {
      nome: "Salão da Lareira", fundo: "salao", ir: "para o salão da lareira",
      explorar: "Explorar o salão", vasculhar: "Vasculhar os aparadores",
      conecta: ["aposentos", "jardim", "boticario", "biblioteca"],
    },
    jardim: {
      nome: "Jardim de Espinheiros", fundo: "jardim", ir: "para o jardim de espinheiros",
      explorar: "Percorrer o jardim", vasculhar: "Vasculhar estátuas e roseiras",
      conecta: ["aposentos", "salao", "lago", "estufa"],
    },
    lago: {
      nome: "Orla do Lago Sombrio", fundo: "lago", ir: "para a orla do lago",
      explorar: "Explorar a ponte arruinada", vasculhar: "Vasculhar a margem enevoada",
      desbloqueioDia: 4,
      conecta: ["aposentos", "jardim", "estufa", "taverna", "solar"],
    },
    estufa: {
      nome: "Estufa e Fonte Antiga", fundo: "estufa", ir: "para a estufa antiga",
      explorar: "Explorar a estufa", vasculhar: "Coletar água e ervas na fonte",
      desbloqueioDia: 6,
      conecta: ["aposentos", "jardim", "lago"],
    },
    boticario: {
      nome: "Boticário Alquímico", fundo: "boticario", ir: "para o boticário",
      explorar: "Examinar a bancada", vasculhar: "Vasculhar armários de frascos",
      desbloqueioDia: 7,
      conecta: ["aposentos", "salao", "biblioteca"],
    },
    biblioteca: {
      nome: "Biblioteca de Karnstein", fundo: "biblioteca", ir: "para a biblioteca",
      explorar: "Consultar tratados e retratos", vasculhar: "Vasculhar estantes trancadas",
      desbloqueioDia: 9,
      conecta: ["aposentos", "salao", "boticario", "taverna"],
    },
    taverna: {
      nome: "Taverna da Encruzilhada", fundo: "taverna", ir: "para a taverna do vilarejo",
      explorar: "Observar os viajantes", vasculhar: "Vasculhar o pátio das carruagens",
      cacar: "Acompanhar Carmilla na caçada (Taverna)",
      desbloqueioDia: 13,
      conecta: ["aposentos", "lago", "biblioteca", "vielas"],
    },
    vielas: {
      nome: "Vielas do Vilarejo", fundo: "vielas", ir: "para as vielas do vilarejo",
      explorar: "Rondar os becos de névoa", vasculhar: "Vasculhar casas sob toque de recolher",
      cacar: "Acompanhar Carmilla na caçada (Vielas)",
      desbloqueioDia: 19,
      conecta: ["aposentos", "taverna", "solar"],
    },
    solar: {
      nome: "Solar do Burgomestre", fundo: "solar", ir: "para o solar do burgomestre",
      explorar: "Infiltrar os jardins do solar", vasculhar: "Vasculhar a cocheira e o arquivo",
      cacar: "Acompanhar Carmilla na caçada (Solar)",
      desbloqueioDia: 25, desbloqueioFlag: "chave_solar",
      conecta: ["aposentos", "lago", "vielas"],
    },
  };

  function criarHub(id, desc, porEstagio) {
    const amb = DADOS.ambientes[id];
    C["hub_" + id] = {
      fundo: amb.fundo,
      nome: amb.nome,
      visual: "auto",
      expressao: "neutra",
      passos: [
        porEstagio ? { narrador: desc, porEstagio: porEstagio } : { narrador: desc },
        { escolhaHub: true },
      ],
    };
  }

  criarHub("aposentos", "O quarto de pedra guarda a cera derretida e o silêncio alto do castelo.", {
    "1": "O quarto de pedra ainda parece emprestado. Sua jaqueta seca junto ao candelabro, e Carmilla permanece perto da janela gótica com a camisola pálida refletindo o luar, observando você como quem estuda um visitante curioso demais para ter medo.",
    "2": "Os aposentos ganharam uma ordem silenciosa: livros empilhados na mesa, uma xícara esquecida e o perfume frio de chuva. Carmilla já não fica junto à porta; ela se aproxima sem cerimônia quando você entra.",
    "3": "O quarto deixou de parecer um abrigo provisório. A camisola dela desliza pelo chão de pedra com a naturalidade de quem também mora ali, e o silêncio entre vocês pesa menos que a névoa lá fora.",
    "4": "Os dois lados do quarto já se misturaram. Seus cadernos, o leitor portátil e as cartas antigas de Karnstein dividem a mesma mesa sob o candelabro de prata.",
    "5": "Ela chama este cômodo de nosso refúgio em voz quase inaudível. Do lado de fora, a floresta pode continuar fechada pelo tempo que quiser.",
  });

  criarHub("salao", "A lareira monumental domina o salão de pedras escuras e poltronas de veludo gasto.");
  criarHub("jardim", "Roseiras negras e estátuas tomadas de musgo recortam a névoa fria do pátio. Do lado de fora, Carmilla envolve os ombros no casaco de pele escuro.");
  criarHub("lago", "As águas negras refletem a lua inteira. Ao longe, além da ponte quebrada, pequenas lanternas denunciam o vilarejo.");
  criarHub("estufa", "Vidraças partidas deixam entrar o frio noturno sobre a hera e a fonte de mármore que nunca seca.");
  criarHub("boticario", "Frascos âmbar, almofarizes de pedra e cadernos de anatomia repousam sob o cheiro seco de ervas amargas.");
  criarHub("biblioteca", "Estantes altíssimas desaparecem na penumbra. Entre pergaminhos de linhagem, um retrato antigo parece acompanhar seus passos.");
  criarHub("taverna", "Uma lanterna de ferro balança sobre o pátio de lama. Carmilla puxa a gola do casaco de pele e observa a sombra dos viajantes.");
  criarHub("vielas", "Becos estreitos de paralelepípedo cheiram a névoa e alho seco pendurado nas portas. Lampiões distantes anunciam a ronda dos vigias.");
  criarHub("solar", "Os portões de ferro forjado guardam os jardins murados e a cocheira iluminada do burgomestre. O ar aqui cheira a sangue novo e aço.");
})();
