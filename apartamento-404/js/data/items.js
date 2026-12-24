(function (global) {
  "use strict";

  global.VN = global.VN || {};

  global.VN.Items = {
    mantimentos_basicos: {
      id: "mantimentos_basicos",
      name: "Sacola de Mantimentos (+3 dias)",
      shop: "supermercado",
      price: 75,
      type: "pantry",
      pantryDays: 3,
      tag: "Essencial",
      description: "Abastece sua despensa por 3 dias. Evita acordar exausto por falta de comida."
    },
    cha_camomila: {
      id: "cha_camomila",
      name: "Chá de Camomila e Lavanda",
      shop: "supermercado",
      price: 25,
      type: "gift",
      tag: "Presente",
      description: "Caixa artesanal com ervas secas de aroma suave. Aconchegante para noites silenciosas."
    },
    vela_sandalo: {
      id: "vela_sandalo",
      name: "Vela Aromática de Sândalo",
      shop: "supermercado",
      price: 38,
      type: "gift",
      tag: "Presente",
      description: "Cera escura em copo fosco. Cheiro amadeirado discreto, ideal para leitura à meia-luz."
    },
    buque_rosas: {
      id: "buque_rosas",
      name: "Buquê de Rosas Vermelhas",
      shop: "supermercado",
      price: 80,
      type: "gift",
      tag: "Presente",
      description: "Arranjo tradicional envolto em celofane brilhante da floricultura na entrada do mercado."
    },
    ingredientes_massa: {
      id: "ingredientes_massa",
      name: "Kit de Massa ao Molho Pomodoro",
      shop: "supermercado",
      price: 22,
      type: "cooking",
      tag: "Cozinha",
      description: "Massa seca, tomate pelado e manjericão para um jantar simples a dois na cozinha do 404."
    },
    ingredientes_sopa: {
      id: "ingredientes_sopa",
      name: "Kit de Sopa de Legumes",
      shop: "supermercado",
      price: 18,
      type: "cooking",
      tag: "Cozinha",
      description: "Legumes frescos e caldo caseiro para uma sopa lenta, ideal para noites frias de chuva."
    },
    oleo_essencial: {
      id: "oleo_essencial",
      name: "Óleo Essencial Calmante",
      shop: "farmacia",
      price: 60,
      type: "gift",
      tag: "Cuidado",
      description: "Blend de lavanda e bergamota para difusor ou travesseiro. Exige tato e confiança para oferecer."
    },
    escalda_pes: {
      id: "escalda_pes",
      name: "Sais de Banho de Alecrim e Sal Grosso",
      shop: "farmacia",
      price: 34,
      type: "gift",
      tag: "Cuidado",
      description: "Pacote simples de sais relaxantes sem perfume artificial forte."
    },
    vitamina_energia: {
      id: "vitamina_energia",
      name: "Tônico Vitamínico (Uso Próprio)",
      shop: "farmacia",
      price: 42,
      type: "consumable",
      energyRestore: 30,
      tag: "Uso próprio",
      description: "Recupera +30 de Energia imediatamente pelo seu Inventário, sem gastar turno."
    },
    bolo_amargo: {
      id: "bolo_amargo",
      name: "Fatia de Bolo de Chocolate Amargo",
      shop: "cafeteria",
      price: 30,
      type: "gift",
      tag: "Presente",
      description: "Fatia densa de cacau 70% embalada para viagem em papel pardo."
    },
    cafe_expresso_duplo: {
      id: "cafe_expresso_duplo",
      name: "Copo de Expresso Duplo Forte",
      shop: "cafeteria",
      price: 16,
      type: "gift",
      tag: "Presente",
      description: "Café intenso recém-extraído. Ótimo para madrugadas de trabalho, mas nem todos toleram cafeína."
    },
    livro_poesia: {
      id: "livro_poesia",
      name: "Livro de Poesia Simbolista (Estante do Sebo)",
      shop: "cafeteria",
      price: 45,
      type: "gift",
      tag: "Presente",
      description: "Edição usada de capa escura, páginas amareladas e tradução cuidadosa, encontrada na estante comunitária da cafeteria."
    }
  };
})(window);
